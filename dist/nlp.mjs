import model from './model.mjs';
export {model};
export function classify(answer){
 const tokens=(String(answer??'').toLowerCase().match(/[a-z0-9]+/g)||[]);
 const ngrams=[...tokens,...tokens.slice(1).map((t,i)=>tokens[i]+' '+t)];
 const cnt=new Map();
 for(const t of ngrams){if(Object.hasOwn(model.vocabulary,t)){const i=model.vocabulary[t];cnt.set(i,(cnt.get(i)||0)+1)}}
 if(!cnt.size) return {top:[],known:0,total:ngrams.length};
 const weights=[...cnt].map(([i,n])=>[i,(1+Math.log(n))*model.idf[i]]);
 const l2=Math.hypot(...weights.map(w=>w[1]));
 const scores=model.classes.map((id,j)=>({id,z:model.intercept[j]+weights.reduce((a,[i,w])=>a+model.coef[j][i]*w/l2,0)}));
 const max=Math.max(...scores.map(s=>s.z)),sum=scores.reduce((a,s)=>a+Math.exp(s.z-max),0);
 return {top:scores.map(s=>({id:s.id,prob:Math.exp(s.z-max)/sum})).sort((a,b)=>b.prob-a.prob),known:cnt.size,total:ngrams.length};
}
export function relevance(questionId,answer){
 const {top,known,total}=classify(answer);
 if(known<2||!top.length||known/Math.max(1,total)<.1||top[0].prob<.14||top[0].prob-top[1].prob<.035||/[^\x00-\x7f]/.test(String(answer??'').replace(/[‘’“”–—]/g,''))&&/[\u0900-\u0dff\u3040-\u30ff\u3400-\u9fff\u0600-\u06ff\u0400-\u04ff]/.test(String(answer??''))) return {status:'uncertain',label:'Uncertain topic signal — use the reference answer instead',top:top.slice(0,3),known};
 const rank=top.findIndex(t=>t.id===questionId);
 if(top[0].id==='other') return {status:'review',label:'The model suggests another topic; review alignment',top:top.slice(0,3),known};
 if(rank===0) return {status:'related',label:'Model ranks this question’s topic first',top:top.slice(0,3),known};
 if(rank<3) return {status:'possible',label:'Model places this question among its top three topics',top:top.slice(0,3),known};
 return {status:'review',label:'Model ranks other topics higher; check question alignment',top:top.slice(0,3),known};
}
