/* ============ libre-modeles-1.js — modèles de patients (tirés des 22 cas des gardes guidées) ============
   A : réponses par intention · K : questions attendues (a|b = l'une ou l'autre) · E : examen anormal · KE : gestes attendus
   main : la plainte principale · u : seuil d'urgence (nombre d'actions) · o : orientation (score par tampon)
   Repères : {e} = e au féminin · {cd}/{cdf} = droit/droite ou gauche · {il} · {Il} · {homme|femme} · {job} */
const MODELES = [];
const MOD = (id, o) => MODELES.push(Object.assign({ id, diff: 1, sexe: 'MF' }, o));

MOD('asthme', {
  s: 'pneumo', age: [18, 45], look: { ex: 'fatigue' }, main: ['toux'],
  motif: 'Toux depuis trois semaines',
  ouv: 'Ça fait trois semaines que je tousse, surtout la nuit. J\'ai l\'impression que ça siffle dans ma poitrine, et je ne dors plus.',
  A: {
    debut: 'Trois semaines à peu près. C\'est venu petit à petit, après un rhume je crois.', evol: 'Ça ne passe pas. Les nuits sont de pire en pire.',
    toux: 'Oui, une toux sèche, surtout la nuit.', crachats: 'Non, je ne crache rien du tout. C\'est une toux sèche.',
    horaire: 'La nuit ! Je me réveille vers 3-4 h du matin en toussant, et ça siffle dans ma poitrine.', sommeil: 'Mal : je me réveille vers 3-4 h en toussant.',
    sifflement: 'Oui, ça siffle dans ma poitrine, surtout la nuit.', dyspnee: 'Un peu quand je monte vite les escaliers. Avant je les montais en courant.',
    fievre: 'Non, pas du tout.', hemoptysie: 'Non, jamais.', aeg: 'Non, je mange bien, je n\'ai pas maigri. Juste fatigué{e} parce que je dors mal.',
    atcd: 'J\'avais de l\'asthme petit{e}, avec la Ventoline. Ça avait disparu à l\'adolescence.', episodes: 'Petit{e}, j\'avais de l\'asthme. Depuis, plus rien.',
    atcd_fam: 'Ma mère est asthmatique. Et mon oncle est mort d\'un cancer du poumon l\'an dernier.', allergie: 'Pas que je sache… ah si, les yeux qui piquent au printemps.',
    ttt: 'Du sirop pour la toux. Ça ne fait rien.', tabac: 'Jamais. Ni tabac, ni cannabis.',
    vie: 'On a adopté un chat il y a deux mois ! Il dort dans la chambre.', inquiet: 'Mon oncle est mort d\'un cancer du poumon l\'an dernier… j\'ai peur d\'avoir la même chose.',
  },
  K: ['debut', 'crachats|toux', 'horaire|sommeil', 'fievre', 'hemoptysie', 'aeg', 'atcd|episodes', 'atcd_fam', 'tabac', 'vie|allergie'],
  E: { constantes: { FR: 16, SpO2: 97 }, insp_thorax: 'Thorax normal, pas de tirage, pas de cyanose. Parle sans difficulté.', ausc_pulm: 'Murmure vésiculaire présent et symétrique. Sifflements aigus, surtout à l\'expiration, dans les deux champs.' },
  KE: ['constantes', 'insp_thorax', 'ausc_pulm'],
  dx: ['Asthme', 'Asthme allergique', 'Crise d\'asthme'], part: ['Bronchite', 'Syndrome bronchique', 'Allergie'],
  o: { domicile: 1, avis: 0.6, urgence: 0 }, fiche: '@gen-toux',
  ind: 'Une toux sèche, nocturne, qui siffle… chez quelqu\'un qui a eu de l\'asthme petit. Qu\'est-ce qui a changé chez {lui|elle} récemment ?',
});

MOD('pneumonie', {
  s: 'pneumo', age: [40, 78], look: { ex: 'fatigue', sg: ['fievre'] }, main: ['toux', 'fievre', 'douleur', 'dl_thorax'],
  motif: 'Fièvre, toux et douleur thoracique',
  ouv: 'Depuis trois jours, j\'ai de la fièvre, je tousse gras et j\'ai un point dans le côté {cd} quand je respire fort. Hier soir j\'avais 39,5.',
  A: {
    debut: 'D\'un coup, avant-hier : des frissons, la fièvre, puis la toux.', fievre: '39,5 hier soir, avec de gros frissons.', toux: 'Oui, une toux grasse.',
    crachats: 'Oui, des crachats jaune-vert, épais. Pas de sang.', douleur: 'Un point dans le côté {cd}, quand je respire fort.',
    dl_thorax: 'En bas à {cdf}, comme un point de côté. Ça tire quand je respire à fond ou quand je tousse.', dl_siege: 'En bas à {cdf}, sur le côté de la poitrine.',
    dl_type: 'Comme un point de côté.', dl_fact: 'Ça tire quand je respire à fond ou quand je tousse.', dl_irr: 'Non, ça reste sur le côté.',
    dyspnee: 'Un peu plus que d\'habitude, quand je marche.', hemoptysie: 'Non.', aeg: 'Je suis crevé{e}, je mange moins depuis trois jours.',
    atcd: 'De la tension, c\'est tout. Jamais de pneumonie.', ttt: 'Un comprimé pour la tension, et du paracétamol depuis trois jours.',
    vaccin: 'Le vaccin de la grippe, je ne l\'ai jamais fait.', tabac: 'Un paquet par jour depuis mes 20 ans.', voyage: 'Non, pas bougé.',
    attentes: 'Qu\'on fasse tomber cette fièvre, je dois retourner travailler.',
  },
  K: ['debut', 'fievre', 'crachats', 'dl_thorax|dl_siege|dl_fact', 'hemoptysie', 'tabac', 'atcd|ttt'],
  E: { constantes: { PA: '132/80', FC: 104, FR: 24, SpO2: 93, T: 39.1 }, insp_thorax: 'Respiration un peu rapide, pas de tirage, pas de cyanose, pas de balancement thoraco-abdominal.', vv: 'Vibrations vocales augmentées à la base {cdf}.', perc_thorax: 'Matité de la base {cdf}.', ausc_pulm: 'À la base {cdf} : souffle tubaire aux deux temps (l\'air « dans un tuyau »), et crépitants en fin d\'inspiration, comme un scratch.' },
  KE: ['constantes', 'vv', 'perc_thorax', 'ausc_pulm'],
  dx: ['Pneumonie', 'Pneumopathie', 'Pneumopathie aiguë communautaire', 'Syndrome de condensation pulmonaire', 'Infection pulmonaire', 'Pneumonie bactérienne'], part: ['Pleurésie', 'Bronchite'],
  o: { urgence: 1, domicile: 0.75, avis: 0.25 }, fiche: '@pneumo-condensation',
  ind: 'Fièvre, toux grasse, point de côté : examine le thorax avec méthode, vibrations vocales, percussion, auscultation.',
});

MOD('bpco-dra', {
  s: 'pneumo', sexe: 'M', age: [62, 82], diff: 2, u: 11, job: ['Maçon retraité', 'Maçonne retraitée'], look: { ex: 'angoisse', sg: ['cyanose', 'sueurs', 'tirage', 'gris'] }, main: ['dyspnee'],
  motif: 'Essoufflement brutalement aggravé',
  ouv: '(Il halète, une phrase en trois fois) J\'peux… pas… respirer… (Sa fille) Depuis hier il s\'étouffe, il crache jaune, et ce matin il est tout bizarre.',
  A: {
    debut: '(Sa fille) Depuis deux jours il tousse plus, il crache jaune. Cette nuit il n\'a pas pu s\'allonger du tout.', evol: '(Sa fille) De pire en pire depuis deux jours.',
    dyspnee: '(Sa fille) D\'habitude il doit s\'arrêter pour souffler après une centaine de mètres à plat. Là, même au repos il étouffe.',
    toux: '(Sa fille) Il tousse beaucoup plus depuis deux jours.', crachats: '(Sa fille) Il crache jaune, épais.', fievre: '(Sa fille) Il est chaud, je crois.',
    sommeil: '(Sa fille) Cette nuit il n\'a pas pu s\'allonger du tout.', tabac: '(Sa fille) Deux paquets par jour pendant 30 ans. Il a arrêté il y a 5 ans.',
    atcd: '(Sa fille) Une BPCO.', travail: '(Sa fille) Maçon, toute sa vie.', ttt: '(Sa fille) Ses inhalateurs. Il n\'a pas d\'oxygène à la maison.',
    conscience: '(Sa fille) Ce matin il est tout ralenti, il s\'endort entre deux phrases.', alimentation: '(Sa fille vous dévisage.) C\'est vraiment le moment ?',
  },
  K: ['debut|evol', 'atcd', 'tabac', 'conscience'],
  E: { constantes: { PA: '158/92', FC: 118, FR: 32, SpO2: 84, T: 38.2 }, aspect: 'Il halète, couvert de sueurs, lèvres bleutées, somnolent entre deux phrases.', insp_thorax: 'Signes de lutte : tirage sus-claviculaire et intercostal, respiration rapide. Signes de faillite : cyanose, sueurs, respiration abdominale paradoxale. Thorax distendu.', ausc_pulm: 'Sifflements expiratoires diffus et ronchi graves aux deux temps.', glasgow: 'Glasgow 13 (Y3 V4 M6) : trouble de la vigilance.', flapping: 'Bras tendus, poignets en extension : les mains « battent » par moments.' },
  KE: ['constantes', 'insp_thorax', 'ausc_pulm', 'glasgow|flapping'],
  dx: ['Détresse respiratoire aiguë', 'Exacerbation de BPCO', 'Décompensation de BPCO', 'Insuffisance respiratoire aiguë', 'DRA'], part: ['BPCO', 'Pneumonie', 'Asthme'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@pneumo-dra',
  ind: 'Regarde-le respirer : signes de lutte, et surtout signes de faillite. Ne traîne pas.',
});

MOD('ic-droite', {
  s: 'cardio', age: [72, 88], look: { ex: 'fatigue' }, main: ['oedemes', 'dyspnee'],
  motif: 'Jambes gonflées et essoufflement',
  ouv: 'Docteur, j\'ai les jambes comme des poteaux depuis deux semaines, et je m\'essouffle pour un rien. La nuit, je dois dormir assis{e}, sinon j\'étouffe.',
  A: {
    debut: 'Deux, trois semaines. C\'est pire le soir.', oedemes: 'Les deux jambes pareil. Ça ne fait pas mal, c\'est juste lourd. Mes chaussures ne rentrent plus.',
    mollet: 'Non, pas de douleur. Juste lourd, les deux pareil.', dyspnee: 'Je monte un étage et je dois m\'arrêter. Avant, je montais mes deux étages sans souci.',
    sommeil: 'Avec trois oreillers. À plat, j\'ai l\'impression de me noyer.', dl_abdo: 'Une gêne, oui, sous les côtes à droite, surtout quand je marche.',
    douleur: 'Juste une gêne sous les côtes à droite.', dl_thorax: 'Non, pas dans la poitrine.', atcd: 'Un infarctus il y a dix ans. Et de la tension.',
    ttt: 'Les petits cachets du cœur… mais j\'ai arrêté le diurétique, ça me faisait courir aux toilettes.', vie: 'Seul{e}, au deuxième sans ascenseur. Ma fille passe le dimanche.',
    inquiet: 'De ne plus pouvoir rester chez moi, avec mes escaliers…',
  },
  K: ['debut', 'oedemes', 'dyspnee', 'sommeil', 'atcd', 'ttt'],
  E: { constantes: { PA: '146/88', FC: 96, FR: 22, SpO2: 93 }, omi: 'Œdèmes bilatéraux, symétriques, blancs, mous, indolores, prenant le godet.', tj: 'Veine jugulaire externe distendue, bien visible.', rhj: 'En appuyant sur l\'hypochondre droit, la jugulaire se gonfle davantage : reflux hépato-jugulaire.', foie: 'Foie augmenté de volume, mou et sensible.', ausc_pulm: 'Crépitants fins aux deux bases, symétriques.', ausc_cardio: 'Rythme régulier. Un troisième bruit après B2, comme un galop.', pa_2bras: 'PA 146/88 aux deux bras.' },
  KE: ['constantes', 'omi', 'tj', 'rhj', 'ausc_pulm', 'ausc_cardio'],
  dx: ['Insuffisance cardiaque droite', 'Insuffisance cardiaque', 'Décompensation cardiaque', 'Insuffisance cardiaque globale', 'Décompensation cardiaque globale'], part: ['OAP', 'Insuffisance veineuse'],
  o: { urgence: 1, avis: 0.5, domicile: 0 }, fiche: '@cardio-icd',
  ind: 'Des œdèmes : regarde comment ils sont (godet ?), et cherche les autres signes droits au cou et au foie.',
});

MOD('ra', {
  s: 'cardio', age: [72, 88], look: { ex: 'souriant' }, main: ['dyspnee'],
  motif: 'Souffle cardiaque entendu par son médecin',
  ouv: 'Mon médecin a entendu un souffle au cœur, il veut un avis. Moi je me sens bien… à part que je m\'essouffle plus qu\'avant au jardin.',
  A: {
    debut: 'Quelques mois. Je jardine moins longtemps.', dyspnee: 'Au jardin, je m\'arrête plus souvent qu\'avant. Les escaliers, ça va encore.',
    dl_thorax: 'Non, rien dans la poitrine.', douleur: 'Non, je n\'ai mal nulle part.', malaise: 'Non, jamais de malaise.',
    atcd: 'Du cholestérol. Rien au cœur, à ma connaissance.', ttt: 'Un comprimé pour le cholestérol.', tabac: 'J\'ai arrêté il y a trente ans.',
  },
  K: ['debut', 'dyspnee', 'dl_thorax|douleur', 'malaise'],
  E: { constantes: { PA: '138/76', FC: 72 }, pa_2bras: 'PA 138/76 aux deux bras.',
    ausc_cardio: { foyer: 'aortique', r: 'Souffle méso-systolique râpeux, intense, maximal au foyer aortique, B2 diminué.', res: { aortique: 'Souffle maximal ici : systolique, rude, râpeux, intense, en losange. B2 très diminué.', pulmonaire: 'Souffle moins fort (il irradie).', tricuspide: 'Souffle discret.', mitral: 'Souffle lointain.', carotides: 'Souffle transmis aux deux carotides.', epigastre: 'Rien de particulier.' } },
    carotides: 'Souffle des deux côtés, de même timbre que le souffle cardiaque.' },
  KE: ['constantes', 'ausc_cardio', 'carotides'],
  dx: ['Rétrécissement aortique', 'Sténose aortique', 'Rétrécissement aortique calcifié', 'RA'], part: ['Valvulopathie', 'Insuffisance mitrale', 'Insuffisance aortique', 'Souffle cardiaque'],
  o: { avis: 1, domicile: 0.25, urgence: 0.25 }, fiche: '@cardio-rao',
  ind: 'Un souffle : trouve le foyer où il est maximal, et regarde où il irradie.',
});

MOD('ep', {
  s: 'cardio', sexe: 'F', age: [24, 44], u: 12, look: { ex: 'angoisse', sg: ['sueurs'] }, main: ['dl_thorax', 'douleur', 'dyspnee'],
  motif: 'Douleur thoracique et essoufflement brutal',
  ouv: 'Depuis ce matin j\'ai une douleur en bas de la poitrine à {cdf}, ça me coupe le souffle, et mon cœur bat super vite. J\'ai très peur.',
  A: {
    debut: 'D\'un coup, en me levant ce matin. Le souffle court tout de suite.', dl_thorax: 'En bas à {cdf}, sur le côté. Ça pique quand j\'inspire fort.',
    dl_siege: 'En bas à {cdf}, sur le côté de la poitrine.', dl_fact: 'Ça pique quand j\'inspire fort.', dl_type: 'Ça pique, comme un point.', dl_irr: 'Non, ça reste là.',
    dyspnee: 'Je suis essoufflée au moindre effort depuis ce matin.', palpit: 'Oui, mon cœur bat super vite.',
    hemoptysie: 'Un tout petit peu ce matin, dans un mouchoir. Ça m\'a affolée.', toux: 'Un peu, depuis ce matin.',
    atcd: 'Rien… ah si, je me suis cassé la cheville il y a un mois.', trauma: 'Je me suis cassé la cheville il y a un mois. On m\'a enlevé la botte plâtrée il y a trois jours.',
    voyage: 'Pas de voyage, mais j\'avais une botte plâtrée jusqu\'à il y a trois jours.', mollet: 'Mon mollet {cd} me fait mal depuis qu\'on a enlevé le plâtre.',
    ttt: 'La pilule. C\'est tout.', contracept: 'La pilule.', tabac: 'Une dizaine de cigarettes par jour.', atcd_fam: 'Pas de phlébite dans la famille, que je sache.',
    inquiet: 'J\'ai peur que ce soit le cœur…',
  },
  K: ['debut', 'dl_thorax|dl_siege|dl_fact', 'hemoptysie', 'trauma|voyage|atcd', 'mollet', 'ttt|contracept', 'tabac'],
  E: { constantes: { PA: '118/74', FC: 122, FR: 26, SpO2: 91, T: 37.6 }, mollets: 'Mollet {cd} douloureux à la palpation du trajet veineux, chaud, périmètre +4 cm par rapport à l\'autre côté, veines superficielles dilatées. Signe de Homans positif.', ausc_pulm: 'Murmure vésiculaire symétrique, pas de bruit surajouté.', ausc_cardio: 'Tachycardie régulière, pas de souffle.', aspect: 'Angoissée, en sueurs, respire vite.' },
  KE: ['constantes', 'mollets', 'ausc_pulm'],
  dx: ['Embolie pulmonaire', 'EP', 'Embolie pulmonaire sur thrombose veineuse profonde'], part: ['Thrombose veineuse profonde', 'Phlébite', 'TVP', 'Pneumothorax'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@cardio-ep',
  ind: 'Douleur thoracique brutale avec tachycardie : cherche les facteurs de risque thrombo-emboliques, et regarde ses jambes.',
});

MOD('htic', {
  s: 'neuro', sexe: 'M', age: [45, 66], u: 15, diff: 2, look: { ex: 'douleur' }, sgD: ['pf_d'], main: ['cephalee', 'douleur', 'deficit'],
  motif: 'Maux de tête et faiblesse d\'un côté',
  ouv: 'J\'ai mal à la tête tout le temps depuis trois semaines, partout. Rien ne passe. Et ma main {cdf}… elle ne m\'obéit plus bien.',
  A: {
    cephalee: 'Partout, comme si ma tête allait éclater. Tout le temps. Couché ou debout, c\'est pareil.', dl_siege: 'Partout dans la tête.', dl_type: 'Comme si ma tête allait éclater.',
    dl_fact: 'Rien ne la calme. Couché ou debout, c\'est pareil.', horaire: 'Tout le temps, et pire le matin.',
    debut: 'Trois semaines, et c\'est de pire en pire. La main a commencé il y a dix jours, puis la jambe {cdf} s\'est mise à traîner.', evol: 'De pire en pire depuis trois semaines.',
    nausees: 'J\'ai vomi deux fois ce matin. D\'un coup, sans avoir mal au cœur avant.', vision: 'Je vois double par moments, surtout quand je regarde sur le côté.',
    fievre: 'Non.', deficit: 'Ma main {cdf} lâche les objets, et ma jambe {cdf} traîne.', marche: 'Ma jambe {cdf} traîne un peu.',
    conscience: '(Sa femme) Il est plus lent, il cherche ses mots, et il s\'endort devant la télé à 19 h.', parole: '(Sa femme) Il cherche ses mots.',
    atcd: 'Rien.', ttt: 'Paracétamol, ibuprofène… rien n\'y fait.', tabac: 'Un paquet par jour.', alcool: 'Un verre de vin le soir.',
  },
  K: ['cephalee|dl_type|dl_siege|dl_fact', 'debut|evol', 'nausees', 'vision', 'fievre', 'deficit|marche', 'conscience|parole'],
  E: { glasgow: 'Glasgow 14 (Y4 V4 M6) : légère confusion.', force: 'Barré : le bras {cd} chute en quelques secondes. Mingazzini : la jambe {cdf} descend progressivement.', rot: 'À {cdf} : vifs, diffusés, polycinétiques. De l\'autre côté : normaux.', babinski: 'À {cdf} : extension lente et majestueuse du gros orteil (signe de Babinski). De l\'autre côté : flexion.', nc: 'Le bas du visage tombe à {cdf} quand il montre les dents ; le front et la fermeture des yeux sont symétriques. Un œil a du mal à aller vers l\'extérieur.' },
  KE: ['glasgow', 'force', 'rot', 'babinski', 'nc'],
  dx: ['Syndrome d\'hypertension intracrânienne', 'Hypertension intracrânienne', 'HTIC', 'Tumeur cérébrale', 'Processus expansif intracrânien'], part: ['Syndrome pyramidal', 'AVC', 'Méningite', 'Migraine'],
  o: { urgence: 1, avis: 0.25, domicile: 0 }, fiche: '@neuro-htic',
  ind: 'Céphalées de pire en pire, vomissements, vision double : pense au contenu du crâne. Et examine le côté qui lâche.',
});

MOD('parkinson', {
  s: 'neuro', age: [62, 82], look: { ex: 'amimie', sg: ['amimie'] }, main: ['tremble'],
  motif: 'Tremblement d\'une main',
  ouv: 'C\'est ma main {cdf} qui tremble. Surtout quand je ne fais rien, devant la télé. Et on me dit que je deviens lent{e}.',
  A: {
    tremble: 'Au repos, la main posée sur la cuisse. Quand je prends mon verre, ça se calme.', horaire: 'Au repos, devant la télé. Quand je fais quelque chose, ça se calme.',
    debut: 'Un an, un an et demi. Ça s\'est installé petit à petit.', evol: 'Petit à petit, ça s\'installe.',
    ecriture: 'Oui ! Elle devient de plus en plus petite au fil de la ligne. C\'est illisible.', marche: 'Je marche à tout petits pas, et mon bras {cd} ne bouge plus quand je marche, d\'après ma famille.',
    parole: 'Je parle tout bas, on doit me faire répéter.', voix: 'Je parle tout bas, on doit me faire répéter.',
    deficit: 'Pas de faiblesse, mais pour me lever du fauteuil il me faut du temps pour « lancer » le mouvement.', conscience: 'Ma famille dit que mon visage est figé, que je ne souris plus.',
    atcd: 'De la tension.', ttt: 'Un comprimé le matin pour la tension.', inquiet: 'J\'ai peur de devenir dépendant{e}.',
  },
  K: ['tremble|horaire', 'debut|evol', 'ecriture', 'marche', 'deficit|parole|voix'],
  E: { aspect: 'Visage figé, peu expressif, clignements rares.', marche: 'Petits pas, tronc penché en avant, bras {cd} collé au corps, demi-tour en plusieurs petits pas.', tonus: 'Résistance qui cède par à-coups, comme des crans (roue dentée). Le membre reste dans la position où tu le laisses. La rigidité augmente quand {il} fait des moulinets avec l\'autre main (Froment).', tremblement: 'Tremblement de repos de la main {cdf}, qui disparaît quand {il} attrape un objet.', coord: 'Doigt-nez précis, sans tremblement en fin de course.' },
  KE: ['marche', 'tonus', 'tremblement', 'rot|babinski', 'coord'],
  dx: ['Syndrome parkinsonien', 'Syndrome extrapyramidal', 'Maladie de Parkinson', 'Parkinson'], part: ['Syndrome cérébelleux', 'Tremblement essentiel'],
  o: { avis: 1, domicile: 0, urgence: 0 }, fiche: '@neuro-parkinson',
  ind: 'Quand tremble-t-{il} ? Au repos ou en bougeant ? Et regarde-{le|la} marcher, puis mobilise son poignet.',
});

MOD('meningite', {
  s: 'neuro', age: [17, 26], u: 10, diff: 2, look: { ex: 'douleur', sg: ['fievre', 'paleur', 'purpura'] }, main: ['cephalee', 'fievre'],
  motif: 'Fièvre et mal de tête intense',
  ouv: 'J\'ai trop mal à la tête depuis hier soir, j\'ai de la fièvre, j\'ai vomi… et la lumière me fait mal aux yeux.',
  A: {
    debut: 'Ça a commencé hier soir, et ça empire d\'heure en heure.', evol: 'Ça empire d\'heure en heure.', cephalee: 'Partout, très fort. Comme jamais.',
    nausees: 'J\'ai vomi d\'un coup, en jet, sans nausée avant.', photophobie: 'La lumière me fait mal aux yeux, et le moindre bruit me vrille la tête.',
    fievre: '39,8 tout à l\'heure. J\'ai pris du paracétamol il y a une heure.', ttt: 'Du paracétamol il y a une heure, c\'est tout.',
    lesion: 'Euh… j\'ai vu des petits points rouges sur les jambes ce matin. Je pensais que ce n\'était rien.', nuque: 'Oui, j\'ai du mal à baisser la tête.',
    contage: 'Ma colocataire avait de la fièvre la semaine dernière.', atcd: 'Rien.',
  },
  K: ['debut|evol', 'nausees', 'photophobie', 'fievre', 'lesion'],
  E: { constantes: { PA: '96/58', FC: 124, FR: 24, SpO2: 97, T: 38.4 }, nuque: 'Raideur douloureuse à la flexion de la nuque ; cette flexion entraîne une flexion des hanches et des genoux.', peau: { img: 'purpura', r: 'Taches rouge violacé sur les jambes, certaines en étoile, nécrotiques. Il y en a plus qu\'il y a dix minutes.' }, vitro: { fade: 0, r: 'La tache ne s\'efface pas sous le verre : c\'est un purpura.' } },
  KE: ['constantes', 'nuque', 'peau', 'vitro'],
  dx: ['Purpura fulminans', 'Méningite', 'Méningite bactérienne', 'Méningite à méningocoque', 'Méningococcémie', 'Syndrome méningé'], part: ['Migraine', 'Hémorragie méningée', 'Purpura'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@neuro-meninge',
  ind: 'Fièvre, céphalées, vomissements, photophobie : déshabille-la et regarde toute sa peau. Vite.',
});

MOD('sciatique', {
  titre: 'Sciatique commune (L5 ou S1)',
  s: 'rhumato', age: [22, 46], look: { ex: 'douleur' }, main: ['dl_dos', 'douleur'],
  motif: 'Douleur lombaire irradiant dans la jambe',
  A: {
    debut: 'Samedi, en portant un meuble très lourd. J\'ai senti un claquement dans le dos.', trauma: 'J\'ai porté un meuble très lourd samedi, j\'ai senti un claquement.',
    dl_fact: 'Allongé{e}, ça va mieux. Ça empire quand je bouge ou que je reste longtemps assis{e}.', impuls: 'Oh oui ! Comme une décharge dans la jambe.',
    horaire: 'Je dors à peu près. Le matin, cinq minutes et c\'est reparti.', raideur: 'Le matin, cinq minutes et c\'est reparti.',
    episodes: 'Deux lumbagos : l\'an dernier et il y a trois ans. Bloqué{e} deux jours à chaque fois.', atcd: 'Deux lumbagos, c\'est tout. Pas de cancer, pas de drogue, pas de traitement particulier.',
    fievre: 'Non.', aeg: 'Non, rien de tout ça.', sphincter: 'Non, rien.', deficit: 'Non, j\'ai ma force.', ttt: 'Rien, à part du paracétamol depuis samedi.', drogue: 'Non, jamais.',
    dl_dos: 'Oui, en bas du dos, et ça descend dans la jambe {cdf}.',
  },
  V: [
    { var: 'S1', ouv: 'J\'ai porté un meuble très lourd samedi, j\'ai senti un claquement dans le dos. Depuis, ça me lance dans la fesse et derrière la jambe {cdf}.',
      A: { dl_irr: 'Ça part de la fesse, ça descend derrière la cuisse, le mollet, jusque sous le pied et le petit orteil.', dl_siege: 'La fesse, puis derrière la cuisse et le mollet {cd}, jusque sous le pied.', sensib: 'Un peu de fourmillements sous le pied {cd}.' },
      E: { rot: 'Achilléen aboli à {cdf}, présent de l\'autre côté. Rotuliens normaux et symétriques.', sensibilite: 'Hypoesthésie discrète de la plante et du bord externe du pied {cd}.', pointes_talons: '{Il} tient sur les talons et sur la pointe des pieds : pas de déficit moteur franc.' },
      dx: ['Sciatique S1', 'Radiculalgie S1', 'Lombosciatique S1', 'Sciatique commune S1'], part: ['Sciatique', 'Sciatique commune', 'Hernie discale', 'Radiculalgie commune', 'Sciatique L5', 'Lumbago'] },
    { var: 'L5', ouv: 'J\'ai porté un meuble très lourd samedi, j\'ai senti un claquement dans le dos. Depuis, ça me lance dans la fesse et sur le côté de la jambe {cdf}.',
      A: { dl_irr: 'Ça part de la fesse, ça descend sur le côté de la cuisse et de la jambe, jusque sur le dessus du pied et le gros orteil.', dl_siege: 'La fesse, puis le côté de la cuisse et de la jambe {cdf}, jusque sur le dessus du pied.', sensib: 'Des fourmillements sur le dessus du pied {cd}.' },
      E: { rot: 'Réflexes rotuliens et achilléens présents et symétriques.', sensibilite: 'Hypoesthésie discrète du dos du pied {cd}.', pointes_talons: '{Il} tient sur la pointe des pieds et sur les talons : pas de déficit moteur franc.' },
      dx: ['Sciatique L5', 'Radiculalgie L5', 'Lombosciatique L5', 'Sciatique commune L5'], part: ['Sciatique', 'Sciatique commune', 'Hernie discale', 'Radiculalgie commune', 'Sciatique S1', 'Lumbago'] },
  ],
  K: ['dl_irr|dl_siege', 'dl_fact|horaire|raideur', 'impuls', 'atcd|episodes', 'fievre|aeg', 'sphincter'],
  E: { rachis: 'Raideur lombaire, légère attitude antalgique. La pression entre L5 et S1 déclenche la douleur dans la jambe (signe de la sonnette). Schober 10 → 12 cm.', lasegue: 'Douleur de la jambe {cdf} reproduite à 40° d\'élévation.' },
  KE: ['rachis', 'lasegue', 'rot', 'pointes_talons|sensibilite'],
  o: { domicile: 1, avis: 0.5, urgence: 0 }, fiche: '@rhumato-sciatique',
  ind: 'Fais-lui décrire le trajet exact de la douleur, jusqu\'au pied. Et cherche les drapeaux rouges.',
});

MOD('arthrite-septique', {
  s: 'rhumato', age: [40, 72], u: 12, look: { ex: 'douleur', sg: ['fievre', 'sueurs'] }, main: ['articul', 'douleur'],
  motif: 'Genou gonflé et très douloureux',
  ouv: 'Mon genou {cd} a gonflé cette nuit, je ne peux plus poser le pied. Ça me lance même au repos. Et j\'ai de la fièvre.',
  A: {
    oedemes: 'Juste le genou {cd}, il est très gonflé.',
    debut: 'D\'un coup, dans la nuit.', articul: 'Juste le genou {cd}. Il est gros, rouge et chaud.', dl_siege: 'Le genou {cd}, seulement.',
    dl_fact: 'Rien ne calme, les antalgiques ne font rien. Le genou un peu plié, c\'est le seul moyen.', horaire: 'Tout le temps, même au repos, même la nuit.',
    fievre: '39,5 cette nuit, avec des frissons.', atcd: 'Un diabète, avec des cachets. Pas toujours bien équilibré.',
    trauma: 'Je me suis coupé{e} sous le pied {cd} il y a une semaine, en marchant pieds nus au jardin.', episodes: 'Jamais eu de crise au gros orteil ni au genou.',
    ttt: 'Mes cachets pour le diabète. Pas d\'anticoagulant.',
  },
  K: ['debut', 'articul|dl_siege', 'fievre', 'atcd', 'trauma', 'episodes|ttt'],
  E: { constantes: { PA: '122/74', FC: 108, T: 39.2 }, articulations: 'Genou {cd} gros, rouge, chaud, reliefs effacés. Choc rotulien positif. Mobilisation impossible tant c\'est douloureux.', ganglions: 'Ganglions inguinaux {cd}s sensibles.', pieds: 'Plaie plantaire {cdf} rouge, un peu suintante.' },
  KE: ['constantes', 'articulations', 'pieds', 'ganglions'],
  dx: ['Arthrite septique', 'Arthrite septique du genou', 'Monoarthrite septique', 'Arthrite infectieuse'], part: ['Goutte', 'Monoarthrite', 'Hydarthrose'],
  o: { urgence: 1, avis: 0.25, domicile: 0 }, fiche: '@rhumato-septique',
  ind: 'Une monoarthrite fébrile : cherche une porte d\'entrée, et ne donne rien avant d\'avoir ponctionné.',
});

MOD('pr', {
  s: 'rhumato', sexe: 'F', age: [32, 62], look: { ex: 'inquiet' }, main: ['articul', 'douleur', 'raideur'],
  motif: 'Douleurs des mains et des poignets',
  ouv: 'Depuis deux mois, j\'ai mal aux mains, aux poignets, et même sous les pieds. Le matin, je suis rouillée : je n\'arrive même plus à ouvrir une bouteille.',
  A: {
    horaire: 'La nuit, vers 4-5 h, ça me réveille. Et le matin, il me faut deux bonnes heures pour me dérouiller.', raideur: 'Deux bonnes heures le matin pour me dérouiller.',
    articul: 'Les deux mains pareil : les jointures à la base des doigts et celles du milieu. Les deux poignets. Et sous l\'avant des pieds. Le bout des doigts, ça va. J\'ai dû retirer mes bagues.',
    dl_siege: 'Les mains, les poignets, l\'avant des pieds. Les deux côtés pareil.', debut: 'Deux mois. C\'est arrivé juste après le décès de mon père.',
    dl_fact: 'Le paracétamol ne fait rien. L\'ibuprofène, un peu.', tabac: 'Un paquet par jour depuis 25 ans.',
    atcd: 'Rien… ah, mes gencives saignent, le dentiste parle de parodontite.', lesion: 'Non, pas de plaques sur la peau.',
    inquiet: 'De finir avec les mains déformées…',
  },
  K: ['horaire|raideur', 'articul|dl_siege', 'debut', 'dl_fact', 'tabac'],
  E: { constantes: { T: 37.8 }, radio_os: { img: 'radio-pr', r: 'Mains et pieds : déminéralisation en bandes des têtes articulaires (métacarpo-phalangiennes), pincement diffus de l\'interligne, érosion osseuse sur une tête de 5e métatarsien.' }, mains: 'Doigts en fuseau (IPP gonflées), MCP gonflées, des deux côtés. IPD normales. Pas de nodosités d\'Heberden ni de Bouchard.', articulations: 'Synovites des MCP 2-3, des IPP 2-3-4 et des poignets, des deux côtés ; douleur à la pression des avant-pieds.', peau: 'Pas de psoriasis, pas d\'éruption du visage.' },
  KE: ['mains', 'articulations', 'peau|ongles'],
  dx: ['Polyarthrite rhumatoïde', 'PR', 'Polyarthrite rhumatoïde débutante'], part: ['Rhumatisme inflammatoire', 'Polyarthrite', 'Arthrose', 'Spondyloarthrite'],
  o: { avis: 1, domicile: 0, urgence: 0.25 }, fiche: '@rhumato-pr',
  ind: 'Quand est-ce que ça fait mal, et combien de temps dure la raideur ? Puis regarde quelles articulations sont touchées.',
});

MOD('lyell', {
  s: 'derma', age: [40, 75], u: 9, diff: 2, look: { ex: 'douleur', sg: ['eruption', 'fievre'] }, main: ['lesion', 'douleur'],
  motif: 'Peau qui brûle et qui se décolle',
  ouv: 'Depuis hier, ma peau brûle, elle est toute rouge, et ce matin elle part en lambeaux. J\'ai mal dans la bouche aussi.',
  A: {
    ttt: 'Il y a dix jours, on m\'a donné un antibiotique pour une infection urinaire… un sulfamide, je crois. Et de l\'ibuprofène pour le dos.',
    prurit: 'Ça brûle, ça fait très mal. Ça ne gratte pas vraiment.', dl_type: 'Ça brûle, très fort.', fievre: '39 hier soir.',
    muqueuses: 'La bouche est pleine de plaies, et les yeux piquent.', debut: 'Hier matin, des taches rouges. Et ça s\'étend d\'heure en heure.', evol: 'Ça s\'étend d\'heure en heure.',
    lesion: 'De grandes plaques rouges, et la peau qui part en lambeaux.', atcd: 'Une infection urinaire il y a dix jours.',
  },
  K: ['ttt', 'fievre', 'muqueuses', 'debut|evol'],
  E: { constantes: { PA: '102/64', FC: 112, T: 38.9 }, peau: { img: 'lyell', r: 'Grandes zones rouge sombre sur le tronc et les bras ; décollements en lambeaux laissant des érosions suintantes ; quelques bulles flasques. Plus d\'un tiers du corps, et ça progresse.' }, nikolsky: 'La peau se décolle sous ton doigt.', bouche: 'Érosions buccales étendues, conjonctives rouges.' },
  KE: ['constantes', 'peau', 'nikolsky', 'bouche'],
  dx: ['Syndrome de Lyell', 'Nécrolyse épidermique toxique', 'Nécrolyse épidermique', 'Lyell', 'Toxidermie grave'], part: ['Toxidermie', 'Brûlure', 'Allergie médicamenteuse'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@derma-lyell',
  ind: 'Une peau qui se décolle : quel médicament a-t-{il} commencé ces dernières semaines ? Et regarde ses muqueuses.',
});

MOD('melanome', {
  s: 'derma', age: [34, 66], job: ['Moniteur de voile', 'Monitrice de voile'], look: { ex: 'inquiet' }, main: ['lesion'],
  motif: 'Grain de beauté modifié',
  ouv: 'J\'ai plein de grains de beauté, mais on m\'a fait remarquer qu\'il y en a un, dans le dos, qui a changé depuis l\'été.',
  A: {
    lesion: 'Un grain de beauté dans le dos qui a grossi, devenu plus foncé par endroits, et moins rond. J\'en ai beaucoup, plus de cinquante.',
    evol: 'Il a grossi, il est devenu plus foncé par endroits, et il est moins rond.', debut: 'Ça a changé depuis l\'été.',
    soleil: 'Je travaille dehors au soleil depuis vingt ans… et des coups de soleil à la pelle quand j\'étais petit{e}.', travail: 'Je travaille dehors, au soleil, depuis vingt ans.',
    atcd_fam: 'Mon père a eu un mélanome.', prurit: 'Il a saigné une fois, quand je me suis gratté{e}.', atcd: 'Rien de particulier.',
  },
  K: ['lesion|evol', 'soleil|travail', 'atcd_fam'],
  E: { peau_totale: { pick: 1, r: 'Un nævus se distingue des autres : 9 mm, asymétrique, bords irréguliers, plusieurs couleurs.' }, peau: { img: 'melanome', r: 'Une cinquantaine de nævus sur le dos ; l\'un d\'eux ne ressemble pas aux autres.' }, dermoscopie: 'Réseau pigmentaire atypique, couleurs multiples.' },
  KE: ['peau_totale|peau', 'dermoscopie', 'ganglions'],
  dx: ['Mélanome', 'Mélanome cutané'], part: ['Nævus atypique', 'Carcinome basocellulaire'],
  o: { avis: 1, domicile: 0, urgence: 0.25 }, fiche: '@derma-melanome',
  ind: 'Compare ce grain de beauté à tous les autres : lequel ne ressemble pas à ses voisins ?',
});

MOD('zona', {
  s: 'derma', age: [58, 86], look: { ex: 'douleur' }, main: ['douleur', 'lesion', 'dl_thorax'],
  motif: 'Douleur d\'un côté de la poitrine et boutons',
  ouv: 'Depuis trois jours, j\'ai une brûlure sur le côté {cd} de la poitrine, comme un coup de couteau. Et hier, des boutons sont apparus au même endroit.',
  A: {
    debut: 'La douleur depuis trois jours, les boutons depuis hier. La douleur est venue avant : j\'ai cru que c\'était le cœur !',
    dl_siege: 'Une bande qui part du dos et vient devant, seulement à {cdf}.', dl_thorax: 'Une brûlure sur le côté {cd}, en bande, du dos vers l\'avant.',
    lesion: 'Des petits boutons en bande, du dos vers l\'avant, seulement à {cdf}.', dl_type: 'Ça brûle. Ça ne serre pas.', dl_fact: 'Pareil à l\'effort et au repos.',
    dl_irr: 'Ça fait le tour, du dos vers l\'avant, d\'un seul côté.', prurit: 'Ça brûle surtout.', atcd: 'Rien de spécial. La varicelle enfant, comme tout le monde à l\'époque.',
    dyspnee: 'Non.',
  },
  K: ['debut', 'dl_siege|lesion|dl_irr|dl_thorax', 'dl_type|dl_fact'],
  E: { constantes: { T: 37.4 }, peau: { img: 'zona', r: 'Sur une bande à {cdf} : petites élevures translucides remplies de liquide clair, en bouquets sur un fond rouge ; certaines ont un centre déprimé (vésicules ombiliquées).' }, vitro: { fade: 1, r: 'Le fond rouge s\'efface sous le verre : c\'est un érythème.' } },
  KE: ['peau', 'ausc_cardio|ausc_pulm'],
  dx: ['Zona', 'Zona intercostal', 'Zona thoracique'], part: ['Herpès', 'Varicelle'],
  o: { domicile: 1, avis: 0.5, urgence: 0 }, fiche: '@derma-zona',
  ind: 'Une douleur en bande, d\'un seul côté, puis des vésicules : regarde la lésion élémentaire et sa disposition.',
});

MOD('angiocholite', {
  s: 'hge', age: [35, 68], u: 12, look: { ex: 'douleur', sg: ['ictere', 'fievre'] }, main: ['dl_abdo', 'douleur', 'fievre'],
  motif: 'Douleur sous les côtes à droite et fièvre',
  ouv: 'J\'ai mal sous les côtes à droite depuis hier, j\'ai des frissons, et ma famille trouve que j\'ai les yeux jaunes.',
  A: {
    episodes: 'Plusieurs crises cette année, sous les côtes à droite, qui montaient vers l\'épaule droite. Ça passait tout seul en quelques heures. On m\'a parlé de calculs.',
    atcd: 'Un peu de surpoids. On m\'a parlé de calculs dans la vésicule.', debut: 'Depuis hier. Cette fois ça ne passe pas, et j\'ai de la fièvre.', evol: 'Cette fois, ça ne passe pas.',
    fievre: 'Oui, avec des frissons. J\'ai pris du paracétamol il y a deux heures.', ttt: 'Deux paracétamols il y a deux heures.',
    urines: 'Mes urines sont foncées comme du coca.', transit: 'Mes selles sont toutes pâles.', ictere: 'Oui, ma famille dit que j\'ai les yeux jaunes.',
    prurit: 'Oui, ça me gratte partout depuis hier.', dl_irr: 'Vers l\'épaule droite.', dl_siege: 'Sous les côtes à droite.', alcool: 'Très rarement.',
  },
  K: ['episodes|atcd', 'fievre', 'urines|transit', 'ictere'],
  E: { constantes: { PA: '112/70', FC: 106, T: 38.2 }, aspect: 'Conjonctives jaunes, peau jaune.', ausc_abdo: 'Bruits hydro-aériques présents.', palp_abdo: { q: 'hcd', r: 'Douleur de l\'hypochondre droit, sans défense ni contracture.' } },
  KE: ['constantes', 'aspect', 'ausc_abdo', 'palp_abdo'],
  dx: ['Angiocholite', 'Angiocholite lithiasique'], part: ['Cholécystite', 'Colique hépatique', 'Lithiase biliaire', 'Hépatite'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@hge-angiocholite',
  ind: 'Douleur de l\'hypochondre droit, fièvre… et le troisième élément ? Regarde ses yeux, demande ses urines et ses selles.',
});

MOD('idm-inferieur', {
  s: 'hge', sexe: 'M', age: [55, 76], u: 12, diff: 3, look: { ex: 'douleur', sg: ['sueurs', 'paleur'], w: 4 }, main: ['dl_abdo', 'douleur'],
  motif: 'Douleur à l\'estomac et vomissements',
  ouv: 'J\'ai mal à l\'estomac depuis une heure, j\'ai vomi deux fois. J\'ai dû manger un truc pas frais hier soir.',
  A: {
    dl_type: 'Ça serre… comme un étau, là, au creux de l\'estomac.', dl_irr: 'Maintenant que vous le dites… dans la mâchoire, et un peu dans le bras gauche.',
    dl_siege: 'Au creux de l\'estomac.', debut: 'Au repos, il y a une heure.', atcd: 'Du diabète, de la tension, du cholestérol.',
    ttt: 'De la metformine, et un bêtabloquant pour la tension.', tabac: 'Un paquet par jour.', dl_fact: 'Rien ne la change, ni les repas, ni de me pencher en avant.',
    nausees: 'J\'ai vomi deux fois.', alimentation: 'Un plat à emporter hier soir, rien de spécial.', sueurs: 'Je suis en sueur, oui.', dyspnee: 'Un peu oppressé.',
    dl_thorax: 'Non… enfin, ça serre un peu, mais c\'est surtout l\'estomac.',
  },
  K: ['dl_type', 'dl_irr', 'debut', 'atcd', 'ttt', 'tabac'],
  E: { constantes: { PA: '104/66', FC: 64, FR: 20, SpO2: 95 }, aspect: 'Pâle, en sueurs, anxieux.', palp_abdo: { def: 'Souple, pas de défense ; la douleur ne change pas.', r: 'Abdomen souple, pas de défense ; la palpation ne modifie pas la douleur.' }, pa_2bras: 'Symétrique aux deux bras.', ausc_cardio: 'Bruits du cœur réguliers, pas de souffle, pas de frottement.', ausc_pulm: 'Pas de crépitants.' },
  KE: ['constantes', 'aspect', 'palp_abdo', 'ausc_cardio'],
  dx: ['Infarctus du myocarde', 'Infarctus du myocarde inférieur', 'Syndrome coronarien aigu', 'SCA', 'IDM', 'Infarctus'], part: ['Pancréatite', 'Ulcère', 'Gastro-entérite'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@hge-idm',
  ind: 'Ne reste pas enfermé dans le ventre : regarde son terrain, la nature de la douleur, ses irradiations… et ses traitements.',
});

MOD('cirrhose', {
  s: 'hge', sexe: 'M', age: [50, 70], diff: 2, look: { ex: 'confus', sg: ['ictere', 'angiomes'], w: 3 }, main: ['ballon'],
  motif: 'Ventre qui gonfle et confusion',
  ouv: '(Sa femme) Il a le ventre qui gonfle depuis un mois, il a pris huit kilos de ventre, il est tout jaune… et depuis deux jours il dit n\'importe quoi.',
  A: {
    alcool: '(Il hésite) Une bouteille de vin par jour… et l\'apéro.', ballon: 'Progressivement, en un mois. Huit kilos, que du ventre.', debut: 'Le ventre, depuis un mois. La confusion, depuis deux jours.',
    lesion: '(Sa femme) Il a des bleus partout pour un rien.', vomit_sang: 'Non, rien de tout ça.', selles_sang: 'Non, pas de selles noires.',
    conscience: '(Sa femme) Il dort le jour, il est agité la nuit, il ne sait plus quel jour on est.', trauma: 'Non, pas de chute.', fievre: 'Non.',
    ttt: 'Aucun. Il ne voit jamais de médecin.', ictere: '(Sa femme) Il est tout jaune, les yeux aussi.', aeg: 'Il mange moins, mais il a pris du ventre.',
  },
  K: ['alcool', 'ballon|debut', 'conscience', 'vomit_sang|selles_sang', 'lesion', 'fievre|trauma'],
  E: { aspect: 'Ictère cutanéo-conjonctival ; angiomes stellaires sur le thorax ; érythrose palmaire ; gynécomastie ; hippocratisme digital.', insp_abdo: 'Abdomen distendu, ombilic déplissé ; circulation veineuse collatérale autour de l\'ombilic.', perc_abdo: 'Matité des flancs, sonorité autour de l\'ombilic ; la matité se déplace quand il se tourne sur le côté.', flot: 'Signe du flot positif.', foie: 'Bord inférieur du foie dur, tranchant. Pôle inférieur de la rate palpable.', flapping: 'Astérixis : les mains « battent » quand il tend les bras.', glasgow: 'Glasgow 14 (Y4 V4 M6).' },
  KE: ['aspect', 'insp_abdo', 'perc_abdo|flot', 'flapping', 'foie'],
  dx: ['Cirrhose décompensée', 'Cirrhose', 'Cirrhose alcoolique', 'Encéphalopathie hépatique', 'Insuffisance hépatique'], part: ['Ascite', 'Hypertension portale', 'Hépatite'],
  o: { urgence: 1, avis: 0.5, domicile: 0 }, fiche: '@hge-cirrhose',
  ind: 'Un gros ventre, un ictère, une confusion : cherche l\'insuffisance hépatique et l\'hypertension portale, signe par signe.',
});

MOD('appendicite', {
  s: 'chir', age: [15, 30], u: 14, look: { ex: 'douleur', sg: ['fievre'] }, main: ['dl_abdo', 'douleur'],
  motif: 'Douleur abdominale en bas à droite',
  ouv: 'J\'ai mal au ventre depuis hier soir. Au début c\'était au milieu, en haut, et maintenant c\'est en bas à droite. J\'ai vomi deux fois.',
  A: {
    debut: 'D\'un coup, au creux de l\'estomac. Puis c\'est descendu en bas à droite cette nuit.', dl_siege: 'En bas à droite. Au début c\'était au creux de l\'estomac.',
    dl_fact: 'Elle ne me lâche pas. Dès que je bouge ou que je tousse, c\'est pire.', dl_irr: 'Non, elle reste là.', fievre: '38,1 ce matin.',
    transit: 'Normal. Pas de diarrhée.', atcd: 'Rien. Jamais opéré{e}.', atcd_chir: 'Jamais opéré{e}.', nausees: 'J\'ai vomi deux fois.', aeg: 'Pas faim du tout.',
    urines: 'Normales.', contracept: 'Rien de ce côté-là.',
  },
  K: ['debut|dl_siege', 'dl_fact', 'fievre', 'transit', 'atcd|atcd_chir'],
  E: { constantes: { PA: '124/72', FC: 98, T: 38.2 }, bouche: 'Langue blanchâtre, chargée.', ausc_abdo: 'Bruits hydro-aériques présents, un peu diminués.', palp_abdo: { q: 'fid', r: 'Défense de la fosse iliaque droite, douleur maximale au point de McBurney.' }, appendic: 'Douleur vive à la décompression brutale ; comprimer la fosse iliaque gauche déclenche une douleur à droite ; douleur à la flexion contrariée de la cuisse droite.' },
  KE: ['constantes', 'ausc_abdo', 'palp_abdo', 'appendic'],
  dx: ['Appendicite', 'Appendicite aiguë'], part: ['Péritonite', 'Gastro-entérite', 'Colique néphrétique'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@chir-appendicite',
  ind: 'Douleur qui a migré du creux de l\'estomac vers la fosse iliaque droite : ausculte, puis palpe en commençant loin de la douleur.',
});

MOD('hernie-etranglee', {
  s: 'chir', sexe: 'M', age: [65, 86], u: 12, look: { ex: 'douleur', sg: ['paleur'] }, main: ['dl_abdo', 'nausees', 'ballon'],
  motif: 'Vomissements et ventre gonflé',
  ouv: 'Je vomis depuis ce matin, j\'ai le ventre gonflé comme un ballon, et j\'ai mal en bas à droite.',
  A: {
    transit: 'Rien depuis deux jours. Ni selles, ni gaz.', nausees: 'Je vomis depuis ce matin. Ça me soulage un peu, sur le moment.',
    masse: 'Ah ! J\'ai une petite boule dans l\'aine droite depuis des années, elle rentrait toute seule quand je m\'allongeais. Depuis hier, elle ne rentre plus et elle est très douloureuse.',
    atcd_chir: 'Jamais opéré du ventre.', atcd: 'La prostate, c\'est tout.', fievre: 'Je ne crois pas.', ttt: 'Un cachet pour la prostate.',
    debut: 'Depuis hier, et c\'est de pire en pire.', ballon: 'Oui, gonflé comme un ballon depuis hier.', dl_siege: 'En bas à droite, vers l\'aine.',
  },
  K: ['transit', 'nausees', 'masse', 'atcd_chir'],
  E: { constantes: { PA: '108/70', FC: 110, T: 37.8 }, insp_abdo: 'Abdomen distendu, tendu. Pas de cicatrice.', ausc_abdo: 'Bruits hydro-aériques augmentés.', perc_abdo: 'Tympanisme diffus.', orifices: 'Masse inguinale droite dure, très douloureuse, non réductible, sans impulsion à la toux.', palp_abdo: { def: 'Sensible, sans contracture.', r: 'Sensibilité diffuse, sans contracture.' } },
  KE: ['insp_abdo', 'ausc_abdo', 'perc_abdo', 'orifices'],
  dx: ['Hernie inguinale étranglée', 'Hernie étranglée', 'Occlusion sur hernie étranglée', 'Syndrome occlusif', 'Occlusion intestinale'], part: ['Hernie inguinale', 'Appendicite'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: '@chir-hernie',
  ind: 'Vomissements, ventre gonflé, plus de gaz : un syndrome occlusif. Il en reste un examen systématique que personne ne fait…',
});

MOD('larynx', {
  s: 'orl', sexe: 'M', age: [55, 76], diff: 2, look: { ex: 'angoisse', sg: ['gris', 'tirage'] }, main: ['dyspnee'],
  motif: 'Difficulté à respirer qui s\'aggrave',
  ouv: 'Depuis deux ou trois mois, j\'ai de plus en plus de mal à faire rentrer l\'air. Ça siffle quand j\'inspire. Et l\'autre jour, j\'ai craché un peu de sang.',
  A: {
    crachats: 'Une ou deux fois, des filets de sang. Sinon, non.',
    debut: 'Deux-trois mois. C\'est venu petit à petit.', evol: 'Ça empire chaque semaine.',
    dyspnee: 'C\'est pour faire entrer l\'air ! L\'inspiration est longue, difficile. Je dois m\'arrêter pour reprendre mon souffle en parlant.',
    sifflement: 'Ça siffle quand j\'inspire.', sommeil: 'La nuit, j\'ai peur de m\'étouffer.', voix: 'La voix est plus rauque depuis quelques mois.', degluti: 'Avaler, ça va.',
    hemoptysie: 'Deux fois. Des filets de sang.', tabac: 'Un paquet par jour depuis mes 15 ans.', alcool: 'Trois-quatre verres par jour.',
    aeg: 'Cinq kilos, sans faire exprès.', fievre: 'Non, rien.', contage: 'Non, personne de malade.', atcd: 'Je ne sais pas, je ne vais jamais chez le médecin.',
    atcd_chir: 'Jamais opéré, jamais intubé.', trauma: 'Non, jamais de choc.', masse: 'Des boules dans le cou, oui, depuis peu.',
  },
  K: ['debut|evol', 'dyspnee', 'voix', 'hemoptysie', 'tabac', 'alcool', 'aeg'],
  E: { insp_thorax: 'Temps inspiratoire nettement allongé par rapport à l\'expiration ; tirage sus-claviculaire discret.', ganglions: 'Adénopathies cervicales des deux côtés : dures, irrégulières, peu mobiles, fixées aux plans profonds.', nasofibro: 'Volumineuse tumeur du larynx qui réduit le passage de l\'air.', ausc_pulm: 'Bruit inspiratoire transmis, pas de sibilants.' },
  KE: ['insp_thorax', 'ganglions', 'nasofibro'],
  dx: ['Cancer du larynx', 'Tumeur maligne du larynx', 'Tumeur du larynx', 'Carcinome du larynx'], part: ['Laryngite', 'Asthme', 'BPCO'],
  o: { avis: 1, urgence: 0.5, domicile: 0 }, fiche: '@orl-larynx',
  ind: 'Gêne pour faire entrer l\'air : c\'est le larynx. TILT pour décrire, VITA pour chercher la cause.',
});

MOD('cholesteatome', {
  s: 'orl', age: [18, 36], look: { ex: 'inquiet' }, main: ['oreille'],
  motif: 'Oreille qui coule et qui fait mal',
  ouv: 'Mon oreille {cdf} coule encore, ça sent mauvais, et elle me fait mal par moments. C\'est toujours la même oreille, depuis que je suis petit{e}.',
  A: {
    oreille: 'Un écoulement sale, verdâtre, qui sent vraiment mauvais. Pas de sang.', dl_int: '3 ou 4 sur 10 quand elle vient. Et parfois rien du tout.',
    debut: 'Depuis l\'enfance. Toujours le même côté.', episodes: 'Ça revient sans arrêt, depuis l\'enfance.',
    atcd: 'Plein d\'otites petit{e}, trois fois des yoyos, et deux opérations de cette oreille… mais ça revient.', atcd_chir: 'Deux opérations de cette oreille.',
    audition: 'Moins bien qu\'avant de ce côté, oui.', vertige: 'Non, jamais.', deficit: 'Non, mon visage bouge normalement.',
    ttt: 'Souvent des gouttes antibiotiques ! Ça marche un temps, puis ça recommence.',
  },
  K: ['oreille', 'debut|episodes', 'atcd|atcd_chir', 'audition', 'vertige', 'ttt'],
  E: { otoscopie: { img: 'tympan-chol', r: 'Côté {cd} : tympan non intègre, rétracté, squames blanches, plus de triangle lumineux ni de marteau visible, pseudo-tuméfaction blanchâtre. De l\'autre côté : normal.' }, nc: 'Motricité de la face normale et symétrique.' },
  KE: ['otoscopie', 'nc'],
  dx: ['Cholestéatome', 'Cholestéatome de l\'oreille moyenne', 'Otite chronique cholestéatomateuse'], part: ['Otite chronique', 'Otite externe', 'Otite moyenne aiguë'],
  o: { avis: 1, domicile: 0, urgence: 0 }, fiche: '@orl-cholesteatome',
  ind: 'Une otorrhée qui récidive depuis l\'enfance du même côté : décris-la avec TILT, puis regarde le tympan.',
});
