const enHero = {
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

const enWorks = [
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

const enServices = [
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

const enProcessSteps = [
  ['Discover & Audit', 'Map network topologies, identify single points of failure, audit firewall rules, and assess security posture.', 'Topology map & risk matrix'],
  ['Architect & Harden', 'Design resilient open-source infrastructure, segmented VLANs, Zero-Trust ingress, and maintainable web codebases.', 'Hardened infra & IaC configs'],
  ['Deploy & Observe', 'Launch with controlled cutovers, telemetry, webhook alerts, and administrator handover documentation.', 'Live telemetry & runbook SOP'],
];

const enAbout = {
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

const enFaqs = [
  ['Are you available for both remote consulting and on-site infrastructure deployments?', 'Yes. Remote work is available for network configuration, Proxmox virtualization, Wazuh SIEM setup, n8n automation, and web development. On-site work can be arranged for physical audits and staging within Greater Jakarta.'],
  ['Why prioritize self-hosted and open-source architectures over cloud SaaS?', 'Self-hosted stacks such as Proxmox VE, Wazuh SIEM, n8n, and local Ollama LLMs keep operational data inside the perimeter and give the organization direct architectural ownership.'],
  ['What deliverables are provided after deployment?', 'Engagements can include topology diagrams, IP and VLAN tables, Docker Compose or infrastructure configuration repositories, backup runbooks, and administrator handover notes.'],
  ['What is the typical project timeline?', 'Focused automation or corporate web deployments often take 1–2 weeks. Multi-site VLAN segmentation, Proxmox clustering, and Wazuh plus PRTG observability rollouts usually take 2–4 weeks depending on site count and endpoints.'],
];

const idHero = {
  roles: ['Infrastruktur TI', 'DevOps & Keamanan Siber', 'Mahasiswa TI'],
  statement: 'Saya merancang arsitektur jaringan yang tangguh, pipeline otomasi self-hosted, dan sistem digital yang aman dengan tujuan yang jelas.',
  summary: 'Fajar Dwi Putra menggabungkan operasi infrastruktur multi-site perusahaan di PT Lima Dua Satu Teknologi Mandiri dengan studi formal Teknologi Informasi di ITTS. Fokus pekerjaannya pada kemandirian open-source, hardening Zero-Trust, dan sistem ketersediaan tinggi.',
  specs: [
    ['Peran utama', 'IT Infra & R&D Engineer'],
    ['Jalur akademik', 'Institut Teknologi Tangerang Selatan (ITTS)'],
    ['Stack inti', 'Proxmox / MikroTik / Docker'],
    ['Keamanan & SIEM', 'Wazuh / Kali / Siap UU PDP'],
    ['Otomasi & AI', 'n8n + Ollama LLM Lokal'],
  ],
  ticker: ['Segmentasi VLAN multi-site', 'Clustering Proxmox VE', 'Hardening Wazuh SIEM & XDR', 'Pipeline AI lokal n8n + Ollama', 'Observabilitas PRTG & Zabbix', 'Web full-stack & deployment QA'],
};

const idWorks = [
  {
    category: 'infra',
    tag: 'Arsitektur Jaringan',
    fact: '4 fasilitas',
    year: '2026',
    title: 'Arsitektur Jaringan & VLAN Enterprise Multi-Site',
    summary: 'Merancang segmentasi Layer 2/3, failover dual-WAN, dan tunnel VPN terenkripsi antar-site pada 4 fasilitas operasional menggunakan perangkat MikroTik, UniFi, TP-Link JetStream, dan Ruijie.',
    stack: ['MikroTik RouterOS', 'UniFi', 'TP-Link JetStream', 'Ruijie'],
    visual: 'topology',
    scope: '4 fasilitas // produksi',
    highlights: [
      'Mensegmentasi lalu lintas korporat, tamu, IoT/CCTV, dan manajemen server ke VLAN khusus.',
      'Mengonfigurasi routing inti MikroTik dengan failover ISP otomatis dan QoS traffic shaping.',
      'Menyatukan roaming nirkabel dan keamanan port switch pada perangkat UniFi, TP-Link JetStream, dan Ruijie.',
    ],
  },
  {
    category: 'infra security',
    tag: 'Observabilitas & SIEM',
    fact: '99,9% uptime',
    year: '2026',
    title: 'Platform Observabilitas & EWS Terpadu',
    summary: 'Membangun Early Warning System terpusat yang menggabungkan telemetri Proxmox VE, metrik SNMP PRTG dan Zabbix, serta alerting endpoint Wazuh SIEM/XDR.',
    stack: ['Proxmox VE', 'PRTG', 'Zabbix', 'Wazuh SIEM'],
    visual: 'telemetry',
    scope: 'EWS enterprise // fokus uptime',
    highlights: [
      'Memvirtualisasi layanan inti di Proxmox VE dengan kebijakan retensi snapshot otomatis.',
      'Men-deploy sensor SNMP PRTG dan Zabbix untuk alert latensi, resource, dan daya UPS secara real-time.',
      'Mengintegrasikan agen Wazuh di endpoint Linux dan Windows untuk deteksi integritas dan intrusi.',
    ],
  },
  {
    category: 'infra web',
    tag: 'AI Self-Hosted',
    fact: 'Tanpa cloud lock-in',
    year: '2026',
    title: 'Mesin AI & Otomasi Self-Hosted',
    summary: 'Merancang pipeline homelab yang memadukan orkestrasi n8n dengan Ollama Qwen LLM lokal dan Kokoro neural TTS, diekspos lewat tunnel Cloudflare Zero-Trust.',
    stack: ['n8n', 'Ollama Qwen', 'Kokoro TTS', 'Cloudflare Tunnel'],
    visual: 'pipeline',
    scope: 'Homelab & R&D // otomasi privat',
    highlights: [
      'Mengorkestrasi workflow webhook dan triase alert multi-langkah menggunakan n8n self-hosted.',
      'Mengintegrasikan inferensi Ollama Qwen lokal dan Kokoro neural TTS untuk ringkasan privat.',
      'Mengekspos endpoint internal lewat Cloudflare Tunnel Zero-Trust tanpa membuka port router.',
    ],
  },
  {
    category: 'web',
    tag: 'Full-stack & QA',
    fact: 'Deployment produksi',
    year: '2025 — 2026',
    title: 'Platform Web IndoKerja.id & TY Consulting',
    summary: 'Memimpin QA teknis, alur rilis, hardening SSL dan reverse-proxy, serta rekayasa web korporat untuk IndoKerja.id dan TY Consulting.',
    stack: ['Full-Stack QA', 'Nginx / SSL', 'CI/CD Release', 'Performance Audit'],
    visual: 'web',
    scope: 'Platform web produksi',
    highlights: [
      'Menyusun kasus QA end-to-end untuk autentikasi, filter lowongan, dan responsivitas mobile.',
      'Melakukan hardening header reverse proxy Nginx, sertifikat TLS otomatis, dan caching aset.',
      'Merampingkan alur rilis Git untuk pembaruan produksi yang terkendali.',
    ],
  },
  {
    category: 'security',
    tag: 'Offensive Security & Hardening',
    fact: 'HTB Academy & lab terisolasi',
    year: '2026',
    title: 'Lab Rekon & Offensive Security Kali Linux',
    summary: 'Membangun range keamanan virtual terisolasi untuk memvalidasi aturan defensif Wazuh terhadap teknik rekon dan eskalasi privilese.',
    stack: ['Kali Linux', 'Nmap Recon', 'HTB Academy', 'Endpoint Hardening'],
    visual: 'terminal',
    scope: 'Lab purple-team & kepatuhan',
    highlights: [
      'Melakukan enumerasi layanan Nmap terstruktur dan penilaian kerentanan dari Kali Linux.',
      'Menerapkan metode pengujian HTB Academy untuk mengaudit aplikasi web dan konfigurasi SSH.',
      'Menyetel aturan active-response Wazuh dan kontrol privilese endpoint selaras dengan kesiapan UU PDP.',
    ],
  },
];

const idServices = [
  {
    code: 'INFRA',
    title: 'Rekayasa Jaringan & Infrastruktur',
    text: 'Merancang jaringan multi-site toleran gangguan, cluster Proxmox ketersediaan tinggi, dan stack telemetri SNMP.',
    points: ['VLAN & routing multi-site', 'Virtualisasi Proxmox', 'Monitoring PRTG & Zabbix', 'Desain ketersediaan tinggi'],
  },
  {
    code: 'SECOPS',
    title: 'Keamanan Siber & Hardening SIEM',
    text: 'Melindungi endpoint dan perimeter melalui pemantauan Wazuh SIEM, pemindaian kerentanan, dan kesiapan kepatuhan.',
    points: ['Deployment Wazuh SIEM', 'Penilaian kerentanan', 'Kontrol privilese endpoint', 'Kesiapan kepatuhan UU PDP'],
  },
  {
    code: 'AUTO-WEB',
    title: 'AI Self-Hosted & Pengembangan Web',
    text: 'Mengurangi ketergantungan SaaS dengan workflow n8n privat, LLM lokal, dan platform web ter-hardening untuk produksi.',
    points: ['Otomasi workflow n8n', 'Integrasi LLM lokal', 'Web full-stack & WordPress', 'QA teknis & audit'],
  },
];

const idProcessSteps = [
  ['Temukan & Audit', 'Memetakan topologi jaringan, mengidentifikasi titik kegagalan tunggal, mengaudit aturan firewall, dan menilai postur keamanan.', 'Peta topologi & matriks risiko'],
  ['Rancang & Hardening', 'Merancang infrastruktur open-source yang tangguh, VLAN tersegmentasi, Zero-Trust ingress, dan basis kode web yang mudah dirawat.', 'Konfigurasi infra & IaC ter-hardening'],
  ['Deploy & Observasi', 'Meluncurkan dengan cutover terkendali, telemetri, alert webhook, dan dokumentasi serah terima administrator.', 'Telemetri live & runbook SOP'],
];

const idAbout = {
  lead: 'Menjembatani operasi infrastruktur TI perusahaan di dunia nyata dengan pendidikan formal Teknologi Informasi.',
  body: [
    'Fajar Dwi Putra, juga dikenal sebagai Deon2817, adalah IT Infrastructure & R&D Engineer yang berbasis di Jakarta. Selain mengelola jaringan multi-site, cluster virtualisasi, dan pemantauan keamanan di lingkungan produksi, ia menempuh studi Bachelor of Science Teknologi Informasi di Institut Teknologi Tangerang Selatan.',
    'Jalur ganda ini mendukung pekerjaan sistem mulai dari routing level paket dan hardening Linux hingga orkestrasi kontainer, platform web untuk pengguna, dan otomasi AI privat.',
  ],
  facts: [
    ['4+', 'Site', 'VLAN & VPN multi-site tersegmentasi'],
    ['99.9%', 'Uptime', 'Fokus infrastruktur dan EWS'],
    ['100%', 'Self-hosted', 'Kemandirian open-source'],
  ],
  timeline: [
    ['Sekarang // Full-time', 'IT Infrastructure & R&D Engineer', 'PT Lima Dua Satu Teknologi Mandiri', 'Mengelola jaringan multi-site, virtualisasi Proxmox, observabilitas PRTG/Zabbix, hardening Wazuh SIEM, dan pipeline otomasi R&D.'],
    ['2025 — Sekarang', 'QA & Deployment Lead', 'IndoKerja.id / PT Bintang Pitu Global', 'Mengawasi QA, alur staging-ke-produksi, keandalan server, dan validasi fitur untuk IndoKerja.id.'],
    ['Berkelanjutan // Independen', 'Konsultan Web & Jaringan Freelance', 'Independen / TY Consulting & Klien', 'Mengembangkan situs korporat, konfigurasi VLAN/router, setup SSL reverse-proxy, dan otomasi self-hosted.'],
    ['Sarjana // S1', 'B.Sc. Teknologi Informasi', 'Institut Teknologi Tangerang Selatan', 'Fokus pada jaringan komputer, sistem operasi, prinsip keamanan siber, dan rekayasa perangkat lunak.'],
  ],
  stackTags: ['Debian/Ubuntu', 'WireGuard', 'Cloudflare', 'Ollama', 'PRTG/Zabbix', 'Tailwind CSS'],
  skills: [
    ['Administrasi Proxmox VE & Linux', 96],
    ['Jaringan, VLAN & MikroTik', 95],
    ['Otomasi Alur Kerja Docker & n8n', 92],
    ['Pengembangan Web Full-Stack, QA & Git', 90],
    ['Keamanan Siber, Wazuh SIEM & Kali', 88],
  ],
};

const idFaqs = [
  ['Apakah Anda tersedia untuk konsultasi remote maupun deployment infrastruktur on-site?', 'Ya. Pekerjaan remote tersedia untuk konfigurasi jaringan, virtualisasi Proxmox, setup Wazuh SIEM, otomasi n8n, dan pengembangan web. Pekerjaan on-site dapat diatur untuk audit fisik dan staging di area Jabodetabek.'],
  ['Mengapa memprioritaskan arsitektur self-hosted dan open-source dibandingkan SaaS cloud?', 'Stack self-hosted seperti Proxmox VE, Wazuh SIEM, n8n, dan Ollama LLM lokal menjaga data operasional tetap di dalam perimeter dan memberikan kepemilikan arsitektur langsung kepada organisasi.'],
  ['Apa saja hasil yang diberikan setelah deployment?', 'Kerja sama dapat mencakup diagram topologi, tabel IP dan VLAN, repositori konfigurasi Docker Compose atau infrastruktur, runbook backup, dan catatan serah terima administrator.'],
  ['Berapa perkiraan durasi proyek?', 'Deployment web korporat atau otomasi terfokus biasanya memakan 1–2 minggu. Segmentasi VLAN multi-site, clustering Proxmox, dan rollout observabilitas Wazuh plus PRTG umumnya memakan 2–4 minggu tergantung jumlah site dan endpoint.'],
];

export const portfolio = {
  en: { hero: enHero, works: enWorks, services: enServices, processSteps: enProcessSteps, about: enAbout, faqs: enFaqs },
  id: { hero: idHero, works: idWorks, services: idServices, processSteps: idProcessSteps, about: idAbout, faqs: idFaqs },
};

export const hero = portfolio.en.hero;
export const works = portfolio.en.works;
export const services = portfolio.en.services;
export const processSteps = portfolio.en.processSteps;
export const about = portfolio.en.about;
export const faqs = portfolio.en.faqs;
