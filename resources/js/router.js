import {
  getCurrentUser,
  isOwner,
  getArticles,
  getArticle,
  getAllComments,
  getComments,
  addComment,
  addArticle,
  deleteArticle,
  deleteComment,
  changePassword,
  getReaderAccounts,
  signupUser,
  loginUser,
  logoutUser,
  enableLocalOwnerDemo,
  getPendingComment,
  setPendingComment,
  clearPendingComment,
  getArticleCover,
} from './lib/store.js';
import { escapeHtml, readImageFile, sanitizeImageUrl } from './lib/utils.js';
import { getLocale, t } from './lib/i18n.js';
import { refreshIcons } from './lib/icons.js';
import { absoluteAsset, applyRouteMeta, siteUrl, shareUrl } from './lib/seo.js';
import { renderArticlesPage, renderArticlePage, renderWritePage } from './components/articles.js';
import { refreshLatestArticles } from './components/latestArticles.js';
import { renderAuthPage } from './components/auth.js';
import { renderAdminPage } from './components/admin.js';
import { renderPrivacyPage, renderTermsPage } from './components/legal.js';
import { showToast } from '../../bootstrap/app.js';

function renderNotFound(title, message) {
  return `
    <section class="min-h-screen">
      <div class="max-w-[900px] mx-auto px-4 sm:px-8 py-20 text-center">
        <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('messages.notFoundEyebrow'))}</span>
        <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(title)}</h1>
        <p class="text-muted text-sm sm:text-base mt-4">${escapeHtml(message)}</p>
        <a href="#/articles" class="mt-8 px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('common.browseArticles'))} <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>
      </div>
    </section>`;
}

function showInlineError(element, message) {
  if (!element) return;
  element.textContent = message;
  element.classList.remove('hidden');
}

export function initRouter({ config, services }) {
  const homeView = document.getElementById('home-view');
  const subpage = document.getElementById('subpage-view');
  if (!homeView || !subpage) return;

  let isInitialRoute = true;
  let lastRouteWasSubpage = false;

  const webPageLd = (name, description, hashPath) => ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: shareUrl(hashPath),
    inLanguage: getLocale(),
    isPartOf: { '@type': 'WebSite', name: `${config.brand} — ${config.name} Portfolio`, url: siteUrl() },
  });

  const applyHomeMeta = () => {
    applyRouteMeta({
      title: t('meta.homeTitle'),
      description: t('meta.homeDescription'),
      hashPath: '/',
      type: 'website',
      jsonLd: webPageLd(t('meta.homeTitle'), t('meta.homeDescription'), '/'),
    });
  };

  const applySimpleMeta = ({ title, description, hashPath, noindex = false }) => {
    applyRouteMeta({
      title: `${title} | ${config.brand}`,
      description,
      hashPath,
      noindex,
      jsonLd: noindex ? null : webPageLd(title, description, hashPath),
    });
  };

  const applyArticlesMeta = () => {
    const description = t('meta.articlesDescription');
    applyRouteMeta({
      title: `${t('meta.articlesTitle')} | ${config.brand}`,
      description,
      hashPath: '/articles',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: t('meta.blogName'),
        description,
        url: shareUrl('/articles'),
        inLanguage: getLocale(),
        author: { '@type': 'Person', name: config.name, url: siteUrl() },
      },
    });
  };

  const applyArticleMeta = (article) => {
    const hashPath = `/articles/${encodeURIComponent(article.id)}`;
    const image = absoluteAsset(getArticleCover(article));
    applyRouteMeta({
      title: `${article.title} | ${config.brand}`,
      description: article.excerpt,
      hashPath,
      type: 'article',
      image: image || 'og-image.png',
      imageAlt: article.title,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        ...(image ? { image: [image] } : {}),
        datePublished: article.createdAt,
        dateModified: article.createdAt,
        author: { '@type': 'Person', name: article.author, url: siteUrl() },
        publisher: { '@type': 'Organization', name: config.brand, url: siteUrl() },
        mainEntityOfPage: shareUrl(hashPath),
        keywords: (article.tags || []).join(', '),
        articleSection: 'Engineering Journal',
        inLanguage: getLocale(),
      },
    });
  };

  const applyNotFoundMeta = (title) => {
    applySimpleMeta({
      title,
      description: t('meta.notFoundDescription'),
      hashPath: '/404',
      noindex: true,
    });
  };

  const focusMain = () => {
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  const updateAuthUI = () => {
    const user = getCurrentUser();
    const owner = isOwner(user);

    const headerAuth = document.getElementById('header-auth');
    if (headerAuth) {
      if (user) {
        const adminLink = owner
          ? `<a href="#/admin" class="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline hover:border-volt text-muted hover:text-volt font-mono text-xs transition-colors">${escapeHtml(t('header.admin'))}</a>`
          : '';
        headerAuth.innerHTML = `${adminLink}<span class="hidden xl:inline-flex items-center gap-1.5 font-mono text-[11px] text-offwhite max-w-[140px] truncate" title="${escapeHtml(user.email)}"><span class="w-1.5 h-1.5 bg-volt inline-block shrink-0"></span>${escapeHtml(user.name)}</span><button type="button" data-auth-logout class="px-2.5 py-1 border border-hairline hover:border-accent text-muted hover:text-accent font-mono text-xs transition-colors cursor-pointer">${escapeHtml(t('header.logout'))}</button>`;
      } else {
        headerAuth.innerHTML = `<a href="#/login" class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline hover:border-offwhite text-muted hover:text-offwhite font-mono text-xs transition-colors">${escapeHtml(t('header.login'))}</a>`;
      }
    }

    const menuAuth = document.getElementById('menu-auth');
    if (menuAuth) {
      if (user) {
        const adminLink = owner ? `<a href="#/admin" class="overlay-nav-link hover:text-volt transition-colors">${escapeHtml(t('header.adminPanel'))}</a>` : '';
        menuAuth.innerHTML = `${adminLink}<span class="text-offwhite normal-case">${escapeHtml(user.name)}</span><button type="button" data-auth-logout class="hover:text-accent transition-colors cursor-pointer">${escapeHtml(t('header.logout'))}</button>`;
      } else {
        menuAuth.innerHTML = `<a href="#/login" class="overlay-nav-link hover:text-offwhite transition-colors">${escapeHtml(t('auth.linkSignIn'))}</a><a href="#/signup" class="overlay-nav-link hover:text-accent transition-colors">${escapeHtml(t('auth.linkSignUp'))}</a>`;
      }
    }
  };

  const bindOwnerDemoButtons = () => {
    subpage.querySelectorAll('[data-owner-demo]').forEach((button) => {
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          await enableLocalOwnerDemo();
          updateAuthUI();
          showToast(t('messages.ownerDemoActiveTitle'), t('messages.ownerDemoActiveBody'));
          if (window.location.hash === '#/admin') {
            renderAdminView();
            updateAuthUI();
          } else {
            window.location.hash = '#/admin';
          }
        } catch (error) {
          showInlineError(document.getElementById('auth-error'), error.message || t('messages.ownerDemoError'));
          button.disabled = false;
        }
      });
    });
  };

  const bindArticlePage = (articleId) => {
    const shareButton = subpage.querySelector('[data-share-article]');
    if (shareButton) {
      shareButton.addEventListener('click', async () => {
        const article = getArticle(articleId);
        if (!article) return;
        const url = shareUrl(`/articles/${encodeURIComponent(article.id)}`);
        if (typeof navigator.share === 'function') {
          try {
            await navigator.share({ title: article.title, text: article.excerpt, url });
            return;
          } catch (error) {
            if (error?.name === 'AbortError') return;
          }
        }
        try {
          await navigator.clipboard.writeText(url);
          showToast(t('messages.shareCopiedTitle'), t('messages.shareCopiedBody'));
        } catch {
          showToast(t('messages.shareFallbackTitle'), url);
        }
      });
    }
    const form = document.getElementById('comment-form');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const textarea = document.getElementById('comment-body');
      const errorEl = document.getElementById('comment-error');
      const body = textarea ? textarea.value.trim() : '';
      if (errorEl) errorEl.classList.add('hidden');
      if (!body) {
        showInlineError(errorEl, t('articles.detail.commentErrorEmpty'));
        textarea?.focus();
        return;
      }
      const user = getCurrentUser();
      if (!user) {
        setPendingComment({ articleId, body });
        window.location.hash = '#/signup';
        return;
      }
      try {
        addComment({ articleId, body, user });
        showToast(t('messages.commentPostedTitle'), t('messages.commentPostedBody'));
        renderArticleDetail(articleId);
      } catch (error) {
        showInlineError(errorEl, error.message || t('articles.detail.commentErrorGeneric'));
      }
    });
  };

  const renderArticleDetail = (articleId) => {
    const article = getArticle(articleId);
    if (!article) {
      subpage.innerHTML = renderNotFound(t('meta.articleNotFoundTitle'), t('meta.articleNotFoundDescription'));
      refreshIcons(subpage);
      applyNotFoundMeta(t('meta.articleNotFoundTitle'));
      return;
    }
    subpage.innerHTML = renderArticlePage(article, getComments(articleId), getCurrentUser());
    bindArticlePage(articleId);
    refreshIcons(subpage);
    applyArticleMeta(article);
  };

  const bindPasswordMatchValidation = ({
    passwordId = 'auth-password',
    confirmId = 'auth-confirm',
    hintId = 'auth-password-hint',
  } = {}) => {
    const passwordInput = document.getElementById(passwordId);
    const confirmInput = document.getElementById(confirmId);
    const hint = document.getElementById(hintId);
    if (!passwordInput || !confirmInput || !hint) return;

    const setState = (state) => {
      hint.classList.remove('hidden', 'text-green-400', 'text-accent');
      if (state === 'match') {
        hint.textContent = t('auth.hintMatch');
        hint.classList.add('text-green-400');
        confirmInput.style.borderColor = '#4ADE80';
        confirmInput.setAttribute('aria-invalid', 'false');
      } else if (state === 'mismatch') {
        hint.textContent = t('auth.hintMismatch');
        hint.classList.add('text-accent');
        confirmInput.style.borderColor = '#FF4D00';
        confirmInput.setAttribute('aria-invalid', 'true');
      } else if (state === 'empty') {
        hint.textContent = t('auth.hintEmpty');
        hint.classList.add('text-accent');
        confirmInput.style.borderColor = '#FF4D00';
        confirmInput.setAttribute('aria-invalid', 'true');
      } else {
        hint.textContent = '';
        hint.classList.add('hidden');
        confirmInput.style.borderColor = '';
        confirmInput.removeAttribute('aria-invalid');
      }
    };

    const validateMatch = () => {
      if (!confirmInput.value) {
        setState('idle');
      } else if (passwordInput.value && confirmInput.value === passwordInput.value) {
        setState('match');
      } else {
        setState('mismatch');
      }
    };

    passwordInput.addEventListener('input', () => {
      if (confirmInput.value) validateMatch();
    });
    confirmInput.addEventListener('input', validateMatch);
    confirmInput.addEventListener('blur', () => {
      if (!confirmInput.value && passwordInput.value) setState('empty');
      else validateMatch();
    });
  };

  const bindAuthPage = (mode) => {
    bindOwnerDemoButtons();
    const form = document.getElementById('auth-form');
    if (!form) return;
    if (mode === 'signup') bindPasswordMatchValidation();
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const errorEl = document.getElementById('auth-error');
      if (errorEl) errorEl.classList.add('hidden');
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) submitButton.disabled = true;

      try {
        const email = document.getElementById('auth-email')?.value || '';
        const password = document.getElementById('auth-password')?.value || '';

        if (mode === 'signup') {
          const name = document.getElementById('auth-name')?.value || '';
          const serviceInterest = document.getElementById('auth-service')?.value || '';
          const confirmPassword = document.getElementById('auth-confirm')?.value || '';
          if (password !== confirmPassword) throw new Error(t('auth.errorMismatch'));
          if (!serviceInterest) throw new Error(t('auth.errorService'));
          await signupUser({ name, email, serviceInterest, password });
          showToast(t('messages.accountCreatedTitle'), t('messages.accountCreatedBody'));
        } else {
          await loginUser(email, password);
          showToast(t('messages.signedInTitle'), t('messages.signedInBody'));
        }

        updateAuthUI();

        const pending = getPendingComment();
        if (pending) {
          const user = getCurrentUser();
          const article = pending.articleId ? getArticle(pending.articleId) : null;
          if (user && article && pending.body) {
            try {
              addComment({ articleId: pending.articleId, body: pending.body, user });
              clearPendingComment();
              showToast(t('messages.commentPostedTitle'), t('messages.commentPostedBody'));
              window.location.hash = `#/articles/${encodeURIComponent(pending.articleId)}`;
              return;
            } catch {
              clearPendingComment();
            }
          } else {
            clearPendingComment();
          }
        }

        window.location.hash = '#/articles';
      } catch (error) {
        showInlineError(errorEl, error.message || t('messages.genericError'));
        if (submitButton) submitButton.disabled = false;
      }
    });
  };

  const bindWritePage = () => {
    const form = document.getElementById('write-form');
    if (!form) return;
    const errorEl = document.getElementById('write-error');
    const coverInput = document.getElementById('article-cover');
    const coverFileInput = document.getElementById('article-cover-file');
    const coverPreview = document.getElementById('article-cover-preview');
    const coverPreviewWrap = document.getElementById('article-cover-preview-wrap');

    const updateCoverPreview = () => {
      const url = sanitizeImageUrl(coverInput?.value || '');
      if (!coverPreview || !coverPreviewWrap) return;
      if (url) {
        coverPreview.src = url;
        coverPreviewWrap.classList.remove('hidden');
      } else {
        coverPreview.removeAttribute('src');
        coverPreviewWrap.classList.add('hidden');
      }
    };

    if (coverInput) coverInput.addEventListener('input', updateCoverPreview);
    if (coverFileInput) {
      coverFileInput.addEventListener('change', async () => {
        const file = coverFileInput.files && coverFileInput.files[0];
        if (!file) return;
        try {
          const dataUrl = await readImageFile(file);
          if (coverInput) coverInput.value = dataUrl;
          updateCoverPreview();
        } catch (error) {
          showInlineError(errorEl, error.message || t('errors.utils.imageFileRead'));
        }
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (errorEl) errorEl.classList.add('hidden');
      const user = getCurrentUser();
      if (!user) {
        window.location.hash = '#/login';
        return;
      }
      if (!isOwner(user)) {
        showInlineError(errorEl, t('errors.store.onlyOwnerPublish', { name: config.name }));
        return;
      }
      try {
        const title = document.getElementById('article-title')?.value || '';
        const excerpt = document.getElementById('article-excerpt')?.value || '';
        const tags = (document.getElementById('article-tags')?.value || '')
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean);
        const content = document.getElementById('article-content')?.value || '';
        const rawCover = coverInput?.value || '';
        const coverImage = sanitizeImageUrl(rawCover);
        if (rawCover.trim() && !coverImage) {
          throw new Error(t('errors.store.coverInvalid'));
        }
        const article = addArticle({ title, excerpt, content, tags, author: user, coverImage });
        showToast(t('messages.articlePublishedTitle'), t('messages.articlePublishedBody'));
        window.location.hash = `#/articles/${encodeURIComponent(article.id)}`;
      } catch (error) {
        showInlineError(errorEl, error.message || t('messages.genericError'));
      }
    });
  };

  const bindAdminPage = () => {
    bindOwnerDemoButtons();
    bindPasswordMatchValidation({
      passwordId: 'admin-new-password',
      confirmId: 'admin-confirm-password',
      hintId: 'admin-password-hint',
    });

    const passwordForm = document.getElementById('admin-password-form');
    if (passwordForm) {
      passwordForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const errorEl = document.getElementById('admin-password-error');
        const successEl = document.getElementById('admin-password-success');
        const hint = document.getElementById('admin-password-hint');
        const confirmInput = document.getElementById('admin-confirm-password');
        if (errorEl) errorEl.classList.add('hidden');
        if (successEl) successEl.classList.add('hidden');
        const submitButton = passwordForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.disabled = true;

        try {
          const currentPassword = document.getElementById('admin-current-password')?.value || '';
          const newPassword = document.getElementById('admin-new-password')?.value || '';
          const confirmPassword = document.getElementById('admin-confirm-password')?.value || '';
          if (newPassword !== confirmPassword) throw new Error(t('messages.passwordErrorMismatch'));
          await changePassword({ currentPassword, newPassword });
          passwordForm.reset();
          if (hint) {
            hint.textContent = '';
            hint.classList.add('hidden');
            hint.classList.remove('text-green-400', 'text-accent');
          }
          if (confirmInput) {
            confirmInput.style.borderColor = '';
            confirmInput.removeAttribute('aria-invalid');
          }
          if (successEl) {
            successEl.textContent = t('messages.passwordInlineSuccess');
            successEl.classList.remove('hidden');
          }
          showToast(t('messages.passwordUpdatedTitle'), t('messages.passwordUpdatedBody'));
        } catch (error) {
          showInlineError(errorEl, error.message || t('messages.passwordErrorGeneric'));
        } finally {
          if (submitButton) submitButton.disabled = false;
        }
      });
    }

    subpage.querySelectorAll('[data-admin-delete-article]').forEach((button) => {
      button.addEventListener('click', () => {
        const user = getCurrentUser();
        if (!isOwner(user)) return;
        const title = button.dataset.articleTitle || 'this article';
        if (!window.confirm(t('messages.deleteArticleConfirm', { title }))) return;
        try {
          deleteArticle(button.dataset.adminDeleteArticle, user);
          showToast(t('messages.articleDeletedTitle'), t('messages.articleDeletedBody'));
          renderAdminView();
        } catch (error) {
          showToast(t('messages.deleteFailedTitle'), error.message || t('messages.deleteArticleFailedBody'));
        }
      });
    });

    subpage.querySelectorAll('[data-admin-delete-comment]').forEach((button) => {
      button.addEventListener('click', () => {
        const user = getCurrentUser();
        if (!isOwner(user)) return;
        if (!window.confirm(t('messages.deleteCommentConfirm'))) return;
        try {
          deleteComment(button.dataset.adminDeleteComment, user);
          showToast(t('messages.commentDeletedTitle'), t('messages.commentDeletedBody'));
          renderAdminView();
        } catch (error) {
          showToast(t('messages.deleteFailedTitle'), error.message || t('messages.deleteCommentFailedBody'));
        }
      });
    });
  };

  const renderAdminView = () => {
    const user = getCurrentUser();
    if (!isOwner(user)) {
      const isLoggedIn = Boolean(user);
      subpage.innerHTML = `
        <section class="min-h-screen">
          <div class="max-w-[900px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
            <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(t('common.backToArticles'))}</a>
            <div class="mt-8 p-8 sm:p-12 bg-surface border border-hairline text-center">
              <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('admin.restrictedEyebrow'))}</span>
              <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('admin.restrictedHeading'))}</h1>
              <p class="text-muted text-sm sm:text-base leading-relaxed max-w-xl mx-auto mt-4">${escapeHtml(t('admin.restrictedText'))}</p>
              ${isLoggedIn ? `<p class="mt-3 font-mono text-[11px] text-muted">${escapeHtml(t('articles.write.currentlySignedIn', { name: user.name, email: user.email }))}</p>` : ''}
              <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
                ${isLoggedIn
                  ? `<button type="button" data-auth-logout class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5 cursor-pointer">${escapeHtml(t('articles.write.signOutSwitch'))} <i data-lucide="log-out" class="w-4 h-4"></i></button>`
                  : `<a href="#/login" class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('admin.adminSignIn'))} <i data-lucide="log-in" class="w-4 h-4"></i></a>`}
                <button type="button" data-owner-demo class="px-6 py-3.5 bg-obsidian border border-volt hover:border-accent text-volt hover:text-accent font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5 cursor-pointer disabled:opacity-50">${escapeHtml(t('auth.ownerButton'))} <i data-lucide="key-round" class="w-4 h-4"></i></button>
                <a href="#/articles" class="px-6 py-3.5 bg-obsidian border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">${escapeHtml(t('common.backToArticles'))} <i data-lucide="arrow-left" class="w-4 h-4 text-accent"></i></a>
              </div>
            </div>
          </div>
        </section>`;
      bindOwnerDemoButtons();
      refreshIcons(subpage);
      return;
    }

    subpage.innerHTML = renderAdminPage({
      user,
      articles: getArticles(),
      comments: getAllComments(),
      users: getReaderAccounts(),
    });
    bindAdminPage();
    refreshIcons(subpage);
  };

  const renderHomeView = () => {
    const rawHash = window.location.hash || '';
    homeView.classList.remove('hidden');
    subpage.classList.add('hidden');
    subpage.innerHTML = '';
    refreshLatestArticles();
    updateAuthUI();
    applyHomeMeta();

    const sectionId = rawHash.replace(/^#/, '');
    if (sectionId && !sectionId.startsWith('/')) {
      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: isInitialRoute ? 'auto' : 'smooth' });
      });
    } else if (isInitialRoute || lastRouteWasSubpage) {
      window.scrollTo(0, 0);
      if (lastRouteWasSubpage) focusMain();
    }
    lastRouteWasSubpage = false;
    isInitialRoute = false;
  };

  const route = () => {
    const rawHash = window.location.hash || '';
    const path = rawHash.startsWith('#/') ? rawHash.slice(1) : null;

    if (!path || path === '/') {
      renderHomeView();
      return;
    }

    homeView.classList.add('hidden');
    subpage.classList.remove('hidden');

    if (path === '/articles' || path === '/articles/') {
      subpage.innerHTML = renderArticlesPage(getArticles(), getAllComments(), getCurrentUser());
      refreshIcons(subpage);
      applyArticlesMeta();
    } else if (path.startsWith('/articles/')) {
      let articleId = path.slice('/articles/'.length);
      try {
        articleId = decodeURIComponent(articleId);
      } catch {
        // Keep the raw id when decoding fails; lookup will render not found.
      }
      renderArticleDetail(articleId);
    } else if (path === '/write') {
      subpage.innerHTML = renderWritePage(getCurrentUser());
      bindWritePage();
      refreshIcons(subpage);
      applySimpleMeta({
        title: t('meta.writeTitle'),
        description: t('meta.writeDescription'),
        hashPath: '/write',
      });
    } else if (path === '/admin' || path === '/admin/') {
      renderAdminView();
      applySimpleMeta({
        title: t('meta.adminTitle'),
        description: t('meta.adminDescription'),
        hashPath: '/admin',
        noindex: true,
      });
    } else if (path === '/login') {
      subpage.innerHTML = renderAuthPage('login', services, getPendingComment());
      bindAuthPage('login');
      refreshIcons(subpage);
      applySimpleMeta({
        title: t('meta.loginTitle'),
        description: t('meta.loginDescription'),
        hashPath: '/login',
      });
    } else if (path === '/signup') {
      subpage.innerHTML = renderAuthPage('signup', services, getPendingComment());
      bindAuthPage('signup');
      refreshIcons(subpage);
      applySimpleMeta({
        title: t('meta.signupTitle'),
        description: t('meta.signupDescription'),
        hashPath: '/signup',
      });
    } else if (path === '/privacy') {
      subpage.innerHTML = renderPrivacyPage(config);
      refreshIcons(subpage);
      applySimpleMeta({
        title: t('meta.privacyTitle'),
        description: t('meta.privacyDescription'),
        hashPath: '/privacy',
      });
    } else if (path === '/terms') {
      subpage.innerHTML = renderTermsPage(config);
      refreshIcons(subpage);
      applySimpleMeta({
        title: t('meta.termsTitle'),
        description: t('meta.termsDescription'),
        hashPath: '/terms',
      });
    } else {
      subpage.innerHTML = renderNotFound(t('messages.pageNotFoundHeading'), t('messages.pageNotFoundText'));
      refreshIcons(subpage);
      applyNotFoundMeta(t('meta.notFoundTitle'));
    }

    updateAuthUI();
    window.scrollTo(0, 0);
    if (!isInitialRoute) focusMain();
    lastRouteWasSubpage = true;
    isInitialRoute = false;
  };

  document.querySelector('[data-skip-link]')?.addEventListener('click', (event) => {
    event.preventDefault();
    const main = document.getElementById('main-content');
    if (!main) return;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });

  document.addEventListener('click', (event) => {
    const logoutButton = event.target.closest('[data-auth-logout]');
    if (!logoutButton) return;
    logoutUser();
    updateAuthUI();
    showToast(t('messages.signedOutTitle'), t('messages.signedOutBody'));
    if (window.location.hash.startsWith('#/')) route();
  });

  window.addEventListener('hashchange', route);
  updateAuthUI();
  route();
}
