/* Mulher grávida desenhada em SVG.
   Gravida.set(b) redesenha a barriga: b vai de 0 (barriga reta) a 1 (fim da gestação).
   A curva da barriga, a mão apoiada, o brilho e o coraçãozinho acompanham o valor. */
(function () {
  'use strict';
  var svg = document.getElementById('gravida');
  if (!svg) return;

  var PELE = '#f1c6a8', PELE2 = '#e6b391', CABELO = '#5b3a2e';

  svg.innerHTML =
    '<defs>' +
      '<linearGradient id="g-vest" x1="0" x2="1">' +
        '<stop offset="0" stop-color="#b4a0da"/><stop offset=".6" stop-color="#cfc0ec"/><stop offset="1" stop-color="#c0aee4"/>' +
      '</linearGradient>' +
      '<radialGradient id="g-luz" cx=".38" cy=".35" r=".65">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
      '</radialGradient>' +
    '</defs>' +
    '<ellipse id="g-sombra" cx="148" cy="607" rx="80" ry="9" fill="#3d2c3e" opacity=".12"/>' +
    '<g class="g-corpo">' +
      /* pernas e sapatos */
      '<rect x="121" y="546" width="15" height="56" rx="7" fill="' + PELE2 + '"/>' +
      '<rect x="150" y="546" width="15" height="56" rx="7" fill="' + PELE + '"/>' +
      '<ellipse cx="134" cy="604" rx="15" ry="6" fill="#86574a"/>' +
      '<ellipse cx="164" cy="604" rx="15" ry="6" fill="#9b6b56"/>' +
      /* cabelo comprido atrás */
      '<path d="M124,62 C94,98 98,178 110,216 L138,206 C130,160 128,112 142,84 Z" fill="' + CABELO + '"/>' +
      /* pescoço */
      '<rect x="141" y="98" width="21" height="48" rx="8" fill="' + PELE2 + '"/>' +
      /* vestido (a barriga faz parte dele) */
      '<path id="g-vestido" fill="url(#g-vest)"/>' +
      '<ellipse id="g-luz" fill="url(#g-luz)"/>' +
      /* faixa sob o busto, com laço nas costas */
      '<path class="g-faixa" d="M113,222 Q146,231 178,228" fill="none" stroke-width="7" stroke-linecap="round"/>' +
      '<g class="g-laco" transform="translate(112 223)">' +
        '<ellipse cx="-9" cy="-5" rx="10" ry="6" transform="rotate(-25 -9 -5)"/>' +
        '<ellipse cx="-9" cy="6" rx="10" ry="6" transform="rotate(25 -9 6)"/>' +
        '<path d="M-2,2 L-10,30 L-4,28 L2,4 Z M0,2 L2,32 L7,29 L3,3 Z"/>' +
        '<circle r="4.5"/>' +
      '</g>' +
      /* coraçãozinho na barriga */
      '<g id="g-cor"><g class="g-pulso"><path class="g-coracao" d="M0,-3 C-5,-11 -15,-6 -12,2 L0,12 L12,2 C15,-6 5,-11 0,-3Z"/></g></g>' +
      /* braço da frente com a mão na barriga */
      '<path id="g-braco" fill="none" stroke="' + PELE + '" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g id="g-mao"><ellipse rx="11" ry="8" fill="' + PELE + '"/><path d="M-2,-6 Q4,-2 9,-6" stroke="' + PELE2 + '" stroke-width="1.6" fill="none"/></g>' +
      '<ellipse cx="150" cy="163" rx="17" ry="22" fill="#c6b5e7"/>' +
      /* cabeça */
      '<circle cx="153" cy="78" r="33" fill="' + PELE + '"/>' +
      '<circle cx="185" cy="84" r="5" fill="' + PELE + '"/>' +
      '<ellipse cx="144" cy="84" rx="6" ry="8" fill="' + PELE2 + '"/>' +
      '<circle cx="144" cy="95" r="2.6" fill="#e9b949"/>' +
      '<path d="M120,92 C108,44 150,28 178,45 C189,52 191,62 189,69 C173,56 152,58 142,68 C136,76 130,88 127,102 Z" fill="' + CABELO + '"/>' +
      '<circle cx="126" cy="50" r="15" fill="' + CABELO + '"/>' +
      '<path class="g-olho" d="M166,76 Q171,81 176,76" stroke="#4a2f26" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="170" cy="92" r="7" fill="#f29a9a" opacity=".45"/>' +
      '<path d="M174,99 Q178,102 182,98" stroke="#a5524a" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '</g>';

  var vestido = svg.querySelector('#g-vestido');
  var luz = svg.querySelector('#g-luz');
  var braco = svg.querySelector('#g-braco');
  var mao = svg.querySelector('#g-mao');
  var cor = svg.querySelector('#g-cor');
  var sombra = svg.querySelector('#g-sombra');

  function r(n) { return Math.round(n * 10) / 10; }

  function set(b) {
    b = Math.max(0, Math.min(1, b));
    var E = 8 + 84 * b;            // quanto a barriga avança para a frente
    var arco = 6 * b;              // as costas arqueiam um pouco
    var x0 = 176, xt = x0 + E, yt = 305 + 4 * b;

    vestido.setAttribute('d',
      'M122,140 C140,134 160,134 172,142 C184,160 190,190 184,212 C181,222 177,228 176,232 ' +
      'C' + r(x0 + .55 * E) + ',232 ' + r(xt) + ',262 ' + r(xt) + ',' + r(yt) + ' ' +
      'C' + r(xt) + ',' + r(yt + 46) + ' ' + r(x0 + .45 * E) + ',376 172,378 ' +
      'C180,440 196,510 206,560 Q150,572 92,560 ' +
      'C100,500 ' + r(108 - arco * .5) + ',420 ' + r(112 - arco * .3) + ',360 ' +
      'C' + r(116 + arco) + ',300 ' + r(110 + arco * .6) + ',220 112,180 C113,160 116,146 122,140 Z');

    // mão apoiada no alto da barriga (ponto da curva em t = 0,6)
    var hx = x0 + .8 * E - 6, hy = 262;
    braco.setAttribute('d', 'M150,152 C142,190 140,226 150,256 L' + r(hx - 7) + ',' + hy);
    mao.setAttribute('transform', 'translate(' + r(hx) + ' ' + hy + ') rotate(-18)');

    luz.setAttribute('cx', r(x0 + .55 * E));
    luz.setAttribute('cy', 300);
    luz.setAttribute('rx', r(6 + .32 * E));
    luz.setAttribute('ry', r(20 + 34 * b));
    luz.setAttribute('opacity', r(b));

    var s = .45 + .75 * b;
    cor.setAttribute('transform', 'translate(' + r(x0 + .45 * E) + ' 312) scale(' + r(s * 100) / 100 + ')');
    cor.setAttribute('opacity', Math.max(0, Math.min(1, (b - .15) / .35)).toFixed(2));

    sombra.setAttribute('rx', r(78 + 18 * b));
  }

  set(0);
  window.Gravida = { set: set };
})();
