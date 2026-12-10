/* ==========================================================================
   AVALIAÇÕES DA CROSSWALK (sem app)
   - Botão "AVALIAR ESTA PEÇA" na página do produto: abre um formulário (Tally) já com o nome da peça.
   - As respostas caem numa planilha Google. Só aparecem no site as linhas marcadas "sim" na coluna Publicar
     (a aba "Publicadas" da planilha filtra isso e é a única publicada na web).
   - Link direto para mandar no WhatsApp: endereço do produto + ?avaliar  (ex.: crosswalk.com.br/produtos/xxx/?avaliar)
   - Enquanto um produto não tem avaliação real, a prévia do rascunho mostra avaliações FICTÍCIAS com a etiqueta
     EXEMPLO, só para ver o layout. No site publicado os exemplos nunca aparecem.
   ========================================================================== */
(function(){
  if(window.__cwav)return;window.__cwav=1;
  /* ---- CONFIGURAÇÃO: preencher com os links do Nathan ---- */
  var FORM='https://tally.so/r/8Nd1gx';   /* link do formulário Tally, ex.: https://tally.so/r/abc123 */
  var CSV='https://docs.google.com/spreadsheets/d/e/2PACX-1vRWAK5ufTSZOiK8JOuiFRRF99TZuem4ckfRxtaXdC2uCf4pc2eCa1lnSu6jGjCMZ0Ewq__VEoVHHCQb/pub?gid=815458197&single=true&output=csv';    /* link CSV da aba "Publicadas" (Arquivo > Compartilhar > Publicar na Web > CSV) */
  /* -------------------------------------------------------- */
  var B='https://crosswalkco.github.io/midia/';
  var m=location.pathname.match(/\/produtos\/([^\/?#]+)/),home=document.getElementById('cwav-home');if(!m&&!home)return;
  var handle=m?decodeURIComponent(m[1]).toLowerCase():'';
  function sem(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim()}
  function nomeProduto(){var h=document.querySelector('h1');return h?h.textContent.trim():''}
  function linkForm(){return FORM+(FORM.indexOf('?')<0?'?':'&')+'produto='+encodeURIComponent(nomeProduto())+'&link='+encodeURIComponent(handle)}
  if(m&&/[?&]avaliar(=|&|$)/.test(location.search)&&FORM){location.replace(linkForm());return}

  /* ---- leitura da planilha ---- */
  function csv(t){var L=[],r=[],c='',q=false;for(var i=0;i<t.length;i++){var ch=t[i];
      if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
      else if(ch==='"')q=true;else if(ch===','){r.push(c);c=''}else if(ch==='\n'){r.push(c);L.push(r);r=[];c=''}else if(ch!=='\r')c+=ch}
    if(c||r.length){r.push(c);L.push(r)}return L}
  function data(v){v=String(v||'').trim();var a=v.match(/^(\d{4})-(\d{2})-(\d{2})/);if(a)return a[1]+'-'+a[2]+'-'+a[3];
    a=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(a)return a[3]+'-'+('0'+a[2]).slice(-2)+'-'+('0'+a[1]).slice(-2);return ''}
  function linhas(t,todas){var L=csv(t);if(L.length<2)return [];var H=L[0].map(sem);
    function col(){for(var k=0;k<arguments.length;k++)for(var i=0;i<H.length;i++)if(H[i].indexOf(arguments[k])===0)return i;return -1}
    var C={d:col('submitted','enviad','carimbo','data'),p:col('produto'),l:col('link'),n:col('nome'),c:col('cidade'),e:col('nota'),t:col('titulo'),x:col('coment'),tam:col('tamanho'),alt:col('altura'),cai:col('caimento'),f:col('foto')};
    function v(r,k){return C[k]<0?'':String(r[C[k]]||'').trim()}
    var alvo=sem(nomeProduto());
    return L.slice(1).filter(function(r){if(todas)return true;var l=sem(v(r,'l'));return l?l===handle:sem(v(r,'p'))===alvo}).map(function(r){
      var e=parseInt(v(r,'e'),10);if(isNaN(e))e=(v(r,'e').match(/★/g)||[]).length;var cc=sem(v(r,'cai'));
      return {n:v(r,'n')||'Cliente',c:v(r,'c'),d:data(v(r,'d')),e:Math.max(1,Math.min(5,e||5)),t:v(r,'t'),x:v(r,'x'),tam:v(r,'tam').toUpperCase(),alt:v(r,'alt'),
        cai:cc.indexOf('peq')===0?'pequeno':cc.indexOf('gra')===0?'grande':cc.indexOf('ide')===0?'ideal':'',
        p:v(r,'p'),l:v(r,'l'),f:(v(r,'f').match(/https:\/\/[^\s,]+/g)||[]),u:-1}}).filter(function(r){return r.x||r.t})}

  /* ---- AVALIAÇÕES FICTÍCIAS: só para a prévia do rascunho ---- */
  var EXEMPLO=[
    {n:'Lucas M.',c:'Ribeirão Preto, SP',d:'2026-12-02',e:5,t:'Caimento perfeito',x:'Comprei o G e ficou exatamente oversized como nas fotos. Tecido grosso, não ficou transparente. Já lavei duas vezes e a estampa continua igual.',tam:'G',alt:'1,78 m',cai:'ideal',f:['fotos/ig/DfQORhSjgUK.jpg'],u:14},
    {n:'Bianca R.',c:'Sertãozinho, SP',d:'2026-11-28',e:5,t:'Chegou super rápido',x:'Pedi numa segunda e chegou na quarta. A camiseta é muito bonita pessoalmente, o offwhite é mais quente que na tela.',tam:'M',alt:'1,64 m',cai:'ideal',f:[],u:9},
    {n:'Pedro H.',c:'São Paulo, SP',d:'2026-11-25',e:4,t:'Linda, mas veste grande',x:'Qualidade ótima. Eu uso M normalmente e pedi M, ficou bem larga. Se gosta mais justo, pegue um tamanho menor.',tam:'M',alt:'1,72 m',cai:'grande',f:[],u:21},
    {n:'Ana Clara S.',c:'Franca, SP',d:'2026-11-20',e:5,t:'Virei cliente',x:'Segunda peça que compro. Algodão macio, costura reforçada e a embalagem é muito caprichada.',tam:'P',alt:'1,60 m',cai:'ideal',f:['fotos/ig/DfajMFhkQMd.jpg'],u:7},
    {n:'Rafael T.',c:'Campinas, SP',d:'2026-11-17',e:5,t:'A jersey é outro nível',x:'Material leve, não esquenta. Usei no show e recebi vários elogios.',tam:'GG',alt:'1,85 m',cai:'ideal',f:['fotos/ig/DfYRQtbkT9h.jpg'],u:11},
    {n:'Mariana L.',c:'Ribeirão Preto, SP',d:'2026-11-12',e:4,t:'Muito boa',x:'Gostei bastante. Só achei a manga um pouco comprida, mas é o estilo da peça.',tam:'M',alt:'1,68 m',cai:'grande',f:[],u:3},
    {n:'Gustavo P.',c:'Uberaba, MG',d:'2026-11-08',e:5,t:'Vale cada centavo',x:'Estampa bem feita, toque macio. Pedi o tamanho que a calculadora indicou e acertou.',tam:'G',alt:'1,80 m',cai:'ideal',f:['fotos/ig/Dfcj7GYmPxE.jpg'],u:5},
    {n:'Juliana F.',c:'Araraquara, SP',d:'2026-11-03',e:3,t:'Bonita, mas encolheu um pouco',x:'Lavei na máquina com água quente e encolheu um pouco no comprimento. Seguindo as instruções deve dar certo.',tam:'P',alt:'1,58 m',cai:'pequeno',f:[],u:8},
    {n:'Diego A.',c:'Belo Horizonte, MG',d:'2026-10-29',e:5,t:'Top',x:'Chegou bem embalada e com um bilhete. Detalhe que faz diferença.',tam:'XGG',alt:'1,90 m',cai:'ideal',f:[],u:2},
    {n:'Camila V.',c:'Ribeirão Preto, SP',d:'2026-10-21',e:5,t:'Amei',x:'Uso direto. Combina com tudo.',tam:'M',alt:'1,66 m',cai:'ideal',f:['fotos/ig/Dffx95umM9T.jpg'],u:4},
    {n:'Thiago N.',c:'Rio de Janeiro, RJ',d:'2026-10-15',e:4,t:'Recomendo',x:'Boa camiseta. O preto é bem preto mesmo, não desbotou até agora.',tam:'G',alt:'1,76 m',cai:'ideal',f:[],u:1},
    {n:'Larissa G.',c:'Batatais, SP',d:'2026-10-09',e:5,t:'Perfeita pra presente',x:'Dei de presente para o meu namorado e ele amou. Pedi um tamanho acima como o site sugeriu e serviu.',tam:'GG',alt:'',cai:'ideal',f:[],u:6}
  ];
  /* ---- FIM DOS DADOS FICTÍCIOS ---- */

  var css=document.createElement('style');css.textContent=[

'.cwav-st{position:relative;display:inline-block;color:#d8d3c8;letter-spacing:2px;line-height:1}',
'.cwav-st::before{content:"★★★★★";position:absolute;left:0;top:0;width:var(--p);overflow:hidden;color:#F2B705;white-space:nowrap}',
'.cwav-mini{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:inherit;text-decoration:none;margin:-6px 0 2px}',
'.cwav-mini u{text-decoration:underline}',
'.cwav-tag{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.12em;background:#FFE58F;color:#5c4300;padding:3px 6px;vertical-align:middle}',
'.cwav{max-width:1200px;margin:0 auto;padding:40px 16px}',
'.cwav-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 20px}.cwav-h h2{margin:0}',
'.cwav-top{display:grid;grid-template-columns:220px 1fr 1fr;gap:28px;padding:22px;background:#F4F1EA;margin-bottom:18px}',
'@media (max-width:860px){.cwav-top{grid-template-columns:1fr;gap:20px}}',
'.cwav-avg b{display:block;font-size:52px;line-height:1}.cwav-avg p{margin:6px 0 0;font-size:13px;color:#555}',
'.cwav-dist button{display:grid;grid-template-columns:34px 1fr 30px;gap:8px;align-items:center;width:100%;background:none;border:0;padding:3px 0;font:inherit;font-size:12.5px;cursor:pointer;color:inherit;text-align:left}',
'.cwav-dist button:hover span:first-child,.cwav-dist button.on span:first-child{text-decoration:underline;font-weight:700}',
'.cwav-dist i{height:8px;background:#ddd8cc;position:relative;border-radius:4px;overflow:hidden}.cwav-dist i b{position:absolute;inset:0 auto 0 0;background:#1A1A1A;border-radius:4px}',
'.cwav-fit h3,.cwav-ph h3{margin:0 0 10px;font-size:13px;letter-spacing:.08em}',
'.cwav-scale{position:relative;height:8px;background:#ddd8cc;border-radius:4px;margin:14px 0 6px}',
'.cwav-scale i{position:absolute;top:50%;width:16px;height:16px;border-radius:50%;background:#B51F1F;border:2px solid #fff;transform:translate(-50%,-50%);box-shadow:0 0 0 1px #B51F1F}',
'.cwav-sl{display:flex;justify-content:space-between;font-size:11.5px;color:#555}',
'.cwav-fit p{margin:10px 0 0;font-size:13px}.cwav-rec{margin-top:12px;font-size:13px}',
'.cwav-ph{margin:0 0 18px}.cwav-phs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}',
'.cwav-phs button{flex:none;width:86px;height:86px;border:0;padding:0;cursor:pointer;background:#eee}.cwav-phs img{width:100%;height:100%;object-fit:cover;display:block}',
'.cwav-f{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px}',
'.cwav-chip{border:1px solid #cfc9bb;background:#fff;padding:7px 12px;font:inherit;font-size:12.5px;cursor:pointer;color:#1A1A1A}',
'.cwav-chip.on{background:#1A1A1A;color:#fff;border-color:#1A1A1A}',
'.cwav-f select{margin-left:auto;padding:7px 10px;border:1px solid #cfc9bb;font:inherit;font-size:12.5px;background:#fff}',
'.cwav-l{display:grid;gap:0}.cwav-r{display:grid;grid-template-columns:200px 1fr;gap:20px;padding:18px 0;border-top:1px solid #e6e1d6}',
'@media (max-width:700px){.cwav-r{grid-template-columns:1fr;gap:8px}}',
'.cwav-who b{display:block;font-size:14px}.cwav-who span{display:block;font-size:12px;color:#666;margin-top:2px}',
'.cwav-who dl{margin:10px 0 0;font-size:12px;display:grid;grid-template-columns:auto 1fr;gap:2px 8px}.cwav-who dt{color:#777}.cwav-who dd{margin:0;font-weight:600}',
'.cwav-body h4{margin:6px 0 6px;font-size:15px}.cwav-body p{margin:0 0 10px;font-size:14px;line-height:1.5}',
'.cwav-body .cwav-ok{font-size:12px;color:#2e7d32;font-weight:600}',
'.cwav-pics{display:flex;gap:6px;margin:0 0 10px}.cwav-pics button{width:72px;height:72px;border:0;padding:0;cursor:pointer}.cwav-pics img{width:100%;height:100%;object-fit:cover}',
'.cwav-ut{background:none;border:1px solid #cfc9bb;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer}',
'.cwav-more{display:block;margin:16px auto 0;background:#1A1A1A;color:#fff;border:0;padding:12px 22px;font:inherit;font-weight:700;letter-spacing:.06em;cursor:pointer}',
'.cwav-empty{padding:20px 0;color:#666;font-size:14px}',
'.cwav-lb{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;padding:20px}.cwav-lb[hidden]{display:none}',
'.cwav-lb img{max-width:100%;max-height:90vh}.cwav-lb button{position:absolute;top:10px;right:14px;background:none;border:0;color:#fff;font-size:26px;cursor:pointer}',
'.cwav-btn{display:inline-block;margin-left:auto;background:#1A1A1A;color:#fff;padding:11px 18px;font-size:12.5px;font-weight:700;letter-spacing:.08em;text-decoration:none}',
'.cwav-btn:hover{background:#B51F1F;color:#fff}',
'.cwav-body p.x{white-space:pre-line}',
'.cwavh{padding:48px 16px 32px}',
'.cwavh-h{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 20px;flex-wrap:wrap;margin:0 0 18px}.cwavh-h h2{margin:0 0 6px}',
'.cwavh-sum{display:flex;align-items:center;gap:10px;font-size:13.5px}.cwavh-sum b{font-size:30px;line-height:1}',
'.cwavh-nav button{width:38px;height:38px;border:1px solid #1A1A1A;background:#fff;color:#1A1A1A;font-size:22px;line-height:1;cursor:pointer;margin-left:6px}',
'.cwavh-row{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 36px)/4);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}.cwavh-row::-webkit-scrollbar{display:none}',
'@media (max-width:900px){.cwavh-row{grid-auto-columns:45%}}@media (max-width:520px){.cwavh-row{grid-auto-columns:80%}.cwavh-nav{display:none}}',
'.cwavh-c{scroll-snap-align:start;background:#F4F1EA;padding:18px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.45}',
'.cwavh-c h4{margin:0;font-size:15px}.cwavh-c p{margin:0;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}',
'.cwavh-who{display:flex;align-items:center;gap:10px;margin-top:auto;padding-top:6px;font-size:12.5px}.cwavh-who img{width:44px;height:44px;object-fit:cover;flex:none}.cwavh-who span{display:block;color:#666;font-size:11.5px}',
'.cwavh-c a{font-size:11.5px;font-weight:700;letter-spacing:.06em;color:#B51F1F;text-decoration:none}',
'.cwav-vazio{padding:22px;background:#F4F1EA;font-size:14px;line-height:1.5}.cwav-vazio b{display:block;font-size:16px;margin-bottom:4px}'
].join('\n');document.head.appendChild(css);

  function f1(v){return v.toFixed(1).replace('.',',')}
  function estrelas(v,tam){return '<span class="cwav-st" style="--p:'+(v/5*100)+'%;font-size:'+(tam||14)+'px" aria-label="'+f1(v)+' de 5 estrelas">★★★★★</span>'}
  function dataBR(d){if(!d)return '';var p=d.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
  function src(f){return f.indexOf('https://')===0?f:B+f}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
  function botao(){if(FORM)return '<a class="cwav-btn" href="'+esc(linkForm())+'" target="_blank" rel="noopener">AVALIAR ESTA PEÇA</a>';
    return rascunho?'<a class="cwav-btn" href="#" data-semform="1">AVALIAR ESTA PEÇA</a>':''}
  var rascunho=false,root=document.getElementById('cwav'),mini=document.getElementById('cwav-mini');
  var nomesCai={pequeno:'Pequeno',ideal:'Ideal',grande:'Grande'};

  function desenha(R,exemplo){
    var TAG=exemplo?' <span class="cwav-tag" title="Avaliações fictícias para visualizar o layout">EXEMPLO</span>':'';
    var N=R.length;
    if(mini)mini.innerHTML='';
    if(!root)return;
    root.className='cwav';
    if(!N){
      if(!FORM&&!rascunho){root.innerHTML='';return}
      root.innerHTML='<div class="cwav-h"><h2>AVALIAÇÕES</h2>'+botao()+'</div><div class="cwav-vazio"><b>Ainda não há avaliações desta peça.</b>Já comprou? Conte o que achou do tecido, do caimento e do tamanho. Sua avaliação ajuda quem está escolhendo.</div>';
      return}
    var soma=0,dist={1:0,2:0,3:0,4:0,5:0},cai={pequeno:0,ideal:0,grande:0},nc=0,rec=0;
    R.forEach(function(r){soma+=r.e;dist[r.e]++;if(r.cai){cai[r.cai]++;nc++}if(r.e>=4)rec++});
    var media=soma/N;
    if(mini){mini.innerHTML='<a class="cwav-mini" href="#cwav">'+estrelas(media)+' <b>'+f1(media)+'</b> <u>'+N+(N>1?' avaliações':' avaliação')+'</u>'+TAG+'</a>';
      mini.querySelector('a').addEventListener('click',function(e){e.preventDefault();root.scrollIntoView({behavior:'smooth'})})}
    var pctIdeal=nc?Math.round(cai.ideal/nc*100):0,pos=nc?(cai.grande-cai.pequeno)/nc:0;
    var fotos=[];R.forEach(function(r,i){r.f.forEach(function(f){fotos.push(f)})});
    var tamanhos=[];R.forEach(function(r){if(r.tam&&tamanhos.indexOf(r.tam)<0)tamanhos.push(r.tam)});var ordemT=['PP','P','M','G','GG','XGG','XGGG'];tamanhos.sort(function(a,b){return ordemT.indexOf(a)-ordemT.indexOf(b)});
    root.innerHTML='<div class="cwav-h"><h2>AVALIAÇÕES</h2>'+TAG+botao()+'</div>'+
      '<div class="cwav-top"><div class="cwav-avg"><b>'+f1(media)+'</b>'+estrelas(media,20)+'<p>'+N+(N>1?' avaliações':' avaliação')+'</p><p class="cwav-rec"><b>'+Math.round(rec/N*100)+'%</b> recomendam este produto</p></div>'+
      '<div class="cwav-dist">'+[5,4,3,2,1].map(function(k){return '<button type="button" data-e="'+k+'"><span>'+k+' ★</span><i><b style="width:'+(dist[k]/N*100)+'%"></b></i><span>'+dist[k]+'</span></button>'}).join('')+'</div>'+
      (nc?'<div class="cwav-fit"><h3>TAMANHO</h3><div class="cwav-scale"><i style="left:'+(50+pos*50)+'%"></i></div><div class="cwav-sl"><span>Pequeno</span><span>Ideal</span><span>Grande</span></div><p><b>'+pctIdeal+'%</b> acharam o tamanho ideal. '+(cai.grande>cai.pequeno?'Quem achou diferente disse que veste um pouco grande.':cai.pequeno>cai.grande?'Quem achou diferente disse que veste um pouco pequeno.':'')+'</p></div>':'<div></div>')+'</div>'+
      (fotos.length?'<div class="cwav-ph"><h3>FOTOS DOS CLIENTES</h3><div class="cwav-phs">'+fotos.map(function(f){return '<button type="button" data-f="'+esc(src(f))+'" aria-label="Ampliar foto"><img src="'+esc(src(f))+'" alt="" loading="lazy"></button>'}).join('')+'</div></div>':'')+
      (N>3?'<div class="cwav-f"><button type="button" class="cwav-chip on" data-k="todas">Todas</button>'+(fotos.length?'<button type="button" class="cwav-chip" data-k="fotos">Com fotos</button>':'')+[5,4,3,2,1].filter(function(k){return dist[k]}).map(function(k){return '<button type="button" class="cwav-chip" data-k="e'+k+'">'+k+' ★</button>'}).join('')+
      tamanhos.map(function(t){return '<button type="button" class="cwav-chip" data-k="t'+esc(t)+'">Tam. '+esc(t)+'</button>'}).join('')+
      '<select aria-label="Ordenar"><option value="rec">Mais recentes</option>'+(exemplo?'<option value="ut">Mais úteis</option>':'')+'<option value="alta">Maior nota</option><option value="baixa">Menor nota</option></select></div>':'')+
      '<div class="cwav-l"></div><button type="button" class="cwav-more">VER MAIS AVALIAÇÕES</button>'+
      '<div class="cwav-lb" hidden><button type="button" aria-label="Fechar">&#10005;</button><img alt=""></div>';
    var filtro='todas',ordem='rec',mostra=5,list=root.querySelector('.cwav-l'),more=root.querySelector('.cwav-more'),lb=root.querySelector('.cwav-lb');
    function render(){
      var L=R.filter(function(r){if(filtro==='todas')return true;if(filtro==='fotos')return r.f.length>0;if(filtro[0]==='e')return r.e===+filtro.slice(1);if(filtro[0]==='t')return r.tam===filtro.slice(1);return true});
      L.sort(function(a,b){return ordem==='ut'?b.u-a.u:ordem==='alta'?b.e-a.e||(a.d<b.d?1:-1):ordem==='baixa'?a.e-b.e||(a.d<b.d?1:-1):(a.d<b.d?1:-1)});
      list.innerHTML=L.length?'':'<p class="cwav-empty">Nenhuma avaliação com esse filtro.</p>';
      L.slice(0,mostra).forEach(function(r){var d=document.createElement('div');d.className='cwav-r';
        d.innerHTML='<div class="cwav-who"><b></b><span class="c"></span><span>'+dataBR(r.d)+'</span><dl>'+(r.tam?'<dt>Tamanho</dt><dd class="tm"></dd>':'')+(r.alt?'<dt>Altura</dt><dd class="al"></dd>':'')+(r.cai?'<dt>Caimento</dt><dd>'+nomesCai[r.cai]+'</dd>':'')+'</dl></div>'+
          '<div class="cwav-body">'+estrelas(r.e)+(r.t?'<h4></h4>':'')+'<p class="x"></p>'+(r.f.length?'<div class="cwav-pics">'+r.f.map(function(f){return '<button type="button" data-f="'+esc(src(f))+'" aria-label="Ampliar foto"><img src="'+esc(src(f))+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'')+
          (r.e>=4?'<p class="cwav-ok">✓ Recomenda este produto</p>':'')+(r.u>=0?'<button type="button" class="cwav-ut">Útil ('+r.u+')</button>':'')+'</div>';
        d.querySelector('b').textContent=r.n;d.querySelector('.c').textContent=r.c;d.querySelector('.x').textContent=r.x;
        if(r.t)d.querySelector('h4').textContent=r.t;if(r.tam)d.querySelector('.tm').textContent=r.tam;if(r.alt)d.querySelector('.al').textContent=r.alt;
        var ut=d.querySelector('.cwav-ut');if(ut)ut.addEventListener('click',function(){if(this.dataset.v)return;this.dataset.v=1;this.textContent='Útil ('+(r.u+1)+') ✓'});
        list.appendChild(d)});
      more.hidden=L.length<=mostra}
    [].forEach.call(root.querySelectorAll('.cwav-chip'),function(b){b.addEventListener('click',function(){filtro=b.dataset.k;mostra=5;[].forEach.call(root.querySelectorAll('.cwav-chip'),function(x){x.classList.toggle('on',x===b)});render()})});
    [].forEach.call(root.querySelectorAll('.cwav-dist button'),function(b){b.addEventListener('click',function(){var c=root.querySelector('.cwav-chip[data-k="e'+b.dataset.e+'"]');c&&c.click()})});
    var sel=root.querySelector('select');if(sel)sel.addEventListener('change',function(){ordem=this.value;render()});
    more.addEventListener('click',function(){mostra+=5;render()});
    root.onclick=function(e){var s=e.target.closest('[data-semform]');if(s){e.preventDefault();alert('O formulário ainda não foi ligado. Quando o Nathan mandar o link do Tally, este botão abre o formulário.');return}
      var b=e.target.closest('[data-f]');if(!b)return;lb.querySelector('img').src=b.dataset.f;lb.hidden=false};
    lb.addEventListener('click',function(e){if(e.target!==lb.querySelector('img'))lb.hidden=true});
    render();
  }

  /* ---- resumo na página inicial ---- */
  function desenhaHome(R,exemplo){
    if(!R.length){home.innerHTML='';home.className='';return}
    var soma=0;R.forEach(function(r){soma+=r.e});var media=soma/R.length,N=R.length;
    var L=R.slice().sort(function(a,b){return a.d<b.d?1:-1}).slice(0,12);
    home.className='cwavh';
    home.innerHTML='<div class="cwavh-h"><div><h2>QUEM COMPROU, APROVA</h2><div class="cwavh-sum"><b>'+f1(media)+'</b>'+estrelas(media,18)+'<span>média de '+N+(N>1?' avaliações':' avaliação')+'</span>'+(exemplo?' <span class="cwav-tag" title="Avaliações fictícias para visualizar o layout">EXEMPLO</span>':'')+'</div></div>'+
      '<div class="cwavh-nav"><button type="button" data-d="-1" aria-label="Avaliações anteriores">&#8249;</button><button type="button" data-d="1" aria-label="Próximas avaliações">&#8250;</button></div></div><div class="cwavh-row" role="list"></div>';
    var row=home.querySelector('.cwavh-row');
    L.forEach(function(r){var c=document.createElement('div');c.className='cwavh-c';c.setAttribute('role','listitem');
      c.innerHTML=estrelas(r.e,15)+(r.t?'<h4></h4>':'')+'<p class="x"></p><div class="cwavh-who">'+(r.f.length?'<img src="'+esc(src(r.f[0]))+'" alt="" loading="lazy">':'')+'<div><b></b><span class="c"></span></div></div>';
      if(r.t)c.querySelector('h4').textContent=r.t;c.querySelector('.x').textContent=r.x;c.querySelector('b').textContent=r.n;c.querySelector('.c').textContent=r.c;
      if(r.l||r.p){var a=document.createElement('a');a.href=r.l?'/produtos/'+encodeURIComponent(r.l)+'/':'#';a.textContent=(r.p||'VER PEÇA').toUpperCase()+' →';if(!r.l)a.removeAttribute('href');c.appendChild(a)}
      row.appendChild(c)});
    [].forEach.call(home.querySelectorAll('.cwavh-nav button'),function(b){b.onclick=function(){row.scrollBy({left:(+b.dataset.d)*row.clientWidth*.8,behavior:'smooth'})}});
  }

  /* ---- fluxo: avaliações reais primeiro; sem elas, exemplos só na prévia do rascunho ---- */
  var reais=null,n=0;
  function decide(){if(home){if(reais&&reais.length)return desenhaHome(reais,false);return desenhaHome(rascunho?EXEMPLO:[],rascunho)}
    if(reais&&reais.length)return desenha(reais,false);desenha(rascunho?EXEMPLO:[],rascunho)}
  (function espera(){if(document.getElementById('draft-bar')){rascunho=true;decide();return}if(++n<40)setTimeout(espera,250)})();
  if(CSV)fetch(CSV+(CSV.indexOf('?')<0?'?':'&')+'t='+Math.floor(Date.now()/300000),{cache:'no-cache'}).then(function(r){return r.text()}).then(function(t){reais=linhas(t,!!home);decide()}).catch(function(){reais=[];decide()});
  else{reais=[];decide()}
})();
