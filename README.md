# Netter

**Jeu de révision de sémiologie** — démo bêta.
Tu es médecin de garde au Pavillon N. Des patients franchissent ta porte : tu les accueilles, tu les interroges, tu les examines, puis tu tamponnes ta conclusion. Le Patron lit tout, et il note de A à E.

> Direction artistique inspirée des jeux de paperasse façon *Death and Taxes* : bureau encré, fiches papier, tampons, journal du soir.

## Jouer

- **En ligne** : une fois GitHub Pages activé (voir plus bas), le jeu est à l'adresse `https://<ton-compte>.github.io/Netter/`.
- **Hors ligne** : télécharge `index.html` et ouvre-le dans un navigateur. Tout tient dans ce seul fichier (seules les polices viennent de Google Fonts).

La progression (XP, fiches, stats, quiz) est enregistrée dans le navigateur. Pour la transférer d'un appareil à l'autre : **Réglages → Copier le code**, puis **Importer** de l'autre côté.

## Ce qu'il y a dans la démo

- **22 patients** répartis sur 9 services : sémiologie générale (tutoriel), pneumo, cardio, neuro, rhumato, derma, HGE, chirurgie digestive, ORL.
- **208 questions flash** (« Le Flash du Patron ») avec répétition espacée : ce que tu rates revient plus souvent.
- Un **carnet** : une fiche de cours débloquée par patient soigné, l'onglet « Rang A et +++ », les règles du Patron, tes stats.

### Une consultation

1. **Accueil** : une seule bonne façon de dire bonjour (se présenter, vouvoyer, question ouverte). Rate-la et le patient se méfie : ses réponses deviennent évasives jusqu'à ce que tu regagnes sa confiance (reformulation, empathie, silence).
2. **Interrogatoire** : chaque question coûte une minute. Les réponses importantes, le Patron te demande comment tu les **traduis en sémiologie** dans l'observation.
3. **Examen** : hygiène des mains et consentement **avant** de toucher. Certains gestes sont des mini-jeux : trouver le foyer d'auscultation, palper les 9 quadrants (en commençant loin de la douleur, après avoir ausculté), repérer le « vilain petit canard », vitropression, otoscopie, score de Glasgow, signes de lutte ou de faillite…
4. **Urgence** : certains patients sont graves. Si tu traînes, c'est noté. Si tu cries au loup, aussi.
5. **Conclusion** : regrouper les signes, nommer le syndrome, rassurer le patient sur ce qui l'inquiète, puis tamponner l'orientation.
6. **Compte-rendu** : note par catégorie, ce que tu as oublié, la fiche du cours. En fin de garde, *Le Bulletin de Netter* raconte ta soirée.

### Rangs A et +++

Le contenu vient **uniquement des ronéos UE5 Sémiologie** (Tutorat Lyon Sud, 2026-2027). Dans ces ronéos, seules quelques notions sont explicitement marquées « rang A » (relation médecin-patient et définitions, ictère, ascite, diarrhées, constipation et signes d'alarme). Aucune n'est marquée « rang B ». Le jeu affiche donc :

- **Rang A** : seulement quand la ronéo l'écrit ;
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
  js/art.js             dessins (portraits, thorax, abdomen, peau, tympan, tampons)
  js/data-base.js       services, règles du Patron, rangs, objectifs
  js/data-cas-*.js      les patients
  js/data-quiz.js       les questions flash
  js/engine.js          le moteur du jeu
build.mjs               assemble tout dans index.html
tools/check.mjs         vérifie le format des données
```

Après une modification : `node build.mjs` (Node 18 ou plus). Le script vérifie les données et refuse de construire si un patient est mal formé.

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

---

Démo bêta. Contenu de révision : vérifie toujours avec ton cours.
