/* Raspadinha de cupom da Crosswalk. Para desligar no site, remova a seção 'Raspadinha' do tema. */
(function(){if(document.getElementById('cwr2'))return;var w=document.createElement('div');w.innerHTML="<div class=\"cwr2\" id=\"cwr2\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cwr2-t\">\n  <div class=\"cwr2-box\">\n    <button type=\"button\" class=\"cwr2-x\" aria-label=\"Fechar\">&#10005;</button>\n    <div class=\"cwr2-s1\">\n      <p class=\"cwr2-k\">PRIMEIRA COMPRA</p>\n      <h2 id=\"cwr2-t\">RASPE E GANHE</h2>\n      <p class=\"cwr2-d\">Deixe seu e-mail e WhatsApp para liberar a raspadinha e descobrir o seu desconto.</p>\n      <form class=\"cwr2-f\" novalidate>\n        <label>E-mail<input type=\"email\" name=\"email\" required autocomplete=\"email\" placeholder=\"seuemail@exemplo.com\"></label>\n        <label>WhatsApp<input type=\"tel\" name=\"whats\" required autocomplete=\"tel\" inputmode=\"tel\" placeholder=\"(16) 99999-9999\"></label>\n        <div class=\"cwr2-hp\" aria-hidden=\"true\"><input type=\"text\" name=\"winnie-pooh\" tabindex=\"-1\" autocomplete=\"off\"></div>\n        <p class=\"cwr2-err\" aria-live=\"polite\"></p>\n        <button type=\"submit\" class=\"cwr2-b\">LIBERAR RASPADINHA</button>\n        <p class=\"cwr2-lg\">Ao enviar, você aceita receber novidades e ofertas da Crosswalk por e-mail e WhatsApp. Dá para sair quando quiser.</p>\n      </form>\n    </div>\n    <div class=\"cwr2-s2\" hidden>\n      <p class=\"cwr2-k\">AGORA É COM VOCÊ</p>\n      <h2>RASPE AQUI</h2>\n      <div class=\"cwr2-card\"><div class=\"cwr2-prize\"><b>10% OFF</b><span>cupom <strong>PRIMEIRA10</strong></span></div><canvas class=\"cwr2-cv\" aria-label=\"Área para raspar\"></canvas></div>\n      <div class=\"cwr2-done\" hidden><button type=\"button\" class=\"cwr2-b cwr2-copy\">COPIAR CUPOM PRIMEIRA10</button><p class=\"cwr2-lg\">Válido na primeira compra. Use no carrinho ou no checkout.</p></div>\n      <button type=\"button\" class=\"cwr2-skip\">Revelar sem raspar</button>\n    </div>\n  </div>\n</div>\n<style>\n.cwr2{position:fixed;inset:0;z-index:99997;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}\n.cwr2[hidden],.cwr2 [hidden]{display:none!important}\n.cwr2-box{position:relative;background:#fff;color:#1A1A1A;width:min(420px,100%);max-height:94vh;overflow:auto;padding:30px 24px 22px;text-align:center}\n.cwr2-x{position:absolute;top:6px;right:6px;background:none;border:0;font-size:20px;cursor:pointer;padding:8px;color:#1A1A1A}\n.cwr2-k{margin:0;font-size:11px;letter-spacing:.16em;color:#B51F1F;font-weight:700}\n.cwr2-box h2{margin:6px 0 8px;font-size:30px}\n.cwr2-d{margin:0 0 16px;font-size:14px;color:#444}\n.cwr2-f{display:grid;gap:10px;text-align:left}\n.cwr2-f label{display:grid;gap:4px;font-size:12px;font-weight:600}\n.cwr2-f input{padding:11px 12px;border:1px solid #bbb;font:inherit;font-size:15px;font-weight:400;width:100%;box-sizing:border-box}\n.cwr2-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}\n.cwr2-err{margin:0;color:#B51F1F;font-size:12px;min-height:0}\n.cwr2-b{background:#1A1A1A;color:#E9E4D4;border:0;padding:14px;font:inherit;font-weight:700;letter-spacing:.06em;cursor:pointer;width:100%}\n.cwr2-b[disabled]{opacity:.6}\n.cwr2-lg{margin:6px 0 0;font-size:11px;color:#777;text-align:center}\n.cwr2-card{position:relative;width:100%;aspect-ratio:16/9;margin:14px 0 12px;touch-action:none;user-select:none}\n.cwr2-prize{position:absolute;inset:0;background:#B51F1F;color:#fff;display:grid;place-content:center;gap:6px}\n.cwr2-prize b{font-size:44px;line-height:1}.cwr2-prize span{font-size:14px;letter-spacing:.04em}\n.cwr2-cv{position:absolute;inset:0;width:100%;height:100%;cursor:grab}\n.cwr2-skip{background:none;border:0;text-decoration:underline;font:inherit;font-size:12px;color:#777;cursor:pointer;margin-top:8px}\n</style>";while(w.firstChild)document.body.appendChild(w.firstChild);})();
(function(){
  var ov=document.getElementById('cwr2');if(!ov||window.__cwr2)return;window.__cwr2=1;
  var K='cw_rasp',now=Date.now(),st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
  if(st.ok||(st.fechou&&now-st.fechou<14*864e5))return;
  if(/\/(checkout|carrinho|cart|account|conta)/.test(location.pathname))return;
  document.body.appendChild(ov);
  function save(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
  var shown=false;function show(){if(shown)return;shown=true;ov.hidden=false;var i=ov.querySelector('input[name=email]');setTimeout(function(){i&&i.focus()},50)}
  function close(){ov.hidden=true;if(!st.ok)save({fechou:Date.now()})}
  setTimeout(show,12000);
  window.addEventListener('scroll',function on(){if(window.scrollY>(document.body.scrollHeight-innerHeight)*0.45){window.removeEventListener('scroll',on);setTimeout(show,800)}},{passive:true});
  ov.querySelector('.cwr2-x').addEventListener('click',close);
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)close()});
  var f=ov.querySelector('.cwr2-f'),err=ov.querySelector('.cwr2-err'),wa=f.querySelector('input[name=whats]');
  wa.addEventListener('input',function(){var d=wa.value.replace(/\D/g,'').slice(0,11);wa.value=d.length>6?'('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d});
  f.addEventListener('submit',function(e){e.preventDefault();
    var em=f.email.value.trim(),w=wa.value.replace(/\D/g,'');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent='Confira o seu e-mail.';return}
    if(w.length<10){err.textContent='Confira o seu WhatsApp com DDD.';return}
    err.textContent='';var b=f.querySelector('.cwr2-b');b.disabled=true;b.textContent='ENVIANDO...';
    var fd=new URLSearchParams({email:em,'winnie-pooh':f['winnie-pooh'].value,name:'Raspadinha do site',message:'Raspadinha do site · WhatsApp: '+wa.value+' · página: '+location.pathname,type:'newsletter',contact:'Enviar'});
    fetch('/',{method:'POST',body:fd,headers:{'Content-Type':'application/x-www-form-urlencoded'},credentials:'same-origin'}).catch(function(){}).then(function(){st={ok:Date.now()};save(st);etapa2()});
  });
  function etapa2(){ov.querySelector('.cwr2-s1').hidden=true;ov.querySelector('.cwr2-s2').hidden=false;
    var cv=ov.querySelector('.cwr2-cv'),card=ov.querySelector('.cwr2-card'),r=card.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
    cv.width=r.width*dpr;cv.height=r.height*dpr;var c=cv.getContext('2d');c.scale(dpr,dpr);
    c.fillStyle='#C9C4B8';c.fillRect(0,0,r.width,r.height);c.fillStyle='#1A1A1A';c.font='700 15px sans-serif';c.textAlign='center';c.fillText('RASPE COM O DEDO OU O MOUSE',r.width/2,r.height/2+5);
    for(var i=0;i<140;i++){c.fillStyle='rgba(255,255,255,'+(Math.random()*.25)+')';c.fillRect(Math.random()*r.width,Math.random()*r.height,2,2)}
    c.globalCompositeOperation='destination-out';var down=false,feito=false,n=0;
    function pt(e){var b=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[t.clientX-b.left,t.clientY-b.top]}
    function risca(e){if(!down||feito)return;e.preventDefault();var p=pt(e);c.beginPath();c.arc(p[0],p[1],22,0,Math.PI*2);c.fill();if(++n%12===0)confere()}
    function confere(){var d=c.getImageData(0,0,cv.width,cv.height).data,v=0,tot=0;for(var i=3;i<d.length;i+=64){tot++;if(d[i]===0)v++}if(v/tot>0.5)revela()}
    function revela(){if(feito)return;feito=true;cv.style.transition='opacity .4s';cv.style.opacity='0';setTimeout(function(){cv.remove()},450);ov.querySelector('.cwr2-done').hidden=false;ov.querySelector('.cwr2-skip').hidden=true}
    cv.addEventListener('pointerdown',function(e){down=true;risca(e)});cv.addEventListener('pointermove',risca);window.addEventListener('pointerup',function(){down=false});
    cv.addEventListener('touchmove',function(e){risca(e)},{passive:false});
    ov.querySelector('.cwr2-skip').addEventListener('click',revela);
    ov.querySelector('.cwr2-copy').addEventListener('click',function(){var b=this;var ok=function(){b.textContent='CUPOM COPIADO!'};if(navigator.clipboard)navigator.clipboard.writeText('PRIMEIRA10').then(ok,ok);else ok()});
  }
})();
