/* ============ libre-vie.js — des patients qui ressemblent à des gens ============
   Chaque patient a un tempérament (bavard, laconique, anxieux, jovial, pressé, méfiant… et, rarement, désagréable),
   parfois une idée toute faite, et ne comprend pas forcément ton jargon. Ce qu'il dit en plus est du « bruit » de vraie
   consultation : ça ne change jamais les faits cliniques, et l'observation ne garde que les réponses utiles. */
const TEMPERAMENTS = [
  ['neutre', 33], ['bavard', 14], ['laconique', 12], ['anxieux', 14], ['jovial', 10], ['presse', 7], ['mefiant', 6], ['difficile', 4],
];
const SOIGNANT = /infirmi|aide-soignant|pharmacien|kin[ée]sith|ambulanci|secr[ée]taire m[ée]dical|m[ée]decin|sage-femme/i;

function genVie(P) {
  const rnd = seeded(hashStr(P.seed + ':vie'));
  let pool = TEMPERAMENTS;
  if (P.u) pool = pool.filter(([t]) => ['neutre', 'anxieux', 'laconique', 'difficile'].includes(t));
  if (P.age < 18) pool = pool.filter(([t]) => t !== 'difficile');
  const tot = pool.reduce((a, [, w]) => a + w, 0);
  let x = rnd() * tot, temp = 'neutre';
  for (const [t, w] of pool) { if ((x -= w) < 0) { temp = t; break; } }
  const croy = rnd() < 0.32 ? Math.floor(rnd() * CROYANCES.length) : -1;
  const soignant = SOIGNANT.test(P.job);
  if (temp === 'difficile' && !['douleur', 'angoisse'].includes(P.look.ex)) P.look = Object.assign({}, P.look, { ex: 'irrite' });
  return { temp, croy, soignant, rnd };
}

/* Bouts de conversation, sans contenu médical (ils ne doivent jamais contredire le tableau) */
const DIGRESSIONS = [
  'Remarquez, avec le temps qu\'il fait, tout le monde est malade en ce moment.',
  'Ma belle-sœur dit que je m\'écoute trop. Elle, elle ne va jamais chez le médecin.',
  'Pardon, je parle beaucoup quand je suis stressé{e}.',
  'J\'ai failli ne pas trouver le parking, d\'ailleurs. C\'est un vrai labyrinthe, votre hôpital.',
  'Mon chat m\'attend à la maison, il doit se demander où je suis passé{e}.',
  'Vous savez, j\'ai regardé une émission là-dessus l\'autre soir… enfin, je ne sais plus trop ce qu\'ils disaient.',
  'Excusez-moi, je m\'égare. Vous me demandiez quoi, déjà ? Ah oui.',
  'Mon petit-fils veut faire médecine, lui aussi. Il va me poser plein de questions, ce soir.',
];
const ANXIEUX = ['C\'est grave, docteur ?', '(Se frotte les mains.) Vous pensez que c\'est quelque chose de méchant ?', 'Je préfère que vous me disiez la vérité, hein.', '(Regarde la porte, puis vous.) Pardon, je suis un peu à cran.'];
const JOVIAL = ['Bon, au moins je fais vivre l\'hôpital !', 'Je vous préviens, je suis {douillet|douillette}.', '(Sourit.) Ma femme dit que je suis increvable. Enfin… on va voir.|(Sourit.) Mon mari dit que je suis increvable. Enfin… on va voir.', 'Ça me fait une sortie, remarquez.'];
const PRESSE = ['Ça va être encore long ? J\'ai quelqu\'un qui m\'attend.', '(Regarde son téléphone.) Pardon, je surveille l\'heure.', 'On peut faire vite ? Je dois repartir travailler.'];
const HESITE = ['Euh… ', 'Alors… ', 'Hmm… ', 'Attendez… '];
const DIFFICILE = ['(Soupire bruyamment.) ', 'Je l\'ai déjà dit à l\'infirmière… ', 'Encore des questions ? ', '(Sèchement.) '];
const DIFFICILE_ENTREE = [
  'Enfin ! Trois heures sur une chaise en plastique. Vous êtes l\'interne, c\'est ça ? J\'aurais préféré un vrai médecin.',
  '(Sans vous regarder.) Bon. On peut se dépêcher ? Personne ne m\'a rien dit depuis que je suis arrivé{e}.',
  'C\'est pas trop tôt. Vous savez depuis combien de temps j\'attends, là ?',
];
const CROYANCES = [
  'Ma voisine m\'a dit que c\'était sûrement le stress. Moi, je n\'y crois pas trop.',
  'J\'ai regardé sur internet hier soir… j\'ai lu des choses qui m\'ont fait peur.',
  'Chez nous, on n\'embête pas le médecin pour rien. Alors j\'ai attendu.',
  'Je n\'aime pas trop les médicaments, je préfère quand c\'est naturel.',
  'C\'est ma famille qui a insisté pour que je vienne. Moi, j\'aurais attendu que ça passe.',
  'Un ami m\'a dit qu\'il fallait surtout boire beaucoup d\'eau, alors j\'ai bu des litres.',
];

/* Habille la réponse brute avec la façon de parler du patient (affichage seulement) */
function voix(P, id, a, n) {
  const V = P.vie;
  if (!V || /^\(/.test(a) && a.length < 50) return a;
  const h = hashStr(P.seed + ':' + id);
  const pick = (arr) => fillP(arr[h % arr.length].split('|')[P.F ? arr[h % arr.length].split('|').length - 1 : 0], P);
  let out = a;
  if (L && L.hostile) out = pick(DIFFICILE) + out;
  else if ((V.temp === 'anxieux' || P.age >= 78) && h % 3 === 0 && !/^\(/.test(out)) out = pick(HESITE) + lowerFirst(out);
  if (V.croy >= 0 && (id === 'attentes' || id === 'inquiet')) out += ' ' + fillP(CROYANCES[V.croy], P);
  else if (V.temp === 'bavard' && h % 3 === 0) out += ' ' + pick(DIGRESSIONS);
  else if (V.temp === 'anxieux' && h % 4 === 1) out += ' ' + pick(ANXIEUX);
  else if (V.temp === 'jovial' && h % 4 === 2 && !P.u) out += ' ' + pick(JOVIAL);
  else if (V.temp === 'presse' && (n === 2 || n === 6)) out += ' ' + pick(PRESSE);
  else if (V.temp === 'laconique' && out.length > 70 && h % 2 === 0) out = '(Après un temps.) ' + out;
  return out;
}

/* Le jargon : un patient non soignant ne sait pas ce qu'est une « dyspnée » */
const JARGON = [
  ['dyspnee', 'une dyspnée', 'essoufflement'], ['asthenie', 'une asthénie', 'fatigue'], ['hematurie', 'une hématurie', 'du sang dans les urines'],
  ['melena', 'un méléna', 'des selles noires'], ['rectorragie', 'une rectorragie', 'du sang rouge dans les selles'], ['hematemese', 'une hématémèse', 'vomir du sang'],
  ['hemoptysie', 'une hémoptysie', 'cracher du sang'], ['prurit', 'un prurit', 'des démangeaisons'], ['ictere', 'un ictère', 'une jaunisse, la peau jaune'],
  ['cephalee', 'des céphalées', 'des maux de tête'], ['epistaxis', 'une épistaxis', 'des saignements de nez'], ['paresthesie', 'des paresthésies', 'des fourmillements'],
  ['dysurie', 'une dysurie', 'des brûlures en urinant'], ['pollakiurie', 'une pollakiurie', 'uriner souvent'], ['anorexie', 'une anorexie', 'une perte d\'appétit'],
  ['polydipsie', 'une polydipsie', 'avoir très soif'], ['polyurie', 'une polyurie', 'uriner beaucoup'], ['dysphagie', 'une dysphagie', 'avoir du mal à avaler'],
  ['odynophagie', 'une odynophagie', 'avoir mal en avalant'], ['arthralgie', 'des arthralgies', 'des douleurs des articulations'], ['myalgie', 'des myalgies', 'des douleurs dans les muscles'],
  ['pyrosis', 'un pyrosis', 'des brûlures qui remontent'], ['orthopnee', 'une orthopnée', 'être essoufflé allongé'], ['lipothymie', 'une lipothymie', 'un malaise'],
  ['adenopathie', 'des adénopathies', 'des ganglions'], ['diplopie', 'une diplopie', 'voir double'], ['acouphene', 'des acouphènes', 'des sifflements dans les oreilles'],
  ['hypoacousie', 'une hypoacousie', 'entendre moins bien'], ['otorrhee', 'une otorrhée', 'un écoulement de l\'oreille'], ['otalgie', 'une otalgie', 'avoir mal à l\'oreille'],
  ['metrorragie', 'des métrorragies', 'des saignements en dehors des règles'], ['menorragie', 'des ménorragies', 'des règles très abondantes'], ['meteorisme', 'un météorisme', 'le ventre gonflé'],
  ['tenesme', 'un ténesme', 'une envie d\'aller à la selle qui ne passe pas'], ['epreinte', 'des épreintes', 'des crampes avant d\'aller à la selle'], ['hemarthrose', 'une hémarthrose', 'du sang dans l\'articulation'],
  ['ecchymose', 'des ecchymoses', 'des bleus'], ['gingivorragie', 'des gingivorragies', 'les gencives qui saignent'], ['purpura', 'du purpura', 'des petites taches rouges'],
];
function jargonDe(nt) {
  for (const [rad, mot, simple] of JARGON) if (new RegExp(`\\s${rad}s?\\s`).test(nt)) return { rad, mot, simple };
  return null;
}
/* Le patient demande ce que veut dire le mot (au plus deux fois par consultation, pas pour un soignant) */
function libJargon(text, nt) {
  const P = L.P, j = jargonDe(nt);
  if (!j || !P.vie || P.vie.soignant || L.jargon[j.rad] || Object.keys(L.jargon).length >= 2) return false;
  L.jargon[j.rad] = 1;
  if (hashStr(P.seed + j.rad) % 100 >= (P.age >= 65 ? 90 : 65)) return false;
  libLog({ w: 'dr', t: text });
  const a = fillP(['Euh… ' + j.mot + ', c\'est quoi ?', 'Pardon, je ne connais pas ce mot-là. ' + j.mot.replace(/^./, (c) => c.toUpperCase()) + ', ça veut dire quoi ?', '(Fronce les sourcils.) ' + j.mot.replace(/^./, (c) => c.toUpperCase()) + ' ? Je ne suis pas médecin, moi.'][hashStr(j.rad) % 3], P);
  libLog({ w: 'pt', t: a }); say(a, pnameL());
  libNote(`Avec des mots simples : « ${j.mot.replace(/^(une|un|des|du) /, '')} » → « ${j.simple} ».`);
  return true;
}

/* Patient désagréable : l'empathie ou la reformulation le désamorce */
const EMPATHIE_RE = /\s(je comprends|je vous comprends|desole|desolee|excusez moi pour|pardon pour l attente|navre|navree|merci de votre patience|merci pour votre patience|je suis la pour vous|je vous ecoute|ca a du etre long|l attente a ete longue)\s/;
function libApaise(par) {
  if (!L.hostile) return false;
  L.hostile = false; L.apaise = par;
  const a = fillP(['({Il} souffle.) …Bon. Excusez-moi. J\'ai mal, je suis fatigué{e}, et personne ne me disait rien.', '(Se radoucit.) Oui… Pardon de m\'être énervé{e}. Allez-y, je vous écoute.'][hashStr(L.P.seed) % 2], L.P);
  libLog({ w: 'pt', t: a }); say(a, pnameL());
  toast('Le patient s\'apaise : bien joué, tu ne l\'as pas pris pour toi.', 'ok');
  return true;
}
