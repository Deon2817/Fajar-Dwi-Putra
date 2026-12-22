import { escapeHtml } from '../lib/utils.js';
import { t } from '../lib/i18n.js';

function visual(type) {
  if (type === 'terminal') {
    return `<div class="font-mono text-xs space-y-1.5 text-left w-full max-w-xs bg-surface/90 border border-hairline p-4 group-hover:border-accent/60 transition-colors"><div class="text-accent">$ nmap -sC -sV -O 10.10.20.0/24</div><div class="text-muted">Starting Nmap Recon Sweep...</div><div class="text-offwhite">22/tcp open ssh OpenSSH 9.6</div><div class="text-offwhite">443/tcp open ssl/nginx</div><div class="text-volt">[WAZUH] Rule 5710 Triggered → Blocked</div></div>`;
  }
  const labels = {
    topology: ['CORE MIKROTIK', 'SITE 01', 'SITE 02', 'SITE 03', 'SITE 04'],
    telemetry: ['PROXMOX', 'PRTG', 'ZABBIX', 'WAZUH'],
    pipeline: ['n8n CORE', 'OLLAMA QWEN', 'KOKORO TTS', 'CF TUNNEL'],
    web: ['INDOKERJA.ID', 'TY CONSULTING', 'QA', 'DEPLOY'],
  }[type] || ['SYSTEM', 'NODE'];
  const diagramAria = t('works.diagramAria', { from: labels[0], to: labels[1] });
  return `<svg class="w-full max-w-xs h-36 group-hover:scale-105 transition-transform duration-500" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(diagramAria)}"><rect x="14" y="18" width="292" height="104" fill="#121212" stroke="#2B2B2B"/><rect x="32" y="36" width="92" height="34" fill="#171717" stroke="#FF4D00"/><text x="78" y="57" fill="#F4F4F5" font-family="JetBrains Mono" font-size="9" text-anchor="middle">${escapeHtml(labels[0])}</text><line x1="124" y1="53" x2="190" y2="53" stroke="#8E8E93" stroke-dasharray="4 3"/><rect x="190" y="36" width="96" height="34" fill="#171717" stroke="#E5FF00"/><text x="238" y="57" fill="#E5FF00" font-family="JetBrains Mono" font-size="9" text-anchor="middle">${escapeHtml(labels[1])}</text><line x1="78" y1="70" x2="78" y2="96" stroke="#8E8E93"/><line x1="238" y1="70" x2="238" y2="96" stroke="#8E8E93"/><rect x="50" y="96" width="56" height="22" fill="#121212" stroke="#2B2B2B"/><rect x="210" y="96" width="56" height="22" fill="#121212" stroke="#2B2B2B"/></svg>`;
}

export function renderWorks(works) {
  const filters = [
    ['all', t('works.filterAll', { count: works.length })],
    ['infra', t('works.filterInfra')],
    ['security', t('works.filterSecurity')],
    ['web', t('works.filterWeb')],
  ]
    .map(
      ([key, label], index) =>
        `<button type="button" data-filter="${key}" aria-pressed="${index === 0 ? 'true' : 'false'}" class="work-filter-btn px-4 py-2.5 ${index === 0 ? 'bg-offwhite text-obsidian font-bold active' : 'bg-surface text-muted border border-hairline hover:border-offwhite hover:text-offwhite'} uppercase tracking-wider transition-colors cursor-pointer">${escapeHtml(label)}</button>`,
    )
    .join('');

  const cards = works
    .map((work, index) => {
      const cardAria = t('works.cardAria', { title: work.title, tag: work.tag, year: work.year });
      return `<article role="button" tabindex="0" aria-haspopup="dialog" aria-label="${escapeHtml(cardAria)}" data-category="${escapeHtml(work.category)}" data-work-index="${index}" class="work-card ${index === 4 ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'} group bg-surface border border-hairline hover:border-accent transition-all duration-300 cursor-pointer"><div class="${index === 4 ? 'lg:col-span-5 h-56 lg:h-auto lg:border-r' : 'h-56 sm:h-64'} bg-obsidian border-b border-hairline p-6 ${index % 2 ? 'blueprint-grid-volt' : 'blueprint-grid'} relative overflow-hidden flex items-center justify-center"><div class="absolute top-4 left-4 font-mono text-[11px] text-muted">FIG. 0${index + 1} // ${escapeHtml(work.tag.toUpperCase())}</div><div class="absolute top-4 right-4 font-mono text-[11px] px-2 py-0.5 bg-surface border border-hairline text-offwhite">${escapeHtml(work.year)}</div>${visual(work.visual)}</div><div class="${index === 4 ? 'lg:col-span-7' : ''} p-6 sm:p-8 flex-grow flex flex-col justify-between"><div><div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-accent mb-3"><span>// ${escapeHtml(work.tag)}</span><span class="text-muted">${escapeHtml(work.fact)}</span></div><h3 class="font-display text-2xl ${index === 4 ? 'sm:text-3xl' : ''} font-semibold text-offwhite group-hover:text-accent transition-colors mb-3">${escapeHtml(work.title)}</h3><p class="text-sm sm:text-base text-muted leading-relaxed mb-6 max-w-2xl">${escapeHtml(work.summary)}</p></div><div class="pt-4 border-t border-hairline flex flex-wrap gap-2 font-mono text-[11px] text-offwhite">${work.stack.map((item) => `<span class="px-2.5 py-1 bg-obsidian border border-hairline">${escapeHtml(item)}</span>`).join('')}</div></div></article>`;
    })
    .join('');

  return `<section id="works" class="border-b border-hairline py-20 sm:py-28"><div class="max-w-[1440px] mx-auto px-4 sm:px-8"><div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-hairline"><div><span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('works.eyebrow'))}</span><h2 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('works.heading'))}</h2></div><div id="work-filters" role="group" aria-label="${escapeHtml(t('works.filtersAria'))}" class="flex flex-wrap items-center gap-2 font-mono text-xs">${filters}</div></div><div id="works-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-10">${cards}</div></div></section>`;
}

export function renderProjectModal() {
  return `<div id="project-modal" class="fixed inset-0 z-50 bg-obsidian/90 hidden items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-summary" aria-hidden="true"><div class="bg-surface border border-hairlineLight max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto" tabindex="-1"><div class="flex items-center justify-between pb-4 mb-6 border-b border-hairline font-mono text-xs"><span id="modal-tag" class="text-accent font-bold">${escapeHtml(t('works.modalTag'))}</span><button type="button" id="modal-close" class="px-2.5 py-1 border border-hairline hover:border-offwhite text-offwhite flex items-center gap-1 cursor-pointer">${escapeHtml(t('common.close'))} <i data-lucide="x" class="w-3.5 h-3.5"></i></button></div><div class="space-y-5"><div class="flex items-center justify-between font-mono text-xs text-muted"><span id="modal-year">${escapeHtml(t('works.modalYearPlaceholder'))}</span><span id="modal-scope" class="text-volt">${escapeHtml(t('works.modalScopePlaceholder'))}</span></div><h3 id="modal-title" class="font-display text-2xl sm:text-3xl font-semibold text-offwhite"></h3><p id="modal-summary" class="text-sm sm:text-base text-muted leading-relaxed"></p><div class="bg-obsidian border border-hairline p-4 sm:p-5 space-y-3"><div class="font-mono text-xs text-offwhite uppercase tracking-wider">${escapeHtml(t('works.modalHighlights'))}</div><ul id="modal-highlights" class="space-y-2 text-xs sm:text-sm text-muted font-mono"></ul></div><div><div class="font-mono text-xs text-muted uppercase tracking-wider mb-2.5">${escapeHtml(t('works.modalStack'))}</div><div id="modal-stack" class="flex flex-wrap gap-2 font-mono text-xs text-offwhite"></div></div></div></div></div>`;
}
