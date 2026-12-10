// Assemble src/ en un seul fichier index.html (jouable hors ligne, prêt pour GitHub Pages).
// Usage : node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { checkData } from './tools/check.mjs';

const ORDER = ['util', 'art', 'data-base', 'data-cas-1', 'data-cas-2', 'data-cas-3', 'data-quiz', 'data-quiz-2', 'libre-nlp', 'libre-exam', 'libre-modeles-1', 'libre-modeles-2', 'libre-modeles-3', 'libre-modeles-4', 'libre-modeles-5', 'engine', 'libre-engine'];

const css = readFileSync('src/styles.css', 'utf8');
const js = ORDER.map((n) => `/* ---------- ${n}.js ---------- */\n${readFileSync(`src/js/${n}.js`, 'utf8')}`).join('\n');
if (/<\/script/i.test(js)) throw new Error('Le JS contient « </script> » : impossible de l\'insérer tel quel.');

const report = checkData(ORDER.filter((n) => !n.includes('engine')).map((n) => readFileSync(`src/js/${n}.js`, 'utf8')).join('\n'));
if (report.errors.length) {
  console.error('Données invalides :\n- ' + report.errors.join('\n- '));
  process.exit(1);
}

const html = readFileSync('src/index.template.html', 'utf8')
  .replace('/*__CSS__*/', () => css)
  .replace('/*__JS__*/', () => js);
writeFileSync('index.html', html);
console.log(`index.html : ${(Buffer.byteLength(html) / 1024).toFixed(0)} Ko · ${report.summary}`);
if (report.warnings.length) console.log('Avertissements :\n- ' + report.warnings.join('\n- '));
