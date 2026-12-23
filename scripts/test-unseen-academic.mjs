import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../public/'+f,import.meta.url),'utf8'),ctx=vm.createContext({});
for(const f of ['learning-quality.js','question-data.js','academic-data.js','study-data.js'])vm.runInContext(read(f),ctx);
const app=read('app.js');vm.runInContext(app.slice(app.indexOf('const testBank='),app.indexOf('const quizCategories=')),ctx);
const insights=read('insights.js');vm.runInContext(insights.slice(insights.indexOf('const insightGroups='),insights.indexOf('function analysisUnits(')),ctx);
// Original questions held entirely outside the model's training data. This is
// a developer-authored supplementary evaluation, not independent validation.
const cases=[
['Mathematics & aptitude','Find the limit of a rational expression as its variable approaches infinity.'],
['Mathematics & aptitude','Calculate compound interest on a principal for two years.'],
['Mathematics & aptitude','Determine the determinant of a square matrix.'],
['Mathematics & aptitude','Find the probability of drawing a red ball from an urn.'],
['Logical reasoning','Complete the pattern in an alternating number sequence.'],
['Logical reasoning','Deduce which conclusion follows from the stated premises.'],
['Logical reasoning','Determine the seating arrangement from positional clues.'],
['Logical reasoning','Identify the missing term in a letter analogy.'],
['English and verbal skills','Choose an antonym for reluctant.'],
['English and verbal skills','Correct the subject verb agreement in the sentence.'],
['English and verbal skills','Identify the passive voice in this paragraph.'],
['English and verbal skills','Supply an appropriate preposition for the blank.'],
['General studies','Describe the separation of powers in a constitutional democracy.'],
['General studies','Explain how inflation affects consumer purchasing power.'],
['General studies','Name the river basin that drains into the Bay of Bengal.'],
['General studies','Distinguish between a national legislature and a state legislature.'],
['IT & computing','Compare the time complexity of merge sort and insertion sort.'],
['IT & computing','Explain why a hash table can have collisions.'],
['IT & computing','Identify the role of a DNS resolver in networking.'],
['IT & computing','Describe a database transaction and its atomicity.'],
['Engineering','Explain how stress and strain relate in an elastic beam.'],
['Engineering','Describe the operation of a semiconductor diode under forward bias.'],
['Engineering','Compute the current through resistors connected in parallel.'],
['Engineering','Explain how a thermodynamic heat exchanger transfers energy.'],
['Science','Explain the role of chlorophyll in photosynthetic organisms.'],
['Science','Describe how chromosomes separate during meiosis.'],
['Science','Explain how an atom forms an ionic bond.'],
['Science','Distinguish between an enzyme and its substrate.'],
['Pharmacy','Explain what the disintegration test measures in a tablet formulation.'],
['Pharmacy','Interpret the term pharmacokinetics within pharmaceutical science.'],
['Pharmacy','Explain the role of pharmaceutical excipients in manufacturing.'],
['Pharmacy','Define dissolution testing in a quality control laboratory.']
];
let correct=0,classified=0;const rows=[];
for(const [expected,q] of cases){const actual=vm.runInContext('insightPredict('+JSON.stringify(q)+',getInsightModel().model).label',ctx);assert.ok(!vm.runInContext('testBank.some(q=>q[1] === '+JSON.stringify(q)+')',ctx));correct+=actual===expected;classified+=actual!=='Unclassified';rows.push({expected,actual,q});}
console.log(JSON.stringify({correct,total:cases.length,classified,rows},null,2));
