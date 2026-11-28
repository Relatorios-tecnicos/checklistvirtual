/* Rodapé de crédito: fixo no pé da tela, não altera o layout e não vai para impressão nem PDF */
(function () {
  if (window.__rodapeCredito) return;
  window.__rodapeCredito = 1;
  var d;
  function ajusta() {
    if (!d) return;
    var off = 6, ch = document.body.children;
    for (var i = 0; i < ch.length; i++) {
      var e = ch[i];
      if (e === d || e.tagName === "SCRIPT" || e.tagName === "STYLE") continue;
      var cs = getComputedStyle(e);
      if (cs.position !== "fixed" || cs.display === "none" || cs.visibility === "hidden") continue;
      var r = e.getBoundingClientRect();
      if (r.height > 0 && r.height < 220 && r.bottom >= innerHeight - 2 && r.top > innerHeight / 2) off = Math.max(off, Math.round(r.height) + 8);
    }
    d.style.bottom = off + "px";
  }
  function montar() {
    if (document.getElementById("rodape-credito")) return;
    var st = document.createElement("style");
    st.textContent = "#rodape-credito{position:fixed;left:0;right:0;bottom:6px;z-index:5;font:400 12px/1.3 Inter,Arial,sans-serif;color:#7b8494;text-align:center;padding:0 12px;pointer-events:none;user-select:none}@media print{#rodape-credito{display:none!important}}";
    document.head.appendChild(st);
    d = document.createElement("div");
    d.id = "rodape-credito";
    d.textContent = "2026 | Desenvolvido por Eudes Paulino de Souza | eudes.souza@globalhitss.com.br";
    document.body.appendChild(d);
    ajusta();
    setInterval(ajusta, 1500);
    addEventListener("resize", ajusta);
  }
  addEventListener("beforeprint", function () { if (d) d.style.display = "none"; });
  addEventListener("afterprint", function () { if (d) d.style.display = ""; });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
