import { escapeHtml } from '../lib/utils.js';

export const LEGAL_UPDATED = '19 December 2026';

function renderSections(sections) {
  return sections
    .map((section, index) => {
      const paragraphs = (section.paragraphs || []).map((text) => `<p>${text}</p>`).join('');
      const bullets = section.bullets
        ? `<ul class="list-disc pl-5 space-y-2 marker:text-accent">${section.bullets.map((item) => `<li>${item}</li>`).join('')}</ul>`
        : '';
      return `<section class="pt-8 mt-8 border-t border-hairline first:pt-0 first:mt-0 first:border-t-0">
        <h2 class="font-display text-xl sm:text-2xl font-semibold text-offwhite mb-4"><span class="font-mono text-xs sm:text-sm text-accent mr-2">0${index + 1} /</span>${section.heading}</h2>
        <div class="space-y-4 text-sm sm:text-base text-muted leading-relaxed">${paragraphs}${bullets}</div>
      </section>`;
    })
    .join('');
}

function renderLegalPage({ eyebrow, title, intro, sections, config, backHref = '#/', backLabel = 'Back to home' }) {
  return `<section class="min-h-screen">
      <div class="max-w-[900px] mx-auto px-4 sm:px-8 py-12 sm:py-20">
        <a href="${backHref}" class="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-offwhite transition-colors"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> ${escapeHtml(backLabel)}</a>
        <div class="mt-8 pb-8 border-b border-hairline">
          <span class="font-mono text-xs text-accent uppercase tracking-widest block mb-3">${escapeHtml(eyebrow)}</span>
          <h1 class="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-offwhite uppercase">${escapeHtml(title)}</h1>
          <p class="font-mono text-[11px] text-muted mt-4">Last updated: ${LEGAL_UPDATED} // Contact: <a href="mailto:${escapeHtml(config.email)}" class="text-offwhite hover:text-accent underline underline-offset-4">${escapeHtml(config.email)}</a></p>
          <p class="text-sm sm:text-base text-muted leading-relaxed mt-6">${intro}</p>
        </div>
        <div class="mt-10">${renderSections(sections)}</div>
      </div>
    </section>`;
}

export function renderPrivacyPage(config) {
  const email = escapeHtml(config.email);
  const mailto = `mailto:${escapeHtml(config.email)}`;
  const endpointNote = config.inquiryEndpoint
    ? 'Pengiriman form menggunakan endpoint pemroses form yang dikonfigurasi pemilik situs (misalnya Formspree atau Web3Forms) sebelum diteruskan ke email pemilik.'
    : 'Saat ini endpoint form belum dikonfigurasi: isi form brief hanya disiapkan sebagai draft email di aplikasi email Anda dan baru terkirim bila Anda menekan Send sendiri.';
  const sections = [
    {
      heading: 'Data controller',
      paragraphs: [
        `This portfolio and engineering journal is operated by ${escapeHtml(config.name)} (FAJAR_ / Deon2817), based in ${escapeHtml(config.location)}. For any privacy request, contact <a href="${mailto}" class="text-offwhite hover:text-accent underline underline-offset-4">${email}</a>.`,
      ],
    },
    {
      heading: 'What data is collected',
      bullets: [
        '<strong class="text-offwhite">Project inquiries.</strong> Name, email address, selected service interest, engagement scope, and the project brief you write in the contact form. These are used only to read and answer your inquiry.',
        `<strong class="text-offwhite">Reader accounts &amp; comments (local demo).</strong> Name, email, service interest, comments, and a password hash are currently stored only in your own browser via <code class="font-mono text-offwhite">localStorage</code>; they are not sent to or shared with this site's server. ${endpointNote}`,
        '<strong class="text-offwhite">Hosting logs.</strong> The static hosting provider (e.g. GitHub Pages) may process standard request logs such as IP address, user agent, and timestamp for security and delivery.',
        '<strong class="text-offwhite">Analytics &amp; cookies.</strong> This site does not currently run analytics, advertising pixels, or tracking cookies.',
      ],
    },
    {
      heading: 'How data is used',
      paragraphs: [
        'Inquiry data is used to respond to your project request and, if needed, to prepare a proposal or engagement. Reader account data is used only to display your name and service interest next to comments you choose to publish. We do not sell personal data.',
      ],
    },
    {
      heading: 'Legal basis & retention',
      paragraphs: [
        'Inquiries are processed based on your consent and the legitimate interest of responding to a business request. Inquiry emails are kept as long as needed to handle the conversation and any resulting engagement. Local demo account data remains in your browser until you clear site data or delete it manually.',
      ],
    },
    {
      heading: 'Service providers',
      paragraphs: [
        'Depending on configuration, data may be handled by a form-processing endpoint, an email provider, and the static hosting/CDN provider. Each provider processes data only to deliver the service above. No data is shared for advertising.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Under Indonesia’s Personal Data Protection Law (UU PDP No. 27/2022), you may request access, correction, or deletion of your personal data, and withdraw consent at any time. Email your request to the contact address above. To erase local demo data stored in your browser, use your browser’s “clear site data” option (this removes local accounts, articles, and comments created in that browser).',
      ],
    },
    {
      heading: 'Security & changes',
      paragraphs: [
        'The site is served over HTTPS. The current reader account and admin features are a local browser demo and must not be used for sensitive information; a secure backend is planned before opening public accounts. This policy may be updated when those features change, and the “Last updated” date will be revised accordingly.',
      ],
    },
  ];
  return renderLegalPage({
    eyebrow: '// Legal — Privacy Policy',
    title: 'Privacy Policy',
    intro:
      'This policy explains what personal data is collected when you use this portfolio and engineering journal, why it is collected, and how you can control it.',
    sections,
    config,
    backHref: '#/',
    backLabel: 'Back to home',
  });
}

export function renderTermsPage(config) {
  const email = escapeHtml(config.email);
  const mailto = `mailto:${escapeHtml(config.email)}`;
  const sections = [
    {
      heading: 'About these terms',
      paragraphs: [
        `This website is the personal portfolio and engineering journal of ${escapeHtml(config.name)}, operated from ${escapeHtml(config.location)}. By accessing or using the site, you agree to these terms. If you do not agree, please do not use the site.`,
      ],
    },
    {
      heading: 'Nature of the content',
      paragraphs: [
        'Articles, case studies, and service descriptions are shared for informational purposes. They describe engineering experience and methods and are not a guarantee of results, an offer, or professional advice for your specific environment. Any engagement is governed by a separate written agreement.',
      ],
    },
    {
      heading: 'Acceptable use',
      bullets: [
        'Do not post comments that are unlawful, abusive, spam, misleading, or that contain other people’s personal data without permission.',
        'Do not attempt to disrupt, overload, or probe the site or its hosting infrastructure.',
        'The owner may remove any comment or content that violates these rules.',
      ],
    },
    {
      heading: 'Local demo features',
      paragraphs: [
        'Reader accounts, comments, and the admin console currently operate as a local demo stored in your browser (localStorage). Data may be lost when browser storage is cleared, and it is not synchronized across devices. Do not rely on the demo as permanent storage.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'Unless stated otherwise, the text, diagrams, and design on this site belong to Fajar Dwi Putra. You may quote short excerpts with clear attribution and a link to the original page. Short code snippets may be reused with attribution; logos and brand identifiers may not be used in a misleading way.',
      ],
    },
    {
      heading: 'Third-party links',
      paragraphs: [
        'The site links to external services such as GitHub and client or project websites. Those sites are governed by their own terms and privacy policies, and this site is not responsible for their content or availability.',
      ],
    },
    {
      heading: 'Disclaimer & limitation of liability',
      paragraphs: [
        'The site is provided “as is” and “as available” without warranties of any kind, to the extent permitted by applicable law. Fajar Dwi Putra is not liable for indirect or consequential loss arising from the use of, or inability to use, this website or its content.',
      ],
    },
    {
      heading: 'Governing law & changes',
      paragraphs: [
        `These terms are governed by the laws of the Republic of Indonesia. Questions can be sent to <a href="${mailto}" class="text-offwhite hover:text-accent underline underline-offset-4">${email}</a>. These terms may be updated from time to time; the “Last updated” date above will reflect the latest revision.`,
      ],
    },
  ];
  return renderLegalPage({
    eyebrow: '// Legal — Terms of Use',
    title: 'Terms of Use',
    intro:
      'These terms describe the rules for using this portfolio and engineering journal, including its articles, contact form, and local demo features.',
    sections,
    config,
    backHref: '#/',
    backLabel: 'Back to home',
  });
}
