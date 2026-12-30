import assert from 'node:assert/strict';
import {themes,validTheme,initializeTheme} from '../dist/theme.mjs';
assert.equal(themes.length,3);assert.equal(validTheme('invalid'),'neon');
let saved='aurora',handler;const root={dataset:{}},store={getItem:()=>saved,setItem:(k,v)=>{saved=v}},select={value:'',addEventListener:(name,fn)=>{handler=fn}};
initializeTheme(root,store,select);assert.equal(root.dataset.theme,'aurora');assert.equal(select.value,'aurora');select.value='light';handler();assert.equal(root.dataset.theme,'light');assert.equal(saved,'light');
console.log('PASS theme persistence, validation, and change controls');
