# nutri.joaopapili

Landing page estática, mobile-first, para agendamentos pelo WhatsApp. HTML, CSS e JavaScript sem build ou dependências de produção.

## Prévia local

Na raiz do repositório:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abra http://127.0.0.1:4173. No Firebase, caminhos inexistentes recebem o `404.html` com status 404; o servidor simples do Python usa sua própria página de erro.

## Páginas

- `/`: apresentação curta e seis banners, pensada para quem chega pelo Instagram.
- `/como-funciona/`: etapas, quem é o João e dúvidas.
- `/onde-atendo/`: Barra Bonita (endereço), Jaú e online.

Os links antigos `/#consulta` e `/#duvidas` levam para `/como-funciona/`.

## Identidade

- **Logo:** `images/logo.svg` (fundo claro) e `images/logo-clara.svg` (fundo escuro).
- **Cores:** marinho `#082e49`, azul `#0066a4`, azul vivo `#0ea1e9`, claro `#f3f4f5`.
- **Fontes:** Kanit (títulos) e Poppins (textos), pesos 300 e 500, hospedadas em `fonts/` com as licenças.

## Publicação e domínio

Cada push em `main` publica no site `nutrijoaopapili-site` do Firebase, que atende em https://nutrijoaopapili.com.br. O `www` e o antigo `dagonutri.web.app` redirecionam para lá.

## Cliques de WhatsApp

Os links abrem a conversa com mensagem preenchida e funcionam sem JavaScript. Cada posição tem um `data-whatsapp`. O script emite o evento `whatsapp_click` no `window`, com `detail.placement`, `modality` e `intent`, e envia ao `dataLayer` se ele existir. Nenhum analytics é carregado.
