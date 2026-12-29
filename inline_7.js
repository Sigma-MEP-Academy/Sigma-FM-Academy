
(()=>{
 let current=null;
 const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
 const html=(id)=>MODULES.filter(m=>id===null||m.id===id).map(m=>{
  const ar=currentLang==="ar", done=m.lessons.filter(l=>completedLessons[l.code]).length;
  return `<div dir="${ar?"rtl":"ltr"}"><h2>${esc(ar?m.titleAr:m.titleEn)}</h2><p>${ar?"الإنجاز":"Progress"}: ${Math.round(done/m.lessons.length*100)}% (${done}/${m.lessons.length})</p><h3>${ar?"ماذا ستتعلم":"What you will learn"}</h3><ul>${(ar?m.learnAr:m.learnEn).map(t=>"<li>"+esc(t)+"</li>").join("")}</ul><h3>${ar?"نقاط الدورة":"Course points"}</h3>${m.lessons.map(l=>`<label><input type="checkbox" data-c="${l.code}" ${completedLessons[l.code]?"checked":""}><span>${l.code} — ${esc(ar?l.ar:l.en)}</span></label>`).join("")}</div>`;
 }).join("");
 window.openOutline=id=>{current=id;outlineBody.innerHTML=html(id);outlineModal.hidden=false};
 outlineBody.addEventListener("change",e=>{const c=e.target.dataset.c;if(c){toggleLesson(c);outlineBody.innerHTML=html(current)}});
 window.printOutline=(all)=>{const ar=currentLang==="ar";printArea.innerHTML=`<h1 dir="${ar?"rtl":"ltr"}">${ar?"أكاديمية سيجما لإدارة المرافق — محتوى الدورة":"Sigma FM Academy — Course Content"}</h1>`+html(all?null:current);document.body.classList.add("printing");window.print()};
 window.addEventListener("afterprint",()=>document.body.classList.remove("printing"));
 const b=document.createElement("button");b.type="button";b.className="act-btn primary";b.style.width="100%";b.textContent="📄 تحميل محتوى الدورة كاملاً PDF";b.onclick=()=>printOutline(true);
 document.getElementById("courseOutline").before(b);
})();
