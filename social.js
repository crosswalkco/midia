/* Seção "@CROSSWALK_CO" da home: vídeos com o produto ao lado + fotos reais do Instagram.
   Lê stories.json (home = vídeos, ig = fotos do Instagram, lookbook = reserva) e catalogo.json (miniaturas).
   Para desligar no site, remova a seção 'home_social' no tema. */
(function(){
  /* Ordem dos vídeos: aleatória para cada visitante (fica igual durante a visita).
     Vídeos com "esgotado":true no stories.json vão sempre para o fim. Evita dois vídeos do mesmo produto lado a lado. */
  function ordem(L){var ok=L.filter(function(x){return !x.esgotado}),fim=L.filter(function(x){return x.esgotado}),K='cwso_ordem',salvo=null;
    try{salvo=JSON.parse(sessionStorage.getItem(K)||'null')}catch(e){}
    if(salvo&&salvo.length===ok.length&&ok.every(function(x){return salvo.indexOf(x.id)>=0})){ok.sort(function(a,b){return salvo.indexOf(a.id)-salvo.indexOf(b.id)})}
    else{for(var i=ok.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ok[i];ok[i]=ok[j];ok[j]=t}
      for(var k=1;k<ok.length;k++){if(ok[k].h&&ok[k].h===ok[k-1].h){for(var m=k+1;m<ok.length;m++){if(ok[m].h!==ok[k-1].h){var u=ok[k];ok[k]=ok[m];ok[m]=u;break}}}}
      try{sessionStorage.setItem(K,JSON.stringify(ok.map(function(x){return x.id})))}catch(e){}}
    return ok.concat(fim)}

  var B='https://crosswalkco.github.io/midia/',root=document.getElementById('cwso');if(!root||root.dataset.ok)return;root.dataset.ok=1;
  /* ARARA: arara virtual logo abaixo desta seção (arara.js). Para tirar do site, apague esta linha. */
  if(!document.getElementById('cwa-home')){var ar=document.createElement('div');ar.id='cwa-home';root.parentNode.insertBefore(ar,root.nextSibling);var sa=document.createElement('script');sa.src=B+'arara.js';sa.defer=true;document.head.appendChild(sa)}
  var css=document.createElement('style');css.textContent=[
'.cwso{padding:48px 0 24px;max-width:100%;overflow:hidden}.cwso-h>*{min-width:0}@media (max-width:520px){.cwso-h h2{font-size:22px}.cwso-h a{font-size:11px}}.cwso[hidden]{display:none}',
'.cwso-h{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin:0 16px 18px}',
'.cwso-h h2{margin:0;letter-spacing:.02em}.cwso-h a{font-size:12px;letter-spacing:.08em;font-weight:700;color:inherit;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:2px;white-space:nowrap}',
'.cwso-nav{display:flex;gap:6px}.cwso-b{width:38px;height:38px;border:1px solid #1A1A1A;background:#fff;color:#1A1A1A;font-size:22px;line-height:1;cursor:pointer}',
'.cwso-sub{display:flex;justify-content:space-between;align-items:center;margin:0 16px 12px}',
'.cwso-row{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 80px)/4.3);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 8px;scrollbar-width:none}',
'.cwso-row::-webkit-scrollbar{display:none}',
'@media (max-width:900px){.cwso-row{grid-auto-columns:42%}}@media (max-width:520px){.cwso-row{grid-auto-columns:66%}.cwso-nav{display:none}}',
'.cwso-v{scroll-snap-align:start;display:flex;flex-direction:column;gap:8px}',
'.cwso-m{position:relative;aspect-ratio:9/16;background:#111;overflow:hidden;display:block}',
'.cwso-m video{width:100%;height:100%;object-fit:cover;display:block}',
'.cwso-p{display:flex;gap:10px;align-items:center;color:inherit;text-decoration:none;border:1px solid #e3e0d8;padding:6px;background:#fff}',
'.cwso-p img{width:44px;height:56px;object-fit:cover;flex:none;background:#f2f2f2}',
'.cwso-p span{font-size:11.5px;font-weight:600;line-height:1.25;letter-spacing:.02em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
'.cwso-p i{margin-left:auto;font-style:normal;font-size:18px;padding:0 4px}',
'.cwso-p:hover{border-color:#1A1A1A}',
'.cwso-g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:28px 16px 0}',
'@media (max-width:760px){.cwso-g{grid-template-columns:repeat(2,1fr)}}',
'.cwso-t{position:relative;aspect-ratio:4/5;overflow:hidden;background:#eee}',
'.cwso-t>a.cwso-ph{display:block;width:100%;height:100%}',
'.cwso-t img.cwso-f{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}',
'.cwso-t:hover img.cwso-f{transform:scale(1.04)}',
'.cwso-chip{position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:8px;align-items:center;background:rgba(255,255,255,.94);color:#1A1A1A;text-decoration:none;padding:5px 8px 5px 5px;transition:opacity .25s,transform .25s}',
'.cwso-chip img{width:34px;height:42px;object-fit:cover;flex:none}',
'.cwso-chip span{font-size:10.5px;font-weight:700;line-height:1.2;letter-spacing:.02em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
'@media (hover:hover){.cwso-chip{opacity:0;transform:translateY(6px)}.cwso-t:hover .cwso-chip,.cwso-t:focus-within .cwso-chip{opacity:1;transform:none}}',
'.cwso-ig{position:absolute;top:8px;right:8px;width:30px;height:30px;display:grid;place-items:center;color:#fff;background:rgba(0,0,0,.35);border-radius:50%}',
'.cwso-ig svg{width:16px;height:16px}'
].join('\n');document.head.appendChild(css);
  var IG='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>';
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function link(s){return /^\//.test(s||'')?s:'#'}
  function hOf(s){if(s.h)return s.h;var m=(s.link||'').match(/\/produtos\/([^\/?#]+)/);return m?m[1]:''}
  Promise.all([fetch(B+'stories.json',{cache:'no-cache'}).then(function(r){return r.json()}),fetch(B+'catalogo.json',{cache:'no-cache'}).then(function(r){return r.json()}).catch(function(){return{produtos:[]}})]).then(function(x){
    var d=x[0],cat={};(x[1].produtos||[]).forEach(function(p){cat[p.h]=p});
    function thumb(s){var p=cat[hOf(s)];return p?p.img:''}
    var V=ordem(d.home||[]),F=[];/* FOTOS DO INSTAGRAM desligadas em 14/12/2026 (Nathan vai repensar). Para voltar: troque F=[] por F=(d.ig&&d.ig.length?d.ig:d.lookbook)||[] */if(!V.length&&!F.length)return;
    root.className='cwso';
    /* sem título em cima (pedido do Nathan) */
    if(V.length){
      var row=el('div','cwso-row');row.setAttribute('role','list');
      /* lista infinita: 3 cópias da lista; ao chegar perto do fim/início, pula uma cópia sem o cliente perceber */
      var LOOP=V.length>2,SETS=LOOP?3:1,LL=[];for(var k=0;k<SETS;k++)V.forEach(function(s){LL.push({s:s,c:LOOP&&k!==1})});
      LL.forEach(function(o){var s=o.s;
        var it=el('div','cwso-v');it.setAttribute('role','listitem');if(o.c){it.setAttribute('aria-hidden','true');it.setAttribute('inert','')}
        var m=el('a','cwso-m');m.href=link(s.link);m.setAttribute('aria-label','Ver '+(s.produto||'produto'));
        var v=el('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='none';v.poster=B+'stories/'+s.id+'.jpg';v.src=B+'stories/'+s.id+'.mp4';
        m.appendChild(v);it.appendChild(m);
        var p=el('a','cwso-p');p.href=link(s.link);var t=thumb(s);if(t){var im=el('img');im.src=t;im.alt='';im.loading='lazy';p.appendChild(im)}
        p.appendChild(el('span','',s.produto||''));p.appendChild(el('i','','›'));it.appendChild(p);
        /* "mais" no stories.json: outros produtos que aparecem no mesmo vídeo (um cartão a mais para cada) */
        (s.mais||[]).forEach(function(x){var q=el('a','cwso-p');q.href=link(x.link);var tx=thumb(x);if(tx){var iq=el('img');iq.src=tx;iq.alt='';iq.loading='lazy';q.appendChild(iq)}q.appendChild(el('span','',x.produto||''));q.appendChild(el('i','','›'));it.appendChild(q)});
        row.appendChild(it)});
      if(V.length>2){var nav=el('div','cwso-nav');[['-1','‹','Vídeos anteriores'],['1','›','Próximos vídeos']].forEach(function(b){var bt=el('button','cwso-b',b[1]);bt.type='button';bt.setAttribute('aria-label',b[2]);bt.addEventListener('click',function(){row.scrollBy({left:(+b[0])*row.clientWidth*.8,behavior:'smooth'})});nav.appendChild(bt)});var sub=el('div','cwso-sub');sub.appendChild(el('span'));sub.appendChild(nav);root.appendChild(sub)}
      root.appendChild(row);
      if(LOOP){var itens=row.children,larg=function(){return itens[V.length].offsetLeft-itens[0].offsetLeft},
          pula=function(dx){var snap=row.style.scrollSnapType;row.style.scrollSnapType='none';row.scrollLeft+=dx;void row.offsetWidth;row.style.scrollSnapType=snap},
          vai=function(){row.style.scrollSnapType='none';row.scrollLeft=larg();row.style.scrollSnapType=''};
        requestAnimationFrame(vai);window.addEventListener('load',vai);
        var tm;row.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){var w=larg();if(!w)return;
          if(row.scrollLeft<w*.5)pula(w);else if(row.scrollLeft>w*1.5)pula(-w)},120)},{passive:true});
        window.addEventListener('resize',function(){var w=larg();if(w&&(row.scrollLeft<w*.5||row.scrollLeft>w*1.5))vai()})}
      var vs=row.querySelectorAll('video');
      if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var pr=e.target.play();if(pr&&pr.catch)pr.catch(function(){})}else e.target.pause()})},{threshold:.6});[].forEach.call(vs,function(z){io.observe(z)})}
    }
    if(F.length){
      var g=el('div','cwso-g');
      F.slice(0,8).forEach(function(s){
        var t=el('div','cwso-t');var a=el('a','cwso-ph');a.href=link(s.link);a.setAttribute('aria-label',s.produto||'Crosswalk');
        var im=el('img','cwso-f');im.src=B+s.foto+'?v=2';/* ?v força baixar a versão em alta */im.alt=s.produto?'Look com '+s.produto:'Crosswalk';im.loading='lazy';a.appendChild(im);t.appendChild(a);
        if(s.produto){var c=el('a','cwso-chip');c.href=link(s.link);var tb=thumb(s);if(tb){var ti=el('img');ti.src=tb;ti.alt='';ti.loading='lazy';c.appendChild(ti)}c.appendChild(el('span','',s.produto));t.appendChild(c)}
        if(s.post){var ig=el('a','cwso-ig');ig.href=s.post;ig.target='_blank';ig.rel='noopener';ig.setAttribute('aria-label','Ver post no Instagram');ig.innerHTML=IG;t.appendChild(ig)}
        g.appendChild(t)});
      root.appendChild(g);
    }
  }).catch(function(){});
})();
