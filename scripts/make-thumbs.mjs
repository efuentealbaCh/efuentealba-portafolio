// Genera miniaturas WebP (public/images/thumbs/) para las tarjetas de proyectos.
// Uso: node scripts/make-thumbs.mjs
// Las capturas originales pesan hasta 3 MB; las tarjetas solo necesitan ~720 px de ancho.
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'public/images';
const OUT = path.join(SRC, 'thumbs');

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => f.toLowerCase().endsWith('.png'));
for (const file of files) {
  const out = path.join(OUT, file.replace(/\.png$/i, '.webp'));
  await sharp(path.join(SRC, file))
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(out);
}
console.log(`${files.length} miniaturas en ${OUT}`);
