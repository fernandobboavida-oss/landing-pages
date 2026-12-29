#!/usr/bin/env python3
"""Gera a landing page de um carro a partir do modelo (ferramentas/modelo.txt, cópia da antiga página do City 2015)
e dos dados em ferramentas/carros.json.

Uso: python3 ferramentas/gerar.py <pasta> [<pasta> ...]

Blocos opcionais (saem da página quando faltam):
- apresentacao: sem o vídeo de apresentação, o topo mostra a 1ª foto.
- videos: sem externo/interno, a seção de vídeos sai.
- fipe: sem FIPE conferida, a linha da FIPE sai.
"""
import json, re, sys, os, html

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELO = os.path.join(RAIZ, "ferramentas", "modelo.txt")
ESC = html.escape


def brl(v, cent=False):
    s = f"{v:,.2f}" if cent else f"{v:,.0f}"
    return "R$ " + s.replace(",", "X").replace(".", ",").replace("X", ".")


def troca(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80])
    return s.replace(a, b)


def entre(s, ini, fim, novo, incl_fim=True):
    i = s.index(ini)
    j = s.index(fim, i) + (len(fim) if incl_fim else 0)
    return s[:i] + novo + s[j:]


def gerar(p, c):
    s = open(MODELO, encoding="utf-8").read()
    nome, marca = c["nome"], c["marca"]
    km = f'{c["km"]:,}'.replace(",", ".")
    # cabeçalho
    s = re.sub(r"<title>.*?</title>", f"<title>{ESC(marca.title())} {ESC(nome)} | House Iguaçu Car</title>", s)
    s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + ESC(c["descricao"]), s)
    s = s.replace("https://www.housecar.com.br/city-2015/", f"https://www.housecar.com.br/{p}/")
    s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + f"{ESC(marca.title())} {ESC(nome)} | House Iguaçu Car", s)
    s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + ESC(c["og"]), s)
    s = troca(s, 'data-carro="City 2015"', f'data-carro="{ESC(nome)}"')
    s = troca(s, '<div class="marca">HONDA</div>', f'<div class="marca">{ESC(marca)}</div>', 2)
    s = troca(s, '<div class="nome">City 2015</div>', f'<div class="nome">{ESC(nome)}</div>')
    s = troca(s, '<h1>City 2015</h1>', f'<h1>{ESC(nome)}</h1>')
    spec = [c["ano"], f"{km} km", c["cambio"].lower(), c["combustivel"].lower()] + ([c["cor"].lower()] if c.get("cor") else [])
    s = troca(s, "2015/2015 · 180.642 km · automático CVT · flex e GNV · preto fosco", ESC(" · ".join(spec).replace("gnv", "GNV").replace("cvt", "CVT")))
    fipe = (f'<div class="fipe">Tabela FIPE {c["fipe_mes"]}: <b>{brl(c["fipe"], True)}</b></div>' if c.get("fipe") else "")
    s = troca(s, '<div class="precoBox"><div class="preco">R$ 57.900</div><div class="fipe">Tabela FIPE dezembro 2026: <b>R$ 64.748,00</b></div></div>',
              f'<div class="precoBox"><div class="preco">{brl(c["preco"])}</div>{fipe}</div>', 2)
    selos = "".join(f"<span>{ESC(x)}</span>" for x in c["selos"])
    s = troca(s, '<div class="selos"><span>GNV no documento</span><span>Sem passagem por leilão</span></div>',
              f'<div class="selos">{selos}</div>' if selos else "", 2)
    s = troca(s, "EX 1.5 16V · flex e GNV · automático CVT · 4 portas", ESC(c["versao_linha"]))
    s = troca(s, "<span>2015/2015</span>", f'<span>{c["ano"]}</span>')
    s = troca(s, "<span>180.642</span>", f"<span>{km}</span>")
    s = troca(s, "<b>Câmbio</b><span>Automático CVT</span>", f'<b>Câmbio</b><span>{ESC(c["cambio"])}</span>')
    s = troca(s, "<span>Flex e GNV</span>", f'<span>{ESC(c["combustivel"])}</span>')
    if c.get("cor"):
        s = troca(s, "<span>Preto fosco</span>", f'<span>{ESC(c["cor"])}</span>')
    else:
        s = troca(s, "\n        <div><b>Cor</b><span>Preto fosco</span></div>", "")
    if c.get("portas"):
        s = troca(s, "<b>Portas</b><span>4</span>", f'<b>Portas</b><span>{c["portas"]}</span>')
    else:
        s = troca(s, "\n        <div><b>Portas</b><span>4</span></div>", "")
    # apresentação
    if not c.get("apresentacao"):
        s = entre(s, '<div class="vbox">', '<p class="vcap">Apresentação do carro, gravada na loja.</p>\n    </div>',
                  f'<div class="vbox">\n      <div class="foto-hero"><img src="site1.jpg" alt="{ESC(nome)}, foto principal" width="1280" height="960" fetchpriority="high"></div>\n    </div>')
    s = troca(s, 'aria-label="Fotos do City 2015"', f'aria-label="Fotos do {ESC(nome)}"')
    # vídeos
    if not c.get("videos"):
        s = entre(s, '<section class="band" style="padding-top:0">\n  <div class="wrap">\n    <h2>Veja o carro em vídeo</h2>', "</section>\n\n", "")
    else:
        s = s.replace("Vídeo do City 2015", f"Vídeo do {ESC(nome)}")
    # destaques
    dest = "".join(f"\n      <div>{ESC(a)}<small>{ESC(b)}</small></div>" for a, b in c["destaques"])
    s = entre(s, '<div class="dest">', "</div>\n    <details", f'<div class="dest">{dest}\n    ', incl_fim=False)
    if not c.get("opcionais"):
        s = troca(s, '\n    <details class="ops-det"><summary id="ops-sum">Ver todos os opcionais</summary><div class="ops" id="ops"></div></details>', "")
    # laudo cautelar: não vai na página do cliente final (regra do Fernando, 28/12/2026); fica só no Boa Vida Repasses
    # avaliações
    figs = "".join(f'      <figure class="card"><blockquote>“{ESC(t)}”</blockquote><figcaption>{ESC(a)} · Avaliação no Google</figcaption></figure>\n' for a, t in c["avaliacoes"])
    i = s.index('<div class="aval">') + len('<div class="aval">\n')
    j = s.index('    </div>\n    <a class="btn sm ghost"', i)
    s = s[:i] + figs + s[j:]
    s = troca(s, "Venha ver o City 2015 pessoalmente", f"Venha ver o {ESC(nome)} pessoalmente")
    s = troca(s, "<b>City 2015</b><span>R$ 57.900</span>", f'<b>{ESC(nome)}</b><span>{brl(c["preco"])}</span>')
    # script
    n_fotos = c["fotos"]
    s = troca(s, 'const CARRO={nome:"City 2015",fotos:10};', f"const CARRO={{nome:{json.dumps(nome, ensure_ascii=False)},fotos:{n_fotos}}};")
    a = s.index("const ops=["); b = s.index('document.getElementById("ops-sum")')
    ops = c.get("opcionais") or []
    s = s[:a] + "const ops=" + json.dumps(ops, ensure_ascii=False) + ";\n" + s[b:]
    if c.get("opcionais_parcial"):
        s = troca(s, 'document.getElementById("ops-sum").textContent="Ver todos os "+ops.reduce((n,[,l])=>n+l.length,0)+" opcionais";',
                  'document.getElementById("ops-sum").textContent="Ver os principais opcionais";')
    if not ops:
        s = troca(s, 'document.getElementById("ops-sum").textContent="Ver todos os "+ops.reduce((n,[,l])=>n+l.length,0)+" opcionais";\n', "")
        s = re.sub(r'document\.getElementById\("ops"\)\.innerHTML=.*\n', "", s)
    s = troca(s, "Este City está com o IPVA pago e licenciado. " , (ESC_JS(c["doc"]) + " ") if c.get("doc") else "")
    if c.get("faq_extra"):
        extra = "".join(json.dumps(x, ensure_ascii=False) + ",\n" for x in c["faq_extra"])
        s = troca(s, '["A documentação está em dia?"', extra + '["A documentação está em dia?"')
        sufs = "".join(f",{k}:{json.dumps(v, ensure_ascii=False)}" for k, v in c.get("suf_extra", {}).items())
        s = troca(s, 'doc:"e tenho uma dúvida sobre a documentação"}', 'doc:"e tenho uma dúvida sobre a documentação"' + sufs + "}")
    s = troca(s, 'alt="City 2015, foto ${i+1}"', f'alt="{ESC(nome)}, foto ${{i+1}}"')
    if c.get("garantia_faq"):
        a = s.index('["O carro tem garantia?","') + len('["O carro tem garantia?","')
        b = s.index('","garantia"', a)
        s = s[:a] + ESC_JS(c["garantia_faq"]) + s[b:]
    if c.get("consorcio"):
        nota = '<div class="fipe">' + ESC(c.get("nota_preco") or "Valor para assumir o consórcio. O comprador também assume as parcelas que faltam.") + '</div>'
        s = s.replace(f'<div class="preco">{brl(c["preco"])}</div></div>', f'<div class="preco">{brl(c["preco"])}</div>{nota}</div>')
        s = entre(s, '<section class="band" style="padding-top:0">\n  <div class="wrap">\n    <h2>Como você quer comprar?</h2>', "</section>\n", "")
    if c.get("tipo") == "moto":
        for a, b in [("O que o carro tem", "O que a moto tem"), ("O carro ainda está disponível?", "A moto ainda está disponível?"),
                     ("O carro tem garantia?", "A moto tem garantia?"), ("Nossos carros são vendidos", "Nossos veículos são vendidos"),
                     ("Não vendemos carro com", "Não vendemos veículo com")]:
            s = s.replace(a, b)
    if c.get("vendido"):
        aviso = '<div class="preco">Vendido</div><div class="fipe">' + ESC(c.get("nota_vendido") or "Este veículo já foi vendido. Fale com a gente pelo WhatsApp para ver os outros carros disponíveis.") + '</div>'
        s = re.sub(r'<div class="precoBox"><div class="preco">.*?</div>(<div class="fipe">.*?</div>)?</div>', '<div class="precoBox">' + aviso.replace('\\', '\\\\') + '</div>', s)
        s = s.replace("Quero saber mais pelo WhatsApp", "Ver outros carros pelo WhatsApp")
        s = s.replace(f'<span>{brl(c["preco"])}</span>', "<span>Vendido</span>")
        s = s.replace("<head>", '<head>\n<meta name="robots" content="noindex">', 1)
    if c.get("fonte"):  # carro que ainda não está anunciado no site da loja
        s = s.replace("Informações do veículo conforme anúncio publicado em houseiguacucar.com.br", c["fonte"])
    # o modelo foi feito a partir de um City: confere que nada do exemplo sobrou (num City de verdade, o nome pode aparecer)
    assert ("City" in c["nome"] or "City" not in s) and "57.900" not in s and (c.get("fipe") == 64748 or "64.748" not in s), [l for l in s.split("\n") if "City" in l][:3]
    # cache: a cada troca de foto ou vídeo o endereço muda (?v=...), para o navegador não mostrar o arquivo antigo
    import hashlib, glob
    pasta = os.path.join(RAIZ, p)
    h = hashlib.md5()
    for f in sorted(glob.glob(os.path.join(pasta, "*.jpg")) + glob.glob(os.path.join(pasta, "*.mp4"))):
        h.update(os.path.basename(f).encode()); h.update(str(os.path.getsize(f)).encode()); h.update(open(f, "rb").read(65536))
    v = h.hexdigest()[:8]
    s = s.replace('src="site${i+1}.jpg"', 'src="site${i+1}.jpg?v=' + v + '"')
    s = re.sub(r'((?:src|poster|href)="(?:site\d+|apresentacao|apresentacao-capa|externo|externo-capa|interno|interno-capa)\.(?:jpg|mp4))"', r'\1?v=' + v + '"', s)
    open(os.path.join(RAIZ, p, "index.html"), "w", encoding="utf-8").write(s)


def ESC_JS(t):
    return t.replace("\\", "\\\\").replace('"', '\\"')


if __name__ == "__main__":
    dados = json.load(open(os.path.join(RAIZ, "ferramentas", "carros.json"), encoding="utf-8"))
    for p in sys.argv[1:]:
        gerar(p, dados[p]); print("ok", p)
