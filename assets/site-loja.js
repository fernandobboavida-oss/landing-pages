
/* House Car – site da loja (Auto Certo). Na página dos carros listados em CARROS:
   modo "completo" = mostra os blocos da landing page (vídeos, destaques, formas de compra, laudo, condição de venda, perguntas);
   modo "botao" = só o botão para a landing page. Marca cliques no Clarity.
   Para incluir carro: copiar um bloco de CARROS com o código do veículo no Auto Certo e a pasta em housecar.com.br. */
(function(){
  var BASE="https://www.housecar.com.br/", ZAP="5521976254507";
  var CARROS={
    "5516947":{modo:"botao",pasta:"crv-2011",nome:"CR-V 2011"},
    "5738177":{modo:"completo",pasta:"durango-2013",nome:"Durango 2013",
      videos:[["apresentacao","Apresentação",1],["externo","Por fora",0],["interno","Por dentro",0]],
      destaques:[["7 lugares","com banco traseiro bipartido"],["V6 3.6 e 4x4","câmbio automático"],["Bancos de couro","elétricos e com aquecimento"],["Câmera de ré","e sensor de estacionamento"],["Porta-malas elétrico","e chave presencial"]],
      laudo:"Vistoria cautelar feita pela 3ª Visão em 04/11/2026. Resultado: aprovado com apontamento (nota 82%). Todos os itens analisados, com fotos, estão no laudo.",
      documentacao:"Documentação: IPVA pago e veículo licenciado. Transferência por conta do comprador."}
  };
  var SUF={principal:"e quero saber mais",final:"e quero agendar uma visita",avista:"e quero comprar à vista",financiamento:"e quero fazer uma simulação de financiamento",troca:"e quero avaliar meu carro na troca",garantia:"e tenho uma dúvida sobre a condição de venda",visita:"e quero agendar uma visita",testdrive:"e quero agendar um test-drive",disp:"e quero confirmar se ainda está disponível"};
  function idCarro(){var m=location.pathname.match(/\/Veiculo\/[^\/]+\/(\d+)\/detalhes/i);return m?m[1]:null;}
  function cl(){if(window.clarity)window.clarity.apply(null,arguments);}
  function el(tag,attrs,txt){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(txt)e.textContent=txt;return e;}
  function card(id,titulo,icone){var c=el("div",{"class":"vd-card hc-extra","data-id":id});var h=el("div",{"class":"vd-card-head"});var s=el("span",{"class":"vd-card-icon"});s.appendChild(el("i",{"class":"fa-solid "+icone}));h.appendChild(s);h.appendChild(el("h3",{},titulo));c.appendChild(h);return c;}
  function zap(c,k,txt,estilo){var m="Vi a página do "+c.nome+" no site "+(SUF[k]||SUF.principal)+" (ref site)";
    var a=el("a",{href:"https://wa.me/"+ZAP+"?text="+encodeURIComponent(m),target:"_blank",rel:"noopener","data-hc-wa":k,style:"display:inline-block;padding:11px 14px;border-radius:8px;font-weight:700;text-decoration:none;text-align:center;"+(estilo==="cheio"?"background:#1f8f4e;color:#fff":"border:2px solid #1f8f4e;color:#1f8f4e")},txt);return a;}
  function p(txt,estilo){return el("p",{style:"margin:8px 0 0;"+(estilo||"")},txt);}
  var ultimo=null;
  function poe(){
    var id=idCarro();
    if(id&&id!==ultimo){ultimo=id;cl("set","veiculo_id",id);}
    var c=id&&CARROS[id];
    var velhos=document.querySelectorAll(".hc-extra,#hc-lp");
    if(!c){velhos.forEach(function(v){v.remove();});return;}
    if(document.querySelector('#hc-lp[data-id="'+id+'"]'))return;
    var h3=[].slice.call(document.querySelectorAll("h3")).find(function(x){return /Caracter/.test(x.textContent);});
    var alvo=h3&&h3.closest(".vd-card");
    var fale=document.querySelector('a[href*="api.whatsapp.com"][href*="Tenho%20interesse"]');
    if(!alvo||!fale)return;
    velhos.forEach(function(v){v.remove();});
    var u=BASE+c.pasta+"/";
    var b=el("a",{id:"hc-lp","data-id":id,target:"_blank",rel:"noopener",style:"display:block;margin:12px 0;padding:14px 16px;border-radius:10px;background:#0b3d91;color:#fff;font-weight:700;text-align:center;text-decoration:none;font-size:16px"});
    if(c.modo!=="completo"){b.href=u+"?utm_source=atendimento";b.textContent="Ver vídeo completo e laudo cautelar";fale.parentElement.insertBefore(b,fale);return;}
    var blocos=[];
    var cv=card(id,"Vídeos do carro","fa-camera");
    c.videos.forEach(function(v){var w=el("div",{style:"margin-top:12px"});
      if(c.videos.length>1)w.appendChild(el("div",{style:"font-weight:600;margin-bottom:6px"},v[1]));
      var a={src:u+v[0]+".mp4",poster:u+v[0]+"-capa.jpg",controls:"",playsinline:"",preload:v[2]?"metadata":"none",style:"width:100%;max-height:70vh;border-radius:10px;background:#000;display:block"};
      if(v[2]){a.muted="";a.autoplay="";a.loop="";}
      var vid=el("video",a);if(v[2])vid.muted=true;
      vid.addEventListener("play",function(){cl("event","VideoSite_"+v[0]);},{once:true});
      w.appendChild(vid);cv.appendChild(w);});
    blocos.push(cv);
    var cd=card(id,"O que o carro tem","fa-list-check");
    var g=el("div",{style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px"});
    c.destaques.forEach(function(d){var x=el("div",{style:"background:#f1f5f9;border-radius:8px;padding:10px 12px"});x.appendChild(el("div",{style:"font-weight:700"},d[0]));x.appendChild(el("div",{style:"font-size:14px;color:#475569"},d[1]));g.appendChild(x);});
    cd.appendChild(g);blocos.push(cd);
    var cc=card(id,"Como você quer comprar?","fa-list-check");
    [["À vista","Você confirma o carro, marca a visita e faz o test-drive antes de fechar.","avista","Comprar à vista"],
     ["Financiado","Fazemos a simulação com as financeiras parceiras. Aprovação, taxa e parcela dependem da análise do banco.","financiamento","Fazer simulação"],
     ["Com meu carro na troca","O valor do seu carro é definido na avaliação aqui na loja, que é rápida.","troca","Avaliar meu carro"]].forEach(function(o){
      var x=el("div",{style:"border-top:1px solid #e2e8f0;padding:12px 0"});x.appendChild(el("div",{style:"font-weight:700"},o[0]));x.appendChild(p(o[1],"margin-bottom:8px"));x.appendChild(zap(c,o[2],o[3]));cc.appendChild(x);});
    blocos.push(cc);
    var ca=card(id,"Para agilizar seu atendimento","fa-list-check");var ul=el("ul",{style:"margin:10px 0 0;padding-left:20px"});
    ["Diga se a compra é à vista, financiada ou com troca.","Se for financiar, tenha em mente o valor de entrada.","Na visita, traga CNH (ou RG e CPF) e comprovante de residência.","Se quiser, venha com um mecânico de confiança."].forEach(function(t){ul.appendChild(el("li",{style:"margin:4px 0"},t));});
    ca.appendChild(ul);blocos.push(ca);
    var cl2=card(id,"Laudo cautelar","fa-file-lines");
    var box=el("div",{style:"display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap;margin-top:10px"});
    var la=el("a",{href:u+"laudo-cautelar.pdf",target:"_blank",rel:"noopener","class":"hc-laudo"});
    la.appendChild(el("img",{src:u+"laudo-capa.jpg",alt:"Primeira página do laudo cautelar do "+c.nome,style:"width:120px;border-radius:6px;border:1px solid #ddd",loading:"lazy"}));box.appendChild(la);
    var tx=el("div",{style:"flex:1;min-width:180px"});tx.appendChild(el("p",{style:"margin:0 0 10px"},c.laudo));
    tx.appendChild(el("a",{href:u+"laudo-cautelar.pdf",target:"_blank",rel:"noopener","class":"hc-laudo",style:"display:inline-block;padding:10px 14px;border:2px solid #0b3d91;border-radius:8px;color:#0b3d91;font-weight:700;text-decoration:none"},"Ver laudo completo (PDF)"));
    tx.appendChild(p("Placa, chassi e números de identificação foram ocultados para proteger o veículo.","font-size:13px;color:#64748b"));
    box.appendChild(tx);cl2.appendChild(box);blocos.push(cl2);
    var cv2=card(id,"Condição de venda","fa-file-lines");
    cv2.appendChild(p("Nossos carros são vendidos no estado, com preço abaixo do mercado. Revisão e manutenção ficam por conta do comprador. Se quiser, você pode trazer um mecânico de confiança para avaliar antes de fechar."));
    cv2.appendChild(p(c.documentacao));blocos.push(cv2);
    var cf=card(id,"Perguntas frequentes","fa-list-check");
    [["O carro ainda está disponível?","Pelo WhatsApp a gente confirma na hora se o "+c.nome+" continua disponível.","disp","Perguntar no WhatsApp"],
     ["Qual o valor de entrada?","Não existe entrada mínima fixa: tentamos fazer do jeito que for melhor para você, lembrando que a aprovação depende da análise do banco, feita com seu CPF e data de nascimento. Chame no WhatsApp que fazemos a simulação real, sem prometer valor inventado.","financiamento","Fazer simulação"],
     ["Preciso ter CNH para financiar?","A CNH ajuda na aprovação, mas não é obrigatória: dá para fazer a análise sem ter CNH ou com ela vencida. O financiamento também pode ser em nome de outra pessoa.","financiamento","Fazer simulação"],
     ["Vocês aceitam meu carro na troca?","Avaliamos seu carro aqui na loja, e o valor da troca é fechado nessa avaliação. Pelo WhatsApp você já manda os dados e fotos e marca o horário.","troca","Falar com a equipe"],
     ["O carro tem garantia?","Nossos carros são vendidos no estado, com preço abaixo do mercado. Revisão e manutenção ficam por conta do comprador. Se quiser, você pode trazer um mecânico de confiança para avaliar antes de fechar.","garantia","Falar com a equipe"],
     ["Posso fazer test-drive?","Pode, sim. O test-drive é feito na visita à loja.","testdrive","Agendar um test-drive"],
     ["Preciso agendar a visita?","Recomendamos marcar o horário pelo WhatsApp para o carro e a equipe estarem prontos para você. Fora do horário da loja, só com agendamento.","visita","Agendar visita"]].forEach(function(f){
      var d=el("details",{style:"border-top:1px solid #e2e8f0;padding:10px 0"});d.appendChild(el("summary",{style:"font-weight:700;cursor:pointer"},f[0]));d.appendChild(p(f[1],"margin-bottom:8px"));d.appendChild(zap(c,f[2],f[3]));cf.appendChild(d);});
    var fim=el("div",{style:"margin-top:14px;text-align:center"});fim.appendChild(zap(c,"final","Agendar visita pelo WhatsApp","cheio"));cf.appendChild(fim);
    blocos.push(cf);
    blocos.forEach(function(x){alvo.parentElement.insertBefore(x,alvo);});
    b.textContent="Ver vídeos e laudo cautelar";b.href="#";b.removeAttribute("target");
    b.addEventListener("click",function(e){e.preventDefault();cv.scrollIntoView({behavior:"smooth",block:"start"});cl("event","Botao_videos_laudo");});
    fale.parentElement.insertBefore(b,fale);
  }
  document.addEventListener("click",function(e){
    var a=e.target&&e.target.closest?e.target.closest("a"):null;if(!a)return;
    var id=idCarro();
    if(a.id==="hc-lp"&&a.getAttribute("href")!=="#"){cl("event","Botao_LP");}
    else if(a.classList.contains("hc-laudo")){cl("event","Laudo_site");}
    else if(a.hasAttribute("data-hc-wa")){cl("event","WhatsApp_bloco_"+a.getAttribute("data-hc-wa"));}
    else if(/whatsapp\.com|wa\.me/i.test(a.href)){cl("event",id?"WhatsApp_carro":"WhatsApp_site");}
    else if(/^tel:/i.test(a.href)){cl("event","Ligacao_site");}
  },true);
  poe();
  new MutationObserver(poe).observe(document.documentElement,{childList:true,subtree:true});
})();

