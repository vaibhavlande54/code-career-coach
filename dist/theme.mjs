export const themes=['neon','light','aurora'];
export const validTheme=value=>themes.includes(value)?value:'neon';
const KEY='code-career-coach-theme';
export function initializeTheme(root=document.documentElement,storage=localStorage,selector=document.getElementById('themeSelect')){
 let theme='neon';try{theme=validTheme(storage.getItem(KEY))}catch{}
 const apply=(value,save=true)=>{const current=validTheme(value);root.dataset.theme=current;if(selector)selector.value=current;if(save){try{storage.setItem(KEY,current)}catch{}}return current};
 apply(theme,false);
 if(selector)selector.addEventListener('change',()=>apply(selector.value));
 return apply;
}
if(typeof document!=='undefined'){let storage;try{storage=localStorage}catch{storage={getItem:()=>null,setItem:()=>{}}}initializeTheme(document.documentElement,storage,document.getElementById('themeSelect'))}
