// Assemble src/ en une seule page index.html.
// node build.mjs          → version publique (GitHub Pages, installable) : index.html + sw.js à la racine du dépôt,
//                           images libres de Wikimedia Commons.
// node build.mjs --prive  → version privée (artifact Claude) : ../netter-prive/index.html + img/ (images des ronéos,
//                           © TUTECS : elles restent hors du dépôt public).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { checkData } from './tools/check.mjs';

const PRIVE = process.argv.includes('--prive');
const ORDER = ['util', 'art', 'photos', 'data-base', 'data-cas-1', 'data-cas-2', 'data-cas-3', 'data-quiz', 'data-quiz-2', 'libre-nlp', 'libre-exam', 'libre-modeles-1', 'libre-modeles-2', 'libre-modeles-3', 'libre-modeles-4', 'libre-modeles-5', 'libre-vie', 'pwa', 'engine', 'libre-engine'];

const css = readFileSync('src/styles.css', 'utf8');
const js = ORDER.map((n) => `/* ---------- ${n}.js ---------- */\n${readFileSync(`src/js/${n}.js`, 'utf8')}`).join('\n')
  .replace("const BUILD = '__BUILD__';", `const BUILD = '${PRIVE ? 'prive' : 'public'}';`);
if (/<\/script/i.test(js)) throw new Error('Le JS contient « </script> » : impossible de l\'insérer tel quel.');

const report = checkData(ORDER.filter((n) => !n.includes('engine') && n !== 'pwa').map((n) => readFileSync(`src/js/${n}.js`, 'utf8')).join('\n'));
if (report.errors.length) {
  console.error('Données invalides :\n- ' + report.errors.join('\n- '));
  process.exit(1);
}

let html = readFileSync('src/index.template.html', 'utf8')
  .replace('/*__CSS__*/', () => css)
  .replace('/*__JS__*/', () => js);

if (PRIVE) {
  html = html.replace(/<!--PWA-->[\s\S]*?<!--\/PWA-->\n?/, '');
  const out = '../netter-prive';
  mkdirSync(`${out}/img`, { recursive: true });
  writeFileSync(`${out}/index.html`, html);
  const PHOTOS = vm.runInNewContext(`${readFileSync('src/js/photos.js', 'utf8')};PHOTOS`, {});
  const keys = Object.keys(PHOTOS).filter((k) => PHOTOS[k].r);
  keys.forEach((k) => {
    const src = `../netter-img/prive/${k}.jpg`;
    if (!existsSync(src)) throw new Error(`Image privée manquante : ${src}`);
    copyFileSync(src, `${out}/img/${k}.jpg`);
  });
  console.log(`Version privée : ${out}/index.html (${(Buffer.byteLength(html) / 1024).toFixed(0)} Ko) + ${keys.length} images de ronéos · ${report.summary}`);
} else {
  // La version bouge dès que la page, le manifeste ou une icône change : les appli installées se mettent à jour
  const h = createHash('sha256').update(html).update(readFileSync('manifest.webmanifest'));
  readdirSync('app').sort().forEach((f) => h.update(f).update(readFileSync(`app/${f}`)));
  const version = h.digest('hex').slice(0, 10);
  writeFileSync('index.html', html);
  writeFileSync('sw.js', readFileSync('src/sw.template.js', 'utf8').replace('__VERSION__', version));
  console.log(`Version publique : index.html (${(Buffer.byteLength(html) / 1024).toFixed(0)} Ko) + sw.js (version ${version}) · ${report.summary}`);
}
if (report.warnings.length) console.log('Avertissements :\n- ' + report.warnings.join('\n- '));
