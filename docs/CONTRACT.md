# LUMIÈRE DES CÈDRES : unités, cœur de rendu et interfaces

three.js 0.188 n'est que la base WebGL 2 ; tout ce qui est au-dessus est fait ici.

## Conventions
- Les unités sont le mètre, la seconde, le kilogramme et le radian. Y est dirigé vers le haut. Le monde est direct.
- Espace local de la voiture : +Z vers l'avant, +X = côté GAUCHE de la voiture, +Y vers le haut. L'origine est sur le plan du sol, à mi-chemin des essieux en Z, centrée en X.
- Dimensions de la voiture (tous les modules utilisent `src/assets/car/spec.js`) : longueur 4,66, largeur 1,98, hauteur environ 1,16 (sommet des bosses), empattement 2,72, voie avant 1,68, voie arrière 1,66 (centre à centre), rayon de roue avant 0,352, arrière 0,360, largeur de pneu avant 0,275, arrière 0,330, rayon de jante avant 0,275, arrière 0,280.
- Les couleurs dans le code sont linéaires sauf si le nom finit par `SRGB`. L'albédo doit être physiquement plausible (terre sombre 0,03 à 0,08, feuilles 0,04 à 0,12, feuilles sèches 0,12 à 0,3).
- Modules ES, pas de TypeScript, pas de paquet npm en plus, pas de fichier externe, pas de réseau. Uniquement three.js.
- Déterministe : utiliser le générateur aléatoire à graine de `src/core/rng.js`, jamais Math.random pour les ressources.
- Code propre et lisible. Commentaires courts qui expliquent le pourquoi. Pas de code mort.
- WebGL2 sur ce GPU (ANGLE D3D11) ne dispose que de 16 unités de texture de fragment au total. Le cœur en utilise 8. Un matériau peut utiliser au plus 7 échantillonneurs propres. Utiliser des tableaux de textures.

## Outils
- `node tools/shot.mjs --page dev/<x>.html --shots a,b --out stills/<dir> --w 1536 --h 1125 [--q "k=v"] [--eval "js expr"]` rend avec le vrai GPU dans un Chrome sans interface partagé. La page doit définir `window.__ready = true`, et peut définir `async window.__shot(name)`.
- Squelette de page : `<!doctype html><link rel="icon" href="data:,"><body style="margin:0"><script type="module" src="/dev/<x>.js"></script>`. Le serveur regroupe à la volée les fichiers .js sous /src et /dev.

## Cœur de rendu (src/core)
Pipeline direct maison en WebGL2 : cascades d'ombres, cube de réflexion en direct au niveau de la voiture, pré-passe de profondeur, GTAO, passe éclairée, air, suréchantillonnage temporel, flou de mouvement, bloom, étalonnage.
La lumière vient d'un volume de visibilité du ciel (grille de 2 m) : chemin clair, intérieur de forêt sombre. Les matériaux ne contiennent jamais de code de lumière, ils décrivent des surfaces.

`createMaterial({...})` dans src/core/material.js (lire le commentaire qui s'y trouve) renvoie un ensemble { main, pre, shadow, probe, withLod }. À attacher avec `applyMaterial(mesh, set, { shadow, probe })` + `engine.addMesh(mesh)`, ou `engine.add(geometry, set)`.
- `surface` : `void surface(inout Surface s)` règle s.albedo, s.normal (monde), s.roughness, s.metallic, s.f0 (0.04), s.ao, s.trans (lumière à travers les feuilles, à peu près aussi claire que l'albédo), s.sheen, s.emissive, s.clearcoat (demande la définition CLEARCOAT). Lit vWP (position monde), vN, vTan, vUV, vCol, vSeed (0..1 par instance), vRelH (hauteur au-dessus du sol), uCam, uTime, uWet.
- `alpha` : `float alphaAt()` active le test d'alpha (le tramage temporel est intégré). Échantillonner la couverture avec BAKE_GLSL `mipAlpha(a, uv, texSize)` pour que le feuillage ne s'amincisse pas au loin.
- `vertex` : déclarations facultatives `void vertexObject(inout Vertex v)` (espace objet) et `vec3 vertexWorld(vec3 wp, Vertex v, float t)` (animation, doit être une fonction pure de t ; les vecteurs de mouvement en découlent). `windOffset(wp, bend, flutter, phase, t)` est disponible dans l'étage sommet, `groundHeight(xz)` aussi.
- `vertexDecl` : déclarations réservées au sommet, par exemple ses propres attributs instanciés. Pour des instances libres, utiliser une matrice de modèle identité et écrire les positions monde dans vertexObject.
- `attrs: ['uv','color','tangent']` si la géométrie les possède (color est vec4). `scatter: true` pour les instances dispersées. `side: 'double'` pour les feuilles. Définitions : POROUS (devient mouillé), RECEIVE_CAR_AO (sol et tout ce qui est bas près de la voiture).
- Aides GLSL : hash11 hash12 hash22 hash32 hash13 vnoise vnoise3 fbm octEnc octDec srgb luma saturate sq.
- 7 échantillonneurs propres au maximum par matériau. Préférer sampler2DArray.

`engine.scatter.add({ name, instances, radius, height, lods, fade, shadow: { lods: [1,2,2] }, probe: { lod, dist }, cap })` dessine beaucoup d'instances avec des fondus entre niveaux de détail. instances = Float32Array de 8 nombres chacun : x, y, z, scale, yaw, leanX, leanZ, seed. lods = [{ parts: [{ geometry, material: set }], dist }]. Les listes d'ombre utilisent le niveau de détail de chaque cascade (proche 9 m, moyen 30 m, loin 90 m).

`src/core/bake.js` : bakeMaterial, prepareForBake, bakeArray, bakeCamera, BAKE_GLSL. Modéliser une vraie géométrie (feuilles, rameaux, écorce, aiguilles), la photographier dans des tableaux de textures (albédo + couverture, normale + hauteur + ao). C'est ainsi que toutes les textures sont faites : pas de bruit peint à plat là où de vraies formes se voient dans la référence.

`dev/lab.js` createLab() donne un chemin à travers une forêt de remplacement avec la bonne lumière, la météo (`w=bedeckt|golden|nebel|regen|nacht`), les vues road, low, side, far, down plus les vôtres, et window.bench() pour les compteurs de triangles et les ms de GPU par passe.

Budgets pour toute l'image en qualité « haute » : vue principale 1,6 M de triangles au plus, ombres 1,0 M au plus par image en moyenne.

## Données de mise en page du monde (src/world/layout.js)
createLayout(seed) -> heights 1025x1025 (1 m), heightAt, roads, masks roadmap et groundmap 2048x2048 RGBA8 couvrant le monde de 1024 m (roadmap : cœur du chemin, bord du chemin et accotement de gravier, ornières, distance encodée au chemin ; groundmap : litière, mousse et herbe, roche, humidité), placements, props, colliders. La texture GPU du sol a un pas de 0,5 m (2049x2049) et c'est elle que lit `groundHeight()`.
