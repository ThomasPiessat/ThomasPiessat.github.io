# Patrons de conception (Design Patterns)

## Singleton 
- Garantit qu'il ne peut exister qu'une seule instance d'une classe et fournit un point d'accès global à celle-ci.

## Fabrique (Factory) 
- Fournit une interface pour créer des objets dans une superclasse, tout en permettant aux sous-classes de modifier le type des objets créés.

## Fabrique abstraite (Abstract Factory) 
- Fournit une interface pour créer des objets apparentés, sans préciser leurs classes concrètes.

## Monteur (Builder) 
- Permet de créer des objets étape par étape, avec la possibilité de sauter ou de répéter certaines étapes, et de produire différentes variantes d'un objet.

## Adaptateur (Adapter) 
- Permet à des objets aux interfaces incompatibles de fonctionner ensemble, en créant un objet enveloppe qui traduit de l'un à l'autre.

## Décorateur (Decorator) 
- Permet d'ajouter un comportement à un objet individuel, statiquement ou dynamiquement, sans affecter le comportement des autres objets de la même classe.

## Observateur (Observer) 
- Permet à un objet de tenir une liste de ses dépendants et de les notifier automatiquement lorsqu'il change d'état.

## Stratégie (Strategy) 
- Permet de choisir dynamiquement différents algorithmes à l'exécution, sans changer l'interface de l'objet qui les utilise.

## Patron de méthode (Template Method) 
- Définit le squelette d'un algorithme dans une superclasse, tout en permettant à ses sous-classes de redéfinir certaines étapes sans changer sa structure.

## Composite 
- Permet de traiter les objets comme une structure arborescente, où les objets individuels et les groupes d'objets sont manipulés de la même façon.