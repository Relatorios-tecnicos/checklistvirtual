/* Rodapé de crédito: aparece só na tela (não vai para impressão nem para PDF) */
(function () {
  if (window.__rodapeCredito) return;
  window.__rodapeCredito = 1;
  function montar() {
    if (document.getElementById("rodape-credito")) return;
    if (!document.getElementById("rodape-credito-css")) {
    var st = document.createElement("style");
    st.id = "rodape-credito-css";
    st.textContent = "#rodape-credito{font:400 13px/1.4 Inter,Arial,sans-serif;color:#7b8494;text-align:center;padding:16px 12px;box-sizing:border-box}#rodape-credito.fixo{position:fixed;left:0;right:0;bottom:6px;padding:0 12px;pointer-events:none}@media print{#rodape-credito{display:none!important}}";
    document.head.appendChild(st);
    }
    var d = document.createElement("div");
    d.id = "rodape-credito";
    d.textContent = "2026 | Desenvolvido por Eudes Paulino de Souza | eudes.souza@globalhitss.com.br";
    var b = document.body, c = b.className || "";
    if (/min-h-screen/.test(c) && /items-center/.test(c)) d.className = "fixo";
    else if (document.getElementById("nav")) d.style.marginBottom = "84px";
    b.appendChild(d);
  }
  /* garantia extra: some antes de imprimir ou gerar PDF e volta depois */
  window.addEventListener("beforeprint", function () { var e = document.getElementById("rodape-credito"); if (e) e.remove(); });
  window.addEventListener("afterprint", montar);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar);
  else montar();
})();
