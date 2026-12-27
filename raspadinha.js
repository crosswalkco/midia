/* Raspadinha de cupom da Crosswalk (rodada 2).
   - Aparece em toda visita nova (home 2 s, categoria 6 s, produto 15 s). Se a pessoa fechar, só volta na próxima visita. ?raspadinha=1 na URL força aparecer.
   - Pede só o e-mail (vai para a newsletter da Nuvemshop).
   - Prêmio aleatório de 5% a 11% (tabela PESOS; até 14/12/2026 ia até 15%, até 15/12 até 12%; quem ganhou mais vê 11%). Cada valor tem um cupom próprio, difícil de adivinhar (CODS; vale para todos, inclusive quem já comprou).
   - O cupom é aplicado sozinho pelo link nativo da Nuvemshop /discount/CODIGO (vale quando a pessoa põe algo no carrinho).
   - Depois de raspar: bloco do grupo de membros (benefícios + link do grupo no WhatsApp). Sem segundo cupom.
   - Fechou sem pegar o cupom: fica um botão "RASPE E GANHE" no canto para reabrir. O aviso do topo também abre.
   Para desligar no site, remova as seções 'Raspadinha' do tema. */
(function(){
  if(window.__cwr3)return;window.__cwr3=1;
  /* home: 2 s; categoria: 6 s; produto: 15 s, para não cobrir a peça logo de cara */
  var ESPERA_MS=/^\/produtos\/[^\/]+/.test(location.pathname)?15000:(location.pathname==='/'?2000:6000);
  var PESOS={5:18,6:14,7:12,8:12,9:10,10:10,11:7};
  var FOTO='https://crosswalkco.github.io/midia/fotos/ig/DfajMFhkQMd.jpg';
  var K='cw_rasp3',st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
  if(st.p>11){st.p=11;try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}} /* desde 15/12/2026 o máximo é 11% (cupons de 12% a 15% desativados) */
  function save(){try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}}
  if(/\/(checkout|carrinho|cart|account|conta)/.test(location.pathname))return;
  if(/\/seja-um-membro\/?/.test(location.pathname))return; /* página de membros: sem raspadinha nem botão (20/12/2026) */
  if(/[?&]raspadinha\b/.test(location.search)){st={};save();try{localStorage.removeItem('cw_rasp');sessionStorage.removeItem('cw_rasp3_s')}catch(e){}} /* ?raspadinha=1 mostra de novo (para conferir) */
  function sorteia(){var t=0,k,r;for(k in PESOS)t+=PESOS[k];r=Math.random()*t;for(k in PESOS){r-=PESOS[k];if(r<0)return +k}return 5}
  /* códigos difíceis de adivinhar, um por faixa; guardados embaralhados */
  var CODS={"5":"NS1QU1A5Vi1XQw==","6":"Ni05VEhXVC1XQw==","7":"Ny1NNVdCWi1XQw==","8":"OC1EVFdFSC1XQw==","9":"OS02RVdNRi1XQw==","10":"MDEtSEZLTkQtV0M=","11":"MTEtMjI5UVgtV0M=","12":"MjEtWUpVREotV0M=","13":"MzEtRlQ2UVItV0M=","14":"NDEtQ1czQjUtV0M=","15":"NTEtQkVQQTUtV0M="};
  function codigo(p){try{return atob(CODS[p]).split('').reverse().join('')}catch(e){return ''}}
  function aplica(p){try{fetch('/discount/'+codigo(p),{credentials:'include',redirect:'follow'}).catch(function(){})}catch(e){}}
  /* entrou por um link de desconto (/discount/CODIGO): a Nuvemshop grava o cookie queryCoupon. Essa pessoa já tem cupom,
     então a raspadinha (janela, botão e aviso do topo) não aparece para ela por 30 dias (27/12/2026). Cupons da própria raspadinha não contam. */
  (function(){var m=document.cookie.match(/(?:^|; )queryCoupon=([^;]*)/),c=m?decodeURIComponent(m[1]).toUpperCase():'',meus=false;
    for(var k in CODS)if(codigo(k)===c)meus=true;
    if(c&&!meus&&!st.p){st.link=Date.now();save()}})();
  if(!st.p&&st.link&&Date.now()-st.link<30*864e5)return;
  var css=document.createElement('style');css.textContent=[
'.cwr3{position:fixed;inset:0;z-index:99997;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px}',
'.cwr3[hidden],.cwr3 [hidden],.cwr3-pill[hidden]{display:none!important}',
'.cwr3-box{position:relative;display:grid;grid-template-columns:1fr 1.15fr;background:#111;color:#F1EEE3;width:min(760px,100%);max-height:94vh;overflow:auto}',
'.cwr3-img{background:#222 center/cover no-repeat;min-height:420px}',
'@media (max-width:640px){.cwr3-box{grid-template-columns:1fr}.cwr3-img{min-height:0;height:130px;background-position:center 30%}}',
'.cwr3-in{padding:30px 26px 22px;display:flex;flex-direction:column;justify-content:center}',
'.cwr3-x{position:absolute;top:4px;right:4px;background:none;border:0;font-size:20px;cursor:pointer;padding:10px;color:#F1EEE3;z-index:2}',
'.cwr3-mb{margin-top:16px;border-top:1px solid #333;padding-top:14px}','.cwr3-mb ul{margin:8px 0 12px;padding:0;list-style:none;font-size:13px;line-height:1.7}','.cwr3-mb li:before{content:"✓ ";color:#E0473C;font-weight:700}',
'.cwr3-k{margin:0;font-size:11px;letter-spacing:.18em;color:#E0473C;font-weight:700}',
'.cwr3 h2{margin:8px 0 8px;font-size:32px;line-height:1.02;color:#F1EEE3;letter-spacing:.01em}',
'.cwr3-d{margin:0 0 16px;font-size:14px;color:#cfcabd}',
'.cwr3-f{display:grid;gap:10px}',
'.cwr3-f input{padding:13px 12px;border:1px solid #555;background:#1b1b1b;color:#F1EEE3;font:inherit;font-size:15px;width:100%;box-sizing:border-box}',
'.cwr3-f input:focus{outline:2px solid #E0473C;outline-offset:0}',
'.cwr3-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}',
'.cwr3-err{margin:0;color:#ff8a80;font-size:12px}',
'.cwr3-b{display:block;text-align:center;text-decoration:none;background:#B51F1F;color:#fff;border:0;padding:15px;font:inherit;font-weight:700;letter-spacing:.07em;cursor:pointer;width:100%;box-sizing:border-box}',
'.cwr3-b[disabled]{opacity:.6}',
'.cwr3-wa{background:#25D366;color:#0b2914;display:flex;align-items:center;justify-content:center;gap:8px}',
'.cwr3-wa svg{width:18px;height:18px}',
'.cwr3-lg{margin:8px 0 0;font-size:11px;color:#8d887c}',
'.cwr3-card{position:relative;width:100%;aspect-ratio:16/8;margin:6px 0 12px;touch-action:none;user-select:none}',
'.cwr3-prize{position:absolute;inset:0;background:#F1EEE3;color:#111;display:grid;place-content:center;gap:4px;text-align:center}',
'.cwr3-prize b{font-size:52px;line-height:1;color:#B51F1F}.cwr3-prize span{font-size:13px;letter-spacing:.06em}',
'.cwr3-cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab}',
'.cwr3-cod{display:flex;justify-content:space-between;align-items:center;border:1px dashed #777;padding:10px 12px;margin:0 0 6px;font-size:13px}',
'.cwr3-cod strong{font-size:17px;letter-spacing:.12em}',
'.cwr3-cod button{background:none;border:0;color:#F1EEE3;text-decoration:underline;cursor:pointer;font:inherit;font-size:12px}',
'.cwr3-ok{margin:0 0 14px;font-size:12.5px;color:#9be3a8}',
'.cwr3-skip{background:none;border:0;text-decoration:underline;font:inherit;font-size:12px;color:#8d887c;cursor:pointer;margin-top:8px;align-self:center}',
'.cwr3-pill{position:fixed;left:14px;bottom:14px;z-index:9990;display:flex;align-items:center;gap:8px;background:#111;color:#F1EEE3;border:0;padding:10px 14px;font:inherit;font-size:12px;font-weight:700;letter-spacing:.06em;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}',
'.cwr3-pill b{color:#E0473C}'
].join('\n');document.head.appendChild(css);
  var WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z"/></svg>';
  var waHref='https://chat.whatsapp.com/BMZgE0JbO2F7TgbvWREKIf'; /* link do grupo, o mesmo da página Seja um membro */
  var ov=document.createElement('div');ov.className='cwr3';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','cwr3-t');
  ov.innerHTML='<div class="cwr3-box"><div class="cwr3-img" style="background-image:url('+FOTO+')" aria-hidden="true"></div><div class="cwr3-in">'+
    '<button type="button" class="cwr3-x" aria-label="Fechar">&#10005;</button>'+
    '<div class="cwr3-s1"><p class="cwr3-k">SÓ PRA VOCÊ</p><h2 id="cwr3-t">RASPE E GANHE UM DESCONTO SURPRESA</h2><p class="cwr3-d">Deixe seu e-mail para liberar a raspadinha. O desconto já entra no seu carrinho.</p>'+
      '<form class="cwr3-f" novalidate><input type="email" name="email" required autocomplete="email" placeholder="seuemail@exemplo.com" aria-label="Seu e-mail">'+
      '<div class="cwr3-hp" aria-hidden="true"><input type="text" name="winnie-pooh" tabindex="-1" autocomplete="off"></div><p class="cwr3-err" aria-live="polite"></p>'+
      '<button type="submit" class="cwr3-b">LIBERAR RASPADINHA</button><p class="cwr3-lg">Ao enviar, você aceita receber novidades da Crosswalk por e-mail. Dá para sair quando quiser.</p></form></div>'+
    '<div class="cwr3-s2" hidden><p class="cwr3-k">AGORA É COM VOCÊ</p><h2>RASPE AQUI</h2>'+
      '<div class="cwr3-card"><div class="cwr3-prize"><b class="cwr3-pv"></b><span>DE DESCONTO NO SEU PEDIDO</span></div><canvas class="cwr3-cv" aria-label="Área para raspar"></canvas></div>'+
      '<div class="cwr3-done" hidden><div class="cwr3-cod"><span>Cupom <strong class="cwr3-cc"></strong></span><button type="button" class="cwr3-copy">copiar</button></div>'+
      '<p class="cwr3-ok">✓ Já aplicamos no seu carrinho. É só escolher as peças.</p>'+
      '<div class="cwr3-mb"><p class="cwr3-k">GRUPO DE MEMBROS · GRÁTIS</p><ul><li>Acesso antecipado aos lançamentos</li><li>Brindes e promoções só para membros</li><li>Eventos exclusivos e bastidores</li></ul>'+
      '<a class="cwr3-b cwr3-wa" target="_blank" rel="noopener" href="'+waHref+'">'+WA+'QUERO SER MEMBRO</a></div></div>'+
      '<button type="button" class="cwr3-skip">Revelar sem raspar</button></div>'+
    '</div></div>';
  document.body.appendChild(ov);
  var pill=document.createElement('button');pill.type='button';pill.className='cwr3-pill';pill.hidden=true;document.body.appendChild(pill);
  function mostraPill(){if(st.p){pill.innerHTML='SEU CUPOM: <b>'+st.p+'% OFF</b>'}else{pill.innerHTML='RASPE E <b>GANHE UM DESCONTO</b>'}pill.hidden=false}
  function abre(){pill.hidden=true;ov.hidden=false;if(st.p)etapa2(false)}
  pill.addEventListener('click',abre);window.cwRaspadinha=abre;
  /* o aviso "RASPE E GANHE" do topo também abre a raspadinha */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.cwtp *, [class*=announcement] *');if(a&&/RASPE/i.test(a.textContent||'')&&a.textContent.length<80){e.preventDefault();abre()}},true);
  /* não abre por cima do carrinho, do "adicionado ao carrinho" ou de um vídeo aberto */
  function ocupado(){return [].some.call(document.querySelectorAll('.js-modal.modal-show,.js-alert-added-to-cart,.notification-add-to-cart,#modal-cart,.cws-ov'),function(e){var r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden'&&+c.opacity>0&&r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0})}
  /* o botão flutuante some enquanto o aviso de cookies está na tela, para não cobrir o "Entendi" */
  setInterval(function(){var c=document.querySelector('.js-notification-cookie-private');pill.style.visibility=c&&c.getBoundingClientRect().height>0&&getComputedStyle(c).display!=='none'?'hidden':''},600);
  var shown=false;function show(){if(shown)return;if(ocupado()){setTimeout(show,4000);return}shown=true;ov.hidden=false;var i=ov.querySelector('input[name=email]');setTimeout(function(){i&&i.focus()},50)}
  function close(){ov.hidden=true;if(!st.p){try{sessionStorage.setItem('cw_rasp3_s','1')}catch(e){}}mostraPill()}
  ov.querySelector('.cwr3-x').addEventListener('click',close);
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)close()});
  if(st.p){mostraPill();return}
  try{if(sessionStorage.getItem('cw_rasp3_s')){mostraPill();return}}catch(e){}
  setTimeout(show,ESPERA_MS);
  window.addEventListener('scroll',function on(){if(window.scrollY>(document.body.scrollHeight-innerHeight)*0.45){window.removeEventListener('scroll',on);setTimeout(show,800)}},{passive:true});
  var f=ov.querySelector('.cwr3-f'),err=ov.querySelector('.cwr3-err');
  f.addEventListener('submit',function(e){e.preventDefault();
    var em=f.email.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Confira o seu e-mail.';return}
    err.textContent='';var b=f.querySelector('.cwr3-b');b.disabled=true;b.textContent='ENVIANDO...';
    var p=sorteia();
    var fd=new URLSearchParams({email:em,'winnie-pooh':f['winnie-pooh'].value,name:'Raspadinha do site',message:'Raspadinha do site · prêmio '+p+'% · página: '+location.pathname,type:'newsletter',contact:'Enviar'});
    fetch('/',{method:'POST',body:fd,headers:{'Content-Type':'application/x-www-form-urlencoded'},credentials:'same-origin'}).catch(function(){}).then(function(){st={p:p,em:Date.now()};save();aplica(p);etapa2(false)});
  });
  var montado=false;
  function etapa2(jaRaspou){
    ov.querySelector('.cwr3-s1').hidden=true;ov.querySelector('.cwr3-s2').hidden=false;
    ov.querySelector('.cwr3-pv').textContent=st.p+'% OFF';ov.querySelector('.cwr3-cc').textContent=codigo(st.p);
    if(jaRaspou||st.raspou){revelaJa();return}
    if(montado)return;montado=true;
    var cv=ov.querySelector('.cwr3-cv'),card=ov.querySelector('.cwr3-card'),r=card.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
    cv.width=r.width*dpr;cv.height=r.height*dpr;var c=cv.getContext('2d');c.scale(dpr,dpr);
    var gr=c.createLinearGradient(0,0,r.width,r.height);gr.addColorStop(0,'#8a8a8a');gr.addColorStop(.5,'#d6d3cc');gr.addColorStop(1,'#7d7d7d');
    c.fillStyle=gr;c.fillRect(0,0,r.width,r.height);c.fillStyle='#111';c.font='700 14px sans-serif';c.textAlign='center';c.fillText('RASPE COM O DEDO OU O MOUSE',r.width/2,r.height/2+5);
    for(var i=0;i<160;i++){c.fillStyle='rgba(255,255,255,'+(Math.random()*.3)+')';c.fillRect(Math.random()*r.width,Math.random()*r.height,2,2)}
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';/* cor opaca: cada passada apaga 100% (antes herdava a cor quase transparente da textura) */var down=false,feito=false,n=0;
    function pt(e){var b=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[t.clientX-b.left,t.clientY-b.top]}
    function risca(e){if(!down||feito)return;e.preventDefault();var p=pt(e);c.beginPath();c.arc(p[0],p[1],26,0,Math.PI*2);c.fill();if(++n%6===0)confere()}
    function confere(){var d=c.getImageData(0,0,cv.width,cv.height).data,v=0,tot=0;for(var i=3;i<d.length;i+=64){tot++;if(d[i]<128)v++}if(v/tot>0.25)revela() /* com ~1/4 raspado já dá para ler o desconto: libera tudo */}
    function revela(){if(feito)return;feito=true;cv.style.transition='opacity .4s';cv.style.opacity='0';setTimeout(function(){cv.remove()},450);fim()}
    cv.addEventListener('pointerdown',function(e){down=true;risca(e)});cv.addEventListener('pointermove',risca);window.addEventListener('pointerup',function(){if(down&&!feito)confere();down=false});
    cv.addEventListener('touchmove',function(e){risca(e)},{passive:false});
    ov.querySelector('.cwr3-skip').addEventListener('click',revela);
  }
  function revelaJa(){var cv=ov.querySelector('.cwr3-cv');if(cv)cv.remove();fim()}
  function fim(){st.raspou=1;save();ov.querySelector('.cwr3-done').hidden=false;ov.querySelector('.cwr3-skip').hidden=true}
  ov.querySelector('.cwr3-copy').addEventListener('click',function(){var b=this,ok=function(){b.textContent='copiado!'};if(navigator.clipboard)navigator.clipboard.writeText(codigo(st.p)).then(ok,ok);else ok()});
})();
