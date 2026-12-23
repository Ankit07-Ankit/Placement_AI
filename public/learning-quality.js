// Lightweight, explainable language normalization for civilian educational practice.
const qualityIrregular = new Map(Object.entries({
 indices:'index',indexes:'index',indexed:'index',indexing:'index',children:'child',people:'person',analyses:'analysis',matrices:'matrix',vertices:'vertex',queries:'query',queried:'query',dependencies:'dependency',policies:'policy',categories:'category',libraries:'library',classes:'class',processes:'process',addresses:'address',accesses:'access',losses:'loss',branches:'branch',matches:'match',writes:'write',writing:'write',wrote:'write',waiting:'wait',waited:'wait',running:'run',ran:'run',learned:'learn',learnt:'learn',learning:'learn',recognized:'recognize',recognised:'recognize',communicating:'communicate',communication:'communicate',computed:'compute',computing:'compute',calculated:'calculate',calculating:'calculate',derivatives:'derivative',differentiation:'derivative',differentiate:'derivative',programming:'program',programmed:'program'
}));
function qualityToken(w){
 if(qualityIrregular.has(w))return qualityIrregular.get(w);
 if(w.length>4&&w.endsWith('ies'))return w.slice(0,-3)+'y';
 if(w.length>4&&/(ches|shes|xes|zzes|sses)$/.test(w))return w.slice(0,-2);
 if(w.length>3&&w.endsWith('s')&&!/(ss|us|is|ics)$/.test(w))return w.slice(0,-1);
 return w;
}
function qualityTokens(value){return (String(value).normalize('NFKC').toLowerCase().match(/[a-z0-9]+(?:[+#]+)?/g)||[]).map(qualityToken)}
const qualityAliases = [
 ['asynchronous','nonblocking','non blocking','without blocking'],
 ['contiguous','adjacent memory','consecutive memory'],
 ['index','position','indexed access'],
 ['node','linked element'],['pointer','reference link'],
 ['query','database lookup','database search'],
 ['write','update operation','insertion operation'],
 ['wait','await'],['network','input output','i o','io'],
 ['event','callback'],['completion','finished','done'],
 ['challenge','difficulty','obstacle','problem'],
 ['learn','lesson','takeaway'],['result','outcome'],
 ['object oriented programming','oop'],['structured query language','sql'],
 ['application programming interface','api'],['version control','source control'],
 ['constant time','o 1'],['linear time','o n'],
 ['foreign key','referential key'],['primary key','unique row identifier'],
 ['artificial intelligence','ai'],['machine learning','ml'],
 ['continuous integration','ci'],['continuous delivery','cd'],
 ['operating system','os'],['central processing unit','cpu'],
 ['random access memory','ram'],['graphics processing unit','gpu']
];
function normalizedPhrase(value){return qualityTokens(value).join(' ')}
const qualityAliasIndex=new Map(qualityAliases.flatMap(group=>group.map(x=>[normalizedPhrase(x),group.map(normalizedPhrase)])));
function civilianConceptMatch(text,key){
 const clean=' '+normalizedPhrase(text)+' ',phrase=normalizedPhrase(key);
 if(!phrase)return false;
 const candidates=qualityAliasIndex.get(phrase)||[phrase];
 return candidates.some(v=>clean.includes(' '+v+' '));
}
// The tagger uses general domain vocabulary, not historical papers or a hidden answer key.
const topicVocabulary={
 'Mathematics & aptitude':'algebra calculus derivative differential integral integration matrix determinant eigenvalue vector polynomial equation arithmetic fraction percent percentage ratio proportion probability statistics mean median mode average variance deviation interest profit loss discount distance speed train time work number sequence geometric trigonometry logarithm geometry area perimeter angle triangle circle rectangle square volume permutation combination prime divisible remainder hcf lcm sum product simplify solve exponent root equation function limit slope',
 'Logical reasoning':'reasoning analogy syllogism coded decoding code pattern direction relation family seating arrangement odd one out series statement conclusion inference assumption logical puzzle alphabet sequence next term mirror rotation venn diagram blood relation',
 'English and verbal skills':'grammar noun pronoun verb adjective adverb preposition conjunction article tense synonym antonym vocabulary spelling sentence punctuation comprehension paragraph idiom phrase passive active voice indirect speech grammar correction word meaning plural singular',
 'General studies':'constitution parliament democracy government president election fundamental right citizenship legislature judiciary federal state capital city geography history river mountain continent ocean latitude longitude climate monsoon economy inflation currency budget tax census national independence culture heritage',
 'IT & computing':'algorithm programming python java javascript variable function recursion loop array stack queue linked list hash database sql table primary key foreign key data structure computer processor memory operating system network server cloud virtualization container docker kubernetes http rest api git software testing machine learning artificial intelligence model dataset training classification regression clustering neural computing binary programming language code firewall encryption',
 'Engineering':'engineering torque force stress strain beam concrete cement steel shear bending moment transformer motor generator circuit voltage current resistance capacitance impedance power transmission diode transistor semiconductor amplifier feedback fluid pump turbine pressure thermodynamic entropy heat transfer engine combustion gear bearing machining welding surveying construction manufacturing reactor distillation process',
 'Science':'physics chemistry biology zoology botany atom molecule electron proton neutron element periodic table bond acid base ph reaction catalyst cell tissue organism photosynthesis respiration dna rna gene protein enzyme ecosystem evolution optics light wavelength frequency acceleration gravity energy motion velocity magnetism microbiology bacteria virus fungi hormone',
 'Pharmacy':'pharmacy pharmacist pharmaceutics pharmacology pharmaceutical pharmacokinetics pharmacodynamics drug dosage formulation tablet capsule medication excipient dissolution bioavailability absorption distribution metabolism excretion prescription dispensing medicine quality control stability good manufacturing practice'
};
const topicLexicon=Object.fromEntries(Object.entries(topicVocabulary).map(([k,v])=>[k,new Set(qualityTokens(v))]));
