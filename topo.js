/* Topo da Crosswalk (rodada 2), carregado em todas as páginas pela seção 'cw_topo' do cabeçalho:
   1) barra de avisos em destaque, correndo (substitui a barra de avisos padrão, que ficou oculta);
   2) frete grátis (antes brinde): barra de progresso até BRINDE_MIN no topo, no carrinho e na página de produto;
   3) logo com animação 3D.
   ATENÇÃO: o valor e o benefício abaixo são só TEXTO. Quem dá o frete grátis de verdade é a promoção da loja
   (Marketing > Promoções). Os dois precisam combinar antes de publicar o tema. */
(function(){
  if(window.__cwTopo)return;window.__cwTopo=1;
  /* Opções pela URL do próprio script (só o tema que passar os parâmetros muda; sem parâmetro fica como sempre):
     cor=1A1A1A      cor de fundo da barra de avisos
     pv=2026-12-16T18:30&pvfim=2026-12-16T19:00   contagem da pré-venda de membros (só aparece nessa janela)
     Para testar outro horário: ?agora=2026-12-16T18:40 na URL da página. */
  var CFG={};try{var me=document.currentScript||document.querySelector('script[src*="midia/topo.js"]');new URL(me.src).searchParams.forEach(function(v,k){CFG[k]=v})}catch(e){}
  var COR=/^[0-9a-fA-F]{6}$/.test(CFG.cor||'')?'#'+CFG.cor:'';
  function hora(q){return new Date(q+(q.length<=16?':00-03:00':'')).getTime()}
  var DESVIO=0;try{var qa=new URLSearchParams(location.search).get('agora');if(qa)DESVIO=hora(qa)-Date.now()}catch(e){}
  var PV=CFG.pv?hora(CFG.pv):0,PVFIM=CFG.pvfim?hora(CFG.pvfim):0;
  var BRINDE_MIN=459, BRINDE_NOME='FRETE GRÁTIS'; /* desde 16/12/2026: frete grátis acima de R$459 (antes: camiseta sortida grátis acima de R$599) */
  var AVISOS=[
    ['🚚 FRETE GRÁTIS PARA TODO O BRASIL ACIMA DE R$459',''],
    ['ABAIXO DE R$459, FRETE FIXO DE R$9,90',''],
    ['RASPE E GANHE UM DESCONTO SURPRESA',''],
    ['SEJA MEMBRO: ACESSO ANTECIPADO AOS DROPS','/seja-um-membro/']
  ];
  if(/\/seja-um-membro\/?/.test(location.pathname))AVISOS=AVISOS.filter(function(a){return !/^RASPE/.test(a[0])}); /* lá a raspadinha não abre */
  try{var cwr=JSON.parse(localStorage.getItem('cw_rasp3')||'{}');if(/(?:^|; )queryCoupon=/.test(document.cookie)||(!cwr.p&&cwr.link&&Date.now()-cwr.link<30*864e5))AVISOS=AVISOS.filter(function(a){return !/^RASPE/.test(a[0])})}catch(e){} /* veio por link de cupom: sem chamada da raspadinha */
  function brl(v){return 'R$'+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
  var css=document.createElement('style');css.textContent=[
/* barra de avisos */
'.cwtp{position:relative;z-index:5;background:#B51F1F;color:#F4EEDF;overflow:hidden;font-weight:800;letter-spacing:.09em;font-size:13px;line-height:1;text-transform:uppercase}',
'.cwtp-tr{display:flex;width:max-content;animation:cwtp-run 38s linear infinite}',
'.cwtp:hover .cwtp-tr{animation-play-state:paused}',
'.cwtp-it{display:flex;align-items:center;gap:22px;padding:13px 22px;white-space:nowrap}',
'.cwtp-it a{color:inherit;text-decoration:none}.cwtp-it a:hover{text-decoration:underline}',
'.cwtp-dot{width:6px;height:6px;background:#F4EEDF;transform:rotate(45deg);flex:none}',
'@keyframes cwtp-run{to{transform:translateX(-50%)}}',
'@media (max-width:600px){.cwtp{font-size:11.5px}.cwtp-it{padding:11px 16px;gap:16px}}',
/* progresso do brinde no topo */
'.cwtg{background:#1A1A1A;color:#F4EEDF;font-size:12px;letter-spacing:.05em;text-align:center;padding:8px 16px 0;font-weight:600}',
'.cwtg[hidden]{display:none}','.cwtg-sm{display:none}@media (max-width:600px){.cwtg-lg{display:none}.cwtg-sm{display:inline}}',
'.cwtg b{color:#fff}.cwtg-bar{height:4px;background:#3a3a3a;margin:8px -16px 0}.cwtg-bar i{display:block;height:100%;background:#E0473C;transition:width .5s}',
/* bloco de brinde (carrinho e produto) */
'.cwgb{border:1px solid #1A1A1A;padding:12px 14px;margin:8px 0;background:#F4F1EA;color:#1A1A1A;font-size:13px;line-height:1.35}',
'.cwgb-t{display:flex;gap:10px;align-items:flex-start}.cwgb-t svg{flex:none;width:22px;height:22px;color:#B51F1F}',
'.cwgb strong{letter-spacing:.02em}',
'.cwgb-bar{position:relative;height:8px;background:#ddd8cc;margin:10px 0 4px;border-radius:4px;overflow:hidden}',
'.cwgb-bar i{position:absolute;left:0;top:0;bottom:0;background:#B51F1F;border-radius:4px;transition:width .5s}',
'.cwgb-l{display:flex;justify-content:space-between;font-size:11px;color:#666}',
'.cwgb.ok{background:#1A1A1A;color:#F4EEDF;border-color:#1A1A1A}.cwgb.ok .cwgb-bar{background:#444}.cwgb.ok .cwgb-bar i{background:#4caf50}.cwgb.ok .cwgb-l{color:#bbb}.cwgb.ok svg{color:#4caf50}',
'.cart-summary-gift-promotion-bar,[data-store="product-gift-promotion"]{display:none!important}',
/* logo 3D */
'.cwlg{display:inline-block;perspective:700px;line-height:0}',
'.cwlg-in{position:relative;display:inline-block;transform-style:preserve-3d;animation:cwlg-turn 7s cubic-bezier(.65,0,.35,1) infinite;transition:transform .2s}',
'.cwlg-in img{display:block;position:relative;backface-visibility:hidden;-webkit-backface-visibility:hidden}',
'.cwlg-in .cwlg-l{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:brightness(0) invert(.62);opacity:1;pointer-events:none}',
'.cwlg-in .cwlg-b{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:rotateY(180deg) translateZ(4px);pointer-events:none}',
'.cwlg:hover .cwlg-in{animation-play-state:paused}',
'@keyframes cwlg-turn{0%,62%{transform:rotateY(0) rotateX(0)}70%{transform:rotateY(-14deg) rotateX(6deg)}86%{transform:rotateY(180deg) rotateX(-4deg)}94%,100%{transform:rotateY(360deg) rotateX(0)}}',
'.cwpv{display:none;align-items:center;justify-content:center;gap:10px;padding:11px 16px;white-space:nowrap;color:inherit;text-decoration:none}',
'.cwtp.em-pv .cwtp-tr{display:none}.cwtp.em-pv .cwpv{display:flex}',
'.cwpv b{display:inline-block;min-width:4.2ch;padding:4px 7px;background:#F4EEDF;color:#1A1A1A;font-variant-numeric:tabular-nums;letter-spacing:.04em}',
'.cwpv-dot{width:8px;height:8px;border-radius:50%;background:#E0473C;animation:cwpv-p 1s ease-in-out infinite;flex:none}',
'@keyframes cwpv-p{50%{opacity:.25}}',
'.cwpv-sm{display:none}@media (max-width:600px){.cwpv-lg{display:none}.cwpv-sm{display:inline}.cwpv{gap:8px;padding:9px 12px}}',
'@media (prefers-reduced-motion:reduce){.cwtp-tr,.cwlg-in,.cwpv-dot{animation:none}}'
].join('\n');document.head.appendChild(css);
  var GIFT='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h11v3h3.4l3.6 4.2V17h-2.1a2.5 2.5 0 0 1-4.8 0H9.9a2.5 2.5 0 0 1-4.8 0H3V5zm11 5v3.2h5.2L17 10.6V10h-3zM7.5 15.8a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm8.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>';
  function ready(f){if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f)}
  function subtotal(){var v=null;try{if(window.LS&&LS.cart&&typeof LS.cart.subtotal==='number')v=LS.cart.subtotal/100}catch(e){}
    if(v===null){var e=document.querySelector('.js-cart-subtotal[data-priceraw]');if(e)v=(+e.getAttribute('data-priceraw')||0)/100}return v||0}
  function precoProduto(){var e=document.querySelector('[data-store^="product-price"] .js-price-display, .js-price-display');if(!e)return 0;var raw=e.getAttribute('data-product-price');if(raw)return +raw/100;var m=(e.textContent||'').replace(/\./g,'').match(/(\d+),(\d{2})/);return m?+(m[1]+'.'+m[2]):0}
  ready(function(){
    /* 1) barra de avisos */
    var hd=document.querySelector('header.js-header')||document.querySelector('header');
    if(hd&&hd.parentNode&&!document.querySelector('.cwtp')){
      var bar=document.createElement('div');bar.className='cwtp';bar.setAttribute('role','region');bar.setAttribute('aria-label','Avisos');
      var tr=document.createElement('div');tr.className='cwtp-tr';
      for(var r=0;r<2;r++){var it=document.createElement('div');it.className='cwtp-it';if(r)it.setAttribute('aria-hidden','true');
        for(var k=0;k<3;k++)AVISOS.forEach(function(a){var x=a[1]?document.createElement('a'):document.createElement('span');x.textContent=a[0];if(a[1]){x.href=a[1];if(r||k)x.tabIndex=-1}it.appendChild(x);var d=document.createElement('i');d.className='cwtp-dot';it.appendChild(d)});
        tr.appendChild(it)}
      bar.appendChild(tr);
      if(COR)bar.style.background=COR;
      if(PV&&PVFIM>PV){
        var pv=document.createElement('a');pv.className='cwpv';pv.href='/acessorios/bones/';
        pv.innerHTML='<i class="cwpv-dot" aria-hidden="true"></i><span class="cwpv-lg">ACESSO ANTECIPADO DE MEMBROS · PREÇO EXCLUSIVO ACABA EM</span><span class="cwpv-sm">PREÇO DE MEMBRO ACABA EM</span><b>30:00</b>';
        bar.appendChild(pv);var pvb=pv.querySelector('b');
        var tique=function(){var t=Date.now()+DESVIO,on=t>=PV&&t<PVFIM;bar.classList.toggle('em-pv',on);
          if(on){var r=Math.ceil((PVFIM-t)/1000),m=Math.floor(r/60),s2=r%60;pvb.textContent=(m<10?'0':'')+m+':'+(s2<10?'0':'')+s2;pv.setAttribute('aria-label','Pré-venda de membros: preço exclusivo acaba em '+m+' minutos')}
          return t<PVFIM};
        if(tique()){var pvi=setInterval(function(){if(!tique())clearInterval(pvi)},1000)}
      }
      var g=document.createElement('div');g.className='cwtg';g.hidden=true;g.setAttribute('aria-live','polite');g.innerHTML='<span class="cwtg-t"></span><div class="cwtg-bar"><i></i></div>';
      hd.parentNode.insertBefore(bar,hd);hd.parentNode.insertBefore(g,hd);
      /* depois que o tema monta a parte fixa do cabeçalho, levamos avisos + faixa para dentro dela:
         assim avisos, logo e menu ficam sempre na tela ao rolar */
      var encaixa=function(){var sw=hd.querySelector('.sticky-header-wrapper');if(!sw)return false;
        if(bar.parentNode!==sw){sw.insertBefore(g,sw.firstChild);sw.insertBefore(bar,sw.firstChild)}
        var ph=hd.querySelector('.sticky-header-placeholder'),db=document.getElementById('draft-bar');/* faixa "Rascunho" só existe no preview */
        sw.style.top=sw.classList.contains('is-fixed')&&db?db.offsetHeight+'px':'';
        if(ph&&ph.classList.contains('is-active'))ph.style.height=sw.offsetHeight+'px';return true};
      encaixa();window.addEventListener('scroll',encaixa,{passive:true});window.addEventListener('resize',encaixa);
      var tries=0,iv=setInterval(function(){if(encaixa()||++tries>40)clearInterval(iv)},250);
    }
    /* 3) logo 3D */
    [].forEach.call(document.querySelectorAll('header .logo-img'),function(img){
      if(img.closest('.cwlg'))return;var w=document.createElement('span');w.className='cwlg';var inr=document.createElement('span');inr.className='cwlg-in';
      img.parentNode.insertBefore(w,img);w.appendChild(inr);inr.appendChild(img);img.loading='eager';
      for(var i=1;i<=6;i++){var l=img.cloneNode();l.removeAttribute('srcset');l.src=img.currentSrc||img.src;l.className='cwlg-l';l.alt='';l.setAttribute('aria-hidden','true');l.style.transform='translateZ(-'+(i*0.8)+'px)';inr.insertBefore(l,img)}
      var b=img.cloneNode();b.removeAttribute('srcset');b.src=img.currentSrc||img.src;b.className='cwlg-b';b.alt='';b.setAttribute('aria-hidden','true');inr.appendChild(b);
      img.style.transform='translateZ(1px)';
      w.addEventListener('pointermove',function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;inr.style.transform='rotateY('+(x*28)+'deg) rotateX('+(-y*22)+'deg)'});
      w.addEventListener('pointerleave',function(){inr.style.transform=''});
    });
    /* 2) brinde */
    function bloco(sub,msg){var pct=Math.min(100,sub/BRINDE_MIN*100),ok=sub>=BRINDE_MIN;
      var t=ok?'<strong>Você ganhou '+BRINDE_NOME.toLowerCase()+'!</strong> Ele já vale para este pedido.':(msg||'Faltam <strong>'+brl(BRINDE_MIN-sub)+'</strong> para você ganhar <strong>'+BRINDE_NOME.toLowerCase()+'</strong>.');
      return {ok:ok,html:'<div class="cwgb-t">'+GIFT+'<div>'+t+'</div></div><div class="cwgb-bar" role="progressbar" aria-label="Progresso até o frete grátis" aria-valuemin="0" aria-valuemax="'+BRINDE_MIN+'" aria-valuenow="'+Math.round(Math.min(sub,BRINDE_MIN))+'"><i style="width:'+pct+'%"></i></div><div class="cwgb-l"><span>'+(sub>0?'No carrinho: '+brl(sub):'Carrinho vazio')+'</span><span>'+brl(BRINDE_MIN)+' = frete grátis</span></div>'}}
    function pinta(el,b,extra){el.className='cwgb'+(extra?' '+extra:'')+(b.ok?' ok':'');if(el.__h!==b.html){el.innerHTML=b.html;el.__h=b.html}}
    var ultimo=-1,nome=BRINDE_NOME.toLowerCase();
    function atualiza(){
      var sub=subtotal();
      /* topo */
      var g=document.querySelector('.cwtg');if(g){if(sub>0){g.hidden=false;var falta=BRINDE_MIN-sub;g.querySelector('.cwtg-t').innerHTML=falta>0?'Faltam <b>'+brl(falta)+'</b><span class="cwtg-lg"> para ganhar '+nome+'</span><span class="cwtg-sm"> para o frete grátis</span>':'🎉 Você ganhou '+nome+'!';g.querySelector('.cwtg-bar i').style.width=Math.min(100,sub/BRINDE_MIN*100)+'%'}else g.hidden=true}
      /* carrinho (gaveta e página) */
      [].forEach.call(document.querySelectorAll('.cart-row'),function(row){var el=row.querySelector('.cwgb');if(!el){el=document.createElement('div');row.insertBefore(el,row.firstChild)}
        if(sub>0){el.style.display='';pinta(el,bloco(sub))}else el.style.display='none'});
      /* produto */
      if(window.LS&&LS.template==='product'){var form=document.querySelector('[data-store^="product-form"]')||document.querySelector('.js-product-form'),pe=document.querySelector('.cwgb-prod');
        if(!pe&&form){pe=document.createElement('div');var alvo=document.querySelector('[data-store="product-gift-promotion"]');if(alvo&&alvo.parentNode)alvo.parentNode.insertBefore(pe,alvo);else form.parentNode.insertBefore(pe,form)}
        if(pe){var pp=precoProduto(),msg;
          if(sub+pp>=BRINDE_MIN&&sub<BRINDE_MIN)msg='Com esta peça no carrinho, <strong>você ganha '+nome+'</strong>.';
          else if(sub>0)msg='Faltam <strong>'+brl(BRINDE_MIN-sub)+'</strong> para você ganhar <strong>'+nome+'</strong>.';
          else msg='Acima de <strong>'+brl(BRINDE_MIN)+'</strong>, você ganha <strong>'+nome+'</strong>.'+(pp?' Com esta peça, faltariam '+brl(BRINDE_MIN-pp)+'.':'');
          pinta(pe,bloco(sub,msg),'cwgb-prod')}}
    }
    atualiza();setInterval(function(){var s=subtotal();if(s!==ultimo){ultimo=s;atualiza()}},700);
    document.addEventListener('click',function(){setTimeout(atualiza,1200)},true);
  });
  /* Rodapé: o cadastro guarda o WhatsApp só com dígitos (o link precisa assim); aqui trocamos o texto exibido */
  (function(){function poe(){var l=document.querySelectorAll('footer a[href*="wa.me"]');[].forEach.call(l,function(a){if(/^\+?\d{10,}$/.test(a.textContent.trim()))a.textContent='Chamar no WhatsApp'});return l.length>0}
    if(!poe()){document.addEventListener('DOMContentLoaded',poe);var n=0,iv=setInterval(function(){if(poe()||++n>40)clearInterval(iv)},250)}})();
  /* Rodapé: logo das faixinhas (o mesmo selo do site atual), centralizado acima da linha de pagamentos/copyright */
  (function(){var SELO='https://crosswalkco.github.io/midia/fotos/selo-rodape.png';
    function poe(){if(document.querySelector('.cw-selo'))return true;var f=document.querySelector('footer');if(!f)return false;
      var d=document.createElement('div');d.className='cw-selo';d.style.cssText='text-align:center;padding:4px 0 20px;line-height:0';
      var im=document.createElement('img');im.src=SELO;im.alt='Crosswalk';im.loading='lazy';im.style.cssText='width:84px!important;max-width:84px!important;height:84px!important;object-fit:contain;display:inline-block';d.appendChild(im);
      var leg=f.querySelector('[class*=legal]');if(leg&&leg.parentNode)leg.parentNode.insertBefore(d,leg);else f.appendChild(d);return true}
    if(!poe()){document.addEventListener('DOMContentLoaded',poe);var n=0,iv=setInterval(function(){if(poe()||++n>40)clearInterval(iv)},250)}})();
})();
/* Acessibilidade: o tema Ipanema deixa os links do carrossel com o nome "t:names.slide" (tradução faltando). Troca por um nome que diz para onde o link leva. */
(function(){
  function nomeia(){document.querySelectorAll('a[aria-label="t:names.slide"]').forEach(function(a){
    var h=a.getAttribute('href')||'',n;
    if(/chat\.whatsapp\.com/.test(h))n='Entrar no grupo de membros no WhatsApp';
    else if(/mais-vendidos/.test(h))n='Ver os mais vendidos';
    else if(/pantera/.test(h))n='Ver a coleção Crosswalk x Pantera';
    else{var p=h.replace(/^https?:\/\/[^\/]+/,'').split('/').filter(Boolean).pop()||'';n=p?'Ver '+p.replace(/-/g,' '):'Ver destaque'}
    a.setAttribute('aria-label',n)})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nomeia);else nomeia();
})();
