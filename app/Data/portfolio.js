export const hero = {
  roles: ['IT Infrastructure', 'DevOps & Cybersecurity', 'IT Undergraduate'],
  statement: 'I engineer resilient network architectures, self-hosted automation pipelines, and secure digital systems with purpose.',
  summary: 'Fajar Dwi Putra combines enterprise multi-site infrastructure operations at PT Lima Dua Satu Teknologi Mandiri with formal Information Technology studies at ITTS. The work centers on open-source autonomy, Zero-Trust hardening, and high-availability systems.',
  specs: [
    ['Primary role', 'IT Infra & R&D Engineer'],
    ['Academic track', 'Institut Teknologi Tangerang Selatan (ITTS)'],
    ['Core stack', 'Proxmox / MikroTik / Docker'],
    ['Security & SIEM', 'Wazuh / Kali / UU PDP Ready'],
    ['Automation & AI', 'n8n + Local Ollama LLMs'],
  ],
  ticker: ['Multi-site VLAN segmentation', 'Proxmox VE clustering', 'Wazuh SIEM & XDR hardening', 'n8n + Ollama local AI pipelines', 'PRTG & Zabbix observability', 'Full-stack web & QA deployment'],
};

export const works = [
  {
    category: 'infra',
    tag: 'Network Architecture',
    fact: '4 facilities',
    year: '2026',
    title: 'Multi-Site Enterprise Network & VLAN Architecture',
    summary: 'Engineered Layer 2/3 segmentation, dual-WAN failover, and encrypted site-to-site VPN tunnels across 4 operational facilities using MikroTik, UniFi, TP-Link JetStream, and Ruijie hardware.',
    stack: ['MikroTik RouterOS', 'UniFi', 'TP-Link JetStream', 'Ruijie'],
    visual: 'topology',
    scope: '4 facilities // production',
    highlights: [
      'Segmented corporate, guest, IoT/CCTV, and server management traffic across dedicated VLANs.',
      'Configured MikroTik core routing with automated ISP failover and QoS traffic shaping.',
      'Unified wireless roaming and switch port security across UniFi, TP-Link JetStream, and Ruijie devices.',
    ],
  },
  {
    category: 'infra security',
    tag: 'Observability & SIEM',
    fact: '99.9% uptime',
    year: '2026',
    title: 'Unified Observability & EWS Platform',
    summary: 'Built a centralized Early Warning System that joins Proxmox VE telemetry, PRTG and Zabbix SNMP metrics, and Wazuh SIEM/XDR endpoint alerting.',
    stack: ['Proxmox VE', 'PRTG', 'Zabbix', 'Wazuh SIEM'],
    visual: 'telemetry',
    scope: 'Enterprise EWS // uptime focus',
    highlights: [
      'Virtualized core services on Proxmox VE with automated snapshot retention policies.',
      'Deployed PRTG and Zabbix SNMP sensors for real-time latency, resource, and UPS power alerts.',
      'Integrated Wazuh agents across Linux and Windows endpoints for integrity and intrusion detection.',
    ],
  },
  {
    category: 'infra web',
    tag: 'Self-hosted AI',
    fact: 'Zero cloud lock-in',
    year: '2026',
    title: 'Self-Hosted AI & Automation Engine',
    summary: 'Architected a homelab pipeline pairing n8n orchestration with local Ollama Qwen LLMs and Kokoro neural TTS, exposed through Cloudflare Zero-Trust tunnels.',
    stack: ['n8n', 'Ollama Qwen', 'Kokoro TTS', 'Cloudflare Tunnel'],
    visual: 'pipeline',
    scope: 'Homelab & R&D // private automation',
    highlights: [
      'Orchestrated multi-step webhook and alert triage workflows using self-hosted n8n.',
      'Integrated local Ollama Qwen inference and Kokoro neural TTS for private summaries.',
      'Exposed internal endpoints through Zero-Trust Cloudflare Tunnels with no open router ports.',
    ],
  },
  {
    category: 'web',
    tag: 'Full-stack & QA',
    fact: 'Production deployment',
    year: '2025 — 2026',
    title: 'IndoKerja.id & TY Consulting Web Platforms',
    summary: 'Led technical QA, release workflows, SSL and reverse-proxy hardening, and corporate web engineering for IndoKerja.id and TY Consulting.',
    stack: ['Full-Stack QA', 'Nginx / SSL', 'CI/CD Release', 'Performance Audit'],
    visual: 'web',
    scope: 'Production web platforms',
    highlights: [
      'Structured end-to-end QA cases for authentication, job filtering, and mobile responsiveness.',
      'Hardened Nginx reverse proxy headers, automated TLS certificates, and asset caching.',
      'Streamlined Git release workflows for controlled production updates.',
    ],
  },
  {
    category: 'security',
    tag: 'Offensive Security & Hardening',
    fact: 'HTB Academy & isolated lab',
    year: '2026',
    title: 'Kali Linux Offensive Security & Recon Lab',
    summary: 'Constructed an isolated virtualized security range to validate Wazuh defensive rules against reconnaissance and privilege escalation techniques.',
    stack: ['Kali Linux', 'Nmap Recon', 'HTB Academy', 'Endpoint Hardening'],
    visual: 'terminal',
    scope: 'Purple-team lab & compliance',
    highlights: [
      'Conducted structured Nmap service enumeration and vulnerability assessments from Kali Linux.',
      'Applied HTB Academy testing methods to audit web applications and SSH configurations.',
      'Tuned Wazuh active-response rules and endpoint privilege controls aligned with UU PDP readiness.',
    ],
  },
];

export const services = [
  {
    code: 'INFRA',
    title: 'Network & Infrastructure Engineering',
    text: 'Designing fault-tolerant multi-site networks, high-availability Proxmox clusters, and SNMP telemetry stacks.',
    points: ['Multi-site VLAN & routing', 'Proxmox virtualization', 'PRTG & Zabbix monitoring', 'High-availability design'],
  },
  {
    code: 'SECOPS',
    title: 'Cybersecurity & SIEM Hardening',
    text: 'Protecting endpoints and perimeters through Wazuh SIEM monitoring, vulnerability scanning, and compliance readiness.',
    points: ['Wazuh SIEM deployment', 'Vulnerability assessment', 'Endpoint privilege control', 'UU PDP compliance readiness'],
  },
  {
    code: 'AUTO-WEB',
    title: 'Self-Hosted AI & Web Development',
    text: 'Reducing SaaS lock-in with private n8n workflows, local LLMs, and production-hardened web platforms.',
    points: ['n8n workflow automation', 'Local LLM integration', 'Full-stack web & WordPress', 'Technical QA & auditing'],
  },
];

export const processSteps = [
  ['Discover & Audit', 'Map network topologies, identify single points of failure, audit firewall rules, and assess security posture.', 'Topology map & risk matrix'],
  ['Architect & Harden', 'Design resilient open-source infrastructure, segmented VLANs, Zero-Trust ingress, and maintainable web codebases.', 'Hardened infra & IaC configs'],
  ['Deploy & Observe', 'Launch with controlled cutovers, telemetry, webhook alerts, and administrator handover documentation.', 'Live telemetry & runbook SOP'],
];

export const about = {
  lead: 'Bridging real-world enterprise IT infrastructure operations with formal Information Technology education.',
  body: [
    'Fajar Dwi Putra, also known as Deon2817, is an IT Infrastructure & R&D Engineer based in Jakarta. Alongside managing multi-site networks, virtualization clusters, and security monitoring in production environments, he is pursuing a Bachelor of Science in Information Technology at Institut Teknologi Tangerang Selatan.',
    'This dual track supports systems work from packet-level routing and Linux hardening to container orchestration, user-facing web platforms, and private AI automation.',
  ],
  facts: [
    ['4+', 'Sites', 'Multi-site VLAN & VPN segmented'],
    ['99.9%', 'Uptime', 'Infrastructure and EWS focus'],
    ['100%', 'Self-hosted', 'Open-source autonomy'],
  ],
  timeline: [
    ['Present // Full-time', 'IT Infrastructure & R&D Engineer', 'PT Lima Dua Satu Teknologi Mandiri', 'Managing multi-site networking, Proxmox virtualization, PRTG/Zabbix observability, Wazuh SIEM hardening, and R&D automation pipelines.'],
    ['2025 — Present', 'QA & Deployment Lead', 'IndoKerja.id / PT Bintang Pitu Global', 'Overseeing QA, staging-to-production workflows, server reliability, and feature validation for IndoKerja.id.'],
    ['Ongoing // Independent', 'Freelance Web & Network Consultant', 'Independent / TY Consulting & Clients', 'Delivering corporate websites, VLAN/router configurations, reverse-proxy SSL setups, and self-hosted automation.'],
    ['Undergraduate // B.Sc.', 'B.Sc. in Information Technology', 'Institut Teknologi Tangerang Selatan', 'Focusing on computer networks, operating systems, cybersecurity principles, and software engineering.'],
  ],
  // Tag stack About dipisahkan dari komponen agar konten tetap terpusat di app/Data (FR-DS-03).
  stackTags: ['Debian/Ubuntu', 'WireGuard', 'Cloudflare', 'Ollama', 'PRTG/Zabbix', 'Tailwind CSS'],
  skills: [
    ['Proxmox VE & Linux Administration', 96],
    ['Networking, VLAN & MikroTik', 95],
    ['Docker & n8n Workflow Automation', 92],
    ['Full-Stack Web Dev, QA & Git', 90],
    ['Cybersecurity, Wazuh SIEM & Kali', 88],
  ],
};

export const faqs = [
  ['Are you available for both remote consulting and on-site infrastructure deployments?', 'Yes. Remote work is available for network configuration, Proxmox virtualization, Wazuh SIEM setup, n8n automation, and web development. On-site work can be arranged for physical audits and staging within Greater Jakarta.'],
  ['Why prioritize self-hosted and open-source architectures over cloud SaaS?', 'Self-hosted stacks such as Proxmox VE, Wazuh SIEM, n8n, and local Ollama LLMs keep operational data inside the perimeter and give the organization direct architectural ownership.'],
  ['What deliverables are provided after deployment?', 'Engagements can include topology diagrams, IP and VLAN tables, Docker Compose or infrastructure configuration repositories, backup runbooks, and administrator handover notes.'],
  ['What is the typical project timeline?', 'Focused automation or corporate web deployments often take 1–2 weeks. Multi-site VLAN segmentation, Proxmox clustering, and Wazuh plus PRTG observability rollouts usually take 2–4 weeks depending on site count and endpoints.'],
];
