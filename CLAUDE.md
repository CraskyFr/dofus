# dofus.paulbodin.fr — guide Bellaphone (DOFUS 3)

Guide de Paul pour la Bellaphone (20e classe, sortie le 8/12/2026 avec la 3.8), **PvM solo, du niveau 1 à 200, DOFUS 3 sur PC**.

- Pages : `src/pages/*.mdx` (accueil, lignees, elements, leveling, stuff, jouer, sources), gabarit `src/layouts/GuideLayout.astro`, menu et date `src/data/site.ts` (`asOf`, `version`).
- Sources : voir la page Sources. Règle : un chiffre vient d'une page lue et citée ; sinon l'écrire « à vérifier en jeu ». Jamais de chiffre inventé.
- Stuffs : solveur de bellaphone.github.io (Feu et Eau par palier de 10). Leveling : DPLN (écrit pour 2 à 4 persos, adapté au solo).
- Vérifier dans Docker : `docker run --rm -u 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:22-alpine sh -c 'npm ci && npm run format && npm run check && npm run build'`.
- Livrer : branche, commit (identité Paul, sans mention de Claude), puis `scripts/livrer.sh BRANCHE "titre" "description"` (PR, CI verte, fusion). Jeton `~/.config/forever/github-token`.
- Français partout, tutoiement, phrases courtes ; noms de sorts, objets et lieux tels qu'en jeu (français).
