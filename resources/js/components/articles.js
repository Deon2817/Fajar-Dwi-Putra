import { escapeHtml, formatDate, formatDateTime, publicAsset } from '../lib/utils.js';
import { commentCount, getLocale, responseCount, t } from '../lib/i18n.js';
import { isOwner, getArticleCover } from '../lib/store.js';
import { siteConfig } from '../../../config/site.js';

function renderArticleBody(content) {
  return String(content || '')
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const imageMatch = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
      if (imageMatch) {
        const url = publicAsset(imageMatch[2]);
        if (url) {
          const caption = imageMatch[1].trim();
          return `<figure class="border border-hairline bg-surface p-2 sm:p-3">
            <img src="${escapeHtml(url)}" alt="${escapeHtml(caption || t('articles.detail.figureAlt'))}" class="w-full h-auto max-h-[440px] object-cover border border-hairline" loading="lazy" />
            ${caption ? `<figcaption class="font-mono text-[11px] text-muted mt-2 px-1">// ${escapeHtml(caption)}</figcaption>` : ''}
          </figure>`;
        }
      }
      if (block.startsWith('## ')) {
        return `<h2 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite pt-2">${escapeHtml(block.slice(3))}</h2>`;
      }
      return `<p class="text-muted text-base leading-relaxed">${escapeHtml(block).replace(/\n/g, '<br>')}</p>`;
    })
    .join('');
}

export function renderArticlesPage(articles, comments, currentUser) {
  const locale = getLocale();
  const cards = articles
    .map((article) => {
      const count = comments.filter((comment) => comment.articleId === article.id).length;
      const tags = (article.tags || [])
        .map((tag) => `<span class="px-2 py-0.5 border border-hairline text-muted">#${escapeHtml(tag)}</span>`)
        .join('');
      const cover = getArticleCover(article);
      const coverMarkup = cover
        ? `<div class="h-44 sm:h-52 overflow-hidden border-b border-hairline bg-obsidian">
            <img src="${escapeHtml(cover)}" alt="${escapeHtml(article.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          </div>`
        : '';
      return `
        <article class="work-card group bg-surface border border-hairline hover:border-accent transition-all duration-300 overflow-hidden">
          <a href="#/articles/${encodeURIComponent(article.id)}" class="flex flex-col h-full">
            ${coverMarkup}
            <div class="p-6 sm:p-8 flex flex-col flex-grow">
              <div class="flex items-center justify-between gap-3 font-mono text-[11px] text-muted mb-4">
                <span class="text-accent uppercase tracking-wider">${formatDate(article.createdAt, locale)}</span>
                <span>${commentCount(count)}</span>
              </div>
              <div class="flex flex-wrap gap-2 mb-4 font-mono text-[11px]">${tags}</div>
              <h2 class="font-display text-2xl sm:text-3xl font-semibold text-offwhite group-hover:text-accent transition-colors leading-tight mb-3">${escapeHtml(article.title)}</h2>
              <p class="text-sm text-muted leading-relaxed mb-6 flex-grow">${escapeHtml(article.excerpt)}</p>
              <div class="pt-4 border-t border-hairline flex items-center justify-between gap-3 font-mono text-xs">
                <span class="text-offwhite">${escapeHtml(article.author)}</span>
                <span class="text-accent inline-flex items-center gap-1.5">${escapeHtml(t('common.readArticle'))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span>
              </div>
            </div>
          </a>
        </article>`;
    })
    .join('');

  const writeAction = isOwner(currentUser)
    ? `<a href="#/write" class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('common.writeArticle'))} <i data-lucide="pen-line" class="w-4 h-4"></i></a>`
    : currentUser
      ? ''
      : `<a href="#/login" class="px-6 py-3.5 bg-surface hover:bg-surfaceHover border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('articles.list.signInToComment'))} <i data-lucide="log-in" class="w-4 h-4 text-accent"></i></a>`;

  return `
    <section class="min-h-screen">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <div class="pb-10 border-b border-hairline flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('articles.list.eyebrow'))}</span>
            <h1 class="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('articles.list.heading'))}</h1>
            <p class="text-muted text-sm sm:text-base max-w-xl mt-4">${escapeHtml(t('articles.list.intro'))}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">${writeAction}</div>
        </div>
        ${
          articles.length
            ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-10">${cards}</div>`
            : `<div class="mt-10 p-10 bg-surface border border-hairline font-mono text-xs text-muted text-center">${escapeHtml(t('articles.list.noArticles'))}</div>`
        }
      </div>
    </section>`;
}

export function renderArticlePage(article, comments, currentUser) {
  const locale = getLocale();
  const tags = (article.tags || [])
    .map((tag) => `<span class="px-2.5 py-1 bg-obsidian border border-hairline text-muted">#${escapeHtml(tag)}</span>`)
    .join('');
  const cover = getArticleCover(article);
  const coverMarkup = cover
    ? `<figure class="mt-8 border border-hairline bg-surface p-2 sm:p-3">
        <img src="${escapeHtml(cover)}" alt="${escapeHtml(article.title)}" class="w-full h-auto max-h-[520px] object-cover border border-hairline" />
      </figure>`
    : '';

  const commentItems = comments.length
    ? comments
        .map((comment) => `
          <div class="p-5 sm:p-6 bg-surface border border-hairline">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 bg-obsidian border border-hairline flex items-center justify-center font-mono text-xs text-accent uppercase shrink-0">${escapeHtml(String(comment.author || '?').slice(0, 2))}</span>
                <div>
                  <div class="font-mono text-xs font-semibold text-offwhite">${escapeHtml(comment.author)}</div>
                  <div class="font-mono text-[10px] text-volt">${escapeHtml(comment.serviceInterest || t('common.reader'))}</div>
                </div>
              </div>
              <span class="font-mono text-[11px] text-muted">${formatDateTime(comment.createdAt, locale)}</span>
            </div>
            <p class="text-sm text-muted leading-relaxed whitespace-pre-line">${escapeHtml(comment.body)}</p>
          </div>`)
        .join('')
    : `<div class="p-6 bg-surface border border-hairline font-mono text-xs text-muted">${escapeHtml(t('articles.detail.noComments'))}</div>`;

  const commentForm = currentUser
    ? `
      <form id="comment-form" data-article-id="${escapeHtml(article.id)}" class="space-y-4">
        <div class="font-mono text-xs text-muted">${escapeHtml(t('articles.detail.commentingAs'))} <span class="text-offwhite font-semibold">${escapeHtml(currentUser.name)}</span> <span class="text-volt">// ${escapeHtml(currentUser.serviceInterest)}</span></div>
        <textarea id="comment-body" aria-label="${escapeHtml(t('articles.detail.commentLabel'))}" rows="4" required maxlength="2000" placeholder="${escapeHtml(t('articles.detail.commentPlaceholderAuthed'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors resize-y"></textarea>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p id="comment-error" class="hidden font-mono text-xs text-accent"></p>
          <button type="submit" class="px-6 py-3 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2 cursor-pointer">${escapeHtml(t('articles.detail.postComment'))} <i data-lucide="send" class="w-3.5 h-3.5"></i></button>
        </div>
      </form>`
    : `
      <form id="comment-form" data-article-id="${escapeHtml(article.id)}" class="space-y-4">
        <div class="p-4 bg-obsidian border border-hairline font-mono text-xs text-muted leading-relaxed">
          <span class="text-volt">${escapeHtml(t('articles.detail.signInRequiredTitle'))}</span><br>
          ${escapeHtml(t('articles.detail.signInRequiredBefore'))} <a href="#/login" class="text-offwhite hover:text-accent underline underline-offset-4">${escapeHtml(t('articles.detail.signInLink'))}</a>${escapeHtml(t('articles.detail.signInRequiredAfter'))}.
        </div>
        <textarea id="comment-body" aria-label="${escapeHtml(t('articles.detail.commentLabel'))}" rows="4" required maxlength="2000" placeholder="${escapeHtml(t('articles.detail.commentPlaceholderGuest'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors resize-y"></textarea>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p id="comment-error" class="hidden font-mono text-xs text-accent"></p>
          <button type="submit" class="px-6 py-3 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2 cursor-pointer">${escapeHtml(t('articles.detail.postComment'))} <i data-lucide="send" class="w-3.5 h-3.5"></i></button>
        </div>
      </form>`;

  return `
    <section class="min-h-screen">
      <div class="max-w-[1040px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(t('articles.detail.allArticles'))}</a>
        <article class="mt-8">
          <div class="flex flex-wrap gap-2 font-mono text-[11px] mb-5">${tags}</div>
          <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-offwhite leading-[1.05]">${escapeHtml(article.title)}</h1>
          <div class="mt-6 pb-6 border-b border-hairline flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
            <span class="text-offwhite">${escapeHtml(article.author)}</span>
            <span class="text-accent">${formatDate(article.createdAt, locale)}</span>
            <span>${commentCount(comments.length)}</span>
            <button type="button" data-share-article="${escapeHtml(article.id)}" class="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline hover:border-accent text-muted hover:text-accent font-mono text-xs transition-colors cursor-pointer" aria-label="${escapeHtml(t('articles.detail.shareAria'))}">
              <i data-lucide="share-2" class="w-3.5 h-3.5"></i> ${escapeHtml(t('articles.detail.share'))}
            </button>
          </div>
          ${coverMarkup}
          <p class="mt-8 text-lg sm:text-xl text-offwhite/90 leading-relaxed font-medium">${escapeHtml(article.excerpt)}</p>
          <div class="mt-8 space-y-5">${renderArticleBody(article.content)}</div>
        </article>
        <section class="mt-16 pt-10 border-t border-hairline">
          <div class="flex items-center justify-between gap-4 pb-5 border-b border-hairline font-mono text-xs">
            <span class="text-offwhite uppercase tracking-widest">${escapeHtml(t('articles.detail.discussion'))}</span>
            <span class="text-volt">${responseCount(comments.length)}</span>
          </div>
          <div class="mt-6 space-y-4">${commentItems}</div>
          <div class="mt-8 p-5 sm:p-6 bg-surface border border-hairline">
            <div class="font-mono text-xs text-offwhite uppercase tracking-widest pb-4 mb-5 border-b border-hairline">${escapeHtml(t('articles.detail.leaveComment'))}</div>
            ${commentForm}
          </div>
        </section>
      </div>
    </section>`;
}

export function renderWritePage(currentUser) {
  if (!isOwner(currentUser)) {
    const isLoggedIn = Boolean(currentUser);
    const actions = isLoggedIn
      ? `<button type="button" data-auth-logout class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5 cursor-pointer">${escapeHtml(t('articles.write.signOutSwitch'))} <i data-lucide="log-out" class="w-4 h-4"></i></button>
         <a href="#/articles" class="px-6 py-3.5 bg-obsidian border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('common.backToArticles'))} <i data-lucide="arrow-left" class="w-4 h-4 text-accent"></i></a>`
      : `<a href="#/login" class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('articles.write.ownerSignIn'))} <i data-lucide="log-in" class="w-4 h-4"></i></a>
         <a href="#/articles" class="px-6 py-3.5 bg-obsidian border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('common.backToArticles'))} <i data-lucide="arrow-left" class="w-4 h-4 text-accent"></i></a>`;
    return `
      <section class="min-h-screen">
        <div class="max-w-[900px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
          <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(t('common.backToArticles'))}</a>
          <div class="mt-8 p-8 sm:p-12 bg-surface border border-hairline text-center">
            <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('articles.write.restrictedEyebrow'))}</span>
            <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t(isLoggedIn ? 'articles.write.restrictedLoggedInHeading' : 'articles.write.restrictedGuestHeading'))}</h1>
            <p class="text-muted text-sm sm:text-base leading-relaxed max-w-lg mx-auto mt-4">${escapeHtml(t('articles.write.restrictedBefore'))} <span class="text-offwhite font-semibold">${escapeHtml(siteConfig.name)}</span> (${escapeHtml(siteConfig.email)}). ${escapeHtml(t('articles.write.restrictedAfter'))}</p>
            ${isLoggedIn ? `<p class="mt-3 font-mono text-[11px] text-muted">${escapeHtml(t('articles.write.currentlySignedIn', { name: currentUser.name, email: currentUser.email }))}</p>` : ''}
            <div class="mt-8 flex flex-wrap items-center justify-center gap-3">${actions}</div>
          </div>
        </div>
      </section>`;
  }

  return `
    <section class="min-h-screen">
      <div class="max-w-[1040px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(t('common.backToArticles'))}</a>
        <div class="mt-8 mb-8 pb-8 border-b border-hairline">
          <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('articles.write.eyebrow', { name: currentUser.name }))}</span>
          <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('articles.write.heading'))}</h1>
          <p class="text-muted text-sm sm:text-base mt-3">${escapeHtml(t('articles.write.introBefore'))} <span class="font-mono text-offwhite">## </span> ${escapeHtml(t('articles.write.introMiddle'))} <span class="font-mono text-offwhite">![Caption](image-url)</span>.</p>
        </div>
        <form id="write-form" class="bg-surface border border-hairline p-6 sm:p-10 space-y-6" novalidate>
          <div>
            <label for="article-title" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('articles.write.titleLabel'))}</label>
            <input type="text" id="article-title" required minlength="4" maxlength="140" placeholder="${escapeHtml(t('articles.write.titlePlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
          </div>
          <div>
            <label for="article-excerpt" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('articles.write.excerptLabel'))}</label>
            <input type="text" id="article-excerpt" required minlength="10" maxlength="240" placeholder="${escapeHtml(t('articles.write.excerptPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
          </div>
          <div>
            <label for="article-tags" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('articles.write.tagsLabel'))}</label>
            <input type="text" id="article-tags" placeholder="${escapeHtml(t('articles.write.tagsPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
            <p class="font-mono text-[11px] text-muted mt-2">${escapeHtml(t('articles.write.tagsHint'))}</p>
          </div>
          <div>
            <label for="article-cover" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('articles.write.coverLabel'))}</label>
            <input type="text" id="article-cover" placeholder="${escapeHtml(t('articles.write.coverPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors" />
            <div class="mt-3 flex flex-col sm:flex-row sm:items-center gap-3">
              <label for="article-cover-file" class="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-obsidian border border-hairlineLight hover:border-accent text-offwhite font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer">
                <i data-lucide="image" class="w-3.5 h-3.5 text-accent"></i> ${escapeHtml(t('articles.write.uploadImage'))}
                <input type="file" id="article-cover-file" accept="image/*" class="hidden" />
              </label>
              <span class="font-mono text-[11px] text-muted">${escapeHtml(t('articles.write.uploadHint'))}</span>
            </div>
            <div id="article-cover-preview-wrap" class="hidden mt-4 border border-hairline bg-obsidian p-2">
              <img id="article-cover-preview" alt="${escapeHtml(t('articles.write.coverPreviewAlt'))}" class="w-full h-48 sm:h-56 object-cover" />
            </div>
          </div>
          <div>
            <label for="article-content" class="block font-mono text-xs text-muted uppercase tracking-wider mb-2">${escapeHtml(t('articles.write.contentLabel'))}</label>
            <textarea id="article-content" rows="14" required minlength="20" placeholder="${escapeHtml(t('articles.write.contentPlaceholder'))}" class="w-full bg-obsidian border border-hairline focus:border-accent px-4 py-3 text-sm text-offwhite placeholder-muted outline-none transition-colors resize-y leading-relaxed"></textarea>
          </div>
          <p id="write-error" class="hidden p-4 bg-obsidian border border-accent text-xs font-mono text-accent leading-relaxed"></p>
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button type="submit" class="px-8 py-4 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer">${escapeHtml(t('articles.write.publish'))} <i data-lucide="send" class="w-4 h-4"></i></button>
            <span class="font-mono text-[11px] text-muted">${escapeHtml(t('articles.write.publishedAs', { name: currentUser.name }))}</span>
          </div>
        </form>
      </div>
    </section>`;
}
