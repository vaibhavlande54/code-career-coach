import assert from 'node:assert/strict';
import {saveReport} from '../dist/export.mjs';
const calls=[];const mock={saveReport:(...args)=>{calls.push(args);return true}};
const text='Report: मराठी test\n';
assert.equal(saveReport('code-career-coach-report.txt',text,'text/plain;charset=utf-8',mock),'android');
assert.deepEqual(calls,[['code-career-coach-report.txt','text/plain;charset=utf-8',text]]);
assert.throws(()=>saveReport('report.json','{}','application/json',{saveReport:()=>false}),/Unable to start native report save/);
console.log('PASS Android report bridge preserves Unicode and handles rejection');
