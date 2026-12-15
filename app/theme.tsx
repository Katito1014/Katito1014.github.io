"use client";
export function Theme(){
 return <button aria-label="Toggle light and dark theme" onClick={()=>{
 const root=document.documentElement;
 const dark=getComputedStyle(root).colorScheme==="dark";
 root.dataset.theme=dark?"light":"dark";
 localStorage.setItem("theme",root.dataset.theme);
 }}>
 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4"/>{Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${45*i} 12 12)`} d="M12 2v2"/>)}</svg></button>
}
