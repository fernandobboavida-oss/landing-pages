# Landing pages — House Iguaçu Car

Páginas de cada carro que recebem o clique dos anúncios do Meta, publicadas em https://www.housecar.com.br/

- Uma pasta por carro: `durango-2013/` → https://www.housecar.com.br/durango-2013/
- `assets/rastreio.js`: pixel do Meta, Microsoft Clarity e aviso de cookies (os IDs ficam no topo do arquivo).
- `privacidade/`: política de privacidade.
- Link do anúncio: `https://www.housecar.com.br/<carro>/?utm_source=meta` (a mensagem do WhatsApp chega como "Olá! Vi o anúncio do <carro> ... #M"; pelo link do atendimento, "Olá! Vi a página do <carro> ... #A").

Mantido pelo Claude a pedido do Fernando. Gestão das páginas: painel "Landing pages" no claude.ai.

## Atualizar arquivos comuns
Sempre que mudar algo em `assets/` (rastreio.js, autoplay.js, galeria.js, landing.css), troque o `?v=` nos links das páginas,
senão o celular do cliente pode usar a cópia antiga por até 10 minutos.

## Padrão obrigatório para cada nova landing page

Usado pela rotina diária do vendaIA e pelo painel "Landing pages" (aba Métricas). Não mudar sem atualizar os dois.

1. Pasta e endereço: `www.housecar.com.br/<carro-ano>/` (minúsculas, sem acento, hífen). Ex.: `durango-2013`.
2. `data-carro` no `<body>` com o nome curto do carro, **igual ao campo `carro` da lista de páginas do painel** (ex.: `Durango 2013`).
3. Mensagem do WhatsApp sempre no formato `Vi a página do <carro> e quero ... (ref <origem>)`. A origem vem de `utm_source` (ou `ref`/hash).
4. Dois links por página: `?utm_source=meta` só no anúncio (pixel mede); `?utm_source=atendimento` para a equipe enviar ao cliente (pixel desligado; Clarity marca a origem).
5. Rastreio: `/assets/rastreio.js` (pixel 2720605281597909 da conta HOUSE CAR + Clarity zr02mahrst), `/assets/autoplay.js` (vídeo de apresentação começa sozinho; toque no vídeo liga o som), `/assets/galeria.js` (foto em tela cheia ao tocar) e `/assets/landing.css` (responsivo). Sempre com `?v=<hash>`.
6. Laudo cautelar não vai nas páginas para cliente final (decisão do Fernando, 28/12/2026). O laudo fica só no site Boa Vida Repasses.
7. No Meta: campanha da landing page com `[LP]` no nome; anúncio direto ao WhatsApp com o nome do carro no nome do anúncio.
8. Depois de publicar: incluir a página na lista do painel (dataset `paginas`) com o mesmo nome de carro.

## Botão no site da loja (houseiguacucar.com.br)
- Auto Certo → Meu Site → Avançado → Scripts → "Botão landing page" (corpo, todas as páginas).
- Para cada página nova, acrescentar no objeto `LP` a linha `"<código do veículo no Auto Certo>":"<pasta>"`.
- O link usa `?utm_source=atendimento` (decisão do Fernando): pixel desligado e mensagem "(ref atendimento)".
- Clarity do site da loja: projeto "Site House Car" (zr42wiiiza), separado do projeto das landing pages.

## Padrão de vídeos (desde 14/12/2026)
Toda página tem dois vídeos de carro: `externo.mp4` (por fora) e `interno.mp4` (por dentro), com capas `externo-capa.jpg` ("VEJA POR FORA") e `interno-capa.jpg` ("VEJA POR DENTRO") nas cores da loja, além do vídeo de apresentação com legenda.

## Gerador de páginas (desde 14/12/2026)
`python3 ferramentas/gerar.py <pasta>` monta a página a partir do modelo `ferramentas/modelo.txt` (a antiga página do City 2015, que saiu do ar) e dos dados em `ferramentas/carros.json`. Vídeos e FIPE são opcionais: o bloco sai quando o dado falta. Sem vídeo de apresentação, o topo mostra a primeira foto (`.foto-hero`).

### Carro vendido
Em `carros.json`, `"vendido": true` troca o preço por "Vendido" (com aviso e botão "Ver outros carros pelo WhatsApp") e marca a página como `noindex`. Ao vender: marcar aqui, gerar a página, pausar o anúncio do carro no Meta e atualizar o painel no mesmo dia.

## Página inicial (estoque)

`python3 ferramentas/gerar_home.py` monta o `index.html` com um card por landing page, lendo nome, versão, preço, ano, km e câmbio da própria LP (modelo em `ferramentas/home_modelo.txt`). Mudou preço, criou LP nova ou um carro foi vendido (pasta apagada): rode de novo. Consórcio aparece como "Entrada + parcelas". A origem da visita (`?utm_source=`) segue para a LP do carro. Endereço que não existe mais cai no estoque (`404.html`).

## Páginas feitas à mão

- `durango-2013/` e `lancha-cimitarra-270/` (cota náutica, WhatsApp do Fernando) não saem do gerador. A vitrine lê a linha do card da tag `<meta name="estoque-linha">` e a foto de `card.jpg`, quando existem.
- Fotos e vídeos levam `?v=` (código da versão dos arquivos), gerado pelo `gerar.py` e pelo `gerar_home.py`: trocou foto, rode de novo para o navegador não mostrar a antiga. Nas páginas feitas à mão (durango, lancha) o código foi posto à mão.
