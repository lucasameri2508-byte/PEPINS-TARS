(() => {
 const $=id=>document.getElementById(id);
 const form=$("creatorForm");
 if(!form)return;
 const fields=["customName","gender","build","height","skinColor","eyes","eyeColor","facialHair","clothes","clothesColor","accessory"];
 const read=()=>Object.fromEntries(fields.map(id=>[id,$(id).value]));
 const emojiFor=d=>d.accessory==="Gorra"?"🧢":d.accessory==="Anteojos"?"🤓":d.accessory==="Auriculares"?"🎧":d.accessory==="Máscara"?"🎭":d.facialHair.includes("Bigote")?"🥸":d.eyes==="Un solo ojo"?"👁️":"😎";
 function preview(){const d=read();$("creatorPreview").textContent=emojiFor(d);$("previewName").textContent="Pepin's "+(d.customName||"Personalizado");$("heightValue").textContent=d.height+" cm";}
 fields.forEach(id=>$(id).addEventListener("input",preview));
 form.addEventListener("submit",e=>{e.preventDefault();const d=read();d.id="custom-"+Date.now();const all=JSON.parse(localStorage.getItem("pepinsCustom")||"[]");all.push(d);localStorage.setItem("pepinsCustom",JSON.stringify(all));renderSaved();alert("¡Personaje guardado!");});
 function renderSaved(){const all=JSON.parse(localStorage.getItem("pepinsCustom")||"[]");$("savedCharacters").innerHTML=all.length?all.map((c,i)=>`<p>😎 <b>Pepin's ${escapeHtml(c.customName)}</b> · ${escapeHtml(c.build)} · ${c.height} cm <button class="secondary" data-delete="${i}">Eliminar</button></p>`).join(""):"Todavía no guardaste personajes.";document.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{const a=JSON.parse(localStorage.getItem("pepinsCustom")||"[]");a.splice(+b.dataset.delete,1);localStorage.setItem("pepinsCustom",JSON.stringify(a));renderSaved();});}
 function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 $("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(read(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="pepins-personaje.json";a.click();URL.revokeObjectURL(a.href);};
 $("importFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());fields.forEach(id=>{if(d[id]!==undefined)$(id).value=d[id];});preview();alert("Personaje importado en el editor. Guardalo para conservarlo.");}catch{alert("Ese archivo JSON no parece válido.");}};
 renderSaved();preview();
})();
