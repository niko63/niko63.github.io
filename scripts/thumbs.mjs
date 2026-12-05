// Génère des vignettes (800 px) à côté des photos de voyage dans dist/, sans les ajouter au dépôt.
// Utilisées par la galerie et les cartes ; l'original reste ouvert au clic.
import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const root = new URL('../dist/voyages/', import.meta.url).pathname;
let n = 0;
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.jpe?g$/i.test(e.name) && !/\.thumb\.jpe?g$/i.test(e.name)) {
      const out = p.replace(/\.jpe?g$/i, '.thumb.jpg');
      await sharp(p).rotate().resize({ width: 800, withoutEnlargement: true }).jpeg({ quality: 72, mozjpeg: true }).toFile(out);
      n++;
    }
  }
}
await stat(root).then(() => walk(root)).catch(() => {});
console.log(`vignettes : ${n}`);
