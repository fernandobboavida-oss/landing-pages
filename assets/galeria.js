/* Fotos em tela cheia: tocar numa foto da galeria (.track img) abre a foto grande,
   com setas, fechar (X ou Esc) e deslizar para os lados. Padrão de todas as landing pages.
   Barra fixa de baixo: tocar em qualquer parte dela (nome e preço do carro) faz o mesmo que o botão WhatsApp. */
(function () {
  function iniciar() {
    var barra = document.querySelector(".bar");
    var zapBarra = barra && barra.querySelector("[data-wa]");
    if (zapBarra) {
      barra.style.cursor = "pointer";
      barra.addEventListener("click", function (e) { if (!e.target.closest("a")) zapBarra.click(); });
    }
    var track = document.getElementById("track");
    if (!track) return;
    var cx, lista, atual = 0;
    function fotos() { return [].slice.call(track.querySelectorAll("img")); }
    function ir(i) {
      var n = lista.children.length; atual = (i + n) % n;
      lista.children[atual].scrollIntoView({behavior: "auto", block: "nearest", inline: "start"});
    }
    function fechar() { if (cx) { cx.hidden = true; document.documentElement.style.overflow = ""; } }
    function montar() {
      cx = document.createElement("div");
      cx.className = "zoom"; cx.hidden = true;
      cx.setAttribute("role", "dialog"); cx.setAttribute("aria-modal", "true"); cx.setAttribute("aria-label", "Fotos em tela cheia");
      lista = document.createElement("div"); lista.className = "zoom-lista";
      fotos().forEach(function (im) {
        var f = document.createElement("figure"); var g = document.createElement("img");
        g.src = im.currentSrc || im.src; g.alt = im.alt; g.loading = "lazy"; f.appendChild(g); lista.appendChild(f);
      });
      var x = document.createElement("button"); x.type = "button"; x.className = "zoom-x"; x.setAttribute("aria-label", "Fechar fotos"); x.textContent = "×";
      var a = document.createElement("button"); a.type = "button"; a.className = "zoom-seta zoom-ant"; a.setAttribute("aria-label", "Foto anterior"); a.textContent = "‹";
      var b = document.createElement("button"); b.type = "button"; b.className = "zoom-seta zoom-prox"; b.setAttribute("aria-label", "Próxima foto"); b.textContent = "›";
      x.onclick = fechar; a.onclick = function () { ir(atual - 1); }; b.onclick = function () { ir(atual + 1); };
      lista.addEventListener("scroll", function () { atual = Math.round(lista.scrollLeft / Math.max(1, lista.clientWidth)); }, {passive: true});
      document.addEventListener("keydown", function (e) {
        if (!cx || cx.hidden) return;
        if (e.key === "Escape") fechar(); if (e.key === "ArrowLeft") ir(atual - 1); if (e.key === "ArrowRight") ir(atual + 1);
      });
      cx.appendChild(lista); cx.appendChild(x); cx.appendChild(a); cx.appendChild(b);
      document.body.appendChild(cx);
    }
    track.addEventListener("click", function (e) {
      var im = e.target && e.target.closest ? e.target.closest("img") : null;
      if (!im) return;
      if (!cx) montar();
      cx.hidden = false; document.documentElement.style.overflow = "hidden";
      ir(fotos().indexOf(im));
      try { window.lpTrack && window.lpTrack("VerFotos"); } catch (err) {}
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
