import { escapeHtml } from '../lib/utils.js';
import { t } from '../lib/i18n.js';

function serviceOptions(services) {
  const items = [...services.map((service) => service.title), t('common.consultation')];
  return `<option value="" disabled selected>${escapeHtml(t('auth.servicePlaceholder'))}</option>${items
    .map((item) => `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`)
    .join('')}`;
}

export function renderAuthPage(mode, services, pending) {
  const isSignup = mode === 'signup';
  const pendingNote = pending
    ? `<div class="mb-6 p-4 bg-obsidian border border-volt font-mono text-[11px] text-muted leading-relaxed"><span class="text-volt font-bold">${escapeHtml(t('auth.pendingTitle'))}</span><br>${escapeHtml(t('auth.pendingText', { action: t(isSignup ? 'auth.actionSignup' : 'auth.actionLogin') }))}</div>`
    : '';

  const signupFields = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label for="auth-name" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.nameLabel'))}</label>
        <input type="text" id="auth-name" name="name" required minlength="2" autocomplete="name" placeholder="${escapeHtml(t('auth.namePlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
      </div>
      <div>
        <label for="auth-email" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.emailLabel'))}</label>
        <input type="email" id="auth-email" name="email" required autocomplete="email" placeholder="${escapeHtml(t('auth.emailPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
      </div>
    </div>
    <div>
      <label for="auth-service" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.serviceLabel'))}</label>
      <select id="auth-service" name="serviceInterest" required class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite outline-none transition-colors">${serviceOptions(services)}</select>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label for="auth-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.passwordLabel'))}</label>
        <input type="password" id="auth-password" name="password" required minlength="6" autocomplete="new-password" placeholder="${escapeHtml(t('auth.passwordPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
      </div>
      <div>
        <label for="auth-confirm" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.confirmLabel'))}</label>
        <input type="password" id="auth-confirm" name="confirmPassword" required minlength="6" autocomplete="new-password" placeholder="${escapeHtml(t('auth.confirmPlaceholder'))}" aria-describedby="auth-password-hint" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
        <p id="auth-password-hint" class="hidden mt-2 font-mono text-[11px] leading-relaxed" role="status" aria-live="polite"></p>
      </div>
    </div>`;

  const loginFields = `
    <div>
      <label for="auth-email" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.emailLabel'))}</label>
      <input type="email" id="auth-email" name="email" required autocomplete="email" placeholder="${escapeHtml(t('auth.emailPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
    </div>
    <div>
      <label for="auth-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('auth.passwordLabel'))}</label>
      <input type="password" id="auth-password" name="password" required autocomplete="current-password" placeholder="${escapeHtml(t('auth.loginPasswordPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
    </div>`;

  return `
    <section class="min-h-screen">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(t('common.backToArticles'))}</a>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mt-8">
          <div class="lg:col-span-5">
            <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t(isSignup ? 'auth.eyebrowSignup' : 'auth.eyebrowLogin'))}</span>
            <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase leading-[0.95]">${escapeHtml(t(isSignup ? 'auth.headingSignup' : 'auth.headingLogin'))}<span class="text-accent">.</span></h1>
            <p class="text-muted text-sm sm:text-base leading-relaxed mt-5">${escapeHtml(t(isSignup ? 'auth.introSignup' : 'auth.introLogin'))}</p>
            <div class="mt-8 border-t border-hairline pt-5 font-mono text-xs text-muted space-y-2.5">
              <div><span class="text-accent">//</span> ${escapeHtml(t('auth.perk1'))}</div>
              <div><span class="text-accent">//</span> ${escapeHtml(t('auth.perk2'))}</div>
              <div><span class="text-accent">//</span> ${escapeHtml(t('auth.perk3'))}</div>
            </div>
          </div>
          <div class="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-10">
            ${pendingNote}
            <form id="auth-form" data-mode="${mode}" class="space-y-6" novalidate>
              ${isSignup ? signupFields : loginFields}
              <p id="auth-error" class="hidden p-4 bg-obsidian border border-accent text-xs font-mono text-accent leading-relaxed"></p>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button type="submit" class="px-8 py-4 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50">${escapeHtml(t(isSignup ? 'auth.submitSignup' : 'auth.submitLogin'))} <i data-lucide="arrow-right" class="w-4 h-4"></i></button>
                <span class="font-mono text-[11px] text-muted">${escapeHtml(t(isSignup ? 'auth.alreadyRegistered' : 'auth.newHere'))} <a href="#/${isSignup ? 'login' : 'signup'}" class="text-offwhite hover:text-accent underline underline-offset-4">${escapeHtml(t(isSignup ? 'auth.linkSignIn' : 'auth.linkSignUp'))}</a></span>
              </div>
            </form>
            <p class="mt-6 pt-4 border-t border-hairline font-mono text-[11px] text-muted leading-relaxed">${escapeHtml(t('auth.demoNote'))}${isSignup ? escapeHtml(t('auth.demoOwnerReserved')) : ''}</p>
            ${
              isSignup
                ? ''
                : `<div class="mt-4 p-4 bg-obsidian border border-hairline font-mono text-[11px] text-muted leading-relaxed space-y-3">
              <p><span class="text-volt font-bold">${escapeHtml(t('auth.ownerTitle'))}</span><br>${escapeHtml(t('auth.ownerText'))}</p>
              <button type="button" data-owner-demo class="px-4 py-2.5 border border-hairlineLight hover:border-accent text-offwhite hover:text-accent uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer">${escapeHtml(t('auth.ownerButton'))} <i data-lucide="key-round" class="w-3.5 h-3.5"></i></button>
            </div>`
            }
          </div>
        </div>
      </div>
    </section>`;
}
