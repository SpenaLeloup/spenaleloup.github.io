# spenaleloup.github.io

Portfolio d'Alexis Couturier, en HTML, CSS et JavaScript vanilla, publié avec GitHub Pages.
Aucun framework, aucun bundler, aucune dépendance : les fichiers du dépôt sont servis tels quels.

## Structure

- `index.html` : page unique (présentation, engagements mesurés, travaux, parcours, contact)
- `css/tokens.css` : variables de design (couleurs, typo, espacements)
- `css/base.css` : reset, typographie, utilitaires, accessibilité
- `css/components.css` : composants réutilisables (label, bouton, lien, monogramme, liste de faits)
- `css/sections.css` : mise en page propre à chaque section
- `js/main.js` : année du pied de page et poids réel de la page (le site reste complet sans JS)

## Photo

Une seule image sur tout le site : le portrait. Le code à coller est en commentaire dans `index.html`
(dossier `img/`, AVIF + WebP, 320x400 px, moins de 25 Ko).

## Tester en local

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.
