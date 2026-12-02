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
})();
