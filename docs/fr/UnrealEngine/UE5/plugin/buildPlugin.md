---
prev:
  text: 'Plugin'
  link: '/fr/UnrealEngine/UE5/plugin/plugin'
---
# Compiler un plugin UE5

```sh
"D:\UEngines\UnrealEngine\Engine\Build\BatchFiles\RunUAT.bat" BuildPlugin -Plugin="D:\Plugins\ProjectForPlugin\Plugins\QORPOUEFRM\QORPOUEFRM.uplugin" -Configuration=DebugGame+Development+Shipping -EditorConfig=DebugGameEditor+DevelopmentEditor -TargetPlatforms=Win64 -Package="D:\Plugins\Packaged\ver3\QORPOUEFRM" -Rocket -VS2022
```

## Comment packager et vendre des plugins binaires pour UE5
Développement de plugins | Unreal Build Tool | Unreal Engine
Vous pouvez packager et distribuer vos plugins Unreal Engine uniquement sous forme de fichiers binaires, sans avoir à partager vos fichiers sources. Les deux approches ont chacune quelques avantages et inconvénients, que nous aborderons dans ce tutoriel.

### Le processus pour packager des plugins binaires
Nous supposons que vous avez un plugin fonctionnel que vous souhaitez packager et dont vous voulez retirer les fichiers sources.

### Préparer les modules pour la précompilation
DEPUIS UE 5.03, VOUS POUVEZ IGNORER CETTE ÉTAPE.

Les modules sont automatiquement précompilés par défaut pour la plateforme que vous utilisez. Ex. : xWin64.


La première chose à faire est de s'assurer que les modules de notre plugin sont précompilés lors du packaging.

Pour cela, allez dans le Build.cs de chaque module et ajoutez la ligne suivante
```sh
PrecompileForTargets = PrecompileTargetsType.Any;
```

Si vous comprenez ce que fait cette ligne, vous pouvez la modifier pour cibler une plateforme précise.
Cette ligne garantit que nos modules sont précompilés, afin que nos utilisateurs n'aient pas à les compiler de leur côté. Il suffit de leur livrer les fichiers précompilés (les binaires).

### Packager le plugin avec l'éditeur
L'étape suivante consiste à packager le plugin normalement avec l'éditeur : allez dans la fenêtre des plugins et utilisez le bouton Package situé sous votre plugin. Vous pouvez aussi packager en ligne de commande. Vérifiez simplement que le packaging a réussi, puis passez à l'étape 3.

### Configurer les modules pour utiliser les versions précompilées
Dans le plugin packagé, allez dans le build.cs de chaque module et définissez
```sh
bUsePrecompiled=true;
```
Vous pouvez toutefois supprimer toutes les lignes du Build.cs et ne laisser que la ligne bUsePreCompiled=true.

Cela indique à UBT de charger les fichiers précompilés que nous venons de créer sur la machine du client, au lieu d'essayer de les compiler. Si vous ne le faites pas, UBT ignorera vos fichiers précompilés et tentera de recompiler (ce qui échouera sans les sources).

Si vous choisissez de nettoyer le Build.cs, veillez à laisser TOUTES les lignes « Add dependencies » intactes.

### Supprimer les fichiers sources privés
Allez dans le dossier du plugin packagé, puis dans le dossier source. À partir de là, vous devez décider à quels fichiers d'en-tête vos utilisateurs doivent avoir accès lorsqu'ils travaillent en C++.

```Important : vous avez besoin du build.cs, même pour les plugins accessibles uniquement en BP. Vous pouvez supprimer uniquement les fichiers .h et cpp.```

Si votre plugin n'est PAS DU TOUT destiné à être utilisé depuis le C++, vous pouvez supprimer tous les fichiers sources. 

Si vous voulez qu'ils puissent utiliser certaines classes en C++, ne laissez que les fichiers d'en-tête de ces classes.

Dans votre dossier Source, allez donc dans le dossier du module et supprimez tous les .cpp ainsi que tous les fichiers d'en-tête que vous souhaitez protéger.

L'organisation des fichiers est essentielle : consultez notre cours sur le développement de plugins pour Unreal Engine pour voir comment utiliser intelligemment les dossiers Public et Private afin de masquer certains de vos fichiers sources sensibles.

C'est tout pour le dossier source. Revenez au dossier principal du plugin et allez dans Binaries.

### Supprimer les fichiers binaires inutiles
Dans le dossier PluginName/Binaries, vous pouvez supprimer tous les fichiers se terminant par .pdb. Les fichiers PDB servent au débogage pendant le développement. Pour mieux protéger vos sources, nous vous conseillons de les supprimer.

### Supprimer les fichiers intermédiaires inutiles
Dans PluginName/Intermediate/Build/Win64…

Vous trouverez les dossiers UnrealEditor et UnrealGame. 

Dans ces deux dossiers, vous pouvez avoir les dossiers « Development », « Shipping » et « Inc ». 

Les fichiers du dossier UnrealEditor servent uniquement pendant le développement des projets C++, et ceux du dossier UnrealGame sont utilisés dans les jeux livrés. Les deux dossiers et leurs fichiers doivent donc rester SI vos utilisateurs y accèdent dans des projets C++ et livrent leur jeu avec votre plugin. La seule exception concerne les modules éditeur PRIVÉS : dans ce cas, vous pouvez supprimer les .lib des modules éditeur dans les deux dossiers.

Si votre plugin n'est PAS destiné à être livré avec un jeu et qu'on ne doit pas du tout y accéder en C++, vous pouvez supprimer tout le dossier « Intermediate ». Cela désactive à la fois la livraison et l'accès depuis le C++, et le plugin ne fonctionne alors que dans l'éditeur. 

 

Et voilà : vous pouvez distribuer votre plugin en version binaire uniquement, et les utilisateurs pourront développer et livrer leur jeu avec, sans que vos fichiers sources soient exposés.

### Mettre le plugin en mode « Installed »
Enfin, allez dans le .uplugin du plugin et ajoutez la ligne :

“Installed”: true,


Cela indiquera à UE5 que ce plugin a été installé une fois que l'utilisateur l'aura installé, et cette information servira à le classer correctement.

### Désactiver la livraison avec votre plugin (pour les démos/versions d'essai)
Pour empêcher la livraison avec votre plugin, supprimez plutôt le dossier « UnrealGame » et laissez le dossier « UnrealEditor » à l'étape 6 ci-dessus. Le dossier « UnrealGame » contient le dossier « Shipping » de l'étape 6. Ce dossier est indispensable à vos utilisateurs pour livrer leurs projets avec votre plugin. Si vous le supprimez, le plugin fonctionnera toujours dans l'éditeur, mais le packaging des projets qui l'utilisent échouera. 

NB : les fichiers Build.cs du dossier Source sont nécessaires, on ne peut donc pas les supprimer. MAIS vous pouvez retirer tout le code personnalisé du build.cs, comme les dépendances, et ne laisser qu'un fichier build.cs minimal. Cela fonctionnera toujours.

Vous pouvez parfois souhaiter que des développeurs essaient votre plugin, sans qu'ils puissent livrer leurs projets avec tant qu'ils n'ont pas acheté de licence. Ce modèle est idéal pour proposer des essais gratuits permettant aux développeurs de vérifier si votre plugin convient à leur projet. S'il leur plaît, ils peuvent acheter le plugin avec la configuration « Shipping », qui leur permettra de livrer leur jeu, OU obtenir la version avec les sources. Vous proposez ainsi 3 versions : l'essai, le binaire (avec livraison) et les sources.

### Plugins binaires ou plugins avec sources complètes
Tout d'abord, reconnaissons que c'est un sujet controversé et que beaucoup de développeurs ont des avis différents. La plupart penchent pour « donnez-nous simplement les sources ». Nous le comprenons, car les sources sont essentielles pour personnaliser votre plugin, ET c'est aussi une bonne affaire : on obtient les fichiers sources de votre super plugin pour une fraction du prix.

Vous pensez peut-être que la solution est d'augmenter le prix de la version avec sources afin d'être payé équitablement pour votre travail… :

Voici quelques éléments à prendre en compte pour fixer le prix d'un plugin Unreal Engine livré avec ses sources.

La majorité de vos acheteurs sont probablement des développeurs indépendants aux budgets limités. Les plugins chers se vendront mal. Ils veulent acheter votre plugin, il est simplement trop cher.
Un autre développeur/concurrent peut casser vos prix. Il peut accéder à vos sources, développer un plugin similaire, puis le vendre bien moins cher que votre prix d'origine, parfois jusqu'à 80 % de moins. 
Dès que vos fichiers sources sont dans la nature, ce n'est qu'une question de temps avant que votre plugin ne devienne obsolète. Même sans les fichiers sources. Ne vous dites jamais qu'aucun autre développeur ne peut écrire la même fonctionnalité ou le même code. Gardez toujours à l'esprit la durée réaliste pendant laquelle votre plugin peut générer des revenus. 
Cela dit, pour les développeurs non indépendants, avoir accès à l'ensemble des fichiers sources de votre plugin est presque indispensable. Quelle est la solution ?

Nous pensons qu'une solution à ce problème est de proposer les deux à des prix différents :

Proposez une solution abordable, la version binaire, et une version avec sources qui ne vous donne pas l'impression de brader votre travail. 