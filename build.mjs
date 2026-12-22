// Vercel runs this on every push. It lists the pictures in certifications/ and gallery/, then copies the site to dist/.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url)), out = path.join(root, 'dist');

export function list(folder) {
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return [];
  let info = {};
  try { info = JSON.parse(fs.readFileSync(path.join(dir, 'details.json'), 'utf8').replace(/^\uFEFF/, '')); } catch (e) { if (e.code !== 'ENOENT') console.warn(`${folder}/details.json has a typo, so it was skipped.`); }
  const order = Object.keys(info), base = f => f.replace(/\.[^.]+$/, '');
  return fs.readdirSync(dir).filter(f => /\.(png|jpe?g|webp|gif)$/i.test(f))
    .sort((a, b) => order.indexOf(base(a)) - order.indexOf(base(b)) || a.localeCompare(b))
    .map(file => {
      const row = {file, name: base(file)}, cut = folder === 'certifications' ? row.name.lastIndexOf(' - ') : -1;
      if (cut > 0) { row.issuer = row.name.slice(cut + 3); row.name = row.name.slice(0, cut); }
      return Object.assign(row, info[base(file)]);
    });
}
fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out);
for (const f of ['index.html', 'css', 'js', 'assets', 'certifications', 'gallery', 'backup', 'robots.txt']) fs.cpSync(path.join(root, f), path.join(out, f), {recursive: true});
for (const f of ['certifications', 'gallery']) { const l = list(f); fs.writeFileSync(path.join(out, f, 'list.json'), JSON.stringify(l)); console.log(`${f}: ${l.length} pictures`); }
