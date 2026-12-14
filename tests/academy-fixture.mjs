import fs from 'node:fs';
import vm from 'node:vm';
export const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
export const database=JSON.parse(read('academy.json'));
const decode=vm.runInNewContext(read('academy-data.js')+';decodeAcademy');
export const data=JSON.parse(JSON.stringify(decode(database)));
