export function saveReport(name,data,type,bridge=globalThis.CoachAndroid){
 if(bridge&&typeof bridge.saveReport==='function'){
   if(!bridge.saveReport(name,type,data))throw new Error('Unable to start native report save. Close any open save dialog and try again.');
   return 'android';
 }
 const b=new Blob([data],{type}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return 'browser';
}
