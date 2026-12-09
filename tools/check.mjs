// Vérifie que chaque patient et chaque question flash respecte le format attendu par le moteur.
// Lancé automatiquement par build.mjs ; utilisable seul : node tools/check.mjs
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const IMGS = ['purpura', 'zona', 'lyell', 'tympan-chol', 'tympan-norm'];
const TYPES = ['check', 'tri', 'grid', 'zones', 'pick', 'vitro', 'img'];
const STEP_KINDS = ['choice', 'multi', 'stamp', 'grid', 'inq'];

export function checkData(code) {
  const ctx = vm.createContext({ console });
  vm.runInContext(`${code}\n;globalThis.__out = { CASES, QUIZ, SERV, SECTIONS, EXAM_CATS, TAGS, THORAX_ZONES, ABDO_ZONES };`, ctx);
  const { CASES, QUIZ, SERV, SECTIONS, EXAM_CATS, TAGS, THORAX_ZONES, ABDO_ZONES } = ctx.__out;
  const errors = [], warnings = [];
  const err = (id, m) => errors.push(`[${id}] ${m}`);
  const warn = (id, m) => warnings.push(`[${id}] ${m}`);
  const isNote = (n) => Array.isArray(n) && typeof n[0] === 'string' && Array.isArray(n[1]) && n[1].length >= 2 && typeof n[2] === 'string' && (n[3] === undefined || n[3] === '' || TAGS[n[3]]);
  const ids = new Set();

  CASES.forEach((c, ci) => {
    const id = c.id || `cas n°${ci + 1}`;
    if (!c.id) err(id, 'id manquant');
    if (ids.has(c.id)) err(id, 'id en double');
    ids.add(c.id);
    if (!SERV[c.s]) err(id, `service inconnu « ${c.s} »`);
    ['titre', 'motif', 'ouv', 'ouvB', 'ind'].forEach((k) => { if (typeof c[k] !== 'string' || !c[k]) err(id, `champ « ${k} » manquant`); });
    const p = c.pat || {};
    ['nom', 'civ', 'court', 'job', 'sexe'].forEach((k) => { if (!p[k]) err(id, `pat.${k} manquant`); });
    if (typeof p.age !== 'number') err(id, 'pat.age doit être un nombre');
    if (typeof c.tI !== 'number' || typeof c.tE !== 'number') err(id, 'tI et tE (minutes) doivent être des nombres');
    if (c.motifNote && !isNote(c.motifNote)) err(id, 'motifNote mal formée');
    if (c.urg && typeof c.urg.seuil !== 'number') err(id, 'urg.seuil doit être un nombre');

    (c.Q || []).forEach((q, i) => {
      if (!SECTIONS[q.sec] || q.sec === 'comm') err(id, `Q${i + 1} : section « ${q.sec} » invalide`);
      if (!q.q) err(id, `Q${i + 1} : texte de question manquant`);
      if (typeof q.r !== 'string' || (!q.r && !q.revele)) err(id, `Q${i + 1} : réponse manquante`);
      if (q.note && !isNote(q.note)) err(id, `Q${i + 1} : note mal formée`);
      if (q.key && q.inutile) err(id, `Q${i + 1} : clé ET inutile`);
    });
    const keysQ = (c.Q || []).filter((q) => q.key).length;
    if (!keysQ) warn(id, 'aucune question clé');
    if ((c.Q || []).some((q) => q.revele) && !c.inq) err(id, 'question « revele » sans bloc inq');

    const exIds = new Set((c.E || []).filter((e) => e.id).map((e) => e.id));
    (c.E || []).forEach((e, i) => {
      const tag = `E${i + 1} (${e.t || '?'})`;
      if (!EXAM_CATS[e.cat]) err(id, `${tag} : catégorie « ${e.cat} » invalide`);
      if (!e.t || typeof e.r !== 'string') err(id, `${tag} : t ou r manquant`);
      if (e.note && !isNote(e.note)) err(id, `${tag} : note mal formée`);
      if (e.apres && !exIds.has(e.apres)) err(id, `${tag} : « apres » pointe vers un id inexistant (${e.apres})`);
      if (e.img && !IMGS.includes(e.img)) err(id, `${tag} : image « ${e.img} » inconnue`);
      if (e.type && !TYPES.includes(e.type)) err(id, `${tag} : type « ${e.type} » inconnu`);
      if (e.type === 'check' && !(Array.isArray(e.opts) && e.opts.some((o) => o[1]))) err(id, `${tag} : check sans bonne réponse`);
      if (e.type === 'tri' && !(Array.isArray(e.cats) && Array.isArray(e.items) && e.items.every((it) => it[1] >= 0 && it[1] < e.cats.length))) err(id, `${tag} : tri mal formé`);
      if (e.type === 'grid' && !(Array.isArray(e.rows) && e.rows.every((r) => Array.isArray(r[1]) && r[2] >= 0 && r[2] < r[1].length))) err(id, `${tag} : grille mal formée`);
      if (e.type === 'zones') {
        if (e.diag === 'abdomen') { if (!ABDO_ZONES.some((z) => z.id === e.painful)) err(id, `${tag} : painful « ${e.painful} » inconnu`); }
        else if (!THORAX_ZONES.some((z) => z.id === e.target) || !e.res || !e.res[e.target]) err(id, `${tag} : cible thorax ou résultats manquants`);
      }
      if (e.type === 'pick' && !(typeof e.seed === 'number' && e.odd >= 0 && e.odd < (e.n || 7))) err(id, `${tag} : pick mal formé`);
    });
    if (!(c.E || []).some((e) => e.key)) warn(id, 'aucun examen clé');

    const steps = c.F || [];
    if (!steps.length) err(id, 'aucune étape de conclusion');
    steps.forEach((st, i) => {
      const tag = `F${i + 1}`;
      if (!STEP_KINDS.includes(st.k)) err(id, `${tag} : type « ${st.k} » inconnu`);
      if (st.k === 'inq' && !(c.inq && c.inq.r && c.inq.q && Array.isArray(c.inq.o) && c.inq.e)) err(id, `${tag} : étape inq sans bloc inq complet`);
      if (['choice', 'multi', 'stamp', 'grid'].includes(st.k) && !st.q) err(id, `${tag} : question manquante`);
      if (st.k === 'choice' && !(Array.isArray(st.o) && st.o.length >= 2)) err(id, `${tag} : options manquantes`);
      if (st.k === 'multi' && !(Array.isArray(st.c) && st.c.length && st.c.every((k) => k >= 0 && k < st.o.length))) err(id, `${tag} : indices c invalides`);
      if (st.k === 'stamp' && !(Array.isArray(st.o) && st.o.some((o) => o[1] === 1) && st.o.every((o) => ['r', 'g', 'o', 'b'].includes(o[2])))) err(id, `${tag} : tampons mal formés (un score 1 requis, couleurs r/g/o/b)`);
      if (st.k === 'grid' && !(Array.isArray(st.rows) && st.rows.every((r) => Array.isArray(r[1]) && r[2] >= 0 && r[2] < r[1].length))) err(id, `${tag} : grille mal formée`);
      if (st.tag && !TAGS[st.tag]) err(id, `${tag} : étiquette « ${st.tag} » inconnue`);
    });
    if (!(c.fiche && c.fiche.t && Array.isArray(c.fiche.p) && c.fiche.p.length && c.fiche.src)) err(id, 'fiche incomplète');
    else c.fiche.p.forEach((pt, i) => { if (!Array.isArray(pt) || typeof pt[0] !== 'string' || (pt[1] && !TAGS[pt[1]])) err(id, `fiche point ${i + 1} mal formé`); });
    if (!(Array.isArray(c.jr) && c.jr.length === 2)) err(id, 'jr doit contenir 2 titres de journal');
  });

  const qids = new Set();
  QUIZ.forEach((q) => {
    if (qids.has(q.id)) err(q.id, 'id de quiz en double');
    qids.add(q.id);
    if (!SERV[q.s]) err(q.id, 'service inconnu');
    if (!q.q || !Array.isArray(q.o) || q.o.length < 2 || !q.e) err(q.id, 'question flash incomplète');
    if (q.t && !TAGS[q.t]) err(q.id, `étiquette « ${q.t} » inconnue`);
    if (new Set(q.o).size !== q.o.length) err(q.id, 'options en double');
  });

  const per = {};
  CASES.forEach((c) => { per[c.s] = (per[c.s] || 0) + 1; });
  const summary = `${CASES.length} patients (${Object.entries(per).map(([k, v]) => `${k} ${v}`).join(', ')}) · ${QUIZ.length} questions flash (${QUIZ.filter((q) => q.t === 'A').length} rang A)`;
  return { errors, warnings, summary };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ORDER = ['util', 'art', 'data-base', 'data-cas-1', 'data-cas-2', 'data-cas-3', 'data-quiz'];
  const r = checkData(ORDER.map((n) => readFileSync(new URL(`../src/js/${n}.js`, import.meta.url), 'utf8')).join('\n'));
  console.log(r.summary);
  if (r.warnings.length) console.log('Avertissements :\n- ' + r.warnings.join('\n- '));
  if (r.errors.length) { console.error('Erreurs :\n- ' + r.errors.join('\n- ')); process.exit(1); }
  console.log('Tout est valide.');
}
