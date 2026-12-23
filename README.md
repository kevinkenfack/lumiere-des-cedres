# Lumière des Cèdres

Un jeu de conduite photoréaliste dans une forêt japonaise, qui tourne dans le navigateur. Chaque maillage, texture, shader et son est fabriqué en code : aucun modèle, aucune image ni aucun son téléchargé.

![La voiture sur un chemin de terre entre les cèdres](docs/media/hero.jpg)

*Lumière des Cèdres* est la lumière qui tombe à travers les feuilles et glisse entre les troncs.

Les images ci-dessus viennent de la bande-annonce du projet d'origine. Elle a été rendue hors ligne en 4K avec le moteur du jeu : le jeu lui-même est plus simple pendant la conduite.

[Voir la bande-annonce](https://github.com/Leonxlnx/komorebi/releases/latest)

## Jouer

Le jeu est déployé sur Vercel : ouvrez l'adresse du projet et jouez directement dans le navigateur, sans installation. Il faut WebGL 2, donc un Chrome, Edge ou Firefox récent, et une vraie carte graphique aide beaucoup.

Le jeu tient aussi dans un seul fichier, `LUMIERE-DES-CEDRES.html` : ouvrez-le d'un double clic, sans serveur et sans réseau. Pour l'obtenir :

```
npm run build    # écrit LUMIERE-DES-CEDRES.html à la racine
```

| Touche | Action |
|---|---|
| ZQSD (AZERTY) ou WASD (QWERTY), ou les flèches | Conduire |
| Espace | Frein à main |
| C | Caméra |
| R | Retour au chemin |
| L | Phares |
| F | Mode photo |
| H | Masquer l'affichage |
| Échap | Pause |

Une manette et l'écran tactile fonctionnent aussi. L'interface est en français par défaut ; l'anglais et l'allemand se choisissent dans les réglages (rubrique Graphismes, ligne Langue).

## Contenu

- Balade libre, contre-la-montre contre votre propre fantôme, score de drift, garage et mode photo
- Trois itinéraires avec une forêt de cèdres, des érables, une bambouseraie, un gué sur le ruisseau, une cascade, des portails de sanctuaire et une crête de montagne
- Six ambiances météo et de lumière, des rayons de soleil à la nuit de lune
- Douze lanternes de pierre cachées

![La voiture devant la maison de thé dans la lumière du soir](docs/media/teahouse.jpg)
![La voiture dans la bambouseraie](docs/media/bamboo.jpg)

## Comment ça marche

three.js n'est que la base pour WebGL 2. Par-dessus se trouve un moteur de rendu maison : cascades d'ombres, sonde de réflexion en direct au niveau de la voiture, pré-passe de profondeur, occlusion ambiante, volume de visibilité du ciel pré-cuit pour la lumière sous les arbres, air volumétrique, suréchantillonnage temporel, flou de mouvement et étalonnage façon pellicule.

- **Les végétaux** sont modélisés feuille par feuille et aiguille par aiguille, puis photographiés dans des tableaux de textures au démarrage du jeu.
- **Le paysage** est cultivé une fois par le build : chemins, érosion, ruisseau et emplacement de chaque plante.
- **La voiture** a son propre design et son propre modèle de conduite, avec pneus, transmission et surfaces.
- **Le son** est synthétisé en direct : moteur, pneus, forêt, pluie et musique.

[docs/CONTRACT.md](docs/CONTRACT.md) décrit les unités, le cœur de rendu et les interfaces entre les parties.

## Développement

```
npm install
npm run dev      # http://localhost:5175
npm run build    # écrit LUMIERE-DES-CEDRES.html
```

Le premier build cultive le paysage et prend une minute ou deux. Node 20 ou plus récent.

### Déploiement

Le projet est prévu pour Vercel en site statique : `npm run build:vercel` construit `LUMIERE-DES-CEDRES.html` puis le copie dans `dist/` (`index.html` est le jeu, `LUMIERE-DES-CEDRES.html` reste téléchargeable). Vercel lit cette configuration dans `vercel.json` ; aucune variable d'environnement n'est nécessaire.

## Crédits

Lumière des Cèdres est l'adaptation française de [KOMOREBI](https://github.com/Leonxlnx/komorebi) de Leonxlnx, publié sous licence MIT : le moteur, le monde, la voiture et la bande-annonce viennent de ce projet.

Construit avec Claude Opus 5.6 dans Claude Code. three.js et esbuild sont les seules choses qui n'ont pas été faites pour ce jeu.

La musique de la bande-annonce est « Drums Epic Action » d'Alec_Koff sur [Pixabay](https://pixabay.com/music/rock-drums-epic-action-493411/). Elle ne fait pas partie du jeu.

## Licence

[MIT](LICENSE)
