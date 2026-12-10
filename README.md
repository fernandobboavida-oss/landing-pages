# Landing pages — House Iguaçu Car

Páginas de cada carro que recebem o clique dos anúncios do Meta, publicadas em https://www.housecar.com.br/

- Uma pasta por carro: `durango-2013/` → https://www.housecar.com.br/durango-2013/
- `assets/rastreio.js`: pixel do Meta, Microsoft Clarity e aviso de cookies (os IDs ficam no topo do arquivo).
- `privacidade/`: política de privacidade.
- Link do anúncio: `https://www.housecar.com.br/<carro>/?utm_source=meta` (a mensagem do WhatsApp chega com "(ref meta)").

Mantido pelo Claude a pedido do Fernando. Gestão das páginas: painel "Landing pages" no claude.ai.

## Atualizar arquivos comuns
Sempre que mudar algo em `assets/` (rastreio.js, autoplay.js, landing.css), troque o `?v=` nos links das páginas,
senão o celular do cliente pode usar a cópia antiga por até 10 minutos.
