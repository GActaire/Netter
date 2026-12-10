# Netter

**Jeu de révision de sémiologie et d'hématologie** — démo bêta.
Tu es médecin de garde au Pavillon N. Des patients franchissent ta porte : tu les accueilles, tu les interroges, tu les examines, puis tu tamponnes ta conclusion. Le Patron lit tout, et il note de A à E.

> Direction artistique : bureau encré et paperasse façon *Death and Taxes*, ambiance de lampe un peu inquiétante à la manière des jeux d'énigmes « rétro » (aucun personnage ni élément repris : tout est dessiné pour Netter).

## Jouer

- **En ligne** : une fois GitHub Pages activé (voir plus bas), le jeu est à l'adresse `https://<ton-compte>.github.io/Netter/`.
- **En appli** : sur cette page, bouton **Installer l'appli** (Android, ordinateur avec Chrome ou Edge) ; sur iPhone, Safari → Partager → **Sur l'écran d'accueil**. L'icône (crâne et stéthoscope) arrive sur l'écran d'accueil, l'appli marche hors ligne et se met à jour toute seule à chaque nouvelle version poussée sur GitHub.

La progression (XP, fiches, stats, quiz) est enregistrée dans le navigateur. Pour la transférer d'un appareil à l'autre : **Réglages → Copier le code**, puis **Importer** de l'autre côté.

## Ce qu'il y a dans la démo

- **La garde sans fin** : des patients générés au hasard (95 maladies, tous les cours mélangés, dont 34 d'hématologie), et c'est **toi qui tapes tes questions**. Voir plus bas.
- **22 patients guidés** répartis sur 9 services : sémiologie générale (tutoriel), pneumo, cardio, neuro, rhumato, derma, HGE, chirurgie digestive, ORL. Questions à choisir : c'est le mode pour apprendre.
- **383 questions flash** (« Le Flash du Patron ») avec répétition espacée : ce que tu rates revient plus souvent. 175 d'entre elles portent sur l'hématologie (UE23).
- Un **carnet** : une fiche de cours débloquée par patient soigné, l'onglet « Rangs A, B, +++ », les règles du Patron, tes stats.

### Des patients vivants

- **On voit les signes** : ictère (peau et conjonctives jaunes), pâleur, cyanose, sueurs, ptosis, paralysie faciale, visage bouffi, tophus… Les patients clignent des yeux, regardent ailleurs, respirent vite quand ils tirent.
- **Chacun a son caractère** : bavard, laconique, anxieux, jovial, pressé, méfiant (il faut gagner sa confiance), et de temps en temps (rarement) un patient franchement désagréable : une phrase d'empathie ou une reformulation l'apaise, et ça compte dans la note de relation.
- **Le jargon ne passe pas** : demande une « dyspnée » à un patient qui n'est pas soignant, il te demandera ce que ça veut dire. Le Patron te souffle le mot simple.
- Certains arrivent avec leurs idées toutes faites (internet, la voisine, « pas de médicaments »). Rien de tout ça ne change le diagnostic : l'observation ne garde que les réponses utiles.

### Les vraies images

Frottis, myélogramme, électrophorèse, radios et lésions de peau s'affichent en **photo** quand on en a une ; sinon, le dessin à l'encre.

- **Version publique (ce dépôt)** : uniquement des images **sous licence libre de Wikimedia Commons** (auteur et lien vers la page du fichier sous chaque image), gardées hors ligne après la première vue.
- **Version privée** (`node build.mjs --prive`) : les images des ronéos du Tutorat. Elles sont © TUTECS : elles ne sont **jamais** mises dans ce dépôt public.

### L'hématologie (UE23)

Les 13 cours de l'UE23 sont dans la garde sans fin et dans le Flash : hématopoïèse et hémogramme, érythropoïèse et anémies, insuffisance médullaire, thrombopénie et neutropénie, syndromes myéloprolifératifs et hyperéosinophilie, lymphocytes et lymphomes, myélome, rate et adénopathies, immuno-hématologie (groupes, RAI, grossesse, transfusion et incidents transfusionnels), coagulation, régulation et fibrinolyse, médicaments de l'hémostase.

- La trousse a un groupe **Biologie** : hémogramme, réticulocytes, frottis (vu au microscope), ferritine et CRP, B12 et folates, bilan d'hémolyse, test direct à l'antiglobuline, électrophorèses, bilan de coagulation, facteurs, D-dimères, ionogramme et calcémie, sérologies, parasitologie des selles, immunophénotypage, biologie moléculaire, myélogramme, groupage et RAI, hémocultures. Pour les patients hors hématologie, le labo ne rend pas les résultats pendant la consultation : la clinique doit suffire.
- Un groupe **Transfusion** pour les incidents transfusionnels : arrêter la transfusion, vérifier l'identité et la poche, contrôle ultime au lit, déclarer.
- Les patients d'hématologie ne sont pas (encore) dans les gardes guidées.

### La garde sans fin

- Chaque patient est tiré au sort : maladie, âge, sexe, côté atteint, métier, visage. Le même modèle ne revient pas tout de suite, et ceux que tu n'as jamais vus passent en priorité.
- **Tu tapes ce que tu dis** : l'accueil (bonjour, son nom, te présenter, question ouverte), puis tes questions, une idée à la fois. Le patient comprend les fautes de frappe, les abréviations (atcd, ttt, dcp…) et la dictée vocale du clavier. Sous chaque question, le jeu affiche ce qu'il a compris ; si ta phrase est ambiguë, il te propose deux interprétations.
- **L'examen** : une trousse complète de 82 gestes rangés par appareil, biologie comprise. Chaque geste coûte une minute, et seuls les gestes utiles comptent. Palpation des 9 quadrants, auscultation foyer par foyer, vitropression, otoscopie et peau totale sont jouables.
- **La conclusion** : tu écris ton diagnostic (avec des suggestions pendant la frappe), puis tu tamponnes l'orientation : URGENCES, AVIS / BILAN RAPIDE ou DOMICILE.
- **Les nuits** : 4 patients par nuit. Chaque nuit, les patients sont plus difficiles, tu as moins de temps et les points valent plus.
- **Les fautes graves** : une urgence vitale renvoyée ou prise trop tard, ou un patient noté E. À la troisième, le Patron te retire ta garde. Cinq patients notés A ou B d'affilée effacent une faute. Ton record est gardé.
- Chaque maladie rencontrée débloque sa fiche dans le carnet (onglet « Sans fin »).

### Une consultation guidée

1. **Accueil** : une seule bonne façon de dire bonjour (se présenter, vouvoyer, question ouverte). Rate-la et le patient se méfie : ses réponses deviennent évasives jusqu'à ce que tu regagnes sa confiance (reformulation, empathie, silence).
2. **Interrogatoire** : chaque question coûte une minute. Les réponses importantes, le Patron te demande comment tu les **traduis en sémiologie** dans l'observation.
3. **Examen** : hygiène des mains et consentement **avant** de toucher. Certains gestes sont des mini-jeux : trouver le foyer d'auscultation, palper les 9 quadrants (en commençant loin de la douleur, après avoir ausculté), repérer le « vilain petit canard », vitropression, otoscopie, score de Glasgow, signes de lutte ou de faillite…
4. **Urgence** : certains patients sont graves. Si tu traînes, c'est noté. Si tu cries au loup, aussi.
5. **Conclusion** : regrouper les signes, nommer le syndrome, rassurer le patient sur ce qui l'inquiète, puis tamponner l'orientation.
6. **Compte-rendu** : note par catégorie, ce que tu as oublié, la fiche du cours. En fin de garde, *Le Bulletin de Netter* raconte ta soirée.

### Rangs A, B et +++

Le contenu vient **uniquement des ronéos UE5 Sémiologie et UE23 Tissu sanguin** (Tutorat Lyon Sud, 2026-2027). En sémiologie, seules quelques notions sont explicitement marquées « rang A » (relation médecin-patient et définitions, ictère, ascite, diarrhées, constipation et signes d'alarme). En hématologie, beaucoup plus de notions sont classées A ou B ; les trois cours d'hémostase n'ont pas de rang. Le jeu affiche donc :

- **Rang A** et **Rang B** : seulement quand la ronéo l'écrit ;
- **+++** : quand le prof a insisté (« +++ », « par cœur », « tombe à l'exam ») ;
- **ECOS** : quand c'est cité comme attendu aux ECOS.

## Activer GitHub Pages

Dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**. Le lien apparaît en haut de la page au bout d'une minute ou deux.

## Ajouter des cours ou des patients

Le jeu est généré à partir de `src/` :

```
src/
  index.template.html   gabarit (polices, filtre d'encre)
  styles.css            direction artistique
  js/util.js            sauvegarde, sons, petits outils
  js/art.js             dessins (portraits, thorax, abdomen, peau, tympan, frottis sanguins, tampons)
  js/photos.js          les vraies images (Wikimedia Commons ; ronéos dans la version privée)
  js/libre-vie.js       caractère des patients, jargon, patient désagréable
  js/pwa.js             l'appli installable (service worker, bouton Installer)
  sw.template.js        service worker (hors ligne, mises à jour)
  js/data-base.js       services, règles du Patron, rangs, objectifs
  js/data-cas-*.js      les patients
  js/data-quiz.js       les questions flash (sémiologie)
  js/data-quiz-2.js     les questions flash (hématologie)
  js/engine.js          le moteur du jeu (gardes guidées, carnet, flash)
  js/libre-nlp.js       garde sans fin : compréhension des questions tapées
  js/libre-exam.js      garde sans fin : la trousse d'examen et les résultats normaux
  js/libre-modeles-*.js garde sans fin : les modèles de maladies et leurs fiches
  js/libre-engine.js    garde sans fin : générateur de patients, consultation, score, nuits
build.mjs               assemble tout dans index.html
tools/check.mjs         vérifie le format des données
```

Après une modification : `node build.mjs` (Node 18 ou plus) reconstruit `index.html` et `sw.js` (la version du service worker change, donc les appli installées se mettent à jour). Le script vérifie les données et refuse de construire si un patient est mal formé.

### Format d'un patient (résumé)

```js
CASES.push({
  id: 'cardio-xxx', s: 'cardio', titre: 'Titre du dossier',
  pat: { nom: 'Mme Jeanne Exemple', civ: 'Madame', court: 'Exemple', age: 60, sexe: 'F', job: 'Retraitée',
         look: { sk: 0, hs: 'chignon', hc: 'gris', lunettes: true, ex: 'inquiet', sg: ['paleur'] } },
  motif: 'Motif lu par l\'IOA',
  ouv: 'Ce que dit le patient après un bon accueil', ouvB: 'Après un mauvais accueil',
  motifNote: ['Comment écris-tu le motif ?', ['Bonne réponse', 'Piège 1', 'Piège 2'], 'Explication', '+++'],
  inq: { r: 'Son inquiétude cachée', q: 'Que lui réponds-tu ?', o: ['Bonne', 'Mauvaise'], e: 'Explication' },
  urg: { seuil: 10 },          // facultatif : patient urgent, nombre d'actions toléré
  tI: 9, tE: 7,                // minutes d'interrogatoire et d'examen
  Q: [ { sec: 'hdm', q: 'Question', r: 'Réponse', rb: 'Réponse si méfiant', key: 1,
         note: ['Comment tu l\'écris ?', ['Bonne', 'Piège'], 'Explication', 'A'], obs: 'Ligne d\'observation' } ],
  E: [ { cat: 'ausc', t: 'Geste', r: 'Résultat', key: 1, type: 'check', prompt: '…', opts: [['Signe', true], ['Piège', false]] } ],
  F: [ { k: 'choice', q: 'Hypothèse ?', o: ['Bonne', 'Piège'], e: 'Explication' }, { k: 'inq' },
       { k: 'stamp', q: 'Orientation ?', o: [['URGENCE', 1, 'r'], ['DOMICILE', 0, 'g']], e: 'Explication' } ],
  fiche: { t: 'Titre de la fiche', p: [['Point de cours', '+++']], src: 'Nom du cours' },
  jr: ['Titre du journal si réussi', 'Titre si raté'],
  ind: 'Indice donné par le Patron au téléphone',
});
```

Bonne réponse = toujours la première option (le jeu mélange à l'affichage). Sections d'interrogatoire : `hdm`, `atcd`, `ttt`, `vie`, `att`. Catégories d'examen : `const`, `insp`, `palp`, `perc`, `ausc`, `man`. Mini-jeux : `check`, `tri`, `grid`, `zones` (thorax ou abdomen), `pick`, `vitro`, `img`.

### Format d'une maladie de la garde sans fin (résumé)

```js
MOD('ma-maladie', {
  s: 'hge', age: [30, 70], sexe: 'MF', diff: 1, u: 12,     // u : facultatif, urgence vitale (actions tolérées)
  look: { ex: 'douleur', sg: ['paleur'] }, main: ['dl_abdo', 'douleur'],
  motif: 'Motif lu par l\'IOA', ouv: 'Ce que dit le patient après l\'accueil',
  A: { debut: 'Réponse à « depuis quand ? »', fievre: 'Non.' },  // les intentions de libre-nlp.js ; sinon réponse normale
  K: ['debut', 'fievre|aeg'],                            // questions attendues (a|b = l'une ou l'autre)
  E: { constantes: { FC: 110 }, palp_abdo: { q: 'epi', r: 'Défense épigastrique.' } },  // examen anormal ; le reste est normal
  KE: ['constantes', 'palp_abdo'],                            // gestes attendus
  dx: ['Diagnostic', 'Synonyme accepté'], part: ['Diagnostic voisin'],
  o: { urgence: 1, avis: 0.25, domicile: 0 }, fiche: 'cle-de-FICHES_L', // ou '@id-d-un-patient-guidé'
  ind: 'Indice du Patron au téléphone',
});
```

Repères dans les textes : `{e}` (e au féminin), `{cd}` / `{cdf}` (droit·e ou gauche), `{il}` / `{Il}`, `{monsieur|madame}`, `{job}`. Un frottis anormal s'écrit `frottis: { img: 'frottis-schizo', r: '…' }` (images : normal, micro, macro, sphero, schizo, drepano, blastes, llc, mni, rouleaux, agregats, myelemie, hypereo). `tools/check.mjs` vérifie chaque intention, chaque geste, chaque fiche et chaque repère.

---

Démo bêta. Contenu de révision : vérifie toujours avec ton cours.
