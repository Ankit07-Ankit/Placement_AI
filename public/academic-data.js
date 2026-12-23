// Original academic and interview revision material; not official examination papers.
const academicTracks=[
['Pharmacy','B.Pharm / D.Pharm / Pharmacy','Pharmacy Fundamentals',['Pharmaceutics','Pharmacology basics','Pharmaceutical chemistry','Quality control','GMP','Documentation'],[
['What is pharmaceutics?','Pharmaceutics studies how a drug substance is formulated into a dosage form, considering stability, delivery and quality.',['formulation','dosage form','stability','quality']],
['How do pharmacokinetics and pharmacodynamics differ?','Pharmacokinetics concerns absorption, distribution, metabolism and excretion. Pharmacodynamics concerns the effects of a drug on the body.',['absorption','distribution','metabolism','excretion','effects']],
['Why are standard operating procedures important?','SOPs document consistent procedures, responsibilities and records so work can be performed reproducibly and reviewed for quality.',['procedures','records','consistency','quality']],
['What is pharmaceutical quality assurance?','Quality assurance is the planned system ensuring processes and products meet defined quality standards; quality control tests specific characteristics.',['processes','standards','quality control','testing']],
['What is the difference between a suspension and an emulsion?','A suspension disperses solid particles in a liquid; an emulsion disperses droplets of one immiscible liquid in another.',['solid particles','liquid','droplets','immiscible']],
['Why is batch documentation important?','A batch record provides traceability of materials, process steps, checks and deviations for quality review.',['traceability','materials','process','deviations']]
]],
['B.Sc. Sciences','B.Sc. Physics','Physical Sciences',['Mechanics','Optics','Electromagnetism','Thermodynamics','Measurement','Lab reports'],[
['State conservation of energy.','Energy is conserved in an isolated system; it can transform between forms without being created or destroyed.',['energy','isolated','transform','conserved']],
['What is interference of waves?','Interference occurs when waves superpose, producing constructive or destructive patterns depending on phase.',['waves','superposition','phase','constructive','destructive']],
['Distinguish scalar and vector quantities.','A scalar has magnitude only; a vector has magnitude and direction.',['magnitude','direction','vector']],
['Why report measurement uncertainty?','Uncertainty describes the range of plausible values associated with a measurement and helps evaluate precision and agreement.',['measurement','range','precision','agreement']]
]],
['B.Sc. Sciences','B.Sc. Chemistry','Physical Sciences',['Atomic structure','Chemical bonding','Equilibrium','Organic chemistry','Analytical chemistry','Lab safety'],[
['What is a covalent bond?','A covalent bond involves shared electron pairs between atoms. Bond properties depend on electronic structure.',['shared','electron','atoms']],
['Explain chemical equilibrium.','At dynamic equilibrium forward and reverse reaction rates are equal, so macroscopic concentrations remain constant.',['forward','reverse','rates','concentrations']],
['What does chromatography separate?','Chromatography separates components through their different interactions with stationary and mobile phases.',['components','stationary','mobile','interactions']],
['What is a catalyst?','A catalyst provides a reaction pathway with a lower activation energy and is regenerated in the overall process.',['pathway','activation energy','regenerated']]
]],
['B.Sc. Sciences','B.Sc. Mathematics','Mathematics & Statistics',['Algebra','Calculus','Linear algebra','Probability','Differential equations','Proof writing'],[
['What is a derivative?','A derivative measures the instantaneous rate of change of a function, geometrically the tangent slope when it exists.',['rate of change','function','tangent','slope']],
['What is a matrix determinant?','A determinant is a scalar associated with a square matrix; a nonzero determinant indicates invertibility.',['scalar','square matrix','nonzero','invertibility']],
['What is conditional probability?','Conditional probability measures an event given another event; P(A given B) equals P(A and B) divided by P(B), if P(B) is positive.',['event','given','intersection','probability']],
['What is mathematical induction?','Prove a base case and an inductive step showing truth for n implies truth for n+1.',['base case','inductive step','implies']]
]],
['B.Sc. Sciences','B.Sc. Biology / Zoology / Botany','Life Sciences',['Cell biology','Genetics','Ecology','Plant physiology','Animal physiology','Lab observation'],[
['How do mitosis and meiosis differ?','Mitosis generally produces genetically similar daughter cells; meiosis reduces chromosome number and contributes to genetic variation.',['daughter cells','chromosomes','variation']],
['What is photosynthesis?','Photosynthesis converts light energy into chemical energy using carbon dioxide and water, with oxygen released in oxygenic photosynthesis.',['light','chemical energy','carbon dioxide','oxygen']],
['What is natural selection?','Heritable traits that affect reproductive success can become more or less common in a population across generations.',['heritable','reproductive','population','generations']],
['What is an ecosystem?','An ecosystem includes organisms and physical surroundings interacting through energy flow and nutrient cycling.',['organisms','environment','energy','nutrients']]
]],
['B.Sc. Sciences','B.Sc. Biotechnology / Microbiology','Life Sciences',['Cells','DNA','Enzymes','Microbiology','Bioprocess concepts','Lab documentation'],[
['What is DNA?','DNA is a nucleic acid whose nucleotide sequence stores genetic information. Complementary base pairing supports replication.',['nucleotides','genetic information','base pairing','replication']],
['What is an enzyme?','An enzyme is a biological catalyst that accelerates a reaction by lowering activation energy.',['biological catalyst','reaction','activation energy']],
['Why use controls in experiments?','Controls provide comparison conditions so observed effects can be interpreted relative to a baseline.',['comparison','baseline','effects','experiment']],
['What is aseptic technique in principle?','Aseptic practice aims to prevent unwanted contamination through controlled handling, clean environments and documented procedures.',['contamination','handling','clean','procedures']]
]],
['B.Sc. Sciences','B.Sc. Statistics / Data Analytics','Mathematics & Statistics',['Probability','Sampling','Descriptive statistics','Hypothesis testing','Regression','Data visualization'],[
['Compare mean and median.','The mean is the arithmetic average; the median is the middle ordered observation and is generally less sensitive to outliers.',['average','middle','ordered','outliers']],
['What is sampling bias?','Sampling bias occurs when selection makes a sample systematically unrepresentative of the target population.',['selection','sample','population','unrepresentative']],
['What is a confidence interval?','A confidence interval is constructed by a procedure designed to cover a population parameter at a stated long-run frequency under assumptions.',['parameter','procedure','frequency','assumptions']],
['Does correlation imply causation?','No. Correlation measures association; causal claims require appropriate design and evidence accounting for alternative explanations.',['association','causal','evidence','design']]
]],
['B.Sc. Sciences','B.Sc. Computer Science / IT','Coding',['Programming','DBMS','Operating systems','Computer networks','Algorithms','Projects'],[
['What is an operating system?','An operating system manages hardware resources, processes, memory and files and provides services to applications.',['hardware','processes','memory','files']],
['What is a relational database?','A relational database represents data in tables with rows and columns and uses keys and constraints to relate records.',['tables','rows','columns','keys']],
['What is an algorithm?','An algorithm is a finite sequence of well-defined steps for solving a problem or computing a result.',['finite','steps','problem','result']],
['What is a computer network?','A network is a set of connected devices that exchange data using agreed communication protocols.',['devices','data','protocols']]
]],
['B.Tech Engineering','B.Tech CSE / IT / AI & ML','Coding',['Programming','Data structures','DBMS','Networks','Machine learning','Software projects'],[
['Explain computational complexity.','Complexity estimates how resources such as time and space grow as input size increases, often using asymptotic notation.',['time','space','input size','asymptotic']],
['What is an API?','An API is a defined interface that enables software components to exchange data or request functionality under an agreed contract.',['interface','components','data','contract']],
['What is model validation?','Validation evaluates a trained model using held-out data to tune choices and estimate performance without using the final test set.',['held-out','tune','performance','test set']],
['What is version control?','Version control records changes over time and supports collaboration, branching, history and reverting changes.',['changes','collaboration','branching','history']]
]],
['B.Tech Engineering','B.Tech Electronics & Communication (ECE)','Engineering Fundamentals',['Circuits','Digital logic','Analog electronics','Signals','Communication systems','Embedded basics'],[
['What is the difference between analog and digital signals?','Analog signals represent continuously varying quantities; digital signals represent discrete states or sampled encoded values.',['continuous','discrete','states','sampled']],
['Explain a logic gate.','A logic gate implements a Boolean operation on binary inputs to produce an output, for example AND or OR.',['Boolean','binary','inputs','output']],
['What is modulation?','Modulation varies a carrier property according to a message signal so information can be represented for transmission.',['carrier','message','signal','transmission']],
['What is an operational amplifier?','An op amp is a high-gain differential amplifier used in circuits with feedback for operations such as amplification and filtering.',['differential','amplifier','feedback','filtering']]
]],
['B.Tech Engineering','B.Tech Electrical / EEE','Engineering Fundamentals',['Circuit theory','Electrical machines','Power systems','Control theory','Measurements','Energy efficiency'],[
['State Ohm’s law.','For an ohmic conductor under constant physical conditions, voltage equals current multiplied by resistance.',['voltage','current','resistance']],
['What is electromagnetic induction?','A changing magnetic flux through a circuit induces an electromotive force.',['magnetic flux','changing','electromotive force']],
['Compare AC and DC conceptually.','Alternating current changes direction periodically, whereas direct current maintains one direction.',['alternating','direction','periodically','direct']],
['What is feedback in control systems?','Feedback compares measured output with a reference and uses the error to adjust system behavior.',['output','reference','error','adjust']]
]],
['B.Tech Engineering','B.Tech Mechanical / Production','Engineering Fundamentals',['Mechanics','Thermodynamics','Materials','Manufacturing','CAD','Quality'],[
['What is stress and strain?','Stress is force per unit area; strain is normalized deformation, often change in length divided by original length.',['force','area','deformation','length']],
['State the first law of thermodynamics.','The change in internal energy equals heat added to a system minus work done by the system using that sign convention.',['internal energy','heat','work']],
['What is a factor of safety?','A factor of safety compares an allowable or failure-related capacity to an expected demand in a specified engineering design context.',['capacity','demand','design']],
['What is preventive maintenance?','Preventive maintenance is scheduled inspection and service to reduce the likelihood of failures.',['scheduled','inspection','service','failures']]
]],
['B.Tech Engineering','B.Tech Civil / Construction','Engineering Fundamentals',['Structures','Concrete','Surveying','Geotechnical basics','Transportation','Project planning'],[
['Compare tension and compression.','Tension pulls material apart; compression pushes material together, producing distinct stress states.',['tension','pull','compression','push','stress']],
['What is surveying?','Surveying measures positions, distances and elevations to represent land features and support planning and construction.',['positions','distances','elevations','planning']],
['Why is drainage important in civil engineering?','Drainage manages water flow and reduces water accumulation, erosion and damage to infrastructure.',['water','flow','erosion','infrastructure']],
['What is a project schedule?','A project schedule organizes activities, durations, dependencies and milestones for coordinating work.',['activities','durations','dependencies','milestones']]
]],
['B.Tech Engineering','B.Tech Chemical / Petroleum','Engineering Fundamentals',['Mass balance','Energy balance','Fluid mechanics','Heat transfer','Separation','Process safety concepts'],[
['What is a mass balance?','A mass balance accounts for mass entering, leaving, accumulating and, for species balances, generation or consumption.',['entering','leaving','accumulation','mass']],
['What is heat transfer?','Heat transfer is energy transfer caused by temperature differences, through conduction, convection or radiation.',['temperature','conduction','convection','radiation']],
['What is a unit operation?','A unit operation is a physical processing step such as separation, mixing or heat exchange.',['physical','processing','separation','mixing']],
['Why use process flow diagrams?','Process flow diagrams communicate major equipment and stream connections to understand a process.',['equipment','streams','connections','process']]
]],
['B.Tech Engineering','B.Tech Aerospace / Aeronautical','Engineering Fundamentals',['Fluid mechanics','Aerodynamics','Structures','Thermodynamics','Materials','Design concepts'],[
['What is lift in aerodynamics?','Lift is the aerodynamic force perpendicular to the relative fluid flow, associated with pressure and shear distributions over a body.',['force','perpendicular','flow','pressure']],
['What is drag?','Drag is aerodynamic resistance acting parallel and opposite to relative motion through a fluid.',['resistance','opposite','motion','fluid']],
['Why use lightweight structural materials?','A high strength-to-weight ratio can reduce mass while meeting load and durability requirements.',['strength','weight','mass','load']],
['What is a wind tunnel used for?','A wind tunnel provides controlled airflow for measuring aerodynamic forces and observing flow around models.',['airflow','measuring','forces','models']]
]],
['B.Tech Engineering','B.Tech Automobile / Mechatronics / Robotics','Engineering Fundamentals',['Mechanics','Sensors','Actuators','Control systems','Design','Testing'],[
['How do sensors and actuators differ?','Sensors measure physical properties and produce signals; actuators convert command signals into physical action.',['measure','signal','command','action']],
['What is closed-loop control?','Closed-loop control uses feedback from measured output to reduce the difference between actual and desired behavior.',['feedback','measured','desired','difference']],
['What is a gear ratio?','A gear ratio relates gear tooth counts and rotational speeds, influencing speed and torque between gears.',['tooth','speed','torque']],
['What is systems integration?','Systems integration combines mechanical, electronic and software components and verifies that interfaces work together.',['components','interfaces','verify','software']]
]],
['B.Tech Engineering','B.Tech Instrumentation & Control','Engineering Fundamentals',['Measurement','Sensors','Signal conditioning','Control systems','Calibration','Data logging'],[
['What is calibration?','Calibration compares an instrument indication to a reference standard under specified conditions to establish measurement relationships.',['instrument','reference','standard','measurement']],
['Compare accuracy and precision.','Accuracy concerns agreement with a reference; precision concerns agreement among repeated measurements.',['reference','repeated','measurements','agreement']],
['What is signal conditioning?','Signal conditioning modifies measurement signals, for example by amplification or filtering, so they can be processed appropriately.',['measurement','amplification','filtering','processed']],
['What is a setpoint?','A setpoint is the desired reference value of a controlled variable.',['desired','reference','controlled','variable']]
]],
['B.Tech Engineering','B.Tech Biomedical / Biotechnology','Life Sciences',['Biology basics','Biomaterials','Instrumentation','Biomechanics','Data analysis','Ethical design'],[
['What is biocompatibility?','Biocompatibility describes whether a material performs appropriately with a host response for a specified application.',['material','host','response','application']],
['What is biomechanics?','Biomechanics applies mechanical principles to biological structures and movement.',['mechanical','biological','structures','movement']],
['Why validate a measurement device?','Validation provides evidence the device meets defined requirements for its intended use, with appropriate tests and documented limits.',['evidence','requirements','tests','limits']],
['What is an experimental control?','A control provides a reference comparison that helps distinguish the effect being studied from other factors.',['reference','comparison','effect','factors']]
]],
['B.Tech Engineering','B.Tech Materials / Metallurgy / Mining','Engineering Fundamentals',['Materials properties','Phase diagrams','Geology basics','Testing','Resource efficiency','Quality'],[
['What is ductility?','Ductility is the ability of a material to undergo plastic deformation before fracture.',['plastic','deformation','fracture']],
['What is a phase diagram?','A phase diagram shows stable phases under variables such as temperature, composition and pressure.',['phases','temperature','composition','pressure']],
['What is corrosion?','Corrosion is material deterioration through chemical or electrochemical interaction with its environment.',['deterioration','chemical','electrochemical','environment']],
['Why characterize materials?','Characterization measures properties, structure and composition to inform material selection and quality.',['properties','structure','composition','selection']]
]],
['B.Tech Engineering','B.Tech Agriculture / Environmental','Life Sciences',['Soil science','Water resources','Ecology','Environmental monitoring','Sustainability','Data analysis'],[
['What is soil texture?','Soil texture describes the relative proportions of sand, silt and clay particles.',['sand','silt','clay','proportions']],
['What is a watershed?','A watershed is a land area that drains water to a shared outlet.',['land','drains','water','outlet']],
['What is biodiversity?','Biodiversity includes variation among genes, species and ecosystems.',['genes','species','ecosystems','variation']],
['Why monitor environmental indicators?','Indicators help observe environmental conditions, changes over time and progress toward defined objectives.',['conditions','changes','time','objectives']]
]],
['B.Tech Engineering','B.Tech Other Engineering Branches','Engineering Fundamentals',['Engineering mathematics','Scientific fundamentals','Measurement','Design principles','Projects','Communication'],[
['How would you explain your final-year project?','Describe the problem, requirements, your contribution, design choices, testing and outcome.',['problem','requirements','contribution','testing','outcome']],
['What is an engineering trade-off?','A trade-off balances competing requirements such as cost, reliability, performance and resource use.',['requirements','cost','reliability','performance']],
['Why are units important in engineering calculations?','Consistent units support meaningful calculations and allow dimensional checks for errors.',['units','consistent','dimensional','errors']],
['How do you validate an engineering design?','Define requirements, test a prototype or model, compare results with criteria and document limitations.',['requirements','test','criteria','limitations']]
]],
['Government Exams','SSC / Railway Exams','General Studies',['Quantitative aptitude','Reasoning','English','General science','Static GK','Revision'],[
['How would you approach a percentage problem?','Identify the base quantity, express the percentage as a fraction of one hundred, and calculate the requested change.',['base','fraction','hundred','change']],
['How do you identify a number series pattern?','Compare differences, ratios or position-dependent operations, then check the rule against every known term.',['differences','ratios','pattern','check']],
['What is the purpose of the Constitution?','A constitution establishes the framework of government, powers, rights and duties.',['government','powers','rights','duties']],
['What is sustainable development?','It aims to meet present needs while considering the ability of future generations to meet theirs.',['present','needs','future','generations']]
]],
['Government Exams','Banking / Insurance Exams','Mathematics & Statistics',['Aptitude','Reasoning','English','Data interpretation','Banking terminology','Revision'],[
['What is the role of a bank in an economy?','Banks provide deposit and payment services, facilitate credit and support financial intermediation under regulation.',['deposit','payments','credit','regulation']],
['What is inflation?','Inflation is a sustained increase in the general price level, reducing purchasing power of money.',['price level','increase','purchasing power']],
['How do you interpret a bar chart?','Read the axes and units, compare bar magnitudes and use the scale to calculate differences or proportions.',['axes','units','scale','compare']],
['How would you handle a customer query professionally?','Listen, clarify the issue, check accurate information, protect privacy and communicate the next step.',['listen','clarify','accurate','privacy']]
]],
['Government Exams','UPSC / State PSC Foundation','General Studies',['Polity','History','Geography','Economics','Environment','Ethics and communication'],[
['What is federalism?','Federalism divides constitutional governing powers between levels of government.',['constitutional','powers','levels','government']],
['Why is separation of powers important?','It distributes authority across institutions and supports checks and balances to limit concentration of power.',['authority','institutions','checks','balances']],
['What is the difference between weather and climate?','Weather describes short-term atmospheric conditions; climate describes long-term patterns and averages.',['short-term','atmospheric','long-term','patterns']],
['How would you discuss a public policy fairly?','Identify the issue, evidence, affected groups, benefits, costs, implementation challenges and uncertainties.',['evidence','groups','benefits','costs','uncertainties']]
]],
];
// Academic quizzes use only conceptual and general-education material.
const academicTests=[
['Pharmacy Fundamentals','Which term describes formulation into dosage forms?',['Pharmaceutics','Ecology','Geometry','Astronomy'],0,'Pharmaceutics studies dosage form formulation and quality.'],
['Pharmacy Fundamentals','Which process is part of pharmacokinetics?',['Distribution','Photosynthesis','Magnetism','Crystallography only'],0,'Distribution is one part of absorption, distribution, metabolism and excretion.'],
['Pharmacy Fundamentals','What does SOP stand for?',['Standard operating procedure','Scientific output percentage','Sample observation point','System optic power'],0,'SOP stands for standard operating procedure.'],
['Pharmacy Fundamentals','Which is a quality-control activity?',['Testing a specified product characteristic','Ignoring documentation','Removing all labels','Changing records without review'],0,'Quality control evaluates product characteristics against specifications.'],
['Pharmacy Fundamentals','What is an emulsion?',['A dispersion of droplets of one liquid in another','A pure metallic element','A vacuum','A single crystal only'],0,'Emulsions contain immiscible liquid phases.'],
['Pharmacy Fundamentals','Why retain batch records?',['Traceability and quality review','To hide process deviations','To replace all checks','To erase material identities'],0,'Documentation supports traceability.'],
['Physical Sciences','What is the SI unit of force?',['Newton','Watt','Pascal','Joule'],0,'A newton is the SI unit of force.'],
['Physical Sciences','What is a scalar quantity?',['Mass','Velocity','Force','Displacement'],0,'Mass has magnitude without direction.'],
['Physical Sciences','Which particle carries negative electric charge?',['Electron','Proton','Neutron','Photon'],0,'Electrons have negative electric charge.'],
['Physical Sciences','Chemical equilibrium involves which condition?',['Equal forward and reverse reaction rates','Zero molecules','No reaction ever','Identical reactant and product masses always'],0,'Dynamic equilibrium has equal reaction rates.'],
['Physical Sciences','Which process separates components using stationary and mobile phases?',['Chromatography','Induction','Reflection','Condensation only'],0,'Chromatography relies on different phase interactions.'],
['Physical Sciences','What is the SI unit of frequency?',['Hertz','Metre','Kilogram','Kelvin'],0,'Hertz measures cycles per second.'],
['Life Sciences','Which molecule stores hereditary information in most organisms?',['DNA','Water','Oxygen','Sodium chloride'],0,'DNA stores genetic information.'],
['Life Sciences','What is an enzyme?',['Biological catalyst','Planet','Mineral only','Electrical circuit'],0,'Enzymes catalyze biochemical reactions.'],
['Life Sciences','Which organelle is associated with photosynthesis in plants?',['Chloroplast','Nucleus only','Ribosome','Golgi apparatus'],0,'Chloroplasts contain photosynthetic machinery.'],
['Life Sciences','An ecosystem includes what?',['Organisms and their environment','Only animals','Only weather','Only rocks'],0,'Ecosystems include living and physical components.'],
['Life Sciences','What is the main purpose of experimental controls?',['Provide comparison conditions','Guarantee a desired result','Avoid documentation','Eliminate all observations'],0,'Controls help interpret observed effects.'],
['Life Sciences','Which process generally halves chromosome number?',['Meiosis','Mitosis','Diffusion','Transpiration'],0,'Meiosis produces cells with reduced chromosome number.'],
['Mathematics & Statistics','What is the derivative of x²?',['2x','x','x³','2'],0,'The power rule gives 2x.'],
['Mathematics & Statistics','What is the median of 2, 7, 10?',['7','2','10','19'],0,'7 is the middle value.'],
['Mathematics & Statistics','A fair coin is flipped once. Probability of heads?',['1/2','1','0','1/4'],0,'Two equally likely outcomes give probability 1/2.'],
['Mathematics & Statistics','A square matrix with a nonzero determinant is what?',['Invertible','Always zero','Always diagonal','Not square'],0,'A nonzero determinant implies invertibility.'],
['Mathematics & Statistics','What is the sum of angles in a Euclidean triangle?',['180 degrees','90 degrees','270 degrees','360 degrees'],0,'The angles sum to 180 degrees.'],
['Mathematics & Statistics','Which value is typically more resistant to a single extreme outlier?',['Median','Mean','Sum','Range'],0,'The median depends on order rather than magnitude of extremes.'],
['Engineering Fundamentals','Ohm’s law relates voltage, current and what?',['Resistance','Volume','Temperature only','Mass'],0,'V = IR for an ohmic element.'],
['Engineering Fundamentals','Stress is force divided by what?',['Area','Time','Mass','Velocity'],0,'Stress has units of force per area.'],
['Engineering Fundamentals','Which heat transfer mode involves electromagnetic waves?',['Radiation','Conduction','Convection','Diffusion alone'],0,'Thermal radiation can travel through a vacuum.'],
['Engineering Fundamentals','What does CAD stand for?',['Computer-aided design','Current analog data','Control axis division','Chemical analysis density'],0,'CAD supports engineering design using computers.'],
['Engineering Fundamentals','Which input provides closed-loop feedback?',['Measured output','Only a fixed timer','A random number','An unrecorded change'],0,'Closed-loop systems use measured output to adjust behavior.'],
['Engineering Fundamentals','Why use dimensional analysis?',['Check consistency of units','Avoid measurement','Replace all testing','Guarantee a design is safe'],0,'Dimensional analysis checks compatibility of units.'],
['General Studies','Which institution makes laws in a parliamentary democracy?',['Legislature','Library','Meteorological station','Museum'],0,'Legislatures deliberate and enact legislation.'],
['General Studies','What is the capital of Rajasthan?',['Jaipur','Udaipur','Jodhpur','Kota'],0,'Jaipur is the capital of Rajasthan.'],
['General Studies','Which gas is most abundant in Earth’s atmosphere?',['Nitrogen','Oxygen','Carbon dioxide','Helium'],0,'Nitrogen makes up the largest share.'],
['General Studies','What is a renewable energy source?',['Solar radiation','Coal','Natural gas','Petroleum'],0,'Solar energy is replenished naturally.'],
['General Studies','What does inflation describe?',['A rise in the general price level','A change in Earth’s orbit','A type of rainfall','A decrease in all quantities'],0,'Inflation describes rising general prices.'],
['General Studies','Which is a constitutional value of democratic governance?',['Rule of law','Arbitrary rule','No accountability','No public institutions'],0,'Rule of law means authority is subject to law.'],
['General Studies','Which planet is often called the Red Planet?',['Mars','Jupiter','Venus','Neptune'],0,'Iron-rich surface material gives Mars a reddish appearance.'],
['General Studies','Which is a tropical major monsoon region in Asia?',['Indian subcontinent','Arctic Ocean','Antarctic plateau','Greenland interior'],0,'South Asia experiences seasonal monsoon circulation.'],
];
