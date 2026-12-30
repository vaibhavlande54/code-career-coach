import {questions} from './questions.mjs';
import {relevance} from './nlp.mjs';
const norm=s=>String(s??'').toLowerCase().normalize('NFKC').replace(/[–—]/g,'-');
const words=s=>norm(s).match(/[a-z0-9]+(?:[@+#-][a-z0-9]+)*/g)||[];
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
export const hasTerm=(s,term)=>new RegExp('(?<![a-z0-9])'+escape(norm(term))+'(?![a-z0-9])','i').test(norm(s));
export function choose(role,mode,level,context='',count=5){
 const eligible=questions.filter(q=>(mode==='Technical'?q.role===role:mode==='Behavioral'?q.role==='All':q.role===role||q.role==='All')&&q.level<=level);
 const freq=new Map();for(const q of eligible)for(const w of new Set(words(q.topic+' '+q.prompt)))freq.set(w,(freq.get(w)||0)+1);
 const terms=new Set(words(context));const score=q=>[...new Set(words(q.topic+' '+q.prompt))].filter(w=>terms.has(w)).reduce((a,w)=>a+Math.log(1+eligible.length/(freq.get(w)||1)),0);
 let ordered=eligible.map(q=>({...q,relevance:score(q)})).sort((a,b)=>b.relevance-a.relevance||a.id.localeCompare(b.id));
 if(mode==='Mixed'){const t=ordered.filter(q=>q.role!=='All'),b=ordered.filter(q=>q.role==='All');ordered=[];while(t.length||b.length){if(t.length)ordered.push(t.shift());if(b.length)ordered.push(b.shift())}}
 return ordered.slice(0,Math.max(1,Math.min(30,Number(count)||5)));
}
export function assess(q,answer){
 const clean=String(answer??'').trim(); if(!clean)return {count:0,total:q.points.length,matched:[],missed:q.points.map(p=>p.label),words:0,skipped:true,ml:{status:"uncertain",label:"No answer analyzed",top:[]}};
 const matched=[],missed=[];for(const p of q.points)(p.terms.some(t=>hasTerm(clean,t))?matched:missed).push(p.label);
 return {count:matched.length,total:q.points.length,matched,missed,words:words(clean).length,skipped:false,ml:relevance(q.id,clean),negation:/\b(?:not|never|cannot|no|false|wrong)\b/i.test(clean)};
}
export function summary(entries){const a=entries.filter(e=>!e.feedback.skipped);return{answered:a.length,skipped:entries.length-a.length,mentioned:a.reduce((s,e)=>s+e.feedback.count,0),possible:a.reduce((s,e)=>s+e.feedback.total,0),review:[...new Set(entries.filter(e=>e.feedback.skipped||e.feedback.missed.length).map(e=>e.question.topic))]}}
export function report(entries,role,mode){const s=summary(entries);return ['Code & Career Coach · Personal practice report','Created by Vaibhav Lande · © 2026 · GPL v3',role+' / '+mode,'Keyword coverage is not factual accuracy or a hiring score. ML estimates topical similarity, not correctness.','Answered '+s.answered+'; skipped '+s.skipped+'; cues '+s.mentioned+'/'+s.possible,'Review topics: '+(s.review.join(', ')||'None'),'',...entries.flatMap((e,i)=>[(i+1)+'. '+e.question.prompt,'Your answer: '+(e.answer||'[Skipped]'),'ML topic signal: '+(e.feedback.ml?.label||'Not analyzed'),'Time: '+(e.seconds??0)+' seconds','Cues found: '+e.feedback.matched.join('; '),'Review: '+e.feedback.missed.join('; '),'Sample answer: '+e.question.example,''])].join('\n')}

export function nextQuestion(pool,entries,level,mode,adaptive=true){
 const used=new Set(entries.map(e=>e.question.id)),remaining=pool.filter(q=>!used.has(q.id));
 if(!remaining.length)return null;
 if(!adaptive||!entries.length)return remaining[0];
 const prev=entries.at(-1),difficulty=prev.feedback.skipped||prev.feedback.count<2||prev.feedback.ml.status==='review'?1:level;
 const review=summary(entries).review;
 const previousType=prev.question.role==='All';
 const weight=q=>(q.level===difficulty?3:0)+(review.includes(q.topic)?4:0)+(mode==='Mixed'&&(q.role==='All')!==previousType?2:0)+Math.min(2,q.relevance/3);
 return [...remaining].sort((a,b)=>weight(b)-weight(a)||remaining.indexOf(a)-remaining.indexOf(b))[0];
}
export function stats(entries){
 const s=summary(entries),n=entries.length,seconds=entries.reduce((t,e)=>t+(e.seconds||0),0);
 let byTopic={};for(const e of entries){let q=byTopic[e.question.topic]||{attempts:0,cues:0,total:0};q.attempts++;q.cues+=e.feedback.count;q.total+=e.feedback.total;byTopic[e.question.topic]=q}
 return {...s,seconds,attempts:n,related:entries.filter(e=>['related','possible'].includes(e.feedback.ml?.status)).length,byTopic};
}
