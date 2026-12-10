/* Crosswalk: ajustes de conversão na página de produto.
   1) Faixa de confiança logo abaixo do "Adicionar ao carrinho" (frete fixo, brinde, troca de tamanho).
   2) No celular, barra fixa embaixo com preço e "ESCOLHER TAMANHO" quando o botão de compra sai da tela.
      Ela leva até o seletor de tamanho (não adiciona sozinha, para ninguém comprar o tamanho errado).
   Para desfazer: tirar a linha do conversao.js de templates/pages/product.json. */
(function(){
  if(window.__cwConv)return;window.__cwConv=1;
  var css=document.createElement('style');css.textContent=[
'.cwcv-tr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:12px 0 4px;padding:0;list-style:none}',
'.cwcv-tr li{background:#F6F3EA;padding:10px 8px;text-align:center;font-size:11px;line-height:1.3;letter-spacing:.02em;color:#1A1A1A}',
'.cwcv-tr li i{display:block;font-style:normal;font-size:17px;margin-bottom:4px}',
'.cwcv-tr li b{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.05em}',
'.cwcv-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:none;align-items:center;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid rgba(0,0,0,.1);box-shadow:0 -6px 20px rgba(0,0,0,.08);transform:translateY(110%);transition:transform .25s}',
'.cwcv-bar.on{transform:none}',
'.cwcv-bar div{flex:1;min-width:0;line-height:1.2}',
'.cwcv-bar small{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.7}',
'.cwcv-bar b{font-size:17px}',
'.cwcv-bar button{flex:0 0 auto;height:46px;padding:0 18px;border:0;background:#B51F1F;color:#fff;font:inherit;font-weight:800;font-size:13px;letter-spacing:.08em;cursor:pointer}',
'@keyframes cwcv-p{0%,100%{box-shadow:0 0 0 0 rgba(181,31,31,.0)}50%{box-shadow:0 0 0 4px rgba(181,31,31,.45)}}',
'.cwcv-pulse{animation:cwcv-p .7s ease 2}',
'@media(max-width:820px){.cwcv-bar{display:flex}}',
/* o botão flutuante da raspadinha sobe quando a barra aparece */
'body.cwcv-on .cwr3-pill{bottom:calc(84px + env(safe-area-inset-bottom))!important}',
'@media(min-width:821px){body.cwcv-on .cwr3-pill{bottom:16px!important}}'
  ].join('\n');document.head.appendChild(css);

  function botao(){var l=document.querySelectorAll('input.js-addtocart.js-prod-submit-form');for(var i=0;i<l.length;i++){if(l[i].offsetParent!==null)return l[i]}return null}
  function monta(){
    var add=botao();if(!add)return false;if(document.querySelector('.cwcv-tr'))return true;
    var form=add.closest('form')||add.parentNode;
    var tr=document.createElement('ul');tr.className='cwcv-tr';
    tr.innerHTML='<li><i>🚚</i><b>Frete R$9,90</b>para todo o Brasil</li><li><i>🎁</i><b>Camiseta grátis</b>acima de R$599</li><li><i>🔁</i><b>Troca fácil</b><a href="/trocas-e-devolucoes/" style="color:inherit;text-decoration:underline">até 7 dias</a></li>';
    var alvo=add;while(alvo.parentNode&&alvo.parentNode!==form&&alvo.parentNode!==document.body)alvo=alvo.parentNode;/* bloco do botão inteiro, direto dentro do formulário */alvo.parentNode.insertBefore(tr,alvo.nextSibling);
    var nome=(document.querySelector('h1')||{}).textContent||'';
    var precoEl=document.querySelector('.js-price-display');
    var bar=document.createElement('div');bar.className='cwcv-bar';
    bar.innerHTML='<div><small></small><b></b></div><button type="button">ESCOLHER TAMANHO</button>';
    bar.querySelector('small').textContent=nome.trim();
    function preco(){bar.querySelector('b').textContent=precoEl?precoEl.textContent.trim():''}
    preco();if(precoEl)new MutationObserver(preco).observe(precoEl,{childList:true,characterData:true,subtree:true});
    document.body.appendChild(bar);
    bar.querySelector('button').addEventListener('click',function(){
      var gs=document.querySelectorAll('.js-product-variants-group'),sel=null;for(var i=0;i<gs.length;i++){if(gs[i].offsetParent!==null){sel=gs[i];break}}sel=sel||add;
      var y=sel.getBoundingClientRect().top+scrollY-140;window.scrollTo({top:y,behavior:'smooth'});
      setTimeout(function(){sel.classList.remove('cwcv-pulse');void sel.offsetWidth;sel.classList.add('cwcv-pulse')},500)});
    function sb(){var r=add.getBoundingClientRect();var fora=r.bottom<0||r.top>innerHeight;var on=fora&&scrollY>300;bar.classList.toggle('on',on);document.body.classList.toggle('cwcv-on',on&&innerWidth<=820)}
    addEventListener('scroll',sb,{passive:true});addEventListener('resize',sb);sb();
    return true}
  if(!monta()){var n=0,iv=setInterval(function(){if(monta()||++n>40)clearInterval(iv)},250)}
})();
