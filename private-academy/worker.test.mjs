import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";

test("private Academy gates assets and progress, and refuses stale writes", async t => {
  let assetCalls = 0;
  let revision = 0;
  let profile = null;
  const env = {
    AUTH_URL: "https://auth.example",
    AUTH_PUBLIC_KEY: "publishable-test",
    OWNER_USERNAME: "dan",
    OWNER_EMAIL: "dan@example.com",
    OWNER_ID: "owner-id",
    ASSETS: { fetch() { assetCalls++; return new Response("private asset"); } },
    PROGRESS: {
      prepare() {
        return {
          first: async () => ({ revision, profile: JSON.stringify(profile) }),
          bind(value, expected) {
            return { async run() {
              if (revision !== expected) return { meta: { changes: 0 } };
              revision++;
              profile = JSON.parse(value);
              return { meta: { changes: 1 } };
            } };
          },
        };
      },
    },
  };
  t.mock.method(globalThis, "fetch", async (url, options) => {
    if (url.pathname === "/auth/v1/user") {
      const id = options.headers.Authorization === "Bearer owner-token" ? "owner-id" : "another-user";
      return Response.json({ id });
    }
    const { email, password } = JSON.parse(options.body);
    return email === env.OWNER_EMAIL && password === "test-password" ?
      Response.json({ user: { id: "owner-id" }, access_token: "owner-token", expires_in: 3600 }) :
      Response.json({}, { status: 400 });
  });
  const origin = "https://academy.example";
  const request = (path, options) => worker.fetch(new Request(origin + path, options), env);
  for (const path of ["/", "/academy/", "/academy/academy.json", "/academy/app.js", "/design.css"]) {
    assert.equal((await request(path)).headers.get("Location"), "/login");
  }
  assert.equal(assetCalls, 0);
  assert.equal((await request("/api/progress")).status, 401);
  assert.equal((await request("/academy/", { headers: { Cookie: "__Host-biq-session=other-token" } })).status, 303);
  const credentials = new URLSearchParams({ username: "dan", password: "test-password" });
  const login = await request("/login", { method: "POST", headers: { Origin: origin }, body: credentials });
  assert.equal(login.status, 303);
  const session = login.headers.get("set-cookie");
  assert.match(session, /Secure; HttpOnly; SameSite=Strict/);
  const headers = { Cookie: session.split(";")[0] };
  assert.equal(await (await request("/academy/academy.json", { headers })).text(), "private asset");
  for (const path of ["/kalkulacky/", "/legislativa/index.html", "/test/", "/index.html", "/api/other"]) {
    assert.equal((await request(path, { headers })).status, 404, path);
  }
  assert.equal(assetCalls, 1);
  const save = (number, source = origin) => request("/api/progress", {
    method: "PUT", headers: { ...headers, Origin: source, "Content-Type": "application/json" },
    body: JSON.stringify({ revision: number, progress: { passed: [], history: [] } }),
  });
  assert.equal((await save(0, "https://another.example")).status, 403);
  assert.equal((await save(0)).status, 200);
  assert.equal((await save(0)).status, 409);
  assert.deepEqual(await (await request("/api/progress", { headers })).json(), {
    revision: 1, progress: { passed: [], history: [] },
  });
});

test("redirects HTTP reads and rejects HTTP credential submissions", async () => {
  const redirect = await worker.fetch(new Request("http://academy.example/academy/"), {});
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), "https://academy.example/academy/");
  const rejected = await worker.fetch(new Request("http://academy.example/login", {method:"POST"}), {});
  assert.equal(rejected.status, 400);
  const form = await worker.fetch(new Request("https://academy.example/login"), {});
  const html = await form.text();
  assert.equal((html.match(/<input /g) || []).length, 2);
  assert.equal((html.match(/<button>/g) || []).length, 1);
});

test("public shortcut metadata and icons leave Academy behind login", async () => {
  const served = [];
  const env = { ASSETS: { fetch(request) {
    served.push(new URL(request.url).pathname);
    return new Response("brand asset");
  } } };
  const request = (path, method = "GET") => worker.fetch(new Request("https://academy.example" + path, { method }), env);
  const login = await (await request("/login")).text();
  assert.match(login, /rel="apple-touch-icon" href="\/brand\/icon-180\.png"/);
  assert.match(login, /rel="manifest" href="\/brand\/academy\.webmanifest"/);
  assert.match(login, /href="\/favicon\.ico"/);
  assert.match(login, /href="\/brand\/icon\.svg\?v=2"/);
  for (const [path, type] of [
    ["/favicon.ico", "image/x-icon"],
    ["/brand/icon.svg", "image/svg+xml"],
    ["/brand/icon-180.png", "image/png"],
    ["/brand/icon-192.png", "image/png"],
    ["/brand/icon-512.png", "image/png"],
    ["/brand/academy.webmanifest", "application/manifest+json"],
  ]) {
    const asset = await request(path);
    assert.equal(asset.status, 200);
    assert.equal(asset.headers.get("content-type"), type);
    assert.equal(await asset.text(), "brand asset");
  }
  assert.equal(await (await request("/brand/icon-180.png", "HEAD")).text(), "");
  assert.equal((await request("/brand/academy.json")).status, 303);
  assert.equal((await request("/academy/academy.json")).status, 303);
  assert.equal((await request("/api/progress")).status, 401);
  assert.equal(served.length, 7);
});
