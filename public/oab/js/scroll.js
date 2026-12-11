// Cognix: camada de rolagem (barra de progresso, entradas, parallax, navegação por seções)
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;

  // ---------- 1) Barra de progresso ----------
  var bar = document.createElement('div');
  bar.className = 'cx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // ---------- 2) Navegação lateral por seções ----------
  var labels = {
    hero: 'Início', economia: 'Horas × acertos', modelos: '17 matérias', agente: 'Professores por voz',
    whatsapp: 'Trilha', calculadora: 'Calculadora', integracoes: 'Modos de estudo', imagens: 'Desempenho', 'mapa-mental': 'Mapa mental',
    videos: 'Provas 2010–2026', funcionalidades: 'Tudo o que cai', areas: 'Plano de estudos',
    oferta: 'Oferta R$ 47', garantia: 'Teste grátis', 'prova-social': 'Conte acertos',
    diagnostico: 'Diagnóstico', comparativo: 'Questões × aula', contagem: 'Contagem', 'cta-final': 'Baixe o app', faq: 'Dúvidas'
  };
  var secs = Object.keys(labels).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var nav = document.createElement('nav');
  nav.className = 'cx-dots';
  nav.setAttribute('aria-label', 'Seções da página');
  secs.forEach(function (s) {
    var a = document.createElement('a');
    a.href = '#' + s.id;
    a.innerHTML = '<span class="cx-dot-label">' + labels[s.id] + '</span><i></i>';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
  var links = nav.querySelectorAll('a');

  // ---------- 3) Entradas ao rolar ----------
  if (!reduce && 'IntersectionObserver' in window) {
    doc.classList.add('cx-sr-on');
    var targets = [];
    secs.forEach(function (s) {
      if (s.id === 'hero') return; // o hero entra no carregamento
      var box = s.querySelector('.container, [class*="-in"], [class*="wrap"]') || s;
      Array.prototype.forEach.call(box.children, function (el, i) {
        if (el.tagName === 'STYLE' || el.tagName === 'SCRIPT') return;
        el.classList.add('cx-sr');
        el.style.setProperty('--cx-d', Math.min(i, 5) * 70 + 'ms');
        targets.push(el);
      });
    });
    document.querySelectorAll('.fold-cta .fc-box').forEach(function (el) { el.classList.add('cx-sr', 'cx-sr--pop'); targets.push(el); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('cx-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
    // segurança: se algo não entrou em 4s (aba em segundo plano etc.), mostra tudo
    setTimeout(function () { targets.forEach(function (t) { if (t.getBoundingClientRect().top < innerHeight) t.classList.add('cx-in'); }); }, 4000);
  }

  // ---------- 4) Parallax do hero e destaque da seção ativa ----------
  var hero = document.getElementById('hero');
  var tiles = hero ? hero.querySelectorAll('.arc-tile') : [];
  var phone = hero ? hero.querySelector('.phone') : null;
  var flos = hero ? hero.querySelectorAll('.flo') : [];
  var ticking = false;
  var pending = document.getElementsByClassName('cx-sr');

  function frame() {
    ticking = false;
    var y = window.scrollY;
    // garante a entrada de tudo que já passou pela tela (rolagem rápida, aba em segundo plano)
    for (var n = pending.length - 1; n >= 0; n--) {
      var el = pending[n];
      if (!el.classList.contains('cx-in') && el.getBoundingClientRect().top < innerHeight * 0.94) el.classList.add('cx-in');
    }
    var max = doc.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';

    if (!reduce && hero && y < hero.offsetHeight * 1.2) {
      tiles.forEach(function (t, i) {
        var mid = (tiles.length - 1) / 2;
        var k = (i - mid) / mid; // -1..1
        t.style.translate = (k * y * 0.08) + 'px ' + (-y * (0.18 + Math.abs(k) * 0.12)) + 'px';
      });
      if (phone) phone.style.translate = '0 ' + (-y * 0.06) + 'px';
      flos.forEach(function (f, i) { f.style.translate = '0 ' + (-y * (0.1 + i * 0.05)) + 'px'; });
    }

    // seção ativa = a que cruza 40% da altura da tela
    var line = innerHeight * 0.4, active = -1;
    secs.forEach(function (s, i) { var r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) active = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === active); });
    nav.classList.toggle('is-visible', y > innerHeight * 0.6);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();
