import assert from 'node:assert/strict';
import fs from 'node:fs';
import {model,classify,relevance} from '../dist/nlp.mjs';
import {choose,nextQuestion,assess,stats} from '../dist/engine.mjs';
const fixtures=JSON.parse(fs.readFileSync(new URL('../ml/heldout-results.json',import.meta.url),'utf8'));
let correct=0,top3=0;
for(const f of fixtures.predictions){const r=classify(f.answer);assert.deepEqual(r.top.slice(0,3).map(t=>t.id),f.top3);for(let i=0;i<r.top.length;i++)assert.ok(Math.abs(r.top[i].prob-f.probs[model.classes.indexOf(r.top[i].id)])<1e-7);if(r.top[0].id===f.label)correct++;if(r.top.slice(0,3).some(x=>x.id===f.label))top3++}
assert.equal(correct,model.metrics.top1_correct);assert.equal(top3,model.metrics.top3_correct);
assert.equal(relevance('s2','A left outer join preserves unmatched left records with null values whereas an inner join selects matches.').status,'related');
assert.equal(relevance('s2','zzxxqv').status,'uncertain');
assert.notEqual(relevance('s2','I cooked rice with lentils for dinner yesterday').status,'related');
const pool=choose('Software Developer','Mixed',2,'SQL JOIN',30);
const first=nextQuestion(pool,[],2,'Mixed');const entry={question:first,answer:'',feedback:assess(first,''),seconds:20};
const second=nextQuestion(pool,[entry],2,'Mixed',true);assert.notEqual(first.id,second.id);assert.equal(second.level,1);assert.equal(stats([entry]).seconds,20);
console.log('PASS: browser inference matches Python model on all '+fixtures.predictions.length+' held-out answers; adaptive practice, uncertainty and statistics.');
