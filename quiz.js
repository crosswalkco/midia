/* Quiz "Encontre sua peça" da Crosswalk (rodada 2, estilo quiz da On).
   Pergunta ocasião, caimento, altura/peso (opcional), cor e estilo, e devolve peças do catalogo.json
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
  root.innerHTML='<div class="cwq-cta"><div class="cwq-cta-in"><small>ENCONTRE SUA PEÇA</small><h2>QUAL CROSSWALK É A SUA?</h2><p>5 perguntas rápidas sobre como você usa e como gosta de vestir. No fim, as peças certas e o seu tamanho.</p><ul><li>OCASIÃO</li><li>CAIMENTO</li><li>TAMANHO</li><li>ESTILO</li></ul><button type="button" class="cwq-go">COMEÇAR (1 MIN)</button></div><div class="cwq-cta-img" style="background-image:url('+B+'fotos/ig/Dffx95umM9T.jpg)" aria-hidden="true"></div></div>';
  var ov=el('div','cwq-ov');ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Encontre sua peça');
  ov.innerHTML='<div class="cwq-top"><button type="button" class="cwq-back">‹ Voltar</button><div class="cwq-bar"><i></i></div><button type="button" class="cwq-x" aria-label="Fechar">&#10005;</button></div><div class="cwq-body"><div class="cwq-wrap"></div></div>';
  document.body.appendChild(ov);
  var body=ov.querySelector('.cwq-wrap'),bar=ov.querySelector('.cwq-bar i'),back=ov.querySelector('.cwq-back'),cat=null,ans={},hist=[];
  var Q=[
    {k:'uso',q:'Pra que você quer a peça?',h:'A gente indica peças diferentes pra cada situação.',o:[['dia','Dia a dia','faculdade, trampo, resolver a vida'],['role','Rolê','sair à noite, show, encontro'],['presente','Presente','vou dar pra alguém'],['complemento','Completar o look','boné, shorts ou moletom']]},
    {k:'cai',q:'Como você gosta que a camiseta caia?',h:'Nossas camisetas têm modelagem ampla. Isso muda o tamanho que a gente vai indicar.',o:[['largo','Bem larga','oversized de verdade, ombro caído'],['medida','Na medida','solta, mas sem sobrar'],['justo','Mais justa','perto do corpo'],['baby','Baby tee','curtinha e acinturada']]},
    {k:'corpo',tipo:'corpo',q:'Qual a sua altura e peso?',h:'Só pra calcular o tamanho. Não guardamos nada.'},
    {k:'cor',q:'Qual cor você mais usa?',h:'',o:[['preto','Preto','não tem erro'],['claro','Claras','offwhite, areia, caqui'],['cor','Com cor','verde, marrom, marinho'],['','Tanto faz','me mostra o melhor']]},
    {k:'est',q:'Que tipo de estampa é a sua cara?',h:'',o:[['logo','Discreta','a marca em destaque, sem exagero'],['arte','Arte nas costas','estampa grande, pra ser notada'],['collab','Edição especial','collabs com parceiros de Ribeirão'],['','Tanto faz','']]}
  ];
  function pula(i){var q=Q[i];if(!q)return false;if(q.k==='corpo'&&(ans.uso==='complemento'||ans.cai==='baby'))return true;return false}
  function step(i){if(i>=Q.length){result();return}if(pula(i)){step(i+1);return}
    hist.push(i);back.hidden=hist.length<2;var q=Q[i];bar.style.width=(i/Q.length*100)+'%';body.innerHTML='';
    body.appendChild(el('p','cwq-step','PERGUNTA '+(i+1)+' DE '+Q.length));body.appendChild(el('h3','cwq-q',q.q));if(q.h)body.appendChild(el('p','cwq-help',q.h));
    if(q.tipo==='corpo'){
      var w=el('div','cwq-body-in');w.innerHTML='<label>Altura (cm)<input type="number" inputmode="numeric" min="130" max="220" placeholder="175" class="cwq-a"></label><label>Peso (kg)<input type="number" inputmode="numeric" min="35" max="200" placeholder="70" class="cwq-pe"></label>';body.appendChild(w);
      var er=el('p','cwq-err');body.appendChild(er);var r2=el('div','cwq-row2'),nx=el('button','cwq-next','CONTINUAR');nx.type='button';var sk=el('button','cwq-skip','Pular esta pergunta');sk.type='button';r2.appendChild(nx);r2.appendChild(sk);body.appendChild(r2);
      if(ans.a){w.querySelector('.cwq-a').value=ans.a;w.querySelector('.cwq-pe').value=ans.p}
      nx.addEventListener('click',function(){var a=+w.querySelector('.cwq-a').value,p=+w.querySelector('.cwq-pe').value;if(!(a>=130&&a<=220&&p>=35&&p<=200)){er.textContent='Preencha altura em cm (ex.: 175) e peso em kg (ex.: 70).';return}ans.a=a;ans.p=p;step(i+1)});
      sk.addEventListener('click',function(){ans.a=ans.p=0;step(i+1)});w.querySelector('input').focus();return}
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
    if(ans.a&&ans.cai&&FOLGA[ans.cai]){var t=tamanho(ans.a,ans.p,ans.cai),z=el('div','cwq-sz');z.appendChild(el('b','',t.t));
      z.appendChild(el('span','','Seu tamanho nas camisetas, com '+nomes[ans.cai].toLowerCase()+'.'));z.appendChild(el('small','',t.max?'É o nosso maior tamanho e deve vestir mais rente ao corpo.':'Peça com '+t.l+' cm de largura. Confira a tabela de cada produto: algumas modelagens variam.'));body.appendChild(z)}
    if(ans.uso==='presente')body.appendChild(el('p','cwq-gift','Vai dar de presente e não sabe o tamanho? Na dúvida, vá de um tamanho acima: com modelagem ampla, fica bom do mesmo jeito. E a troca é fácil.'));
    var ps=(cat||[]).map(function(p,i){return{p:p,s:score(p),i:i}}).sort(function(a,b){return b.s-a.s||a.i-b.i}).slice(0,6),g=el('div','cwq-res');
    ps.forEach(function(x,k){var a=el('a','cwq-p');a.href='/produtos/'+x.p.h+'/';if(k===0)a.appendChild(el('em','','MAIS INDICADA'));var im=el('img');im.src=x.p.img;im.alt=x.p.n;im.loading='lazy';a.appendChild(im);a.appendChild(document.createTextNode(x.p.n));a.appendChild(el('u','','VER PEÇA ›'));g.appendChild(a)});
    body.appendChild(g);var again=el('button','cwq-again','Refazer o quiz');again.type='button';again.addEventListener('click',function(){ans={};hist=[];step(0)});body.appendChild(again)}
  function open(){ov.hidden=false;document.documentElement.style.overflow='hidden';ans={};hist=[];if(cat)step(0);else{body.innerHTML='';body.appendChild(el('p','cwq-step','CARREGANDO...'));load().then(function(){step(0)})}}
  function close(){ov.hidden=true;document.documentElement.style.overflow=''}
  function load(){return fetch(B+'catalogo.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(d){cat=d.produtos||[]}).catch(function(){cat=[]})}
  root.querySelector('.cwq-go').addEventListener('click',open);
  ov.querySelector('.cwq-x').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden)close()});
})();
