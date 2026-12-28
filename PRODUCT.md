# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**L'utilisateur installé** suit son budget et son patrimoine depuis longtemps. Il veut l'information directement, sans habillage.

Situation : on suit son budget et son patrimoine environ une fois par mois, sur ordinateur, après avoir importé son relevé bancaire ; entre-temps, on jette un coup d'œil au téléphone.

**Le nouveau venu** est le second public : il ouvre l'application sans donnée ni réglage, et doit pouvoir s'en servir sans se demander où aller. L'application doit convenir à tout budget, pas seulement à celui de l'utilisateur installé.

## Product Purpose

Savoir si l'on épargne assez, pourquoi on a dépassé, à quel moment du mois, et sur quoi agir. Savoir ce que vaut son patrimoine et ce qui le fait grossir.

Le problème de départ, dans les mots de l'utilisateur : « je vois bien mon pourcentage d'épargne, par contre j'ai du mal à analyser pourquoi je dépasse, qu'est-ce que je peux améliorer, ou où dans le mois j'ai dépassé ».

C'est réussi quand :

- un nouveau venu trouve seul la première chose à faire ;
- l'accueil dit à tout moment la prochaine action, ou que tout est à jour ;
- Budget › Mois répond à « pourquoi, quand, quoi améliorer » sans défilement sur un écran d'ordinateur ;
- l'analyse approfondie reste disponible, à la demande.

## Positioning

Budget et patrimoine au même endroit, dans un seul fichier qu'on ouvre d'un double-clic. Aucun compte, aucun serveur : les données ne quittent pas le navigateur.

L'application explique un écart (quel poste, quelle semaine, quel imprévu) au lieu de donner une note.

## Operating Context

- Le rituel est mensuel : importer un relevé bancaire en CSV, classer les opérations inconnues, saisir la valeur de ses comptes, lire le résultat.
- Les libellés viennent de la banque ; ils sont parfois illisibles, longs ou en capitales.
- Un mois en cours est incomplet, et il est lu quand même.
- Chaque navigateur garde ses propres données. On en change par une sauvegarde exportée puis restaurée.

## Capabilities and Constraints

**Ce que fait l'application** : import de relevés, classement par commerçant, plafonds par poste, objectif de taux d'épargne, analyse par mois et par année, comptes et crédits, rendement, comparaison aux marchés, projection, trophées, sauvegarde.

**Contraintes techniques**

- Un seul fichier `index.html`, plus `indices.js` pour les cours des indices. Zéro dépendance, zéro build, zéro appel réseau nouveau.
- Les données vivent dans le `localStorage`. Leur schéma ne change pas.
- Aucun seuil en euros dans une règle : un seuil est une part des chiffres de l'utilisateur, ou un réglage.
- Un chiffre a une seule fonction de calcul.

**Vocabulaire** : le glossaire d'[ARCHITECTURE.md](docs/refonte/ARCHITECTURE.md) §8 fait foi. À retenir : épargne, objectif, plafond, ton habitude, charges fixes, ajustable, imprévu, à classer, versé, gains, rendement. Les sigles TWR, MWR, YTD et CRD ne s'affichent pas.

**Hors périmètre** : l'usage à plusieurs sur les mêmes données. Rien n'est prévu pour partager ou synchroniser un budget.

## Brand Commitments

- **Nom** : Budget & Patrimoine.
- **Voix** : directe, factuelle, professionnelle. Le chiffre et le verdict d'abord, l'explication ensuite et seulement si on la demande. Tutoiement, phrases courtes ; ni exclamation, ni félicitation, ni formule d'ambiance.
- **Références données par l'utilisateur** : Finary pour la clarté et la grille ; Duolingo pour « une chose à faire à la fois ».
- L'identité visuelle existante de Patrimoine › Synthèse est conservée et étendue à toute l'application.

## Evidence on Hand

- `demoDB(profil, echelle)` dans `index.html` : des données fictives, pour les vérifications et pour découvrir l'application.
- `indices.js` : cours mensuels réels des indices de marché.
- Aucun témoignage, aucune mesure d'audience, aucun chiffre d'usage : ne pas en inventer.
- Un export réel ne se copie pas, ne se cite pas et ne se versionne pas : ni montant, ni commerçant.

## Product Principles

Les dix principes d'[ARCHITECTURE.md](docs/refonte/ARCHITECTURE.md) §2 s'appliquent en entier. Les cinq qui pèsent le plus sur un écran :

1. **En cours n'est pas clos.** Un mois qui court n'est jamais « tenu » ni « réussi » : on écrit « à ce jour ».
2. **Signaler sans trancher.** L'application montre l'anomalie et propose l'action ; elle ne corrige jamais seule.
3. **Pas de réglage dans le constat.** Là où l'on constate un dépassement, aucun bouton ne modifie le plafond.
4. **Le constat visible, la méthode à la demande.** Le calcul s'explique derrière un `ⓘ`, au clic, jamais au survol seul.
5. **Réserve honnête, et pas de score.** Une base de comparaison mince est dite en une ligne ; rien ne comprime plusieurs faits en une note.

## Accessibility & Inclusion

- Tout se lit et s'utilise au clavier, au tactile, en clair, en sombre et en mode daltonien.
- Un verdict est toujours une forme, une couleur et un mot.
- Texte à 4,5:1 au moins sur sa tuile et sur le fond de page ; cibles tactiles de 44 × 44 px ; focus visible ; `prefers-reduced-motion` respecté.
