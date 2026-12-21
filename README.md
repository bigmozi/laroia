# laroia

Site da LARÔ.IA para psiquiatria (psiquiatria.laro.ia.br), com um foco só: relatório escrito à mão, relatório antigo perdido e falta de padrão.

## Páginas

- `index.html`: landing page. Teste na própria página, passo a passo, nuvem dedicada, seis agentes, calculadora de tempo, investimento e dúvidas.
- `diagnostico.html`: formulário do diagnóstico gratuito, que abre o WhatsApp com a mensagem pronta. Aceita `?agente=Nome`.
- `assets/teste.js`: o teste da home. Regras por palavra-chave, sem IA e sem rede.
- `demonstrativo_relatorio.html`: simulação clicável de um relatório, com dados fictícios.

## Como é feito

HTML, CSS e JavaScript puros, sem etapa de build. Os tokens ficam em `assets/tokens.css` e os componentes em `assets/style.css`, que usa só os tokens semânticos. A BDO Grotesk (licença OFL) é servida de `assets/fonts/`; a Inter vem do Google Fonts.

O preço aparece em `index.html` no investimento, no `data-price` (desenvolvimento) e nas dúvidas. Ao mudar, troque nos três.

## Ver localmente

```
python3 -m http.server 8765
```

Depois abrir http://127.0.0.1:8765/.
