import {tracks} from './lessons.mjs';
const q=(id,level,category,topic,prompt,choices,correct,why)=>({id,level,category,topic,prompt,choices,correct,why});
export const companies=[
{id:'all',name:'Any company',desc:'Balanced original practice across algorithms, core CS, aptitude and languages.',source:'',priority:['DSA','Technical','Aptitude']},
{id:'google',name:'Google',desc:'Public technical interview guidance emphasizes explaining your approach and solving algorithmic problems. This is our own practice mix.',source:'https://services.google.com/fh/files/misc/preparing_for_google_technical_internship_interviews.pdf',priority:['DSA','Technical']},
{id:'microsoft',name:'Microsoft',desc:'Official guidance covers algorithmic thinking, core data structures, testing and design.',source:'https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing',priority:['DSA','Technical']},
{id:'amazon',name:'Amazon',desc:'Public software-development topics emphasize problem solving, CS fundamentals and efficient coding.',source:'https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics',priority:['DSA','Technical']},
{id:'tcs',name:'TCS',desc:'Official India NQT guidance includes numerical, verbal, reasoning and coding sections for the referenced hiring drive.',source:'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring',priority:['Aptitude','DSA','Technical']},
{id:'infosys',name:'Infosys',desc:'Public HackWithInfy material includes coding and problem-solving practice. Role-specific processes vary.',source:'https://www.infosys.com/careers/hackwithinfy.html',priority:['DSA','Aptitude','Technical']},
{id:'accenture',name:'Accenture',desc:'Public recruiting guidance describes role-specific technical assessments and structured problem solving.',source:'https://www.accenture.com/in-en/careers/explore-careers/area-of-interest/journey-to-accenture',priority:['Technical','DSA','Aptitude']},
{id:'ibm',name:'IBM',desc:'Public hiring guidance notes role-dependent programming questions and coding challenges.',source:'https://www.ibm.com/careers/application-process',priority:['Technical','DSA']},
{id:'capgemini',name:'Capgemini',desc:'Official India recruitment guidance describes coding or technical assessments and behavioral interviews.',source:'https://www.capgemini.com/in-en/careers/join-capgemini/recruitment-process/',priority:['Technical','Aptitude','DSA']},
{id:'cognizant',name:'Cognizant',desc:'Official GenC information notes role-dependent communication, aptitude and technical assessments.',source:'https://careers.cognizant.com/india-en/pathways-to-cognizant/genc-program',priority:['Aptitude','Technical','DSA']},
{id:'wipro',name:'Wipro',desc:'Public early-career programs describe technical and client learning. Specific assessment formats are not verified; this is general preparation.',source:'https://careers.wipro.com/content/Early-Careers/?locale=en_in',priority:['Technical','Aptitude','DSA']},
{id:'deloitte',name:'Deloitte',desc:'Official case-interview guidance emphasizes structured analytical thinking and practical judgment; check the role requirements.',source:'https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/case-and-scenario-interview-tips.html',priority:['Aptitude','Technical','DSA']}
];
const core=[
q('e1','Easy','DSA','Array','What is the zero-based index of the third element?',['1','2','3','4'],1,'Indexes begin at 0; the third element has index 2.'),
q('e2','Easy','DSA','Stack','Which data structure follows last-in, first-out?',['Queue','Stack','Set','Tree'],1,'A stack returns the latest pushed item first.'),
q('e3','Easy','DSA','Search','Worst-case comparisons for linear search on n elements?',['1','log n','n','n²'],2,'If absent or found last, every element must be checked.'),
q('e4','Easy','DSA','Queue','Enqueue A, B, C and dequeue once. What is next?',['A','B','C','Empty'],1,'FIFO removes A first, leaving B at the front.'),
q('e5','Easy','Technical','SQL','Which clause filters rows before grouping?',['WHERE','HAVING','ORDER BY','GROUP BY'],0,'WHERE filters input rows; HAVING filters grouped results.'),
q('e6','Easy','Technical','Testing','A shipping fee becomes free at ₹500. Which set best tests the boundary?',['₹100 only','₹499, ₹500, ₹501','₹0 only','₹500, ₹500'],1,'Below, at and above the threshold test the three important boundary cases.'),
q('e7','Easy','Technical','Git','What does a commit record?',['A network connection','A snapshot of tracked changes','A file permission grant','A DNS entry'],1,'A commit records a versioned snapshot and metadata.'),
q('e8','Easy','Technical','HTTP','Which HTTP status generally means successful request?',['200','404','500','401'],0,'200 OK indicates success for that HTTP request.'),
q('e9','Easy','Aptitude','Numerical','A ₹600 item is discounted by 15%. New price?',['₹510','₹515','₹540','₹585'],0,'15% of 600 is 90; subtract from 600.'),
q('e10','Easy','Aptitude','Reasoning','Find the next term: 3, 6, 12, 24, ?',['30','36','48','54'],2,'Each term doubles the previous value.'),
q('e11','Easy','Aptitude','Verbal','Choose the sentence with correct subject–verb agreement.',['The data analyst work today.','The analyst works today.','The analyst working today.','The analysts works today.'],1,'The singular subject analyst takes works.'),
q('e12','Easy','Aptitude','Numerical','If 3 notebooks cost ₹90, what do 7 cost at the same unit price?',['₹210','₹190','₹270','₹630'],0,'One notebook costs ₹30; seven cost ₹210.'),
q('m1','Medium','DSA','Binary search','For n sorted distinct elements, a binary search uses which worst-case time?',['O(n²)','O(n)','O(log n)','O(1)'],2,'Each step cuts the remaining search range approximately in half.'),
q('m2','Medium','DSA','Two pointers','Sorted values [1,3,6,9], target 10. Which pair matches?',['3+6','1+9','6+9','1+3'],1,'The two endpoints 1 and 9 sum to 10.'),
q('m3','Medium','DSA','Hash map','A hash map with good hashing has expected lookup time?',['O(n)','O(1)','O(n log n)','Always O(log n)'],1,'Expected/amortized hash table lookup is constant under reasonable hashing/load assumptions; worst case can differ.'),
q('m4','Medium','DSA','Dynamic programming','Maximum contiguous sum of [-2,4,-1,3,-8]?',['4','6','7','3'],1,'The segment [4,-1,3] sums to 6.'),
q('m5','Medium','Technical','SQL','For a LEFT JOIN, a left row with no match has what?',['Omitted','NULL right-side columns','A duplicate right row','A database error'],1,'A left outer join preserves unmatched left rows and fills right-side fields with NULL.'),
q('m6','Medium','Technical','Concurrency','Which protects a critical section from simultaneous access?',['A mutex','A comment','A string literal','A URL'],0,'A mutex grants mutually exclusive access to the protected region.'),
q('m7','Medium','Technical','ML','Training error drops while validation error rises. Likely issue?',['Underfitting only','Overfitting','No issue possible','Data encrypted'],1,'The model may be fitting training-specific patterns instead of generalizing.'),
q('m8','Medium','Technical','OOP','Why hide mutable fields behind controlled methods?',['It guarantees parallelism','To enforce invariants','To make all fields static','To increase network speed'],1,'Controlled updates help maintain valid object states.'),
q('m9','Medium','Aptitude','Numerical','A job takes A 6 hours and B 3 hours alone. Working together?',['1 hour','2 hours','3 hours','4.5 hours'],1,'Combined rate is 1/6 + 1/3 = 1/2 job/hour; time 2 hours.'),
q('m10','Medium','Aptitude','Reasoning','All coders are learners. Some learners are teachers. Which follows?',['All coders teach','Some coders teach necessarily','All teachers code','No necessary coder–teacher relationship'],3,'The learner sets may or may not overlap in the coder and teacher subsets.'),
q('m11','Medium','Aptitude','Numerical','₹1,000 grows 10% then shrinks 10%. Final amount?',['₹1000','₹990','₹980','₹1100'],1,'1,000 × 1.1 × 0.9 = 990.'),
q('m12','Medium','Aptitude','Reasoning','If each step adds successive odd numbers, 1, 4, 9, 16, ?',['20','24','25','32'],2,'These are consecutive squares; next is 5² = 25.'),
q('h1','Hard','DSA','Dynamic programming','Unlimited coins [1,3,4], target 6. Minimum coins?',['1','2','3','6'],1,'3+3 uses two coins; a greedy 4+1+1 uses three.'),
q('h2','Hard','DSA','LIS','Longest strictly increasing subsequence length of [3,1,2,5,4,7]?',['3','4','5','6'],1,'For example [1,2,4,7] has length four.'),
q('h3','Hard','DSA','Graph','In an unweighted graph, which traversal finds minimum edge-count paths?',['Depth-first search','Breadth-first search','Inorder tree traversal','Hashing'],1,'BFS explores vertices in increasing distance from the start.'),
q('h4','Hard','DSA','Complexity','A dynamic program has n states and checks all prior states per state. Worst-case time?',['O(n)','O(n log n)','O(n²)','O(2ⁿ)'],2,'The work sums 0+1+…+(n−1), which is quadratic.'),
q('h5','Hard','Technical','SQL','Why may adding WHERE right.id IS NOT NULL after a LEFT JOIN change its preservation of unmatched left rows?',['WHERE filters out NULL rows','It always changes table schema','It changes sorting only','SQL does not allow WHERE'],0,'Unmatched left rows have NULL right.id and fail the filter.'),
q('h6','Hard','Technical','Systems','Which invariant makes retrying an idempotent request safer?',['Every retry creates another record','Repeated equivalent requests have the same intended effect','It always runs offline','It requires no authentication'],1,'Idempotency concerns the intended server-side effect of repeated equivalent requests.'),
q('h7','Hard','Technical','ML','Why fit preprocessing only on training split before evaluating?',['To use fewer labels','To prevent test-derived information leaking into training','To ensure perfect recall','To remove all bias'],1,'Using test information during fitting invalidates a clean evaluation.'),
q('h8','Hard','Technical','Testing','A migration implements identical responses for 120 fixtures. What does that establish?',['All possible inputs match','The sampled cases matched under tested conditions','Every production deployment works','No future regression possible'],1,'Finite fixtures establish observed parity only, not exhaustive behavior.'),
q('h9','Hard','Aptitude','Probability','Two fair independent dice are rolled. Probability sum is 7?',['1/12','1/6','1/7','1/3'],1,'Six ordered outcomes out of 36 yield seven.'),
q('h10','Hard','Aptitude','Numerical','A tank fills in 4 hours and drains in 6 hours. Both open from empty, fill time?',['2h','10h','12h','24h'],2,'Net rate 1/4−1/6=1/12 tank/hour.'),
q('h11','Hard','Aptitude','Reasoning','A key lies in one of three boxes. Exactly one statement is true: A: key is in B; B: key is not in B; C: key is in A. What can you conclude?',['Key must be A','Key cannot be A; B or C possible','Key must be B','Key must be C'],1,'A and B are complementary, so exactly one of them is always true; C must be false.'),
q('h12','Hard','Aptitude','Numerical','An average of five values is 18. Remove a value of 10. New average?',['16','18','20','22'],2,'Total 90; remaining 80 divided by four is 20.')
];
export const testBank=[...core,...tracks.flatMap(t=>t.lessons.map(l=>q('lesson-'+l.id,({Beginner:'Easy',Intermediate:'Medium',Advanced:'Hard'})[l.level],'Language',t.name,l.question+'\n\n'+l.code,l.choices,l.correct,l.why)))];
const priority=(c,category)=>{const i=c.priority.indexOf(category==='Language'?'Technical':category);return i<0?0:3-i};
function rand(seed){let s=(Number(seed)>>>0)||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
export function makeTest({level='Easy',company='all',category='Mixed',language='',count=10,seed=1}={}){
 const pack=companies.find(c=>c.id===company)||companies[0],r=rand(seed);
 let pool=testBank.filter(x=>x.level===level&&(category==='Mixed'||x.category===category)&&(!language||x.category!=='Language'||x.topic===language));
 // Weighted random sampling retains variety. Company weights are our original study mix, not an official exam model.
 pool=pool.map(q=>({q,rank:-Math.log(Math.max(1e-8,r()))/(1+priority(pack,q.category))})).sort((a,b)=>a.rank-b.rank).map(x=>x.q);
 return pool.slice(0,Math.max(1,Math.min(20,Number(count)||10))).map(q=>{
  const order=q.choices.map((choice,i)=>({choice,i,rand:r()})).sort((a,b)=>a.rand-b.rand);
  return {...q,choices:order.map(o=>o.choice),correct:order.findIndex(o=>o.i===q.correct)};
 });
}
export function grade(test,answers){
 return test.map(q=>({id:q.id,category:q.category,topic:q.topic,prompt:q.prompt,chosen:Number.isInteger(answers[q.id])?q.choices[answers[q.id]]||null:null,expected:q.choices[q.correct],correct:answers[q.id]===q.correct,why:q.why}));
}
