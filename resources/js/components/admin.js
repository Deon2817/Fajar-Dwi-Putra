import { escapeHtml, formatDate, formatDateTime } from '../lib/utils.js';
import { isOwner, getArticleCover } from '../lib/store.js';

export function renderAdminPage({ user, articles, comments, users }) {
  const readers = users.filter((account) => !isOwner(account));
  const articleMap = new Map(articles.map((article) => [article.id, article]));
  const commentCountByArticle = comments.reduce((map, comment) => {
    map.set(comment.articleId, (map.get(comment.articleId) || 0) + 1);
    return map;
  }, new Map());

  const stats = [
    ['Articles', articles.length, 'Published journal entries', 'accent'],
    ['Comments', comments.length, 'Reader responses across all articles', 'volt'],
    ['Reader accounts', readers.length, 'Registered non-admin accounts', 'offwhite'],
  ]
    .map(([label, value, note, color]) => `
      <div class="p-6 bg-surface border border-hairline">
        <div class="font-mono text-[11px] text-muted uppercase tracking-widest">// ${label}</div>
        <div class="font-display text-4xl sm:text-5xl font-semibold mt-3 ${color === 'accent' ? 'text-accent' : color === 'volt' ? 'text-volt' : 'text-offwhite'}">${value}</div>
        <div class="font-mono text-[11px] text-muted mt-2">${note}</div>
      </div>`)
    .join('');

  const articleRows = articles.length
    ? articles
        .map((article) => {
          const commentCount = commentCountByArticle.get(article.id) || 0;
          const tags = (article.tags || []).map((tag) => `#${escapeHtml(tag)}`).join(' · ');
          const cover = getArticleCover(article);
          return `
            <div class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-center gap-4 min-w-0">
                ${cover ? `<img src="${escapeHtml(cover)}" alt="" class="hidden sm:block w-20 h-14 object-cover border border-hairline bg-obsidian shrink-0" loading="lazy" />` : ''}
                <div class="min-w-0">
                  <a href="#/articles/${encodeURIComponent(article.id)}" class="font-display text-lg font-semibold text-offwhite hover:text-accent transition-colors">${escapeHtml(article.title)}</a>
                  <div class="font-mono text-[11px] text-muted mt-1">${formatDate(article.createdAt)} · ${commentCount} comment${commentCount === 1 ? '' : 's'}${tags ? ` · ${tags}` : ''}</div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <a href="#/articles/${encodeURIComponent(article.id)}" class="px-3 py-2 border border-hairline hover:border-offwhite text-offwhite font-mono text-[11px] uppercase tracking-wider transition-colors inline-flex items-center gap-1.5">View <i data-lucide="arrow-up-right" class="w-3 h-3"></i></a>
                <button type="button" data-admin-delete-article="${escapeHtml(article.id)}" data-article-title="${escapeHtml(article.title)}" class="px-3 py-2 border border-hairline hover:border-accent hover:bg-accent hover:text-obsidian text-muted font-mono text-[11px] uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer">Delete <i data-lucide="trash-2" class="w-3 h-3"></i></button>
              </div>
            </div>`;
        })
        .join('')
    : `<div class="py-8 font-mono text-xs text-muted">// No articles published yet.</div>`;

  const readerRows = readers.length
    ? readers
        .map((reader) => `
          <div class="py-4 flex items-start justify-between gap-4">
            <div class="flex items-start gap-3 min-w-0">
              <span class="w-9 h-9 bg-obsidian border border-hairline flex items-center justify-center font-mono text-xs text-accent uppercase shrink-0">${escapeHtml(String(reader.name || '?').slice(0, 2))}</span>
              <div class="min-w-0">
                <div class="font-mono text-xs font-semibold text-offwhite truncate">${escapeHtml(reader.name)}</div>
                <div class="font-mono text-[11px] text-muted truncate">${escapeHtml(reader.email)}</div>
                <div class="font-mono text-[10px] text-volt mt-0.5">${escapeHtml(reader.serviceInterest || 'Reader')}</div>
              </div>
            </div>
            <span class="font-mono text-[10px] text-muted shrink-0">${formatDate(reader.createdAt)}</span>
          </div>`)
        .join('')
    : `<div class="py-8 font-mono text-xs text-muted">// No reader accounts registered yet.</div>`;

  const commentRows = comments.length
    ? [...comments]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .map((comment) => {
          const article = articleMap.get(comment.articleId);
          return `
            <div class="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span class="text-offwhite font-semibold">${escapeHtml(comment.author)}</span>
                  <span class="text-volt">// ${escapeHtml(comment.serviceInterest || 'Reader')}</span>
                  <span class="text-muted">${formatDateTime(comment.createdAt)}</span>
                </div>
                <div class="font-mono text-[11px] text-muted mt-1">On: ${article ? `<a href="#/articles/${encodeURIComponent(article.id)}" class="text-offwhite hover:text-accent underline underline-offset-4">${escapeHtml(article.title)}</a>` : '<span class="text-accent">deleted article</span>'}</div>
                <p class="text-sm text-muted leading-relaxed mt-3 whitespace-pre-line">${escapeHtml(comment.body)}</p>
              </div>
              <button type="button" data-admin-delete-comment="${escapeHtml(comment.id)}" class="px-3 py-2 border border-hairline hover:border-accent hover:bg-accent hover:text-obsidian text-muted font-mono text-[11px] uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start">Delete <i data-lucide="trash-2" class="w-3 h-3"></i></button>
            </div>`;
        })
        .join('')
    : `<div class="py-8 font-mono text-xs text-muted">// No comments yet.</div>`;

  return `
    <section class="min-h-screen">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <div class="pb-8 border-b border-hairline flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span class="font-mono text-xs text-volt uppercase tracking-widest block mb-3">// Admin console — Owner access</span>
            <h1 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">Admin Panel</h1>
            <p class="font-mono text-xs text-muted mt-4">Signed in as <span class="text-offwhite font-semibold">${escapeHtml(user.name)}</span> // ${escapeHtml(user.email)}</p>
            <p class="mt-4 p-4 bg-obsidian border border-volt font-mono text-[11px] text-muted leading-relaxed"><span class="text-volt font-bold">// Local demo mode</span> — accounts, articles, comments, and password changes are stored in this browser (localStorage). Owner checks run client-side for this demo; secure backend authentication (P0-01) is not active yet.</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <a href="#/articles" class="px-5 py-3 bg-surface hover:bg-surfaceHover border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2">Public journal <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-accent"></i></a>
            <a href="#/write" class="px-5 py-3 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2">Write article <i data-lucide="pen-line" class="w-3.5 h-3.5"></i></a>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8">${stats}</div>

        <div class="mt-12 pt-10 border-t border-hairline">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-hairline">
            <div>
              <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-2">// Article manager</span>
              <h2 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite">Published articles</h2>
            </div>
            <span class="font-mono text-[11px] text-muted">${articles.length} article${articles.length === 1 ? '' : 's'} total</span>
          </div>
          <div class="divide-y divide-hairline border-b border-hairline">${articleRows}</div>
        </div>

        <div class="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="lg:col-span-5 bg-surface border border-hairline p-6 sm:p-8">
            <span class="font-mono text-xs text-volt uppercase tracking-widest block mb-2">// Security</span>
            <h2 class="font-display text-2xl font-semibold text-offwhite">Change password</h2>
            <p class="text-muted text-sm mt-2 leading-relaxed">Update the password for the admin account. You will use the new password the next time you sign in.</p>
            <form id="admin-password-form" class="mt-6 space-y-5" novalidate>
              <div>
                <label for="admin-current-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">01 / Current password *</label>
                <input type="password" id="admin-current-password" required autocomplete="current-password" placeholder="Current password" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
              </div>
              <div>
                <label for="admin-new-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">02 / New password *</label>
                <input type="password" id="admin-new-password" required minlength="6" autocomplete="new-password" placeholder="Minimum 6 characters" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
              </div>
              <div>
                <label for="admin-confirm-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">03 / Confirm new password *</label>
                <input type="password" id="admin-confirm-password" required minlength="6" autocomplete="new-password" placeholder="Repeat new password" aria-describedby="admin-password-hint" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
                <p id="admin-password-hint" class="hidden mt-2 font-mono text-[11px] leading-relaxed" role="status" aria-live="polite"></p>
              </div>
              <p id="admin-password-error" class="hidden p-4 bg-obsidian border border-accent text-xs font-mono text-accent leading-relaxed"></p>
              <p id="admin-password-success" class="hidden p-4 bg-obsidian border border-volt text-xs font-mono text-volt leading-relaxed"></p>
              <button type="submit" class="w-full px-6 py-4 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50">Update password <i data-lucide="key-round" class="w-4 h-4"></i></button>
            </form>
          </div>

          <div class="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-8">
            <div class="flex items-center justify-between gap-4 pb-5 border-b border-hairline">
              <div>
                <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-2">// Accounts</span>
                <h2 class="font-display text-2xl font-semibold text-offwhite">Reader accounts</h2>
              </div>
              <span class="font-mono text-[11px] text-volt">${readers.length} registered</span>
            </div>
            <div class="divide-y divide-hairline">${readerRows}</div>
          </div>
        </div>

        <div class="mt-12 pt-10 border-t border-hairline">
          <div class="flex items-center justify-between gap-4 pb-5 border-b border-hairline">
            <div>
              <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-2">// Comment moderation</span>
              <h2 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite">All comments</h2>
            </div>
            <span class="font-mono text-[11px] text-muted">${comments.length} total</span>
          </div>
          <div class="divide-y divide-hairline border-b border-hairline">${commentRows}</div>
        </div>
      </div>
    </section>`;
}
