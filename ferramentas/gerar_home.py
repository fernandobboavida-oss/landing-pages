#!/usr/bin/env python3
"""Gera a página inicial (index.html) com o estoque, lendo cada landing page publicada.

Uso: python3 ferramentas/gerar_home.py

Fonte única: os dados de cada card (nome, versão, preço, ano, km, câmbio) saem da própria LP.
Corrigiu o preço na LP? Rode este script de novo e a vitrine acompanha.
Carro vendido: apague a pasta da LP (ou ponha o nome dela em FORA) e rode de novo.
"""
import os, re, html, json, datetime

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FORA = {"privacidade", "assets", "ferramentas"}
WHATS = "5521976254507"
E = html.escape


def txt(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


def ler(pasta):
    p = os.path.join(RAIZ, pasta, "index.html")
    s = open(p, encoding="utf-8").read()
    pega = lambda rx: (m := re.search(rx, s, re.S)) and txt(m.group(1))
    fato = lambda nome: pega(rf"<b>{nome}</b><span>(.*?)</span>")
    preco = pega(r'<div class="preco">(.*?)</div>')
    obs = pega(r'<div class="preco">.*?</div><div class="fipe">(.*?)</div>') or ""
    num = int(re.sub(r"\D", "", preco))
    cons = "consórcio" in obs.lower()
    parc = re.search(r"(\d+) parcelas de (R\$ [\d.]+)", obs)
    return {
        "pasta": pasta,
        "marca": pega(r'<div class="marca">(.*?)</div>').title(),
        "nome": pega(r"<h1>(.*?)</h1>"),
        "ver": (pega(r'<div class="ver[^"]*">(.*?)</div>') or "").split(" · ")[0],
        "preco": preco, "num": num, "cons": cons,
        "parc": f"+ {parc.group(1)} parcelas de {parc.group(2)}" if parc else "",
        "ano": fato("Ano"), "km": fato("Km"), "cambio": fato("Câmbio"),
        "linha": pega(r'<meta name="estoque-linha" content="([^"]*)"'),
        "foto": next(f for f in ("card.jpg", "site1.jpg", "apresentacao-capa.jpg") if os.path.exists(os.path.join(RAIZ, pasta, f))),
    }


def versao(pasta):
    import hashlib, glob
    h = hashlib.md5()
    for f in sorted(glob.glob(os.path.join(RAIZ, pasta, "*.jpg"))):
        h.update(os.path.basename(f).encode()); h.update(str(os.path.getsize(f)).encode())
    return h.hexdigest()[:8]


def card(c):
    meta = c["linha"] or " · ".join(x for x in (c["ano"], f'{c["km"]} km' if c["km"] else "", (c["cambio"] or "").lower()) if x)
    preco = (f'<p class="pv"><small>Entrada</small>{E(c["preco"])}</p><p class="pc">{E(c["parc"])} · consórcio contemplado</p>'
             if c["cons"] else f'<p class="pv">{E(c["preco"])}</p>')
    return f'''<a class="carro" href="/{c["pasta"]}/" data-link data-auto="{1 if (c["cambio"] or "").lower().startswith("auto") else 0}" data-cons="{int(c["cons"])}">
  <img src="/{c["pasta"]}/{c["foto"]}?v={versao(c["pasta"])}" alt="{E(c["nome"])}" loading="lazy" width="640" height="480">
  <div class="cx"><p class="mc">{E(c["marca"])}</p><h2>{E(c["nome"])}</h2><p class="vs">{E(c["ver"])}</p><p class="mt">{E(meta)}</p>{preco}<span class="vm">Ver fotos e detalhes</span></div>
</a>'''


def main():
    carros = []
    for d in sorted(os.listdir(RAIZ)):
        if d in FORA or d.startswith(".") or not os.path.isfile(os.path.join(RAIZ, d, "index.html")):
            continue
        carros.append(ler(d))
    carros.sort(key=lambda c: (c["cons"], -c["num"]))
    n_auto = sum(1 for c in carros if (c["cambio"] or "").lower().startswith("auto"))
    n_cons = sum(c["cons"] for c in carros)
    agora = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).strftime("%d/%m/%Y")
    cards = "\n".join(card(c) for c in carros)
    ld = json.dumps({"@context": "https://schema.org", "@type": "AutoDealer", "name": "House Iguaçu Car",
                     "address": {"@type": "PostalAddress", "streetAddress": "Rua Icléia, 177 – Vila Nova", "addressLocality": "Mesquita", "addressRegion": "RJ", "addressCountry": "BR"},
                     "telephone": "+" + WHATS, "url": "https://www.housecar.com.br/"}, ensure_ascii=False).replace("<", "\\u003c")
    doc = open(os.path.join(RAIZ, "ferramentas", "home_modelo.txt"), encoding="utf-8").read()
    for k, v in {"{{CARDS}}": cards, "{{N}}": str(len(carros)), "{{N_AUTO}}": str(n_auto), "{{N_CONS}}": str(n_cons),
                 "{{DATA}}": agora, "{{LD}}": ld, "{{WHATS}}": WHATS}.items():
        doc = doc.replace(k, v)
    open(os.path.join(RAIZ, "index.html"), "w", encoding="utf-8").write(doc)
    for c in carros:
        print(f'{c["pasta"]:14} {c["preco"]:>10}  {"consórcio" if c["cons"] else ""}')
    print(f"{len(carros)} ofertas na página inicial")


if __name__ == "__main__":
    main()
