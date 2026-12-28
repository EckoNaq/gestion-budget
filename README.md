# Budget & Patrimoine

Application web de budget et de patrimoine personnels, dans un seul fichier. Sans compte, sans serveur, sans installation. Tes données restent dans ton navigateur.

## Utilisation

**Ouvrir.** Sur le site, ou d’un double-clic sur `index.html` (garde `indices.js` à côté). Chaque navigateur et chaque adresse a ses propres données : on passe de l’un à l’autre avec une sauvegarde.

**La première fois**, une carte annonce les étapes : les couleurs, le relevé de ta banque, les logos et l’objectif d’épargne. Chacune dit quoi faire et pourquoi. Tout se change ensuite dans les Réglages. Des données d’exemple permettent d’essayer d’abord.

**Chaque mois**, l’accueil dit quoi faire :

1. **Importer** le relevé de ta banque, en CSV ou dans le ZIP qui le contient. Les opérations déjà là sont reconnues, les doublons probables te sont montrés.
2. **Classer** les opérations nouvelles. L’appli propose une catégorie, tu valides.
3. **Saisir** la valeur de tes comptes.

**Les écrans**

- **Accueil** : ce qu’il y a à faire, le dernier mois complet, le patrimoine, les faits du mois.
- **Budget › Mois** : `Synthèse` (l’épargne, ce qui dépasse et quand), `Postes` (ce qui est fixe, ce qui est ajustable), `Opérations`.
- **Budget › Année** : l’épargne mois après mois, et la grille des postes.
- **Patrimoine** : `Synthèse` (la courbe, versé et gains, l’épargne à placer, la projection, la réserve, l’écart au MSCI World), `Journal` (chaque mois), `Comptes` (comptes et crédits).
- **Réglages** : Budget, Patrimoine, Données, Affichage. Les plafonds, les revenus, les sous-catégories et les trophées s’ouvrent de là.

**L’épargne estimée.** Pour le mois en cours, Budget › Mois compte ce qui restera à la fin du mois : revenus, moins les dépenses faites, les charges fixes à venir et tes dépenses habituelles des jours qui restent. En pointillé, c’est une estimation.

**Le relevé provisoire.** Tu peux saisir tes comptes avant la fin du mois pour voir la tendance. Le relevé reste en pointillé, avec sa date, jusqu’à la clôture de la bourse le dernier jour ouvert du mois ; l’accueil te demande alors de le valider.

**Sauvegarder.** Réglages › Données › `Tout sauvegarder` télécharge un fichier. Fais-le après chaque import : effacer les données du navigateur efface tout. `Restaurer une sauvegarde` montre ce que contient le fichier avant de remplacer. `Exporter une partie` sort le budget ou le patrimoine seul. `Reprendre un historique` lit un ancien tableau de dépenses.

**Les logos des enseignes** sont facultatifs. Réglages › Affichage : choisis le fichier `logos.json` une fois, le navigateur le garde. Il n’est ni dans ce dépôt, ni dans une sauvegarde.

## Structure

- `index.html` : toute l’application. Les styles, puis le script : données, calculs, écrans, gestes
- `indices.js` : les cours mensuels des indices de marché
- `scripts/fetch-indices.mjs` et `.github/workflows/indices.yml` : la mise à jour de `indices.js`, le 1er et le 3 de chaque mois
- `scripts/serie-indices.mjs` et `scripts/check-indices.mjs` : les règles de ces séries, et leur contrôle
- `scripts/check.mjs` : `node scripts/check.mjs` rend chaque écran sur des données fictives et les contrôle
- `docs/refonte/ARCHITECTURE.md` : les décisions et les règles de calcul, fait foi ; `docs/refonte/ECRANS.md` : chaque écran
- `PRODUCT.md` et `DESIGN.md` : le produit et le système visuel
- `CLAUDE.md` : les règles que tout agent suit dans ce dépôt
- `TODO.md` : ce qui reste à faire

## Journal des modifications

### 2026-12-28 — ce qui a changé dans le mois, une carte par sous-catégorie

Les quatre rubriques de la Synthèse du mois (voyage, gros achat, poste en hausse, bonne nouvelle) laissent la place à des cartes couchées, six au plus (D162).

- **Une carte dit ce que la sous-catégorie a coûté, et ce qu'elle coûte d'habitude.** Avant, un voyage ou un gros achat sortait de sa catégorie, et deux chiffres différents parlaient du même poste.
- **L'habitude d'une carte laisse de côté le mois le plus fort** des six d'avant : une grosse dépense passée ne cache plus une hausse. Le bilan et `vs habitude` ne changent pas.
- **Rouge** : une hausse d'au moins 4 % des dépenses habituelles. **Vert** : des revenus nettement plus hauts, et les baisses, dans un bon mois seulement, c'est-à-dire encore bon une fois ajouté ce qui reste à classer. **Neutre** : une charge qui tombe une fois par an, et les hausses d'un bon mois.
- **Un loyer plus bas n'est pas un effort** : une baisse ne compte que sur les dépenses ajustables.
- **Rien n'est annoncé en plus** : plus de `+ N`. Le but n'est pas d'afficher tout le mois.
- **Le détail** ouvert d'une carte dit ses deux montants et leur écart.
- **L'accueil** montre les premières cartes, au même montant. Le signe est à côté du montant, plus jamais sur un logo.
- **Un nom de catégorie écrit par la banque à la place du commerçant** n'est plus pris pour un nom : le libellé le donne, dans toute l'appli. Un seul mot, `Santé`, reste affiché : tu as pu le taper. Les opérations enregistrées et les règles ne changent pas.
- **L'exemple des couleurs**, à la première connexion, montre le dernier mois qui a des cartes : l'exemple n'en a pas toujours le mois d'avant.
- **Vérifié** : `check.mjs` aux quatre dates, chaque seuil des deux côtés, sur données fictives ; `check-indices.mjs`. Au navigateur, sans fenêtre : douze mois comparés à une simulation faite à part, mêmes montants à l'euro ; sept tailles, de 360 × 740 à 1440 × 900, sans rien qui dépasse ; sous 1180 px, où la page défilait déjà, 30 px de plus au pire ; clair et sombre, contrastes au-dessus de 4,5 ; clic, toucher, Échap et retour du focus
- **Pas vérifié** : un vrai téléphone, Safari, Firefox, un lecteur d'écran.

### 2026-12-28 — la refonte prête à être mise en ligne

L'appli est refaite de bout en bout, à l'ordinateur et au téléphone. Les entrées qui suivent disent chaque décision.

- **Tes données restent là.** Même stockage, même version de schéma. Fais une sauvegarde avant d'ouvrir la nouvelle version : l'ancienne, rouverte après, effacerait les remboursements liés à plusieurs achats.
- **Un seul commit** dans `main`. L'appli d'avant reste dans la branche `old`.
- **Un exemple du journal est changé** : les montants d'un exemple de remboursement, pour des montants inventés.
- **Vérifié** : `check.mjs` aux quatre dates et `check-indices.mjs` ; l'ordinateur identique à avant les écrans pour téléphone, sur 81 vues à 768, 1280 et 1440 px ; les tâches et les écrans du téléphone au toucher simulé ; les gestes, essayés sur un téléphone Android.
- **Pas vérifié** : iPhone, Safari, Firefox, un lecteur d'écran, un vrai ZIP de banque.

### 2026-12-27 — au téléphone, Postes, Opérations, Année et une opération

Un lot des écrans pour téléphone (D156). Rien ne change à 760 px et plus.

- **Postes** : une ligne par plafond, l'écart à gauche ou à droite d'un trait. Le trait est au même endroit partout, donc les écarts se comparent d'un coup d'œil.
- **Opérations** commence par la recherche et la liste. Avant, il fallait passer un écran entier de totaux et de boutons pour lire une ligne.
- **Rien n'a quitté l'appli** : à classer est au-dessus de la liste ; le débité, les revenus et les anciennes à classer sont en bas ; les relevés sont dans le filtre ; importer, ajouter et vider sont derrière `+` ; les gestes d'une ligne sont dans son détail.
- **Une opération se lit d'abord**, avec un seul bouton, celui qui lui sert. La saisie s'ouvre par-dessus et garde ses règles.
- **Ajouter** propose tes cinq commerçants les plus fréquents.
- **Année** : l'épargne de chaque mois et une ligne par poste. L'escalier reste à l'ordinateur.
- **Synthèse du mois** : dans les bandes, la place des logos est celle de la bande qui en montre le plus. Un seul logo était suivi d'un grand vide.
- Aucun calcul nouveau.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780 : filtrer, chercher, ajouter, lier, changer de catégorie, abandonner, marquer un doublon, ouvrir un mois depuis l'année, et chaque retour. Clair et sombre, contrastes au-dessus de 4,5, montants multipliés par cent, noms longs. L'ordinateur : 81 vues à 768, 1280 et 1440 px et 5 385 contenus d'écrans et de tiroirs, identiques. Quinze défauts posés exprès dans le code, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, donc le choix de catégorie du système, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, Plafonds et Saisir

- **Le même cadre que Classer** (D159) : une catégorie ou un compte par page, qu'on balaie sans rien écrire, deux boutons au plus sous le pouce.
- **Plafonds** : l'épargne reste en haut pendant qu'on choisit. Le graphe d'abord, puis les montants en tuiles. Une validation s'annule d'une flèche.
- **Saisir** : la valeur est le grand chiffre, le curseur y est déjà, et valider passe au compte suivant sans fermer le clavier. La liste des comptes, les mois et les archivés sont dans une feuille.
- **Rien ne change dans les calculs** : ni la recommandation, ni les gains, ni la clôture.
- **Choix à juger** : à Saisir, pas de flèche pour annuler, on rouvre le compte. Le foyer garde ses trois réponses, là où la maquette en montrait deux. L'évolution du mois n'est dite qu'une fois.
- **Tourner le téléphone** redessine Plafonds, qui ne le faisait pas ; ce qui était tapé reste.
- **Vérifié** : données fictives, à 360 × 740 et 412 × 780, clair et sombre, clavier simulé à 420 px de haut, longs noms et gros montants ; les gestes rejoués au doigt dans Edge. À 760, 768, 1280 et 1440 px, mêmes captures qu'avant ; un bouton caché, qui ne servait qu'au téléphone, a quitté la page.
- **Contrôles** : passés aux quatre dates, Synthèse du mois comprise ; le code cassé exprès neuf fois, chaque fois signalé. Un des neuf ne l'était pas au premier passage, le contrôle a été complété.
- **Pas vérifié** : un vrai téléphone, le vrai clavier, un lecteur d'écran.

### 2026-12-27 — au téléphone, Lier, Classer et les doublons

- **Un seul cadre pour les tâches** (D158) : plein écran, sans menu, la croix, le titre, l'annulation, ce qui reste, et deux boutons au plus sous le pouce.
- **Une question par page.** On balaie pour voir la précédente ou la suivante, sans rien écrire, et ce qui était coché y est encore. Une question réglée part à gauche.
- **Classer** montre un grand montant, ou un calendrier dont on coche les jours. Les catégories sont six tuiles. La file s'ouvre en feuille. Ce qui se classe est le mois affiché, et rien d'autre : le lot de sept, sans rapport avec le calendrier, disparaît.
- **Les doublons** étaient un filtre d'Opérations. C'est maintenant une tâche, et la croix ramène d'où l'on vient. Le retour du téléphone fait de même : ouverts par le filtre, il les ferme et laisse sur Opérations.
- **Rien ne change dans les règles** : ce qui est proposé, lié ou retiré l'est comme avant. Rien n'est classé sans un appui.
- **Choix à juger** : `Ignorer` n'était pas dans la maquette, il est resté, en gris au-dessus des tuiles. Le bouton aux deux feuilles copie le nom, il ne marque pas un doublon.
- **Vérifié** : données fictives, à 360 × 740 et 412 × 780, clair et sombre, clavier simulé à 420 px de haut ; les gestes rejoués au doigt dans Edge ; les contrôles aux quatre dates, et le code cassé exprès douze fois, chaque fois signalé. À 760, 768, 1280 et 1440 px, balisage et captures identiques à avant.
- **Pas vérifié** : un vrai téléphone, le vrai clavier, un lecteur d'écran.

### 2026-12-27 — au téléphone, la première connexion

Un lot des écrans pour téléphone (D161). La mise en page seulement : les étapes, leur ordre et leurs mots n'ont pas changé. Rien ne change à 760 px et plus.

- **La feuille** ne prend que la place qu'il lui faut, en bas : les réglages et le bouton sont sous le pouce. Avant, un vide les séparait.
- **L'exemple** prend le reste, et ressemble à l'appli du téléphone : la carte du mois, l'anneau seul pour l'objectif, six opérations pour les logos au lieu de deux.
- **À 360 × 740**, les étapes tiennent sans défiler ; `C'est prêt` défile de quelques pixels.
- Tourner le téléphone pendant une étape redessine l'exemple, sans toucher au curseur ni au champ.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780 : le parcours entier, avec et sans données, `Plus tard` et `Finir plus tard` à chaque étape, le retour, l'import et la suite, le curseur au doigt, le revenu saisi avec un écran réduit à 430 px de haut ; à l'œil, de 320 × 568 à 430 × 1100, en clair et en sombre. L'ordinateur, à 768, 1280 et 1440 px, clair et sombre : balisage et image identiques. Sept sabotages, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, son clavier, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, les Réglages et l'import

Un lot des écrans pour téléphone (D160). Rien ne change à 760 px et plus.

- **Réglages** : une ligne, un nom et sa valeur. Un nombre s'ouvre en bas de l'écran, avec ce qu'il change écrit pendant la frappe : l'objectif d'épargne en euros par mois, l'inflation en pouvoir d'achat, le rendement en patrimoine dans cinq ans.
- **Rien n'a disparu**, et les charges fixes s'ouvrent aussi d'ici. Le `?` des doublons et de l'écart jugé normal laisse la place à cette ligne, qui dit la même chose.
- **Importer** remplit l'écran : le fichier, puis le nombre de nouvelles opérations, leurs dates et les premières. Les boutons restent sous le pouce, et au-dessus du clavier quand on colle.
- **Restaurer** montre le fichier et ce qui est ici, l'un sous l'autre.
- **Pas repris de la maquette** : le résumé après l'import. L'import ne classe rien seul, il aurait affiché zéro. Il mène à Classer, comme avant.
- **Corrigé au passage** : la barre du mois donnait sa hauteur aux valeurs des Réglages, qui n'étaient plus alignées.
- **Repris d'aujourd'hui**, faute de dessin : `Reprendre un historique` et le détail d'un trophée.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 320, 360 et 412 px de large : chaque nombre enregistré, refusé, vidé, proposé et déduit ; le clavier, par un écran réduit à 420 px de haut ; le message qui ne couvre ni la croix ni les boutons ; le passage de 759 à 760 dans les deux sens, une feuille ou un import ouverts. En clair et en sombre, à l'œil, avec et sans données. Le contraste dans les cinq palettes, en daltonien aussi : 4,9 au moins. L'ordinateur, à 768, 1280 et 1440 px, clair et sombre : balisage et image identiques. Vingt-quatre sabotages, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, son clavier et son sélecteur de fichiers, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, la Synthèse du mois et ses détails

Un lot des écrans pour téléphone (D155). Rien ne change à 760 px et plus.

- **La Synthèse tient dans l'écran** : l'anneau et sa soustraction, une bande par fait du mois, les semaines dans la hauteur qui reste. Les bandes ont toutes la même taille et le même sens qu'à l'accueil : rouge ou vert, avec `de plus` ou `de moins` écrit.
- **Un détail, un très gros chiffre** : ce qui sort de l'habitude, puis deux barres qui disent d'où il vient, puis peu de lignes. Avant, le total venait en premier et l'écart était à chercher.
- **Le calendrier d'un poste** se touche : un jour montre ses opérations, le retoucher l'enlève. Un défilement parti d'une case n'en choisit pas.
- **Le bouton d'action est sombre et plein** dans tous les détails du téléphone. Il était blanc sur les fonds rouge et vert.
- **Parti du téléphone** : la vue `Cumul`. Elle reste à l'ordinateur. Fixe ou ajustable, pour une charge, est derrière `⋯`.
- **Corrigé** : à l'accueil juste ouvert, ou sur une adresse ouverte directement, le retour du téléphone quittait l'appli au lieu de fermer le détail (D152). Il ferme le détail, puis il quitte, en une fois.
- Aucun calcul nouveau.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780, chaque bande, chaque détail et son retour. Clair et sombre, contrastes au-dessus de 4,5 : le fond vert du thème sombre a été adouci pour cela. L'ordinateur : 81 vues à 768, 1280 et 1440 px et 2 932 contenus de tiroirs, identiques. Le retour au premier rang : détail, feuille, `⋯`, détail dans un détail, confirmation, rechargement, avec une page vide avant l'appli. Quinze défauts posés exprès dans le code, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, donc le bouton Retour d'Android lui-même, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, le patrimoine et les comptes

Un lot des écrans pour téléphone (D157). Rien ne change à 760 px et plus.

- **La Synthèse** tient dans l'écran : le total, le gain de la période, la courbe, quatre cartes, et la période au pied, sous le pouce. Toucher le gain dit d'où il vient, puis mène au Journal.
- **Comptes** : le montant, le pourcentage et les euros, alignés d'une ligne à l'autre. La date en pointillé dit un relevé provisoire.
- **Un compte s'ouvre en détail** : vert en gain, rouge en perte. Ses mois sont derrière `Historique`, ses réglages derrière `⋯`.
- **Ajouter un compte** : le type se touche, `Ajouter` est au pied.
- **Retiré du téléphone**, gardé à l'ordinateur : la somme des comptes et `Si tu retires tout`, les autres indices, l'horizon et les paliers de la projection, `Années`.
- Un repère de l'échelle que la courbe traverse n'est pas dessiné : il ne se lisait pas.
- Aucun calcul nouveau : chaque chiffre vient de la fonction de l'ordinateur. `Rendement par an` y laisse la place au rendement de l'année, celui du Journal.
- **Pas dessiné par la maquette**, donc repris d'aujourd'hui : l'historique d'un compte, les réglages et la saisie d'un crédit.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780 : chaque geste et son bouton, les bords, la courbe, le passage de 759 à 760 dans les deux sens. En clair et en sombre, à l'œil : aucun compte, un seul, un seul relevé, archivé, crédit seul, négatif, nom très long, sept chiffres, provisoire. Le contraste du texte dans les cinq palettes, en daltonien aussi : 4,5 au moins. L'ordinateur, à 768, 1280 et 1440 px, clair et sombre : balisage et image identiques. Vingt sabotages, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, les mois se balaient, un détail remplit l'écran

Le deuxième lot des écrans pour téléphone (D152). Rien ne change à 760 px et plus.

- **Balayer** change de mois dans Synthèse, Postes et Opérations, d'année dans Année, de période dans Patrimoine. La page suit le doigt, reprend sa vitesse, résiste au bout, et se rattrape en vol. La courbe garde son geste, les bords aussi : Android y fait Retour.
- **Sans geste** : le bandeau du haut nomme le mois et ses voisins. Le nom ouvre la feuille des mois, chacun avec son taux d'épargne.
- **Un détail remplit l'écran**, s'ouvre depuis la carte touchée et y retourne. Deux boutons au plus, au pied : l'action et la croix. Ignorer, Doublon et Supprimer sont derrière `⋯`. Le fond dit si c'est bien ou pas : rouge, vert ou neutre. Tirer vers le bas ferme.
- Aucun calcul nouveau : les pages et les détails sont ceux de l'ordinateur, dessinés par les mêmes fonctions.
- **Corrigé du lot d'avant** : le filet à droite de `‹ Accueil` se posait au bord de l'écran, qu'il élargissait de 6 px.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780 : chaque geste et son bouton, une page attrapée en vol, cinq balayages en une seconde, un défilement lancé juste après, les bords, le second doigt, le mouvement réduit, le téléphone tourné. Clair et sombre à l'œil, contrastes du détail mesurés au-dessus de 4,5. L'ordinateur : 27 écrans et tiroirs à 768, 1280 et 1440 px, image et balisage identiques. Vingt-cinq sabotages, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, donc le toucher lui-même, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, le Journal n'est que des cases

Un lot des écrans pour téléphone (D154). Rien ne change à 760 px et plus.

- **Au repos**, les années en colonnes, les mois en lignes, rouge ou vert, et rien d'autre. Un tiret dit la perte sans la couleur.
- **Choisir** : un mois, puis un autre pour étendre ; glisser ; ou toucher l'année. Un panneau monte avec la période, le rendement et les euros. Tiré, il donne les comptes et ce qui fait l'évolution. Mêmes chiffres que l'ordinateur, par les mêmes fonctions.
- **Le retour** enlève la sélection, le suivant quitte l'écran. La sélection est dans l'adresse : un rechargement ou un autre écran ne la perd pas.
- **Rien ne se redessine** pendant qu'on choisit : la case touchée reste sous le doigt, le panneau s'attrape en route.
- **Deux règles d'intensité** : au téléphone, un mois démesuré prend seul la couleur pleine ; l'ordinateur garde ses quatre quarts. Un même mois peut donc être plus foncé sur l'un que sur l'autre.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780, en clair et en sombre : chaque geste, un second doigt, les bords, l'élan, la pile, un rechargement, un lien direct, le passage de 759 à 760 dans les deux sens. Le panneau face à celui de l'ordinateur sur 323 sélections, avec un trou : aucun écart. Ouvert et fermé en pleine course : aucun saut. Le contraste des tirets dans les cinq palettes, en daltonien aussi : 3,5 au moins. L'ordinateur, à 768, 1280 et 1440 px : balisage et image identiques. Huit sabotages, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone (donc le geste Retour d'Android et la vitesse de l'élan), Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, l'accueil sur un écran

Le troisième lot des écrans pour téléphone (D153). Rien ne change à 760 px et plus.

- **Rien ne défile** à 412 × 780 ni à 360 × 740, menu compris, même avec deux tâches et quatre faits. La courbe prend la hauteur qui reste. Exceptions : à 360 × 740 avec le bandeau des données d'exemple et tout au maximum, 35 px défilent ; l'avertissement « Cette fenêtre n'est plus à jour » fait défiler aussi.
- **Les tâches** tiennent en deux lignes compactes : un chiffre, deux lignes, un bouton d'un mot. Seul le premier est plein.
- **La carte du mois** : l'anneau à gauche, `Épargne`, `Objectif`, `En 2026` et `Plafonds dépassés` à droite, puis les faits en bandes rouges ou vertes, toutes de 44 px (D150). L'épargne en euros est nouvelle ici : c'est celle de la Synthèse, par la même fonction.
- **La carte du patrimoine** : pendant la lecture de la courbe, le grand montant s'efface et prête sa place à l'étiquette. Le geste, à un doigt ou à deux, n'a pas changé.
- **Rien encore** : deux cartes, `Budget` et `Patrimoine`, chacune son bouton.
- **Réparé** : depuis le menu du bas (D151), les étapes Relevé, Logos, Objectif et la fin de la première connexion n'affichaient plus que l'exemple au téléphone ; la feuille des réglages sortait de l'écran.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780 : vingt-quatre états (calme, vide, un seul domaine, à jour, noms très longs, sept chiffres, déficit, mois en cours, incomplet), en clair à 360, en clair et en sombre à 412 ; un doigt et deux doigts sur la courbe ; chaque carte, ligne et bouton touché ; six étapes de la première connexion ; le mouvement réduit ; le passage de 759 à 760 px dans les deux sens. L'ordinateur : 48 vues à 760, 768, 1280 et 1440 px, image et balisage identiques. Neuf pannes mises exprès dans le code : les contrôles les signalent toutes.
- **Pas vérifié** : un vrai téléphone, Safari, un lecteur d'écran.

### 2026-12-27 — au téléphone, un menu en bas qui change avec le lieu

Le premier lot des écrans pour téléphone (D151). Rien ne change à 760 px et plus.

- **Le menu du bas** porte les onglets du haut, qui disparaissent : `Synthèse`, `Postes`, `Opérations`, `Année` dans Budget ; `Synthèse`, `Journal`, `Comptes` dans Patrimoine ; les quatre panneaux dans Réglages, un à la fois. `‹ Accueil` est toujours à gauche.
- **La roue des Réglages** est en haut à droite de l'accueil, et nulle part ailleurs.
- **Le retour du téléphone** recule d'un écran, jamais de dix : changer de mois n'ajoute plus de pas, et un écran n'est jamais deux fois sur le chemin. De l'accueil, il quitte l'appli. Seule la suite d'un détail ajoute toujours un pas : le retour doit rouvrir ce détail.
- **Le point violet** mène à la tâche : Budget, puis Opérations ; Patrimoine, puis Comptes.
- L'écran est un cadre : il défile au-dessus du menu. Son défilement est rendu au retour.
- **Vérifié** : au navigateur, sans fenêtre, toucher simulé, à 360 × 740 et 412 × 780, en clair et en sombre : chaque lien du menu, la pile, un rechargement au milieu, des liens directs, une tâche, un détail et sa suite. L'inventaire de tout ce qui se touche, avant et après : seuls les onglets ont disparu, un lien du menu remplace chacun. L'ordinateur : 27 écrans et tiroirs à 768, 1280 et 1440 px, image et balisage identiques. Treize sabotages, tous signalés par `check.mjs`.
- **Pas vérifié** : un vrai téléphone, Safari, un lecteur d'écran.

### 2026-12-27 — l'accueil : les faits du mois en bandes

« J'ai l'impression que c'est un bonus » : un poste en hausse s'écrivait `+315 €`, à l'encre. De deux rendus, les bandes, « de même taille chacune » (D150).

- **Une bande par fait**, rouge pâle ou vert pâle, aux couleurs des cartes de la Synthèse. L'écart s'écrit `315 € de plus` ou `77 € de moins` : le sens se lit aussi sans la couleur.
- **Toutes de la même taille**, avec un, deux, trois ou quatre faits, un nom court ou long. `de plus` passe sous le montant si la place manque, alors dans toutes.
- Au téléphone, les mêmes bandes, l'une sous l'autre dans la carte du mois.
- La coche de la bonne nouvelle est en bas à gauche du logo : à droite, elle touchait le montant.
- Le vert pâle des cartes de la Synthèse perd un point (13 % à 12 %) : sur lui, le montant vert de la palette prune était juste sous le contraste voulu.
- **Vérifié** : au navigateur, treize largeurs de 360 à 1920 px, huit combinaisons d'un à quatre faits, noms longs, mots de plus de seize lettres, montants jusqu'à six chiffres : largeurs et hauteurs égales, rien ne dépasse. Contraste des textes : 4,5 au moins dans les cinq palettes, en clair, sombre et daltonien. 1440 × 900 et 1280 × 800 ne défilent pas avec deux tâches.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, de vrais logos.

### 2026-12-27 — choisir une période sur la courbe du patrimoine

« Je clique sur le graph quand je suis en juillet 2024, et j'étire jusque octobre 2024 et l'étiquette me donne les infos cumulées. » À l'accueil et dans Patrimoine (D149).

- **À la souris**, appuyer et étirer. **Au doigt**, en poser deux ; un seul lit toujours un mois et fait défiler la page. **Au clavier**, Maj et les flèches.
- **L'étiquette** dit le gain de la période, `690 € (2,5 %)`, et dessous l'évolution, versements compris. Ce sont les chiffres du Journal pour les mêmes mois, par la même fonction.
- **De juillet à octobre, juillet compte** : le tronçon part de la fin de juin. Le premier point de la courbe n'est donc jamais compté.
- La période reste affichée jusqu'au prochain appui, un clic ailleurs ou Échap.
- **Vérifié** : `check.mjs` compare chaque paire de mois de l'exemple au panneau du Journal, dans les deux sens ; sortir de la courbe ou relâcher hors de la fenêtre, un geste interrompu, un mois sans mesure, un relevé provisoire. Au navigateur, onze patrimoines fictifs dont une chute, sept chiffres, une dette et vingt ans d'historique, à 360, 412, 768, 1280 et 1440 px, à la souris et à deux doigts : l'étiquette ne sort jamais du cadre et ne couvre ni un point, ni la courbe, ni un doigt. Contraste du texte : 4,6 au moins, dans les cinq palettes, en clair, sombre et daltonien.
- **Pas vérifié** : de vrais doigts, un iPhone, un vrai lecteur d'écran, des données réelles.

### 2026-12-27 — l'accueil : le patrimoine sur douze mois

« Garde l'évolution mais sur 12 mois. » Sous le total, l'écart était celui du dernier mois : un versement et une perte s'y annulaient (D149).

- **L'écart se compte depuis le même mois un an plus tôt**, versements compris : `+14 200 € en 12 mois`. S'il manque un compte ce mois-là, depuis le mois complet d'avant, et le nombre de mois est le vrai. Avec moins d'un an de saisies : `depuis mars`, le premier mois complet.
- Le vert au bout de la courbe reste celui du dernier mois : il a monté, ou non.
- **Vérifié** : `check.mjs`, dont quinze mois, onze, douze juste, un mois manquant ou incomplet, un compte ouvert en route, une hausse sur un an avec une baisse ce mois-ci et l'inverse, relevé provisoire.
- **Pas vérifié** : des données réelles.

### 2026-12-27 — l'accueil montre les faits du mois

« Est-ce que ce n'est pas plus parlant de mettre les faits importants qu'une longue barre de dépassement ? » Choisi sur maquette : la ligne à l'ordinateur, dans la carte du mois au téléphone (D148).

- **Sous la courbe**, une ligne : le voyage, le gros achat, le poste qui a augmenté, la bonne nouvelle. Logos, nom, montant. Ce sont les cartes de la Synthèse, par le même calcul ; un clic ouvre le même tiroir.
- **Au téléphone**, les mêmes faits sont dans la carte du mois, une ligne chacun.
- **Les plafonds** tiennent en une ligne, `Plafonds dépassés` et leur nombre, qui mène à Postes. C'est la seule alerte de l'écran : les dépenses sont à l'encre, une bonne nouvelle est verte.
- **La courbe** prend la place des barres. L'aperçu de la première connexion montre lui aussi les faits.
- **Vérifié** : à 360, 412, 768, 1280 et 1440 px, cinq palettes, clair, sombre et daltonien, au clavier ; 1440 × 900 et 1280 × 800 sans défiler avec deux tâches ; autant de plafonds dépassés qu'à Postes sur 12 000 mois tirés au hasard ; les faits sont ceux de la Synthèse dans chaque cas contrôlé.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, de vrais logos.

### 2026-12-27 — la première connexion dit quoi faire

« On laisse l'utilisateur un peu trop deviner ce qu'il doit faire. » Sur maquette, l'utilisateur a choisi « Le mot d'accueil » (D147).

- **À l'arrivée**, une carte dit ce qu'est l'appli et annonce les étapes. Derrière, l'exemple est estompé. À `Commencer`, elle glisse à gauche et l'exemple s'éclaire. Qui a déjà ses données lit qu'elles sont toujours là, comptées.
- **Chaque étape** a un titre qui dit quoi faire et une ligne qui dit pourquoi. `Passer` devient `Continuer sans relevé`, `Continuer sans logos`, `Sans objectif`.
- **L'exemple** est dans un cadre, avec un onglet qui dit que c'en est un et ce qu'on y regarde. `Avec tes données` ne s'écrit que si la vue lit les siennes. À l'étape Logos, il montre des logos inventés.
- **`Finir plus tard`** dit où retrouver la configuration ; `Reprendre` la rouvre.
- **La fin** annonce ce que l'accueil demandera, dans le même ordre.
- Corrigé au passage : 15 px perdus à droite à l'étape Logos.
- **Vérifié** : navigateur vide, avec ses données, patrimoine seul, exemple, sauvegarde restaurée, import au milieu, `Tout effacer`, retour à chaque étape par le bouton et par le navigateur, clavier et focus ; à 360, 412, 768, 1280 et 1440 px, en clair, sombre, daltonien, dans les cinq palettes. Contraste du texte : 4,9 au moins.
- **Pas vérifié** : un vrai téléphone, un vrai lecteur d'écran, des données réelles.

### 2026-12-27 — lier : un remboursement à la fois, sans groupe

Après essai, l'utilisateur : « je préfère toujours faire du Un par un ».

- **Chaque remboursement est sa question**, même huit du même émetteur (D145). `Lier les 8`, le choix du commerçant et les paires à cocher disparaissent, avec leur code. `Sans achat`, `Plus tard` et la catégorie ne valent que pour celui qui est affiché. Le plus gros d'abord, à montant égal le plus ancien.
- **Un achat fait plus de trois jours après le reçu ne se coche que s'il tombe au centime.** Un reçu de 5 € cochait un achat de 5,05 € fait deux semaines plus tard.
- **Au téléphone, la somme et la catégorie restent en haut avec le grand chiffre**, au lieu de passer coupées dessous.
- **Ce que la série cochait et qu'un reçu seul ne coche plus** : quand deux achats conviennent. La série prenait le plus proche chez son commerçant ; seul, rien n'est coché et les deux sont montrés. Sur 3 000 séries au hasard, faites exprès pour se gêner : 539 sur 4 417. Avec un seul achat possible, rien ne se perd, sauf les arrondis postérieurs écartés exprès.
- **Vérifié** : `check.mjs`, dont huit reçus du même émetteur liés un à un puis annulés un à un. En-tête au téléphone à 360, 390 et 412 px.
- **Pas vérifié** : des données réelles, un vrai téléphone.

### 2026-12-27 — la même étiquette sur les deux courbes du patrimoine

Sur maquette, l'utilisateur a choisi « Mois seul » : le montant du mois et, dessous, le gain de ce mois, `132 € (0,3 %)` (D146).

- Le gain était celui du début de la période, donc différent pour le même mois selon l'écran et la période. C'est maintenant celui du Journal, partout.
- L'étiquette n'a plus de cadre et se pose au plus près du point, sans couvrir ni le point, ni la courbe, ni le doigt. Le mois est au pied du trait. L'étiquette glisse d'un mois à l'autre.
- La courbe laisse 6 px de plus au-dessus d'elle à la Synthèse, 41 px à l'accueil.
- **Vérifié** : onze patrimoines fictifs, dont une chute au dernier mois, sept chiffres, une dette et vingt ans d'historique, à 360, 412, 768, 1280 et 1440 px, à la souris et au doigt : jamais hors du cadre, ni sur le point, ni sur la courbe. Contraste du texte : 4,5 au moins, dans les cinq palettes, en clair, sombre et daltonien.
- **Une limite** : à 360 px, avec sept chiffres et le doigt sur un pic, l'étiquette peut passer en partie sous le doigt (un cas sur 2 975 positions).
- **Pas vérifié** : un vrai téléphone, un vrai lecteur d'écran, des données réelles.

### 2026-12-27 — lier un remboursement : une question à la fois

- **Un écran par remboursement, à la place de la liste et de son panneau** (D145). En grand, ce qui reste à répartir, vert à zéro. Dessous, le virement en barre, une part par achat, puis ce que chaque mois et chaque catégorie y gagne.
- **Un déplacement se règle d'une question** : l'hôtel coché, les achats de la veille, du jour et du lendemain montent, toutes catégories. Rien d'autre n'est coché d'office. Un surplus n'empêche pas de lier.
- **Les arrondis sont reconnus** : 40 € pour 79,60 €, ou 250 € puis 250 € pour 499 €. Avant, seulement au centime. Un seul achat possible, même catégorie, quinze jours au plus.
- **Un achat dont la part tombe juste se voit tout de suite**, même vieux de plusieurs mois : `Un quart`. Du tiers au sixième, à cocher soi-même.
- **`Les petits` n'existe plus** : chaque petit reçu a sa question, et `Plus tard` ou `Sans achat`.
- **Vérifié** : `check.mjs`, dont un déplacement de cinq achats, une moitié arrondie, deux moitiés arrondies du même achat, un quart vieux de deux mois derrière cinq achats plus récents, deux achats possibles. 3 000 séries au hasard : tout ce qui se cochait avant se coche encore, sur le même achat. De 360 à 1 440 px, cinq palettes, clair, sombre et daltonien : rien ne dépasse, contraste d'au moins 4,7. Clavier et annonces. 19 versions cassées exprès, toutes signalées.
- **Pas vérifié** : un vrai lecteur d'écran, un vrai téléphone, des données réelles, le mouvement réduit à l'œil.

### 2026-12-27 — un remboursement peut couvrir plusieurs achats : le calcul

- **Un virement qui rembourse un déplacement se partage entre l'hôtel, le train et le dîner** (D144). Chaque achat est couvert en entier, dans l'ordre choisi, le dernier en partie s'il le faut. Chaque part compte dans le mois, la semaine et la catégorie de son achat. Ce qui dépasse reste au mois où l'argent est arrivé.
- **Un même virement donne le même résultat, d'où qu'on le lie** : le tiroir, Classer ou Remboursements à lier. Jusqu'à 1 % de trop, un lien simple, tout au mois de l'achat. Au-delà, ou vers une autre catégorie, le surplus reste au mois du virement : `À répartir, sur 52 €`. Avant, tout allait au mois de l'achat, `Remboursé en trop`.
- **Un lien déjà enregistré ne bouge pas** tant qu'on ne le change pas. L'ancienne appli et la nouvelle, sur sept budgets au hasard sans partage, en deux largeurs : 5 258 écrans, tiroirs, chiffres et sauvegardes identiques au caractère près.
- **Un seul endroit découpe**, et les calculs reçoivent des parts à la place du remboursement, au lieu d'être corrigés un par un.
- **Dans une opération**, chaque achat et sa part, à délier un par un, avec `Enregistrer` et `Annuler`. Une ligne d'Opérations reste au montant du relevé.
- **Une version plus ancienne de l'appli** ouvre ces données sans erreur, mais ignore les partages et finit par les effacer. Une sauvegarde avant tout retour en arrière.
- **Vérifié** : `check.mjs`, dont un déplacement fictif, trois mois, un surplus, un ordre inversé, des achats identiques, plusieurs remboursements sur un achat, chaque façon de perdre un achat puis de le retrouver, et un même lien posé par quatre chemins, mêmes totaux partout ; six budgets au hasard comparés partout au même budget découpé à la main ; 38 versions cassées exprès, toutes signalées. Avec 500 remboursements, un écran du Budget prend environ un dixième de temps en plus (55 ms avant, 63 ms après) ; partagés en trois, 69 ms.
- **Pas vérifié** : des données réelles, un vrai téléphone.

### 2026-12-27 — l'import lit un CSV livré dans un ZIP

- **Un ZIP qui contient un seul CSV s'importe tel quel** (D143). Au téléphone, une banque peut livrer son export CSV dans un ZIP, et l'appli répondait « Fichier Excel, pas un CSV ». Elle ouvre le ZIP, et tout continue comme avec le CSV seul : mêmes opérations, même nom, mêmes contrôles. Vaut aussi pour la reprise d'un historique et les deux fichiers du Patrimoine.
- **Refusés, avec quoi faire** : aucun CSV, plusieurs CSV, mot de passe, ZIP abîmé, fichier démesuré, navigateur trop ancien. La taille et la somme de contrôle sont vérifiées : un relevé coupé n'entre pas. Un vrai fichier Excel garde son message.
- **Pendant la lecture**, fermer la fenêtre ou choisir un autre fichier abandonne le premier.
- **Sans dépendance** : la décompression est celle du navigateur (Chrome et Edge 103, Firefox 113, Safari 16.4).
- **Vérifié** : `check.mjs`, sur des ZIP fabriqués dans le test ; 24 versions cassées exprès, toutes signalées ; dans Edge, sur une adresse en `http` qui n'est pas `localhost`, donc non sécurisée.
- **Pas vérifié** : un vrai export de banque, le sélecteur de fichiers d'un vrai téléphone Android, Firefox, Safari.

### 2026-12-27 — un gain et sa performance, côte à côte

- **`6 734 € (15,8 %)`, `−1 971 € (−14,5 %)`** (D142) : le montant et son pourcentage sur une ligne, tous deux en couleur, au lieu d'un pourcentage gris en dessous ou dans une autre colonne. La même écriture dans la liste de Comptes, sur l'étiquette de la courbe et dans `Éditer les comptes`.
- **Dans une somme, le pourcentage passe avant** : `Gains      14,8 %  8 063 €`, à la Synthèse, au total de Comptes, dans la fiche et au bilan de clôture. Après le montant, il le poussait hors de la colonne. Tous les montants finissent maintenant au même bord et ont la même taille, le résultat excepté. Si la place manque, le pourcentage va sous le nom.
- **À la Synthèse, le résultat ne pousse plus les noms** : dès cinq chiffres, `Compte courant` et `Crédit remboursé` passaient sur deux lignes.
- **Montants à sept chiffres** : dans la fiche, la valeur et le gain d'un mois se touchaient ; à 320 px, Années dépassait de l'écran. Dans la liste des mois, les trois montants sont sur la même ligne de base.
- **Comptes** : une seule colonne, `Performance`. Au téléphone, elle est sous la valeur.
- **La fiche d'un compte montre le même pourcentage que la liste.** Elle donnait le rendement, un autre calcul, sous le même `Versé`. `Rendement par an` reste, et c'est sous lui que s'explique un signe contraire.
- **La courbe** : le mois lu donne aussi le rendement depuis le début de la période, sans écrire « gains » ni « pertes » : `1 042 € (4,4 %)`. Un lecteur d'écran dit encore le mot.
- **Tableaux** (mois d'une fiche, Années, Journal) : colonnes gardées, pourcentages en couleur.
- **Vérifié** : `check.mjs` ; 26 versions cassées exprès, toutes signalées ; dans Edge à 320, 375, 412, 768 et 1280 px, avec sept chiffres, une perte de 100 %, un nom long, des signes contraires et un relevé provisoire, les montants d'une somme finissant au même bord ; le contraste dans les cinq palettes, clair, sombre et daltonien (4,6 au plus bas). Données fictives.
- **La police** : ce travail l'avait abîmée, et l'appli s'affichait dans celle du système. Rétablie avant la fusion, elle est contrôlée par `check.mjs`, et les mesures ont été refaites avec elle.
- **Reste** : un nom passe encore sur deux lignes dans les sommes de Comptes sur un panneau étroit (`Valeur en novembre`), et à la Synthèse à 320 px avec sept chiffres.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari.

### 2026-12-27 — l'accueil enchaîne, « Plus tard » le libère

- **Une tâche ramène à l'accueil** (D141). Retirer des doublons, un salaire en double, indiquer un revenu ou un objectif laissait sur l'écran où l'on se trouvait. Lancées de l'accueil, ces tâches y reviennent, et la suivante attend. Ouvertes d'ailleurs, rien ne change. Le message et son `Annuler` suivent.
- **« Plus tard » ne bloque plus** : les remboursements remis quittent l'accueil et se retrouvent dans Réglages › `Remboursements à lier`, avec les plus anciens. Un groupe à la fois sur l'écran, tout ce qui reste depuis l'accueil, et `Annuler` dans les deux cas. La première revue des plafonds passe alors devant. Un remboursement importé plus tard revient sur l'accueil.
- **`Terminer plus tard`** devient `Fermer` sur cet écran : il ne remet rien. La fin dit `3 pour plus tard` au lieu de « Tout est lié ».
- **Réglage** : `buyLater`, la même mécanique que la marque « Sans achat ». Schéma inchangé ; une version d'avant garde le réglage sans s'en servir.
- **Limites** : l'origine d'une tâche s'oublie au rechargement de la page. Depuis « Ensuite », à la fin de Classer, une tâche ramène à Classer, comme avant.
- **Vérifié** : `check.mjs`, dont le parcours complet, avec sauvegarde, restauration et réimport ; 38 versions cassées exprès, toutes signalées ; le parcours dans Edge à 1280 et 390 px, avec Précédent et Avancer, sur des données fictives.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari.

### 2026-12-27 — « Tu peux investir » compte les remboursements liés

- **Le problème** (D140) : un remboursement lié compte dans Budget au mois de l'achat. Si l'achat datait d'avant le dernier placement, l'argent arrivait sans jamais entrer dans « Tu peux investir ».
- **La règle** : il s'ajoute au montant quand il arrive, dans une marche `Remboursements`. Pas encore arrivé, il se retire. Et s'il a déjà été avancé, en plaçant plus que le montant d'alors, il ne s'ajoute pas une seconde fois. Budget ne change pas. Reçu quelques jours avant son achat, il attend cet achat.
- **Limites connues** : l'appli ne sait pas d'où vient un surplus. Pris dans une vieille épargne, il passe pour une avance, au pire à hauteur du remboursement. Une avance reprise par un retrait reste comptée.
- **Noms de mois** : courts aussi sur une tablette étroite au-delà de quatre marches ; deux noms s'y touchaient.
- **Vérifié** : `check.mjs` aux quatre dates, dont chaque exemple de la règle ; 4 000 budgets tirés au hasard comparés à une seconde écriture de la règle, aucun écart ; des versions cassées exprès, toutes signalées ; dans Edge, à 1280, 768, 390 et 320 px, avec deux, trois et six marches, sur des données fictives ; sur une vraie sauvegarde, avec plus de 1 000 montants recalculés à part, aucun écart.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari.

### 2026-12-27 — après relecture : liens, marques, et montant à investir

- **« Annuler » rend tout.** Un lien dont l'achat est absent, et la marque `Sans achat`, reviennent tels quels, depuis tous les écrans qui défont un geste : remboursements à lier, tiroir d'une opération, suppression, doublons, Classer, Plafonds.
- **Achat proposé** (D139) : jamais choisi d'avance s'il en reste moins que le reçu. Dans une série, un achat déjà remboursé en partie n'est coché que si le reçu fait exactement ce reste : un lot ne reprend plus les achats du précédent.
- **Série de plus de douze reçus** : ceux qui ont un achat d'abord. Quand le commerçant choisi n'en a plus, la question revient, au lieu d'un bouton éteint. Un reçu sans achat proche ne prend plus celui du reçu suivant.
- **Accueil** (D34) : la première revue des plafonds attend derrière les remboursements à lier. Non liés, ils faussent les plafonds proposés.
- **« Tu peux investir »** (D138) : un virement d'un compte suivi à un autre n'est plus un placement. Et l'onglet ne se fige plus si toutes les opérations restantes sont des doublons.
- **Vérifié** : `check.mjs` aux quatre dates, un contrôle par correction, et des versions cassées exprès, toutes signalées ; l'accueil et une longue série dans Edge, à 1280, 375 et 320 px, sur des données fictives.
- **Pas vérifié** : les vraies données, un vrai téléphone, un lecteur d'écran, Firefox, Safari. Un virement entre deux comptes à cheval sur deux mois compte encore comme un placement.

### 2026-12-26 — l'écran des remboursements à lier

- **Demandé** (D139) : rattraper vite les liaisons. L'accueil dit combien de remboursements des douze derniers mois sont à lier, après le revenu et l'objectif, avant les plafonds. Les plus anciens sont dans les Réglages.
- **L'écran** reprend Classer : une file, la plus grosse somme d'abord, et un panneau. Un virement qui revient chaque mois se lie d'un geste, chacun à son achat. Quand un achat est presque sûr, il est déjà choisi ; sinon rien ne l'est.
- **`Sans achat`** sort un reçu de la liste sans rien changer aux totaux. On le retrouve à la fin, avec `Remettre`. Sa ligne d'Opérations n'insiste plus avec `Lier`.
- **La fin** montre ce que les liens faits ont changé, mois par mois.
- **Choix ajouté** : une série dont aucun commerçant n'a d'achat à moins d'un mois propose `Sans achat` en bouton principal, et `Un par un` si des achats existent plus loin.
- **Vitesse** : les achats sont relus une fois par rendu et par catégorie. Sur 4 185 opérations fictives, dont 140 anciens remboursements à lier, l'écran se redessine en 22 ms dans node, contre 144 au premier essai ; un lien, enregistrement compris, prend 65 ms.
- **Vérifié** : `check.mjs` aux quatre dates, avec un contrôle par cas du panneau, l'annulation de chaque geste, l'écriture refusée, le double appui, la fin et l'accueil ; versions cassées exprès, toutes signalées ; dans Edge, à 1920, 1280, 1024, 760, 375 et 320 px, clair, sombre, daltonien et marine, sur des données fictives.
- **Pas vérifié** : les vraies données, un lecteur d'écran, un vrai téléphone, Firefox, Safari.

### 2026-12-26 — retrouver les remboursements à lier : le calcul et la marque

- **Demandé** (D139) : les remboursements jamais liés faussent les mois. Première partie, sans écran : ce qui est à lier, l'achat proposé, et une marque « Sans achat » pour ceux qui n'en ont pas.
- **À lier** : une entrée d'argent classée en dépense, sans achat ni marque. Deux périodes : les douze derniers mois, et avant.
- **L'achat proposé** : deux indices seulement, le seul achat de l'enseigne qui rembourse, ou un montant au centime près (tout, ce qui reste, la moitié) à quinze jours au plus. Dans le doute, rien.
- **La marque** est un réglage, `noBuy`, à côté des liens. Elle ne change aucun total. Une sauvegarde d'avant se lit comme avant.
- **Vérifié** : `check.mjs` aux quatre dates ; sur 3 600 gestes tirés au sort, les liens sont exactement les mêmes qu'avant ; la marque survit à une suppression, un réimport, une date corrigée, et ne bouge aucun total ; versions cassées exprès, toutes signalées.
- **Pas vérifié** : les vraies données.

### 2026-12-26 — combien tu peux investir, à la fin de Classer

- **Demandé** (D138) : une fois le mois importé et classé, la question est « combien je peux investir ? ». L'écran de fin y répond : `Tu peux investir`, un montant, et une marche par mois quand il y en a plusieurs.
- **Le montant** : l'épargne de chaque mois depuis le dernier placement, jusqu'au dernier mois clos. Un placement fait dans le mois clos compte pour les mois d'avant ; ce mois-là reste à placer. Sans aucun placement, on part du premier mois du budget. Un retrait seul et un versement sur un compte de l'employeur ne sont pas des placements.
- **Pas de montant faux** : des doublons ou des opérations à classer dans ces mois prennent sa place, avec le bouton pour les régler. Un mois sans revenu connu, un placement plus récent ou une autre période : l'écran reste celui d'avant.
- **Le bilan** s'ouvre : une catégorie montre ses opérations, et une correction ramène au même endroit. `Relire` ne reste que dans l'écran d'avant.
- **À savoir** : l'arrondi mois par mois peut s'écarter de quelques euros d'`Épargne à placer`, qui compte, elle, toute l'année.
- **Vérifié** : `check.mjs` aux quatre dates, avec un contrôle par état, les bornes du dernier placement, la somme des marches, 23 mois, le retour d'une correction et les confettis ; des versions cassées exprès ; dans Edge, à 1280, 900, 375 et 320 px, sur des données fictives.
- **Pas vérifié** : les vraies données, un lecteur d'écran, un vrai téléphone, Firefox, Safari.

### 2026-12-26 — la liste des comptes, resserrée et centrée

- **Demandé** (D137) : dans Patrimoine › Comptes, le nom et les montants étaient trop loin l'un de l'autre, et la barre entre les deux ne servait à rien. La barre s'en va, à toutes les largeurs, archivés compris.
- **La liste** prend la largeur et le centrage de celle d'« Éditer les comptes ». En passant de l'une à l'autre, les noms et les valeurs restent au même endroit, à 4 px près. Au téléphone, chaque compte gagne la hauteur de sa barre.
- **Inchangé** : les colonnes, leurs en-têtes, le total à droite, la fiche d'un compte, les barres du Journal.
- **Vérifié** : `check.mjs` aux quatre dates, qui compare aussi la largeur des deux listes ; versions cassées exprès, toutes signalées ; dans Edge, à 2560, 1920, 1600, 1280, 1180, 1000, 375 et 320 px, avec un nom long et des montants à six chiffres.
- **Pas vérifié** : les vraies données, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — trois cas limites corrigés, et Budget › Mois plus rapide

- **L'épargne à placer** (précise D133) : un placement de janvier ne va à l'année d'avant que si elle est au choix dans le tiroir. Avec un relevé commencé fin décembre sans salaire, il disparaissait de l'encart ; il compte maintenant dans son année. « Tout » ne bouge pas.
- **Le total de Comptes** (précise D135) : le versé est net dès que deux comptes ouverts ont de l'argent, même si un seul est suivi. Passer de l'argent d'un livret au compte courant n'affiche plus `Retiré`.
- **`rare d'habitude`** (précise D134) : un gros achat d'avant compte aussi. Plus de `6 fois au lieu de 0` quand il y en a eu un. Les moyennes ne changent pas.
- **Plus rapide** : les charges fixes de chaque mois d'avant étaient relues pour chaque catégorie. Une fois par mois suffit : sur 4 000 opérations fictives, le rendu passe de 164 à 44 ms dans node, mêmes résultats.
- **Vérifié** : `check.mjs` aux quatre dates, avec un contrôle par cas ; des versions cassées exprès, toutes signalées.
- **Pas vérifié** : les vraies données.

### 2026-12-26 — lire un mois sur les courbes du patrimoine

- **Demandé** (D136) : voir les résultats au survol sur la courbe de l'accueil et sur celle de la Synthèse, comme sur un cours de bourse. Un trait en pointillés suit le pointeur, avec une étiquette collée à lui : le montant, le mois et, sur la Synthèse, les gains ou les pertes. L'accueil n'avait rien ; la Synthèse l'écrivait en haut à droite, loin du pointeur, et cette lecture-là disparaît.
- **Aussi au doigt et au clavier** : un appui ou un glissé, et le mois reste affiché ; les flèches, Début, Fin et Échap. La page défile toujours à la verticale.
- **Choisi** : une seule mécanique pour les deux courbes. Un relevé provisoire porte sa date, pas le nom du mois. Au téléphone, quand l'étiquette ne tient ni à gauche ni à droite, elle se pose sur le trait, loin du point.
- **Vérifié** : `check.mjs` aux quatre dates, 12 versions cassées exprès, toutes signalées ; dans Edge, chaque mois des deux courbes à 1280, 900, 375 et 320 px, à la souris, au doigt et au clavier, en clair, en sombre et en daltonien.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, les vraies données, Firefox, Safari.

### 2026-12-26 — le total de Comptes, en net

- **Demandé** (D135) : le total affichait « Retiré » à quelqu'un qui n'a jamais rien retiré. C'était de l'argent passé d'un compte à un autre, compté comme versé et comme retiré. Le total montre maintenant le versé net, sans ligne « Retiré », et la performance se calcule dessus.
- **Choisi** : la fiche d'un compte et sa ligne ne changent pas. Le total garde le versé brut dans deux cas : un seul compte, pour dire comme sa fiche, et plus d'argent sorti que mis, où le pourcentage n'aurait pas de sens.
- **À savoir** : après un vrai retrait, le pourcentage du total peut dépasser celui de chaque compte. La base n'est pas la même.
- **Vérifié** : `check.mjs` aux quatre dates, un virement entre comptes qui ne change rien, un vrai retrait, un net négatif, nul et d'un euro, un seul compte ; dans Edge, à 1280 et 375 px.
- **Pas vérifié** : les vraies données, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — l'habitude, sur six mois

- **Demandé** (D134) : une carte disait « 6 fois au lieu de 0 » pour un achat rare, parce que l'habitude ne regardait que trois mois et s'arrondissait. Elle en regarde six, et dit « 6 fois, rare d'habitude » s'il y en a déjà eu. « Au lieu de 0 » ne reste que s'il n'y en a eu aucun.
- **Où** : partout où l'appli parle d'habitude de dépense. Cartes, tiroirs, dépassements sans plafond, semaines, courbe, fin de mois estimée.
- **Choisi** : les revenus attendus, la bonne nouvelle d'un revenu et l'épargne moyenne gardent trois mois, pour qu'une augmentation se voie vite. Les plafonds recommandés ne changent pas. À 320 px, le cinquième carré d'une carte sortait de son bord : les carrés y sont plus petits.
- **À savoir** : les bonnes nouvelles deviennent plus rares, il faut passer sous chacun des six mois. Un premier mois importé à moitié pèse plus longtemps.
- **Vérifié** : `check.mjs` aux quatre dates, six mois et pas sept, les mêmes montants sur la carte et dans son tiroir, 10 versions cassées exprès, toutes signalées ; dans Edge, à 1280, 375 et 320 px.
- **Pas vérifié** : les vraies données, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — l'épargne à placer, celle de l'année

- **Demandé** (D132) : l'encart du Patrimoine montre l'épargne à placer de l'année ouverte, et le tiroir s'ouvre dessus. L'année suivante prend le relais quand son janvier est clos. « Tout » reste à un clic. L'encart écrit l'année.
- **Décidé** (D133) : un placement de janvier compte pour l'année d'avant, puisqu'il place l'épargne des mois finis. Les retraits aussi. Le tiroir l'écrit : « janvier 2027 compris ». Le premier janvier d'un budget reste dans son année.
- **Choisi** : « Tout » vaut exactement ce qu'il valait. Chaque compte est arrondi par année civile, puis janvier est déplacé.
- **À savoir** : « Versé », dans la Synthèse, le Journal et le tiroir Années, reste en année civile. Il peut donc différer de « Placée ».
- **Vérifié** : `check.mjs` aux quatre dates, du 31 décembre au 2 février, des centimes, des retraits, une année sans revenu ou sans relevé, 13 versions cassées exprès, toutes signalées ; dans Edge, à 1280, 900, 375 et 320 px, en clair et en sombre.
- **Pas vérifié** : les vraies données, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — les logos sur les cartes du mois

- **Demandé** (D127 précisée) : les cartes de la Synthèse montrent les logos des commerçants concernés dès qu'il y en a, trois au plus, le plus gros d'abord. Un poste en hausse ou une bonne nouvelle n'avait que son icône ; un voyage mêlait logos et valises. Les listes de `+ N` et l'en-tête d'un voyage aussi, avec un seul logo.
- **« Carburant, aucun achat »** : une baisse sans aucun achat dans le mois le dit, et montre les enseignes d'avant. Avant, on ne comprenait pas d'où venait la bonne nouvelle.
- **Choisi** : les logos d'une pile se touchent sans se couvrir. Deux noms de la même enseigne n'ont qu'un logo. Un abonnement fixe compte comme un achat : ce poste-là ne dit pas « aucun achat ».
- **À savoir** : un virement n'a jamais de logo (D56), donc un salaire garde presque toujours l'icône.
- **Vérifié** : `check.mjs`, un contrôle par règle, 15 versions cassées exprès, toutes signalées ; dans Edge, à 1280, 375 et 320 px, en clair et en sombre, avec une, deux et trois enseignes fictives.
- **Pas vérifié** : le vrai fichier de logos, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — l'habitude, au même jour

- **Changé** (D131) : en cours de mois, l'habitude d'un poste est ce qui était vraiment dépensé au même jour des trois mois d'avant, en moyenne. C'était une part du mois entier : un achat fait chaque début de mois paraissait en hausse, puis en baisse.
- **Où** : les cartes de la Synthèse, le tiroir d'un poste et de ses sous-catégories, celui d'un voyage. Le nombre de fois suit la même règle. L'estimation de fin de mois, la courbe et les semaines n'ont pas changé.
- **Choisi** : le dernier jour d'un mois se compare aux mois entiers, comme il le sera une fois clos. Un 28 février ne perd donc pas les 29, 30 et 31 des autres.
- **Vérifié** : `check.mjs`, jour par jour autour d'un achat, un achat du 31, un remboursement lié, versions cassées exprès, toutes signalées ; dans Edge, à 1280 et 375 px.
- **Pas vérifié** : Firefox, Safari, un vrai relevé.

### 2026-12-26 — les cartes du mois, relues

- **De fausses bonnes nouvelles** (D127 précisée) : un poste ne baisse plus parce que ses opérations restent à classer, parce qu'un gros achat gonflait un mois d'avant, ou parce qu'un remboursement d'un autre achat y est rangé. Un mois d'avant sans revenu connu ne fait plus croire à une hausse des revenus, ni à une épargne habituelle de zéro.
- **De vraies hausses cachées** : un concert le mois dernier ne masque plus les sorties de ce mois-ci. Le tiroir ouvert de la carte dit ses deux montants, `Sans gros achat 270 € au lieu de 100 €`, à côté de l'habitude entière.
- **« 12 fois au lieu de 11 »** n'expliquait pas l'écart : le nombre de fois ne s'écrit que s'il s'éloigne autant de l'habitude, au moins 1,3 fois. Sinon, les deux montants.
- **Un tiroir vide** : après `Ignorer` ou `Doublon` sur un gros achat, « Retour » rend la liste, ou ferme. Au clavier, fermer la liste revient sur `+ N`.
- **Choisi** : un gros achat d'avant chez un commerçant revenu depuis au même prix reste dans l'habitude ; sinon, les courses d'un premier mois en sortaient.
- **Vérifié** : `check.mjs`, un contrôle par point, 14 versions cassées exprès, toutes signalées ; dans Edge, à 1280 et 375 px, en clair et en sombre.
- **Pas vérifié** : un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — en janvier, Budget › Année montre l'année écoulée

- **Demandé** (D130) : tant que janvier n'est pas clos, l'Année s'ouvre sur l'année du dernier mois clos. Avant, elle s'ouvrait le 1er janvier sur une année vide.
- **Les flèches** : l'année nouvelle y apparaît avec sa première opération. Une adresse qui la nomme l'ouvre toujours, et ses revenus se saisissent dans les Réglages.
- **Pas changé** : l'accueil et Budget › Mois. Passer du mois en cours à `Année`, puis à `Mois`, ramène au mois en cours.
- **Vérifié** : `check.mjs`, au 1er et au 8 janvier et au 1er février, décembre importé ou non, janvier en partie ou clos, un premier usage en janvier ; six versions cassées exprès, toutes signalées ; dans Edge, à 1280 et 375 px.
- **Pas vérifié** : Firefox, Safari, un vrai relevé.

### 2026-12-26 — l'épargne placée, par année ou en tout

- **Demandé** (D129) : le tiroir « Épargne placée » a un choix d'année, comme l'horizon de la Projection : `Tout`, puis chaque année. Avant, il ne regardait que cette année et celle d'avant : au 1er janvier, il aurait dit « Tout est placé » avec de l'épargne plus ancienne encore à placer.
- **La règle** : l'épargne des mois clos de l'année, moins ce qui y a été placé. La somme des années fait `Tout`, à l'euro près affiché. Placer plus que son épargne n'est pas une alerte : `placés en plus`.
- **En janvier** : l'année nouvelle n'apparaît qu'une fois janvier clos. Ce qui est placé avant se lit dans `Tout`, sur sa ligne, `Placée en janvier`.
- **Choisi** : un retrait revient à placer. S'il a été dépensé, il a déjà baissé l'épargne ; avant, il était ignoré. Une année sans aucun revenu connu n'est pas au choix : son épargne serait fausse.
- **Vérifié** : `check.mjs`, dix années avec des centimes, le passage de l'an au 1er janvier, au 8 et au 1er février, 19 versions cassées exprès, toutes signalées ; dans Edge, à 1280, 375 et 320 px, en clair et en sombre, jusqu'à onze années et six chiffres.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — Comptes dit « Performance »

- **Demandé** (D118 amendée) : dans Patrimoine › Comptes, la colonne « Sur le versé » s'appelle « Performance », et la somme dit `Performance −4,8 %`. Seul le nom change : c'est toujours le gain ou la perte divisé par tout ce qui a été versé. Les autres écrans gardent « Rendement », qui est un autre calcul.
- **Vérifié** : `check.mjs` ; dans Edge, de 320 à 1920 px, avec des montants à cinq chiffres, rien ne déborde ni ne se touche. La colonne a gagné 6 px pour le mot.
- **Pas vérifié** : un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — une carte restaurant a son logo

- **Demandé** (D128) : une opération au nom d'Upcoop restait sans logo, comme tout moyen de paiement. Upcoop, Up Déjeuner, Swile, Edenred, Pluxee et Bimpli suivent maintenant la règle de PayPal : leur logo quand c'est leur nom qui s'affiche. Le commerçant payé avec la carte garde le sien, ou aucun. Les banques et les crédits ne changent pas, le fichier de logos non plus.
- **Vérifié** : `check.mjs`, chaque carte, un virement, un magasin payé avec la carte, une banque et un crédit.
- **Pas vérifié** : les autres cartes restaurant.

### 2026-12-26 — la Synthèse du mois dit ce qui s'est passé

- **Demandé** (D127) : en haut de la Synthèse, « Dépassements » répétait l'onglet Postes. À la place, quatre cartes au plus, à cliquer : un voyage, un gros achat, un poste qui a augmenté, une bonne nouvelle. Mois en cours, la première dit ce qu'il reste à dépenser pour épargner comme prévu. Le bilan et les semaines n'ont pas bougé.
- **Calculé** contre les trois mois d'avant, en parts des dépenses habituelles, sans seuil en euros. Un achat remboursé compte pour ce qu'il a vraiment coûté.
- **Au clic** : les opérations de la cause, ou le tiroir du poste. `+ 2` montre toutes les causes de la rubrique. « Retour » ramène au tiroir.
- **Choisi** : une carte montre sa plus grosse cause, jamais un total de plusieurs, pour que son tiroir dise le même montant. Au-delà de dix achats, les carrés deviennent des points. Un mois sans rien d'inhabituel dit seulement si les plafonds sont tenus.
- **Laissé** : un premier mois et un mois à venir gardent « Dépassements », comme l'accueil. Un voyage à cheval sur deux mois est coupé en deux.
- **Vérifié** : `check.mjs`, chaque seuil juste atteint et juste manqué, 36 versions cassées exprès, toutes signalées ; dans Edge, à 1280 × 800 sans défiler, à 900, 375 et 320 px, en clair, en sombre et en daltonien, chaque tiroir, au clavier aussi.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — dans une semaine, un achat remboursé est une ligne comme les autres

- **Demandé** (D126) : le tiroir d'une semaine détaillait chaque achat remboursé, avec sa barre et ses virements. L'achat a maintenant la même ligne que les autres, au montant net. Un clic ouvre l'achat, où le détail est resté.
- **Changé** : l'alerte peut porter sur un achat remboursé, si c'est la plus grosse dépense une fois remboursée.
- **Choisi** : chez un commerçant où un remboursement est lié, la ligne dit `2 achats` et non `2 opérations`. La liste d'Opérations montre aussi le remboursement, donc trois lignes, pour la même somme.
- **Laissé** : tout remboursé, l'achat reste à `0,00 €` ; remboursé en trop, son montant est négatif. La somme des lignes est toujours le total.
- **Vérifié** : `check.mjs`, quatre versions cassées exprès, toutes signalées ; dans Edge, à 1280 et 375 px, en clair et en sombre.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — « Lier » se voit dans Opérations

- **Demandé** (D125) : pour lier un remboursement à son achat, il fallait penser à ouvrir l'opération. Sa ligne porte maintenant `Lier`, qui ouvre l'opération avec la liste des achats déjà dépliée. Rien n'est choisi d'avance, rien n'est écrit avant `Enregistrer`.
- **Où** : une entrée d'argent classée en dépense, comptée, pas encore liée, et qui a au moins un achat à proposer. Le menu `⋯` de ces lignes a aussi `Lier à un achat`.
- **Au téléphone**, le bouton est sous la catégorie : à côté, il décalait le montant et coupait le nom.
- **Vérifié** : `check.mjs` (qui a le bouton et qui ne l'a pas, la liste ouverte, rien d'écrit avant `Enregistrer`, le menu, le focus) ; dans Edge, à la souris, à neuf largeurs de 320 à 2200 px : montants alignés à 1 px près, rien de coupé ; en clair, en sombre, avec et sans logos, à 1280, 375 et 320 px.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — après la seconde relecture : le retour tient, le filtre aussi

- **Corrigé** (D124) : un double clic sur le retour fermait le tiroir qu'il venait de rouvrir. Le second appui au même endroit ne fait plus rien ; ailleurs, il compte.
- **Corrigé** : au téléphone, le retour d'un compte ouvert depuis le Journal partait avec la page. Il reste en haut, dans l'en-tête, à la place de la flèche.
- **Corrigé** : revenu de `Voir les N opérations`, le focus allait sur un commerçant ; il va sur le bouton.
- **Corrigé** : Précédent vers Opérations rendait le bouton de retour, pas son filtre. Semaine, sous-catégorie, jour, commerçant et recherche reviennent avec lui.
- **Corrigé** : parti avec le choix du mois ouvert, `Échap` ne faisait rien au retour.
- **Changé** (D123) : un commerçant choisi, le grand chiffre et le calendrier sont les siens, plus ceux de la semaine. Sur une colonne, sa liste passe avant le calendrier.
- **Corrigé** (D123) : un crédit plus gros que toutes les dépenses prenait la place de la plus grosse dépense, et l'alerte avec.
- **Vérifié** : `check.mjs`, un contrôle par point sauf la place du retour et l'ordre de la page, chacun cassé une fois et signalé ; dans Edge, avec son vrai historique, une vraie souris et un doigt simulé, à 1600, 1280, 768, 375 et 320 px.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — après relecture : ce que Comptes affirme, et « Annuler » pendant une saisie

- **Corrigé** (D118) : « Plus d’argent placé quand ça baissait » pouvait être faux. Quand le gain et le rendement se contredisent, la ligne dit maintenant `Rendement hors effet de tes versements`, vrai par définition.
- **Corrigé** : le pourcentage portait sur tout le versé, à côté d'un `Versé` diminué des retraits. `Versé` est maintenant tout ce qui est entré, et `Retiré` a sa ligne. Sur un petit écran, chaque pourcentage dit `sur le versé`.
- **Corrigé** (D119) : `Annuler` pendant le choix d'un achat pouvait faire choisir la ligne d'à côté, effaçait la saisie en cours, ou préparait un déliage. La liste est refaite, la saisie reste.
- **Corrigé** : `Échap` dans la recherche d'un achat la laissait en mémoire, et l'appui suivant ne faisait rien.
- **Vérifié** : `check.mjs`, chaque correction cassée une fois et signalée ; dans Edge, les cas de la relecture rejoués, et Comptes à 1280, 768, 375 et 320 px. La phrase abandonnée a été essayée sur des comptes tirés au hasard : fausse 80 fois sur 11 592.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — un détail laisse un retour

- **Demandé** (D124) : depuis une semaine, un poste ou l'année, on arrivait sur un autre écran sans moyen visible de revenir. En haut à gauche, `‹ S1 · 1–7 novembre` rouvre le tiroir où on l'avait laissé. Précédent, dans le navigateur, fait la même chose.
- **Changé** : dans un tiroir ouvert depuis un autre, Précédent recule d'un pas au lieu de tout fermer. `Échap` ferme toujours tout.
- **Laissé** : rien entre les onglets, les mois et le menu. Classer, Saisir, Plafonds et la configuration gardent leur propre sortie.
- **Vérifié** : `check.mjs`, un contrôle par règle, chacune cassée une fois et signalée ; dans Edge, avec son vrai historique, à 1280, 760, 375 et 320 px : saut, retour, Précédent, Avancer, saisie retenue. Le double appui était dit vérifié : il ne l'était que par du code, pas à la souris, et il fermait le tiroir (corrigé dans l'entrée du dessus).
- **Pas vérifié** : un vrai téléphone et son geste de retour, un lecteur d'écran, Firefox, Safari.

### 2026-12-26 — la dépense ressort, une semaine se lit par commerçant

- **Demandé** (D122) : dans « 774 € / 600 € », la dépense est à l'encre et plus grande, le plafond reste discret. Pareil dans Postes, l'Année et les dépassements de l'accueil, écrits par la même fonction.
- **Demandé** (D123) : le tiroir d'une semaine montre une ligne par commerçant, toutes, de la plus grosse à la plus petite, avec leur logo. La grosse dépense qui avait son encadré est dans la liste, en rouge avec un signe d'alerte. Une ligne de plusieurs opérations les ouvre dans Opérations.
- **Demandé** : sur un petit écran, `Importer` et `Ajouter` sont au-dessus de la recherche. Ils étaient tout en bas, après la liste. `Vider le mois` y reste.
- **Vérifié** : `check.mjs`, dont la somme des lignes de chaque semaine des quatorze derniers mois de l'exemple, et chaque règle cassée une fois et signalée ; dans Edge, à 1280, 375 et 320 px, montants à cinq chiffres compris.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — lier avec Enregistrer, un loyer payé après, des chiffres en couleur

- **Demandé** (D119) : dans le tiroir d'une opération, choisir un achat ou délier est un changement comme un autre. `Enregistrer` s'active, dit si de l'argent change de mois, et écrit tout d'un coup. Avant, le lien partait dès le choix.
- **Demandé** (D121) : un remboursement peut viser un achat payé jusqu'à un mois après lui. Un virement programmé le 1er se lie au loyer du 9. La liste range par proximité, avant ou après.
- **Demandé** (D120) : à l'accueil, l'écart du patrimoine est vert ou rouge, relevé provisoire compris. Le taux dans l'anneau prend la couleur de son arc, sur l'accueil, au Budget et dans la configuration.
- **Demandé** : dans Opérations, `Importer` et `Ajouter` ont le style de `Éditer les comptes`.
- **Corrigé** : au survol de la courbe du Patrimoine, le voile du mois provisoire couvrait le bas du texte, et le point tombait à côté de la courbe. Le voile reste dans le cadre, le curseur a sa propre classe.
- **Vérifié** : `check.mjs` aux quatre dates, écriture refusée comprise, chaque règle cassée une fois et signalée ; dans Edge, à 1280, 768, 375 et 320 px, clair et sombre ; le contraste des chiffres colorés dans les cinq palettes, mode daltonien compris.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari, un vrai relevé.

### 2026-12-26 — Comptes : le pourcentage se lit sur le versé

- **Décidé** (D118) : dans Comptes, la colonne, la barre et la somme montrent le gain ou la perte sur tout ce qui a été versé, retraits non déduits. Avant, c'était le rendement : un compte pouvait montrer des pertes en rouge à côté d'une barre verte.
- **Le pourcentage a toujours le signe des euros.** La fiche, la Synthèse, le Journal, Années, Marchés et la projection gardent le rendement.
- **Des pertes avec un rendement positif s'expliquent** en une ligne : `Plus d’argent placé quand ça baissait`. Avant, seule la situation inverse avait la sienne.
- **Vérifié** : `check.mjs`, chaque règle cassée une fois et signalée ; les autres écrans du Patrimoine comparés avant et après, sans un chiffre qui bouge ; dans Edge, à 1280, 1180, 768, 375 et 320 px, clair et sombre.
- **Pas vérifié** : un vrai téléphone, Firefox, Safari.

### 2026-12-25 — tout effacer rouvre la configuration

- **Demandé** (D117) : après `Tout effacer`, la configuration de première connexion s'ouvre aussitôt, et encore après un rechargement si elle n'est pas finie. Avant, l'appli s'ouvrait vide.
- **Effacer le Budget ou le Patrimoine seul ne la rouvre pas.** Les logos restent dans le navigateur.
- **Sur ordinateur, le message de fin** passait sur `Continuer` : il est maintenant à droite.
- **Vérifié** : `check.mjs` aux quatre dates, écriture refusée comprise ; dans Edge, à 1280, 768, 375 et 320 px, avec Précédent, rechargement et sauvegarde restaurée pendant la configuration ; un fichier de logos fictif, gardé.
- **Pas vérifié** : un vrai téléphone, Firefox, Safari.

### 2026-12-25 — un remboursement se lie à son achat

- **Demandé** (D115) : dans Classer, une fois la catégorie d'une entrée choisie, l'appli propose les achats qu'elle peut rembourser. Les montants qui tombent juste d'abord, puis les plus proches en date. Rien n'est choisi d'avance.
- **Un remboursement lié compte dans le mois et la semaine de l'achat.** Si un autre mois change, le bouton le dit avant. La vraie date reste partout ailleurs : relevé, import, doublons, sauvegarde.
- **Lier et délier** : dans Classer, dans Relire, dans le tiroir d'un remboursement ou d'un achat. `Annuler` défait lien et classement ensemble. Un achat remboursé dit ce qui reste à ta charge.
- **Un lien qui ne tient plus ne compte plus** : opération supprimée, ignorée, en double, remise à classer, passée en revenu. L'argent revient à son vrai mois.
- **Choisi en codant, puis confirmé** (D116) : le remboursement suit l'enseigne et le caractère fixe de son achat ; un imprévu se juge sur ce qui reste à ta charge.
- **Après une relecture indépendante, neuf défauts corrigés.** Le calendrier d'un poste, la liste d'un jour et celle des charges fixes donnent le même total que les tiroirs, même si le remboursement est dans une autre catégorie. Un commerçant annonce autant d'opérations que sa liste en montre. Retirer des doublons garde les liens, ou dit ceux qui tombent, et l'aperçu en tient compte. Après une écriture refusée, le même geste se refait. Vider un mois dit si des remboursements d'autres mois y sont recomptés. `Délier` offre `Annuler`.
- **Un réglage nouveau**, `refunds`. Le schéma ne change pas, une ancienne sauvegarde se lit comme avant.
- **Corrigé au passage** : à 320 px, les noms d'Opérations passaient sur leur logo.
- **Vérifié** : `check.mjs` aux quatre dates, avec un second calcul des mois, à part. Sans lien, les chiffres et les écrans sont ceux d'avant : 543 comparaisons, sur des données fictives ; seul Classer change, où une entrée classée en dépense montre ses achats. Avec liens : somme des mois, semaines, postes, année, calendrier, rechargement, import refait, restauration, opérations identiques, suppressions et annulations. Des liens au hasard, vers la même catégorie ou une autre, comparent le mois, l'année, les postes, les semaines, le calendrier et la liste. Chaque règle cassée une fois et signalée. Dans Edge, à 1280, 375 et 320 px, clair et sombre, Galet et Marine, au clavier, noms longs et vingt achats.
- **Pas vérifié** : un vrai téléphone, un lecteur d'écran, Firefox, Safari ; Sauge, Craie et Prune à l'œil ; un vrai relevé.

### 2026-12-25 — Comptes plus vivant, et ce qui compte ressort

- **Décidé sur captures (D110 à D114)**, pour que les chiffres importants se voient sans mettre de la couleur partout.
- **Comptes** : devant chaque gain, la barre de rendement du Journal, à l'échelle du plus fort rendement affiché.
- **Accueil** : l'écart du patrimoine est plus grand, vert à la hausse, rouge à la baisse. La courbe finit toujours en vert quand le patrimoine monte, et reste à l'encre quand il baisse.
- **Tiroir d'un poste** : à 320 px, le nom d'une sous-catégorie passe au-dessus de ses montants, qui débordaient à droite.
- **Petit dépassement** : dans l'écart jugé normal des Réglages, le chiffre est petit et à l'encre, la barre reste rouge. La même règle partout, revue des plafonds comprise ; un plafond à 0 € dépassé n'est jamais petit.
- **Patrimoine › Synthèse** : versé, autres comptes et crédit sont plus petits que les gains et l'évolution.
- **Avant la clôture, un gain cumulé garde son vert** : Comptes, la somme d'une fiche, et `Gains` de la Synthèse si la période compte un mois définitif. `Évolution`, l'accueil, l'épargne et le mois en cours du Journal restent sans vert.
- **Vérifié** : `check.mjs` aux quatre dates ; chaque règle cassée une fois et signalée. Dans Edge, à 1280, 375 et 320 px, clair et sombre, Galet et Marine, plus le daltonien pour Comptes et l'accueil. Comptes avec un rendement énorme, sans rendement, un seul compte, des noms longs, des millions, des archivés ; l'accueil avec un patrimoine et un écart à sept chiffres.
- **Pas vérifié** : un vrai téléphone, Firefox, Safari ; Sauge, Craie et Prune à l'œil.

### 2026-12-25 — un gain se voit autant qu'une perte

- **Décidé (D47 et D54 amendées) : le montant en euros porte le verdict**, en vert au-dessus de zéro, en rouge en dessous. Une perte était rouge, un gain était noir.
- **Où** : les gains de Comptes, de la fiche d'un compte, d'« Éditer les comptes », du bilan, de la Synthèse et du Journal ; l'épargne du mois ou de l'année au-delà de l'objectif ; la marge sous un plafond dans son tiroir ; l'avance sur l'indice, la réserve au-dessus de l'objectif et le rendement moyen d'Années.
- **De la couleur est aussi retirée** : un `%` à côté de ses euros reste gris, même négatif, et `Évolution` ne répète plus la tête du Journal. Une `Évolution` négative est rouge à la Synthèse, comme elle l'était déjà à la saisie, où elle n'est plus verte quand les comptes ont perdu.
- **Ce qui ne bouge pas** : aucun vert sur un relevé provisoire (D98), aucune couleur nouvelle, et la baisse du patrimoine reste neutre à l'accueil.
- **Vérifié** : `check.mjs` aux quatre dates ; la règle (gain, perte, zéro, provisoire, `%`) a été cassée une fois. Dans Edge, Comptes et Journal dans les cinq palettes, en clair, sombre et daltonien, à 1280 et 375 px, en hausse et en baisse ; la Synthèse, la fiche, « Éditer les comptes », Années et la réserve dans les cinq palettes, en clair et en sombre.
- **Pas vérifié** : un vrai téléphone, Firefox, Safari ; le bilan et le tiroir Marchés hors de Galet ; la Synthèse, la fiche, « Éditer les comptes » et les tiroirs en daltonien.

### 2026-12-25 — ajouter, archiver, supprimer un compte

- **Décidé (D109) : tout se fait dans « Éditer les comptes ».** `+ Ajouter un compte` ferme la liste, et le compte créé s'y ouvre. `Gérer`, sur le compte ouvert et dans sa fiche, porte Réglages, Archiver et, à part, Supprimer. « Clôturer » ne se dit plus que d'un mois.
- **Pourquoi** : ajouter était sur un écran, clôturer et supprimer dans un tiroir de réglages, et « clôturer » avait deux sens.
- **Archiver met le compte à 0.** L'argent retiré est rempli d'avance. Avant, un compte fermé sans être mis à 0 restait compté dans le patrimoine, à sa dernière valeur. Le message `Annuler` rend la valeur, le versement et l'état d'avant.
- **Tranché au plus simple** : rouvrir garde le 0 et le retrait ; archiver depuis un mois passé s'ouvre au dernier mois saisi, pour n'effacer aucune valeur ; un compte ouvert après le mois affiché s'ouvre dans son premier mois ; un compte hors rendement sans versement n'a pas de champ de retrait.
- **Rien n'est corrigé en silence** : un compte déjà fermé avec une valeur garde cette valeur, et compte encore dans le patrimoine. `Rouvrir` puis `Archiver` le met à 0.
- **Vérifié** : `check.mjs` aux quatre dates ; les règles ajoutées ont été cassées une fois. Dans Edge, à 1280 et 375 px : le menu au clavier, `Échap`, le focus, les cibles de 44 px, rien d'écrit à l'ouverture, `Annuler` qui rend l'état exact.
- **Pas vérifié** : un vrai téléphone et son clavier, Firefox, Safari, un lecteur d'écran, un navigateur sans menu natif autrement que par le script.

### 2026-12-25 — les logos dans leurs vraies couleurs

- **Un logo a partout ses vraies couleurs et son fond officiel**, comme dans une opération ouverte : Opérations, Classer, Postes, plafonds, tiroirs. Demandé par l'utilisateur, à la place de la version assourdie qui se fondait dans l'écran (D56).
- **Plus grand dans son carreau** : 19 px sur 24, au lieu de 17, pour les logos faits d'un mot. Un filet fait le bord d'un fond blanc en clair et d'un fond noir en sombre.
- **Une ligne grisée garde un logo effacé à moitié** : un doublon écarté, un groupe déjà classé. Un virement n'a pas de logo.
- **Un seul dessin** à toutes les tailles. Les bornes de couleur, et la teinte que les logos évitaient dans chaque palette, sont parties.
- **Contrepartie** : en sombre, un logo sur fond blanc est ce qu'une ligne a de plus clair. Une quinzaine d'enseignes au dessin pâle (jaune, vert clair) se lisent mal sur leur blanc officiel ; le nom est toujours à côté.
- **Vérifié** : `check.mjs` aux quatre dates, chaque règle cassée une fois ; avec le vrai fichier, dans Edge à 1280 et 375 px, clair et sombre, sur des opérations inventées.
- **Pas vérifié** : un vrai téléphone, Firefox, Safari.

### 2026-12-25 — la piste de Classer au téléphone

- **Au téléphone, en Marine claire, la part qui reste à classer se voit de nouveau** sous le compteur. Elle avait la couleur de son fond, à 1,05 de contraste ; elle est à 1,10, comme la piste des Comptes sur le même panneau. Les autres palettes sont entre 1,26 et 1,30, et Marine sombre à 1,14.
- **Vérifié** : `check.mjs` aux quatre dates, la règle cassée une fois ; contrastes mesurés dans Edge, à 1280 et 375 px, dans les cinq palettes, clair et sombre.

### 2026-12-25 — deux abonnements chez le même commerçant

- **Dans Classer, un montant habituel a sa propre ligne** (D108). Deux abonnements chez un opérateur tombaient dans un seul groupe, à décocher puis à classer en deux fois. Ils font deux lignes dans `Habituelles`, un clic chacune.
- **La règle** : chez un commerçant à plusieurs catégories, le montant est à 5 % près celui des deux dernières opérations voisines, et elles sont dans la même catégorie. Après une erreur, corriger les deux dernières suffit.
- **Rien n'est classé sans validation.** Le reste du commerçant garde son groupe, et chaque catégorie sa couleur.
- **Contrepartie** : un commerçant ordinaire dont un montant tombe par hasard près de deux autres a parfois une ligne de plus.
- **« Annuler » retrouve l'opération, plus la clé du groupe** : un relevé importé entre-temps peut refaire les groupes.
- **Vérifié** : `check.mjs` aux quatre dates, chaque règle cassée une fois ; dans Edge à 1280 et 375 px, clair et sombre.

### 2026-12-25 — les palettes, après une revue des pages entières

- **En sombre, la marque ne passe plus devant les chiffres.** Prune perd son rose bonbon, l'onglet ouvert de Marine n'est plus un aplat bleu, le bouton principal de Craie n'a plus l'air désactivé.
- **Deux sens ne se ressemblent plus** : les liens de Sauge sombre s'écartent du vert d'un gain. En mode daltonien, l'à faire de Craie n'est plus bleu, et le neutre de Marine non plus.
- **Des teintes plus calmes** : aplats verts plus ternes en sombre, « à faire » moins criard en Galet, Sauge et Craie, neutre de Galet moins lavande, fond de Marine sombre un peu plus bleu, tuiles de Craie sombre sans pointe de vert. La piste de l'avancement des Comptes se voit sur le panneau de Marine claire ; au téléphone, où elle est posée sur la page, elle ne change pas.
- **Contrepartie** : mode daltonien éteint, un deutéranope sépare un peu moins le vert du rouge en Marine et Craie sombres. Allumé, rien ne change.
- **Accepté par l'utilisateur** sur images. Valeurs dans `DESIGN.md`, règle en D107.
- **Vérifié** : `check.mjs` aux quatre dates, neuf règles cassées une fois ; dans Edge, Budget › Mois (Synthèse, Postes, Opérations), Classer et un tiroir en sombre dans les cinq palettes, et le téléphone dans les deux thèmes.
- **Pas vérifié** : un vrai téléphone, un vrai écran de daltonien (la vision est simulée par le calcul).

### 2026-12-25 — « Éditer les comptes »

- **Dans Patrimoine › Comptes, `Modifier novembre` devient `Éditer les comptes`**, un bouton plein, à la place et à la taille de `Saisir` et `Clôturer`. Demandé par l’utilisateur : le lien ne se voyait pas. L’écran ouvert dit le mois en tête.
- **Rien d’autre ne change** : même action, et `Saisir`, `Clôturer` et `Valider` restent tels quels.
- **Vérifié** : `check.mjs` aux quatre dates, la règle cassée une fois ; dans Edge, un mois clôturé et un mois rempli avant sa clôture, à 1280 et 375 px, clair et sombre.
- **Pas vérifié** : un vrai lecteur d’écran.

### 2026-12-25 — le mode d'emploi du Journal

- **Sous la grille du Journal, la phrase tient de nouveau sur une ligne.** Elle s'écrivait un mot par ligne : l'aide des Réglages, ajoutée le même jour, portait le même nom dans le style.
- **Vérifié** : `check.mjs` aux quatre dates, la règle cassée une fois ; dans Edge à 1280 px.

### 2026-12-25 — cinq palettes, une couleur par sens

- **Galet, Marine, Sauge, Craie et Prune remplacent Graphite, Pétrole, Encre et Sapin** (D30). Galet par défaut. Un ancien choix se lit encore, dans l'appli comme dans une sauvegarde : Graphite et Pétrole donnent Galet, Encre donne Marine, Sapin donne Sauge.
- **Le gris ne dit plus « bien »** (D107). Il représentait à chaque fois le bon, surtout au Journal et dans la synthèse du Patrimoine. Bon, mauvais, neutre, à faire et marque ont chacun leur couleur, la même partout. Les montants reçus et la marge d'un poste sont du même bon.
- **L'anneau d'épargne sous l'objectif reste neutre** : un avancement n'est pas un verdict.
- **Le mode daltonien** donne le même bleu et le même orange dans les cinq palettes, cases du Journal et de l'Année comprises. En Marine sombre, la marque s'éclaircit pour ne pas dire le bon.
- **Une palette ne change plus que les couleurs** : Geist partout, la même finition de panneau. La seconde police est partie du fichier.
- **Trois écarts avec les images** : la marque de Sauge sombre, presque du même vert que le bon, est plus pâle ; l'onglet ouvert de Prune sombre est un ton sourd au lieu d'un aplat rose ; deux couleurs de texte sont un peu plus foncées pour se lire partout.
- **Vérifié** : `check.mjs` aux quatre dates, avec les contrastes et l'écart entre deux sens dans les vingt combinaisons ; dix-huit règles cassées une fois. Dans Edge, le contraste de chaque texte de vingt et un écrans et tiroirs, hors Trophées, dans les cinq palettes, clair, sombre et daltonien à 1280 px, clair et sombre à 375 px : 4,5:1 partout. Pages entières regardées.
- **Pas vérifié** : un vrai téléphone, Safari, Firefox, une personne daltonienne.

### 2026-12-25 — un nombre n'est pas un commerçant

- **Quand la banque met un nombre dans la colonne du commerçant, l'appli affiche le nom lu dans le libellé.** Elle écrivait `12 5` à la place de l'enseigne. Le logo suit ce nom.
- **Rien d'autre ne bouge** : ni le classement, ni les règles, ni les charges fixes. Une liste par commerçant regroupe encore par ce nombre : une enseigne peut y avoir plusieurs lignes, et deux achats du même montant une seule.
- **Limite** : une opération renommée à la main avec des chiffres seuls reprend le nom de son libellé.
- **Vérifié** : `check.mjs` aux quatre dates, trois règles cassées une fois.

### 2026-12-25 — les plafonds, un seul parcours

- **Une catégorie par écran, par mois et par an côte à côte** (D106). Les deux s'activent ensemble ; `Sans plafond` est le troisième choix, sans graphique.
- **`Rééquilibrer` et `Épargner plus` sont retirés**, avec leur code. Le premier était illisible, le second proposait deux opérations. Un brouillon laissé dans l'un d'eux est perdu ; aucun plafond validé ne bouge.
- **L'épargne si les plafonds sont tenus est en grand, en haut**, avec ce que la catégorie en cours y apporte.
- **`Revoir mes plafonds` est le bouton principal de la synthèse**, à côté de l'état de la revue. Les Réglages disent la même chose : jamais revus, interrompue, ou il y a combien de mois, avec un point d'alerte si c'est à faire.
- **Un plafond par an qui ne limite rien** (douze fois celui du mois ou plus) est dit `Inutile` et n'est plus enregistré.
- **Changer un seul plafond ne date plus la revue**, et une catégorie aux deux rythmes compte pour une.
- **Une enseigne s'ouvre sur `Déplacer vers`** : les cases cochées se comprennent. Dans la colonne, son logo, ou son nom sur deux lignes.
- **Vérifié** : `check.mjs` aux quatre dates, vingt-trois règles cassées une fois ; dans Edge, données fictives, de 320 à 1920 px : aucun défilement de la revue à 1280 × 800 ni à 1366 × 768, noms de 40 caractères avec 0, 2 et 5 logos, montants à cinq chiffres, vingt-huit catégories, sans revenu, sans objectif, sombre, daltonien ; à la souris et au clavier.
- **Pas vérifié** : un vrai téléphone, Safari, Firefox, un vrai lecteur d'écran.

### 2026-12-25 — PayPal a son logo

- **Quand le nom affiché est PayPal, son logo aussi** (D56). Il n'en avait jamais, comme tout moyen de paiement. Un magasin payé par PayPal garde son logo, ou aucun ; un virement n'en a pas ; les autres moyens de paiement et les banques ne changent pas. Ni le classement ni les calculs ne bougent.
- **L'appli attend la version 3 de `logos.json`.** La version 2 sert encore, et les Réglages proposent la nouvelle.
- **Vérifié** : le contrôle des logos au 21 décembre, 13 libellés fictifs, cinq règles cassées une fois.
- **Pas vérifié** : le fichier version 3, pas encore prêt.

### 2026-12-25 — Postes : réussi d'un côté, raté de l'autre

- **Une ligne par plafond, de part et d'autre d'un trait** (D105). À droite, ce qui dépasse, en premier et en plus gros ; à gauche, la marge. L'ancienne liste mettait tout sur une même barre, par montant.
- **Une marge n'est sûre qu'à la clôture** : avant, elle est en tirets et dit `reste 89 €`. Rien n'est coché d'avance.
- **Une barre énorme n'écrase plus les autres** : elle est coupée, son chiffre reste entier.
- **0 € dépensé n'est pas une réussite** : ces plafonds sont à part, sans vert.
- **L'écart à un plafond n'a plus de centimes**, dans les tiroirs du mois et de l'année non plus : `+0,40 €` contredisait un plafond tenu.
- **Vérifié** : `check.mjs` au 21 décembre, neuf règles cassées une fois ; dans Edge, 35 cas fictifs de 320 à 1920 px, clair, sombre et daltonien, montants à cinq chiffres : aucun chiffre ne touche un nom.
- **Pas vérifié** : un vrai téléphone, un vrai lecteur d'écran.

### 2026-12-25 — les logos à jour se voient

- **Une coche suit la version quand le fichier est à jour** : dans le tiroir, sur la ligne des Réglages et dans la configuration. Rien ne le montrait.
- **Un import réussi ferme le tiroir**, une fois le fichier vraiment gardé par le navigateur. Le message dit `à jour`, ou `Mise à jour disponible` si le fichier choisi est ancien. Un import refusé laisse le tiroir ouvert.
- **Vérifié** : les contrôles des logos, au 21 décembre, cinq règles cassées une fois ; dans Edge à 1280 et 375 px, un vrai import de fichier, ancien puis à jour.

### 2026-12-25 — Opérations : le montant près du nom, le calendrier à côté

- **Le montant suit le nom** (D104), puis la catégorie. Sur un écran de 1920 px, 1120 px séparaient le nom du montant, 180 maintenant ; à 1280 px, 480 et 183. La liste fait 860 px au plus sous 1500 px. Le téléphone ne change pas.
- **À partir de 1500 px, le calendrier du mois est entre la liste et le bilan.** Il suit la recherche et les filtres. Un jour et ses lignes se montrent ensemble, dans les deux sens, à la souris et au clavier. Un clic garde ce jour seul. En dessous de 1500 px, il n'y est pas ; celui d'un poste choisi reste dans le bilan.
- **Un jour sans dépense qui a une opération** porte un point : un revenu, un virement interne ou une opération à classer.
- `En double` suit la même présentation ; ses catégories au choix passent sous le nom.
- **Vérifié** : `check.mjs` aux quatre dates, le contrôle du calendrier au 21 décembre seulement, dix règles cassées une fois ; dans Edge de 320 à 2560 px, avec et sans logos, au clavier et à la souris ; avec 200 opérations, l'écran se redessine en 40 ms et un survol en 7 ms.
- **Pas vérifié** : un vrai téléphone, un écran tactile de plus de 1500 px, Safari, Firefox, un vrai lecteur d'écran.

### 2026-12-25 — les logos dans toutes les listes de commerçants

- **La liste `Commerçants` de Postes n’avait pas de logo** : un oubli, les tiroirs l’avaient. Même oubli dans le tiroir d’une semaine, dans `Charges fixes` et dans `À vérifier`. Même carreau partout : le logo, sinon l’icône de la catégorie, sinon l’initiale ; sans fichier de logos, l’écran d’avant.
- **Restent sans logo** : les sources de revenus, qui ne sont pas des enseignes, et les lignes d’un fichier en cours de lecture.
- **Vérifié** : `check.mjs` aux quatre dates, lancé après coup, trois règles cassées une fois ; dans Edge de 375 à 1920 px, avec des logos inventés : une ligne garde sa hauteur, sauf un nom long qui passe sur deux lignes, et le bilan ne défile pas à 1280 × 800.

### 2026-12-25 — Années, une seule moyenne

- **Le montant `moyenne` est retiré**, avec son trait et son aplat (D103). Il y avait deux moyennes sur le même écran, et celle-là laissait de côté les années incomplètes sans le dire. Restent le rendement par an, les barres et le tableau.
- **Vérifié** : `check.mjs` aux quatre dates, lancé après coup, l’échelle des barres comprise ; dans Edge à 1280 et 375 px.

### 2026-12-25 — Marchés, choisir l’indice comparé

- **La courbe ne se comparait qu’au MSCI World.** Un clic sur un indice de la liste en fait la référence : courbe, intervalle, grand écart (D102). Chaque valeur est cerclée, la choisie est pleine : c’est ce qui dit que la ligne se clique.
- **Le MSCI World revient à chaque ouverture.** Le choix tient quand la période change, sauf si l’indice y manque. L’encart de la Synthèse ne bouge pas.
- **L’écart est la différence des deux pourcentages affichés.** Il pouvait en différer d’un dixième.
- **Vérifié** : `check.mjs` aux quatre dates, lancé après coup, six règles cassées une fois ; dans Edge à 1280 et 375 px, clair et sombre, souris et clavier : rien ne bouge autour, le focus reste sur la ligne.

### 2026-12-25 — de l’année au mois, le même onglet

- **Revenir à `Mois` ouvrait toujours la Synthèse.** Postes puis `Année` puis `Mois` rend Postes ; de même pour Opérations, avec sa recherche. Retenu dans l’écran, pas dans la sauvegarde : une page rechargée sur l’Année repart de la Synthèse.
- **Une case de l’année et une adresse écrite passent devant.**
- **Vérifié** : `check.mjs` aux quatre dates, lancé après coup, une règle cassée une fois.

### 2026-12-25 — un écart de 0 € n’est plus un dépassement

- **`+<1` signalait un mois tenu, dans la grille de l’Année.** Un dépassement se juge maintenant sur les montants affichés, arrondis à l’euro (D101) : plus de couleur, plus de texte, et il ne compte plus dans `N mois au-dessus`.
- **La même règle partout.** L’accueil, la Synthèse, Postes, les tiroirs et les plafonds signalaient un écart d’un centime ; les trophées aussi comptaient ce mois comme raté. Un mois tenu ici est tenu là. Un trophée ne peut qu’être gagné, jamais perdu. Les confettis suivent le taux d’épargne et ne changent pas.
- **Dans un tiroir**, l’écart exact reste écrit (`+0,40 €`), sans couleur.
- **Vérifié** : `check.mjs` aux quatre dates : un poste, une charge fixe et une sous-catégorie, de 0 à 1 € au-dessus, sur neuf lectures du même mois ; deux règles cassées une fois.

### 2026-12-25 — deux réglages expliqués

- **`Écart jugé normal` et `Doublons, écart admis` ne disaient pas ce qu’ils font.** Un `?` à côté de leur nom ouvre une bulle : deux phrases, avec un exemple calculé sur la valeur réglée. Elle s’ouvre au clic, au doigt et au clavier, jamais au survol ; Échap et un clic ailleurs la ferment.
- **`Doublons, écart admis` s’appelle `Doublons à l’import`** : c’est là qu’il sert.
- **Vérifié** : `check.mjs` aux quatre dates, l’exemple comparé à ce que l’import décide, six règles cassées une fois ; dans Edge à 1280 et 375 px, clair et sombre, souris et clavier.
- **Pas vérifié** : vrai lecteur d’écran, vrai téléphone, Safari, Firefox. Un navigateur sans bulle native montre le texte sous le nom.

### 2026-12-25 — les opérations comptées deux fois

- **Deux relevés qui se chevauchent pouvaient compter deux fois les mêmes opérations**, avant que l’import les reconnaisse. L’accueil le dit maintenant en premier : leur nombre, le montant en trop et le mois. `Vérifier` ouvre Opérations sur un filtre `En double`.
- **Le relevé qui en porte le plus fait foi** : deux cafés le même jour dans un seul relevé restent deux cafés. Une saisie à la main n’est pas un relevé. Au-delà de trois ans, rien n’est demandé.
- **Tu tranches.** Chaque ligne est cochée ; décochée, elle dit `Deux vrais achats`. Si les deux n’ont pas la même catégorie, tu choisis. Les dépenses du mois après retrait suivent les cases. Rien n’est retiré avant le bouton.
- **Retirer n’efface rien** : l’opération devient un doublon, `Annuler` remet tout. Un versement de patrimoine lié passe à l’opération gardée ; si les deux avaient le leur, un seul reste.
- **Ce qui est gardé n’est plus redemandé**, même après une sauvegarde restaurée ou un nouvel import. Une copie de plus l’est.
- **Vérifié** : `check.mjs` aux quatre dates, trente-deux règles cassées une fois ; dans Edge, les quatre styles, clair, sombre et daltonien, avec et sans logos, 1, 28 et 120 lignes, de 375 à 1920 px, au clavier ; aucun texte ne se chevauche. Sur des données réelles, en mémoire, le compte attendu.
- **Pas vérifié** : vrai lecteur d’écran, vrai téléphone, Safari, Firefox.

### 2026-12-25 — la première revue des plafonds passe devant

- **À l’accueil, la revue des plafonds attendait derrière tout ce qui restait à classer ou à importer** : elle ne se voyait jamais. Tant qu’elle n’a pas été faite une fois, elle passe devant les autres tâches du Budget. Terminée, ou remise d’un clic sur `Plus tard`, elle reprend sa place, la dernière.
- **Sans trois mois complets de dépenses**, il n’y a rien à recommander : elle ne passe pas devant.
- **Vérifié** : `check.mjs` aux quatre dates, sept règles cassées une fois ; dans Edge à 1280 et 375 px, au clavier, puis page rechargée ; stockage plein, rien ne change.
- **Pas vérifié** : vrai téléphone, Safari, Firefox.

### 2026-12-25 — version 2 des logos

- **L’appli attend la version 2 de `logos.json`** (`LOGO_VERSION`), qui ajoute des enseignes et des noms de banque. Avec la version 1, les logos restent affichés ; les Réglages disent `Mise à jour disponible`, et l’étape Logos de la configuration propose le nouveau fichier.
- **Vérifié** : `check.mjs` aux quatre dates, avec un fichier de la version d’avant ; la règle cassée une fois.
- **Pas vérifié** : le dépôt du nouveau fichier dans le dossier partagé, qui se fait à la main.

### 2026-12-25 — le logo de la banque sur tous ses frais

- **Le logo ne sortait que sur une partie des frais.** Deux causes : le nom de la banque, écarté parce qu’il ne dit pas où va l’argent, et un relevé sans commerçant, où le nom commence par « frais ». Sur une ligne de frais, la banque se cherche maintenant par son nom, puis par le libellé sans le mot de frais.
- **Rien d’autre ne change** : une enseigne qui n’est pas une banque, un virement, un retrait.
- **Vérifié** : `check.mjs` aux quatre dates avec des noms fictifs, six règles cassées une fois ; sur un relevé réel, en mémoire, toutes les lignes de frais ont leur logo avec la version 2 du fichier.
- **Pas vérifié** : les libellés de frais des autres banques.

### 2026-12-25 — la configuration continue après une sauvegarde restaurée

- **Restaurer une sauvegarde pendant la configuration menait droit au récapitulatif** : ni logos, ni épargne. C’était écrit ainsi, et c’était une erreur : les logos ne sont jamais dans une sauvegarde. La configuration reprend maintenant aux Logos s’ils manquent ou sont vieux, puis à l’Épargne, déjà remplie. Avec le patrimoine seul, le récapitulatif.
- **La revue des plafonds** : due après une sauvegarde de l’ancien site, pas après celle de la nouvelle appli. C’était déjà le cas ; un contrôle le garde.
- **Vérifié** : le défaut reproduit avant la correction ; `check.mjs` aux quatre dates, avec les deux sortes de sauvegarde, entière, budget seul et patrimoine seul, `Plus tard`, et une restauration depuis les Réglages ; neuf règles cassées une fois ; le parcours fait dans Edge à 1280 et 375 px.
- **Pas vérifié** : vrai téléphone, Safari, Firefox.

### 2026-12-25 — Opérations, du 1er à la fin du mois

- **Budget › Mois › Opérations se lit dans l’ordre du mois**, le 1er en tête. Demandé par l’utilisateur. Seule cette liste change ; dans un même jour, l’ordre du relevé reste.
- **Vérifié** : `check.mjs` aux quatre dates, sur chaque mois des trois jeux de données, la règle cassée une fois ; le filtre d’un jour, la recherche et le retour d’un tiroir ne dépendent pas de l’ordre.
- **Pas vérifié** : vrai téléphone, Safari, Firefox.

### 2026-12-25 — trois retours d’essai sur de vraies données

- **Rien à classer au-delà de trois ans** (D99). Demandé par l’utilisateur : de très vieilles opérations remontaient. Elles restent dans leur mois, sans être classées ni effacées.
- **Classer : la date passait sur le libellé** dès qu’elle portait l’année. La colonne s’élargit. Les données fictives n’avaient pas ce cas, un commerçant à plusieurs opérations de plus d’un an : il est maintenant dans `check.mjs`.
- **La banque a son logo sur ses propres frais.** Elle n’en a jamais ailleurs, un virement ne dit pas où va l’argent ; mais des frais, c’est elle qui les reçoit.
- **Vérifié** : `check.mjs` aux quatre dates, chaque règle cassée une fois ; Classer regardé dans Edge avec un commerçant à plusieurs opérations de plus d’un an, dans les quatre styles, en clair ou en sombre, et en mode daltonien, à 1280 et 375 px ; les chevauchements de texte cherchés à la mesure sur chaque écran : aucun ne se voit.
- **Pas vérifié** : les tiroirs et les fenêtres dans cette mesure ; vrai téléphone, Safari, Firefox.

### 2026-12-25 — les montants reçus en couleur dans Opérations

- **Budget › Mois › Opérations : un montant reçu prend la couleur du positif**, verte, ou bleue en mode daltonien. Demandé par l’utilisateur : revenus et dépenses ne se distinguaient pas d’un coup d’œil. Les revenus sont les moins nombreux, eux seuls prennent la couleur.
- **Tout argent reçu**, remboursement classé dans une dépense compris. Un virement interne et un doublon restent gris : ils ne comptent pas. Le `+` reste, la couleur n’est pas seule à le dire.
- **Vérifié** : `check.mjs` aux quatre dates, la règle cassée deux fois ; dans Edge, quatre styles, clair, sombre et daltonien (en Graphite), à 1280 et 375 px.
- **Pas vérifié** : lecteur d’écran, vrai téléphone, Safari, Firefox.

### 2026-12-25 — les documents avant la mise en ligne (lot L13)

- **Aucun renvoi vers un fichier absent.** Les maquettes, les rapports et les lots ne sont pas publiés (D85) : les documents et les commentaires du code citent maintenant la décision ou l’écran.
- **Aucune mesure tirée de vraies données.** Les règles gardent leur raison, sans le chiffre.
- **Ce fichier dit comment se servir de l’appli d’aujourd’hui** ; `TODO.md` ne garde que ce qui reste.
- **Trois égalités de plus dans `check.mjs`** : rendement depuis le début (Synthèse et Comptes), variation du mois (Accueil et Journal), nombre à classer (Accueil et Classer).
- Rien ne change dans l’appli.
- **Vérifié** : `check.mjs` aux quatre dates ; 7 sabotages, tous vus ; le code de `index.html` est identique hors commentaires. La publication a été répétée sur une copie jetable : contrôles passés sans les dossiers retirés, 14 écrans ouverts dans Edge avec deux jeux fictifs, par un serveur et d’un double-clic, à 1280 et 375 px.
- **Pas vérifié** : la mise en ligne elle-même, vrai téléphone, Safari, Firefox, lecteur d’écran.

### 2026-12-25 — le relevé de patrimoine provisoire (lot L13)

- **Saisir ses comptes avant la fin du mois montre la tendance, sans rien clôturer** (D98). Demandé, puis choisi sur maquette. Jusqu’ici la valeur comptait comme définitive et le mois n’était plus redemandé.
- **Le pointillé dit provisoire**, comme pour l’épargne estimée : dernier segment de la courbe, coche, case du Journal. La date du relevé remplace la fin de mois.
- **La clôture se calcule sans réseau** : dernier jour de bourse du mois, 17 h 35, 14 h 05 un 31 décembre, heure de Paris. L’accueil redemande alors le mois ; `Valider` suffit si le montant n’a pas changé.
- **Un mois provisoire** compte dans les montants, mais ne donne ni record, ni palier, ni jalon, ni bilan. L’écart au MSCI World s’arrête au dernier mois définitif.
- **Valeurs déjà saisies** : provisoires si l’appli s’ouvre avant la clôture du mois en cours. Après, rien ne le dit : elles restent définitives.
- **Limite connue** : certains fonds publient leur valeur un ou plusieurs jours plus tard, et une saisie du 5 relève la valeur du 5.
- **Vérifié** : `check.mjs` aux quatre dates ; 47 sabotages, tous vus ; dans Edge, le parcours entier à la souris et au clavier, quatre styles, clair et sombre, mode daltonien, à 1280, 768 et 375 px.
- **Pas vérifié** : lecteur d’écran, vrai téléphone, Safari, Firefox, données réelles.

### 2026-12-25 — l’épargne estimée de fin de mois (lot L13)

- **Budget › Mois montre ce qui restera à la fin du mois en cours** (D97) : Revenus − Dépenses à ce jour − Fixes à venir − Habituelles à venir = Épargne estimée. Demandé, puis choisi sur maquette. Points et traits distinguent l’estimé du réel. Un mois terminé ne change pas.
- **L’épargne à ce jour n’est plus affichée pendant le mois** : elle oubliait ce qui reste à payer.
- **Salaire pas encore arrivé** : la médiane des trois mois d’avant, sous le nom `Revenus habituels`, et `Indiquer`. Dès que les neuf dixièmes sont là, c’est le montant reçu qui compte : un salaire un peu plus bas n’est pas gonflé.
- **La fin de mois estimée suit l’habitude**, et non plus le rythme du mois : un gros achat du 1er se répétait chaque jour. Le même calcul sert au bilan, au Cumul et au tiroir d’un poste. Sans mois passé, le rythme reste.
- **Vérifié** : `check.mjs` aux quatre dates ; 19 sabotages, tous vus ; mois terminés identiques avant et après ; dans Edge, quatre styles, clair et sombre, mode daltonien, montants à cinq chiffres, de 320 à 1280 px.
- **Pas vérifié** : la justesse de l’estimation sur de vrais mois ; lecteur d’écran, vrai téléphone, Safari, Firefox.

### 2026-12-25 — le contrôle d’ensemble (lot L13)

- **Un compte s’ajoute partout dans le même tiroir** (D96). Depuis l’accueil, les Jalons et la configuration, une ancienne fenêtre comptait un compte courant ou un bien immobilier dans le rendement. L’import d’un tableur suit la même règle. Un compte déjà créé garde son réglage.
- **Budget › Année s’affiche trois à quatre fois plus vite** à 15 000 opérations : la liste des charges fixes se relisait à chaque poste.
- **Reprise d’historique au clavier** : une catégorie sans proposition ouvre sa recherche, curseur dedans.
- **Les messages du bas** entrent dans une zone déjà présente, pour que les lecteurs d’écran les annoncent.
- **Le menu `⋯`** ouvre le tiroir de l’opération dans un navigateur sans `popover`.
- **Les exemples chiffrés du journal d’avant la refonte** sont devenus des descriptions : certains venaient de vrais mois.
- **Vérifié** : `check.mjs` aux quatre dates ; 18 sabotages, tous vus ; 3 744 rendus identiques avant et après pour l’Année ; dans Edge à 1280 et 375 px.
- **Pas vérifié** : lecteur d’écran, vrai téléphone, Safari, Firefox.

### 2026-12-25 — plus d’opérations dans le bilan du mois

Les deux cartes sous l’épargne de Budget › Mois partent (D95) : c’étaient les plus grosses dépenses hors charges fixes, et rien ne le disait. Le détail reste dans Opérations et dans le tiroir d’un poste.

- Vérifié : `check.mjs` aux quatre dates ; le panneau du mois et celui de l’année dans Edge à 1280, 768 et 375 px.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran.

### 2026-12-25 — les exemples du code et du journal rendus génériques

Une catégorie inconnue d’un ancien tableur se demande une fois pendant la reprise : la correspondance écrite pour un seul libellé est partie. Vérifié : `check.mjs`.

### 2026-12-25 — Comptes, trois défauts et six points (lot L13)

- **Saisir un compte à rebours ne crée plus de fausse perte** (D89) : l’apport de départ suit la première valeur, l’écran le dit, `Annuler` le rend. Un montant tapé autre que la valeur et un mouvement de la banque ne bougent pas. Une saisie déjà faussée n’est pas corrigée seule : effacer le mois le plus ancien et le ressaisir suffit.
- **« Déjà versé en tout »** nomme le versement à la première valeur d’un compte : le champ porte le total, pas le mois.
- **Chercher une catégorie trouve aussi sa famille** : « santé » donne Pharmacie, après les noms qui répondent.
- **Le premier clic sur un résultat de recherche compte.** « rendement » tient sur une ligne en Synthèse ; « Remboursements » se lit en entier dans Classer.
- **« Dépenses ajustables par semaine »** : le titre dit ce qui est compté.
- **Le montant à dépenser par jour disparaît** (D94) : il ne servait à rien. La fin de mois estimée ne change pas.
- **Fin de Classer** : l’épargne s’affiche en euros, comme le reste de la colonne, et non en nombre d’opérations.
- **« Retirer la saisie »** d’un salaire compté deux fois s’annule.
- **Pas de projection avant douze mois de valeurs** (D90), sauf rendement réglé : un taux par an ne se déduit pas de quelques mois.
- **L’épargne à placer part du premier mois du budget** (D91) : un versement d’avant n’a pas d’épargne en face.
- **Un relevé relu n’ajoute plus de doublon masqué** (D92). Un achat identique de plus reste nouveau.
- **La fiche d’un compte montre sa dernière valeur** (D93), même si d’autres comptes manquent. Les totaux restent au dernier mois complet.
- **Vérifié** : `check.mjs` aux quatre dates ; 600 ordres de saisie au hasard ; 72 sabotages, tous vus ; dans Edge à 1280, 375 et 320 px.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles.

### 2026-12-24 — Deux mouvements corrigés (lot L13)

- **Charges fixes, « À vérifier »** : la barre avance et la question suivante se pose, comme dans Classer, avec la même fonction. Rien au clavier ni après un refus ; en mouvement réduit, l’opacité seule.
- **Reprise d’historique** : deux lignes de même enseigne et de même jour ont maintenant chacune leur nom, avec le montant. Le curseur qui glisse est celui qu’on touche.
- **Vérifié** : `check.mjs` aux quatre dates ; huit sabotages, tous vus ; dans Edge à 1280 px, les animations relevées à la souris, au clavier et en mouvement réduit.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran.

### 2026-12-24 — Reprise d’historique, dernière relecture (lot L13, partie 4)

- **Un achat que la banque date plus tard ne compte plus double** : sous un autre nom, le même montant se choisit à quatre jours près, au lieu d’un.
- **Une station-service ne se demande plus.** « Total Energies » ou « Total Access » s’importe ; « Total », « Total Courses » et « Sous-total » restent demandés, même avec une catégorie.
- **Un relevé dans une autre devise se lit** si elle est la même partout. Sinon, les lignes d’une autre devise sont annoncées illisibles.
- **Un salaire sans catégorie garde son sens** dans un tableur aux dépenses en positif, si l’appli le reconnaît. Il reste à classer, et son mois n’est plus demandé dans « Mois sans revenu » ; si ce revenu était déjà saisi, la ligne se choisit. Sinon : « Aucun revenu reconnu parmi ces montants ».
- **« Déjà importé le 24 déc. 2026 »** se lit à l’ouverture du même fichier, avant tout choix. Le jour s’écrit dans le nom de l’import : le schéma de stockage n’a pas changé.
- **L’accueil en panne ne laisse plus une page vide** : un message fixe, `Copier le détail` et `Récupérer le fichier brut`. Le message d’un autre écran s’affiche aussi quand une petite fenêtre est ouverte.
- **Vérifié** : `check.mjs` aux quatre dates ; quatre-vingt-dix-neuf sabotages, tous vus ; les 45 tableurs inventés et 22 relevés ordinaires, sans changement ; dans Edge à 1280 et 375 px.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, vrais exports.

### 2026-12-24 — Demander plutôt que deviner (lot L13, partie 4, relecture)

- **Une relecture avec 45 tableurs inventés** a trouvé des chiffres faux que la reprise ne disait pas. En cas de doute, l’appli pose maintenant la question, ou montre la ligne comme illisible.
- **Un mois déjà importé ne compte plus double** quand le tableur nomme les enseignes autrement : le même montant, à un jour près, se choisit. De même pour un relevé importé après la reprise. Entre deux relevés, rien ne change.
- **Quatre questions de plus**, seulement si elles se posent : des dépenses écrites en positif, le jour ou le mois d’abord, les lignes « Total » (un total, ou une station-service), un salaire du fichier dans un mois au revenu déjà saisi.
- **Un montant ambigu ne se devine plus**, dans une reprise comme dans un relevé : « 2.100 » se lit d’après les autres montants du fichier, sinon il est illisible. Les colonnes « Montant débit » et « Montant crédit » sont reconnues. Les champs de l’appli n’ont pas changé.
- **« Plus tard » disparaît** là où l’appli ne saurait pas y revenir : il reste pour une catégorie et pour les revenus à remplir.
- **Aussi** : les enseignes retenues ne viennent que du fichier ; recharger la page prévient si un choix est fait ; `Annuler` rend un revenu tapé ou un doublon basculé ; « 3 janv. 2024 », un titre au-dessus des colonnes et les fichiers d’un vieux Mac se lisent.
- **Vérifié** : `check.mjs` aux quatre dates ; soixante et onze sabotages, tous vus ; les 45 fichiers rejoués au centime, plus aucun faux en silence ; 22 relevés ordinaires comparés à l’appli d’avant ; la vitesse à 15 000 opérations, inchangée ; dans Edge à 1280, 375 et 320 px, rechargement compris.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, vrais exports d’Excel ou de Google Sheets.

### 2026-12-24 — La deuxième relecture (lot L13, parties 2 et 3)

- **Une écriture refusée ne fait plus perdre d’élément illisible.** Stockage plein, une valeur ressaisie à sa place sortait de la liste ; l’enregistrement suivant effaçait l’ancienne. La liste revient maintenant avec le refus, partout.
- **Un écran qui s’arrête ne laisse plus une page vide.** L’accueil s’ouvre, avec « Cet écran ne s’ouvre pas » et `Copier le détail`, sans aucune donnée dedans.
- **Deux éléments de même identifiant** ne se confondent plus : celui qui ne se lit pas reste dans le stockage, et son champ ne va pas sur l’autre.
- **L’export dit** qu’un crédit au début illisible n’y est pas compté.
- **Réglages et annulations refusés** reviennent en arrière. Une suppression à annuler offre `Réessayer` : ce qu’elle rend n’est plus nulle part ailleurs.
- **Charge fixe** : la réponse reste quand un nom de commerçant plus court apparaît puis disparaît. Deux réponses contraires ainsi réunies ne valent plus ni l’une ni l’autre ; la question revient une fois.
- **Le message du bas** ne couvre plus les boutons de Classer, ni `Terminé` dans la Saisie.
- **Vérifié** : `check.mjs` aux quatre dates ; trente-quatre sabotages, tous vus ; sur une base saine, le stockage est identique à l’octet ; à 15 000 opérations, l’accueil reste à 180 ms ; dans Edge, à 1280 et 375 px.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, stockage réellement plein.

### 2026-12-24 — Reprendre un historique, comme Classer (lot L13, partie 4)

- **Un ancien tableur s’importe sur un écran à lui.** À gauche, les catégories du fichier et ce qu’elles deviennent ; à droite, ce qu’il faut décider. La maquette « comme Classer », choisie parmi plusieurs (D88). L’ancien écran est supprimé.
- **Rien n’est classé sans être vu.** Les catégories reconnues se lisent et se changent avant l’import. Les inconnues se demandent. Le reste arrive dans Classer, là où l’appli le classait d’office par mot-clé.
- **Le fichier l’emporte sur les règles de l’appli**, pour ses opérations seulement, et l’écran montre où. Une correspondance gardée d’une ancienne reprise n’est plus qu’une proposition.
- **Un doublon probable se choisit.** Relire le même fichier n’ajoute plus rien.
- **Les revenus** : seuls les mois sans revenu se remplissent. Un salaire lu dans le fichier ne peut plus compter double.
- **Un fichier sans une seule dépense** le demande : ces montants sont-ils des dépenses ? Un tableur en anglais, mois avant jour, se lit juste.
- **Rien ne se perd** : ni Échap, ni Retour, ni une erreur n’effacent les choix faits. Tout s’écrit d’un coup, à la fin, ou pas du tout.
- **L’appli retrouve sa vitesse** : à 15 000 opérations, l’accueil passe de 502 à 180 ms, le mois de 1 023 à 419. Le choix d’une charge fixe les avait ralentis.
- **Vérifié** : `check.mjs` aux quatre dates ; trente-trois sabotages, tous vus ; le total importé égal à celui du fichier, au centime ; 5 000 lignes ; un fichier hostile ; dans Edge avec un vrai stockage, plein compris, de 320 à 1280 px, les quatre styles en clair et en sombre, au clavier et à la souris.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, vrais exports d’Excel ou de Google Sheets.

### 2026-12-24 — Dire si une charge est fixe ou ajustable (lot L13, partie 3)

- **Budget › Mois › Postes : « Charges fixes » s’ouvre.** Le tiroir liste les dépenses du mois, fixes ou ajustables, avec un interrupteur par commerçant et sous-catégorie. Le total bouge aussitôt. Choisi parmi huit maquettes (D87).
- **« 5 charges à vérifier »**, sous le bilan : les charges que l’appli a devinées fixes parce qu’elles reviennent. Une à la fois, avec ses douze derniers mois : `Charge fixe` ou `Ajustable`.
- **Une question ne se pose qu’une fois.** Confirmer enregistre aussi. La ligne disparaît quand tout est répondu, et ne revient que pour une charge nouvelle. Rien n’est demandé pour un loyer, l’énergie, les assurances ou les télécoms.
- **Une décision vaut partout** : mois, année, habitude, fin de mois, plafonds, Classer. Avant, une décision prise pour une sous-catégorie changeait les mois, pas la fin de mois ni les plafonds. Le total des dépenses ne change jamais.
- **Deux contrats d’un même commerçant** se décident séparément. Les anciennes décisions, prises pour tout le commerçant, sont toujours lues.
- **Une charge déclarée fixe sans rythme régulier** compte une fois payée ; elle n’est jamais annoncée « encore due ». Renommer une opération garde sa décision ; changer sa sous-catégorie, non.
- **Sans décision, aucun chiffre ne change** : mesuré sur les trois jeux d’exemple, aux quatre dates.
- **Vérifié** : `check.mjs` aux quatre dates ; vingt-quatre sabotages, tous vus ; dans Edge avec un vrai stockage, de 320 à 1280 px, les quatre styles en clair et en sombre, au clavier et à la souris ; rechargement, écriture refusée, import d’un mois de plus, sauvegarde et effacement du budget seul.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, stockage réellement plein.

### 2026-12-24 — La relecture des corrections (lot L13, partie 2)

- **Un champ facultatif illisible n’écarte plus un compte ou un crédit.** Un début de crédit tapé « 2025-3 » ou « 03/2025 », que l’appli en ligne enregistre tel quel, faisait disparaître la dette. Le mois est maintenant remis en forme ; sinon, seul le champ est mis de côté et compté. Un crédit au début illisible compte pour son capital entier jusqu’à la correction. Une sauvegarde qui contient ces champs se restaure.
- **Le bandeau se retire.** « Retirer » demande confirmation et propose le fichier brut avant. Corriger une valeur à sa place l’enlève aussi du compte, et l’ancienne ne revient plus.
- **L’export dit ce qui manque** : « Sauvegarde exportée, sans les 2 éléments illisibles. » L’effacement les compte aussi. Un export réussi ne cache plus que le stockage est plein.
- **Données illisibles en entier** : plus de « 0 opération » ni de point dans le menu. Le bandeau est seul, et un import s’arrête au clic.
- **Versement mensuel prévu** : il redevient négatif pour qui puise dans son épargne. L’appli le déduisait déjà ainsi.
- **Ouverture avec un élément abîmé** : 1,7 s au lieu de 5,1 sur 15 000 opérations. L’essai ne porte plus que sur l’accueil.
- **Vérifié** : `check.mjs` aux quatre dates ; trente sabotages, tous vus ; 936 bases abîmées une à une, aucun écran arrêté, rien de perdu ; dans Edge, à 1280, 375 et 320 px, clair et sombre.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, stockage réellement plein.

### 2026-12-24 — Les corrections d’avant la mise en ligne (lot L13, partie 2)

- **Des données illisibles ne sont plus jamais écrasées.** Un stockage coupé ouvrait une appli vide, et le premier clic effaçait tout. L’appli s’arrête maintenant d’enregistrer, le dit, et propose de récupérer le fichier brut, de restaurer une sauvegarde ou de repartir de zéro. De même pour des données d’une version plus récente.
- **Des données abîmées par endroits s’ouvrent quand même.** Une opération sans date ou un crédit sans capital lisible sort des écrans et des totaux ; un bandeau le compte. Rien n’est effacé : chaque enregistrement remet ces éléments à leur place, tels quels. Les règles sont celles de la restauration.
- **Une seule règle d’année** : de 1900 à l’an prochain, à la saisie comme à l’import. Une ligne écartée se compte et se montre. Une année absurde déjà enregistrée ne ralentit plus rien, et reste.
- **« Opération ajoutée. » ne s’affiche que si elle l’est.** Stockage plein ou fenêtre périmée : le tiroir reste ouvert, la saisie aussi. Pareil pour un doublon, une sous-catégorie, un compte, une année recopiée, une suppression.
- **Un virement classé en épargne** ne propose plus « Recompter » : aucun total n’en dépendait. Sa ligne s’ouvre de nouveau au clic, ce qu’un ancien style empêchait.
- **Réglages du Patrimoine et crédits** ont des bornes : pourcentages, mois, et pas de montant négatif. Le signe « − » que l’appli affiche se tape aussi. Échap rend l’ancienne valeur dans les Réglages ; dans un tiroir, il ferme et enregistre, comme avant.
- **Petits défauts** : le menu « ⋯ » se ferme avec Retour, « Nom manquant » part à la première frappe, « Sauvegarde impossible » part quand l’écriture reprend.
- **Période, unité, horizon, semaine ou cumul** s’annoncent comme des choix, plus comme des onglets. L’aspect et les flèches ne changent pas ; Tab s’arrête maintenant sur chaque choix.
- **Les très grands montants** s’écrivent court à partir de cent millions (`123,46 M€`, `27,40 Md€`), pour ne plus se toucher. Les montants courants ne changent pas.
- **Configuration** : la première étape compte les données déjà là (D86).
- **Vérifié** : `check.mjs` aux quatre dates ; chaque correction retirée fait échouer un contrôle ; chaque cas rejoué dans Edge avec un vrai stockage, à 1280 et 375 px ; 69 captures identiques avant et après pour les choix et les grands montants.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles, stockage réellement plein.

### 2026-12-24 — Un aperçu qui montre toute l’appli (lot L12, partie 4)

- **Configuration, étape Affichage** : à côté des styles, cinq morceaux de l’appli au lieu du seul accueil : l’anneau du mois, un marchand à trois catégories, le patrimoine et sa courbe, les dépassements, les gains et pertes par mois. Choisi parmi huit maquettes (D84).
- **Toujours des chiffres d’exemple**, même pour qui a déjà ses données : toutes les couleurs y sont à coup sûr. Rien de l’exemple n’est gardé.
- **Au téléphone**, quatre morceaux, moins sur un petit écran : les réglages et `Continuer` restent visibles sans défiler.
- **La vignette d’un style** montre aussi la couleur secondaire, dans la configuration et dans les Réglages.
- **Un défaut latent corrigé** : si l’exemple ne se construisait pas, l’objectif d’épargne disparaissait de la mémoire.
- **Vérifié** : `check.mjs` aux quatre dates, et chaque garantie retirée fait échouer un contrôle ; dans Edge, 13 tailles d’écran, les quatre styles en clair, sombre et daltonien, à la souris et au clavier. Changer de style redessine en 0,5 à 3,5 ms, contre 15 à 18.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles.

### 2026-12-24 — Six défauts du contrôle d’interface (lot L12, partie 3)

- **Un seul rendement déduit** : les Réglages lisaient le mois affiché par les Jalons, saisi à moitié, et le tiroir Projection le dernier mois complet. Sur l’exemple, −1,8 % contre −0,7 % par an. Les deux lisent maintenant le même mois.
- **Un réglage hors bornes ne passe plus** : 150 % ou −5 comme objectif d’épargne, 999 % comme écart jugé normal. L’ancienne valeur reste, et le message donne les bornes. Pour l’écart normal et les doublons, zéro est refusé : l’appli l’affichait et comptait 5. Une valeur hors bornes déjà enregistrée reste, et rien ne casse.
- **Créer une sous-catégorie sans nom** : l’erreur est sous le champ, avec le curseur dedans. Au téléphone, le message couvrait le champ.
- **Plafonds, « Ton foyer »** : `Terminer plus tard`, comme sur les autres étapes. La question « Qu’est-ce que tu veux faire ? » garde son seul retour au récapitulatif : c’est la maquette validée.
- **Budget › Opérations, au téléphone et en sombre** : « Classer » passe de 4,1 à plus de 9 pour 1.
- **Un nom par chose** : « Daltonisme » et « Choisir un fichier », partout.
- **Vérifié** : `check.mjs` aux quatre dates, chaque contrôle ajouté échoue sur l’ancienne version ; chaque défaut rejoué dans Edge avant et après, à 1280 et 375 px ; « Classer » mesuré dans les 16 combinaisons.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles.

### 2026-12-24 — Une couleur, un sens (lot L12, partie 2)

- **La palette est écrite et validée** : un tableau par style dans `DESIGN.md`, le même sens partout (D82).
- **Ce qui reste à faire** prend la couleur secondaire : le point du menu et les compteurs de Classer ne ressemblent plus à une alerte.
- **Budget › Année** : un dépassement ne se confond plus avec l’argent versé. Un petit reste terne, le plus fort ressort. Un premier dosage, plus soutenu, faisait crier un « +1 € ».
- **Le trait du plafond et de l’objectif** a la même encre partout, tiroirs compris. Ce qui reste à saisir dans les Comptes devient une piste grise.
- **Les Sous-catégories** perdent leurs onze couleurs, hors palette. Un interrupteur allumé et le contour du clavier ont une seule couleur.
- **Classer garde une couleur par catégorie** quand un marchand en a plusieurs : demandé, et protégé par `check.mjs`, qui refuse aussi une couleur en dur. Le bleu, le jaune et le vert étaient les mêmes partout ; ils s’accordent maintenant à chaque style.
- **La couleur secondaire s’écarte de l’alerte** en Pétrole, Encre et Sapin : le champ en cours de saisie avait l’air refusé. Graphite garde son vieux rose. Validé sur image.
- **Dans un tiroir, Tab garde la sélection du champ suivant** : « 3 » tapé dans un taux à 4,2 enregistrait 34,2 en silence.
- **Vérifié** : `check.mjs` aux quatre dates ; toutes les couleurs calculées de 1 611 états, à deux largeurs et dans les 16 combinaisons, avant et après : seuls les changements ci-dessus diffèrent.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, une vraie personne daltonienne, données réelles. Les Trophées gardent leurs couleurs, remises à leur refonte.

### 2026-12-24 — Le ménage d’après la refonte (lot L12, partie 1)

- **Ce qui ne servait plus est parti** : une fonction, un geste et un réglage sans appelant, les styles de l’ancien « Mois v2 » et des anciens tableaux. Le schéma ne change pas, les anciennes sauvegardes se restaurent à l’octet près.
- **La page Trophées garde son aspect** : ses règles ont changé de nom, pas de contenu.
- **Quelques mots suivent le glossaire** : « épargne » au lieu de « solde » et « balance », « gains » au lieu de « plus-value », « Valorisation » dans le rapport d’une sauvegarde abîmée.
- **Stockage plein** : un champ de tiroir ou de Réglages, une clôture, une suppression ou un effacement qui n’a pas pu s’écrire est défait à l’écran, et rien ne l’annonce comme fait. Les autres gestes (créer, saisir, classer) restent comme avant.
- **Au clavier et au lecteur d’écran** : un lien `Aller au contenu`, et chaque onglet désigne son panneau.
- **`check.mjs` empêche le retour** de l’espace `.v2`, d’une fonction sans appelant, d’un vouvoiement, d’un `confirm()`.
- **Vérifié** : `check.mjs` aux quatre dates ; 9 026 captures avant et après, 33 différentes (le mot « Gains » et un pixel de lissage) ; une ancienne sauvegarde fictive restaurée à l’identique.
- **Pas vérifié** : vrai téléphone, Safari, Firefox, lecteur d’écran, données réelles. Couleurs et UI/UX : contrôles à venir.

### 2026-12-24 — Finitions au doigt (lot L11)

- **Rien ne change pour la souris à 1280 px**, hormis un lien : 65 captures identiques au pixel. Le reste tient sous le doigt ou sous 760 px.
- **La fenêtre d’import superposait ses libellés** sous 900 px : une règle de l’Année (`.rp`) la prenait aussi.
- **Cibles de 44 px** au doigt, téléphone couché et tablette compris. Deux restent plus petites : la grille annuelle d’un poste (douze colonnes) et le calendrier de Classer (à 44, le jour de l’opération sortait de l’écran).
- **Classer au téléphone coche ce qui se voit** : le lot se mesure à l’écran. Avant, à 640 px de haut, le premier appui ne faisait que remonter la liste.
- **Les noms passent à la ligne** au lieu de se couper (Journal, Saisir, Opérations des petits écrans).
- **Le dossier des logos s’ouvre d’un lien** (D81), à qui y a été ajouté. L’appli ne le charge jamais.
- **La table d’une reprise d’historique** se replie en lignes au téléphone.
- **Comme une appli** : zones sûres, champs à 16 px, plus d’éclair gris ni de survol collé, la barre du navigateur prend le fond du style. Le tirer-pour-rafraîchir est laissé.
- **Vérifié** dans Edge, toucher émulé, de 320 à 812 px : douze opérations classées et cinq comptes saisis sans un appui raté ; `check.mjs` aux quatre dates.
- **Pas vérifié** : vrai téléphone, Safari, clavier d’iOS, encoche réelle.

### 2026-12-24 — Les plafonds par an (lot LPa)

- **Un plafond est par mois ou par an.** Les sorties et les restaurants se suivent par mois ; l’entretien du véhicule, les vacances, les vêtements, les cadeaux, la santé se proposent par an (D78). Un même poste peut mélanger les deux : chaque catégorie prend alors le sien.
- **Changer de rythme montre le calcul** (`480 € × 12`) et n’enregistre qu’à la validation, avec `Annuler`.
- **Par an, un escalier** (D80) : la dépense cumulée monte vers le plafond, avec ce qui reste ou ce qui dépasse, et l’année d’avant en pointillés.
- **`Rééquilibrer` se fait en deux étapes**, le mois puis l’année, validées ensemble. Le brouillon tient dans les deux sens et avec `Terminer plus tard`. **`Épargner plus` ne parle que du mois** : « une fois par an » disparaît.
- **L’année d’un plafond est celle du dernier mois complet**, comme dans Budget › Année : au 1er janvier, on lit encore l’année écoulée.
- **Le taux « si tu les tiens »** compte un douzième de ce que chaque plafond par an aurait évité sur les douze derniers mois, sans compter deux fois un poste et ses catégories.
- **Budget › Année compare un plafond par an entier**, sans le ramener aux mois écoulés. Budget › Mois ne lit toujours que le mois.
- **Aucun plafond ne change sans un geste.** Une base de l’ancien site qui porte les deux montants les garde, et les deux se voient. Le schéma ne change pas.
- **`Ton foyer` se change au récapitulatif**, où mène aussi la ligne `Plafonds` des Réglages.
- **Un poste ne limite que ses catégories du même rythme** : 110 € de sorties par mois ne touchent plus un plafond de vacances de 2 400 € par an. Au même rythme, baisser un poste nomme les catégories qu’il ramène, avec `Annuler`.
- **La recommandation par mois peut bouger un peu** : l’effort pour atteindre l’objectif ne se répartit plus que sur ce qui se propose par mois.

Après relecture :

- **Un clic perdu sur `Valider`** juste après `Autre montant` : le bouton se remplaçait sous le doigt.
- **Changer de rythme sous un poste plus bas** laissait `Valider` inactif.
- **Deux appuis rapprochés sur `Valider`** n’enregistrent qu’un plafond.
- **Et aussi** : le taux d’`Épargner plus` quand tout est par an, un montant à six chiffres coupé, `Choisir mes plafonds` affiché dans Budget › Mois alors que tu en as, et le récapitulatif sur deux colonnes quand il ne tient pas.
- **Un montant enregistré en texte** dans une vieille base se lit comme un nombre.

Après la revue d’animation des Réglages et des plafonds :

- **Taper un montant ne fait plus rien glisser**, même juste après un niveau choisi à la souris.
- **Les curseurs du thème, du rythme et du foyer glissent** comme ceux des onglets, et l’épargne suit la limite.
- **Le message du bas entre et sort** par son bord, dans toute l’appli ; pendant sa sortie il ne prend ni clic ni focus. Rien au clavier, un fondu en mouvement réduit.
- **`Réduire les animations`** arrête aussi les boutons des Réglages.
- **« Sauvegarde impossible » reste affiché** quand elle suit un `Annuler`. Avant, elle disparaissait avec lui.
- Vérifié dans Edge, à la souris, au toucher et au clavier, à 1280 et 375 px, et par `check.mjs` aux quatre dates. Non vérifié : un vrai téléphone, Firefox, Safari, le ressenti à l’œil.

Vérifié : `check.mjs` aux quatre dates, chaque règle nouvelle cassée une fois ; les montants recalculés à part ; Accueil, Budget › Mois, Budget › Année, Trophées et Réglages au texte identique à avant sur une base à plafonds mensuels ; Edge à 1280, 768, 640, 375 et 320 px, quatre styles, clair, sombre et daltonien, souris et clavier, stockage plein, console vide. Non vérifié : des données réelles, un vrai téléphone, Firefox, Safari, un lecteur d’écran.

### 2026-12-23 — Réglages sur une page, et les Trophées (lot L10)

- **Une page, trois panneaux** (D76) : Budget, Patrimoine et Données, Affichage. Une ligne par réglage, enregistré dès qu’il change. Les longues listes (revenus, sous-catégories, export d’une partie, logos) s’ouvrent dans un tiroir.
- **La table des plafonds et `Ton foyer` sont partis.** Il reste le lien `Plafonds`. Les plafonds par an déjà saisis restent dans les données, sans écran tant que le lot LPa n’est pas fait : **ne pas fusionner avant lui**.
- **« Recopier » ne double plus un salaire** : seuls les mois sans relevé ni saisie sont remplis, ils sont nommés, et `Annuler` les reprend.
- **La dernière sauvegarde est retenue** (D79), pour l’export complet seulement.
- **Effacer ou restaurer le Budget seul garde l’affichage de l’appareil et le foyer.** Avant, le style, le thème et le mode daltonien repartaient avec.
- **`Réduire les animations`** agit comme la préférence du système, sur le CSS et sur le code.
- **Logos** : une alerte quand une mise à jour existe, un fichier se choisit même à jour, et un fichier plus ancien ne remplace rien sans accord.
- **Trophées** : deux onglets, Budget et Jalons ; le détail s’ouvre au clic, au doigt et au clavier. Les jalons de gains ne comptent que les comptes dont l’argent versé est connu en entier.
- **La place utilisée** ne s’affiche plus au double.

Après relecture :

- **L’exemple ne date aucune sauvegarde**, et la date ne suit pas des données remplacées. Une date illisible ou future vaut `Jamais`. Restaurer le Budget seul ne couvre pas un relevé que la dernière sauvegarde complète ne portait pas.
- **Un taux n’a pas de milliers** : `2,125` reste 2,125, `5 %` se lit.
- **`Indiquer mon revenu`** ouvre le mois de la tâche.
- **Les sous-catégories créées suivent les données** : elles ne survivent plus à un effacement ou à une restauration.
- **Et aussi** : `Retirer les logos` ferme sa fenêtre ; le détail d’un trophée reste dans l’écran et se ferme (`Échap`, clic à côté) ; un montant saisi s’écrit `2 900` ; les deux onglets des Trophées ont le même titre ; du code mort retiré.

Vérifié : `check.mjs` aux quatre dates, chaque règle nouvelle cassée une fois ; Edge à 1280, 1179, 768, 375 et 320 px, clair et sombre, souris et clavier, console vide. Non vérifié : des données réelles, un vrai téléphone, Firefox, Safari, un lecteur d’écran.

### 2026-12-23 — les anciens écrans du Patrimoine sont partis (lot L9b)

- **Aperçu, Analyse, Comptes (ancien), le détail d’un compte et Crédits sont supprimés**, avec ce qui ne servait qu’à eux : environ 1 500 lignes. Hors ce tiroir, les écrans qui restent sont identiques.
- **Les anciennes adresses mènent à leur remplaçant** : la Synthèse, Comptes ou la fiche. Sur Jalons, le retour va à Réglages.
- **L’écran Crédits est parti aussi.** Dans le tiroir d’un crédit saisi, tu choisis le mois puis le reste dû : un mois passé se saisit, se corrige, et vider le champ l’efface.
- **Un versement à la main** se saisit avec la valeur du mois, et pas sur un compte hors rendement sans mouvement ce mois-là.
- **Un mois tapé au clavier** n’enregistre plus « 0002 » entre deux chiffres de l’année.
- **Les mouvements d’un compte se voient tous**, et un mouvement seul se corrige ou se retire sans inventer de valeur.
- **Les données ne changent pas** : aucune clé ni aucun réglage retiré.

Vérifié : balisage de 123 vues comparé à `refonte` (diffèrent Jalons, Réglages et le tiroir d’un crédit) ; `check.mjs` aux quatre dates ; Edge à 1280 et 375 px, souris et clavier, thème sombre, console vide. Non vérifié : des données réelles, un vrai téléphone, Firefox, Safari, un lecteur d’écran.

### 2026-12-23 — Patrimoine : Comptes, la fiche d’un compte et Saisir (lot L9a)

- **Comptes est une liste et un panneau** (D68). À gauche, chaque compte avec ses gains, son rendement, sa valeur. À droite, la saisie du mois, la somme, et ce qu’il resterait si tu retirais tout. La répartition, l’alerte de concentration et les indicateurs de santé ne sont pas repris : ils ne servaient pas.
- **La fiche s’ouvre dans le panneau**, en plein écran au téléphone. Le rendement personnel disparaît (D71) : deux pourcentages presque égaux.
- **Saisir est une tâche à part** (D69). Un compte ouvert à la fois, deux champs nommés, `Valider` ouvre le suivant. Rien n’est écrit avant `Valider`, `Entrée` ou `Clôturer` ; avant, quitter un champ enregistrait.
- **Mouvements revus** : le mois à corriger arrive en douceur au lieu de surgir, la jauge avance sans trou, les interrupteurs glissent comme celui des couleurs. Toujours rien au clavier.
- **Une saisie se corrige toujours** (D70), pendant le mois ou depuis la fiche, sans toucher aux autres mois. Remettre l’ancien chiffre rend exactement les mêmes données.
- **Le versement vu par la banque se corrige aussi** (D73) : l’opération ne change pas, l’écart devient un mouvement à part, du même mois.
- **Un mois se clôture** (D74), et le bilan ne vient qu’une fois. Les mois déjà complets comptent comme clôturés.
- **Une frappe non validée ne s’enregistre jamais dans ton dos.** Quitter la fiche la jette. `Clôturer` depuis Comptes, et `Terminé`, rouvrent le compte concerné ; `Clôturer` enregistrait une frappe abandonnée.
- **Un mois saisi par erreur s’efface**, avec `Annuler`.
- **Sans l’apport de départ, ni gain ni impôt** dans Comptes : un compte connu par un seul virement affichait des gains énormes. La première valeur est maintenant proposée comme versée en entier.
- **Un virement rattaché pendant une saisie** n’est plus annulé à la validation. Un virement arrivé après la dernière valeur d’un compte ne passe plus pour une perte.
- **Un compte ouvert ce mois-ci** ne fait plus réclamer le mois d’avant, et un compte ajouté ou rouvert ne redemande plus une clôture.
- **Un montant douteux se redemande.** « 1,2,3 » ou « 1.234 » étaient devinés. Le moins typographique « − » est maintenant lu partout.
- **Chaque style a sa couleur secondaire** (D75), tirée de son accent : les teintes d’avant n’existaient nulle part dans l’appli. Dans Patrimoine elle marque l’argent versé et l’endroit où l’on est (D72), courbe de la Synthèse et tiroir Années compris. Le calendrier de Classer garde la dominante hors de Graphite.
- **Trouvé en essayant** : un patrimoine énorme figeait la recherche du palier passé ; les onglets du tiroir `Ajouter` n’étaient pas dessinés ; au téléphone, la barre du bas pouvait cacher le champ à l’ouverture du clavier.

Vérifié : `check.mjs` aux quatre dates, 60 règles cassées une à une ; dans Edge, cinq comptes saisis puis clôturés au clavier, à la souris et au doigt simulé, avec un rechargement au milieu ; quatre styles, clair, sombre et daltonien ; 1280, 768, 375 et 320 px. Aucun appel réseau.

Non vérifié : des données réelles, un vrai téléphone et son clavier, Firefox, Safari, un lecteur d’écran.

### 2026-12-23 — l’écran des plafonds (lot LP)

- **Les plafonds ont leur écran** (D62 à D67). La première fois, un poste à la fois : douze mois en barres, deux ou trois niveaux, les enseignes. Ensuite, trois chemins : `Épargner plus`, `Rééquilibrer`, `Tout reprendre`.
- **Le montant recommandé vient de tes mois**, pas d’une part fixe du revenu : dépassé 4 mois sur 12 au plus, baissé d’abord là où c’est facile. L’ancien calcul et ses boutons sont supprimés, dans Réglages comme dans Année : deux calculs auraient donné deux réponses.
- **Rien ne bouge sans un geste.** Un poste qui a un plafond part de lui ; `Me proposer` place les montants recommandés, avec `Annuler`. Un montant recommandé peut être plus haut que l’actuel, si celui-ci était dépassé presque tous les mois.
- **Une seule épargne**, « si tu les tiens » : un mois au-dessus du plafond est ramené au plafond, les autres ne bougent pas. `Rééquilibrer`, `Tout reprendre` et le récapitulatif donnent le même chiffre.
- **`Épargner plus` part de tes dépenses réelles**, pas de tes plafonds. Partir d’un plafond déjà irréaliste en donnait un pire, dépassé tous les mois. Un plafond plus bas que ce que demandent les achats cochés ne bouge pas.
- **Un mois exceptionnel n’écrase plus les autres** : il sort de l’échelle, avec sa marque, et ne grossit plus les arrondis.
- **Ton foyer se demande une fois**, pour comparer à des ménages semblables (source : Insee). `Passer` coupe la comparaison, le reste marche. Se change dans Réglages.
- **Une enseigne mal rangée se corrige d’ici**, toutes ses opérations ou celles qui restent cochées, avec `Annuler`.
- **Rien ne change sans `Valider`.** Ouvrir l’écran puis le quitter laisse plafonds et opérations identiques. `Terminer plus tard` reprend au même poste.
- **L’accueil le propose** après trois mois complets sans plafond, une fois à qui en a déjà, puis une fois par an.
- **La relecture a trouvé un plafond perdu** : ajouté pendant une revue interrompue, il disparaissait à la reprise. L’inverse aussi : effacé dans Réglages, il revenait. Corrigé, avec quatre défauts majeurs et les mineurs.
- **Les mouvements ont été revus.** Rien ne bouge plus au clavier : un poste ajouté y jouait encore son signal. Les curseurs de `Me proposer`, la cuve et le passage d’un poste à l’autre ne sautent plus ; le tiroir se retire comme les autres ; en mouvement réduit, l’appui ne rétrécit plus rien.
- **Une sauvegarde sans mois complet se restaure** : l’essai du nouvel écran la bloquait, trouvé et corrigé avant la fin du lot.

Vérifié : `check.mjs` aux quatre dates, 85 règles cassées une à une ; dans Edge, les parcours à la souris et au clavier à 1280 px, au doigt simulé à 375 px ; quatre styles, clair, sombre et daltonien ; 1280, 768, 375 et 320 px. Aucun appel réseau.

Non vérifié : des données réelles, un vrai téléphone, Firefox, Safari, un lecteur d’écran.

### 2026-12-23 — la configuration de première ouverture (lot LC)

- **À la première ouverture, tu règles l’appli en la voyant changer** (D61). La question à gauche, la vraie appli à droite, dans une bande au téléphone. Quatre étapes : Affichage, Données, Logos, Épargne ; trois si tes données sont déjà là. Puis `Tes réglages`, et l’appli s’ouvre.
- **Tout le monde la voit une fois**, toi aussi. `Passer` ferme une étape, `Plus tard` ferme tout. `Refaire la configuration` est dans Réglages. Un onglet fermé au milieu reprend à la même étape.
- **Rien ne change tant qu’on n’y touche pas** : ni montant, ni plafond, ni revenu, ni règle. L’ouverture de l’écran n’écrit rien. Une sauvegarde restaurée ou des données effacées ne le rouvrent pas.
- **L’épargne tient en un chiffre et un curseur**, où `Ton niveau` marque tes douze derniers mois. Le matelas de sécurité se règle en mois de dépenses, `livrets et comptes courants`.
- Sans relevé, l’appli d’à côté montre des chiffres d’exemple, et le dit. Ils ne sont pas enregistrés.
- **L’objectif affiché est celui qui s’enregistre** : indiquer ton revenu ne change pas la proposition sous tes yeux.
- **Le premier clic après une saisie n’est plus perdu**, ici comme dans Réglages : l’écran attend que le bouton de la souris soit relâché pour se redessiner.
- **Un thème inconnu dans une sauvegarde** ne donne plus une page blanche : l’appli passe en Auto.
- L’appli ouverte, un seul Précédent sort de la configuration.
- **À la fermeture, l’appli grandit depuis sa place d’aperçu** au lieu de sauter, après la revue d’animation. L’interrupteur glisse, les lignes répondent au doigt, et le mouvement réduit garde un fondu court.
- **Partent** : le démarrage en cinq étapes et l’accueil vide. Les plafonds auront leur écran (D62).

Vérifié : `check.mjs` aux quatre dates, un contrôle par cas, 48 règles cassées une à une ; dans Edge, tous les parcours à la souris, le parcours vide au clavier et au doigt simulé, quatre styles, clair, sombre et daltonien, 1280, 768, 375 et 320 px, deux onglets ouverts, un stockage plein ou illisible. Aucun appel réseau.

Non vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran.

### 2026-12-23 — tes placements face au MSCI World, et le matelas de sécurité

- **Les livrets sortent de la comparaison aux marchés** (D59) : ils ne sont pas faits pour suivre la bourse. La ligne s’appelle `Tes placements, hors livrets`. Le rendement du patrimoine entier ne change pas.
- La comparaison part du premier placement s’il est plus récent que la période : l’indice ne prend pas d’avance.
- **« Réserve » devient « Matelas de sécurité »** (D60), dans la Synthèse, son tiroir, les Réglages et les Trophées.

Vérifié : `check.mjs` aux quatre dates, trois règles cassées exprès ; Edge à 1280, 375 et 320 px. Non vérifié : un vrai téléphone, Firefox, Safari.

### 2026-12-23 — la Synthèse du patrimoine, épurée

- **Un encart, un chiffre et son nom** (D58). Restent `Épargne à placer`, `Dans 5 ans`, `Réserve` et `Écart au MSCI World`. Partent la part placée et sa barre, l’objectif de réserve et le mois de comparaison : ils sont dans les tiroirs.
- **Rien d’écrit deux fois** : plus d’`Actifs` ni de `Dettes` à côté du total, plus de titre de période au-dessus de la somme, plus de montants posés sur la courbe.
- **Ce qui va, ce qui ne va pas** : icône pleine ou encart en alerte. Être derrière le MSCI World reste neutre : c’est le cas courant, et une alerte permanente ne dirait rien.

Vérifié : `check.mjs` aux quatre dates ; Edge à 1280, 1000, 375 et 320 px, clair et sombre. Non vérifié : un vrai téléphone, Firefox, Safari.

### 2026-12-23 — les marchés, sur le dernier mois commun

- **Saisir décembre avant l’arrivée des indices de décembre masquait toute la comparaison**, sans explication. Les indices n’ont que des mois terminés, mis à jour en début de mois.
- **On compare ce qui est comparable** (D57) : ton rendement et les indices s’arrêtent au même mois, le dernier que les deux ont. Toute la fenêtre recule, sur chaque période. L’encart l’écrit, « à fin nov. 2026 » ; le tiroir le dit dans son titre.
- Sans aucun indice sur la période, l’encart écrit « indice manquant » au lieu de disparaître.
- Les autres chiffres du patrimoine restent au dernier mois saisi. La mise à jour des indices ne change pas.

Vérifié : `check.mjs` aux quatre dates, avec des indices en retard d’un et de deux mois et sans indices ; Edge à 1280, 780, 375 et 320 px. Non vérifié : un vrai téléphone, Firefox, Safari.

### 2026-12-23 — les logos des enseignes (lot LG)

- **Un logo devant le nom** dans Opérations, Classer, le tiroir d’un poste et les grosses dépenses de la Synthèse. Couleur assourdie dans les listes, vraie couleur dans l’opération ouverte.
- **Le fichier se choisit une fois**, dans Réglages › Logos des enseignes. Le navigateur le garde à part : une sauvegarde ne le contient pas, effacer les données ne l’efface pas. Sans lui, l’appli est celle d’avant.
- **Un doute ne montre rien.** Un mot courant ne vaut que seul, devant un numéro ou une ville. Une banque, un crédit, un titre-repas, un virement ou un retrait n’ont pas de logo : ils ne disent pas où va l’argent.
- **Le logo décore.** Il ne sert ni à classer, ni à compter, ni à regrouper.
- **Le fichier est contrôlé champ par champ.** Abîmé ou piégé, il est refusé avec sa raison, et les logos déjà là restent.
- Dans Postes, un long nom de commerçant passe à la ligne au lieu d’être coupé.

Vérifié : `check.mjs` aux quatre dates, avec trois enseignes inventées et 27 règles cassées une à une ; dans Edge, en double-clic et par le serveur local, le vrai choix de fichier, le rechargement, le retrait et les fichiers piégés ; un mois de 200 opérations, sans ralentissement mesurable.

Pas vérifié : Firefox, Safari, un vrai téléphone. Quelques commerces portent le nom exact d’une grande enseigne et en montrent le logo.

### 2026-12-23 — les logos des enseignes, le plan du lot LG

- **Un fichier à part, choisi une fois dans les Réglages**, gardé par le navigateur : ni dans le dépôt, ni dans les données de budget, ni dans une sauvegarde (D56).
- L’appli dit si le fichier manque, s’il est à jour ou trop ancien.

Rien ne change encore dans l’appli.

### 2026-12-23 — le lot 13 : clôture et mise en ligne

- **Un regard neuf.** Trois agents qui n’ont lu ni le code ni les documents : un qui découvre l’appli, un qui recalcule les chiffres à part, un qui connaît l’ancienne version et ouvre la nouvelle sur les mêmes données.
- **Rien d’oublié.** Chaque remarque laissée dans un rapport reçoit un sort : corrigée, déjà réglée, acceptée ou reportée.
- **Tes données d’avant** s’ouvrent dans la nouvelle appli, et le retour à l’ancienne est essayé. Des données illisibles ne seront plus jamais écrasées : aujourd’hui, l’appli s’ouvre vide et le premier enregistrement efface tout.
- **Rien de privé en ligne** : le contenu et l’historique sont relus avant le premier envoi.
- **L’ancienne appli reste dans `old`**, puis la refonte entre dans `main`. Quatre arrêts attendent ton accord, et toi seul envoies.

Rien ne change encore dans l’appli. Ce plan est écrit, pas essayé.

### 2026-12-23 — Patrimoine : pas de gain de 0 € quand rien n’est mesuré

- Sans aucun compte mesuré sur la période, le volet du Journal et la Synthèse écrivent `pas de mesure`, et le total d’année reste vide.
- Le tiroir Années dit `Gains et pertes` (colonne et nom accessible du graphe) ; sa légende, qui ajoute déjà `pertes`, ne change pas. Une année sans mesure y écrit « — », pas 0 €.

Vérifié : `check.mjs`, la règle cassée exprès, sorties comparées avant et après. Pas vérifié : un vrai téléphone.

### 2026-12-23 — Patrimoine : au Journal, on voit ce qui a changé

- **La barre d’un compte** dit d’où il part et ce qu’il a gagné (le bout dépasse le trait) ou perdu (il rentre dedans), à la même échelle pour tous (D55).
- **Les titres disent « Gains et pertes ».**
- **Un compte jamais mesuré sur la période écrit `pas de mesure`**, et non 0 €.

Vérifié : `check.mjs` à quatre dates, les règles cassées exprès, Edge sans fenêtre à 1280, 1180, 780, 375 et 320, sombre et daltonien. Pas vérifié : un vrai téléphone, un lecteur d’écran, l’avis d’une personne daltonienne.

### 2026-12-23 — Patrimoine : le Journal dit le rendement d’abord

- **La grille s’ouvre en %** (`% | €`), le choix tient le temps de la session.
- **Le panneau met le rendement et les gains côte à côte**, à la même taille ; la somme part de là. Chaque compte montre son rendement et son montant (D54).
- **Le montant de départ de la courbe** n’est plus barré par une ligne de repère.
- Dans le volet du Journal, la somme suit de près les deux chiffres dont elle part, un peu plus grands. Sur tablette, ils ne touchent plus « Gains par compte ». Regardé à 1280, 780 et 375 px.

Vérifié : `check.mjs` à quatre dates, les règles cassées exprès, Edge sans fenêtre à 1280, 1180, 780, 375 et 320. Pas vérifié : un vrai téléphone, un lecteur d’écran.

### 2026-12-23 — Patrimoine : les tiroirs après relecture

- **Un rendement par an se compte sur le temps écoulé**, de la valeur de départ à la dernière mesure, et non sur le nombre de mois saisis : un compte saisi tous les trois mois affichait 15,5 % au lieu de 4,9 %. Sans mois sauté, aucun chiffre ne bouge.
- **Marchés sur « Tout » ne fige plus** : la courbe se calculait une fois par mois depuis le début, elle se calcule en un passage, chiffres identiques.
- **Un montant négatif garde son signe** : la réserve à découvert écrit `0 mois`, ce qui manque et les comptes concernés ; les champs de Saisir ne perdent plus le signe d’un retrait ou d’un solde négatif.
- **« À placer » est la soustraction des montants affichés** ; une dette à rendement négatif ne « gagne » rien ; au-delà de 24 mois, une case de réserve en vaut plusieurs et la légende le dit.
- **Les échelles n’arrondissent plus leurs repères**, l’axe des années ne se superpose plus sur vingt ans, le montant de départ passe au-dessus des courbes.

Vérifié : `check.mjs` à quatre dates, chaque nouvelle règle cassée exprès, des captures dans Edge sans fenêtre à 1280, 375 et 320, données inventées. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes données.

### 2026-12-23 — Patrimoine : les cinq tiroirs (lot L8, seconde partie)

- **Les pages de détail deviennent des tiroirs**, ceux de Budget : Épargne placée, Projection, Réserve, Marchés, Années. Ils s’ouvrent sur la Synthèse ; les anciennes adresses y mènent. Décidé sur maquette : on consulte sans quitter l’écran.
- **Rien par mois, ni curseur** : la Réserve perd son graphique, la Projection gagne un choix d’horizon de 5 à 25 ans, qui ne s’enregistre pas.
- **La couleur secondaire marque le repère** (ce à quoi un chiffre se compare), dans les quatre styles, jusque dans le tiroir d’un poste de Budget. Les icônes et la pastille qui lisaient déjà ce jeton prennent la teinte en Pétrole, Encre et Sapin.
- **La courbe de la Synthèse a une échelle écrite**, depuis zéro quand cela se lit encore.

Vérifié : `check.mjs` à quatre dates, les nouvelles règles cassées exprès, des captures dans Edge sans fenêtre (1280, 375, 320, quatre styles, sombre, daltonien). Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes vraies données.

### 2026-12-23 — Patrimoine : corrections après relecture

- **Épargne placée dit ce qui reste à placer**, reste de l’année d’avant compris : placer en janvier l’argent de l’an passé ne passe plus pour l’épargne de l’année.
- **Un compte oublié ne fige plus le patrimoine** au-delà de trois mois.
- **Un mois non saisi n’a plus de mesure** : le suivant porte l’écart, sans fausse perte.
- **Versé ne compte plus que les versements** ; le compte courant et l’immobilier ont leur ligne.
- **La projection** moyenne les versements sur trois ans au plus et ne descend pas sous zéro.
- Le panneau tient à 320 px avec six chiffres, et les onglets ne bougent plus d’un écran à l’autre.

Vérifié : `check.mjs` à quatre dates, les nouvelles règles cassées exprès, des captures dans Edge sans fenêtre. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes vraies données.

### 2026-12-23 — Patrimoine : la Synthèse et le Journal (lot L8, première partie)

- **Même écran que Budget** : le grand montant et sa courbe à gauche, le panneau à droite avec la somme `Versé + Gains = Évolution` et quatre encarts. Les tuiles de « Progrès », la balle et les compteurs sont retirés.
- **Le même mois partout** : celui de l'accueil, même si un compte n'est pas saisi pour le dernier mois.
- **L'épargne placée se compte sur les mois complets** : un mois commencé ne change rien.
- **Le Journal** : quatre teintes de gain et quatre de perte, au rang de la valeur, signe toujours écrit. Le titre du mois et le bouton de récap partent.
- **L'objectif de réserve** n'a plus qu'un repli, celui des réglages d'origine.
- Les cinq pages de détail restent les anciennes pour l'instant.

Vérifié : `scripts/check.mjs` aux quatre dates, ses nouveaux contrôles en cassant chaque règle, et des captures dans Edge sans fenêtre à 320, 375, 900, 1180 et 1280 px, quatre styles, clair, sombre et daltonien. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d'écran, tes vraies données.

### 2026-12-23 — le Patrimoine aux couleurs du Budget, décisions et maquette (lot L8)

Rien ne change encore dans l’application : ce sont les documents et la maquette qui serviront à la coder.

- **Une seule direction artistique.** Patrimoine prend les couleurs, le panneau et les encarts de Budget, sans couleur nouvelle : la dominante pour ce qui va, l’alerte pour ce qui ne va pas. Deux touches de vert seulement, l’évolution quand tes placements gagnent et la réserve au-delà de son objectif.
- **Une grande courbe, une somme, quatre encarts** : épargne placée, projection à cinq ans, réserve, écart au MSCI World. La répartition entre comptes, l’alerte de concentration et la meilleure année partent. Une dette ne s’affiche que s’il y en a une.
- **Versé + Gains = Évolution, toujours.** En additionnant les versements enregistrés, il manquait 277 € sur onze mois dans l’exemple, à cause du compte courant et d’un compte non saisi.
- **L’épargne placée se compte sur les mois complets**, comme l’Année, et sans la part de l’employeur.
- **Le Journal a quatre teintes de gain et quatre de perte**, et le signe reste écrit : en une seule couleur, il ne se lisait plus.
- **Cinq pages de détail** : « Qui fait grossir » disparaît, « Ton rythme » rejoint Années.

Vérifié : la maquette est la version choisie, sans l’autre proposition, sur huit cas inventés. Les fonctions citées existent, et la somme a été calculée avec elles sur les données d’exemple. La maquette a été rendue dans Edge sans fenêtre, à 1280 et 375 px : aucun débordement, console vide, et l’image de la Synthèse est identique à celle que tu as choisie. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes vraies données.

### 2026-12-23 — l’Année, une seule ligne par poste

- **Plus de sous-lignes dans la grille.** Avec un plafond sur chaque sous-catégorie, elle montait à trente lignes. Elle en a maintenant une par poste, huit au plus dans l’exemple.
- **Une case dit ce qui dépasse** : le poste s’il dépasse son plafond, sinon la somme de ses sous-catégories qui dépassent le leur. L’écart de l’année suit la même règle.
- **Le tiroir du poste nomme les fautives** et leurs mois : `mars +50`, ou « 8 mois au-dessus ».
- Le bandeau « compté deux fois » ne touche plus l’escalier.

Vérifié : `check.mjs` à quatre dates (15 903, 15 914, 15 825 et 15 866 contrôles), et soixante-treize règles cassées exprès, toutes repérées. Regardé dans Edge sans fenêtre à 1280 et 375 px, avec et sans le bandeau, à 1180 avec, et deux tiroirs. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes vraies données.

### 2026-12-23 — l’Année, corrections après relecture

- **Un mois sans relevé ne compte plus.** Un trou en juin donnait un mois à zéro et un plafond trop haut, qui cachait un vrai dépassement. Un revenu saisi à la main dans un mois sans relevé ne compte pas non plus : il passait tout entier en épargne. La règle vaut aussi pour l’épargne annuelle de l’accueil et pour l’effort d’épargne du Patrimoine.
- **Sans revenu, pas d’escalier, d’estimé ni d’objectif.** Tes postes restent.
- **Les plafonds de sous-catégorie comptent.**
- **Une dépense qui tombe une ou deux fois par an se juge sur l’année**, dès six relevés complets. L’impôt d’octobre ne s’affiche plus en dépassement.
- **Un revenu compté deux fois se voit aussi dans l’Année**, avec le même bouton pour le corriger.
- **Le rang attend trois années comparables**, et une année reprise en septembre ne se compare pas.
- Moins de légendes, une seule teinte neutre dans la grille, des lignes assez hautes pour le doigt. L’anneau ne bouge plus entre Mois et Année sur grand écran.

Vérifié : `check.mjs` à quatre dates (15 905, 15 916, 15 825 et 15 861 contrôles), et soixante règles cassées exprès, toutes repérées. Regardé dans Edge sans fenêtre à 1280 px en Graphite et en Encre, à 1180, au doigt à 1024, et à 375. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes vraies données.

### 2026-12-23 — l’Année en un seul écran (lot L7)

Les trois écrans annuels disparaissent. Un seul les remplace, sans onglets, dessiné sur ta maquette.

- **Ton épargne monte en escalier** : une marche par mois, rose quand le mois est négatif. L’objectif et l’estimé de l’année sont à leur place, ou écrits à côté s’ils écraseraient les marches.
- **Tes postes tiennent dans une grille** : une case par mois, rose au-dessus du plafond, avec le montant du dépassement. Une marche ou une case ouvre son mois, un poste ouvre ses douze mois.
- **Seuls les mois complets comptent.** L’accueil et l’Année donnent donc la même épargne. Le mois en cours est hachuré.
- **L’année ne se compare qu’à la précédente**, aux mêmes mois et inflation comprise. Pour une autre, les flèches changent d’année : elles s’arrêtent à ta première année et gardent ta place dans la page.
- **Sous 900 px, l’escalier se couche** : douze colonnes n’y tiennent plus leurs montants.
- Le fichier perd environ 2 300 lignes : les anciens écrans, leurs calculs et leurs styles. L’adresse `#ancien/annee-v2` mène à l’accueil.

Vérifié : `scripts/check.mjs` à quatre dates, trente-deux règles cassées exprès, toutes repérées. L’année close donne les mêmes totaux que l’ancien écran, au centime. Regardé dans Edge sans fenêtre à 1280, 900, 768 et 375 px, en clair, sombre et daltonien. Pas vérifié : un vrai téléphone, Firefox, Safari, un lecteur d’écran, tes vraies données.

### 2026-12-23 — le Nasdaq-100 divisé par soixante

Correction : « Face aux marchés » affichait environ −98 % pour le Nasdaq-100 en novembre. L’ETF suivi (`ANX.PA`) a divisé sa part par 60 le 23 novembre 2026. Yahoo Finance annonce la division, mais sert encore les mois d’avant à l’ancienne échelle : 292,45 en octobre, 4,7445 en novembre. La vraie variation du mois est de −2,7 %.

- **Le script lit les divisions et remet l’historique à l’échelle**, seulement s’il y a une rupture : le jour où Yahoo réajustera ses cours, rien ne sera divisé deux fois. La rupture est aussi cherchée un mois avant la division, parce que Yahoo n’a réajusté que les cinq séances précédentes.
- **Un saut impossible n’est plus écrit.** D’un mois à l’autre, un cours multiplié ou divisé par plus de 1,4 fait refuser la série : l’ancienne est gardée et le script le dit. Depuis 2008, aucun mois des cinq séries ne dépasse 20 %.
- **Un mois que la source ne sert plus** suit désormais l’échelle des cours reçus, au lieu de rester à l’ancienne.
- `node scripts/check-indices.mjs` vérifie tout cela sans réseau, et échoue sur l’ancien `indices.js`.
- Vérifié après régénération : MSCI World, S&P 500 et Émergents sont identiques. Tout l’historique du CAC 40 baisse de 2,8 %, effet normal du dividende de décembre sur des cours ajustés ; ses variations mensuelles ne bougent pas.
- **Limite connue.** Une division de moins de 1,5 pour 1 se confondrait avec un mois de marché.

### 2026-12-23 — la bulle au bon endroit, les anciennes dans Opérations

- **Le point de notification quitte Accueil** : il s’allume sur Budget ou sur Patrimoine, selon ce qui est à faire. Rien à faire, pas de point.
- **Les opérations anciennes à classer quittent Classer.** Une ligne dans Budget › Mois › Opérations, « 6 à classer avant septembre », ouvre la file sur elles seules. S’il n’y en a pas, il n’y a pas de ligne.
- Un vieux relevé importé ouvre toujours la file sur ce qui vient d’arriver.

Vérifié dans Edge sans fenêtre à 1280 et 375 px, et `check.mjs` aux quatre dates. Pas vérifié sur un vrai téléphone.

### 2026-12-22 — Classer allégé (retour de l’utilisateur)

- **Le nombre d’opérations n’est plus écrit deux fois** : il reste dans la file, il quitte le détail. Au téléphone, où la file et le détail ne se voient pas ensemble, il reste dans le détail.
- **`Habituelles` et `À réfléchir` portent la même pastille** que les commerçants, au lieu de « 9 opérations ».
- **« débité le… » disparaît** de tout l’écran : la date d’achat suffit pour classer.
- **« 3 cochées » et « aucune cochée » disparaissent** du détail : les cases et le bouton le disent déjà.
- **Le montant non compté quitte l’écran** : l’accueil le dit déjà.

### 2026-12-22 — les animations de Classer passées en revue (lot L6)

Revue demandée par l’utilisateur avant la fusion, puis mesurée image par image.

- **La barre de progression sautait au premier classement** : elle partait d’une matrice à zéro, qui ne s’interpole pas. Elle glisse maintenant dès le premier appui.
- **Le passage au commerçant suivant est réduit** : un fondu de 120 ms, sans déplacement. On le voit des dizaines de fois de suite, et il montait du bas même en revenant en arrière.
- Le bouton noir s’enfonce comme ceux des fenêtres (0,97), une opération et une catégorie répondent à l’appui, et les confettis ne bloquent plus les clics.

Vérifié dans Edge sans fenêtre à 1280 et 375 px, et `check.mjs` aux quatre dates. Pas vérifié sur un vrai téléphone.

### 2026-12-22 — ce que tu enregistres se restaure (lot L6, dernier tour)

Le contrôle des sauvegardes refusait des fichiers sortis de l’appli elle-même : une opération datée de 2126 suffisait. La règle est maintenant écrite et vérifiée : tout ce que l’appli accepte d’enregistrer, elle l’accepte à la restauration.

- **Toute date réelle à quatre chiffres d’année** se restaure. Une saisie impossible (mois 13, 31 février, montant trop grand pour garder ses centimes) est refusée au moment où tu la tapes, pas des mois plus tard.
- **Une sauvegarde refusée dit où** : « Crédit n° 2 sur 3, première échéance illisible ». Un rang, jamais une valeur.
- **Une sauvegarde sans opération ni compte** (des objectifs, des revenus, un réglage) se restaure aussi.
- **« 10/12/202 » est une date illisible**, comptée avec sa raison, et une date étrange déjà enregistrée n’arrête plus Classer.
- **Un champ sur plusieurs lignes, bien refermé, se lit en entier**, titres compris. Si le même texte peut aussi venir de guillemets oubliés, ses lignes sont comptées illisibles : aucune opération n’est inventée.
- **La page d’un compte resté à zéro** s’arrêtait ; elle s’affiche.

Vérifié : `scripts/check.mjs` à quatre dates, 6 000 fichiers au hasard, 60 relevés fictifs lus comme avant, la fenêtre de refus dans Edge à 1280, 375 et 320 px. Non vérifié : les règles nouvelles cassées exprès une à une (essai interrompu), vraie sauvegarde, vrai relevé, téléphone réel, Firefox, Safari, lecteur d’écran.

### 2026-12-22 — une sauvegarde abîmée n’entre plus, et le bouton dit vrai (lot L6, corrections)

La relecture du lot L6 a trouvé trois façons de perdre ou de fausser des données sans rien voir. Elles sont corrigées, avec le reste des remarques.

- **Un guillemet dans un libellé** ne colle plus plusieurs lignes en une. Il n’ouvre un champ qu’en tête de champ ; jamais refermé, il n’écarte que sa ligne, comptée avec sa raison. Relevé, historique et Patrimoine passent par la même lecture.
- **Une sauvegarde est contrôlée jusqu’au dernier champ**, puis chaque écran se dessine à vide avant qu’elle ne remplace tes données. Un écran qui s’arrête arrête la restauration.
- **Tout ce qui vient d’une sauvegarde s’affiche comme du texte**, y compris les identifiants et les réglages.
- **Le bouton classe ce qu’il annonce**, même si la fenêtre a changé de taille entre-temps. Si les opérations cochées sont hors de vue, il le dit avant de classer.
- **Le nom d’un commerçant** se copie une seule fois quand la banque l’écrit deux fois, et s’affiche sans carte ni référence. Les regroupements et les règles ne changent pas.
- **Un versement de Patrimoine ne part plus sans le dire**, et deux versements ne peuvent plus porter le même numéro après « Annuler ».
- **Un bug d’enregistrement** n’est plus annoncé comme un stockage plein.
- Deux comptes du même nom dans l’import du Patrimoine sont refusés ; un doublon écarté ne décide plus du mois ouvert ; la page de Classer ne défile plus.

Vérifié : `scripts/check.mjs` à quatre dates, 54 règles cassées exprès, 60 relevés fictifs lus comme avant, et les écrans touchés dans Edge de 375 à 1280 px. Non vérifié : vraie sauvegarde, vrai relevé, téléphone réel, Firefox, Safari, lecteur d’écran.

### 2026-12-22 — classer par commerçant, et un import qui s’explique (lot L6)

Classer se faisait carte par carte, et ranger une opération rangeait les autres du même commerçant sans le dire. C’est maintenant une file, un commerçant à la fois, et rien ne se classe sans être vu.

- **La file** : d’abord les habituelles, qui se valident d’un appui, puis celles qui demandent de réfléchir, puis les doublons écartés. Aucune ligne ne bouge pendant qu’on classe.
- **Répartir** : tout est coché au départ, on décoche ce qui va ailleurs. Une opération classée se recoche et bascule. « Annuler » défait geste par geste.
- **Se souvenir** : le calendrier du commerçant, les sorties du même jour, et un bouton qui copie son nom sans la carte, la date ni la référence.
- **Un virement demande son compte**, un par un, et crée le versement de Patrimoine.
- **L’import tient en deux étapes** : le fichier, puis ce qu’il contient. Les doublons probables se cochent un par un, les lignes illisibles sont listées avec leur numéro et leur raison, puis la file s’ouvre.
- **Les doublons écartés sont gardés**, hors des totaux, au lieu d’être jetés. Relire le même relevé ne les empile pas.
- **Un import raté ne change rien**, pour le relevé, l’historique, le Patrimoine et la sauvegarde : le travail se fait sur une copie. Une sauvegarde abîmée ou plus récente que l’appli est refusée.
- **Chaque erreur a un code, quoi faire, et un rapport à copier** pour Claude. Il décrit la forme du fichier, jamais une valeur : ni montant, ni nom, ni libellé.
- **Un guillemet jamais refermé** ne fait plus disparaître la fin du relevé : seule sa ligne est écartée.
- Supprimés : le tri carte par carte et ses raccourcis clavier, « À catégoriser », « importer les doublons quand même ».

Vérifié : `scripts/check.mjs` à quatre dates, avec les erreurs et les plantages provoqués, règles cassées exprès comprises ; 60 relevés fictifs (2 400 opérations) donnent les mêmes nouvelles et les mêmes doublons qu’avant ; dans Edge sans fenêtre, de 320 à 1280 px, à la souris, au toucher simulé et au clavier. Non vérifié : vrai relevé, téléphone réel, Firefox, Safari, lecteur d’écran, revue du relecteur.

### 2026-12-22 — les postes et les opérations du mois (lot L5)

Les deux derniers onglets de Budget › Mois passent au nouveau dessin : des chiffres et des barres, le détail dans un tiroir.

- **Postes** (ancien « Où agir ») : fixe et ajustable par poste, et Dépenses − Charges fixes = Ajustable.
- **Opérations** : recherche, filtres, liste par jour, Débité → Dépenses, revenus, relevés et calendrier du mois.
- **Plus de boîte du navigateur dans le mois** : la saisie se fait dans le tiroir, supprimer se rattrape six secondes avec « Annuler ».
- **Un montant ou une date illisibles sont refusés** au lieu d’être devinés.
- **Débit ou Crédit se choisit** : retaper un montant ne change plus une dépense en revenu.
- **Une saisie en cours ne se perd plus** d’une touche ; « Abandonner » la jette.
- **Vider le mois** dit aussi combien de versements de Patrimoine partent.
- **Un commerçant renommé** reste reconnu comme doublon au prochain import.
- **La date, le montant et le sens d’une opération importée ne se modifient plus** : ce sont ceux de la banque. Corrigés, ils pouvaient compter deux fois.
- **Une seule fenêtre de confirmation** remplace toutes les boîtes du navigateur : ce qui part, en chiffres, puis ce qui reste. `Annuler` a le focus, et un double appui ne confirme rien. « Effacer des données » prend le même dessin.
- **La fenêtre de confirmation monte vraiment du bas au téléphone.** Donner le focus à `Annuler` la faisait défiler : elle apparaissait d’un coup. Elle se ferme aussi en douceur ; au clavier, rien ne bouge.
- **Graphite prend un vieux rose très léger** sur le calendrier et les icônes ; les barres restent grises, pour que le rose vif garde son sens.

Vérifié : `scripts/check.mjs` à quatre dates, avec les contrôles du lot (cassés exprès une fois) ; les effacements et suppressions donnent la même base qu’avant ; les trois autres styles ont les mêmes couleurs calculées ; au navigateur à 320, 375, 768, 1280 et 1536 px, au clavier, avec des libellés et montants extrêmes. Non vérifié : téléphone réel, Firefox, Safari, lecteur d’écran, revue du relecteur.

### 2026-12-22 — un mois sans dépassement le dit d’une ligne

Dans Budget › Mois, un titre « Dépassements » surmontait un « Aucun dépassement » gris : deux fois la même chose, et la bonne nouvelle passait inaperçue.

- **Une seule ligne, `✓ Aucun dépassement`**, avec la coche verte de « Tout est à jour ».
- **La coche attend un mois clos et entièrement classé.** Avant, la ligne est la même, sans coche : un mois entamé n’a encore rien tenu.

Vérifié : `scripts/check.mjs` à quatre dates, avec les trois cas ; dans Edge, à 1280 et 375 px. Non vérifié : téléphone réel, Firefox, Safari.

### 2026-12-22 — l’exemple n’efface plus rien, et le vert se mérite (lot L4, corrections)

La relecture du lot a trouvé deux défauts bloquants, et des petits.

- **Les données d’exemple ne remplacent plus une saisie.** Le lien n’existe que si la base est vierge, réglages d’affichage mis à part. La base est comparée à une base neuve, pas à une liste de champs : un champ ajouté plus tard sera protégé sans y penser.
- **`Effacer` se confirme**, dans la page, et dit ce qui part. Pendant l’exemple, ajouter une opération, un compte, un crédit ou une catégorie est refusé, comme importer ou restaurer : un vrai compte ajouté là serait parti avec le reste. Modifier l’exemple reste permis, il est fait pour ça.
- **Restaurer une moitié d’une sauvegarde de l’exemple** ne marque plus toute la base comme un exemple. Restaurée en entier, elle le reste, et la fenêtre le dit avant.
- **Le vert de l’épargne exige un taux fiable** : mois complet, aucun relevé réclamé, aucun revenu compté deux fois, et l’objectif encore dépassé si tout ce qui reste à classer était une dépense. Un tri interrompu pouvait montrer un taux en vert pour un mois en déficit.
- **`Incomplet`** remplace `Clos` pour un mois terminé auquel il manque un relevé, à l’accueil et dans Budget › Mois.
- **Petits défauts** : « 0 jour sans opération » ; un salaire à indiquer alors qu’il est dans le relevé à classer ; un patrimoine daté d’un jour à venir ; le focus perdu après `Masquer`, `Plus tard` et l’exemple ; l’étiquette de l’objectif hors de l’écran d’un petit téléphone, ou collée au trait autour de 50 % ; la ligne du démarrage sur deux lignes à 375 px ; l’anneau tombé en bas du panneau.

Vérifié : `scripts/check.mjs` à cinq dates ; ses nouveaux cas échouent sur la version d’avant ; huit règles cassées exprès, toutes repérées ; dans Edge, l’exemple chargé, annulé puis effacé au clavier, et l’anneau pour seize objectifs à 320, 360, 375 et 1280 px. Non vérifié : téléphone réel, Firefox, Safari, lecteur d’écran.

### 2026-12-22 — un gain se voit (lot L4)

Quand tout allait bien, l’accueil n’avait plus de couleur. Trois endroits en prennent une, sans rien ajouter à l’écran.

- **L’épargne au-delà de l’objectif** : l’arc change de couleur après le trait, à l’accueil et dans Budget › Mois. Seulement pour un mois complet : avant, l’épargne est surestimée.
- **Le patrimoine qui monte** : le dernier mois de la courbe, son point, et le montant de l’écart. Une baisse reste neutre, ce n’est pas une alerte.
- **Le vert des gains est assourdi en Pétrole et en Sapin**, sur tous les écrans.

Vérifié : `scripts/check.mjs` à quatre dates, qui mesure la nouvelle couleur dans les seize combinaisons ; huit règles cassées exprès, toutes repérées ; dans Edge, l’accueil dans les quatre styles, clair et sombre, et dix-neuf vues en Pétrole et en Sapin, clair et sombre. Non vérifié : téléphone réel, Firefox, Safari, et les couleurs qui n’apparaissent qu’au survol ou pendant une animation.

### 2026-12-22 — un accueil, et ce qu’il y a à faire (lot L4)

L’application s’ouvre sur un écran d’accueil, d’après la maquette choisie.

- **À faire**, en tête : une tâche pour le budget, une pour le patrimoine, chacune avec son bouton. Classer s’il reste des opérations ; importer au bout de sept jours, ou quand un mois terminé est incomplet ; saisir les comptes à partir du dernier jour ouvré du mois. Un point sur « Accueil » le rappelle depuis les autres écrans.
- **Le dernier mois complet**, jamais un mois à peine entamé : l’épargne d’un mois en cours est surestimée tant que les dépenses ne sont pas passées. Un mois est complet quand il est terminé et suivi d’un import ou d’une opération plus récente.
- **Le patrimoine du dernier mois entièrement saisi.** Un mois saisi à moitié n’est pas montré comme un total.
- **Un démarrage en cinq étapes**, coché par les données. Il ne se montre ni à qui a trois mois de dépenses, ni à qui ne suit que son patrimoine.
- **Des données d’exemple**, sur une application vide seulement. Un bandeau le dit, l’import est fermé tant qu’elles sont là, et « Effacer » rend une application vide.
- **Les écrans vides** de l’Année et du Patrimoine tiennent en une phrase et un bouton.

Vérifié : `scripts/check.mjs` à quatre dates, avec un cas la veille et le jour pour chaque règle d’import et de saisie, changement d’année et février compris ; dix-neuf règles cassées exprès, toutes repérées ; dans Edge, à 1920, 1280, 768, 375 et 320 px, les quatre styles, le clavier et le mouvement réduit. Non vérifié : téléphone réel, Firefox, Safari, lecteur d’écran, l’ouverture du sélecteur de fichiers.

### 2026-12-22 — le tiroir se fond quand le mouvement est réduit

Suite à la revue des animations du tiroir de Budget › Mois.

- **En mouvement réduit, le tiroir apparaît et disparaît en fondu** (150 ms). Le fondu était écrit, mais la règle générale qui coupe les transitions l’annulait : le tiroir surgissait d’un coup.
- **Le voile part plus vite**, sur la même durée, pour suivre le panneau.

Vérifié : `scripts/check.mjs` à quatre dates ; dans Edge, à 1280 et 375 px, avec et sans mouvement réduit, l’ouverture, la fermeture, la fermeture en pleine ouverture (sans saut) et le clavier (instantané). Non vérifié : téléphone réel, Firefox, Safari.

### 2026-12-22 — le haut de l’écran ne porte que la navigation (lot L3c)

Onze boutons du même poids se partageaient le haut de l’écran. Il n’en reste que la navigation.

- **`Importer un relevé` quitte la barre.** Il est dans l’onglet Opérations, à côté d’`Ajouter` et de `Vider le mois`, sur un mois vide et dans Réglages › Données.
- **Réglages est une roue dentée** sur ordinateur. Sur téléphone, la barre basse ne change pas.
- **Les opérations à classer sont un nombre sur l’onglet Opérations**, visible depuis les trois onglets, absent à zéro. Dans Opérations, `Classer ces N opérations` mène à la tâche.
- **Le titre « Budget » disparaît** : la navigation le dit déjà. Les lecteurs d’écran le lisent toujours.
- **Le message de premier lancement se voit de nouveau** : la mise en page de L3b le cachait sur ordinateur. Sur téléphone, un grand vide séparait les onglets du contenu dans Où agir et Opérations ; il est parti.

Vérifié : `scripts/check.mjs` à quatre dates ; tous les écrans de premier niveau en Graphite, la Synthèse dans les quatre styles, le sombre, 768 et 375 px, l’appli vide, le clavier ; le contraste de la pastille dans les seize combinaisons (7,8:1 au moins). Non vérifié : téléphone réel, lecteur d’écran, Firefox, Safari, données réelles.

### 2026-12-22 — la synthèse du mois, d’après la maquette (lot L3b)

L’écran du mois se lit maintenant d’un coup d’œil : ce qui dépasse, quand, et ce qu’il reste. Plus aucune phrase.

- **Dépassements** : les postes au-dessus de leur plafond, du plus gros écart au plus petit, trois au plus. Les barres sont à la même échelle, le trait marque le plafond, l’écart est au bout. Un petit dépassement compte aussi, et un poste ne compte pas deux fois avec sa sous-catégorie.
- **Dépenses par semaine**, ou en cumul : l’habitude en socle clair, ce qui la dépasse dans la couleur d’alerte.
- **Bilan** : Revenus − Dépenses = Épargne, posé comme une soustraction qui tombe juste. L’épargne affichée peut donc différer d’un euro de l’épargne exacte.
- **Le tiroir** montre la sous-catégorie responsable, et `Voir les N opérations` ouvre exactement ces lignes.
- **La fin de mois estimée ne prolonge plus le loyer.** Elle ajoute au dépensé les dépenses ajustables au même rythme, et les charges fixes encore dues. Sur les données fictives, au 22 décembre : 2 634 € au lieu de 3 171 €.
- **Une charge fixe en retard reste due jusqu’à la fin du mois.** Avant, un loyer pas encore débité à sa date habituelle disparaissait du calcul : la fin de mois estimée baissait d’autant, et le reste par jour montait. Un loyer pris quelques jours en avance, sur le mois d’avant, n’est pas compté une seconde fois.
- **Un plafond atteint au centime près n’est plus un dépassement.**
- **Le bouton `13 à classer`** remplace le bandeau, dans la ligne de titre.
- **Retirés de cet écran** : le verdict en mots, les imprévus, la liste des charges à venir, les `ⓘ`, et dans le tiroir le constat d’un plafond jamais tenu, qui reste dans Réglages.
- Partout : sélecteurs plus hauts, dont le curseur glisse à la souris ; marges de 40 px sur grand écran.

Corrigé après relecture : l’onglet actif de Patrimoine se voit de nouveau, le filtre ouvert depuis un tiroir ne survit plus à un retour ni à un changement de mois, `Poser des plafonds` reste affiché, et trois couleurs sont ajustées pour le contraste.

Vérifié : `scripts/check.mjs` à quatre dates, et quarante et une règles cassées exprès, toutes repérées ; les quatre styles en clair et en sombre, le mode daltonien, le clavier seul, 1920, 1280, 768 et 375 px, le zoom à 200 % ; trois mois fictifs au centime. Non vérifié : la fluidité des animations, téléphone réel, lecteur d’écran, Firefox, Safari, données réelles.

### 2026-12-22 — quatre styles au choix, et la navigation en haut (lot L3a)

L’application peut maintenant changer d’allure : **Graphite**, par défaut, Pétrole, Encre ou Sapin. Le choix est dans Réglages › Affichage, prend effet tout de suite sur tous les écrans et tient après un rechargement.

- **Un style fixe les couleurs, la police et la finition du panneau de verdict.** Il se combine avec le thème clair ou sombre et le mode daltonien. Le panneau de verdict n’est plus noir en thème clair.
- **Une dominante et une alerte par style.** Le bleu, le violet et l’orange d’avant suivent la dominante. Les couleurs des comptes et des catégories ne changent pas.
- **En mode daltonien, les verdicts sont les mêmes dans les quatre styles.** La dominante bleue d’Encre y passe au gris, pour ne pas se lire comme une hausse.
- **Le style est rangé avec les autres réglages.** Une ancienne sauvegarde s’ouvre en Graphite. Restaurer tout ou le Budget reprend le style du fichier ; tout effacer, ou effacer le Budget, revient à Graphite ; le Patrimoine seul n’y touche pas. L’affichage suit désormais une restauration ou un effacement sans recharger, thème compris.
- **La navigation passe en haut sur ordinateur**, et le contenu récupère la largeur de l’ancienne barre latérale. Sur téléphone, la barre basse ne change pas.
- **Geist et Hanken Grotesk remplacent Archivo et Newsreader**, intégrées au fichier sous licence libre (OFL). Les graisses s’allègent partout : la hiérarchie vient de la taille.
- `scripts/check.mjs` vérifie le réglage, que chaque jeton employé est défini, et le contraste des textes dans les seize combinaisons. Le plus faible est à 4,66:1, pour un seuil de 4,5.

Vérifié : les quatre styles, en clair et en sombre, sur Réglages, Budget › Mois et Patrimoine › Synthèse ; tous les autres écrans en Graphite clair ; le mode daltonien ; 768 et 375 px ; le choix au clavier et après rechargement ; `scripts/check.mjs` à quatre dates. Non vérifié : téléphone réel, lecteur d’écran, Firefox, Safari, données réelles, les anciens écrans dans les trois autres styles.

### 2026-12-22 — la synthèse du mois répond à trois questions (lot L3)

L’écran du mois montrait une dizaine d’anneaux, des pastilles, un tableau et des cartes au survol. Il répond maintenant à trois questions, sans défiler à 1280 × 800 : est-ce que j’épargne assez, qu’est-ce qui dérape, et quand.

- **Ton mois** : le taux d’épargne, l’écart à l’objectif, puis Revenus − Dépenses = Épargne. Les montants sont arrondis ; le détail au centime est dans le `ⓘ`. En cours de mois, `Reste à vivre` se déplie sur la marge et les charges à venir.
- **Ce qui dérape** : trois postes au plus, avec l’écart en euros. Un achat imprévu est rangé sous son poste, jamais compté deux fois. Quand un plafond est franchi en cours de mois, la ligne donne aussi l’écart au rythme, parce que c’est lui qui classe les lignes.
- **Quand ça a décroché** : les dépenses par semaine, hors charges fixes, ou en cumul. Une semaine n’est désignée que si le mois dépasse vraiment ton habitude.
- **Le détail s’ouvre dans un tiroir**, au clic ou au clavier : l’écart, les sous-catégories, les plus grosses dépenses. Échap, Retour ou un clic à côté le ferment et rendent la place. Plus rien ne s’affiche au survol seul sur cet écran.
- **En cours de mois, rien n’est « atteint » ni « tenu »** : le mois n’est pas fini. Le constat d’un plafond toujours franchi dit donc « dépassé chacun des 12 derniers mois », dans Réglages aussi.
- **Retirés** : la grille d’anneaux, les pastilles, le cumul depuis janvier, la série de mois et l’annonce de trophée. La page Trophées reste dans Réglages › Autres écrans.
- **Où agir et Opérations** prennent le nouvel en-tête et gardent leur contenu jusqu’au lot L5. Où agir reçoit en tête la liste de tous les plafonds, y compris ceux qui ne dérapent pas.

Une relecture a corrigé deux défauts et une dizaine de détails :

- **`Reste à vivre` baisse si tu as posé un plafond de sous-catégorie dans un poste qui a déjà le sien.** Les mêmes euros comptaient deux fois. Sur les données fictives, au 2 décembre : 49 € par jour au lieu de 74 €. L’erreur venait de l’ancien écran.
- **Le premier mois signale tes plafonds.** L’écran disait « Rien d’inhabituel » même avec un plafond franchi. La ligne du poste le dit maintenant, y compris pour une sous-catégorie ou un poste hors des cinq plus gros.
- Un mois à venir s’intitule « À venir », sans écart final. Un remboursement se voit dans le tiroir. Le constat « depuis un an » ne s’affiche plus sur un mois passé. La page ne défile plus derrière le tiroir.
- `scripts/check.mjs` recalcule désormais le verdict, l’écart final, le reste à vivre, la fin de mois estimée, les barres et les totaux des tiroirs. Cinquante-neuf règles cassées exprès, toutes repérées.

Vérifié : mêmes revenus, dépenses, épargne et taux que l’ancien écran sur trois mois fictifs ; `scripts/check.mjs` à quatre dates ; clair, sombre et daltonien à 1280 px, clair à 768 et 375 px. Non vérifié : téléphone réel, lecteur d’écran, Firefox, Safari, données réelles.

### 2026-12-22 — trois entrées au lieu de treize (lot L1)

La barre latérale comptait treize entrées, dont plusieurs versions du même écran. Elle en a trois : Accueil, Budget, Patrimoine. En pied, un seul bouton `Importer un relevé`, et Réglages.

- **Budget réunit Mois et Année** par une bascule en tête d’écran, et la période suit de l’une à l’autre. L’accueil n’existe pas encore : son entrée ouvre Budget › Mois.
- **Chaque écran a son adresse, et Retour fonctionne**, y compris quand le fichier est ouvert d’un double-clic. Une adresse inconnue, ou celle d’un compte supprimé, mène à l’écran le plus proche.
- **Rien n’est perdu, mais des écrans ont bougé.** Données, À catégoriser, Crédits, Trophées et Jalons s’ouvrent depuis Réglages › Autres écrans. Année v2, Aperçu, Analyse et l’ancien Comptes ne s’ouvrent plus que par leur adresse (`#ancien/annee-v2`, `#ancien/apercu`, `#ancien/analyse`, `#ancien/comptes`). La première version d’Année est supprimée.
- **Le thème se choisit dans Réglages › Affichage** : Auto, Clair ou Sombre.
- **Une seule palette et une seule police** pour la coquille, les modales et Patrimoine. Les textes trop pâles en thème clair sont foncés, et la vigilance du mode daltonien n’est plus confondue avec la hausse.
- **Sur téléphone**, la barre passe en bas et les modales prennent tout l’écran. L’import s’y trouve dans Réglages › Données.
- **Les boutons « Revoir le récap » sont retirés** : ils n’ouvraient rien.
- Une modale garde le clavier tant qu’elle est ouverte, puis le rend au bouton qui l’a ouverte. Créer une catégorie ferme maintenant sa fenêtre.
- **Retour ne touche plus à tes chiffres.** Une valeur tapée puis Retour partait dans un autre mois ; elle va maintenant au mois affiché. Un montant illisible n’efface plus l’ancien : un message le dit.
- **Retour ferme la fenêtre ouverte** et laisse l’écran. Un import déjà analysé reste ouvert, pour ne pas le perdre.

Vérifié : la coquille et Progrès vus en clair, sombre et daltonien, sans données, avec un mois d’opérations, et à 768 et 375 px, console vide. Aucune couleur de texte de la nouvelle palette sous 4,5:1 dans les quatre thèmes, calculé depuis le fichier. Dans le tri, en sombre, le nom de la catégorie choisie reste trop peu contrasté : défaut ancien, pour le lot L6. `scripts/check.mjs` contrôle désormais les adresses, Retour et Avancer ; sur quarante-cinq règles cassées exprès, il en repère quarante-quatre, la dernière étant rattrapée par l’écran lui-même. Les fenêtres ont été mesurées à 375 et 768 px.

**Réserve honnête.** Aucun téléphone réel ni lecteur d’écran n’a servi. Sur la première page ouverte, Retour quitte encore l’application, même pendant un import. Les écrans de Budget gardent leur fond crème à côté de la barre grise jusqu’à leur propre lot. Sur téléphone, Année, À catégoriser et Réglages débordent encore de leur colonne et défilent de côté.

### 2026-12-21 — les calculs de la refonte (lot L2)

Les écrans à venir diront ce qui dérape, quand, et quoi faire. Ces réponses sont maintenant calculées ; aucun écran ne les affiche encore.

- **Une opération est jugée à sa date.** Un loyer remplacé reste une charge fixe dans ses mois à lui, et un nouveau loyer l’est dès son premier paiement. Une décision « charge fixe » déjà enregistrée l’emporte toujours, mais aucun écran ne permet plus de la prendre.
- **Aucun seuil en euros dans ces règles.** Une ligne mérite l’attention à partir de 2 % de tes dépenses habituelles, un imprévu à partir de 8 % et du double de ce que tu dépenses chez ce commerçant. Les mêmes données à 0,3 et 5 fois les montants donnent les mêmes réponses.
- **Un poste au-dessus de son habitude n’est signalé que si le mois entier la dépasse.** Sinon, même un mois à l’objectif tenu porte une alerte. Un plafond dépassé reste signalé, y compris le jour où tu le franchis.
- **Un seul rendement en pourcentage.** Trois méthodes cohabitaient : la même année 2026 fictive valait −8,1 % sur un écran et −8,7 % sur un autre. Elle vaut −7,4 % partout. Tes pourcentages de Patrimoine vont donc bouger.
- **Un compte pas encore saisi inventait une perte.** Son versement était déduit d’une valeur qui n’avait pas bougé. Un compte s’arrête maintenant à sa dernière saisie, et un mois ne compte que les comptes saisis. Le gain du mois en euros, dans Progrès, en est corrigé aussi. Un jalon gagné sur une fausse baisse peut se reverrouiller.
- **Vider un compte n’affiche plus −100 %.** Un retrait ne réduit plus le capital sur lequel le mois est jugé.
- **Les trophées suivent un reclassement** ou un plafond changé, sans recharger la page.
- Dans Mois et dans le Journal, quatre seuils fixes deviennent des parts de tes propres chiffres. Au-delà de 100 000 €, les titres « Cap des… » du Journal ne tombent plus que tous les 100 000 €, contre 10 000 avant.

Vérifié : 12 614 rendus comparés entre l’ancien fichier et le nouveau, à douze dates, sans autre écart que ceux-là ; 72 règles cassées exprès, 72 repérées par `scripts/check.mjs`.

**Réserve honnête.** Rien n’a été ouvert dans un navigateur. Les gains en euros du Journal et de l’année, dans Analyse, comptent encore le versement d’un compte non saisi. Un mois de vacances relève l’habitude d’environ 30 % pendant les trois mois suivants : un petit imprévu peut alors passer inaperçu. Et un rendement peut être négatif alors que les gains en euros sont positifs : c’est exact, mais aucun écran ne l’explique encore.

### 2026-12-21 — la préparation de la refonte (lot P)

Rien ne change dans l’application. Deux fichiers fixent ce que tous les lots partagent : `PRODUCT.md` (pour qui, pourquoi, sur quel ton) et `DESIGN.md` (couleurs, tailles, composants).

- **Le parti pris est « Droit au fait »** : le chiffre et le verdict d’abord, la cause ensuite, l’action enfin. Les phrases sont directes, sans félicitation ni formule d’ambiance. Le mouvement des tâches reste.
- **Six couleurs de texte sont foncées en thème clair, plus l’orange du mode daltonien**, à teinte constante. Recalculées depuis le fichier, toutes les couleurs de texte passent 4,5:1 sur la tuile et sur le fond de page, dans les quatre combinaisons de thèmes.
- **La vigilance en mode daltonien devient prune, ou rose pâle en sombre.** Le violet prévu se confondait avec le bleu « favorable » en vision deutéranope simulée. Sur la tuile sombre du haut, où le rose se confondait à son tour, elle est jaune dans tous les thèmes.
- **L’application s’appellera « Budget & Patrimoine »**, onglet du navigateur compris, à partir du lot L1.

**Réserve honnête.** Ces couleurs sont calculées, pas vues : elles n’entrent dans `index.html` qu’au lot L1. La simulation du daltonisme ne remplace pas l’œil d’une personne concernée.

### 2026-12-21 — le filet de la refonte (lot L0)

Rien ne change à l’écran. Avant de refaire les écrans, il fallait pouvoir les vérifier sans les données de qui que ce soit.

- **`demoDB(profil, echelle)`** fabrique un jeu fictif : `jeune` (un mois d’opérations) ou `etabli` (24 mois, un déménagement, des plafonds trop justes, des opérations jamais classées, un salaire compté deux fois, cinq comptes, un crédit). Les montants ne dépendent pas de la date : seuls les mois glissent.
- **`node scripts/check.mjs`** rend les 19 écrans et leurs onglets sur trois profils, refuse une balise mal fermée ou mal emboîtée, et rejoue le tout à 0,3 et 5 fois les montants. La date y est figée, pour qu’il ne passe pas un jour et échoue le lendemain.
- **Il a trouvé un défaut dès son premier passage.** Dans Réglages, un bloc n’était jamais fermé. Le navigateur le refermait seul, d’où aucun effet visible ; la balise est ajoutée.
- Deux réglages attendent la suite, `startDone` et `demo`. Le schéma de stockage ne change pas.
- **Une relecture a montré que le filet avait des trous.** Un écran vide passait, un crédit perdu à l’enregistrement aussi. Le script remplit désormais chaque champ avant l’aller-retour, rend les écrans avec des noms piégés, et refuse `undefined`, `NaN` ou un onglet inconnu.
- **Le jeu fictif couvre ce que les écrans à venir devront montrer** : deux mois sans dépassement, un imprévu, treize commerçants à classer, des comptes à saisir, un doublon, un patrimoine qui recule, des versements qui correspondent aux virements.
- **L’application ne sait pas dire qu’un compte existait déjà.** Son solde doit être saisi comme un versement ; le jeu fictif le date d’avant l’historique, et rien n’est changé dans l’application.

**Réserve honnête.** Le script ne voit ni la mise en page ni les clics : modales, tiroirs et lignes dépliées ne sont pas rendus. Il ne remplace pas un regard sur l’écran.

### 2026-12-21 — l’architecture de la refonte, relue avant d’être construite

Aucun code de l’application ne change. Le dossier `docs/refonte/` a été relu par un second regard, la revue triée point par point, puis appliquée avant le premier lot : une contradiction coûte une ligne ici, et un écran entier plus tard.

- **Un nouveau venu ne tombe plus dans une impasse.** Importer passe avant classer, mais on ne réclame pas le mois précédent pendant le démarrage ; des dépenses sans revenu mènent à la saisie du revenu, et non à « Tout est à jour » ; qui ne suit que son patrimoine ne voit pas d’étapes de budget.
- **Quatre règles de calcul étaient fausses ou trompeuses.** Une même dépense pouvait compter comme poste qui dérape et comme imprévu ; un plein de courses ordinaire passait pour un imprévu ; février abaissait la référence des derniers jours de mars ; un nouveau loyer faisait un pic la première semaine.
- **Les couleurs de texte de `.pg` ont été mesurées.** En clair, au moins sept jetons de texte sont sous 4,5:1 sur le fond de page. Leurs valeurs seront corrigées en préparation, sans changer de palette.
- **Les lots changent d’ordre.** Budget › Mois passe avant l’accueil, qui en réutilise les composants ; la base mobile est posée dès la coquille.

**Réserve honnête.** Rien n’a été exécuté : ces règles sont écrites, pas éprouvées. Le lot des calculs les mesurera.

### 2026-12-21 — l’import BoursoBank à entêtes françaises

Correction : le relevé exporté le 21 décembre était refusé (« Colonnes introuvables »). BoursoBank sert désormais un entête en toutes lettres — `Date Opération;Date Valeur;Libellé;Libellé Suggéré;Catégorie;Catégorie Parente;Solde;…;Solde;Pointage` — au lieu de `dateOp;dateVal;label;…;amount`. Il n’y a plus de colonne « Montant » : le montant est sous un premier « Solde », le second étant le solde du compte.

- **Le montant est retrouvé parmi les colonnes « Solde »** quand aucune colonne de montant n’est nommée : c’est celle qui porte les débits. Le solde du compte, lui, n’est jamais négatif dans un relevé ordinaire.
- **« Libellé Suggéré » est lu comme le commerçant**, à la place de l’ancien `supplierFound`.
- L’ancien entête reste lu comme avant. Vérifié sur le fichier du 21 décembre : toutes les opérations sont lues, montants à espace de milliers compris.

### 2026-10-11 — un revenu compté deux fois

Correction : un mois affichait le double de ses revenus dès que le salaire, déjà saisi dans **Réglages › Revenus**, arrivait aussi par un import. Les deux sources s’additionnent depuis le premier jour — `monthStats` fait la somme de `manualIncome` et des opérations classées en revenu — en supposant qu’elles ne disent jamais la même chose : Réglages affirmait même que « les revenus ne figurent pas dans le relevé importé ». C’était vrai de la reprise d’historique, pas d’un relevé bancaire, où le virement de l’employeur se classe tout seul en Salaire. L’épargne du mois, son taux et le cumul depuis janvier s’en trouvaient gonflés d’un salaire entier, sans un mot.

- **L’application signale, elle ne tranche pas.** Faire primer le relevé aurait supprimé le doublon d’office, mais les deux montants peuvent différer — et l’écart être un vrai revenu, reçu ailleurs, que la règle aurait effacé en silence. Le calcul reste donc additif ; ce qui change, c’est que le recouvrement se voit.
- **Deux endroits le disent.** Sous la fiche du mois, là où le chiffre faussé s’affiche, et non en bas de page avec ce qui reste à classer ; et sous le tableau de **Réglages › Revenus**, pour chaque mois concerné de l’année. Les deux donnent le montant saisi, le montant lu et un bouton **Retirer la saisie** ; la case reste modifiable à la main pour qui ne veut en garder qu’une partie.
- **Case par case.** Salaire face à « Salaire », Bonus face à « Bonus », Divers face à « Revenus divers ». Les remboursements n’ont pas de case en face et ne déclenchent rien ; une saisie négative — une correction — non plus.
- **Le trophée suivait le doublon.** Un mois au revenu doublé décrochait un trophée d’épargne qu’il ne méritait pas, et celui-ci restait à l’écran une fois la saisie retirée : le résumé mensuel que se partagent les trophées se mémorise derrière une empreinte qui ignorait les revenus saisis. Elle les compte désormais.
- **Limite connue.** La même empreinte ignore encore le reclassement d’une opération et le changement de montant d’un objectif : trophées et verdicts de plafond attendent alors le rechargement de la page.
- Vérifié dans le navigateur : un mois qui porte les deux sources est signalé aux deux endroits, ses voisins ne le sont pas ; après le clic, revenus, épargne, taux et cumul retombent sur le relevé seul, le trophée disparaît, et la console reste vide.

### 2026-08-22 — un troisième écran annuel

Ajout d’une entrée **Année v3** dans la barre latérale, à côté de l’**Année** d’origine et de l’**Année v2**, toutes deux laissées intactes. Les trois partagent `UI.year` : passer de l’une à l’autre ne ramène pas à l’année en cours, et les flèches bougent la même chose. Aucun calcul n’est refait autrement — `monthStats`, `ytdTotals`, `baseCost` et `spentOn` font le travail. Les espaces de noms ne se touchent pas : `y2` pour le second écran, `ya` pour celui-ci, vérifié nom par nom — vingt fonctions et vingt-sept classes — avant d’écrire une ligne.

**Trois onglets, un par horizon** : l’année, sa composition, son histoire.

- **L’année** — fiche et anneau, deux pastilles (le rang de l’année parmi les autres, les objectifs annuels tenus), les objectifs en liste dense, les douze mois, puis l’épargne cumulée et le partage récurrent contre exceptionnel.
- **Où ça part** — un diagramme de flux « Un mois typique », puis la ventilation dépliable jusqu’au commerçant, avec le montant mensuel moyen et une saisonnalité par poste.
- **Les années** — l’empilement des années, la saisonnalité globale, l’évolution des postes.

**Les décisions de lecture, et ce qui les a imposées.**

- **Les douze mois montrent la balance**, pas le couple revenus contre dépenses : ce qu’on veut savoir est ce qui est resté, et pour un salarié le revenu étant quasi constant, la moitié de l’encre ne porterait rien.
- **L’évolution des postes se lit en barres d’écart.** Partant de zéro, une dérive de quelques pour cent est invisible ; partant d’un zéro déplacé, la barre ment, sa longueur étant la donnée. On mesure donc l’écart au niveau de la première année. L’échelle est commune à toutes les cartes — c’est ce partage qui les rend comparables — mais calée sur les **neuf diximes** des écarts et non sur le maximum : calée sur le maximum, un seul poste emballé écrasait tous les autres à deux pixels. Ce qui dépasse porte une encoche.
- **Un mois typique se calcule sur les mois clos** : diviser un cumul qui inclut un mois entamé mélangerait un salaire déjà tombé à des dépenses à moitié faites. L’épaisseur du ruban **est** la part ; un poste se déplie au clic, sa bande se subdivisant sur place pour préserver l’ordre et les proportions des autres.
- **Les années tronquées sont écartées** des comparaisons : une année dont le suivi commence en cours de route ne pèse que quelques mois, et faisait afficher une hausse absurde au poste de l’année suivante.
- **Une année en cours n’est pas une année pleine**, et quatre endroits s’en souviennent : les mois à venir en creux, le mois entamé en demi-teinte, la saisonnalité qui l’écarte, et les cartes d’évolution qui le ramènent à douze mois.
- **La méthode se range derrière un « ? ».** Sept blocs des trois onglets portent une aide au survol : ce qui constate reste visible, ce qui explique le calcul se lit à la demande.

**Les anneaux d’épargne se remplissent au chargement**, sur le Mois comme sur cet écran. La règle ne déclare que le départ : l’arrivée est la valeur posée en ligne par le rendu, si bien qu’elle vaut pour n’importe quel taux sans que le style ait à le connaître.

**Trois retouches après coup.** Les styles de l’aide « ? » vivaient dans la section de l’écran mensuel : lors du report d’une branche à l’autre, seul le bloc de l’Année a suivi et le bouton s’est retrouvé nu — sa bulle, faute d’être masquée, se déversait en clair sous le titre de chaque carte. Les règles vivent désormais avec le balisage qu’elles habillent. Le diagramme de flux passe **sous** le tableau de ventilation : on descend d’abord les postes ligne à ligne, la forme résume ensuite. Et chaque mois affiche son **taux d’épargne** sous son nom — la balance dit combien il est resté, le taux dit ce que cela représente, et deux mois à 900 € ne se valent pas si l’un gagnait 2 000 € et l’autre 3 500. Le taux est **arrondi à l’entier** : douze nombres à la virgule alignés se lisent comme un tableau alors qu’on ne cherche là qu’un ordre de grandeur ; et le mois qui tient l’objectif de taux passe au **vert léger**.

**Réserve honnête.** L’aperçu intégré ayant cessé de charger les fichiers locaux en cours de route, la vérification s’est faite **hors navigateur** : le script entier chargé derrière un DOM de fortune, les trois écrans annuels et le mensuel rendus sur deux années et tous leurs onglets — dix-huit combinaisons — et leur balisage relu balise par balise. Tout est bien formé, mais **le rendu n’a pas été vu à l’écran** dans sa dernière étape.

### 2026-08-22 — un second écran annuel

> **Un deuxième avis est bienvenu sur la v2 de l’Année** — dis-moi si ça te convient, et si tu vois des choses chelou. L’ancien écran **Année** est intact juste à côté dans la barre latérale : les deux se comparent onglet contre onglet, sur les mêmes données, sans rien réimporter.
>
> Les trois endroits où j’ai tranché sans certitude, et où un deuxième avis vaut le plus :
>
> - la **référence** prise contre l’an dernier revalorisé de l’inflation, plutôt qu’une moyenne de plusieurs années ;
> - l’**exemption de rythme** déplacée sur les échéances rares — l’assurance annuelle — au lieu des charges de début de mois ;
> - la **pastille** qui compte les postes dans le rythme et non les plafonds tenus, tant que l’année court.
>
> Le raisonnement de chacun est détaillé plus bas.

Ajout : un onglet **Année v2** dans la barre latérale, à côté d’**Année** laissé intact au pixel près. Même méthode qu’en août pour le mensuel : les deux coexistent le temps de trancher, et si v2 l’emporte, v1 disparaît. Mêmes données — `monthStats`, `yearProjection`, `baseCost`, `spentOn`, `groupTotals` — et aucun calcul refait autrement ; le balisage vit sous `.v2`, dont il reprend les jetons, la fiche, l’anneau, les pastilles, les vignettes d’objectif, le panneau de situation et la table de ventilation.

Ce que l’écran d’origine posait comme problème : cinq cartes empilées qui répondaient chacune à une question sans qu’aucune ne dise laquelle regarder, et surtout **aucune trace des objectifs annuels** ailleurs que dans une grille de tuiles reprise du mensuel. L’année a pourtant ses questions propres — quand un poste a dérapé, quels mois ont tenu — que douze totaux additionnés ne posent pas.

- **Trois sous-onglets** : *L’année* (le verdict), *Où ça part* (l’exploration), *Mois par mois* (le détail). L’ancien écran tenait sur quatre écrans de défilement ; chacun de ceux-ci tient sur un écran et demi.
- **La référence change de nature, et c’est le seul choix qui ne se déduisait pas du mensuel.** « Habituellement » y vaut la moyenne des trois mois précédents : trois échantillons d’un même régime de dépense. Trois années ne sont pas trois échantillons d’un même régime — un déménagement, un changement de salaire les séparent — et l’application n’en a de toute façon que rarement trois. La comparaison se fait donc **contre l’an dernier seul, revalorisé de l’inflation réglée**, exactement comme le fait déjà l’écart par poste partout ailleurs. La coupe se fait au **même jour de l’année**, à la date près : les opérations portent leur date, aucune interpolation n’est nécessaire là où le mensuel devait en faire une.
- **L’exemption de rythme change de cible.** Sur un mois, le loyer fausse la lecture parce qu’il part dans les premiers jours et que la barre crierait au dépassement dès le lendemain. Sur une année, il ne la fausse plus du tout : il s’étale par douzièmes, exactement comme le calendrier. Ce qui fausse le rythme annuel, c’est **l’échéance rare** — une assurance payée en une fois en mars met son poste à 100 % dès le printemps, et le laisse en retard apparent jusque-là. Sont donc dispensés du verdict de rythme les postes dont les charges semestrielles ou annuelles pèsent au moins un tiers du plafond, contre 0,6 de charges fixes sur le mensuel.
- **Le panneau d’un objectif dépassé s’ouvre sur les douze mois du poste**, avant la ventilation et les plus grosses dépenses. Un dépassement annuel se lit d’abord dans sa date : un poste qui a explosé en mars et un poste qui déborde tous les mois demandent deux décisions différentes, et la ventilation seule ne les distingue pas. Un trait continu marque le douzième du plafond — continu, parce que douze petits traits séparés se liraient comme un ornement, et parce qu’il doit rester visible quand tous les mois sont au-dessus, ce qui est justement le cas où il faut le voir.
- **Les barres n’ont pas de piste.** Premier essai avec un fond de 56 px sous chaque mois : le rectangle vide se lisait lui-même comme une barre, et un mois à 6 % du maximum disparaissait dedans. Une simple ligne de sol, et l’encre ne dit plus que ce qui a été dépensé.
- **Les charges fixes sont comptées telles qu’elles ont été payées**, échéance par échéance, et non lissées en équivalent mensuel comme sur l’écran du mois. Le lissage est la bonne lecture pour un mois, où une assurance annuelle doit peser son douzième ; sur une année elle est soit passée, soit pas, et la somme exacte est disponible. L’appariement se fait sur la clé du détecteur, forme composée `(marchand, catégorie)` comprise.
- **La série de douze barres colore le pic, pas le dernier mois.** Sur un mois, la dernière barre est celle qu’on consulte ; sur une année close, la douzième n’a rien de particulier à dire. Encore faut-il qu’il y ait un pic : sur un poste régulier, les douze mois se valent à quelques euros près et colorer le plus haut désignerait un mois au hasard — la teinte n’apparaît donc que si le maximum dépasse la médiane d’un bon tiers. Les mois d’une année en cours qui ne sont pas encore arrivés s’effacent : à pleine encre, ils se liraient comme des mois sans dépense.
- **Ce qu’il reste**, en pied du panneau de situation : la marge encore libre sous les plafonds annuels, et ce qui en est déjà réservé — les charges mensuelles au prorata des mois restants, les échéances plus rares une par une, au mois où elles tombent. Une assurance déjà payée en mars ne pèse plus sur la fin d’année ; celle qui tombe en novembre, si. Sur une année close, le pied change de sujet et décompose l’écart poste par poste, au-delà de 50 € — sous ce seuil, l’écart d’une année sur l’autre relève du bruit.
- **Mois par mois** rend la table que l’ancien écran donnait en barres : revenus, dépenses, épargne, taux et objectifs tenus, douze lignes cliquables vers l’écran du mois. En dessous, la comparaison entre années, conservée de v1. Les mois d’une année en cours qui n’existent pas encore gardent leur ligne — pour que les douze restent comparables — mais s’effacent.
- **« Tenu » attend que l’année soit close.** La pastille annonçait d’abord presque tous les objectifs « dans les clous », en comptant ceux qui n’avaient pas franchi leur plafond **annuel** — ce que tous satisfont début janvier sans avoir rien prouvé. C’est précisément la victoire jamais disputée que l’application dénonce ailleurs, et elle contredisait les vignettes juste en dessous, dont plusieurs portaient le carré « en avance sur le rythme ». Tant que l’année court, la pastille et l’en-tête comptent donc **les postes dans le rythme**, et le sous-titre nomme le reste : les postes déjà dépassés, et ceux en avance. Une fois l’année close, le rythme n’a plus de sens et « tenus » reprend sa place.
- **Les trophées de l’année** s’annoncent entre les pastilles et les objectifs, dans la couleur du plus rare. Le mensuel annonce celui qui vient de tomber ; l’année fait le compte de ce qu’elle a rapporté.
- **L’état est cloisonné** : `y2tab`, `y2goal`, `y2group`, `y2cat`, `y2cmp`, `y2pick`. Ouvrir un poste dans l’Année ne change rien à ce qui est ouvert dans le Mois, et inversement. `UI.year` reste partagé entre les deux écrans annuels, faute de quoi passer de l’un à l’autre ramènerait à l’année en cours.
- **Vérifications.** Aucune fonction de l’écran mensuel n’est modifiée ; les onze vues d’origine et les trois sous-onglets du Mois se rendent sans erreur. Les trois sous-onglets de l’Année sont rendus sur quatre années — deux closes, celle en cours, et une année à venir qui n’a encore aucune opération — en thème clair et sombre, sans une seule erreur de console. Les replis à 1000 et 660 px sont vérifiés : chaque table y déclare autant de colonnes qu’il lui reste de cellules visibles.

### 2026-08-21 — les plafonds mal réglés se signalent

Un objectif jamais tenu depuis un an n’apprend plus rien — mais un objectif jamais **approché** non plus, et celui-là gonfle le « tenus sur douze » d’une victoire qui n’a jamais été en jeu. L’application signale désormais les deux, sans jamais rien changer d’elle-même.

- **La prudence porte sur un seul des deux sens.** Proposer de relever un plafond chaque fois qu’il est dépassé ferait du budget un **cliquet** : la limite suivrait la dépense au lieu de la contraindre, et au bout d’un an chaque objectif vaudrait ce qu’on dépense, c’est-à-dire plus rien. Un plafond trop serré n’est donc signalé que s’il n’a **jamais** été tenu sur douze mois clos, que la médiane le dépasse d’au moins 20 %, **et** que le dépassement ne se réduit pas — un poste qui se redresse n’a pas besoin qu’on relâche sa laisse au moment où la contrainte commence à mordre.
- Le sens inverse est sans risque : resserrer ne dérègle rien. Un plafond jamais atteint à plus de 60 % sur douze mois est signalé sans condition supplémentaire.
- **La médiane, pas la moyenne** : un mois de vacances suffit à empoisonner une moyenne. Et pour un plafond trop lâche, la proposition part du **mois le plus coûteux** plutôt que de la médiane — une limite se pose au-dessus de la fourchette habituelle, pas en son milieu.
- **Rien ne s’applique tout seul.** Le montant s’adopte d’un clic dans **Réglages**, où le changement se fait de toute façon ; le panneau de détail d’un dépassement porte le constat mais **aucun bouton**, pour qu’on ne règle pas un plafond dans le mouvement où l’on constate l’avoir crévé.
- **Une limite qui devient une méthode.** Les plafonds appliqués au passé sont ceux d’aujourd’hui, l’application n’en gardant pas l’historique. Ailleurs c’est une réserve ; ici c’est exactement le bon calcul, puisque la question porte sur le plafond **actuel**. Et la chose se corrige d’elle-même : un plafond qu’on vient de relever redevient tenable et le constat disparaît aussitôt — l’application ne peut pas insister sur une décision qu’on vient de prendre.
- **La fenêtre couvre douze mois, pas six.** Une assurance ou un impôt tombe sur un seul mois de l’année : sur six mois glissants, l’échéance est absente onze fois sur douze. Un poste « Assurances » fait d’une petite mensualité et d’une grosse échéance annuelle se faisait signaler « jamais approché » alors que ce plafond est précisément calibré pour absorber l’échéance. Une année entière garantit que chaque poste est jugé sur son cycle complet — au prix d’un silence tant qu’on n’a pas douze mois clos, ce qui est la bonne réponse : on ne juge pas un plafond sur moins.
- Vérifié sur sept scénarios construits : dépassement stable (signalé), dépassement qui se résorbe (**silence**), plafond jamais approché (signalé), poste sain qui oscille autour de sa limite (silence), poste sans aucune dépense (silence), dépassement de 3 % (silence), et poste à échéance annuelle (silence sur douze mois, faussement signalé sur six).

### 2026-08-20 — « Mois v2 » devient « Mois »

L’essai est concluant : la refonte remplace l’écran mensuel d’origine, qui disparaît. Une seule entrée **Mois** dans la barre latérale.

- **Ce qui est supprimé** : douze fonctions (`viewMonth`, la fiche comparée, les cartes de postes et de charges fixes, la table d’opérations d’origine), six actions devenues sans émetteur, sept champs d’état que plus rien ne lisait, et 44 règles de style dont le sélecteur ne pouvait plus correspondre. Environ 370 lignes.
- **Ce qui est conservé bien qu’écrit pour l’ancien écran** : `kpi()`, `goalCard()`, `goalState()` et `importLabel()`. Ils vivaient dans sa zone mais servent à l’Année et à l’export CSV.
- **Ce qui est rapatrié** : l’ancien écran portait deux gestes qu’on ne trouvait nulle part ailleurs — **Ajouter** une opération à la main et **Vider le mois** pour rejouer un import. Les supprimer avec lui aurait fait perdre des fonctions et pas seulement du code : ils reviennent dans l’en-tête de l’onglet **Opérations**.
- **Ce qui n’est pas rapatrié, délibérément** : les cases « Afficher les doublons » et « Afficher les virements internes ». Le nouvel écran ne les masque plus — il les montre avec leur état et un filtre dédié — si bien qu’il n’y a plus rien à démasquer.
- **Vérifications.** Aucune fonction conservée n’appelle une fonction supprimée ; les dix-huit classes retirées n’apparaissent plus nulle part dans le script et aucune concaténation ne peut les reconstruire, préfixe par préfixe ; les 42 sélecteurs disparus citent tous une classe morte ; les onze vues et les trois sous-onglets se rendent sans erreur.
- Une collision de noms rattrapée au passage : les deux boutons rapatriés portaient d’abord la classe `.acts`, qui désigne déjà les actions révélées au survol d’une ligne d’opération — opacité nulle par défaut. Ils étaient dans le document, corrects au calcul, et invisibles à l’écran.

### 2026-08-20 — l’origine, le débordement, et l’emboîtement des objectifs

- **La courbe partait en l’air.** L’axe courait du 1er au dernier jour, si bien que le premier point portait déjà le cumul de la journée entière à l’abscisse zéro : la dépense du 1er n’avait nulle part où monter et la surface démarrait par un mur vertical, d’autant plus visible qu’un loyer tombe souvent le 1er ou le 2. L’axe part maintenant du **jour 0**, où un cumul vaut zéro par définition, et la première journée occupe la largeur qui lui revient. C’est le second défaut du début de mois, indépendant de l’échantillonnage corrigé plus haut.
- **Le panneau de détail débordait.** Il tient deux tableaux côte à côte et son texte est insécable ; depuis que la grille d’objectifs ne fait plus que la moitié de la colonne, il n’avait plus la place et les colonnes se chevauchaient. Le repli ne se décide plus sur la largeur de la fenêtre — qui ne dit rien de la place réelle — mais sur celle du conteneur, et un nom de commerçant trop long se coupe au lieu de pousser le tableau dehors.
- **Un objectif de sous-catégorie n’a pas de ventilation interne** : le panneau affichait un tableau « Pas de sous-catégorie » et une colonne de catégorie qui répétait le titre à chaque ligne. Il se réduit désormais aux plus grosses dépenses, ce qui est tout ce qu’il avait à dire.
- **Un poste et ses sous-catégories ne se distinguaient pas.** Avec un objectif sur *Abonnements* et deux autres sur *Mobile* et *Internet*, trois vignettes portaient la même icône sans que rien n’indique que la première contient les deux autres — trois choses semblables affichant des chiffres différents. Une **ligne de rattachement** l’établit : le nom du poste au-dessus d’une sous-catégorie, la mention « tout le poste » au-dessus d’un poste qui en contient. L’icône partagée devient alors une information juste — c’est bien le même poste — au lieu d’une confusion. La ligne n’apparaît que si un tel emboîtement existe, et alors sur toutes les vignettes, faute de quoi les chiffres ne s’aligneraient plus d’une vignette à l’autre.

### 2026-08-20 — le début du mois mentait

**« Habituellement » démarrait trop haut.** Sur un mois de 30 jours dont les références en comptent 31 et 28, la courbe grise partait **du loyer entier au 1er** quand le mois consulté était encore à zéro, d’où un mur vertical au bord gauche du graphique.

- La cause : l’échantillonnage à fraction de mois égale arrondissait **au jour supérieur**. `ceil(1/30 × 31) = 2` — le mois de 31 jours était donc compté jusqu’à son 2, loyer inclus, et le loyer figurait dans « habituellement » avant d’exister nulle part. Le défaut n’apparaît que si un mois de référence est plus long que le mois consulté, ce qui explique qu’il passait inaperçu la plupart du temps.
- La correction : un cumul est une **fonction en escalier**, il ne bouge qu’aux frontières de journée. On interpole désormais entre les deux marches qui encadrent la position demandée au lieu de sauter à la suivante. Le 1er du mois retombe à **une petite fraction de ce montant**, et la série reste monotone.
- **Les totaux ne bougent pas** : à la fin du mois la position demandée vaut exactement la longueur de la référence, et l’interpolation rend la dernière marche. « Habituellement » et « Écart » affichent les mêmes chiffres qu’avant — vérifié sur trois mois de longueurs différentes.
- Retiré : le bloc **« Bientôt »** et ses trophées à venir, essayés la veille. La colonne de droite ne porte plus que « Où en est le mois », et son enveloppe disparaît avec lui plutôt que de rester à n’envelopper qu’un seul enfant.

### 2026-08-20 — la courbe retrouve sa pente

Élargie à la moitié de l’écran, la courbe des dépenses cumulées se lisait moins bien qu’avant. Ce n’était pas l’écart entre les deux tracés — identique au pixel près — mais **la pente** : à hauteur constante, doubler la largeur divise l’inclinaison par deux, et deux lignes presque plates se confondent. C’est le *banking to 45°* de Cleveland, appliqué à l’envers.

- **La courbe ne prend plus que la moitié du panneau** et retrouve les proportions qu’elle avait quand celui-ci faisait 296 px. Les chiffres se rangent à côté plutôt qu’en dessous.
- **Le mois habituel devient une plage** au lieu d’une seconde ligne. Deux traits de même nature se confondent dès que la pente faiblit ; un trait posé sur une aire, jamais.
- **Le pied du panneau change de sujet avec l’état du mois.** Tant qu’il court : ce qu’il reste sous les plafonds, ce qui en est déjà réservé par des prélèvements à venir, et ce qui reste vraiment disponible par jour — sans le deuxième terme, un mois calme au 20 paraît confortable alors que des charges attendent encore la fin du mois. Une fois clos, la question n’a plus de sens : le pied montre alors **ce qui a bougé**, poste par poste, contre la même référence de trois mois. Le chiffre d’écart affiché juste au-dessus cesse d’être un verdict sans explication.
- Écarté en chemin : **un score de mois** à la manière des applications de sommeil. Il aurait comprimé en un nombre vague quatre faits que l’écran énonce déjà précisément, ses pondérations auraient été un jugement de valeur déguisé en arithmétique, et il aurait contredit les trophées — qui sont déjà un système de notation, en mieux, puisque chacun nomme ce qui a été fait.
- Corrigé au passage : le compte de colonnes se trompait **encore** d’une piste. `auto-fill` en loge n dès que `n*116 + (n-1)*8` tient dans la largeur — il y a une gouttière de moins que de colonnes — et la marge du conteneur était devinée à 60 px au lieu d’être lue. Quatre colonnes annoncées pour cinq réelles, et la vignette de bord ouvrait sa carte hors de l’écran.

### 2026-08-19 — les deux rangées s’alignent

Le partage entre les objectifs et **Où en est le mois** ne tombait pas sur celui des deux pastilles du dessus : une colonne souple suivie d’un panneau de 296 px d’un côté, deux moitiés égales de l’autre. Deux bordures verticales séparées de quelques dizaines de pixels se remarquent immédiatement.

- Les deux grilles partagent désormais **les mêmes colonnes et la même gouttière**. Le panneau gagne près du double de largeur, la grille d’objectifs passe de six vignettes par rangée à quatre — et la bordure du panneau prolonge exactement celle de la pastille qui le surmonte.
- **La courbe s’étire en largeur sans grandir en hauteur.** À rapport constant elle serait passée de 104 à 238 px et aurait écrasé le tableau ; sur la mise en page repliée, elle aurait dépassé 500 px. Hauteur fixée à 148 px, étirement horizontal assumé, épaisseur des traits préservée par `non-scaling-stroke`. Le point du jour, qui se serait ovalisé, est devenu un segment de longueur nulle à bout rond.
- **Un seul seuil de repli**, à 940 px, au lieu de 940 pour les pastilles et 1080 pour le partage : entre les deux, les rangées cessaient d’être alignées alors que c’est justement ce qu’on venait de leur demander.
- Corrigé au passage : le nombre de colonnes qui décide du côté d’ouverture des cartes de survol était mesuré sur **toute la colonne centrale**, alors que la grille n’en occupe qu’une part — neuf colonnes annoncées pour quatre réelles. Les vignettes de bord droit n’étaient pas repérées, leur carte sortait de l’écran et ouvrait une barre de défilement horizontale. Et sur une seule colonne, la carte, plus large que sa vignette, s’aligne maintenant sur ses deux côtés.

### 2026-08-18 — une collection de trophées

Ajout : une entrée **Trophées** dans la barre latérale, et **60 succès** répartis en cinq familles. Le Patrimoine avait ses jalons ; le Budget a désormais les siens, avec sa propre langue.

- **La rareté se voit.** Cinq rangs — commun, peu commun, rare, très rare, exceptionnel — et c’est **l’ornement** qui les porte : le liseré arrive au deuxième, six rayons au troisième, un laurier ouvert au quatrième, la couronne fermée et une gemme au cinquième. Un premier essai faisait varier un simple compteur de points, et l’on ne sentait rien : un point de plus n’est pas une récompense, une couronne si.
- La couleur suit le même mouvement, **de la pierre à la braise** en passant par le bleu, l’indigo et l’améthyste. Ni bronze, ni argent, ni or : l’échelle n’appartient qu’au Budget et ne se confond jamais avec les médaillons ronds du Patrimoine. Comme l’ornement dit le rang autant que la teinte, elle survit au daltonisme.
- **La forme de l’emblème dit la famille**, la couleur ne parle que de rareté. Un seul système de couleur par badge au lieu de deux : jetons pour l’Épargne, maillon pour la Régularité, écu pour la Discipline, feuille pour la Sobriété, dé pour les **défis loufoques** — cette dernière famille n’ayant volontairement aucun rapport avec la bonne gestion, ce qui empêche l’ensemble de devenir moralisateur. On y trouve le compte rond, la journée à vingt opérations, le palindrome à 12,21 €, les jumeaux parfaits et le 29 février.
- **Seuls les mois clos comptent.** Un mois en cours porte un salaire entier et des dépenses partielles : son taux d’épargne est flatteur et son total tronqué, si bien qu’un trophée décroché là-dessus ne voudrait rien dire. Il apparaît donc quand le mois se ferme, pas avant.
- **Le décompte part d’octobre 2023**, date à laquelle le budget a commencé à être vraiment tenu. Ce qui précède traîne dans l’historique sans avoir jamais été suivi : compté, il gonflerait les cumuls et découperait les séries sur des mois fantômes. Chaque trophée porte le mois où il a été gagné, pas celui où on le découvre.
- **Calibrage.** Un premier jeu de seuils, réglé sur des données de test médiocres, débloquait trop de trophées d’un coup — la collection était pliée avant d’avoir commencé. Les rangs hauts montent donc d’un cran (60 % d’épargne au lieu de 50, quarante-deux mois de série au lieu de trente-six, 200 000 € cumulés au lieu de 120 000), et deux sommets délibérément lointains rejoignent le rang cinq : **une année civile entière à 50 % d’épargne** et **cinq ans sans un seul objectif dépassé**. Sur quatre profils simulés, la collection va de 32 % à 43 %, l’exceptionnel restant à une pièce au mieux.
- Deux réglages de justesse au passage. **« Année bissextile » redescend au rang deux** : n’importe quel historique couvrant un 29 février le décroche, c’est une curiosité de calendrier et non une performance. Et un **« poste divisé par deux » demande désormais un poste d’au moins 100 € par mois** — en dessous, un achat exceptionnel l’année d’avant suffit à produire la chute.
- Réserve honnête, inscrite dans le code : les objectifs mensuels appliqués au passé sont ceux d’aujourd’hui, l’application ne conservant pas l’historique des plafonds. Discipline et Régularité s’en trouvent légèrement optimistes.
- Un trophée non acquis garde **son emblème en creux et son arc de progression** sur le contour de l’hexagone, avec le pourcentage parcouru — sauf les défis tout-ou-rien, qui n’ont pas de palier à gravir et restent donc à zéro tant qu’ils ne sont pas décrochés. Il reste une cible, pas un échec — et le survol donne la définition exacte ainsi que le mois du déblocage.
- Sur **Le mois**, un trophée décroché dans le mois consulté s’annonce entre les pastilles et les objectifs, **dans la couleur de sa rareté** : un exceptionnel ne s’annonce pas comme un commun. Le plus rare passe devant, les autres se comptent d’une ligne.

### 2026-08-18 — un second écran mensuel

Ajout : un onglet **Mois v2** dans la barre latérale, à côté de **Mois** laissé intact au pixel près. Même mois consulté, mêmes données — `monthStats`, `baseCost`, `comparisonRows`, `merchantsOfCat`, `patLinkedMove` — et aucun calcul refait autrement : seule la mise en forme change. Les deux coexistent le temps de trancher ; si v2 l'emporte, v1 disparaît. *(C'est ce qui est arrivé — voir l'entrée du 20 août.)*

Ce que l'écran d'origine posait comme problème : six cartes de poids visuel identique, empilées sur cinq écrans de défilement. Même bordure, même titre, même carte — rien n'y disait ce qui compte, et le chiffre des dépenses revenait sous cinq angles différents. Un écran qui ne hiérarchise pas laisse le lecteur faire le tri à chaque visite.

- **Trois sous-onglets** au lieu d'un empilement : *Le mois* (le verdict), *Où ça part* (l'exploration), *Opérations* (la vérification d'après import). Chacun tient sur un écran et demi.
- **Le mois s'ouvre sur une fiche** — revenus, dépenses, épargne posés en soustraction avec un trait de total — et sur un **anneau de taux d'épargne qui se ferme quand l'objectif est atteint**. La bande de cinq indicateurs a disparu : elle donnait cinq chiffres de même taille sans dire lequel regarder. Les colonnes de comparaison n'ont pas été reprises non plus, l'écran devant montrer le mois consulté et non une analyse.
- **Les objectifs ne se valent pas.** Un objectif tenu ne mérite qu'une coche ; un objectif dépassé mérite une explication. Le premier se réduit à une cellule verte, le second se déplie en **deux tableaux de chiffres** — la ventilation interne du poste et les plus grosses dépenses. Jamais un paragraphe : les chiffres se lisent en colonne, la prose non.
- **Le rythme du mois** est marqué sur chaque jauge : ce qui dépasse le repère consomme son budget plus vite que le mois ne s'écoule. Sur une grille à colonnes égales, ces repères s'alignent en verticales d'une rangée à l'autre. **Les postes majoritairement engagés en sont exemptés** — le loyer part dans les premiers jours, et la barre aurait crié au dépassement dès le lendemain, tous les mois.
- **L'écran s'adapte au mois.** Sur un mois clos, le rythme, les repères et les « reste x € » disparaissent : un mois terminé n'a pas d'aujourd'hui, et le bilan est alors la seule lecture qui vaille.
- **Où ça part** s'ouvre sur le partage **charges fixes / arbitrable** — la seule chose qui explique pourquoi le logement écrase tout et pourquoi on n'y peut rien. Suit la ventilation à trois niveaux, poste puis sous-catégorie puis commerçant, dans une seule grille où l'indentation fait la hiérarchie et où les colonnes de chiffres restent alignées de bout en bout.
- **L'écart contre l'an dernier devient une colonne** au lieu d'une carte entière avec sa légende à quatre entrées. Barre divergente centrée sur zéro, bande neutre à ±5 %, et la bascule **% / €** conservée : le pourcentage dit la proportion, l'euro dit l'ampleur, et aucun ne remplace l'autre. L'échelle des barres suit le mode. Un écart déclaré non significatif ne tire plus aucune barre — une référence à 0 € produisait mécaniquement « +100 % » et un poste calme criait au dérapage.
- **Six mois d'historique par poste**, en barres et non en courbe : un mois est une valeur close, pas un point sur un continuum. C'est la seule colonne qui montre qu'un poste n'a pas de rythme mais des pics.
- **Opérations** troque les cases à cocher contre des **filtres nommés et comptés** — à catégoriser, doublon probable, virement interne, charges fixes — qui mettent le travail restant en avant au lieu de le cacher, et se recomptent par **lot d'import**. La date ne s'affiche qu'une fois par journée, et les actions n'apparaissent qu'au survol : trois icônes sur chaque ligne faisaient un rideau de pictogrammes au-dessus des chiffres.
- Un virement interne ne se juge pas sur sa catégorie mais sur **sa destination** : le compte de patrimoine où l'argent a atterri, ou bien **« aucun compte »** en ambre — l'argent a quitté le budget sans jamais entrer dans le patrimoine, et c'est un trou qui passe devant les catégories manquantes.
- **« Débité » et « dépenses » sont distingués.** Le total du relevé dépasse le total analysé de tout ce qui n'est pas classé ; un même mot pour les deux faisait passer cet écart pour une erreur à chaque import. Le pied de tableau fait le rapprochement.
- **Les flèches de navigation ne bougent plus.** L’étiquette du mois était à largeur libre : « mai » et « septembre » n’ayant pas la même chasse, les deux flèches se décalaient à chaque clic et il fallait repointer entre deux mois. La barre d’origine réglait déjà le problème par une largeur fixe ; v2 avait perdu le réglage en route.
- **Le titre du mois ouvre un sélecteur de période** : l’année d’abord, puis le mois dans une grille de douze. Se promener à coups de flèches devient pénible dès deux ans d’historique. Les mois qui portent des opérations sont marqués d’un point — sauter dans un mois vide est le seul faux pas que ce panneau puisse faire commettre — le mois en cours est cerné, et un bouton **Mois en cours** y ramène d’un geste. Le panneau se referme au clic ailleurs ou par Échap.
- **Les objectifs passent en anneaux.** La grille de tuiles faisait arc-en-ciel, et la forme y était pour autant que la couleur : une tuile de 278 sur 100 px est presque trois fois plus large que haute, et neuf d’entre elles remplies de teinte font un patchwork. Les vignettes tombent à 118 px, la surface colorée de 100 % à quelques pour cent, et la section entière de 340 à 230 px. C’est ce que Tufte appelle un « small multiple » : même forme, même échelle, la comparaison se fait toute seule.
- **Un poste dépassé change d’icône**, pas seulement de couleur : la maison brûle, le panier se renverse, le capot prend feu, le cœur se fend, le sac se déchire, le signal se barre, le ticket se coupe en deux, le reçu se déchire. Une planche d’essai à 28, 20 et 14 px a tranché entre deux grammaires : un même petit motif de flamme posé sur chaque icône devenait une tache illisible, tandis qu’une métaphore par objet tient jusqu’à 14 px — **à condition qu’elle change la silhouette et non qu’elle ajoute un détail**. Les trois premières versions du panier, de la voiture et du reçu ont été redessinées pour cette raison.
- **Un panneau « Où en est le mois » referme la grille d’objectifs.** Elle se terminait en dents de scie et laissait un vide en bas à droite. Le panneau n’est pas là pour combler : les anneaux répondent poste par poste, lui répond **pour le mois entier**, ce que rien d’autre ne faisait. Une courbe des dépenses cumulées jour après jour, doublée de la même courbe moyennée sur les trois mois précédents, dit d’un coup d’œil si le mois dérape **et depuis quand** — un décrochage se voit à la date où il commence. La projection part du jour courant en pointillé, rouge si elle passe au-dessus du mois habituel.
- Un **point d’aide** sur la ligne « Habituellement » dit d’où sort le chiffre, et **nomme les mois retenus** plutôt que de rester générique : « moyenne des 3 mois précédents — juillet, juin et mai 2026 ». Il précise que les mois sans dépense sont écartés, et pourquoi la comparaison se fait à fraction de mois égale.
- L’échantillonnage de la courbe de référence se fait **à fraction de mois égale et non à jour égal**, sans quoi un février de 28 jours se comparerait mal à un mois de 31.
- En pied du panneau, **ce qu’il reste à encaisser** : les charges fixes dont la date n’est pas encore passée, avec leur total. Un mois calme au 20 peut réserver des prélèvements dans ses derniers jours, et rien ne le disait.
- **Le repère de rythme survit à l’anneau.** J’avais cru qu’un arc ne saurait pas le porter ; il le porte très bien, sous la forme d’une encoche posée sur la circonférence à l’angle du mois écoulé. L’arc qui la dépasse consomme son budget plus vite que le mois.
- Correction du même jour : la carte de survol était bâtie en `<span>` — un `<button>` ne pouvant contenir que du texte — et renfermait un `<table>`. Balisage invalide, que le navigateur démonte : titres collés, tableau éjecté. Même cause pour l’anneau, un `<span>` ne prenant ni largeur ni hauteur, si bien que l’icône tombait sous le tracé au lieu d’en occuper le centre. **La vignette et sa carte sont désormais sœurs dans un conteneur** au lieu d’être imbriquées : le bouton garde sa sémantique, la carte redevient du vrai balisage. La pastille d’état passe dans le coin de la vignette, où elle ne mange plus le tracé de l’anneau, et **la vignette dont on lit le détail se distingue** de ses voisines par un liseré et une flèche vers son panneau.
- La carte de survol perd ses phrases d’introduction. « Mois clos », « au 19 du mois, 61 % est écoulé », « poste presque entièrement engagé » : trois lignes de prose pour dire ce que le lecteur sait déjà ou que le tableau montre. Le jour se dit désormais dans le libellé de la ligne qu’il qualifie — **Rythme attendu au 19** — et la carte s’ouvre directement sur les chiffres.
- Le bloc **À traiter** perd son fond vert quand tout est classé : la coche suffit à le dire, et une bonne nouvelle n’a pas besoin d’être peinte.
- **Le survol donne le détail et la projection.** Rythme attendu à ce jour, dépensé, écart en euros et en points, puis **la fin de mois estimée** — la seule ligne qui dise si le plafond tiendra. Sur un poste presque entièrement engagé, la carte explique que le rythme ne s’y applique pas plutôt que d’afficher une projection absurde ; sur un mois clos, elle ne montre que le résultat. Elle tient entièrement en CSS, sans aucun état : le rendu peut refaire le DOM sans la faire disparaître.
- **La palette est vérifiée sous deutéranopie et protanopie** (simulation Viénot 1999). La première tentative échouait : ses fonds vert et rouge tombaient à un écart perçu de 2,1, soit deux teintes indiscernables, alors qu'ils portaient le signal principal. Le rouge vire au **carmin** et le vert à l'**émeraude**, ce qui les écarte sur l'axe bleu-jaune, seul axe préservé ; les trois états diffèrent aussi en clarté, donc en niveaux de gris. Écarts obtenus : 20,0 en thème clair, 27,9 en sombre.
- **Surtout, la couleur ne porte plus seule le sens** : cercle pour un objectif tenu, carré pour un poste en avance, triangle pour un dépassement. Sur un mois sans faute, la grille montre neuf cercles identiques — le message passe entier même quand le vert apparaît gris.
- Les postes reçoivent une **icône teintée**, prise dans une gamme d'identification à part : huit teintes régulières de l'arc froid 205°–345°, toutes à plus de 36° des teintes qui portent un verdict. Les couleurs de groupe d'origine contenaient un vert et un rose-rouge, qui se seraient lus comme une réussite et un dépassement.
- **L'animation ne se déclenche que sur un changement de contexte** — chargement, mois, onglet — et jamais sur un dépliement. La rejouer à chaque clic donnait un battement d'écran insupportable quand on analyse.
- Deux **polices sont embarquées en base64**, sous-ensemblées au latin français : Archivo pour les chiffres et l'interface, Newsreader pour les rares phrases. Le fichier passe de 379 à 535 Ko, mais aucune requête réseau n'est nécessaire — l'application doit fonctionner hors ligne comme depuis GitHub Pages, ce qu'un CDN de polices ne garantit pas.
- Piège rencontré : **les styles de v2 sont cloisonnés sous `.v2`, mais l'inverse n'est pas vrai** et les règles d'origine atteignent son intérieur. Deux classes portaient le même nom des deux côtés — `.gcell`, que le Patrimoine utilise pour sa grille mensuelle avec `height:21px`, écrasait les cellules d'objectif de 100 à 36 px, et `.num` imposait sa police mono aux chiffres. D'où `.objcard`, `.ringmark` et un override explicite.

**Deux charges fixes du même fournisseur s'annulaient l'une l'autre.** `detectRecurring` regroupait par marchand seul. Un assureur prélevant l'habitation et l'auto faisait donc deux prélèvements par mois sous une seule clé, et tombait sous le garde-fou « plusieurs factures par mois = dépense variable ». Les deux charges disparaissaient **sans le moindre signalement**, et le matelas de sécurité, qui se calcule sur ce total, se trompait d'autant. Cas fréquent : assureur habitation et auto, opérateur mobile et box, deux compteurs chez le même fournisseur d'énergie.

- Le regroupement se fait désormais par **(marchand, catégorie)**. Vérifié : deux contrats sous le même nom de marchand donnaient zéro, ils donnent maintenant leur somme.
- **La clé ne se complique que pour les marchands réellement scindés**, si bien que les arbitrages déjà enregistrés continuent de s'appliquer. Celles qui gagnent une clé composée sont précisément celles qui n'étaient jamais détectées — aucune décision ne pouvait leur être attachée.
- Effet de bord corrigé au passage : la catégorie retenue pour une charge n'est plus « celle de la dernière opération rencontrée », mais celle du groupe auquel la charge appartient.

**« Socle » devient « Charges fixes »** dans toute l'application, et la carte « Coût de base » avec elle. Le mot était juste mais trop abstrait pour ce qu'il désigne, alors que « charges fixes » est le terme courant du budget des ménages — et qu'il s'apparie avec le **reste à vivre**, déjà présent à côté.

### 2026-08-17 — ce que l'impôt prendrait

- Ajout : en bas de l'écran **Analyse**, une carte **Ce que l'impôt prendrait** chiffre enveloppe par enveloppe l'impôt latent sur la plus-value, et affiche le **net réellement disponible** si l'on retirait tout. La plus-value affichée jusqu'ici était brute : le gain d'un PEA et celui d'un livret A se lisaient de la même façon, alors que le premier laisse 18,6 % au fisc au retrait et le second rien. Le patrimoine affiché n'était donc pas entièrement disponible, et rien ne le disait.
- Le tableau « Où en est chaque compte » n'est pas touché : à sept colonnes de chiffres, l'œil ne se pose nulle part. La fiscalité est un autre sujet, elle a sa carte.
- **Le taux dépend d'une date**, d'où deux nouvelles colonnes dans **Comptes → Réglages des comptes** : **Ouvert le** et **Fiscalité**. Un PEA passe de 31,4 % à 18,6 % au franchissement des cinq ans, une assurance-vie de 30 % à 24,7 % à huit ans. À défaut de date saisie, l'ancienneté est déduite de la plus ancienne donnée connue — ce qui sous-estime l'âge d'un compte repris en cours de route, donc surestime l'impôt. Ces lignes portent un `≈` et sont nommées en clair sous le tableau. Le sélecteur de régime tranche ce que la classe de compte ne dit pas : livret réglementé ou livret bancaire fiscalisé, résidence principale ou immobilier locatif.
- **Les prélèvements sociaux n'ont plus un taux unique.** La CSG sur les revenus de placement est passée de 9,2 % à 10,6 % pour ceux perçus en 2026, portant le total à **18,6 %** — la flat tax vaut donc 31,4 % et non plus 30 %. Le taux de **17,2 %** est maintenu pour l'assurance-vie, le PEL, le CEL, le PEP et les plus-values immobilières. Les deux coexistent dans le calcul.
- Rien n'est prélevé sur un gain latent : **l'impôt ne se déclenche qu'au retrait**, et une moins-value ne doit rien — ces lignes affichent `—` au lieu d'un zéro trompeur. Le total est explicitement libellé « les comptes ci-dessus », les taux différant d'une enveloppe à l'autre.
- **« Si vous attendiez »**, dans la même carte : chaque palier d'ancienneté à venir, la date à laquelle il tombe, le taux qui s'appliquera alors et ce qu'il fait économiser. Un PEA proche de ses cinq ans coûte 31,4 % aujourd'hui et 18,6 % quelques mois plus tard — le chiffre du jour ne dit pas qu'il suffit d'attendre, et c'est pourtant la seule décision que l'écran puisse éclairer. Les paliers déjà franchis sont omis, ceux qui n'allègent rien aussi.
- La plus-value y est **figée à sa valeur du jour**, volontairement : l'écart montré ne vient que du calendrier fiscal, pas d'un rendement supposé. Mélanger les deux ne dirait plus ce qui vient du marché et ce qui vient de la patience.
- L'**abattement pour durée de détention** de l'immobilier est désormais déduit du taux affiché, et non renvoyé aux notes : il ne dépend que de la durée, donc de rien qu'il faille supposer, et il est massif — à 21 ans de détention, 96 % de l'impôt sur le revenu a disparu. Afficher 36,2 % sur un bien qui n'en paiera que 6 aurait été faux plutôt que prudent. Les deux calendriers sont distincts, l'impôt sur le revenu s'éteignant à 22 ans et les prélèvements sociaux seulement à 30. L'abattement déjà acquis se lit sous le nom du compte.
- Les 4 600 € annuels de l'assurance-vie restent, eux, **hors du calcul** : ils se comptent sur le foyer et sur l'ensemble des contrats, ce que l'application ne connaît pas. La note le dit, et rappelle qu'étaler un rachat sur deux années civiles double l'abattement.
- Cas laissé de côté sciemment : sur un PER, les **versements** déduits à l'entrée seront imposés au barème à la sortie en capital. Signalé, non chiffré — la tranche marginale du moment n'est pas connue.
- La carte est placée **en dernier**, sous « Performance mensuelle » : la fiscalité ne se lit pas en passant, et elle vient après que la performance a dit ce que le patrimoine a gagné.

### 2026-08-17 — deux pertes de données silencieuses

Deux défauts sans rapport l'un avec l'autre, qui faisaient tous deux disparaître du travail sans le moindre message.

**Deux fenêtres ouvertes s'écrasaient l'une l'autre.** Chaque fenêtre garde sa copie en mémoire et réécrit la base entière à chaque enregistrement : la dernière à écrire ramenait tout son état et effaçait ce que l'autre avait fait depuis. Pas une fusion ratée — un retour en arrière complet, budget et patrimoine compris. Une fenêtre laissée ouverte la veille portait l'état de la veille, et il suffisait d'y cliquer sur **Thème** (qui enregistre, lui aussi) pour perdre la journée.

- Une **révision** est désormais tenue dans une clé de stockage à part, pour être relue sans déballer 300 Ko de JSON à chaque écriture. Avant d'écrire, une fenêtre vérifie qu'elle part bien de la révision qu'elle a lue ; sinon elle se déclare périmée et n'écrit plus rien.
- L'événement `storage` la prévient **dès que l'autre enregistre**, avant même qu'on ait touché à quoi que ce soit : un bandeau rouge non escamotable propose de recharger.
- L'export lisant la mémoire et non le stockage, il reste possible de **sauver le travail d'une fenêtre périmée** avant de recharger. Le bandeau le rappelle.

**Le rendu avalait la saisie suivante.** `render()` remplace tout le DOM d'un bloc. On tapait un montant dans la grille des valorisations, on cliquait dans le champ voisin, et l'événement `change` du premier partait *avant* que le clic n'aboutisse : le rendu détruisait le champ visé et le focus retombait dans le vide. Les chiffres suivants n'allaient nulle part. Même chose en cliquant sur un bouton **Ajouter** juste après une saisie — le bouton disparaissait sous le clic, et rien n'était ajouté.

- Un rendu déclenché par un `change` **attend la fin du geste**, le temps que le clic ou la tabulation ait désigné sa cible.
- Le rendu **rend au champ actif son focus, son curseur et ce qui y était tapé** — la valeur comprise, un champ en cours d'édition n'étant pas encore enregistré.
- Corrige d'un coup les vingt champs concernés, dont les deux grilles où l'on enchaîne le plus de saisies : les valorisations mensuelles et les revenus.

### 2026-08-17 — un virement classé, un versement enregistré

- Ajout : au moment de classer une opération dans **Épargne & transferts**, la carte de tri demande **vers quel compte l'argent part** (ou d'où il revient, pour un montant reçu). Le mouvement de patrimoine est créé dans le même geste, à la date et pour le montant de l'opération, signe inversé : ce qui sort du compte courant entre sur le compte d'épargne. Un virement interne ne se volatilise pas — il va sur un autre compte qui nous appartient, et le tri est le seul moment où l'on a la destination en tête.
- **« Aucun » reste un choix de plein droit** : retrait d'espèces, virement entre deux comptes courants, compte non suivi. Rien n'entre dans le patrimoine sans une destination désignée, et la carte dit laquelle des deux choses va se produire avant qu'on valide.
- Les comptes sont proposés **dans l'ordre où ils ont des chances d'être les bons** : ceux qui reçoivent déjà le plus de versements d'abord, ceux qui sont alimentés sur la fiche de paie en dernier, un virement bancaire n'y allant jamais. Les comptes clôturés ne sont pas proposés.
- **« Mémoriser » retient aussi la destination.** Le prochain virement du même libellé arrive avec son compte déjà coché, à un `Entrée` près. En revanche, choisir une destination **n'entraîne plus les virements jumeaux du même lot** : chacun a son montant et sa date, et rien ne doit entrer dans le patrimoine sans un geste. Ils restent donc dans la file, déjà remplis.
- Le lien est **réversible et cohérent dans les deux sens** : `Précédent` retire le mouvement créé, reclasser l'opération en dépense le retire aussi, supprimer l'opération l'emporte avec elle, et supprimer le mouvement côté Patrimoine libère l'opération. Un mouvement sans opération se compterait comme de la performance.
- Les saisies manuelles de l'onglet Comptes ne sont **jamais** concernées par ce ménage. Celles nées d'un virement portent une étiquette « budget » dans la liste des mouvements, et l'opération correspondante affiche le compte qu'elle a alimenté dans le tableau des opérations.
- Une restauration partielle (Budget seul ou Patrimoine seul) **coupe les liens** au lieu d'en inventer : les deux moitiés viennent de fichiers qui ne se connaissent pas. Les mouvements sont conservés, simplement redevenus des saisies ordinaires.

### 2026-08-11 — écran des jalons

- Ajout : un écran **Jalons**, sous forme de **badges** — médaillons circulaires, rang bronze / argent / or / platine selon la place du jalon dans sa famille, pastille verte sur les acquis, anneau de progression sur les autres.
- **Quatre-vingt-cinq jalons en quatorze familles** : paliers de patrimoine, plus-value cumulée, multiplicateurs du point de départ, trajectoire, régularité des versements, coups d'éclat (les gains d'un seul mois), diversification, sécurité, indépendance, repères français, rendement, curiosités, coups durs et traversées.
- **Coups durs** et **Traversées** récompensent les mauvais moments — perdre 1 000 € en un mois, un trimestre dans le rouge, un creux de 10 % depuis son sommet, verser et voir le patrimoine baisser quand même, repasser sous un palier déjà franchi. Un tableau qui ne fêterait que les hausses laisserait entendre qu'une baisse est une faute ; elle fait partie du métier, autant lui donner un nom. Les rangs y suivent la sévérité : le pire de chaque famille est platine.
- **Indépendance** mesure le patrimoine en années de dépenses, jusqu'aux vingt-cinq ans de la règle des 4 %. **Repères français** confronte le patrimoine aux médianes INSEE 2024 par tranche d'âge — patrimoine brut, résidence principale comprise, ce que les libellés précisent.
- **Curiosités** ne sert à rien financièrement, et c'est le but : une performance mensuelle à 1,23 % pile, deux décimales identiques, un patrimoine palindrome, un versement un vendredi 13 ou le 1<sup>er</sup> janvier. Des collectibles, pas des objectifs.
- La progression est affichée pour chaque jalon non atteint, et le plus proche est mis en avant. Un badge grisé sans contexte décourage ; le montant atteint, face à celui du palier, donne une direction.
- Une famille **entièrement décrochée change d'allure** : bordure et fond dorés, coupe dans le titre, pastille « Complet » à la place du décompte. Sans récompense visible pour la collection entière, il n'y a aucune raison de viser le dernier badge d'une série.
- L'écran s'ouvre depuis l'icône coupe, à côté du bouton de rafraîchissement des repères du graphique d'évolution.

### 2026-08-11 — effort d'épargne

- Ajout : carte **Effort d'épargne** dans Analyse, qui confronte année par année ce que le budget a dégagé (revenus moins dépenses) à ce qui est réellement parti vers les comptes de patrimoine. Elle répond du même coup à « combien ai-je versé cette année », qui n'existait jusqu'ici que pour l'année en cours, dans le bandeau de l'Aperçu.
- L'écart entre les deux n'est pas une erreur mais une information : de l'argent resté sur le compte courant, des dépenses non classées, ou à l'inverse des versements venus d'ailleurs que du budget de l'année. La colonne **Part placée** montre quelle fraction de la capacité d'épargne a effectivement rejoint le patrimoine.
- La balance reste vide tant qu'aucun revenu n'est saisi pour l'année : sans revenu, elle ne serait qu'un cumul de dépenses. L'année contenant la reprise initiale est signalée, son premier mouvement n'enregistrant que ce qui dormait déjà sur les comptes.
- Les enveloppes **alimentées sur la fiche de paie** — PEE, PER d'entreprise — sont exclues de cette comparaison : leur argent ne transite jamais par le compte bancaire, donc jamais par le budget, et le compter fausserait la part placée. Il reste bien entendu dans le versé cumulé et dans la plus-value. Le classement se déduit du type de compte mais se corrige au cas par cas dans **Comptes → Réglages des comptes**, un PER alimenté par virement volontaire sortant, lui, du budget.

### 2026-08-11 — sauvegardes séparées

- Ajout : l'export JSON se fait au choix sur **tout**, **le Budget seul** ou **le Patrimoine seul**. On peut vouloir emporter son patrimoine sans trois ans de relevés bancaires, ou archiver un budget sans y joindre l'historique de ses placements. Le nom du fichier porte la partie exportée — au moment de restaurer, six mois plus tard, c'est la seule chose qu'on ait sous les yeux.
- Ajout : la restauration passe par une **fenêtre qui montre d'abord ce que contient le fichier** (opérations, imports et règles d'un côté ; comptes, valorisations, mouvements et crédits de l'autre), puis laisse choisir la partie à reprendre. Les parties absentes du fichier sont proposées désactivées, ce qui rend impossible d'effacer un patrimoine avec un export Budget. La partie non choisie n'est pas touchée.
- Modification : les **réglages suivent leur moitié**. Inflation, zone neutre, doublons et objectif d'épargne partent avec le Budget ; rendement, versement, objectif de palier et épargne de précaution avec le Patrimoine. Sans cette séparation, restaurer un export Patrimoine écraserait l'objectif d'épargne du Budget.
- Modification : le bloc « Données du budget » quitte **Réglages** pour l'onglet **Données**, qui rassemble désormais tout ce qui entre et tout ce qui sort — les trois imports d'un côté, les exports, la restauration et l'effacement de l'autre. Il y avait deux endroits pour exporter, c'était un de trop. Réglages ne garde que ce qui se règle : des valeurs, pas des traitements sur l'ensemble des données.

### 2026-08-10 — refonte du suivi de patrimoine

L'onglet Patrimoine passe de deux à quatre écrans, plus une vue de détail par compte.

**Aperçu** — refondu autour de trois questions : combien j'ai, d'où vient l'évolution, où ça va.

- Ajout : **décomposition effort / marché**. Toute variation se sépare en ce qui a été versé et ce que les placements ont rendu ; les confondre fait passer un virement pour une performance. Le calcul existait déjà en interne, il n'était jamais affiché.
- Ajout : bandeau avec le **patrimoine net** et la variation du mois. Performance et montant tiennent dans une seule étiquette, le pourcentage en tête : côte à côte, deux pastilles séparées donnaient l'impression de deux mesures sans rapport.
- Ajout : **graphique d'évolution en aires** — versements cumulés en socle, performance accumulée par-dessus, l'écart entre les deux courbes étant le gain. Il remplace un empilement par classe d'actif qui était illisible passé une dizaine de mois et n'apprenait rien.
- Ajout : **repères historiques annotés** sur cette courbe, chacun relié à sa date. Neuf types sont calculés — cap rond franchi, palier de plus-value, patrimoine doublé ou triplé, premier mois où les placements rapportent plus que le versement, meilleur et pire mois, plus forte baisse et délai pour retrouver le sommet, plus gros versement et plus gros retrait. Le premier mois de l'historique est exclu du « plus gros versement » : cette ligne ne fait qu'initialiser le suivi avec ce qui dormait déjà sur les comptes.
- Ajout : **repères de marché** parmi les jalons — sorties des taux négatifs au Japon, baisses de la BCE et de la Fed, krach du yen, élection de Trump, droits de douane d'avril 2025, records du Bitcoin. Deux au plus s'affichent à la fois, en losange creux et libellé en retrait pour qu'on ne les confonde pas avec un jalon personnel.
- Ajout : le tirage des repères est **aléatoire**, renouvelé à chaque changement de période et par un bouton dédié, et cherche toujours à remplir les cinq emplacements. Le tirage est déterministe entre deux redessins, sinon l'affichage sauterait au moindre clic ailleurs.
- Ajout : **filtres de période** 3 mois à 5 ans sur ce graphique. La performance affichée et la légende suivent l'intervalle choisi ; les périodes plus longues que l'historique disponible sont masquées.
- Ajout : **prochain palier et projection**, avec une **frise chronologique** qui place les caps déjà franchis à gauche et les caps projetés à droite, de part et d'autre d'aujourd'hui. Les hypothèses sont déduites de l'historique par défaut et se règlent dans l'onglet Réglages ; leur détail est derrière un point d'aide plutôt qu'affiché en permanence.
- Ajout : **épargne de précaution** en mois de dépenses couverts, calculée à partir des dépenses réelles du côté Budget. Premier pont entre les deux moitiés de l'application.
- Suppression : la vignette « Comptes N suivis », et le bandeau de KPI qui était dupliqué à l'identique sur l'écran Comptes.

**Analyse** (nouvel onglet) — la répartition et ce que ça rapporte.

- Ajout : **répartition par classe d'actif**, ratios risqué / sécurisé et liquide / bloqué, et alerte lorsqu'une seule ligne dépasse 40 % du patrimoine.
- Ajout : **plus-value latente** par compte — versé cumulé contre valeur actuelle.
- Modification : le tableau unique est **scindé en deux**, « où en est chaque compte » (valeur, versé, plus-value) et « performance année par année ». Sept colonnes de chiffres sur une même ligne ne laissaient l'œil se poser nulle part.
- Ajout : **comparaison des années côte à côte**, la meilleure année de chaque compte étant soulignée — c'est elle qu'on cherche en parcourant une ligne. Un bascule **% / €** montre au choix le taux, qui dit si le placement est bon, ou le montant, qui dit ce qu'il pèse : +3 % sur le PER et +3 % sur le PEA ne sont pas la même journée.
- Suppression : les parts « risqué / sécurisé / liquide / bloqué » de la répartition. Sans allocation cible à laquelle les confronter, ces pourcentages n'appelaient aucune décision ; ce qu'ils avaient d'utile est déjà dit par l'épargne de précaution et par l'alerte de concentration. Les métadonnées de risque et de liquidité des classes d'actif restent en place et suffiraient à les reconstruire le jour où une allocation cible existerait.
- Ajout : grille **mois par mois** — une case par mois, verte ou rouge selon le signe et d'autant plus foncée que le mois a compté, avec la performance de l'année et le nombre de mois gagnants. Elle montre *quand* les choses se sont passées, ce qu'une barre de proportion ne disait pas.
- Ajout : la performance mensuelle affiche **le montant en euros** sous le pourcentage. Un même +2 % ne pèse pas la même chose sur un petit patrimoine que sur un gros.
- Ajout : **performance annualisée** (performances mensuelles enchaînées) et **performance nette d'inflation**, en réutilisant le réglage d'inflation déjà présent.
- Correction : un compte portant des mouvements mais **aucune valorisation** faussait toute la performance globale. Ses versements comptaient au numérateur sans qu'aucune valeur ne leur réponde, si bien qu'un retrait ressortait en gain. Ces comptes sont désormais exclus des calculs de performance, de versements et de plus-value, et signalés à l'utilisateur au lieu d'être absorbés silencieusement. Un compte n'entre par ailleurs dans la performance d'un mois que s'il est valorisé aux deux bornes, pour qu'une première valorisation ne compte pas comme un gain de 100 %.
- Correction : les barres de performance mensuelle partaient toutes de la gauche avec une largeur en valeur absolue, si bien qu'un mois de forte baisse dessinait une barre plus longue qu'un mois de hausse moyenne. Elles sont désormais **centrées sur zéro** : la forme porte le signe avant la couleur.

**Comptes** — recentré sur le seul écran où il y a un geste à faire.

- Modification : la saisie mensuelle se fait par **cartes**, les comptes non renseignés en tête, avec un compteur qui se vide.
- Ajout : un compte peut être **clôturé**. Il quitte la saisie mensuelle sans que son historique bouge d'un centime — ses performances passées restent comptées, contrairement à une suppression qui efface tout. Un compte jamais valorisé est considéré clôturé d'office : il n'a jamais rien eu à dire.
- Ajout : filtre par compte sur les mouvements, et changement de classe d'un compte après sa création.

**Crédits** (nouvel onglet) — les passifs, et donc le patrimoine net.

- Ajout : un crédit se suit soit par **amortissement calculé** (capital, taux, durée, quote-part pour un bien détenu à plusieurs), soit par saisie manuelle du capital restant dû. Il est déduit du patrimoine affiché.

**Détail d'un compte** (nouvelle vue, depuis une carte) — courbe de la valeur contre les versements cumulés, performance mois par mois, mouvements du compte.

**Transverse**

- Ajout : les performances s'affichent à **deux décimales** (`fmtPerf`), sans toucher aux taux d'épargne du côté Budget qui restent à une décimale. Le zéro négatif est ramené à zéro.
- Ajout : une **couleur par classe d'actif**, reprise partout. Ni vert ni rouge saturé : ces deux teintes restent réservées au gain et à la perte. Deux comptes d'une même classe se départagent par une nuance, et le nom accompagne toujours la pastille.
- Ajout : la classe **Crypto**, jusqu'ici rangée dans « Autre » alors que c'est la plus risquée.
- Modification : schéma de données en version 2 (passifs et réglages de projection). Aucune migration : une sauvegarde v1 se restaure telle quelle.

### 2026-08-10 — import CSV

- Ajout : l'import `Data-Comptes.csv` / `Data-Mouvements.csv` (Patrimoine) accepte désormais les fichiers délimités par « , » en plus de « ; ». Le délimiteur est détecté automatiquement — utile quand le tableur exporte en format US (Excel US, Google Sheets, LibreOffice) plutôt qu'en format FR.
- Correction : dans `Data-Comptes.csv`, les mois écrits en anglais (« 1 Jun 2025 ») n'étaient pas reconnus — seuls oct/nov/déc s'écrivant pareil dans les deux langues passaient, et les neuf autres mois de chaque année disparaissaient sans un mot, laissant des trous dans les valorisations et les graphiques. Les noms de mois français **et** anglais sont maintenant acceptés.
- Ajout : si une ligne datée de `Data-Comptes.csv` reste incomprise, l'import le signale (nombre de lignes et libellés fautifs) au lieu de l'ignorer silencieusement.

### 2026-08-08

- Ajout : nouvel onglet **Patrimoine** — suivi des comptes (livrets, PEA, assurance-vie...), de leur valorisation mois par mois, et des dépôts/retraits. La synthèse affiche le patrimoine total, la répartition par compte et la performance (mensuelle et annuelle) neutralisée de l'effet des mouvements, comme dans le suivi Excel qu'il remplace.
- Ajout (en cours / WIP) : sous-onglet **Aperçu** dans Patrimoine — vue de synthèse avec KPIs (patrimoine total, performance du mois/de l'année), graphique d'évolution sur tout l'historique disponible, répartition par compte, détail de la performance par compte (tableau + comparatif) avec sélecteurs de mois/année, et performance mensuelle sur 12 mois.
- Correction : les catégories personnalisées n'étaient jamais incluses dans les sauvegardes JSON, ce qui faisait planter la restauration d'un ancien export.
- Ajout : filet de sécurité si un fichier de sauvegarde restauré référence une catégorie absente du JSON (typiquement un ancien export fait avant ce correctif) — elle est recréée automatiquement depuis le libellé bancaire au lieu de faire planter l'appli. Pour toute sauvegarde exportée à partir de maintenant, ce cas ne se produit plus : les catégories perso sont incluses dans le fichier.
- Ajout : dans Réglages, un menu pour déplacer une catégorie personnalisée vers un autre groupe.
- Ajout : les catégories historiques ("Divers vie quotidienne", "Inconnu", etc.) sont désormais visibles dans le tableau des catégories & objectifs.

### Version initiale

- Import CSV Boursorama, catégorisation automatique, détection de doublons et de charges récurrentes, objectifs de dépense, comparaison N vs N-1, export JSON/CSV.
