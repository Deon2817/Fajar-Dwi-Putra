export function bootInteractions({ config, works }) {
  createIcons();
  startJakartaClock();
  initOverlayMenu();
  initCopyEmail(config.email);
  initWorkFilters();
  initProjectModal(works);
  initServiceButtons();
  initSkillBars();
  initFaqAccordion();
  initInquiryForm(config.email);
  initBackToTop();
}

function createIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function startJakartaClock() {
  const clockEl = document.getElementById('jakarta-clock');
  if (!clockEl) return;
  const updateClock = () => {
    const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    clockEl.textContent = `JKT ${formatter.format(new Date())} WIB`;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

function initOverlayMenu() {
  const menu = document.getElementById('fullscreen-menu');
  const openBtn = document.getElementById('menu-open-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  if (!menu || !openBtn || !closeBtn) return;
  const openMenu = () => { menu.classList.remove('hidden'); menu.classList.add('flex'); openBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { menu.classList.add('hidden'); menu.classList.remove('flex'); openBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  document.querySelectorAll('.overlay-nav-link').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
}

function initCopyEmail(email) {
  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied', `${email} is ready to paste.`);
      } catch {
        showToast('Direct contact email', email);
      }
    });
  });
}

function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.work-filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  filterBtns.forEach((btn) => btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((button) => {
      button.classList.remove('bg-offwhite', 'text-obsidian', 'font-bold', 'active');
      button.classList.add('bg-surface', 'text-muted', 'border', 'border-hairline');
    });
    btn.classList.remove('bg-surface', 'text-muted', 'border', 'border-hairline');
    btn.classList.add('bg-offwhite', 'text-obsidian', 'font-bold', 'active');
    workCards.forEach((card) => {
      const categories = card.dataset.category.split(' ');
      card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
    });
  }));
}

function initProjectModal(works) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  document.querySelectorAll('[data-work-index]').forEach((card) => card.addEventListener('click', () => openProjectModal(works[Number(card.dataset.workIndex)])));
  document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (event) => { if (event.target === modal) closeProjectModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeProjectModal(); });
}

function openProjectModal(work) {
  const modal = document.getElementById('project-modal');
  document.getElementById('modal-tag').textContent = `// ${work.tag}`;
  document.getElementById('modal-year').textContent = `YEAR: ${work.year}`;
  document.getElementById('modal-scope').textContent = work.scope.toUpperCase();
  document.getElementById('modal-title').textContent = work.title;
  document.getElementById('modal-summary').textContent = work.summary;
  document.getElementById('modal-highlights').innerHTML = work.highlights.map((item) => `<li>+ ${item}</li>`).join('');
  document.getElementById('modal-stack').innerHTML = work.stack.map((item) => `<span class="px-2.5 py-1 bg-obsidian border border-hairline">${item}</span>`).join('');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  createIcons();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

function initServiceButtons() {
  document.querySelectorAll('.service-select').forEach((button) => button.addEventListener('click', () => {
    const select = document.getElementById('service-interest');
    if (select) select.value = button.dataset.service;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }));
}

function initSkillBars() {
  const panel = document.getElementById('skills-panel');
  const bars = document.querySelectorAll('.skill-bar');
  if (!panel || !bars.length) return;
  const animateBars = () => bars.forEach((bar) => { bar.style.width = bar.dataset.width; });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { animateBars(); observer.unobserve(entry.target); } }), { threshold: 0.25 });
    observer.observe(panel);
  } else {
    animateBars();
  }
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-trigger').forEach((trigger) => trigger.addEventListener('click', () => {
    const content = trigger.parentElement.querySelector('.faq-content');
    const icon = trigger.parentElement.querySelector('.faq-icon');
    const isOpen = !content.classList.contains('hidden');
    document.querySelectorAll('.faq-content').forEach((item) => item.classList.add('hidden'));
    document.querySelectorAll('.faq-icon').forEach((item) => { item.textContent = '+'; });
    if (!isOpen) { content.classList.remove('hidden'); icon.textContent = '−'; }
  }));
}

function initInquiryForm(email) {
  const form = document.getElementById('project-inquiry-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('client-name').value.trim();
    const clientEmail = document.getElementById('client-email').value.trim();
    const service = document.getElementById('service-interest').value;
    const scope = document.getElementById('project-scope').value;
    document.getElementById('form-confirmation-text').textContent = `${name} (${clientEmail}), your inquiry for ${service} [${scope}] has been formatted locally. You can also email ${email}.`;
    document.getElementById('form-confirmation').classList.remove('hidden');
    showToast('Inquiry prepared', `Brief formatted for ${service}.`);
    form.reset();
  });
}

function initBackToTop() {
  document.querySelector('[data-back-top]')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function showToast(title, message) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-message').textContent = message;
  toast.classList.remove('translate-y-28', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-28', 'opacity-0');
  }, 3400);
}
