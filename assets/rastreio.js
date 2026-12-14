/* Rastreio das landing pages da House Iguaçu Car.
   Preencha os dois IDs abaixo. Vazio = aquela ferramenta não carrega. */
(function () {
  var PIXEL_ID = "2720605281597909";  // Pixel "Site House Iguaçu Car" da conta de anúncios HOUSE CAR (914919585675993)
  var CLARITY_ID = "zr02mahrst";  // ID do projeto no Microsoft Clarity

  var carro = (document.body && document.body.getAttribute("data-carro")) || "";

  // Link do atendimento (?utm_source=atendimento) ou do botão no site da loja (?utm_source=site): o pixel do Meta não dispara,
  // para essas visitas não se misturarem com as do anúncio.
  var origem = "";
  try { origem = (new URLSearchParams(location.search).get("utm_source") || "").toLowerCase(); } catch (e) {}
  if (origem === "atendimento" || origem === "site") PIXEL_ID = "";

  if (PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    if (carro) fbq('track', 'ViewContent', {content_name: carro, content_type: 'vehicle'});
  }

  if (CLARITY_ID) {
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", CLARITY_ID);
    if (carro) window.clarity("set", "carro", carro);
    window.clarity("set", "origem", origem || "direto");
  }

  // Evento comum às duas ferramentas. Contact é evento padrão do Meta; os outros são personalizados.
  window.lpTrack = function (nome, dados) {
    dados = dados || {};
    if (carro) dados.content_name = carro;
    try {
      if (window.fbq) {
        if (nome === "Contact") fbq("track", "Contact", dados);
        else fbq("trackCustom", nome, dados);
      }
    } catch (e) {}
    try { if (window.clarity) window.clarity("event", nome + (dados.botao ? "_" + dados.botao : "") + (dados.video ? "_" + dados.video : "")); } catch (e) {}
  };

  // Aviso de cookies (mesmo modelo do site da loja: aviso com botão "Entendi").
  var KEY = "hc_cookies_ok";
  var visto = false;
  try { visto = localStorage.getItem(KEY) === "1"; } catch (e) {}
  if (!visto) {
    var box = document.createElement("div");
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Aviso de cookies");
    var temBarra = window.matchMedia("(max-width:860px)").matches;
    box.style.cssText = "position:fixed;left:0;right:0;bottom:" + (temBarra ? "calc(64px + env(safe-area-inset-bottom,0px))" : "16px") + ";z-index:20;max-width:" + (temBarra ? "none" : "520px") + ";margin:0 auto;background:rgba(30,41,59,.92);color:#fff;border-radius:" + (temBarra ? "0" : "10px") + ";padding:4px max(12px,env(safe-area-inset-left,0px));font:12px/1.3 Roboto,system-ui,sans-serif;display:flex;gap:8px;align-items:center";
    var p = document.createElement("p");
    p.style.cssText = "margin:0;flex:1 1 auto";
    p.appendChild(document.createTextNode("Usamos cookies. "));
    var a = document.createElement("a");
    a.href = "/privacidade/"; a.textContent = "Privacidade"; a.style.color = "#c7d2fe";
    p.appendChild(a);
    var b = document.createElement("button");
    b.type = "button"; b.textContent = "Ok";
    b.style.cssText = "flex:none;background:#fff;color:#1e293b;border:0;border-radius:8px;padding:0 14px;font:700 13px Roboto,system-ui,sans-serif;cursor:pointer;min-height:32px";
    b.onclick = function () { try { localStorage.setItem(KEY, "1"); } catch (e) {} box.remove(); };
    box.appendChild(p); box.appendChild(b);
    var add = function () { document.body.appendChild(box); };
    if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
  }
})();
