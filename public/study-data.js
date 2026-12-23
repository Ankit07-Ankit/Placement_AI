// Original questions written for independent academic and career study.
// No question is represented as a transcription of an official paper.
const additionalStudyQuestions=[];
function studyQ(cat,prompt,answer,distractors,explanation){additionalStudyQuestions.push([cat,prompt,[String(answer),...distractors.map(String)],0,explanation])}
for(let i=1;i<=12;i++){
 const n=40+20*i,p=5*(1+i%6),v=n*p/100;
 studyQ('Aptitude','Calculate '+p+'% of '+n+'.',v,[v+5,v*2,v/2],p+' × '+n+' ÷ 100 = '+v+'.');
 const a=7+i,b=3+i%4,c=2+i,ans=a*b+c;
 studyQ('Mathematics & Statistics','Solve '+b+'x + '+c+' = '+ans+'.',a,[a+1,a-1,ans], 'Subtract '+c+' from both sides, then divide by '+b+'.');
 const d=i+2,start=5+i,next=start+4*d;
 studyQ('Logical Reasoning','Find the next term: '+[0,1,2,3].map(k=>start+k*d).join(', ')+', __.',next,[next-1,next+d,next+1],'The difference between consecutive terms is '+d+'.');
 const j=2+i,k=3+i%5;
 studyQ('Engineering Mathematics','A rectangle has length '+j+' m and width '+k+' m. What is its area in m²?',j*k,[j*k+5,j*k+1,j*k-1],'Area = length × width = '+j*k+' m².');
 const R=4+i,I=2+i%3;
 studyQ('Electrical Engineering','A resistor of '+R+' Ω carries '+I+' A. What is the voltage across it?',R*I+' V',[R+I+' V',R*I+2+' V',R*I-1+' V'],'Ohm’s law gives V = IR = '+R*I+' V.');
}
const studyFacts=[
['Computer Science','Which data structure supports insert and remove at opposite ends in FIFO order?','Queue',['Stack','Set','Binary tree'],'A queue removes the earliest inserted element first.'],
['Computer Science','What is the worst-case time complexity of searching an unsorted array?','O(n)',['O(1)','O(log n)','O(n log n)'],'In the worst case every element must be inspected.'],
['Computer Science','Which database property ensures a transaction is all-or-nothing?','Atomicity',['Durability','Isolation','Redundancy'],'Atomicity requires all operations in a transaction to succeed or none to take effect.'],
['Computer Science','What does a foreign key represent?','A reference to a key in another related table',['A file path','An encryption password','A duplicate row counter'],'Foreign keys help enforce referential integrity.'],
['Computer Science','Which scheduling concept gives each runnable process a time quantum?','Round robin',['Depth-first search','First-fit memory allocation','Hashing'],'Round robin rotates through runnable processes.'],
['Computer Science','Which protocol provides reliable ordered byte delivery?','TCP',['UDP','ARP','ICMP'],'TCP provides a reliable ordered stream; UDP does not guarantee delivery.'],
['Computer Science','A database relation is in first normal form when values are what?','Atomic',['Always numeric','Always sorted','All identical'],'1NF requires atomic attribute values.'],
['Computer Science','What is a necessary condition for deadlock?','Circular wait',['All processes finish','Only one process exists','No resource contention'],'Circular wait is one of the necessary deadlock conditions.'],
['Computer Science','Which data structure underlies a typical priority queue?','Heap',['FIFO queue only','String','Set without ordering'],'A heap supports efficient insertion and extraction by priority.'],
['Computer Science','What is the purpose of a CPU cache?','Reduce average memory access latency',['Increase disk capacity','Assign IP addresses','Compile all source code'],'A cache retains frequently used data close to the CPU.'],
['Computer Science','What does an inner join return?','Rows satisfying the join condition in both tables',['All rows from only the left table','Every possible row pair regardless of condition','Only unmatched rows'],'An inner join returns matching rows.'],
['Computer Science','What is a context switch?','Saving one task state and restoring another',['Formatting a storage device','Resolving a domain name','Converting source syntax'],'The OS switches the execution context between tasks.'],
['Mechanical Engineering','What is the SI unit of pressure?','Pascal',['Joule','Watt','Newton'],'Pressure equals force divided by area, measured in Pa.'],
['Mechanical Engineering','What does the first law of thermodynamics express?','Conservation of energy',['Conservation of volume','Constant temperature for all systems','Constant pressure for all systems'],'Internal energy changes with heat and work transfers.'],
['Mechanical Engineering','What is the ratio of lateral strain to axial strain called in magnitude?','Poisson ratio',['Young modulus','Friction coefficient','Reynolds number'],'Poisson ratio describes transverse contraction relative to axial extension.'],
['Mechanical Engineering','What is the primary purpose of a bearing?','Support motion with reduced friction',['Generate heat only','Eliminate all load','Store fuel'],'Bearings support relative motion and reduce friction.'],
['Mechanical Engineering','Which property describes resistance to indentation?','Hardness',['Density','Ductility','Thermal expansion'],'Hardness measures resistance to localized plastic deformation.'],
['Mechanical Engineering','Which quantity is dimensionless?','Reynolds number',['Dynamic viscosity','Velocity','Pressure'],'The Reynolds number is a ratio of inertial to viscous effects.'],
['Civil Engineering','What does slump testing assess in fresh concrete?','Workability',['Compressive strength directly','Steel corrosion rate','Soil density'],'Slump measures consistency and indicates workability.'],
['Civil Engineering','What does a contour line connect on a map?','Points of equal elevation',['Points of equal temperature only','Locations of identical population','All roads'],'Contours represent equal elevation.'],
['Civil Engineering','Which structural member commonly carries mainly axial compression?','Column',['Cable','Glass panel','Drainpipe'],'A column primarily supports compressive loads.'],
['Civil Engineering','What is the purpose of a foundation?','Transfer structural loads to the ground',['Decorate the roof','Collect rain in rooms','Increase wind loads'],'A foundation distributes loads to suitable soil or rock.'],
['Civil Engineering','What is porosity?','Void volume divided by total volume',['Water mass divided by air mass','Force divided by area','Speed divided by time'],'Porosity is the proportion of material volume occupied by voids.'],
['Civil Engineering','Which material is commonly used to reinforce concrete in tension?','Steel',['Chalk','Cardboard','Loose sand'],'Steel reinforcement contributes tensile strength.'],
['Electronics & Communication','Which logic gate outputs 1 when exactly one of two inputs is 1?','XOR',['AND','NOR','XNOR'],'XOR is true for different inputs.'],
['Electronics & Communication','What does a low-pass filter ideally pass?','Frequencies below its cutoff',['Frequencies above its cutoff','No frequencies','Only direct current regardless of cutoff'],'A low-pass filter attenuates frequency components above the cutoff.'],
['Electronics & Communication','What does ADC stand for?','Analog-to-digital converter',['Automatic data copy','Alternating diode circuit','Amplitude direct controller'],'An ADC represents analog input as digital values.'],
['Electronics & Communication','What does modulation do?','Vary a carrier property using an information signal',['Remove all information','Increase antenna mass','Convert water to electricity'],'Modulation encodes information onto a carrier.'],
['Electronics & Communication','What is the binary representation of decimal 13?','1101',['1011','1110','1001'],'13 = 8 + 4 + 1, so the binary representation is 1101.'],
['Electronics & Communication','For an ideal operational amplifier with negative feedback, what tends to be nearly equal?','The two input voltages',['All resistor values','Input and supply currents','All output frequencies'],'High open-loop gain makes the input voltage difference very small.'],
['Electrical Engineering','What is the SI unit of electrical power?','Watt',['Volt','Ohm','Ampere'],'Power equals energy per unit time, measured in watts.'],
['Electrical Engineering','What is the voltage across an ideal short circuit?','Zero',['Infinite','Always 230 V','Always 1 V'],'An ideal short has zero resistance and no voltage drop.'],
['Electrical Engineering','What does Kirchhoff’s current law conserve at a node?','Electric charge',['Temperature','Frequency','Resistance'],'Total current entering equals total current leaving a node.'],
['Electrical Engineering','In an ideal transformer, the voltage ratio equals what?','Turns ratio',['Resistance ratio','Mass ratio','Power factor'],'The ideal voltage ratio is proportional to the turns ratio.'],
['Chemical Engineering','What is the purpose of distillation?','Separate substances based on volatility differences',['Measure mass directly','Increase particle size','Eliminate all chemical bonds'],'Vapor-liquid equilibrium enables distillation separation.'],
['Chemical Engineering','What is a steady-state mass balance when there is no reaction or storage?','Mass inflow equals mass outflow',['Mass inflow is always zero','Mass outflow is always zero','Temperature must be zero'],'Without accumulation, total input equals total output.'],
['Chemical Engineering','What does a heat exchanger transfer?','Thermal energy between streams',['Mass only','Electrical charge only','Light only'],'Heat exchangers transfer energy due to temperature differences.'],
['Chemical Engineering','Which principle describes diffusion down a concentration gradient?','Fick’s law',['Hooke’s law','Ohm’s law','Faraday’s law'],'Fick’s law relates diffusive flux to concentration gradients.'],
['General Studies','Who is the constitutional head of an Indian state?','Governor',['Mayor','Speaker of Lok Sabha','District collector'],'The Governor is the constitutional head of a state.'],
['General Studies','Which constitutional body conducts elections to Parliament in India?','Election Commission of India',['Finance Commission','NITI Aayog','Union Public Service Commission'],'The Election Commission administers these elections.'],
['General Studies','Which layer contains most atmospheric weather?','Troposphere',['Mesosphere','Thermosphere','Exosphere'],'Most weather occurs in the troposphere.'],
['General Studies','What does GDP measure?','Value of final goods and services produced domestically over a period',['Only government income','Population density','Only exports'],'GDP measures domestic economic output over a defined period.'],
['General Studies','Which Indian river system drains into the Arabian Sea?','Narmada',['Ganga','Brahmaputra','Mahanadi'],'The Narmada flows westward to the Arabian Sea.'],
['General Studies','What does biodiversity describe?','Variety of living organisms',['Temperature only','Amount of sunlight only','Atmospheric pressure'],'Biodiversity includes genetic, species and ecosystem variety.'],
['Verbal Ability','Choose the correct phrase: Neither student ___ absent.','is',['are','were','be'],'The singular subject takes is in this sentence.'],
['Verbal Ability','Choose the nearest meaning of meticulous.','Careful',['Hasty','Uncertain','Unplanned'],'Meticulous means showing great care for details.'],
['Verbal Ability','Choose the antonym of abundant.','Scarce',['Plentiful','Ample','Numerous'],'Scarce means limited in quantity.'],
['Verbal Ability','Complete the sentence: She has lived here ___ 2020.','since',['for','during','at'],'Since indicates a starting point in time.'],
['Verbal Ability','Choose the correct sentence.','Each of the books has a cover.',['Each of the books have a cover.','Each books has a cover.','Each of the book have covers.'],'The subject each is singular.'],
['AI / ML','What is a confusion matrix used to summarize?','Classification outcomes',['File sizes','Training hardware cost','Database storage format'],'A confusion matrix counts actual and predicted classes.'],
['AI / ML','What is one-hot encoding used for?','Representing categories as indicator columns',['Sorting a dataset','Deleting all missing values','Compressing an image only'],'Each category is represented by an indicator feature.'],
['AI / ML','Why separate a test set from training data?','Estimate performance on unseen data',['Guarantee perfect accuracy','Double the model size','Prevent all noise'],'A held-out test estimates generalization performance.'],
['AI / ML','What does regularization aim to reduce?','Overfitting',['All input data','Model output dimension to zero','Training labels only'],'Regularization constrains or penalizes model complexity.'],
['Cloud / DevOps','What is a health check used for?','Determine whether a service is ready or functioning',['Change a user password','Format a disk','Create source code'],'Health checks monitor service availability or readiness.'],
['Cloud / DevOps','What is infrastructure as code?','Managing infrastructure through versioned declarative or scripted configuration',['Manually editing every server without records','Storing physical cables','Writing UI text only'],'IaC makes infrastructure repeatable and reviewable.'],
['Cloud / DevOps','Why use least privilege?','Limit access to permissions needed for a task',['Give every user admin access','Disable logging','Share all credentials'],'Limiting permissions reduces the risk of unauthorized changes.'],
['Cloud / DevOps','What does observability commonly use?','Metrics, logs and traces',['Only static images','Only IP addresses','Only invoices'],'These signals help understand system behavior.']
];
for(const q of studyFacts)studyQ(...q);
