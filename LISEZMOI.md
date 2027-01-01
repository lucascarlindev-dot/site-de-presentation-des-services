# Site L'Adjoint

- `src/config.mjs` : prix, offre de lancement, coordonnées, mentions légales
- `src/pages.mjs` : les textes
- `src/style.css` : le design
- `node build.mjs` : régénère `dist/` (le site à mettre en ligne) et `apercu/index.html` (tout le site en un fichier)

Avant la mise en ligne : plus aucune mention « à compléter » ne doit rester (`grep -c "<mark>" dist/*.html`), et `formulaire` doit être renseigné dans la configuration.
