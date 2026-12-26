import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { shortcutHead } from "./shortcut.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(process.argv[2] || join(here, ".."));
const site = join(here, "site");
const source = root;
const target = join(site, "academy");

function replaceOnce(sourceText, before, after) {
  const parts = sourceText.split(before);
  if (parts.length !== 2) throw new Error("Academy changed. Check integration point: " + before);
  return parts.join(after);
}

let app = await readFile(join(source, "app.js"), "utf8");
app = replaceOnce(app, "const $=id", "let privateProgressBridge;\nconst $=id");
app = replaceOnce(app, "profile=loadProfile();", `profile=loadProfile();
 try {
  privateProgressBridge = (await import("./academy-bridge.mjs")).startAcademyBridge();
  profile = await privateProgressBridge.restore(profile, validateProfile);
 } catch (error) {
  console.warn("Synchronizaci pokroku nelze spustit", error);
 }`);
app = replaceOnce(app, "const save=()=>safeWrite('tp00-profile',JSON.stringify(profile));", `const save=()=>{
 const saved = safeWrite('tp00-profile', JSON.stringify(profile));
 privateProgressBridge?.queue(profile);
 academyRefreshProgress();
 return saved;
};`);
app = replaceOnce(app, "profile=next;settings(true)", "profile=next;privateProgressBridge?.queue(profile);settings(true)");
app = replaceOnce(app, "lectureOpen(i,readProgress()[i]||0)};for(let [id,name]", `const resume = profile.resumeLesson;
 const savedIndex = resume ? lectureData.findIndex(chapter => chapter.code===resume.code) : -1;
 if(savedIndex>=0 && chapterUnlocked(savedIndex)) lectureOpen(savedIndex,resume.block);
 else lectureOpen(i,readProgress()[i]||0)
 };for(let [id,name]`);
app = replaceOnce(app, "scrollY=null}={})", "scrollY=null,restoreOutlineSearch=false}={})");
app = replaceOnce(app, "+html;if(focused)", "+html;academyEnhance(main,restoreOutlineSearch);if(focused)");
// Omit the local tutor from the protected distribution while keeping profile compatibility.
const tutor = app.match(/function ai\(context=''\)\{[\s\S]*?(?=function settings\()/)?.[0];
const tutorCard = app.match(/<button class="dashcard" id="dai">[^]*?<\/button>/)?.[0];
const tutorSettings = app.match(/<p><label><input type="checkbox" id="enabled" [\s\S]*?<input id="model"[^]*?<\/p><button id="save">Uložit<\/button>/)?.[0];
if (!tutor || !tutorCard || !tutorSettings) throw new Error("Academy changed. Check private tutor exclusions.");
app = replaceOnce(app, tutor, "");
app = replaceOnce(app, tutorCard, "");
app = replaceOnce(app, ",['dai','AI lektor']", "");
app = replaceOnce(app, "['AI lektor','✦',()=>ai()],", "");
app = replaceOnce(app, tutorSettings, "");
app = replaceOnce(app, "$('save').onclick=()=>{profile.ai=$('enabled').checked;profile.url=$('url').value;profile.model=$('model').value;if(save())alert('Uloženo');else settings(true)};", "");
app = replaceOnce(app, '<strong>Nauč mě to</strong>', '<strong>Výuka</strong>');
app = replaceOnce(app, "+icon+'</span>'+name", "+icon+'</span>'+(name==='Nauč mě to'?'Výuka':name)");

let learning = await readFile(join(source, "learning.js"), "utf8");
learning = replaceOnce(learning, "profile.lecturePages={...readProgress(),[i]:p};save();",
  "profile.lecturePages={...readProgress(),[i]:p};profile.resumeLesson={code:l.code,block:p};save();");
learning = replaceOnce(learning, "scrollY:restoreScroll?lectureLibraryScroll:0",
  "scrollY:restoreScroll===true?lectureLibraryScroll:0,restoreOutlineSearch:restoreScroll===true");
const tutorAction = learning.match(/\+\(profile\.ai\?'<button[^>]*id="tutorBlock"[^]*?<\/button>':''\)/)?.[0];
const tutorHandler = learning.match(/if\(\$\('tutorBlock'\)\)\$\('tutorBlock'\)\.onclick=.+?;/)?.[0];
if (!tutorAction || !tutorHandler) throw new Error("Academy changed. Check private lesson tutor exclusions.");
learning = replaceOnce(learning, tutorAction, "");
learning = replaceOnce(learning, tutorHandler, "");
learning = replaceOnce(learning, '<h2>Nauč mě to</h2>', '<h2>Výuka</h2>');

const files = [
  "academy.json", "academy-data.js", "adaptive.js", "exam.js", "flashcards.js",
  "legal-review.js", "style.css",
];
let html = await readFile(join(source, "index.html"), "utf8");
const serviceWorkerScript = /\(\(\)=>\{const button=document\.getElementById\('updateApp'\)[\s\S]*?(?=<\/script>)/;
const updateControl = /<div class="update-control">[\s\S]*?<\/div>/;
for (const part of [serviceWorkerScript, updateControl]) {
  if (!part.test(html)) throw new Error("Academy changed. Check private HTML integration.");
  html = html.replace(part, "");
}
html = html.replace(/<link rel="manifest"[^>]*>/, "");
html = replaceOnce(html, "<title>BuildIQ Academy · TP00</title>",
  "<title>staWEBsity Academy · TP00</title>" + shortcutHead);
html = replaceOnce(html, '<div class="build-heading"><strong>Školicí centrum</strong>',
  '<div class="build-heading"><strong>Academy</strong>');
const legacyBrand = /<a class="build-brand"[^>]*>[\s\S]*?<\/a>/;
const brand = html.match(legacyBrand)?.[0];
if (!brand) throw new Error("Academy changed. Check private brand link.");
html = replaceOnce(html, brand, `<a class="build-brand" href="./index.html" aria-label="staWEBsity Academy">
  <img class="brand-logo-light" src="stawebsity-logo-primary.svg" alt="" width="180" height="35">
  <img class="brand-logo-dark" src="stawebsity-logo-dark.svg" alt="" width="180" height="35">
</a>`);

html = replaceOnce(html, '<div class="build-heading"><strong>Školicí centrum</strong>',
  '<div class="build-heading"><strong>Academy</strong>');

// Academy is the only module in this distribution.
for (const className of ["build-switch", "module-link"]) {
  const link = html.match(new RegExp('<a class="' + className + '" href="legislativa/[^"]*">[^<]*</a>'))?.[0];
  if (!link) throw new Error("Academy changed. Check the legislation link in " + className);
  html = replaceOnce(html, link, "");
}
html = replaceOnce(html, "</head>", '<link rel="stylesheet" href="account.css"></head>');

html = replaceOnce(html, '<main id="main"></main>',
  '<div class="academy-content-grid"><main id="main"></main><aside id="studyRail" aria-label="Můj studijní postup" hidden></aside></div>');
const help = await readFile(join(here, "help.html"), "utf8");
html = replaceOnce(html, "</body>", help + "</body>");
const appScript = html.match(/<script src="app\.js[^"]*"><\/script>/)?.[0];
if (!appScript) throw new Error("Academy changed. Check private study scripts.");
html = replaceOnce(html, appScript,
  '<script src="progress-panel.js"></script><script src="academy-view.js"></script>' + appScript);

await mkdir(target, { recursive: true });
for (const name of files) await cp(join(source, name), join(target, name));
const brandDirectory = join(root, "assets", "brand", "logos", "stawebsity", "svg");
for (const name of ["stawebsity-logo-primary.svg", "stawebsity-logo-dark.svg", "stawebsity-symbol-primary.svg"]) {
  await cp(join(brandDirectory, name), join(target, name));
}

// Preserve the existing asset path for previously used bookmarks.
await cp(join(brandDirectory, "stawebsity-symbol-primary.svg"), join(target, "icon.svg"));

const shortcutDirectory = join(site, "brand");
await mkdir(shortcutDirectory, { recursive: true });
const symbol = await readFile(join(brandDirectory, "stawebsity-symbol-primary.svg"), "utf8");
const favicon = replaceOnce(symbol, "</svg>", `<style>
@media (prefers-color-scheme: dark) {
  #symbol-left, #symbol-middle { fill: #F0F3EB; }
  #symbol-right { fill: #A6D25C; }
}
</style>
</svg>`);
await writeFile(join(shortcutDirectory, "icon.svg"), favicon);
await cp(join(here, "shortcut", "favicon.ico"), join(site, "favicon.ico"));
for (const name of ["icon-180.png", "icon-192.png", "icon-512.png", "academy.webmanifest"]) {
  await cp(join(here, "shortcut", name), join(shortcutDirectory, name));
}

for (const name of ["academy-bridge.mjs", "progress-sync.mjs", "account.css", "progress-panel.js", "academy-view.js"]) {
  await cp(join(here, name), join(target, name));
}
await writeFile(join(target, "index.html"), html);
await writeFile(join(target, "app.js"), app);
await writeFile(join(target, "learning.js"), learning);
