/* Quiz "Descubra a sua peça ideal" da Crosswalk (rodada 2, estilo quiz da On).
   Pergunta ocasião, caimento, tamanho (ou altura/peso, opcional), cor e estilo; no fim, pede o e-mail (newsletter), e devolve peças do catalogo.json
   + o tamanho recomendado nas camisetas (mesma conta da calculadora de tamanho).
   Para desligar no site, remova a seção 'home_quiz' no tema. */
(function(){
  var B='https://crosswalkco.github.io/midia/',root=document.getElementById('cwq-home');if(!root||root.dataset.ok)return;root.dataset.ok=1;
  /* tabela padrão das camisetas (largura de axila a axila, cm) e folgas iguais às da calculadora */
  var TAB=[['P',56],['M',58],['G',60],['GG',62],['XGG',64],['XGGG',66]],FOLGA={justo:3,medida:5.5,largo:10};
  function meia(a,p){return (0.55*p+0.25*a+15)/2}
  function tamanho(a,p,c){var alvo=meia(a,p)+FOLGA[c];for(var i=0;i<TAB.length;i++)if(TAB[i][1]>=alvo-1.5)return{t:TAB[i][0],l:TAB[i][1],max:false};return{t:'XGGG',l:66,max:true}}
  var css=document.createElement('style');css.textContent=[
'.cwq{padding:32px 16px}',
'.cwq-cta{display:grid;grid-template-columns:1.2fr 1fr;gap:0;background:#1A1A1A;color:#E9E4D4;overflow:hidden}',
'@media (max-width:720px){.cwq-cta{grid-template-columns:1fr}}',
'.cwq-cta-in{padding:30px 28px;display:flex;flex-direction:column;justify-content:center;gap:10px}',
'.cwq-cta small{font-size:11px;letter-spacing:.18em;color:#E0473C;font-weight:700}',
'.cwq-cta h2{margin:0;color:#E9E4D4;font-size:28px;line-height:1.05}.cwq-cta p{margin:0;max-width:460px;font-size:14px;opacity:.85}',
'.cwq-cta ul{margin:4px 0 6px;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}.cwq-cta li{font-size:11px;letter-spacing:.06em;border:1px solid #555;padding:4px 8px}',
'.cwq-mos{display:grid;grid-template-columns:1fr 1fr;gap:2px;background:#F1EEE3;padding:0}.cwq-mos img{width:100%;height:100%;aspect-ratio:1;object-fit:contain;background:#F1EEE3;display:block}',
'.cwq-cta-img{background:#333 center/cover no-repeat;min-height:220px}',
'.cwq-go{align-self:flex-start;background:#B51F1F;color:#fff;border:0;padding:14px 22px;font:inherit;font-weight:700;letter-spacing:.06em;cursor:pointer}',
'.cwq-ov{position:fixed;inset:0;z-index:99998;background:#F4F1EA;display:flex;flex-direction:column}.cwq-ov[hidden]{display:none}',
'.cwq-top{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #ddd8cc}',
'.cwq-back,.cwq-x{background:none;border:0;font:inherit;font-size:13px;cursor:pointer;padding:8px;color:#1A1A1A}.cwq-back[hidden]{visibility:hidden;display:block}',
'.cwq-x{margin-left:auto;font-size:20px}',
'.cwq-bar{flex:1;height:3px;background:#ddd8cc;max-width:420px;margin:0 auto}.cwq-bar i{display:block;height:100%;background:#1A1A1A;transition:width .3s}',
'.cwq-body{flex:1;overflow:auto;padding:32px 16px 40px}.cwq-wrap{max-width:720px;margin:0 auto}',
'.cwq-step{font-size:11px;letter-spacing:.16em;color:#B51F1F;font-weight:700;margin:0 0 8px}',
'.cwq-q{margin:0 0 6px;font-size:28px;line-height:1.1;color:#1A1A1A}.cwq-help{margin:0 0 22px;font-size:14px;color:#666}',
'.cwq-ops{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media (max-width:520px){.cwq-ops{grid-template-columns:1fr}}',
'.cwq-op{border:1px solid #cfc9bb;background:#fff;color:#1A1A1A;padding:16px 14px;font:inherit;font-weight:700;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:3px;transition:border-color .15s}',
'.cwq-op:hover,.cwq-op:focus-visible{border-color:#1A1A1A;outline:none;box-shadow:inset 0 0 0 1px #1A1A1A}',
'.cwq-op small{font-weight:400;color:#666;font-size:12.5px}',
'.cwq-body-in{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px}.cwq-body-in label{flex:1;min-width:140px;display:grid;gap:4px;font-size:12px;font-weight:600}',
'.cwq-body-in input{padding:12px;border:1px solid #cfc9bb;font:inherit;font-size:16px;background:#fff}',
'.cwq-row2{display:flex;gap:10px;flex-wrap:wrap}.cwq-next{background:#1A1A1A;color:#E9E4D4;border:0;padding:14px 22px;font:inherit;font-weight:700;letter-spacing:.06em;cursor:pointer}',
'.cwq-skip{background:none;border:0;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer;color:#555}',
'.cwq-tams{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:0 0 18px}@media (max-width:520px){.cwq-tams{grid-template-columns:repeat(3,1fr)}}',
'.cwq-tam{border:1px solid #cfc9bb;background:#fff;color:#1A1A1A;padding:18px 0;font:inherit;font-size:18px;font-weight:700;cursor:pointer}.cwq-tam:hover,.cwq-tam:focus-visible,.cwq-tam.on{border-color:#1A1A1A;box-shadow:inset 0 0 0 1px #1A1A1A;outline:none}',
'.cwq-calc{margin:0 0 14px;font-size:14px}.cwq-calc summary{cursor:pointer;text-decoration:underline;color:#333;margin-bottom:12px}',
'.cwq-mb{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border:2px solid #111;padding:14px 16px;margin:0 0 18px}.cwq-mb b{display:block;font-size:14px;letter-spacing:.04em;margin-bottom:3px}.cwq-mb span{font-size:13px;opacity:.8}.cwq-mb a{background:#25D366;color:#0b2914;text-decoration:none;font-weight:700;letter-spacing:.06em;padding:11px 16px;font-size:13px;white-space:nowrap}',
'.cwq-lead{background:#1A1A1A;color:#E9E4D4;padding:18px;margin:0 0 18px}.cwq-lead h4{margin:0 0 4px;font-size:16px;color:#fff;letter-spacing:.02em}.cwq-lead p{margin:0 0 12px;font-size:13px;opacity:.85}',
'.cwq-lead form{display:flex;gap:8px;flex-wrap:wrap}.cwq-lead input[type=email]{flex:1;min-width:200px;padding:12px;border:1px solid #444;background:#222;color:#fff;font:inherit;font-size:16px}',
'.cwq-lead button{background:#B51F1F;color:#fff;border:0;padding:12px 18px;font:inherit;font-weight:700;letter-spacing:.06em;cursor:pointer}.cwq-lead small{display:block;margin-top:8px;font-size:11px;opacity:.6}',
'.cwq-err{color:#B51F1F;font-size:12px;margin:0 0 10px;min-height:1em}',
'.cwq-sz{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;align-items:center;background:#1A1A1A;color:#E9E4D4;padding:16px 18px;margin:6px 0 18px}',
'.cwq-sz b{grid-row:span 2;font-size:40px;line-height:1;color:#fff}.cwq-sz span{font-size:13px}.cwq-sz small{font-size:12px;opacity:.75}',
'.cwq-why{margin:0 0 16px;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}.cwq-why li{font-size:12px;background:#fff;border:1px solid #ddd8cc;padding:5px 9px}',
'.cwq-res{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 18px}@media (max-width:520px){.cwq-res{grid-template-columns:1fr 1fr}}',
'.cwq-p{color:inherit;text-decoration:none;font-size:12px;font-weight:700;line-height:1.3;background:#fff;padding:8px;display:flex;flex-direction:column;gap:6px}',
'.cwq-p img{width:100%;aspect-ratio:3/4;object-fit:cover;background:#f2f2f2;display:block}',
'.cwq-p em{font-style:normal;font-size:10px;letter-spacing:.1em;color:#B51F1F}',
'.cwq-p u{margin-top:auto;font-weight:600;font-size:11px;letter-spacing:.06em}',
'.cwq-gift{font-size:13px;background:#fff;border-left:3px solid #B51F1F;padding:10px 12px;margin:0 0 16px}',
'.cwq-again{background:none;border:0;text-decoration:underline;cursor:pointer;font:inherit;padding:0;color:#1A1A1A}'
].join('\n');document.head.appendChild(css);
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  root.className='cwq';
  root.innerHTML='<div class="cwq-cta"><div class="cwq-cta-in"><small>QUIZ CROSSWALK</small><h2>DESCUBRA A SUA PEÇA IDEAL</h2><p>5 perguntas rápidas sobre como você usa e como gosta de vestir. No fim, as peças certas e o seu tamanho.</p><ul><li>OCASIÃO</li><li>CAIMENTO</li><li>TAMANHO</li><li>ESTILO</li></ul><button type="button" class="cwq-go">COMEÇAR (1 MIN)</button></div><div class="cwq-cta-img cwq-mos" aria-hidden="true"><img src="https://acdn-us.mitiendanube.com/stores/001/542/925/products/ref8offwhitecostas2-27e1459e8ebe1bbe3517706834674194-640-0.webp" alt="" loading="lazy"><img src="https://acdn-us.mitiendanube.com/stores/001/542/925/products/ref1pretacostas-f2bd0f2cd7cb2216c517706807209409-640-0.webp" alt="" loading="lazy"><img src="https://acdn-us.mitiendanube.com/stores/001/542/925/products/ref3marromcostas-b25e0ae43ac3427d6d17706809762365-640-0.webp" alt="" loading="lazy"><img src="https://acdn-us.mitiendanube.com/stores/001/542/925/products/bbtee1offwhitefrente-0ecb494621d2b59ecf17706753772063-640-0.webp" alt="" loading="lazy"></div></div>';
  var ov=el('div','cwq-ov');ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Descubra a sua peça ideal');
  ov.innerHTML='<div class="cwq-top"><button type="button" class="cwq-back">‹ Voltar</button><div class="cwq-bar"><i></i></div><button type="button" class="cwq-x" aria-label="Fechar">&#10005;</button></div><div class="cwq-body"><div class="cwq-wrap"></div></div>';
  document.body.appendChild(ov);
  var body=ov.querySelector('.cwq-wrap'),bar=ov.querySelector('.cwq-bar i'),back=ov.querySelector('.cwq-back'),cat=null,ans={},hist=[];
  var Q=[
    {k:'uso',q:'Pra que você quer a peça?',h:'A gente indica peças diferentes pra cada situação.',o:[['dia','Dia a dia','faculdade, trampo, resolver a vida'],['role','Rolê','sair à noite, show, encontro'],['presente','Presente','vou dar pra alguém'],['complemento','Completar o look','boné, shorts ou moletom']]},
    {k:'cai',q:'Como você gosta que a camiseta caia?',h:'Nossas camisetas têm modelagem ampla. Isso muda o tamanho que a gente vai indicar.',o:[['largo','Bem larga','oversized de verdade, ombro caído'],['medida','Na medida','solta, mas sem sobrar'],['justo','Mais justa','perto do corpo'],['baby','Baby tee','curtinha e acinturada']]},
    {k:'corpo',tipo:'corpo',q:'Qual tamanho você quer?',h:'Escolha o tamanho que você costuma usar.'},
    {k:'cor',q:'Qual cor você mais usa?',h:'',o:[['preto','Preto','não tem erro'],['claro','Claras','offwhite, areia, caqui'],['cor','Com cor','verde, marrom, marinho'],['','Tanto faz','me mostra o melhor']]},
    {k:'est',q:'Que tipo de estampa é a sua cara?',h:'',o:[['logo','Discreta','a marca em destaque, sem exagero'],['arte','Arte nas costas','estampa grande, pra ser notada'],['collab','Edição especial','collabs com parceiros de Ribeirão'],['','Tanto faz','']]}
  ];
  function pula(i){var q=Q[i];if(!q)return false;if(q.k==='corpo'&&ans.uso==='complemento')return true;return false}
  function step(i){if(i>=Q.length){result();return}if(pula(i)){step(i+1);return}
    hist.push(i);back.hidden=hist.length<2;var q=Q[i];bar.style.width=(i/Q.length*100)+'%';body.innerHTML='';
    body.appendChild(el('p','cwq-step','PERGUNTA '+(i+1)+' DE '+Q.length));body.appendChild(el('h3','cwq-q',q.q));if(q.h)body.appendChild(el('p','cwq-help',q.h));
    if(q.tipo==='corpo'){
      var tz=el('div','cwq-tams');TAB.forEach(function(t){var b=el('button','cwq-tam'+(ans.t===t[0]?' on':''),t[0]);b.type='button';b.addEventListener('click',function(){ans.t=t[0];ans.a=ans.p=0;step(i+1)});tz.appendChild(b)});body.appendChild(tz);
      if(ans.cai==='baby'){var sk0=el('button','cwq-skip','Ainda não sei, pular');sk0.type='button';sk0.addEventListener('click',function(){ans.t='';step(i+1)});body.appendChild(sk0);return}
      var dt=el('details','cwq-calc');dt.appendChild(el('summary','','Não sabe o seu tamanho? Calcule pela altura e peso'));
      var w=el('div','cwq-body-in');w.innerHTML='<label>Altura (cm)<input type="number" inputmode="numeric" min="130" max="220" placeholder="175" class="cwq-a"></label><label>Peso (kg)<input type="number" inputmode="numeric" min="35" max="200" placeholder="70" class="cwq-pe"></label>';dt.appendChild(w);
      var er=el('p','cwq-err');dt.appendChild(er);var r2=el('div','cwq-row2'),nx=el('button','cwq-next','CALCULAR');nx.type='button';r2.appendChild(nx);dt.appendChild(r2);
      dt.appendChild(el('p','cwq-help','Só pra calcular o tamanho. Não guardamos nada.'));body.appendChild(dt);
      if(ans.a){w.querySelector('.cwq-a').value=ans.a;w.querySelector('.cwq-pe').value=ans.p;dt.open=true}
      nx.addEventListener('click',function(){var a=+w.querySelector('.cwq-a').value,p=+w.querySelector('.cwq-pe').value;if(!(a>=130&&a<=220&&p>=35&&p<=200)){er.textContent='Preencha altura em cm (ex.: 175) e peso em kg (ex.: 70).';return}ans.a=a;ans.p=p;ans.t='';step(i+1)});
      var sk=el('button','cwq-skip','Pular esta pergunta');sk.type='button';sk.addEventListener('click',function(){ans.a=ans.p=0;ans.t='';step(i+1)});body.appendChild(sk);return}
    var g=el('div','cwq-ops');
    q.o.forEach(function(o){var b=el('button','cwq-op',o[1]);b.type='button';if(o[2])b.appendChild(el('small','',o[2]));b.addEventListener('click',function(){ans[q.k]=o[0];step(i+1)});g.appendChild(b)});
    body.appendChild(g);var f=g.querySelector('button');f&&f.focus()}
  back.addEventListener('click',function(){hist.pop();var p=hist.pop();step(p==null?0:p)});
  function score(p){var s=0,t=p.tipo;
    if(ans.uso==='complemento'){if(['bone','shorts','moletom'].indexOf(t)>=0)s+=6}
    else if(ans.cai==='baby'){if(t==='baby')s+=6}
    else{if(t==='camiseta'||t==='jersey')s+=6;else if(t==='baby')s-=4;else s+=1}
    if(ans.uso==='role'&&(p.est==='arte'||p.est==='collab'||t==='jersey'))s+=2;
    if(ans.uso==='dia'&&(p.est==='logo'||p.cor==='preto'))s+=1;
    if(ans.uso==='presente'&&(p.est==='collab'||p.est==='logo'))s+=2;
    if(ans.cor&&p.cor===ans.cor)s+=3;if(ans.est&&p.est===ans.est)s+=3;return s}
  function result(){bar.style.width='100%';back.hidden=false;hist.push(Q.length);body.innerHTML='';
    body.appendChild(el('p','cwq-step','SEU RESULTADO'));body.appendChild(el('h3','cwq-q','Separamos estas pra você'));
    var nomes={dia:'Dia a dia',role:'Rolê',presente:'Presente',complemento:'Completar o look',largo:'Caimento bem largo',medida:'Caimento na medida',justo:'Caimento mais justo',baby:'Baby tee',preto:'Preto',claro:'Cores claras',cor:'Com cor',logo:'Estampa discreta',arte:'Arte nas costas',collab:'Edição especial'};
    var why=el('ul','cwq-why');['uso','cai','cor','est'].forEach(function(k){if(ans[k]&&nomes[ans[k]])why.appendChild(el('li','',nomes[ans[k]]))});body.appendChild(why);
    if(ans.t){var z0=el('div','cwq-sz');z0.appendChild(el('b','',ans.t));z0.appendChild(el('span','','O tamanho que você escolheu.'));z0.appendChild(el('small','','As peças abaixo têm tabela de medidas na página de cada produto.'));body.appendChild(z0)}
    else if(ans.a&&ans.cai&&FOLGA[ans.cai]){var t=tamanho(ans.a,ans.p,ans.cai),z=el('div','cwq-sz');z.appendChild(el('b','',t.t));
      z.appendChild(el('span','','Seu tamanho nas camisetas, com '+nomes[ans.cai].toLowerCase()+'.'));z.appendChild(el('small','',t.max?'É o nosso maior tamanho e deve vestir mais rente ao corpo.':'Peça com '+t.l+' cm de largura. Confira a tabela de cada produto: algumas modelagens variam.'));body.appendChild(z)}
    if(ans.uso==='presente')body.appendChild(el('p','cwq-gift','Vai dar de presente e não sabe o tamanho? Na dúvida, vá de um tamanho acima: com modelagem ampla, fica bom do mesmo jeito. E a troca é fácil.'));
    var ps=(cat||[]).map(function(p,i){return{p:p,s:score(p),i:i}}).sort(function(a,b){return b.s-a.s||a.i-b.i}).slice(0,6),g=el('div','cwq-res');
    ps.forEach(function(x,k){var a=el('a','cwq-p');a.href='/produtos/'+x.p.h+'/';if(k===0)a.appendChild(el('em','','MAIS INDICADA'));var im=el('img');im.src=x.p.img;im.alt=x.p.n;im.loading='lazy';a.appendChild(im);a.appendChild(document.createTextNode(x.p.n));a.appendChild(el('u','','VER PEÇA ›'));g.appendChild(a)});
    body.appendChild(g);lead();membro();var again=el('button','cwq-again','Refazer o quiz');again.type='button';again.addEventListener('click',function(){ans={};hist=[];step(0)});body.appendChild(again)}
  /* captação: e-mail vai para a newsletter da Nuvemshop, com as respostas do quiz na mensagem */
  function lead(){var tx=Object.keys(ans).filter(function(k){return ans[k]}).map(function(k){return k+'='+ans[k]}).join(', ');
    var bx=el('div','cwq-lead');var feito=false;try{feito=!!localStorage.getItem('cwq_lead')}catch(e){}
    if(feito){bx.appendChild(el('h4','','Você já recebe as novidades da Crosswalk.'));bx.appendChild(el('p','','Quando chegar peça nova no seu estilo e tamanho, você fica sabendo primeiro.'));body.appendChild(bx);return}
    bx.innerHTML='<h4>RECEBA SUA SELEÇÃO NO E-MAIL</h4><p>E seja avisado primeiro quando chegar peça nova no seu estilo e tamanho.</p><form novalidate><input type="email" name="email" placeholder="seuemail@exemplo.com" autocomplete="email" aria-label="Seu e-mail" required><input type="text" name="winnie-pooh" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><button type="submit">QUERO RECEBER</button></form><small>Ao enviar, você aceita receber novidades da Crosswalk por e-mail. Dá para sair quando quiser.</small><p class="cwq-err" style="color:#ff8a80;margin:6px 0 0"></p>';
    var f=bx.querySelector('form'),er=bx.querySelector('.cwq-err');
    f.addEventListener('submit',function(e){e.preventDefault();var em=f.email.value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){er.textContent='Confira o seu e-mail.';return}
      var b=f.querySelector('button');b.disabled=true;b.textContent='ENVIANDO...';
      var fd=new URLSearchParams({email:em,'winnie-pooh':f['winnie-pooh'].value,name:'Quiz do site',message:'Quiz do site · '+tx,type:'newsletter',contact:'Enviar'});
      fetch('/',{method:'POST',body:fd,headers:{'Content-Type':'application/x-www-form-urlencoded'},credentials:'same-origin'}).catch(function(){}).then(function(){try{localStorage.setItem('cwq_lead',Date.now())}catch(e){}
        bx.innerHTML='<h4>PRONTO! ✓</h4><p>Sua seleção está salva. A gente te avisa quando chegar peça nova no seu estilo.</p>'})});
    body.appendChild(bx)}
  /* chamada do grupo de membros (sem cupom: só os benefícios, os mesmos da página Seja um membro) */
  function membro(){var m=el('div','cwq-mb');m.innerHTML='<div><b>GRUPO DE MEMBROS CROSSWALK · GRÁTIS</b><span>Acesso antecipado aos lançamentos, brindes e promoções só para membros, eventos e bastidores.</span></div><a href="https://chat.whatsapp.com/BMZgE0JbO2F7TgbvWREKIf" target="_blank" rel="noopener">QUERO SER MEMBRO</a>';body.appendChild(m)}
  function open(){var db=document.getElementById('draft-bar');ov.style.top=db?db.offsetHeight+'px':'';/* faixa "Rascunho" só no preview */ov.hidden=false;document.documentElement.style.overflow='hidden';ans={};hist=[];if(cat)step(0);else{body.innerHTML='';body.appendChild(el('p','cwq-step','CARREGANDO...'));load().then(function(){step(0)})}}
  function close(){ov.hidden=true;document.documentElement.style.overflow=''}
  function load(){return fetch(B+'catalogo.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){cat=d.produtos||[]}).catch(function(){cat=[]})}
  root.querySelector('.cwq-go').addEventListener('click',open);
  ov.querySelector('.cwq-x').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)close()});
})();
