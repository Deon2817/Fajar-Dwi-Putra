import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const publicDir = join(process.cwd(), 'public');
mkdirSync(publicDir, { recursive: true });

const markSvg = ({ rounded = true } = {}) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${rounded ? 12 : 0}" fill="#0A0A0A"/>
  ${rounded ? '<rect x="0.75" y="0.75" width="62.5" height="62.5" rx="11.25" fill="none" stroke="#2B2B2B" stroke-width="1.5"/>' : ''}
  <path d="M17 13h31v9H27v7.5h17v9H27V51h-10z" fill="#F4F4F5"/>
  <rect x="42" y="45" width="12" height="6" fill="#FF4D00"/>
</svg>`;

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#1E1E1E" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#0A0A0A"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="#2B2B2B" stroke-width="2"/>
  <rect x="28" y="28" width="112" height="6" fill="#FF4D00"/>
  <rect x="1146" y="596" width="26" height="6" fill="#E5FF00"/>

  <text x="76" y="102" fill="#FF4D00" font-family="Consolas, 'Courier New', monospace" font-size="22" font-weight="700" letter-spacing="3">// 01 — ENGINEERING PORTFOLIO</text>
  <text x="1124" y="102" fill="#8E8E93" font-family="Consolas, 'Courier New', monospace" font-size="20" text-anchor="end" letter-spacing="2">JKT // GMT+7</text>
  <line x1="76" y1="130" x2="1124" y2="130" stroke="#1E1E1E" stroke-width="2"/>

  <text x="70" y="318" fill="#F4F4F5" font-family="'Arial Black', 'Segoe UI', Arial, sans-serif" font-size="188" font-weight="900" letter-spacing="-6">FAJAR<tspan fill="#FF4D00">_</tspan></text>

  <text x="76" y="392" fill="#F4F4F5" font-family="'Segoe UI', Arial, sans-serif" font-size="42" font-weight="600">IT Infrastructure · DevOps &amp; Cybersecurity</text>
  <text x="76" y="444" fill="#8E8E93" font-family="Consolas, 'Courier New', monospace" font-size="24">Multi-site networking · Proxmox VE · Wazuh SIEM · n8n + local AI</text>

  <line x1="76" y1="510" x2="1124" y2="510" stroke="#1E1E1E" stroke-width="2"/>
  <text x="76" y="560" fill="#F4F4F5" font-family="Consolas, 'Courier New', monospace" font-size="22" font-weight="700">deon2817.github.io/Fajar-Dwi-Putra</text>
  <text x="1124" y="560" fill="#E5FF00" font-family="Consolas, 'Courier New', monospace" font-size="22" text-anchor="end" letter-spacing="1">FAJAR DWI PUTRA  //  @DEON2817</text>
</svg>`;

const mark = Buffer.from(markSvg());
const markFullBleed = Buffer.from(markSvg({ rounded: false }));
const og = Buffer.from(ogSvg);

writeFileSync(join(publicDir, 'favicon.svg'), markSvg().trim() + '\n');

const pngJobs = [
  [mark, 32, 'favicon-32.png'],
  [mark, 192, 'favicon-192.png'],
  [mark, 512, 'favicon-512.png'],
  [markFullBleed, 180, 'apple-touch-icon.png'],
  [og, 1200, 'og-image.png'],
];

for (const [source, size, name] of pngJobs) {
  const pipeline = sharp(source, { density: 300 });
  const buffer = name === 'og-image.png'
    ? await pipeline.png().toBuffer()
    : await pipeline.resize(size, size, { fit: 'fill' }).png().toBuffer();
  writeFileSync(join(publicDir, name), buffer);
  console.log(`generated public/${name} (${buffer.length} bytes)`);
}
