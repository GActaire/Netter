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
  vm.runInContext(`${code}\n;globalThis.__out = { CASES, QUIZ, SERV, SECTIONS, EXAM_CATS, TAGS, THORAX_ZONES, ABDO_ZONES,
    MODELES: typeof MODELES !== 'undefined' ? MODELES : null, INTENTS: typeof INTENTS !== 'undefined' ? INTENTS : null, NEG: typeof NEG !== 'undefined' ? NEG : null,
    GESTE: typeof GESTE !== 'undefined' ? GESTE : null, NORMAL: typeof NORMAL !== 'undefined' ? NORMAL : null, FICHES_L: typeof FICHES_L !== 'undefined' ? FICHES_L : null,
    ORIENT: typeof ORIENT !== 'undefined' ? ORIENT : null, FROTTIS: typeof FROTTIS !== 'undefined' ? FROTTIS : [], PHOTOS: typeof PHOTOS !== 'undefined' ? PHOTOS : {}, REGLES };`, ctx);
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

  const libre = checkLibre(Object.assign({}, ctx.__out, { CASES, SERV, TAGS, THORAX_ZONES, ABDO_ZONES }), err, warn);

  const per = {};
  CASES.forEach((c) => { per[c.s] = (per[c.s] || 0) + 1; });
  const summary = `${CASES.length} patients (${Object.entries(per).map(([k, v]) => `${k} ${v}`).join(', ')}) · ${QUIZ.length} questions flash (${QUIZ.filter((q) => q.t === 'A').length} rang A)${libre}`;
  return { errors, warnings, summary };
}

/* Garde sans fin : modèles de patients, fiches, intentions et gestes */
function checkLibre(o, err, warn) {
  const { MODELES, INTENTS, NEG, GESTE, NORMAL, FICHES_L, ORIENT, CASES, SERV, TAGS, THORAX_ZONES, ABDO_ZONES, FROTTIS, PHOTOS, REGLES } = o;
  const imgOk = (k) => ['purpura', 'zona', 'lyell', 'tympan-chol', 'tympan-norm', 'petechies'].includes(k) || (/^frottis-/.test(k) && FROTTIS.includes(k.slice(8))) || !!PHOTOS[k];
  if (!MODELES) return '';
  const INT = Object.fromEntries(INTENTS.map((i) => [i.id, i]));
  INTENTS.forEach((i) => { if (!NEG[i.id]) err('NLP', `pas de réponse par défaut (NEG) pour « ${i.id} »`); });
  Object.keys(GESTE).forEach((g) => { if (g !== 'constantes' && !NORMAL[g]) err('trousse', `pas de résultat normal pour « ${g} »`); });
  Object.entries(FICHES_L).forEach(([k, f]) => {
    if (!f.t || !f.src || !Array.isArray(f.p) || !f.p.length) err('fiche ' + k, 'fiche incomplète');
    else f.p.forEach((pt, i) => { if (!Array.isArray(pt) || typeof pt[0] !== 'string' || (pt[1] && !TAGS[pt[1]])) err('fiche ' + k, `point ${i + 1} mal formé`); });
  });
  const ORI = new Set(ORIENT.map((x) => x.id)), ZA = new Set(ABDO_ZONES.map((z) => z.id)), ZT = new Set(THORAX_ZONES.map((z) => z.id));
  const PH = /\{(?!e\}|cd\}|cdf\}|il\}|Il\}|job\}|[^{}|]*\|[^{}]*\})[^}]*\}/;
  const ids = new Set(); const usedF = new Set();
  const txt = (id, where, t) => { if (typeof t === 'string' && PH.test(t)) err(id, `${where} : repère inconnu dans « ${t.slice(0, 60)} »`); };
  const checkBlock = (id, tag, b) => {
    Object.entries(b.A || {}).forEach(([k, v]) => { if (!INT[k]) err(id, `${tag}A.${k} : intention inconnue`); txt(id, `${tag}A.${k}`, v); });
    Object.entries(b.E || {}).forEach(([k, v]) => {
      if (!GESTE[k]) err(id, `${tag}E.${k} : geste inconnu`);
      if (k === 'constantes') { if (typeof v !== 'object') err(id, `${tag}E.constantes doit être un objet`); return; }
      if (typeof v === 'string') return txt(id, `${tag}E.${k}`, v);
      if (!v || typeof v !== 'object' || typeof v.r !== 'string') return err(id, `${tag}E.${k} : objet sans résultat r`);
      txt(id, `${tag}E.${k}`, v.r);
      if (v.img && !imgOk(v.img)) err(id, `${tag}E.${k} : image inconnue (${v.img})`);
      if (k === 'palp_abdo') { if (v.q && !ZA.has(v.q)) err(id, `${tag}palp_abdo.q inconnu`); Object.keys(v.zr || {}).forEach((z) => { if (!ZA.has(z)) err(id, `${tag}palp_abdo.zr.${z} inconnu`); }); }
      if (k === 'ausc_cardio') { if (v.foyer && !ZT.has(v.foyer)) err(id, 'foyer inconnu'); Object.keys(v.res || {}).forEach((z) => { if (!ZT.has(z)) err(id, `res.${z} inconnu`); }); }
    });
    (b.K || []).forEach((k) => k.split('|').forEach((x) => { if (!INT[x]) err(id, `${tag}K « ${x} » inconnu`); }));
    (b.KE || []).forEach((k) => k.split('|').forEach((x) => { if (!GESTE[x]) err(id, `${tag}KE « ${x} » inconnu`); }));
    if (b.o) { if (!Object.keys(b.o).every((k) => ORI.has(k)) || !Object.values(b.o).some((v) => v === 1)) err(id, `${tag}orientation : clés ${[...ORI].join('/')} et un score 1 requis`); }
    if (b.u != null && typeof b.u !== 'number') err(id, `${tag}u doit être un nombre`);
    ['ouv', 'motif'].forEach((k) => txt(id, tag + k, b[k]));
    if (b.E && b.E.frottis && typeof b.E.frottis === 'object' && b.E.frottis.img && !/^frottis-/.test(b.E.frottis.img)) err(id, `${tag}E.frottis : image de frottis attendue`);
  };
  MODELES.forEach((m) => {
    const id = 'modèle ' + m.id;
    if (ids.has(m.id)) err(id, 'id en double'); ids.add(m.id);
    if (!SERV[m.s]) err(id, `service « ${m.s} » inconnu`);
    if (!Array.isArray(m.age) || m.age.length !== 2 || m.age[0] > m.age[1]) err(id, 'âge [min, max] invalide');
    if (!['M', 'F', 'MF'].includes(m.sexe)) err(id, 'sexe M, F ou MF');
    if (![1, 2, 3].includes(m.diff)) err(id, 'diff 1, 2 ou 3');
    if (!m.motif || !m.ind) err(id, 'motif ou ind manquant');
    if (m.regle && !REGLES.some((r) => r.id === m.regle && r.s === m.s)) err(id, `règle « ${m.regle} » inconnue ou d'un autre service`);
    txt(id, 'ind', m.ind);
    (m.main || []).forEach((x) => { if (!INT[x]) err(id, `main « ${x} » inconnu`); });
    checkBlock(id, '', m);
    const vs = m.V && m.V.length ? m.V : [{}];
    vs.forEach((v, i) => {
      const tag = m.V ? `V${i + 1}.` : '';
      if (m.V) checkBlock(id, tag, v);
      if (!(v.ouv || m.ouv)) err(id, `${tag}ouv manquant`);
      if (!((v.dx || m.dx) || []).length) err(id, `${tag}dx manquant`);
      if (!((v.K || m.K) || []).length || !((v.KE || m.KE) || []).length) err(id, `${tag}K ou KE vide`);
      if (!(v.o || m.o)) err(id, `${tag}orientation manquante`);
    });
    const f = m.fiche;
    if (typeof f === 'string' && f[0] === '@') { if (!CASES.some((c) => c.id === f.slice(1))) err(id, `fiche ${f} : cas guidé introuvable`); }
    else if (typeof f === 'string') { if (!FICHES_L[f]) err(id, `fiche « ${f} » introuvable`); else usedF.add(f); }
    else err(id, 'fiche manquante');
    if (!m.job && /\{job\}/.test(JSON.stringify(m))) warn(id, '{job} utilisé : métier tiré au sort');
  });
  Object.keys(FICHES_L).forEach((k) => { if (!usedF.has(k)) warn('fiche ' + k, 'aucun modèle ne l\'utilise'); });
  return ` · ${MODELES.length} maladies en garde sans fin (${INTENTS.length} intentions, ${Object.keys(GESTE).length} gestes)`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const ORDER = ['util', 'art', 'photos', 'data-base', 'data-cas-1', 'data-cas-2', 'data-cas-3', 'data-quiz', 'data-quiz-2', 'libre-nlp', 'libre-exam', 'libre-modeles-1', 'libre-modeles-2', 'libre-modeles-3', 'libre-modeles-4', 'libre-modeles-5'];
  const r = checkData(ORDER.map((n) => readFileSync(new URL(`../src/js/${n}.js`, import.meta.url), 'utf8')).join('\n'));
  console.log(r.summary);
  if (r.warnings.length) console.log('Avertissements :\n- ' + r.warnings.join('\n- '));
  if (r.errors.length) { console.error('Erreurs :\n- ' + r.errors.join('\n- ')); process.exit(1); }
  console.log('Tout est valide.');
}
