# Chá Revelação: a barriga que cresce com a rolagem

Site estático (HTML + CSS + JS), sem build e sem bibliotecas. Basta abrir o `index.html` no navegador. Só as fontes vêm da internet (Google Fonts).

## O que tem

- Mulher grávida desenhada em SVG. Conforme a pessoa rola a página, a barriga cresce da semana 6 à 38, a mão acompanha a curva e um coraçãozinho começa a bater
- Contador de semanas e cartões com cada fase (positivo, ultrassom, primeiro chute…)
- Balões em parallax no fundo e leve inclinação 3D da figura e do bolo seguindo o mouse
- Palpite menino ou menina, guardado no navegador. Na revelação o site diz se a pessoa acertou
- Relógio até a festa, data, local e botão de confirmar presença pelo WhatsApp
- No fim, contagem regressiva 3… 2… 1…, o bolo aparece, a pessoa toca, as velinhas apagam, o bolo abre e mostra o recheio na cor do bebê, com chuva de confete
- Depois da revelação, os balões e a faixa do vestido da grávida mudam para a cor do bebê
- Respeita quem configurou o sistema para reduzir animações

## Menina ou menino

No começo de `assets/js/main.js`:

```js
var REVELACAO = 'menina'; // ou 'menino'
var NOMES = { menina: 'Catarina', menino: 'Theo' };
```

Para mostrar a outra versão sem mudar o código (útil no portfólio), abra `index.html?bebe=menino`.

## Antes de publicar para um cliente

1. Nomes do casal no `index.html` (título, topo, textos) e em `TEXTOS` no `main.js`
2. `EVENTO` (data e hora da festa) e `WHATSAPP` no começo do `main.js`
3. Data, local e "o que levar" na seção `#dia` do `index.html`
4. Apagar a linha `noindex` no topo do `index.html` para o site aparecer no Google

## Como mudar a animação

- As fases ficam nos `<article class="etapa">` do `index.html`. As semanas de cada uma estão em `MARCOS` no `main.js` (uma por etapa, na mesma ordem)
- O desenho da grávida está em `assets/js/gravida.js`. `Gravida.set(b)` recebe de 0 (barriga reta) a 1 (fim da gestação)
- Cores do vestido: o gradiente `g-vest` no `gravida.js`. Cores do site: variáveis no topo do `style.css`
