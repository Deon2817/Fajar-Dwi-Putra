import { siteConfig } from '../../config/site.js';
import { routes } from '../../routes/web.js';
import { hero, works, services, processSteps, about, faqs } from '../../app/Data/portfolio.js';
import { bootInteractions } from '../../bootstrap/app.js';
import { renderShell } from './components/shell.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderWorks, renderProjectModal } from './components/works.js';
import { renderServices, renderProcess } from './components/services.js';
import { renderAbout, renderFaq } from './components/about.js';
import { renderContact, renderFooter } from './components/contact.js';

const app = document.getElementById('app');

const page = `
  ${renderHeader(siteConfig, routes)}
  <main>
    ${renderHero(siteConfig, hero)}
    ${renderWorks(works)}
    ${renderServices(services)}
    ${renderProcess(processSteps)}
    ${renderAbout(about)}
    ${renderFaq(faqs)}
    ${renderContact(siteConfig, services)}
  </main>
  ${renderFooter(siteConfig, routes)}
  ${renderProjectModal()}
`;

app.innerHTML = renderShell(page);
bootInteractions({ config: siteConfig, works });
