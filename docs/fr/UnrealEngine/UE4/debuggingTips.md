# Astuces de débogage
## Compiler tous les blueprints
```sh
- "Engine\Binaries\Win64\UnrealEditor-cmd.exe -run=CompileAllBlueprints"
- Ajouter ceci pour écrire dans un fichier texte ">F:\MyLog.txt | type F:\MyLog.txt"
```

## Statistiques du cache d'ombres
```sh
- r.ShaderPrint 1 & r.Shadow.VirtualShowStats 2
```

## Activer la VSYNC
Empêche le tearing (déchirement de l'image), mais coûte des fps et ajoute de la latence d'entrée.
```sh
r.VSync = 0
```

## Activer la résolution dynamique
https://docs.unrealengine.com/4.27/en-US/RenderingAndGraphics/DynamicResolution/
La résolution dynamique ajuste le pourcentage d'écran principal (primary screen percentage) en fonction de la charge GPU des images précédentes. La résolution s'ajuste (si nécessaire) selon une heuristique, par exemple lorsqu'il y a trop d'objets à l'écran ou qu'un effet coûteux apparaît soudainement dans l'image. Le temps de rendu GPU augmente alors, et la résolution de l'écran est abaissée pour maintenir la fréquence d'images visée.
À l'exécution
```cpp
GEngine->GetDynamicResolutionStatus()->SetEnabled(true);
```
Contrôler la résolution dynamique avec Operation Mode
```sh
r.DynamicRes.OperationMode
```

## Empêcher le WPO d'invalider le cache d'ombres
```sh
- Global : r.Shadow.Virtual.Cache.MaxMaterialPositionInvalidationRange
- Par instance de foliage : Foliage Mode-> Instance Settings -> World Position Offset Disable Distance
```

## Afficher les limites (bounds) des meshes qui invalident le cache
```sh
- r.Shadow.Virtual.Cache.DeformableMeshesInvalidate 1
```

## Modes de visualisation pratiques
```sh
- ViewMode -> Nanite Visualization -> Evaluate WPO
- ViewMode -> Virtual Shadow Map -> Cached Page
- Show -> Visualize -> Draw Only Geometry Causing VSM Invalidation
```