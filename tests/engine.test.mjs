import assert from 'node:assert/strict';
import {questions} from '../dist/questions.mjs';
import{choose,assess,hasTerm,summary,report}from '../dist/engine.mjs';
assert.equal(questions.length,24);assert.equal(new Set(questions.map(q=>q.id)).size,24);
for(const role of ['Software Developer','Data / ML Engineer','Business / Analyst']){
 for(const mode of ['Mixed','Technical','Behavioral']){
 const list=choose(role,mode,2,'',8);assert.ok(list.length>0);assert.ok(list.every(q=>mode==='Technical'?q.role===role:mode==='Behavioral'?q.role==='All':q.role===role||q.role==='All'));assert.equal(new Set(list.map(q=>q.id)).size,list.length);assert.ok(choose(role,mode,1,'',8).every(q=>q.level===1))
 }}
const sql=choose('Software Developer','Technical',2,'SQL JOIN',3)[0];assert.equal(sql.id,'s2');
const full=assess(sql,'INNER JOIN returns matching rows; LEFT JOIN keeps all left rows and unmatched right values are NULL.');assert.equal(full.count,3);
const partial=assess(sql,'matching rows');assert.equal(partial.count,1);assert.equal(partial.missed.length,2);
assert.ok(assess(sql,'  ').skipped);assert.ok(!hasTerm('nullified','null'));assert.ok(hasTerm('O(n)','o(n)'));
const es=[{question:sql,answer:'matching rows',feedback:partial},{question:sql,answer:'',feedback:assess(sql,'')}];assert.deepEqual(summary(es),{answered:1,skipped:1,mentioned:1,possible:3,review:['SQL']});assert.ok(report(es,'Software Developer','Technical').includes('Keyword coverage is not factual accuracy'));
console.log('PASS: all roles, modes, difficulty filters, contextual ranking, cue detection, skipped answers and reports');
