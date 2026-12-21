# laroia

Site da LARÔ.IA para psiquiatria (psiquiatria.laro.ia.br), com um foco só: relatório escrito à mão, relatório antigo perdido e falta de padrão.

## Páginas

- `index.html`: landing page. Teste na própria página, calculadora de tempo, investimento e dúvidas.
- `diagnostico.html`: formulário do diagnóstico gratuito, que abre o WhatsApp com a mensagem pronta. Aceita `?agente=Nome`.
- `demonstrativo_relatorio.html`: simulação de um relatório, com dados fictícios. Avança ao marcar cada etapa.
- `privacidade.html`: privacidade em linguagem simples. Atualizar se entrar medição de acesso ou mudar o que a IA recebe.
- `assets/medicao.js`: Google Analytics 4. Só funciona com o `GA_ID` preenchido.
- `assets/teste.js`: o teste da home. Regras por palavra-chave, sem IA e sem rede.

## Como é feito

HTML, CSS e JavaScript puros, sem etapa de build. Os tokens ficam em `assets/tokens.css` e os componentes em `assets/style.css`, que usa só os tokens semânticos. A BDO Grotesk (licença OFL) é servida de `assets/fonts/`; a Inter vem do Google Fonts.

O preço aparece em `index.html` no investimento: no texto e no `data-price` (desenvolvimento). Ao mudar, troque nos dois.

## Ver localmente

```
python3 -m http.server 8765
```

Depois abrir http://127.0.0.1:8765/.
