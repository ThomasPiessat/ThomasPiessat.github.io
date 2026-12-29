## Résumé
Vous voulez juste le résumé ? Le voici ! On suppose ici que vous écrivez du code de gameplay et non des plugins d'éditeur :

## ✔ Utilisez ces types de pointeurs
- TSoftObjectPtr : sert à référencer, via leur chemin, des objets qui peuvent être chargés ou non. Peut pointer vers des acteurs d'autres niveaux même s'ils ne sont pas chargés. Peut être utilisé avec les fonctions de chargement asynchrone lorsqu'il pointe vers des assets (comme des meshes) pour les charger à la demande. Équivalent du type de variable blueprint « Soft Object Reference ».
- TSoftClassPtr : sert à référencer des classes ou des types blueprint qui peuvent être chargés ou non. Une fois chargé, il donne un type de classe à partir duquel vous pouvez créer des instances. Peut être utilisé avec les fonctions de chargement asynchrone pour les charger. Équivalent du type de variable blueprint « Soft Class Reference ».
- TWeakObjectPtr : sert à référencer des objets déjà instanciés. Devient null si l'objet est détruit ou collecté par le garbage collector.

## ❌ N'utilisez pas ces types de pointeurs
- FSoftObjectPath : utilisé en interne par les autres types de pointeurs ☝. Lent, car il ne met pas les résultats en cache. S'il est défini dans l'éditeur, il pointe vers la classe UBlueprint au lieu de UBlueprintGeneratedClass, ce qui n'est généralement pas ce que veut le code de gameplay. Les créateurs de plugins d'éditeur peuvent toutefois avoir besoin de ce comportement.
- FSoftClassPath : identique à FSoftObjectPath, avec quelques fonctions utilitaires liées au chargement de classes. Surtout un type hérité (legacy) aujourd'hui.
- FSoftObjectPtr : version de TSoftObjectPtr sans template et non exposée aux BP.

## Pointeurs weak ou soft 
Un Weak Pointer est créé ou défini pour pointer vers un UObject existant déjà instancié, à l'aide de son index dans GUObjectArray. Le pointeur n'a pas besoin d'être une UPROPERTY pour savoir si l'objet pointé a été collecté par le garbage collector. 

Un Soft Pointer est la représentation, sous forme de chaîne, du chemin d'un objet ou d'un asset qui peut être chargé ou non. Il stocke en plus un Weak Pointer en interne pour suivre l'objet une fois qu'il a été demandé et trouvé (dans les builds hors éditeur).

## Soft Pointers
ℹ Dans presque tous les cas, vous devriez utiliser TSoftObjectPtr ou TSoftClassPtr, mais toutes les classes associées sont expliquées ci-dessous.

### FSoftObjectPath
🛑 Ne créez pas vos propres variables FSoftObjectPath pour du code de gameplay. Elles ne mettent pas en cache l'objet résolu, donc chaque requête recherche à nouveau l'objet. Elles pointent aussi vers l'asset de la classe blueprint (UBlueprint) au lieu de la classe générée (UBlueprintGeneratedClass, « _C » dans le nom du chemin). Les UBlueprint sont retirés des builds packagés. Utilisez TSoftObjectPtr ou TSoftClassPtr.

FSoftObjectPath dans la vue Instance Details/Class Defaults.
FSoftObjectPath dans la vue Instance Details/Class Defaults.
Utilisé en interne par tous les types de Soft Pointers. Des variables Soft Object Path peuvent être créées dans les blueprints, mais uniquement pour des utilitaires d'éditeur, quand vous savez ce que vous faites, que vous ne voulez pas pointer vers la classe UBlueprintGeneratedClass et que vous n'avez pas besoin de cache. 

Dans les blueprints, il ne permet de choisir que des assets présents sur le disque, pas des instances d'objets. Pour pointer vers des instances, utilisez TSoftObjectPtr. 

Il n'utilise pas de template. Pour restreindre la sélection à un type d'asset, vous pouvez utiliser la métadonnée de UProperty MetaClass (ou utiliser plutôt TSoftClassPtr pour ce genre de besoin). 

La résolution des objets passe par une recherche à base de hachages, ce qui entraîne un léger surcoût par rapport aux pointeurs normaux ou weak. Les classes dérivées les mettent généralement en cache : une fois l'objet résolu, il n'y a plus de nouvelle recherche.

### FSoftClassPath
Identique à FSoftObjectPath, avec quelques fonctions utilitaires liées au chargement de classes. Surtout un type hérité (legacy) aujourd'hui. N'en créez pas vous-même, utilisez plutôt TSoftClassPtr.

### FSoftObjectPtr
La classe de base des pointeurs soft vers des objets et des classes. Conserve en interne un FSoftObjectPath pour trouver l'objet, et un FWeakObjectPtr pour le mettre en cache une fois trouvé.

Étend TPersistentObjectPtr, où se trouve une grande partie des fonctionnalités.

Ce n'est pas un USTRUCT, il n'est donc pas utilisable dans les Blueprints, uniquement en C++.

Possède deux types dérivés, TSoftObjectPtr et TSoftClassPtr, qui offrent un moyen basé sur des templates et visible dans les BP de pointer respectivement vers une instance d'objet ou un asset (CDO). Ce sont eux qu'il faut utiliser.

Un appel à Get() est transmis à la classe de base, qui vérifie d'abord si un WeakPtr interne a déjà été mis en cache (hors sessions PIE) ; sinon, elle appelle FSoftObjectPath.ResolveObject pour trouver l'objet.

### TSoftObjectPtr
TSoftObjectPtr dans la vue Instance Details/Class Defaults.
TSoftObjectPtr dans la vue Instance Details/Class Defaults.
Création d'un Soft Object Pointer dans un Blueprint.
Création d'un Soft Object Pointer dans un Blueprint.
Version template enveloppant le FSoftObjectPtr générique. Utilisable dans les Blueprints.

Peut pointer vers tout ce qui possède un nom de chemin. Idéal pour pointer vers des éléments qui ne sont peut-être pas chargés, qu'il s'agisse d'assets sur le disque ou d'objets de n'importe quel niveau.

💡 Comme il peut pointer vers un objet de n'importe quel niveau, même pas encore chargé, il est très puissant pour la communication entre niveaux, et à mon avis pas assez utilisé.

L'acteur est dans un autre niveau qui n'est pas chargé actuellement, mais la propriété conserve la valeur de son chemin.
L'acteur est dans un autre niveau qui n'est pas chargé actuellement, mais la propriété conserve la valeur de son chemin.
Si vous voulez référencer un acteur déjà instancié, utilisez plutôt TWeakObjectPtr.

Dans l'éditeur, la valeur par défaut ne peut pas être un type Blueprint (utilisez plutôt TSoftClassPtr). Elle peut en revanche pointer vers des Data Assets.

La valeur peut être définie soit dans la fenêtre Instance Details en sélectionnant un acteur chargé, soit même dans les Class Defaults pour n'importe quel acteur de la map actuellement ouverte.

Si Get() est appelé alors que l'objet pointé n'est pas chargé, il renvoie nullptr. Une fois l'objet chargé, il renvoie l'acteur dont le nom complet correspond et le met en cache pour les requêtes suivantes.

TSoftClassPtr
TSoftClassPtr dans la vue Instance Details/Class Defaults.
TSoftClassPtr dans la vue Instance Details/Class Defaults.
Création d'un Soft Class Pointer dans un Blueprint.
Création d'un Soft Class Pointer dans un Blueprint.
Version template enveloppant FSoftObjectPtr, qui fonctionne comme un TSubclassOf ; utilisable dans les UProperties pour des sous-classes de blueprint.

Utilisez-le pour pointer vers des types Blueprint (UBlueprintGeneratedClass) dont vous pouvez vérifier s'ils sont chargés ou non. Peut aussi servir à charger la classe de façon asynchrone (ou synchrone, mais cela provoque des saccades). 

Ne fonctionne toutefois pas pour les DataAssets, car ils ne sont pas censés être instanciés ; utilisez TSoftObjectPtr pour ceux-ci.

## Weak Pointers
Contrairement aux Soft Pointers, les Weak Pointers ne stockent pas de noms de chemins : ils ne référencent que des objets déjà instanciés.

Sous le capot
Les weak pointers ne stockent que deux choses : int32 ObjectIndex et int32 ObjectSerialNumber.

Quand vous appelez Get, il récupère d'abord l'objet dans GUObjectArray à l'aide d'ObjectIndex, s'il existe.

« Mais ObjectIndex ne fait que 32 bits, ne risque-t-on pas de manquer de numéros à force de créer et détruire des acteurs ? » demandez-vous. Excellente question : oui, en théorie, mais comme il n'y aura au maximum que quelques centaines de milliers d'objets vivants à un instant donné, ces index sont réutilisés.

C'est pour cela qu'il existe ObjectSerialNumber : il garantit que c'est bien l'objet voulu en cas de réutilisation de l'index. ObjectSerialNumber n'est attribué QUE la première fois qu'un weak pointer pointe vers un UObject, sinon il vaut zéro. C'est un compteur int32 incrémental et thread-safe.

« Que se passe-t-il quand on n'a plus de numéros de série ? » demandez-vous. C'est là que le jeu déclenche une assertion fatale (autrement dit, il plante). Vous pouvez donc créer de nouveaux weak pointers vers un maximum de 2 147 483 647 UObjects uniques avant d'épuiser les numéros de série. C'est largement suffisant dans la plupart des cas, mais tenez-en compte pour les processus de très longue durée ou les usages inhabituels des weak pointers.

Après avoir comparé les numéros de série, il vérifie enfin si l'UObject est IsValid() ; si ce n'est pas le cas (PendingKill ou IsGarbage), il renvoie null, sinon il renvoie l'objet. Vous pouvez ainsi être sûr que déréférencer un weak pointer renvoie toujours un UObject valide, ou nullptr dans le cas contraire.

Tous les Delegates conservent une référence vers leurs UObjects via un Weak Pointer lorsque vous utilisez les fonctions AddUObject/BindUObject : vous pouvez donc vous abonner à des delegates sans vous soucier du désabonnement lors de la destruction. Ce n'est pas le cas des fonctions AddRaw/BindRaw, qui utilisent des pointeurs C++ non managés ; manipulez-les avec prudence et évitez de les utiliser avec des UObjects. 

Résumé
En résumé, les Weak Pointers sont un moyen excellent et sûr de pointer vers des UObjects, avec un léger surcoût lors du déréférencement. Pas si faibles que ça, finalement ! Comme ils gèrent en interne la récupération et la validation des UObjects, ils n'ont pas non plus besoin d'être une UPROPERTY. 

FWeakObjectPtr
Un weak pointer vers un UObject en mémoire. Ce n'est pas un USTRUCT, il n'est donc pas utilisable dans les Blueprints, uniquement en C++.

C'est la classe de base de TWeakObjectPtr, que vous devriez utiliser à la place.

TWeakObjectPtr


TWeakObjectPtr dans la vue Instance Details.
TWeakObjectPtr dans la vue Instance Details.
Version template du FWeakObjectPtr générique. Utilisable dans les Blueprints, mais doit être déclaré en C++.

Beaucoup l'ignorent peut-être, mais la valeur peut être définie dans la vue Instance Details (pas dans Class Defaults), même s'il n'utilise pas en interne de représentation de l'objet sous forme de chaîne.

Comme il n'utilise pas de chemins sous forme de chaînes, il évite le surcoût de la recherche de l'asset, mais il ne peut être défini que sur des objets déjà instanciés. 

En C++, vous pouvez pointer vers n'importe quel UObject instancié, quel que soit le niveau où il se trouve, du moment qu'il est déjà chargé. 