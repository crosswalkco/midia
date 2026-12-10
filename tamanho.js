/* Calculadora 'Qual é o meu tamanho?' da Crosswalk (rodada 2: recalibrada).
   Lê a tabela de medidas da descrição do produto. O cálculo está entre CALC e FIMCALC (mesmo código de tamanho-calc.js). */
/*CALC*/
/* Cálculo da calculadora de tamanho (usado por tamanho.js e pelo teste teste-tamanho.js).
   meiaLargura(altura cm, peso kg) = metade da circunferência do tórax estimada:
     tórax ≈ 0,55·kg + 0,25·cm + 15   (ex.: 1,75 m e 70 kg → 97 cm de tórax → 48,5 cm de meia largura)
   Alvo de largura da peça = meia largura + FOLGA do caimento escolhido.
   Escolhe o menor tamanho com largura ≥ alvo − TOLERANCIA. */
var CWT_FOLGA={justo:3,medida:5.5,largo:10};
var CWT_TOLERANCIA=1.5;
function cwtMeiaLargura(a,p){return (0.55*p+0.25*a+15)/2}
function cwtCalcula(a,p,folga,T){
  var alvo=cwtMeiaLargura(a,p)+folga,i,s=null;
  for(i=0;i<T.length;i++)if(T[i].l>=alvo-CWT_TOLERANCIA){s=i;break}
  var r={alvo:alvo,i:s===null?T.length-1:s,acima:s===null,abaixo:false,vizinho:null};
  if(s===0&&T[0].l-alvo>6)r.abaixo=true;
  /* fica entre dois tamanhos? avisa qual seria o outro */
  if(s!==null&&s>0&&alvo-T[s-1].l<=2)r.vizinho={i:s-1,lado:'justo'};
  else if(s!==null&&s<T.length-1&&T[s].l<alvo-0.5)r.vizinho={i:s+1,lado:'largo'};
  return r;
}
/*FIMCALC*/
(function(){var slot=document.getElementById('cwt-slot');if(!slot||document.getElementById('cwt-box'))return;slot.innerHTML="<div class=\"cwt\" id=\"cwt-box\" hidden>\n  <button type=\"button\" class=\"cwt-open\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M2 8h20v8H2z M6 8v3 M10 8v4 M14 8v3 M18 8v4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/></svg>Qual é o meu tamanho?</button>\n  <div class=\"cwt-pn\" hidden>\n    <div class=\"cwt-tabs\" role=\"tablist\"><button type=\"button\" role=\"tab\" class=\"cwt-tab on\" data-m=\"corpo\" aria-selected=\"true\">Pela altura e peso</button><button type=\"button\" role=\"tab\" class=\"cwt-tab\" data-m=\"peca\" aria-selected=\"false\">Tenho uma peça que gosto</button></div>\n    <div class=\"cwt-m\" data-m=\"corpo\">\n      <div class=\"cwt-row\"><label>Altura (cm)<input type=\"number\" inputmode=\"numeric\" min=\"130\" max=\"220\" class=\"cwt-alt\" placeholder=\"175\"></label><label>Peso (kg)<input type=\"number\" inputmode=\"numeric\" min=\"35\" max=\"200\" class=\"cwt-pes\" placeholder=\"70\"></label></div>\n      <div class=\"cwt-fit\" role=\"radiogroup\" aria-label=\"Como você gosta de vestir\"><span>Como você gosta de vestir?</span><label><input type=\"radio\" name=\"cwt-fit\" value=\"justo\">Mais justo</label><label><input type=\"radio\" name=\"cwt-fit\" value=\"medida\" checked>Na medida</label><label class=\"cwt-fotos\" hidden><input type=\"radio\" name=\"cwt-fit\" value=\"fotos\">Igual às fotos</label><label><input type=\"radio\" name=\"cwt-fit\" value=\"largo\">Mais largo</label></div>\n    </div>\n    <div class=\"cwt-m\" data-m=\"peca\" hidden>\n      <p class=\"cwt-tip\">Estique na mesa uma camiseta que você gosta de usar e meça de uma axila à outra.</p>\n      <div class=\"cwt-row\"><label>Largura da sua peça (cm)<input type=\"number\" inputmode=\"numeric\" min=\"30\" max=\"90\" class=\"cwt-lar\" placeholder=\"56\"></label></div>\n    </div>\n    <button type=\"button\" class=\"cwt-calc\">VER MEU TAMANHO</button>\n    <div class=\"cwt-res\" aria-live=\"polite\"></div>\n    <p class=\"cwt-ref\"></p>\n  </div>\n</div>\n<style>\n.cwt{margin:-4px 0 4px}\n.cwt-open{display:inline-flex;align-items:center;gap:6px;background:none;border:0;padding:0;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;color:inherit}\n.cwt-pn{margin-top:10px;border:1px solid #1A1A1A;padding:14px;display:grid;gap:12px;font-size:13px}\n.cwt-pn[hidden],.cwt-m[hidden]{display:none}\n.cwt-tabs{display:flex;gap:0;border-bottom:1px solid #ddd}\n.cwt-tab{flex:1;background:none;border:0;border-bottom:2px solid transparent;padding:6px 4px 8px;font:inherit;font-size:12px;cursor:pointer;color:#777}\n.cwt-tab.on{border-color:#1A1A1A;color:#1A1A1A;font-weight:600}\n.cwt-row{display:flex;gap:10px}.cwt-row label{flex:1;display:grid;gap:4px;font-size:12px}\n.cwt-row input{width:100%;padding:9px 10px;border:1px solid #bbb;font:inherit;font-size:14px;box-sizing:border-box}\n.cwt-fit{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:12px}.cwt-fit span{width:100%}\n.cwt-fit label{display:inline-flex;gap:4px;align-items:center;cursor:pointer}\n.cwt-fit label[hidden]{display:none}\n.cwt-alt2{font-size:12.5px;color:#444}\n.cwt-tip{margin:0;color:#555;font-size:12px}\n.cwt-calc{background:#1A1A1A;color:#E9E4D4;border:0;padding:11px;font:inherit;font-weight:700;letter-spacing:.06em;cursor:pointer}\n.cwt-res:empty{display:none}\n.cwt-res{background:#F4F1EA;padding:12px;display:grid;gap:8px}\n.cwt-res b.cwt-sz{font-size:22px}\n.cwt-sel{justify-self:start;background:#B51F1F;color:#fff;border:0;padding:8px 14px;font:inherit;font-size:12px;font-weight:700;letter-spacing:.05em;cursor:pointer}\n.cwt-ref{margin:0;font-size:11.5px;color:#777}.cwt-ref:empty{display:none}\n</style>";})();
(function(){
  var box=document.getElementById('cwt-box');if(!box)return;
  function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
  function lerTabela(){var ts=document.querySelectorAll('table');for(var i=0;i<ts.length;i++){var rows=[].map.call(ts[i].querySelectorAll('tr'),function(r){return [].map.call(r.querySelectorAll('td,th'),txt)});
      if(!rows.length)continue;var h=rows[0].map(function(x){return x.toUpperCase()}),cl=h.findIndex(function(x){return x.indexOf('LARGURA')>=0}),cs=h.findIndex(function(x){return x.indexOf('TAMANHO')>=0});
      if(cl<0||cs<0)continue;var out=rows.slice(1).map(function(r){return{t:(r[cs]||'').toUpperCase(),l:parseFloat((r[cl]||'').replace(',','.'))}}).filter(function(x){return x.t&&isFinite(x.l)});
      if(out.length)return out.sort(function(a,b){return a.l-b.l})}return null}
  function iniciar(){
    var T=lerTabela();if(!T)return false;box.hidden=false;
    /* aceita "veste GG", "veste o G", "veste camiseta M", "usa uma camiseta G"; corta a frase logo depois do tamanho */
    var mr=document.body.innerText.match(/[OA] model[oa] (?:possui|tem|mede)[^.\n]{0,80}?(?:veste|usa)\s+(?:uma\s+|o\s+)?(?:camiseta\s+)?(?:tamanho\s+)?(XGGG|XGG|GG|PP|P|M|G|ÚNICO|UNICO)(?![A-Za-zÀ-ú])/i);
    var ref=mr?mr[0]:'';
    var folgaFotos=null;if(ref){box.querySelector('.cwt-ref').textContent='Referência: '+(ref.charAt(0).toUpperCase()+ref.slice(1)).trim()+'.';
      var mh=ref.match(/(\d)[,.](\d{2})\s*m/),mk=ref.match(/(\d{2,3})\s*kg/i),ms=[0,mr[1]];
      if(mh&&mk&&ms){var mt=T.filter(function(x){return x.t===ms[1].toUpperCase()})[0];if(mt){folgaFotos=mt.l-cwtMeiaLargura(+mh[1]*100+ +mh[2],+mk[1]);box.querySelector('.cwt-fotos').hidden=false;box.querySelector('.cwt-fotos input').checked=true}}}
    var pn=box.querySelector('.cwt-pn'),op=box.querySelector('.cwt-open'),res=box.querySelector('.cwt-res'),modo='corpo';
    op.addEventListener('click',function(){pn.hidden=!pn.hidden;op.setAttribute('aria-expanded',String(!pn.hidden))});
    [].forEach.call(box.querySelectorAll('.cwt-tab'),function(b){b.addEventListener('click',function(){modo=b.dataset.m;[].forEach.call(box.querySelectorAll('.cwt-tab'),function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',String(on))});[].forEach.call(box.querySelectorAll('.cwt-m'),function(m){m.hidden=m.dataset.m!==modo});res.textContent=''})});
    function botaoVariante(t){var bs=document.querySelectorAll('form button, form a, form label');for(var i=0;i<bs.length;i++){if(txt(bs[i]).toUpperCase()===t&&!bs[i].closest('#cwt-box'))return bs[i]}return null}
    box.querySelector('.cwt-calc').addEventListener('click',function(){
      var r,expl,extra='';
      if(modo==='corpo'){var a=+box.querySelector('.cwt-alt').value,p=+box.querySelector('.cwt-pes').value;
        if(!(a>=130&&a<=220&&p>=35&&p<=200)){res.textContent='Preencha altura (em cm, ex.: 175) e peso (em kg, ex.: 70).';return}
        var fv=(box.querySelector('input[name=cwt-fit]:checked')||{value:'medida'}).value,fo=fv==='fotos'&&folgaFotos!==null?folgaFotos:(CWT_FOLGA[fv]||CWT_FOLGA.medida);
        r=cwtCalcula(a,p,fo,T);expl='Pela sua altura, peso e o caimento que você escolheu.'}
      else{var l=+box.querySelector('.cwt-lar').value;if(!(l>=30&&l<=90)){res.textContent='Informe a largura da sua peça em cm (ex.: 56).';return}
        r={i:T.length-1,acima:true,vizinho:null};for(var k=0;k<T.length;k++)if(T[k].l>=l-1){r={i:k,acima:false,vizinho:null};break}
        expl='Comparamos com a largura da sua peça ('+l+' cm).'}
      var sz=T[r.i];res.textContent='';
      if(r.vizinho)extra=r.vizinho.lado==='justo'?'Se você gosta mais justinho, o '+T[r.vizinho.i].t+' também serve.':'Se quiser mais folga, vá de '+T[r.vizinho.i].t+'.';
      else if(r.acima)extra='É o nosso maior tamanho e deve vestir mais rente ao corpo. Ficou em dúvida? Chama a gente no WhatsApp.';
      else if(r.abaixo)extra='Vai ficar com bastante folga, no estilo oversized.';
      var t=document.createElement('div');t.appendChild(document.createTextNode('Recomendamos o tamanho '));var b=document.createElement('b');b.className='cwt-sz';b.textContent=sz.t;t.appendChild(b);res.appendChild(t);
      var d=document.createElement('div');d.textContent='Largura da peça: '+sz.l+' cm. '+expl;res.appendChild(d);
      if(extra){var e2=document.createElement('div');e2.className='cwt-alt2';e2.textContent=extra;res.appendChild(e2)}
      var vb=botaoVariante(sz.t);if(vb){var s=document.createElement('button');s.type='button';s.className='cwt-sel';s.textContent='SELECIONAR '+sz.t;s.addEventListener('click',function(){vb.click();vb.scrollIntoView({block:'center',behavior:'smooth'})});res.appendChild(s)}
    });
    return true}
  if(!iniciar()){var n=0,iv=setInterval(function(){if(iniciar()||++n>20)clearInterval(iv)},500)}
})();
