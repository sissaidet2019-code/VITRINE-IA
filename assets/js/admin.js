(() => {
  const key="vitrineIA_session_products_v1", base=Array.isArray(window.VITRINE_PRODUCTS)?window.VITRINE_PRODUCTS:[];
  let extra=[];try{extra=JSON.parse(localStorage.getItem(key)||"[]");if(!Array.isArray(extra))extra=[];}catch(_){extra=[];}
  const $=id=>document.getElementById(id), safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function all(){return [...base,...extra]}
  function draw(){$("items").innerHTML=all().map((p,i)=>`<div class="item"><div><b>${safe(p.title)}</b><small>${safe(p.affiliateUrl)}</small></div><span>${i<base.length?"Base":"Sessão"}</span></div>`).join("")||'<p class="muted">Nenhum produto cadastrado.</p>'}
  $("productForm").addEventListener("submit",e=>{e.preventDefault();const url=$("url").value.trim();if(!/^https:\/\/(s\.shopee\.com\.br|shopee\.com\.br|www\.shopee\.com\.br)\//i.test(url)){ $("feedback").textContent="Informe um link HTTPS da Shopee.";return;}
    extra.push({id:"novo-"+Date.now(),title:$("title").value.trim(),description:$("description").value.trim()||"Confira os detalhes e as condições diretamente na página do vendedor.",affiliateUrl:url,image:$("image").value.trim(),category:"Shopee",emoji:"✦"});
    localStorage.setItem(key,JSON.stringify(extra));$("productForm").reset();$("feedback").textContent="Produto adicionado à lista deste navegador. Exporte o arquivo para publicar.";draw();});
  $("exportBtn").addEventListener("click",()=>{const content="/* Atualizado pelo Painel Vitrine IA */\nwindow.VITRINE_PRODUCTS = "+JSON.stringify(all(),null,2)+";\n";const blob=new Blob([content],{type:"text/javascript;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="products.js";a.click();URL.revokeObjectURL(a.href);});
  draw();
})();
