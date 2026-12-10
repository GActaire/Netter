/* ============ libre-modeles-3.js — nouveaux syndromes : peau, digestif, chirurgie, ORL ============ */
Object.assign(FICHES_L, {
  jambe: { t: 'Grosse jambe rouge', src: 'Sémiologie dermatologique', p: [
    ['Érysipèle : une seule nappe rouge aux limites brutales, aiguë, fébrile, douloureuse', '+++'],
    ['Première cause de grosse jambe rouge, très fréquente', ''],
    ['Érythème noueux : plusieurs taches rouges arrondies, séparées les unes des autres (nouures)', ''],
    ['Vitropression : un érythème s\'efface, un purpura ne s\'efface pas', '+++'],
    ['Approche analytique : des critères pour distinguer deux tableaux qui se ressemblent', '']] },
  psoriasis: { t: 'Lésion élémentaire et topographie', src: 'Sémiologie dermatologique · rhumatologique 2', p: [
    ['Psoriasis : plaques érythémato-squameuses, bien limitées', '+++'],
    ['Topographie élective : cuir chevelu, coudes, genoux, région sacrée', '+++'],
    ['Clé diagnostique : ponctuations en dé à coudre sur les ongles', ''],
    ['Le psoriasis unguéal s\'associe aux spondyloarthrites périphériques', ''],
    ['La lésion élémentaire se cherche en périphérie : plus fraîche, pas encore modifiée par le grattage', '']] },
  tumeurs: { t: 'Tumeurs cutanées', src: 'Sémiologie dermatologique', p: [
    ['Carcinome basocellulaire : lésion qui évolue longtemps ; la perle est sa signature', '+++'],
    ['Le basocellulaire ne donne pas de métastases et ne touche jamais les muqueuses (origine pilaire)', ''],
    ['Carcinome spinocellulaire : comme un bourgeon ; peut donner des métastases', ''],
    ['Mélanome : ABCDE et vilain petit canard ; parfois achromique (rouge)', '+++']] },
  epi: { t: 'Douleur épigastrique : les vignettes du cours', src: 'Initiation HGE', p: [
    ['Ulcère : brûlure épigastrique soulagée par l\'alimentation, sans défense ; diagnostic par endoscopie', '+++'],
    ['Causes de l\'ulcère : anti-inflammatoires, Helicobacter pylori, tabac ; complications : perforation, hémorragie, sténose', '+++'],
    ['Ulcère perforé : douleur brutale (quelques secondes), très intense, sans position antalgique, avec défense ; scanner', '+++'],
    ['Pancréatite aiguë : douleur rapidement progressive, transfixiante, aggravée par les repas, soulagée penché en avant', '+++'],
    ['Pancréatite grave : hématomes des flancs (Grey Turner) ou péri-ombilical (Cullen)', ''],
    ['Toujours éliminer un infarctus inférieur devant une douleur épigastrique', '+++']] },
  hcd: { t: 'Hypochondre droit : colique, cholécystite, angiocholite', src: 'Initiation HGE', p: [
    ['Colique hépatique : douleur de l\'hypochondre droit, rapide, qui dure quelques heures et disparaît seule', '+++'],
    ['Irradiation vers l\'épaule droite : douleur projetée (nerf phrénique, C3-C5)', ''],
    ['Cholécystite : douleur de l\'hypochondre droit et fièvre persistante, généralement sans ictère ; Murphy positif', '+++'],
    ['Angiocholite : douleur de l\'hypochondre droit, fièvre, ictère', '+++'],
    ['Le surpoids favorise les calculs biliaires', '']] },
  hemo: { t: 'Hémorragies digestives', src: 'Initiation HGE', p: [
    ['Hématémèse : vomir du sang rouge, saignement haut (œsophage, estomac, duodénum)', '+++'],
    ['Méléna : selles noires comme du charbon ou du goudron, odeur caractéristique', '+++'],
    ['Rectorragie : sang rouge seul ; hématochézie : sang rouge mêlé aux selles', '+++'],
    ['Une hémorragie haute très abondante peut donner du sang rouge par l\'anus', '+++'],
    ['Le diagnostic est clinique : il faut regarder les selles', '']] },
  diarrhee: { t: 'Diarrhée aiguë : dysentérique ou cholériforme', src: 'Chirurgie digestive', p: [
    ['Diarrhée : selles non moulées plus de 3 fois par 24 h et/ou plus de 300 g/24 h ; aiguë si moins de 2 semaines', ''],
    ['Syndrome dysentérique : évacuations glaireuses, mucopurulentes, sanglantes ; syndrome rectal (épreintes, ténesme) ; fièvre ; atteinte invasive du côlon', 'A'],
    ['Syndrome cholériforme : diarrhée aqueuse abondante, souvent avec vomissements, sans fièvre ; germes toxinogènes', 'A'],
    ['Choléra : le traitement principal, c\'est l\'hydratation', ''],
    ['Causes infectieuses ++ : TIAC, voyage', '']] },
  constipation: { t: 'Constipation et signes d\'alarme', src: 'Chirurgie digestive', p: [
    ['Constipation : moins de 3 selles par semaine et/ou efforts de poussée exagérés ; chronique si plus de 6 mois', 'A'],
    ['Signes d\'alarme : AEG, amaigrissement, douleurs nocturnes, rectorragies ou méléna, syndrome rectal, masse, adénopathies, anémie, inflammation', 'A'],
    ['Diarrhée chronique, signes d\'alerte : plus de 50 ans, AEG, rectorragie ou méléna, modification récente et inexpliquée du transit → endoscopies', 'A'],
    ['Fausse diarrhée du constipé : débâcle de selles liquides après plusieurs jours sans selles → il faut des laxatifs', ''],
    ['Troubles fonctionnels intestinaux : douleurs et troubles du transit sans maladie organique ; mêmes signes d\'alarme à chercher', '']] },
  paroi: { t: 'Hernie, éventration, étranglement', src: 'Chirurgie digestive', p: [
    ['Hernie : un viscère sort par un orifice naturel ; éventration : par un orifice acquis (après une opération)', '+++'],
    ['Hernie typique : masse souple qui augmente à l\'effort et à la toux, qui rentre au repos', ''],
    ['Orifices herniaires : examen systématique, bilatéral, dynamique, debout, à la toux', '+++'],
    ['Hernie douloureuse et non réductible : penser à l\'étranglement, urgence chirurgicale', '+++'],
    ['Éventration : souvent au-dessus de l\'ombilic, réductible et indolore', '']] },
  palpation: { t: 'Palpation abdominale', src: 'Chirurgie digestive', p: [
    ['Ausculter avant de palper ; palper de la zone la moins douloureuse vers la plus douloureuse', '+++'],
    ['Défense : contraction qui finit par céder ; contracture : « ventre de bois », signe de péritonite aiguë', '+++'],
    ['Douleur de la fosse iliaque gauche chez la personne âgée : souvent une sigmoïdite (défense)', ''],
    ['Signe de Blumberg : douleur au relâchement brutal = irritation du péritoine', ''],
    ['Bruits hydro-aériques abolis (« silence ») : iléus, péritonite, occlusion', '']] },
  orl: { t: 'TILT, VITA, ASPECT : la méthode ORL', src: 'Initiation à l\'examen ORL', p: [
    ['TILT pour décrire un symptôme : Temporalité, Intensité, Localisation, Type', '+++'],
    ['VITA pour chercher la cause : Vasculaire ; Infectieux, Inflammatoire, Iatrogène, Idiopathique ; Tumoral, Traumatique, Toxique ; Autre', '+++'],
    ['ASPECT pour conclure : Aigu ou chronique, Sévérité, Porte d\'entrée, Étiologie, Complications, Terrain (avec la localisation)', '+++'],
    ['Les antécédents orientent : asthme, dermatite atopique, polypose naso-sinusienne et œsophagite à éosinophiles sont de la même famille inflammatoire (TH2)', ''],
    ['Une réponse aux corticoïdes oriente vers une composante inflammatoire, sans suffire au diagnostic', '']] },
  dysphonie: { t: 'Dysphonie', src: 'Initiation à l\'examen ORL', p: [
    ['Dysphonie : trouble de la voix ; la caractériser avec TILT', '+++'],
    ['Signes associés à chercher : douleur, signes infectieux, gêne respiratoire, chirurgie récente, intubation', ''],
    ['VITA : AVC sur terrain vasculaire, laryngite, intubation, tumeur, tabac et alcool, endocrinopathies', ''],
    ['Après une chirurgie thyroïdienne : penser à une lésion du nerf laryngé récurrent', '+++'],
    ['Sans récupération après un mois, le pronostic est réservé ; l\'orthophonie reste indiquée', '']] },
});

MOD('erysipele', {
  s: 'derma', age: [45, 82], look: { ex: 'douleur', sg: ['fievre'] }, main: ['lesion', 'douleur'],
  motif: 'Jambe rouge, chaude et fièvre',
  ouv: 'Ma jambe {cdf} est devenue toute rouge depuis hier, elle me fait mal et elle est chaude. Et j\'ai de la fièvre, avec des frissons.',
  A: {
    debut: 'Hier, d\'un coup : des frissons, puis la jambe est devenue rouge.', lesion: 'Une grande plaque rouge sur la jambe {cdf}, d\'un seul tenant.', evol: 'La rougeur s\'étend un peu depuis hier.',
    fievre: '39 hier soir, avec des frissons.', dl_siege: 'La jambe {cdf}, là où c\'est rouge.', mollet: 'Toute la jambe est rouge et chaude, pas que le mollet.', oedemes: 'Juste cette jambe-là, elle est un peu gonflée.',
    prurit: 'Ça ne gratte pas, ça fait mal.', trauma: 'J\'ai une fissure entre les orteils qui me démange depuis des semaines.', voyage: 'Non, je n\'ai pas été immobilisé{e}.',
    atcd: 'Un peu de surpoids, c\'est tout.', ttt: 'Rien.', dyspnee: 'Non.', dl_thorax: 'Non.',
  },
  K: ['debut', 'lesion|dl_siege', 'fievre', 'trauma', 'voyage|dyspnee'],
  E: { constantes: { FC: 104, T: 39.0 }, peau: 'Jambe {cdf} : une seule grande nappe rouge, chaude, douloureuse, aux bords nets (limites brutales).', vitro: { fade: 1, r: 'La rougeur s\'efface sous le verre.' }, ganglions: 'Ganglion inguinal {cd} sensible.', mollets: 'Pas de cordon veineux douloureux ; la douleur est celle de la plaque.', pieds: 'Intertrigo entre deux orteils du pied {cd}, avec une petite fissure.' },
  KE: ['constantes', 'peau', 'mollets|vitro', 'pieds|ganglions'],
  dx: ['Érysipèle', 'Érysipèle de jambe', 'Dermohypodermite bactérienne'], part: ['Thrombose veineuse profonde', 'Érythème noueux', 'Eczéma'],
  o: { domicile: 1, avis: 0.5, urgence: 0.5 }, fiche: 'jambe',
  ind: 'Une grosse jambe rouge fébrile : décris la plaque (une seule nappe ? des bords nets ?) et cherche la porte d\'entrée.',
});

MOD('psoriasis', {
  s: 'derma', age: [20, 58], look: {}, main: ['lesion'],
  motif: 'Plaques sur les coudes et les genoux',
  ouv: 'J\'ai des plaques rouges qui pèlent sur les coudes et les genoux, depuis des mois. Ça part et ça revient.',
  A: {
    lesion: 'Des plaques rouges, épaisses, qui pèlent en petites peaux blanches. Sur les coudes, les genoux, et un peu en bas du dos.', debut: 'Plusieurs mois. Ça va et ça vient.',
    evol: 'Par poussées, c\'est pire quand je suis stressé{e}.', prurit: 'Un peu, parfois.', episodes: 'Ça revient régulièrement.', articul: 'Non, mes articulations vont bien.',
    dl_dos: 'Non.', atcd_fam: 'Mon père avait les mêmes plaques.', atcd: 'Rien.', ttt: 'Des crèmes hydratantes, sans effet.',
  },
  K: ['lesion', 'debut|evol', 'articul', 'atcd_fam'],
  E: { peau: { img: 'psoriasis', r: 'Plaques rouges épaisses, bien limitées, recouvertes de squames blanches, sur les coudes, les genoux et la région sacrée.' }, ongles: 'Ponctuations en dé à coudre sur plusieurs ongles ; squames du cuir chevelu.', articulations: 'Pas d\'arthrite.' },
  KE: ['peau', 'ongles', 'articulations'],
  dx: ['Psoriasis', 'Psoriasis vulgaire', 'Psoriasis en plaques'], part: ['Eczéma', 'Mycose'],
  o: { domicile: 1, avis: 1, urgence: 0 }, fiche: 'psoriasis',
  ind: 'Décris la lésion élémentaire, sa topographie… et regarde un endroit auquel on ne pense jamais.',
});

MOD('basocellulaire', {
  s: 'derma', age: [60, 86], look: {}, job: ['Agriculteur retraité', 'Agricultrice retraitée'], main: ['lesion'],
  motif: 'Bouton du nez qui grossit',
  ouv: 'J\'ai un petit bouton sur le nez qui ne guérit pas. Il grossit doucement, ça fait au moins deux ans.',
  A: {
    lesion: 'Un petit bouton rosé sur l\'aile du nez, avec un bord brillant.', debut: 'Au moins deux ans.', evol: 'Il grossit tout doucement.',
    soleil: 'Toute ma vie dehors, aux champs, jamais de crème.', travail: 'Agricult{eur|rice} toute ma vie, dehors au soleil.', prurit: 'Non, ça ne gratte pas.',
    douleur: 'Non, pas de douleur.', masse: 'Juste ce bouton.', atcd: 'Rien de particulier.', atcd_fam: 'Rien.',
  },
  K: ['lesion', 'debut|evol', 'soleil|travail'],
  E: { peau: { img: 'basocellulaire', r: 'Sur l\'aile du nez : petite lésion rosée, au bord perlé, translucide, qui évolue lentement.' }, dermoscopie: 'Bordure perlée bien visible.', ganglions: 'Pas d\'adénopathie.', bouche: 'Muqueuses normales.' },
  KE: ['peau', 'dermoscopie|ganglions'],
  dx: ['Carcinome basocellulaire', 'Basocellulaire', 'Carcinome cutané'], part: ['Carcinome spinocellulaire', 'Mélanome', 'Kératose'],
  o: { avis: 1, domicile: 0, urgence: 0 }, fiche: 'tumeurs',
  ind: 'Une lésion qui évolue depuis longtemps sur une peau exposée : cherche la « signature » à son bord.',
});

MOD('ulcere', {
  s: 'hge', age: [30, 60], look: {}, main: ['dl_abdo', 'douleur'],
  motif: 'Brûlures d\'estomac',
  ouv: 'J\'ai des brûlures au creux de l\'estomac depuis trois semaines. Ça me tient éveillé{e} parfois.',
  A: {
    dl_type: 'Une brûlure, au creux de l\'estomac.', dl_siege: 'Au creux de l\'estomac.', dl_irr: 'Non, ça reste là.', dl_fact: 'Quand je mange, ça va mieux. À jeun, ça brûle.',
    horaire: 'Avant les repas surtout, et parfois la nuit.', debut: 'Trois semaines.', ttt: 'De l\'ibuprofène presque tous les jours depuis un mois, pour mon genou.',
    tabac: 'Un paquet par jour.', aeg: 'Non, je mange bien, je suis en forme.', vomit_sang: 'Non.', selles_sang: 'Non, mes selles sont normales.', nausees: 'Non.',
    pyrosis: 'Non, ça ne remonte pas.', atcd: 'Rien. Un genou qui me fait souffrir.', alcool: 'Un peu le week-end.',
  },
  K: ['dl_type', 'dl_fact|horaire', 'ttt', 'tabac', 'vomit_sang|selles_sang', 'aeg'],
  E: { palp_abdo: { q: 'epi', r: 'Douleur épigastrique majorée par la palpation, sans défense.' }, ausc_abdo: 'Bruits hydro-aériques normaux.', constantes: {}, ausc_cardio: 'Normale.' },
  KE: ['ausc_abdo', 'palp_abdo', 'constantes|ausc_cardio'],
  dx: ['Ulcère gastrique', 'Ulcère gastroduodénal', 'Ulcère', 'Ulcère de l\'estomac', 'Ulcère duodénal'], part: ['Reflux gastro-œsophagien', 'Gastrite', 'Pancréatite'],
  o: { avis: 1, domicile: 0.25, urgence: 0 }, fiche: 'epi',
  ind: 'Une brûlure épigastrique : qu\'est-ce que le repas lui fait ? Et ses médicaments ?',
});

MOD('ulcere-perfore', {
  s: 'hge', age: [40, 70], u: 10, diff: 2, look: { ex: 'douleur', sg: ['paleur', 'sueurs'] }, main: ['dl_abdo', 'douleur'],
  motif: 'Douleur abdominale brutale',
  ouv: 'D\'un coup, une douleur horrible dans le ventre, en haut ! Je n\'ai jamais eu aussi mal.',
  A: {
    debut: 'D\'un coup, en quelques secondes, il y a deux heures.', dl_int: 'Neuf, dix sur dix.', dl_siege: 'Au creux de l\'estomac, maintenant un peu partout.',
    dl_irr: 'Non, pas d\'irradiation.', dl_fact: 'Aucune position ne me soulage.', dl_type: 'Comme un coup de poignard.',
    ttt: 'De l\'ibuprofène tous les jours depuis un mois, pour mon dos.', atcd: 'Des brûlures d\'estomac depuis quelques semaines.', tabac: 'Un paquet par jour.',
    nausees: 'J\'ai vomi une fois.', fievre: 'Non.', transit: 'Normal jusqu\'à ce matin.', vomit_sang: 'Non.', selles_sang: 'Non.', alcool: 'Le week-end.',
  },
  K: ['debut', 'dl_int|dl_type', 'dl_fact', 'ttt', 'atcd|tabac'],
  E: { constantes: { PA: '118/76', FC: 112, T: 37.6 }, aspect: 'Immobile, en sueurs, n\'ose pas respirer fort.', insp_abdo: 'Abdomen qui ne respire pas.', ausc_abdo: 'Bruits hydro-aériques très diminués.', palp_abdo: { q: 'epi', r: 'Défense épigastrique, ventre très dur partout.' }, ausc_cardio: 'Rythme rapide, régulier.' },
  KE: ['constantes', 'ausc_abdo', 'palp_abdo'],
  dx: ['Ulcère perforé', 'Perforation d\'ulcère', 'Perforation gastrique', 'Péritonite par perforation d\'ulcère'], part: ['Péritonite', 'Ulcère', 'Pancréatite', 'Infarctus'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'epi',
  ind: 'Une douleur épigastrique brutale : en combien de temps est-elle apparue ? Une position la soulage-t-elle ? Ses médicaments ?',
});

MOD('pancreatite', {
  s: 'hge', age: [30, 62], u: 12, look: { ex: 'douleur' }, main: ['dl_abdo', 'douleur'],
  motif: 'Douleur épigastrique intense',
  ouv: 'J\'ai une douleur terrible au creux de l\'estomac depuis cette nuit, qui traverse jusque dans le dos. Et j\'ai la nausée.',
  A: {
    dl_dos: 'Oui, ça traverse jusque dans le dos.',
    debut: 'Cette nuit, ça a monté en quelques heures.', dl_type: 'Ça transperce, de l\'estomac jusque dans le dos.', dl_irr: 'Dans le dos, comme une barre qui traverse.',
    dl_siege: 'Au creux de l\'estomac, et dans le dos.', dl_fact: 'Penché{e} en avant, ça soulage un peu. Manger, c\'est pire.', dl_int: 'Huit sur dix.',
    nausees: 'J\'ai la nausée, j\'ai vomi deux fois.', alcool: 'Pas mal le week-end, je ne vais pas vous mentir. Hier soir surtout.', alimentation: 'Un gros repas arrosé hier soir.',
    atcd: 'Rien.', ttt: 'Rien.', fievre: 'Un peu chaud.', ictere: 'Non.', transit: 'Normal.', tabac: 'Quelques cigarettes.',
  },
  K: ['debut', 'dl_irr|dl_type', 'dl_fact', 'nausees', 'alcool|alimentation'],
  E: { constantes: { PA: '128/78', FC: 106, T: 37.9 }, ausc_abdo: 'Bruits hydro-aériques diminués.', palp_abdo: { q: 'epi', r: 'Douleur épigastrique franche, sans contracture.' }, insp_abdo: 'Pas d\'hématome des flancs ni autour de l\'ombilic.', ausc_cardio: 'Normale.' },
  KE: ['constantes', 'palp_abdo', 'insp_abdo|ausc_abdo', 'ausc_cardio'],
  dx: ['Pancréatite aiguë', 'Pancréatite'], part: ['Ulcère', 'Ulcère perforé', 'Infarctus'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'epi',
  ind: 'Une douleur épigastrique : où va-t-elle, qu\'est-ce qui la soulage, et en combien de temps est-elle venue ?',
});

MOD('colique-hepatique', {
  s: 'hge', sexe: 'F', age: [28, 50], look: { w: 4 }, main: ['dl_abdo', 'douleur'],
  motif: 'Crise de douleur sous les côtes à droite',
  ouv: 'Cette nuit j\'ai eu une crise de douleur sous les côtes à droite, qui montait vers l\'épaule. Ça a duré trois heures, puis c\'est parti tout seul.',
  A: {
    dl_siege: 'Sous les côtes à droite.', dl_irr: 'Vers l\'épaule droite.', debut: 'Cette nuit, après un repas copieux. Ça a monté vite.',
    evol: 'Au bout de trois heures, c\'est parti tout seul. Là, je n\'ai plus mal.', dl_int: 'Très fort pendant la crise, huit sur dix.',
    episodes: 'C\'est la deuxième fois cette année.', fievre: 'Non, pas de fièvre.', ictere: 'Non.', urines: 'Normales.', transit: 'Normal, selles normales.',
    nausees: 'Un peu pendant la crise.', atcd: 'Un peu de surpoids, c\'est tout.', ttt: 'Rien.', alimentation: 'Un repas assez gras hier soir.',
  },
  K: ['dl_siege|dl_irr', 'evol', 'fievre', 'ictere|urines', 'episodes|atcd'],
  E: { constantes: {}, aspect: 'Pas d\'ictère.', ausc_abdo: 'Normale.', palp_abdo: { zr: { hcd: 'À peine sensible.' }, r: 'Abdomen souple, à peine sensible sous les côtes à droite.' }, murphy: 'Négatif.' },
  KE: ['constantes', 'aspect', 'palp_abdo|murphy'],
  dx: ['Colique hépatique', 'Lithiase vésiculaire', 'Lithiase biliaire', 'Colique biliaire'], part: ['Cholécystite', 'Angiocholite', 'Ulcère'],
  o: { avis: 1, domicile: 0.5, urgence: 0 }, fiche: 'hcd',
  ind: 'Une douleur de l\'hypochondre droit qui part seule : combien de temps a-t-elle duré ? Y a-t-il de la fièvre, un ictère ?',
});

MOD('cholecystite', {
  s: 'hge', age: [35, 70], look: { ex: 'douleur', sg: ['fievre'] }, main: ['dl_abdo', 'douleur', 'fievre'],
  motif: 'Douleur sous les côtes à droite et fièvre',
  ouv: 'J\'ai mal sous les côtes à droite depuis deux jours, ça ne passe pas cette fois. Et j\'ai de la fièvre.',
  A: {
    dl_siege: 'Sous les côtes à droite.', debut: 'Il y a deux jours.', evol: 'Ça ne passe pas, contrairement aux autres fois.', dl_irr: 'Un peu vers l\'épaule droite.',
    episodes: 'J\'ai déjà eu des crises qui passaient en quelques heures.', fievre: '38,7 depuis hier, ça ne baisse pas.', ictere: 'Non, je ne crois pas.',
    urines: 'Normales.', transit: 'Normal.', nausees: 'Un peu.', atcd: 'Des calculs dans la vésicule, d\'après une échographie.', ttt: 'Du paracétamol.', prurit: 'Non.',
  },
  K: ['dl_siege', 'debut|evol', 'fievre', 'ictere|urines', 'episodes|atcd'],
  E: { constantes: { FC: 102, T: 38.7 }, aspect: 'Pas d\'ictère.', ausc_abdo: 'Bruits hydro-aériques présents.', palp_abdo: { q: 'hcd', r: 'Douleur de l\'hypochondre droit avec défense localisée.' }, murphy: 'Positif : la main sous les côtes à droite, {il} bloque son inspiration de douleur.' },
  KE: ['constantes', 'ausc_abdo', 'palp_abdo', 'murphy'],
  dx: ['Cholécystite', 'Cholécystite aiguë', 'Cholécystite lithiasique'], part: ['Angiocholite', 'Colique hépatique'],
  o: { urgence: 1, avis: 0.5, domicile: 0 }, fiche: 'hcd',
  ind: 'Hypochondre droit et fièvre : y a-t-il un ictère ? Et fais-lui prendre une grande inspiration.',
});

MOD('hemorragie-haute', {
  s: 'hge', age: [50, 80], u: 10, diff: 2, look: { ex: 'fatigue', sg: ['paleur'] }, main: ['selles_sang', 'malaise'],
  motif: 'Malaise et selles noires',
  ouv: 'J\'ai fait un malaise dans la salle de bain ce matin. Et depuis hier, mes selles sont toutes noires.',
  A: {
    selles_sang: 'Noires, comme du goudron, et ça sent très fort. Depuis hier.', transit: 'Des selles noires, collantes, depuis hier.', malaise: 'Ce matin, en me levant, tout est devenu noir et je me suis retrouvé{e} par terre.',
    vomit_sang: 'Ce matin j\'ai vomi un peu de sang rouge.', nausees: 'J\'ai vomi ce matin, avec du sang.', ttt: 'De l\'ibuprofène pour mon arthrose, tous les jours depuis des semaines.',
    dl_abdo: 'J\'avais des brûlures d\'estomac ces derniers temps.', atcd: 'De l\'arthrose.', alcool: 'Un verre le soir.', aeg: 'Je suis très fatigué{e} depuis hier.',
    palpit: 'Mon cœur bat vite.', debut: 'Les selles noires depuis hier, le malaise ce matin.',
  },
  K: ['selles_sang|transit', 'vomit_sang|nausees', 'ttt', 'malaise', 'dl_abdo|atcd'],
  E: { constantes: { PA: '96/58', FC: 118, FR: 20, SpO2: 98 }, aspect: 'Très pâle, conjonctives décolorées, mains froides.', tr: 'Doigtier noir, goudronneux, odeur caractéristique : méléna.', palp_abdo: { zr: { epi: 'Sensible, sans défense.' }, r: 'Abdomen souple, sensible au creux de l\'estomac.' }, ausc_abdo: 'Bruits hydro-aériques augmentés.' },
  KE: ['constantes', 'aspect', 'tr'],
  dx: ['Hémorragie digestive haute', 'Hémorragie digestive', 'Ulcère hémorragique', 'Méléna', 'Saignement digestif haut'], part: ['Ulcère', 'Gastrite', 'Hémorroïdes'],
  o: { urgence: 1, avis: 0, domicile: 0 }, fiche: 'hemo',
  ind: 'Des selles noires et un malaise : regarde ses constantes, et regarde ses selles toi-même.',
});

MOD('dysenterique', {
  s: 'chir', age: [20, 60], look: { ex: 'fatigue', sg: ['fievre'] }, main: ['transit'],
  motif: 'Diarrhée avec du sang',
  ouv: 'Depuis trois jours j\'ai la diarrhée, avec du sang et des glaires. J\'ai de la fièvre et des envies d\'aller aux toilettes tout le temps.',
  A: {
    transit: 'Des selles glaireuses, avec du sang, parfois presque que des glaires. Une quinzaine de fois par jour.', selles_sang: 'Oui, du sang et des glaires dans les selles.',
    debut: 'Trois jours, au retour de vacances.', voyage: 'Je rentre d\'un voyage à l\'étranger, il y a quatre jours.', fievre: '38,8 hier soir.',
    dl_abdo: 'Des crampes dans le bas du ventre avant d\'aller aux toilettes, et ça brûle à l\'anus. J\'ai envie d\'y aller sans arrêt, même quand il n\'y a rien.',
    dl_type: 'Des crampes, et une brûlure à l\'anus.', nausees: 'Un peu de nausées.', contage: 'Mon conjoint a eu un peu la diarrhée aussi.', alimentation: 'On a mangé dans des petits restaurants là-bas.',
    aeg: 'Je suis épuisé{e}.', atcd: 'Rien.', ttt: 'Rien.', urines: 'J\'urine moins que d\'habitude.',
  },
  K: ['transit|selles_sang', 'debut', 'voyage|alimentation', 'fievre', 'dl_abdo|dl_type'],
  E: { constantes: { FC: 100, T: 38.6 }, ausc_abdo: 'Bruits hydro-aériques augmentés.', palp_abdo: { zr: { hypo: 'Sensible, sans défense.', fid: 'Sensible, sans défense.', fig: 'Sensible, sans défense.' }, r: 'Sensibilité diffuse du bas ventre, sans défense.' }, bouche: 'Langue un peu sèche.' },
  KE: ['constantes', 'ausc_abdo', 'palp_abdo'],
  dx: ['Syndrome dysentérique', 'Diarrhée dysentérique', 'Diarrhée aiguë dysentérique', 'Colite infectieuse', 'Diarrhée infectieuse invasive'], part: ['Syndrome cholériforme', 'Diarrhée aiguë', 'Gastro-entérite'],
  o: { avis: 1, domicile: 0.5, urgence: 0.5 }, fiche: 'diarrhee',
  ind: 'Une diarrhée aiguë : à quoi ressemblent les selles, y a-t-il de la fièvre, un syndrome rectal, un voyage ?',
});

MOD('choleriforme', {
  s: 'chir', age: [18, 70], look: { ex: 'fatigue' }, main: ['transit'],
  motif: 'Diarrhée aqueuse et vomissements',
  ouv: 'Depuis cette nuit, je vais aux toilettes toutes les heures, c\'est de l\'eau. Et je vomis. Toute la famille est malade.',
  A: {
    atcd_fam: 'Pas de maladie particulière… mais toute la famille a la même chose depuis hier !',
    transit: 'Comme de l\'eau, en grande quantité, toutes les heures depuis cette nuit.', selles_sang: 'Non, pas de sang, pas de glaires.', nausees: 'J\'ai vomi plusieurs fois.',
    debut: 'Cette nuit, quelques heures après le repas.', fievre: 'Non, pas de fièvre.', contage: 'Toute la famille a les mêmes symptômes depuis le repas d\'hier.',
    alimentation: 'Un repas de famille hier midi, avec une salade de riz restée au soleil.', dl_abdo: 'Des crampes dans le ventre, sans plus.',
    urines: 'J\'urine très peu depuis ce matin.', aeg: 'Je me sens vidé{e}, j\'ai soif.', malaise: 'La tête me tourne quand je me lève.', voyage: 'Non.', atcd: 'Rien.',
  },
  K: ['transit', 'selles_sang', 'fievre', 'contage|alimentation', 'nausees', 'urines|malaise'],
  E: { constantes: { PA: '104/66', FC: 108, T: 36.9 }, bouche: 'Langue et muqueuses sèches.', ausc_abdo: 'Bruits hydro-aériques très augmentés.', palp_abdo: { def: 'Souple, un peu sensible.', r: 'Abdomen souple, un peu sensible partout.' } },
  KE: ['constantes', 'bouche', 'palp_abdo|ausc_abdo'],
  dx: ['Syndrome cholériforme', 'Diarrhée cholériforme', 'Diarrhée aiguë cholériforme', 'Toxi-infection alimentaire collective', 'TIAC', 'Toxi-infection alimentaire'], part: ['Syndrome dysentérique', 'Diarrhée aiguë', 'Gastro-entérite'],
  o: { domicile: 1, avis: 0.5, urgence: 0.5 }, fiche: 'diarrhee',
  ind: 'Une diarrhée aiguë collective : décris les selles, cherche la fièvre… et regarde {s\'il|si elle} se déshydrate.',
});

MOD('constipation-alarme', {
  s: 'chir', age: [55, 80], diff: 2, look: { ex: 'fatigue', sg: ['paleur'] }, main: ['transit'],
  motif: 'Constipation récente',
  ouv: 'Depuis trois mois, je suis constipé{e}, alors que j\'ai toujours eu un transit régulier. Et je suis épuisé{e}.',
  A: {
    transit: 'Avant j\'y allais tous les jours. Depuis trois mois, tous les trois-quatre jours, et je dois pousser fort.', debut: 'Trois mois, sans raison.',
    selles_sang: 'Parfois du sang rouge sur les selles. Je pensais que c\'étaient des hémorroïdes.', aeg: 'J\'ai perdu cinq kilos sans le vouloir, et je suis épuisé{e}.',
    dl_abdo: 'Quelques douleurs dans le ventre, même la nuit parfois.', horaire: 'Les douleurs me réveillent parfois la nuit.', fievre: 'Non.',
    atcd: 'Rien de particulier. Je n\'ai jamais fait de coloscopie.', atcd_fam: 'Rien que je sache.', ttt: 'Rien.', alimentation: 'Comme d\'habitude.',
  },
  K: ['transit', 'debut', 'selles_sang', 'aeg', 'horaire|dl_abdo'],
  E: { aspect: 'Pâle, conjonctives décolorées.', palp_abdo: { zr: { fg: 'Une masse ferme est perçue ici.' }, r: 'Abdomen souple ; une masse est perçue dans le flanc gauche.' }, tr: 'Pas de masse au toucher ; un peu de sang rouge sur le doigtier.', ganglions: 'Pas d\'adénopathie.', insp_abdo: 'Normal.' },
  KE: ['aspect', 'palp_abdo', 'tr'],
  dx: ['Cancer colorectal', 'Suspicion de cancer colorectal', 'Cancer du côlon', 'Tumeur colique', 'Constipation avec signes d\'alarme'], part: ['Hémorroïdes', 'Constipation', 'Troubles fonctionnels intestinaux'],
  o: { avis: 1, urgence: 0.25, domicile: 0 }, fiche: 'constipation',
  ind: 'Un transit qui change après 50 ans : cherche chacun des signes d\'alarme.',
});

MOD('fausse-diarrhee', {
  s: 'chir', age: [30, 78], diff: 3, look: {}, main: ['transit'],
  motif: 'Diarrhée',
  ouv: 'Je viens pour une diarrhée. J\'aimerais un médicament pour arrêter ça.',
  A: {
    transit: 'En fait… je ne vais à la selle que tous les quatre-cinq jours. Et quand j\'y vais, c\'est dur, ça fait mal, ça dure longtemps… et ça finit liquide.',
    debut: 'Ça fait des mois, voire des années.', dl_abdo: 'Le ventre gonflé, un peu douloureux avant d\'y aller.', selles_sang: 'Non, pas de sang.', aeg: 'Non, mon poids est stable, je suis en forme.',
    horaire: 'Pas de douleur la nuit.', fievre: 'Non.', ttt: 'Rien.', alimentation: 'Je ne mange pas beaucoup de légumes, je l\'avoue.', atcd: 'Rien.',
  },
  K: ['transit', 'selles_sang', 'aeg', 'horaire|dl_abdo', 'fievre'],
  E: { palp_abdo: { zr: { fg: 'Des selles dures sont perçues ici.', fig: 'Des selles dures sont perçues ici.' }, r: 'Abdomen souple ; on sent des selles dures dans le flanc gauche.' }, tr: 'Selles dures dans l\'ampoule rectale.', constantes: {} },
  KE: ['palp_abdo', 'tr|constantes'],
  dx: ['Fausse diarrhée du constipé', 'Constipation', 'Constipation chronique'], part: ['Troubles fonctionnels intestinaux', 'Diarrhée'],
  o: { domicile: 1, avis: 0.25, urgence: 0 }, fiche: 'constipation',
  ind: 'Ne crois pas le motif sur parole : demande-lui exactement à quelle fréquence {il} va à la selle.',
});

MOD('hernie-simple', {
  s: 'chir', age: [30, 62], look: {}, job: [['Magasinier', 'Magasinière'], ['Déménageur', 'Déménageuse'], ['Maçon', 'Maçonne'], ['Livreur', 'Livreuse']], main: ['masse'],
  motif: 'Boule dans l\'aine',
  ouv: 'J\'ai une boule dans l\'aine {cdf} qui apparaît quand je force, et qui disparaît quand je m\'allonge.',
  A: {
    masse: 'Une boule souple dans l\'aine {cdf}. Elle sort quand je porte des choses lourdes ou que je tousse, et rentre toute seule allongé{e}.', debut: 'Quelques mois.',
    dl_fact: 'Une gêne quand je force. Allongé{e}, elle disparaît.', douleur: 'Juste une gêne, pas vraiment mal.', transit: 'Normal, pas de souci.', nausees: 'Non.',
    atcd_chir: 'Jamais opéré{e} du ventre.', travail: 'Je porte des charges lourdes au travail.', ballon: 'Non.', atcd: 'Rien.',
  },
  K: ['masse', 'dl_fact|douleur', 'transit', 'nausees', 'atcd_chir'],
  E: { orifices: 'Debout, à la toux : masse souple de l\'aine {cdf} qui gonfle, impulsive à la toux, et se réduit facilement en position allongée. De l\'autre côté : libre.', palp_abdo: 'Abdomen souple, indolore.', ausc_abdo: 'Normale.' },
  KE: ['orifices', 'palp_abdo|ausc_abdo'],
  dx: ['Hernie inguinale', 'Hernie inguinale réductible', 'Hernie inguinale non compliquée'], part: ['Hernie étranglée', 'Éventration', 'Adénopathie'],
  o: { avis: 1, domicile: 0.5, urgence: 0 }, fiche: 'paroi',
  ind: 'Une boule qui va et vient : examine les orifices herniaires debout, des deux côtés, en le faisant tousser.',
});

MOD('eventration', {
  s: 'chir', age: [45, 80], look: { w: 4 }, main: ['masse'],
  motif: 'Grosseur sur le ventre',
  ouv: 'J\'ai une grosseur qui gonfle sur mon ventre, au milieu, quand je force. Elle est apparue sur ma cicatrice.',
  A: {
    ballon: 'Juste cette grosseur au milieu, qui gonfle quand je force.',
    masse: 'Une grosseur au milieu du ventre, au-dessus du nombril, sur ma cicatrice. Elle gonfle quand je tousse et rentre quand je m\'allonge.', atcd_chir: 'On m\'a opéré{e} du ventre il y a trois ans, une grande cicatrice au milieu.',
    debut: 'Un an, petit à petit.', douleur: 'Non, ça ne fait pas mal.', transit: 'Normal.', nausees: 'Non.', atcd: 'Une opération du ventre il y a trois ans.',
  },
  K: ['masse', 'atcd_chir', 'douleur', 'transit'],
  E: { insp_abdo: 'Longue cicatrice médiane ; au-dessus de l\'ombilic, une voussure qui apparaît à la toux.', orifices: 'Orifices inguinaux libres. Sur la cicatrice : masse souple, impulsive à la toux, réductible, indolore.', palp_abdo: 'Abdomen souple, indolore.' },
  KE: ['insp_abdo', 'orifices|palp_abdo'],
  dx: ['Éventration', 'Éventration abdominale', 'Éventration sur cicatrice'], part: ['Hernie ombilicale', 'Hernie de la ligne blanche', 'Hernie'],
  o: { avis: 1, domicile: 0.5, urgence: 0 }, fiche: 'paroi',
  ind: 'Une grosseur sur une cicatrice : orifice naturel ou acquis ?',
});

MOD('sigmoidite', {
  s: 'chir', age: [62, 86], look: { ex: 'douleur', sg: ['fievre'] }, main: ['dl_abdo', 'douleur'],
  motif: 'Douleur en bas à gauche et fièvre',
  ouv: 'J\'ai mal en bas à gauche du ventre depuis deux jours, et j\'ai de la fièvre.',
  A: {
    dl_siege: 'En bas à gauche.', debut: 'Deux jours, progressivement.', dl_irr: 'Non, ça reste là.', dl_fact: 'C\'est pire quand je bouge.', fievre: '38,6 ce matin.',
    transit: 'Un peu constipé{e} depuis deux jours.', nausees: 'Un peu.', urines: 'Normales.', selles_sang: 'Non.',
    episodes: 'J\'ai eu une crise un peu pareille il y a deux ans.', atcd: 'On m\'a dit que j\'avais des diverticules, à une coloscopie.', ttt: 'Rien.',
  },
  K: ['dl_siege', 'debut', 'fievre', 'transit', 'episodes|atcd'],
  E: { constantes: { FC: 98, T: 38.6 }, ausc_abdo: 'Bruits hydro-aériques un peu diminués.', palp_abdo: { q: 'fig', r: 'Défense de la fosse iliaque gauche.' }, tr: 'Indolore, pas de sang.' },
  KE: ['constantes', 'ausc_abdo', 'palp_abdo'],
  dx: ['Sigmoïdite', 'Diverticulite sigmoïdienne', 'Diverticulite'], part: ['Appendicite', 'Péritonite', 'Cancer colorectal'],
  o: { urgence: 1, avis: 0.5, domicile: 0 }, fiche: 'palpation',
  ind: 'Une douleur de la fosse iliaque gauche fébrile chez une personne âgée : ausculte, puis palpe en commençant loin de la douleur.',
});

MOD('oesophagite-eo', {
  s: 'orl', age: [18, 38], diff: 3, look: {}, main: ['degluti'],
  motif: 'Difficulté à avaler',
  ouv: 'J\'ai du mal à avaler depuis deux-trois ans. Les aliments solides restent coincés, j\'ai l\'impression que ça se rétrécit.',
  A: {
    degluti: 'Surtout les solides, la viande, le pain. Les liquides passent. Quand c\'est fort, même ma salive passe mal.', debut: 'Deux, trois ans.',
    evol: 'Par poussées : des périodes où c\'est pire, d\'autres où ça va mieux.', douleur: 'Non, ça ne fait pas mal, ça bloque.', dl_siege: 'Derrière le sternum, plutôt bas.',
    aeg: 'J\'ai maigri un peu… mais je fais beaucoup de sport et je fais attention à ce que je mange, donc je ne sais pas.',
    atcd: 'De l\'asthme allergique petit{e}, de l\'eczéma. Et des allergies à certains fruits et légumes.', allergie: 'Des allergies alimentaires à certains fruits et légumes.',
    ttt: 'On m\'a donné de la cortisone il y a trois mois : ça a été beaucoup mieux pendant deux-trois semaines, puis c\'est revenu.',
    voix: 'Non.', dyspnee: 'Non.', pyrosis: 'Non, pas de brûlures.', tabac: 'Non.', alcool: 'Non.', sport: 'Beaucoup, du trail.',
  },
  K: ['degluti', 'debut|evol', 'douleur', 'aeg', 'atcd|allergie', 'ttt'],
  E: { nasofibro: 'Pas d\'anomalie du larynx, mais une inflammation à l\'entrée de l\'œsophage, derrière le larynx.', otoscopie: 'Normale.', ganglions: 'Cou souple, pas d\'adénopathie.', bouche: 'Normale.' },
  KE: ['nasofibro', 'ganglions|bouche'],
  dx: ['Œsophagite à éosinophiles', 'Oesophagite à éosinophiles'], part: ['Œsophagite', 'Reflux gastro-œsophagien', 'Cancer de l\'œsophage'],
  o: { avis: 1, domicile: 0, urgence: 0 }, fiche: 'orl',
  ind: 'Une dysphagie : TILT pour la décrire. Puis regarde ses antécédents : ils racontent une histoire.',
});

MOD('polypose', {
  s: 'orl', age: [28, 58], look: {}, main: ['nez'],
  motif: 'Nez bouché depuis toujours',
  ouv: 'J\'ai le nez bouché des deux côtés depuis toujours. Je n\'ai jamais bien respiré par le nez. Et je ne sens plus rien.',
  A: {
    nez: 'Bouché des deux côtés, en permanence. Ça coule derrière, dans la gorge. Et je ne sens plus aucune odeur : tout a le goût du carton.', debut: 'Depuis l\'enfance.',
    cephalee: 'Des maux de tête en barre, au front.', atcd: 'Un asthme, je prends de la Ventoline. Et des végétations enlevées quand j\'étais petit{e}.',
    atcd_fam: 'Plusieurs personnes de ma famille ont la même chose.', alcool: 'Le vin blanc et la bière me bouchent encore plus le nez.',
    allergie: 'Le vin blanc et certaines bières aggravent tout.', ttt: 'La Ventoline, et des sprays pour le nez qui ne font pas grand-chose.',
    fievre: 'Non.', audition: 'J\'entends bien.', gorge: 'Ça coule derrière en permanence.',
  },
  K: ['nez', 'debut', 'atcd', 'atcd_fam', 'alcool|allergie'],
  E: { nasofibro: 'Polypes des deux côtés dans les fosses nasales, qui les obstruent.', otoscopie: 'Normale.', bouche: 'Écoulement postérieur dans la gorge.', ausc_pulm: 'Quelques sifflements expiratoires discrets.' },
  KE: ['nasofibro', 'otoscopie|bouche'],
  dx: ['Polypose naso-sinusienne', 'Polypose nasosinusienne', 'Polypose nasale', 'Rhinosinusite chronique avec polypes'], part: ['Rhinosinusite chronique', 'Sinusite', 'Rhinite allergique'],
  o: { avis: 1, domicile: 0.25, urgence: 0 }, fiche: 'orl',
  ind: 'Une obstruction nasale chronique : TILT, puis le terrain (asthme, famille, ce qui aggrave).',
});

MOD('recurrent', {
  s: 'orl', age: [35, 70], look: {}, main: ['voix'],
  motif: 'Voix cassée',
  ouv: 'Ma voix est cassée depuis un mois. On m\'a opéré{e} de la thyroïde, et depuis, elle n\'est jamais revenue.',
  A: {
    voix: 'Cassée, voilée, je n\'ai plus de puissance.', debut: 'Juste après l\'opération de la thyroïde, il y a un mois.', atcd_chir: 'On m\'a retiré une partie de la thyroïde pour un nodule, il y a un mois.',
    horaire: 'Toute la journée, et c\'est pire le soir et quand j\'ai beaucoup parlé.', evol: 'Ça ne s\'améliore pas.', ttt: 'On m\'a donné de la cortisone, ça n\'a rien fait. Je fais de l\'orthophonie, mais ma voix n\'est pas revenue.',
    dyspnee: 'Non, je respire bien.', degluti: 'Parfois je m\'étrangle un peu en buvant.', douleur: 'Non.', fievre: 'Non.', tabac: 'Non.', alcool: 'Rarement.', atcd: 'Un nodule de la thyroïde, opéré.',
  },
  K: ['voix', 'debut|atcd_chir', 'horaire|evol', 'ttt', 'dyspnee', 'tabac|alcool'],
  E: { nasofibro: 'Une corde vocale {cdf} immobile ; l\'autre bouge normalement.', ganglions: 'Cicatrice de cervicotomie propre, pas d\'adénopathie.', insp_thorax: 'Respiration normale.' },
  KE: ['nasofibro', 'ganglions|insp_thorax'],
  dx: ['Paralysie récurrentielle', 'Lésion du nerf laryngé récurrent', 'Paralysie du nerf récurrent', 'Paralysie laryngée'], part: ['Laryngite', 'Cancer du larynx', 'Dysphonie'],
  o: { avis: 1, domicile: 0.25, urgence: 0 }, fiche: 'dysphonie',
  ind: 'Une dysphonie : TILT, puis cherche le contexte. Qu\'est-ce qui passe tout près de la thyroïde ?',
});
