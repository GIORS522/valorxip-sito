/* 06/12/2026: aiuto per i pulsanti «manda una mail».
   Su molti computer il link mailto: non apre niente (nessun programma di posta impostato).
   Sotto il pulsante #mail compare quindi una riga con: «Scrivi con Gmail» (si apre Gmail nel browser,
   con oggetto e testo già pronti) e il pulsante per copiare l'indirizzo.
   Uso: nella pagina, dentro window.onLingua, chiamare window.altMail(lingua, oggetto, testo). */
(function(){
  var ADDR = "info@valorxip.com";
  var T = {
    it:{q:"Non si apre niente?", g:"Scrivi con Gmail", o:"oppure copia l'indirizzo", c:"Copia", ok:"Copiato ✓"},
    en:{q:"Nothing opens?", g:"Write with Gmail", o:"or copy the address", c:"Copy", ok:"Copied ✓"},
    fr:{q:"Rien ne s'ouvre ?", g:"Écrire avec Gmail", o:"ou copie l'adresse", c:"Copier", ok:"Copié ✓"},
    de:{q:"Es öffnet sich nichts?", g:"Mit Gmail schreiben", o:"oder kopiere die Adresse", c:"Kopieren", ok:"Kopiert ✓"},
    es:{q:"¿No se abre nada?", g:"Escribe con Gmail", o:"o copia la dirección", c:"Copiar", ok:"Copiado ✓"}
  };
  window.altMail = function(l, subject, body){
    var t = T[l] || T.it;
    var btn = document.getElementById("mail");
    if (!btn) return;
    var box = document.getElementById("mail-alt");
    if (!box){
      box = document.createElement("p");
      box.id = "mail-alt";
      box.style.cssText = "text-align:center;margin-top:12px;font-size:15px;line-height:1.9";
      var holder = btn.parentNode && btn.parentNode.tagName === "P" ? btn.parentNode : btn;
      holder.parentNode.insertBefore(box, holder.nextSibling);
    }
    var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(ADDR)
      + "&su=" + encodeURIComponent(subject || "") + "&body=" + encodeURIComponent(body || "");
    box.innerHTML = t.q + ' <a href="' + gmail + '" target="_blank" rel="noopener" style="font-weight:bold;color:inherit;text-decoration:underline">'
      + t.g + '</a> ' + t.o + ' <b>' + ADDR + '</b> '
      + '<button type="button" id="mail-copy" style="font:inherit;font-size:14px;padding:3px 12px;border-radius:14px;border:2px solid currentColor;background:transparent;color:inherit;cursor:pointer">'
      + t.c + '</button>';
    document.getElementById("mail-copy").onclick = function(){
      var b = this;
      function done(){ b.textContent = t.ok; setTimeout(function(){ b.textContent = t.c; }, 2000); }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(ADDR).then(done, fallback); }
        else fallback();
      } catch(e){ fallback(); }
      function fallback(){
        try {
          var ta = document.createElement("textarea"); ta.value = ADDR; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); done();
        } catch(e2){ window.prompt(ADDR, ADDR); }
      }
    };
  };
})();
