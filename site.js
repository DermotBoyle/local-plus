// Shared behaviour for every LOCAL+ page: header state, mobile menu, toast, form completion.
(function () {
  const head = document.querySelector('.site-head');

  // Solid header once the page scrolls.
  const onScroll = () => head && head.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn && head) {
    menuBtn.addEventListener('click', () => {
      const open = head.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    head.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => {
      head.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  // Header CTA only shows when the page's own primary CTA and form are both off screen,
  // so there is never more than one "join" button in view.
  const headCta = document.querySelector('.head-cta .btn');
  const watch = [...document.querySelectorAll('[data-primary-cta], [data-form-section]')];
  if (headCta && watch.length && 'IntersectionObserver' in window) {
    const visible = new Set();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
      headCta.classList.toggle('hidden', visible.size > 0);
    }, { rootMargin: '-120px 0px 0px 0px' });
    watch.forEach(el => io.observe(el));
  }

  // Highlight the nav link for the section in view.
  const navLinks = [...document.querySelectorAll('.links a[href^="#"]')];
  if (navLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const link = byId.get(e.target.id);
        if (link) link.classList.toggle('active', e.isIntersecting);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // Toast.
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="msg"></span>';
  document.body.appendChild(toast);
  let toastTimer;
  function showToast(message) {
    toast.querySelector('.msg').textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 5000);
  }
  toast.addEventListener('click', () => toast.classList.remove('show'));

  // Forms: show the completed state and the toast. Not wired to a backend yet.
  document.querySelectorAll('form[data-toast]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // Order forms hand off to Stripe's hosted checkout (Payment Links).
      if (form.hasAttribute('data-checkout')) {
        const plan = (form.querySelector('input[name="plan"]:checked') || {}).value;
        const delivery = (form.querySelector('input[name="delivery"]:checked') || {}).value || 'unspecified';
        // One Stripe link per plan and delivery choice: the shipped ones ask for an address, the pick-up ones don't.
        const d = form.dataset, ship = delivery === 'ship';
        const link = plan === 'kit' ? (ship ? d.linkKitShip : d.linkKitPickup) : (ship ? d.linkMonthlyShip : d.linkMonthlyPickup);
        if (!link) return;
        const sub = plan === 'kit' && form.querySelector('input[name="kit_sub"]:checked') ? '-then-monthly' : '';
        const url = new URL(link);
        const email = (form.querySelector('input[name="email"]') || {}).value;
        if (email) url.searchParams.set('prefilled_email', email);
        url.searchParams.set('client_reference_id', `${plan}-${delivery}${sub}`);
        if (window.self !== window.top) {
          // Inside a preview frame: open in a new tab instead of navigating the frame.
          const a = document.createElement('a');
          a.href = url.toString(); a.target = '_blank'; a.rel = 'noopener';
          document.body.appendChild(a); a.click(); a.remove();
        } else {
          window.location.assign(url.toString());
        }
        return;
      }
      form.classList.add('sent');
      showToast(form.dataset.toast);
      const thanks = form.querySelector('.thanks');
      if (thanks) {
        const top = thanks.getBoundingClientRect().top;
        if (top < 80 || top > window.innerHeight * 0.6) {
          thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        thanks.setAttribute('tabindex', '-1');
        thanks.focus({ preventScroll: true });
      }
    });
    form.querySelectorAll('[data-edit]').forEach(btn => btn.addEventListener('click', () => {
      form.classList.remove('sent');
      const first = form.querySelector('input, textarea, select');
      if (first) first.focus();
    }));
  });

  // Plan chooser: shows the shipping address only when "Shipped" is picked.
  document.querySelectorAll('form[data-plan]').forEach(form => {
    const shipReq = form.querySelectorAll('[data-ship-req]');
    const val = n => { const c = form.querySelector(`input[name="${n}"]:checked`); return c ? c.value : ''; };
    function update() {
      const delivery = val('delivery');
      form.dataset.plan = val('plan');
      form.dataset.delivery = delivery;
      shipReq.forEach(i => (i.required = delivery === 'ship'));
    }
    form.addEventListener('change', update);
    form.addEventListener('reset', () => setTimeout(update));
    update();
  });

  // Copy-to-clipboard for discount codes.
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', () => {
    const code = btn.parentElement.querySelector('[data-code]').textContent.trim();
    const label = btn.textContent, copied = btn.dataset.copied || 'Copied';
    const done = () => { btn.textContent = copied; setTimeout(() => (btn.textContent = label), 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, done); else done();
  }));

  // Impact calculator (sustainability version). Figures are rough estimates per person per year; see the page's "How we worked this out".
  const impact = document.querySelector('[data-impact]');
  if (impact) {
    const BOTTLE_G = 12; // one 500 ml water bottle
    const ITEMS = {
      shampoo: { per: 8,   g: 25, unit: 'bottles', who: 'people', meta: n => `${n} shampoo bottles a year, about ${Math.max(1, Math.round(n / 2.5))} bars would replace them.` },
      shower:  { per: 6,   g: 30, unit: 'bottles', who: 'people', meta: n => `${n} shower gel bottles a year, replaced by a few bars of solid shower gel.` },
      laundry: { per: 6,   g: 75, unit: 'jugs',    who: 'people', meta: n => `${n} liquid detergent jugs a year, about 150 washes each, replaced by plastic-free detergent.` },
      brief:   { per: 240, g: 6,  unit: 'pads',    who: 'period', meta: n => `${n} pads and wrappers a year, replaced by a few pairs of period underwear that last for years.` },
    };
    const state = { people: 2, period: 1 };
    const fmt = n => Math.round(n).toLocaleString('en');
    const kg = g => (g / 1000).toLocaleString('en', { maximumFractionDigits: 1, minimumFractionDigits: g >= 1000 ? 1 : 0 });
    function render() {
      const rows = Object.entries(ITEMS).map(([k, it]) => {
        const card = impact.querySelector(`[data-imp="${k}"]`);
        const on = card.querySelector('[data-inc]').checked;
        const count = it.per * state[it.who];
        return { k, it, card, on, count, grams: count * it.g };
      });
      const max = Math.max(1, ...rows.map(r => r.grams));
      let items = 0, grams = 0;
      rows.forEach(r => {
        r.card.classList.toggle('off', !r.on);
        r.card.querySelector('[data-n]').textContent = fmt(r.count);
        r.card.querySelector('[data-unit]').textContent = r.it.unit + ' avoided';
        r.card.querySelector('[data-meta]').textContent = `${r.it.meta(r.count)} About ${r.grams >= 1000 ? kg(r.grams) + ' kg' : fmt(r.grams) + ' g'} of plastic.`;
        r.card.querySelector('[data-bar]').style.width = (r.grams / max * 100) + '%';
        if (r.on) { items += r.count; grams += r.grams; }
      });
      impact.querySelector('[data-t-items]').textContent = fmt(items);
      impact.querySelector('[data-t-kg]').textContent = kg(grams);
      impact.querySelector('[data-t-bottles]').textContent = fmt(grams / BOTTLE_G);
    }
    impact.querySelectorAll('[data-step]').forEach(step => {
      const key = step.dataset.step, out = step.querySelector('output');
      const set = v => {
        state[key] = v;
        if (key === 'people') { state.period = Math.min(state.period, state.people); }
        impact.querySelectorAll('[data-step]').forEach(s => (s.querySelector('output').textContent = state[s.dataset.step]));
        render();
      };
      step.querySelector('[data-dec]').addEventListener('click', () => set(Math.max(key === 'period' ? 0 : 1, state[key] - 1)));
      step.querySelector('[data-inc]').addEventListener('click', () => set(Math.min(key === 'period' ? state.people : 8, state[key] + 1)));
    });
    impact.addEventListener('change', render);
    render();
  }
})();
