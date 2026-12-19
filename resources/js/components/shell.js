export function renderShell(content) {
  return `
    <div id="toast-notification" role="status" aria-live="polite" aria-atomic="true" class="fixed bottom-6 right-6 z-50 transform translate-y-28 opacity-0 transition-all duration-300 pointer-events-none">
      <div class="bg-surface border border-accent/60 text-offwhite px-5 py-4 shadow-2xl flex items-center gap-3.5 max-w-sm">
        <div class="w-8 h-8 bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shrink-0"><i data-lucide="terminal" class="w-4 h-4"></i></div>
        <div><p id="toast-title" class="font-mono text-xs uppercase tracking-wider font-semibold text-offwhite">Action confirmed</p><p id="toast-message" class="text-xs text-muted mt-0.5">Copied to clipboard.</p></div>
      </div>
    </div>
    ${content}
  `;
}
