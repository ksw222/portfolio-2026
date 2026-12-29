"use strict";
const dialog=document.getElementById("detail");
const detailBody=document.getElementById("detail-body");
let trigger;
document.querySelectorAll("[data-project]").forEach(button=>button.addEventListener("click",()=>{
 const t=document.getElementById(button.dataset.project);if(!t || !dialog) return;
 trigger=button;detailBody.replaceChildren(t.content.cloneNode(true));dialog.showModal();dialog.scrollTop=0;document.getElementById("close-detail").focus(); document.body.classList.add("dialog-open");
}));
document.getElementById("close-detail")?.addEventListener("click",()=>dialog.close());
dialog?.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog?.addEventListener("close",()=>{document.body.classList.remove("dialog-open");trigger?.focus()});
const sideLinks=[...document.querySelectorAll(".portfolio-nav a")];
if(document.body.classList.contains("studio")){
 const views=[...document.querySelectorAll("[data-view]")];
 const showView=(focus=false)=>{
   const key=window.location.hash.slice(1);
   const selected=views.find(v=>v.id===key)||views[0];
   for(const v of views)v.hidden=v!==selected;
   for(const a of sideLinks){
     if(a.hash==="#"+selected.id)a.setAttribute("aria-current","page");
     else a.removeAttribute("aria-current");
   }
   if(focus){const h=selected.querySelector("h1");h?.setAttribute("tabindex","-1");h?.focus({preventScroll:true});}
   window.scrollTo({top:0,left:0,behavior:"instant"});
 };
 showView();
 window.addEventListener("hashchange",()=>{if(views.some(v=>"#"+v.id===location.hash)||!location.hash)showView(true)});
}
