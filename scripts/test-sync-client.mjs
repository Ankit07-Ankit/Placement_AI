import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const win=new EventTarget(),doc=new EventTarget(),storage=new Map(),nav={onLine:true};
doc.visibilityState='visible';
const profile={name:'Student',target:'Software Developer',history:[],checks:{}};
let reads=0,writes=0,revision=1,current={...profile};
let events=[];
win.addEventListener('placement-sync-status',e=>events.push(e.detail.label));
const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const context=vm.createContext({window:win,document:doc,navigator:nav,localStorage,CustomEvent,Date,fetch:async(url,opt)=>{
 if(opt?.method==='PUT'){writes++;const b=JSON.parse(opt.body);assert.equal(b.revision,revision);current=b.profile;return Response.json({profile:current,revision:++revision})}
 reads++;return Response.json({profile:current,revision});
}});
vm.runInContext(readFileSync(new URL('../public/cloud.js',import.meta.url),'utf8').replaceAll('export ','')+'\nthis.connect=connectCloud;this.idle=()=>queue;',context);
const idle=async()=>{await context.idle();await new Promise(r=>setImmediate(r))};
context.connect({site:true,uid:'site-test'});await idle();
assert.equal(reads,1);assert.equal(writes,0);assert.match(events.at(-1),/Cloud synced/);
nav.onLine=false;win.dispatchEvent(new Event('focus'));await idle();assert.equal(reads,1);
nav.onLine=true;win.dispatchEvent(new Event('online'));win.dispatchEvent(new Event('online'));await idle();assert.equal(reads,2);assert.equal(writes,0);
storage.set('placementai-account-site-test',JSON.stringify({...profile,history:[{type:'Test',score:90,time:10,title:'Civilian sample',date:'22 Dec'}]}));
win.dispatchEvent(new CustomEvent('placement-local-save',{detail:{uid:'site-test'}}));await idle();assert.equal(writes,1);assert.equal(current.history.length,1);
win.dispatchEvent(new Event('online'));await idle();assert.equal(writes,1);
context.connect(null);win.dispatchEvent(new Event('online'));await idle();assert.equal(writes,1);
console.log('Client sync reconnect, duplicate event coalescing, read-only unchanged profile, update and guest isolation passed (mock hosted backend).');
