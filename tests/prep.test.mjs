import assert from 'node:assert/strict';
import {companies,testBank,makeTest,grade} from '../dist/prep-data.mjs';
import {problems,languages} from '../dist/dsa-data.mjs';
assert.equal(testBank.length,90);assert.equal(companies.length,12);assert.equal(problems.length,9);assert.equal(Object.keys(languages).length,16);
assert.equal(new Set(testBank.map(q=>q.id)).size,testBank.length);
for(const q of testBank){assert.ok(q.correct>=0&&q.correct<q.choices.length);assert.ok(q.why&&q.prompt);}
for(const level of ['Easy','Medium','Hard'])for(const company of companies){
 const test=makeTest({level,company:company.id,seed:42,count:10});assert.equal(test.length,10);assert.equal(new Set(test.map(q=>q.id)).size,10);assert.ok(test.every(q=>q.level===level));
 const answers=Object.fromEntries(test.map(q=>[q.id,q.correct]));const result=grade(test,answers);assert.ok(result.every(q=>q.correct));assert.ok(grade(test,{}).every(q=>q.chosen===null&&!q.correct));
 for(const t of test){const source=testBank.find(q=>q.id===t.id);assert.equal(t.choices[t.correct],source.choices[source.correct]);}
}
assert.equal(makeTest({count:20,category:'Language',language:'Rust',level:'Hard',seed:2}).length,1);
for(const p of problems){assert.equal(Object.keys(p.solutions).length,16);assert.ok(p.cases.length>=4);assert.ok(p.approach&&p.complexity&&p.hint);for(const s of Object.values(p.solutions))assert.ok(s.includes('solve')||s.includes('Solve'))}
console.log('PASS 90 test questions, 11 company + general tracks, randomized answers, grading, 9 × 16 DSA solutions.');
