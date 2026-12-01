# Jouer maz-ui pour de vrai

- Un composant se joue dans `apps/vue-app` ou sa page de `apps/docs`, dans un vrai navigateur : jsdom ne voit ni la mise en page, ni le focus, ni les animations. Ce qui touche le rendu serveur se joue aussi dans `apps/nuxt-app`.
- Cas : clair et sombre, chaque taille et variante touchée, contenu vide et très long, désactivé et chargement, clavier et lecteur d'écran (rôle, libellé, focus), mobile, `prefers-reduced-motion`, plusieurs instances, `v-model` contrôlé et non contrôlé.
- Composants qui l'utilisent en interne : les rejouer aussi.
- Comportement public changé : props, événements, slots et styles par défaut restent compatibles sans majeure ; le paquet construit (pas les sources) se joue dans Noctae (`~/workspace/ripple`) quand elle utilise le composant.
- Jamais jouable ici : un vrai publish.
