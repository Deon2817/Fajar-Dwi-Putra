import { escapeHtml, formatDate } from '../lib/utils.js';
import { commentCount, getLocale, t } from '../lib/i18n.js';
import { refreshIcons } from '../lib/icons.js';
import { getArticles, getAllComments, getArticleCover } from '../lib/store.js';

const LATEST_LIMIT = 3;

function sortNewestFirst(articles) {
  return [...articles].sort((a, b) => {
    const timeA = new Date(a.createdAt || 0).getTime() || 0;
    const timeB = new Date(b.createdAt || 0).getTime() || 0;
    return timeB - timeA;
  });
}

function countComments(comments, articleId) {
  return comments.filter((comment) => comment.articleId === articleId).length;
}

function renderTags(article) {
  return (article.tags || [])
    .slice(0, 3)
    .map((tag) => `<span class="px-2 py-0.5 border border-hairline text-muted">#${escapeHtml(tag)}</span>`)
    .join('');
}

function renderFeaturedArticle(article, comments) {
  const count = countComments(comments, article.id);
  const cover = getArticleCover(article);
  const tags = renderTags(article);
  const locale = getLocale();

  return `
    <article class="article-summary-card group bg-surface border border-hairline hover:border-accent transition-all duration-300 overflow-hidden lg:col-span-7">
      <a href="#/articles/${encodeURIComponent(article.id)}" class="flex flex-col h-full">
        <div class="relative h-60 sm:h-80 overflow-hidden border-b border-hairline bg-obsidian">
          <img src="${escapeHtml(cover)}" alt="${escapeHtml(article.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          <span class="absolute top-4 left-4 px-2.5 py-1 bg-accent text-obsidian font-mono text-[10px] font-bold uppercase tracking-widest">${escapeHtml(t('latestArticles.newest'))}</span>
        </div>
        <div class="p-6 sm:p-8 flex flex-col flex-grow">
          <div class="flex items-center justify-between gap-3 font-mono text-[11px] text-muted mb-4">
            <span class="text-accent uppercase tracking-wider">${formatDate(article.createdAt, locale)}</span>
            <span>${commentCount(count)}</span>
          </div>
          ${tags ? `<div class="flex flex-wrap gap-2 mb-4 font-mono text-[11px]">${tags}</div>` : ''}
          <h3 class="font-display text-2xl sm:text-4xl font-semibold text-offwhite group-hover:text-accent transition-colors leading-tight mb-3">${escapeHtml(article.title)}</h3>
          <p class="text-sm sm:text-base text-muted leading-relaxed mb-6 flex-grow">${escapeHtml(article.excerpt)}</p>
          <div class="pt-4 border-t border-hairline flex items-center justify-between gap-3 font-mono text-xs">
            <span class="text-offwhite">${escapeHtml(article.author)}</span>
            <span class="text-accent inline-flex items-center gap-1.5">${escapeHtml(t('common.readArticle'))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span>
          </div>
        </div>
      </a>
    </article>`;
}

function renderSideArticle(article, comments) {
  const count = countComments(comments, article.id);
  const cover = getArticleCover(article);
  const locale = getLocale();

  return `
    <article class="article-summary-card group bg-surface border border-hairline hover:border-accent transition-colors">
      <a href="#/articles/${encodeURIComponent(article.id)}" class="flex gap-4 p-4 sm:p-5 h-full">
        <div class="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden border border-hairline bg-obsidian">
          <img src="${escapeHtml(cover)}" alt="${escapeHtml(article.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        </div>
        <div class="min-w-0 flex flex-col">
          <div class="font-mono text-[10px] text-accent uppercase tracking-wider mb-1.5">${formatDate(article.createdAt, locale)}</div>
          <h3 class="font-display text-base sm:text-xl font-semibold text-offwhite group-hover:text-accent transition-colors leading-snug mb-2">${escapeHtml(article.title)}</h3>
          <p class="text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">${escapeHtml(article.excerpt)}</p>
          <div class="mt-auto pt-3 flex items-center justify-between gap-2 font-mono text-[10px] text-muted">
            <span class="truncate">${escapeHtml(article.author)}</span>
            <span class="shrink-0">${commentCount(count)}</span>
          </div>
        </div>
      </a>
    </article>`;
}

export function renderLatestArticles(articles = [], comments = []) {
  const sorted = sortNewestFirst(articles);
  const latest = sorted.slice(0, LATEST_LIMIT);
  const [featured, ...rest] = latest;

  const allLink = `
    <a href="#/articles" class="px-5 py-3 bg-surface hover:bg-surfaceHover border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5 shrink-0">
      ${escapeHtml(t('common.allArticles'))} <span class="text-volt">[${sorted.length}]</span> <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-accent"></i>
    </a>`;

  const body = featured
    ? `<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pt-10">
        ${renderFeaturedArticle(featured, comments)}
        ${rest.length ? `<div class="lg:col-span-5 flex flex-col gap-6 sm:gap-8">${rest.map((article) => renderSideArticle(article, comments)).join('')}</div>` : ''}
      </div>`
    : `<div class="mt-10 p-10 bg-surface border border-hairline font-mono text-xs text-muted text-center">${escapeHtml(t('latestArticles.noArticles'))}</div>`;

  return `
    <section id="latest-articles" class="border-b border-hairline py-20 sm:py-28">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div class="pb-10 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('latestArticles.eyebrow'))}</span>
            <h2 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('latestArticles.heading'))}</h2>
            <p class="text-muted text-sm sm:text-base max-w-xl mt-4">${escapeHtml(t('latestArticles.intro'))}</p>
          </div>
          ${allLink}
        </div>
        ${body}
      </div>
    </section>`;
}

export function refreshLatestArticles() {
  const mount = document.getElementById('latest-articles-mount');
  if (!mount) return;
  mount.innerHTML = renderLatestArticles(getArticles(), getAllComments());
  refreshIcons(mount);
}
