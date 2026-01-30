---
trigger: always_on
---

1) KISS: mobile-first, layout simple, stable, lisible — éviter toute sur-architecture.
2) HTML5 sémantique obligatoire + 1 seul H1 par page.
3) Spacing cohérent sur grille 8px (8/16/24/32/48/64).
4) Container lisible (~1120–1200px) + padding latéral constant.
5) Couleurs uniquement via CSS variables (aucune couleur en dur).
6) Composants réutilisés partout: 1 style card + 2 boutons (primary/secondary) + 1 style input.
7) Accessibilité base: labels visibles, focus visible, navigation clavier OK.
8) Motion “modern but safe”: micro-interactions (hover/focus, accordéons, transitions) 150–250ms, amplitudes faibles; reveal au scroll seulement si très simple (sans lib lourde).
9) prefers-reduced-motion: reduce => désactiver les animations non essentielles.
10) Performance: pas de dépendances lourdes; priorité au rendu propre, rapide, maintenable.
