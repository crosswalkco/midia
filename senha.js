/* Página de senha (loja fechada) da Crosswalk: tela de lançamento.
   - Entra pela página "Página em construção" da Nuvemshop (template password do tema Ipanema), num bloco de código.
   - Usa o formulário de senha da própria Nuvemshop (só muda o visual); a senha continua sendo a que você define no painel.
   - Fases pelo horário de Brasília: antes de SENHA = contagem para a senha dos membros + botão do grupo;
     entre SENHA e ABRE = "a senha está no grupo" + campo de senha em destaque + contagem para abrir;
     depois de ABRE = aviso para atualizar a página.
   - Para testar outro horário: ?agora=2026-12-16T18:40 na URL.
   Para trocar o lançamento, mude só o bloco LANCAMENTO abaixo. */
(function(){
  if(window.__cwsenha)return;window.__cwsenha=1;
  var LANCAMENTO={
    selo:'LANÇAMENTO',
    titulo:'BONÉS CROSSWALK',
    data:'2026-12-16',          /* AAAA-MM-DD */
    senha:'18:30',              /* senha liberada no grupo */
    abre:'19:00',               /* site aberto para todos */
    grupo:'https://chat.whatsapp.com/BMZgE0JbO2F7TgbvWREKIf',
    foto:'',                    /* opcional: URL de uma foto/teaser (deixe vazio para só texto) */
    aviso:'O site está fechado para o lançamento dos bonés. Quem é membro do grupo tem <b>acesso antecipado</b>: a senha sai lá às 18h30, 30 minutos antes de todo mundo, e os membros garantem os bonés com <b>preço exclusivo</b>.',
    redes:{whatsapp:'https://wa.me/5516992422331',instagram:'https://instagram.com/crosswalk_co',tiktok:'https://www.tiktok.com/@crosswalk_co'}
  };
  var LOGO='https://acdn-us.mitiendanube.com/stores/001/542/925/themes/common/logo-2047409602-1730927028-9921e62ca74daa4a18ff041ef7d1ac691730927028-320-0.webp';
  function quando(h){return new Date(LANCAMENTO.data+'T'+h+':00-03:00').getTime()}
  var tSenha=quando(LANCAMENTO.senha),tAbre=quando(LANCAMENTO.abre);
  var desvio=0;try{var q=new URLSearchParams(location.search).get('agora');if(q)desvio=new Date(q+(q.length<=16?':00-03:00':'')).getTime()-Date.now()}catch(e){}
  function agora(){return Date.now()+desvio}
  var dias=['DOMINGO','SEGUNDA','TERÇA','QUARTA','QUINTA','SEXTA','SÁBADO'];
  var d0=new Date(LANCAMENTO.data+'T12:00:00-03:00');
  var dataTxt=dias[d0.getUTCDay()]+' · '+LANCAMENTO.data.slice(8,10)+'/'+LANCAMENTO.data.slice(5,7)+' · '+LANCAMENTO.abre.replace(':00','')+'H';

  var css=document.createElement('style');css.textContent=[
  'html,body{background:#0b0b0b!important}',
  '.cws{position:fixed;inset:0;z-index:2147483000;background:#0b0b0b;color:#F1EEE3;overflow:auto;font-family:inherit;display:flex;flex-direction:column}',
  '.cws *{box-sizing:border-box}',
  '.cws-top{display:flex;justify-content:center;padding:28px 20px 0}',
  '.cws-top img{height:34px;filter:invert(1)}',
  '.cws-mid{flex:1;display:grid;place-items:center;padding:30px 20px}',
  '.cws-in{width:min(560px,100%);text-align:center}',
  '.cws-foto{width:100%;aspect-ratio:4/5;max-height:46vh;background:#1a1a1a center/cover no-repeat;margin:0 auto 26px}',
  '.cws-selo{display:inline-block;border:1px solid #F1EEE3;padding:6px 12px;font-size:11px;letter-spacing:.32em;margin-bottom:18px}',
  '.cws h1{font-size:clamp(34px,8vw,72px);line-height:.95;margin:0 0 14px;letter-spacing:.01em;font-weight:800}',
  '.cws-data{font-size:13px;letter-spacing:.28em;color:#bdb8aa;margin-bottom:34px}',
  '.cws-rotulo{font-size:11px;letter-spacing:.3em;color:#bdb8aa;margin-bottom:10px}',
  '.cws-relogio{display:flex;justify-content:center;gap:10px;margin-bottom:30px}',
  '.cws-relogio div{min-width:78px;padding:12px 6px;border:1px solid #2c2c2c;background:#121212}',
  '.cws-relogio b{display:block;font-size:clamp(28px,7vw,44px);font-variant-numeric:tabular-nums;line-height:1}',
  '.cws-relogio span{display:block;font-size:10px;letter-spacing:.24em;color:#8d897e;margin-top:6px}',
  '.cws-msg{font-size:15px;line-height:1.5;color:#d8d4c8;margin:0 0 20px}',
  '.cws-msg b{color:#fff}',
  '.cws-wa{display:flex;align-items:center;justify-content:center;gap:10px;background:#1faa59;color:#fff;text-decoration:none;font-weight:700;letter-spacing:.1em;font-size:13px;padding:16px;margin-bottom:26px}',
  '.cws-wa svg{width:20px;height:20px}',
  '.cws-form .password-form-block,.cws-form form{width:100%!important}',
  '.cws-form label{color:#bdb8aa!important;font-size:11px!important;letter-spacing:.3em!important;text-transform:uppercase}',
  '.cws-form input[type=password],.cws-form input[name=password]{background:#121212!important;border:1px solid #3a3a3a!important;color:#fff!important;height:52px!important;font-size:16px!important;text-align:center;letter-spacing:.2em;border-radius:0!important}',
  '.cws-form button,.cws-form [type=submit]{background:#B51F1F!important;border:0!important;color:#fff!important;height:52px!important;font-weight:700!important;letter-spacing:.14em!important;border-radius:0!important;width:100%}',
  '.cws-form .alert{background:transparent!important;border:0!important;color:#ff8a80!important;text-align:center}',
  '.cws.fase-antes .cws-form{opacity:.55}',
  '.cws.fase-membros .cws-form input{border-color:#F1EEE3!important}',
  '.cws-aviso{border:1px solid #2c2c2c;background:#121212;padding:18px 18px 6px;margin:0 0 30px;text-align:left}',
  '.cws-aviso h2{font-size:11px;letter-spacing:.3em;color:#bdb8aa;margin:0 0 8px;font-weight:700}',
  '.cws-aviso p{font-size:14px;line-height:1.5;color:#d8d4c8;margin:0 0 12px}',
  '.cws-aviso b{color:#fff}',
  '.cws-pe{padding:18px 18px 26px;text-align:center}',
  '.cws-redes{display:flex;justify-content:center;gap:12px}',
  '.cws-redes a{width:38px;height:38px;display:grid;place-items:center;border:1px solid #3a3a3a;color:#bdb8aa;border-radius:50%;transition:color .2s,border-color .2s}',
  '.cws-redes a:hover{color:#fff;border-color:#F1EEE3}',
  '.cws-redes svg{width:17px;height:17px}'
  ].join('\n');document.head.appendChild(css);

  var WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>';
  var IG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3.1 0-4.1.1-2.7.1-4.2 1.6-4.4 4.4C3.4 7.4 3.4 7.8 3.4 12s0 4.6.1 5.6c.1 2.7 1.6 4.2 4.4 4.4 1 0 1.4.1 4.1.1s3.1 0 4.1-.1c2.7-.1 4.2-1.6 4.4-4.4.1-1 .1-1.4.1-5.6s0-4.6-.1-5.6c-.1-2.7-1.6-4.2-4.4-4.4C15.1 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 1.8.1 2.6.9 2.7 2.7.1 1 .1 1.3.1 5.4s0 4.4-.1 5.4c-.1 1.8-.9 2.6-2.7 2.7-1 .1-1.3.1-4 .1s-3 0-4-.1c-1.8-.1-2.6-.9-2.7-2.7-.1-1-.1-1.3-.1-5.4s0-4.4.1-5.4c.1-1.8.9-2.6 2.7-2.7 1-.1 1.3-.1 4-.1z"/></svg>';
  var TT='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.1-2.8V9.2a6.2 6.2 0 1 0 5.4 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z"/></svg>';
  var box=document.createElement('div');box.className='cws';
  box.innerHTML='<div class="cws-top"><img alt="Crosswalk" src="'+LOGO+'"></div>'+
   '<div class="cws-mid"><div class="cws-in">'+
   (LANCAMENTO.foto?'<div class="cws-foto" style="background-image:url('+LANCAMENTO.foto+')"></div>':'')+
   '<div class="cws-aviso"><h2>POR QUE O SITE ESTÁ FECHADO?</h2><p>'+LANCAMENTO.aviso+'</p></div>'+
   '<div class="cws-selo">'+LANCAMENTO.selo+'</div><h1>'+LANCAMENTO.titulo+'</h1><div class="cws-data">'+dataTxt+'</div>'+
   '<div class="cws-rotulo" id="cws-rot"></div><div class="cws-relogio" id="cws-rel"></div>'+
   '<p class="cws-msg" id="cws-msg"></p>'+
   '<a class="cws-wa" id="cws-wa" href="'+LANCAMENTO.grupo+'" target="_blank" rel="noopener">'+WA+' ENTRAR NO GRUPO DE MEMBROS</a>'+
   '<div class="cws-form" id="cws-form"></div>'+
   '</div></div><div class="cws-pe"><div class="cws-redes">'+
   '<a href="'+LANCAMENTO.redes.whatsapp+'" target="_blank" rel="noopener" aria-label="WhatsApp da Crosswalk">'+WA+'</a>'+
   '<a href="'+LANCAMENTO.redes.instagram+'" target="_blank" rel="noopener" aria-label="Instagram da Crosswalk">'+IG+'</a>'+
   '<a href="'+LANCAMENTO.redes.tiktok+'" target="_blank" rel="noopener" aria-label="TikTok da Crosswalk">'+TT+'</a></div></div>';

  function monta(){
    if(document.querySelector('.cws'))return;
    document.body.appendChild(box);
    var f=document.querySelector('.password-form-block')||(document.querySelector('input[name=password]')||{}).form;
    if(f)document.getElementById('cws-form').appendChild(f);
    tique();setInterval(tique,1000);
  }
  function dois(n){return (n<10?'0':'')+n}
  function relogio(ms){ms=Math.max(0,ms);var s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);s=s%60;
    var d=Math.floor(h/24);
    if(d>0)return '<div><b>'+d+'</b><span>DIAS</span></div><div><b>'+dois(h%24)+'</b><span>HORAS</span></div><div><b>'+dois(m)+'</b><span>MIN</span></div>';
    return '<div><b>'+dois(h)+'</b><span>HORAS</span></div><div><b>'+dois(m)+'</b><span>MIN</span></div><div><b>'+dois(s)+'</b><span>SEG</span></div>'}
  function tique(){
    var t=agora(),rot=document.getElementById('cws-rot'),rel=document.getElementById('cws-rel'),msg=document.getElementById('cws-msg'),wa=document.getElementById('cws-wa');
    if(t<tSenha){box.className='cws fase-antes';rot.textContent='SENHA PARA MEMBROS EM';rel.innerHTML=relogio(tSenha-t);rel.hidden=false;
      msg.innerHTML='Às <b>'+LANCAMENTO.senha.replace(':','h')+'</b> a senha sai no grupo de membros, <b>30 min antes de todo mundo</b>. Entre agora para não perder.';wa.hidden=false}
    else if(t<tAbre){box.className='cws fase-membros';rot.textContent='ABRE PARA TODOS EM';rel.innerHTML=relogio(tAbre-t);rel.hidden=false;
      msg.innerHTML='<b>A senha já está no grupo de membros.</b> Digite abaixo e compre antes de abrir para todos.';wa.hidden=false}
    else{box.className='cws fase-aberto';rot.textContent='';rel.hidden=true;
      msg.innerHTML='<b>O site já abriu!</b> Se esta tela continuar, atualize a página.';wa.hidden=true}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',monta);else monta();
})();
