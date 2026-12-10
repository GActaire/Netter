/* ============ engine.js — boucle de jeu : gardes, consultations, carnet, flash ============ */
const App = { el: null };
let G = null; // garde en cours
let C = null; // consultation en cours
let QZ = null; // quiz en cours
let typeTimer = null;

const S = () => Save.data;
const caseById = (id) => CASES.find((c) => c.id === id);
const dr = () => 'Dr ' + (S().nom || 'Netter');
const GRADES = ['A', 'B', 'C', 'D', 'E'];
const gradeOf = (p) => (p >= 85 ? 'A' : p >= 70 ? 'B' : p >= 55 ? 'C' : p >= 40 ? 'D' : 'E');
const bestGrade = (a, b) => (!a ? b : !b ? a : GRADES.indexOf(a) <= GRADES.indexOf(b) ? a : b);

/* ---------------- outils d'interface ---------------- */
function render(html, cls = '') {
  clearInterval(typeTimer);
  App.el.innerHTML = `<div class="screen ${cls}">${html}</div>`;
  window.scrollTo(0, 0);
}
function bind(sel, fn, ev = 'click', root = App.el) { $$(sel, root).forEach((n) => n.addEventListener(ev, (e) => fn(n, e))); }

function modal(html, opt = {}) {
  const m = document.createElement('div');
  m.className = 'mwrap';
  m.innerHTML = `<div class="modal ${opt.cls || ''}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(m);
  requestAnimationFrame(() => m.classList.add('in'));
  const close = () => { if (m.dataset.closed) return; m.dataset.closed = '1'; m.classList.remove('in'); setTimeout(() => m.remove(), 180); if (opt.onClose) opt.onClose(); };
  if (opt.dismiss) m.addEventListener('click', (e) => { if (e.target === m) close(); });
  m.close = close;
  const f = m.querySelector('button, input'); if (f && !opt.nofocus) setTimeout(() => f.focus({ preventScroll: true }), 60);
  return m;
}
function toast(txt, kind = '') {
  let box = $('#toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  while (box.children.length >= 2) box.firstChild.remove();
  const t = document.createElement('div');
  t.className = 'toast ' + kind; t.textContent = txt; box.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2300); setTimeout(() => t.remove(), 2800);
}
function patronNote(txt) {
  if (C) C.pnotes.push(txt);
  toast(txt, 'patron');
  Sfx.play('pen');
}
function tagChip(t) { const g = TAGS[t]; return g ? `<span class="tag ${g.cls}" title="${esc(g.d)}">${g.t}</span>` : ''; }
function confirmBox(txt, yes, no = 'Annuler', onYes) {
  const m = modal(`<p class="mtxt">${esc(txt)}</p><div class="mrow"><button class="btn ghost" data-a="no">${esc(no)}</button><button class="btn" data-a="yes">${esc(yes)}</button></div>`, { dismiss: true, cls: 'small' });
  m.querySelector('[data-a=no]').onclick = () => m.close();
  m.querySelector('[data-a=yes]').onclick = () => { m.close(); onYes(); };
}

/* ---------------- décor ---------------- */
function officeHTML(extra = '') {
  const rang = rangDe(S().xp);
  return `<div class="wall"><div class="panel-lines"></div>
    <div class="door"><div class="glass"><span>${esc(dr())}</span><small>Sémiologie</small></div><div class="knob"></div></div>
    <div class="clock" aria-hidden="true"><i></i><b></b></div>
    ${posterSVG(rang)}
    <div class="lamp"></div>${extra}</div>
    <div class="desk-edge">${deskItems(rang)}</div>`;
}

/* ================= DÉMARRAGE ================= */
function boot() {
  Save.load();
  App.el = $('#app');
  document.addEventListener('pointerdown', () => Sfx.init(), { once: true });
  Pwa.init();
  if (!S().nom) screenBadge(true); else screenTitle();
}

/* ================= BADGE ================= */
function screenBadge(first) {
  render(`<div class="office-full">${officeHTML()}<div class="centerwrap">
    <form class="badgecard" id="badgeform" autocomplete="off">
      <div class="badge-top">HÔPITAL NETTER<span>Pavillon N · Sémiologie</span></div>
      <div class="badge-photo">${portraitSVG({ nom: 'vous', age: 24, sexe: 'M', look: { sk: 1, hs: 'court', hc: 'noir', hab: 'blouse', sh: '#e9ecef', ex: 'souriant' } }, 'mini')}</div>
      <label for="nom-input">Nom sur le badge</label>
      <div class="badge-name"><span>Dr</span><input id="nom-input" maxlength="22" value="${esc(S().nom)}" placeholder="ton nom" required></div>
      <button class="btn big" type="submit">${first ? 'Prendre mon poste' : 'Enregistrer'}</button>
      ${first ? '<p class="fine">Tu viens d\'être affecté(e) au Pavillon N. Le Patron t\'attend.</p>' : ''}
    </form></div></div>`, 'scr-badge');
  $('#badgeform').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#nom-input').value.trim().slice(0, 22);
    if (!v) return;
    S().nom = v; Save.write(); Sfx.play('stamp'); buzz(20);
    if (first) screenMemoAccueil(); else screenReglages();
  });
}
function screenMemoAccueil() {
  render(`<div class="office-full">${officeHTML()}<div class="centerwrap">
    <div class="memo">
      <div class="memo-head">Note de service</div>
      <p>${esc(dr())},</p>
      <p>Bienvenue au Pavillon N. Ici, chaque garde, des patients franchissent ta porte. Tu les interroges, tu les examines, tu conclus. Et tu tamponnes leur dossier.</p>
      <p>Le temps est compté : chaque question, chaque geste te coûte une minute. L'interrogatoire, c'est 80 % du diagnostic. Ne le gâche pas.</p>
      <p>Commence par la garde de <b>Sémiologie générale</b>. Je lirai tes observations.</p>
      <p class="sign">— Le Patron</p>
    </div>
    <button class="btn big" id="go">Monter au bureau</button></div></div>`, 'scr-memo');
  $('#go').onclick = () => { Sfx.play('paper'); screenTitle(); };
}

/* ================= ÉCRAN TITRE ================= */
function screenTitle() {
  const rang = rangDe(S().xp);
  render(`<div class="office-full title-office">${officeHTML()}
    <div class="titlewrap">
      <div class="plate"><h1>Netter</h1><p>Sémiologie · Hémato · bêta</p></div>
      <button class="idbadge" id="badge" aria-label="Modifier le badge"><b>${esc(dr())}</b><span>${esc(RANGS[rang].t)}</span><i>${S().xp} XP</i></button>
      <nav class="mainnav">
        <button class="tagbtn primary" data-go="libre">${ico('sonnette')}<span>Garde sans fin${S().libre.run ? `<small>reprendre · nuit ${S().libre.run.nuit}</small>` : '<small>tu tapes tes questions</small>'}</span></button>
        <button class="tagbtn" data-go="gardes">${ico('porte')}<span>Gardes guidées<small>pour apprendre, pas à pas</small></span></button>
        <button class="tagbtn" data-go="carnet">${ico('livre')}<span>Carnet de l'externe</span></button>
        <button class="tagbtn" data-go="quiz">${ico('eclair')}<span>Le Flash du Patron</span></button>
        <button class="tagbtn" data-go="reglages">${ico('roue')}<span>Réglages</span></button>
        ${BUILD === 'public' && !Pwa.enCours() ? `<button class="tagbtn instbtn" id="inst">${ico('check')}<span>Installer l'appli<small>sur ton écran d'accueil, marche hors ligne</small></span></button>` : ''}
      </nav>
      <p class="foot">${MODELES.length} maladies en garde sans fin · ${CASES.length} patients guidés · ${QUIZ.length} questions flash · contenu tiré de tes ronéos UE5 et UE23</p>
    </div></div>`, 'scr-title');
  bind('[data-go]', (b) => { Sfx.play('paper'); ({ libre: screenLibre, gardes: screenGardes, carnet: screenCarnet, quiz: screenQuiz, reglages: screenReglages })[b.dataset.go](); });
  $('#badge').onclick = () => screenBadge(false);
  if ($('#inst')) $('#inst').onclick = () => { if (Pwa.prompt) Pwa.installer().then(screenTitle); else screenReglages(); };
  tickClock();
}
function tickClock() {
  const c = $('.clock'); if (!c) return;
  const d = new Date(), h = d.getHours() % 12, m = d.getMinutes();
  c.querySelector('i').style.transform = `rotate(${h * 30 + m / 2}deg)`;
  c.querySelector('b').style.transform = `rotate(${m * 6}deg)`;
}

/* ================= TABLEAU DE GARDE ================= */
function screenGardes() {
  const cards = SERVICES.filter((sv) => CASES.some((c) => c.s === sv.id)).map((sv) => {
    const cs = CASES.filter((c) => c.s === sv.id);
    const gr = cs.map((c) => { const g = S().cas[c.id]; return g ? `<i class="pip g${g.best}" title="Meilleure note">${g.best}</i>` : '<i class="pip" title="Pas encore vu"></i>'; }).join('');
    return `<button class="folder" data-s="${sv.id}" style="--c:${sv.col}"><span class="ftab">${esc(sv.ab)}</span>
      <b>${esc(sv.nom)}</b><small>${cs.length} patient${cs.length > 1 ? 's' : ''} · ${esc(sv.cours)}</small><span class="fgr">${gr}</span></button>`;
  }).join('');
  const tuto = !S().tuto ? `<div class="hint">Première garde ? Commence par <b>Sémiologie générale</b> : le Patron t'y guide pas à pas.</div>` : '';
  render(`<header class="hdr"><button class="ib" id="back" aria-label="Retour">${ico('retour')}</button><h2>Tableau de garde</h2><span></span></header>
    <div class="board">${tuto}<div class="folders">${cards}
      <button class="folder mix" data-s="mix" style="--c:#2b2420"><span class="ftab">MIXTE</span><b>Garde mixte</b><small>3 patients au hasard, tous services</small><span class="fgr"><i class="pip"></i><i class="pip"></i><i class="pip"></i></span></button></div></div>`, 'scr-gardes');
  $('#back').onclick = screenTitle;
  bind('.folder', (b) => startGarde(b.dataset.s));
}

function startGarde(sid, single) {
  let pool;
  if (single) pool = [single];
  else if (sid === 'mix') {
    const all = CASES.filter((c) => !c.tuto);
    const w = shuffle(all).sort((a, b) => (S().cas[a.id] ? S().cas[a.id].n : 0) - (S().cas[b.id] ? S().cas[b.id].n : 0));
    pool = shuffle(w.slice(0, 6)).slice(0, 3).map((c) => c.id);
  } else {
    const cs = CASES.filter((c) => c.s === sid);
    pool = shuffle(cs).sort((a, b) => (S().cas[a.id] ? 1 : 0) - (S().cas[b.id] ? 1 : 0)).slice(0, 3).map((c) => c.id);
  }
  const svc = single ? caseById(single).s : sid;
  const rules = REGLES.filter((r) => r.s === svc || (r.s === '*' && Math.random() < 0.35));
  const regle = pick(rules.length ? rules : REGLES);
  G = { s: sid, queue: pool, idx: 0, results: [], regle, obj: single ? null : pick(OBJECTIFS), single: !!single, xp0: S().xp };
  S().regles[regle.id] = true; Save.write();
  screenMemo();
}

function screenMemo() {
  const svc = G.s === 'mix' ? 'Garde mixte' : SERV[caseById(G.queue[0]).s].nom;
  const n = S().gardes + 1;
  render(`<div class="office-full">${officeHTML()}<div class="centerwrap">
    <div class="memo">
      <div class="memo-head">Garde n° ${n} · ${esc(svc)}</div>
      <p>${esc(dr())},</p>
      <p>${G.queue.length} patient${G.queue.length > 1 ? 's' : ''} t'attend${G.queue.length > 1 ? 'ent' : ''} ce soir.</p>
      <p class="rule">« ${esc(G.regle.t)} »</p>
      ${G.obj ? `<p><b>Objectif de la garde</b> : ${esc(G.obj.t)} <span class="xp">+${G.obj.xp} XP</span></p>` : ''}
      <p class="sign">— Le Patron</p>
    </div>
    <button class="btn big" id="go">${ico('sonnette')} Faire entrer le premier patient</button></div></div>`, 'scr-memo');
  $('#go').onclick = () => { Sfx.play('bell'); startConsult(caseById(G.queue[0])); };
}

/* ================= CONSULTATION ================= */
function startConsult(cs) {
  const rnd = seeded(hashStr(cs.id + (S().cas[cs.id] ? S().cas[cs.id].n : 0)));
  const ordQ = {}, ordE = {};
  Object.keys(SECTIONS).forEach((sec) => { ordQ[sec] = shuffle(cs.Q.map((q, i) => i).filter((i) => cs.Q[i].sec === sec), rnd); });
  Object.keys(EXAM_CATS).forEach((cat) => { ordE[cat] = shuffle(cs.E.map((e, i) => i).filter((i) => cs.E[i].cat === cat), rnd); });
  const bad = shuffle(ACCUEIL_MAUVAIS, rnd).slice(0, 2);
  C = {
    cs, phase: 'accueil', tab: 'fiche', trust: 1, tI: cs.tI, tE: cs.tE, examOpen: false,
    asked: {}, examd: {}, notes: {}, inqFound: false, accueil: null, acc: shuffle([{ good: 1 }, { b: bad[0] }, { b: bad[1] }], rnd),
    prep: { sha: false, cons: false }, prepAvant: { sha: false, cons: false }, examine: false,
    actions: 0, urgPress: null, urgAt: null, recours: false, pnotes: [], ordreKo: false,
    obs: { motif: [], atcd: [], ttt: [], vie: [], hdm: [], att: [], exam: [], concl: [] },
    steps: cs.F.filter((s) => s.k !== 'inq' || cs.inq), stepIdx: 0, stepRes: [], stepDone: false,
    ordQ, ordE, tipsShown: {}, said: [],
  };
  renderConsult();
  setTimeout(() => { $('.pwrap') && $('.pwrap').classList.add('in'); Sfx.play('bell'); }, 60);
  say(`(${cs.pat.civ} ${cs.pat.court} entre et s'assoit en face de toi.)`, '');
  if (cs.tuto) tip('accueil', 'Premier patient. Avant toute chose : comment tu l\'accueilles ? Choisis ta première phrase dans la fiche, en bas.');
}

function tip(key, txt) {
  if (!C || !C.cs.tuto || C.tipsShown[key]) return;
  C.tipsShown[key] = 1;
  setTimeout(() => {
    const m = modal(`<div class="memo inmodal"><div class="memo-head">Le Patron</div><p>${esc(txt)}</p><p class="sign">— P.</p></div><div class="mrow"><button class="btn" data-a="ok">Compris</button></div>`, { cls: 'memo-modal' });
    m.querySelector('[data-a=ok]').onclick = () => m.close();
  }, 350);
}

function renderConsult() {
  const cs = C.cs, sv = SERV[cs.s];
  const n = G ? `${G.idx + 1}/${G.queue.length}` : '';
  render(`<div class="consult" style="--sc:${sv.col}">
    <header class="ctop">
      <button class="ib" id="menu" aria-label="Menu">${ico('note')}</button>
      <div class="ctitle"><b>Patient ${n}</b><span>${esc(sv.nom)}</span></div>
      <button class="ib" id="tel" aria-label="Appeler le Patron (stratégie de recours)">${ico('tel')}</button>
      <button class="urgbtn" id="urg">Urgence</button>
    </header>
    <section class="scene">${officeHTML()}
      <div class="timers"><span class="timer" id="tmI" title="Minutes d'interrogatoire restantes">${ico('bulle')}<b>${C.tI}</b></span><span class="timer" id="tmE" title="Minutes d'examen restantes">${ico('steth')}<b>${C.tE}</b></span></div>
      <div class="pwrap">${portraitSVG(cs.pat)}<div class="nameplate">${esc(cs.pat.nom)}<small>${cs.pat.age} ans · ${esc(cs.pat.job)}</small></div></div>
      <div class="bubble" id="bubble" aria-live="polite"><span class="bwho"></span><p class="btxt"></p></div>
    </section>
    <section class="desk">
      <nav class="dtabs" id="dtabs"></nav>
      <div class="dpanel" id="dpanel"></div>
      <footer class="dbar" id="dbar"></footer>
    </section></div>`, 'scr-consult');
  $('#menu').onclick = consultMenu;
  $('#tel').onclick = recours;
  $('#urg').onclick = urgence;
  drawDesk();
}

function say(text, who) {
  const b = $('#bubble'); if (!b) return;
  const t = $('.btxt', b), pw = $('.pwrap');
  clearInterval(typeTimer);
  b.classList.toggle('exam', who === 'Examen');
  $('.bwho', b).textContent = who || '';
  b.classList.add('show');
  const speed = [0, 14, 28][S().reglages.vitesse ?? 1];
  if (!speed || !text) { t.textContent = text; return; }
  let i = 0; t.textContent = '';
  const talk = who && who !== 'Examen';
  if (talk && pw) pw.classList.add('talk');
  typeTimer = setInterval(() => {
    i += 2; t.textContent = text.slice(0, i);
    if (i >= text.length) { clearInterval(typeTimer); if (pw) pw.classList.remove('talk'); }
  }, speed);
  b.onclick = () => { clearInterval(typeTimer); t.textContent = text; if (pw) pw.classList.remove('talk'); };
}
const pname = () => C.cs.pat.court ? `${C.cs.pat.civ === 'Madame' || C.cs.pat.civ === 'Mademoiselle' ? 'Mme' : 'M.'} ${C.cs.pat.court}` : C.cs.pat.nom;

function drawDesk() {
  if (!C) return;
  const tabs = [['fiche', 'Fiche'], ['interro', 'Interro'], ['exam', 'Examen'], ['concl', 'Conclusion'], ['obs', 'Obs']];
  const enabled = { fiche: true, interro: C.phase === 'interro', exam: C.examOpen && C.phase === 'interro', concl: C.phase === 'concl', obs: true };
  $('#dtabs').innerHTML = tabs.map(([k, t]) => `<button class="dtab ${C.tab === k ? 'on' : ''}" data-tab="${k}" ${enabled[k] ? '' : 'disabled'}>${t}</button>`).join('');
  bind('#dtabs [data-tab]', (b) => { C.tab = b.dataset.tab; Sfx.play('paper'); drawDesk(); });
  const tI = $('#tmI b'), tE = $('#tmE b');
  if (tI) { tI.textContent = C.tI; $('#tmI').classList.toggle('low', C.tI <= 2); }
  if (tE) { tE.textContent = C.tE; $('#tmE').classList.toggle('low', C.tE <= 2); }
  const lock = C.phase === 'concl';
  $('#urg').disabled = lock; $('#tel').disabled = C.recours || lock;
  const P = $('#dpanel');
  ({ fiche: panelFiche, interro: panelInterro, exam: panelExam, concl: panelConcl, obs: panelObs })[C.tab](P);
  P.scrollTop = 0;
  footerBar();
}

function footerBar() {
  const B = $('#dbar'); let h = '';
  if (C.phase === 'concl') h = '';
  else if (C.tab === 'fiche' && C.phase !== 'accueil') h = `<button class="btn" data-f="interro">Interrogatoire →</button>`;
  else if (C.tab === 'interro') h = `<button class="btn" data-f="exam">${C.examOpen ? 'Aller à l\'examen →' : 'Examiner le patient →'}</button>`;
  else if (C.tab === 'exam') h = `<button class="btn ghost" data-f="interro">← Interrogatoire</button><button class="btn" data-f="concl">Conclure →</button>`;
  else if (C.tab === 'obs' && C.phase !== 'accueil') h = `<button class="btn ghost" data-f="${C.examOpen ? 'exam' : 'interro'}">Reprendre</button>`;
  B.innerHTML = h; B.classList.toggle('empty', !h);
  bind('#dbar [data-f]', (b) => {
    const f = b.dataset.f;
    if (f === 'exam') { if (!C.examOpen) { C.examOpen = true; tip('exam', 'Avant de toucher qui que ce soit : hygiène des mains et consentement. Les deux, à chaque patient. Ensuite, examine ce qui sert ton raisonnement, pas tout le corps humain.'); } C.tab = 'exam'; Sfx.play('paper'); drawDesk(); }
    else if (f === 'interro') { C.tab = 'interro'; drawDesk(); }
    else if (f === 'concl') confirmBox('Passer à la conclusion ? Tu ne pourras plus interroger ni examiner.', 'Conclure', 'Pas encore', () => goConcl(false));
  });
}

/* ---------- Fiche d'admission + accueil ---------- */
function panelFiche(P) {
  const cs = C.cs, p = cs.pat;
  let h = `<div class="admission"><div class="adm-head">Fiche d'admission<span>${esc(SERV[cs.s].ab)}</span></div>
    <dl><dt>Patient</dt><dd>${esc(p.nom)}</dd><dt>Âge</dt><dd>${p.age} ans</dd><dt>Profession</dt><dd>${esc(p.job)}</dd><dt>Motif (IOA)</dt><dd>${esc(cs.motif)}</dd></dl></div>`;
  if (C.phase === 'accueil') {
    h += `<h4 class="ph">Ta première phrase</h4><div class="choices">` + C.acc.map((a, k) => {
      const t = a.good ? ACCUEIL_BON.t(p.civ, p.court, dr()) : a.b.t();
      return `<button class="choice" data-k="${k}">${esc(t)}</button>`;
    }).join('') + `</div>`;
  } else {
    h += `<div class="recap ${C.accueil ? 'ok' : 'ko'}">${C.accueil ? ico('check') : ico('croix')} Accueil : ${C.accueil ? 'réussi' : 'raté'}${C.trust === 0 ? ' — le patient se méfie (ses réponses sont évasives)' : ''}</div>`;
    h += `<p class="fine">Le temps est compté : chaque question coûte une minute d'interrogatoire, chaque geste une minute d'examen. Le téléphone appelle le Patron (une fois, contre des points). Le bouton Urgence envoie directement à la conclusion.</p>`;
  }
  P.innerHTML = h;
  bind('.choice', (b) => chooseAccueil(+b.dataset.k));
}
function chooseAccueil(k) {
  if (C.accueil !== null) return;
  const a = C.acc[k], cs = C.cs;
  C.accueil = !!a.good; C.trust = a.good ? 1 : 0;
  Sfx.play(a.good ? 'ok' : 'ko');
  toast(a.good ? ACCUEIL_BON.e : a.b.e, a.good ? 'ok' : 'ko');
  say(a.good ? cs.ouv : cs.ouvB, pname());
  C.phase = 'interro';
  const after = () => { C.busy = false; C.tab = 'interro'; drawDesk(); tip('interro', 'Commence large, puis resserre avec des questions fermées. Les réponses importantes, je te demanderai comment tu les écris dans l\'observation : c\'est là qu\'on traduit le patient en sémiologie.'); };
  if (cs.motifNote) { C.busy = true; drawDesk(); setTimeout(() => openNote('motif', cs.motifNote, 'motif', a.good ? cs.ouv : cs.ouvB, null, after), 650); }
  else { addObs('motif', cs.motif); after(); }
}

/* ---------- Interrogatoire ---------- */
function panelInterro(P) {
  const cs = C.cs;
  let h = `<div class="timeline">${ico('sablier')}<span><b>${C.tI}</b> min d'interrogatoire</span>${C.trust === 0 ? '<em class="mefi">Patient méfiant</em>' : ''}</div>`;
  Object.keys(SECTIONS).forEach((sec) => {
    if (sec === 'comm') {
      h += `<div class="qsec"><h4>${SECTIONS.comm}</h4>` + COMM.map((c) => `<button class="qcard comm" data-c="${c.id}" ${C.tI <= 0 ? 'disabled' : ''}>${esc(c.t)}</button>`).join('') + `</div>`;
      return;
    }
    const idx = C.ordQ[sec]; if (!idx.length) return;
    h += `<div class="qsec"><h4>${SECTIONS[sec]}</h4>` + idx.map((i) => {
      const q = cs.Q[i], a = C.asked[i];
      let st = '', sub = '';
      if (a) {
        st = a.low ? 'low' : q.inutile ? 'useless' : 'done';
        const ans = a.text || '';
        sub = `<span class="qans">${esc(ans.length > 110 ? ans.slice(0, 108) + '…' : ans)}</span>`;
        if (a.low) sub += `<span class="qhint">Réponse évasive : regagne sa confiance, puis redemande.</span>`;
      }
      const dis = (a && !a.low) || C.tI <= 0 ? 'disabled' : '';
      return `<button class="qcard ${st}" data-q="${i}" ${dis}>${esc(q.q)}${sub}</button>`;
    }).join('') + `</div>`;
  });
  P.innerHTML = h;
  bind('[data-q]', (b) => askQ(+b.dataset.q));
  bind('[data-c]', (b) => doComm(b.dataset.c));
}
function spend(kind) {
  if (kind === 'I') { if (C.tI <= 0) { toast('Plus de temps pour l\'interrogatoire.', 'ko'); return false; } C.tI--; }
  else { if (C.tE <= 0) { toast('Plus de temps pour l\'examen.', 'ko'); return false; } C.tE--; }
  C.actions++; Sfx.play('tick');
  return true;
}
function askQ(i) {
  const cs = C.cs, q = cs.Q[i];
  if (C.busy || (C.asked[i] && !C.asked[i].low)) return;
  if (!spend('I')) return;
  let text;
  if (q.revele) {
    text = cs.inq ? cs.inq.r : '…';
    C.inqFound = true; C.asked[i] = { text };
    addObs('att', 'Inquiétude exprimée : ' + text.replace(/^\(.*?\)\s*/, ''));
    toast('Tu as découvert ce qui l\'inquiète.', 'ok');
  } else if (C.trust === 0 && q.rb) {
    text = q.rb; C.asked[i] = { text, low: true };
  } else {
    text = q.r; C.asked[i] = { text };
  }
  say(text, pname());
  if (q.inutile) { patronNote('Question inutile : du temps perdu.'); }
  const low = C.asked[i].low;
  if (!low && !q.revele) {
    if (q.note) { C.busy = true; setTimeout(() => openNote('q' + i, q.note, q.sec, text, null, () => { C.busy = false; drawDesk(); }), 700); }
    else if (q.obs) addObs(q.sec, q.obs);
  }
  drawDesk();
  if (C.tI === 0) toast('Temps d\'interrogatoire écoulé.', 'patron');
}
function doComm(id) {
  if (C.busy || !spend('I')) return;
  const c = COMM.find((x) => x.id === id), cs = C.cs;
  if (id === 'silence' && cs.inq && !C.inqFound) {
    C.inqFound = true;
    say(cs.inq.r, pname());
    addObs('att', 'Inquiétude exprimée : ' + cs.inq.r.replace(/^\(.*?\)\s*/, ''));
    toast('Le silence a libéré la parole.', 'ok');
  } else if (C.trust === 0) {
    C.trust = 1;
    say(id === 'silence' ? '(Il souffle, puis se détend.) Pardon… allez-y, je vous écoute.' : id === 'empathie' ? 'Merci… Ça fait du bien qu\'on m\'écoute.' : 'Oui… c\'est exactement ça.', pname());
    toast(c.e + ' Il te fait de nouveau confiance.', 'ok');
  } else {
    say(id === 'silence' ? '(Il reprend son souffle.) Je crois que je vous ai tout dit.' : id === 'empathie' ? 'Merci, docteur.' : 'Oui, c\'est bien ça.', pname());
    toast(c.e, '');
  }
  drawDesk();
}

/* ---------- Examen ---------- */
function panelExam(P) {
  const cs = C.cs;
  let h = `<div class="timeline">${ico('sablier')}<span><b>${C.tE}</b> min d'examen</span></div>`;
  h += `<div class="prep"><button class="prepbtn ${C.prep.sha ? 'on' : ''}" data-p="sha">${C.prep.sha ? ico('check') : ''}Friction hydro-alcoolique</button><button class="prepbtn ${C.prep.cons ? 'on' : ''}" data-p="cons">${C.prep.cons ? ico('check') : ''}Expliquer et demander le consentement</button></div>`;
  Object.keys(EXAM_CATS).forEach((cat) => {
    const idx = C.ordE[cat]; if (!idx.length) return;
    h += `<div class="qsec"><h4>${ico(EXAM_CATS[cat].i)}${EXAM_CATS[cat].t}</h4>` + idx.map((i) => {
      const e = cs.E[i], d = C.examd[i];
      const st = d ? (e.inutile ? 'useless' : 'done') : '';
      const sub = d ? `<span class="qans">${esc(e.r)}</span>` : (e.type && e.type !== 'img' ? '<span class="qhint">Geste interactif</span>' : '');
      return `<button class="qcard ex ${st}" data-e="${i}" ${d || C.tE <= 0 ? 'disabled' : ''}>${esc(e.t)}${sub}</button>`;
    }).join('') + `</div>`;
  });
  P.innerHTML = h;
  bind('[data-p]', (b) => {
    const k = b.dataset.p; if (C.prep[k]) return;
    C.prep[k] = true; Sfx.play(k === 'sha' ? 'paper' : 'ok');
    if (k === 'cons') say(`« ${C.cs.pat.civ}, je vais vous examiner : je vais vous expliquer chaque geste. Vous êtes d'accord ? » — « Oui, allez-y. »`, pname());
    drawDesk();
  });
  bind('[data-e]', (b) => doExam(+b.dataset.e));
}
function doExam(i) {
  const cs = C.cs, e = cs.E[i];
  if (C.busy || C.examd[i] || C.tE <= 0) return;
  if (!C.examine) {
    C.examine = true; C.prepAvant = { ...C.prep };
    if (!C.prep.sha || !C.prep.cons) patronNote('Hygiène des mains et consentement AVANT de toucher le patient. ++++');
  }
  if (e.apres) {
    const j = cs.E.findIndex((x) => x.id === e.apres);
    if (j >= 0 && !C.examd[j]) { C.ordreKo = true; patronNote('On ausculte l\'abdomen AVANT de le palper.'); }
  }
  if (!spend('E')) return;
  if (e.inutile) patronNote('Geste inutile ici.');
  C.busy = true;
  const done = (score, noted) => {
    C.examd[i] = { score: score == null ? 1 : score };
    const fin = () => { C.busy = false; drawDesk(); if (C.tE === 0) toast('Temps d\'examen écoulé : conclus.', 'patron'); };
    if (e.note) openNote('e' + i, e.note, 'exam', e.r, e.obs || e.r, fin);
    else { if (!noted) addObs('exam', e.obs || e.r); fin(); }
  };
  switch (e.type) {
    case 'check': return mgCheck(e, done);
    case 'tri': return mgTri(e, done);
    case 'grid': return mgGrid(e, done);
    case 'zones': return e.diag === 'abdomen' ? mgAbdo(e, i, done) : mgThorax(e, done);
    case 'pick': return mgPick(e, done);
    case 'vitro': return mgVitro(e, done);
    default:
      say(e.r, 'Examen');
      if (e.img || e.type === 'img') {
        const m = modal(`<div class="mtitle">${esc(e.t)}</div><div class="figbox">${imgFor(e.img)}</div><p class="finding">${esc(e.r)}</p><div class="mrow"><button class="btn" data-a="ok">Noter</button></div>`, { cls: 'wide' });
        m.querySelector('[data-a=ok]').onclick = () => { m.close(); done(1); };
      } else done(1);
  }
}
function dessinFor(k, side) {
  if (/^frottis-/.test(k)) return FROTTIS.includes(k.slice(8)) ? frottisSVG(k.slice(8)) : '';
  switch (k) {
    case 'petechies': return petechiesSVG();
    case 'purpura': return purpuraSVG(false);
    case 'zona': return zonaSVG(side || 'D');
    case 'lyell': return lyellSVG();
    case 'tympan-chol': return tympanSVG('chol');
    case 'tympan-norm': return tympanSVG('normal');
    default: return '';
  }
}
/* La vraie image si on l'a (photos.js), sinon le dessin à l'encre */
function imgFor(k, side) { return figureHTML(k, dessinFor(k, side)); }

/* ---------- La note sémiologique (« comment tu l'écris ? ») ---------- */
function openNote(key, note, sec, context, examLine, after) {
  const [prompt, opts, expl, tag] = note;
  const order = shuffle(opts.map((t, k) => ({ t, k })));
  const m = modal(`<div class="mtitle">${ico('note')} Le Patron lit par-dessus ton épaule</div>
    ${context ? `<blockquote class="ctx">${esc(context)}</blockquote>` : ''}
    <p class="mq">${esc(prompt)} ${tagChip(tag)}</p>
    <div class="choices">${order.map((o) => `<button class="choice" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>
    <div class="fb" hidden></div>`, { cls: 'note' });
  bind('.choice', (b) => {
    if (m.dataset.done) return; m.dataset.done = 1;
    const k = +b.dataset.k, ok = k === 0;
    C.notes[key] = ok;
    $$('.choice', m).forEach((x) => { x.disabled = true; if (+x.dataset.k === 0) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    Sfx.play(ok ? 'ok' : 'ko'); if (!ok) buzz(30);
    const line = ok ? { t: opts[0] } : { t: opts[0], wrong: opts[k] };
    if (sec === 'exam') addObs('exam', { t: examLine + ' → ' + opts[0], wrong: ok ? null : opts[k] });
    else addObs(sec, line);
    const fb = $('.fb', m);
    fb.hidden = false;
    fb.innerHTML = `<p class="${ok ? 'okt' : 'kot'}">${ok ? 'Bien noté.' : 'Pas tout à fait.'}</p><p>${esc(expl)}</p><div class="mrow"><button class="btn" data-a="ok">Noter dans l'observation</button></div>`;
    fb.querySelector('[data-a=ok]').onclick = () => { m.close(); if (after) after(); };
  }, 'click', m);
}
function addObs(sec, line) {
  if (!C) return;
  const l = typeof line === 'string' ? { t: line } : line;
  (C.obs[sec] || C.obs.hdm).push(l);
}

/* ---------- Mini-jeux d'examen ---------- */
function mgFrame(e, body) {
  return modal(`<div class="mtitle">${esc(e.t)} ${tagChip(e.tag)}</div><p class="mq">${esc(e.prompt || '')}</p>${body}<div class="fb" hidden></div>`, { cls: 'wide mg' });
}
function mgEnd(m, ok, txt, done, score) {
  const fb = $('.fb', m); fb.hidden = false;
  fb.innerHTML = `<p class="${ok ? 'okt' : 'kot'}">${ok ? 'Bien.' : 'À revoir.'}</p>${txt ? `<p>${esc(txt)}</p>` : ''}<div class="mrow"><button class="btn" data-a="ok">Continuer</button></div>`;
  Sfx.play(ok ? 'ok' : 'ko');
  fb.querySelector('[data-a=ok]').onclick = () => { m.close(); done(score); };
  fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function mgCheck(e, done) {
  const order = shuffle(e.opts.map((o, k) => ({ t: o[0], ok: !!o[1], k })));
  const m = mgFrame(e, `${e.img ? `<div class="figbox">${imgFor(e.img)}</div>` : ''}<div class="chips">${order.map((o) => `<button class="chip" data-k="${o.k}" aria-pressed="false">${esc(o.t)}</button>`).join('')}</div><div class="mrow"><button class="btn" data-a="val">Valider</button></div>`);
  bind('.chip', (b) => { if (m.dataset.done) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); Sfx.play('tick'); }, 'click', m);
  m.querySelector('[data-a=val]').onclick = (ev) => {
    if (m.dataset.done) return; m.dataset.done = 1; ev.target.remove();
    let tp = 0, fp = 0; const tot = e.opts.filter((o) => o[1]).length;
    $$('.chip', m).forEach((b) => {
      const o = e.opts[+b.dataset.k], on = b.classList.contains('on');
      b.disabled = true;
      if (o[1]) { b.classList.add(on ? 'right' : 'missed'); if (on) tp++; } else if (on) { b.classList.add('wrong'); fp++; }
    });
    const sc = Math.max(0, (tp - fp) / tot);
    mgEnd(m, sc >= 0.8, (e.e || '') + (sc < 1 ? ' (en pointillés : ce que tu as oublié)' : ''), done, sc);
  };
}
function mgTri(e, done) {
  const items = shuffle(e.items.map((it, k) => ({ t: it[0], c: it[1], k })));
  const m = mgFrame(e, `<div class="tri">${items.map((it) => `<div class="trirow" data-k="${it.k}"><span>${esc(it.t)}</span><div>${e.cats.map((c, ci) => `<button class="chip sm" data-ci="${ci}">${esc(c)}</button>`).join('')}</div></div>`).join('')}</div><div class="mrow"><button class="btn" data-a="val">Valider</button></div>`);
  bind('.trirow .chip', (b) => { if (m.dataset.done) return; $$('.chip', b.parentNode).forEach((x) => x.classList.remove('on')); b.classList.add('on'); Sfx.play('tick'); }, 'click', m);
  m.querySelector('[data-a=val]').onclick = (ev) => {
    const rows = $$('.trirow', m);
    if (rows.some((r) => !$('.chip.on', r))) { toast('Range tous les signes.', 'ko'); return; }
    if (m.dataset.done) return; m.dataset.done = 1; ev.target.remove();
    let ok = 0;
    rows.forEach((r) => { const it = e.items[+r.dataset.k], ch = $('.chip.on', r); const good = +ch.dataset.ci === it[1]; if (good) ok++; ch.classList.add(good ? 'right' : 'wrong'); if (!good) $$('.chip', r)[it[1]].classList.add('missed'); $$('.chip', r).forEach((x) => (x.disabled = true)); });
    const sc = ok / rows.length;
    mgEnd(m, sc >= 0.8, e.e, done, sc);
  };
}
function mgGrid(e, done) {
  const m = mgFrame(e, `<div class="grid">${e.rows.map((r, ri) => `<div class="grow" data-r="${ri}"><b>${esc(r[0])}</b><div class="chips">${r[1].map((o, oi) => `<button class="chip sm" data-o="${oi}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div><div class="mrow"><button class="btn" data-a="val">Valider</button></div>`);
  bind('.grow .chip', (b) => { if (m.dataset.done) return; $$('.chip', b.parentNode).forEach((x) => x.classList.remove('on')); b.classList.add('on'); Sfx.play('tick'); }, 'click', m);
  m.querySelector('[data-a=val]').onclick = (ev) => {
    const rows = $$('.grow', m);
    if (rows.some((r) => !$('.chip.on', r))) { toast('Complète chaque ligne.', 'ko'); return; }
    if (m.dataset.done) return; m.dataset.done = 1; ev.target.remove();
    let ok = 0;
    rows.forEach((r) => { const row = e.rows[+r.dataset.r], ch = $('.chip.on', r); const good = +ch.dataset.o === row[2]; if (good) ok++; ch.classList.add(good ? 'right' : 'wrong'); if (!good) $$('.chip', r)[row[2]].classList.add('missed'); $$('.chip', r).forEach((x) => (x.disabled = true)); });
    const sc = ok / rows.length;
    mgEnd(m, sc === 1, `${e.r || ''} ${e.e || ''}`.trim(), done, sc);
  };
}
function mgThorax(e, done) {
  const st = {};
  const m = mgFrame(e, `<div class="figbox tap" id="fig">${thoraxSVG(st)}</div><p class="finding" id="find">Touche un point du thorax.</p>`);
  let answered = false;
  const wire = () => bind('#fig .zone', (z) => {
    const id = z.dataset.z, Z = THORAX_ZONES.find((x) => x.id === id);
    Sfx.play('tick');
    if (!answered) {
      answered = true;
      const ok = id === e.target;
      st[id] = ok ? 'ok' : 'ko'; if (!ok) st[e.target] = 'ok';
      $('#fig', m).innerHTML = thoraxSVG(st); wire();
      const T = THORAX_ZONES.find((x) => x.id === e.target);
      $('#find', m).innerHTML = (ok ? `<b>${esc(T.label)}.</b> ` : `<b>Non : là, c'est ${esc(Z.label.toLowerCase())}.</b> Le bon point : ${esc(T.label.toLowerCase())}. `) + esc(e.res[e.target]) + '<br><small>Tu peux écouter les autres points avant de continuer.</small>';
      mgEnd(m, ok, '', done, ok ? 1 : 0);
    } else {
      st[id] = st[id] || 'vu'; $('#fig', m).innerHTML = thoraxSVG(st); wire();
      $('#find', m).innerHTML = `<b>${esc(Z.label)}</b> : ${esc(e.res[id] || 'Rien de particulier.')}`;
    }
  }, 'click', m);
  wire();
}
function mgAbdo(e, i, done) {
  const st = {}; const order = [];
  const m = mgFrame(e, `<div class="figbox tap" id="fig">${abdomenSVG(st)}</div><p class="finding" id="find">Touche un quadrant pour le palper.</p><div class="mrow"><button class="btn" data-a="fin" disabled>Terminer la palpation</button></div>`);
  const wire = () => bind('#fig .zone', (z) => {
    const id = z.dataset.z; if (order.includes(id)) return;
    order.push(id); Sfx.play('tick');
    if (order.length === 1 && id === e.painful) patronNote('On commence par la zone la MOINS douloureuse !');
    st[id] = id === e.painful ? 'dl' : 'vu';
    $('#fig', m).innerHTML = abdomenSVG(st); wire();
    const Z = ABDO_ZONES.find((x) => x.id === id);
    $('#find', m).innerHTML = `<b>Palpation n° ${order.length}</b> : ${esc((e.res && e.res[id]) || e.def || 'Souple, indolore.')}`;
    if (order.includes(e.painful)) $('[data-a=fin]', m).disabled = false;
    void Z;
  }, 'click', m);
  wire();
  $('[data-a=fin]', m).onclick = () => {
    const firstOk = order[0] !== e.painful;
    const sc = firstOk ? 1 : 0.4;
    m.close();
    const P = ABDO_ZONES.find((x) => x.id === e.painful);
    const others = shuffle(ABDO_ZONES.filter((x) => x.id !== e.painful)).slice(0, 2).map((x) => x.nom);
    const note = [`La zone douloureuse, c'est…`, [P.nom, ...others], 'Les 9 quadrants sont à savoir par cœur (et la droite du patient, c\'est ta gauche).', '+++'];
    C.examd[i] = { score: sc };
    openNote('z' + i, note, 'exam', e.r, e.obs || e.r, () => { done(sc, true); });
  };
}
function mgPick(e, done) {
  const m = mgFrame(e, `<div class="figbox tap" id="fig">${naevusSet(e.seed, e.odd, e.n)}</div>`);
  bind('#fig .zone', (z) => {
    if (m.dataset.done) return; m.dataset.done = 1;
    const k = +z.dataset.z, ok = k === e.odd;
    $('#fig', m).innerHTML = naevusSet(e.seed, e.odd, e.n, k, true);
    mgEnd(m, ok, (ok ? '' : 'Le vilain petit canard était celui entouré en vert. ') + (e.e || ''), done, ok ? 1 : 0);
  }, 'click', m);
}
function mgVitro(e, done) {
  const fade = !!e.fade;
  const spot = fade ? `<svg class="diag" viewBox="0 0 300 200"><rect width="300" height="200" fill="${SKINS[0]}"/><ellipse class="vspot" cx="150" cy="100" rx="70" ry="44" fill="#d2584c" opacity=".7"/></svg>` : `<div class="vfig">${purpuraSVG(false)}</div>`;
  const m = mgFrame(e, `<div class="figbox vitro" id="fig">${spot}<div class="lame"></div></div><div class="mrow"><button class="btn" data-a="press">Appuyer la lame de verre</button></div>`);
  $('[data-a=press]', m).onclick = (ev) => {
    ev.target.remove();
    const f = $('#fig', m); f.classList.add('press'); Sfx.play('tick');
    setTimeout(() => {
      if (fade) f.classList.add('fade');
      $('.fb', m).hidden = false;
      $('.fb', m).innerHTML = `<p class="finding">${esc(e.r)}</p><div class="mrow"><button class="btn" data-a="ok">Interpréter</button></div>`;
      $('.fb [data-a=ok]', m).onclick = () => { m.close(); done(1); };
    }, 900);
  };
}

/* ---------- Recours, urgence, menu ---------- */
function recours() {
  if (C.busy || C.recours || C.phase === 'concl') return;
  confirmBox('Appeler le Patron ? (stratégie de recours : une fois par patient, ça te coûte des points)', 'Appeler', 'Non', () => {
    C.recours = true; Sfx.play('bell');
    const m = modal(`<div class="memo inmodal phone"><div class="memo-head">${ico('tel')} Le Patron décroche</div><p>« ${esc(C.cs.ind)} »</p><p class="sign">*clic*</p></div><div class="mrow"><button class="btn" data-a="ok">Raccrocher</button></div>`, { cls: 'memo-modal' });
    m.querySelector('[data-a=ok]').onclick = () => m.close();
    drawDesk();
  });
}
function urgence() {
  if (C.busy) return;
  if (C.phase === 'concl' || C.phase === 'accueil') { if (C.phase === 'accueil') toast('Accueille d\'abord le patient.', 'ko'); return; }
  confirmBox('Déclencher l\'URGENCE ? Tu arrêtes l\'interrogatoire et l\'examen et tu passes directement à la conclusion.', 'Urgence !', 'Annuler', () => { Sfx.play('alarm'); buzz(60); goConcl(true); });
}
function consultMenu() {
  const m = modal(`<div class="mtitle">Pause</div><div class="mcol">
    <button class="btn" data-a="back">Reprendre la consultation</button>
    <button class="btn ghost" data-a="son">${S().reglages.son ? 'Couper le son' : 'Activer le son'}</button>
    <button class="btn ghost danger" data-a="quit">Abandonner la garde</button></div>`, { dismiss: true, cls: 'small' });
  m.querySelector('[data-a=back]').onclick = () => m.close();
  m.querySelector('[data-a=son]').onclick = () => { S().reglages.son = !S().reglages.son; Save.write(); m.close(); };
  m.querySelector('[data-a=quit]').onclick = () => { m.close(); confirmBox('Abandonner ? Ce patient ne sera pas noté.', 'Abandonner', 'Rester', () => { C = null; G = null; screenTitle(); }); };
}

/* ---------- Conclusion ---------- */
function goConcl(byUrg) {
  if (byUrg) C.urgPress = C.actions; else C.urgAt = C.actions;
  C.phase = 'concl'; C.tab = 'concl';
  if (C.cs.tuto) tip('concl', 'Regroupe tes signes, nomme ce que tu vois, décide. Sans conclusion, c\'est comme si tu n\'avais rien fait.');
  say(byUrg ? '(Tu déclenches l\'urgence.)' : '(Tu relis ton observation.)', '');
  drawDesk();
}
function panelConcl(P) {
  const st = C.steps[C.stepIdx];
  if (!st) { P.innerHTML = ''; return; }
  if (C.stepDone && C.stepSnap) { P.innerHTML = C.stepSnap; bind('[data-a=next]', nextStep, 'click', P); return; }
  if (C.stepDone && st.k !== 'inq') { P.innerHTML = `<div class="stepcard"><p class="fine">Réponse enregistrée.</p><div class="mrow"><button class="btn" data-a="next">Suivant →</button></div></div>`; bind('[data-a=next]', nextStep, 'click', P); return; }
  const cs = C.cs, n = `${C.stepIdx + 1}/${C.steps.length}`;
  let h = `<div class="stephead">Conclusion · ${n}</div>`;
  if (st.k === 'inq') {
    if (!C.inqFound) {
      h += `<div class="stepcard"><p class="mq">Ce qui inquiétait vraiment ${esc(pname())}…</p><blockquote class="ctx">${esc(cs.inq.r)}</blockquote><p class="kot">Tu ne l'as pas découvert : pas de question sur ses attentes, pas de silence pour le laisser parler.</p><p>${esc(cs.inq.e)}</p>
        <div class="mrow"><button class="btn" data-a="next">Suivant →</button></div></div>`;
      P.innerHTML = h;
      if (!C.stepDone) { C.stepRes.push({ k: 'inq', pts: 6, score: 0 }); C.stepDone = true; }
      bind('[data-a=next]', nextStep);
      return;
    }
    return stepChoice(P, h, { q: cs.inq.q, o: cs.inq.o, e: cs.inq.e, k: 'inq', pts: 6 }, true);
  }
  if (st.k === 'choice') return stepChoice(P, h, st);
  if (st.k === 'multi') return stepMulti(P, h, st);
  if (st.k === 'grid') return stepGrid(P, h, st);
  if (st.k === 'stamp') return stepStamp(P, h, st);
}
function stepChoice(P, h, st, isInq) {
  const order = shuffle(st.o.map((t, k) => ({ t, k })), seeded(hashStr(C.cs.id + C.stepIdx)));
  h += `<div class="stepcard"><p class="mq">${esc(st.q)} ${tagChip(st.tag)}</p>${isInq ? `<blockquote class="ctx">${esc(C.cs.inq.r)}</blockquote>` : ''}<div class="choices">${order.map((o) => `<button class="choice" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div class="fb" hidden></div></div>`;
  P.innerHTML = h;
  bind('.choice', (b) => {
    if (C.stepDone) return; C.stepDone = true;
    const ok = +b.dataset.k === 0;
    $$('.choice', P).forEach((x) => { x.disabled = true; if (+x.dataset.k === 0) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    C.stepRes.push({ k: isInq ? 'inq' : 'choice', pts: st.pts || 10, score: ok ? 1 : 0, crit: st.crit });
    if (!isInq) addObs('concl', ok ? st.o[0] : { t: st.o[0], wrong: st.o[+b.dataset.k] });
    stepFb(P, ok, st.e);
  });
}
function stepMulti(P, h, st) {
  const order = shuffle(st.o.map((t, k) => ({ t, k })), seeded(hashStr(C.cs.id + C.stepIdx)));
  h += `<div class="stepcard"><p class="mq">${esc(st.q)} ${tagChip(st.tag)} <small>(plusieurs réponses possibles)</small></p><div class="chips col">${order.map((o) => `<button class="chip" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div class="mrow"><button class="btn" data-a="val">Valider</button></div><div class="fb" hidden></div></div>`;
  P.innerHTML = h;
  bind('.chip', (b) => { if (C.stepDone) return; b.classList.toggle('on'); Sfx.play('tick'); });
  bind('[data-a=val]', (btn) => {
    if (C.stepDone) return; C.stepDone = true; btn.remove();
    let tp = 0, fp = 0;
    $$('.chip', P).forEach((b) => { const k = +b.dataset.k, on = b.classList.contains('on'), good = st.c.includes(k); b.disabled = true; if (good) { b.classList.add(on ? 'right' : 'missed'); if (on) tp++; } else if (on) { b.classList.add('wrong'); fp++; } });
    const sc = Math.max(0, (tp - fp) / st.c.length);
    C.stepRes.push({ k: 'multi', pts: st.pts || 10, score: sc, crit: st.crit });
    st.c.forEach((k) => addObs('concl', st.o[k]));
    stepFb(P, sc >= 0.75, st.e);
  });
}
function stepGrid(P, h, st) {
  h += `<div class="stepcard"><p class="mq">${esc(st.q)} ${tagChip(st.tag)}</p><div class="grid">${st.rows.map((r, ri) => `<div class="grow" data-r="${ri}"><b>${esc(r[0])}</b><div class="chips">${r[1].map((o, oi) => `<button class="chip sm" data-o="${oi}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div><div class="mrow"><button class="btn" data-a="val">Valider</button></div><div class="fb" hidden></div></div>`;
  P.innerHTML = h;
  bind('.grow .chip', (b) => { if (C.stepDone) return; $$('.chip', b.parentNode).forEach((x) => x.classList.remove('on')); b.classList.add('on'); Sfx.play('tick'); });
  bind('[data-a=val]', (btn) => {
    const rows = $$('.grow', P);
    if (rows.some((r) => !$('.chip.on', r))) { toast('Complète chaque ligne.', 'ko'); return; }
    if (C.stepDone) return; C.stepDone = true; btn.remove();
    let ok = 0;
    rows.forEach((r) => { const row = st.rows[+r.dataset.r], ch = $('.chip.on', r); const good = +ch.dataset.o === row[2]; if (good) ok++; ch.classList.add(good ? 'right' : 'wrong'); if (!good) $$('.chip', r)[row[2]].classList.add('missed'); $$('.chip', r).forEach((x) => (x.disabled = true)); });
    const sc = ok / rows.length;
    C.stepRes.push({ k: 'grid', pts: st.pts || 10, score: sc, crit: st.crit });
    addObs('concl', st.rows.map((r) => `${r[0].replace(/^. · /, '')} : ${r[1][r[2]].toLowerCase()}`).join(' ; '));
    stepFb(P, sc >= 0.8, st.e);
  });
}
function stepStamp(P, h, st) {
  const order = shuffle(st.o.map((o, k) => ({ o, k })), seeded(hashStr(C.cs.id + 'st' + C.stepIdx)));
  h += `<div class="stepcard"><p class="mq">${esc(st.q)}</p>
    <div class="dossier"><div class="dos-head"><b>${esc(C.cs.pat.nom)}</b><span>${C.cs.pat.age} ans · ${esc(C.cs.motif)}</span></div>
      <div class="dos-lines"><i></i><i></i><i></i><i></i></div><div class="inkzone" id="ink"></div></div>
    <div class="stamprack">${order.map(({ o, k }) => `<button class="stampbtn" data-k="${k}">${stampHTML(o[0], o[2])}</button>`).join('')}</div><div class="fb" hidden></div></div>`;
  P.innerHTML = h;
  bind('.stampbtn', (b) => {
    if (C.stepDone) return; C.stepDone = true;
    const k = +b.dataset.k, o = st.o[k];
    $('.dossier', P).scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(() => { const ink = $('#ink'); if (ink) ink.innerHTML = `<div class="inked">${stampHTML(o[0], o[2])}</div>`; Sfx.play('stamp'); buzz(25); }, 260);
    $$('.stampbtn', P).forEach((x) => { x.disabled = true; if (st.o[+x.dataset.k][1] === 1) x.classList.add('right'); });
    if (o[1] < 1) b.classList.add('wrong');
    C.stepRes.push({ k: 'stamp', pts: st.pts || 15, score: o[1], crit: st.crit });
    const best = st.o.find((x) => x[1] === 1);
    addObs('concl', o[1] === 1 ? 'Décision : ' + o[0] : { t: 'Décision : ' + best[0], wrong: o[0] });
    setTimeout(() => stepFb(P, o[1] === 1, (o[1] > 0 && o[1] < 1 ? 'Pas faux, mais pas le meilleur choix. ' : '') + st.e), 1100);
  });
}
function stepFb(P, ok, txt) {
  if (!C || C.tab !== 'concl') return;
  Sfx.play(ok ? 'ok' : 'ko');
  const fb = $('.fb', P); if (!fb) return;
  fb.hidden = false;
  const last = C.stepIdx >= C.steps.length - 1;
  fb.innerHTML = `<p class="${ok ? 'okt' : 'kot'}">${ok ? 'Juste.' : 'Non.'}</p><p>${esc(txt || '')}</p><div class="mrow"><button class="btn" data-a="next">${last ? 'Signer l\'observation' : 'Suivant →'}</button></div>`;
  $$('button:not([data-a=next])', P).forEach((b) => { b.disabled = true; });
  C.stepSnap = P.innerHTML;
  fb.querySelector('[data-a=next]').onclick = nextStep;
  setTimeout(() => fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 50);
}
function nextStep() {
  if (!C || C.phase !== 'concl') return;
  C.stepIdx++; C.stepDone = false; C.stepSnap = null;
  if (C.stepIdx >= C.steps.length) return finishCase();
  Sfx.play('paper'); drawDesk();
}

/* ---------- Observation ---------- */
function panelObs(P) {
  const o = C.obs;
  const L = (arr) => arr.length ? arr.map((l) => `<li>${l.wrong ? `<s>${esc(l.wrong)}</s> ` : ''}<span class="${l.wrong ? 'redink' : ''}">${esc(l.t)}</span></li>`).join('') : '<li class="empty">—</li>';
  P.innerHTML = `<div class="obsheet"><div class="obs-head">Observation médicale<span>${esc(C.cs.pat.nom)}, ${C.cs.pat.age} ans</span></div>
    <h5>Motif</h5><ul>${L(o.motif)}</ul>
    <h5>Antécédents</h5><ul>${L(o.atcd)}</ul><h5>Traitements</h5><ul>${L(o.ttt)}</ul><h5>Mode de vie</h5><ul>${L(o.vie)}</ul>
    <h5>Histoire de la maladie</h5><ul>${L(o.hdm)}</ul><h5>Attentes et inquiétudes</h5><ul>${L(o.att)}</ul>
    <h5>Examen physique</h5><ul>${L(o.exam)}</ul><h5>Conclusion</h5><ul>${L(o.concl)}</ul></div>`;
}

/* ---------- Score ---------- */
function computeScore() {
  const cs = C.cs;
  const cat = { rel: [0, 0], int: [0, 0], exa: [0, 0], rai: [0, 0] };
  const add = (k, p, m) => { cat[k][0] += p; cat[k][1] += m; };
  add('rel', C.accueil ? 10 : 0, 10);
  if (C.examine) add('rel', (C.prepAvant.sha ? 5 : 0) + (C.prepAvant.cons ? 5 : 0), 10);
  if (cs.inq) add('rel', C.inqFound ? 4 : 0, 4);
  let notesOk = 0, notesTot = 0;
  const countNote = (key) => { notesTot++; if (C.notes[key]) notesOk++; };
  if (cs.motifNote) { add('int', C.notes.motif ? 4 : 0, 4); countNote('motif'); }
  const missQ = [], missE = [];
  cs.Q.forEach((q, i) => {
    const a = C.asked[i], got = a && !a.low;
    if (q.key && !q.revele) { add('int', got ? 5 : 0, 5); if (!got) missQ.push(q.q); }
    if (q.note && (q.key || got)) { add('int', C.notes['q' + i] ? 4 : 0, 4); if (got) countNote('q' + i); }
  });
  cs.E.forEach((e, i) => {
    const d = C.examd[i];
    if (e.key) {
      add('exa', d ? 5 : 0, 5); if (!d) missE.push(e.t);
      if (e.type && e.type !== 'img') add('exa', d ? Math.round(5 * d.score) : 0, 5);
      if (e.type === 'zones' && e.mode === 'explore') add('exa', C.notes['z' + i] ? 3 : 0, 3);
    }
    if (e.note && (e.key || d)) { add('exa', C.notes['e' + i] ? 4 : 0, 4); if (d) countNote('e' + i); }
  });
  const uq = cs.Q.filter((q, i) => q.inutile && C.asked[i]).length;
  const ue = cs.E.filter((e, i) => e.inutile && C.examd[i]).length;
  cat.int[0] = Math.max(0, cat.int[0] - 3 * uq);
  cat.exa[0] = Math.max(0, cat.exa[0] - 3 * ue - (C.ordreKo ? 3 : 0));
  C.stepRes.forEach((r) => add(r.k === 'inq' ? 'rel' : 'rai', r.pts * r.score, r.pts));
  let urgMsg = '';
  if (cs.urg) {
    const at = C.urgPress != null ? C.urgPress : C.urgAt;
    const late = at > cs.urg.seuil;
    add('rai', late ? 0 : 10, 10);
    urgMsg = late ? `Urgence reconnue trop tard : ${at} actions avant de conclure (le Patron en tolérait ${cs.urg.seuil}).` : `Urgence prise en charge à temps (${at} actions).`;
    S().stats.urgTot++; if (!late) S().stats.urgOk++;
  } else if (C.urgPress != null) {
    cat.rai[0] = Math.max(0, cat.rai[0] - 10);
    urgMsg = 'Fausse alerte : ce patient n\'était pas une urgence vitale (−10).';
  }
  if (C.recours) cat.rai[0] = Math.max(0, cat.rai[0] - 5);
  const P = Object.values(cat).reduce((a, c) => a + c[0], 0), M = Object.values(cat).reduce((a, c) => a + c[1], 0);
  const pct = Math.round((100 * P) / Math.max(1, M));
  let grade = gradeOf(pct);
  const critFail = C.stepRes.some((r) => r.crit && r.score < 0.5);
  let cap = '';
  if (critFail && GRADES.indexOf(grade) < 2) { grade = 'C'; cap = 'Décision clé ratée : note plafonnée à C.'; }
  return { cat, pct, grade, critFail, cap, missQ, missE, uq, ue, urgMsg, notesOk, notesTot };
}

function finishCase() {
  const cs = C.cs, R = computeScore();
  const prev = S().cas[cs.id];
  S().cas[cs.id] = { best: bestGrade(prev && prev.best, R.grade), n: ((prev && prev.n) || 0) + 1, last: R.pct };
  S().fiches[cs.id] = true;
  const st = S().stats;
  st.patients++; st.sommeNotes += R.pct; st.notesOk += R.notesOk; st.notesTot += R.notesTot;
  if (C.examine) { st.consTot++; if (C.prepAvant.sha && C.prepAvant.cons) st.consOk++; }
  if (cs.tuto) S().tuto = true;
  S().xp += R.pct;
  Save.write();
  const res = { id: cs.id, pct: R.pct, grade: R.grade, prepOk: C.prepAvant.sha && C.prepAvant.cons, examine: C.examine, inutiles: R.uq + R.ue, notesOk: R.notesOk, notesTot: R.notesTot, recours: C.recours, critFail: R.critFail };
  if (G) G.results.push(res);
  screenDebrief(R);
}

/* ================= DÉBRIEF ================= */
function screenDebrief(R) {
  const cs = C.cs, sv = SERV[cs.s];
  const bars = [['Relation', R.cat.rel], ['Interrogatoire', R.cat.int], ['Examen', R.cat.exa], ['Raisonnement', R.cat.rai]].map(([t, [p, m]]) => {
    const v = m ? Math.round((100 * p) / m) : 100;
    return `<div class="bar"><span>${t}</span><div class="track"><i style="width:${v}%"></i></div><b>${v} %</b></div>`;
  }).join('');
  const notes = [];
  if (!C.accueil) notes.push('Accueil raté : saluer, se présenter, vouvoyer, question ouverte.');
  if (C.examine && !(C.prepAvant.sha && C.prepAvant.cons)) notes.push('Examen commencé sans ' + [!C.prepAvant.sha && 'hygiène des mains', !C.prepAvant.cons && 'consentement'].filter(Boolean).join(' ni ') + '.');
  C.pnotes.filter((x, k, a) => a.indexOf(x) === k && !/Hygiène des mains et consentement/.test(x) && !/inutile/.test(x)).forEach((x) => notes.push(x));
  if (R.uq + R.ue) notes.push(`${R.uq + R.ue} question(s) ou geste(s) inutile(s).`);
  if (R.urgMsg) notes.push(R.urgMsg);
  if (C.recours) notes.push('Tu as appelé le Patron (−5).');
  if (R.cap) notes.push(R.cap);
  const miss = [...R.missQ.map((t) => '« ' + t + ' »'), ...R.missE];
  const pts = cs.fiche.p.map(([t, tag]) => `<li>${tagChip(tag)}<span>${esc(t)}</span></li>`).join('');
  const last = !G || G.idx >= G.queue.length - 1;
  render(`<div class="debrief">
    <header class="hdr"><span></span><h2>Compte-rendu</h2><span></span></header>
    <div class="report">
      <div class="rep-top">${portraitSVG(cs.pat, 'mini')}<div><b>${esc(cs.pat.nom)}</b><small>${esc(cs.titre)} · ${esc(sv.nom)}</small></div>${gradeStamp(R.grade)}</div>
      <div class="bars">${bars}<div class="bar total"><span>Total</span><div class="track"><i style="width:${R.pct}%"></i></div><b>${R.pct} %</b></div></div>
      <p class="patron-say">« ${esc(pick(PATRON[R.grade]))} »<span>— Le Patron</span></p>
      ${notes.length ? `<h4>Le Patron a noté</h4><ul class="redlist">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
      ${miss.length ? `<h4>Ce que tu as laissé passer</h4><ul class="misslist">${miss.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '<h4>Rien d\'essentiel oublié.</h4>'}
      <details class="obsdet"><summary>Relire ton observation</summary><div id="obsfull"></div></details>
    </div>
    <div class="fiche">
      <div class="fiche-head">${ico('livre')} Fiche ajoutée au carnet<span>${esc(cs.fiche.src)}</span></div>
      <h3>${esc(cs.fiche.t)}</h3><ul class="fpts">${pts}</ul>
    </div>
    <div class="mrow end"><button class="btn big" id="next">${G && !last ? 'Patient suivant →' : 'Fin de garde →'}</button></div></div>`, 'scr-debrief');
  panelObs($('#obsfull'));
  Sfx.play('stamp');
  $('#next').onclick = () => {
    if (G && !last) { G.idx++; Sfx.play('bell'); startConsult(caseById(G.queue[G.idx])); }
    else screenBulletin();
  };
}

/* ================= BULLETIN (fin de garde) ================= */
function screenBulletin() {
  const R = G ? G.results : [];
  if (!R.length) return screenTitle();
  S().gardes++;
  let bonus = 0, objOk = null;
  if (G.obj) { objOk = G.obj.ok(R); if (objOk) bonus = G.obj.xp; }
  S().xp += bonus;
  const r0 = rangDe(G.xp0), r1 = rangDe(S().xp);
  Save.write();
  const date = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const heads = R.map((r, k) => {
    const cs = caseById(r.id), ok = !r.critFail && GRADES.indexOf(r.grade) <= 2;
    return `<article class="${k === 0 ? 'lead' : ''}"><h3>${esc(cs.jr[ok ? 0 : 1])}</h3><p>${esc(cs.pat.nom)}, ${cs.pat.age} ans · ${esc(SERV[cs.s].nom)} · note ${r.grade}</p></article>`;
  }).join('');
  const moy = Math.round(R.reduce((a, r) => a + r.pct, 0) / R.length);
  const gxp = R.reduce((a, r) => a + r.pct, 0) + bonus;
  render(`<div class="bulletin">
    <div class="paper">
      <div class="mast"><small>${esc(date)}</small><h1>Le Bulletin de Netter</h1><small>Garde n° ${S().gardes} · édition du soir</small></div>
      <div class="cols">${heads}</div>
      ${G.obj ? `<div class="objbox ${objOk ? 'ok' : 'ko'}"><b>Objectif du Patron</b> : ${esc(G.obj.t)}<span>${objOk ? 'ATTEINT · +' + G.obj.xp + ' XP' : 'MANQUÉ'}</span></div>` : ''}
      <div class="xpbox"><span>Moyenne de la garde : <b>${moy} %</b> (${gradeOf(moy)})</span><span>+${gxp} XP · total ${S().xp} XP</span></div>
      ${r1 > r0 ? `<div class="promo">${stampHTML('PROMOTION', 'g')}<p>Tu passes <b>${esc(RANGS[r1].t)}</b>. ${DECOS[r1] ? 'Nouveau sur ton bureau : ' + esc(DECOS[r1]) + '.' : ''}</p></div>` : ''}
    </div>
    <div class="mrow end"><button class="btn ghost" id="carnet">Carnet</button><button class="btn" id="again">Nouvelle garde</button><button class="btn ghost" id="home">Bureau</button></div></div>`, 'scr-bulletin');
  Sfx.play('paper');
  G = null; C = null;
  $('#again').onclick = screenGardes; $('#home').onclick = screenTitle; $('#carnet').onclick = screenCarnet;
}

/* ================= CARNET ================= */
let carnetTab = 'fiches';
function screenCarnet() {
  const tabs = [['fiches', 'Fiches'], ['libre', 'Sans fin'], ['savoir', 'Rangs A, B, +++'], ['regles', 'Règles du Patron'], ['stats', 'Mes stats']];
  render(`<header class="hdr"><button class="ib" id="back" aria-label="Retour">${ico('retour')}</button><h2>Carnet de l'externe</h2><span></span></header>
    <nav class="ctabs">${tabs.map(([k, t]) => `<button class="${carnetTab === k ? 'on' : ''}" data-t="${k}">${t}</button>`).join('')}</nav>
    <div class="carnet" id="cbody"></div>`, 'scr-carnet');
  $('#back').onclick = screenTitle;
  bind('[data-t]', (b) => { carnetTab = b.dataset.t; Sfx.play('paper'); screenCarnet(); });
  const B = $('#cbody');
  if (carnetTab === 'fiches') {
    B.innerHTML = `<p class="fine">Les fiches des gardes guidées. Celles de l'hématologie se gagnent en garde sans fin (onglet « Sans fin »).</p>` + SERVICES.filter((sv) => CASES.some((c) => c.s === sv.id)).map((sv) => {
      const cs = CASES.filter((c) => c.s === sv.id);
      return `<section class="csec"><h3 style="--c:${sv.col}">${esc(sv.nom)}</h3><div class="fcards">${cs.map((c) => {
        const u = S().fiches[c.id], g = S().cas[c.id];
        return u ? `<button class="fcard" data-id="${c.id}"><b>${esc(c.fiche.t)}</b><small>${esc(c.titre)}</small>${g ? `<span class="mini-g g${g.best}">${g.best}</span>` : ''}</button>`
          : `<div class="fcard locked">${ico('cadenas')}<b>???</b><small>Soigne ce patient pour débloquer la fiche</small></div>`;
      }).join('')}</div></section>`;
    }).join('');
    bind('.fcard[data-id]', (b) => ficheModal(caseById(b.dataset.id)));
  } else if (carnetTab === 'libre') {
    carnetLibre(B);
  } else if (carnetTab === 'savoir') {
    const ORD = { A: 0, B: 1, '+++': 2, ECOS: 3 };
    const rows = [];
    CASES.forEach((c) => c.fiche.p.forEach(([t, tag]) => { if (ORD[tag] != null) rows.push({ t, tag, s: c.s }); }));
    Object.entries(FICHES_L).forEach(([k, f]) => {
      const m = MODELES.find((x) => x.fiche === k);
      f.p.forEach(([t, tag]) => { if (ORD[tag] != null) rows.push({ t, tag, s: m ? m.s : 'general' }); });
    });
    QUIZ.forEach((q) => { if (q.t === 'A' || q.t === 'B') rows.push({ t: q.q + ' ' + q.o[0], q: q.q, a: q.o[0], tag: q.t, s: q.s }); });
    const seen = new Set();
    const uniq = rows.filter((r) => { if (seen.has(r.t)) return false; seen.add(r.t); return true; });
    B.innerHTML = `<p class="fine">Ce que tes ronéos marquent « rang A » ou « rang B », et ce sur quoi les profs ont insisté (+++). En sémiologie (UE5), seules quelques notions sont classées ; en hématologie (UE23), beaucoup plus. Les cours d'hémostase n'ont pas de rang : seulement des +++.</p>` +
      SERVICES.map((sv) => {
        const rs = uniq.filter((r) => r.s === sv.id).sort((a, b) => ORD[a.tag] - ORD[b.tag]);
        return rs.length ? `<section class="csec"><h3 style="--c:${sv.col}">${esc(sv.nom)}</h3><ul class="fpts">${rs.map((r) => `<li>${tagChip(r.tag)}<span>${r.q ? `<b>${esc(r.q)}</b> ${esc(r.a)}` : esc(r.t)}</span></li>`).join('')}</ul></section>` : '';
      }).join('');
  } else if (carnetTab === 'regles') {
    B.innerHTML = `<ul class="rules">${REGLES.map((r) => S().regles[r.id] ? `<li><span class="rs">${r.s === '*' ? 'Toujours' : esc(SERV[r.s].nom)}</span>« ${esc(r.t)} »</li>` : `<li class="locked">${ico('cadenas')} Règle pas encore reçue</li>`).join('')}</ul>`;
  } else {
    const st = S().stats;
    const pct = (a, b) => (b ? Math.round((100 * a) / b) + ' %' : '—');
    const seenCases = Object.keys(S().cas).length;
    B.innerHTML = `<div class="stats">
      <div><b>${st.patients}</b><span>patients soignés</span></div>
      <div><b>${seenCases}/${CASES.length}</b><span>patients différents</span></div>
      <div><b>${st.patients ? Math.round(st.sommeNotes / st.patients) + ' %' : '—'}</b><span>note moyenne</span></div>
      <div><b>${pct(st.notesOk, st.notesTot)}</b><span>bonnes traductions sémio</span></div>
      <div><b>${pct(st.consOk, st.consTot)}</b><span>examens avec hygiène + consentement</span></div>
      <div><b>${pct(st.urgOk, st.urgTot)}</b><span>urgences reconnues à temps</span></div>
      <div><b>${Object.keys(S().quiz).length}/${QUIZ.length}</b><span>questions flash vues</span></div>
      <div><b>${S().gardes}</b><span>gardes terminées</span></div></div>`;
  }
}
function ficheModal(cs) {
  const g = S().cas[cs.id];
  const m = modal(`<div class="fiche inmodal"><div class="fiche-head">${ico('livre')} ${esc(SERV[cs.s].nom)}<span>${esc(cs.fiche.src)}</span></div>
    <h3>${esc(cs.fiche.t)}</h3><ul class="fpts">${cs.fiche.p.map(([t, tag]) => `<li>${tagChip(tag)}<span>${esc(t)}</span></li>`).join('')}</ul>
    <p class="fine">Patient : ${esc(cs.pat.nom)} — « ${esc(cs.titre)} »${g ? ` · meilleure note ${g.best}` : ''}</p></div>
    <div class="mrow"><button class="btn ghost" data-a="x">Fermer</button><button class="btn" data-a="go">Rejouer ce patient</button></div>`, { dismiss: true, cls: 'wide' });
  m.querySelector('[data-a=x]').onclick = () => m.close();
  m.querySelector('[data-a=go]').onclick = () => { m.close(); startGarde(cs.s, cs.id); };
}

/* ================= FLASH DU PATRON (quiz) ================= */
let quizCfg = { s: 'tous', rangA: false, n: 10, erreurs: true };
function screenQuiz() {
  const sv = [['tous', 'Tout'], ...SERVICES.map((s) => [s.id, s.nom])];
  const nA = QUIZ.filter((q) => q.t === 'A').length;
  render(`<header class="hdr"><button class="ib" id="back" aria-label="Retour">${ico('retour')}</button><h2>Le Flash du Patron</h2><span></span></header>
    <div class="qsetup">
      <div class="memo"><div class="memo-head">Interrogation surprise</div><p>Je pose, tu réponds. Ce que tu rates revient plus souvent la fois suivante.</p><p class="sign">— Le Patron</p></div>
      <h4>Matière</h4><div class="chips">${sv.map(([k, t]) => `<button class="chip ${quizCfg.s === k ? 'on' : ''}" data-s="${k}">${esc(t)}</button>`).join('')}</div>
      <h4>Options</h4><div class="chips">
        <button class="chip ${quizCfg.rangA ? 'on' : ''}" id="optA">Rang A uniquement (${nA})</button>
        <button class="chip ${quizCfg.erreurs ? 'on' : ''}" id="optE">Mes erreurs d'abord</button>
        <button class="chip ${quizCfg.n === 10 ? 'on' : ''}" data-n="10">10 questions</button><button class="chip ${quizCfg.n === 20 ? 'on' : ''}" data-n="20">20 questions</button></div>
      <div class="mrow end"><button class="btn big" id="go">${ico('eclair')} C'est parti</button></div></div>`, 'scr-quiz');
  $('#back').onclick = screenTitle;
  bind('[data-s]', (b) => { quizCfg.s = b.dataset.s; screenQuiz(); });
  bind('[data-n]', (b) => { quizCfg.n = +b.dataset.n; screenQuiz(); });
  $('#optA').onclick = () => { quizCfg.rangA = !quizCfg.rangA; screenQuiz(); };
  $('#optE').onclick = () => { quizCfg.erreurs = !quizCfg.erreurs; screenQuiz(); };
  $('#go').onclick = () => startQuiz();
}
function startQuiz(list) {
  let pool = list || QUIZ.filter((q) => (quizCfg.s === 'tous' || q.s === quizCfg.s) && (!quizCfg.rangA || q.t === 'A'));
  if (!pool.length) { toast('Aucune question pour ce filtre.', 'ko'); return; }
  const W = [8, 5, 3, 2, 1];
  const pickN = Math.min(list ? list.length : quizCfg.n, pool.length);
  const chosen = [];
  pool = [...pool];
  while (chosen.length < pickN && pool.length) {
    const ws = pool.map((q) => { const r = S().quiz[q.id]; return quizCfg.erreurs ? (r ? W[Math.min(r.b, 4)] : 6) : 1; });
    let x = Math.random() * ws.reduce((a, b) => a + b, 0), k = 0;
    while (x > ws[k]) { x -= ws[k]; k++; }
    chosen.push(pool.splice(Math.min(k, pool.length - 1), 1)[0]);
  }
  QZ = { list: chosen, idx: 0, ok: 0, wrong: [] };
  quizQ();
}
function quizQ() {
  const q = QZ.list[QZ.idx];
  const order = shuffle(q.o.map((t, k) => ({ t, k })));
  render(`<header class="hdr"><button class="ib" id="back" aria-label="Quitter">${ico('croix')}</button><h2>Flash · ${QZ.idx + 1}/${QZ.list.length}</h2><span class="qscore" title="Bonnes réponses">${QZ.ok}/${QZ.idx}</span></header>
    <div class="qprog"><i style="width:${(100 * QZ.idx) / QZ.list.length}%"></i></div>
    <div class="qcardbig"><div class="qmeta"><span style="--c:${SERV[q.s].col}">${esc(SERV[q.s].nom)}</span>${tagChip(q.t)}</div>
      <p class="mq big">${esc(q.q)}</p><div class="choices">${order.map((o) => `<button class="choice" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div><div class="fb" hidden></div></div>`, 'scr-quizq');
  $('#back').onclick = () => confirmBox('Arrêter le flash ?', 'Arrêter', 'Continuer', screenQuiz);
  bind('.choice', (b) => {
    if (QZ.answered) return; QZ.answered = true;
    const ok = +b.dataset.k === 0;
    $$('.choice').forEach((x) => { x.disabled = true; if (+x.dataset.k === 0) x.classList.add('right'); });
    if (!ok) { b.classList.add('wrong'); QZ.wrong.push(q); buzz(30); } else QZ.ok++;
    const r = S().quiz[q.id] || { b: 0, n: 0, ok: 0 };
    r.n++; if (ok) { r.ok++; r.b = Math.min(4, r.b + 1); } else r.b = 0;
    S().quiz[q.id] = r; Save.write();
    Sfx.play(ok ? 'ok' : 'ko');
    const fb = $('.fb'); fb.hidden = false;
    const last = QZ.idx >= QZ.list.length - 1;
    fb.innerHTML = `<p class="${ok ? 'okt' : 'kot'}">${ok ? 'Exact.' : 'Raté.'}</p><p>${esc(q.e)}</p><p class="src">${esc(SERV[q.s].cours)}</p><div class="mrow"><button class="btn" id="nx">${last ? 'Résultat' : 'Suivante →'}</button></div>`;
    $('#nx').onclick = () => { QZ.answered = false; if (last) quizEnd(); else { QZ.idx++; quizQ(); } };
  });
}
function quizEnd() {
  const pct = Math.round((100 * QZ.ok) / QZ.list.length), g = gradeOf(pct);
  render(`<header class="hdr"><button class="ib" id="back" aria-label="Retour">${ico('retour')}</button><h2>Résultat</h2><span></span></header>
    <div class="qend"><div class="rep-top">${gradeStamp(g)}<div><b>${QZ.ok}/${QZ.list.length}</b><small>${pct} % de bonnes réponses</small></div></div>
    <p class="patron-say">« ${esc(pick(PATRON[g]))} »<span>— Le Patron</span></p>
    ${QZ.wrong.length ? `<h4>À revoir</h4><ul class="fpts">${QZ.wrong.map((q) => `<li>${tagChip(q.t)}<span><b>${esc(q.q)}</b> ${esc(q.o[0])}</span></li>`).join('')}</ul>` : '<h4>Sans faute.</h4>'}
    <div class="mrow end">${QZ.wrong.length ? '<button class="btn ghost" id="redo">Rejouer mes erreurs</button>' : ''}<button class="btn" id="again">Nouveau flash</button></div></div>`, 'scr-quizend');
  $('#back').onclick = screenTitle; $('#again').onclick = screenQuiz;
  if ($('#redo')) $('#redo').onclick = () => startQuiz([...QZ.wrong]);
}

/* ================= RÉGLAGES ================= */
function screenReglages() {
  const r = S().reglages;
  render(`<header class="hdr"><button class="ib" id="back" aria-label="Retour">${ico('retour')}</button><h2>Réglages</h2><span></span></header>
    <div class="settings">
      <div class="setrow"><span>Badge</span><button class="btn ghost" id="badge">${esc(dr())} · modifier</button></div>
      <div class="setrow"><span>Son</span><button class="btn ghost" id="son">${r.son ? ico('son') + ' Activé' : ico('muet') + ' Coupé'}</button></div>
      <div class="setrow"><span>Texte des patients</span><div class="chips">${['Instantané', 'Rapide', 'Lent'].map((t, k) => `<button class="chip ${r.vitesse === k ? 'on' : ''}" data-v="${k}">${t}</button>`).join('')}</div></div>
      <div class="setrow col"><span>Sauvegarde</span><p class="fine">Ta progression reste dans ce navigateur. Pour la transférer (par exemple vers la version GitHub), copie ce code puis colle-le de l'autre côté.</p>
        <textarea id="code" rows="3" readonly></textarea><div class="mrow"><button class="btn ghost" id="copy">Copier le code</button></div>
        <textarea id="imp" rows="2" placeholder="Colle ici un code de sauvegarde"></textarea><div class="mrow"><button class="btn ghost" id="doimp">Importer</button></div></div>
      ${Pwa.ligne()}
      <div class="setrow"><span>Tout effacer</span><button class="btn ghost danger" id="reset">Réinitialiser</button></div>
      <p class="fine">Netter · bêta · contenu tiré des ronéos UE5 Sémiologie et UE23 Tissu sanguin (Tutorat des Étudiants Carabins Sudistes, Lyon Sud, 2026-27). Les « Rang A » et « Rang B » sont ceux écrits dans les ronéos ; « +++ » = le prof a insisté.${BUILD === 'public' ? ' Photos : Wikimedia Commons, sous licences libres (auteur et lien sous chaque image).' : ' Photos : images des ronéos du Tutorat (© TUTECS), pour ton usage perso.'}</p>
    </div>`, 'scr-settings');
  $('#back').onclick = screenTitle;
  $('#badge').onclick = () => screenBadge(false);
  Pwa.lier(screenReglages);
  $('#son').onclick = () => { r.son = !r.son; Save.write(); screenReglages(); };
  bind('[data-v]', (b) => { r.vitesse = +b.dataset.v; Save.write(); screenReglages(); });
  try { $('#code').value = btoa(unescape(encodeURIComponent(JSON.stringify(S())))); } catch (e) { $('#code').value = ''; }
  $('#copy').onclick = () => { const v = $('#code').value; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast('Code copié.', 'ok')).catch(() => { $('#code').select(); toast('Sélectionne et copie le code.', ''); }); };
  $('#doimp').onclick = () => {
    let d = null;
    try { d = JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim())))); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || d.v !== 1) { toast('Code invalide.', 'ko'); return; }
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* rien */ }
    Save.load(d); Save.write();
    toast('Progression importée.', 'ok'); screenReglages();
  };
  $('#reset').onclick = () => confirmBox('Effacer toute ta progression (XP, fiches, stats) ?', 'Tout effacer', 'Annuler', () => { Save.reset(); screenBadge(true); });
}
