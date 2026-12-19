import { escapeHtml } from '../lib/utils.js';

function serviceOptions(services) {
  const items = [
    ...services.map((service) => service.title),
    'Technical Consultation / Collaboration',
  ];
  return `<option value="" disabled selected>Select service interest</option>${items
    .map((item) => `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`)
    .join('')}`;
}

export function renderAuthPage(mode, services, pending) {
  const isSignup = mode === 'signup';
  const pendingNote = pending
    ? `<div class="mb-6 p-4 bg-obsidian border border-volt font-mono text-[11px] text-muted leading-relaxed"><span class="text-volt font-bold">// COMMENT DRAFT SAVED</span><br>Your comment is waiting. ${isSignup ? 'Create an account' : 'Sign in'} and it will be published automatically to the article.</div>`
    : '';

  const signupFields = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label for="auth-name" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">01 / Full name *</label>
        <input type="text" id="auth-name" name="name" required minlength="2" autocomplete="name" placeholder="Budi Santoso" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
      </div>
      <div>
        <label for="auth-email" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">02 / Email address *</label>
        <input type="email" id="auth-email" name="email" required autocomplete="email" placeholder="budi@company.co.id" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
      </div>
    </div>
    <div>
      <label for="auth-service" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">03 / Service interest *</label>
      <select id="auth-service" name="serviceInterest" required class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite outline-none transition-colors">${serviceOptions(services)}</select>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div>
        <label for="auth-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">04 / Password *</label>
        <input type="password" id="auth-password" name="password" required minlength="6" autocomplete="new-password" placeholder="Minimum 6 characters" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
      </div>
      <div>
        <label for="auth-confirm" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">05 / Confirm password *</label>
        <input type="password" id="auth-confirm" name="confirmPassword" required minlength="6" autocomplete="new-password" placeholder="Repeat password" aria-describedby="auth-password-hint" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
        <p id="auth-password-hint" class="hidden mt-2 font-mono text-[11px] leading-relaxed" role="status" aria-live="polite"></p>
      </div>
    </div>`;

  const loginFields = `
    <div>
      <label for="auth-email" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">01 / Email address *</label>
      <input type="email" id="auth-email" name="email" required autocomplete="email" placeholder="budi@company.co.id" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
    </div>
    <div>
      <label for="auth-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">02 / Password *</label>
      <input type="password" id="auth-password" name="password" required autocomplete="current-password" placeholder="Your password" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
    </div>`;

  return `
    <section class="min-h-screen">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to articles</a>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mt-8">
          <div class="lg:col-span-5">
            <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">// ${isSignup ? 'Membership — Register' : 'Membership — Sign in'}</span>
            <h1 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase leading-[0.95]">${isSignup ? 'Create your account' : 'Welcome back'}<span class="text-accent">.</span></h1>
            <p class="text-muted text-sm sm:text-base leading-relaxed mt-5">${isSignup ? 'Register to join the discussion and comment on articles.' : 'Sign in to comment on articles and continue the discussion.'}</p>
            <div class="mt-8 border-t border-hairline pt-5 font-mono text-xs text-muted space-y-2.5">
              <div><span class="text-accent">//</span> Comment on published articles</div>
              <div><span class="text-accent">//</span> Share questions and field feedback</div>
              <div><span class="text-accent">//</span> Article publishing is reserved for the site owner</div>
            </div>
          </div>
          <div class="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-10">
            ${pendingNote}
            <form id="auth-form" data-mode="${mode}" class="space-y-6" novalidate>
              ${isSignup ? signupFields : loginFields}
              <p id="auth-error" class="hidden p-4 bg-obsidian border border-accent text-xs font-mono text-accent leading-relaxed"></p>
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button type="submit" class="px-8 py-4 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50">${isSignup ? 'Create account' : 'Sign in'} <i data-lucide="arrow-right" class="w-4 h-4"></i></button>
                <span class="font-mono text-[11px] text-muted">${isSignup ? 'Already registered?' : 'New to the journal?'} <a href="#/${isSignup ? 'login' : 'signup'}" class="text-offwhite hover:text-accent underline underline-offset-4">${isSignup ? 'Sign in' : 'Create an account'}</a></span>
              </div>
            </form>
            <p class="mt-6 pt-4 border-t border-hairline font-mono text-[11px] text-muted leading-relaxed">// Local demo mode: accounts, articles, and comments are stored in this browser (localStorage) for this static site.${isSignup ? ' The owner email is reserved and cannot be registered through public signup.' : ''}</p>
            ${
              isSignup
                ? ''
                : `<div class="mt-4 p-4 bg-obsidian border border-hairline font-mono text-[11px] text-muted leading-relaxed space-y-3">
              <p><span class="text-volt font-bold">// Owner console (local demo)</span><br>Owner access cannot be claimed through public signup. For this local demo you can open the owner console directly in this browser — data stays on this device.</p>
              <button type="button" data-owner-demo class="px-4 py-2.5 border border-hairlineLight hover:border-accent text-offwhite hover:text-accent uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer">Enter owner console (demo) <i data-lucide="key-round" class="w-3.5 h-3.5"></i></button>
            </div>`
            }
          </div>
        </div>
      </div>
    </section>`;
}
