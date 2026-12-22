import { escapeHtml, publicAsset } from '../lib/utils.js';
import { t } from '../lib/i18n.js';

const BACKDROP_SCENES = [
  '/assets/hero/infra-stack.svg',
  '/assets/hero/security-stack.svg',
  '/assets/hero/automation-stack.svg',
  '/assets/hero/web-stack.svg',
];

function specRows(specs) {
  return specs
    .map(
      ([label, value], index) =>
        `<div class="flex justify-between gap-4 ${index < specs.length - 1 ? 'border-b border-hairline/70 pb-2' : ''}"><dt class="text-muted">${escapeHtml(label.toUpperCase())}</dt><dd class="${index === specs.length - 1 ? 'text-accent' : 'text-offwhite'} text-right">${escapeHtml(value)}</dd></div>`,
    )
    .join('');
}

export function renderHero(config, hero) {
  const roleLine = hero.roles.map((role) => `<span>${escapeHtml(role)}</span>`).join('<span class="text-accent" aria-hidden="true">•</span>');
  const ticker = [...hero.ticker, ...hero.ticker]
    .map((item, index) => `<span>${escapeHtml(item)}</span><span class="${index % 2 ? 'text-volt' : 'text-accent'}" aria-hidden="true">◆</span>`)
    .join('');
  const linkedinLink = config.linkedin
    ? `<a href="${escapeHtml(config.linkedin)}" target="_blank" rel="noopener noreferrer" class="p-3.5 text-center hover:bg-offwhite hover:text-obsidian transition-colors flex items-center justify-center gap-1.5">${escapeHtml(t('header.linkedin'))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></a>`
    : '';
  const socialGridClass = config.linkedin ? 'grid-cols-3' : 'grid-cols-2';
  const backdropScenes = BACKDROP_SCENES.map(
    (src, index) =>
      `<div class="hero-scene" style="background-image: url('${escapeHtml(publicAsset(src))}'); animation-delay: ${index * 6}s" aria-hidden="true"></div>`,
  ).join('');

  return `
    <section id="home" class="relative border-b border-hairline min-h-screen pt-14">
      <div class="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-12 sm:pb-20">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-hairline font-mono text-xs tracking-wider uppercase text-muted"><div class="flex flex-wrap items-center gap-2 sm:gap-4 text-offwhite">${roleLine}</div><div class="flex items-center gap-2"><span class="text-muted">${escapeHtml(t('hero.handle'))}</span><span class="text-volt font-semibold">${escapeHtml(config.handle)}</span></div></div>
        <div class="relative">
          <div class="hero-backdrop pointer-events-none select-none absolute inset-y-0 right-0 z-0 hidden lg:block w-[56%] overflow-hidden" aria-hidden="true">
            <div class="hero-backdrop-track">${backdropScenes}</div>
          </div>
          <div class="relative z-10 py-8 sm:py-12 border-b border-hairline overflow-hidden"><h1 class="font-display font-semibold monumental-title text-offwhite uppercase select-none" aria-label="${escapeHtml(config.name)}"><span id="hero-typewriter" aria-hidden="true">FAJAR</span><span class="hero-caret text-accent" aria-hidden="true">_</span></h1></div>
          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 border-b border-hairline">
            <div class="lg:col-span-7 py-8 sm:py-12 lg:pr-12 lg:border-r border-hairline flex flex-col justify-between gap-8"><div class="space-y-4"><span class="font-mono text-xs text-accent uppercase tracking-widest block">${escapeHtml(t('hero.eyebrow'))}</span><p class="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-offwhite leading-snug tracking-tight">${escapeHtml(hero.statement)}</p><p class="text-muted text-sm sm:text-base max-w-2xl leading-relaxed">${escapeHtml(hero.summary)}</p></div><div class="flex flex-wrap items-center gap-4"><a href="#contact" class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('hero.startProject'))} <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a><a href="#works" class="px-6 py-3.5 bg-surface hover:bg-surfaceHover border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('hero.seeWorks'))} <i data-lucide="arrow-down-right" class="w-4 h-4 text-accent"></i></a></div></div>
            <div class="lg:col-span-5 py-8 sm:py-12 lg:pl-10 flex flex-col justify-between gap-6"><div class="bg-surface border border-hairline p-5 sm:p-6 blueprint-grid"><div class="flex items-center justify-between pb-3 mb-4 border-b border-hairline font-mono text-xs"><span class="text-offwhite font-semibold">SYS.SPEC // NODE-01</span><span class="text-volt px-2 py-0.5 bg-volt/10 border border-volt/30">${escapeHtml(t('hero.operational'))}</span></div><dl class="space-y-3 font-mono text-xs">${specRows(hero.specs)}</dl></div><div class="grid ${socialGridClass} border border-hairline bg-surface divide-x divide-hairline font-mono text-xs"><a href="${escapeHtml(config.github)}" target="_blank" rel="noopener noreferrer" class="p-3.5 text-center hover:bg-offwhite hover:text-obsidian transition-colors flex items-center justify-center gap-1.5">${escapeHtml(t('hero.github'))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></a>${linkedinLink}<button type="button" data-copy-email class="p-3.5 text-center hover:bg-accent hover:text-obsidian transition-colors flex items-center justify-center gap-1.5 cursor-pointer" aria-label="${escapeHtml(t('hero.copyMailAria'))}">${escapeHtml(t('hero.copyMail'))} <i data-lucide="copy" class="w-3.5 h-3.5"></i></button></div></div>
          </div>
        </div>
        <div class="pt-6 overflow-hidden whitespace-nowrap font-mono text-xs text-muted uppercase tracking-widest"><div class="inline-flex items-center gap-8 animate-marquee">${ticker}</div></div>
      </div>
    </section>
  `;
}
