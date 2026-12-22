import { escapeHtml } from '../lib/utils.js';
import { t } from '../lib/i18n.js';

export function renderAbout(about) {
  const facts = about.facts
    .map(
      ([number, unit, text]) =>
        `<div class="p-8"><div class="font-display text-4xl sm:text-5xl font-semibold text-offwhite mb-2">${escapeHtml(number)} <span class="text-accent">${escapeHtml(unit)}</span></div><div class="font-mono text-xs text-muted uppercase tracking-wider">// ${escapeHtml(text)}</div></div>`,
    )
    .join('');
  const timeline = about.timeline
    .map(
      ([period, role, place, text], index) =>
        `<div class="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3"><div class="sm:col-span-4 font-mono text-xs ${index === 1 ? 'text-volt' : index === 2 ? 'text-muted' : 'text-accent'}">${escapeHtml(period)}</div><div class="sm:col-span-8"><h3 class="font-display text-lg font-semibold text-offwhite">${escapeHtml(role)}</h3><p class="font-mono text-xs text-muted mt-0.5">${escapeHtml(place)}</p><p class="text-sm text-muted mt-2 leading-relaxed">${escapeHtml(text)}</p></div></div>`,
    )
    .join('');
  const skills = about.skills
    .map(([name, score], index) => {
      const value = Number(score);
      const ariaLabel = t('about.skillAria', { name });
      const ariaValueText = t('about.skillAriaValue', { score: value });
      return `<div><div class="flex justify-between font-mono text-xs mb-2"><span class="text-offwhite font-medium">${escapeHtml(name)}</span><span class="${index % 2 ? 'text-volt' : 'text-accent'} font-bold">${value}%</span></div><div class="w-full h-2 bg-obsidian border border-hairline overflow-hidden" role="meter" aria-label="${escapeHtml(ariaLabel)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" aria-valuetext="${escapeHtml(ariaValueText)}"><div class="skill-bar h-full ${index % 2 ? 'bg-volt' : 'bg-accent'} transition-all duration-1000 ease-out" data-width="${value}%"></div></div></div>`;
    })
    .join('');
  const stackTags = (about.stackTags || [])
    .map(
      (tag) =>
        `<span class="px-2 py-1 bg-obsidian border border-hairline text-offwhite">${escapeHtml(tag)}</span>`,
    )
    .join('');

  return `<section id="about" class="border-b border-hairline py-20 sm:py-28"><div class="max-w-[1440px] mx-auto px-4 sm:px-8"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-hairline"><div class="lg:col-span-4"><span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('about.eyebrow'))}</span><h2 class="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('about.heading'))}</h2></div><div class="lg:col-span-8 space-y-5 text-base sm:text-lg text-muted leading-relaxed"><p class="text-offwhite font-medium text-xl sm:text-2xl leading-snug">${escapeHtml(about.lead)}</p>${about.body.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}</div></div><div class="grid grid-cols-1 sm:grid-cols-3 border-x border-b border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline bg-surface mb-16">${facts}</div><div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"><div class="lg:col-span-7"><div class="font-mono text-xs text-offwhite uppercase tracking-widest pb-4 border-b border-hairline mb-2">${escapeHtml(t('about.experienceLog'))}</div><div class="divide-y divide-hairline border-b border-hairline">${timeline}</div></div><div id="skills-panel" class="lg:col-span-5 bg-surface border border-hairline p-6 sm:p-8"><div class="flex items-center justify-between gap-4 font-mono text-xs pb-4 mb-6 border-b border-hairline"><span class="text-offwhite uppercase tracking-widest">${escapeHtml(t('about.technicalProficiency'))}</span><span class="text-volt">${escapeHtml(t('about.selfAssessed'))}</span></div><div class="space-y-6">${skills}</div><p class="mt-5 font-mono text-[11px] text-muted leading-relaxed">${escapeHtml(t('about.skillsNote'))}</p><div class="mt-8 pt-6 border-t border-hairline flex flex-wrap gap-1.5 font-mono text-[11px] text-muted">${stackTags}</div></div></div></div></section>`;
}

export function renderFaq(faqs) {
  const rows = faqs
    .map(([question, answer], index) => {
      const panelId = `faq-panel-${index + 1}`;
      const triggerId = `faq-trigger-${index + 1}`;
      return `<div class="faq-item"><h3 class="font-display text-lg sm:text-xl font-semibold text-offwhite"><button type="button" id="${triggerId}" class="faq-trigger w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer group" aria-expanded="false" aria-controls="${panelId}"><span class="group-hover:text-accent transition-colors">0${index + 1}. ${escapeHtml(question)}</span><span class="font-mono text-accent text-lg shrink-0 faq-icon" aria-hidden="true">+</span></button></h3><div id="${panelId}" role="region" aria-labelledby="${triggerId}" class="faq-content hidden pb-5 text-sm sm:text-base text-muted leading-relaxed">${escapeHtml(answer)}</div></div>`;
    })
    .join('');
  return `<section id="faq" class="border-b border-hairline py-20 sm:py-24"><div class="max-w-[1440px] mx-auto px-4 sm:px-8"><div class="grid grid-cols-1 lg:grid-cols-12 gap-10"><div class="lg:col-span-4"><span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(t('about.faqEyebrow'))}</span><h2 class="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(t('about.faqHeading'))}</h2><p class="text-sm text-muted mt-3 leading-relaxed">${escapeHtml(t('about.faqIntro'))}</p></div><div class="lg:col-span-8 divide-y divide-hairline border-y border-hairline">${rows}</div></div></div></section>`;
}
