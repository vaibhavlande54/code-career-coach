import assert from 'node:assert/strict';
import fs from 'node:fs';
import {tracks,lessonCount,searchTracks,checkQuiz} from '../dist/lessons.mjs';
import {relevance} from '../dist/nlp.mjs';
import {assess} from '../dist/engine.mjs';
import {questions} from '../dist/questions.mjs';
assert.equal(tracks.length,18);assert.equal(lessonCount,54);
let ids=[];
for(const t of tracks){assert.ok(t.source.startsWith('https://'));assert.equal(t.lessons.length,3);
 for(const l of t.lessons){ids.push(l.id);assert.ok(l.explain&&l.code&&l.task&&l.why);assert.equal(l.choices.length,3);assert.ok(checkQuiz(l,l.correct).correct);for(let i=0;i<3;i++)if(i!==l.correct)assert.ok(!checkQuiz(l,i).correct)}}
assert.equal(new Set(ids).size,54);assert.equal(searchTracks('Python').length,1);assert.equal(searchTracks('Rust','Advanced')[0].lessons.length,1);assert.equal(searchTracks('zzzzzz').length,0);
let passed=0,total=0;
for(const line of fs.readFileSync(new URL('../ml/challenge.tsv',import.meta.url),'utf8').trim().split('\n')){const [id,want,answer]=line.split('\t');const actual=relevance(id,answer).status;const yes=want==='related'?['related','possible'].includes(actual):actual===want;console.log(id,want,actual,yes?'OK':'REVIEW');if(yes)passed++;total++;}
assert.ok(passed>=10,'Challenge 10/12 minimum; report all results');
const wrong=assess(questions.find(q=>q.id==='s2'),'INNER JOIN never matches; LEFT JOIN returns all left rows but not NULL.');
assert.ok(wrong.negation,'Negative statement review warning expected');
console.log('PASS: 54 objective quiz keys, search, unique IDs, negation flag; challenge',passed+'/'+total);
