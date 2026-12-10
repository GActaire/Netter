/* ============ photos.js — les vraies images (frottis, myélogramme, radios, peau) ============
   Deux versions de l'appli, réglées par build.mjs :
   · version privée (artifact Claude) : images tirées des ronéos du Tutorat (© TUTECS), fichiers img/<clé>.jpg
     à côté de la page. Elles ne vont JAMAIS dans le dépôt GitHub public.
   · version publique (GitHub Pages) : images sous licence libre de Wikimedia Commons, chargées depuis Commons
     puis gardées hors ligne par le service worker. Auteur et lien vers la page du fichier sous chaque image.
   Sans photo pour la version en cours, on garde le dessin à l'encre. */
const BUILD = '__BUILD__';
const PHOTOS = {
  'frottis-normal': { l: 'Frottis sanguin normal', w: ['Normal_Adult_Blood_Smear.JPG', 'Keith Chambers'] },
  'frottis-sphero': { l: 'Sphérocytes : petites hématies rondes, sans pâleur centrale', r: 'Érythropoïèse', w: ['Hereditary_Spherocytosis_smear_2010-03-17.JPG', 'Paulo H. Orlandi Mourão'] },
  'frottis-drepano': { l: 'Drépanocytes : hématies en faucille', r: 'Érythropoïèse', w: ['Sickle_Cell_Anemia_(5610746554).jpg', 'Ed Uthman'] },
  'frottis-schizo': { l: 'Schizocytes : hématies fragmentées (flèches)', lw: 'Schizocytes : hématies fragmentées', r: 'Insuffisance médullaire, thrombopénie, neutropénie', w: ['Schizocyte_smear_2009-12-22.JPG', 'Paulo H. Orlandi Mourão'] },
  'frottis-micro': { l: 'Hématies petites et pâles : microcytose, hypochromie', w: ['Iron-deficiency_Anemia,_Peripheral_Blood_Smear_(4422704616).jpg', 'Ed Uthman'] },
  'frottis-macro': { l: 'Polynucléaire neutrophile hypersegmenté', r: 'Érythropoïèse', w: ['Hyperlobated_Neutrophil_(8612790151).jpg', 'Ed Uthman'] },
  'frottis-blastes': { l: 'Blaste (avec un corps d\'Auer)', w: ['Myeloblast_with_Auer_Rod_smear_2009-11-23.JPG', 'Paulo H. Orlandi Mourão'] },
  'frottis-llc': { l: 'Petits lymphocytes et ombres de Gumprecht (flèches)', lw: 'Lymphocytes et ombres de Gumprecht (cellules écrasées)', r: 'Lymphocytes normaux et pathologies', w: ['Smear_cells.jpg', 'Graham Beards'] },
  'frottis-mni': { l: 'Grandes cellules lymphoïdes hyperbasophiles et polymorphes', r: 'Lymphocytes normaux et pathologies', w: ['Infectious_Mononucleosis_2.jpg', 'Ed Uthman'] },
  'frottis-rouleaux': { l: 'Hématies en rouleaux, empilées comme des pièces', lw: 'Hématies en rouleaux (et un plasmocyte qui circule)', r: 'Splénomégalie, adénopathie et myélome', w: ['Multiple_myeloma_peripheral_blood_morphology_-_rouleaux,_background_staining_and_plasma_cell.jpg', 'SpicyMilkBoy'] },
  'frottis-myelemie': { l: 'Myélémie : tous les stades de la lignée granuleuse', r: 'Syndromes myéloprolifératifs et hyperéosinophilie', w: ['Chronic_Myeloid_Leukemia_smear_2009-04-09.JPG', 'Paulo H. Orlandi Mourão'] },
  'myelo-plasmo': { l: 'Myélogramme : plasmocytes en excès', r: 'Splénomégalie, adénopathie et myélome', w: ['Multiple_myeloma_(1)_MG_stain.jpg', 'KGH'] },
  'epp-pic': { l: 'Électrophorèse : pic monoclonal à base étroite', r: 'Splénomégalie, adénopathie et myélome' },
  'epp-normal': { l: 'Électrophorèse : profil normal (albumine, α1, α2, β, γ)', r: 'Splénomégalie, adénopathie et myélome' },
  'glossite': { l: 'Glossite de Hunter : langue lisse, rouge, dépapillée', r: 'Érythropoïèse' },
  'angine-mni': { l: 'Angine de la MNI : érythémato-pultacée, la luette épargnée', r: 'Lymphocytes normaux et pathologies' },
  'adenopathie': { l: 'Adénopathie cervicale', r: 'Lymphocytes normaux et pathologies' },
  'dress': { l: 'Éruption maculo-papuleuse étendue', r: 'Syndromes myéloprolifératifs et hyperéosinophilie' },
  'petechies': { l: 'Purpura en pétéchies', r: 'Sémiologie dermatologique' },
  'zona': { l: 'Zona : vésicules en bouquets, puis croûtes', r: 'Sémiologie dermatologique' },
  'lyell': { l: 'Syndrome de Lyell : l\'épiderme se décolle', r: 'Sémiologie dermatologique' },
  'melanome': { l: 'Mélanome : asymétrique, bords irréguliers, couleur inhomogène', r: 'Sémiologie dermatologique' },
  'psoriasis': { l: 'Psoriasis : plaques érythémato-squameuses bien limitées', r: 'Sémiologie dermatologique' },
  'basocellulaire': { l: 'Carcinome basocellulaire : bordure perlée', r: 'Sémiologie dermatologique' },
  'tophus': { l: 'Tophus goutteux de l\'oreille', r: 'Sémiologie rhumatologique 2' },
  'radio-pr': { l: 'Radio de main : déminéralisation en bandes des têtes métacarpiennes', lw: 'Radio de main : polyarthrite rhumatoïde', r: 'Sémiologie rhumatologique 2', w: ['Rheumatoide_Arthritis_der_Hand_65W_-_CR_ap_-_001.jpg', ''] },
  'radio-tassement': { l: 'Radio du rachis de profil : tassements vertébraux', r: 'Sémiologie rhumatologique 2' },
  'radio-myelome': { l: 'Crâne : ostéolyses « à l\'emporte-pièce »', lw: 'Fémur : lésions lytiques du myélome', r: 'Sémiologie rhumatologique 2', w: ['Left_femur_with_myeloma.jpg', 'Mikael Häggström'] },
};
const COMMONS = 'https://commons.wikimedia.org/wiki/';

/* La photo d'une clé pour la version en cours, ou null */
function photoOf(k) {
  const p = PHOTOS[k];
  if (!p) return null;
  if (BUILD === 'prive' && p.r) return { src: `img/${k}.jpg`, cap: p.l, cred: `Ronéo « ${p.r} » · © TUTECS` };
  if (BUILD === 'public' && p.w) {
    const f = encodeURIComponent(p.w[0]);
    return { src: `${COMMONS}Special:FilePath/${f}?width=960`, cap: p.lw || p.l, cred: `${p.w[1] ? p.w[1] + ' · ' : ''}Wikimedia Commons`, href: `${COMMONS}File:${f}` };
  }
  return null;
}

/* Une figure : la photo si on l'a (le dessin reste caché derrière, au cas où l'image ne charge pas), sinon le dessin */
function figureHTML(k, dessin) {
  const ph = photoOf(k);
  if (!ph) return dessin || '';
  const cred = ph.href ? `<a href="${ph.href}" target="_blank" rel="noopener">${esc(ph.cred)}</a>` : esc(ph.cred);
  return `<figure class="photo"><img class="ph" src="${ph.src}" alt="${esc(ph.cap)}" decoding="async">${dessin ? `<div class="dessin" hidden>${dessin}</div>` : ''}<figcaption>${esc(ph.cap)}<small>${cred}</small></figcaption></figure>`;
}

/* Image introuvable (hors ligne, lien cassé) : on retombe sur le dessin */
if (typeof document !== 'undefined') document.addEventListener('error', (e) => {
  const im = e.target;
  if (!im || im.tagName !== 'IMG' || !im.classList.contains('ph')) return;
  const fig = im.closest('figure');
  const d = fig && fig.querySelector('.dessin');
  if (d) { d.hidden = false; im.remove(); fig.classList.add('ko'); }
  else if (fig) { im.remove(); fig.classList.add('ko'); fig.insertAdjacentHTML('afterbegin', '<p class="phko">Image indisponible hors ligne.</p>'); }
}, true);
