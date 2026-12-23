'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const match = html.match(/<script id="engine">([\s\S]*?)<\/script>/);
if (!match) throw Error('Expected embedded engine');
const result = vm.runInNewContext(match[1]+'\ntests()', Object.create(null), {timeout:5000});
for (const r of result) console.log((r.pass ? 'PASS' : 'FAIL')+' '+r.name);
console.log(result.filter(r=>r.pass).length+'/'+result.length+' deterministic checks passed');
if (result.some(r=>!r.pass)||result.length!==14) process.exitCode=1;

