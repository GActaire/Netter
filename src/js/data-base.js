/* ============ data-base.js — services, règles du Patron, rangs, objectifs ============ */
const SERVICES = [
  { id: 'general', nom: 'Sémiologie générale', ab: 'SÉMIO', col: '#3f6b63', cours: 'Intro au raisonnement clinique · Introduction à la sémiologie (relation médecin-patient)' },
  { id: 'pneumo', nom: 'Pneumologie', ab: 'PNEUMO', col: '#4f6a8a', cours: "Initiation à l'examen pneumologique" },
  { id: 'cardio', nom: 'Cardiologie', ab: 'CARDIO', col: '#8f2d2a', cours: "Initiation à l'examen cardiologique" },
  { id: 'neuro', nom: 'Neurologie', ab: 'NEURO', col: '#5f4a76', cours: 'Examen neurologique' },
  { id: 'rhumato', nom: 'Rhumatologie', ab: 'RHUMATO', col: '#7a5634', cours: 'Sémiologie rhumatologique 1 et 2' },
  { id: 'derma', nom: 'Dermatologie', ab: 'DERMATO', col: '#a35a4c', cours: 'Sémiologie dermatologique' },
  { id: 'hge', nom: 'Hépato-gastro', ab: 'HGE', col: '#8c6d22', cours: 'Initiation HGE' },
  { id: 'chir', nom: 'Chirurgie digestive', ab: 'CHIR DIG', col: '#46683f', cours: 'Chirurgie digestive (examen de l\'appareil digestif)' },
  { id: 'orl', nom: 'ORL', ab: 'ORL', col: '#2f6170', cours: "Initiation à l'examen ORL" },
  { id: 'hemato', nom: 'Hématologie', ab: 'HÉMATO', col: '#7a2335', cours: 'Hématopoïèse · Érythropoïèse · Insuffisance médullaire · SMP · Lymphocytes · Myélome (UE23)' },
  { id: 'ih', nom: 'Immuno-hématologie', ab: 'IMMUNO-HÉMATO', col: '#3a4f7a', cours: 'Immuno-hématologie 1, 2 et 3 : groupes, RAI, grossesse, transfusion (UE23)' },
  { id: 'hemostase', nom: 'Hémostase', ab: 'HÉMOSTASE', col: '#a1384e', cours: 'Coagulation · Régulation et fibrinolyse · Médicaments de l\'hémostase (UE23)' },
];
const SERV = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

const REGLES = [
  { id: 'r1', s: '*', t: 'Consentement et hygiène des mains avant chaque examen. Quatre plus. Toujours.' },
  { id: 'r2', s: '*', t: 'On commence par une question ouverte. Le patient parle, toi tu écoutes.' },
  { id: 'r3', s: '*', t: 'Le motif, c\'est un symptôme. Jamais un diagnostic.' },
  { id: 'r4', s: '*', t: 'Sans conclusion, c\'est comme si tu n\'avais rien fait.' },
  { id: 'r5', s: 'general', t: 'Le patient vient avec une question. Il repart avec la réponse, et avec son inquiétude réglée.' },
  { id: 'r6', s: 'pneumo', t: 'En détresse respiratoire, on ne bavarde pas : signes de lutte, signes de faillite, et on agit.' },
  { id: 'r7', s: 'cardio', t: 'Douleur thoracique : d\'abord la gravité (PIED), ensuite la fréquence.' },
  { id: 'r8', s: 'cardio', t: 'Les foyers d\'auscultation, tu les sais par cœur. Tu les sauras toute ta vie.' },
  { id: 'r9', s: 'neuro', t: 'HTIC et syndrome méningé : tu les repères AVANT de sortir le marteau à réflexes.' },
  { id: 'r10', s: 'neuro', t: 'En neuro, on pense bilatéral et comparatif.' },
  { id: 'r11', s: 'rhumato', t: 'Toute monoarthrite est septique jusqu\'à preuve du contraire. Et pas d\'antibiotique avant la ponction.' },
  { id: 'r12', s: 'rhumato', t: 'Mécanique ou inflammatoire ? C\'est la première question, à chaque douleur.' },
  { id: 'r13', s: 'derma', t: 'Un verre peut sauver une vie : vitropression. L\'érythème s\'efface, le purpura non.' },
  { id: 'r14', s: 'hge', t: 'Le paracétamol masque la fièvre, les bêtabloquants masquent la tachycardie. Demande.' },
  { id: 'r15', s: 'hge', t: 'Mal au ventre ne veut pas dire problème de ventre. Pense au cœur.' },
  { id: 'r16', s: 'chir', t: 'On ausculte avant de palper. Et on palpe en partant de la zone la moins douloureuse.' },
  { id: 'r17', s: 'chir', t: 'Orifices herniaires : palpation systématique. Même ceux qu\'on oublie.' },
  { id: 'r18', s: 'orl', t: 'TILT pour décrire, VITA pour chercher, ASPECT pour conclure.' },
  { id: 'r19', s: 'orl', t: 'Vasculaire en premier, diabète jamais oublié.' },
  { id: 'r20', s: 'hemato', t: 'Anémie microcytaire : ferritine et CRP. Le reste, le labo te le renvoie.' },
  { id: 'r21', s: 'hemato', t: 'Neutropénie et fièvre : antibiotiques par voie veineuse, dans l\'heure. On réfléchit après.' },
  { id: 'r22', s: 'hemato', t: 'Une thrombopénie ? Regarde le frottis avant de t\'affoler : l\'EDTA fait des agrégats.' },
  { id: 'r23', s: 'hemato', t: 'Toute rate palpable est pathologique.' },
  { id: 'r24', s: 'ih', t: 'Le bon produit au bon patient. Contrôle ultime au lit, même en urgence.' },
  { id: 'r25', s: 'ih', t: 'Un anticorps un jour, un anticorps toujours.' },
  { id: 'r26', s: 'ih', t: 'Un incident pendant une transfusion : on arrête, on garde la voie veineuse, on appelle.' },
  { id: 'r27', s: 'hemostase', t: 'L\'INR, c\'est pour surveiller les AVK. Rien d\'autre.' },
  { id: 'r28', s: 'hemostase', t: 'D-dimères négatifs, tu exclus. Positifs, tu n\'affirmes rien.' },
  { id: 'r29', s: 'hemostase', t: 'Hémarthrose ou hématome profond : bilan de coagulation.' },
];

const RANGS = [
  { xp: 0, t: 'Externe de 2e année' },
  { xp: 250, t: 'Externe' },
  { xp: 700, t: 'Externe aguerri' },
  { xp: 1400, t: 'Interne' },
  { xp: 2400, t: 'Chef de clinique' },
  { xp: 3800, t: 'Successeur du Patron' },
];
const DECOS = ['', 'la tasse de café', 'la plante verte', 'le crâne d\'anatomie', 'le diplôme encadré', 'le bureau du Patron (presque)'];
function rangDe(xp) { let i = 0; RANGS.forEach((r, k) => { if (xp >= r.xp) i = k; }); return i; }

const OBJECTIFS = [
  { id: 'consent', t: 'Hygiène des mains et consentement à CHAQUE patient examiné.', xp: 40, ok: (R) => R.every((r) => r.prepOk || !r.examine) },
  { id: 'inutile', t: 'Zéro question ou examen inutile de toute la garde.', xp: 40, ok: (R) => R.every((r) => r.inutiles === 0) },
  { id: 'notes', t: 'Au moins 80 % de bonnes « traductions » sémiologiques.', xp: 40, ok: (R) => { const t = R.reduce((a, r) => a + r.notesTot, 0), o = R.reduce((a, r) => a + r.notesOk, 0); return t > 0 && o / t >= 0.8; } },
  { id: 'gradeB', t: 'Aucune note en dessous de B.', xp: 50, ok: (R) => R.every((r) => r.grade === 'A' || r.grade === 'B') },
  { id: 'recours', t: 'Ne pas m\'appeler une seule fois. Débrouille-toi.', xp: 30, ok: (R) => R.every((r) => !r.recours) },
];

/* Accueil : 1 bonne formule + 2 mauvaises tirées au hasard */
const ACCUEIL_BON = {
  t: (civ, nom, dr) => `« Bonjour ${civ} ${nom}, je suis ${dr}, le médecin qui va vous voir. Qu'est-ce qui vous amène aujourd'hui ? »`,
  e: 'Saluer par son nom, se présenter, poser une question ouverte : le combo du cours.',
};
const ACCUEIL_MAUVAIS = [
  { t: () => '« Salut ! Alors, c\'est quoi le souci ? »', e: 'On vouvoie (sauf enfant/ado), on dit Monsieur/Madame et on se présente.' },
  { t: () => '« Vous avez mal où, exactement ? »', e: 'Question fermée d\'emblée : on commence par une question ouverte pour laisser le patient exprimer son motif.' },
  { t: () => '(Les yeux sur l\'ordinateur) « Nom, prénom, motif ? »', e: 'L\'ordinateur est une menace pour la relation : regarde ton patient, présente-toi.' },
  { t: () => '(Debout, bras croisés, assis sur son lit) « Bon, on fait vite ? »', e: 'Assis en face, au même niveau, sans croiser les bras : la posture fait partie de la relation.' },
];

const SECTIONS = {
  hdm: 'Histoire de la maladie',
  atcd: 'Antécédents',
  ttt: 'Traitements',
  vie: 'Mode de vie',
  att: 'Attentes',
  comm: 'Communication',
};
const EXAM_CATS = {
  const: { t: 'Constantes', i: 'thermo' },
  insp: { t: 'Inspection', i: 'oeil' },
  palp: { t: 'Palpation', i: 'main' },
  perc: { t: 'Percussion', i: 'doigt' },
  ausc: { t: 'Auscultation', i: 'steth' },
  man: { t: 'Manœuvres et examens', i: 'marteau' },
};

/* Outils de communication (cours relation médecin-patient) */
const COMM = [
  { id: 'reformuler', t: 'Reformuler ce qu\'il vient de dire', e: 'Reformulation : le patient se sent écouté et compris.' },
  { id: 'empathie', t: '« Je comprends que ce soit difficile pour vous. »', e: 'Empathie : comprendre et envisager son émotion, sans la partager à titre personnel.' },
  { id: 'silence', t: 'Respecter un silence', e: 'Le silence laisse au patient le temps de réfléchir et de libérer ses émotions.' },
];

const PATRON = {
  A: ['Rien à redire. Ça m\'agace un peu.', 'Propre. Continue comme ça et tu me piques mon bureau.', 'Excellent. Je retire ce que j\'ai dit sur ta promo.'],
  B: ['Bien. Quelques trous, mais ce patient est entre de bonnes mains.', 'Solide. Relis la fiche et tu seras imbattable.'],
  C: ['Passable. Le patient s\'en sortira, mais pas grâce à toi.', 'Moyen. Relis ton cours, puis reviens me voir.'],
  D: ['Insuffisant. Ce patient a eu de la chance.', 'On reprend les bases demain. À 7 h.'],
  E: ['Je n\'ai pas de mots. Enfin si, mais ils ne sont pas polis.', 'Rends ta blouse. Non, je plaisante. Relis tout, vraiment tout.'],
};

const TAGS = {
  A: { t: 'Rang A', cls: 'tag-a', d: 'Marqué « rang A » dans la ronéo' },
  B: { t: 'Rang B', cls: 'tag-b', d: 'Marqué « rang B » dans la ronéo' },
  '+++': { t: '+++', cls: 'tag-p', d: 'Le prof a insisté (+++, « attention », « par cœur », « tombe à l\'exam »)' },
  ECOS: { t: 'ECOS', cls: 'tag-e', d: 'Cité comme attendu aux ECOS' },
};
