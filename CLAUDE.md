# Budget & Patrimoine

Application web de budget et de patrimoine personnels. Un seul fichier, `index.html` : styles, balisage et script. Aucune dépendance, aucun build. Les données vivent dans le `localStorage` du navigateur et n'en sortent pas.

## Règles qui ne se discutent pas

- **Ne lis jamais `index.html` en entier et ne l'affiche jamais avec `cat`.** Il pèse 950 Ko, dont deux lignes de polices en base64. Cherche avec Grep, lis par plages de lignes.
- Repère-toi par **nom de fonction**, pas par numéro de ligne.
- **Zéro dépendance, zéro build, zéro appel réseau nouveau.**
- **Le schéma de stockage ne change pas** (`budget.app.v1`, version 2). Un nouveau réglage s'ajoute dans `DEFAULT_SETTINGS`.
- **Toute chaîne venue des données passe par `esc()`.** Les libellés viennent d'un CSV bancaire.
- **Un chiffre a une seule fonction de calcul.** Réutilise l'existant, ne recalcule rien autrement.
- Un geste d'interface est un `data-act` et un `case` dans le `switch` de l'écouteur `click`.
- Pas de `confirm()`, pas de `prompt()`, aucune information au survol seul.
- Tutoiement dans tous les libellés.
- Ne versionne, ne copie et ne cite jamais un export réel : ni montant, ni commerçant.
- **Ne pousse jamais** (`git push`) : le dépôt est partagé avec d'autres personnes. Seul l'utilisateur le décide.
- **Aucun seuil en euros dans une règle** : un seuil est une part des chiffres de l'utilisateur, ou un réglage.

## Le dépôt

`main` est le site : tout ce qui y est poussé est en ligne pour tous, tout de suite. On travaille sur une branche et on essaie en local. La branche `old` garde l'appli d'avant la refonte de décembre 2026.

- `docs/refonte/ARCHITECTURE.md` fait foi : décisions et règles de calcul. `docs/refonte/ECRANS.md` décrit chaque écran.
- Un seul agent écrit dans `index.html` à la fois.
- Tout écran nouveau ou refait vit sous l'espace de style `.pg`.
- `git add` par nom de fichier, jamais `-A`.
- Les logos des enseignes ne sont jamais dans le dépôt.

## Vérifier

- `node scripts/check.mjs` — rend chaque écran sur trois jeux de données fictifs.
- Serveur local déclaré dans `.claude/launch.json`, port 8123. Dans la console : `DB = demoDB("etabli"); render()`.
- Écris ce que tu n'as pas vérifié.

## Le journal

Chaque changement ajoute une entrée datée en tête du journal de `README.md`, dans le style du projet : ce qui a été décidé, pourquoi, ce qui a été vérifié, ce qui ne l'a pas été.
