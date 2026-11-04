# nutri.joaopapili

Landing page estática, mobile-first, para agendamentos pelo WhatsApp. HTML, CSS e JavaScript sem build ou dependências de produção.

## Prévia local

Na raiz do repositório:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abra http://127.0.0.1:4173. No Firebase, caminhos inexistentes recebem o `404.html` com status 404; o servidor simples do Python usa sua própria página de erro.

## Conteúdo a confirmar com João

Dados reaproveitados do site anterior: nome completo, CRN 93575/P, telefone (14) 99859-2405, cidades, consulta online e etapas do atendimento. Confirmar a atualidade desses dados e a redação em primeira pessoa antes da publicação.

Não foram mantidos números de pacientes, depoimento com perda de peso, escassez de agenda nem promessas de resultado. Formação detalhada, endereços, preços e frequência de retornos não foram adicionados porque não constam de informações confirmadas.

## SEO e publicação

A URL configurada é https://nutrijoaopapili-237d5.web.app/, novo endereço no Firebase Hosting do projeto `dagonutri`. O nome exato `nutrijoaopapili.web.app` está reservado por outro projeto Firebase, então o Firebase sugeriu a alternativa `nutrijoaopapili-237d5.web.app`. Se houver domínio próprio preferencial, atualizar canonical, Open Graph, JSON-LD, robots.txt e sitemap.xml juntos. Os dados estruturados descrevem a pessoa; não inventam endereço ou avaliações.

O workflow publica no Firebase quando há push em `main`: o endereço novo recebe o site, e `dagonutri.web.app` redireciona permanentemente para ele. Após publicar, conferir o status HTTP da página inicial e de uma URL inexistente, compartilhamento e envio do sitemap no Google Search Console. Search Console exige acesso à propriedade.

Fontes Manrope e Newsreader hospedadas localmente, com licenças em `fonts/`. A foto original permanece em `images/profile.jpg`; as versões WebP são usadas na página.

## Cliques de WhatsApp

Os links abrem diretamente a conversa com mensagem preenchida e funcionam sem JavaScript. Cada posição possui `data-whatsapp`. O script emite um evento `whatsapp_click` no `window`, com `detail.placement`, e envia ao `dataLayer` se ele já existir. Nenhum serviço de analytics é carregado e não há armazenamento de cliques: conectar uma ferramenta real é uma etapa posterior. Cliques não equivalem a consultas agendadas.

O botão inferior aparece no celular após o CTA inicial sair da tela. Sem JavaScript, permanecem os links normais de contato.

## Validação desta reformulação

Verificado com Chromium/Playwright nas larguras 320, 360, 390, 768 e 1280 px: CTA inicial na primeira tela, sem rolagem horizontal, comportamento do botão fixo e sete links de WhatsApp com número e mensagens corretos. Também verificados funcionamento sem JavaScript, evento de clique, preferência de movimento reduzido e layout equivalente a zoom de 200%.

axe-core: nenhuma violação automática nos critérios WCAG A/AA avaliados. Isso não substitui teste manual com tecnologias assistivas. Lighthouse mobile local: desempenho 99, acessibilidade 100, boas práticas 100 e SEO 100; LCP 2,1 s, CLS 0,001 e TBT 0 ms. Valores de laboratório, não medições de visitantes reais ou garantia de posicionamento.

JSON-LD, sitemap, favicon, arquivos locais, sintaxe JavaScript e diff também verificados. Os cabeçalhos e o status 404 configurados no Firebase precisam de conferência após a publicação; a prévia Python não simula o Hosting.

Instagram atualizado pelo responsável pelo projeto: https://www.instagram.com/nutri.joaopapili/.
