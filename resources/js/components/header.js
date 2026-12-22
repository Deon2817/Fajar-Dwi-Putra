import { escapeHtml, publicAsset } from '../lib/utils.js';
import { getLocale, LOCALES, t } from '../lib/i18n.js';

function renderLocaleSwitcher() {
  const locale = getLocale();
  const buttons = LOCALES.map((code) => {
    const active = code === locale;
    const classes = active
      ? 'bg-offwhite text-obsidian font-bold'
      : 'text-muted hover:text-offwhite';
    return `<button type="button" data-locale="${code}" aria-pressed="${active ? 'true' : 'false'}" class="px-2 py-1 uppercase tracking-wider transition-colors cursor-pointer ${classes}">${code}</button>`;
  }).join('');
  return `<div class="inline-flex items-center border border-hairline font-mono text-[11px]" role="group" aria-label="${escapeHtml(t('header.language'))}">${buttons}</div>`;
}

export function renderHeader(config, routes) {
  const availabilityLabel = t(config.availableForWork ? 'header.availableForWork' : 'header.notAccepting');
  const brandLabel = String(config.brand || config.name || '');
  const brandMarkup = brandLabel.endsWith('_')
    ? `${escapeHtml(brandLabel.slice(0, -1))}<span class="text-accent">_</span>`
    : escapeHtml(brandLabel);
  const navLinks = routes
    .map((route) => {
      const href = route.path ? `#${route.path}` : `#${route.id}`;
      return `
    <li>
      <a href="${href}" class="overlay-nav-link group flex flex-col sm:flex-row sm:items-baseline justify-between py-4 sm:py-5 px-2 hover:bg-surface transition-colors">
        <div class="flex items-baseline gap-4 sm:gap-8"><span class="font-mono text-xs sm:text-sm text-accent">${escapeHtml(route.number)}</span><span class="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-offwhite group-hover:translate-x-2 transition-transform">/${escapeHtml(t(`routes.${route.id}.label`).toUpperCase())}</span></div>
        <span class="font-mono text-xs text-muted group-hover:text-volt mt-1 sm:mt-0 transition-colors">// ${escapeHtml(t(`routes.${route.id}.note`))}</span>
      </a>
    </li>`;
    })
    .join('');

  const linkedinLink = config.linkedin
    ? `<a href="${escapeHtml(config.linkedin)}" target="_blank" rel="noopener noreferrer" class="hover:text-offwhite transition-colors">${escapeHtml(t('header.linkedin'))}</a>`
    : '';

  return `
    <header id="site-header" class="site-header fixed top-0 left-0 right-0 z-40 bg-obsidian/95 border-b border-hairline">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between text-xs font-mono">
        <a href="#home" class="group inline-flex items-center gap-2 text-offwhite hover:text-accent transition-colors" title="${escapeHtml(t('common.backToHome'))}" aria-label="${escapeHtml(t('header.backHomeAria', { brand: config.brand || config.name }))}"><img src="${escapeHtml(publicAsset('/favicon.svg'))}" alt="" width="28" height="28" class="h-7 w-7 shrink-0" loading="eager" decoding="async" /><span class="text-sm sm:text-base font-bold tracking-tight leading-none">${brandMarkup}</span></a>
        <div class="hidden md:flex items-center gap-6 text-muted"><span class="text-offwhite font-medium" id="jakarta-clock">JKT 00:00:00 WIB</span><span class="text-hairlineLight" aria-hidden="true">|</span><span class="flex items-center gap-2 text-offwhite"><span class="relative flex h-2 w-2" aria-hidden="true"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-volt opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-volt"></span></span>${escapeHtml(availabilityLabel.toUpperCase())}</span></div>
        <div class="flex items-center gap-2 sm:gap-3"><div id="header-auth" class="flex items-center gap-2"></div><a href="#/articles" class="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline hover:border-offwhite text-muted hover:text-offwhite transition-colors">${escapeHtml(t('header.articles'))}</a><a href="${escapeHtml(config.github)}" target="_blank" rel="noopener noreferrer" class="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline hover:border-offwhite text-muted hover:text-offwhite transition-colors">GH/DEON2817 <i data-lucide="arrow-up-right" class="w-3 h-3"></i></a>${renderLocaleSwitcher()}<button id="menu-open-btn" type="button" aria-expanded="false" aria-controls="fullscreen-menu" aria-haspopup="dialog" class="px-3.5 py-1.5 bg-offwhite text-obsidian hover:bg-accent hover:text-obsidian font-semibold tracking-widest uppercase transition-colors flex items-center gap-2 cursor-pointer">${escapeHtml(t('header.menu'))} <i data-lucide="equal" class="w-3.5 h-3.5"></i></button></div>
      </div>
    </header>
    <div id="fullscreen-menu" role="dialog" aria-modal="true" aria-label="${escapeHtml(t('header.overlayAria'))}" aria-hidden="true" class="menu-overlay fixed inset-0 z-50 hidden flex-col justify-between p-6 sm:p-12 border-b border-hairline overflow-y-auto">
      <div class="max-w-[1440px] w-full mx-auto flex items-center justify-between border-b border-hairline pb-4 font-mono text-xs"><div class="flex items-center gap-3"><span class="text-accent font-bold">${escapeHtml(config.brand)}</span><span class="text-muted">${escapeHtml(t('header.overlayIndex'))}</span></div><button id="menu-close-btn" type="button" class="px-3.5 py-1.5 border border-hairlineLight hover:border-accent text-offwhite hover:text-accent uppercase tracking-widest flex items-center gap-2 transition-colors cursor-pointer">${escapeHtml(t('common.close'))} <i data-lucide="x" class="w-3.5 h-3.5"></i></button></div>
      <nav aria-label="${escapeHtml(t('header.primaryNavAria'))}" class="max-w-[1440px] w-full mx-auto my-auto py-8"><ul class="divide-y divide-hairline border-y border-hairline">${navLinks}</ul></nav>
      <div class="max-w-[1440px] w-full mx-auto pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-muted"><div>${escapeHtml(config.location)}</div><div class="flex flex-wrap items-center gap-6"><div id="menu-auth" class="flex items-center gap-6 empty:hidden"></div><a href="${escapeHtml(config.github)}" target="_blank" rel="noopener noreferrer" class="hover:text-offwhite transition-colors">GitHub</a>${linkedinLink}${renderLocaleSwitcher()}<button type="button" data-copy-email class="hover:text-accent transition-colors cursor-pointer">${escapeHtml(t('header.email'))}</button></div></div>
    </div>
  `;
}
