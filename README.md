# nutri.joaopapili

Landing page estática, mobile-first, para agendamentos pelo WhatsApp. HTML, CSS e JavaScript sem build ou dependências de produção.

## Prévia local

Na raiz do repositório:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abra http://127.0.0.1:4173. No Firebase, caminhos inexistentes recebem o `404.html` com status 404; o servidor simples do Python usa sua própria página de erro.

## Identidade

- **Logo:** "João Papili" em Winky Sans, com "Nutricionista" embaixo. O favicon é um "JP".
- **Cores:** rio `#1b3a70`, fundo do rio `#17284f`, correnteza `#2b5090`, céu `#9dbfe3`, pêssego `#f4b683`, claro `#edf2f8`.
- **Fonte:** Winky Sans, hospedada em `fonts/` com a licença.
- **Movimento:** a abertura é só CSS. Os cartões, a curva e o nome atrás da foto seguem a rolagem em `script.js`. Sem JavaScript, ou com animações desativadas no aparelho, tudo aparece parado.

## Publicação e domínio

Cada push em `main` publica no site `nutrijoaopapili-site` do Firebase (https://nutrijoaopapili-site.web.app), que vai receber o domínio `nutrijoaopapili.com.br`. O endereço antigo, `nutrijoaopapili-237d5`, e o `dagonutri` não são alterados pelo workflow: depois que o domínio funcionar, os dois devem virar redirecionamento 301.

## Cliques de WhatsApp

Os links abrem a conversa com mensagem preenchida e funcionam sem JavaScript. Cada posição tem um `data-whatsapp`. O script emite o evento `whatsapp_click` no `window`, com `detail.placement`, e envia ao `dataLayer` se ele existir. Nenhum analytics é carregado.
