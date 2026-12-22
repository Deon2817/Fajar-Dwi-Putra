import { escapeHtml } from '../lib/utils.js';
import { t } from '../lib/i18n.js';

export function renderShell(content) {
  const topLabel = t('toast.backToTopAria');
  return `
    <div id="toast-notification" role="status" aria-live="polite" aria-atomic="true" class="fixed bottom-24 right-6 z-50 transform translate-y-28 opacity-0 transition-all duration-300 pointer-events-none">
      <div class="bg-surface border border-accent/60 text-offwhite px-5 py-4 shadow-2xl flex items-center gap-3.5 max-w-sm">
        <div class="w-8 h-8 bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shrink-0"><i data-lucide="terminal" class="w-4 h-4"></i></div>
        <div><p id="toast-title" class="font-mono text-xs uppercase tracking-wider font-semibold text-offwhite">${escapeHtml(t('toast.defaultTitle'))}</p><p id="toast-message" class="text-xs text-muted mt-0.5">${escapeHtml(t('toast.defaultMessage'))}</p></div>
      </div>
    </div>
    <button type="button" id="floating-back-to-top" data-back-top aria-label="${escapeHtml(topLabel)}" title="${escapeHtml(topLabel)}" aria-hidden="true" inert class="fixed bottom-6 right-6 z-40 w-12 h-12 bg-surface border border-hairlineLight hover:border-accent hover:bg-accent text-offwhite hover:text-white shadow-2xl flex items-center justify-center transition-all duration-300 opacity-0 translate-y-4 pointer-events-none cursor-pointer">
      <i data-lucide="arrow-up" class="w-5 h-5"></i>
    </button>
    ${content}
  `;
}
