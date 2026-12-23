import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({});
const s=readFileSync(new URL('../public/papers.js',import.meta.url),'utf8');
vm.runInContext(s.slice(0,s.indexOf('function paperSelect')),context);
const entries=vm.runInContext('paperEntries',context);
const ids=entries.map(p=>p.id);assert.equal(new Set(ids).size,ids.length);
for(const [exam,start,end] of [['JEE Advanced',2007,2026],['IIT JAM',2012,2026],['GATE',2007,2026]]){
 for(let year=start;year<=end;year++)assert.ok(entries.some(p=>p.exam===exam&&p.year===String(year)&&p.kind==='collection'),exam+' '+year);
}
assert.ok(vm.runInContext("paperYears.includes('2007')",context));
const newRows=entries.filter(p=>p.id.startsWith('jee-advanced-')||p.id.startsWith('iit-jam-')||p.id.startsWith('gate-')||p.id.startsWith('jam-'));
console.log('Academic publisher indexes and year filters passed; total index entries for GATE, JEE Advanced, JAM:',newRows.length);
