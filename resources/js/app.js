import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import '@fontsource-variable/space-grotesk/wght.css';
import { siteConfig } from '../../config/site.js';
import { routes } from '../../routes/web.js';
import { bootInteractions } from '../../bootstrap/app.js';
import { applyDocumentLocale, getLocale, getPortfolio, t } from './lib/i18n.js';
import { escapeHtml } from './lib/utils.js';
import { renderShell } from './components/shell.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderLatestArticles } from './components/latestArticles.js';
import { renderWorks, renderProjectModal } from './components/works.js';
import { renderServices, renderProcess } from './components/services.js';
import { renderAbout, renderFaq } from './components/about.js';
import { renderContact, renderFooter } from './components/contact.js';
import { getArticles, getAllComments } from './lib/store.js';
import { initRouter } from './router.js';

const app = document.getElementById('app');

applyDocumentLocale();
const content = getPortfolio(getLocale());

const page = `
  <a href="#main-content" data-skip-link class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-5 focus:py-3 focus:bg-accent focus:text-obsidian focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:border focus:border-offwhite">${escapeHtml(t('common.skipToContent'))}</a>
  ${renderHeader(siteConfig, routes)}
  <main id="main-content" tabindex="-1">
    <div id="home-view">
      ${renderHero(siteConfig, content.hero)}
      <div id="latest-articles-mount">${renderLatestArticles(getArticles(), getAllComments())}</div>
      ${renderWorks(content.works)}
      ${renderServices(content.services)}
      ${renderAbout(content.about)}
      ${renderProcess(content.processSteps)}
      ${renderFaq(content.faqs)}
      ${renderContact(siteConfig, content.services)}
    </div>
    <div id="subpage-view" class="hidden pt-14"></div>
  </main>
  ${renderFooter(siteConfig, routes)}
  ${renderProjectModal()}
`;

app.innerHTML = renderShell(page);
bootInteractions({ config: siteConfig, works: content.works });
initRouter({ config: siteConfig, services: content.services });
