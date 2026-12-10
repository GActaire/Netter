/* ============ libre-modeles-2.js — nouveaux syndromes : thorax, cœur, neurologie, rhumatologie ============ */
const FICHES_L = {
  trio: { t: 'Liquide ou air dans la plèvre : pleurésie et pneumothorax', src: 'Initiation à l\'examen pneumologique', p: [
    ['Pneumonie (condensation) : vibrations vocales augmentées, matité, souffle tubaire et crépitants', '+++'],
    ['Pleurésie (liquide) : vibrations vocales diminuées ou abolies, matité, murmure vésiculaire diminué ou aboli', '+++'],
    ['Pneumothorax (air) : vibrations vocales abolies, sonorité exagérée (hypertympanisme), murmure vésiculaire aboli', '+++'],
    ['Frottement pleural : bruit râpeux aux deux temps, « frottement de cuir »', ''],
    ['Souffle amphorique (comme sur un goulot de bouteille) : pneumothorax complet', ''],
    ['Une pneumonie peut se compliquer d\'une pleurésie ou d\'un pneumothorax', '']] },
  oap: { t: 'Œdème pulmonaire : l\'eau dans les alvéoles', src: 'Initiation à l\'examen pneumologique · cardiovasculaire', p: [
    ['Expectorations rosées et mousseuses (saumonées) : évocatrices d\'un œdème aigu pulmonaire', '+++'],
    ['Crépitants fins en fin d\'inspiration : symétriques aux bases dans l\'œdème pulmonaire, asymétriques dans la pneumonie', '+++'],
    ['Orthopnée : besoin de dormir assis, sinon étouffement', ''],
    ['Dyspnée NYHA : 1 aucune, 2 gros efforts, 3 efforts modérés (moins de deux étages), 4 au repos', ''],
    ['Cyanose : coloration bleutée de la peau et des lèvres, baisse de l\'oxygénation des tissus', '']] },
  thorax: { t: 'Douleur thoracique : la gravité d\'abord (PIED)', src: 'Initiation à l\'examen pneumologique · HGE', p: [
    ['Gravité, PIED : Pneumothorax, Pneumopathie, Pleurésie, Péricardite, IDM, Embolie pulmonaire, Dissection aortique', '+++'],
    ['SCA : douleur en étau derrière le sternum, irradiant vers la mâchoire, l\'épaule et le bras, soulagée par la trinitrine ; ECG en urgence', '+++'],
    ['Péricardite : douleur précordiale augmentée par l\'inspiration, la toux et le décubitus, soulagée assis penché en avant, sans irradiation ; frottement péricardique', '+++'],
    ['Dissection aortique : douleur brutale, intense, transfixiante, irradiant vers le dos et les lombes ; asymétrie de pression ou de pouls ; angioscanner', '+++'],
    ['Fréquence, BROC-P : Bronchite, RGO, Œsophagite-ulcère, Costal, Pneumomédiastin', '']] },
  vasc: { t: 'Examen vasculaire des membres inférieurs', src: 'Initiation à l\'examen physique cardiovasculaire', p: [
    ['AOMI : patients fumeurs ou diabétiques, douleurs des jambes à la marche', '+++'],
    ['Pouls pédieux et tibiaux postérieurs abolis quand l\'artériopathie est marquée', '+++'],
    ['Peau : température (dos des doigts), orteils bleus ou pourpres, ulcérations des orteils (ischémie)', ''],
    ['Souffle fémoral : artère rétrécie, écoulement turbulent', ''],
    ['TVP : douleur du mollet, œdème unilatéral (≥ 3 cm de différence), chaleur, veines superficielles dilatées', '+++'],
    ['Signe de Homans : douleur du mollet à la dorsiflexion du pied, peu sensible et peu spécifique (« il faut le connaître »)', '+++']] },
  reflux: { t: 'Brûlures : reflux ou ulcère ?', src: 'Initiation HGE · examen pneumologique', p: [
    ['Reflux : pyrosis, brûlure rétrosternale qui remonte, aggravée en se penchant en avant', '+++'],
    ['Le reflux est aggravé par les repas ; l\'ulcère est plutôt soulagé par l\'alimentation', '+++'],
    ['Pas besoin d\'examen complémentaire pour un reflux typique', ''],
    ['Toux nocturne : penser asthme et reflux', '']] },
  equilibre: { t: 'Les troubles de l\'équilibre', src: 'Examen neurologique', p: [
    ['Cérébelleux : marche élargie et instable, hypermétrie, adiadococinésie, tremblement intentionnel, hypotonie', '+++'],
    ['Cérébelleux : les signes sont les mêmes yeux ouverts ou fermés ; pas de déficit moteur ni sensitif', '+++'],
    ['Cordonal postérieur : instabilité aggravée par la fermeture des yeux ; signe de Lhermitte ; sensibilité profonde touchée, thermo-algique respectée', '+++'],
    ['Vestibulaire périphérique : vertige rotatoire, nausées, nystagmus, déviation toujours du même côté (Fukuda, marche en étoile)', ''],
    ['Exemple de cause carentielle : sclérose combinée de la moelle par carence en vitamine B12', '']] },
  moteur: { t: 'Déficits moteurs : où est la lésion ?', src: 'Examen neurologique', p: [
    ['Neurogène périphérique : paralysie flasque, hypotonie, réflexes diminués ou abolis, amyotrophie, crampes, fasciculations', '+++'],
    ['Myasthénique : fatigabilité anormale à l\'effort, déficit fluctuant, plus marqué le soir ; yeux surtout, mais aussi voix, déglutition, mastication, respiration', '+++'],
    ['Myogène : déficit symétrique, à prédominance proximale (racines), marche dandinante, hyperlordose, sans trouble sensitif', '+++'],
    ['Pyramidal : réflexes vifs, diffusés, polycinétiques ; signe de Babinski', '']] },
  goutte: { t: 'La goutte', src: 'Sémiologie rhumatologique 2', p: [
    ['Terrain : surpoids, contexte familial, syndrome métabolique (risque cardiovasculaire à dépister)', ''],
    ['Accès aigu : la nuit, le drap devient insupportable ; d\'abord le gros orteil (MTP1)', '+++'],
    ['Maximum en moins de 24 h, résolution spontanée en quelques jours', ''],
    ['Hyperuricémie : seuil > 360 µmol/L (60 mg/L)', '+++'],
    ['Goutte chronique : polyarticulaire, tophus (hélix, pouce), lithiases rénales', ''],
    ['Devant un épanchement articulaire récent : ponction avant tout antibiotique (cellules, germes, cristaux)', '+++']] },
  meca: { t: 'Douleur mécanique ou inflammatoire', src: 'Sémiologie rhumatologique 1', p: [
    ['Mécanique : diurne, aggravée par l\'effort, calmée par le repos, sensible au paracétamol, dérouillage < 30 min', '+++'],
    ['Inflammatoire : nocturne (réveil en fin de nuit), sans lien avec l\'effort, dérouillage > 30 min, répond aux anti-inflammatoires', '+++'],
    ['Arthrose digitale : Heberden (IPD) et Bouchard (IPP), métacarpo-phalangiennes respectées', '+++'],
    ['Polyarthrite rhumatoïde : MCP et IPP ; les IPD sont épargnées', '+++'],
    ['Le plus important : l\'horaire, le lien avec l\'effort, la durée du dérouillage', '']] },
  spa: { t: 'Spondyloarthrites', src: 'Sémiologie rhumatologique 1 et 2', p: [
    ['Famille de maladies avec atteintes extra-articulaires : peau (psoriasis unguéal), tube digestif, yeux (uvéite)', '+++'],
    ['HLA-B27 : 95 % des spondyloarthrites axiales', ''],
    ['Douleur inflammatoire : réveil en fin de nuit, dérouillage > 30 min, pas aggravée par l\'effort', '+++'],
    ['Retard diagnostique de 6 à 8 ans : y penser chez l\'adulte jeune qui a mal au dos', ''],
    ['L\'IRM permet le diagnostic avant les signes radiographiques (sacro-iliite)', '']] },
  drapeaux: { t: 'Radiculalgie : commune ou symptomatique ?', src: 'Sémiologie rhumatologique 2', p: [
    ['Commune : douleur mécanique, 30-50 ans, antécédents de lumbago, une seule racine (L5 ou S1)', '+++'],
    ['Drapeaux rouges : altération de l\'état général, fièvre, CRP élevée, âge > 50 ans', '+++'],
    ['Antécédent de cancer (sein, poumon, prostate, thyroïde, rein), infection, immunodépression, drogue', '+++'],
    ['Douleur inflammatoire, plusieurs racines, troubles sphinctériens (queue de cheval)', '+++'],
    ['Un drapeau rouge impose de poursuivre les examens (imagerie)', '']] },
  osteo: { t: 'Fracture vertébrale : ostéoporose ou drapeau rouge ?', src: 'Sémiologie rhumatologique 2', p: [
    ['Perte de taille > 4 cm : tassement vertébral pathologique (le tassement des disques n\'excède pas 2 cm)', '+++'],
    ['Mesurer le patient et comparer à sa taille à 20 ans', ''],
    ['Toujours chercher les drapeaux rouges avant de conclure à une ostéoporose banale', '+++'],
    ['Tassement sous T5 (T12, L1…) : plutôt ostéoporotique ; au-dessus de T5 : penser cancer', '+++'],
    ['Ménopause précoce : avant 40 ans (dès 45 ans d\'un point de vue osseux)', '']] },
};

MOD('pleuresie', {
  s: 'pneumo', age: [45, 80], diff: 2, look: { ex: 'fatigue' }, main: ['dyspnee', 'dl_thorax', 'douleur'],
  motif: 'Essoufflement et douleur du côté',
  ouv: 'On m\'a soigné{e} pour une pneumonie il y a dix jours, mais depuis quelques jours je m\'essouffle de plus en plus, et j\'ai mal sur le côté {cd}.',
  A: {
    debut: 'Ça s\'aggrave depuis trois ou quatre jours, petit à petit.', evol: 'De plus en plus essoufflé{e}.', dyspnee: 'Je m\'essouffle en marchant, même à plat. Avant ma pneumonie, j\'allais bien.',
    dl_thorax: 'Sur le côté {cd}, en bas. Ça me pique quand je respire à fond ou quand je tousse.', dl_siege: 'En bas, sur le côté {cd}.', dl_fact: 'Ça pique quand je respire à fond, quand je tousse.',
    dl_type: 'Comme un point qui pique.', toux: 'Une petite toux, sèche.', crachats: 'Presque plus.', fievre: 'Encore un peu le soir, 38.',
    atcd: 'Une pneumonie il y a dix jours, soignée par antibiotiques.', ttt: 'J\'ai fini mes antibiotiques il y a trois jours.', hemoptysie: 'Non.',
    tabac: 'J\'ai arrêté il y a des années.', sommeil: 'Je dors mieux un peu calé{e}.',
  },
  K: ['debut|evol', 'dyspnee', 'dl_thorax|dl_siege|dl_fact', 'fievre', 'atcd|ttt'],
  E: { constantes: { FC: 98, FR: 24, SpO2: 93, T: 38.0 }, insp_thorax: 'Respiration un peu rapide, l\'hémithorax {cd} bouge moins, pas de signe de faillite.', vv: 'Vibrations vocales abolies à la base {cdf}.', perc_thorax: 'Matité franche de la base {cdf}.', ausc_pulm: 'Murmure vésiculaire aboli à la base {cdf}. Au-dessus, un frottement râpeux aux deux temps, comme du cuir.' },
  KE: ['constantes', 'vv', 'perc_thorax', 'ausc_pulm'],
  dx: ['Pleurésie', 'Épanchement pleural liquidien', 'Syndrome d\'épanchement pleural liquidien', 'Épanchement pleural'], part: ['Pneumonie', 'Pneumothorax', 'Syndrome de condensation pulmonaire'],
  o: { urgence: 1, avis: 0.75, domicile: 0 }, fiche: 'trio',
  ind: 'Une complication de pneumonie : le trio vibrations vocales, percussion, auscultation te dira si c\'est de l\'air, du liquide ou du solide.',
});

MOD('pneumothorax', {
  s: 'pneumo', age: [18, 45], u: 11, look: { ex: 'angoisse' }, main: ['dl_thorax', 'douleur', 'dyspnee'],
  motif: 'Douleur thoracique brutale et gêne respiratoire',
  ouv: 'D\'un coup, tout à l\'heure, j\'ai eu un coup de poignard dans le côté {cd} de la poitrine, et depuis je respire mal.',
  A: {
    debut: 'D\'un coup, il y a deux heures, assis{e} devant mon ordinateur.', dl_type: 'Comme un coup de poignard.', dl_thorax: 'Sur le côté {cd} de la poitrine, ça a été brutal.',
    dl_siege: 'Le côté {cd} de la poitrine.', dl_fact: 'C\'est pire quand j\'inspire fort.', dl_irr: 'Un peu vers l\'épaule, je crois.', dyspnee: 'Oui, je n\'arrive pas à respirer à fond.',
    toux: 'Une petite toux sèche depuis tout à l\'heure.', fievre: 'Non.', hemoptysie: 'Non.', trauma: 'Non, rien du tout, je ne faisais rien.',
    episodes: 'C\'est la première fois.', atcd: 'Rien.', palpit: 'Mon cœur bat vite, oui.', mollet: 'Non, mes jambes vont bien.', voyage: 'Non.',
  },
  K: ['debut', 'dl_type|dl_thorax|dl_siege', 'dyspnee', 'trauma', 'fievre|toux'],
  E: { constantes: { FC: 108, FR: 24, SpO2: 94 }, insp_thorax: 'L\'hémithorax {cd} bouge moins ; respiration rapide, sans signe de faillite.', vv: 'Vibrations vocales abolies du côté {cd}.', perc_thorax: 'Sonorité exagérée (hypertympanisme) du côté {cd}.', ausc_pulm: 'Murmure vésiculaire aboli du côté {cd}. Un souffle comme quand on souffle sur un goulot de bouteille.', mollets: 'Mollets souples, indolores, symétriques.' },
  KE: ['constantes', 'vv', 'perc_thorax', 'ausc_pulm'],
  dx: ['Pneumothorax', 'Pneumothorax spontané', 'Épanchement pleural gazeux', 'Syndrome d\'épanchement pleural gazeux'], part: ['Pleurésie', 'Embolie pulmonaire', 'Péricardite'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'trio',
  ind: 'Douleur thoracique brutale : pense gravité (PIED). Le trio de l\'examen pulmonaire fera la différence.',
});

MOD('oap', {
  s: 'cardio', age: [66, 88], u: 10, diff: 2, look: { ex: 'angoisse', sg: ['sueurs', 'cyanose'] }, main: ['dyspnee'],
  motif: 'Étouffement brutal cette nuit',
  ouv: 'Cette nuit je me suis réveillé{e} en train d\'étouffer, j\'ai dû m\'asseoir au bord du lit. Et je crache une mousse rosée…',
  A: {
    debut: 'Cette nuit, vers 3 h, d\'un coup. Depuis quelques jours je dormais déjà avec deux oreillers.', dyspnee: 'J\'étouffe dès que je m\'allonge. Même assis{e}, j\'ai du mal.',
    sommeil: 'Impossible de rester à plat : j\'étouffe. Je dors assis{e} depuis quelques jours.', crachats: 'Une mousse rose, comme du saumon. Ça m\'a fait peur.',
    toux: 'Je tousse depuis cette nuit.', dl_thorax: 'Non, pas vraiment de douleur.', douleur: 'Non, pas de douleur.', fievre: 'Non.', hemoptysie: 'C\'est rose, mousseux… je ne sais pas si c\'est du sang.',
    oedemes: 'Un peu les chevilles le soir, rien de plus.', atcd: 'Un infarctus il y a six ans. Et de la tension.', ttt: 'Mes cachets du cœur… je les oublie souvent ces derniers temps.',
    palpit: 'Mon cœur bat vite.', tabac: 'J\'ai arrêté après mon infarctus.',
  },
  K: ['debut', 'sommeil|dyspnee', 'crachats|hemoptysie', 'atcd', 'ttt'],
  E: { constantes: { PA: '172/96', FC: 118, FR: 30, SpO2: 88, T: 36.9 }, aspect: 'Assis{e} au bord du brancard, en sueurs, lèvres bleutées, respire vite.', insp_thorax: 'Respiration rapide, tirage, sueurs, cyanose des lèvres.', ausc_pulm: 'Crépitants fins aux deux bases, symétriques, qui remontent haut dans les deux champs.', ausc_cardio: 'Rythme rapide et régulier, un bruit de galop.', omi: 'Discrets œdèmes des chevilles.', tj: 'Pas de turgescence jugulaire nette.' },
  KE: ['constantes', 'insp_thorax', 'ausc_pulm', 'ausc_cardio'],
  dx: ['Œdème aigu pulmonaire', 'Œdème aigu du poumon', 'OAP', 'Insuffisance cardiaque gauche', 'Décompensation cardiaque gauche', 'Œdème pulmonaire', 'Insuffisance cardiaque'], part: ['Pneumonie', 'Asthme', 'Embolie pulmonaire'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'oap',
  ind: 'Un réveil en étouffant, une mousse rosée : regarde ses crachats, écoute ses deux bases, et compare la droite et la gauche.',
});

MOD('pericardite', {
  s: 'cardio', age: [20, 48], u: 13, look: { ex: 'douleur' }, main: ['dl_thorax', 'douleur'],
  motif: 'Douleur dans la poitrine',
  ouv: 'J\'ai mal dans la poitrine depuis hier, devant le cœur. Ça m\'inquiète, à mon âge…',
  A: {
    inquiet: 'Que ce soit une crise cardiaque. À mon âge, quand même…',
    debut: 'Hier matin, petit à petit.', dl_thorax: 'Là, devant le cœur, derrière le sternum.', dl_siege: 'Devant le cœur, derrière le sternum.',
    dl_type: 'Une brûlure, parfois ça serre un peu.', dl_irr: 'Non, ça ne va nulle part.', dl_fact: 'C\'est pire quand je respire fort, quand je tousse, et allongé{e} sur le dos. Assis{e} penché{e} en avant, ça va mieux.',
    sommeil: 'Allongé{e} sur le dos, c\'est pire ; je dors assis{e} penché{e} en avant.', horaire: 'Tout le temps, mais pire allongé{e}.', dl_int: 'Six sur dix.',
    contage: 'J\'ai eu un gros rhume il y a dix jours.', fievre: 'Un peu, 38 hier soir.', dyspnee: 'Pas vraiment, c\'est la douleur qui me gêne pour respirer à fond.',
    atcd: 'Rien.', ttt: 'Rien.', tabac: 'Non.', mollet: 'Non.', palpit: 'Non.',
  },
  K: ['debut', 'dl_type|dl_thorax', 'dl_irr', 'dl_fact|sommeil|horaire', 'contage|fievre'],
  E: { constantes: { FC: 96, T: 38.1 }, ausc_cardio: 'Rythme régulier. Un bruit râpeux, superficiel, qui s\'entend pendant la systole ET la diastole : frottement péricardique.', ausc_pulm: 'Normale.', pa_2bras: 'Symétrique aux deux bras.', tj: 'Pas de turgescence jugulaire.' },
  KE: ['constantes', 'ausc_cardio', 'ausc_pulm'],
  dx: ['Péricardite', 'Péricardite aiguë'], part: ['Infarctus', 'Syndrome coronarien aigu', 'Embolie pulmonaire', 'Pneumothorax'],
  o: { urgence: 1, avis: 0.5, domicile: 0 }, fiche: 'thorax',
  ind: 'Douleur thoracique : la position change-t-elle quelque chose ? Et écoute bien le cœur, il y a un bruit aux deux temps.',
});

MOD('sca', {
  s: 'cardio', age: [50, 76], sexe: 'MF', u: 12, look: { ex: 'douleur', sg: ['sueurs', 'paleur'] }, main: ['dl_thorax', 'douleur'],
  motif: 'Douleur thoracique',
  ouv: 'J\'ai une douleur dans la poitrine depuis une demi-heure, ça m\'écrase. J\'ai pris ma trinitrine, ça a un peu calmé, mais c\'est revenu.',
  A: {
    debut: 'Il y a une demi-heure, en montant les escaliers.', dl_type: 'Ça serre, comme un étau, derrière le sternum.', dl_thorax: 'Derrière le sternum, ça serre.',
    dl_siege: 'Là, derrière le sternum.', dl_irr: 'Dans la mâchoire et dans le bras gauche.', dl_fact: 'La trinitrine a un peu calmé, puis c\'est revenu. La respiration ne change rien.',
    dl_int: 'Huit sur dix.', episodes: 'Depuis quelques semaines j\'avais des petites douleurs en montant les escaliers, qui passaient au repos.',
    atcd: 'Du diabète, de la tension, du cholestérol. On m\'a donné de la trinitrine il y a un an, pour le cœur.', ttt: 'Mes cachets pour le diabète et la tension, et la trinitrine si j\'ai mal.',
    tabac: 'Un paquet par jour depuis trente ans.', sueurs: 'Je suis trempé{e}.', nausees: 'Un peu mal au cœur.', dyspnee: 'Un peu oppressé{e}.', atcd_fam: 'Mon père est mort d\'un infarctus à 55 ans.',
  },
  K: ['dl_type|dl_thorax', 'dl_irr', 'dl_fact', 'atcd', 'tabac', 'episodes|debut'],
  E: { constantes: { PA: '148/90', FC: 96, FR: 20, SpO2: 96 }, aspect: 'Pâle, en sueurs, angoissé{e}, la main sur le sternum.', ausc_cardio: 'Bruits du cœur réguliers, pas de souffle, pas de frottement.', ausc_pulm: 'Pas de crépitants.', pa_2bras: 'Symétrique aux deux bras.', pouls: 'Pouls perçus et symétriques.' },
  KE: ['constantes', 'aspect', 'ausc_cardio', 'pa_2bras|pouls'],
  dx: ['Syndrome coronarien aigu', 'SCA', 'Infarctus du myocarde', 'Infarctus', 'IDM', 'Angor', 'Angine de poitrine'], part: ['Péricardite', 'Dissection aortique', 'Embolie pulmonaire'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'thorax',
  ind: 'Douleur thoracique chez quelqu\'un qui a du terrain : comment est-elle, où va-t-elle, qu\'est-ce qui la calme ?',
});

MOD('dissection', {
  s: 'cardio', age: [55, 80], u: 9, diff: 3, look: { ex: 'douleur', sg: ['paleur', 'sueurs'] }, main: ['dl_thorax', 'douleur'],
  motif: 'Douleur thoracique brutale',
  ouv: 'D\'un coup, une douleur terrible dans la poitrine, comme si on me déchirait, et ça passe dans le dos !',
  A: {
    dl_dos: 'Oui ! Entre les omoplates, et ça descend vers les reins.',
    debut: 'D\'un coup, il y a une heure, d\'une seconde à l\'autre.', dl_type: 'Comme si on me déchirait. Ça traverse.', dl_thorax: 'Dans la poitrine, et ça traverse jusque dans le dos.',
    dl_irr: 'Dans le dos, entre les omoplates, et maintenant ça descend vers les reins.', dl_siege: 'La poitrine et le dos.', dl_int: 'Dix sur dix. Jamais eu aussi mal.',
    dl_fact: 'Rien ne la calme, ni la position, ni la respiration.', atcd: 'De la tension, mal équilibrée d\'après mon médecin.', ttt: 'Des cachets pour la tension… que je ne prends pas toujours.',
    tabac: 'J\'ai fumé longtemps.', dyspnee: 'C\'est la douleur qui me coupe le souffle.', episodes: 'Jamais rien eu de pareil.', malaise: 'J\'ai failli tomber dans les pommes au début.',
  },
  K: ['debut', 'dl_type|dl_int', 'dl_irr', 'atcd|ttt'],
  E: { constantes: { PA: '176/94', FC: 104, FR: 22, SpO2: 96 }, pa_2bras: 'PA 176/94 au bras droit, 132/78 au bras gauche : asymétrie nette.', pouls: 'Pouls radial gauche nettement plus faible que le droit.', aspect: 'Pâle, en sueurs, agité{e} par la douleur.', ausc_cardio: 'Rythme régulier, pas de souffle évident.', ausc_pulm: 'Normale.' },
  KE: ['constantes', 'pa_2bras', 'pouls'],
  dx: ['Dissection aortique', 'Dissection de l\'aorte', 'Dissection aortique aiguë'], part: ['Infarctus', 'Syndrome coronarien aigu', 'Embolie pulmonaire'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'thorax',
  ind: 'Une douleur brutale qui « déchire » et passe dans le dos : mesure la pression aux DEUX bras.',
});

MOD('aomi', {
  s: 'cardio', sexe: 'M', age: [55, 80], look: { ex: 'fatigue' }, main: ['claudic', 'douleur', 'mollet'],
  motif: 'Douleurs des jambes à la marche',
  ouv: 'Quand je marche, au bout d\'un moment, j\'ai une crampe dans le mollet {cd} qui m\'oblige à m\'arrêter. Je repars, et ça recommence.',
  A: {
    claudic: 'Au bout de deux cents mètres environ, une crampe dans le mollet {cd}. Je m\'arrête une minute, ça passe, je repars.', debut: 'Depuis quelques mois, et la distance diminue.',
    evol: 'Avant je faisais le tour du quartier ; maintenant deux cents mètres.', mollet: 'Seulement quand je marche. Au repos, rien.', dl_fact: 'Ça passe quand je m\'arrête.',
    horaire: 'Seulement à la marche, jamais au repos ni la nuit.', dl_siege: 'Le mollet {cd}.', tabac: 'Deux paquets par jour depuis quarante ans.', atcd: 'Un diabète, et du cholestérol.',
    ttt: 'Des cachets pour le diabète.', lesion: 'Une petite plaie au bout d\'un orteil qui ne cicatrise pas.', oedemes: 'Non.', dl_dos: 'Non, pas de mal au dos.',
  },
  K: ['claudic', 'debut|evol', 'horaire|dl_fact', 'tabac', 'atcd'],
  E: { pouls: 'Pouls fémoraux perçus ; poplité, tibial postérieur et pédieux abolis à {cdf}, perçus de l\'autre côté.', pieds: 'Pied {cd} plus froid au dos des doigts, orteils un peu violacés, petite ulcération au bout du gros orteil.', carotides: 'Pas de souffle.', mollets: 'Mollets souples, indolores au repos.', lasegue: 'Négatif.' },
  KE: ['pouls', 'pieds'],
  dx: ['Artériopathie oblitérante des membres inférieurs', 'AOMI', 'Artériopathie', 'Artérite des membres inférieurs'], part: ['Thrombose veineuse profonde', 'Sciatique', 'Insuffisance veineuse'],
  o: { avis: 1, urgence: 0.25, domicile: 0 }, fiche: 'vasc',
  ind: 'Une douleur qui arrive à la marche et part à l\'arrêt, chez un gros fumeur diabétique : palpe tous les pouls et regarde ses pieds.',
});

MOD('tvp', {
  s: 'cardio', age: [30, 78], look: { ex: 'inquiet' }, main: ['mollet', 'douleur'],
  motif: 'Jambe gonflée et douloureuse',
  ouv: 'Ma jambe {cdf} est gonflée et me fait mal depuis deux jours, surtout le mollet.',
  A: {
    debut: 'Depuis deux jours.', mollet: 'Le mollet {cd} est douloureux, tendu, et la jambe est plus grosse que l\'autre.', oedemes: 'Seulement la jambe {cdf}, l\'autre est normale.',
    dl_siege: 'Le mollet {cd}.', voyage: 'Je suis resté{e} alité{e} dix jours avec une grosse grippe, je ne bougeais presque pas.', trauma: 'Non, pas de choc.',
    dyspnee: 'Non, je respire bien.', dl_thorax: 'Non, rien dans la poitrine.', hemoptysie: 'Non.', fievre: 'Non, plus depuis la grippe.',
    atcd: 'Rien de particulier.', ttt: 'Rien.', atcd_fam: 'Ma mère a fait une phlébite.', lesion: 'Ma jambe est un peu rouge et chaude.',
  },
  K: ['debut', 'mollet|oedemes', 'voyage', 'dyspnee', 'dl_thorax|hemoptysie'],
  E: { mollets: 'Mollet {cd} douloureux à la palpation du trajet veineux, chaud, périmètre +4 cm par rapport à l\'autre côté, veines superficielles dilatées. Homans positif.', omi: 'Œdème de la jambe {cdf} seulement.', constantes: { FC: 84, SpO2: 98 }, ausc_pulm: 'Normale.', peau: 'Pas de plaque rouge aux bords nets.' },
  KE: ['mollets', 'constantes', 'ausc_pulm'],
  dx: ['Thrombose veineuse profonde', 'TVP', 'Phlébite'], part: ['Érysipèle', 'Embolie pulmonaire'],
  o: { urgence: 1, avis: 0.75, domicile: 0 }, fiche: 'vasc',
  ind: 'Une grosse jambe douloureuse après un alitement : examine le mollet… et vérifie qu\'il n\'y a pas de signe d\'embolie.',
});

MOD('rgo', {
  s: 'hge', age: [25, 65], look: {}, main: ['pyrosis', 'dl_thorax', 'douleur'],
  motif: 'Brûlures derrière le sternum',
  ouv: 'J\'ai des brûlures qui me remontent derrière le sternum, surtout après les repas. Ça dure depuis des mois, mais ces temps-ci c\'est presque tous les jours.',
  A: {
    pyrosis: 'Oui, ça brûle et ça remonte, de l\'estomac jusque dans la gorge.', dl_type: 'Une brûlure qui remonte.', dl_siege: 'Derrière le sternum, ça remonte vers la gorge.',
    dl_thorax: 'Une brûlure derrière le sternum, qui remonte.', dl_fact: 'C\'est pire après les repas, et quand je me penche en avant pour lacer mes chaussures.',
    horaire: 'Après les repas, et parfois la nuit, allongé{e}.', debut: 'Depuis des mois. Ça s\'est accentué ces dernières semaines.', toux: 'Parfois je tousse la nuit.',
    dl_irr: 'Non.', dyspnee: 'Non.', degluti: 'J\'avale bien.', aeg: 'Non, mon poids est stable.', vomit_sang: 'Non.', selles_sang: 'Non.',
    ttt: 'Des pastilles contre les brûlures, ça soulage un peu.', alimentation: 'Des repas copieux le soir, je l\'avoue.', tabac: 'Quelques cigarettes.',
  },
  K: ['pyrosis|dl_type', 'dl_fact|horaire', 'degluti', 'aeg', 'vomit_sang|selles_sang'],
  E: { palp_abdo: 'Abdomen souple, indolore.', ausc_cardio: 'Normale.', constantes: {} },
  KE: ['palp_abdo', 'constantes|ausc_cardio'],
  dx: ['Reflux gastro-œsophagien', 'RGO', 'Reflux', 'Pyrosis'], part: ['Ulcère', 'Œsophagite', 'Syndrome coronarien aigu'],
  o: { domicile: 1, avis: 0.5, urgence: 0 }, fiche: 'reflux',
  ind: 'Une brûlure qui remonte : quand est-ce pire ? Et cherche les signes qui feraient changer d\'avis (poids, déglutition, saignement).',
});

MOD('cerebelleux', {
  s: 'neuro', age: [45, 72], diff: 2, look: {}, main: ['marche'],
  motif: 'Troubles de l\'équilibre et maladresse',
  ouv: 'Je deviens maladroit{e}, je renverse tout, et je marche comme si j\'avais bu. Ça s\'est installé en quelques mois.',
  A: {
    marche: 'Je titube, je dois écarter les pieds pour tenir debout. Je pars d\'un côté puis de l\'autre.', debut: 'Quelques mois, ça s\'est installé progressivement.',
    evol: 'Ça s\'aggrave doucement.', deficit: 'Non, j\'ai ma force. C\'est la précision qui manque.', tremble: 'Quand j\'approche de ce que je veux attraper, ma main tremble.',
    ecriture: 'Mon écriture est devenue irrégulière, grande.', parole: 'On me dit que je parle de façon saccadée.', vertige: 'Non, ça ne tourne pas. C\'est l\'équilibre.',
    sensib: 'Non, pas de fourmillements.', vision: 'Je vois bien.', cephalee: 'Non.', alcool: 'Quelques verres le week-end.', atcd: 'Rien de particulier.',
    sommeil: 'Bien.', horaire: 'Tout le temps, de jour comme de nuit, avec ou sans lumière.',
  },
  K: ['marche', 'debut|evol', 'deficit', 'vertige', 'tremble|ecriture|parole'],
  E: { marche: 'Marche élargie, instable, qui dévie d\'un côté puis de l\'autre, sans préférence.', romberg: 'Instable, mais pas davantage les yeux fermés qu\'ouverts.', coord: 'Doigt-nez : {il} dépasse la cible (hypermétrie), avec des oscillations en fin de course. Marionnettes très maladroites.', tonus: 'Hypotonie : les bras ballants se balancent beaucoup.', force: 'Pas de déficit moteur.', sensibilite: 'Sensibilité normale.', nystagmus: 'Pas de nystagmus.' },
  KE: ['marche', 'romberg', 'coord', 'force|sensibilite'],
  dx: ['Syndrome cérébelleux', 'Atteinte cérébelleuse', 'Ataxie cérébelleuse'], part: ['Syndrome vestibulaire', 'Syndrome cordonal postérieur', 'Ataxie proprioceptive'],
  o: { avis: 1, urgence: 0.5, domicile: 0 }, fiche: 'equilibre',
  ind: 'Un trouble de l\'équilibre : est-il pire les yeux fermés ? Teste la coordination, la force et la sensibilité.',
});

MOD('vestibulaire', {
  s: 'neuro', age: [30, 72], look: { ex: 'angoisse', sg: ['paleur'] }, main: ['vertige'],
  motif: 'Vertiges violents',
  ouv: 'Depuis ce matin, tout tourne autour de moi, je vomis, et je ne tiens pas debout. C\'est horrible.',
  A: {
    vertige: 'Tout tourne, comme un manège. Et c\'est pire dès que je bouge la tête.', debut: 'Ce matin au réveil, d\'un coup.', nausees: 'J\'ai vomi trois fois.',
    marche: 'Je pars toujours du même côté, vers la {cdf}.', dl_fact: 'Immobile, les yeux fermés, ça va un peu mieux. Dès que je bouge la tête, ça repart.',
    audition: 'J\'entends un peu moins bien de l\'oreille {cdf}.', acouphene: 'Un léger sifflement à {cdf}.', cephalee: 'Non, pas de mal de tête.', deficit: 'Non, j\'ai ma force.',
    parole: 'Non, je parle normalement.', sensib: 'Non.', vision: 'Non, je ne vois pas double.', atcd: 'Rien.', episodes: 'Jamais eu ça.', fievre: 'Non.',
  },
  K: ['vertige', 'debut', 'nausees', 'marche|dl_fact', 'audition|acouphene', 'cephalee|deficit|parole'],
  E: { nystagmus: 'Nystagmus horizontal. Bras tendus yeux fermés en marchant sur place (Fukuda) : {il} tourne progressivement vers la {cdf}. Marche en étoile : déviation, toujours du même côté.', romberg: '{Il} chute vers la {cdf}, toujours du même côté.', coord: 'Doigt-nez précis.', force: 'Pas de déficit.', nc: 'Face symétrique, pas de diplopie.', marche: '{Il} dévie progressivement vers la {cdf}.' },
  KE: ['nystagmus', 'romberg|marche', 'coord', 'force|nc'],
  dx: ['Syndrome vestibulaire périphérique', 'Vertige périphérique', 'Syndrome vestibulaire'], part: ['Syndrome cérébelleux', 'AVC'],
  o: { avis: 1, domicile: 0.5, urgence: 0.25 }, fiche: 'equilibre',
  ind: 'Un vertige rotatoire : regarde ses yeux, et de quel côté {il} tombe.',
});

MOD('cordonal', {
  s: 'neuro', age: [48, 78], diff: 3, look: {}, main: ['marche', 'sensib'],
  motif: 'Troubles de la marche et fourmillements',
  ouv: 'Je marche de plus en plus mal, surtout le soir quand il fait sombre. Et j\'ai des fourmillements dans les pieds.',
  A: {
    marche: 'Je regarde mes pieds pour marcher. Dans le noir, je manque de tomber.', horaire: 'C\'est pire dans le noir, ou quand je ferme les yeux sous la douche.',
    sensib: 'Des fourmillements dans les deux pieds. Et quand je baisse la tête, j\'ai comme une décharge électrique dans le dos et les jambes.', debut: 'Quelques mois.',
    evol: 'Ça s\'aggrave.', deficit: 'Je n\'ai pas l\'impression de manquer de force.', vertige: 'Non, ça ne tourne pas.', vision: 'Je vois bien.', parole: 'Non.',
    nuque: 'Quand je baisse la tête, une décharge électrique me parcourt.', atcd: 'Rien de particulier.', alimentation: 'Je mange normalement.', fievre: 'Non.',
  },
  K: ['marche', 'horaire', 'sensib|nuque', 'debut|evol', 'deficit'],
  E: { romberg: 'Romberg positif : debout pieds joints, {il} oscille et chute dès {qu\'il|qu\'elle} ferme les yeux ; les yeux ouverts, {il} compense.', marche: 'Marche instable ; {il} regarde ses pieds.', sensibilite: 'Sens de position des orteils perturbé aux deux pieds ; vibrations mal perçues. Sensibilité à la douleur et au chaud normale.', rot: 'Réflexes vifs aux membres inférieurs.', babinski: 'Extension du gros orteil des deux côtés.', coord: 'Doigt-nez correct les yeux ouverts.', nc: 'Face normale, oculomotricité normale.' },
  KE: ['romberg', 'sensibilite', 'rot|babinski', 'nc'],
  dx: ['Syndrome cordonal postérieur', 'Ataxie proprioceptive', 'Syndrome proprioceptif', 'Atteinte médullaire', 'Sclérose combinée de la moelle'], part: ['Syndrome cérébelleux', 'Syndrome pyramidal', 'Syndrome vestibulaire', 'Polynévrite'],
  o: { avis: 1, urgence: 0.25, domicile: 0 }, fiche: 'equilibre',
  ind: '{Il} tient debout en regardant ses pieds… et {s\'il|si elle} fermait les yeux ? Teste aussi sa sensibilité profonde et ses réflexes.',
});

MOD('myasthenie', {
  s: 'neuro', age: [22, 72], diff: 2, look: { ex: 'fatigue', sg: ['ptosis'] }, main: ['vision', 'deficit'],
  motif: 'Paupières qui tombent et vision double',
  ouv: 'Le soir, mes paupières tombent et je vois double. Le matin, tout va bien. Et je fatigue vite quand je fais un effort.',
  A: {
    vision: 'Je vois double le soir, ou quand je lis longtemps. Mes paupières tombent en fin de journée.', horaire: 'Le matin ça va, le soir c\'est bien pire.',
    deficit: 'J\'ai ma force au début, puis plus je force, plus je faiblis. Me coiffer, les bras levés, c\'est dur au bout d\'un moment.', debut: 'Depuis quelques mois.',
    evol: 'Ça varie d\'un jour à l\'autre.', voix: 'Quand je parle longtemps, ma voix faiblit.', parole: 'Ma voix faiblit quand je parle longtemps.',
    degluti: 'En fin de repas, la viande a du mal à passer, je fatigue à mâcher.', dyspnee: 'Non, je respire bien.', sensib: 'Non, pas de fourmillements.',
    aeg: 'Je suis fatigué{e} en fin de journée, mais je mange bien.', cephalee: 'Non.', atcd: 'Rien.', ttt: 'Rien.',
  },
  K: ['vision', 'horaire|evol', 'deficit', 'degluti|voix', 'dyspnee', 'sensib'],
  E: { nc: 'Ptosis qui s\'accentue quand {il} fixe le plafond un moment ; diplopie au regard prolongé.', force: 'Force normale au début ; en répétant l\'effort, les bras tendus faiblissent nettement, surtout aux racines.', rot: 'Réflexes présents et symétriques.', sensibilite: 'Sensibilité normale.', constantes: { FR: 15, SpO2: 98 } },
  KE: ['nc', 'force', 'sensibilite|rot', 'constantes'],
  dx: ['Syndrome myasthénique', 'Myasthénie'], part: ['Syndrome myogène', 'Syndrome neurogène périphérique'],
  o: { avis: 1, urgence: 0.5, domicile: 0 }, fiche: 'moteur',
  ind: 'Un déficit qui varie dans la journée : fais-{le|la} répéter un effort. Et vérifie {qu\'il|qu\'elle} respire et avale bien.',
});

MOD('myogene', {
  s: 'neuro', age: [28, 68], diff: 2, look: {}, main: ['deficit'],
  motif: 'Faiblesse des cuisses et des épaules',
  ouv: 'Depuis quelques mois, j\'ai du mal à monter les escaliers et à me relever d\'une chaise. Et lever les bras pour me coiffer, c\'est devenu dur.',
  A: {
    deficit: 'Les cuisses et les épaules, des deux côtés pareil. Les mains et les pieds, ça va.', debut: 'Quelques mois, progressivement.', evol: 'Ça s\'aggrave doucement.',
    marche: 'Je me dandine en marchant, on me l\'a fait remarquer.', sensib: 'Non, aucun fourmillement.', horaire: 'Pareil matin et soir.', vision: 'Je vois bien.',
    degluti: 'Non, j\'avale bien.', douleur: 'Pas vraiment de douleur.', atcd: 'Rien.', ttt: 'Rien.', atcd_fam: 'Rien de connu.',
  },
  K: ['deficit', 'debut|evol', 'sensib', 'horaire', 'marche'],
  E: { force: 'Déficit symétrique des racines : {il} peine à se relever d\'une chaise sans les mains et à lever les bras ; mains et pieds ont leur force.', marche: 'Marche dandinante, avec une hyperlordose.', sensibilite: 'Sensibilité normale.', nc: 'Normale.' },
  KE: ['force', 'marche', 'sensibilite'],
  dx: ['Syndrome myogène', 'Myopathie', 'Atteinte musculaire'], part: ['Syndrome myasthénique', 'Syndrome neurogène périphérique'],
  o: { avis: 1, urgence: 0, domicile: 0 }, fiche: 'moteur',
  ind: 'Un déficit symétrique : proximal ou distal ? Et y a-t-il des troubles sensitifs ?',
});

MOD('neurogene', {
  s: 'neuro', age: [48, 78], diff: 2, look: {}, main: ['sensib', 'deficit'],
  motif: 'Pieds qui fourmillent et faiblesse',
  ouv: 'J\'ai des fourmillements dans les deux pieds depuis des mois, et maintenant je me prends les pieds dans le tapis. J\'ai aussi des crampes la nuit.',
  A: {
    sensib: 'Des fourmillements dans les deux pieds, qui remontent doucement vers les chevilles.', deficit: 'Mes pieds se relèvent mal, je me prends les pieds dans le tapis.',
    marche: 'Je trébuche souvent, le bout des pieds accroche.', debut: 'Plusieurs mois.', evol: 'Ça monte doucement.', douleur: 'Des crampes la nuit dans les mollets.',
    horaire: 'Les crampes, surtout la nuit.', atcd: 'Un diabète depuis quinze ans, pas toujours bien équilibré.', ttt: 'Mes cachets pour le diabète.',
    alcool: 'Un verre de temps en temps.', vision: 'Je vois bien.', degluti: 'Non.', fievre: 'Non.',
  },
  K: ['sensib', 'deficit|marche', 'debut|evol', 'atcd', 'alcool'],
  E: { rot: 'Achilléens abolis des deux côtés, rotuliens diminués.', force: 'Faiblesse des releveurs des pieds des deux côtés ; le reste est fort.', tonus: 'Hypotonie des jambes.', sensibilite: 'Sensibilité diminuée aux deux pieds, de façon symétrique.', mollets: 'Mollets un peu fondus (amyotrophie), quelques fasciculations.', babinski: 'Pas de signe de Babinski.' },
  KE: ['rot', 'force', 'sensibilite', 'mollets|tonus'],
  dx: ['Syndrome neurogène périphérique', 'Polynévrite', 'Polyneuropathie', 'Neuropathie périphérique'], part: ['Syndrome myogène', 'Syndrome cordonal postérieur'],
  o: { avis: 1, urgence: 0, domicile: 0 }, fiche: 'moteur',
  ind: 'Des signes aux deux pieds : regarde ses réflexes, sa force distale, sa sensibilité et ses muscles.',
});

MOD('goutte', {
  s: 'rhumato', sexe: 'M', age: [40, 72], look: { ex: 'douleur', w: 4, sg: ['tophus'] }, main: ['articul', 'douleur'],
  motif: 'Gros orteil rouge et très douloureux',
  ouv: 'Mon gros orteil {cd} me fait un mal de chien depuis cette nuit. Même le drap, je ne le supportais pas !',
  A: {
    debut: 'Cette nuit, vers 3 h. Le matin c\'était au maximum.', articul: 'Le gros orteil {cd}, à la base. Il est rouge, gonflé, chaud.', dl_siege: 'La base du gros orteil {cd}.',
    dl_int: 'Dix sur dix, même le drap me faisait mal.', episodes: 'J\'ai eu la même chose l\'an dernier, de l\'autre côté. C\'était passé tout seul en quelques jours.',
    atcd: 'Du surpoids, de la tension, du cholestérol. Et un calcul au rein il y a quelques années.', atcd_fam: 'Mon père avait la goutte.',
    alimentation: 'J\'aime bien la viande rouge, les abats… Hier soir, un gros repas.', alcool: 'Quelques bières le week-end.', fievre: 'Un peu chaud, peut-être.',
    trauma: 'Non, je ne me suis pas cogné.', ttt: 'Un cachet pour la tension.', lesion: 'Non, pas de plaie au pied.',
  },
  K: ['debut', 'articul|dl_siege', 'episodes', 'atcd|atcd_fam', 'alimentation|alcool', 'trauma|lesion'],
  E: { articulations: 'Base du gros orteil {cd} (MTP1) rouge, gonflée, chaude, extrêmement douloureuse au moindre contact.', pieds: 'Pas de plaie, pas de porte d\'entrée.', peau: { img: 'tophus', r: 'Petits nodules blanchâtres sur l\'hélix des oreilles (tophus).' }, constantes: { T: 37.6, PA: '148/88' } },
  KE: ['articulations', 'pieds|peau', 'constantes'],
  dx: ['Crise de goutte', 'Goutte', 'Accès goutteux', 'Arthrite goutteuse', 'Accès aigu de goutte'], part: ['Arthrite septique', 'Arthrose', 'Chondrocalcinose', 'Monoarthrite'],
  o: { avis: 1, domicile: 0.5, urgence: 0.25 }, fiche: 'goutte',
  ind: 'Une articulation précise, une nuit, des crises qui passent seules : interroge le terrain, l\'alimentation, les antécédents… et élimine une infection.',
});

MOD('arthrose', {
  s: 'rhumato', age: [56, 84], look: {}, main: ['articul', 'douleur'],
  motif: 'Douleurs et déformations des doigts',
  ouv: 'Mes doigts me font mal, surtout en fin de journée, et j\'ai des bosses qui sont apparues sur les articulations.',
  A: {
    articul: 'Le bout des doigts et le milieu des doigts, aux deux mains. Les jointures à la base, ça va.', dl_siege: 'Le bout et le milieu des doigts.',
    horaire: 'En fin de journée, après avoir bricolé ou cuisiné. La nuit, je dors bien.', raideur: 'Le matin, cinq-dix minutes et c\'est parti.',
    dl_fact: 'Le repos me soulage. Le paracétamol marche bien.', debut: 'Ça fait des années, ça s\'est installé doucement.', evol: 'Les bosses grossissent petit à petit.',
    masse: 'Des petites bosses dures sur les articulations des doigts.', fievre: 'Non.', aeg: 'Non.', lesion: 'Non.', atcd_fam: 'Ma mère avait les mêmes mains.',
  },
  K: ['articul|dl_siege', 'horaire', 'raideur', 'dl_fact', 'debut|evol'],
  E: { radio_os: 'Pincement localisé de l\'interligne, ostéophytes (« becs de perroquet »), ostéocondensation sous-chondrale.', mains: 'Nodosités dures des articulations du bout des doigts (Heberden) et du milieu des doigts (Bouchard). Les articulations à la base des doigts (MCP) sont épargnées.', articulations: 'Pas de synovite franche, pas de gonflement des MCP ni des poignets.', peau: 'Pas de psoriasis.' },
  KE: ['mains', 'articulations'],
  dx: ['Arthrose digitale', 'Arthrose des mains', 'Arthrose'], part: ['Polyarthrite rhumatoïde', 'Goutte'],
  o: { domicile: 1, avis: 0.75, urgence: 0 }, fiche: 'meca',
  ind: 'Quand est-ce que ça fait mal, combien dure la raideur, et quelles articulations exactement ?',
});

MOD('spa', {
  s: 'rhumato', age: [19, 36], diff: 2, look: { ex: 'fatigue' }, main: ['dl_dos', 'douleur'],
  motif: 'Mal au dos qui réveille la nuit',
  ouv: 'J\'ai mal en bas du dos et dans les fesses depuis plus d\'un an. Ça me réveille la nuit, et le matin je suis raide comme un bout de bois.',
  A: {
    horaire: 'Ça me réveille en fin de nuit, vers 4-5 h. Et le matin, il me faut une bonne heure pour me dérouiller.', raideur: 'Une bonne heure le matin.',
    dl_fact: 'Bouger me fait du bien, le repos non. Les anti-inflammatoires marchent très bien, le paracétamol pas du tout.', dl_siege: 'En bas du dos et dans les fesses, un côté puis l\'autre.',
    debut: 'Plus d\'un an, ça s\'est installé progressivement.', trauma: 'Non, aucun effort particulier.', episodes: 'Ça va et ça vient par périodes, depuis un an.',
    muqueuses: 'L\'an dernier j\'ai eu un œil très rouge et douloureux, on m\'a donné des gouttes.', lesion: 'Quelques petits trous sur les ongles, je ne sais pas ce que c\'est.',
    transit: 'Normal.', atcd_fam: 'Mon père a eu des problèmes de dos toute sa vie.', fievre: 'Non.', aeg: 'Je suis fatigué{e}, mais je n\'ai pas maigri.',
  },
  K: ['horaire', 'raideur', 'dl_fact', 'debut|episodes', 'muqueuses|lesion|transit', 'atcd_fam'],
  E: { radio_os: 'Bassin : sacro-iliite radiographique. (Au tout début, la radio peut encore être normale : c\'est l\'IRM qui montre la sacro-iliite.)', rachis: 'Raideur lombaire, Schober diminué (10 → 12 cm), sans point douloureux radiculaire.', lasegue: 'Négatif.', ongles: 'Ponctuations en dé à coudre sur quelques ongles.', peau: 'Pas de plaque de psoriasis.', articulations: 'Pas d\'arthrite périphérique.' },
  KE: ['rachis', 'ongles|peau', 'lasegue|articulations'],
  dx: ['Spondyloarthrite', 'Spondyloarthrite axiale', 'Spondylarthrite ankylosante', 'Rhumatisme inflammatoire axial'], part: ['Lombalgie commune', 'Sciatique', 'Polyarthrite rhumatoïde'],
  o: { avis: 1, urgence: 0, domicile: 0 }, fiche: 'spa',
  ind: 'Un adulte jeune qui a mal au dos : mécanique ou inflammatoire ? Et cherche ce qui se passe ailleurs (yeux, peau, ongles, intestin).',
});

MOD('radiculalgie-sympto', {
  s: 'rhumato', age: [56, 82], diff: 3, look: { ex: 'fatigue', sg: ['paleur'] }, main: ['dl_dos', 'douleur'],
  motif: 'Mal au dos qui descend dans les jambes',
  ouv: 'J\'ai mal dans le bas du dos depuis un mois, ça descend dans les deux jambes. Et rien ne me soulage, même allongé{e}.',
  A: {
    debut: 'Un mois, sans raison, sans effort particulier.', trauma: 'Non, aucun effort, aucune chute.', dl_irr: 'Ça descend dans les deux jambes, derrière les cuisses.',
    horaire: 'La nuit c\'est le pire, ça me réveille. Le matin, je suis raide plus d\'une heure.', raideur: 'Plus d\'une heure le matin.', dl_fact: 'Rien ne soulage, même allongé{e}.',
    aeg: 'J\'ai perdu six kilos sans faire de régime, et je suis épuisé{e}.', fievre: 'Un peu de fièvre le soir, parfois.', episodes: 'Jamais eu mal au dos avant.',
    atcd: 'Un {cancer de la prostate|cancer du sein} il y a cinq ans, traité.', ttt: 'Plus de traitement depuis deux ans.', drogue: 'Non.',
  },
  V: [
    { var: 'sans sphincter', A: { sphincter: 'Non, rien de ce côté-là.' } },
    { var: 'queue de cheval', u: 12, A: { sphincter: 'Depuis deux jours, j\'ai du mal à uriner, et je contrôle mal mes selles.' }, E: { tr: 'Tonus anal diminué.', sensibilite: 'Sensibilité diminuée au périnée et à l\'arrière des cuisses.' }, o: { urgence: 1, avis: 0.25, domicile: 0 } },
  ],
  K: ['debut|trauma', 'horaire|raideur|dl_fact', 'aeg', 'fievre', 'atcd', 'sphincter'],
  E: { rachis: 'Raideur lombaire, douleur vive à la percussion d\'une épineuse lombaire.', lasegue: 'Positif des deux côtés.', rot: 'Achilléens diminués des deux côtés.', constantes: { T: 37.9 }, aspect: 'Amaigri{e}, pâle, fatigué{e}.' },
  KE: ['rachis', 'lasegue', 'rot', 'constantes|aspect'],
  dx: ['Radiculalgie symptomatique', 'Métastase vertébrale', 'Métastases osseuses', 'Lombosciatique symptomatique', 'Sciatique symptomatique', 'Myélome', 'Compression médullaire', 'Syndrome de la queue de cheval'], part: ['Sciatique', 'Sciatique commune', 'Hernie discale', 'Spondylodiscite'],
  o: { avis: 1, urgence: 0.75, domicile: 0 }, fiche: 'drapeaux',
  ind: 'Une douleur qui descend dans les jambes… mais qui ne ressemble pas à une sciatique banale. Cherche les drapeaux rouges, un par un.',
});

MOD('tassement', {
  s: 'rhumato', sexe: 'F', age: [62, 86], look: { ex: 'douleur' }, main: ['dl_dos', 'douleur'],
  motif: 'Douleur du dos après une chute',
  ouv: 'Je suis tombée de ma hauteur il y a trois jours, en glissant dans la cuisine, et depuis j\'ai très mal au milieu du dos.',
  A: {
    trauma: 'Une simple glissade, je suis tombée de ma hauteur sur les fesses.', debut: 'Il y a trois jours, juste après la chute.', dl_siege: 'Au milieu du dos, en bas des côtes.',
    dl_fact: 'Le repos me soulage, bouger me fait mal.', horaire: 'La nuit ça va si je ne bouge pas.', dl_irr: 'Non, ça ne descend pas dans les jambes.',
    contracept: 'Ménopausée à 47 ans.', atcd: 'Pas de cancer. Ménopausée à 47 ans.', tabac: 'Je fume depuis longtemps, une trentaine de paquets-années.',
    aeg: 'Non, je mange bien, mon poids ne bouge pas.', fievre: 'Non.', sphincter: 'Non, rien.', sensib: 'Non.', ttt: 'Rien de particulier.',
    episodes: 'Jamais eu mal au dos comme ça.',
  },
  K: ['trauma|debut', 'atcd|contracept', 'tabac', 'aeg', 'fievre', 'sphincter'],
  E: { taille: 'Elle mesure 6 cm de moins qu\'à 20 ans.', rachis: 'Douleur à la palpation d\'une épineuse à la jonction dorso-lombaire, cyphose discrète.', radio_os: { img: 'radio-tassement', r: 'Rachis de profil : tassement d\'une vertèbre de la jonction dorso-lombaire.' }, sensibilite: 'Normale.', rot: 'Normaux.' },
  KE: ['taille', 'rachis', 'rot|sensibilite'],
  dx: ['Tassement vertébral ostéoporotique', 'Fracture vertébrale ostéoporotique', 'Tassement vertébral', 'Fracture vertébrale', 'Ostéoporose'], part: ['Métastase vertébrale', 'Lumbago'],
  o: { avis: 1, domicile: 0.5, urgence: 0 }, fiche: 'osteo',
  ind: 'Une fracture pour une chute de sa hauteur : mesure-la, et cherche les drapeaux rouges avant de conclure.',
});
