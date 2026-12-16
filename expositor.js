/* Expositor de cabeças: os bonés novos em suportes de cabeça, logo acima da arara da home.
   Só aparece no tema que carrega este arquivo (não é carregado pelo social.js nem pela arara).
   Para tirar: apague a linha <script ... expositor.js> do código do topo no tema. */
(function(){
var me=document.currentScript||document.querySelector('script[src*="expositor.js"]');
var B=me&&me.src?me.src.replace(/expositor\.js.*$/,''):'https://crosswalkco.github.io/midia/';
var BONES=[ /* do mais caro para o mais barato */
 {f:'branco',n:'BONÉ SIX-PANEL PASSE POR ISSO OFFWHITE/CAPUCCINO',c:'PASSE POR ISSO',h:'bone-six-panel-passe-por-isso-offwhite-capuccino'},
 {f:'preto',n:'BONÉ FIVE-PANEL REDINHA SO WHAT? PRETO',c:'REDINHA SO WHAT?',h:'bone-five-panel-redinha-so-what-preto'},
 {f:'verde',n:'BONÉ FIVE-PANEL TECH TAG VERDE',c:'TECH TAG VERDE',h:'bone-five-panel-tech-tag-verde'}
];
/* ordem dos bonés nas listas de produtos (home e categoria): novos do mais caro ao mais barato, Pantera no fim */
var ORDEM=['386820179','386820101','386819874','378235818'];
function ordena(){
 var pais=[];[].forEach.call(document.querySelectorAll('.js-item-product[data-product-id]'),function(c){if(ORDEM.indexOf(c.getAttribute('data-product-id'))>-1&&pais.indexOf(c.parentNode)<0)pais.push(c.parentNode)});
 pais.forEach(function(p){var cs=[].filter.call(p.children,function(c){return c.matches&&c.matches('.js-item-product[data-product-id]')});
  var dos=cs.filter(function(c){return ORDEM.indexOf(c.getAttribute('data-product-id'))>-1});if(dos.length<2)return;
  var certo=dos.slice().sort(function(a,b){return ORDEM.indexOf(a.getAttribute('data-product-id'))-ORDEM.indexOf(b.getAttribute('data-product-id'))});
  if(certo.every(function(c,i){return c===dos[i]}))return;
  /* troca só as posições ocupadas pelos bonés: o resto da lista fica onde está */
  var marcas=dos.map(function(c){var m=document.createComment('cw');p.insertBefore(m,c);return m});
  certo.forEach(function(c,i){p.insertBefore(c,marcas[i])});marcas.forEach(function(m){p.removeChild(m)})})}
ordena();if(document.readyState!=='complete')window.addEventListener('load',ordena);
var tOrd;new MutationObserver(function(){clearTimeout(tOrd);tOrd=setTimeout(ordena,150)}).observe(document.documentElement,{childList:true,subtree:true});
function monta(){
 var box=document.getElementById('cwa-box');if(!box||document.getElementById('cwx'))return !!box;
 var st=document.createElement('style');st.textContent=
 /* sem o título "ARARA CROSSWALK" e a frase de instrução: o expositor abre a seção (a dica ARRASTE fica embaixo da arara) */
 '#cwa-home .cwa-topo{display:none}'+
 '.cwx{position:relative;padding:36px 12px 0;text-align:center}'+
 '.cwx-tag{display:inline-block;font-size:11px;letter-spacing:.3em;color:#5F6043;font-weight:700;margin-bottom:6px}'+
 '.cwx-fila{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:clamp(6px,4vw,56px);max-width:860px;margin:0 auto;padding-bottom:56px}'+
 /* bancada de madeira onde os suportes ficam */
 '.cwx-fila:after{content:"";position:absolute;left:4%;right:4%;bottom:28px;height:22px;border-radius:3px;background:linear-gradient(#b48a5c,#8a6238 60%,#6b4a2a);box-shadow:0 10px 18px rgba(0,0,0,.18)}'+
 '.cwx-fila:before{content:"";position:absolute;left:4%;right:4%;bottom:46px;height:6px;background:#c9a273;border-radius:3px 3px 0 0;z-index:1}'+
 '.cwx-sup{position:relative;z-index:2;width:clamp(96px,22vw,190px);cursor:pointer;background:none;border:0;padding:0;font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}'+
 '.cwx-luz{position:absolute;left:-20%;right:-20%;top:-14%;height:80%;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0));pointer-events:none}'+
 '.cwx-cab{position:relative;display:block;width:100%;animation:cwxBob 4.2s ease-in-out infinite;transform-origin:50% 90%;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}'+
 '.cwx-sup:nth-child(2) .cwx-cab{animation-delay:-1.4s}.cwx-sup:nth-child(3) .cwx-cab{animation-delay:-2.8s}'+
 '.cwx-cab img{display:block;width:100%;height:auto;filter:drop-shadow(0 10px 10px rgba(0,0,0,.22));transition:transform .45s cubic-bezier(.3,1.6,.5,1)}'+
 '.cwx-sup:hover .cwx-cab img,.cwx-sup:focus-visible .cwx-cab img{transform:translateY(-10px) rotate(-5deg) scale(1.04)}'+
 '.cwx-sup:nth-child(2):hover .cwx-cab img{transform:translateY(-10px) rotate(4deg) scale(1.04)}'+
 /* pescoço e base do suporte */
 '.cwx-pesc{display:block;width:16%;height:clamp(34px,7vw,70px);margin:-6px auto 0;background:linear-gradient(90deg,#3a3a3a,#8d8d8d 45%,#2d2d2d);border-radius:2px}'+
 '.cwx-base{display:block;width:58%;height:clamp(8px,1.4vw,12px);margin:0 auto;background:linear-gradient(#444,#151515);border-radius:50%/60%;box-shadow:0 3px 6px rgba(0,0,0,.25)}'+
 '.cwx-nome{position:absolute;left:-10%;right:-10%;bottom:-54px;font-size:10px;letter-spacing:.12em;font-weight:700;color:#141414;z-index:3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.cwx-novo{position:absolute;top:6%;right:2%;z-index:3;background:#5F6043;color:#fff;font-size:9px;font-weight:700;letter-spacing:.14em;padding:4px 6px;transform:rotate(8deg)}'+
 '@keyframes cwxBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-5px) rotate(1.2deg)}}'+
 '@media (max-width:600px){.cwx-nome{font-size:8px;letter-spacing:.06em}.cwx-novo{font-size:7px;padding:3px 4px}}'+
 '@media (prefers-reduced-motion:reduce){.cwx-cab{animation:none}}';
 document.head.appendChild(st);
 var d=document.createElement('div');d.className='cwx';d.id='cwx';
 d.innerHTML='<div class="cwx-tag">NOVOS BONÉS · TOQUE PARA VER</div><div class="cwx-fila">'+BONES.map(function(b,i){
  return '<button class="cwx-sup" data-i="'+i+'" aria-label="Ver '+b.n+'"><span class="cwx-luz"></span><span class="cwx-novo">NOVO</span><span class="cwx-cab"><img src="'+B+'expositor/'+b.f+'.png" alt="'+b.n+'" loading="lazy"></span><span class="cwx-pesc"></span><span class="cwx-base"></span><span class="cwx-nome">'+b.c+'</span></button>'}).join('')+'</div>';
 box.parentNode.insertBefore(d,box);
 [].forEach.call(d.querySelectorAll('.cwx-sup'),function(el){el.addEventListener('click',function(){
  var b=BONES[+el.dataset.i],url='/produtos/'+b.h+'/',foco=document.getElementById('cwa-foco');
  if(!foco){location.href=url;return}
  document.getElementById('cwa-fimg').style.backgroundImage='url('+B+'expositor/'+b.f+'.png)';
  document.getElementById('cwa-fnome').textContent=b.n;document.getElementById('cwa-flink').href=url;foco.classList.add('aberto')})});
 return true}
if(!monta()){var t=0,iv=setInterval(function(){if(monta()||++t>60)clearInterval(iv)},500)}
})();
/* MENU: põe "BONÉS" (/acessorios/bones/) logo depois de INÍCIO no menu do topo (PC e celular) e esconde o item CROSSWALK X PANTERA. Não mexe no rodapé.
   Para tirar: apague este bloco. */
(function(){
 var URL='/acessorios/bones/',NOME='BONÉS';
 function poe(){
  [].forEach.call(document.querySelectorAll('.js-nav-desktop-list > li, .modal-nav-main .nav-list > .nav-item'),function(it){
   var a=it.querySelector('a');if(!a||!/^\s*IN[IÍ]CIO\s*$/i.test(a.textContent))return;
   var nx=it.nextElementSibling;if(nx&&nx.hasAttribute('data-cwbones'))return;
   var c=it.cloneNode(true);c.setAttribute('data-cwbones','1');
   var ca=c.querySelector('a');ca.href=URL;ca.textContent=NOME;
   ca.classList.toggle('selected',location.pathname.indexOf(URL)===0);
   it.parentNode.insertBefore(c,nx)});
  /* esconde o item CROSSWALK X PANTERA do menu do topo (a coleção continua no ar e no submenu) */
  [].forEach.call(document.querySelectorAll('.js-nav-desktop-list > li, .modal-nav-main .nav-list > .nav-item'),function(it){
   var a=it.querySelector(':scope > a');if(a&&/^\s*CROSSWALK X PANTERA\s*$/i.test(a.textContent))it.style.display='none'})}
 poe();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poe);window.addEventListener('load',poe);
})();
