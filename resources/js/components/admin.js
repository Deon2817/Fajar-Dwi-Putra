import { escapeHtml, formatDate, formatDateTime } from '../lib/utils.js';
import { articleTotal, commentCount as formatCommentCount, getLocale, t } from '../lib/i18n.js';
import { isOwner, getArticleCover } from '../lib/store.js';

export function renderAdminPage({ user, articles, comments, users }) {
  const locale = getLocale();
  const readers = users.filter((account) => !isOwner(account));
  const articleMap = new Map(articles.map((article) => [article.id, article]));
  const commentCountByArticle = comments.reduce((map, comment) => {
    map.set(comment.articleId, (map.get(comment.articleId) || 0) + 1);
    return map;
  }, new Map());

  const stats = [
    [t('admin.statArticles'), articles.length, t('admin.statArticlesNote'), 'accent'],
    [t('admin.statComments'), comments.length, t('admin.statCommentsNote'), 'volt'],
    [t('admin.statReaders'), readers.length, t('admin.statReadersNote'), 'offwhite'],
  ]
    .map(([label, value, note, color]) => `
      <div class="p-6 bg-surface border border-hairline">
        <div class="font-mono text-[11px] text-muted uppercase tracking-widest">// ${escapeHtml(label)}</div>
        <div class="font-display text-4xl sm:text-5xl font-semibold mt-3 ${color === 'accent' ? 'text-accent' : color === 'volt' ? 'text-volt' : 'text-offwhite'}">${value}</div>
        <div class="font-mono text-[11px] text-muted mt-2">${escapeHtml(note)}</div>
      </div>`)
    .join('');

  const articleRows = articles.length
    ? articles
        .map((article) => {
          const count = commentCountByArticle.get(article.id) || 0;
          const tags = (article.tags || []).map((tag) => `#${escapeHtml(tag)}`).join(' · ');
          const cover = getArticleCover(article);
          return `
            <div class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-center gap-4 min-w-0">
                ${cover ? `<img src="${escapeHtml(cover)}" alt="" class="hidden sm:block w-20 h-14 object-cover border border-hairline bg-obsidian shrink-0" loading="lazy" />` : ''}
                <div class="min-w-0">
                  <a href="#/articles/${encodeURIComponent(article.id)}" class="font-display text-lg font-semibold text-offwhite hover:text-accent transition-colors">${escapeHtml(article.title)}</a>
                  <div class="font-mono text-[11px] text-muted mt-1">${formatDate(article.createdAt, locale)} · ${formatCommentCount(count)}${tags ? ` · ${tags}` : ''}</div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <a href="#/articles/${encodeURIComponent(article.id)}" class="px-3 py-2 border border-hairline hover:border-offwhite text-offwhite font-mono text-[11px] uppercase tracking-wider transition-colors inline-flex items-center gap-1.5">${escapeHtml(t('admin.view'))} <i data-lucide="arrow-up-right" class="w-3 h-3"></i></a>
                <button type="button" data-admin-delete-article="${escapeHtml(article.id)}" data-article-title="${escapeHtml(article.title)}" class="px-3 py-2 border border-hairline hover:border-accent hover:bg-accent hover:text-obsidian text-muted font-mono text-[11px] uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer">${escapeHtml(t('admin.delete'))} <i data-lucide="trash-2" class="w-3 h-3"></i></button>
              </div>
            </div>`;
        })
        .join('')
    : `<div class="py-8 font-mono text-xs text-muted">${escapeHtml(t('admin.noArticles'))}</div>`;

  const readerRows = readers.length
    ? readers
        .map((reader) => `
          <div class="py-4 flex items-start justify-between gap-4">
            <div class="flex items-start gap-3 min-w-0">
              <span class="w-9 h-9 bg-obsidian border border-hairline flex items-center justify-center font-mono text-xs text-accent uppercase shrink-0">${escapeHtml(String(reader.name || '?').slice(0, 2))}</span>
              <div class="min-w-0">
                <div class="font-mono text-xs font-semibold text-offwhite truncate">${escapeHtml(reader.name)}</div>
                <div class="font-mono text-[11px] text-muted truncate">${escapeHtml(reader.email)}</div>
                <div class="font-mono text-[10px] text-volt mt-0.5">${escapeHtml(reader.serviceInterest || t('common.reader'))}</div>
              </div>
            </div>
            <span class="font-mono text-[10px] text-muted shrink-0">${formatDate(reader.createdAt, locale)}</span>
          </div>`)
        .join('')
    : `<div class="py-8 font-mono text-xs text-muted">${escapeHtml(t('admin.noReaders'))}</div>`;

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
                  <span class="text-volt">// ${escapeHtml(comment.serviceInterest || t('common.reader'))}</span>
                  <span class="text-muted">${formatDateTime(comment.createdAt, locale)}</span>
                </div>
                <div class="font-mono text-[11px] text-muted mt-1">${escapeHtml(t('admin.commentOn'))} ${article ? `<a href="#/articles/${encodeURIComponent(article.id)}" class="text-offwhite hover:text-accent underline underline-offset-4">${escapeHtml(article.title)}</a>` : `<span class="text-accent">${escapeHtml(t('admin.deletedArticle'))}</span>`}</div>
                <p class="text-sm text-muted leading-relaxed mt-3 whitespace-pre-line">${escapeHtml(comment.body)}</p>
              </div>
              <button type="button" data-admin-delete-comment="${escapeHtml(comment.id)}" class="px-3 py-2 border border-hairline hover:border-accent hover:bg-accent hover:text-obsidian text-muted font-mono text-[11px] uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start">${escapeHtml(t('admin.delete'))} <i data-lucide="trash-2" class="w-3 h-3"></i></button>
            </div>`;
        })
        .join('')
    : `<div class="py-8 font-mono text-xs text-muted">${escapeHtml(t('admin.noComments'))}</div>`;

  return `
    <section class="min-h-screen">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <div class="pb-8 border-b border-hairline flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span class="font-mono text-xs text-volt uppercase tracking-widest block mb-3">${escapeHtml(t('admin.eyebrow'))}</span>
            <h1 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('admin.heading'))}</h1>
            <p class="font-mono text-xs text-muted mt-4">${escapeHtml(t('admin.signedInAs'))} <span class="text-offwhite font-semibold">${escapeHtml(user.name)}</span> // ${escapeHtml(user.email)}</p>
            <p class="mt-4 p-4 bg-obsidian border border-volt font-mono text-[11px] text-muted leading-relaxed"><span class="text-volt font-bold">${escapeHtml(t('admin.demoBold'))}</span> ${escapeHtml(t('admin.demoText'))}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <a href="#/articles" class="px-5 py-3 bg-surface hover:bg-surfaceHover border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2">${escapeHtml(t('admin.publicJournal'))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-accent"></i></a>
            <a href="#/write" class="px-5 py-3 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2">${escapeHtml(t('common.writeArticle'))} <i data-lucide="pen-line" class="w-3.5 h-3.5"></i></a>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8">${stats}</div>

        <div class="mt-12 pt-10 border-t border-hairline">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-hairline">
            <div>
              <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-2">${escapeHtml(t('admin.articleManagerEyebrow'))}</span>
              <h2 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite">${escapeHtml(t('admin.publishedArticles'))}</h2>
            </div>
            <span class="font-mono text-[11px] text-muted">${escapeHtml(articleTotal(articles.length))}</span>
          </div>
          <div class="divide-y divide-hairline border-b border-hairline">${articleRows}</div>
        </div>

        <div class="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="lg:col-span-5 bg-surface border border-hairline p-6 sm:p-8">
            <span class="font-mono text-xs text-volt uppercase tracking-widest block mb-2">${escapeHtml(t('admin.securityEyebrow'))}</span>
            <h2 class="font-display text-2xl font-semibold text-offwhite">${escapeHtml(t('admin.changePassword'))}</h2>
            <p class="text-muted text-sm mt-2 leading-relaxed">${escapeHtml(t('admin.changePasswordText'))}</p>
            <form id="admin-password-form" class="mt-6 space-y-5" novalidate>
              <div>
                <label for="admin-current-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('admin.currentPasswordLabel'))}</label>
                <input type="password" id="admin-current-password" required autocomplete="current-password" placeholder="${escapeHtml(t('admin.currentPasswordPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
              </div>
              <div>
                <label for="admin-new-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('admin.newPasswordLabel'))}</label>
                <input type="password" id="admin-new-password" required minlength="6" autocomplete="new-password" placeholder="${escapeHtml(t('admin.newPasswordPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
              </div>
              <div>
                <label for="admin-confirm-password" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('admin.confirmPasswordLabel'))}</label>
                <input type="password" id="admin-confirm-password" required minlength="6" autocomplete="new-password" placeholder="${escapeHtml(t('admin.confirmPasswordPlaceholder'))}" aria-describedby="admin-password-hint" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
                <p id="admin-password-hint" class="hidden mt-2 font-mono text-[11px] leading-relaxed" role="status" aria-live="polite"></p>
              </div>
              <p id="admin-password-error" class="hidden p-4 bg-obsidian border border-accent text-xs font-mono text-accent leading-relaxed"></p>
              <p id="admin-password-success" class="hidden p-4 bg-obsidian border border-volt text-xs font-mono text-volt leading-relaxed"></p>
              <button type="submit" class="w-full px-6 py-4 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50">${escapeHtml(t('admin.updatePassword'))} <i data-lucide="key-round" class="w-4 h-4"></i></button>
            </form>
          </div>

          <div class="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-8">
            <div class="flex items-center justify-between gap-4 pb-5 border-b border-hairline">
              <div>
                <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-2">${escapeHtml(t('admin.accountsEyebrow'))}</span>
                <h2 class="font-display text-2xl font-semibold text-offwhite">${escapeHtml(t('admin.readerAccounts'))}</h2>
              </div>
              <span class="font-mono text-[11px] text-volt">${escapeHtml(t('admin.registered', { count: readers.length }))}</span>
            </div>
            <div class="divide-y divide-hairline">${readerRows}</div>
          </div>
        </div>

        <div class="mt-12 pt-10 border-t border-hairline">
          <div class="flex items-center justify-between gap-4 pb-5 border-b border-hairline">
            <div>
              <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-2">${escapeHtml(t('admin.commentsEyebrow'))}</span>
              <h2 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite">${escapeHtml(t('admin.allComments'))}</h2>
            </div>
            <span class="font-mono text-[11px] text-muted">${escapeHtml(t('admin.commentsTotal', { count: comments.length }))}</span>
          </div>
          <div class="divide-y divide-hairline border-b border-hairline">${commentRows}</div>
        </div>
      </div>
    </section>`;
}
