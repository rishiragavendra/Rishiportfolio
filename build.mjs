// Vercel runs this on every push. It lists the pictures in certifications/, competitions/ and gallery/, then copies the site to dist/.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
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
      const row = {file, name: base(file)}, cut = folder !== 'gallery' ? row.name.lastIndexOf(' - ') : -1;
      if (cut > 0) { row.issuer = row.name.slice(cut + 3); row.name = row.name.slice(0, cut); }
      return Object.assign(row, info[base(file)]);
    });
}
fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out);
for (const f of ['index.html', 'css', 'js', 'assets', 'certifications', 'competitions', 'gallery', 'backup', 'robots.txt', 'sitemap.xml']) fs.cpSync(path.join(root, f), path.join(out, f), {recursive: true});
for (const f of ['certifications', 'competitions', 'gallery']) { const l = list(f); fs.writeFileSync(path.join(out, f, 'list.json'), JSON.stringify(l)); console.log(`${f}: ${l.length} pictures`); }

// Scripts and styles get a new address whenever they change, so a browser can never mix an old file with a new one.
{ const h = createHash('sha256'), walk = d => { for (const f of fs.readdirSync(d).sort()) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== 'vendor') walk(p); } else h.update(f).update(fs.readFileSync(p)); } };
  walk(path.join(root, 'js')); walk(path.join(root, 'css')); const v = h.digest('hex').slice(0, 10), page = path.join(out, 'index.html');
  for (const d of ['js', 'css']) fs.cpSync(path.join(root, d), path.join(out, 'v', v, d), {recursive: true, filter: s => path.basename(s) !== 'vendor'});
  fs.cpSync(path.join(root, 'assets', 'fonts'), path.join(out, 'v', v, 'assets', 'fonts'), {recursive: true});
  let s = fs.readFileSync(page, 'utf8'); for (const f of ['js/opening.js', 'js/main.js', 'css/site.css']) { if (!s.includes(`"${f}"`)) throw Error(`index.html no longer loads ${f}`); s = s.replaceAll(`"${f}"`, `"v/${v}/${f}"`); }
  fs.writeFileSync(page, s); console.log('version ' + v); }

// The same words as plain HTML, for search engines and for visitors without JavaScript.
try {
  const load = f => import('data:text/javascript;base64,' + fs.readFileSync(path.join(root, 'js', f)).toString('base64'));
  const c = await load('content.js'), {CASES} = await load('cases.js'), page = path.join(out, 'index.html'), site = 'https://rishiragavendraportfolio.vercel.app/';
  const esc = s => String(s).replace(/[&<>"]/g, x => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[x])), p = s => s ? `<p>${esc(s)}</p>` : '', a = (u, t) => u ? ` <a href="${esc(u)}">${t}</a>` : '';
  const part = (d, one) => `<h2>${esc(d.title)}</h2>${p(d.text)}${d.items.map(one).join('')}`, head = (x, sub) => `<h3>${esc(x.name)}</h3>${p(sub)}${p(x.text)}`;
  const names = f => `<ul>${list(f).map(x => `<li>${esc([x.name, x.award, x.issuer, x.date].filter(Boolean).join(', '))}${a(x.link, 'Verify')}</li>`).join('')}</ul>`;
  const html = p(c.ME.intro) + part(c.ABOUT, x => head(x, x.big)) + part(c.SKILLS, x => head(x) + p(x.tags.join(', '))) +
    part(c.PROJECTS, x => { const s = CASES[x.name]; return head(x, x.cat) + p(x.tags.join(', ')) + (s ? p(s.problem) + p(s.solution) + p(s.status) : '') + `<p>${a(x.live, 'Live site')}${a(x.repo, 'Source code')}</p>`; }) +
    `<h2>Certifications</h2><h3>Courses</h3>${names('certifications')}<h3>Competitions</h3>${names('competitions')}` + part(c.WINS, x => head(x)) + `<h2>Contact</h2><p><a href="mailto:${c.ME.email}">${c.ME.email}</a></p>`;
  const works = {'@context': 'https://schema.org', '@type': 'ItemList', name: 'Projects by Rishi Ragavendra R', itemListElement: c.PROJECTS.items.map((x, i) => ({'@type': 'ListItem', position: i + 1, item: {'@type': 'SoftwareSourceCode', name: x.name, description: x.text, keywords: x.tags.join(', '), url: x.live || x.repo, codeRepository: x.repo, author: {'@type': 'Person', name: 'Rishi Ragavendra R', url: site}}}))};
  fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace('<!--content-->', () => html).replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(works).replace(/</g, '\\u003c')}</script>\n</head>`));
  console.log('plain HTML version added');
} catch (e) { console.warn('The plain HTML version was skipped: ' + e.message); }
