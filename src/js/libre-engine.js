/* ============ libre-engine.js — la Garde sans fin : patients générés, questions tapées ============ */
let L = null;   // consultation libre en cours
let RUN = null; // garde sans fin en cours (sauvegardée dans S().libre.run)

const NUIT_N = 4, MAX_FAUTES = 3, SERIE_N = 5;
const multNuit = (n) => 1 + 0.25 * (n - 1);
const slackI = (n) => Math.max(4, 9 - n), slackE = (n) => Math.max(2, 6 - n), slackU = (n) => Math.max(1, 4 - n);
const lowerFirst = (s) => (s ? s[0].toLowerCase() + s.slice(1) : s);
const MOD_BY = Object.fromEntries(MODELES.map((m) => [m.id, m]));

/* ---------------- Identités ---------------- */
const PRENOMS = {
  M: {
    old: ['Marcel', 'André', 'René', 'Raymond', 'Roger', 'Georges', 'Robert', 'Jacques', 'Jean', 'Pierre', 'Lucien', 'Henri', 'Maurice', 'Paul', 'Gérard', 'Bernard', 'Claude', 'Mohamed', 'Ahmed', 'Antonio', 'Manuel', 'Yves', 'Guy', 'Michel'],
    mid: ['Philippe', 'Alain', 'Patrick', 'Christophe', 'Éric', 'Laurent', 'Stéphane', 'Pascal', 'Thierry', 'Didier', 'Frédéric', 'Olivier', 'Bruno', 'Dominique', 'Karim', 'Rachid', 'Farid', 'Nordine', 'Mamadou', 'Serge', 'Gilles', 'Franck', 'Vincent', 'Sébastien', 'David', 'Nicolas', 'Hervé', 'Joël'],
    young: ['Thomas', 'Lucas', 'Hugo', 'Maxime', 'Julien', 'Antoine', 'Kevin', 'Romain', 'Mehdi', 'Yanis', 'Bilal', 'Théo', 'Clément', 'Alexandre', 'Florian', 'Adrien', 'Moussa', 'Samuel', 'Quentin', 'Nathan', 'Rayan', 'Enzo', 'Ibrahim', 'Jordan'],
  },
  F: {
    old: ['Jeanne', 'Simone', 'Jacqueline', 'Monique', 'Josette', 'Paulette', 'Odette', 'Yvette', 'Denise', 'Germaine', 'Colette', 'Suzanne', 'Marie', 'Françoise', 'Ginette', 'Fatima', 'Maria', 'Huguette', 'Lucienne', 'Raymonde', 'Christiane', 'Micheline'],
    mid: ['Nathalie', 'Isabelle', 'Sylvie', 'Catherine', 'Valérie', 'Sandrine', 'Christine', 'Véronique', 'Patricia', 'Corinne', 'Karine', 'Martine', 'Nadia', 'Samia', 'Malika', 'Aïcha', 'Brigitte', 'Pascale', 'Hélène', 'Céline', 'Stéphanie', 'Fabienne', 'Laurence', 'Agnès'],
    young: ['Camille', 'Léa', 'Manon', 'Chloé', 'Sarah', 'Inès', 'Julie', 'Laura', 'Pauline', 'Marine', 'Yasmine', 'Emma', 'Clara', 'Lina', 'Océane', 'Mélissa', 'Anaïs', 'Fatoumata', 'Amandine', 'Lucie', 'Sofia', 'Jade', 'Mariam', 'Élodie'],
  },
};
const NOMS = ['Martin', 'Bernard', 'Dubois', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Lefebvre', 'Garcia', 'Roux', 'Fournier', 'Morel', 'Girard', 'Mercier', 'Dupont', 'Lambert', 'Bonnet', 'Legrand', 'Garnier', 'Faure', 'Rousseau', 'Blanc', 'Guérin', 'Muller', 'Perrin', 'Morin', 'Mathieu', 'Clément', 'Gauthier', 'Fontaine', 'Chevalier', 'Robin', 'Benali', 'Haddad', 'Diallo', 'Traoré', 'Nguyen', 'Rossi', 'Da Silva', 'Ferreira', 'Kaya', 'Meyer', 'Schmitt', 'Barbier', 'Brun', 'Giraud', 'Vidal', 'Picard', 'Roche', 'Renard', 'Masson', 'Marchand', 'Duval', 'Lemoine', 'Brunet', 'Boyer', 'Caron', 'Gaillard', 'Charpentier', 'Rey', 'Mallet', 'Bouvier', 'Cohen', 'Lopez', 'Benoît', 'Pelletier', 'Chauvin', 'Meunier', 'Collet', 'Arnaud', 'Rolland', 'Aubert', 'Lacroix', 'Bertin', 'Baron', 'Tessier', 'Jacquet', 'Bensaïd', 'Mansouri', 'Ouédraogo', 'Petitjean', 'Rivière', 'Carré', 'Besson', 'Poulain', 'Guillot', 'Joly', 'Gilbert', 'Hubert', 'Royer'];
const METIERS = [['Comptable', 'Comptable'], ['Boulanger', 'Boulangère'], ['Infirmier', 'Infirmière'], ['Professeur des écoles', 'Professeure des écoles'], ['Conducteur de bus', 'Conductrice de bus'], ['Électricien', 'Électricienne'], ['Ingénieur', 'Ingénieure'], ['Vendeur', 'Vendeuse'], ['Cuisinier', 'Cuisinière'], ['Plombier', 'Plombière'], ['Commercial', 'Commerciale'], ['Aide-soignant', 'Aide-soignante'], ['Facteur', 'Factrice'], ['Architecte', 'Architecte'], ['Pharmacien', 'Pharmacienne'], ['Mécanicien', 'Mécanicienne'], ['Serveur', 'Serveuse'], ['Coiffeur', 'Coiffeuse'], ['Peintre en bâtiment', 'Peintre en bâtiment'], ['Policier', 'Policière'], ['Agriculteur', 'Agricultrice'], ['Caissier', 'Caissière'], ['Développeur informatique', 'Développeuse informatique'], ['Secrétaire médical', 'Secrétaire médicale'], ['Livreur', 'Livreuse'], ['Magasinier', 'Magasinière'], ['Avocat', 'Avocate'], ['Jardinier', 'Jardinière'], ['Menuisier', 'Menuisière'], ['Pâtissier', 'Pâtissière'], ['Assistant social', 'Assistante sociale'], ['Journaliste', 'Journaliste'], ['Bibliothécaire', 'Bibliothécaire'], ['Kinésithérapeute', 'Kinésithérapeute'], ['Chauffeur routier', 'Chauffeuse routière'], ['Agent d\'entretien', 'Agente d\'entretien'], ['Ambulancier', 'Ambulancière'], ['Fleuriste', 'Fleuriste'], ['Agent de sécurité', 'Agente de sécurité'], ['Éducateur spécialisé', 'Éducatrice spécialisée'], ['Graphiste', 'Graphiste'], ['Chauffeur de taxi', 'Chauffeuse de taxi']];
const HABITS = ['#5d6b78', '#4e6e6a', '#6a5a3a', '#8a7a64', '#7b5d77', '#a2513f', '#5b5345', '#3f5f7a', '#6d4f3b', '#4f6b4a', '#8b6f47', '#556070', '#7a3f3f', '#2f4f5f'];

/* Repères dans les textes : {e} · {cd}/{cdf} · {il}/{Il} · {masc|fém} · {job} */
function fillP(s, P) {
  if (s == null) return '';
  return String(s)
    .replace(/\{([^{}|]*)\|([^{}]*)\}/g, (m, a, b) => (P.F ? b : a))
    .replace(/\{e\}/g, P.F ? 'e' : '')
    .replace(/\{cdf\}/g, P.D ? 'droite' : 'gauche')
    .replace(/\{cd\}/g, P.D ? 'droit' : 'gauche')
    .replace(/\{il\}/g, P.F ? 'elle' : 'il')
    .replace(/\{Il\}/g, P.F ? 'Elle' : 'Il')
    .replace(/\{job\}/g, lowerFirst(P.job));
}

function genLook(rnd, sexe, age, tpl, D) {
  const F = sexe === 'F';
  const sk = Math.floor(rnd() * 5);
  const jeunes = sk >= 3 ? ['noir', 'noir', 'brun'] : ['noir', 'brun', 'chatain', 'chatain', 'roux', 'blond'];
  const hc = age >= 70 ? pick(['blanc', 'gris', 'blanc'], rnd) : age >= 55 ? pick(['gris', 'poivre', 'blanc', jeunes[0]], rnd) : age >= 42 ? pick(['poivre', ...jeunes], rnd) : pick(jeunes, rnd);
  const hs = F ? pick(['long', 'queue', 'chignon', 'boucles', 'court', 'meche'], rnd)
    : pick(age > 55 ? ['degarni', 'chauve', 'court', 'raie', 'degarni'] : ['court', 'raie', 'rase', 'meche', 'boucles', 'court'], rnd);
  const look = { sk, hs, hc, hab: pick(['chemise', 'polo', 'pull', 'veste', 'tshirt'], rnd), sh: pick(HABITS, rnd) };
  if (!F && rnd() < 0.35) look.barbe = pick(['barbe', 'moustache', '3j'], rnd);
  if (rnd() < (age > 50 ? 0.45 : 0.2)) look.lunettes = true;
  if (F && rnd() < 0.3) look.boucles = true;
  if (F && rnd() < 0.12) look.foulard = pick(['#b5894a', '#7b5d77', '#3f6b63'], rnd);
  const j = rnd(); if (j < 0.3) look.jaw = F ? 'fin' : 'carre';
  const t = tpl.look || {};
  if (t.ex) look.ex = t.ex;
  if (t.w) look.w = t.w;
  look.sg = [...(t.sg || []), ...(D && tpl.sgD ? tpl.sgD : [])];
  return look;
}

/* Matières : sémiologie (UE5) ou hématologie (UE23) */
const UE_OF = (s) => (BIO_SERV.has(s) ? 'ue23' : 'ue5');
const UE_LBL = { tout: 'Tout mélanger', ue5: 'Sémiologie (UE5)', ue23: 'Hématologie (UE23)' };

/* Choix du modèle : difficulté selon la nuit, pas de répétition récente, les jamais-vus favorisés */
function pickTpl(rnd, nuit, hist) {
  const ue = RUN && RUN.ue && RUN.ue !== 'tout' ? RUN.ue : null;
  const base = MODELES.filter((m) => !ue || UE_OF(m.s) === ue);
  const maxD = nuit <= 1 ? 1 : nuit === 2 ? 2 : 3;
  let pool = base.filter((m) => m.diff <= maxD && !hist.slice(-14).includes(m.id));
  if (pool.length < 4) pool = base.filter((m) => m.diff <= maxD && !hist.slice(-3).includes(m.id));
  if (pool.length < 2) pool = base.filter((m) => !hist.slice(-3).includes(m.id));
  const lastS = hist.slice(-2).map((id) => MOD_BY[id] && MOD_BY[id].s);
  const vus = S().libre.vus;
  const w = pool.map((m) => {
    const v = vus[m.id];
    let x = v ? 1 / (1 + v.n) : 2.2;
    if (lastS.includes(m.s)) x *= 0.35;
    if (maxD > 1 && m.diff === maxD) x *= 1.4;
    return x;
  });
  let r = rnd() * w.reduce((a, b) => a + b, 0), k = 0;
  while (k < w.length - 1 && r > w[k]) { r -= w[k]; k++; }
  return pool[k];
}

function genPatient(seed, nuit, hist, force) {
  const rnd = seeded(seed);
  const tpl = (force && MOD_BY[force.tpl]) || pickTpl(rnd, nuit, hist);
  let vi = -1;
  if (tpl.V) vi = force && force.v >= 0 && force.v < tpl.V.length ? force.v : Math.floor(rnd() * tpl.V.length);
  const V = vi >= 0 ? tpl.V[vi] : null;
  const sexe = tpl.sexe === 'MF' ? (rnd() < 0.5 ? 'M' : 'F') : tpl.sexe;
  const F = sexe === 'F';
  const age = tpl.age[0] + Math.floor(rnd() * (tpl.age[1] - tpl.age[0] + 1));
  const D = rnd() < 0.5;
  const gen = age >= 68 ? 'old' : age >= 38 ? 'mid' : 'young';
  const prenom = pick(PRENOMS[sexe][gen], rnd), court = pick(NOMS, rnd);
  let job;
  if (tpl.job) { const j = Array.isArray(tpl.job[0]) ? pick(tpl.job, rnd) : tpl.job; job = j[F ? 1 : 0]; }
  else if (age >= 65) { const j = pick(METIERS, rnd); job = `${F ? 'Retraitée' : 'Retraité'}, ${F ? 'ancienne' : 'ancien'} ${lowerFirst(j[F ? 1 : 0])}`; }
  else if (age < 24 && rnd() < 0.6) job = F ? 'Étudiante' : 'Étudiant';
  else job = pick(METIERS, rnd)[F ? 1 : 0];
  const P = {
    seed, tpl, V, vi, id: tpl.id, s: tpl.s, sexe, F, age, D, prenom, court, job,
    civ: F ? 'Madame' : 'Monsieur', nom: `${F ? 'Mme' : 'M.'} ${prenom} ${court}`,
    look: genLook(rnd, sexe, age, tpl, D),
    A: Object.assign({}, tpl.A, V && V.A), E: Object.assign({}, tpl.E, V && V.E),
    K: (V && V.K) || tpl.K, KE: (V && V.KE) || tpl.KE,
    dx: (V && V.dx) || tpl.dx, part: (V && V.part) || tpl.part || [],
    o: (V && V.o) || tpl.o, u: (V && V.u) || tpl.u || 0,
    ouv: (V && V.ouv) || tpl.ouv, motif: (V && V.motif) || tpl.motif, main: tpl.main || [],
  };
  // La plainte principale ne doit jamais être niée : « vous avez mal au ventre ? » → oui, avec ses mots
  const phrase1 = String(P.ouv).replace(/^\([^)]*\)\s*/, '').split(/(?<=[.!?…])\s/)[0];
  const desc = P.A.dl_siege || P.A.dl_type || P.A.dl_irr || phrase1;
  P.main.forEach((id) => { if (P.A[id] == null) P.A[id] = /^oui\b/i.test(desc) ? desc : 'Oui. ' + desc; });
  if (!P.A.douleur && (P.A.dl_siege || P.A.dl_type)) P.A.douleur = 'Oui. ' + (P.A.dl_siege || P.A.dl_type);
  P.constantes = constantesTxt(P.E.constantes, seeded(seed + 7));
  P.vie = genVie(P);
  return P;
}

/* ---------------- Réponses du patient ---------------- */
const PARDON = ['Pardon ? Je n\'ai pas bien compris, docteur.', 'Excusez-moi, vous pouvez reformuler ?', 'Euh… c\'est-à-dire ?', 'Je ne suis pas sûr{e} de comprendre la question.'];
const EVASIF = ['Bof… je ne sais pas trop.', '({Il} hausse les épaules.) Je ne sais pas.', 'Pourquoi vous me demandez ça ?', 'Hmm. ({Il} regarde ailleurs.)'];
const DOULEURS = ['douleur', 'dl_thorax', 'dl_abdo', 'dl_dos', 'cephalee', 'mollet', 'articul', 'gorge', 'oreille'];
const pnameL = () => `${L.P.F ? 'Mme' : 'M.'} ${L.P.court}`;

function libAnswer(id) {
  const P = L.P;
  if (id === 'motif') return fillP(P.A.motif || P.ouv, P);
  if (P.A[id] != null) return fillP(P.A[id], P);
  if (id === 'regles' && P.F && P.age >= 52) return 'Je suis ménopausée depuis plusieurs années.';
  const neg = NEG[id] || ['…'];
  return fillP(neg[hashStr(P.seed + id) % neg.length], P);
}
/* 0 : rien à signaler · 1 : présent · 2 : plainte principale */
function libHas(id) {
  const P = L.P;
  if (P.main.includes(id)) return 2;
  if (id === 'douleur' && P.main.some((m) => DOULEURS.includes(m))) return 2;
  const a = P.A[id];
  if (a == null) return 0;
  return /^(\([^)]*\)\s*)?(non\b|pas |jamais|rien|aucun|je ne |je n'|ça ne |ça n')/i.test(String(a).trim()) ? 0 : 1;
}

/* ---------------- Garde sans fin : lancement ---------------- */
function screenLibre() {
  const lb = S().libre, run = lb.run, ue = lb.ue || 'tout';
  const rec = lb.parties ? `<div class="records"><span>Record <b>${lb.best}</b> pts</span><span>Nuits <b>${lb.bestNuits}</b></span><span>Patients <b>${lb.patients}</b></span></div>` : '';
  render(`<div class="office-full">${officeHTML()}<div class="centerwrap">
    <div class="memo">
      <div class="memo-head">Garde sans fin</div>
      ${run ? `<p>${esc(dr())}, ta garde t'attend : <b>nuit ${run.nuit}</b>, ${run.n} patient${run.n > 1 ? 's' : ''} vu${run.n > 1 ? 's' : ''}, <b>${run.score} points</b>, ${run.strikes} faute${run.strikes > 1 ? 's' : ''} grave${run.strikes > 1 ? 's' : ''}.</p><p class="fine">Matière : ${esc(UE_LBL[run.ue || 'tout'])}</p>`
    : `<p>${esc(dr())},</p><p>Cette nuit, pas de questions toutes faites. Les patients arrivent au hasard${{ tout: ', tous services confondus', ue5: ', en sémiologie', ue23: ', en hématologie' }[ue] || ''}. C'est toi qui tapes tes questions, qui choisis tes gestes dans la trousse (biologie comprise), qui écris ton diagnostic et qui tamponnes l'orientation.</p>
      <p class="rule">« Trois fautes graves et je te retire ta garde. »</p>
      <p>Faute grave : une urgence vitale renvoyée ou prise trop tard, ou un patient noté E. Cinq patients notés A ou B d'affilée effacent une faute. Chaque nuit, quatre patients, et ça se corse.</p>`}
      <p class="sign">— Le Patron</p>
    </div>${rec}
    ${run ? '' : `<div class="uepick"><span>Matière</span><div class="chips">${Object.entries(UE_LBL).map(([k, t]) => `<button class="chip ${ue === k ? 'on' : ''}" data-ue="${k}">${esc(t)}</button>`).join('')}</div></div>`}
    <div class="mrow center">${run ? '<button class="btn ghost" id="new">Recommencer</button><button class="btn big" id="go">Reprendre la garde</button>' : `<button class="btn big" id="go">${ico('sonnette')} Commencer la garde</button>`}</div>
    <button class="btn ghost" id="back">${ico('retour')} Bureau</button></div></div>`, 'scr-memo');
  $('#back').onclick = screenTitle;
  $('#go').onclick = () => {
    Sfx.play('bell');
    if (!run) return newRun();
    RUN = run;
    if (RUN.strikes >= MAX_FAUTES) return libGameOver(); // fermé sur le compte-rendu de la dernière faute
    if (RUN.idx >= NUIT_N && !RUN.cur) libNuitSuivante(); // fermé sur le compte-rendu du dernier patient de la nuit
    libStartPatient();
  };
  if ($('#new')) $('#new').onclick = () => confirmBox('Abandonner la garde en cours ? Son score ne comptera pas.', 'Recommencer', 'Annuler', () => { lb.run = null; Save.write(); screenLibre(); });
  bind('[data-ue]', (b) => { lb.ue = b.dataset.ue; Save.write(); Sfx.play('tick'); screenLibre(); });
}
function newRun() {
  RUN = { seed: hashStr('netter' + Date.now() + Math.random()), nuit: 1, idx: 0, n: 0, score: 0, strikes: 0, streak: 0, hist: [], night: [], fautes: [], cur: null, ue: S().libre.ue || 'tout' };
  S().libre.run = RUN; Save.write();
  libStartPatient();
}

/* ---------------- Consultation libre ---------------- */
function libStartPatient() {
  if (!RUN.cur) {
    const seed = hashStr(RUN.seed + ':' + RUN.n);
    const P0 = genPatient(seed, RUN.nuit, RUN.hist);
    RUN.cur = { seed, tpl: P0.id, v: P0.vi };
  }
  const P = genPatient(RUN.cur.seed, RUN.nuit, RUN.hist, RUN.cur);
  S().libre.run = RUN; Save.write();
  clearToasts();
  L = {
    P, phase: 'accueil', tab: 'interro', log: [], asked: {}, examd: {}, acc: {}, accMsgs: 0, trust: 1,
    tI: P.K.length + slackI(RUN.nuit), tE: P.KE.length + slackE(RUN.nuit), actions: 0,
    prep: { sha: false, cons: false }, prepAvant: { sha: false, cons: false }, examine: false,
    obs: { hdm: [], atcd: [], ttt: [], vie: [], att: [], exam: [] }, open: {},
    dx: '', orient: null, urgPress: null, urgAt: null, recours: false, pnotes: [], inqFound: false, comm: {}, misses: 0,
    jargon: {}, hostile: false, hostileInit: false, nRep: 0,
  };
  renderLibre();
  setTimeout(() => { const w = $('.pwrap'); if (w) w.classList.add('in'); }, 60);
  const entre = `(${P.civ} ${P.court} entre et s'assoit en face de toi.)`;
  libLog({ w: 'sys', t: entre });
  say(entre, '');
  if (!S().libre.patients && !RUN.n) {
    setTimeout(() => {
      const m = modal(`<div class="memo inmodal"><div class="memo-head">Le Patron</div><p>Ici, c'est toi qui parles. Tape ton accueil en bas : bonjour, son nom, qui tu es, et une question ouverte.</p><p>Ensuite, pose tes questions une par une, comme à un vrai patient. Le bouton « ? » t'aide si tu bloques.</p><p class="sign">— P.</p></div><div class="mrow"><button class="btn" data-a="ok">Compris</button></div>`, { cls: 'memo-modal' });
      m.querySelector('[data-a=ok]').onclick = () => { m.close(); focusAsk(); };
    }, 450);
  } else focusAsk();
}
function focusAsk() {
  try { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) { const i = $('#ask'); if (i) i.focus({ preventScroll: true }); } } catch (e) { /* rien */ }
}
const strikesHTML = () => `<span class="strks" aria-label="${RUN.strikes} faute(s) grave(s) sur ${MAX_FAUTES}">${[0, 1, 2].map((k) => `<i class="strk ${k < RUN.strikes ? 'on' : ''}"></i>`).join('')}</span>`;

function renderLibre() {
  const P = L.P;
  render(`<div class="consult libre">
    <header class="ctop">
      <button class="ib" id="menu" aria-label="Pause">${ico('note')}</button>
      <div class="ctitle"><b>Nuit ${RUN.nuit} · ${RUN.idx + 1}/${NUIT_N}</b><span>${RUN.score} pts ${strikesHTML()}</span></div>
      <button class="ib q" id="aide" aria-label="Aide">?</button>
      <button class="ib" id="tel" aria-label="Appeler le Patron (stratégie de recours)">${ico('tel')}</button>
      <button class="urgbtn" id="urg">Urgence</button>
    </header>
    <section class="scene">${officeHTML()}
      <div class="timers"><span class="timer" id="tmI" title="Minutes d'interrogatoire restantes">${ico('bulle')}<b>${L.tI}</b></span><span class="timer" id="tmE" title="Minutes d'examen restantes">${ico('steth')}<b>${L.tE}</b></span></div>
      <div class="pwrap">${portraitSVG(P)}<div class="nameplate">${esc(P.nom)}<small>${P.age} ans · ${esc(P.job)}</small></div></div>
      <div class="bubble" id="bubble" aria-live="polite"><span class="bwho"></span><p class="btxt"></p></div>
    </section>
    <section class="desk">
      <nav class="dtabs" id="dtabs"></nav>
      <div class="dpanel" id="dpanel"></div>
      <footer class="dbar" id="dbar"></footer>
    </section></div>`, 'scr-consult scr-libre');
  $('#menu').onclick = libMenu;
  $('#aide').onclick = libAide;
  $('#tel').onclick = libRecours;
  $('#urg').onclick = libUrgence;
  vvSync();
  libDraw();
}

function libDraw(keep) {
  if (!L || !$('#dtabs')) return;
  const tabs = [['interro', 'Interro'], ['exam', 'Examen'], ['concl', 'Conclusion'], ['obs', 'Obs']];
  const en = { interro: true, exam: L.phase !== 'accueil', concl: L.phase !== 'accueil', obs: true };
  $('#dtabs').innerHTML = tabs.map(([k, t]) => `<button class="dtab ${L.tab === k ? 'on' : ''}" data-tab="${k}" ${en[k] ? '' : 'disabled'}>${t}</button>`).join('');
  bind('#dtabs [data-tab]', (b) => { if (L.busy) return; L.tab = b.dataset.tab; Sfx.play('paper'); libDraw(); });
  libTimers();
  $('#urg').disabled = L.phase !== 'interro';
  $('#tel').disabled = L.recours || L.phase !== 'interro';
  const Pn = $('#dpanel'), st = Pn.scrollTop;
  ({ interro: panelLChat, exam: panelLExam, concl: panelLConcl, obs: panelLObs })[L.tab](Pn);
  if (L.tab === 'interro') Pn.scrollTop = Pn.scrollHeight; else Pn.scrollTop = keep ? st : 0;
  libBar();
}
function libTimers() {
  const tI = $('#tmI b'), tE = $('#tmE b');
  if (tI) { tI.textContent = L.tI; $('#tmI').classList.toggle('low', L.tI <= 2); }
  if (tE) { tE.textContent = L.tE; $('#tmE').classList.toggle('low', L.tE <= 2); }
}

/* ---------- Clavier mobile : la consultation suit la zone visible ---------- */
function vvSync() {
  const vv = window.visualViewport;
  const h = vv ? vv.height : window.innerHeight, t = vv ? vv.offsetTop : 0;
  const r = document.documentElement.style;
  r.setProperty('--vvh', Math.round(h) + 'px');
  r.setProperty('--vvt', Math.round(t) + 'px');
  const c = $('.consult.libre');
  if (c) c.classList.toggle('kb', c.classList.contains('typing') && (h < window.innerHeight * 0.85 || h < 560));
}
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => { vvSync(); scrollChat(); });
  window.visualViewport.addEventListener('scroll', vvSync);
}
window.addEventListener('resize', vvSync);
function scrollChat() { const P = $('#dpanel'); if (P && L && L.tab === 'interro') P.scrollTop = P.scrollHeight; }

/* ---------- Barre du bas ---------- */
function libBar() {
  const B = $('#dbar'); if (!B) return;
  let mode = 'none';
  if (L.tab === 'interro' && (L.phase === 'accueil' || L.phase === 'interro')) mode = 'ask';
  else if (L.tab === 'exam' && L.phase === 'interro') mode = 'exam';
  else if (L.tab === 'concl' && L.phase === 'concl') mode = 'concl';
  else if (L.phase === 'concl') mode = 'toconcl';
  else if (L.tab === 'obs' && L.phase === 'interro') mode = 'back';
  if (mode === 'ask' && $('#ask')) { libAskState(); return; }
  B.classList.toggle('empty', mode === 'none');
  B.classList.toggle('askmode', mode === 'ask');
  if (mode === 'ask') {
    B.innerHTML = `<div class="commrow" id="commrow">${COMM.map((c) => `<button class="chip sm" data-c="${c.id}">${esc({ silence: 'Silence', empathie: 'Empathie', reformuler: 'Reformuler' }[c.id])}</button>`).join('')}</div>
      <form class="askbar" id="askf" autocomplete="off"><input id="ask" type="text" maxlength="200" enterkeyhint="send" autocapitalize="sentences" autocorrect="on" spellcheck="true" aria-label="Ta phrase au patient"><button class="send" type="submit" aria-label="Envoyer">${ico('bulle')}</button></form>`;
    bind('#commrow [data-c]', (b) => libComm(b.dataset.c), 'click', B);
    const f = $('#askf'), inp = $('#ask');
    f.addEventListener('submit', (e) => { e.preventDefault(); libSend(); });
    $('.send', f).addEventListener('pointerdown', (e) => { if (document.activeElement === inp) e.preventDefault(); });
    inp.addEventListener('focus', () => { const c = $('.consult.libre'); if (c) c.classList.add('typing'); vvSync(); setTimeout(scrollChat, 260); });
    inp.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== inp) { const c = $('.consult.libre'); if (c) c.classList.remove('typing'); vvSync(); } }, 150));
    libAskState();
    return;
  }
  const btn = {
    exam: `<button class="btn ghost" data-f="interro">← Interro</button><button class="btn" data-f="concl">Conclure →</button>`,
    concl: `<button class="btn big" data-f="sign" ${libReady() ? '' : 'disabled'}>Signer et faire sortir</button>`,
    toconcl: `<button class="btn" data-f="goconcl">Conclusion →</button>`,
    back: `<button class="btn ghost" data-f="interro">Reprendre</button>`,
    none: '',
  }[mode];
  B.innerHTML = btn;
  bind('#dbar [data-f]', (b) => {
    const f = b.dataset.f;
    if (L.busy) return;
    if (f === 'interro') { L.tab = 'interro'; libDraw(); }
    else if (f === 'goconcl') { L.tab = 'concl'; libDraw(); }
    else if (f === 'concl') confirmBox('Passer à la conclusion ? Tu ne pourras plus interroger ni examiner.', 'Conclure', 'Pas encore', () => libConclude(false));
    else if (f === 'sign') libFinish();
  });
}
function libAskState() {
  const inp = $('#ask'); if (!inp) return;
  inp.placeholder = L.phase === 'accueil' ? 'Accueille ton patient (bonjour…)' : (L.tI > 0 ? 'Pose ta question…' : 'Plus de temps : examine ou conclus');
  const cr = $('#commrow'); if (cr) cr.hidden = L.phase !== 'interro';
}

/* ---------- Le fil de la consultation ---------- */
function msgHTML(m, i) {
  if (m.w === 'dr') return `<div class="msg dr"><p>${esc(m.t)}</p>${m.u ? `<small>compris : ${esc(m.u)}</small>` : ''}</div>`;
  if (m.w === 'pt') return `<div class="msg pt"><p>${esc(m.t)}</p></div>`;
  if (m.w === 'alt') return `<div class="msg alt"><small>Tu voulais demander…</small><div class="chips">${m.ids.map((id) => `<button class="chip sm" data-alt="${id}" data-i="${i}" ${m.done ? 'disabled' : ''}>${esc(INT[id].q)}</button>`).join('')}</div></div>`;
  return `<div class="msg sys"><p>${esc(m.t)}</p></div>`;
}
function panelLChat(P) {
  const p = L.P;
  P.innerHTML = `<div class="admission mini"><div class="adm-head">Fiche d'admission<span>IOA</span></div>
    <dl><dt>Patient</dt><dd>${esc(p.nom)}</dd><dt>Âge</dt><dd>${p.age} ans</dd><dt>Profession</dt><dd>${esc(p.job)}</dd><dt>Motif</dt><dd>${esc(fillP(p.motif, p))}</dd></dl></div>
    <div class="chat" id="chat">${L.log.map(msgHTML).join('')}</div>`;
  bindAlt(P);
}
function bindAlt(root) {
  $$('[data-alt]', root).forEach((b) => {
    if (b.dataset.bound) return; b.dataset.bound = '1';
    b.addEventListener('click', () => {
      const m = L.log[+b.dataset.i]; if (!m || m.done || L.busy || L.phase !== 'interro') return;
      m.done = true;
      $$(`[data-i="${b.dataset.i}"]`).forEach((x) => { x.disabled = true; });
      b.classList.add('on');
      const q = L.log[+b.dataset.i - 1]; if (q && q.w === 'dr') q.u = INT[b.dataset.alt].q;
      libAsk(b.dataset.alt);
    });
  });
}
function libLog(m) {
  L.log.push(m);
  const chat = $('#chat');
  if (chat && L.tab === 'interro') { chat.insertAdjacentHTML('beforeend', msgHTML(m, L.log.length - 1)); bindAlt(chat); scrollChat(); }
}

/* ---------- Envoyer une phrase ---------- */
function libSend() {
  const inp = $('#ask'); if (!inp || !L) return;
  let text = inp.value.trim();
  if (!text || L.busy) return;
  inp.value = '';
  text = text.slice(0, 200);
  if (L.phase === 'accueil') libAccueil(text);
  else if (L.phase === 'interro') libQuestion(text);
}

function libAccueil(text) {
  const P = L.P;
  const r = NLP.accueil(text, P, S().nom || '');
  const A = L.acc;
  ['salut', 'familier', 'nom', 'presente', 'ouverte', 'tutoie'].forEach((k) => { A[k] = A[k] || r[k]; });
  L.accMsgs++;
  const parsed = NLP.parse(text, libHas);
  libLog({ w: 'dr', t: text });
  if (!r.ouverte && !parsed.id && L.accMsgs < 3 && (r.salut || r.presente || r.nom || r.familier)) {
    const a = A.familier || A.tutoie ? '(Surpris.) …Bonjour.' : 'Bonjour docteur.';
    libLog({ w: 'pt', t: a }); say(a, pnameL());
    return;
  }
  L.phase = 'interro';
  const bad = (!A.salut && !A.presente) || A.tutoie || A.familier;
  L.trust = bad || P.vie.temp === 'mefiant' ? 0 : 1;
  if (P.vie.temp === 'difficile') { L.hostile = true; L.hostileInit = true; }
  const ok = (b) => (b ? '✓' : '✗');
  toast(`Accueil · bonjour ${ok(A.salut)} · son nom ${ok(A.nom)} · te présenter ${ok(A.presente)} · question ouverte ${ok(A.ouverte)}`, A.salut && A.presente && A.ouverte && !bad ? 'ok' : 'ko');
  if (A.tutoie) libNote('On vouvoie le patient (sauf enfant ou ado).');
  else if (A.familier) libNote('« Salut » ? On dit bonjour, Monsieur ou Madame.');
  Sfx.play(bad ? 'ko' : 'ok');
  let ouv = fillP(P.ouv, P);
  L.asked.motif = 1;
  if (L.hostile) {
    ouv = fillP(DIFFICILE_ENTREE[hashStr(P.seed + 'e') % DIFFICILE_ENTREE.length], P) + ' ' + ouv;
    if (!S().libre.hostileVu) { S().libre.hostileVu = true; setTimeout(() => toast('Patient désagréable : ne le prends pas pour toi. Une phrase d\'empathie ou une reformulation peut tout changer.', 'patron'), 900); }
  }
  libLog({ w: 'pt', t: ouv }); say(ouv, pnameL());
  if (bad) libLog({ w: 'sys', t: fillP('({Il} semble sur ses gardes.)', P) });
  else if (P.vie.temp === 'mefiant') libLog({ w: 'sys', t: fillP('({Il} croise les bras, sur la réserve.)', P) });
  libDraw();
  if (parsed.id && parsed.id !== 'motif' && !parsed.alt && !bad) setTimeout(() => { if (L && L.phase === 'interro') libAsk(parsed.id); }, 400);
}

function libQuestion(text) {
  const P = L.P, nt = ' ' + NLP.norm(text) + ' ';
  // Gestes et politesses tapés dans le fil
  const geste = /\s(examiner|examine|ausculter|ausculte|palper|palpe|ecouter vos|ecouter votre|ecouter le coeur|ecouter les poumons|regarder votre|regarder vos)\s/.test(nt);
  if (geste && /\s(d accord|accord|permettez|consent\w*|ok)\s/.test(nt)) {
    libLog({ w: 'dr', t: text });
    if (!L.prep.cons) { L.prep.cons = true; toast('Consentement recueilli.', 'ok'); }
    const a = 'Oui, allez-y.'; libLog({ w: 'pt', t: a }); say(a, pnameL());
    return;
  }
  if (/\s(je me lave les mains|lavage des mains|friction|hydro alcoolique|solution hydro)\s/.test(nt)) {
    libLog({ w: 'dr', t: text });
    if (!L.prep.sha) { L.prep.sha = true; toast('Friction hydro-alcoolique faite.', 'ok'); }
    return;
  }
  if (geste || /\sprendre (la|votre) tension\s/.test(nt)) {
    libLog({ w: 'dr', t: text });
    libLog({ w: 'sys', t: '(Pour examiner, passe à l\'onglet Examen.)' });
    return;
  }
  if (/^\s*(merci|au revoir|merci beaucoup)\s*$/.test(nt)) {
    libLog({ w: 'dr', t: text }); const a = 'Merci à vous, docteur.'; libLog({ w: 'pt', t: a }); say(a, pnameL());
    return;
  }
  if (NLP.tutoie(text) && !L.tutNoted) { L.tutNoted = true; L.tutoieInterro = true; libNote('On vouvoie le patient (sauf enfant ou ado).'); }
  const r = NLP.parse(text, libHas);
  // Patient désagréable : une phrase d'empathie tapée l'apaise (puis on répond à la question s'il y en a une)
  const emp = EMPATHIE_RE.test(nt), question = /\?/.test(text);
  if (L.hostile && emp) {
    libLog({ w: 'dr', t: text }); L.tI = Math.max(0, L.tI - 1); libApaise('texte'); libTimers();
    if (question && r.id && !r.alt) setTimeout(() => { if (L && L.phase === 'interro') libAsk(r.id); }, 500);
    return;
  }
  if (libJargon(text, nt)) return;
  if (emp && (!r.id || !question)) { libComm('empathie', text); return; }
  if (!r.id) {
    libLog({ w: 'dr', t: text });
    const a = fillP(PARDON[L.misses % PARDON.length], P);
    L.misses++;
    libLog({ w: 'pt', t: a }); say(a, pnameL());
    if (L.misses === 2) toast('Astuce : une idée par question. Le bouton « ? » donne des exemples.', '');
    return;
  }
  if (r.alt) { libLog({ w: 'dr', t: text }); libLog({ w: 'alt', ids: r.alt }); return; }
  libLog({ w: 'dr', t: text, u: INT[r.id].q });
  libAsk(r.id);
}

function libAsk(id) {
  const P = L.P, it = INT[id];
  if (L.asked[id]) { const a = (L.hostile ? 'Je vous l\'ai déjà dit ! ' : '') + libAnswer(id); libLog({ w: 'pt', t: a }); say(a, pnameL()); return; }
  if (L.tI <= 0) {
    libLog({ w: 'sys', t: 'Plus de temps pour l\'interrogatoire : examine, ou conclus.' });
    toast('Plus de temps pour l\'interrogatoire.', 'ko');
    return;
  }
  L.tI--; L.actions++; Sfx.play('tick');
  if (L.trust === 0) {
    const a = fillP(EVASIF[(L.actions + hashStr(id)) % EVASIF.length], P);
    libLog({ w: 'pt', t: a }); say(a, pnameL());
    if (!L.evasifNoted) { L.evasifNoted = true; toast('Le patient se méfie et reste évasif. Regagne sa confiance : empathie, reformulation ou silence.', 'patron'); }
    libTimers(); libAskState();
    return;
  }
  L.asked[id] = 1;
  const a = libAnswer(id);
  if (id === 'inquiet' || id === 'attentes') L.inqFound = true;
  (L.obs[it.sec] || L.obs.hdm).push({ q: it.q, a });
  const dit = voix(P, id, a, ++L.nRep);
  libLog({ w: 'pt', t: dit }); say(dit, pnameL());
  libTimers(); libAskState();
  if (L.tI === 0) { libLog({ w: 'sys', t: 'Temps d\'interrogatoire écoulé.' }); toast('Temps d\'interrogatoire écoulé : examine, puis conclus.', 'patron'); }
}

function libComm(id, texte) {
  if (!L || L.busy || L.phase !== 'interro') return;
  if (L.tI <= 0) { toast('Plus de temps pour l\'interrogatoire.', 'ko'); return; }
  L.tI--; Sfx.play('tick');
  L.comm[id] = (L.comm[id] || 0) + 1;
  const P = L.P, c = COMM.find((x) => x.id === id);
  libLog({ w: 'dr', t: texte || { silence: '(Tu laisses un silence.)', empathie: '« Je comprends que ce soit difficile pour vous. »', reformuler: '(Tu reformules ce que le patient vient de dire.)' }[id] });
  if (L.hostile) {
    if (id !== 'silence' && libApaise(id)) { if (L.trust === 0) L.trust = 1; libTimers(); libAskState(); return; }
    const a = fillP('({Il} continue sur sa lancée.) Et personne ne m\'a proposé ne serait-ce qu\'un verre d\'eau !', P);
    libLog({ w: 'pt', t: a }); say(a, pnameL()); libTimers(); libAskState();
    return;
  }
  let a;
  if (id === 'silence' && !L.inqFound && P.A.inquiet) {
    L.inqFound = true; L.asked.inquiet = 1; a = libAnswer('inquiet');
    L.obs.att.push({ q: 'Ce qui l\'inquiète', a });
    toast('Le silence a libéré la parole.', 'ok');
  } else if (L.trust === 0) {
    L.trust = 1;
    a = { silence: '({Il} souffle, puis se détend.) Pardon… allez-y, je vous écoute.', empathie: 'Merci… Ça fait du bien qu\'on m\'écoute.', reformuler: 'Oui… c\'est exactement ça.' }[id];
    toast(c.e + ' Le patient te fait de nouveau confiance.', 'ok');
  } else {
    a = { silence: '({Il} reprend son souffle.) Je crois que je vous ai tout dit.', empathie: 'Merci, docteur.', reformuler: 'Oui, c\'est bien ça.' }[id];
    toast(c.e, '');
  }
  a = fillP(a, P);
  libLog({ w: 'pt', t: a }); say(a, pnameL());
  libTimers(); libAskState();
}
function libNote(txt) { if (L) L.pnotes.push(txt); toast(txt, 'patron'); Sfx.play('pen'); }

/* ---------- Examen : la trousse ---------- */
function panelLExam(P) {
  const lock = L.phase !== 'interro';
  let h = `<div class="timeline">${ico('sablier')}<span><b>${L.tE}</b> min d'examen</span></div>`;
  h += `<div class="prep"><button class="prepbtn ${L.prep.sha ? 'on' : ''}" data-p="sha" ${lock ? 'disabled' : ''}>${L.prep.sha ? ico('check') : ''}Friction hydro-alcoolique</button><button class="prepbtn ${L.prep.cons ? 'on' : ''}" data-p="cons" ${lock ? 'disabled' : ''}>${L.prep.cons ? ico('check') : ''}Expliquer et demander le consentement</button></div>`;
  TROUSSE.forEach((g, gi) => {
    const done = g.items.filter(([id]) => L.examd[id]).length;
    h += `<details class="tgrp" data-g="${gi}" ${L.open[gi] ? 'open' : ''}><summary>${ico(g.i)}<span>${esc(g.g)}</span>${done ? `<small>${done} fait${done > 1 ? 's' : ''}</small>` : ''}</summary><div class="tbody">` + g.items.map(([id, t]) => {
      const d = L.examd[id];
      return `<button class="qcard ex ${d ? 'done' : ''}" data-x="${id}" ${d || lock || L.tE <= 0 ? 'disabled' : ''}>${esc(t)}${d ? `<span class="qans">${esc(d.r)}</span>` : ''}</button>`;
    }).join('') + `</div></details>`;
  });
  P.innerHTML = h;
  $$('details.tgrp', P).forEach((d) => d.addEventListener('toggle', () => { L.open[+d.dataset.g] = d.open; }));
  bind('[data-p]', (b) => {
    const k = b.dataset.p; if (L.prep[k] || L.busy) return;
    L.prep[k] = true; Sfx.play(k === 'sha' ? 'paper' : 'ok');
    if (k === 'cons') { const a = `« ${L.P.civ}, je vais vous examiner et je vous explique chaque geste. Vous êtes d'accord ? » — « Oui, allez-y. »`; say(a, pnameL()); }
    libDraw(true);
  });
  bind('[data-x]', (b) => libGeste(b.dataset.x));
}

function libGeste(id) {
  if (!L || L.busy || L.examd[id] || L.phase !== 'interro') return;
  if (L.tE <= 0) { toast('Plus de temps pour l\'examen : conclus.', 'ko'); return; }
  if (!L.examine) {
    L.examine = true; L.prepAvant = { ...L.prep };
    if (!L.prep.sha || !L.prep.cons) libNote('Hygiène des mains et consentement AVANT de toucher le patient. ++++');
  }
  if (id === 'palp_abdo' && !L.examd.ausc_abdo) { L.ordreKo = true; libNote('On ausculte l\'abdomen AVANT de le palper.'); }
  L.tE--; L.actions++; Sfx.play('tick');
  const P = L.P, v = P.E[id], titre = GESTE[id].t;
  L.busy = true;
  const res = (txt, sc = 1) => {
    L.examd[id] = { r: txt, sc };
    L.obs.exam.push({ q: titre, a: txt });
    L.busy = false;
    libDraw(true);
    if (L.tE === 0) toast('Temps d\'examen écoulé : conclus.', 'patron');
  };
  if (id === 'constantes') { say(P.constantes, 'Examen'); return res(P.constantes); }
  if (id === 'palp_abdo') return libPalp(v, res);
  if (id === 'ausc_cardio') return libAusc(v, res);
  const o = v && typeof v === 'object' ? v : null;
  const na = naTxt(P, id);
  const txt = na || fillP(o ? o.r : v != null ? v : NORMAL[id] || 'Rien de particulier.', P);
  const DEF_IMG = { frottis: 'frottis-normal', otoscopie: 'tympan-norm', epp: 'epp-normal' };
  const img = !na && ((o && o.img) || (v == null ? DEF_IMG[id] : null));
  const fig = img ? imgFor(img, P.D ? 'D' : 'G') : '';
  if (fig) {
    say(txt, 'Examen');
    const m = modal(`<div class="mtitle">${esc(titre)}</div><div class="figbox">${fig}</div><p class="finding">${esc(txt)}</p><div class="mrow"><button class="btn" data-a="ok">Noter</button></div>`, { cls: 'wide' });
    m.querySelector('[data-a=ok]').onclick = () => { m.close(); res(txt); };
    return;
  }
  if (o && 'fade' in o) return mgVitro({ t: titre, prompt: 'Appuie la lame de verre sur la lésion rouge.', fade: o.fade, r: txt }, () => { say(txt, 'Examen'); res(txt); });
  if (o && o.pick) {
    const odd = P.seed % 7;
    return mgPick({ t: titre, prompt: 'Regarde tous ses grains de beauté : touche celui qui ne ressemble pas aux autres.', seed: 100 + (P.seed % 900), odd, n: 7, e: txt }, (sc) => { say(txt, 'Examen'); res(txt, sc ? 1 : 0.5); });
  }
  say(txt, 'Examen');
  res(txt);
}

/* Palpation abdominale : les 9 quadrants, en partant de la zone la moins douloureuse */
function libPalp(v, res) {
  const P = L.P;
  const o = v && typeof v === 'object' ? v : { r: v || NORMAL.palp_abdo };
  const q = o.q || null, zr = o.zr || {}, def = o.def || 'Souple, indolore.';
  const sum = fillP(o.r || NORMAL.palp_abdo, P);
  const st = {}, order = [];
  const m = modal(`<div class="mtitle">${esc(GESTE.palp_abdo.t)}</div><p class="mq">Mains réchauffées, patient allongé : palpe les quadrants un par un, en commençant loin de la zone douloureuse.</p><div class="figbox tap" id="fig">${abdomenSVG(st)}</div><p class="finding" id="find">Touche un quadrant pour le palper.</p><div class="mrow"><button class="btn" data-a="fin" disabled>Terminer la palpation</button></div>`, { cls: 'wide mg' });
  const zoneTxt = (id) => (id === q ? fillP(o.r, P) : zr[id] ? fillP(zr[id], P) : def);
  const wire = () => bind('#fig .zone', (z) => {
    const id = z.dataset.z; if (order.includes(id)) return;
    order.push(id); Sfx.play('tick');
    if (order.length === 1 && q && id === q) { L.palpKo = true; libNote('On commence par la zone la MOINS douloureuse !'); }
    const t = zoneTxt(id);
    st[id] = id === q || /sensib|doul|défense|dur/i.test(zr[id] || '') ? 'dl' : 'vu';
    $('#fig', m).innerHTML = abdomenSVG(st); wire();
    const Z = ABDO_ZONES.find((x) => x.id === id);
    $('#find', m).innerHTML = `<b>${esc(Z.nom)}</b> : ${esc(t)}`;
    $('[data-a=fin]', m).disabled = false;
  }, 'click', m);
  wire();
  $('[data-a=fin]', m).onclick = () => {
    m.close();
    const cles = [q, ...Object.keys(zr)].filter(Boolean);
    const trouve = !cles.length || cles.some((z) => order.includes(z));
    if (trouve) { say(sum, 'Examen'); res(sum, 1); }
    else { const t = `Palpation incomplète (${order.length} quadrant${order.length > 1 ? 's' : ''} sur 9) : rien de particulier sur ceux-là.`; say(t, 'Examen'); res(t, 0); }
  };
}

/* Auscultation cardiaque : on pose le stéthoscope foyer par foyer */
function libAusc(v, res) {
  const P = L.P;
  const o = v && typeof v === 'object' ? v : null;
  const txt = fillP(o ? o.r : v || NORMAL.ausc_cardio, P);
  const zoneTxt = (id) => {
    if (o && o.res) return fillP(o.res[id] || 'Rien de particulier ici.', P);
    if (id === 'carotides') return fillP(typeof P.E.carotides === 'string' ? P.E.carotides : NORMAL.carotides, P);
    if (id === 'epigastre') return 'Rien de particulier ici.';
    return txt;
  };
  const st = {};
  const m = modal(`<div class="mtitle">${esc(GESTE.ausc_cardio.t)}</div><p class="mq">Pose ton stéthoscope sur les foyers, un par un.</p><div class="figbox tap" id="fig">${thoraxSVG(st)}</div><p class="finding" id="find">Touche un foyer.</p><div class="mrow"><button class="btn" data-a="fin" disabled>Noter</button></div>`, { cls: 'wide mg' });
  const wire = () => bind('#fig .zone', (z) => {
    const id = z.dataset.z, Z = THORAX_ZONES.find((x) => x.id === id);
    st[id] = 'vu'; Sfx.play('tick');
    $('#fig', m).innerHTML = thoraxSVG(st); wire();
    $('#find', m).innerHTML = `<b>${esc(Z.label)}</b> : ${esc(zoneTxt(id))}`;
    $('[data-a=fin]', m).disabled = false;
  }, 'click', m);
  wire();
  $('[data-a=fin]', m).onclick = () => {
    m.close();
    const quatre = ['aortique', 'pulmonaire', 'tricuspide', 'mitral'].every((k) => st[k]);
    const sc = o && o.foyer ? (st[o.foyer] ? 1 : 0) : 1;
    const t = sc ? txt + (quatre ? '' : ' (tous les foyers n\'ont pas été écoutés)') : 'Auscultation incomplète : le foyer qui comptait n\'a pas été écouté.';
    say(t, 'Examen'); res(t, sc);
  };
}

/* ---------- Recours, urgence, pause, aide ---------- */
function libRecours() {
  if (!L || L.busy || L.recours || L.phase !== 'interro') return;
  confirmBox('Appeler le Patron ? (stratégie de recours : une fois par patient, −5 points)', 'Appeler', 'Non', () => {
    L.recours = true; Sfx.play('bell');
    const m = modal(`<div class="memo inmodal phone"><div class="memo-head">${ico('tel')} Le Patron décroche</div><p>« ${esc(fillP(L.P.tpl.ind, L.P))} »</p><p class="sign">*clic*</p></div><div class="mrow"><button class="btn" data-a="ok">Raccrocher</button></div>`, { cls: 'memo-modal' });
    m.querySelector('[data-a=ok]').onclick = () => m.close();
    libDraw(true);
  });
}
function libUrgence() {
  if (!L || L.busy || L.phase !== 'interro') return;
  confirmBox('Déclencher l\'URGENCE ? Le patient part tout de suite en salle d\'urgence, et tu passes à la conclusion.', 'Urgence !', 'Annuler', () => { Sfx.play('alarm'); buzz(60); libConclude(true); });
}
function libConclude(byUrg) {
  if (!L || L.phase !== 'interro') return;
  if (byUrg) { L.urgPress = L.actions; L.orient = 'urgence'; } else L.urgAt = L.actions;
  L.phase = 'concl'; L.tab = 'concl';
  const t = byUrg ? '(Tu déclenches l\'urgence : le patient est pris en charge immédiatement.)' : '(Tu relis ton observation.)';
  libLog({ w: 'sys', t });
  say(t, '');
  const i = $('#ask'); if (i) i.blur();
  libDraw();
}
function libMenu() {
  const m = modal(`<div class="mtitle">Pause</div><div class="mcol">
    <button class="btn" data-a="back">Reprendre la consultation</button>
    <button class="btn ghost" data-a="aide">Aide</button>
    <button class="btn ghost" data-a="son">${S().reglages.son ? 'Couper le son' : 'Activer le son'}</button>
    <button class="btn ghost danger" data-a="quit">Quitter (la garde reste sauvegardée)</button></div>`, { dismiss: true, cls: 'small' });
  m.querySelector('[data-a=back]').onclick = () => m.close();
  m.querySelector('[data-a=aide]').onclick = () => { m.close(); libAide(); };
  m.querySelector('[data-a=son]').onclick = () => { S().reglages.son = !S().reglages.son; Save.write(); m.close(); };
  m.querySelector('[data-a=quit]').onclick = () => { m.close(); confirmBox('Quitter ? Ce patient reviendra au début quand tu reprendras ta garde.', 'Quitter', 'Rester', () => { L = null; screenTitle(); }); };
}
function libAide() {
  const m = modal(`<div class="mtitle">Comment interroger</div>
    <p class="mtxt">Tape tes questions comme tu parlerais au patient, une idée à la fois. Les fautes de frappe et les abréviations passent (atcd, ttt…). Sur téléphone, la dictée vocale du clavier marche bien.</p>
    <h4 class="aideh">Le fil d'une consultation</h4>
    <ol class="aidel"><li>Accueil : bonjour, son nom, qui tu es, puis une question ouverte.</li>
      <li>Histoire de la maladie : début, évolution. Pour une douleur : siège, type, irradiation, intensité, ce qui calme ou aggrave, horaire.</li>
      <li>Signes associés : fièvre, état général, et ce qui va avec le motif.</li>
      <li>Antécédents (médicaux, chirurgicaux, familiaux), allergies, traitements.</li>
      <li>Mode de vie : tabac, alcool, métier, voyages…</li>
      <li>Ce qui l'inquiète, ce qu'il attend de toi.</li></ol>
    <h4 class="aideh">Exemples</h4>
    <p class="aidex">« Depuis quand ? » · « Ça irradie quelque part ? » · « Vous avez de la fièvre ? » · « Vous fumez ? » · « Des maladies dans la famille ? » · « Qu'est-ce qui vous inquiète ? »</p>
    <h4 class="aideh">Règles de la garde</h4>
    <ul class="aidel"><li>Chaque nouvelle question coûte une minute. Redemander est gratuit, une question incomprise aussi.</li>
      <li>Chaque geste d'examen coûte une minute. Mains et consentement avant de toucher.</li>
      <li>Patient grave : conclus vite (ou bouton Urgence) et tamponne URGENCES.</li>
      <li>Trois fautes graves et la garde s'arrête. Cinq patients notés A ou B d'affilée effacent une faute.</li></ul>
    <div class="mrow"><button class="btn" data-a="ok">Compris</button></div>`, { dismiss: true, cls: 'wide' });
  m.querySelector('[data-a=ok]').onclick = () => m.close();
}

/* ---------- Conclusion : diagnostic tapé + tampon d'orientation ---------- */
let DX_ALL = null;
const dx0 = (m) => m.titre || (m.dx || (m.V && m.V[0].dx) || ['?'])[0];
const dxAll = () => DX_ALL || (DX_ALL = [...new Set(MODELES.flatMap((m) => [...(m.dx || []), ...(m.part || []), ...(m.V || []).flatMap((v) => [...(v.dx || []), ...(v.part || [])])]))].sort((a, b) => a.localeCompare(b, 'fr')));
const libReady = () => L && L.dx.trim().length >= 3 && !!L.orient;

function panelLConcl(P) {
  if (L.phase === 'interro') {
    P.innerHTML = `<div class="stepcard"><p class="mq">Conclure maintenant ?</p><p class="fine">Tu ne pourras plus interroger ni examiner ${esc(pnameL())}. Il te reste ${L.tI} min d'interrogatoire et ${L.tE} min d'examen.</p><div class="mrow"><button class="btn" data-a="cc">Conclure</button></div></div>`;
    bind('[data-a=cc]', () => libConclude(false), 'click', P);
    return;
  }
  const p = L.P;
  const o = L.orient && ORIENT.find((x) => x.id === L.orient);
  P.innerHTML = `<div class="stephead">Conclusion</div>
    <div class="stepcard">
      <label class="lbl" for="dxin">Ton diagnostic (ou ton hypothèse principale)</label>
      <div class="dxbox"><input id="dxin" type="text" maxlength="90" autocomplete="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" placeholder="ex. : pneumonie, sciatique L5…" value="${esc(L.dx)}"><div class="sugg" id="sugg"></div></div>
      <p class="lbl">Orientation</p>
      <div class="dossier"><div class="dos-head"><b>${esc(p.nom)}</b><span>${p.age} ans · ${esc(fillP(p.motif, p))}</span></div>
        <div class="dos-lines"><i></i><i></i><i></i><i></i></div><div class="inkzone" id="ink">${o ? `<div class="inked">${stampHTML(o.t, o.col)}</div>` : ''}</div></div>
      <div class="stamprack">${ORIENT.map((x) => `<button class="stampbtn ${L.orient === x.id ? 'sel' : ''}" data-o="${x.id}" ${L.urgPress != null ? 'disabled' : ''} title="${esc(x.d)}">${stampHTML(x.t, x.col)}</button>`).join('')}</div>
      <ul class="orlist">${ORIENT.map((x) => `<li><b>${esc(x.t)}</b> : ${esc(x.d)}</li>`).join('')}</ul>
      ${L.urgPress != null ? '<p class="fine">Urgence déclenchée : le patient part aux urgences.</p>' : ''}
    </div>`;
  const inp = $('#dxin', P), sg = $('#sugg', P);
  const upd = () => {
    L.dx = inp.value;
    const s = NLP.suggest(inp.value, dxAll(), 5);
    sg.innerHTML = s.map((l) => `<button class="chip sm" data-s="${esc(l)}">${esc(l)}</button>`).join('');
    $$('[data-s]', sg).forEach((b) => b.addEventListener('pointerdown', (e) => e.preventDefault()));
    $$('[data-s]', sg).forEach((b) => b.addEventListener('click', () => { inp.value = b.dataset.s; L.dx = b.dataset.s; sg.innerHTML = ''; inp.blur(); libBarState(); }));
    libBarState();
  };
  inp.addEventListener('input', upd);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); sg.innerHTML = ''; } });
  bind('[data-o]', (b) => {
    if (L.urgPress != null) return;
    L.orient = b.dataset.o;
    const x = ORIENT.find((y) => y.id === L.orient);
    $$('[data-o]', P).forEach((y) => y.classList.toggle('sel', y === b));
    $('.dossier', P).scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(() => { const ink = $('#ink', P); if (ink) ink.innerHTML = `<div class="inked">${stampHTML(x.t, x.col)}</div>`; Sfx.play('stamp'); buzz(25); }, 220);
    libBarState();
  }, 'click', P);
}
function libBarState() { const b = $('#dbar [data-f=sign]'); if (b) b.disabled = !libReady(); }

/* ---------- Observation ---------- */
function panelLObs(P) {
  const p = L.P, o = L.obs;
  const Lq = (arr) => (arr.length ? arr.map((l) => `<li><b>${esc(l.q)}</b> ${esc(l.a)}</li>`).join('') : '<li class="empty">—</li>');
  const concl = (L.phase === 'concl' || L.phase === 'fin') && (L.dx || L.orient) ? `<li>${esc(L.dx || '…')}${L.orient ? ' → ' + esc(ORIENT.find((x) => x.id === L.orient).t) : ''}</li>` : '<li class="empty">—</li>';
  P.innerHTML = `<div class="obsheet libre"><div class="obs-head">Observation médicale<span>${esc(p.nom)}, ${p.age} ans</span></div>
    <h5>Motif</h5><ul><li>${esc(fillP(p.motif, p))}</li></ul>
    <h5>Antécédents</h5><ul>${Lq(o.atcd)}</ul><h5>Traitements</h5><ul>${Lq(o.ttt)}</ul><h5>Mode de vie</h5><ul>${Lq(o.vie)}</ul>
    <h5>Histoire de la maladie</h5><ul>${Lq(o.hdm)}</ul><h5>Attentes et inquiétudes</h5><ul>${Lq(o.att)}</ul>
    <h5>Examen physique</h5><ul>${Lq(o.exam)}</ul><h5>Conclusion</h5><ul>${concl}</ul></div>`;
}

/* ---------- Score ---------- */
function libDxVerdict(input, P) {
  const t = (input || '').trim();
  if (!t) return { k: 'faux', pts: 0 };
  const full = NLP.dxBest(t, P.dx), part = NLP.dxBest(t, P.part);
  const bouts = t.split(/[,/;+]|\s(?:ou|vs|versus)\s/i).map((s) => s.trim()).filter((s) => s.length > 2);
  if (full >= 0.75 && bouts.length > 1 && bouts.some((s) => NLP.dxBest(s, P.dx) < 0.75)) return { k: 'voisin', pts: 6, hedge: true };
  if (full >= 0.75) return { k: 'juste', pts: 15 };
  if (part >= 0.75 || full >= 0.5) return { k: 'voisin', pts: 6 };
  return { k: 'faux', pts: 0 };
}
function libScore() {
  const P = L.P, A = L.acc;
  let rel = A.tutoie || A.familier ? 0 : (A.salut ? 1.5 : 0) + (A.nom ? 1 : 0) + (A.presente ? 1.5 : 0) + (A.ouverte ? 2 : 0), relMax = 6;
  if (L.examine) { rel += (L.prepAvant.sha ? 2 : 0) + (L.prepAvant.cons ? 2 : 0); relMax += 4; }
  rel += L.inqFound ? 3 : 0; relMax += 3;
  rel += L.tutoieInterro ? 0 : 2; relMax += 2;
  if (L.hostileInit) { relMax += 2; if (!L.hostile) rel += 2; }
  const relS = (15 * rel) / relMax;
  const missK = P.K.filter((k) => !k.split('|').some((id) => L.asked[id]));
  const intS = (35 * (P.K.length - missK.length)) / Math.max(1, P.K.length);
  let exSum = 0; const missE = [];
  P.KE.forEach((k) => {
    const best = Math.max(0, ...k.split('|').map((id) => (L.examd[id] ? L.examd[id].sc : 0)));
    exSum += best; if (best < 1) missE.push(k);
  });
  const exaS = Math.max(0, (25 * exSum) / Math.max(1, P.KE.length) - (L.ordreKo ? 3 : 0) - (L.palpKo ? 2 : 0));
  const dxv = libDxVerdict(L.dx, P);
  const best = Object.entries(P.o).sort((a, b) => b[1] - a[1])[0][0];
  const oriS = 10 * (P.o[L.orient] || 0);
  let pct = relS + intS + exaS + dxv.pts + oriS;
  const notes = [];
  if (L.hostileInit) notes.push(L.hostile ? 'Patient désagréable resté hostile : une phrase d\'empathie (« je comprends que l\'attente ait été longue ») l\'aurait apaisé.' : 'Patient désagréable apaisé par ton empathie.');
  if (L.recours) { pct -= 5; notes.push('Tu as appelé le Patron (−5).'); }
  let faute = null;
  const at = L.urgPress != null ? L.urgPress : L.urgAt;
  const uEff = P.u ? P.u + slackU(RUN.nuit) : 0;
  if (P.u) {
    if (L.orient !== 'urgence') faute = `Urgence vitale ${L.orient === 'domicile' ? 'renvoyée à domicile' : 'orientée vers un simple avis'}.`;
    else if (at > uEff) { faute = `Urgence reconnue trop tard : ${at} questions et gestes avant de conclure (le Patron en tolérait ${uEff}).`; pct -= 10; }
    else notes.push(`Urgence prise en charge à temps (${at} questions et gestes, toléré : ${uEff}).`);
  } else if (L.urgPress != null && !(P.o.urgence >= 1)) { pct -= 5; notes.push('Fausse alerte : ce patient n\'était pas une urgence vitale (−5).'); }
  pct = clamp(Math.round(pct), 0, 100);
  const grade = gradeOf(pct);
  if (!faute && grade === 'E') faute = 'Prise en charge insuffisante (note E).';
  const cat = { rel: [relS, 15], int: [intS, 35], exa: [exaS, 25], dx: [dxv.pts, 15], ori: [oriS, 10] };
  return { pct, grade, cat, dxv, best, faute, missK, missE, notes, uEff };
}

function libFinish() {
  if (!L || L.phase !== 'concl' || !libReady()) return;
  L.phase = 'fin';
  const P = L.P, R = libScore(), lb = S().libre;
  const mult = multNuit(RUN.nuit);
  R.gain = Math.round(R.pct * mult);
  RUN.score += R.gain;
  R.efface = false;
  if (R.faute) { RUN.strikes++; RUN.streak = 0; RUN.fautes.push({ nom: P.nom, dx: P.dx[0], t: R.faute }); }
  else if (R.grade === 'A' || R.grade === 'B') {
    RUN.streak++;
    if (RUN.streak >= SERIE_N) { if (RUN.strikes > 0) { RUN.strikes--; R.efface = true; } RUN.streak = 0; }
  } else RUN.streak = 0;
  RUN.night.push({ nom: P.nom, age: P.age, dx: P.dx[0], mine: L.dx.trim(), verdict: R.dxv.k, grade: R.grade, faute: !!R.faute, gain: R.gain });
  RUN.hist.push(P.id); if (RUN.hist.length > 40) RUN.hist = RUN.hist.slice(-40);
  RUN.n++; RUN.idx++; RUN.cur = null;
  const v = lb.vus[P.id] || { n: 0, best: null };
  v.n++; v.best = bestGrade(v.best, R.grade); lb.vus[P.id] = v;
  R.nouvelle = v.n === 1;
  lb.patients++; if (R.dxv.k === 'juste') lb.dxOk++;
  const rg = REGLES.filter((x) => (P.tpl.regle ? x.id === P.tpl.regle : x.s === P.s) && !S().regles[x.id]);
  if (rg.length) { R.regle = rg[0]; S().regles[R.regle.id] = true; }
  S().xp += R.pct;
  lb.run = RUN;
  Save.write();
  libDebrief(R);
}

/* ---------- Compte-rendu du patient ---------- */
function ficheOfTpl(t) {
  const f = t.fiche;
  if (typeof f === 'string') { if (f[0] === '@') { const c = caseById(f.slice(1)); return c ? c.fiche : null; } return FICHES_L[f] || null; }
  return f || null;
}
function clearToasts() { const b = $('#toasts'); if (b) b.innerHTML = ''; }
function libDebrief(R) {
  clearToasts();
  const P = L.P;
  const bars = [['Relation', R.cat.rel], ['Interrogatoire', R.cat.int], ['Examen', R.cat.exa], ['Diagnostic', R.cat.dx], ['Orientation', R.cat.ori]].map(([t, [p, m]]) => {
    const v = Math.round((100 * p) / m);
    return `<div class="bar"><span>${t}</span><div class="track"><i style="width:${v}%"></i></div><b>${Math.round(p)}/${m}</b></div>`;
  }).join('');
  const ver = { juste: ['Juste', 'okt'], voisin: ['Pas loin', 'midt'], faux: ['Faux', 'kot'] }[R.dxv.k];
  const oBest = ORIENT.find((x) => x.id === R.best), oMine = ORIENT.find((x) => x.id === L.orient);
  const notes = [];
  const A = L.acc;
  if (!(A.salut && A.presente && A.ouverte) || A.tutoie || A.familier) notes.push('Accueil incomplet : ' + [!A.salut && 'bonjour', !A.presente && 'te présenter', !A.ouverte && 'question ouverte', A.tutoie && 'vouvoyer', A.familier && 'pas de « salut »'].filter(Boolean).join(', ') + '.');
  if (L.examine && !(L.prepAvant.sha && L.prepAvant.cons)) notes.push('Examen commencé sans ' + [!L.prepAvant.sha && 'hygiène des mains', !L.prepAvant.cons && 'consentement'].filter(Boolean).join(' ni ') + '.');
  if (!L.inqFound) notes.push('Tu n\'as pas cherché ce qui l\'inquiète ni ce qu\'il attend.');
  L.pnotes.filter((x, k, a) => a.indexOf(x) === k && !/Hygiène des mains et consentement|vouvoie|Salut/.test(x)).forEach((x) => notes.push(x));
  if (R.dxv.hedge) notes.push('Un seul diagnostic principal : pas une liste au choix.');
  R.notes.forEach((x) => notes.push(x));
  const missQ = R.missK.map((k) => { const id = k.split('|')[0]; return `<li><b>« ${esc(INT[id].q)} »</b><span>${esc(libAnswerFor(P, id))}</span></li>`; }).join('');
  const missE = R.missE.map((k) => { const id = k.split('|')[0]; return `<li><b>${esc(GESTE[id].t)}</b><span>${esc(examTxtFor(P, id))}</span></li>`; }).join('');
  const f = ficheOfTpl(P.tpl);
  const fpts = f ? f.p.map(([t, tag]) => `<li>${tagChip(tag)}<span>${esc(t)}</span></li>`).join('') : '';
  const over = RUN.strikes >= MAX_FAUTES, finNuit = RUN.idx >= NUIT_N;
  const next = over ? 'Fin de garde →' : finNuit ? 'Fin de la nuit →' : 'Patient suivant →';
  render(`<div class="debrief">
    <header class="hdr"><span></span><h2>Compte-rendu</h2><span class="qscore">${RUN.score} pts</span></header>
    <div class="report">
      <div class="rep-top">${portraitSVG(P, 'mini')}<div><b>${esc(P.nom)}, ${P.age} ans</b><small>${esc(SERV[P.s].nom)} · ${esc(fillP(P.motif, P))}</small></div>${gradeStamp(R.grade)}</div>
      ${R.faute ? `<div class="faute">${stampHTML('Faute grave', 'r')}<p>${esc(R.faute)}<br><small>Fautes graves : ${RUN.strikes}/${MAX_FAUTES}</small></p></div>` : ''}
      ${R.efface ? `<div class="faute ok">${stampHTML('Faute effacée', 'g')}<p>Cinq patients bien soignés d'affilée : le Patron passe l'éponge.</p></div>` : ''}
      <div class="dxreveal"><span>Le diagnostic</span><b>${esc(P.dx[0])}</b></div>
      <p class="verdict"><span class="${ver[1]}">${ver[0]}.</span> Tu as écrit « ${esc(L.dx.trim())} ». Orientation : ${stampHTML(oMine.t, oMine.col, true)}${R.best !== L.orient ? ` · la meilleure : ${stampHTML(oBest.t, oBest.col, true)}` : ''}</p>
      <div class="bars">${bars}<div class="bar total"><span>Total</span><div class="track"><i style="width:${R.pct}%"></i></div><b>${R.pct} %</b></div></div>
      <p class="gain">+${R.gain} points${RUN.nuit > 1 ? ` (×${String(multNuit(RUN.nuit)).replace('.', ',')}, nuit ${RUN.nuit})` : ''}${RUN.strikes && !over ? ` · série ${RUN.streak}/${SERIE_N} pour effacer une faute` : ''}</p>
      <p class="patron-say">« ${esc(pick(PATRON[R.grade]))} »<span>— Le Patron</span></p>
      ${R.regle ? `<div class="memo rule-new"><div class="memo-head">Nouvelle règle du Patron · ${esc(SERV[R.regle.s].nom)}</div><p>« ${esc(R.regle.t)} »</p></div>` : ''}
      ${notes.length ? `<h4>Le Patron a noté</h4><ul class="redlist">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
      ${missQ ? `<h4>Ce que tu n'as pas demandé</h4><ul class="keylist">${missQ}</ul>` : '<h4>Interrogatoire complet.</h4>'}
      ${missE ? `<h4>Ce que tu n'as pas examiné</h4><ul class="keylist">${missE}</ul>` : '<h4>Examen complet.</h4>'}
      <details class="obsdet"><summary>Relire la consultation</summary><div id="obsfull"></div></details>
    </div>
    ${f ? `<div class="fiche"><div class="fiche-head">${ico('livre')} ${R.nouvelle ? 'Fiche ajoutée au carnet' : 'Fiche du carnet'}<span>${esc(f.src)}</span></div><h3>${esc(f.t)}</h3><ul class="fpts">${fpts}</ul></div>` : ''}
    <div class="mrow end"><button class="btn ghost" id="quit">Bureau</button><button class="btn big" id="next">${next}</button></div></div>`, 'scr-debrief');
  panelLObs($('#obsfull'));
  Sfx.play('stamp');
  if (R.faute) { buzz(80); Sfx.play('ko'); }
  $('#quit').onclick = () => { if (over) { libGameOver(); return; } if (finNuit) { libNuitSuivante(); } L = null; screenTitle(); };
  $('#next').onclick = () => {
    if (over) return libGameOver();
    if (finNuit) return screenNuitLibre();
    Sfx.play('bell'); libStartPatient();
  };
}
function libAnswerFor(P, id) { const keep = L; L = { P }; const a = libAnswer(id); L = keep; return a; }
function examTxtFor(P, id) {
  if (id === 'constantes') return P.constantes;
  const na = naTxt(P, id); if (na) return na;
  const v = P.E[id];
  return fillP(v && typeof v === 'object' ? v.r : v != null ? v : NORMAL[id], P);
}

/* ---------- Fin de nuit ---------- */
function libNuitSuivante() { RUN.nuit++; RUN.idx = 0; RUN.night = []; S().libre.run = RUN; Save.write(); }
function screenNuitLibre() {
  clearToasts();
  const N = RUN.night, nuit = RUN.nuit;
  const date = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const heads = N.map((r, k) => `<article class="${k === 0 ? 'lead' : ''}"><h3>${esc(r.dx)}</h3><p>${esc(r.nom)}, ${r.age} ans · ton diagnostic : « ${esc(r.mine)} » (${{ juste: 'juste', voisin: 'pas loin', faux: 'faux' }[r.verdict]}) · note ${r.grade}${r.faute ? ' · FAUTE GRAVE' : ''}</p></article>`).join('');
  const pts = N.reduce((a, r) => a + r.gain, 0);
  render(`<div class="bulletin">
    <div class="paper">
      <div class="mast"><small>${esc(date)}</small><h1>Le Bulletin de Netter</h1><small>Garde sans fin · nuit n° ${nuit} · édition du matin</small></div>
      <div class="cols">${heads}</div>
      <div class="xpbox"><span>Points de la nuit : <b>${pts}</b></span><span>Total : <b>${RUN.score}</b> · fautes graves ${RUN.strikes}/${MAX_FAUTES}</span></div>
      <p class="fine">Nuit ${nuit + 1} : patients plus difficiles, moins de temps, points ×${String(multNuit(nuit + 1)).replace('.', ',')}.</p>
    </div>
    <div class="mrow end"><button class="btn ghost" id="home">Bureau (sauvegardé)</button><button class="btn" id="go">Nuit suivante →</button></div></div>`, 'scr-bulletin');
  Sfx.play('paper');
  libNuitSuivante();
  L = null;
  $('#home').onclick = screenTitle;
  $('#go').onclick = () => { Sfx.play('bell'); libStartPatient(); };
}

/* ---------- Fin de la garde ---------- */
function libGameOver() {
  clearToasts();
  const lb = S().libre, run = RUN;
  const record = run.score > lb.best;
  lb.best = Math.max(lb.best, run.score);
  lb.bestNuits = Math.max(lb.bestNuits, run.nuit);
  lb.parties++;
  lb.run = null; Save.write();
  L = null; RUN = null;
  render(`<div class="bulletin">
    <div class="paper">
      <div class="mast"><small>Édition spéciale</small><h1>Le Bulletin de Netter</h1><small>${run.n} patient${run.n > 1 ? 's' : ''} · ${run.nuit} nuit${run.nuit > 1 ? 's' : ''} de garde</small></div>
      <div class="cols one"><article class="lead"><h3>Le Patron retire sa garde au ${esc(dr())}</h3><p>Trois fautes graves en une seule garde. « Je ne veux plus te voir avant demain 7 h. »</p></article></div>
      <ul class="redlist">${run.fautes.map((f) => `<li>${esc(f.nom)} (${esc(f.dx)}) : ${esc(f.t)}</li>`).join('')}</ul>
      <div class="xpbox"><span>Score final : <b>${run.score}</b></span><span>${record ? 'NOUVEAU RECORD !' : 'Record : ' + lb.best}</span></div>
      ${record ? `<div class="promo">${stampHTML('Record', 'g')}<p>Ton meilleur score en garde sans fin.</p></div>` : ''}
    </div>
    <div class="mrow end"><button class="btn ghost" id="carnet">Carnet</button><button class="btn" id="again">Nouvelle garde</button><button class="btn ghost" id="home">Bureau</button></div></div>`, 'scr-bulletin');
  Sfx.play('paper');
  $('#home').onclick = screenTitle;
  $('#again').onclick = () => { Sfx.play('bell'); newRun(); };
  $('#carnet').onclick = () => { carnetTab = 'libre'; screenCarnet(); };
}

/* ---------- Carnet : fiches gagnées en garde sans fin ---------- */
function carnetLibre(B) {
  const lb = S().libre;
  const groups = new Map();
  MODELES.forEach((m) => {
    const key = typeof m.fiche === 'string' ? m.fiche : m.id;
    if (!groups.has(key)) groups.set(key, { key, s: m.s, tpls: [] });
    groups.get(key).tpls.push(m);
  });
  const pctDx = lb.patients ? Math.round((100 * lb.dxOk) / lb.patients) + ' %' : '—';
  let h = `<div class="stats">
    <div><b>${lb.best}</b><span>meilleur score</span></div><div><b>${lb.bestNuits}</b><span>nuits tenues (record)</span></div>
    <div><b>${lb.patients}</b><span>patients soignés</span></div><div><b>${pctDx}</b><span>diagnostics justes</span></div>
    <div><b>${Object.keys(lb.vus).length}/${MODELES.length}</b><span>maladies rencontrées</span></div></div>`;
  h += SERVICES.map((sv) => {
    const gs = [...groups.values()].filter((g) => g.s === sv.id);
    if (!gs.length) return '';
    return `<section class="csec"><h3 style="--c:${sv.col}">${esc(sv.nom)}</h3><div class="fcards">${gs.map((g) => {
      const seen = g.tpls.filter((m) => lb.vus[m.id]);
      const f = ficheOfTpl(g.tpls[0]);
      if (!seen.length || !f) return `<div class="fcard locked">${ico('cadenas')}<b>???</b><small>Rencontre ce patient en garde sans fin</small></div>`;
      const reste = g.tpls.length - seen.length;
      return `<button class="fcard" data-k="${esc(g.key)}"><b>${esc(f.t)}</b><small>${esc(seen.map(dx0).join(' · '))}${reste ? ` · ${reste} à découvrir` : ''}</small></button>`;
    }).join('')}</div></section>`;
  }).join('');
  B.innerHTML = h;
  bind('.fcard[data-k]', (b) => {
    const g = groups.get(b.dataset.k), f = ficheOfTpl(g.tpls[0]);
    const m = modal(`<div class="fiche inmodal"><div class="fiche-head">${ico('livre')} Garde sans fin<span>${esc(f.src)}</span></div>
      <h3>${esc(f.t)}</h3><ul class="fpts">${f.p.map(([t, tag]) => `<li>${tagChip(tag)}<span>${esc(t)}</span></li>`).join('')}</ul></div>
      <div class="mrow"><button class="btn" data-a="x">Fermer</button></div>`, { dismiss: true, cls: 'wide' });
    m.querySelector('[data-a=x]').onclick = () => m.close();
  }, 'click', B);
}
