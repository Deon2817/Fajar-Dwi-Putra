import { refreshIcons } from '../resources/js/lib/icons.js';
import { buildInquiryMailto, submitInquiry, validateInquiry } from '../resources/js/lib/inquiry.js';
import { getLocale, setLocale, t } from '../resources/js/lib/i18n.js';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusable(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true',
  );
}

function trapTabKey(event, container) {
  if (event.key !== 'Tab') return;
  const focusable = getFocusable(container);
  if (!focusable.length) {
    event.preventDefault();
    container.focus?.();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (event.shiftKey) {
    if (active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

function pageRegions() {
  return [
    document.getElementById('site-header'),
    document.getElementById('main-content'),
    document.querySelector('footer'),
    document.querySelector('[data-skip-link]'),
  ].filter(Boolean);
}

function setInert(targets, inert) {
  targets.forEach((element) => {
    if (inert) element.setAttribute('inert', '');
    else element.removeAttribute('inert');
  });
}

function restoreFocus(element, fallback) {
  const target = element && document.contains(element) ? element : fallback;
  if (target && typeof target.focus === 'function') target.focus();
}

export function bootInteractions({ config, works }) {
  refreshIcons();
  startJakartaClock();
  initHeroTypewriter();
  initOverlayMenu();
  initCopyEmail(config.email);
  initWorkFilters();
  initProjectModal(works);
  initServiceButtons();
  initSkillBars();
  initFaqAccordion();
  initInquiryForm(config);
  initBackToTop();
  initLocaleSwitcher();
}

function initLocaleSwitcher() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-locale]');
    if (!button) return;
    const next = button.getAttribute('data-locale');
    if (!next || next === getLocale()) return;
    setLocale(next);
    window.location.reload();
  });
}

function startJakartaClock() {
  const clockEl = document.getElementById('jakarta-clock');
  if (!clockEl) return;
  const updateClock = () => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    clockEl.textContent = `JKT ${formatter.format(new Date())} WIB`;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

function initHeroTypewriter() {
  const el = document.getElementById('hero-typewriter');
  if (!el) return;
  const words = ['FAJAR', 'DWI', 'PUTRA'];
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    el.textContent = words[0];
    return;
  }
  const TYPE_DELAY = 130;
  const HOLD_DELAY = 1800;
  let wordIndex = 0;

  const typeWord = (word, index) => {
    el.textContent = word.slice(0, index);
    if (index < word.length) {
      window.setTimeout(() => typeWord(word, index + 1), TYPE_DELAY);
    } else {
      window.setTimeout(showNextWord, HOLD_DELAY);
    }
  };

  const showNextWord = () => {
    wordIndex = (wordIndex + 1) % words.length;
    el.textContent = '';
    typeWord(words[wordIndex], 0);
  };

  window.setTimeout(showNextWord, HOLD_DELAY);
}

function initOverlayMenu() {
  const menu = document.getElementById('fullscreen-menu');
  const openBtn = document.getElementById('menu-open-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  if (!menu || !openBtn || !closeBtn) return;
  let lastFocused = null;

  const openMenu = () => {
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : openBtn;
    menu.classList.remove('hidden');
    menu.classList.add('flex');
    menu.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    setInert(pageRegions(), true);
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeMenu = () => {
    if (menu.classList.contains('hidden')) return;
    menu.classList.add('hidden');
    menu.classList.remove('flex');
    menu.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    setInert(pageRegions(), false);
    document.body.style.overflow = '';
    restoreFocus(lastFocused, openBtn);
    lastFocused = null;
  };

  openBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  menu.querySelectorAll('.overlay-nav-link').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (menu.classList.contains('hidden')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    trapTabKey(event, menu);
  });
}

function initCopyEmail(email) {
  document.querySelectorAll('[data-copy-email]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast(t('messages.emailCopiedTitle'), t('messages.emailCopiedBody', { email }));
      } catch {
        showToast(t('messages.directContactTitle'), email);
      }
    });
  });
}

function initWorkFilters() {
  const filterBtns = document.querySelectorAll('.work-filter-btn');
  const workCards = document.querySelectorAll('#works-grid .work-card[data-category]');
  filterBtns.forEach((btn) =>
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((button) => {
        const isActive = button === btn;
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        button.classList.remove('bg-offwhite', 'text-obsidian', 'font-bold', 'active');
        button.classList.add('bg-surface', 'text-muted', 'border', 'border-hairline');
        if (isActive) {
          button.classList.remove('bg-surface', 'text-muted', 'border', 'border-hairline');
          button.classList.add('bg-offwhite', 'text-obsidian', 'font-bold', 'active');
        }
      });
      workCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
      });
    }),
  );
}

let modalTrigger = null;

function initProjectModal(works) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  const openFromCard = (card) => openProjectModal(works[Number(card.dataset.workIndex)], card);
  document.querySelectorAll('[data-work-index]').forEach((card) => {
    card.addEventListener('click', () => openFromCard(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openFromCard(card);
      }
    });
  });
  document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (event) => {
    if (modal.classList.contains('hidden')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeProjectModal();
      return;
    }
    trapTabKey(event, modal);
  });
}

function openProjectModal(work, trigger) {
  const modal = document.getElementById('project-modal');
  if (!modal || !work) return;
  modalTrigger = trigger || document.activeElement;
  document.getElementById('modal-tag').textContent = `// ${work.tag}`;
  document.getElementById('modal-year').textContent = t('works.modalYear', { year: work.year });
  document.getElementById('modal-scope').textContent = work.scope.toUpperCase();
  document.getElementById('modal-title').textContent = work.title;
  document.getElementById('modal-summary').textContent = work.summary;
  document.getElementById('modal-highlights').innerHTML = work.highlights.map((item) => `<li>+ ${item}</li>`).join('');
  document.getElementById('modal-stack').innerHTML = work.stack
    .map((item) => `<span class="px-2.5 py-1 bg-obsidian border border-hairline">${item}</span>`)
    .join('');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.setAttribute('aria-hidden', 'false');
  setInert(pageRegions(), true);
  document.body.style.overflow = 'hidden';
  refreshIcons(modal);
  document.getElementById('modal-close')?.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.setAttribute('aria-hidden', 'true');
  setInert(pageRegions(), false);
  document.body.style.overflow = '';
  restoreFocus(modalTrigger, null);
  modalTrigger = null;
}

function initServiceButtons() {
  document.querySelectorAll('.service-select').forEach((button) =>
    button.addEventListener('click', () => {
      const select = document.getElementById('service-interest');
      if (select) select.value = button.dataset.service;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }),
  );
}

function initSkillBars() {
  const panel = document.getElementById('skills-panel');
  const bars = document.querySelectorAll('.skill-bar');
  if (!panel || !bars.length) return;
  const animateBars = () => bars.forEach((bar) => { bar.style.width = bar.dataset.width; });
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    bars.forEach((bar) => { bar.style.transitionDuration = '0ms'; });
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBars();
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.25 },
    );
    observer.observe(panel);
  } else {
    animateBars();
  }
}

function initFaqAccordion() {
  const items = Array.from(document.querySelectorAll('.faq-item'));
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');
    if (!trigger || !content) return;
    trigger.addEventListener('click', () => {
      const wasOpen = trigger.getAttribute('aria-expanded') === 'true';
      items.forEach((other) => {
        const otherTrigger = other.querySelector('.faq-trigger');
        const otherContent = other.querySelector('.faq-content');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        if (otherContent) otherContent.classList.add('hidden');
        if (otherIcon) otherIcon.textContent = '+';
      });
      if (!wasOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        content.classList.remove('hidden');
        if (icon) icon.textContent = '−';
      }
    });
  });
}

function showFormMessage(kind, title, text, { showFallback = false } = {}) {
  const errorEl = document.getElementById('form-error');
  const confirmation = document.getElementById('form-confirmation');
  const confirmationTitle = document.getElementById('form-confirmation-title');
  const confirmationText = document.getElementById('form-confirmation-text');
  const fallback = document.getElementById('form-email-fallback');

  if (errorEl) {
    if (kind === 'error') {
      errorEl.textContent = text;
      errorEl.classList.remove('hidden');
    } else {
      errorEl.classList.add('hidden');
      errorEl.textContent = '';
    }
  }

  if (!confirmation) return;
  if (kind === 'error') {
    confirmation.classList.add('hidden');
    return;
  }
  if (confirmationTitle) confirmationTitle.textContent = title;
  if (confirmationText) confirmationText.textContent = text;
  if (fallback) fallback.classList.toggle('hidden', !showFallback);
  confirmation.classList.remove('hidden');
  confirmation.classList.toggle('border-volt', kind === 'success');
  confirmation.classList.toggle('border-accent', kind === 'warning');
}

function initInquiryForm(config) {
  const form = document.getElementById('project-inquiry-form');
  if (!form) return;
  const submitBtn = document.getElementById('inquiry-submit');
  const submitLabel = document.getElementById('inquiry-submit-label');
  const fields = {
    name: document.getElementById('client-name'),
    email: document.getElementById('client-email'),
    service: document.getElementById('service-interest'),
    scope: document.getElementById('project-scope'),
    details: document.getElementById('project-details'),
  };

  const setSending = (sending) => {
    if (submitBtn) submitBtn.disabled = sending;
    if (submitLabel) submitLabel.textContent = sending ? t('inquiry.sending') : t('contact.submit');
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Honeypot anti-spam: field tersembunyi hanya terisi oleh bot; hentikan tanpa memberi tahu bot.
    const honeypot = document.getElementById('company-website');
    if (honeypot && honeypot.value.trim()) {
      form.reset();
      return;
    }

    const input = {
      name: fields.name?.value || '',
      email: fields.email?.value || '',
      service: fields.service?.value || '',
      scope: fields.scope?.value || '',
      details: fields.details?.value || '',
    };
    const { data, errors, fields: invalidFields, valid } = validateInquiry(input);

    if (!valid) {
      showFormMessage('error', '', errors.join(' '));
      const firstInvalid = Object.keys(fields).find((key) => invalidFields[key]);
      if (firstInvalid) fields[firstInvalid]?.focus();
      return;
    }

    const mailtoHref = buildInquiryMailto(config.email, data);
    const fallbackLink = document.getElementById('form-email-fallback');
    if (fallbackLink) fallbackLink.setAttribute('href', mailtoHref);

    if (config.inquiryEndpoint) {
      setSending(true);
      try {
        await submitInquiry(config.inquiryEndpoint, data);

        showFormMessage(
          'success',
          t('inquiry.successTitle'),
          t('inquiry.successText', {
            name: data.name,
            service: data.service,
            scope: data.scope,
            email: data.email,
          }),
        );
        showToast(t('inquiry.successToastTitle'), t('inquiry.successToastText', { service: data.service }));
        form.reset();
        setSending(false);
        return;
      } catch (error) {
        showFormMessage(
          'warning',
          t('inquiry.failureTitle'),
          t('inquiry.failureText', {
            name: data.name,
            reason: error.message || 'network error',
            email: config.email,
          }),
          { showFallback: true },
        );
        showToast(t('inquiry.failureToastTitle'), t('inquiry.failureToastText'));
        setSending(false);
        window.location.href = mailtoHref;
        return;
      }
    }

    // Endpoint belum dikonfigurasi (VITE_INQUIRY_ENDPOINT kosong): buka draft email lengkap sebagai fallback.
    showFormMessage(
      'warning',
      t('inquiry.fallbackTitle'),
      t('inquiry.fallbackText', {
        name: data.name,
        service: data.service,
        scope: data.scope,
        email: config.email,
      }),
      { showFallback: true },
    );
    showToast(t('inquiry.fallbackToastTitle'), t('inquiry.fallbackToastText', { email: config.email }));
    window.location.href = mailtoHref;
    form.reset();
  });
}

function initBackToTop() {
  const buttons = document.querySelectorAll('[data-back-top]');
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }),
  );

  const floatingButton = document.getElementById('floating-back-to-top');
  if (!floatingButton) return;
  const footer = document.querySelector('footer');

  const updateVisibility = () => {
    const footerInView = footer ? footer.getBoundingClientRect().top < window.innerHeight : false;
    const visible = window.scrollY > 420 && !footerInView;
    floatingButton.classList.toggle('opacity-0', !visible);
    floatingButton.classList.toggle('translate-y-4', !visible);
    floatingButton.classList.toggle('pointer-events-none', !visible);
    floatingButton.classList.toggle('opacity-100', visible);
    floatingButton.classList.toggle('translate-y-0', visible);
    floatingButton.classList.toggle('pointer-events-auto', visible);
    floatingButton.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (visible) floatingButton.removeAttribute('inert');
    else floatingButton.setAttribute('inert', '');
  };

  updateVisibility();
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility, { passive: true });
}

export function showToast(title, message) {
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
