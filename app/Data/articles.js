export const seedArticles = [
  {
    id: 'zero-trust-homelab',
    title: 'Zero-Trust Homelab: Exposing Internal Services Without Open Ports',
    excerpt: 'How I publish self-hosted dashboards, automation webhooks, and local AI endpoints through Cloudflare Tunnels while keeping the router closed from the outside.',
    coverImage: '/assets/articles/zero-trust-homelab.svg',
    content: `Most homelab setups start the same way: one forwarded port for a dashboard, another for a webhook, and a third for remote access. Before long the attack surface grows faster than the documentation. This note walks through the approach I use instead.

![Request flow through the identity gate and outbound tunnel](/assets/articles/zero-trust-request-flow.svg)

## No inbound ports on the router

Every internal service is registered through an outbound tunnel. The router keeps all inbound ports closed, and access is enforced at the identity layer rather than by IP allowlists.

## Separate access policies per service

Dashboards used by administrators require a stronger identity check than public webhooks. Treating every endpoint with the same policy is how internal tools end up exposed to the public internet.

## Logging and verification

After each change I verify from an external network that only the intended hostnames resolve, and I review tunnel logs for failed authentication attempts. Observability is part of the security boundary, not an afterthought.`,
    tags: ['Zero-Trust', 'Cloudflare', 'Homelab'],
    author: 'Fajar Dwi Putra',
    authorId: 'owner',
    createdAt: '2026-12-10T08:00:00.000Z',
  },
  {
    id: 'multi-site-vlan-segmentation',
    title: 'Designing Multi-Site VLAN Segmentation That Scales',
    excerpt: 'A practical breakdown of segmenting corporate, guest, IoT/CCTV, and management traffic across multiple sites without creating a routing nightmare.',
    coverImage: '/assets/articles/multi-site-vlan-segmentation.svg',
    content: `VLAN segmentation is easy to draw on a whiteboard and much harder to operate across several sites. The goal is not simply to create more VLANs, but to keep each segment predictable, documented, and observable.

![VLAN address table and inter-VLAN routing policy matrix](/assets/articles/vlan-address-plan.svg)

## Start with the traffic classes

Corporate, guest, IoT/CCTV, and server management traffic each have different trust levels. Give each class a consistent VLAN ID and naming convention across every site so troubleshooting stays predictable.

## Keep routing intentional

Inter-VLAN routing should be explicit. Default-deny between segments, with narrow rules only where a business workflow actually requires it, prevents lateral movement when a single device is compromised.

## Document the address plan

An IP and VLAN table is part of the architecture. If a new technician cannot understand the segmentation from the documentation alone, the design is not finished.`,
    tags: ['Networking', 'MikroTik', 'VLAN'],
    author: 'Fajar Dwi Putra',
    authorId: 'owner',
    createdAt: '2026-12-04T08:00:00.000Z',
  },
  {
    id: 'local-ai-automation-pipeline',
    title: 'Self-Hosted AI Pipelines with n8n, Ollama, and Local TTS',
    excerpt: 'Building private automation workflows that summarize alerts, generate reports, and deliver voice notifications without sending operational data to external SaaS providers.',
    coverImage: '/assets/articles/local-ai-automation-pipeline.svg',
    content: `Automation is most useful when it can touch operational data safely. Pairing n8n with local models keeps sensitive alerts and reports inside the perimeter.

![Alert triage sequence from Wazuh through n8n, Ollama, and Kokoro TTS](/assets/articles/ai-alert-flow.svg)

## Orchestrate with n8n

Webhooks, schedules, and alert triage run through self-hosted n8n. Each workflow has a single responsibility so failures are easy to isolate and replay.

## Keep inference local

Ollama serves compact models for summarization and classification. For notification flows, a local neural TTS engine renders short voice summaries that can be delivered to internal channels.

## Design for failure

Every step has a retry policy and a dead-letter path. A pipeline that silently drops alerts is worse than having no automation at all.`,
    tags: ['Automation', 'n8n', 'Local AI'],
    author: 'Fajar Dwi Putra',
    authorId: 'owner',
    createdAt: '2026-11-27T08:00:00.000Z',
  },
  {
    id: 'local-first-admin-console',
    title: 'Building a Local-First Admin Console for a Static Portfolio',
    excerpt: 'How the journal separates owner and reader permissions, manages articles and comments, and handles admin password changes without a backend server.',
    coverImage: '/assets/articles/admin-console.svg',
    content: `A static portfolio can still support real interaction. The admin console in this site is built with client-side routing, guarded mutations, and browser storage, which keeps the deployment simple while making the journal usable for readers and the owner.

![Role-based access flow for the static admin console](/assets/articles/admin-panel-flow.svg)

## One identity check, enforced in two layers

The router hides admin controls from regular readers, but the more important guard lives in the store. Every sensitive action such as publishing an article, deleting a comment, or changing the admin password verifies the owner identity before touching storage.

## Managing content from one panel

The admin workspace surfaces article management, comment moderation, reader accounts, and security settings in one place. Deleting an article also removes its comments so there are no orphaned discussion threads.

## Changing the admin password safely

The password form requires the current password, a new password of at least six characters, and a matching confirmation. Confirmation is validated live so mismatches are visible before the form is submitted.

## Static by design

Because everything persists in the browser, this console is best suited for a local demo or personal deployment. Moving it to production would mean replacing the storage layer with a real backend and authenticated API.`,
    tags: ['Admin', 'Security', 'Static Site'],
    author: 'Fajar Dwi Putra',
    authorId: 'owner',
    createdAt: '2026-12-18T08:00:00.000Z',
  },
];

export const seedComments = [
  {
    id: 'cmt_seed_01',
    articleId: 'zero-trust-homelab',
    userId: 'seed_reader_1',
    author: 'Raka Pratama',
    serviceInterest: 'Cybersecurity & SIEM Hardening',
    body: 'This is a really clear explanation of tunnel-based access. Do you also put Wazuh in front of the tunnel logs?',
    createdAt: '2026-12-11T09:30:00.000Z',
  },
  {
    id: 'cmt_seed_02',
    articleId: 'zero-trust-homelab',
    userId: 'seed_reader_2',
    author: 'Sinta Maharani',
    serviceInterest: 'Technical Consultation / Collaboration',
    body: 'Helpful write-up. The part about per-service access policies is something many teams skip.',
    createdAt: '2026-12-12T13:15:00.000Z',
  },
  {
    id: 'cmt_seed_03',
    articleId: 'multi-site-vlan-segmentation',
    userId: 'seed_reader_3',
    author: 'Dimas Aryo',
    serviceInterest: 'Network & Infrastructure Engineering',
    body: 'Consistent VLAN IDs across sites saved us hours during incidents. Great point about documentation being part of the design.',
    createdAt: '2026-12-06T10:45:00.000Z',
  },
];
