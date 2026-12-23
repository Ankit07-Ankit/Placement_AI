import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../public/'+f,import.meta.url),'utf8');
const context=vm.createContext({console});
vm.runInContext(read('learning-quality.js'),context);
for(const [answer,key] of [['arrays and nodes with pointers','array'],['arrays and nodes with pointers','node'],['arrays and nodes with pointers','pointer'],['indexed access','index'],['without blocking','asynchronous'],['an obstacle was resolved','challenge'],['structured query language','SQL'],['indices improve queries','index'],['input/output network requests','network']])assert.equal(vm.runInContext('civilianConceptMatch('+JSON.stringify(answer)+','+JSON.stringify(key)+')',context),true,answer+' / '+key);
assert.equal(vm.runInContext("civilianConceptMatch('chair','AI')",context),false);
assert.equal(vm.runInContext("civilianConceptMatch('learning about pets','database')",context),false);
for(const f of ['question-data.js','academic-data.js','study-data.js'])vm.runInContext(read(f),context);
const app=read('app.js');vm.runInContext(app.slice(app.indexOf('const testBank='),app.indexOf('const quizCategories=')),context);
const insight=read('insights.js');vm.runInContext(insight.slice(insight.indexOf('const insightGroups='),insight.indexOf('function analysisUnits(')),context);
const stats=vm.runInContext("(({examples,holdout,correct,classified})=>({examples,holdout,correct,classified}))(getInsightModel())",context);
console.log('Internal held-out benchmark:',stats);
assert.equal(stats.holdout,52);
assert.ok(stats.correct>26,'Classifier must beat original 26/52 benchmark');
const examples=[
 ['Calculate the derivative of a polynomial function.','Mathematics & aptitude'],
 ['Explain database primary keys and foreign keys.','IT & computing'],
 ['Choose the synonym of the given adjective.','English and verbal skills'],
 ['Describe photosynthesis in plant cells.','Science'],
 ['Explain the voltage and current in a resistor circuit.','Engineering'],
 ['What is bioavailability of a pharmaceutical formulation?','Pharmacy'],
 ['Draw a conclusion from the syllogism statement.','Logical reasoning'],
 ['Describe the parliament and constitution.','General studies'],
 ['zebra violet kumquat','Unclassified']
];
for(const [sentence,expected] of examples){const actual=vm.runInContext('insightPredict('+JSON.stringify(sentence)+',getInsightModel().model).label',context);console.log(actual,':',sentence);assert.equal(actual,expected)}
console.log('Civilian concept normalization and topic-classification regression tests passed.');
