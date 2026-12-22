/* Chá Revelação: rolagem, palpite, relógio da festa, contagem regressiva, bolo e confete. */
(function () {
  'use strict';

  /* ================= CONFIGURAÇÃO ================= */
  // 'menina' ou 'menino'. Para testar o outro sem mexer aqui: index.html?bebe=menino
  var REVELACAO = 'menina';
  var NOMES = { menina: 'Catarina', menino: 'Theo' };
  var EVENTO = new Date('2027-03-13T16:00:00-03:00');
  var WHATSAPP = '5511999999999'; // DDI + DDD + número, só dígitos
  /* ================================================ */

  var param = new URLSearchParams(location.search).get('bebe');
  if (param === 'menina' || param === 'menino') REVELACAO = param;

  var TEXTOS = {
    menina: { titulo: 'Menina!', pre: 'Ana e Rafael vão ter uma', boas: 'Bem-vinda', cores: ['#f48fb1', '#f8bbd0', '#e86a98', '#ffffff', '#e9b949'] },
    menino: { titulo: 'Menino!', pre: 'Ana e Rafael vão ter um', boas: 'Bem-vindo', cores: ['#7cc4ea', '#b9e0f5', '#3f95c8', '#ffffff', '#e9b949'] }
  };

  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var esperar = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };

  /* ---------- Topo muda ao rolar ---------- */
  var topo = $('.topo');

  /* ---------- A espera: semanas e barriga ---------- */
  var espera = $('#espera');
  var semanaN = $('.semana-n');
  var barra = $('.barra span');
  var figura = $('.figura');
  // cada etapa fica centralizada em 0, 1/4, 2/4, 3/4 e 1 do progresso
  var MARCOS = [6, 12, 20, 28, 38];

  function semanasDe(p) {
    var i = Math.min(MARCOS.length - 2, Math.floor(p * (MARCOS.length - 1)));
    var f = p * (MARCOS.length - 1) - i;
    return MARCOS[i] + (MARCOS[i + 1] - MARCOS[i]) * f;
  }
  function suave(t) { return t * t * (3 - 2 * t); }

  function progressoEspera() {
    var r = espera.getBoundingClientRect();
    var total = r.height - window.innerHeight;
    return total > 0 ? clamp(-r.top / total, 0, 1) : 0;
  }

  var atual = progressoEspera();
  var ultimaSemana = -1;

  /* ---------- Balões em parallax ---------- */
  var baloes = $$('.balao').map(function (el) {
    return { el: el, vel: parseFloat(el.dataset.vel) || .2, y: parseFloat(el.style.getPropertyValue('--y')) / 100 };
  });
  var ultimoScroll = -1;

  function quadro() {
    var alvo = progressoEspera();
    atual += (alvo - atual) * (reduzir ? 1 : .12);
    if (Math.abs(alvo - atual) < .0004) atual = alvo;

    var sem = semanasDe(atual);
    if (window.Gravida) Gravida.set(suave((sem - 6) / 32));
    var semInt = Math.round(sem);
    if (semInt !== ultimaSemana) { semanaN.textContent = semInt; ultimaSemana = semInt; }
    barra.style.transform = 'scaleX(' + (sem / 40).toFixed(3) + ')';

    var sy = window.scrollY;
    if (sy !== ultimoScroll) {
      ultimoScroll = sy;
      topo.classList.toggle('rolou', sy > 20);
      if (!reduzir) {
        var H = window.innerHeight + 240;
        baloes.forEach(function (b) {
          var y = ((b.y * H - sy * b.vel) % H + H) % H - 120;
          b.el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
        });
      }
    }
    requestAnimationFrame(quadro);
  }
  if (reduzir) baloes.forEach(function (b) { b.el.style.transform = 'translate3d(0,' + (b.y * window.innerHeight - 60) + 'px,0)'; });
  requestAnimationFrame(quadro);

  // etapas aparecem ao entrar na tela
  var ioEtapa = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('ativa', e.isIntersecting); });
  }, { threshold: .45 });
  $$('.etapa').forEach(function (el) { ioEtapa.observe(el); });

  // inclinação 3D da figura acompanhando o mouse
  if (!reduzir && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', function (ev) {
      var x = ev.clientX / window.innerWidth - .5, y = ev.clientY / window.innerHeight - .5;
      figura.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
      figura.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
      boloBtn.style.setProperty('--ry', (x * 18).toFixed(2) + 'deg');
      boloBtn.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    }, { passive: true });
  }

  /* ---------- Palpite ---------- */
  var CHAVE = 'cha-revelacao-palpite';
  var palpite = null;
  try { palpite = localStorage.getItem(CHAVE); } catch (e) {}
  var votoMsg = $('.voto-msg');

  function marcarVoto() {
    $$('.voto').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.voto === palpite)); });
    votoMsg.textContent = palpite ? 'Seu palpite: ' + (palpite === 'menina' ? 'menina' : 'menino') + '. Lá no fim a gente descobre se você acertou.' : '';
  }
  $$('.voto').forEach(function (b) {
    b.addEventListener('click', function () {
      palpite = b.dataset.voto;
      try { localStorage.setItem(CHAVE, palpite); } catch (e) {}
      marcarVoto();
      var r = b.getBoundingClientRect();
      Confete.estouro(r.left + r.width / 2, r.top + r.height / 2, 26, palpite === 'menina' ? TEXTOS.menina.cores : TEXTOS.menino.cores, 7);
    });
  });
  marcarVoto();

  /* ---------- Relógio até a festa ---------- */
  var rel = { d: $('[data-r="d"]'), h: $('[data-r="h"]'), m: $('[data-r="m"]'), s: $('[data-r="s"]') };
  function relogio() {
    var ms = Math.max(0, EVENTO - Date.now());
    var s = Math.floor(ms / 1000);
    rel.d.textContent = Math.floor(s / 86400);
    rel.h.textContent = String(Math.floor(s / 3600) % 24).padStart(2, '0');
    rel.m.textContent = String(Math.floor(s / 60) % 60).padStart(2, '0');
    rel.s.textContent = String(s % 60).padStart(2, '0');
  }
  relogio();
  setInterval(relogio, 1000);

  $('#confirmar').href = 'https://wa.me/' + WHATSAPP + '?text=' +
    encodeURIComponent('Oi, Ana e Rafael! Confirmo minha presença no chá revelação. 💛');

  /* ---------- Contagem regressiva + bolo ---------- */
  var secRev = $('#revelacao');
  var contagem = $('.contagem');
  var num = $('.num', contagem);
  var revInicio = $('.rev-inicio');
  var boloArea = $('.bolo-area');
  var boloBtn = $('.bolo-btn');
  var bolo = $('#bolo');
  var resultado = $('.resultado');
  var iniciou = false, cortado = false;

  async function iniciarContagem() {
    iniciou = true;
    await esperar(600);
    revInicio.classList.add('sai');
    contagem.classList.add('on');
    for (var n = 3; n >= 1; n--) {
      num.textContent = n;
      contagem.classList.remove('tic');
      void contagem.offsetWidth; // reinicia a animação
      contagem.classList.add('tic');
      await esperar(1000);
    }
    contagem.classList.remove('on', 'tic');
    num.textContent = '';
    revInicio.hidden = true;
    boloArea.hidden = false;
    requestAnimationFrame(function () { boloArea.classList.add('on'); });
  }

  new IntersectionObserver(function (es) {
    if (es[0].isIntersecting && !iniciou) iniciarContagem();
  }, { threshold: .55 }).observe(secRev);

  boloBtn.addEventListener('click', async function () {
    if (cortado) return;
    cortado = true;
    var t = TEXTOS[REVELACAO];
    boloBtn.setAttribute('aria-disabled', 'true');
    $('.dica').textContent = 'Assoprando as velinhas…';
    bolo.classList.add('apagou');
    await esperar(700);
    document.documentElement.style.setProperty('--miolo', t.cores[0]);
    bolo.classList.add('cortado');
    $('.dica').textContent = '';
    await esperar(650);

    document.body.dataset.revelado = REVELACAO;
    var r = bolo.getBoundingClientRect();
    Confete.estouro(r.left + r.width / 2, r.top + r.height * .5, reduzir ? 40 : 170, t.cores, 15);
    if (!reduzir) Confete.chuva(3200, t.cores);

    $('.res-pre').textContent = t.pre;
    $('.res-titulo').textContent = t.titulo;
    $('.res-nome').textContent = t.boas + ', ' + NOMES[REVELACAO];
    $('.res-acerto').textContent = !palpite ? '' :
      palpite === REVELACAO ? 'Você acertou o palpite! 🎉' : 'Não foi dessa vez no palpite, mas a festa continua!';
    resultado.hidden = false;
    requestAnimationFrame(function () { resultado.classList.add('on'); });
    resultado.setAttribute('tabindex', '-1');
    resultado.focus({ preventScroll: true });
    setTimeout(function () { boloArea.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' }); }, 500);
  });

  $('#de-novo').addEventListener('click', function () {
    cortado = false;
    delete document.body.dataset.revelado;
    resultado.classList.remove('on');
    resultado.hidden = true;
    bolo.classList.remove('apagou', 'cortado');
    boloBtn.removeAttribute('aria-disabled');
    boloArea.classList.remove('on');
    boloArea.hidden = true;
    $('.dica').textContent = 'Toque no bolo para cortar';
    revInicio.hidden = false;
    revInicio.classList.remove('sai');
    iniciarContagem();
  });

  /* ---------- Confete (canvas) ---------- */
  var Confete = (function () {
    var c = $('#confete'), ctx = c.getContext('2d');
    var parts = [], rodando = false, W = 0, H = 0, dpr = 1;

    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    medir();
    window.addEventListener('resize', medir);

    function nova(x, y, vx, vy, cores) {
      return {
        x: x, y: y, vx: vx, vy: vy,
        a: Math.random() * Math.PI * 2, va: (Math.random() - .5) * .3,
        w: 6 + Math.random() * 7, h: 9 + Math.random() * 9,
        osc: Math.random() * 10, forma: Math.random() < .22 ? 'c' : (Math.random() < .12 ? 'h' : 'r'),
        cor: cores[(Math.random() * cores.length) | 0]
      };
    }

    function coracao(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * .3);
      ctx.bezierCurveTo(-s, -s * .4, -s * .4, -s, 0, -s * .35);
      ctx.bezierCurveTo(s * .4, -s, s, -s * .4, 0, s * .3);
      ctx.fill();
    }

    function passo() {
      ctx.clearRect(0, 0, W, H);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.vy += .22; p.vx *= .985; p.vy *= .985;
        p.osc += .1;
        p.x += p.vx + Math.sin(p.osc) * .6; p.y += p.vy; p.a += p.va;
        if (p.y > H + 30) { parts.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.fillStyle = p.cor;
        if (p.forma === 'c') { ctx.beginPath(); ctx.arc(0, 0, p.w * .45, 0, 7); ctx.fill(); }
        else if (p.forma === 'h') coracao(p.w);
        else { ctx.scale(1, Math.cos(p.osc)); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(passo);
      else { rodando = false; ctx.clearRect(0, 0, W, H); }
    }
    function ligar() { if (!rodando) { rodando = true; requestAnimationFrame(passo); } }

    return {
      estouro: function (x, y, n, cores, forca) {
        for (var i = 0; i < n; i++) {
          var ang = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.3;
          var v = forca * (.45 + Math.random() * .7);
          parts.push(nova(x, y, Math.cos(ang) * v, Math.sin(ang) * v, cores));
        }
        ligar();
      },
      chuva: function (dur, cores) {
        var fim = Date.now() + dur;
        (function gota() {
          for (var i = 0; i < 5; i++) parts.push(nova(Math.random() * W, -20, (Math.random() - .5) * 2, Math.random() * 2, cores));
          ligar();
          if (Date.now() < fim) setTimeout(gota, 50);
        })();
      }
    };
  })();
})();
