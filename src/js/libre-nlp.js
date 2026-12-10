/* ============ libre-nlp.js — comprendre les questions tapées (mode libre) ============
   Chaque intention = une question d'interrogatoire. Mots-clés : 'mot' (exact, pluriel toléré),
   'pref*' (préfixe), 'deux mots' (expression), 'a&b*' (les deux présents), ':poids' en suffixe.
   mod: intentions « modificatrices » (début, irradiation…) qui portent sur la plainte principale. */
const INTENTS = [
  { id: 'motif', sec: 'hdm', q: 'Qu\'est-ce qui vous amène ?', kw: ['amene*:3', 'ramene*:3', 'c est quoi le souci:3', 'quel est le souci:3', 'quel souci:2.5', 'qu est ce qui se passe:3', 'qu est ce qui ne va pas:3', 'ce qui ne va pas:2.5', 'quel est le probleme:3', 'pourquoi venez:3', 'pourquoi etes vous la:3', 'pour quelle raison:3', 'qu est ce qui vous arrive:3', 'racont*:2', 'je vous ecoute:3', 'dites moi tout:2', 'motif:2.5', 'que puis je faire:3', 'puis je vous aider:3', 'peux je vous aider:3', 'en quoi puis je:3', 'votre probleme:2.5', 'quel souci:2.5', 'expliquez moi:2'] },
  { id: 'debut', mod: 1, sec: 'hdm', q: 'Depuis quand ? Comment est-ce apparu ?', kw: ['depuis quand:3', 'depuis combien:3', 'quand est ce que ca a commence:3.5', 'quand ca a commence:3.5', 'a commence:2', 'commenc*:1.5', 'debut*:2', 'apparu*:1.5', 'apparition:2', 'survenu*:1.5', 'brutal*:1.5', 'brusque*:1.5', 'progressiv*:1.5', 'd un coup:2', 'depuis:1', 'quand:0.5', 'installe*:1.5', 'combien de temps:2', 'ca fait combien:2', 'arrive comment:2', 'comment c est arrive:3', 'comment c est venu:3', 'comment est ce venu:3', 'comment ca a commence:3.5'] },
  { id: 'evol', mod: 1, sec: 'hdm', q: 'Comment ça évolue ?', kw: ['evolu*:2.5', 's aggrave:2.5', 'empir*:2', 'de pire en pire:2.5', 'ameliore*:1.5', 'va mieux:1.5', 'stable:1.5', 'progresse*:1.5', 'augmente*:1', 'depuis le debut:1', 'change* depuis:2'] },
  { id: 'episodes', mod: 1, sec: 'atcd', q: 'Est-ce la première fois ?', kw: ['premiere fois:3', 'deja eu:3', 'deja arrive:3', 'deja fait:2', 'deja ressenti:3', 'recidiv*:2', 'deja connu:2', 'deja eu ca:3.5', 'deja comme ca:2.5', 'deja eu des crises:3.5', 'autres crises:3', 'crises avant:3', 'avant ca:1'] },
  { id: 'douleur', sec: 'hdm', q: 'Avez-vous mal ?', kw: ['mal:1.2', 'douleur*:1.5', 'douloureu*:1.5', 'souffr*:1.5'] },
  { id: 'dl_siege', mod: 1, sec: 'hdm', q: 'Où avez-vous mal exactement ?', kw: ['ou avez vous mal:3.5', 'ou est ce que vous avez mal:3.5', 'ou ca:1.2', 'ou exactement:2.5', 'a quel endroit:3', 'quel endroit:2.5', 'endroit*:1.5', 'localis*:2', 'montrez*:2', 'quelle partie:2', 'situe*:1.5', 'ou est la douleur:3', 'ou ca fait mal:3.5', 'ou ca vous fait mal:3.5', 'ou se situe:3', 'siege:2', 'ou:0.6'] },
  { id: 'dl_type', mod: 1, sec: 'hdm', q: 'Comment est la douleur ? À quoi ressemble-t-elle ?', kw: ['type de douleur:3', 'quel type:2', 'quel genre:2', 'a quoi ressemble:2.5', 'ressemble a quoi:2.5', 'ressembl*:2', 'decri*:2', 'comment est la douleur:3', 'quelle sorte:2', 'brul*:1.5', 'serre*:1.2', 'etau:2', 'poignard:2', 'decharge*:1.2', 'pique*:1', 'lance*:1', 'pesanteur:1.5', 'crampe*:1.2', 'pulsatil*:1.5', 'comment ca fait:2', 'sensation:1', 'caracteris*:2', 'ca fait comment:2.5', 'quel genre de douleur:3.5'] },
  { id: 'dl_irr', mod: 1, sec: 'hdm', q: 'La douleur irradie-t-elle ?', kw: ['irradi*:3', 'diffus*:1.5', 's etend*:2', 'se propage*:2', 'descend*:1.5', 'remonte*:1', 'va vers:2', 'part vers:1.5', 'se deplace*:1.5', 'ailleurs:1.5', 'trajet:2', 'va dans:2', 'part dans:2', 'descend dans:2.5', 'remonte dans:2.5', 'va jusqu:2', 'dans le bras:1.5', 'dans la jambe:1.5', 'dans le dos:1.2', 'dans la machoire:2'] },
  { id: 'dl_int', mod: 1, sec: 'hdm', q: 'Sur 10, quelle intensité ?', kw: ['sur 10:3', 'sur dix:3', 'de 0 a 10:3', 'de 1 a 10:3', 'intensit*:3', 'echelle:2', 'combien sur:2', 'forte*:1', 'supportable:2', 'insupportable:2', 'note*:1', 'eva:2', 'a quel point:1.5'] },
  { id: 'dl_fact', mod: 1, sec: 'hdm', q: 'Qu\'est-ce qui calme ou aggrave la douleur ?', kw: ['calm*:2.5', 'soulag*:2.5', 'qui aggrave:2.5', 'aggrave par:2', 'qu est ce qui aggrave:3', 'qu est ce qui l aggrave:3', 'pire quand:2', 'augmente quand:2', 'quand vous respirez:2', 'en respirant:2', 'a l inspiration:2', 'position*:2', 'antalgi*:2', 'mieux quand:2', 'qu est ce qui aide:3', 'fait empirer:3', 'qui l aggrave:3', 'ca aide:1.5', 'facteur*:1.5', 'en vous penchant:2', 'penche* en avant:2.5', 'allonge*:0.8', 'repas:1', 'en mangeant:2', 'apres manger:2', 'effort*:0.8', 'au repos:1', 'bouger:1', 'mouvement*:1'] },
  { id: 'horaire', mod: 1, sec: 'hdm', q: 'À quel moment est-ce le pire ? Le jour, la nuit ?', kw: ['quel moment:2.5', 'moment de la journee:3', 'la nuit:2', 'nuit*:1.5', 'nocturn*:2', 'vous reveille:2.5', 'reveil*:1.2', 'le matin:1.5', 'matin*:1', 'le soir:1.5', 'soir*:1', 'journee:1', 'horaire:3', 'heure*:0.8', 'diurne:2', 'jour ou nuit:3'] },
  { id: 'fievre', sec: 'hdm', q: 'Avez-vous de la fièvre ?', kw: ['fievre*:3', 'temperature:3', 'febril*:3', 'frisson*:3', 'thermometre:3', '38:1.5', '39:1.5', '40:1', 'degres:1.5', 'chaud et froid:2.5', 'froid:1.5'] },
  { id: 'aeg', sec: 'hdm', q: 'Avez-vous maigri ? Êtes-vous fatigué ? L\'appétit ?', kw: ['maigri*:3', 'poids:3', 'kilo*:2', 'amaigri*:3', 'appetit:3', 'fatigu*:2.5', 'epuise*:2', 'asthenie:3', 'anorexi*:3', 'etat general:3', 'aeg:3', 'mangez bien:2.5', 'en forme:1.5'] },
  { id: 'sueurs', sec: 'hdm', q: 'Transpirez-vous, la nuit notamment ?', kw: ['sueur*:3.5', 'transpir*:3.5', 'tremp*:1.5'] },
  { id: 'toux', sec: 'hdm', q: 'Toussez-vous ?', kw: ['toux:2', 'touss*:2'] },
  { id: 'crachats', sec: 'hdm', q: 'Crachez-vous ? À quoi ressemblent les crachats ?', kw: ['crach*:3', 'expector*:3', 'glaire*:1.5', 'mucus:2', 'secretion*:2', 'grasse:2', 'seche:1.5', 'mousseu*:2'] },
  { id: 'hemoptysie', sec: 'hdm', q: 'Avez-vous craché du sang ?', kw: ['sang&crach*:4.5', 'sang&touss*:4', 'hemopty*:4.5', 'crachats sanglants:4.5', 'filet* de sang:3'] },
  { id: 'dyspnee', sec: 'hdm', q: 'Êtes-vous essoufflé ? À quel effort ?', kw: ['essouffl*:3', 'souffle:1.5', 'respir*:2', 'dyspnee:3', 'etouff*:2.5', 'manque d air:3', 'manquez d air:3', 'mal a respirer:3', 'respirez bien:3', 'escalier*:1.5', 'etage*:1.5', 'effort*:1', 'gene respiratoire:3', 'gene pour respirer:3', 'suffoqu*:2.5', 'a bout de souffle:3', 'nyha:3'] },
  { id: 'sifflement', sec: 'hdm', q: 'Est-ce que ça siffle quand vous respirez ?', kw: ['siffl*:3', 'sibil*:3', 'bruit en respirant:3', 'bruit quand vous respirez:3', 'respiration bruyante:3'] },
  { id: 'sommeil', sec: 'hdm', q: 'Comment dormez-vous ? Pouvez-vous dormir à plat ?', kw: ['dorm*:3', 'sommeil:3', 'insomni*:3', 'oreiller*:3.5', 'a plat:3', 'allonge:1.5', 'couche:1.2', 'nuits:1.5', 'orthopn*:3.5', 'respir*&allong*:3.5', 'respir*&couch*:3', 'souffle&allong*:3'] },
  { id: 'dl_thorax', sec: 'hdm', q: 'Avez-vous mal à la poitrine ?', kw: ['poitrine:3', 'thorax:3', 'thoraci*:3', 'sternum:3', 'coeur&mal:2', 'cote&mal:1.5', 'point de cote:3', 'precordi*:3', 'mal au coeur&poitrine:1'] },
  { id: 'palpit', sec: 'hdm', q: 'Avez-vous des palpitations ?', kw: ['palpit*:3.5', 'coeur bat:3', 'coeur qui bat:3', 'battement*:2.5', 's emballe:2.5', 'tachycard*:3', 'bat vite:2.5', 'bat fort:2', 'irregulier:1.5'] },
  { id: 'malaise', sec: 'hdm', q: 'Avez-vous fait un malaise, perdu connaissance ?', kw: ['malaise*:3', 'perte de connaissance:3.5', 'perdu connaissance:3.5', 'evanoui*:3', 'syncope*:3', 'dans les pommes:3.5', 'connaissance:2', 'lipothym*:3'] },
  { id: 'oedemes', sec: 'hdm', q: 'Vos jambes gonflent-elles ?', kw: ['jambe*&gonfl*:4', 'chevill*&gonfl*:4', 'pied*&gonfl*:4', 'jambe*&enfl*:4', 'oedem*:3.5', 'gonfl*:1.2', 'enfl*:1.5', 'chaussure*:1.5', 'jambes lourdes:3'] },
  { id: 'mollet', sec: 'hdm', q: 'Avez-vous mal au mollet, à une jambe ?', kw: ['mollet*:3.5', 'phlebit*:3.5', 'jambe*&mal:2', 'jambe*&douleur*:2', 'jambe rouge:2', 'jambe chaude:2', 'cuisse*&mal:1.5'] },
  { id: 'claudic', sec: 'hdm', q: 'Avez-vous mal aux jambes en marchant ?', kw: ['en marchant:2.5', 'quand vous marchez:2.5', 'a la marche:2.5', 'perimetre:3', 'distance de marche:3', 'combien de metres:3', 'claudic*:3.5', 'marche*&jambe*:2', 'marche*&mollet*:2.5', 'crampe*&marche*:3'] },
  { id: 'dl_abdo', sec: 'hdm', q: 'Avez-vous mal au ventre ?', kw: ['ventre:3', 'abdomen:3', 'abdominal*:3', 'estomac:3', 'epigastr*:3', 'nombril:2.5', 'hypochondre:3', 'sous les cotes:3', 'fosse iliaque:3', 'bas ventre:3', 'creux de l estomac:3'] },
  { id: 'ballon', sec: 'hdm', q: 'Votre ventre a-t-il gonflé ?', kw: ['ventre&gonfl*:4.5', 'ballonn*:3.5', 'meteoris*:3.5', 'ventre&grossi:4', 'ventre&tendu:3', 'ventre&dur:2'] },
  { id: 'nausees', sec: 'hdm', q: 'Avez-vous des nausées, des vomissements ?', kw: ['nausee*:3', 'vomi*:3', 'vomissement*:3', 'envie de vomir:3', 'mal au coeur:3', 'ecoeur*:2', 'regurgit*:2'] },
  { id: 'vomit_sang', sec: 'hdm', q: 'Avez-vous vomi du sang ?', kw: ['vomi*&sang:4.5', 'hematemese:4.5'] },
  { id: 'transit', sec: 'hdm', q: 'Comment est votre transit ? Diarrhée, constipation ?', kw: ['transit:3', 'selle*:3', 'diarrhe*:3', 'constip*:3', 'aller a la selle:3', 'toilette*:2', 'caca:2', 'gaz:2', 'matiere*:2', 'intestin*:1.5', 'frequence des selles:3'] },
  { id: 'selles_sang', sec: 'hdm', q: 'Du sang dans les selles ? Des selles noires ?', kw: ['sang&selle*:4.5', 'selles noires:4.5', 'noir*&selle*:4', 'melena:4.5', 'rectorragi*:4.5', 'sang rouge:2.5', 'saign*&anus:3', 'hematochezie:4.5', 'goudron:3', 'sang par l anus:4'] },
  { id: 'ictere', sec: 'hdm', q: 'Êtes-vous devenu jaune ? Vos yeux ?', kw: ['jaune*:3', 'jaunisse:3.5', 'ictere:3.5', 'yeux jaunes:4', 'peau jaune:4', 'teint:1.5'] },
  { id: 'urines', sec: 'hdm', q: 'Vos urines ont-elles changé ? Des brûlures en urinant ?', kw: ['urine*:3', 'urinez:3', 'pipi:2.5', 'miction*:3', 'uriner:3', 'vessie:2', 'couleur des urines:4', 'urines foncees:4', 'infection* urinaire*:4.5'] },
  { id: 'degluti', sec: 'hdm', q: 'Avez-vous du mal à avaler ?', kw: ['avaler:3', 'avalez:3', 'deglut*:3', 'dysphagi*:3.5', 'ca coince:2.5', 'coince*:1.5', 'passe mal:2.5', 'bloque*:1', 'nourriture:1', 'passe bien:2.5', 'nourriture&passe*:3', 'solide*:1.5', 'avaler votre salive:3'] },
  { id: 'pyrosis', sec: 'hdm', q: 'Avez-vous des brûlures qui remontent ?', kw: ['remont*&brul*:4', 'aigreur*&estomac:2', 'brul*&estomac:3', 'remontee* acide*:4', 'aigreur*:3', 'pyrosis:4', 'acide*:2', 'reflux:3'] },
  { id: 'cephalee', sec: 'hdm', q: 'Avez-vous mal à la tête ?', kw: ['tete:2.5', 'mal a la tete:3.5', 'maux de tete:3.5', 'mal de tete:3.5', 'cephal*:3.5', 'migraine*:3', 'crane:2'] },
  { id: 'vision', sec: 'hdm', q: 'Voyez-vous bien ? Double, flou ?', kw: ['vue:2.5', 'voyez:3', 'voir:2', 'vision:3', 'flou*:2.5', 'double:2.5', 'diplopi*:3.5', 'yeux:1.2', 'oeil:1.2', 'paupiere*:2'] },
  { id: 'deficit', sec: 'hdm', q: 'Avez-vous une faiblesse, du mal à bouger un membre ?', kw: ['faibless*:3', 'force:2.5', 'paralys*:3', 'bouger:1.5', 'lourd*:1.2', 'lache*:2', 'deficit:3', 'muscle*:1.5', 'faible*:2.5', 'membre*:1.5', 'bras:1', 'main:0.8', 'monter les escaliers:1.5', 'vous relever:2', 'vous lever:1.5', 'fatigabilit*:3', 'obeit:2'] },
  { id: 'sensib', sec: 'hdm', q: 'Avez-vous des fourmillements, un engourdissement ?', kw: ['fourmil*:3.5', 'picote*:3', 'engourd*:3.5', 'sensibilite:3', 'paresthes*:3.5', 'insensib*:3', 'decharge* electrique*:3', 'courant electrique:3', 'endormi*:2', 'coton:2', 'sentez*:1'] },
  { id: 'tremble', sec: 'hdm', q: 'Tremblez-vous ?', kw: ['trembl*:3.5'] },
  { id: 'marche', sec: 'hdm', q: 'Comment marchez-vous ? Des chutes, un déséquilibre ?', kw: ['marche*:2', 'marchez:2.5', 'equilibre:3', 'chute*:1.5', 'desequilibre*:3', 'instab*:3', 'titub*:3', 'demarche:3', 'maladroit*:2.5', 'tombez:2'] },
  { id: 'conscience', sec: 'hdm', q: 'Êtes-vous confus, somnolent ? La mémoire ?', kw: ['confus*:3', 'somnol*:3', 'memoire:3', 'oubli*:2', 'desorient*:3', 'comportement:2.5', 'bizarre:1.5', 'ralenti*:1.5', 'vigilance:3', 'conscien*:2', 'endort:1.5', 'remarque autre chose:2.5', 'quelque chose de change:2'] },
  { id: 'crise', sec: 'hdm', q: 'Avez-vous fait des convulsions ?', kw: ['convuls*:3.5', 'epilep*:3.5', 'crise* d epilepsie:4'] },
  { id: 'photophobie', sec: 'hdm', q: 'La lumière ou le bruit vous gênent-ils ?', kw: ['lumiere:3.5', 'photophob*:4', 'bruit:1.5', 'phonophob*:4', 'ebloui*:3'] },
  { id: 'nuque', sec: 'hdm', q: 'Avez-vous la nuque raide ?', kw: ['nuque:3.5', 'cou raide:3.5', 'raideur de nuque:4', 'raideur de la nuque:4', 'nuque&raide*:4', 'baisser la tete:3.5', 'menton&poitrine:3'] },
  { id: 'parole', sec: 'hdm', q: 'Avez-vous du mal à parler, à trouver vos mots ?', kw: ['parler:2', 'parole:3', 'mots:2.5', 'trouver vos mots:3.5', 'langage:3', 'aphasi*:3.5', 'articul* les mots:3'] },
  { id: 'ecriture', sec: 'hdm', q: 'Votre écriture a-t-elle changé ?', kw: ['ecri*:3.5'] },
  { id: 'raideur', sec: 'hdm', q: 'Êtes-vous raide le matin ? Combien de temps ?', kw: ['raide*:3', 'raideur:3.5', 'derouill*:3.5', 'rouill*:3', 'raideur matinale:4'] },
  { id: 'articul', sec: 'hdm', q: 'Quelles articulations ? Sont-elles gonflées ?', kw: ['articulation*:3.5', 'jointure*:3', 'doigt*:2', 'poignet*:2', 'genou*:2', 'cheville*:1.5', 'orteil*:2', 'hanche*:2', 'epaule*:1.5', 'coude*:1.5', 'doigt*&gonfl*:4', 'articul*&gonfl*:4', 'genou*&gonfl*:4', 'bague*:2', 'arthrit*:3', 'rhumatism*:2.5'] },
  { id: 'dl_dos', sec: 'hdm', q: 'Avez-vous mal au dos ?', kw: ['dos:3', 'lombai*:3', 'lombalg*:3.5', 'reins:2.5', 'colonne:3', 'rachis:3', 'lumbago*:3', 'vertebr*:2.5', 'fesse*:2', 'sciatique:2.5'] },
  { id: 'impuls', sec: 'hdm', q: 'La douleur augmente-t-elle quand vous toussez ou éternuez ?', kw: ['eternu*:3.5', 'quand vous toussez:2.5', 'en toussant:2.5', 'touss*&mal:2', 'touss*&douleur*:2', 'impulsi*:3.5', 'pousse*&selle*:2'] },
  { id: 'trauma', sec: 'hdm', q: 'Un choc, une chute, un effort, une plaie ?', kw: ['choc:3', 'chute*:2', 'tombe:2', 'traumat*:3.5', 'coup:1.5', 'accident*:3', 'cogne*:3', 'souleve*:2.5', 'porte* quelque chose:2.5', 'port de charge:3', 'blesse*:2.5', 'blessure*:3', 'plaie*:3', 'coupure*:2.5', 'coupe:1.5', 'lourd:1.5', 'effort*&souleve*:2'] },
  { id: 'sphincter', sec: 'hdm', q: 'Des troubles pour uriner ou aller à la selle ? Des fuites ?', kw: ['sphinct*:4', 'incontinen*:4', 'fuite*:3.5', 'fuites urinaires:4', 'retenir:2.5', 'urine*&selle*:3', 'anesthesie en selle:4'] },
  { id: 'lesion', sec: 'hdm', q: 'Avez-vous des boutons, des taches sur la peau ?', kw: ['bouton*:3', 'tache*:3', 'plaque*:2.5', 'lesion*:3', 'peau:2.5', 'rougeur*:2.5', 'eruption*:3', 'grain de beaute:3.5', 'grains de beaute:3.5', 'naevus:3.5', 'cloque*:3', 'bulle*:2.5', 'vesicule*:2.5', 'croute*:2.5', 'rouge:1', 'squame*:3', 'ongle*:2.5'] },
  { id: 'prurit', sec: 'hdm', q: 'Ça vous gratte ?', kw: ['gratt*:3.5', 'demang*:3.5', 'prurit*:4'] },
  { id: 'soleil', sec: 'vie', q: 'Vous exposez-vous au soleil ?', kw: ['soleil:3.5', 'uv:3', 'bronz*:3', 'cabine*:2', 'plage:2'] },
  { id: 'muqueuses', sec: 'hdm', q: 'Des lésions dans la bouche, aux yeux ?', kw: ['bouche:2.5', 'lesion*&bouche:4', 'bouche&yeux:3.5', 'dans la bouche:2', 'muqueuse*:3.5', 'plaie*&bouche:4', 'levres:2.5', 'aphte*:3', 'yeux&piqu*:2.5', 'yeux rouges:3', 'genita*:2', 'langue:3', 'gout:2'] },
  { id: 'voix', sec: 'hdm', q: 'Votre voix a-t-elle changé ?', kw: ['voix:3.5', 'enroue*:3.5', 'rauque:3.5', 'dysphoni*:4', 'chant*:1.2'] },
  { id: 'oreille', sec: 'hdm', q: 'Avez-vous mal à l\'oreille ? Un écoulement ?', kw: ['oreille*:3.5', 'otalgi*:4', 'otorrhe*:4', 'ecoulement*:2', 'coule*:1.5', 'tympan*:3'] },
  { id: 'audition', sec: 'hdm', q: 'Entendez-vous bien ?', kw: ['entend*:3.5', 'audition:4', 'sourd*:4', 'surdite:4', 'hypoacous*:4', 'baisse d audition:4'] },
  { id: 'acouphene', sec: 'hdm', q: 'Des sifflements ou bourdonnements dans les oreilles ?', kw: ['acouphen*:4.5', 'bourdonn*:4', 'siffl*&oreille*:5', 'bruit*&oreille*:4'] },
  { id: 'vertige', sec: 'hdm', q: 'Avez-vous des vertiges ?', kw: ['vertige*:4', 'tete qui tourne:4.5', 'tourn*&tete:4', 'tout tourne:4', 'ca tourne:3.5', 'tangu*:2'] },
  { id: 'gorge', sec: 'hdm', q: 'Avez-vous mal à la gorge ?', kw: ['gorge:3.5', 'angine*:3.5', 'amygdale*:3.5', 'pharyn*:3'] },
  { id: 'nez', sec: 'hdm', q: 'Le nez : bouché, qui coule, qui saigne ? L\'odorat ?', kw: ['nez:3.5', 'nasal*:3', 'mouch*:2.5', 'saign*&nez:4', 'epistaxis:4', 'rhume*:2.5', 'odorat:3.5', 'odeur*:2', 'anosmi*:4', 'sinus*:3'] },
  { id: 'saignement', sec: 'hdm', q: 'Saignez-vous facilement ? Des bleus, les gencives ?', kw: ['saign*:3', 'saignez:3.5', 'hemorrag*:3', 'bleus:2.5', 'bleu*&facilement:4', 'hematome*:3.5', 'ecchymos*:3.5', 'gencive*:3.5', 'gingiv*:3.5', 'petechi*:4', 'purpura:4', 'facilement&saign*:4.5'] },
  { id: 'paleur', sec: 'hdm', q: 'Vous a-t-on trouvé pâle ?', kw: ['pale*:4', 'blanc comme:3', 'teint:1.5', 'mauvaise mine:3.5', 'mine:1.5'] },
  { id: 'phaneres', sec: 'hdm', q: 'Vos ongles, vos cheveux : cassants ?', kw: ['ongle*:3.5', 'cheveu*:3.5', 'cassant*:3', 'chute de cheveux:4', 'perdez vos cheveux:4', 'perlech*:4', 'coins des levres:4'] },
  { id: 'infections', sec: 'hdm', q: 'Faites-vous des infections à répétition ?', kw: ['infection*:2.5', 'repetition:2.5', 'a repetition:3', 'souvent malade:4', 'tout le temps malade:4', 'attrap*&tout:3'] },
  { id: 'dl_os', sec: 'hdm', q: 'Avez-vous mal aux os ?', kw: ['os:3', 'osseu*:4', 'mal aux os:4.5', 'douleur* osseuse*:4.5', 'squelette:3'] },
  { id: 'masse', sec: 'hdm', q: 'Avez-vous remarqué une boule, une masse ?', kw: ['boule*:3.5', 'masse*:3', 'grosseur*:3', 'ganglion*:3', 'bosse*:3', 'tumefaction:3', 'aine:2.5', 'hernie*:3'] },
  { id: 'atcd', sec: 'atcd', q: 'Avez-vous des antécédents, des maladies connues ?', kw: ['antecedent*:4', 'maladie* connue*:4', 'probleme* de sante:4', 'deja ete malade:3', 'hospitalis*:3', 'pathologie*:3', 'suivi*:1.5', 'probleme*&coeur:3', 'malade du coeur:3', 'diabet*:2', 'tension:1.5', 'hypertension:2', 'cholesterol:2', 'asthme:2', 'cancer*:2', 'infarctus:2', 'maladie*:1.5'] },
  { id: 'atcd_chir', sec: 'atcd', q: 'Avez-vous été opéré ?', kw: ['opere*:4', 'operation*:4', 'chirurg*:3.5', 'intervention*:3', 'cicatrice*:2.5'] },
  { id: 'atcd_fam', sec: 'atcd', q: 'Des maladies dans votre famille ?', kw: ['famille:3.5', 'familia*:3.5', 'parents:3', 'pere:3.5', 'mere:3.5', 'frere*:3', 'soeur*:3', 'oncle*:3', 'tante*:3', 'antecedent*&famil*:4.5', 'pere&sante:2', 'mere&sante:2', 'famille&sante:2', 'pere&maladie*:2', 'mere&maladie*:2', 'hereditaire*:3.5', 'genetique*:2.5'] },
  { id: 'allergie', sec: 'atcd', q: 'Avez-vous des allergies ?', kw: ['allerg*:4', 'atopi*:3'] },
  { id: 'ttt', sec: 'ttt', q: 'Prenez-vous des médicaments ?', kw: ['medicament*:4', 'traitement*:4', 'cachet*:3', 'comprime*:3', 'pilule:2', 'prenez vous:2.5', 'ordonnance*:3', 'medoc*:3', 'pris quelque chose:3', 'automedic*:3', 'antibiotique*:2.5', 'anti inflammatoire*:3', 'ibuprofene:3', 'paracetamol:2', 'aspirine:3', 'anticoagul*:3', 'gouttes:2'] },
  { id: 'tabac', sec: 'vie', q: 'Fumez-vous ?', kw: ['fum*:4', 'tabac*:4', 'cigarette*:4', 'paquet*:3', 'clope*:4', 'nicotine:3', 'vapot*:3', 'chicha:3'] },
  { id: 'alcool', sec: 'vie', q: 'Buvez-vous de l\'alcool ?', kw: ['alcool*:4', 'buvez:3.5', 'boire:2.5', 'vin:3', 'biere*:3', 'verre*:2', 'apero*:3', 'boisson*:2'] },
  { id: 'drogue', sec: 'vie', q: 'Consommez-vous des drogues ?', kw: ['drogue*:4', 'cannabis:3.5', 'shit:3', 'joint*:2', 'cocaine:4', 'heroine:4', 'seringue*:3', 'stupefiant*:4'] },
  { id: 'travail', sec: 'vie', q: 'Quel est votre métier ? Des expositions ?', kw: ['metier:4', 'travail*:3.5', 'profession*:4', 'boulot:3.5', 'job:3', 'faites dans la vie:4', 'quoi dans la vie:4', 'dans la vie:3', 'emploi:3', 'retraite*:2', 'amiante:3', 'poussiere*:2.5', 'expos*&travail*:4', 'exposition*:2'] },
  { id: 'vie', sec: 'vie', q: 'Comment vivez-vous ? Un changement récent ?', kw: ['vivez:4', 'habitez:3.5', 'seul*:2.5', 'marie*:2.5', 'enfant*:2', 'logement:3', 'maison:2', 'appartement:2.5', 'animaux:3.5', 'animal:3.5', 'chat:3', 'chien:3', 'changement*:2', 'conjoint*:2.5', 'autonom*:3', 'quotidien:2', 'stress*:2', 'mode de vie:3.5', 'a la maison:2'] },
  { id: 'transfusion', sec: 'atcd', q: 'Avez-vous déjà été transfusé ?', kw: ['transfus*:4.5', 'poche de sang:4', 'poche*:1.5', 'recu du sang:4', 'sang&recu:3'] },
  { id: 'groupe', sec: 'atcd', q: 'Votre groupe sanguin ? Une injection d\'anti-D ?', kw: ['groupe sanguin:4.5', 'groupe:2', 'rhesus:4.5', 'carte de groupe:4.5', 'anti d:4', 'rhophylac:4.5', 'injection*&rhesus:4', 'injection*&grossesse*:3'] },
  { id: 'contage', sec: 'vie', q: 'Quelqu\'un est-il malade autour de vous ?', kw: ['contage:4', 'entourage:3', 'autour de vous:3.5', 'quelqu un de malade:4', 'malade autour:4', 'meme chose:1.5', 'contamin*:3'] },
  { id: 'voyage', sec: 'vie', q: 'Avez-vous voyagé ? Une immobilisation récente ?', kw: ['voyag*:4', 'avion:3.5', 'etranger:3.5', 'vacances:2.5', 'trajet*:2', 'immobilis*:4', 'alite*:4', 'platre*:4', 'botte*:2', 'pays:2.5'] },
  { id: 'contracept', sec: 'atcd', q: 'Contraception ? Une grossesse possible ?', kw: ['contracept*:4', 'enceinte:4', 'grossesse:4', 'regles:1.5', 'menstru*:1.5', 'pilule:3', 'menopaus*:4'] },
  { id: 'regles', sec: 'atcd', q: 'Comment sont vos règles ? Abondantes ?', kw: ['regles:4', 'menstru*:4', 'cycle*:2', 'saign*&regles:4.5', 'regles abondantes:4.5', 'abondant*&regles:4.5', 'serviette*:2.5', 'tampon*:2.5', 'menorragi*:4.5', 'metrorragi*:4.5'] },
  { id: 'vaccin', sec: 'atcd', q: 'Vos vaccins sont-ils à jour ?', kw: ['vaccin*:4'] },
  { id: 'sport', sec: 'vie', q: 'Faites-vous du sport ?', kw: ['sport*:4', 'activite physique:4', 'muscu*:3', 'entrain*:2', 'rugby:3.5', 'football:3', 'judo:3', 'boxe:3', 'match*:2'] },
  { id: 'alimentation', sec: 'vie', q: 'Comment mangez-vous ? Un repas suspect ?', kw: ['mange*:2', 'alimentation:3.5', 'repas:2', 'regime*:3', 'nourriture:2', 'viande*:3', 'abats:3', 'aliment*:1.5', 'restaurant:2.5', 'pica:4', 'glacon*:3', 'craie:3', 'soif:3', 'vegetari*:3.5', 'vegetalien*:3.5', 'vegan*:3.5'] },
  { id: 'inquiet', sec: 'att', q: 'Qu\'est-ce qui vous inquiète ?', kw: ['inquiet*:4', 'peur:3.5', 'crain*:3.5', 'preoccup*:3.5', 'angoiss*:3', 'souci*:2.5', 'tracass*:3'] },
  { id: 'attentes', sec: 'att', q: 'Qu\'attendez-vous de cette consultation ?', kw: ['attendez:4', 'attente*:3.5', 'souhait*:3', 'esper*:3', 'voudriez:2.5'] },
];
const INT = Object.fromEntries(INTENTS.map((i) => [i.id, i]));

/* Réponses par défaut quand le patient n'a rien de particulier à signaler */
const NEG = {
  motif: ['Comme je vous ai dit…'],
  debut: ['Depuis quelques jours.'], evol: ['Ça ne change pas trop.'], episodes: ['C\'est la première fois.', 'Non, jamais eu ça avant.'],
  douleur: ['Non, je n\'ai pas vraiment mal.', 'Pas de douleur, non.'],
  dl_siege: ['Je n\'ai pas vraiment mal, docteur.'], dl_type: ['Je ne sais pas trop vous décrire.'], dl_irr: ['Non, ça ne va nulle part ailleurs.'],
  dl_int: ['Je dirais… pas grand-chose.'], dl_fact: ['Rien de spécial, que je sache.'], horaire: ['Pas de moment particulier.'],
  fievre: ['Non, pas de fièvre.', 'Je ne crois pas, je n\'ai pas eu chaud.'], aeg: ['Non, je mange bien, mon poids ne bouge pas.', 'Non, ça va de ce côté-là.'], sueurs: ['Non.'],
  toux: ['Non, je ne tousse pas.'], crachats: ['Non, je ne crache rien.'], hemoptysie: ['Non, jamais.'], dyspnee: ['Non, je respire bien.', 'Non, pas d\'essoufflement.'],
  sifflement: ['Non, ça ne siffle pas.'], sommeil: ['Je dors bien, à plat, sans problème.', 'Bien, merci.'],
  dl_thorax: ['Non, pas dans la poitrine.'], palpit: ['Non.'], malaise: ['Non, jamais de malaise.'], oedemes: ['Non, mes jambes ne gonflent pas.'], mollet: ['Non, mes jambes vont bien.'], claudic: ['Non, je marche sans problème.'],
  dl_abdo: ['Non, pas de mal au ventre.'], ballon: ['Non, mon ventre est comme d\'habitude.'], nausees: ['Non, pas de nausées.'], vomit_sang: ['Non !'],
  transit: ['Normal, tous les jours.', 'Rien à signaler, le transit va bien.'], selles_sang: ['Non, rien de tout ça.'], ictere: ['Pas que je sache.'], urines: ['Normales, pas de brûlures.'],
  degluti: ['Non, j\'avale bien.'], pyrosis: ['Non, pas de brûlures d\'estomac.'],
  cephalee: ['Non, pas mal à la tête.'], vision: ['Je vois bien, oui.'], deficit: ['Non, j\'ai toute ma force.'], sensib: ['Non, pas de fourmillements.'], tremble: ['Non.'],
  marche: ['Je marche normalement.'], conscience: ['Non, tout va bien de ce côté-là.'], crise: ['Non, jamais.'], photophobie: ['Non.'], nuque: ['Non.'], parole: ['Non.'], ecriture: ['Non, pas que j\'aie remarqué.'],
  raideur: ['Non, pas de raideur.'], articul: ['Non, mes articulations vont bien.'], dl_dos: ['Non, pas de mal au dos.'], impuls: ['Non, pas spécialement.'], trauma: ['Non, rien de tout ça.'], sphincter: ['Non, rien de ce côté-là.'],
  lesion: ['Non, rien sur la peau.'], prurit: ['Non, ça ne gratte pas.'], soleil: ['Comme tout le monde, sans plus.'], muqueuses: ['Non.'],
  voix: ['Non, ma voix est normale.'], oreille: ['Non.'], audition: ['J\'entends bien.'], acouphene: ['Non.'], vertige: ['Non, pas de vertiges.'], gorge: ['Non.'], nez: ['Non, rien de particulier.'], masse: ['Non, je n\'ai rien remarqué.'],
  saignement: ['Non, je ne saigne pas plus que les autres.', 'Non, pas de bleus, pas de saignement.'], paleur: ['Pas que je sache.', 'Non, on ne m\'a rien dit.'],
  phaneres: ['Non, rien de spécial.'], infections: ['Non, je ne suis pas plus souvent malade que les autres.'], dl_os: ['Non, pas mal aux os.'],
  regles: ['{(Il vous regarde, interloqué.) Je suis un homme, docteur.|Normales, régulières, pas spécialement abondantes.}'],
  transfusion: ['Non, jamais transfusé{e}.'], groupe: ['Aucune idée, docteur.', 'Je ne m\'en souviens plus.'],
  atcd: ['Rien de particulier.', 'Rien, je ne suis jamais malade.'], atcd_chir: ['Jamais opéré{e}.'], atcd_fam: ['Rien de particulier dans la famille.'], allergie: ['Pas d\'allergie connue.'],
  ttt: ['Aucun traitement.', 'Rien du tout.'], tabac: ['Non, je ne fume pas.', 'Jamais fumé.'], alcool: ['Un verre de temps en temps, pas plus.', 'Très peu.'], drogue: ['Non, jamais.'],
  travail: ['Je suis {job}.'], vie: ['J\'habite avec ma famille, tout va bien de ce côté-là.', 'Je vis seul{e}, je me débrouille bien.'], contage: ['Pas que je sache.'],
  voyage: ['Non, je n\'ai pas bougé.'], contracept: ['Rien de particulier de ce côté-là.'], vaccin: ['Je crois qu\'ils sont à jour.'], sport: ['Un peu de marche, sans plus.'],
  alimentation: ['Normalement, rien de spécial.'], inquiet: ['J\'aimerais juste savoir ce que j\'ai.', 'Que ce soit grave, forcément…'], attentes: ['Que vous trouviez ce que j\'ai, et que ça passe.'],
};

const NLP = (() => {
  const strip = (s) => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ABBR = { dcp: 'du coup', pk: 'pourquoi', pq: 'pourquoi', pcq: 'parce que', qd: 'quand', kan: 'quand', qq: 'quelque', qqch: 'quelque chose', bcp: 'beaucoup', tjs: 'toujours', tjrs: 'toujours', mtn: 'maintenant', vs: 'vous', vou: 'vous', ds: 'dans', pr: 'pour', cmt: 'comment', cb: 'combien', koi: 'quoi', kel: 'quel', kelle: 'quelle', ke: 'que', ki: 'qui', atcd: 'antecedents', atcds: 'antecedents', ttt: 'traitement', ttts: 'traitements', trt: 'traitement', meds: 'medicaments', medocs: 'medicaments', fdr: 'facteurs de risque', bjr: 'bonjour', bsr: 'bonsoir', slt: 'salut', dr: 'docteur', mr: 'monsieur', mme: 'madame', mlle: 'mademoiselle', avz: 'avez', aves: 'avez', etes: 'etes', svp: 's il vous plait', ya: 'il y a', ca: 'ca' };
  const norm = (s) => strip(s).replace(/[’'`´]/g, ' ').replace(/-/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).map((w) => ABBR[w] || w).join(' ');
  const COMMON = new Set(('a ai as au aux avec avez avoir bien bon ca ce ces cet cette chez comme comment dans de des dit dites du elle elles en encore est et etait etes etre eu fait faire faites il ils je la le les leur lui ma mais me mes moi mon ne ni non nous on ou oui par pas peu peut plus pour pourquoi quand que quel quelle quelles quels qui quoi sa sans se ses si son sont sous sur ta te tes toi ton tous tout toute toutes tres tu un une vos votre vous y est-ce dans depuis docteur madame monsieur avant apres aussi alors donc deja jamais encore toujours souvent combien beaucoup autre autres chose choses quelque fois jours jour semaine semaines mois ans heures vraiment parfois peux puis veux vais avais aviez etiez sont ont font vont sais savez pouvez voulez devez dire faut bonjour bonsoir merci elles ils leurs ceux celle celui cela ceci voila').split(' '));
  const lev = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (x, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  };
  const tol = (n) => (n <= 3 ? 0 : n <= 8 ? 1 : 2);
  /* Clé phonétique : nosée = nausée, antécédant = antécédent, fummez = fumez… */
  const ph = (w) => w.replace(/eau|au/g, 'o').replace(/ph/g, 'f').replace(/qu/g, 'k').replace(/c(?=[aou])/g, 'k').replace(/ck/g, 'k').replace(/gu(?=[ei])/g, 'g')
    .replace(/en/g, 'an').replace(/ai|ei/g, 'e').replace(/y/g, 'i').replace(/h/g, '').replace(/(.)\1+/g, '$1').replace(/(ent|ez|es|ts|e|s|x|t|z)$/, '');
  /* Qualité de correspondance mot/mot-clé : 1 exact, 0.9 phonétique, 0.75 faute de frappe, 0 sinon */
  const exact = (tok, kw) => { const pre = kw.endsWith('*'), k = pre ? kw.slice(0, -1) : kw; return pre ? tok.startsWith(k) : (tok === k || tok === k + 's' || tok === k + 'x' || (k.endsWith('s') && tok === k.slice(0, -1))); };
  let ANCHOR = new Set();
  const wordMatch = (tok, kw) => {
    const pre = kw.endsWith('*'), k = pre ? kw.slice(0, -1) : kw;
    if (exact(tok, kw)) return 1;
    if (ANCHOR.has(tok) || COMMON.has(tok) || k.length < 4 || tok[0] !== k[0]) return 0;
    const pt = ph(tok), pk = ph(k);
    if ((pk.length >= 4 || (pk.length >= 3 && k.length >= 6)) && (pre ? pt.startsWith(pk) : pt === pk)) return 0.9;
    if (k.length < 5) return 0;
    const t = tol(k.length);
    if (pre) {
      if (k.length < 5 || tok.length < k.length - 1) return 0;
      for (let L = k.length - 1; L <= k.length + 1; L++) if (L <= tok.length && lev(tok.slice(0, L), k, t) <= t) return 0.75;
      return 0;
    }
    return lev(tok, k, t) <= t ? 0.75 : 0;
  };
  const compile = (spec) => {
    const [body, w] = spec.split(/:(?=[\d.]+$)/);
    const weight = w ? parseFloat(w) : 1;
    if (body.includes('&')) return { w: weight, and: body.split('&') };
    if (body.includes(' ')) return { w: weight, phr: body.split(' ') };
    return { w: weight, tok: body };
  };
  INTENTS.forEach((it) => { it.ck = it.kw.map(compile); });
  const VOCAB = [...new Set(INTENTS.flatMap((it) => it.ck.flatMap((c) => c.tok ? [c.tok] : c.and ? c.and : c.phr.filter((w) => w.length > 2))))];
  const best = (toks, w) => toks.reduce((m, t) => Math.max(m, wordMatch(t, w)), 0);
  const hit = (toks, c) => {
    if (c.tok) return best(toks, c.tok);
    if (c.and) return Math.min(...c.and.map((p) => best(toks, p)));
    const P = c.phr;
    let q = 0;
    for (let i = 0; i + P.length <= toks.length; i++) {
      let m = 1;
      for (let j = 0; j < P.length && m > 0; j++) m = Math.min(m, P[j].length <= 2 ? (toks[i + j] === P[j] ? 1 : 0) : wordMatch(toks[i + j], P[j]));
      q = Math.max(q, m);
    }
    return q;
  };
  const scoreAll = (text) => {
    const toks = norm(text).split(' ').filter(Boolean);
    ANCHOR = new Set(toks.filter((t) => VOCAB.some((v) => exact(t, v))));
    const out = [];
    INTENTS.forEach((it) => {
      let s = 0;
      it.ck.forEach((c) => { s += c.w * hit(toks, c); });
      if (it.id === 'dl_siege' && (toks[toks.length - 1] === 'ou' || /où/i.test(text))) s += 2;
      if (s > 0) out.push({ id: it.id, s, mod: !!it.mod });
    });
    ANCHOR = new Set();
    out.sort((a, b) => b.s - a.s);
    return { toks, out };
  };
  /* has(id) : le patient a-t-il une réponse positive pour cette intention ? */
  const parse = (text, has) => {
    const { toks, out } = scoreAll(text);
    const sym = out.filter((x) => !x.mod), mod = out.filter((x) => x.mod);
    const S = sym[0], M = mod[0];
    const res = { toks, scores: out };
    if (!S && !M) return Object.assign(res, { id: null });
    if (S && S.s < 1.2 && (!M || M.s < 1.2)) return Object.assign(res, { id: null });
    let pickId;
    if (S && !M) pickId = S.id;
    else if (M && !S) pickId = M.id;
    else if (/^dl_/.test(M.id) && M.s >= 2.5) pickId = has('douleur') ? M.id : 'douleur';
    else {
      const h = has(S.id) || 0; // 0 absent, 1 présent, 2 plainte principale
      if (!h) pickId = S.s >= 2 || S.id === 'douleur' || S.s >= M.s ? S.id : M.id;
      else if (h === 2 || (S.id === 'douleur' && /^dl_|^debut|^evol|^horaire/.test(M.id))) pickId = M.s >= 3 || M.s >= Math.max(1.5, S.s) ? M.id : S.id;
      else pickId = M.s > S.s + 1 ? M.id : S.id;
    }
    // Ambiguïté entre deux symptômes proches
    const top = pickId === (S && S.id) ? sym : mod;
    if (top.length > 1 && top[0].s >= 2 && top[1].s >= top[0].s - 0.3 && top[1].s >= 2) res.alt = [top[0].id, top[1].id];
    return Object.assign(res, { id: pickId });
  };
  const tutoie = (text) => { const t = ' ' + norm(text) + ' '; return /\s(tu|toi|ton|ta|tes|te)\s/.test(t) || /\st (as|es|etais|avais)\s/.test(t); };
  const vouvoie = (text) => /\b(vous|votre|vos)\b/.test(norm(text));
  /* Accueil : saluer (par son nom), se présenter, vouvoyer, question ouverte */
  const accueil = (text, pat, nomDr) => {
    const t = ' ' + norm(text) + ' ';
    const r = {
      salut: /\s(bonjour|bonsoir)\s/.test(t),
      familier: /\s(salut|coucou|yo|wesh|hello|hey|slt)\s/.test(t),
      nom: t.includes(' ' + norm(pat.court) + ' ') || /\s(monsieur|madame|mademoiselle)\s/.test(t),
      presente: /\s(je suis|je m appelle|moi c est|je me presente)\s/.test(t) || /\s(docteur|medecin|externe|etudiant|etudiante|interne)\s/.test(t) || (nomDr && t.includes(' ' + norm(nomDr) + ' ')),
      ouverte: /(amene|ramene|vous arrive|se passe|ne va pas|puis je|peux je|vous ecoute|racont|dites moi|pourquoi venez|quelle raison|comment allez|vous sentez|motif|en quoi|expliquez|quel est le probleme|votre probleme|le souci|quel souci|vous tracasse)/.test(t),
      tutoie: tutoie(text),
    };
    r.vouvoie = !r.tutoie;
    r.score = (r.salut ? 2 : 0) + (r.nom ? 1 : 0) + (r.presente ? 2 : 0) + (r.ouverte ? 3 : 0) - (r.tutoie ? 3 : 0) - (r.familier ? 1 : 0);
    r.bon = r.salut && r.presente && r.ouverte && !r.tutoie && !r.familier;
    return r;
  };
  /* Diagnostic tapé : proportion des mots significatifs d'un libellé accepté retrouvés */
  const STOPDX = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'l', 'd', 'a', 'au', 'aux', 'en', 'et', 'ou', 'un', 'une', 'sur', 'par']);
  const sig = (s) => norm(s).split(' ').filter((w) => w && !STOPDX.has(w));
  const dxSim = (input, label) => {
    const A = sig(input), B = sig(label);
    if (!A.length || !B.length) return 0;
    let cov = 0;
    B.forEach((b) => { if (A.some((a) => a === b || (b.length > 3 && wordMatch(a, b)) || (a.length >= 5 && b.startsWith(a)))) cov++; });
    return cov / B.length;
  };
  const dxBest = (input, labels) => labels.reduce((m, l) => Math.max(m, dxSim(input, l)), 0);
  const suggest = (input, labels, n = 6) => {
    const A = sig(input);
    if (!A.length || norm(input).length < 2) return [];
    return labels.map((l) => {
      const B = sig(l);
      let ok = 0;
      A.forEach((a) => { if (B.some((b) => b.startsWith(a) || (a.length >= 4 && wordMatch(b.slice(0, Math.max(a.length, 4)), a)))) ok++; });
      return { l, s: ok / A.length + (norm(l).startsWith(norm(input)) ? 0.5 : 0) };
    }).filter((x) => x.s >= 1).sort((a, b) => b.s - a.s || a.l.length - b.l.length).slice(0, n).map((x) => x.l);
  };
  return { norm, strip, lev, scoreAll, parse, tutoie, vouvoie, accueil, dxSim, dxBest, suggest };
})();
