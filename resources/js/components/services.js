import { escapeHtml } from '../lib/utils.js';
import { t } from '../lib/i18n.js';

export function renderServices(services) {
  const rows = services
    .map(
      (service, index) =>
        `<div class="service-row group py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:bg-surface/40 px-2 sm:px-4 transition-colors"><div class="lg:col-span-2 font-mono text-sm ${index === 1 ? 'text-volt' : 'text-accent'} font-bold">0${index + 1} /${escapeHtml(service.code)}</div><div class="lg:col-span-5 space-y-3"><h3 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite group-hover:text-accent transition-colors">${escapeHtml(service.title)}</h3><p class="text-sm sm:text-base text-muted leading-relaxed">${escapeHtml(service.text)}</p></div><div class="lg:col-span-3 font-mono text-xs space-y-2.5 text-offwhite">${service.points.map((point) => `<div><span class="text-accent">//</span> ${escapeHtml(point)}</div>`).join('')}</div><div class="lg:col-span-2 flex lg:justify-end"><button type="button" data-service="${escapeHtml(service.title)}" class="service-select px-4 py-2.5 border border-hairlineLight group-hover:border-accent group-hover:bg-accent group-hover:text-obsidian font-mono text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer">${escapeHtml(t('common.startProject'))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></button></div></div>`,
    )
    .join('');
  return `<section id="services" class="border-b border-hairline py-20 sm:py-28"><div class="max-w-[1440px] mx-auto px-4 sm:px-8"><div class="pb-10 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6"><div><span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('services.eyebrow'))}</span><h2 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('services.heading'))}</h2></div><p class="text-muted text-sm sm:text-base max-w-md">${escapeHtml(t('services.intro'))}</p></div><div class="divide-y divide-hairline border-b border-hairline">${rows}</div></div></section>`;
}

export function renderProcess(steps) {
  const cards = steps
    .map(
      ([title, text, output], index) =>
        `<div class="process-card p-8 sm:p-10 flex flex-col justify-between gap-8 hover:bg-surface transition-colors"><div class="flex items-center justify-between font-mono text-xs"><span class="${index === 1 ? 'text-volt' : 'text-accent'} font-bold">${escapeHtml(t('process.phase', { step: index + 1 }))}</span><i data-lucide="${['scan-search', 'layers', 'activity'][index]}" class="w-5 h-5 text-muted"></i></div><div class="space-y-3"><h3 class="font-display text-2xl font-semibold text-offwhite">0${index + 1} / ${escapeHtml(title)}</h3><p class="text-sm text-muted leading-relaxed">${escapeHtml(text)}</p></div><div class="font-mono text-[11px] text-muted border-t border-hairline pt-4">${escapeHtml(t('process.output', { text: output.toUpperCase() }))}</div></div>`,
    )
    .join('');
  return `<section id="process" class="border-b border-hairline py-20 sm:py-28 bg-surface/30"><div class="max-w-[1440px] mx-auto px-4 sm:px-8"><div class="pb-10 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6"><div><span class="font-mono text-xs text-volt uppercase tracking-widest block mb-3">${escapeHtml(t('process.eyebrow'))}</span><h2 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('process.heading'))}</h2></div><p class="font-mono text-xs text-muted uppercase tracking-wider">${escapeHtml(t('process.note'))}</p></div><div class="grid grid-cols-1 md:grid-cols-3 border-x border-b border-hairline divide-y md:divide-y-0 md:divide-x divide-hairline bg-obsidian">${cards}</div></div></section>`;
}
