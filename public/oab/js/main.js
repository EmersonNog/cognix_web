// NovaIA — interações globais
document.addEventListener('DOMContentLoaded', () => {
  // FAQ: [data-faq] .faq-item > .faq-q + .faq-a
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q?.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      a.style.maxHeight = open ? a.scrollHeight + 'px' : 0;
    });
  });

  // Tabs: [data-tabs] contém .tab[data-tab="x"] e .tab-panel[data-panel="x"]
  document.querySelectorAll('[data-tabs]').forEach(group => {
    group.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.tab;
        group.querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t === tab));
        group.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('is-active', p.dataset.panel === key));
      });
    });
  });

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Fechar banner do topo
  document.querySelectorAll('[data-dismiss]').forEach(btn => {
    btn.addEventListener('click', () => btn.closest(btn.dataset.dismiss)?.remove());
  });
});

// ---------- Cognix: interações globais ----------
document.addEventListener('DOMContentLoaded', () => {
  // 1) Links para #oferta: rola suave e destaca o card da oferta
  const oferta = document.getElementById('oferta');
  const flash = () => {
    if (!oferta) return;
    const card = oferta.querySelector('[data-offer-price]')?.closest('[class*="of-"]') || oferta;
    card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash');
  };
  document.querySelectorAll('a[href="#oferta"]').forEach(a => a.addEventListener('click', e => {
    if (!oferta) return;
    e.preventDefault();
    oferta.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#oferta');
    setTimeout(flash, 650);
  }));

  // 2) Ondulação no clique de qualquer botão
  document.addEventListener('pointerdown', e => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const s = document.createElement('span');
    s.className = 'ripple';
    const d = Math.max(r.width, r.height);
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d/2}px;top:${e.clientY - r.top - d/2}px`;
    btn.appendChild(s);
    setTimeout(() => s.remove(), 600);
  });

  // 3) Checkout: ponto único para ligar na API do Cognix depois
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-checkout]');
    if (!b) return;
    window.dispatchEvent(new CustomEvent('cognix:checkout', { detail: { plano: b.dataset.checkout, origem: b.closest('section,div[id],header,footer')?.id || '' } }));
    // TODO: quando a API estiver pronta, redirecionar para a URL de pagamento aqui.
  });
});
