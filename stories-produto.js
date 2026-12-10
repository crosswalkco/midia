/* Stories da página de produto (rodada 2): bolinhas com vídeos do produto, sem título.
   Mostra o @ de quem aparece (campo "arroba" em stories.json) ou nenhum nome.
   Depois de assistido, o story perde o contorno vermelho, como no Instagram (fica salvo no navegador).
   Para desligar no site, remova o bloco 'product_stories' do tema. */
(function(){
  var B='https://crosswalkco.github.io/midia/',m=location.pathname.match(/\/produtos\/([^\/?#]+)/),st=document.getElementById('cws-st');if(!m||!st||st.dataset.ok)return;st.dataset.ok=1;
  var h=decodeURIComponent(m[1]),KV='cw_vistos',vistos={};try{vistos=JSON.parse(localStorage.getItem(KV)||'{}')}catch(e){}
  var css=document.createElement('style');css.textContent=[
'.cws-st{margin:4px 0 0}.cws-st[hidden]{display:none}',
'.cws-topo{width:100%;padding:0 15px 10px;box-sizing:border-box}',
'.cws-st-row{display:flex;gap:14px;overflow-x:auto;padding:3px 3px 4px;scrollbar-width:none}.cws-st-row::-webkit-scrollbar{display:none}',
'.cws-c{flex:none;background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;font:inherit;font-size:11px;color:inherit;letter-spacing:.02em}',
'.cws-c img{width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:0 0 0 2px #B51F1F;transition:box-shadow .3s}',
'.cws-c.visto img{box-shadow:0 0 0 1px #cfcac0}',
'.cws-ov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center}.cws-ov[hidden]{display:none}',
'.cws-ov-in{position:relative;height:92vh;aspect-ratio:9/16;max-width:100vw;background:#000;overflow:hidden}',
'@media (max-width:600px){.cws-ov-in{height:100%;width:100%;aspect-ratio:auto}}',
'.cws-v{width:100%;height:100%;object-fit:cover;display:block}',
'.cws-bars{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:4px;z-index:3}',
'.cws-bars i{flex:1;height:2px;background:rgba(255,255,255,.35);overflow:hidden}.cws-bars b{display:block;height:100%;width:0;background:#fff}',
'.cws-hd{position:absolute;top:18px;left:12px;right:4px;display:flex;justify-content:space-between;align-items:center;color:#fff;z-index:3;font-size:13px;font-weight:600}',
'.cws-hd a{color:#fff;text-decoration:none}',
'.cws-x{background:none;border:0;color:#fff;font-size:20px;cursor:pointer;padding:8px 10px}',
'.cws-snd{position:absolute;bottom:16px;right:12px;z-index:3;background:rgba(0,0,0,.35);color:#fff;border:1px solid rgba(255,255,255,.7);font-size:11px;letter-spacing:.1em;padding:6px 10px;cursor:pointer}',
'.cws-snd.on{background:#fff;color:#1A1A1A}',
'.cws-prev,.cws-next{position:absolute;top:64px;bottom:64px;width:40%;background:none;border:0;cursor:pointer;z-index:2}.cws-prev{left:0}.cws-next{right:0}'
].join('\n');document.head.appendChild(css);
  fetch(B+'stories.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){var L=(d.produtos||{})[h];if(L&&L.length)init(L)}).catch(function(){});
  function nomeDe(s){return ''} /* sem nome embaixo dos stories (pedido do Nathan) */
  function init(L){
    var row=document.createElement('div');row.className='cws-st-row';row.setAttribute('role','list');st.appendChild(row);
    var ov=document.createElement('div');ov.className='cws-ov';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Vídeos do produto');
    ov.innerHTML='<div class="cws-ov-in"><div class="cws-bars"></div><div class="cws-hd"><a class="cws-nm" target="_blank" rel="noopener"></a><button type="button" class="cws-x" aria-label="Fechar">&#10005;</button></div><video class="cws-v" playsinline muted preload="auto"></video><button type="button" class="cws-prev" aria-label="Vídeo anterior"></button><button type="button" class="cws-next" aria-label="Próximo vídeo"></button><button type="button" class="cws-snd" aria-label="Ativar som">SOM</button></div>';
    document.body.appendChild(ov);
    var v=ov.querySelector('.cws-v'),bars=ov.querySelector('.cws-bars'),nm=ov.querySelector('.cws-nm'),snd=ov.querySelector('.cws-snd'),cur=0,raf=0,bts=[];
    L.forEach(function(s,i){
      var b=document.createElement('button');b.type='button';b.className='cws-c'+(vistos[s.id]?' visto':'');b.setAttribute('role','listitem');var n=nomeDe(s);b.setAttribute('aria-label','Ver vídeo '+(i+1)+(n?' de '+n:''));
      var im=document.createElement('img');im.src=B+'stories/'+s.id+'.jpg';im.alt='';im.loading='lazy';b.appendChild(im);
      if(n){var t=document.createElement('span');t.textContent=n;b.appendChild(t)}
      b.addEventListener('click',function(){open(i)});row.appendChild(b);bts.push(b);
      var x=document.createElement('i');x.appendChild(document.createElement('b'));bars.appendChild(x);
    });
    st.hidden=false;
    /* No celular as fotos ficam empilhadas acima das informações: leva as bolinhas para cima da foto, como no PC. */
    (function(){var bl=st.closest('.code-block')||st,orig=bl.parentNode,prox=bl.nextSibling,mq=window.matchMedia('(max-width:767px)');
      function poe(){var g=document.querySelector('.js-product-images');if(!g||!g.parentNode)return;
        if(mq.matches){if(bl.nextSibling!==g){g.parentNode.insertBefore(bl,g);bl.classList.add('cws-topo')}}
        else if(bl.classList.contains('cws-topo')){orig.insertBefore(bl,prox&&prox.parentNode===orig?prox:null);bl.classList.remove('cws-topo')}}
      poe();if(mq.addEventListener)mq.addEventListener('change',poe);else if(mq.addListener)mq.addListener(poe)})();
    function marca(i){var s=L[i];vistos[s.id]=1;bts[i].classList.add('visto');try{localStorage.setItem(KV,JSON.stringify(vistos))}catch(e){}}
    function show(i){if(i<0)i=0;if(i>=L.length){close();return}cur=i;var s=L[i];v.poster=B+'stories/'+s.id+'.jpg';v.src=B+'stories/'+s.id+'.mp4';
      var n=nomeDe(s);nm.textContent=n;if(n){nm.href='https://instagram.com/'+n.slice(1)}else nm.removeAttribute('href');marca(i);
      [].forEach.call(bars.children,function(x,k){x.firstChild.style.width=k<i?'100%':'0%'});var p=v.play();if(p&&p.catch)p.catch(function(){})}
    function tick(){var x=bars.children[cur];if(x&&v.duration)x.firstChild.style.width=(v.currentTime/v.duration*100)+'%';raf=requestAnimationFrame(tick)}
    function open(i){ov.hidden=false;document.documentElement.style.overflow='hidden';show(i);cancelAnimationFrame(raf);tick();ov.querySelector('.cws-x').focus()}
    function close(){ov.hidden=true;v.pause();v.removeAttribute('src');v.load();document.documentElement.style.overflow='';cancelAnimationFrame(raf)}
    v.addEventListener('ended',function(){show(cur+1)});
    ov.querySelector('.cws-next').addEventListener('click',function(){show(cur+1)});
    ov.querySelector('.cws-prev').addEventListener('click',function(){show(cur-1)});
    ov.querySelector('.cws-x').addEventListener('click',close);
    snd.addEventListener('click',function(){v.muted=!v.muted;snd.classList.toggle('on',!v.muted);snd.setAttribute('aria-label',v.muted?'Ativar som':'Desativar som')});
    ov.addEventListener('click',function(e){if(e.target===ov)close()});
    document.addEventListener('keydown',function(e){if(ov.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1)});
  }
})();
