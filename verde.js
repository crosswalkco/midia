/* Troca o vermelho de destaque dos scripts da Crosswalk (#B51F1F: quiz, raspadinha, avaliações, membro...) por outra cor.
   Só vale no tema que carrega este arquivo. Uso: verde.js?para=5F6043 (padrão 5F6043, verde musgo do boné).
   Não mexe na bolinha da contagem da pré-venda nem nas etiquetas de desconto do próprio tema.
   Para voltar ao vermelho: apague a linha <script ... verde.js> do código do topo no tema. */
(function(){
var me=document.currentScript||document.querySelector('script[src*="verde.js"]');
var m=me&&/[?&]para=([0-9a-fA-F]{6})/.exec(me.src),P=(m?m[1]:'5F6043').toUpperCase();
var r=parseInt(P.slice(0,2),16),g=parseInt(P.slice(2,4),16),b=parseInt(P.slice(4,6),16);
var HEX=/#b51f1f/gi,RGB=/181\s*,\s*31\s*,\s*31/g,NOVO=r+','+g+','+b;
function troca(s){return s.replace(HEX,'#'+P).replace(RGB,function(x){return x.indexOf(' ')>-1?r+', '+g+', '+b:NOVO})}
function estilo(el){var t=el.textContent;if(t&&(HEX.test(t)||RGB.test(t))){HEX.lastIndex=RGB.lastIndex=0;el.textContent=troca(t)}HEX.lastIndex=RGB.lastIndex=0}
function inline(el){var s=el.getAttribute('style');if(s){var n=troca(s);if(n!==s)el.setAttribute('style',n)}}
function varre(raiz){
 [].forEach.call((raiz||document).querySelectorAll('style'),estilo);
 [].forEach.call((raiz||document).querySelectorAll('[style*="181, 31, 31"],[style*="181,31,31"],[style*="b51f1f" i]'),inline)}
varre();
new MutationObserver(function(ms){ms.forEach(function(x){[].forEach.call(x.addedNodes,function(n){
 if(n.nodeType!==1)return;if(n.tagName==='STYLE')estilo(n);else{inline(n);varre(n)}})})})
 .observe(document.documentElement,{childList:true,subtree:true});
/* cores postas por script depois (ex.: el.style.color) */
setInterval(function(){varre()},1500);
})();
