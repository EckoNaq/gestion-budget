# Écrans

Chaque écran est décrit par sa question, ses blocs de premier niveau, ce qui s'ouvre au clic, ses états et ses sources de données. Les règles communes sont dans [ARCHITECTURE.md](ARCHITECTURE.md) : profondeurs (§5), maturité des données (§6), glossaire (§8), système visuel (§9).

Les maquettes dont ces écrans sont tirés, les rapports et l'annexe ne sont pas publiés (D85) : l'appli montre la forme, ce document dit les règles. Tous les chiffres sont fictifs.

## E0. Coquille

- Navigation en haut (D31) : marque, `Accueil`, `Budget`, `Patrimoine` (un simple point sur `Budget` ou `Patrimoine` si une action de ce domaine est due, D43), puis à droite `Réglages`, une roue dentée nommée pour les lecteurs d'écran. Aucun bouton d'action, aucun titre qui répète l'onglet actif (D33) ; le `h1` reste pour les lecteurs d'écran.
- Zone principale : bandeau « fenêtre plus à jour » si besoin, bandeau « données d'exemple » si `settings.demo`, puis l'écran.
- Éléments illisibles : un bandeau les compte par sorte, avec `Récupérer le fichier brut`, `Restaurer une sauvegarde` et `Retirer` (confirmation). Données illisibles en entier : le bandeau seul, sans écran dessous ni point au menu, avec `Repartir de zéro`.
- Toasts en bas à droite, à gauche quand un panneau ou un tiroir occupe la droite, avec `Annuler` pendant six secondes sur tout classement ou suppression réversible.
- Sous 760 px (D151) : une colonne, un détail qui remplit l'écran (D152), et en bas un menu de 66 px qui change avec le lieu. Il porte les onglets de Budget et de Patrimoine, qui ne sont plus en haut, et les quatre panneaux des Réglages. À sa gauche, hors de l'accueil, `‹ Accueil`. La roue des Réglages est en haut à droite de l'accueil. Le reste de l'écran défile au-dessus du menu.
- Sous 760 px, **le bandeau** (D152), 50 px, en haut de Synthèse, Postes, Opérations et Année : le nom du mois au centre, `2026 · Clos` dessous, ses voisins aux bords. Il remplace le sélecteur `‹ Novembre ›`. Balayer l'écran, ou toucher un voisin, change de mois. Le nom ouvre **la feuille des mois** : une année, douze cases de 58 px, chacune avec son taux d'épargne, `en cours` pour le mois du jour ; d'autres années par les flèches ou en balayant. En Année, une case par année. En Patrimoine, le sélecteur de période est à cette place, et l'écran se balaie de l'une à l'autre, sauf sur la courbe.

Retiré : les dix entrées de navigation en trop, le bouton Thème, le compteur d'opérations à côté de la marque, le bouton Importer de la barre.

## E0. Configuration de première ouverture

**Question.** « Qu'est-ce que je dois faire, et pourquoi ? » Une fois, en voyant l'effet de chaque réglage (D61, D147).

**L'arrivée.** Une carte au centre, l'exemple estompé et inerte derrière ; au téléphone, un volet. `Bienvenue`, une phrase, les étapes numérotées avec ce qu'elles apportent, `Commencer` et `Plus tard`. Avec des données : `L'appli a été refaite`, « Tes données sont toujours là : N opérations, N comptes. Trois étapes pour la régler. » C'est une fenêtre pour les lecteurs d'écran : elle annonce son titre, Tab n'en sort pas. `Commencer` : la carte glisse à sa place, l'exemple s'éclaire.

**À gauche, une feuille** : `Étape 2 sur 4`, une barre par étape, `Finir plus tard` ; un titre qui dit quoi faire, une ligne qui dit pourquoi, un réglage ou deux ; un pied avec un seul bouton principal. **À droite, la vraie appli, dans un cadre**, avec un onglet : `Exemple : ` et ce qu'on y regarde, ou `Avec tes données`. Elle change à chaque réglage. Au téléphone (D161), la feuille est en bas, à la hauteur de son contenu, et l'exemple prend ce qui reste au-dessus, en cartes ; il disparaît sous 520 px de haut, et la phrase qui en parle avec elle.

| Étape | Ce qu'on y règle | À côté, et l'onglet |
|---|---|---|
| **Choisis tes couleurs** | Palette, thème, daltonisme | Une mosaïque de cinq morceaux de l'appli, toujours en chiffres d'exemple (D84) : « l'appli dans tes couleurs » |
| **Ajoute un relevé de ta banque**, navigateur vide seulement | Comment l'exporter, `Choisir un fichier`, `Restaurer une sauvegarde`, `Suivre seulement mon patrimoine`, `Voir d'abord avec un exemple` · `Continuer sans relevé` | L'accueil, le patrimoine effacé : « ce que ton relevé remplira » |
| **Ajoute les logos des enseignes** | Les états de la section des Réglages · `Continuer sans logos` | Budget › Opérations, avec des formes inventées sur l'exemple : « tes dépenses, avec les logos » |
| **Fixe ton objectif d'épargne**, ou `Vérifie` s'il y en a un | L'objectif, en pour cent, au curseur ; `Ton niveau` marque les douze derniers mois. Le matelas de sécurité, « de quoi tenir sans revenu » · `Sans objectif` | L'anneau du mois, le reste s'efface : « ton objectif est le trait de l'anneau » |
| **C'est prêt**, ou `Presque prêt` si rien n'est entré | Ce qui attend sur l'accueil : ses tâches, dans son ordre, puis `Ajoute tes comptes` s'il n'y en a pas. Puis `Tes réglages`, une ligne chacun, qui mène à son étape | L'accueil : « ton accueil, une fois rempli » |

- **`Finir plus tard`** ouvre l'appli, avec le message « La configuration reste dans Réglages. » et `Reprendre`, qui la rouvre à la première étape.
- **La mosaïque** : l'anneau du mois, le calendrier de Classer pour un marchand à trois catégories, le patrimoine et sa courbe, les faits du mois et ses plafonds dépassés, les gains et pertes par mois. Au téléphone, des cartes : à 412 × 915, sans les gains et pertes ni les faits, avec les plafonds dépassés ; à 412 × 780, sans le calendrier non plus ; à 360 × 640, l'anneau et le patrimoine, sans sa courbe à 320 × 568. Style, thème, daltonisme et `Continuer` se voient alors sans défiler. Elle ne se touche pas et n'est pas lue par un lecteur d'écran ; rien de l'exemple n'est gardé.
- **La vignette d'une palette** : trois traits, la marque, le bon et le mauvais (D107). La même dans les Réglages.
- Un réglage touché s'enregistre aussitôt ; un objectif déjà fixé, au relâchement du curseur. Un **premier** objectif attend `Fixer l'objectif` ; `Sans objectif` n'en fixe pas. La valeur affichée est celle qui s'enregistre : un revenu saisi ne change pas la proposition sous les yeux.
- Le revenu n'est demandé que si le mois montré n'en a pas et qu'il ne reste rien à classer : sinon, le salaire est peut-être dans le relevé.
- Un relevé importé mène à l'étape suivante, un compte créé au récapitulatif, l'exemple dans l'appli. **Une sauvegarde restaurée** mène aux Logos si ce navigateur n'en a pas ou en a de vieux, sinon à l'Épargne, remplie par le fichier ; au récapitulatif si le fichier n'a que du patrimoine. Depuis les Réglages, elle ne rouvre pas la configuration. Après `Tout effacer`, la configuration se rouvre à la carte d'accueil, l'étape du relevé comprise (D117) ; après `Effacer l'exemple`, elle reprend où elle s'était arrêtée, si elle n'était pas finie.
- Qui ne suit que son patrimoine n'a ni Logos, ni Épargne : `Une seule étape` s'il a déjà ses comptes.
- Adresse : `#configuration/<étape>`. Retour marche, par le bouton et par le navigateur. L'appli ouverte, un seul Précédent ramène à ce qui était là avant.
- Focus au titre à chaque étape, la première ouverture comprise. Le corps glisse de 28 px dans le sens du parcours ; rien ne bouge au clavier ni en mouvement réduit.
- `Refaire la configuration`, dans Réglages, la rouvre à la première étape, sans la carte et sans la rendre obligatoire.

## E1. Accueil

**Question.** « Qu'est-ce que je dois faire maintenant, et où j'en suis ? »

**La forme** (D34). Un panneau à gauche, le long terme à droite. Aucune phrase, aucun pied de page, ni trophée ni série.

**Premier niveau, quatre blocs.**

1. **À faire**, en tête du panneau. Une tâche par domaine, Budget puis Patrimoine, donc deux au plus, de même poids. Chacune : un grand chiffre, deux lignes courtes, un bouton principal. Pas de case autour. Les remboursements à lier des douze derniers mois (D139) viennent après le revenu et l'objectif, avant les plafonds ; `Plus tard` les laisse tous aux Réglages, avec `À retrouver dans Réglages` et `Annuler` (D141). Une tâche finie ramène ici, sur la suivante. Des opérations comptées deux fois passent devant tout : leur nombre, le montant en trop et le mois, `Vérifier`. La première revue des plafonds passe devant le reste, une seule fois, avec `Plus tard` sous son bouton ; s'il y a des remboursements à lier, elle attend derrière eux. Rien de dû : `Tout est à jour`, avec une coche. Source : `nextActions()` (ARCHITECTURE §7.1).
2. **Le dernier mois complet**, sous un filet : `Novembre 2026 › Clos`, qui mène à Budget › Mois sur ce mois. L'anneau du taux d'épargne avec le mot « épargne » et le trait d'objectif, celui de Budget › Mois. Dessous, une ligne `Épargne 2026` : le taux de l'année jusqu'à la fin de ce mois. Cette ligne est absente quand le mois est janvier. Pas de reste par jour. Dessous, `Plafonds dépassés`, le signe d'alerte, leur nombre et un chevron (D148) : autant que Budget › Postes en montre pour ce mois, où la ligne mène, avec un retour. `Plafond dépassé` au singulier. Absente à zéro, et sans plafond. Entre 1180 px de large et plus et 860 px de haut et moins, l'anneau passe alors de 226 à 190 px : 1280 × 800 ne défile pas.
3. **Patrimoine**, à droite : le total du dernier mois entièrement saisi, le nom de ce mois (jamais une date à venir), son évolution sur douze mois, versements compris, `+14 200 € en 12 mois` (D149), la courbe. Le mois d'il y a un an incomplet : le mois complet d'avant, `en 13 mois` ; moins d'un an : `depuis mars`, le premier mois complet. Mène à Patrimoine › Synthèse. Provisoire (D98) : la date du relevé, le dernier segment en tirets, le point en anneau ; l'écart garde sa couleur (D120). À faire ne réclame le mois qu'à sa clôture : `0/5 comptes validés, pour décembre`, `Valider mes comptes`.
   La courbe se lit mois par mois, ou sur une période, avec la même étiquette que celle de la Synthèse (D136, D146, D149).
4. **Les faits du mois** du bloc 2 (D148) : le fait principal de chaque rubrique de la Synthèse, dans son ordre, quatre au plus. `Voyage` `486 €` ; le commerçant d'un gros achat, `389 €` ; le poste en hausse, `153 € de plus` ; `Revenus` `450 € de plus`, ou le poste en baisse, `77 € de moins`. Une bande chacun, de la même taille, fond `mal` ou `bon` (D150) : 80 px de haut, 96 si `de plus` passe sous le montant, 44 au téléphone. Un à trois logos selon la largeur, l'icône à défaut ; la coche en bas à gauche de celui de la bonne nouvelle, loin du montant. Un clic ouvre le tiroir de la Synthèse ; le fermer rend l'accueil. Ni `Reste à dépenser`, ni `+ N`.
   - **À partir de 760 px** : sous la courbe, `En novembre`, puis une ligne sans cadre. Deux logos au plus entre 760 et 1179 px.
   - **Sous 760 px** : dans la carte du mois, sous l'épargne et les plafonds, une ligne chacun, montants alignés à droite. Le titre n'est lu que par le lecteur d'écran. Deux logos au plus sous 400 px.
   - Un nom prend deux lignes au plus ; il est entier dans le tiroir et pour le lecteur d'écran : `Gros achat, Pixel Comptoir, 389 €`, `Revenus, bonne nouvelle, +450 €`.
   - Aucun fait, ou un premier mois : le bloc est absent, la courbe prend la place.

**Au téléphone** (D153), de haut en bas, sans rien qui défile à 412 × 780 ni à 360 × 740 :

- la date, `Vendredi 18 décembre`, et la roue des Réglages ;
- **les tâches**, 52 px chacune, séparées par un filet : `15`, `remboursements` et `à lier, 757 €`, `Plus tard`, `Lier`. À classer : `opérations`, `à classer, en décembre`, ou `depuis sept.` s'il y a plusieurs mois. Doublons : `en double`, `160 € en trop en novembre`. Le bouton : `Vérifier`, `Classer`, `Importer`, `Indiquer`, `Fixer`, `Lier`, `Revoir`, `Choisir`, `Reprendre`, `Saisir`, `Compléter`, `Valider`. Le premier est plein. Rien de dû : `Tout est à jour`, sur une ligne ;
- **la carte du mois** : `Novembre 2026 ›`, l'anneau (116 px, 104 sous 380 px de large), `Épargne`, `Objectif`, `En 2026`, `Plafonds dépassés`, puis les faits. Une ligne sans valeur est absente. Sans revenu connu : `Revenus` et `Dépenses`, sans anneau ;
- **la carte du patrimoine** : `Patrimoine octobre ›`, le montant, `+8 557 € en 12 mois` (sur deux lignes si le montant est long), la courbe, ses deux dates. Le titre et le montant ouvrent Patrimoine, la courbe se lit. Pendant la lecture, le montant laisse sa place à l'étiquette ; toucher ailleurs la rend.

**La couleur d'un gain ou d'une perte** (D35, D111, D120), sans élément ajouté :

- l'arc d'épargne au-delà du trait d'objectif, en `bien` ; en deçà, il reste en `c`. Seulement si le taux est fiable : le mois est complet, aucun import n'est réclamé pour lui, aucun revenu n'y est compté deux fois, et l'objectif resterait dépassé si tout ce qui reste à classer était une dépense ;
- le taux écrit dans l'anneau, comme son arc : `pos` si l'objectif est passé, `neg` en déficit, à l'encre sinon ;
- l'écart du patrimoine, montant seul, en 28 px : `pos` quand il est positif, `neg` quand il est négatif, relevé provisoire compris. Au téléphone, en 16 px, à droite du total ;
- le dernier mois de la courbe et son point, en `bien` quand le patrimoine monte sur un relevé définitif. À la baisse ou sur un relevé provisoire, ils restent à l'encre.

Objectif manqué ou absent, patrimoine stable ou un seul mois : tout reste neutre.

**Quel mois ?** Le dernier mois **complet** : terminé, porteur d'opérations, et suivi soit d'un import daté d'après sa fin, soit d'une opération d'un mois suivant. À défaut de mois complet, le dernier mois porteur d'opérations, avec `J22/31` s'il est en cours, ou `Incomplet` s'il est terminé. `Clos` ne se dit que d'un mois complet dont aucun relevé n'est réclamé, ici comme dans Budget › Mois. Un mois en cours n'est jamais montré s'il existe un mois complet : son épargne est surestimée tant que les dépenses ne sont pas toutes passées, et l'écart reste grand en fin de mois.

**États.**

- **Vide** (ni opération ni compte), la configuration passée : une seule tâche, `Importer un relevé`, et `Ajouter un compte` à droite. Au téléphone, deux cartes de même hauteur, `Budget` et `Patrimoine`, avec ces deux boutons.
- **Budget seul** ou **patrimoine seul** : le bloc du domaine vide devient un nom et un lien, jamais une tuile vide. Sans compte ni fait du mois, la droite reste presque vide : accepté par l'utilisateur, rien ne la remplit. En patrimoine seul, aucune tâche de budget.
- **Tout à jour** : voir le bloc 1.

## E2. Budget › Mois

En-tête commun à tout Budget : bascule `Mois | Année`, sélecteur de période (`‹ Décembre 2026 ›`, clic sur le nom : grille des douze mois et `Mois en cours`), puis les onglets : trois à l'échelle Mois, deux à l'échelle Année. S'il reste des opérations à classer dans le mois, leur nombre est en pastille sur `Opérations`, dans les trois onglets (« Opérations, 13 à classer » au lecteur d'écran) ; rien à zéro. Passer à `Année` puis revenir à `Mois` rend l'onglet quitté, retenu le temps de la visite seulement ; une case de l'année ou une adresse écrite mène où elle dit. Dans Synthèse du mois, le sélecteur de période est en tête du bilan, avec l'état du mois : `J22/31`, `Clos` ou `À venir`. Un mois à venir n'a pas d'écart à l'habitude. Sans période demandée, Budget › Mois s'ouvre sur le dernier mois portant des opérations (D27). Sources : `v2Picker`, `periodBar`.

### E2.1 Synthèse

**Question.** « Est-ce que j'épargne assez ce mois-ci, qu'est-ce qui dépasse, et quand ? »

Présentation : D32, et D33 pour le haut de l'écran. Aucune phrase, aucun commentaire. Sous 1180 px, une colonne : bilan, cartes, semaines.

**En tête.** Salaire compté deux fois (`incomeOverlaps`) : une ligne fine et `Retirer la saisie`, avec un `Annuler` qui la rend. L'écran tient à 1280 × 800 sans défiler, avec elle.

**Bilan** (à droite, finition du style, D30)

- Anneau : l'épargne tourne à droite en neutre `c`, le déficit à gauche en `al`. Le trait marque l'objectif ; au-delà, l'arc passe en `bien` si le taux est fiable (D35, règle d'E1). Le taux a la couleur de l'arc (D120). L'anneau garde sa place d'un mois à l'autre.
- `Revenus − Dépenses = Épargne` se vérifie à l'œil : l'épargne affichée est la différence des deux montants affichés, à un euro près de la vraie.
- `+409 € vs habitude` : contre `v2Usual`, à la même date si le mois court. Rien sous l'épargne (D94).
- Rien d'autre dessous : aucune opération dans le bilan (D95).
- **Mois en cours : l'épargne estimée** (D97). `Revenus − Dépenses à ce jour − Fixes à venir − Habituelles à venir = Épargne estimée`. L'épargne à ce jour n'est pas affichée. Un montant estimé se reconnaît à ses points de conduite, l'arc de l'anneau à ses traits : la couleur n'est pas seule à le dire. Une ligne à zéro n'est pas affichée.
  - Revenus pas encore arrivés, ou plus bas que d'habitude : `Revenus habituels`, en estimé. `Indiquer` dessous si rien n'est arrivé et si rien n'attend d'être classé ; il mène à Réglages › Revenus.
  - Épargne estimée négative : traits et montant dans l'alerte, l'arc tourne à gauche.
  - Aucun mois passé, aucun revenu, ou plus rien à venir le dernier jour : le bilan ordinaire.
- En cours de mois, jamais « atteint » ni « tenu ». Pas de trophée ici (D24).

**Ce qui a changé** (`monthCauses(key)`, règles exactes en D127) : jusqu'à quatre cartes, une rangée à l'ordinateur, deux par rangée au téléphone. Une carte sans cause est absente.

| Carte | Image | Montant | Dessous | Au clic |
|---|---|---|---|---|
| Voyage | Les logos de ses enseignes, sinon la valise | `486 €` | `3 opérations` | Ses opérations, la plus grosse d'abord |
| Gros achat | Le logo, sinon l'icône de la catégorie | `389 €` | Le commerçant | Son opération |
| Nom du poste en hausse | Les logos de ses enseignes ; sans logo, un carré par achat, pâle jusqu'à l'habitude ; plus de dix, des points ; plus de quarante ou sans nombre, l'icône | `175 € de plus` | `9 fois au lieu de 4` si ce nombre s'éloigne d'au moins 1,3 fois, `6 fois, rare d’habitude` s'il y en a eu moins d'un tous les deux mois, sinon `268 € au lieu de 96 €` | Le tiroir du poste |
| Bonne nouvelle, mois clos | Les logos du poste ou de la plus grosse source de revenu, sinon l'icône | `450 € de plus`, `75 € de moins` | `Revenus`, le poste, ou `Carburant, aucun achat` | La soustraction, ou le tiroir du poste |
| Reste à dépenser, mois en cours, en premier | `13 jours` | `381 €` | `pour épargner 480 €` | La soustraction |

- **Logos** : trois au plus, le plus gros montant d'abord, sans icône entre eux ; un seul est en grand. Dans une liste et en tête d'un voyage, le plus gros seulement.
- `+ N`, en haut à droite, est un bouton à part : il ouvre la liste de toutes les causes de la rubrique, et chaque ligne ouvre la sienne.
- Le sens est dans le signe (alerte ou coche), le mot et la couleur. Reste dépassé : `0 €`, `dépassé de 190 €`, en alerte. Rien à épargner : `pour finir à l’équilibre`. Aucun revenu connu avant ce mois : `sur 2 000 € de revenus`.
- Le tiroir d'un poste ouvert d'une carte dit les deux montants de la carte, `Sans gros achat 270 € au lieu de 100 €`, quand elle laisse de côté un gros achat (d'avant aussi), une charge fixe ou un remboursement rangé dans une autre catégorie. Fermer la liste rend le focus à `+ N`.
- Rien d'inhabituel : une carte basse `Plafonds, 11 sur 11, tenus`, vers Postes ; sans plafond ou un mois incomplet, une ligne.

**Dépassements** (`monthRadar(key).depassements`) : ici, seulement un premier mois ou un mois à venir ; à l'accueil, leur nombre (D148)

- Tous les postes au-dessus de leur plafond, dès que l'écart s'écrit (D101), par écart décroissant ; trois lignes, puis `Tous les plafonds · 5`, vers Postes. Un poste en avance mais sous son plafond n'y est pas. Un poste parle pour ses sous-catégories.
- Aucun plafond : les postes au-dessus de leur habitude, si le mois la dépasse (D28).
- Une seule échelle : le plus gros poste du mois.
- Un dépassement dans l'écart jugé normal (`gapSmall`, D112) : chiffre petit, à l'encre ; la barre reste en `al`. Pareil dans Postes, l'Année, les tiroirs et la revue des plafonds.

**Dépenses ajustables par semaine**, `Semaine | Cumul` ; en cumul, tout compte : `Dépenses cumulées`

- Semaine : `monthWeeks`, hors charges fixes. Un écart plus fin que 1 % de la hauteur n'est pas dessiné. Une barre ouvre le tiroir Semaine.
- Cumul : `v2Cumul` contre `v2Usual`. Le jour nommé est celui du plus grand bond, s'il porte au moins un tiers de l'écart. En cours de mois, un pointillé mène à la fin de mois estimée, celle du bilan (D97).

**Tiroir** (poste ou semaine)

- Un poste : le tiroir d'E2.2.
- Une semaine : total, écart à l'habitude, part des semaines du mois, puis une ligne par commerçant, toutes, de la plus grosse à la plus petite (D123) : logo, nom, `30 nov. · Courses` ou `2 opérations · Courses`, montant de la semaine. Un commerçant dans plusieurs catégories garde une seule ligne, qui les nomme toutes. Un achat et ses remboursements liés comptent pour une opération, au montant net, sans détail (D126) ; avec d'autres achats du même commerçant : `2 achats · Courses`. La plus grosse dépense d'une semaine au-dessus de l'habitude, seule sur sa ligne, a son montant en `neg` et un signe d'alerte.
- `Voir les N opérations` ouvre Opérations sur ces N lignes. Aucun réglage de plafond.

**États**

- **Vide** : « Aucun relevé pour décembre », `Importer le relevé`, et le sélecteur de mois seul à droite.
- **Jeune**, sans plafond ni habitude : « Plus gros postes », barres d'une seule couleur, sans écart.
- **Sans plafond** : les cartes ne changent pas ; rien d'inhabituel, `Choisir mes plafonds` (E4 bis).
- **Sans revenu** : ni anneau ni épargne ; `Indiquer` à la place des revenus.
- **Sans objectif** : pas de trait ; `Fixer un objectif` sous le taux.
- **Premier mois sans dépassement** : le titre devient `✓ Aucun dépassement`, sur une seule ligne, et les semaines prennent la hauteur. La coche (`pos`) attend un mois clos et entièrement classé ; avant, la ligne est la même, sans coche.

**Au téléphone** (D155), de haut en bas, sans défiler dans le cas courant :

- L'anneau, et la soustraction à sa droite : `Revenus`, `Dépenses`, `À venir` si le mois court, `Épargne`.
- Une bande de 58 px par rubrique : logos, nom, une ligne grise (`3 opérations`, `6 fois au lieu de 2`, `et 1 autre gros achat`, `Bonne nouvelle`), le montant, `de plus` ou `de moins`. Aucun fait : `Plafonds 7 sur 11 tenus`, ou `Choisir mes plafonds`.
- `Par semaine`, à la hauteur qui reste. Pas de `Cumul`.

| Détail | Gros chiffre | Dessous | Action |
|---|---|---|---|
| Voyage | Ce qu'il a coûté | Ses opérations | `Voir les N opérations` |
| Gros achat | Ce qu'il a coûté | Le logo, sa catégorie, sa part du mois | `Voir l’opération` |
| Poste | L'écart à l'habitude s'il est un fait du mois, sinon au plafond | Deux barres, commerçants ou calendrier, `Par catégorie` | `Voir les N opérations` |
| Bonne nouvelle | Le revenu de plus | Deux barres, d'où il vient | `Voir les revenus` |
| Reste à dépenser | La marge du mois | D'où elle vient | `Voir les postes` |
| Semaine | L'écart à une semaine habituelle, hors charges fixes | Deux barres, ses commerçants | `Voir les N opérations` |
| Charges fixes | Leur somme | Leur part du mois, une ligne par charge | `N à vérifier`, `⋯` : `Modifier` |

Les autres causes de la même rubrique suivent, sous `Aussi en novembre`.

### E2.2 Postes

**Question.** « Quelle part de mes dépenses est ajustable, et sur quoi agir ? »

Présentation de Postes, d'Opérations et de leurs tiroirs : D36. La route reste `agir`.

Une seule référence : `Habitude` (D26). Sources : `isFixedOp` (charges fixes telles que payées dans le mois), `budgetHabit`, `usualAt`, `merchantsOf`.

- **À gauche (D105)**, trois blocs ; un bloc vide n'est pas montré. Une ligne ouvre le tiroir du poste ou de la sous-catégorie.
  - **Les plafonds où quelque chose est dépensé** : une ligne par plafond, icône du poste, nom de ce qui est plafonné, `774 € / 600 €` où la dépense ressort (D122), puis la barre et l'écart, de part et d'autre du trait `plafond`. À droite, `+174 €` ; à gauche, `−89 €`, ou `reste 89 €` avant la clôture. Les dépassés d'abord, du plus gros au plus petit ; puis les marges, de la plus petite à la plus grande. Un écart de 0 € est un point sur le trait, tenu. Un petit dépassement (D112) : barre rouge plus fine, chiffre petit à l'encre. Mois en cours ou opérations à classer : les marges sont en tirets.
  - La plus longue barre s'arrête au double de la deuxième, ou au dixième des autres plafonds si c'est plus ; une entaille le dit.
  - **`Rien dépensé`** : `0 € / 15 €`, plafond décroissant.
  - **`Postes sans plafond`** : le total, montant décroissant.
  - Un poste sans plafond laisse parler toutes ses sous-catégories plafonnées ; un poste plafonné, seulement celles qui dépassent, et aucune s'il dépasse lui-même. Au téléphone, l'écart est à droite du nom et la barre dessous.
- **Bilan** : sélecteur de mois, Dépenses − Charges fixes = Ajustable, puis les commerçants, hors charges fixes, en barres, chacun avec son logo (D56). La soustraction porte sur les montants affichés, comme dans la Synthèse. « Charges fixes » porte un chevron et ouvre son tiroir. Dessous, « N charges à vérifier », seulement s'il y en a.
- **Aucun plafond** : tous les postes par montant décroissant, en barres fixe et ajustable. **Vide** : le même état que la Synthèse.
- **Reste à classer** : ces opérations ne sont dans aucun poste ; la pastille de l'onglet Opérations suffit.

**Au téléphone** (D156) : la soustraction en une ligne, `charges fixes ›` ouvre son détail, où sont aussi les charges à vérifier ; une ligne par plafond, `774 € / 600 €` à droite du nom, la barre et l'écart dessous, le trait au même endroit sur toutes ; puis `Sans plafond`, `Commerçants`, `Rien dépensé`.

**Tiroirs « Charges fixes » et « À vérifier »** (D87)

- **Charges fixes** : le total du mois, la barre fixe et ajustable, les onglets `Fixes` et `Ajustables` avec leur nombre, puis un interrupteur par commerçant et sous-catégorie, en quatre groupes : « Choisies par toi », « Reviennent régulièrement », « Logement, énergie, assurances, télécom », « Les autres ». Le total bouge aussitôt. Une ligne basculée reste à sa place dans son onglet jusqu'à la fermeture ; à la réouverture, elle est dans « Choisies par toi ».
- **À vérifier** : une charge à la fois, ses douze derniers mois en barres, `Charge fixe` (marqué « proposé ») ou `Ajustable`, `Annuler`, « Reste N ». Fermer garde les réponses données. À la fin, « Tout est vérifié », et la ligne du bilan disparaît.
- Sous les barres, un montant trop large pour sa colonne se tait, sauf le dernier.
- Écriture refusée : l'interrupteur et la question restent comme avant, le message d'échec s'affiche.

**Tiroir d'un poste**, ouvert d'ici, de la Synthèse et de l'accueil

- Le montant, puis `Plafond` et `Habitude`, chacun avec sa référence et son écart. Un plafond dépassé est en `neg`, sauf de peu (D112) ; une marge définitive, en `pos`. L'écart affiché est la différence des deux montants affichés : 774 − 594 donne 180, jamais 181. En cours de mois, l'habitude est celle à la même date.
- La barre : la part du mois, en fixe, ajustable, au-dessus. Dessous, `Fixe 251 €` et `Ajustable 121 €`, ou `100 % fixe`, ou `100 % ajustable`. La fin de mois estimée du poste reste, si le mois court : même calcul que le bilan (D97).
- Une ligne par sous-catégorie, cliquable : fixe ou ajustable, dépensé, écart au plafond, écart à l'habitude (`=` dans la zone neutre). Sans plafond ou sans habitude, la case est vide. Une sous-catégorie mêlée montre les deux teintes.
- Les trois premiers commerçants, puis `Voir les N opérations`.
- Un poste à une seule sous-catégorie n'a pas de liste : il montre directement son calendrier.

**Tiroir d'une sous-catégorie** : même forme, `‹ Retour` vers le poste s'il en vient, le calendrier, les commerçants, `Voir les N opérations`.

**Le calendrier**, dans le tiroir d'une sous-catégorie, à côté de la liste d'Opérations à partir de 1500 px, et sous cette largeur dans son bilan, dès qu'un poste ou une sous-catégorie est choisi

- Dans un tiroir ou un bilan, un seul nombre par case : la date, petite et grise, un jour sans opération ; le montant, gros, sur une case teintée, un jour avec opération. La semaine commence le lundi. Cases identiques, cinq ou six semaines, 300 px de haut au plus dans le panneau.
- Montant net du jour, arrondi à l'euro ; `12 k` à partir de 10 000. Un jour où les remboursements l'emportent : contour en tirets et `+43`, ni vert ni rouge. Un net nul garde sa case, avec `0`.
- Teinte : quatre niveaux du neutre `c`, mêlée à la surface en `oklab`, 14, 29, 48 et 100 % en clair, 20, 31, 50 et 100 % en sombre. Niveau = arrondi supérieur de 4 × (jours dont le montant est inférieur ou égal) ÷ (jours avec dépense), sur les nets arrondis : un rang, jamais un seuil en euros. À montant égal, teinte égale. Un seul jour : niveau 4, sans légende.
- Aujourd'hui : contour `ink`. Jour choisi : plein `ink` et anneau. À venir : pâle, inactif, et `aria-disabled`.
- Un jour avec opération est un bouton. Son nom accessible dit la date, le montant et le nombre d'opérations. Au clic : dans Opérations, la liste se limite à ce jour, un second clic le relâche ; dans un tiroir, il ouvre Opérations sur ce jour.
- **À côté de la liste (D104)** : les jours de ce qui compte dans le mois, sous la même recherche et le même filtre que la liste, le jour choisi mis à part. Chaque case porte sa date et son montant ; un jour sans dépense mais avec une opération porte un point, et se lit « 18 novembre, hors dépenses, 1 opération ». Le pointeur ou le clavier sur un jour cerne sa case, efface les autres lignes et trace un trait devant les siennes ; sur une ligne, il cerne son jour. Si des lignes du jour sont hors de l'écran, une pastille en bas de la liste dit `↓ 2 opérations`. Choisir un jour ramène au début de la liste ; le relâcher rend la position d'avant. Rien au survol sur un écran tactile, le toucher choisit.

### E2.3 Opérations

**Question.** « Qu'est-ce qui est passé sur mon compte, et est-ce bien rangé ? »

Même présentation (D36).

- **À gauche** : la recherche (commerçant, libellé bancaire, montant), puis les filtres avec leur nombre : `Toutes`, `En double`, `À classer`, `Doublons`, `Virements`, `Charges fixes`, `Revenus`. Un filtre vide n'est pas montré. La liste est groupée par jour, du 1er à la fin du mois ; `fixe` suit le commerçant d'une charge fixe ; un montant reçu porte son `+` et la couleur `pos`, une dépense reste à l'encre, un virement interne ou un doublon reste gris ; un revenu porte aussi une icône d'entrée. Une ligne : jour, logo, nom, montant, catégorie, menu `⋯` légendé (D104). Sous 1500 px, la liste fait 860 px au plus, avec un nom de 240 px ; au téléphone, la catégorie est sous le nom et le montant à droite. À partir de 1500 px, le calendrier est au milieu, plus grand à 1600 et à 2200 px.
- **`Lier`** (D125), sur la ligne d'une entrée d'argent classée en dépense, comptée, pas encore liée, qui a un achat à proposer : ouvre l'opération, la liste des achats dépliée. Entre la catégorie et `⋯` ; au téléphone, sous la catégorie. Le menu `⋯` de ces lignes commence par `Lier à un achat`. Marquée « Sans achat » (D139), la ligne n'a plus le bouton ; le menu et l'opération permettent toujours de lier.
- **Bilan, sans sélection** : Débité − À classer = Dépenses, ou `Dépenses` seul s'il ne reste rien à classer ; `Classer ces N opérations` dès qu'il y en a une, quel que soit l'âge du mois (`#classer/2026-04`) ; puis `Revenus`, `monthStats(key).income`, avec sa source, ou une ligne par source, dont `Saisi à la main` ; puis les relevés importés, qui filtrent la liste ; enfin `Importer` et `Ajouter`, en boutons pleins comme `Éditer les comptes`, et `Vider le mois`. **Sur mobile, `Revenus` est au-dessus de la liste, avec la soustraction** ; `Importer` et `Ajouter` viennent juste après, au-dessus de la recherche (D123) ; les relevés et `Vider le mois` sont sous la liste.
- **Bilan, un commerçant choisi** : son nom, la semaine s'il y en a une, son total et ses jours, ceux de la liste. Sur une colonne, les étiquettes et la liste passent avant le calendrier (D123).
- **Avec une sélection** (`Voir les N opérations`) : le poste ou la sous-catégorie, le jour, le relevé sont des étiquettes à croix. Retirer le poste retire le jour. La recherche et les filtres s'appliquent à l'intérieur, leurs nombres aussi. Le bilan devient Charges fixes + Ajustable = le poste, ou son total et `100 % ajustable`, puis le calendrier sous 1500 px. Seul `Ajouter une opération` reste, avec le jour et la sous-catégorie déjà remplis : `Vider le mois` ne peut pas se lire comme « vider la sélection ». `Voir les N opérations` et la liste comptent les mêmes N lignes.
- **`En double`** (D100), ouvert par `Vérifier` depuis l'accueil, où il ramène une fois validé (D141) ; de même depuis la fin de Classer. `Quelle catégorie garder ?`, un sélecteur par ligne, puis `Identiques`, chacun avec son nombre en trop. Une ligne par opération, cochée d'avance. Décochée, elle dit `Deux vrais achats` (`Deux vraies opérations` pour un montant reçu) et montre `2 ×` le montant. Le bilan : les dépenses du mois après retrait, `au lieu de` l'actuel, les revenus s'ils changent, puis `Retirer les 28 en trop`, `Retirer celle en trop`, ou `Garder les deux partout`. Il suit les cases ; sa hauteur est celle de son contenu. Une recherche réduit les lignes, et le bouton ne touche qu'à elles. S'il y en a dans un autre mois, un lien y mène. Après : `28 en trop retirées`, avec `Annuler`, qui remet tout.
- **Remboursement lié** (D115) : la ligne garde son jour et son mois. À la place de la catégorie, l'icône de lien et l'achat, puis `compté en novembre` si le mois diffère ; la ligne est alors grise, car elle ne compte pas ici. L'achat porte `à ta charge 420 €`. Une sélection, un jour choisi ou `Charges fixes` montrent ce qui compte : le remboursement y est avec son achat, à sa vraie date, et le total est celui du tiroir ou de la case. Dans le calendrier, il est au jour de l'achat ; le jour où il est arrivé ne porte rien. Le nombre d'opérations d'un commerçant, dans Postes, est celui de sa liste, remboursements compris. Au téléphone, `compté en nov.` prend la place de l'achat ; toucher la ligne le montre. **Partagé entre plusieurs achats** (D144) : la ligne garde le montant du relevé, avec `5 achats`, puis `compté en novembre` ou `sur 3 mois` ; si une partie compte ici, `dont 98,50 € sur 2 autres mois` et la ligne n'est pas grise. Dans une sélection ou un jour choisi, une ligne par part, à son montant, avec `sur 375,55 €`.
- Un clic sur une ligne ouvre le **tiroir Opération**, modifiable tout de suite : libellé brut, `Débit` ou `Crédit`, montant précédé d’un petit `−` ou `+` selon ce choix, date, commerçant, catégorie, case `Retenir pour ce commerçant`, `Enregistrer`, puis `Ignorer`, `Doublon`, `Supprimer`. `Enregistrer` s'active au premier changement. Pour une opération importée, la date, le montant et le sens se lisent mais ne se modifient pas (D39) : du texte, pas un champ grisé.
- `Ajouter` ouvre le même tiroir, vide. `Vider le mois` passe par la modale de confirmation, qui dit combien d'opérations partent.

**Au téléphone** (D156), de haut en bas :

- `Chercher`, le filtre dans le champ, `+` à côté. Un filtre actif : son bouton est plein, et `Virements, 3 opérations` avec le total passe au-dessus de la liste.
- `3 à classer`, s'il en reste.
- La liste, une carte par jour : logo, commerçant, catégorie, montant au centime. `Lier`, `À classer`, `Doublon` ou le compte du virement à la place de la catégorie.
- Au bas : `Débité − À classer = Dépenses`, les revenus, les anciennes à classer.
- Venu d'un détail : `Restaurants & bars ×` remplace la recherche, et la liste, d'un seul tenant, donne les dates.

| Feuille | Contenu |
|---|---|
| Filtrer | Les filtres avec leur nombre, puis `Relevés`, un par import |
| Ajouter | `Importer un relevé`, `Ajouter une opération`, `Vider le mois` |

Une ligne ouvre l'opération, à lire : montant exact, date, `Catégorie`, `Type`, `Relevé`. Le bouton sombre ouvre la saisie ; `⋯` porte `Modifier`, le lien, `Ignorer` ou `Compter`, `Doublon` ou `Pas un doublon`, `Supprimer`.

**Les opérations en double, au téléphone (D158)** : une tâche, `viewTwin`, sans menu ni mois à balayer. Les dépenses du mois une fois corrigées, en grand, et `au lieu de 3 585 €` ; `Quelle catégorie garder ?`, puis `Identiques` ; une case cochée retire l'exemplaire en trop, décochée dit `Deux vrais achats`. En bas, `Retirer les 3 en trop`. S'il y en a dans un autre mois, une ligne y mène.

## E3. Budget › Année

**Question.** « Où en est mon épargne cette année, quels mois et quels postes ont dépassé ? »

Un seul écran, sans onglets, à l'échelle `Année` de Budget (D44).

- **L'année ouverte** (D130) : celle du dernier mois clos, donc 2026 tant que janvier 2027 n'est pas clos (`yearOpen`). Depuis le mois en cours, `Année` y mène aussi, et `Mois` en revient. L'année qui court n'est au bout des flèches qu'avec une opération. Une adresse qui nomme une année la garde.

- **Mois comptés** : les mois complets (`monthFull`), jusqu'à celui que montre l'accueil (D45). Le suivant est hachuré, `en cours, non compté`. Le panneau dit `8 mois clos`, ou `12 mois`. Un mois sans relevé ne compte pas : sa colonne reste vide et le trait de l'escalier la traverse. Une année arrêtée en avril dit `4 mois`, sans estimé.
- **Épargne, l'escalier** : une marche par mois compté, du cumul précédent au nouveau. Un mois négatif est rose. Chaque marche ouvre Budget › Mois sur ce mois.
  - L'échelle va de la marche la plus basse à la plus haute, zéro compris. L'objectif et l'estimé n'y entrent que si les marches gardent au moins les trois quarts de l'échelle.
  - Un objectif hors cadre s'écrit avec une flèche, son montant et l'écart (`objectif 5 017 € ↑`, `reste 4 720 €`), sans trait. Dans le cadre, c'est un trait pointillé à sa vraie hauteur.
  - La hauteur suit le nombre de mois comptés : 144 px + 14 par mois, 256 au plus. Les mois à venir se resserrent, dans la grille aussi : les colonnes restent alignées.
  - Espace fine dans tous les montants. Aucune étiquette ne touche une marche ou un trait.
- **Objectif de l'année** : l'objectif de taux appliqué aux revenus des mois comptés, plus, si l'année court, les revenus estimés des mois restants. **Estimé** : le total des mois comptés, ramené à douze. Un seul calcul, `yearProjection`.
- **Postes, la grille** : une ligne par poste, dépensé et plafond des mois comptés ; une case par mois. Une seule teinte neutre, dépense ou non. Rose : au-dessus du plafond du mois, montant du dépassement écrit ; un écart qui s'écrirait 0 € laisse la case neutre (D101). Rose soutenu : ce dépassement atteint 8 % de la dépense mensuelle moyenne de l'année (ARCHITECTURE §12), sans légende. Un mois où les remboursements l'emportent écrit son montant (`−120`), sans couleur. À gauche, le dépassement de l'année, seulement s'il existe ; petit et à l'encre s'il tient dans l'écart jugé normal (D112), et jamais de rose soutenu dans ce cas.
  - Un dépassement de 10 000 € ou plus prend une forme courte qui tient dans la case (`+18 k`, `+1,2 M`). L'écart de l'année la prend à partir de 100 000 €.
  - **Une seule ligne par poste, jamais de sous-ligne**, dans la grille et dans la liste étroite. Une case dit ce qui dépasse ce mois-là : le poste s'il dépasse son plafond, sinon la somme de ses sous-catégories qui dépassent le leur. Jamais les deux. L'écart de l'année suit la même règle, sur les plafonds de l'année. Les deux roses se jugent sur ce montant.
  - Sous le nom : `dépensé / plafond` si le poste a un plafond, `Vêtements 533 € / 660 €` si une seule sous-catégorie est dépensée et plafonnée, `dépensé` seul sinon.
  - Le nom accessible de la case et du poste cite les sous-catégories qui dépassent. Dans le tiroir, chacune dit ses mois au-dessus : `mars +50` jusqu'à trois, `8 mois au-dessus` ensuite.
  - **Un plafond par an se compare entier** ; un plafond par mois, aux mois comptés (`yearPost`). Un poste qui a les deux est jugé sur celui de l'année, ses cases sur celui du mois.
  - **Échéance rare** : un poste jugé sur l'année seulement, sans plafond du mois ni prorata. C'est le cas s'il n'a dépensé que dans un ou deux des douze derniers mois, dès six relevés complets sur ces douze mois, ou si une échéance reconnue pèse plus du tiers de son plafond. Une sous-catégorie se juge de même, à part.
  - Un poste ouvre le tiroir Enquête sur ses douze mois et ses premiers commerçants. Une case ouvre Budget › Mois sur ce mois.
  - Un poste sans dépense ni plafond n'a pas de ligne.
- **Bilan, à droite** : l'année et ses flèches, l'anneau du taux d'épargne avec le trait d'objectif, Revenus − Dépenses = Épargne, puis `Dépenses vs <année d'avant>` : les mêmes mois si l'année court, corrigés de l'inflation (D26), et les trois postes qui bougent le plus. Pour comparer à une autre année, les flèches (D46) : 44 px, utilisables au clavier, focus et défilement conservés, arrêtées aux années qui ont des données ; l'année en cours attend sa première opération (D130). Le rang n'apparaît qu'à partir de trois années comparables.
- **Revenu compté deux fois** : le bandeau du Mois et son geste `Retirer la saisie`, avec le nom du mois. Absent s'il n'y en a pas.
- **À classer** : `4 à classer ›` vers `#classer/2026`, absent s'il n'y a rien (D43).
- **Au doigt** : lignes et cases de 44 px de haut au moins, aussi au-dessus de 900 px.
- **Sous 900 px** : le bilan, l'escalier couché (une ligne par mois), puis une ligne par poste avec ses mois dépassés écrits (`juil. +2 211`).

**États** : en cours, close, à venir (plafonds et revenus prévus, sans verdict), vide. Tant que l'année court, aucun « tenu » ni « atteint », et le rang porte « à ce jour ». Une seule année de données, ou une année reprise en septembre : ni rang ni comparaison, et aucun bloc vide. Aucun revenu : `Indiquer` à la place, ni anneau, ni escalier, ni estimé, ni objectif ; la grille reste. Aucun mois compté : le bilan le dit en un mot, sans escalier.

**Retiré** : les trois écrans Année et leurs onglets, un mois type, la saisonnalité, la ventilation à quatre colonnes, la liste des imprévus, le tableau « Mois par mois », les cartes d'évolution, la courbe du cumul.

**Au téléphone** (D156) : l'anneau et la soustraction, avec l'écart à l'année d'avant ; `Épargne par mois`, `estimé 8 374 €` tant que l'année court, une barre par mois, pâle sous l'objectif, rouge sous zéro, qui ouvre la feuille des mois ; puis une ligne par poste, `2 mois au-dessus`, `tenu` ou `sans plafond`. Un poste ouvre son détail : le dépassement, l'année, son plafond et l'année d'avant en trois barres, ses douze mois, ses catégories.

## E4. Tâche — Classer

**Question.** « D'où viennent ces opérations, et où vont-elles ? »

Écran de tâche (D4, D41), sans onglets. Devant le nom : le logo de l'enseigne (D56 ; celui de PayPal ou d'une carte restaurant seulement si c'est le nom affiché, D128), sinon l'icône de la catégorie proposée, sinon l'initiale.

**La file**, à gauche.

- `67 opérations à classer`, la barre de progression, `Terminer plus tard`. Ouverte depuis un mois ou une année, elle nomme la période. Le reliquat (D25) s'ouvre à part, depuis Opérations : `#classer/anciennes`.
- Une ligne par commerçant (`canonOf`), débits et crédits à part : la date de sa dernière opération, le nom, une pastille avec le nombre s'il y en a plusieurs, la catégorie proposée ou `Courses ou Carburant`, le total.
- **Un montant habituel sort du groupe** (D108) : chez un commerçant à plusieurs catégories, les opérations au même montant, à 5 % près, que les deux dernières d'une même catégorie ont leur propre ligne, dans `Habituelles`, avec cette seule catégorie. Deux abonnements chez un opérateur : deux lignes. Le reste du commerçant garde la sienne.
- **Ordre : trois parties**, avec leur nombre d'opérations. Dans chacune, la date d'achat la plus récente du groupe d'abord. Aucune ligne ne bouge pendant qu'on classe.
  1. `Habituelles` : une charge fixe (`isFixedOp`, avec la catégorie proposée), ou un commerçant classé au moins deux fois dans les six mois précédents, toujours dans la même catégorie, ou un montant habituel (D108). Elles se valident une par une, d'un appui. Une seule fois ne suffit pas : la proposition se tromperait plus souvent.
  2. `À réfléchir` : tout le reste, commerçants nouveaux, rares, ou à plusieurs usages sur ces six mois et sans montant habituel.
  3. `Doublons écartés`, s'il y en a.
- Le groupe ouvert montre ses opérations : case, jour de la semaine et date d'achat (`cardDate`), libellé brut, montant. Dix au plus à la fois, puis `puis 2 autres` : rien ne se classe hors de vue.

**Le geste.**

- À l'ouverture, tout ce qui est affiché et à classer est coché. `Toutes` coche et décoche.
- Toucher une catégorie la choisit. Seul le bouton classe, et il dit ce qu'il fait : `Classer 4 en Courses`. Rien de coché : `Coche une opération` ; pas de catégorie : `Choisis une catégorie`, bouton inactif.
- Après un classement partiel, le reste est coché. S'il ne reste qu'une autre catégorie habituelle, elle est proposée ; sinon aucune.
- **Une opération classée garde sa case** : la recocher, choisir, `Basculer 1 en Carburant`. Un mélange l'annonce : `Classer 5 en Carburant, dont 1 déjà classée`.
- `Annuler` défait le dernier geste, cases comprises. `Ignorer 3` et `Plus tard` laissent les lignes dans la file.
- Un virement reconnu demande `Vers quel compte` (`patDestFor`), un par un.

**Le panneau**, à droite : nom, dates, total coché, nom à copier, calendrier, `Même jour`, six catégories (les habituelles du commerçant d'abord), `Autre` avec sa recherche, le bouton. La recherche, la même dans la reprise et les plafonds : le nom qui commence par le texte, celui qui le contient, puis la famille (`santé` donne Pharmacie). `Entrée` choisit le premier de la liste, sans valider.

- **Copier** : le commerçant seul, sans moyen de paiement, date, numéro de carte, ni référence ; la ville et la forme juridique restent. Ce qui sera copié est écrit. Pas de bouton sur un virement envoyé.
- **Calendrier** : les jours du groupe, gris tant qu'ils sont à classer, dans la teinte de leur catégorie ensuite, avec son icône ; un jour à deux catégories est coupé en deux. Toucher un jour coche ses opérations. Un groupe sur deux mois a deux onglets.
- **Teintes** : trois au plus, seulement si le commerçant a plusieurs usages. Courses, Carburant et Restaurants gardent la leur partout. Jamais le rose vif de `al`.
- **`Même jour`**, si un seul jour est coché : les sorties de ce jour, la moins habituelle d'abord. Ni charge fixe (`isFixedOp`, avec la catégorie proposée si l'opération n'est pas classée), ni revenu, virement, doublon ou opération ignorée. Pas de ligne si l'opération est elle-même une charge fixe.
- **`Rembourse quel achat`** (D115), dès qu'une dépense est choisie pour un montant reçu : la catégorie se replie sur une ligne, avec `changer`, et les achats de la même catégorie prennent la place du calendrier. Les douze mois d'avant et le mois d'après (D121), sauf ce qui est déjà tout remboursé. D'abord l'enseigne qui rembourse, puis les montants qui tombent juste (`Tout`, `Le reste`, `La moitié`, `Un tiers`, à 1 % près), puis les plus proches en date, avant ou après ; à écart égal, celui d'avant. Cinq, et `Chercher parmi les 12` au-delà : nom, mois ou montant. Rien n'est choisi d'avance ; sans achat à proposer, rien ne s'affiche et le panneau reste le même.
- **L'achat choisi** montre sa barre : plein, à ta charge ; pâle, déjà remboursé ; en tirets, ce remboursement-ci, pas encore validé. Dessous, `À ta charge`, et ce qui dépasse, `À répartir, sur 52 €` (D144). Le bouton devient `Classer et lier`, et dit l'autre mois s'il change : `93,20 € de moins en novembre`. Le toucher de nouveau l'enlève. `Annuler` défait lien et classement ensemble.
- **Dans la liste et dans Relire**, une opération liée montre l'icône et l'achat. La corriger rouvre ses achats : `Lier`, `Délier`, ou `changer` de catégorie.

**Fin** : `Tout est classé`, ou `1 pour plus tard`. Si une tâche suit, ou si un trophée vient de tomber, une ligne le dit (D24). Bouton `Voir décembre`. Les confettis partent du montant, sinon du titre.

**Combien investir** (D138, `tkInvest`), à gauche, dans cet ordre :

| | Cas | À gauche |
|---|---|---|
| 1 | Un placement plus récent que le mois clos, une autre période, un mois sans revenu connu | L'écran d'avant : tout par catégorie, le non compté d'abord, `Relire`, toucher une ligne la corrige |
| 2 | Des doublons dans les mois comptés | `2 opérations en double`, `40 € en trop en novembre`, `Vérifier` |
| 3 | Des opérations à classer dans ces mois | `2 opérations à classer`, `en novembre, décembre`, `Classer` |
| 4 | Total nul ou négatif | `Rien à investir`, et le mois ou les marches |
| 5 | Un seul mois | `Tu peux investir`, `640 €`, `épargnés en décembre` |
| 6 | Plusieurs mois | Le même montant, et une marche par mois, montant signé et nom ; au-delà de six, `Avant août` puis les cinq derniers |
| 7 | Des remboursements liés à ajouter ou à retirer (D140) | Les marches, même pour un seul mois, et en dernier `Remboursements`, rouge si elle est négative. Six marches en tout, elle comprise |

Dans les cas 2 à 7, le panneau de droite est le bilan : une ligne par catégorie, qui s'ouvre sur ses opérations, une seule à la fois ; ouverte, elle reste en haut pendant le défilement. Corriger une opération ramène à la même catégorie, au même endroit. Dans les cas 2 et 3, `Ensuite` se tait s'il dit la même chose. Au téléphone, les noms de mois sont courts, et les montants aussi au-delà de quatre marches. Quand la place manque, `Remboursements` passe une ligne plus bas, calé à droite.

**Téléphone (D158).** Code : `tkAsk`, `tkEnd`, `taskShell`. Un commerçant par page, qu'on balaie. De haut en bas :

- La croix, `Classer`, `Annuler le dernier geste`. La barre, et `11 à classer ›`, qui ouvre la file en feuille.
- Le logo, le nom, la date, et le bouton aux deux feuilles, qui copie le nom.
- **Un achat** : le montant en grand, puis `Même jour`, quatre au plus, avec leur montant.
- **Plusieurs** : `4 fois, 5 – 17 déc.` et la somme des cochées, puis le calendrier, cases de 44 px. Toucher un jour le coche ou l'enlève. Un jour à plusieurs opérations les montre aussi une par une, dessous. Sur plusieurs mois, on passe de l'un à l'autre, et le bouton ne porte que sur le mois affiché.
- **Argent reçu** dans une catégorie de dépense : la catégorie, puis ses achats en tuiles. `Classer et lier` une fois l'achat touché.
- `Ignorer`, puis six tuiles : cinq catégories et `Autre`. Chaque catégorie d'un commerçant à plusieurs usages garde sa couleur. Un virement montre ses comptes à la place.
- `Classer 4 en Courses`, `Plus tard`. Chercher une catégorie ou un achat prend la place de la page, clavier ouvert compris.
- **La fin** : `Tu peux investir` et ses marches, ou `Tout est classé` ; une ligne par catégorie, qui s'ouvre. `Voir novembre`, `Terminer`.

**Rien à classer** : `Rien à classer`, la date du dernier relevé, `Importer un relevé`. S'il y a un montant ou un encart à montrer (D138), il est au milieu, et `Voir décembre` remplace `Importer un relevé`.

**L'import**, deux étapes.

1. `Dépose ton relevé ici`, `Choisir un fichier`, `Coller du texte`.
2. Nouvelles, déjà importées, illisibles, en nombres ; les jours couverts ; les doublons **probables**, un par un, avec leur case ; les lignes illisibles, avec leur numéro et la raison. `Importer 12 opérations`, puis la file. Une ligne déjà là à l'identique se compte et ne s'ajoute pas (D92) ; un autre doublon écarté est gardé avec son statut de doublon.

**Reprendre un historique** (D88), depuis Réglages › Données. Le fichier se choisit dans la fenêtre d'import, puis l'écran s'ouvre, avec les composants de Classer.

- **À gauche** : le nombre d'opérations nouvelles, les mois couverts, la barre d'avancée. `À vérifier`, puis `Reconnues`, puis `Sans catégorie`. Chaque ligne : la catégorie du fichier, son nombre, ce qu'elle devient, son montant. Toutes se touchent.
- **À vérifier**, dans l'ordre : `Jour ou mois d'abord ?` ; `Lignes « Total »` ; `Aucune dépense` ou `Dépenses en positif ?` ; les catégories inconnues ; `Peut-être déjà importées` ; `Revenus déjà saisis` ; `Mois sans revenu`. Seulement ce qui se pose. `Plus tard` n'existe que pour une catégorie et pour les revenus à remplir : ailleurs, l'appli ne saurait pas y revenir.
- **Jour ou mois d'abord ?** Trois dates du fichier et leurs deux lectures ; combien n'en ont qu'une. Demandé si des dates n'ont de sens que jour d'abord et d'autres que mois d'abord. Sans aucun jour après le 12 : demandé si le fichier n'a ni point-virgule ni virgule décimale, ou si ses lignes ne se suivent dans le temps que mois d'abord. Un tableur français ordinaire ne voit rien.
- **Lignes « Total »** : un libellé qui commence par « Total », « Sous-total » ou « Grand total ». Demandée même avec une catégorie, et écartée au départ. `Total Energies`, `Total Access`, `Total Station` ou `Total Relais` est une station-service : elle s'importe sans question. Les écartées se comptent au récapitulatif et au bilan.
- **Dépenses en positif ?** Hors revenus, plus de montants positifs que de négatifs ; sans une seule catégorie, plus du double. `Comptées en dépenses` montre ce que donnerait la réponse : `Dépenses`, `Revenus`. Une ligne sans catégorie est un revenu si l'utilisateur ou une règle range son enseigne en revenus, ou si son libellé porte le nom d'une catégorie de revenus (`Salaire`, `Bonus`…) : elle garde son sens et reste à classer. Sinon : `Aucun revenu reconnu parmi ces montants.` `Compter 212 en dépenses, et 3 avoirs` retourne les deux ; `Garder les signes`. Un fichier à colonnes Débit et Crédit a déjà répondu.
- **Une catégorie** : ses enseignes, leurs opérations, cinq catégories, `Autre` pour chercher. Une catégorie absente se crée ici, dans un groupe choisi : c'est lui qui dit si l'argent compte. Elle n'existe qu'à l'import, et seulement si elle sert. `Dans l'appli` : où l'appli range cette enseigne, si c'est ailleurs.
- **Une proposition ne se valide jamais seule**, même celle d'une ancienne reprise : elle porte un `?`.
- **Un doublon probable** : les deux opérations, `Écarter` ou `Importer`. Le même montant à quatre jours près suffit, avant ou après, et le nom de l'autre se lit. À plusieurs, un choix pour `Toutes`, puis ligne à ligne ; vingt lignes, puis la suite. Écarté une fois, il ne se redemande pas. Dans l'autre ordre, un relevé après une reprise, les mêmes lignes se cochent dans la fenêtre du relevé, avec `Toutes`.
- **Revenus déjà saisis** : un salaire du fichier, même sans catégorie s'il se reconnaît, dans un mois au revenu tapé. Les deux montants, `Écarter` ou `Importer`.
- **Un mois sans revenu** : salaire, bonus, divers, et la recopie sur les mois vides. Un mois qui a un revenu, dans l'appli ou dans le fichier, n'est pas demandé, même si la ligne reste à classer.
- **Prêt à importer** : lignes lues, déjà importées, illisibles ; les mois ; `Désaccords`, où le fichier l'emporte ; les lignes illisibles, avec leur raison. `Importer 556 opérations`, et `dont 67 à classer`.
- **Le bilan** : à classer, hors calcul, doublons, revenus et lignes « Total » écartés, mois remplis, enseignes retenues : celles de ce fichier, sauf celles que l'appli range ailleurs. `Classer 67 opérations`.
- **Rien ne se perd** : Échap ferme la recherche ou la liste, jamais l'écran ; Retour du navigateur le dit et ne bouge pas ; `Annuler` remonte d'un choix, d'un revenu tapé ou d'un doublon basculé ; `Abandonner` demande, si un choix est fait, et le navigateur aussi avant de recharger. Après une erreur, `Retour` rend la reprise telle quelle.
- **Relu**, le même fichier ajoute zéro opération : `Rien de nouveau`. S'il a le même nom et le même nombre de lignes, `Déjà importé le 24 déc. 2026` se lit à l'ouverture, avant tout choix, et au moment d'importer.
- **Dates** : jour d'abord. Si une date n'a de sens que mois d'abord, et aucune que jour d'abord, tout le fichier se lit mois d'abord. `3 janv. 2024`, `2024/01/03` et une date avec l'heure se lisent aussi.
- **Montants**, dans une reprise et dans un relevé : un nombre simple, avec l'espace, l'apostrophe, le point ou la virgule pour les milliers. `2.100` et `-12,500` ont deux lectures : les autres montants du fichier tranchent, sinon la ligne est illisible. `12€50` et `12+0,50` sont illisibles. Un code de devise (`-12,50 CHF`) est accepté s'il est le même partout ; sinon le fichier est en euros, et les lignes d'une autre devise sont illisibles.
- **Au téléphone** : un choix à la fois ; le nombre, en haut, ouvre la liste.

**Un ZIP** (D143) qui contient un seul CSV se lit comme ce CSV, sous le nom du CSV, dans les trois imports en CSV. L'écran ne change pas.

**Les erreurs** (D42), un seul dessin pour les quatre documents : ce qui ne va pas et où, quoi faire, `Copier le rapport` et un code court. `Lire` déplie le rapport avant copie.

- Codes : `IMP-FIC-VIDE`, `IMP-FIC-FORMAT`, `IMP-FIC-LECTURE` (le navigateur ne peut pas l'ouvrir), `IMP-FIC-ZIP` (aucun CSV dans le ZIP, plusieurs, mot de passe, abîmé, trop gros, navigateur trop ancien), `IMP-COL-…` (`DATE`, `LIBELLE`, `MONTANT`, `COMPTE`, `COMPTES`, ou `ENTETES` s'il en manque plusieurs), `IMP-LIG`, `IMP-SAV-JSON`, `IMP-SAV-VERSION`, `IMP-LOG-…` (le fichier des logos : `JSON`, `FORMAT`, `VIDE`, `PLACE`), `IMP-DOUTE` (résultat faux aux yeux de l'utilisateur, copiable depuis l'étape 2), `IMP-BUG` (plantage).
- Le rapport : code, document, étape, fonction, version de l'appli et du schéma, navigateur, taille, encodage, séparateur, colonnes reconnues et manquantes, comptes par raison, pile d'appels, forme des lignes en cause.
- **Aucune donnée** : ni libellé, ni commerçant, ni montant, ni nom de compte, ni nom de fichier. Les chiffres deviennent `9`, les lettres `A` ou `a`. Un en-tête inconnu est masqué : dans l'import Patrimoine, c'est un nom de compte. Le message d'erreur de `JSON.parse` et les chemins de la pile sont nettoyés.
- Un import se prépare à part et remplace les données à la fin, d'un coup. S'il échoue, rien n'a changé, en mémoire comme dans le stockage.

## E4 bis. Tâche — Plafonds

**Question.** « Combien je m'autorise ? » (D62 à D67, D77, D78, D80, D106). Adresse `#plafonds`, la revue ; `#plafonds/liste` depuis Réglages, la synthèse s'il y a des plafonds. Ouvrir n'écrit rien.

**Ton foyer**, une fois : `Tu vis`, `Enfants`, puis, si tu n'es pas seul, `Ce compte paie-t-il toutes les dépenses du foyer ?`. `Passer` : pas de comparaison. `Terminer plus tard`, comme dans la revue, ne garde aucune réponse.

**La revue, une catégorie à la fois.** De haut en bas :

1. **L'épargne si les plafonds sont tenus** : le taux en grand, puis une barre, aujourd'hui, ce que les plafonds ajoutent, l'objectif en trait. À droite, ce que cette catégorie apporte : `+ 30 € d'épargne par mois`, `, en tout` avec les deux rythmes. Le taux ne prend la couleur du bon qu'une fois l'objectif atteint. Sans revenu connu : `Indiquer mon revenu`, et les euros seuls. Sans objectif : ni trait ni texte.
2. **La catégorie**, son poste, le verdict des ménages comparables, et `‹` `3 sur 9` `›` : sa place, pas ce qui est fait. Un trait par catégorie dit celles qui sont validées. `3 sur 9` ouvre la liste.
3. **Trois choix.** `Par mois` et `Par an`, deux cases indépendantes, chacune avec ses montants et son graphique ; `Sans plafond`, une marque ronde qui éteint les deux et s'allume seule quand il n'en reste aucune. Sous `Sans plafond`, les enseignes.
4. **Le pied** : `Ajouter un plafond`, et `Valider 320 € par mois et 3 100 € par an`. Un rythme coché sans montant : `Valider`, inactif.

- **Coché à l'ouverture** : le ou les rythmes du plafond ; sinon celui de D78, avec le montant recommandé, ou les 12 derniers mois. Rien n'est enregistré avant `Valider`. Une catégorie validée sans plafond rouvre sur `Sans plafond`.
- **Les montants.** Par mois : `Plafond actuel` (ou `Comme aujourd'hui`), `Recommandé`, `Serré` s'il est sous l'actuel et sous le recommandé, `Autre`. Par an : `12 derniers mois`, `Plafond actuel`, `Autre`. Deux montants égaux n'en font qu'un, marqué `recommandé`. Dessous, ce que ça change : `4 mois sur 12 dépassés`, `40 € de moins`, `4 achats de moins par an`, `soit 272 € par mois`. Toucher un montant coche sa case.
- **Un plafond par an inutile** : à douze fois le mois ou plus, la case dit `Inutile`, son graphique est gris ; il n'est ni compté ni enregistré. `Autre` dit jusqu'où il sert : `sous 3 240 €`.
- **Les graphiques.** Par mois, douze barres et la limite. Par an, l'escalier depuis janvier : en clair ce qui était déjà dépensé, en foncé le mois, `reste 167 €` s'il y a la place, l'année d'avant en pointillés, corrigée de l'inflation (D26). Ce qui passe la limite prend la couleur d'alerte. Un rythme non coché reste en gris, sans limite ; au téléphone, il n'a pas de graphique. `Sans plafond` : aucun. Un mois exceptionnel sort de l'échelle, barre coupée.
- **Les enseignes** : logo et montant, ou le nom sur deux lignes au plus. Six au plus ; au-delà cinq, puis `Les 14`, la liste avec les noms entiers. Une enseigne ouvre son tiroir : `48 opérations en Restaurants & bars`, `Déplacer vers` et cinq catégories ou `Autre`, puis les opérations, toutes cochées, celles d'avant les douze mois repliées. `Déplacer 48 vers Courses`, puis `Annuler`. Une catégorie validée dont les dépenses bougent redevient à valider.
- **Valider** passe à la prochaine catégorie pas encore validée ; après la dernière, la synthèse, et la revue est datée. `Terminer plus tard` reprend à la même catégorie ; un montant tapé et pas validé se perd en quittant.
- **Le rythme** (`capOf`, la seule fonction qui le dit). `goals[id] = { m, y }` : `m` seul, ou `y` égal à douze fois `m`, par mois ; `m` à zéro, par an ; les deux montants différents, deux plafonds.
- **Un poste ne limite que ses catégories du même rythme.** Baisser un poste ramène celles qui tenaient sous son ancien montant ; celle qui le dépassait déjà reste. Le message les nomme : `Aussi baissé : Courses 300 €`. Retirer un rythme dit lequel : `900 € par an, sans plafond par mois`. Les deux avec `Annuler`.
- **L'année d'un plafond** : celle du dernier mois complet, avec les mois comptés de Budget › Année (`yearPost`). Tant que janvier n'est pas complet, c'est l'année écoulée, nommée.
- **Rien ne bouge sans un geste** : valider sans rien toucher ne change aucun plafond, reprendre plus tard n'en efface aucun, et un plafond effacé ou ajouté entre-temps rend sa catégorie à valider.
- **Moins de trois mois de dépenses** : `Autre` seul, rien de recommandé ; par an, moins de douze mois complets, de même. Aucune dépense : pas de graphique, `Aucune dépense sur 12 mois`. Aucun mois complet : `Importer un relevé`.
- **Stockage plein** : rien n'est validé, on reste sur place, montants compris.

**La synthèse.**

- **À gauche** : le taux si les plafonds sont tenus, sa barre, une ligne par catégorie avec un ou deux montants, `Ajouter un plafond`. Une ligne ouvre la catégorie seule ; `Valider` ou `Fermer` y ramène, et la revue n'est pas datée pour autant.
- **À droite** : où en est la revue (`Jamais revus`, `4 sur 9 revus`, `Revus il y a 14 mois`), un point en `af` si elle est à faire, et `Revoir mes plafonds`, le seul bouton principal. Interrompue : `Continuer`, et `Recommencer`, qui garde les plafonds. Puis `Souvent dépassés` : douze cases et `7 mois`, ou par an `1 010 € depuis janvier` et `110 € de trop`. Enfin `Ton foyer`.
- Un plafond par an y compte pour un douzième de ce qu'il aurait évité sur douze mois.

**Tailles.** À 1280 × 800 et 1366 × 768, la revue ne défile pas ; les graphiques suivent la hauteur de la fenêtre.

**Téléphone (D159).** Code : `pfTel`, `pfTelHome`, `pfTelGo`, `pfTelEnd`. Le cadre de Classer, une catégorie par page, qu'on balaie. De haut en bas :

- La croix, `Plafonds`, `Annuler le dernier geste`. La barre, et `0 sur 14 ›`, qui ouvre les catégories en feuille. On y ajoute aussi un plafond.
- Collés en haut : le taux d'épargne, ce que ce plafond fait gagner par mois, la barre et l'objectif.
- L'icône, le nom, la moyenne par mois.
- `Par mois` : `10 mois sur 12 dépassés`, douze barres et la limite, puis `Recommandé`, `Actuel`, `Autre` en tuiles, le montant au-dessus. `Par an` s'ouvre de même. `Sans plafond`.
- Trois enseignes, et `Les 6 ›`.
- `Valider 600 € par mois`, `Plus tard`.
- **Le foyer**, la première fois : `Tu vis`, `Enfants`, le compte. `Continuer`, `Passer`.
- **Le bilan** : le taux en grand, une ligne par plafond avec, en rouge, ses mois dépassés, `Ajouter un plafond`, le foyer. `Revoir mes plafonds`.

- `Au-dessus` ou `En dessous des ménages comparables` : écrit seulement quand l'écart est franc ; le détail et la source au tiroir. Le rapport porte sur douze mois, il vaut pour les deux rythmes.
- Focus au titre à chaque catégorie ; `‹` et `›` gardent le leur. À la souris et au doigt, la limite glisse sur les barres en 220 ms, la barre d'épargne en 240 ms, la catégorie suivante arrive de 16 px. Rien au clavier ; en mouvement réduit, un fondu court au plus.

## E4 ter. Tâche — Remboursements à lier

**Question.** « Quel achat m'a été remboursé ? » (D139, D145). Adresse `#lier`, les douze derniers mois, depuis l'accueil ; `#lier/anciens`, ceux d'avant et ceux remis à plus tard (D141), depuis Réglages, sous le titre `Autres à lier`. Une question par remboursement, même du même émetteur : la plus grosse somme d'abord, à montant égal la plus ancienne. En haut, une barre en euros et `14 à lier, 997 €`. Rien n'est écrit avant `Lier` ou `Sans achat`.

**Le remboursement**, à gauche : le nom, la date, le grand chiffre, sa catégorie (la toucher la change, pour lui seul).

- Le grand chiffre est ce qui reste : `+314,40 €` à répartir, puis `66,40 €` à répartir, sur 314,40 €, puis `0 €` en couleur de réussite, avec une coche.
- Dessous, le virement en barre : une part par achat, avec son logo s'il y a la place ; le reste en tirets.
- Puis l'effet par mois et par catégorie : `févr. −248 € −62,60 €`. Le surplus à part, en tirets, au mois du virement.

**Les achats**, à droite, en tuiles : logo, montant, nom, date, et s'il y a lieu la part (`La moitié`, `Un quart`), `à ta charge 144,50 €` une fois coché, `reste 235 €` s'il est déjà remboursé en partie.

- Au départ, la catégorie du remboursement : huit au plus, six au téléphone. Le meilleur achat dont la part tombe juste est dans les trois premiers.
- Dès qu'un achat est coché : ceux de la veille, du jour et du lendemain, toutes catégories, sous leurs dates ; puis `Autres`.
- Quand il ne reste rien, les achats non cochés se grisent et ne se cochent plus.
- `Chercher un achat` : nom, mois ou montant, toutes catégories. Cocher un résultat ferme la recherche.

| Cas | Montre | Bouton |
|---|---|---|
| Sans indice | Les achats, aucun coché | `Choisis l'achat`, éteint, puis `Lier`, `Lier les 5` |
| Un indice (D145) | Les mêmes, l'achat proposé coché ; le toucher l'enlève | `Lier` |
| Aucun achat possible | `Aucun achat`, et la recherche | `Sans achat` |

- Coché d'avance : un seul achat possible, à 1 % près, quinze jours au plus. Fait plus de trois jours après le reçu, il doit tomber au centime. Un achat dont il reste moins que le reçu, au-delà de l'arrondi, ne l'est jamais.
- `Plus tard` remet ce remboursement aux Réglages et passe au suivant (D141). Dans `#lier/anciens`, il passe au suivant sans rien écrire ; après le dernier, l'écran se ferme. `Fermer` ne remet rien.
- `Annuler` défait un geste entier, un à la fois : lien, `Sans achat`, `Plus tard`, catégorie, `Remettre`. Les coches reviennent aussi. Remis depuis `#lier/anciens`, un reçu récent y reste.
- À la souris et au doigt, les tuiles glissent, la part se découpe et le chiffre descend, 280 ms. Rien au clavier ni en mouvement réduit. Un lecteur d'écran entend `Reste 66,40 € à répartir`, puis `Tout est réparti`.

**La fin** : `Tout est lié`, `35 liés`, ou `Rien à lier` ; `3 pour plus tard` s'il en a été remis, et la barre s'arrête d'autant. Confettis seulement si un lien a été fait. `Ce que coûte chaque mois, corrigé` : une barre par mois changé par les liens faits ici, le mois du reçu en plus, celui de l'achat en moins ; douze colonnes au plus, la première dit alors `Avant`. `Sans achat`, toutes périodes, avec `Remettre`. L'autre liste, s'il en reste : `Autres à lier`, ou `12 derniers mois`. `Terminer` ramène d'où l'on vient ; à l'accueil, la tâche suivante attend.

Au téléphone, une question par page (D158), qu'on balaie sans rien écrire, dans le cadre de Classer. L'un sous l'autre : la croix à gauche, `Annuler` à droite une fois un geste fait, trois tuiles par rangée. Le grand chiffre, sa somme et la catégorie restent en haut quand on défile, `Lier` et `Plus tard` en bas. Clavier ouvert, le remboursement tient sur une ligne.

## E5. Patrimoine

Présentation : D47 et D48.

**En-tête.** À gauche la période, à la place de `Mois | Année` : `2026 · 1 an · 3 ans · 5 ans · Tout`. À droite les onglets `Synthèse · Journal · Comptes`. Pas de titre ni de pastille d'état (D33, D43) : un compte à saisir est le point sur Patrimoine et la tâche de l'accueil. Le Journal et Comptes n'ont pas de période.

- Une seule période, mémorisée, partagée par la Synthèse, Marchés et Années. `2026` est l'année du mois affiché. Une période plus longue que l'historique est inactive.
- Le mois affiché est celui de l'accueil, donc le même chiffre (ARCHITECTURE §12).

**Les couleurs (D47).**

| | Où |
|---|---|
| **Dominante** (`c`) : ce qui va | Gains de la courbe, part placée, jauges ; l'icône d'un encart favorable, pleine |
| **Alerte** (`al`, fond `alp`, texte `neg`) | Pertes, `Évolution` négative, matelas sous l'objectif, budget sans épargne |
| **Neutre** | Projection et épargne à placer ; derrière le MSCI World ; tout le reste |
| **Favorable** (`pos`, `bien`) | Les gains en euros ; `Évolution` si elle et les gains sont positifs ; l'arc du matelas au-delà de l'objectif et son `Au-dessus` ; l'avance sur le MSCI World ; le rendement moyen d'Années ; le `%` à côté de ses euros, selon son propre signe (D142). Sur un relevé provisoire, seulement un gain cumulé (D114) |

### E5.1 Synthèse

**Question.** « Combien vaut mon patrimoine, qu'est-ce qui l'a fait bouger, où j'en suis ? »

**À gauche.**

- Le patrimoine net, en grand comme à l'accueil, et sa date. Rien d'autre (D58).
- **Relevé provisoire (D98)** : sa date, `23 déc. 2026`, la plus ancienne si les comptes diffèrent ; le dernier segment en tirets, son aire éclaircie, le point en anneau ; des points jusqu'à `Évolution`. Un mois saisi en partie ne s'affiche pas encore.
- La courbe (`patNetAt`) et, dessous, le patrimoine sans les gains de la période. Entre les deux : les gains en `bien`, les pertes en `al` ; la courbe est à l'encre. L'aplat du dessous s'efface vers le bas ; ni ligne de base, ni bout vert.
- **Une échelle écrite et légère** : deux ou trois repères ronds et leurs filets. L'axe part de zéro quand le plus bas vaut moins de la moitié du plus haut, sinon plus haut, pour qu'une année se lise.
- La légende dit `gains`, `pertes`, ou les deux quand les deux zones existent.
- Aucun montant écrit sur la courbe : l'échelle suffit, et un mois se lit au doigt (D58).
- Un mois se lit au survol, aux flèches du clavier et, au doigt, d'un appui ou en glissant : un trait plein, son nom au pied dans une pastille sombre (la date d'un relevé provisoire) et, contre le point, son montant, puis le gain ou la perte de ce mois : `132 € (0,3 %)`, comme au Journal. Sans le mot, que le signe et la couleur disent ; un lecteur d'écran le dit (D136, D142, D146).
- **Une période** (D149) : appuyer et étirer à la souris, poser deux doigts, ou Maj et les flèches. Le tronçon choisi reste entier, le reste s'efface, un point à chaque bout, `juil. – oct. 2024` au pied (les deux années si elles diffèrent ; la date d'un relevé provisoire). L'étiquette : le gain de la période, `690 € (2,5 %)`, puis `évolution +4 135 €`, en gris. Les mêmes chiffres qu'au Journal pour les mêmes mois. Elle reste après le geste ; un nouvel appui, un clic ailleurs ou Échap l'enlève. Échap revient d'abord au mois, puis efface.

**Le panneau**, celui de Budget › Mois.

- La somme (D49), sans titre : la période se lit dans ses onglets : `Versé`, `Gains` ou `Pertes`, l'écart des comptes hors rendement (leur nom, ou `Autres comptes`), `+ Crédit remboursé` ou `− Nouveau crédit`, `= Évolution`. Une ligne nulle est absente. La somme tombe juste : `Versé` absorbe l'arrondi.
- Les gains portent leur rendement, avant le montant : `Gains ›      4,6 %  1 042 €` (`pcGainRow`, `pgAccountTWR`), à la taille et au bord de `Versé`, et la ligne entière mène à Années (D142). Si les gains et le rendement ont des signes contraires, une ligne le dit : `Rendement hors effet de tes versements` (D118) ; dans tous les autres cas, elle n'existe pas.

**Quatre encarts**, un chiffre et son nom, rien de plus (D58). Un clic ouvre son tiroir.

| Encart | Favorable | Neutre | Alerte | Absent |
|---|---|---|---|---|
| **Épargne placée** (`patSavingsShown`, D132), les mois clos de l'année ouverte | `Tout est placé`, ou `300 €`, `Placés en plus en 2026` | `1 240 €`, `Épargne 2026 à placer` | `Aucune épargne` : le budget n'a rien dégagé | Aucun mois clos, ou aucun revenu |
| **Projection** (`patAssumptions`, `pdProject`) | — | Toujours : `137 000 €`, `Dans 5 ans` | — | Moins de douze mois de valeurs, sauf rendement réglé (D90) |
| **Matelas de sécurité** (`patSafetyMonths`, `patSafetyTarget`) | À l'objectif ou au-dessus : `5,8 mois` | — | Sous l'objectif | Dépenses inconnues |
| **Écart au MSCI World** (placements hors livrets, D59 : `patGap`), sur la période | Devant ou à égalité | Derrière : `−3,6 pts` ; indice absent de la période : `Indice manquant` | Jamais | Un seul mois, ou aucun placement. La fenêtre finit au dernier mois commun (D57), écrit dans le tiroir |

Un encart absent ne laisse pas de trou.

**Téléphone (D157).** Code : `paSynthese`, `paHead`, `paFoot`. De haut en bas, sans défiler : la date et le total ; le gain de la période, en couleur, avec son pourcentage, qui ouvre le détail `Gains` ; la courbe, qui se lit à un doigt et se mesure à deux ; quatre cartes, `À placer`, `Dans 5 ans`, `Matelas`, `Écart au MSCI` ; au pied, la période. Balayer hors de la courbe change de période. Un relevé provisoire souligne la date en pointillé. Avec un seul relevé : ni gain ni période. Les onglets sont dans le menu du bas (D151).

**États.**

- **Vide** : `Ajoute un compte pour commencer`, `Ajouter un compte`. Rien d'autre.
- **Un seul mois** : le chiffre, deux points (`nov.`, puis `déc.`, `à saisir le 31 déc.`). Pas de période ni de somme. Le panneau garde Épargne à placer et Matelas de sécurité.
- **Perte** : zone et légende en alerte, `− Pertes` en `neg`. `Évolution` est en `neg` si elle baisse, à l'encre si elle monte malgré les pertes.
- **Sans budget importé** : ni Épargne à placer, ni Matelas de sécurité ; Projection et Écart restent, s'ils ont de quoi. Avec un seul mois en plus, le panneau n'a plus rien : il disparaît.
- **Budget sans épargne**, **matelas trop court** : l'encart en alerte, à sa place.
- **Dette** : `Crédit remboursé` dans la somme. Sans dette, ou dette soldée, rien.

**Tiroirs (D52, D53).** Ceux de Budget : 440 px, une carte qui remplit l'écran au téléphone (D152), en-tête, grand chiffre et ce à quoi il se compare, un dessin, des lignes. Sur ordinateur le tiroir épouse son contenu. Ce qui est entre crochets porte la couleur du repère. Au téléphone, chacun est réduit à son chiffre, son dessin et ses lignes : pas de choix d'horizon ni d'indice (D157).

| Tiroir | Contenu |
|---|---|
| **Épargne placée** (`placee`) | Le choix de l'année : `Tout`, puis les années qui ont un mois clos, la plus récente d'abord ; la rangée défile quand elle est trop large, et n'existe pas avec une seule année, sauf si « Tout » en dit plus (D129). Il s'ouvre sur l'année ouverte, comme l'encart (D132). Ce qui reste à placer, ou `placés en plus`, ou `Tout est placé` ; la barre placé sur [tout à placer], pleine et coupée d'un repère quand on a placé plus ; `Placée`, avec `janvier 2027 compris` quand un placement du janvier suivant y compte (D133), [`Dégagée`, mois clos] ; dans `Tout`, `Placée en février` tant que janvier n'est pas clos ; les comptes en montants seuls ; la part de l'employeur à part, non comptée. Rien de dégagé : le manque, en rouge. `depuis juillet 2026` si le budget commence en cours d'année (D91) |
| **Projection** (`projection`) | `5 · 10 · 15 · 20 · 25 ans`, pas enregistré ; le montant (le même qu'à l'encart à 5 ans), rendement par an, versement par mois ; le passé puis la courbe, axe depuis zéro à repères ronds, part des gains ; gains, aujourd'hui et versements ; [les paliers] ronds et leur mois. Aucun palier que la courbe n'atteint pas. Par son adresse, avant douze mois : `Il manque 7 mois de valeurs sur les 12 demandés.` |
| **Matelas de sécurité** (`reserve`) | Les mois couverts (`0 mois` à découvert), au-dessus ou manque, un mois de dépenses ; une case par mois, et au-delà de 24 une case en vaut plusieurs (`1 case = 3 mois`), [l'objectif] ; les comptes, négatifs compris. Rien par mois. Sous l'objectif : cases en alerte, sans fond de repère |
| **Marchés** (`marches`) | La période (celle de la Synthèse), l'écart à l'indice choisi, le MSCI World à l'ouverture, les deux courbes cumulées et [l'intervalle], absent si ton rendement est négatif ; la liste, du meilleur au moins bon. Chaque indice est un bouton, à la valeur cerclée ; le choisi porte le trait et la valeur pleine (D102). La fenêtre finit au dernier mois commun (D57). Un indice sans valeur aux bornes s'omet, et `Indices manquants` s'il n'en reste aucun ; troué, il reste dans la liste sans courbe |
| **Gains** (`gains`) | Au téléphone seulement (D157) : le gain de la période et son rendement, `Pertes` s'il est négatif ; `Versé`, `Gains`, compte courant, crédit remboursé, `Évolution` ; `Voir le journal` |
| **Années** (`annees`) | Le rendement annuel moyen ; une barre par année (versé, gains, pertes), sans montant moyen (D103) ; versé, gains, rendement par année, les montants et rendements du Journal, gains et rendement dans la couleur de leur signe. Une année sans rien n'a pas de ligne. Au-delà de huit années, les barres défilent |

### E5.2 Journal

**Question.** « Quels mois ont gagné, lesquels ont perdu ? »

- `Gains et pertes par mois`, une ligne par année, la plus récente en haut, douze cases et le total. Le total est en `pos` ou en `neg`, sans vert si un mois de l'année est provisoire. Bascule `% | €`, en % à l'ouverture, sur la ligne du titre ; le choix tient le temps de la session (D54).
- **Quatre intensités de gain, quatre de perte (D51)** : 14, 29, 48 et 100 % de `bien` ou de `al` (20, 31, 50 et 100 % en sombre), comme le calendrier de Budget. En clair, les plus forts sont en `pos` et en `neg`, pour que son texte se lise. Le signe est écrit dans chaque case. Un mois sans mesure est une case vide. Un mois provisoire (D98) est un contour en tirets, en alerte pour une perte ; le panneau porte la date du relevé, des points jusqu'à `Évolution`, et aucun vert.
- Une case choisie a un contour à l'encre. Un clic prend un mois ou une année ; glisser, `Ctrl` ou `Maj` en cumule plusieurs, comme aujourd'hui (`jnSet`, `jnSpan`). Sous la grille : `Clique une année, ou glisse pour cumuler plusieurs mois`, absent au téléphone.
- **Panneau** (D54) : la période et ses flèches ; en tête, `Rendement` (il ouvre Années, D52) et `Gains` ou `Pertes` côte à côte, à la même taille, en `pos` quand ils sont positifs, en `neg` quand ils sont négatifs, et dessous la ligne du paradoxe (D49) ; la somme en plus petit, sans répéter les gains (`Versé`, comptes hors rendement, crédit, `Évolution`, à l'encre), écrite par `pgSum` comme à la Synthèse ; puis `Gains et pertes par compte`, rendement et montant sur la ligne de chaque compte, dans la couleur de leur signe (D142), et sa barre (D55), qui suit toujours le % : piste grise de même longueur, trait au début de période, bout en `--pg-bien` au-delà ou en `--pg-al` en deçà. Sans mois mesuré : `pas de mesure`, sans barre. Un compte ouvre sa fiche. Un compte hors rendement écrit ce qui y a été versé, sans barre. Un compte sans mouvement ni mesure n'a pas de ligne.
- Partent : le titre du mois (`Mois difficile`), le bouton récap (D12), les pastilles de compte.
- **Téléphone (D154)** : `Journal`, titre pour lecteur d'écran seulement, puis les cases, qui prennent tout l'écran. Les années en colonnes (`’26` au-delà de neuf), les mois en lignes. Quatre intensités, 17, 36, 62 et 100 % de `bien` ou de `al`.
  - **Rien de choisi** : rien d'autre à l'écran. À la première visite, la dernière case bat et porte `Touche un mois`, jusqu'au premier toucher.
  - **Un choix** : les cases choisies ont un contour à l'encre, les autres s'effacent à 42 %. Le panneau monte, la grille se resserre. Pendant un glissement, la grille ne bouge pas ; un panneau déjà ouvert suit le doigt.
  - **Panneau court** : `‹`, `Mai 2026` ou `Nov. 2025 – févr. 2026` et `4 mois` ou `2023` et `11 mois` (les mois saisis), `›`, la croix ; le rendement en grand, les euros à côté. Provisoire : `provisoire, au 18 oct.`, ou `11 mois, dont 1 provisoire`. Mois disjoints, venus de l'ordinateur : `3 mois`, `mars 2025 → févr. 2026`. Fond vert pour un gain, rouge pour une perte, neutre pour un gain provisoire ou sans mesure.
  - **Tiré**, ou les chiffres touchés : une ligne par compte du rendement, puis `Versé`, le compte hors rendement, le crédit, `Évolution` (des points jusqu'au montant s'il est provisoire). Une ligne à zéro est absente, sauf `Versé`. Les comptes ne s'ouvrent pas. La grille monte pour garder les cases choisies visibles ; une année entière la resserre.
  - **Gestes** : balayer le panneau ou ses flèches, le voisin (le mois, l'année, ou la même durée un mois plus loin) ; le tirer vers le bas, court puis fermé ; la croix, `Échap` et le retour enlèvent tout. Rien ne part des 24 px des bords ; un second doigt annule le glissement.
- **États** : vide, comme la Synthèse ; un seul mois, « Le journal s'ouvre au deuxième mois saisi » et le bouton existant.

### E5.3 Comptes

**Question.** « De quoi est fait mon patrimoine ? » (D68). Code : `viewPgComptes`, sous `.cpt`.

- **À gauche, la liste** : nom, `Performance`, valeur, du plus gros au plus petit. La performance est le gain et sa part du versé (D118), ensemble et en couleur : `−1 495 € (−11,2 %)` (D142). Elle a la largeur et la place de la liste d'`Éditer les comptes`, centrée à gauche du panneau (D137) ; sous 1180 px, la performance passe sous la valeur, à droite, sans son nom. Un compte hors rendement n'a que sa valeur. Les couleurs restent sur un relevé provisoire : ce sont des cumuls (D114). Puis `Crédits`, seulement s'il y en a, et `Archivés`, repliés. Un compte ou un crédit s'ajoute dans `Éditer les comptes` (D109).
- **À droite, le panneau** : la saisie du mois (`3/5`, sa barre, `Éditer les comptes` ; quand tout y est, `Clôturer novembre` en bouton plein et `Éditer les comptes` dessous ; une fois clôturé, `Éditer les comptes` seul ; `0/5 comptes validés` pour un relevé provisoire après la clôture, dont la date remplace le mois, D98), la somme `Versé ± Gains ou Pertes + Compte courant = Valeur`, où `Versé` est net : entré moins sorti (D135), avec la performance avant les gains, `4,8 %  813 €`, sur ce versé net. Avec un seul compte, ou un versé net à zéro ou moins, `Versé` est brut et `Retiré` a sa ligne, comme dans la fiche, puis `Si tu retires tout` : impôt estimé, crédits, net. Un bloc sans rien à dire n'existe pas.
- **Au téléphone (D157)** : la date, la saisie du mois si elle attend (`3/5`, un bouton), puis les comptes et les crédits. Une ligne : l'icône du type, le nom, le montant ; dessous, le pourcentage et les euros, chacun dans sa colonne. Au bout, `Ajouter un compte`, et `Éditer les comptes` quand rien n'attend. Ni somme, ni `Si tu retires tout`. Code : `paComptes`, `paAccount`.
- **Le détail d'un compte, au téléphone** (`drAcc`) : la valeur, le gain, la courbe, `Versé`, `Retiré`, `Rendement en 2026`, l'impôt estimé, les trois derniers versements, `Historique`. Fond vert en gain, rouge en perte, neutre sinon ou si l'apport manque. Au pied, `Valider novembre` (ou `Saisir`, `Corriger`, `Indiquer l'apport de départ`) et la croix ; le reste derrière `⋯`. D'un crédit (`paCredit`) : le reste dû, `Emprunté`, `Remboursé`, le taux, la fin, ta part ; `Fermer` seul.
- Sans compte : `Ajouter un compte` et `Importer un historique (CSV)`, rien d'autre.
- Un montant ne vient que d'une fonction : `cpStat` et `cpTotals` assemblent `patAccountValue`, `patInvested`, `cpOnPaid`, `patTWR`, `patTax`, `patNetAt`. « Versé » absorbe l'arrondi (D49).

### E5.4 Fiche d'un compte

Dans le panneau. Au téléphone, seulement l'historique des mois, en plein écran : le reste est dans le détail du compte (D157). Adresse `#patrimoine/compte/<id>`. Code : `cpFiche`.

- Le nom, `Gérer` (le menu de Saisir, E6), fermer. La courbe de la Synthèse, le versé dessous. La somme, avec la performance de la liste avant les gains (D142) ; `Retiré` s'il y en a ; `Rendement par an` au-delà de douze mois, et sous lui une ligne s'il contredit le gain (D118), l'impôt estimé et le net s'il y en a un. Elle va jusqu'à la dernière valeur du compte ; `Valeur en novembre` si ce mois attend d'autres comptes (D93). Une valeur provisoire suit la Synthèse : tirets, anneau, date sous la courbe et dans la ligne du mois (D98). Pas de rendement personnel (D71).
- `Mois | Mouvements`, douze mois à la fois. **Un mois cliqué s'ouvre sur place** avec les deux champs de Saisir (D70). `Annuler`, `Valider`, et `Effacer ce mois`, avec un `Annuler` de six secondes. Aucun autre mois ne change, sauf l'apport de départ, qui suit la première valeur et se dit (D89). Quitter la fiche jette ce qui n'est pas validé. `Mouvements` les liste tous, même après la dernière valeur, sur un compte archivé ou jamais valorisé. Un mois sans valeur qui porte un mouvement se corrige avec la valeur vide : seul le mouvement s'écrit.
- Si l'apport de départ n'est pas connu, ni les gains ni l'impôt ne s'affichent ou ne se comptent ; `Indiquer l'apport de départ` ouvre le premier mois.
- Fermer, `Échap` ou Retour rendent la liste où elle était. D'un compte à l'autre, l'historique du navigateur ne s'allonge pas.
- Le tiroir des réglages : nom, type, ouverture, impôt, `Compter dans le rendement`, `Versé par ton employeur`. Archiver et supprimer sont dans `Gérer` (D109) ; ils ne restent dans le tiroir que si le navigateur n'a pas de menu natif. L'ouverture devinée porte `déduit`. Celui d'un crédit : nom, `Suivi` calculé ou saisi, emprunté, taux, début, fin, part. Calculé, il montre taux, début et fin ; saisi, `Mois` (le mois affiché, au plus le mois en cours) et `Reste dû` pour ce mois. Vider le montant efface ce mois. Sous 100 %, le montant dit `avant quote-part`. Hors du mois en cours, `reste à rembourser` dit son mois.

## E6. Tâche — Saisir

**Question.** « Comment mettre mes comptes à jour en deux minutes ? » (D69). Plein écran, adresse `#saisir/2026-11`. Code : `viewSaisie`, sous `.cps`.

- En tête : `‹ Novembre 2026 ›`, `Terminer plus tard` (`Fermer` sur un mois clôturé).
- **Une liste, un compte ouvert à la fois** : `Valeur au 30 novembre`, avec le rappel du mois d'avant qui se reprend d'un clic, et `Versement`, facultatif, `Versé` ou `Retiré`, prérempli si la banque l'a vu (D73). La première valeur d'un compte est proposée comme versée en entier : le champ s'appelle alors `Déjà versé en tout`, sauf si un mois d'avant porte déjà un versement (il ne montre que le complément) ou si `Retiré` est choisi. Le gain se calcule en direct. `Valider` ou `Entrée` ouvre le compte suivant.
- **`Gérer`, sur le compte ouvert (D109)** : `Réglages`, `Archiver` (`garde l'historique`) ou `Rouvrir`, puis, séparé, `Supprimer` (`efface l'historique`), avec sa confirmation. Flèches, `Échap` et clic ailleurs comme le menu d'une opération ; le focus revient sur `Gérer`.
- **Archiver** remplace les champs du compte : `Valeur` à 0, figée, et `Argent retiré`, rempli avec la valeur et les retraits du mois. `Annuler` (ou `Échap`) ou `Archiver`, puis un message avec `Annuler`, qui rend tout. Un compte à 0 s'archive d'un clic. Une valeur plus récente que le mois affiché ouvre son mois.
- **En bas de la liste** : `+ Ajouter un compte` (le tiroir de E5.3, compte ou crédit ; le compte créé s'ouvre dans la liste), puis `Archivés`, repliés, chacun avec ses dates et `Gérer`. Un compte archivé ce mois-ci reste une ligne du mois.
- **Rien n'est écrit sans `Valider`, `Entrée`, `Archiver` ou `Clôturer`.** Ce qui est tapé et pas validé reste en mémoire, marqué `à valider`, `à corriger`, `à confirmer` ou `valeur manquante`, jusqu'au rechargement. `Clôturer` enregistre ce qui est lisible et ouvre ce qui ne l'est pas. Lancé depuis Comptes, il ouvre toute frappe en attente au lieu de l'enregistrer ; `Terminé` aussi.
- **Avant la clôture du mois (D98)** : le champ s'appelle `Valeur au 23 décembre`, le jour même. La coche d'une valeur provisoire est cerclée de pointillé. Tout saisi : `À valider dès le 31 déc., 14 h 05` et `Voir ma synthèse`, sans `Clôturer`.
- **Après** : `0/5 comptes validés`. Le premier compte à valider est ouvert, son montant rempli ; chaque ligne non validée porte sa date. `Valider` passe au suivant ; à `5/5`, `Clôturer décembre`.
- Un montant douteux se redemande : `1,2,3` et `1.234` ne sont pas devinés. Une valeur identique au centime au mois d'avant change le bouton en `Confirmer`, sauf sur un livret, un compte courant ou un bien.
- À droite : l'avancement, la somme du mois.
- **Le bilan (D12)**, une fois, à la clôture : le net, `Record` s'il y a lieu, la somme du mois, le palier passé, le taux d'épargne si le mois du budget est clos. Confettis à la souris ou au doigt, en cas de record. La clôture se retient dans `patClosed` (D74).

**Téléphone (D159).** Code : `cpTel`, `drCpList`. Le cadre de Classer, un compte par page, qu'on balaie. De haut en bas :

- La croix, le mois. La barre, et `1/5 ›`, qui ouvre la feuille : `‹ Novembre 2026 ›`, les comptes, `Ajouter un compte`, `Archivés`.
- L'icône, le nom, le type, et `⋯` : `Réglages`, `Archiver`, `Supprimer`.
- La valeur en grand, le curseur dedans, et celle du mois d'avant, qui se reprend d'un appui. `Versé` ou `Retiré`, et le montant. Le gain. La courbe, qui laisse la place au clavier.
- `Valider`, `Plus tard`. Valider passe au compte suivant sans fermer le clavier.
- **Le mois** : le total, la somme du mois, les comptes. `Clôturer novembre`, puis `Voir ma synthèse` et `Terminer`.

## E7. Trophées

La page existante, sans nouveauté et en retrait (D24). On y vient par la ligne `Trophées` de Réglages, et par la fin d'une tâche quand un trophée vient de tomber. Lien `‹ Réglages`, celui du retour (D124).

- Deux onglets, `Budget` et `Jalons` : les jalons du patrimoine deviennent un onglet. L'ancienne adresse y mène.
- Le détail d'un badge s'ouvre au clic et au clavier, plus au survol seul.
- Un jalon qui parle de gains ne compte que les comptes dont l'argent versé est connu en entier.
- Au téléphone, trois badges par ligne, et des textes de 12 px au moins.

## E8. Réglages

Une page, trois panneaux (D76, D77). Un réglage s'enregistre dès qu'il change.

1. **Budget** : `Objectif d'épargne` et la valeur proposée · `Revenus` (total de l'année ; ouvre le tiroir) · `Plafonds` : sous le nom, où en est la revue (`Jamais revus`, `4 sur 9 revus`, `Revus il y a 14 mois`), avec un point en `af` si elle est à faire ; un bouton `Revoir`, `Continuer` ou `Choisir` mène à la synthèse, plein seulement si c'est à faire · `Sous-catégories` (leur nombre ; ouvre le tiroir) · `Écart jugé normal` · `Remboursements à lier` (D139, D141) : le nombre des plus anciens et de ceux remis à plus tard, sinon `3 sans achat`, absent s'il n'y en a aucun · `Doublons à l'import` (jours et %), chacun avec un `?` qui l'explique par un exemple · `Inflation par an` · `Trophées` · `Refaire la configuration` (absent pendant l'exemple).
2. **Patrimoine** : `Rendement par an`, `Versement par mois`, `Objectif de patrimoine`, avec `déduit` tant que la valeur vient de l'historique, au même mois que le tiroir Projection · `Matelas de sécurité`, en mois.
3. **Données** : `Sauvegarde` et `Tout sauvegarder` · `Exporter une partie` · `Restaurer une sauvegarde` · `Reprendre un historique` · `Place utilisée` · `Effacer des données`, en dernier.
4. **Affichage** : les cinq palettes avec leur aperçu · thème · `Daltonisme`, montré par un gain et une perte · `Réduire les animations` · `Logos des enseignes`.

- **Au téléphone (D160)** : le titre `Réglages`, puis les lignes du panneau en cartes, un nom et sa valeur. Un nombre ouvre une feuille : le champ en grand, ce qu'il change pendant la frappe, `Enregistrer`. Les doublons ont deux lignes, `écart de date` et `écart de montant`. `Charges fixes` et `Charges à vérifier` y sont aussi. Les palettes tiennent sur une ligne. `Exporter une partie` est une feuille ; créer une sous-catégorie, un nom et un groupe à toucher ; `Retirer les logos`, derrière `⋯`. Revenus ouvre sur le total de l'année, un mois sur son total. Code : `rgTel`, `RG_NB`.
- **Tiroir Revenus** : l'année, les douze mois. À gauche ce que dit le relevé, puis salaire, bonus, divers saisis. Un mois compté deux fois porte l'alerte et `Retirer la saisie`, qui s'annule ; la ligne `Revenus` de la page la porte aussi. `Recopier janvier` ne remplit que les mois sans relevé ni saisie, dit lesquels, et s'annule. Au téléphone : une liste, un mois s'ouvre.
- **Bornes** : objectif d'épargne, de 0 à 100 % ; écart jugé normal et écart de montant des doublons, de 0,1 à 50 % ; écart de date des doublons, de 1 à 27 jours, moins qu'un prélèvement mensuel ; inflation, de −10 à 50 %. Hors bornes, l'ancienne valeur reste et un message donne les bornes. Un champ vidé revient à la valeur d'origine.
- **Tiroir Sous-catégories** : créer, et changer de groupe celles qu'on a créées. Sans nom : `Nom manquant` sous le champ.
- **Logos des enseignes** : la ligne dit `Aucun`, leur nombre et une coche avec `à jour`, ou l'alerte `Mise à jour disponible` avec `Mettre à jour`. Son tiroir porte la version, la marche à suivre, `Choisir un fichier` (toujours là, même à jour) et `Retirer` ; à jour, une coche suit la version. **Un import réussi**, une fois le fichier écrit dans le navigateur, ferme le tiroir, remet le focus sur la ligne et dit `1 364 enseignes, à jour.`, ou `1 364 enseignes. Mise à jour disponible.` Refusé, le tiroir reste, avec l'erreur. Dans la configuration, l'étape reste ouverte.
- **Alerte** : la couleur d'alerte du style, avec son signe et son mot. Plus d'ocre.
- **Effacer** : la fenêtre commune (D38). Effacer le Budget ou le Patrimoine seul garde l'affichage, et ce qui appartient à l'autre. `Tout effacer` rouvre la configuration (D117) ; les logos restent.

## E9. Tiroirs et modales

| Élément | Ouvert depuis | Contenu | Règles |
|---|---|---|---|
| Tiroir Enquête | Dérives du mois, de l'année, « À surveiller » de l'accueil | Écart, décomposition, opérations en cause | Aucun bouton de réglage |
| Tiroir Semaine | Barre du graphique par semaine | Dépenses de la tranche, par commerçant (D123) | Une ligne d'une seule opération : le tiroir Opération remplace le contenu, avec `‹ Retour`. De plusieurs : Opérations, sur ce commerçant et cette semaine |
| Tiroir d'une carte (D127) | Les cartes de la Synthèse du mois | Voyage, gros achat, revenus, reste à dépenser ; par `+ N`, toutes les causes d'une rubrique | Rien à saisir. La somme des lignes est le montant de la carte. Une cause qui n'existe plus rend la main au contenu d'avant |
| Tiroirs du Patrimoine | Les quatre encarts de la Synthèse, le rendement de la somme (Synthèse et Journal), les anciennes adresses | E5.1 | Rien à saisir ; un tiroir sans donnée ne s'ouvre pas |
| Tiroir Opération | Liste des opérations, tiroirs Enquête et Semaine | Modification, ajout | `‹ Retour` vers le tiroir d'origine, s'il y en a un. Toute modification appelle `saveDB()` et `reindex()` |
| Lien d'un remboursement (D115, D119) | Dans le tiroir Opération d'un remboursement ou d'un achat | `Rembourse` : `Choisir l'achat` ouvre la liste de Classer sur place, qui se replie sur l'achat choisi. Du côté de l'achat : la barre, `À ta charge`, chaque remboursement, et `Lier un remboursement` ou `Modifier les remboursements`, une liste à cocher | `Enregistrer` écrit le lien avec le reste et dit l'autre mois s'il change ; rien avant. `Délier` devient `Rétablir` ; enregistré, il offre `Annuler`. La liste suit la catégorie du tiroir. Fermer sans enregistrer demande, comme pour un autre champ. Dans le tiroir Semaine, l'achat et ses remboursements font une seule ligne, au montant net (D126). **Partagé** (D144) : `Rembourse` montre chaque achat et ce qu'il reçoit (`52,50 € sur 240 €` s'il n'est pas couvert), avec `Délier` ; ce qui dépasse, `À répartir, sur 52 €`, même pour un seul achat. Un achat tout remboursé éteint les autres cases de sa liste. Du côté de l'achat, chaque remboursement pour sa part, `sur 420 €`. Ajouter un achat à un partage se fait dans Remboursements à lier |
| Tiroir Réglages d'un compte | Comptes, fiche, tâche Saisir | Nom, classe, fiscalité | Source : `pcSettings` |
| Modale Import | Opérations, mois vide, accueil, Réglages › Données | 1. Fichier 2. Vérifier (E4) ; un historique ouvre son écran (D88). Au téléphone, tout l'écran (D160) : `CSV`, `ZIP`, `Dernier relevé`, `Coller` et `Choisir un fichier` au pied ; puis le nombre de nouvelles, leurs dates, les trois premières, les doublons probables, les déjà importées, les illisibles | Se termine sur la tâche Classer s'il y a à classer, sinon sur Budget › Mois ; pendant la configuration, sur l'étape suivante |
| Tiroir Ajouter | Comptes, Synthèse et Journal vides, accueil, Jalons, configuration | Compte, crédit, import d'un historique | Source : `drAjout` (D96). Pendant la configuration, un ajout mène à l'étape suivante ; fermer ramène à la même. Une sous-catégorie se crée dans le tiroir de Réglages, ou dans la reprise d'historique |
| Modale Confirmation | Toute destruction, et tout geste qui touche beaucoup d'éléments d'un coup | Ce qui part en chiffres, ce qui reste, irréversible ou non | `openConfirm`, seul modèle de l'appli (D38), règles ci-dessous |

Dans le tiroir d'un poste (Mois et Année), la valeur du plafond, de l'habitude ou de l'année d'avant porte la couleur du repère (D53) ; en Année, le trait du plafond est en encre (D82), avec un aplat pâle dessous.

**Le retour (D124).** Un tiroir qui mène à un autre écran y laisse `‹ S1 · 1–7 novembre` : le titre du tiroir, sinon le nom de l'écran. À l'ordinateur, en tête de la ligne `Mois | Année` ; au téléphone, en haut de l'écran, 44 px, le nom coupé s'il est trop long, sauf s'il mène à l'accueil : le menu le fait déjà (D151). Dans la fiche d'un compte ouverte depuis le Journal, il remplace la flèche au téléphone, dans l'en-tête qui reste en haut.

Communs : un conteneur hors de `#app` (ARCHITECTURE §10.2) ; 440 px sur ordinateur ; sous 760 px, une carte à 10 px des bords, chiffre de 66 px (58 sous 380 px, 52 au-delà de sept caractères), fond rouge, vert ou neutre, l'action et la croix au pied, ou `Fermer` seul, les autres gestes derrière `⋯` (D152) ; `Échap` et le clic à côté ferment tout ; le focus est piégé puis rendu ; ouverture et fermeture en 200 ms, en fondu si `prefers-reduced-motion`. Au téléphone, tirer vers le bas ferme aussi.

**Fenêtre de confirmation (D38).** Un titre qui nomme le geste et sa cible. Dessous, `Irréversible` en `neg`, `Annulable pendant 6 s`, ou `Modifiable ensuite` (objectifs suggérés). Le bouton d'action ignore les appuis pendant 500 ms, sans paraître désactivé. `Effacer des données` s'ouvre au même dessin : une ligne par portée (Budget, Patrimoine, Tout) avec ses chiffres et un chevron, `vide` et inactive sans rien à effacer, puis `Annuler`. Puis les chiffres, chacun avec son mot : un ou deux en grand, sur une ligne chacun ; à partir de trois, en colonnes. Puis, sous un filet, `Gardés` ou `Avec`. Une ligne à zéro n'est pas montrée, le singulier est juste. `Annuler` est à gauche et reçoit le focus ; l'action est à droite, sur fond `alp` et texte `neg` si elle détruit, en `ink` sinon. Pas de croix ; `Échap` et le clic à côté annulent. Centrée sur ordinateur, 440 px au plus ; en bas d'écran sous 760 px, d'où elle monte ; au clavier, rien ne s'anime. Effacer des données offre `Exporter une sauvegarde`, sans fermer la fenêtre.

Dans le tiroir Opération, une saisie pas encore enregistrée retient `Échap`, le clic à côté, la croix, `‹ Retour`, Précédent, Ignorer, Doublon et Supprimer : un message le dit et offre « Abandonner ».
