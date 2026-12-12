/* Vídeo de apresentação que começa sozinho (sem som) ao abrir a página.
   Padrão de todas as landing pages: no HTML, o vídeo leva data-autoplay
   e o botão de som leva data-som. Os navegadores só deixam um vídeo
   começar sozinho se ele estiver sem som; o som entra no toque do cliente. */
(function () {
  function iniciar() {
    var v = document.querySelector("video[data-autoplay]");
    if (!v) return;
    var botao = document.querySelector("[data-som]");

    // Garante o modo mudo também como propriedade (alguns celulares ignoram só o atributo).
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.loop = true;

    var comSom = false;

    function tocar() {
      if (comSom || !v.paused) return;
      try {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } catch (e) {}
    }

    // Tenta logo, e de novo quando o vídeo terminar de carregar.
    tocar();
    v.addEventListener("loadeddata", tocar);
    v.addEventListener("canplay", tocar);

    // Celular em modo economia de bateria bloqueia o automático:
    // aí o vídeo começa no primeiro toque ou rolagem da página.
    var eventos = ["touchstart", "touchend", "pointerdown", "click", "keydown", "scroll"];
    function noPrimeiroGesto() {
      tocar();
      if (!v.paused) eventos.forEach(function (ev) { window.removeEventListener(ev, noPrimeiroGesto, true); });
    }
    eventos.forEach(function (ev) { window.addEventListener(ev, noPrimeiroGesto, {capture: true, passive: true}); });

    // Volta a tocar quando o vídeo aparece de novo na tela (ex.: cliente rolou e voltou).
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (itens) {
        itens.forEach(function (i) { if (i.isIntersecting) tocar(); });
      }, {threshold: 0.3}).observe(v);
    }
    document.addEventListener("visibilitychange", function () { if (!document.hidden) tocar(); });

    // Botão de som: recomeça do início, com som e controles.
    if (botao) {
      botao.addEventListener("click", function () {
        comSom = true;
        v.muted = false;
        v.loop = false;
        v.controls = true;
        try { v.currentTime = 0; } catch (e) {}
        try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
        botao.hidden = true;
      });
      // Toque no próprio vídeo (antes de ligar o som) faz o mesmo que o botão.
      v.style.cursor = "pointer";
      v.addEventListener("click", function () { if (!comSom) botao.click(); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
