/* Crosswalk: landing page "Seja um membro" (só roda em /seja-um-membro/).
   - Foco em captar e-mail (vai para a newsletter da Nuvemshop, como a raspadinha e o quiz).
   - Depois do e-mail, mostra o botão do grupo de WhatsApp.
   - Botão de dúvidas abre o WhatsApp da loja (assim o número do cliente chega até vocês).
   Para desfazer: tirar o bloco "membro_code" de templates/pages/page.json. */
(function(){
  if(!/\/seja-um-membro\/?/.test(location.pathname))return;
  var B='https://crosswalkco.github.io/midia/';
  var GRUPO='https://chat.whatsapp.com/BMZgE0JbO2F7TgbvWREKIf';
  var ZAP='https://wa.me/5516992422331?text='+encodeURIComponent('Oi! Vim pela página Seja um membro e tenho uma dúvida:');
  var FOTOS=['fotos/real-membro-1.jpg','fotos/real-membro-2.jpg','fotos/real-membro-3.jpg','fotos/real-quiz-trator.jpg']; /* fotos reais de ensaio (Drive) */
  var css=document.createElement('style');css.textContent=[
'.cwm-hide{display:none!important}',
'.cwm{--ink:#1A1A1A;--cream:#E9E4D4;--paper:#F6F3EA;--red:#B51F1F;color:var(--ink);font-family:inherit;-webkit-font-smoothing:antialiased}',
'.cwm *{box-sizing:border-box}',
'.cwm a{text-decoration:none}',
'.cwm-hero{display:grid;grid-template-columns:1.05fr 1fr;background:var(--ink);color:var(--cream);min-height:min(78vh,720px)}',
'.cwm-hero-in{padding:clamp(32px,6vw,88px) clamp(20px,5vw,72px);display:flex;flex-direction:column;justify-content:center;gap:18px}',
'.cwm-k{font-size:12px;letter-spacing:.18em;font-weight:700;color:#E8A08F;margin:0}',
'.cwm h1{font-size:clamp(34px,5.4vw,68px);line-height:.98;letter-spacing:-.01em;margin:0;font-weight:800;text-transform:uppercase}',
'.cwm-sub{font-size:clamp(15px,1.4vw,18px);line-height:1.5;opacity:.85;margin:0;max-width:34em}',
'.cwm-img{background:#333 center 25%/cover no-repeat;min-height:320px}',
'.cwm-form{display:flex;flex-direction:column;gap:10px;max-width:460px;margin-top:6px}',
'.cwm-form .r{display:flex;gap:8px;flex-wrap:wrap}',
'.cwm-form input{flex:1 1 220px;height:52px;border:1.5px solid rgba(233,228,212,.35);background:rgba(255,255,255,.06);color:inherit;padding:0 16px;font:inherit;font-size:16px;border-radius:0;outline:none}',
'.cwm-form>input{flex:none}',
'.cwm-form input:focus{border-color:var(--cream)}',
'.cwm-form input::placeholder{color:rgba(233,228,212,.55)}',
'.cwm-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:52px;padding:0 26px;background:var(--red);color:#fff!important;border:0;font:inherit;font-weight:800;letter-spacing:.08em;font-size:14px;cursor:pointer;text-transform:uppercase;transition:transform .15s,background .15s}',
'.cwm-btn:hover{background:#9a1919;transform:translateY(-1px)}',
'.cwm-btn:disabled{opacity:.6;cursor:default;transform:none}',
'.cwm-btn.alt{background:transparent;border:1.5px solid currentColor;color:inherit!important}',
'.cwm-btn.zap{background:#1f8f4e}.cwm-btn.zap:hover{background:#18763f}',
'.cwm-mini{font-size:12px;opacity:.6;margin:0}',
'.cwm-err{color:#ff8a7a;font-size:13px;min-height:1em;margin:0}',
'.cwm-ok{display:flex;flex-direction:column;gap:12px;max-width:460px}',
'.cwm-ok b{font-size:20px}',
'.cwm-proof{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;opacity:.8;margin:4px 0 0;padding:0;list-style:none}',
'.cwm-proof li:before{content:"✓ ";color:#E8A08F;font-weight:700}',
'.cwm-sec{padding:clamp(48px,7vw,96px) clamp(20px,5vw,72px);max-width:1240px;margin:0 auto}',
'.cwm-h2{font-size:clamp(26px,3.4vw,42px);line-height:1.05;margin:0 0 28px;font-weight:800;text-transform:uppercase}',
'.cwm-ben{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}',
'.cwm-ben div{background:var(--paper);padding:28px 24px;border-top:4px solid var(--red)}',
'.cwm-ben i{font-style:normal;font-size:30px;display:block;margin-bottom:14px}',
'.cwm-ben b{display:block;font-size:17px;margin-bottom:8px;text-transform:uppercase;letter-spacing:.02em}',
'.cwm-ben p{margin:0;font-size:15px;line-height:1.5;opacity:.8}',
'.cwm-cta-row{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}',
'.cwm-steps{background:var(--ink);color:var(--cream)}',
'.cwm-steps ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;counter-reset:s}',
'.cwm-steps li{counter-increment:s;font-size:15px;line-height:1.5;opacity:.9}',
'.cwm-steps li:before{content:counter(s);display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:1.5px solid var(--cream);border-radius:50%;font-weight:800;margin-bottom:14px}',
'.cwm-steps li b{display:block;font-size:17px;text-transform:uppercase;margin-bottom:4px}',
'.cwm-gal{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}',
'.cwm-gal div{aspect-ratio:4/5;background:#ddd center/cover no-repeat}',
'.cwm-faq details{border-bottom:1px solid rgba(0,0,0,.12);padding:18px 0}',
'.cwm-faq summary{cursor:pointer;font-weight:700;font-size:16px;list-style:none;display:flex;justify-content:space-between;gap:16px}',
'.cwm-faq summary::-webkit-details-marker{display:none}',
'.cwm-faq summary:after{content:"+";font-size:22px;line-height:1}',
'.cwm-faq details[open] summary:after{content:"–"}',
'.cwm-faq p{margin:10px 0 0;line-height:1.55;opacity:.8}',
'.cwm-end{background:var(--red);color:#fff;text-align:center}',
'.cwm-end .cwm-sec{display:flex;flex-direction:column;align-items:center;gap:16px}',
'.cwm-end .cwm-btn{background:#fff;color:var(--ink)!important}',
'.cwm-end .cwm-btn.alt{background:transparent;color:#fff!important}',
'.cwm-bar{position:fixed;left:0;right:0;bottom:0;z-index:50;display:none;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(26,26,26,.96);transform:translateY(110%);transition:transform .25s}',
'.cwm-bar.on{transform:none}',
'.cwm-bar .cwm-btn{flex:1;height:48px;padding:0 12px;font-size:13px}',
'@media(max-width:820px){.cwm-hero{grid-template-columns:1fr}.cwm-img{order:-1;min-height:34vh}.cwm-ben,.cwm-steps ol{grid-template-columns:1fr}.cwm-ben div{padding:20px 18px;display:grid;grid-template-columns:36px 1fr;column-gap:12px}.cwm-ben i{grid-row:span 2;margin:0;font-size:26px}.cwm-ben b{margin-bottom:4px}.cwm-gal{grid-template-columns:repeat(3,1fr)}.cwm-bar{display:flex}.cwm-form .cwm-btn{width:100%}}'
  ].join('\n');document.head.appendChild(css);

  function monta(){
    var main=document.getElementById('MainContent');if(!main||document.querySelector('.cwm'))return !!main;
    [].forEach.call(main.querySelectorAll('.section-page-header,.section-main-page'),function(s){s.classList.add('cwm-hide')});
    var r=document.createElement('div');r.className='cwm';
    var form='<form class="cwm-form" novalidate><div class="r"><input type="email" name="email" placeholder="Seu melhor e-mail" autocomplete="email" aria-label="Seu e-mail" required><button type="submit" class="cwm-btn">QUERO SER MEMBRO</button></div><input type="tel" name="zap" placeholder="WhatsApp com DDD (opcional)" autocomplete="tel" aria-label="WhatsApp (opcional)" inputmode="tel"><input type="text" name="winnie-pooh" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;height:0;width:0;padding:0;border:0" aria-hidden="true"><p class="cwm-err" aria-live="polite"></p><p class="cwm-mini">É grátis. Sem spam: só lançamentos, promoções e eventos. Dá para sair quando quiser.</p></form>';
    r.innerHTML=
    '<section class="cwm-hero"><div class="cwm-hero-in"><p class="cwm-k">GRUPO DE MEMBROS CROSSWALK · GRÁTIS</p><h1>Chegue antes de todo mundo.</h1><p class="cwm-sub">Membros ficam sabendo dos drops primeiro, recebem brindes e promoções que não aparecem no site e participam dos eventos e bastidores da marca.</p><div class="cwm-slot">'+form+'</div><ul class="cwm-proof"><li>Acesso antecipado</li><li>Promoções só para membros</li><li>Eventos e bastidores</li></ul></div><div class="cwm-img" style="background-image:url('+B+FOTOS[0]+')" role="img" aria-label="Ensaio Crosswalk"></div></section>'+
    '<section class="cwm-sec"><h2 class="cwm-h2">O que você ganha sendo membro</h2><div class="cwm-ben">'+
      '<div><i>⚡</i><b>Acesso antecipado</b><p>Os lançamentos chegam primeiro para os membros, antes de abrir para todo mundo. Você escolhe com a grade completa.</p></div>'+
      '<div><i>🎁</i><b>Brindes e promoções</b><p>Cupons, brindes e condições que são só do grupo e não aparecem no site nem no Instagram.</p></div>'+
      '<div><i>📸</i><b>Eventos e bastidores</b><p>Convites para eventos, prévias das próximas peças e os bastidores das coleções.</p></div>'+
    '</div><div class="cwm-cta-row"><a href="#cwm-top" class="cwm-btn cwm-go">QUERO SER MEMBRO</a><a href="'+ZAP+'" target="_blank" rel="noopener" class="cwm-btn alt cwm-duv">TIRAR DÚVIDAS NO WHATSAPP</a></div></section>'+
    '<section class="cwm-steps"><div class="cwm-sec"><h2 class="cwm-h2">Como funciona</h2><ol><li><b>Deixe seu e-mail</b>Leva 10 segundos, aqui em cima.</li><li><b>Entre no grupo</b>Logo depois aparece o botão do grupo de membros no WhatsApp.</li><li><b>Receba primeiro</b>Drops, promoções e convites chegam antes para você.</li></ol><div class="cwm-cta-row"><a href="#cwm-top" class="cwm-btn cwm-go">COMEÇAR AGORA</a></div></div></section>'+
    '<section class="cwm-gal">'+FOTOS.slice(1).map(function(f){return '<div style="background-image:url('+B+f+')"></div>'}).join('')+'</section>'+
    '<section class="cwm-sec cwm-faq"><h2 class="cwm-h2">Dúvidas frequentes</h2>'+
      '<details><summary>É pago?</summary><p>Não. Ser membro da Crosswalk é de graça.</p></details>'+
      '<details><summary>Preciso já ter comprado na loja?</summary><p>Não. Qualquer pessoa pode entrar.</p></details>'+
      '<details><summary>Vou receber muita mensagem?</summary><p>Não. Só o que vale a pena: lançamentos, promoções e eventos. E dá para sair do grupo ou da lista de e-mails quando quiser.</p></details>'+
      '<details><summary>Como funciona o acesso antecipado?</summary><p>Quando tem lançamento, os membros recebem o aviso e o link antes de a peça abrir para todo mundo.</p></details>'+
      '<details><summary>Tenho outra dúvida</summary><p>Fala com a gente no WhatsApp: <a href="'+ZAP+'" target="_blank" rel="noopener" class="cwm-duv" style="color:#B51F1F;font-weight:700">abrir conversa</a>.</p></details>'+
    '</section>'+
    '<section class="cwm-end"><div class="cwm-sec"><h2 class="cwm-h2" style="margin:0">Faça parte da família Crosswalk</h2><p style="margin:0;opacity:.9">Grátis, em 10 segundos.</p><div class="cwm-cta-row" style="justify-content:center;margin-top:8px"><a href="#cwm-top" class="cwm-btn cwm-go">QUERO SER MEMBRO</a><a href="'+ZAP+'" target="_blank" rel="noopener" class="cwm-btn alt cwm-duv">TIRAR DÚVIDAS</a></div></div></section>'+
    '<div class="cwm-bar" aria-hidden="true"><a href="#cwm-top" class="cwm-btn cwm-go">QUERO SER MEMBRO</a><a href="'+ZAP+'" target="_blank" rel="noopener" class="cwm-btn zap cwm-duv" style="flex:0 0 auto">DÚVIDAS</a></div>';
    main.insertBefore(r,main.firstChild);
    r.querySelector('.cwm-hero').id='cwm-top';
    var slot=r.querySelector('.cwm-slot');
    function jaMembro(){slot.innerHTML='<div class="cwm-ok"><b>Falta só um passo ✓</b><p class="cwm-sub" style="margin:0">Entre no grupo de membros para receber os avisos antes de todo mundo.</p><a href="'+GRUPO+'" target="_blank" rel="noopener" class="cwm-btn zap cwm-grupo">ENTRAR NO GRUPO DO WHATSAPP</a></div>';
      [].forEach.call(r.querySelectorAll('.cwm-go'),function(a){a.textContent='ENTRAR NO GRUPO';a.href=GRUPO;a.target='_blank';a.rel='noopener'})}
    var feito=false;try{feito=!!localStorage.getItem('cwm_lead')}catch(e){}
    if(feito)jaMembro();
    else{var f=slot.querySelector('form'),er=f.querySelector('.cwm-err');
      f.addEventListener('submit',function(e){e.preventDefault();var em=f.email.value.trim(),zp=f.zap.value.replace(/\D/g,'');
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){er.textContent='Confira o seu e-mail.';f.email.focus();return}
        if(zp&&(zp.length<10||zp.length>13)){er.textContent='Confira o WhatsApp (com DDD) ou deixe em branco.';f.zap.focus();return}
        er.textContent='';var b=f.querySelector('button');b.disabled=true;b.textContent='ENVIANDO...';
        var fd=new URLSearchParams({email:em,'winnie-pooh':f['winnie-pooh'].value,name:'Página Seja um membro',phone:zp,message:'Página Seja um membro'+(zp?' · WhatsApp: '+zp:''),type:'newsletter',contact:'Enviar'});
        fetch('/',{method:'POST',body:fd,headers:{'Content-Type':'application/x-www-form-urlencoded'},credentials:'same-origin'}).catch(function(){}).then(function(){try{localStorage.setItem('cwm_lead',Date.now())}catch(e){}
          try{window.fbq&&fbq('track','Lead',{content_name:'Seja um membro'})}catch(e){}try{window.gtag&&gtag('event','generate_lead',{form:'seja_um_membro'})}catch(e){}
          jaMembro()})})}
    r.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;
      if(a.classList.contains('cwm-go')&&a.getAttribute('href')==='#cwm-top'){e.preventDefault();var t=document.getElementById('cwm-top');window.scrollTo({top:t.getBoundingClientRect().top+scrollY-90,behavior:'smooth'});var i=t.querySelector('input[type=email]');if(i)setTimeout(function(){i.focus({preventScroll:true})},450)}
      if(a.classList.contains('cwm-duv')){try{window.fbq&&fbq('track','Contact')}catch(e){}}});
    var bar=r.querySelector('.cwm-bar'),hero=r.querySelector('.cwm-hero');
    function sb(){var h=hero.getBoundingClientRect();bar.classList.toggle('on',h.bottom<60)}
    addEventListener('scroll',sb,{passive:true});sb();
    return true}
  if(!monta()){document.addEventListener('DOMContentLoaded',monta)}
})();
