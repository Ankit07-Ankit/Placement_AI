// Pure, bounded academic helpers. No eval, no remote requests, no personal-data processing.
const UpgradeCore=(()=>{
 const stop=new Set('a an the of on in for to by with and or is are was were be as from that this it what how why explain describe define give can could please me about do does'.split(' '));
 const terms=s=>String(s).normalize('NFKC').toLowerCase().match(/[a-z0-9]+/g)?.filter(x=>x.length>1&&!stop.has(x)).map(x=>x==='indexes'||x==='indices'?'index':x.length>4&&x.endsWith('s')?x.slice(0,-1):x)||[];
 function retrieve(query,docs,limit=4){
  const q=[...new Set(terms(query))];if(!q.length)return [];
  const rows=docs.map(d=>({...d,tokens:terms(d.text)})),df=Object.fromEntries(q.map(t=>[t,rows.filter(d=>d.tokens.includes(t)).length]));
  return rows.map(d=>{let matched=0,score=0;for(const t of q){const tf=d.tokens.filter(x=>x===t).length;if(tf){matched++;score+=(Math.log(1+(rows.length-df[t]+.5)/(df[t]+.5)))*tf/(tf+.7+0.004*d.tokens.length)}}return {...d,matched,score}}).filter(d=>d.matched>0&&d.matched>=Math.min(2,q.length)).sort((a,b)=>b.score-a.score).slice(0,limit).map(({tokens,...rest})=>rest)
 }
 function chunks(text){return String(text).slice(0,120000).split(/\n\s*\n/).flatMap(p=>{const a=p.trim();if(!a)return [];const out=[];for(let i=0;i<a.length;i+=650)out.push(a.slice(i,i+800).trim());return out}).filter(x=>x.length>=20).slice(0,160)}
 function mastery(records){let correct=0,attempts=0;for(const a of records||[]){if(a&&typeof a.correct==='boolean'){attempts++;correct+=Number(a.correct)}}return {attempts,correct,estimate:Math.round(100*(correct+1)/(attempts+2)),level:attempts<3?'Foundation':(correct+1)/(attempts+2)>=.75?'Challenge':(correct+1)/(attempts+2)>=.5?'Practice':'Foundation'}}
 function pick(items,records){const m=mastery(records),seen=new Map();for(const a of records||[])seen.set(a.id,a);const wanted={Foundation:1,Practice:2,Challenge:3}[m.level];return [...items].sort((a,b)=>{const rank=x=>(seen.has(x.id)?seen.get(x.id).correct?8:3:0)+Math.abs(x.level-wanted);return rank(a)-rank(b)||a.id-b.id})[0]||null}
 function speechFeedback(t){const words=String(t).trim().split(/\s+/).filter(Boolean);const filled=words.filter(x=>/^(um|uh|erm|hmm)$/i.test(x.replace(/[^a-z]/gi,''))).length;const markers=(String(t).match(/\b(because|for example|first|then|result|learned|therefore)\b/gi)||[]).length;return {words:words.length,filled,markers,tips:[words.length<25?'Add a concrete example or explain your reasoning.':'Review whether each sentence supports your main point.',markers?'Keep your evidence and explanation connected.':'Try a reason, example and short conclusion.',filled?'Review optional filler words; pauses are fine.':'Read your answer aloud at a comfortable pace.']}}
 // Tiny numeric expression language: identifiers a,b,c; arithmetic, compare,
 // conditional and parentheses. No JS calls, properties, assignments or loops.
 function calculate(source,env){const s=String(source).trim();if(!s||s.length>200)throw Error('Enter an expression of 1–200 characters.');const toks=s.match(/\s+|\d+(?:\.\d+)?|[abc]|===|!==|<=|>=|==|!=|&&|\|\||[+\-*/%<>()?!:]/g)||[];if(toks.join('')!==s)throw Error('Only numbers, a/b/c, arithmetic, comparisons and conditionals are supported.');const a=toks.filter(x=>!/^\s+$/.test(x));let i=0;const eat=x=>a[i]===x?(i++,true):false,expect=x=>{if(!eat(x))throw Error('Expected '+x)};
 const primary=()=>{if(eat('(')){const x=conditional();expect(')');return x}const x=a[i++];if(/^[abc]$/.test(x||''))return ()=>env[x];if(/^\d+(?:\.\d+)?$/.test(x||''))return ()=>Number(x);throw Error('Expected number or variable')};
 const unary=()=>{if(eat('-')){const x=unary();return ()=>-x()}if(eat('!')){const x=unary();return ()=>!x()}if(eat('+'))return unary();return primary()};
 const layer=(next,ops)=>()=>{let x=next();while(Object.hasOwn(ops,a[i])){const op=ops[a[i++]],l=x,r=next();x=()=>op(l,r)}return x};
 const mul=layer(unary,{'*':(l,r)=>l()*r(),'/':(l,r)=>l()/r(),'%':(l,r)=>l()%r()});
 const add=layer(mul,{'+':(l,r)=>l()+r(),'-':(l,r)=>l()-r()});
 const cmp=layer(add,{'<':(l,r)=>l()<r(),'>':(l,r)=>l()>r(),'<=':(l,r)=>l()<=r(),'>=':(l,r)=>l()>=r()});
 const eq=layer(cmp,{'===':(l,r)=>l()===r(),'==':(l,r)=>l()===r(),'!==':(l,r)=>l()!==r(),'!=':(l,r)=>l()!==r()});
 const and=layer(eq,{'&&':(l,r)=>l()&&r()}),or=layer(and,{'||':(l,r)=>l()||r()});
 function conditional(){const t=or();if(!eat('?'))return t;const y=conditional();expect(':');const n=conditional();return ()=>t()?y():n()}
 const out=conditional();if(i!==a.length)throw Error('Unexpected token');const v=out();if(typeof v==='number'&&!Number.isFinite(v))throw Error('Result must be finite');return v
 }
 const exercises=[
 {title:'Add two numbers',desc:'Return the sum of a and b.',tests:[[2,3,0,5],[-2,7,0,5],[0,0,0,0],[1.5,2.5,0,4]]},
 {title:'Maximum of two',desc:'Return the larger of a and b.',tests:[[2,3,0,3],[7,-4,0,7],[-3,-2,0,-2],[5,5,0,5]]},
 {title:'Even number',desc:'Return 1 if a is even and 0 otherwise.',tests:[[4,0,0,1],[7,0,0,0],[-2,0,0,1],[0,0,0,1]]},
 {title:'Clamp to a range',desc:'Return a limited to the inclusive range b to c (b ≤ c).',tests:[[4,1,5,4],[0,1,5,1],[9,1,5,5],[-9,-5,0,-5]]},
 {title:'Average of three',desc:'Return the arithmetic mean of a, b and c.',tests:[[3,6,9,6],[1,2,3,2],[-3,0,3,0],[3,3,3,3]]},
 {title:'Absolute difference',desc:'Return the non-negative distance between a and b.',tests:[[5,2,0,3],[-4,2,0,6],[4,4,0,0],[3,9,0,6]]}
 ];
 function grade(code,index){const e=exercises[index];if(!e)throw Error('Choose an exercise');return e.tests.map(([a,b,c,expected])=>{const actual=calculate(code,{a,b,c});return {a,b,c,expected,actual,passed:actual===expected}})}
 // Parse CSV with quotation, embedded commas/newlines and escaped quotes.
 function parseDataset(input){
  const text=String(input).replace(/^\uFEFF/,'').trim();if(!text||text.length>180000)throw Error('Provide a dataset up to 180 KB.');
  if(text.startsWith('['))return JSON.parse(text);
  const rows=[];let row=[],field='',quoted=false,closed=false;
  const endField=()=>{row.push(field);field='';closed=false};
  const endRow=()=>{endField();if(row.some(x=>x.trim()))rows.push(row);row=[]};
  for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++}else{quoted=false;closed=true}}else field+=c;continue}
   if(c==='"'&&!field&&!closed){quoted=true;continue}if(c===','){endField();continue}if(c==='\r'||c==='\n'){if(c==='\r'&&text[i+1]==='\n')i++;endRow();continue}if(closed&&c.trim())throw Error('Malformed CSV quoted field.');if(!closed)field+=c
  }
  if(quoted)throw Error('Unclosed CSV quote.');endRow();
  const headers=(rows.shift()||[]).map(x=>x.trim().toLowerCase()),ti=headers.indexOf('text'),li=headers.indexOf('label');
  if(ti<0||li<0||headers.length!==2||rows.some(r=>r.length!==2))throw Error('CSV must have exactly two columns: text,label.');
  return rows.map(r=>({text:r[ti].trim(),label:r[li].trim()}))
 }
 function evaluate(rows,labels,predict){if(!Array.isArray(rows)||!rows.length||rows.length>500)throw Error('Provide 1–500 labeled examples.');const matrix=Object.fromEntries(labels.map(l=>[l,Object.fromEntries([...labels,'Unclassified'].map(k=>[k,0]))]));let correct=0;for(const row of rows){if(typeof row?.text!=='string'||row.text.length>1200||!row.text.trim()||!labels.includes(row.label))throw Error('Each row needs text and a valid label.');const raw=predict(row.text),p=labels.includes(raw)?raw:'Unclassified';matrix[row.label][p]++;if(p===row.label)correct++}const metrics=labels.map(l=>{const tp=matrix[l][l],support=Object.values(matrix[l]).reduce((a,b)=>a+b,0),predicted=labels.reduce((n,k)=>n+matrix[k][l],0);const precision=predicted?tp/predicted:0,recall=support?tp/support:0;return {label:l,support,precision,recall,f1:precision+recall?2*precision*recall/(precision+recall):0}});return {correct,total:rows.length,matrix,metrics}}
 return {retrieve,chunks,mastery,pick,speechFeedback,calculate,exercises,grade,evaluate,parseDataset};
})();
