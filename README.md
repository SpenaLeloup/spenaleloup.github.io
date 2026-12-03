# spenaleloup.github.io

Portfolio d'Alexis Couturier, en HTML, CSS et JavaScript vanilla, publié avec GitHub Pages.
Aucun framework, aucun bundler, aucune dépendance : les fichiers du dépôt sont servis tels quels.

## Structure

- `index.html` : page unique (accueil, projets, compétences, à propos, contact)
- `css/tokens.css` : variables de design (couleurs, typo, espacements)
- `css/base.css` : reset, typographie, utilitaires, accessibilité
- `css/components.css` : composants réutilisables (boutons, cartes, tags, terminal, navigation)
- `css/sections.css` : mise en page propre à chaque section
- `js/main.js` : menu mobile et lien actif (le site reste utilisable sans JS)

## Tester en local

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.
