# Génération procédurale de ville

<img src="/img/UE/UE5/ProceduralCityGeneration/Overview.png" alt="Overview"> 

## Vue d'ensemble
Dans cet article, nous allons explorer la génération de ville à l'exécution à partir d'une spline de forme aléatoire, ainsi qu'une ville générée le long d'une route.

## Génération d'une ville de forme aléatoire
Cette ville est générée dans une zone définie.
Tout d'abord, nous créons des points de spline et nous en faisons une boucle. Nous voulons que ces points de spline soient linéaires.
Nous avons alors la zone dans laquelle notre ville va être générée.
Nous allons créer des bâtiments de différentes tailles (grands, moyens, petits).
Nous voulons choisir la densité de chaque type de bâtiment, nous ajoutons donc un nœud _DensityFilter_.
Nous ne voulons pas non plus que les bâtiments se chevauchent, nous ajoutons donc un nœud _SelfPruning_.
Vous pouvez évidemment ajouter des meshes ou des matériaux adaptables à vos bâtiments.

<img src="/img/UE/UE5/ProceduralCityGeneration/CityGeneration.png" alt="CityGeneration"> 
<img src="/img/UE/UE5/ProceduralCityGeneration/PCG_SplineCity.png" alt="PCG_SplineCity"> 

## Génération d'une ville le long d'une route
Nous avons des bâtiments le long de la route.
La spline de notre ville doit savoir quelle spline suivre, il faut donc définir la route comme spline à suivre.
Il faut définir la distance entre la route et les bâtiments ; pour cela, nous avons 2 nœuds _TransformPoints_, un pour chaque côté de
la route.
Ensuite, nous fusionnons les deux côtés pour obtenir quelque chose de symétrique.
Nous ajoutons un nœud _ExtendModifier_ pour diminuer ou augmenter la distance entre chaque bâtiment.
Et nous voulons avoir de beaux meshes le long de cette route.
(Attention : selon la taille de votre mesh, il faudra ajuster le Transform Points afin que les meshes de vos bâtiments ne se
chevauchent pas.)

<img src="/img/UE/UE5/ProceduralCityGeneration/CityAlongsideRoad.png" alt="CityAlongsideRoad"> 
<img src="/img/UE/UE5/ProceduralCityGeneration/RoadCity.png" alt="RoadCity"> 

## Conclusion
Le but est de créer une ville dans une zone définie et le long de la route, en s'assurant que les bâtiments de la ville ne se chevauchent
pas. La ville doit aussi contenir des bâtiments de types et de tailles différents. Cela peut se faire avec un PCG Graph, qui offre plusieurs
façons de choisir la densité et la taille (hauteur, largeur) de votre ville, tout en évitant le chevauchement entre les bâtiments.