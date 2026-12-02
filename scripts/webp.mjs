// Исходники – assets/img (PNG/JPG), в сборку – только WebP в public/img (правило WebP 07.11.2026).
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
const src = 'assets/img', out = 'public/img';
mkdirSync(out, { recursive: true });
for (const f of readdirSync(src).filter((n) => /\.(png|jpe?g)$/i.test(n))) {
  const name = f.replace(/\.(png|jpe?g)$/i, '.webp');
  const info = await sharp(`${src}/${f}`).resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82 }).toFile(`${out}/${name}`);
  console.log(name, info.width + 'x' + info.height, Math.round(info.size / 1024) + ' КБ');
}
