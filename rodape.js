/* Rodapé de crédito: só na tela, sem alterar o layout; não vai para impressão nem PDF */
(function () {
  if (window.__rodapeCredito) return;
  window.__rodapeCredito = 1;
  var d, modo;
  function barra() {
    var off = 0, ch = document.body.children;
    for (var i = 0; i < ch.length; i++) {
      var e = ch[i];
      if (e === d || e.tagName === "SCRIPT" || e.tagName === "STYLE") continue;
      var cs = getComputedStyle(e);
      if (cs.position !== "fixed" || cs.display === "none" || cs.visibility === "hidden") continue;
      var r = e.getBoundingClientRect();
      if (r.height > 0 && r.height < 220 && r.bottom >= innerHeight - 2 && r.top > innerHeight / 2) off = Math.max(off, Math.round(r.height));
    }
    return off;
  }
  function ajusta() {
    if (!d) return;
    var b = barra();
    if (modo === "fixo") d.style.bottom = (b ? b + 8 : 6) + "px";
    else if (modo === "abs") d.style.bottom = (b ? b + 8 : 12) + "px";
    else d.style.marginBottom = b ? (b + 16) + "px" : "0";
  }
  function montar() {
    if (document.getElementById("rodape-credito")) return;
    var b = document.body, c = b.className || "", cs = getComputedStyle(b);
    modo = (/min-h-screen/.test(c) && /items-center/.test(c)) ? "fixo" : (cs.display === "flex" ? "abs" : "fluxo");
    var css = "#rodape-credito{font:400 12px/1.3 Inter,Arial,sans-serif;color:#7b8494;text-align:center;padding:10px 12px;box-sizing:border-box;pointer-events:none;user-select:none}" +
      "#rodape-credito.fixo{position:fixed;left:0;right:0;bottom:6px;padding:0 12px;z-index:5}" +
      "#rodape-credito.abs{position:absolute;left:0;right:0;bottom:12px;padding:0 12px}" +
      "@media print{#rodape-credito{display:none!important}}";
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    d = document.createElement("div");
    d.id = "rodape-credito";
    d.className = modo === "fluxo" ? "" : modo;
    d.textContent = "2026 | Desenvolvido por Eudes Paulino de Souza | eudes.souza@globalhitss.com.br";
    if (modo === "abs" && cs.position === "static") b.style.position = "relative";
    b.appendChild(d);
    ajusta();
    setInterval(ajusta, 1500);
    addEventListener("resize", ajusta);
  }
  addEventListener("beforeprint", function () { if (d) d.style.display = "none"; });
  addEventListener("afterprint", function () { if (d) d.style.display = ""; });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
