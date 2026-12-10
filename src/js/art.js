/* ============ art.js — tout est dessiné à la main en SVG (encre + aplats) ============ */
const INK = '#221a16';
const SKINS = ['#f2d4ba', '#e3b993', '#c9946a', '#9d6a45', '#6c452d'];
const SKINS_SH = ['#d6ae8f', '#c49a72', '#a77751', '#7c5133', '#4c2f1f'];
const HAIR = { noir: '#201916', brun: '#4b2f20', chatain: '#76502f', roux: '#a1522a', blond: '#cfa95c', gris: '#9c978e', blanc: '#e6e1d6', poivre: '#5f5b56' };

function mixHex(a, b, t) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (x, y) => Math.round(x * (1 - t) + y * t);
  const r = ch((A >> 16) & 255, (B >> 16) & 255), g = ch((A >> 8) & 255, (B >> 8) & 255), bl = ch(A & 255, B & 255);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
}

/* ---------- Portrait procédural d'un patient ---------- */
/* ---------- Portraits : encre, lumière de lampe, teintes éteintes ----------
   Les signes cliniques se voient : ictère (peau et conjonctives jaunes), pâleur, cyanose, érythrose, ptosis,
   myosis, paralysie faciale, visage bouffi ou émacié, sueurs, purpura… Les yeux clignent, le regard bouge,
   la respiration s'accélère quand le patient tire. */
const IRIS_CLAIR = ['#5f7f93', '#6f7c52', '#6b4a2f', '#8a6a3d', '#5d6670', '#6b4a2f'];
const IRIS_FONCE = ['#4a2f1e', '#3a2617', '#5b3a22'];
let PORTRAIT_N = 0;
function portraitSVG(p, extraClass = '') {
  const L = p.look || {};
  const sg = new Set(L.sg || []);
  const age = p.age || 40;
  const r = seeded(hashStr((p.nom || 'x') + age));
  const uid = 'pf' + (++PORTRAIT_N);
  const ski = L.sk ?? 1;
  let skin = mixHex(SKINS[ski], '#a99f93', 0.15), sh = mixHex(mixHex(SKINS_SH[ski], '#594b47', 0.2), '#4e5a4f', 0.12);
  if (sg.has('ictere')) { skin = mixHex(skin, '#d6bd3c', 0.45); sh = mixHex(sh, '#a08a22', 0.42); }
  if (sg.has('paleur')) { skin = mixHex(skin, '#ebe6dc', 0.5); sh = mixHex(sh, '#c7beb2', 0.45); }
  if (sg.has('gris')) { skin = mixHex(skin, '#b0aaa0', 0.34); sh = mixHex(sh, '#8a847a', 0.3); }
  if (sg.has('erythrose')) { skin = mixHex(skin, '#c45246', 0.3); sh = mixHex(sh, '#8f352b', 0.26); }
  if (sg.has('cyanose')) sh = mixHex(sh, '#56628c', 0.2);
  const lite = mixHex(skin, '#fff3df', 0.3);
  const hcName = L.hc || (age >= 72 ? 'blanc' : age >= 58 ? 'gris' : 'brun');
  const hc = HAIR[hcName] || hcName;
  const hcD = mixHex(hc, INK, 0.5);
  const cx = 100, ey = 97;
  let w = 40 + Math.floor(r() * 6) + (L.w || 0);
  if (sg.has('bouffi')) w += 4;
  if (sg.has('cachexie')) w -= 5;
  const top = 38 + Math.floor(r() * 4);
  const chin = 151 + Math.floor(r() * 4) + (L.h || 0) + (sg.has('bouffi') ? 2 : 0);
  const jaw = sg.has('bouffi') ? 0.86 : sg.has('cachexie') ? 0.52 : L.jaw === 'carre' ? 0.9 : L.jaw === 'fin' ? 0.56 : 0.72;
  const ex = L.ex || 'neutre';
  const my = chin - 21;
  const shirt = L.sh || '#5d6b78';
  const st = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
  const iris = (ski >= 2 ? IRIS_FONCE : IRIS_CLAIR)[Math.floor(r() * (ski >= 2 ? 3 : 6))];
  let s = '';
  const defs = `<defs><radialGradient id="${uid}" cx="43%" cy="40%" r="68%"><stop offset="0" stop-color="${lite}"/><stop offset=".58" stop-color="${skin}"/><stop offset="1" stop-color="${sh}"/></radialGradient></defs>`;

  /* cheveux arrière */
  const hs = L.h2 || L.hs || (age > 60 && p.sexe !== 'F' ? 'degarni' : 'court');
  if (hs === 'long' || hs === 'queue') {
    if (hs === 'long') s += `<path d="M${cx - w - 8},${ey - 4} C${cx - w - 18},${top - 12} ${cx + w + 18},${top - 12} ${cx + w + 8},${ey - 4} C${cx + w + 17},${ey + 44} ${cx + w + 14},${chin + 26} ${cx + w + 2},${chin + 42} L${cx - w - 2},${chin + 42} C${cx - w - 14},${chin + 26} ${cx - w - 17},${ey + 44} ${cx - w - 8},${ey - 4}Z" fill="${hc}" ${st} stroke-width="2.6"/>`;
    else s += `<path d="M${cx + w - 6},${top + 18} C${cx + w + 26},${top + 24} ${cx + w + 24},${chin} ${cx + w + 10},${chin + 30} C${cx + w + 4},${chin + 8} ${cx + w + 2},${top + 40} ${cx + w - 6},${top + 18}Z" fill="${hc}" ${st} stroke-width="2.6"/>`;
  }
  if (hs === 'chignon') s += `<circle cx="${cx}" cy="${top - 8}" r="17" fill="${hc}" ${st} stroke-width="2.6"/><path d="M${cx - 10},${top - 12} q10 -8 20 0" fill="none" stroke="${hcD}" stroke-width="2"/>`;
  if (hs === 'boucles') {
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * (1.02 + i * 0.077), rr = 10 + r() * 4;
      s += `<circle cx="${(cx + Math.cos(a) * (w + 6)).toFixed(1)}" cy="${(ey - 6 + Math.sin(a) * (ey - top + 10)).toFixed(1)}" r="${rr.toFixed(1)}" fill="${hc}" ${st} stroke-width="2.4"/>`;
    }
  }

  /* épaules + vêtement, avec un peu d'ombre */
  const hab = L.hab || 'chemise';
  s += `<path d="M12,222 C16,190 38,178 ${cx - 24},171 L${cx + 24},171 C162,178 184,190 188,222Z" fill="${shirt}" ${st} stroke-width="2.8"/>`;
  s += `<path d="M150,186 C168,194 182,206 186,222 L140,222 C146,208 148,196 150,186Z" fill="${mixHex(shirt, INK, 0.3)}" opacity=".45"/>`;
  s += `<path d="M30,200 C40,190 52,184 64,181 M44,214 C52,204 60,198 70,195" fill="none" stroke="${mixHex(shirt, INK, 0.35)}" stroke-width="1.8" opacity=".55"/>`;
  if (hab === 'blouse') for (let i = 0; i < 18; i++) s += `<circle cx="${(26 + r() * 148).toFixed(1)}" cy="${(184 + r() * 34).toFixed(1)}" r="1.6" fill="${mixHex(shirt, '#ffffff', 0.5)}"/>`;

  /* cou */
  s += `<path d="M${cx - 17},${chin - 24} L${cx - 18},${174} Q${cx},${184} ${cx + 18},${174} L${cx + 17},${chin - 24}Z" fill="${skin}" ${st} stroke-width="2.6"/>`;
  s += `<path d="M${cx - 17},${chin - 6} Q${cx},${chin + 12} ${cx + 17},${chin - 6} L${cx + 17},${chin + 4} Q${cx},${chin + 16} ${cx - 17},${chin + 4}Z" fill="${sh}" opacity=".75"/>`;
  if (sg.has('cachexie') || age >= 70) s += `<path d="M${cx - 9},${chin + 6} L${cx - 4},173 M${cx + 9},${chin + 6} L${cx + 4},173" fill="none" stroke="${sh}" stroke-width="1.8"/>`;
  if (sg.has('adenopathie')) s += `<ellipse cx="${cx + 13}" cy="${chin + 6}" rx="7" ry="6" fill="${lite}" ${st} stroke-width="1.8"/><path d="M${cx + 8},${chin + 10} q5 3 10 0" fill="none" stroke="${sh}" stroke-width="1.6"/>`;
  if (hab === 'chemise' || hab === 'polo') {
    s += `<path d="M${cx - 21},170 L${cx - 5},192 L${cx - 2},175Z M${cx + 21},170 L${cx + 5},192 L${cx + 2},175Z" fill="${mixHex(shirt, '#ffffff', 0.22)}" ${st} stroke-width="2.2"/>`;
    if (hab === 'chemise') s += `<circle cx="${cx}" cy="200" r="1.8" fill="${INK}"/><circle cx="${cx}" cy="213" r="1.8" fill="${INK}"/>`;
  } else if (hab === 'pull') {
    s += `<path d="M${cx - 23},171 Q${cx},189 ${cx + 23},171" fill="none" stroke="${mixHex(shirt, INK, 0.3)}" stroke-width="5"/>`;
  } else if (hab === 'veste') {
    s += `<path d="M${cx - 24},171 L${cx - 8},212 L${cx},186 L${cx + 8},212 L${cx + 24},171" fill="${mixHex(shirt, '#ffffff', 0.55)}" ${st} stroke-width="2.2"/><path d="M${cx - 24},171 L${cx - 30},196 L${cx - 14},200 M${cx + 24},171 L${cx + 30},196 L${cx + 14},200" fill="none" ${st} stroke-width="2.2"/>`;
  } else {
    s += `<path d="M${cx - 20},172 Q${cx},186 ${cx + 20},172" fill="none" ${st} stroke-width="2.2"/>`;
  }
  if (L.foulard) s += `<path d="M${cx - 26},168 Q${cx},186 ${cx + 26},168 L${cx + 24},178 Q${cx},196 ${cx - 24},178Z" fill="${L.foulard}" ${st} stroke-width="2.2"/>`;
  if (sg.has('tirage')) s += `<path d="M${cx - 13},${chin + 9} Q${cx - 8},${chin + 15} ${cx - 3},${chin + 16} M${cx + 13},${chin + 9} Q${cx + 8},${chin + 15} ${cx + 3},${chin + 16} M${cx - 6},173 L${cx},180 L${cx + 6},173" fill="none" ${st} stroke-width="1.8"/>`;
  if (sg.has('purpura')) for (let i = 0; i < 9; i++) s += `<circle cx="${(cx - 14 + r() * 28).toFixed(1)}" cy="${(chin + 2 + r() * 18).toFixed(1)}" r="${(1.3 + r() * 1.6).toFixed(1)}" fill="#5a2350"/>`;
  if (sg.has('eruption')) for (let i = 0; i < 6; i++) s += `<ellipse cx="${(cx - 14 + r() * 28).toFixed(1)}" cy="${(chin + r() * 18).toFixed(1)}" rx="${(4 + r() * 5).toFixed(1)}" ry="${(3 + r() * 3).toFixed(1)}" fill="#b4433a" opacity=".5"/>`;

  /* oreilles */
  const earC = sg.has('cyanose') ? mixHex(skin, '#6a76a6', 0.25) : skin;
  [-1, 1].forEach((d) => {
    const ox = cx + d * (w - 1);
    s += `<ellipse cx="${ox}" cy="${ey + 5}" rx="7.5" ry="12" fill="${earC}" ${st} stroke-width="2.5"/><path d="M${ox + d * -1},${ey - 1} q${d * 3},4 0,10" fill="none" stroke="${sh}" stroke-width="2"/>`;
    if (sg.has('tophus')) s += `<circle cx="${ox + d * 4}" cy="${ey - 3}" r="1.9" fill="#f1ead2" stroke="${INK}" stroke-width=".9"/><circle cx="${ox + d * 5}" cy="${ey + 2}" r="1.5" fill="#f1ead2" stroke="${INK}" stroke-width=".9"/>`;
    if (L.boucles) s += `<circle cx="${ox}" cy="${ey + 19}" r="3" fill="#d6b14a" ${st} stroke-width="1.4"/>`;
  });

  /* visage : modelé à la lumière de la lampe */
  const face = `M${cx},${top} C${cx + w * 0.95},${top} ${cx + w},${ey - 30} ${cx + w},${ey} C${cx + w},${ey + 28} ${cx + w * jaw},${chin - 10} ${cx},${chin} C${cx - w * jaw},${chin - 10} ${cx - w},${ey + 28} ${cx - w},${ey} C${cx - w},${ey - 30} ${cx - w * 0.95},${top} ${cx},${top}Z`;
  s += `<path d="${face}" fill="url(#${uid})"/>`;
  s += `<path d="M${cx + w * 0.2},${top + 3} C${cx + w * 0.95},${top + 3} ${cx + w},${ey - 30} ${cx + w},${ey} C${cx + w},${ey + 28} ${cx + w * jaw},${chin - 10} ${cx + 4},${chin} C${cx + w * 0.55},${chin - 16} ${cx + w * 0.78},${ey + 16} ${cx + w * 0.74},${ey - 6} C${cx + w * 0.7},${ey - 36} ${cx + w * 0.5},${top + 12} ${cx + w * 0.2},${top + 3}Z" fill="${sh}" opacity=".42"/>`;
  /* joues : un peu de rose, beaucoup plus avec la fièvre */
  const blush = sg.has('fievre') || sg.has('rouge') ? 0.42 : sg.has('paleur') || sg.has('gris') || sg.has('ictere') ? 0.05 : 0.2;
  [-1, 1].forEach((d) => { s += `<circle cx="${cx + d * 24}" cy="${ey + 20}" r="7.5" fill="#c4564c" opacity="${blush}"/>`; });
  if (sg.has('cachexie')) [-1, 1].forEach((d) => {
    s += `<path d="M${cx + d * (w - 12)},${ey + 12} C${cx + d * (w - 17)},${ey + 22} ${cx + d * (w - 15)},${ey + 34} ${cx + d * (w - 8)},${ey + 40}" fill="none" stroke="${sh}" stroke-width="2.4" opacity=".9"/><ellipse cx="${cx + d * (w - 8)}" cy="${ey - 18}" rx="5" ry="8" fill="${sh}" opacity=".35"/>`;
  });
  s += `<path d="${face}" fill="none" ${st} stroke-width="2.8"/>`;

  /* signes sur le visage */
  if (sg.has('eruption')) for (let i = 0; i < 5; i++) s += `<ellipse cx="${(cx - 30 + r() * 60).toFixed(1)}" cy="${(ey + 14 + r() * 26).toFixed(1)}" rx="${(4 + r() * 4).toFixed(1)}" ry="${(2.5 + r() * 2.5).toFixed(1)}" fill="#b4433a" opacity=".45"/>`;
  if (sg.has('angiomes')) [[cx - 28, ey + 36], [cx + 30, ey + 40]].forEach(([x, y]) => { s += `<g stroke="#b3332c" stroke-width="1.1"><path d="M${x - 4},${y} h8 M${x},${y - 4} v8 M${x - 3},${y - 3} l6 6 M${x + 3},${y - 3} l-6 6"/></g><circle cx="${x}" cy="${y}" r="1.5" fill="#b3332c"/>`; });

  /* rides (pas de rides du front du côté d'une paralysie faciale périphérique) */
  const pfD = sg.has('pf_d');
  if (age >= 48) s += pfD ? `<path d="M${cx},${top + 21} Q${cx + 9},${top + 19} ${cx + 18},${top + 22}" fill="none" stroke="${sh}" stroke-width="2"/>` : `<path d="M${cx - 18},${top + 22} Q${cx},${top + 18} ${cx + 18},${top + 22}" fill="none" stroke="${sh}" stroke-width="2"/>`;
  if (age >= 64) s += `<path d="M${pfD ? cx : cx - 14},${top + 29} Q${cx},${top + 26} ${cx + 14},${top + 29}" fill="none" stroke="${sh}" stroke-width="2"/>`;
  if (age >= 45 && !sg.has('amimie')) [-1, 1].forEach((d) => {
    if (pfD && d === -1) return;
    s += `<path d="M${cx + d * 11},${ey + 24} Q${cx + d * 19},${ey + 32} ${cx + d * 17},${my + 2}" fill="none" stroke="${sh}" stroke-width="2.2"/>`;
  });

  /* yeux : orbite, iris, paupières (qui clignent), poches */
  const scl = sg.has('ictere') ? '#e2c43c' : sg.has('fievre') ? '#f3e6d8' : '#f5efe2';
  const browAng = { neutre: [0, 0], inquiet: [3, -4], douleur: [-3, 4], fatigue: [1, 1], confus: [2, -2], souriant: [-1, -1], amimie: [0, 0], angoisse: [4, -5], irrite: [-3, 5] }[ex] || [0, 0];
  const lids = [];
  [-1, 1].forEach((d) => {
    const x = cx + d * 17;
    const bx1 = x + d * 10, bx2 = x - d * 8;
    const pfSide = pfD && d === -1;
    const by1 = ey - 14 + browAng[0] + (pfSide ? 2 : 0), by2 = ey - 15 + browAng[1] + (pfSide ? 1 : 0);
    s += `<ellipse cx="${x}" cy="${ey - 1}" rx="11.5" ry="8.5" fill="${sh}" opacity="${sg.has('cernes') || sg.has('cachexie') ? 0.46 : 0.3}"/>`;
    s += `<path d="M${bx1},${by1} Q${x},${Math.min(by1, by2) - 4} ${bx2},${by2}" fill="none" stroke="${hcName === 'blanc' || hcName === 'gris' ? mixHex(hc, INK, 0.35) : hcD}" stroke-width="4.2" stroke-linecap="round"/>`;
    if (ex === 'douleur') {
      s += `<path d="M${x - 7},${ey + 1} Q${x},${ey + 4} ${x + 7},${ey + 1}" fill="none" ${st} stroke-width="2.6"/><path d="M${x + d * 9},${ey - 2} l${d * 4},-2 M${x + d * 9},${ey + 3} l${d * 4},1" ${st} stroke-width="1.5"/>`;
      return;
    }
    const ry = ex === 'angoisse' ? 5.8 : pfSide ? 5.6 : 4.9;
    const cbh = (sg.has('cbh_d') && d === -1) || (sg.has('cbh_g') && d === 1);
    const gaze = ex === 'confus' ? (d < 0 ? 1.6 : -0.8) : ex === 'amimie' ? 0 : (r() - 0.5) * 1.4;
    const pup = cbh ? 0.9 : sg.has('fievre') ? 1.9 : 1.6;
    s += `<ellipse cx="${x}" cy="${ey}" rx="7.6" ry="${ry}" fill="${scl}" ${st} stroke-width="1.5"/>`;
    s += `<g class="iris"><circle cx="${(x + gaze).toFixed(1)}" cy="${ey + 0.5}" r="3.4" fill="${iris}" stroke="${mixHex(iris, INK, 0.5)}" stroke-width=".8"/><circle cx="${(x + gaze).toFixed(1)}" cy="${ey + 0.5}" r="${pup}" fill="${INK}"/><circle cx="${(x + gaze - 1.1).toFixed(1)}" cy="${ey - 0.6}" r=".8" fill="#fff"/></g>`;
    // Paupière supérieure tombante (ptosis, Claude Bernard-Horner) ou lourde (fatigue, confusion)
    const drop = sg.has('ptosis') ? (d < 0 ? 0.62 : 0.42) : cbh ? 0.55 : ex === 'fatigue' || ex === 'confus' ? 0.36 : ex === 'irrite' ? 0.22 : 0;
    if (drop) {
      const yl = ey - ry + 2 * ry * drop;
      s += `<path d="M${x - 8.6},${ey - 0.5} Q${x},${ey - ry - 4} ${x + 8.6},${ey - 0.5} L${x + 8.2},${Math.min(ey, yl)} Q${x},${yl + 1.4} ${x - 8.2},${Math.min(ey, yl)}Z" fill="${skin}" ${st} stroke-width="1.6"/>`;
    }
    s += `<path d="M${x - 8.4},${ey} Q${x},${ey - ry - 3.2} ${x + 8.4},${ey}" fill="none" ${st} stroke-width="2.5"/>`;
    s += `<path d="M${x - 7},${ey - ry - 3.2} Q${x},${ey - ry - 6.6} ${x + 7.5},${ey - ry - 2.6}" fill="none" stroke="${sh}" stroke-width="1.4"/>`;
    if (ex === 'irrite') s += `<path d="M${x - 7},${ey + 3.2} Q${x},${ey + 1} ${x + 7},${ey + 3.2}" fill="${skin}" stroke="${sh}" stroke-width="1.4"/>`;
    if (age >= 40 || sg.has('cernes') || ex === 'fatigue' || sg.has('bouffi')) {
      const puff = sg.has('bouffi');
      s += `<path d="M${x - 7},${ey + 5} Q${x},${ey + (puff ? 11 : 9)} ${x + 7},${ey + 5}" fill="${puff ? lite : 'none'}" stroke="${sg.has('cernes') ? mixHex(sh, '#4b3a52', 0.4) : sh}" stroke-width="${sg.has('cernes') ? 2.2 : 1.5}"/>`;
    }
    if (age >= 66) s += `<path d="M${x + d * 10},${ey - 1} l${d * 5},-3 M${x + d * 10},${ey + 2} l${d * 5},2" stroke="${sh}" stroke-width="1.4"/>`;
    // Paupière du clignement (la paralysie faciale empêche de fermer complètement l'œil)
    lids.push(`<path class="lid${pfSide ? ' half' : ''}" d="M${x - 8.8},${ey - 0.3} Q${x},${ey - ry - 4.2} ${x + 8.8},${ey - 0.3} Q${x},${ey + ry + 0.8} ${x - 8.8},${ey - 0.3}Z" fill="${skin}" stroke="${INK}" stroke-width="1.6"/>`);
  });
  s += lids.join('');
  if (ex === 'douleur' || ex === 'angoisse' || ex === 'irrite') s += `<path d="M${cx - 3},${ey - 17} l1,6 M${cx + 3},${ey - 17} l-1,6" ${st} stroke-width="1.5"/>`;

  /* nez */
  const nv = L.nez ?? Math.floor(r() * 3);
  const nose = [
    `M${cx - 2},${ey + 3} C${cx - 3},${ey + 14} ${cx - 8},${ey + 20} ${cx - 6},${ey + 24} C${cx - 3},${ey + 27} ${cx + 4},${ey + 27} ${cx + 7},${ey + 23}`,
    `M${cx},${ey + 2} C${cx + 2},${ey + 12} ${cx + 11},${ey + 20} ${cx + 8},${ey + 26} C${cx + 4},${ey + 30} ${cx - 4},${ey + 29} ${cx - 8},${ey + 24}`,
    `M${cx - 6},${ey + 22} Q${cx},${ey + 29} ${cx + 6},${ey + 22}`,
  ][nv];
  s += `<ellipse cx="${cx + 3}" cy="${ey + 29}" rx="8" ry="2.4" fill="${sh}" opacity=".4"/>`;
  if (sg.has('cyanose')) s += `<ellipse cx="${cx}" cy="${ey + 24}" rx="5" ry="3.5" fill="#6a76a6" opacity=".25"/>`;
  s += `<path d="${nose}" fill="none" ${st} stroke-width="2.3"/>`;
  if (nv === 2) s += `<circle cx="${cx - 3}" cy="${ey + 24}" r="1" fill="${INK}"/><circle cx="${cx + 3}" cy="${ey + 24}" r="1" fill="${INK}"/>`;

  /* barbe / moustache */
  if (L.barbe === 'barbe') s += `<path d="M${cx - w + 5},${ey + 16} C${cx - w + 6},${chin + 6} ${cx + w - 6},${chin + 6} ${cx + w - 5},${ey + 16} C${cx + w - 14},${ey + 30} ${cx + 13},${my - 1} ${cx},${my + 3} C${cx - 13},${my - 1} ${cx - w + 14},${ey + 30} ${cx - w + 5},${ey + 16}Z" fill="${hc}" ${st} stroke-width="2.4"/>`;
  if (L.barbe === 'moustache' || L.barbe === 'barbe') s += `<path d="M${cx - 16},${my - 4} C${cx - 9},${my - 12} ${cx + 9},${my - 12} ${cx + 16},${my - 4} C${cx + 8},${my - 7} ${cx - 8},${my - 7} ${cx - 16},${my - 4}Z" fill="${hc}" ${st} stroke-width="2.2"/>`;
  if (L.barbe === '3j') for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI, rr = 0.55 + r() * 0.45;
    const x = cx + Math.cos(a) * (w - 6) * rr, y = my - 6 + Math.sin(a) * (chin - my + 4) * rr;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".9" fill="${hcD}" opacity=".55"/>`;
  }

  /* bouche (fermée + ouverte pour l'animation de parole) */
  const lip = sg.has('cyanose') ? '#4d5f9d' : sg.has('paleur') ? mixHex(INK, '#c9a99c', 0.5) : INK;
  const mouths = {
    neutre: `M${cx - 12},${my} Q${cx},${my + 2.5} ${cx + 12},${my}`,
    souriant: `M${cx - 14},${my - 2} Q${cx},${my + 10} ${cx + 14},${my - 2}`,
    inquiet: `M${cx - 11},${my + 2} Q${cx},${my - 4} ${cx + 11},${my + 2}`,
    angoisse: `M${cx - 10},${my + 3} Q${cx},${my - 5} ${cx + 10},${my + 3}`,
    fatigue: `M${cx - 10},${my + 1} Q${cx},${my + 2} ${cx + 10},${my + 1}`,
    confus: `M${cx - 12},${my} C${cx - 6},${my - 3} ${cx - 2},${my + 3} ${cx + 3},${my} C${cx + 7},${my - 3} ${cx + 10},${my + 2} ${cx + 12},${my}`,
    amimie: `M${cx - 11},${my} L${cx + 11},${my}`,
    douleur: `M${cx - 13},${my - 1} Q${cx},${my - 5} ${cx + 13},${my - 1}`,
    irrite: `M${cx - 12},${my + 3} Q${cx},${my - 1.5} ${cx + 12},${my + 3}`,
  };
  let mc = mouths[ex] || mouths.neutre;
  if (pfD) mc = `M${cx - 13},${my + 6} Q${cx - 2},${my + 4} ${cx + 12},${my - 1}`;
  if (ex !== 'douleur') s += `<path d="M${cx - 7},${my + 4.5} Q${cx},${my + 7.5} ${cx + 7},${my + 4.5}" fill="none" stroke="${sg.has('cyanose') ? '#6a76a6' : sh}" stroke-width="1.8" opacity=".8"/>`;
  s += `<g class="mouth">`;
  if (ex === 'douleur') s += `<path class="mc" d="M${cx - 13},${my - 1} Q${cx},${my - 5} ${cx + 13},${my - 1} Q${cx},${my + 7} ${cx - 13},${my - 1}Z" fill="#f4eee0" stroke="${lip}" stroke-width="2.4"/><path class="mc" d="M${cx - 6},${my - 3} v7 M${cx},${my - 3.5} v8 M${cx + 6},${my - 3} v7" stroke="${INK}" stroke-width="1"/>`;
  else s += `<path class="mc" d="${mc}" fill="none" stroke="${lip}" stroke-width="${sg.has('cyanose') ? 3.4 : 2.6}" stroke-linecap="round"/>`;
  s += `<path class="mo" d="M${cx - 9},${my} Q${cx},${my - 4} ${cx + 9},${my} Q${cx},${my + 9} ${cx - 9},${my}Z" fill="#5a2a24" stroke="${lip}" stroke-width="2.2"/>`;
  s += `</g>`;

  /* cheveux avant */
  const hp = hairFront(hs, cx, w, top, ey);
  if (hp) s += `<path d="${hp}" fill="${hc}" ${st} stroke-width="2.6" ${hs === 'rase' ? 'opacity=".75"' : ''}/>`;
  if (hs === 'raie') s += `<path d="M${cx - w * 0.15},${top - 10} Q${cx - w * 0.3},${top + 4} ${cx - w * 0.45},${top + 14}" fill="none" stroke="${hcD}" stroke-width="1.8"/>`;
  if (hs === 'chauve' || hs === 'degarni') s += `<path d="M${cx - 16},${top + 9} Q${cx - 4},${top + 2} ${cx + 8},${top + 6}" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>`;
  if (hs === 'boucles') for (let i = 0; i < 6; i++) {
    const a = Math.PI * (1.15 + i * 0.14);
    s += `<circle cx="${(cx + Math.cos(a) * (w - 2)).toFixed(1)}" cy="${(ey - 18 + Math.sin(a) * (ey - top - 4)).toFixed(1)}" r="9" fill="${hc}" ${st} stroke-width="2.2"/>`;
  }

  /* lunettes */
  if (L.lunettes) s += `<g fill="rgba(210,230,235,.16)" ${st} stroke-width="2.3"><rect x="${cx - 31}" y="${ey - 9}" width="25" height="18" rx="6"/><rect x="${cx + 6}" y="${ey - 9}" width="25" height="18" rx="6"/></g><path d="M${cx - 6},${ey - 2} Q${cx},${ey - 6} ${cx + 6},${ey - 2} M${cx - 31},${ey - 3} L${cx - w + 2},${ey - 6} M${cx + 31},${ey - 3} L${cx + w - 2},${ey - 6}" fill="none" ${st} stroke-width="2.1"/>`;

  /* sueurs */
  if (sg.has('sueurs')) [[cx + 22, top + 24], [cx - 26, top + 31], [cx + w - 7, ey - 10], [cx - w + 9, ey + 4]].forEach(([x, y]) => {
    s += `<path d="M${x},${y} C${x - 3},${y + 5} ${x - 4},${y + 8} ${x},${y + 10} C${x + 4},${y + 8} ${x + 3},${y + 5} ${x},${y}Z" fill="#cfe7f2" ${st} stroke-width="1.3"/>`;
  });

  // Rythme propre à chaque patient : clignements, regard ; respiration rapide s'il tire
  const vars = `--bk:${(sg.has('amimie') ? 13 + r() * 4 : 3.8 + r() * 3.4).toFixed(1)}s;--bd:${(r() * 3).toFixed(1)}s;--gz:${(7 + r() * 6).toFixed(1)}s;--gd:${(r() * 4).toFixed(1)}s`;
  const cls = [extraClass, sg.has('tirage') || sg.has('cyanose') ? 'dysp' : '', ex === 'confus' ? 'conf' : '', sg.has('amimie') ? 'fige' : ''].filter(Boolean).join(' ');
  return `<svg class="portrait ${cls}" style="${vars}" viewBox="0 0 200 222" role="img" aria-label="${esc(p.nom)}">${defs}<g filter="url(#wob)">${s}</g></svg>`;
}

function hairFront(hs, cx, w, top, ey) {
  switch (hs) {
    case 'court':
    case 'chignon':
    case 'queue':
      return `M${cx - w - 2},${ey - 6} C${cx - w - 6},${top - 2} ${cx - w * 0.45},${top - 15} ${cx},${top - 13} C${cx + w * 0.5},${top - 15} ${cx + w + 6},${top - 3} ${cx + w + 2},${ey - 6} C${cx + w - 3},${ey - 22} ${cx + w - 8},${top + 14} ${cx + w * 0.45},${top + 11} C${cx + w * 0.15},${top + 19} ${cx - w * 0.45},${top + 17} ${cx - w + 7},${top + 21} C${cx - w + 2},${ey - 22} ${cx - w},${ey - 12} ${cx - w - 2},${ey - 6}Z`;
    case 'meche':
      return `M${cx - w - 2},${ey - 8} C${cx - w - 6},${top - 6} ${cx - w * 0.3},${top - 24} ${cx + w * 0.3},${top - 20} C${cx + w + 8},${top - 12} ${cx + w + 6},${ey - 20} ${cx + w + 1},${ey - 8} C${cx + w - 6},${top + 10} ${cx + w * 0.2},${top + 2} ${cx - w * 0.2},${top + 14} C${cx - w * 0.5},${top + 22} ${cx - w + 4},${top + 22} ${cx - w + 4},${ey - 16} C${cx - w + 2},${ey - 12} ${cx - w},${ey - 10} ${cx - w - 2},${ey - 8}Z`;
    case 'raie':
      return `M${cx - w - 3},${ey - 2} C${cx - w - 8},${top - 6} ${cx - w * 0.2},${top - 18} ${cx + w * 0.3},${top - 12} C${cx + w + 4},${top - 6} ${cx + w + 5},${ey - 24} ${cx + w + 1},${ey - 4} C${cx + w - 4},${ey - 26} ${cx + w - 10},${top + 10} ${cx + w * 0.2},${top + 8} C${cx - w * 0.1},${top + 12} ${cx - w * 0.5},${top + 26} ${cx - w + 5},${ey - 16} C${cx - w + 2},${ey - 10} ${cx - w},${ey - 6} ${cx - w - 3},${ey - 2}Z`;
    case 'long':
      return `M${cx - w - 4},${ey + 10} C${cx - w - 8},${top - 4} ${cx - w * 0.4},${top - 16} ${cx},${top - 14} C${cx + w * 0.5},${top - 16} ${cx + w + 8},${top - 4} ${cx + w + 4},${ey + 10} C${cx + w - 2},${ey - 14} ${cx + w - 6},${top + 18} ${cx + w * 0.3},${top + 14} C${cx},${top + 24} ${cx - w * 0.5},${top + 16} ${cx - w + 4},${top + 24} C${cx - w},${ey - 14} ${cx - w},${ey} ${cx - w - 4},${ey + 10}Z`;
    case 'degarni':
      return `M${cx - w - 2},${ey + 6} C${cx - w - 5},${ey - 14} ${cx - w + 2},${top + 16} ${cx - w + 14},${top + 10} C${cx - w + 8},${top + 22} ${cx - w + 6},${ey - 12} ${cx - w + 5},${ey + 4}Z M${cx + w + 2},${ey + 6} C${cx + w + 5},${ey - 14} ${cx + w - 2},${top + 16} ${cx + w - 14},${top + 10} C${cx + w - 8},${top + 22} ${cx + w - 6},${ey - 12} ${cx + w - 5},${ey + 4}Z`;
    case 'rase':
      return `M${cx - w},${ey - 10} C${cx - w - 2},${top - 2} ${cx + w + 2},${top - 2} ${cx + w},${ey - 10} C${cx + w - 6},${top + 10} ${cx - w + 6},${top + 10} ${cx - w},${ey - 10}Z`;
    default:
      return '';
  }
}

/* ---------- Icônes au trait ---------- */
const ICONS = {
  sablier: '<path d="M7 3h10M7 21h10M8 3c0 5.5 8 5 8 9s-8 3.5-8 9M16 3c0 5.5-8 5-8 9s8 3.5 8 9"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  oeil: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  main: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-5a1.5 1.5 0 0 1 3 0v7c0 4-2.5 8-7 8-3.3 0-5-2-6.5-4.5L2.4 14a1.5 1.5 0 0 1 2.4-1.8L8 15"/>',
  doigt: '<path d="M9 11V4.5a1.5 1.5 0 0 1 3 0V11l4.5 1a2 2 0 0 1 1.5 2.2L17 20H8l-3-5a1.5 1.5 0 0 1 2.4-1.6L9 15"/><path d="M3 4l2 1M3 9l2-.5"/>',
  steth: '<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v2a4 4 0 0 0 8 0v-2"/><circle cx="19" cy="12" r="2"/>',
  thermo: '<path d="M10 14.5V4a2 2 0 0 1 4 0v10.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
  marteau: '<path d="M4 20l9-9"/><path d="M12.5 4.5l7 7-2.5 2.5-7-7z"/>',
  livre: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/><path d="M8 7h8M8 11h6"/>',
  eclair: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  roue: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  retour: '<path d="M15 5l-7 7 7 7"/>',
  croix: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  cadenas: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  note: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/>',
  bulle: '<path d="M4 5h16v10H9l-5 4z"/>',
  porte: '<path d="M6 21V3h11v18M3 21h18"/><circle cx="14" cy="12" r="1"/>',
  coeur: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  son: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
  muet: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/>',
  sonnette: '<path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 9V7M10 7h4"/>',
  radio: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 6v12M8.5 8.5c1.5.8 5.5.8 7 0M8 12c2 .8 6 .8 8 0M8.5 15.5c1.5.8 5.5.8 7 0"/>',
  tube: '<path d="M8 3h8M10 3v14.5a2 2 0 0 0 4 0V3"/><path d="M10 11h4"/>',
  poche: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M12 16.5V21M9.5 8h5M9.5 11.5h5"/>',
};
function ico(name, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

/* ---------- Thorax : foyers d'auscultation ---------- */
const THORAX_ZONES = [
  { id: 'aortique', x: 128, y: 104, label: 'Foyer aortique (2e EIC droit)' },
  { id: 'pulmonaire', x: 172, y: 104, label: 'Foyer pulmonaire (2e EIC gauche)' },
  { id: 'tricuspide', x: 162, y: 186, label: 'Foyer tricuspide (bord inférieur gauche du sternum)' },
  { id: 'mitral', x: 210, y: 184, label: 'Foyer mitral (apex)' },
  { id: 'carotides', x: 132, y: 22, label: 'Carotides (cou)' },
  { id: 'epigastre', x: 150, y: 236, label: 'Épigastre' },
];
function thoraxSVG(state = {}) {
  let s = `<rect width="300" height="300" fill="#e9dcc0"/>`;
  s += `<path d="M118,0 L118,40 C80,46 46,56 34,74 L28,300 L272,300 L266,74 C254,56 220,46 182,40 L182,0" fill="${SKINS[1]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<path d="M150,62 C120,58 92,56 60,58 M150,62 C180,58 208,56 240,58" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  s += `<rect x="140" y="64" width="20" height="134" rx="9" fill="${SKINS_SH[1]}" stroke="${INK}" stroke-width="2" opacity=".9"/><path d="M144,198 L150,214 L156,198" fill="${SKINS_SH[1]}" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) {
    const y = 82 + i * 25;
    s += `<path d="M139,${y} C116,${y + 2} 86,${y + 12} 56,${y + 34}" fill="none" stroke="${SKINS_SH[1]}" stroke-width="3"/><path d="M161,${y} C184,${y + 2} 214,${y + 12} 244,${y + 34}" fill="none" stroke="${SKINS_SH[1]}" stroke-width="3"/>`;
  }
  s += `<circle cx="96" cy="160" r="5" fill="#b77a63" stroke="${INK}" stroke-width="1.6"/><circle cx="204" cy="160" r="5" fill="#b77a63" stroke="${INK}" stroke-width="1.6"/>`;
  s += `<text x="16" y="292" class="svgt">D</text><text x="274" y="292" class="svgt">G</text>`;
  THORAX_ZONES.forEach((z) => {
    const st = state[z.id] || '';
    const fill = st === 'ok' ? 'rgba(78,120,60,.35)' : st === 'ko' ? 'rgba(150,40,35,.3)' : st === 'vu' ? 'rgba(60,90,120,.22)' : 'rgba(255,255,255,.25)';
    s += `<g class="zone" data-z="${z.id}" tabindex="0" role="button" aria-label="${esc(z.label)}"><circle cx="${z.x}" cy="${z.y}" r="17" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`;
    if (z.id === 'carotides') s += `<circle cx="168" cy="22" r="17" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`;
    s += `</g>`;
  });
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Thorax de face">${s}</svg>`;
}

/* ---------- Abdomen : 9 quadrants ---------- */
const ABDO_ZONES = [
  { id: 'hcd', nom: 'Hypocondre droit', c: 0, r: 0 }, { id: 'epi', nom: 'Épigastre', c: 1, r: 0 }, { id: 'hcg', nom: 'Hypocondre gauche', c: 2, r: 0 },
  { id: 'fd', nom: 'Flanc droit', c: 0, r: 1 }, { id: 'omb', nom: 'Région ombilicale', c: 1, r: 1 }, { id: 'fg', nom: 'Flanc gauche', c: 2, r: 1 },
  { id: 'fid', nom: 'Fosse iliaque droite', c: 0, r: 2 }, { id: 'hypo', nom: 'Hypogastre', c: 1, r: 2 }, { id: 'fig', nom: 'Fosse iliaque gauche', c: 2, r: 2 },
];
function abdomenSVG(state = {}, showNames = false) {
  const X = [44, 112, 188, 256], Y = [12, 96, 196, 286];
  let s = `<rect width="300" height="300" fill="#e9dcc0"/>`;
  s += `<path d="M40,0 C36,70 44,150 34,220 C30,256 42,286 60,300 L240,300 C258,286 270,256 266,220 C256,150 264,70 260,0Z" fill="${SKINS[1]}" stroke="${INK}" stroke-width="3"/>`;
  s += `<path d="M150,18 C122,36 86,70 52,94 M150,18 C178,36 214,70 248,94" fill="none" stroke="${SKINS_SH[1]}" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M46,214 C70,232 92,262 118,292 M254,214 C230,232 208,262 182,292" fill="none" stroke="${SKINS_SH[1]}" stroke-width="3"/>`;
  s += `<ellipse cx="150" cy="150" rx="5" ry="7" fill="${SKINS_SH[1]}" stroke="${INK}" stroke-width="2"/>`;
  s += `<g stroke="${INK}" stroke-width="1.6" stroke-dasharray="6 5" opacity=".7"><path d="M112,8 V292 M188,8 V292 M40,96 H260 M40,196 H262"/></g>`;
  ABDO_ZONES.forEach((z) => {
    const x = X[z.c], y = Y[z.r], w = X[z.c + 1] - x, h = Y[z.r + 1] - y;
    const st = state[z.id] || '';
    const fill = st === 'dl' ? 'rgba(150,40,35,.32)' : st === 'vu' ? 'rgba(60,90,120,.16)' : 'rgba(255,255,255,0)';
    s += `<g class="zone" data-z="${z.id}" tabindex="0" role="button" aria-label="${esc(z.nom)}"><rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="8" fill="${fill}"/>`;
    if (showNames || st) s += `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" class="svgt sm">${esc(showNames ? z.nom.replace('Fosse iliaque', 'F. iliaque').replace('Hypocondre', 'Hypoc.').replace('Région ', '') : '·')}</text>`;
    s += `</g>`;
  });
  s += `<text x="10" y="292" class="svgt">D</text><text x="280" y="292" class="svgt">G</text>`;
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Abdomen de face, 9 quadrants">${s}</svg>`;
}

/* ---------- Peau : nævus, zona, purpura, Lyell ---------- */
function naevusSet(seed, odd, n = 7, picked = -1, reveal = false) {
  const r = seeded(seed);
  const pos = [[60, 70], [150, 52], [238, 84], [96, 160], [198, 150], [64, 238], [170, 236], [248, 222]].slice(0, n);
  let s = `<rect width="300" height="300" fill="${SKINS[0]}"/><path d="M150,0 V300" stroke="${SKINS_SH[0]}" stroke-width="5" opacity=".6"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${(r() * 300).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(0.8 + r()).toFixed(1)}" fill="#b98b6a" opacity=".5"/>`;
  pos.forEach(([x, y], i) => {
    let g = '';
    if (i === odd) {
      let d = '';
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2, rr = 11 + r() * 9 * (k % 3 === 0 ? 1.2 : 0.7);
        d += (k ? 'L' : 'M') + (x + Math.cos(a) * rr * 1.15).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1);
      }
      g += `<path d="${d}Z" fill="#6e4329" stroke="#3a2016" stroke-width="1.4"/>`;
      g += `<ellipse cx="${x - 4}" cy="${y + 2}" rx="7" ry="5" fill="#2a1712"/><ellipse cx="${x + 6}" cy="${y - 4}" rx="5" ry="4" fill="#a04a3a" opacity=".85"/><circle cx="${x + 2}" cy="${y + 6}" r="3" fill="#5b5f72" opacity=".8"/>`;
    } else {
      const rr = 5 + r() * 3;
      g += `<circle cx="${x}" cy="${y}" r="${rr.toFixed(1)}" fill="#6b452e" stroke="#4a2c1c" stroke-width="1.2"/><circle cx="${x - 1}" cy="${y - 1}" r="${(rr * 0.45).toFixed(1)}" fill="#7d5438"/>`;
    }
    const ring = picked === i || (reveal && i === odd) ? `<circle cx="${x}" cy="${y}" r="27" fill="none" stroke="${i === odd ? '#4e7a3c' : '#96302a'}" stroke-width="3"/>` : '';
    s += `<g class="zone" data-z="${i}" tabindex="0" role="button" aria-label="Grain de beauté ${i + 1}"><circle cx="${x}" cy="${y}" r="26" fill="rgba(0,0,0,0)"/>${g}${ring}</g>`;
  });
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Dos du patient">${s}</svg>`;
}
/* Dos vu de derrière : le côté gauche du patient est à gauche de l'image */
function zonaSVG(side = 'D') {
  const r = seeded(77);
  let s = `<rect width="300" height="300" fill="#e9dcc0"/>`;
  s += `<path d="M60,0 C50,90 52,190 66,300 L234,300 C248,190 250,90 240,0Z" fill="${SKINS[1]}" stroke="${INK}" stroke-width="3"/>`;
  s += `<path d="M150,0 V300" stroke="${SKINS_SH[1]}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>`;
  s += `<g${side === 'D' ? ' transform="translate(300,0) scale(-1,1)"' : ''}>`;
  s += `<path d="M150,120 C120,130 92,148 64,176" stroke="#c9473d" stroke-width="40" fill="none" opacity=".18" stroke-linecap="round"/>`;
  [[138, 126], [116, 136], [96, 150], [78, 166]].forEach(([x, y]) => {
    s += `<ellipse cx="${x}" cy="${y}" rx="14" ry="10" fill="#d2584c" opacity=".55"/>`;
    for (let k = 0; k < 5; k++) {
      const vx = x - 8 + r() * 16, vy = y - 6 + r() * 12;
      s += `<circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="3.6" fill="#f4ecdc" stroke="#8a4a3a" stroke-width="1.1"/><circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r=".9" fill="#8a4a3a"/>`;
    }
  });
  s += `</g><text x="66" y="290" class="svgt sm">côté gauche</text><text x="180" y="290" class="svgt sm">côté droit</text>`;
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Dos vu de derrière : éruption en bande à ${side === 'D' ? 'droite' : 'gauche'}">${s}</svg>`;
}
function purpuraSVG(pressed = false) {
  const r = seeded(31);
  let s = `<rect width="300" height="300" fill="#e9dcc0"/>`;
  s += `<path d="M96,0 C84,90 92,170 110,300 L196,300 C214,170 220,90 206,0Z" fill="${SKINS[0]}" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 46; i++) s += `<circle cx="${(112 + r() * 82).toFixed(1)}" cy="${(10 + r() * 280).toFixed(1)}" r="${(1 + r() * 1.8).toFixed(1)}" fill="#7a2b4d"/>`;
  [[140, 80], [170, 150], [132, 210]].forEach(([x, y], k) => {
    let d = '';
    for (let j = 0; j < 10; j++) { const a = (j / 10) * Math.PI * 2, rr = j % 2 ? 6 : 13 + k * 2; d += (j ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1); }
    s += `<path d="${d}Z" fill="#5b1f45" stroke="#3a1230" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="4" fill="#24121c"/>`;
  });
  if (pressed) s += `<rect x="118" y="120" width="78" height="62" rx="6" fill="rgba(220,240,248,.45)" stroke="#5b7e8c" stroke-width="2.4"/><path d="M124,128 l20,0" stroke="#fff" stroke-width="3" opacity=".7"/>`;
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Jambe : taches rouge violacé">${s}</svg>`;
}
/* ---------- Purpura pétéchial (thrombopénie) ---------- */
function petechiesSVG() {
  const r = seeded(54);
  let s = `<rect width="300" height="300" fill="#e9dcc0"/>`;
  s += `<path d="M96,0 C84,90 92,170 110,300 L196,300 C214,170 220,90 206,0Z" fill="${SKINS[0]}" stroke="${INK}" stroke-width="3"/>`;
  [[126, 92, 24, 15], [178, 214, 20, 13]].forEach(([x, y, rx, ry]) => {
    s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#6d5a8c" opacity=".35"/><ellipse cx="${x + 3}" cy="${y + 2}" rx="${rx * 0.6}" ry="${ry * 0.6}" fill="#5a4a7a" opacity=".3"/>`;
  });
  for (let i = 0; i < 120; i++) {
    const y = 20 + r() * 270, x = 108 + r() * 92 + (y > 200 ? 4 : 0);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.9 + r() * 1.1).toFixed(1)}" fill="${r() < 0.5 ? '#9b2f45' : '#7a2b4d'}"/>`;
  }
  s += `<text x="14" y="290" class="svgt sm">pétéchies et ecchymoses</text>`;
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Jambe : purpura pétéchial et ecchymoses">${s}</svg>`;
}

/* ---------- Frottis sanguin vu au microscope ---------- */
const FROTTIS = ['normal', 'micro', 'macro', 'sphero', 'schizo', 'drepano', 'blastes', 'llc', 'mni', 'rouleaux', 'agregats', 'myelemie', 'hypereo'];
const FROTTIS_LBL = {
  normal: 'frottis normal', micro: 'globules rouges petits et pâles', macro: 'macrocytes et polynucléaire hypersegmenté', sphero: 'sphérocytes', schizo: 'schizocytes',
  drepano: 'drépanocytes', blastes: 'blastes', llc: 'petits lymphocytes et ombres de Gumprecht', mni: 'grands lymphocytes hyperbasophiles', rouleaux: 'hématies en rouleaux',
  agregats: 'agrégats plaquettaires', myelemie: 'myélémie et basophile', hypereo: 'polynucléaires éosinophiles',
};
function frottisSVG(kind = 'normal') {
  const k = FROTTIS.includes(kind) ? kind : 'normal';
  const r = seeded(500 + FROTTIS.indexOf(k) * 37);
  const RB = '#e2a39c', RBc = '#f3d6ce', RBs = '#c47c75', NU = '#5b3f86', NUd = '#3e2a63';
  const f = (n) => n.toFixed(1);
  const gr = (x, y, rad = 12.5, pal = 4.6, fill = RB) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${fill}" stroke="${RBs}" stroke-width="1"/>` + (pal ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(pal)}" fill="${RBc}"/>` : '');
  const plaq = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.6 + r() * 1.2)}" fill="#7d5aa6"/>`;
  const lobes = (x, y, n, rr = 5, ring = 8) => {
    let d = '', pts = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * (n > 4 ? 1.75 : 1.6) + 0.3; pts.push([x + Math.cos(a) * ring, y + Math.sin(a) * ring * 0.9]); }
    pts.forEach(([px, py], i) => { d += `<circle cx="${f(px)}" cy="${f(py)}" r="${rr}" fill="${NU}"/>`; if (i) d += `<path d="M${f(pts[i - 1][0])},${f(pts[i - 1][1])} L${f(px)},${f(py)}" stroke="${NU}" stroke-width="1.4"/>`; });
    return d;
  };
  const pnn = (x, y, n = 3) => n > 4
    ? `<circle cx="${f(x)}" cy="${f(y)}" r="22" fill="#efdbe1" stroke="#c9a9b6" stroke-width="1"/>` + lobes(x, y, n, 3.6, 12.5)
    : `<circle cx="${f(x)}" cy="${f(y)}" r="17" fill="#efdbe1" stroke="#c9a9b6" stroke-width="1"/>` + lobes(x, y, n, 5);
  const lympho = (x, y, rad = 11) => {
    let d = `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="#a9bde3"/><circle cx="${f(x + 0.6)}" cy="${f(y)}" r="${f(rad - 2.2)}" fill="${NU}"/>`;
    for (let i = 0; i < 6; i++) d += `<circle cx="${f(x - 5 + r() * 10)}" cy="${f(y - 5 + r() * 10)}" r="1.5" fill="${NUd}"/>`;
    return d;
  };
  const ombre = (x, y) => { let d = ''; for (let i = 0; i < 9; i++) d += `<circle cx="${f(x - 7 + r() * 14)}" cy="${f(y - 6 + r() * 12)}" r="${f(3 + r() * 3)}" fill="#8a76b5" opacity=".35"/>`; return d; };
  const blaste = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="19" fill="#9db3df" stroke="#7d95c8" stroke-width="1"/><circle cx="${f(x - 1)}" cy="${f(y)}" r="14.5" fill="#7c62b0"/><circle cx="${f(x - 4)}" cy="${f(y - 3)}" r="3" fill="#a493cf"/><circle cx="${f(x + 4)}" cy="${f(y + 4)}" r="2.6" fill="#a493cf"/>`;
  const hyperbaso = (x, y) => `<path d="M${f(x - 22)},${f(y)} C${f(x - 22)},${f(y - 22)} ${f(x + 6)},${f(y - 26)} ${f(x + 20)},${f(y - 12)} C${f(x + 30)},${f(y - 2)} ${f(x + 18)},${f(y + 22)} ${f(x)},${f(y + 20)} C${f(x - 12)},${f(y + 19)} ${f(x - 22)},${f(y + 12)} ${f(x - 22)},${f(y)}Z" fill="#5d82c6" stroke="#3f63a6" stroke-width="1.2"/><ellipse cx="${f(x - 6)}" cy="${f(y - 2)}" rx="10" ry="9" fill="${NU}"/>`;
  const sickle = (x, y, a) => `<path transform="rotate(${f(a)} ${f(x)} ${f(y)})" d="M${f(x - 17)},${f(y + 2)} Q${f(x)},${f(y - 16)} ${f(x + 17)},${f(y + 2)} Q${f(x)},${f(y - 6)} ${f(x - 17)},${f(y + 2)}Z" fill="#cf7b73" stroke="${RBs}" stroke-width="1"/>`;
  const frag = (x, y, a) => `<path transform="rotate(${f(a)} ${f(x)} ${f(y)})" d="M${f(x - 8)},${f(y + 6)} L${f(x)},${f(y - 9)} L${f(x + 9)},${f(y + 5)} Q${f(x)},${f(y + 1)} ${f(x - 8)},${f(y + 6)}Z" fill="#d98b84" stroke="${RBs}" stroke-width="1"/>`;
  const eo = (x, y) => { let d = `<circle cx="${f(x)}" cy="${f(y)}" r="16" fill="#f2c9a6" stroke="#d9a47c" stroke-width="1"/>`; for (let i = 0; i < 26; i++) d += `<circle cx="${f(x - 12 + r() * 24)}" cy="${f(y - 12 + r() * 24)}" r="1.8" fill="#e0773a"/>`; return d + `<circle cx="${f(x - 6)}" cy="${f(y)}" r="5" fill="${NU}"/><circle cx="${f(x + 6)}" cy="${f(y)}" r="5" fill="${NU}"/>`; };
  const baso = (x, y) => { let d = `<circle cx="${f(x)}" cy="${f(y)}" r="13" fill="#c8b7dc"/>`; for (let i = 0; i < 22; i++) d += `<circle cx="${f(x - 9 + r() * 18)}" cy="${f(y - 9 + r() * 18)}" r="2" fill="${NUd}"/>`; return d; };
  const myelo = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="18" fill="#f1d9cc" stroke="#d6b5a5" stroke-width="1"/><circle cx="${f(x + 4)}" cy="${f(y - 1)}" r="9.5" fill="${NU}"/>`;
  /* Cellules spéciales à placer, puis globules rouges autour */
  const special = [];
  const put = (x, y, rad, svg) => special.push({ x, y, rad, svg });
  if (k === 'normal') { put(110, 120, 18, pnn(110, 120)); }
  if (k === 'macro') { put(150, 150, 23, pnn(150, 150, 6)); }
  if (k === 'blastes') [[96, 100], [190, 120], [140, 200], [210, 210]].forEach(([x, y]) => put(x, y, 21, blaste(x, y)));
  if (k === 'llc') {
    [[90, 90], [150, 80], [210, 110], [100, 170], [170, 160], [230, 190], [130, 230], [70, 130]].forEach(([x, y]) => put(x, y, 12, lympho(x, y)));
    [[195, 225], [60, 200], [140, 125]].forEach(([x, y]) => put(x, y, 13, ombre(x, y)));
  }
  if (k === 'mni') [[100, 110], [196, 168], [120, 214]].forEach(([x, y]) => put(x, y, 26, hyperbaso(x, y)));
  if (k === 'myelemie') {
    put(90, 100, 18, pnn(90, 100)); put(210, 92, 18, pnn(210, 92, 4)); put(150, 216, 18, pnn(150, 216));
    put(150, 120, 19, myelo(150, 120)); put(222, 180, 19, myelo(222, 180)); put(80, 190, 14, baso(80, 190));
  }
  if (k === 'hypereo') [[100, 110], [200, 140], [130, 210]].forEach(([x, y]) => put(x, y, 17, eo(x, y)));
  if (k === 'agregats') [[110, 120], [196, 200]].forEach(([x, y]) => { let d = ''; for (let i = 0; i < 16; i++) d += plaq(x - 10 + r() * 20, y - 8 + r() * 16); put(x, y, 15, d); });
  let s = `<defs><clipPath id="frc-${k}"><circle cx="150" cy="150" r="136"/></clipPath></defs><rect width="300" height="300" fill="#231c19"/><circle cx="150" cy="150" r="138" fill="#f3e9dc" stroke="#4a3d34" stroke-width="4"/><g clip-path="url(#frc-${k})">`;
  const gap = k === 'micro' ? 25 : k === 'macro' ? 36 : 30;
  for (let gy = 22; gy < 290; gy += gap) for (let gx = 22; gx < 290; gx += gap) {
    const x = gx + (r() - 0.5) * gap * 0.5, y = gy + (r() - 0.5) * gap * 0.5;
    if (Math.hypot(x - 150, y - 150) > 140) continue;
    if (special.some((c) => Math.hypot(x - c.x, y - c.y) < c.rad + 12)) continue;
    const u = r();
    if (k === 'micro') s += gr(x, y, 7.5 + r() * 3.5, 4.5 + r() * 1.2, '#ebbab3');
    else if (k === 'macro') s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(15 + r() * 2)}" ry="${f(13 + r() * 2)}" fill="${RB}" stroke="${RBs}" stroke-width="1"/><circle cx="${f(x)}" cy="${f(y)}" r="3.4" fill="${RBc}"/>`;
    else if (k === 'sphero' && u < 0.45) s += gr(x, y, 9, 0, '#cf7b73');
    else if (k === 'schizo' && u < 0.3) s += frag(x, y, r() * 360);
    else if (k === 'drepano' && u < 0.32) s += sickle(x, y, r() * 360);
    else if (k === 'rouleaux' && u < 0.7) { const a = r() * 180; for (let j = 0; j < 4; j++) { const dx = Math.cos((a * Math.PI) / 180) * j * 6, dy = Math.sin((a * Math.PI) / 180) * j * 6; s += gr(x + dx, y + dy, 11.5, 0); } }
    else if (k === 'blastes' && u < 0.35) continue;
    else s += gr(x, y);
    if ((k === 'micro' && r() < 0.22) || r() < 0.06) s += plaq(x + 14, y + 13);
  }
  special.forEach((c) => { s += c.svg; });
  s += `</g><text x="150" y="296" text-anchor="middle" class="svgt sm" style="fill:#e9dcc0">× 1000</text>`;
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Frottis sanguin au microscope : ${FROTTIS_LBL[k]}">${s}</svg>`;
}

function lyellSVG() {
  const r = seeded(12);
  let s = `<rect width="300" height="300" fill="#e9dcc0"/>`;
  s += `<path d="M20,90 C80,70 220,66 290,84 L290,214 C220,232 80,236 20,214Z" fill="#c9675a" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 5; i++) {
    const x = 50 + i * 52 + r() * 10, y = 120 + r() * 50;
    let d = '';
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, rr = 16 + r() * 12; d += (k ? 'L' : 'M') + (x + Math.cos(a) * rr * 1.4).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1); }
    s += `<path d="${d}Z" fill="#e7a99a" stroke="#7b2f27" stroke-width="1.6"/><path d="M${x - 14},${y - 2} q8 -6 16 0 t16 0" fill="none" stroke="#a95a4c" stroke-width="1.3"/>`;
  }
  [[90, 102], [206, 196]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="#f1dcc7" stroke="#7b2f27" stroke-width="1.6"/><path d="M${x - 10},${y + 2} q10 5 20 0" fill="none" stroke="#c99a84" stroke-width="1.4"/>`; });
  s += `<text x="24" y="250" class="svgt sm">avant-bras et thorax : décollements en lambeaux</text>`;
  return `<svg class="diag" viewBox="0 0 300 300" role="img" aria-label="Peau décollée en lambeaux">${s}</svg>`;
}

/* ---------- Otoscopie ---------- */
function tympanSVG(type = 'normal') {
  let s = `<rect width="200" height="200" fill="#1c1411"/><circle cx="100" cy="100" r="92" fill="#5d3d2c"/><circle cx="100" cy="100" r="80" fill="#3a2419"/>`;
  if (type === 'normal') {
    s += `<defs><radialGradient id="tyN" cx="45%" cy="40%"><stop offset="0" stop-color="#e2ddd4"/><stop offset="1" stop-color="#a9a39a"/></radialGradient></defs>`;
    s += `<circle cx="100" cy="100" r="70" fill="url(#tyN)" stroke="#8a8378" stroke-width="2"/>`;
    s += `<path d="M96,44 L104,102" stroke="#f3efe6" stroke-width="7" stroke-linecap="round"/><path d="M96,44 L104,102" stroke="#cfc8bc" stroke-width="2"/>`;
    s += `<path d="M106,106 L150,146 L128,156Z" fill="#fffdf7" opacity=".9"/>`;
  } else {
    s += `<defs><radialGradient id="tyC" cx="50%" cy="55%"><stop offset="0" stop-color="#a89a88"/><stop offset="1" stop-color="#6e6152"/></radialGradient></defs>`;
    s += `<circle cx="100" cy="100" r="70" fill="url(#tyC)" stroke="#5a4e40" stroke-width="2"/>`;
    s += `<path d="M58,70 C70,40 130,40 146,68 C128,62 74,62 58,70Z" fill="#20160f"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${70 + i * 8},${58 + (i % 3) * 4} l6,-3 l4,5 l-5,4z" fill="#f4f1e8" stroke="#bdb6a8" stroke-width=".8"/>`;
    s += `<ellipse cx="100" cy="128" rx="34" ry="22" fill="#efe9dc" opacity=".55"/>`;
    s += `<path d="M60,118 q10 -8 18 2 q-8 10 -18 -2z M134,96 q10 -6 16 4 q-8 8 -16 -4z" fill="#fbf8f0" stroke="#d6cfc0" stroke-width="1"/>`;
  }
  return `<svg class="diag" viewBox="0 0 200 200" role="img" aria-label="Vue otoscopique du tympan">${s}</svg>`;
}

/* ---------- Petits objets du bureau ---------- */
function deskItems(rang) {
  let s = '';
  s += `<g class="it-bell" transform="translate(18,6)"><path d="M0,30 H44" stroke="${INK}" stroke-width="3"/><path d="M4,30 C4,12 40,12 40,30Z" fill="#c9a64a" stroke="${INK}" stroke-width="2.4"/><path d="M22,13 V7 M17,7 H27" stroke="${INK}" stroke-width="2.4"/><path d="M12,22 q6 -6 12 -6" stroke="#fff3c4" stroke-width="2" fill="none"/></g>`;
  if (rang >= 1) s += `<g transform="translate(76,4)"><path d="M2,6 H28 L25,32 H5Z" fill="#e9e1cf" stroke="${INK}" stroke-width="2.4"/><path d="M28,12 C38,12 38,24 27,24" fill="none" stroke="${INK}" stroke-width="2.4"/><path d="M6,10 H24" stroke="#5a3a24" stroke-width="3"/></g>`;
  if (rang >= 2) s += `<g transform="translate(-6,-28)" style="transform-box:fill-box"><path d="M282,36 L300,36 L297,62 L285,62Z" fill="#9b5a3c" stroke="${INK}" stroke-width="2.4"/><path d="M291,36 C282,20 270,16 266,6 C278,10 288,18 291,36 C292,18 300,8 312,4 C306,16 298,22 291,36" fill="#55794a" stroke="${INK}" stroke-width="2.2"/></g>`;
  if (rang >= 3) s += `<g transform="translate(232,0)"><path d="M6,30 C0,8 34,-2 38,16 C40,24 36,28 34,30Z" fill="#efe9da" stroke="${INK}" stroke-width="2.4"/><circle cx="17" cy="16" r="4" fill="${INK}"/><circle cx="29" cy="16" r="4" fill="${INK}"/><path d="M14,26 v4 M20,26 v4 M26,26 v4" stroke="${INK}" stroke-width="1.8"/></g>`;
  return `<svg class="deskitems" viewBox="0 0 320 40" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${s}</svg>`;
}
function posterSVG(rang) {
  let s = `<rect x="2" y="2" width="76" height="98" fill="#efe4c9" stroke="#3b2a20" stroke-width="4"/>`;
  s += `<path d="M40,20 C24,20 18,40 22,58 C25,72 34,78 40,82 C46,78 55,72 58,58 C62,40 56,20 40,20Z" fill="none" stroke="#6a3a2a" stroke-width="2"/>`;
  s += `<path d="M40,26 V78 M40,40 C34,44 30,52 28,62 M40,40 C46,44 50,52 52,62" fill="none" stroke="#6a3a2a" stroke-width="1.6"/>`;
  s += `<path d="M36,52 c-6 -6 -12 2 -6 8 l6 6 l6 -6 c6 -6 0 -14 -6 -8z" fill="#9b3a2e" opacity=".85"/>`;
  s += `<text x="40" y="94" text-anchor="middle" font-size="8" fill="#3b2a20" font-family="IM Fell English SC, serif">Anatomie</text>`;
  if (rang >= 4) s += `<rect x="86" y="18" width="56" height="42" fill="#f4ead3" stroke="#8a6a2a" stroke-width="4"/><text x="114" y="44" text-anchor="middle" font-size="8" fill="#3b2a20" font-family="IM Fell English SC, serif">Diplôme</text>`;
  return `<svg class="poster" viewBox="0 0 150 104" aria-hidden="true">${s}</svg>`;
}

/* ---------- Tampons encreurs ---------- */
function stampHTML(label, col = 'r', small = false) {
  return `<span class="stamp stamp-${col}${small ? ' sm' : ''}"><span>${esc(label)}</span></span>`;
}
function gradeStamp(g) {
  const col = g === 'A' || g === 'B' ? 'g' : g === 'C' ? 'o' : 'r';
  return `<span class="gstamp stamp-${col}"><b>${g}</b></span>`;
}
