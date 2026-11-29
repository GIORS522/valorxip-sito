/* ValorXIP · 29/11/2026: menu, piede di pagina e lingue comuni a tutte le pagine.
   Ogni pagina definisce prima window.P = {it:{...}, en:{...}, ...} con i suoi testi (attributo data-t). */
(function(){
var C={
it:{m_home:"Home",m_gioco:"Il gioco",m_storia:"La storia",m_chi:"Chi siamo",m_tester:"Diventa tester",
 piede:"Il magico mondo degli scacchi",privacy:"Privacy",
 collodi:"Ispirato a «Le avventure di Pinocchio. Storia di un burattino» di Carlo Collodi (1883)"},
en:{m_home:"Home",m_gioco:"The game",m_storia:"The story",m_chi:"About us",m_tester:"Become a tester",
 piede:"The Magical World of Chess",privacy:"Privacy Policy",
 collodi:"Inspired by “The Adventures of Pinocchio. Story of a Puppet” by Carlo Collodi (1883)"},
fr:{m_home:"Accueil",m_gioco:"Le jeu",m_storia:"L'histoire",m_chi:"Qui sommes-nous",m_tester:"Devenir testeur",
 piede:"Le monde magique des échecs",privacy:"Confidentialité",
 collodi:"Inspiré des « Aventures de Pinocchio. Histoire d'une marionnette » de Carlo Collodi (1883)"},
de:{m_home:"Start",m_gioco:"Das Spiel",m_storia:"Die Geschichte",m_chi:"Über uns",m_tester:"Tester werden",
 piede:"Die Zauberwelt des Schachs",privacy:"Datenschutz",
 collodi:"Inspiriert von „Die Abenteuer des Pinocchio. Geschichte einer Holzpuppe“ von Carlo Collodi (1883)"},
es:{m_home:"Inicio",m_gioco:"El juego",m_storia:"La historia",m_chi:"Quiénes somos",m_tester:"Hazte tester",
 piede:"El mundo mágico del ajedrez",privacy:"Privacidad",
 collodi:"Inspirado en «Las aventuras de Pinocho. Historia de un títere» de Carlo Collodi (1883)"}
};
var pagina=document.body.getAttribute("data-pagina")||"";
var voci=[["index.html","m_home","home"],["gioco.html","m_gioco","gioco"],["storia.html","m_storia","storia"],["chi-siamo.html","m_chi","chi"],["tester.html","m_tester","tester"]];
var b=document.getElementById("barra");
if(b){
  var h='<div class="dentro"><a class="marchio" href="index.html"><img src="img/logo.webp" alt="ValorXIP" width="900" height="450"></a><nav class="menu" aria-label="Menu">';
  voci.forEach(function(v){h+='<a href="'+v[0]+'" data-c="'+v[1]+'"'+(v[2]=="tester"?' class="tester"':'')+(v[2]==pagina?' aria-current="page"':'')+'></a>';});
  h+='</nav><div class="lang" aria-label="Lingua">';
  ["it","en","fr","de","es"].forEach(function(l){h+='<button data-l="'+l+'">'+l.toUpperCase()+'</button>';});
  b.className="barra";b.innerHTML=h+'</div></div>';
}
var f=document.getElementById("piede");
if(f){f.innerHTML='© 2026 ValorXIP · <span data-c="piede"></span> · <a href="privacy.html" data-c="privacy"></a> · <a href="mailto:info@valorxip.com">info@valorxip.com</a><br><em data-c="collodi"></em>';}

function setLang(l){
  var P=window.P||{};
  if(!C[l])l="it";
  document.documentElement.lang=l;
  document.querySelectorAll("[data-c]").forEach(function(e){e.textContent=C[l][e.dataset.c]||C.it[e.dataset.c];});
  document.querySelectorAll("[data-t]").forEach(function(e){var x=(P[l]&&P[l][e.dataset.t])||(P.it&&P.it[e.dataset.t]);if(x!=null)e.innerHTML=x;});
  document.querySelectorAll(".lang button").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.l===l);});
  if(P[l]&&P[l]._titolo)document.title=P[l]._titolo;
  try{localStorage.setItem("valorxip_lang",l);}catch(e){}
  window.VXLANG=l;
  if(typeof window.onLingua==="function")window.onLingua(l);
}
document.querySelectorAll(".lang button").forEach(function(x){x.onclick=function(){setLang(x.dataset.l);};});
var start="it";
try{var q=new URLSearchParams(location.search).get("lang");start=q||localStorage.getItem("valorxip_lang")||(navigator.language||"it").slice(0,2);}catch(e){}
setLang(start);
})();
