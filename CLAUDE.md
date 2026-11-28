# onepiecehair

Jeu GitHub Pages : grille de couleurs de cheveux One Piece.

## Images

Les images vont dans `asset/` **en WebP uniquement** — jamais de PNG/JPG dans le repo.

```sh
cwebp -q 90 nouvelle-grille.png -o asset/$(uuidgen).webp
```

Les noms sont des UUID opaques exprès (le `src` est visible dans le DOM).

## Stack

Vanilla HTML / CSS / JS — pas de build, pas de dépendances.
