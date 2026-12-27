---
description: Trie et traite les retours des apps (feedbacks.local.md)
argument-hint: '[projet, composant ou titre]'
---

# Retours des apps

Traite les retours de `feedbacks.local.md` (racine du dépôt, ignoré par git). Filtre éventuel : `$ARGUMENTS`.

maz-ui est une lib open source : des inconnus l'utilisent sans lire nos échanges. Une app révèle un besoin, elle ne dicte pas la solution.

## 1. Vérifier

Chaque retour est une hypothèse, sa solution proposée aussi. Pour chacun sans verdict, ou rouvert par son app, bugs d'abord :

- Encore vrai sur la branche actuelle, ou déjà corrigé ?
- Déjà faisable avec l'existant (prop, slot, composable, thème) ? Alors c'est peut-être la doc qui manque.
- Reproduit sur la source, et sur le `dist` construit quand le build peut être en cause. Non reproduit : le dire, ne rien corriger à l'aveugle.
- Même cause ailleurs dans la lib ?

## 2. Trier

- **Prendre** : un bug prouvé, ou un besoin que d'autres apps auront. Test : le décrire sans citer l'app, avec deux autres usages crédibles.
- **Généraliser** : une bonne idée née d'un cas particulier se prend sous une forme générale, pas telle quelle.
- **Refuser** : propre à une app, déjà faisable, ou trop cher (API en plus à maintenir, taille du bundle) pour ce que ça apporte.

Choisir la solution la plus petite : corriger le comportement, sinon un slot ou une prop qui existe déjà ailleurs dans la lib sous le même nom, sinon du nouveau.

## 3. Compatibilité

Est un breaking change tout ce qui peut casser ou changer une app qui met à jour sans toucher à son code, par rapport à la dernière version stable :

- API : prop, événement, slot, export, type ou valeur par défaut retiré, renommé ou resserré.
- Rendu : taille, couleur, espacement, ordre ou texte par défaut, structure du DOM, classe `m-*`, variable CSS.
- Comportement : focus, clavier, moment d'un événement, dépendance ou version minimale.

Un bug corrigé change aussi le rendu : le signaler si des apps ont pu s'appuyer dessus. Ce qui n'existe que dans une bêta peut encore changer, en le disant.

Dans l'ordre : une solution compatible ; sinon une option désactivée par défaut ; sinon l'ancienne API gardée et dépréciée, marquée `Removed in v6 (plans/ROADMAP.md)`. Un breaking change ne se fait jamais sans mon accord explicite, donné pour ce changement précis.

## 4. Proposer, puis attendre mon accord

Un tableau, une ligne par retour : prendre, généraliser ou refuser, pourquoi, la solution, et l'impact pour les autres utilisateurs (« aucun », « visible » ou « **breaking** », avec ce qui change). Un breaking change a sa question à part, avec l'alternative compatible.

Ce qui est accepté se traite tout de suite. Rien ne part dans `plans/`, une issue ou « Reportés » sans me demander.

## 5. Corriger

- Suivre `CLAUDE.md` et `.claude/verify.md` : un test qui échoue sans le correctif, docs, agent docs, règle de la review du MCP si un ancien usage devient fautif.
- Rejouer le cas du retour sur le `dist` construit, ainsi que l'usage par défaut du composant, qui ne doit pas avoir bougé.
- Relire le diff avec la liste du point 3. Un impact découvert en route : s'arrêter et demander.
- Aucun nom d'app, chemin ou écran d'une app dans le code, les tests, la doc, les commits ou les PR.
- Un changement visible est écrit pour les utilisateurs dans le corps du commit : ce qui change, et quoi faire.

## 6. Répondre

Remplir le **Verdict** de l'entrée : la version qui le livre (ou « prochaine bêta »), la preuve (ce qui a été mesuré ou joué, sur quoi), et ce que l'app peut retirer ; ou la raison du refus. Jamais « couvert » sans preuve. Laisser l'entrée : l'app la vérifie sur la version publiée, puis la supprime.
