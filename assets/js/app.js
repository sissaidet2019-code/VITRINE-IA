(() => {
  const grid=document.getElementById("productGrid"), search=document.getElementById("searchInput"), sort=document.getElementById("sortSelect");
  const products=Array.isArray(window.VITRINE_PRODUCTS)?window.VITRINE_PRODUCTS:[];
  let category="all";
  const safe=(v)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function render(){
    let list=products.filter(p=>(category==="all"||String(p.category).toLowerCase()==="shopee")&&(`${p.title} ${p.description}`).toLowerCase().includes(search.value.toLowerCase()));
    if(sort.value==="az")list.sort((a,b)=>a.title.localeCompare(b.title,"pt-BR"));
    if(!list.length){grid.innerHTML='<div class="empty-state">Nenhum produto encontrado. Tente outra busca.</div>';return;}
    grid.innerHTML=list.map(p=>`<article class="product-card">
      <div class="product-visual">${p.image?`<img src="${safe(p.image)}" alt="${safe(p.title)}" style="width:100%;height:100%;object-fit:cover">`:`<span class="product-emoji">${safe(p.emoji||"✦")}</span>`}<span class="product-tag">OFERTA</span></div>
      <div class="product-info"><h3>${safe(p.title)}</h3><p>${safe(p.description)}</p><div class="product-bottom"><span class="product-source">Disponível na Shopee</span><a class="buy-button" href="${safe(p.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener">Ver oferta ↗</a></div></div>
    </article>`).join("");
  }
  search.addEventListener("input",render);sort.addEventListener("change",render);
  document.querySelectorAll(".category-chip").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".category-chip").forEach(x=>x.classList.remove("active"));b.classList.add("active");category=b.dataset.category;render();}));
  document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchBox").scrollIntoView({behavior:"smooth",block:"center"});search.focus();});
  document.getElementById("year").textContent=new Date().getFullYear();
  render();
})();