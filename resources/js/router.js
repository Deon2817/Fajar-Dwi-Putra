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
        <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">// 404 — Not found</span>
        <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(title)}</h1>
        <p class="text-muted text-sm sm:text-base mt-4">${escapeHtml(message)}</p>
        <a href="#/articles" class="mt-8 px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">Browse articles <i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>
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
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: `${config.brand} — ${config.name} Portfolio`, url: siteUrl() },
  });

  const applyHomeMeta = () => {
    applyRouteMeta({
      title: config.title,
      description: config.description,
      hashPath: '/',
      type: 'website',
      jsonLd: webPageLd(`FAJAR_ — ${config.name}`, config.description, '/'),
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
    const description =
      'Engineering notes and field journals by Fajar Dwi Putra on IT infrastructure, cybersecurity, automation, and web platforms.';
    applyRouteMeta({
      title: `Articles & Notes | ${config.brand}`,
      description,
      hashPath: '/articles',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Articles & Notes — FAJAR_',
        description,
        url: shareUrl('/articles'),
        inLanguage: 'en',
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
        inLanguage: 'en',
      },
    });
  };

  const applyNotFoundMeta = (title) => {
    applySimpleMeta({
      title,
      description: 'The page you are looking for could not be found on the FAJAR_ portfolio and engineering journal.',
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
          ? `<a href="#/admin" class="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline hover:border-volt text-muted hover:text-volt font-mono text-xs transition-colors">Admin</a>`
          : '';
        headerAuth.innerHTML = `${adminLink}<span class="hidden xl:inline-flex items-center gap-1.5 font-mono text-[11px] text-offwhite max-w-[140px] truncate" title="${escapeHtml(user.email)}"><span class="w-1.5 h-1.5 bg-volt inline-block shrink-0"></span>${escapeHtml(user.name)}</span><button type="button" data-auth-logout class="px-2.5 py-1 border border-hairline hover:border-accent text-muted hover:text-accent font-mono text-xs transition-colors cursor-pointer">Logout</button>`;
      } else {
        headerAuth.innerHTML = `<a href="#/login" class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 border border-hairline hover:border-offwhite text-muted hover:text-offwhite font-mono text-xs transition-colors">Login</a>`;
      }
    }

    const menuAuth = document.getElementById('menu-auth');
    if (menuAuth) {
      if (user) {
        const adminLink = owner ? `<a href="#/admin" class="overlay-nav-link hover:text-volt transition-colors">Admin panel</a>` : '';
        menuAuth.innerHTML = `${adminLink}<span class="text-offwhite normal-case">${escapeHtml(user.name)}</span><button type="button" data-auth-logout class="hover:text-accent transition-colors cursor-pointer">Logout</button>`;
      } else {
        menuAuth.innerHTML = `<a href="#/login" class="overlay-nav-link hover:text-offwhite transition-colors">Sign in</a><a href="#/signup" class="overlay-nav-link hover:text-accent transition-colors">Create account</a>`;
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
          showToast('Owner demo active', 'Local demo mode — data stays in this browser.');
          if (window.location.hash === '#/admin') {
            renderAdminView();
            updateAuthUI();
          } else {
            window.location.hash = '#/admin';
          }
        } catch (error) {
          showInlineError(document.getElementById('auth-error'), error.message || 'Unable to start the owner demo.');
          button.disabled = false;
        }
      });
    });
  };

  const bindArticlePage = (articleId) => {
    const form = document.getElementById('comment-form');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const textarea = document.getElementById('comment-body');
      const errorEl = document.getElementById('comment-error');
      const body = textarea ? textarea.value.trim() : '';
      if (errorEl) errorEl.classList.add('hidden');
      if (!body) {
        showInlineError(errorEl, 'Please write a comment before submitting.');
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
        showToast('Comment posted', 'Your comment is now live.');
        renderArticleDetail(articleId);
      } catch (error) {
        showInlineError(errorEl, error.message || 'Unable to post comment.');
      }
    });
  };

  const renderArticleDetail = (articleId) => {
    const article = getArticle(articleId);
    if (!article) {
      subpage.innerHTML = renderNotFound(
        'Article not found',
        'The article you are looking for does not exist or has been removed.',
      );
      refreshIcons(subpage);
      applyNotFoundMeta('Article not found');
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
        hint.textContent = '// Passwords match.';
        hint.classList.add('text-green-400');
        confirmInput.style.borderColor = '#4ADE80';
        confirmInput.setAttribute('aria-invalid', 'false');
      } else if (state === 'mismatch') {
        hint.textContent = '// Passwords do not match.';
        hint.classList.add('text-accent');
        confirmInput.style.borderColor = '#FF4D00';
        confirmInput.setAttribute('aria-invalid', 'true');
      } else if (state === 'empty') {
        hint.textContent = '// Please confirm your password.';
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
          if (password !== confirmPassword) throw new Error('Passwords do not match.');
          if (!serviceInterest) throw new Error('Please select a service interest.');
          await signupUser({ name, email, serviceInterest, password });
          showToast('Account created', 'Welcome to the journal.');
        } else {
          await loginUser(email, password);
          showToast('Signed in', 'Welcome back.');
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
              showToast('Comment posted', 'Your comment is now live.');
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
        showInlineError(errorEl, error.message || 'Something went wrong. Please try again.');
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
          showInlineError(errorEl, error.message || 'Unable to read the image file.');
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
        showInlineError(errorEl, 'Only Fajar Dwi Putra can publish articles.');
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
          throw new Error('Cover image must be a valid http(s) URL, a site path starting with /, or an uploaded image.');
        }
        const article = addArticle({ title, excerpt, content, tags, author: user, coverImage });
        showToast('Article published', 'Your article is now live.');
        window.location.hash = `#/articles/${encodeURIComponent(article.id)}`;
      } catch (error) {
        showInlineError(errorEl, error.message || 'Unable to publish article.');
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
          if (newPassword !== confirmPassword) throw new Error('New password and confirmation do not match.');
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
            successEl.textContent =
              '// Password updated successfully. Use the new password on your next sign in. Demo owner accounts without a previous password can set one here.';
            successEl.classList.remove('hidden');
          }
          showToast('Password updated', 'Admin password changed successfully.');
        } catch (error) {
          showInlineError(errorEl, error.message || 'Unable to change password.');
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
        if (!window.confirm(`Delete "${title}" and all of its comments? This cannot be undone.`)) return;
        try {
          deleteArticle(button.dataset.adminDeleteArticle, user);
          showToast('Article deleted', 'The article and its comments were removed.');
          renderAdminView();
        } catch (error) {
          showToast('Delete failed', error.message || 'Unable to delete article.');
        }
      });
    });

    subpage.querySelectorAll('[data-admin-delete-comment]').forEach((button) => {
      button.addEventListener('click', () => {
        const user = getCurrentUser();
        if (!isOwner(user)) return;
        if (!window.confirm('Delete this comment? This cannot be undone.')) return;
        try {
          deleteComment(button.dataset.adminDeleteComment, user);
          showToast('Comment deleted', 'The comment was removed.');
          renderAdminView();
        } catch (error) {
          showToast('Delete failed', error.message || 'Unable to delete comment.');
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
            <a href="#/articles" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to articles</a>
            <div class="mt-8 p-8 sm:p-12 bg-surface border border-hairline text-center">
              <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">// Admin console — Restricted</span>
              <h1 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-offwhite uppercase">Admin access required</h1>
              <p class="text-muted text-sm sm:text-base leading-relaxed max-w-xl mx-auto mt-4">This panel is only available to the owner account. Public signup always creates a reader account and cannot grant owner access. For this local demo you can open the owner console below — all data stays in this browser.</p>
              ${isLoggedIn ? `<p class="mt-3 font-mono text-[11px] text-muted">// Currently signed in as ${escapeHtml(user.name)} (${escapeHtml(user.email)})</p>` : ''}
              <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
                ${isLoggedIn
                  ? `<button type="button" data-auth-logout class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5 cursor-pointer">Sign out &amp; switch account <i data-lucide="log-out" class="w-4 h-4"></i></button>`
                  : `<a href="#/login" class="px-6 py-3.5 bg-accent hover:bg-offwhite text-obsidian font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">Admin sign in <i data-lucide="log-in" class="w-4 h-4"></i></a>`}
                <button type="button" data-owner-demo class="px-6 py-3.5 bg-obsidian border border-volt hover:border-accent text-volt hover:text-accent font-mono text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5 cursor-pointer disabled:opacity-50">Enter owner console (demo) <i data-lucide="key-round" class="w-4 h-4"></i></button>
                <a href="#/articles" class="px-6 py-3.5 bg-obsidian border border-hairlineLight hover:border-offwhite text-offwhite font-mono text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2.5">Back to articles <i data-lucide="arrow-left" class="w-4 h-4 text-accent"></i></a>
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
        title: 'Write an article',
        description: 'Owner workspace for writing and publishing engineering notes on the FAJAR_ journal.',
        hashPath: '/write',
      });
    } else if (path === '/admin' || path === '/admin/') {
      renderAdminView();
      applySimpleMeta({
        title: 'Admin console (local demo)',
        description: 'Local demo admin console for managing articles, comments, and reader accounts in the FAJAR_ journal.',
        hashPath: '/admin',
        noindex: true,
      });
    } else if (path === '/login') {
      subpage.innerHTML = renderAuthPage('login', services, getPendingComment());
      bindAuthPage('login');
      refreshIcons(subpage);
      applySimpleMeta({
        title: 'Sign in',
        description: 'Sign in to your reader account to join the discussion on FAJAR_ articles.',
        hashPath: '/login',
      });
    } else if (path === '/signup') {
      subpage.innerHTML = renderAuthPage('signup', services, getPendingComment());
      bindAuthPage('signup');
      refreshIcons(subpage);
      applySimpleMeta({
        title: 'Create account',
        description: 'Create a reader account to comment on engineering articles in the FAJAR_ journal.',
        hashPath: '/signup',
      });
    } else if (path === '/privacy') {
      subpage.innerHTML = renderPrivacyPage(config);
      refreshIcons(subpage);
      applySimpleMeta({
        title: 'Privacy Policy',
        description: 'How Fajar Dwi Putra handles inquiry data, local demo storage, and reader privacy in this portfolio.',
        hashPath: '/privacy',
      });
    } else if (path === '/terms') {
      subpage.innerHTML = renderTermsPage(config);
      refreshIcons(subpage);
      applySimpleMeta({
        title: 'Terms of Use',
        description: 'Terms of use for the FAJAR_ portfolio and engineering journal of Fajar Dwi Putra.',
        hashPath: '/terms',
      });
    } else {
      subpage.innerHTML = renderNotFound('Page not found', 'The page you are looking for could not be found.');
      refreshIcons(subpage);
      applyNotFoundMeta('Page not found (404)');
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
    showToast('Signed out', 'You have been logged out.');
    if (window.location.hash.startsWith('#/')) route();
  });

  window.addEventListener('hashchange', route);
  updateAuthUI();
  route();
}
