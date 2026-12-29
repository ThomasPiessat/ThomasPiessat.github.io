---
prev:
  text: 'Global'
  link: '/fr/UnrealEngine/global/global'
---
## Mots-clés utiles
### Pawns
- Avatars du jeu (pas nécessairement humanoïdes) héritant d'Actor. Contrôlés par un joueur ou une IA.
### Character
- Un personnage de jeu (humanoïde) héritant de Pawn. Inclut les collisions, les réglages de contrôle, etc.
### PlayerController
- Convertit les entrées du joueur en actions dans le jeu. Peut contrôler le pawn ou le character. 
### AIController
contrôle les Pawns représentant les personnages du jeu (PNJ).
### GameMode
- Définit les règles du jeu.
### GameStates
- Contient les informations sur l'état du jeu côté client (score de la partie, nombre de bots, etc.).
### PlayerStates
- Contient les informations sur l'état du joueur ou du bot (pseudo, santé, etc.).

## Trouver un objet par type
```cpp
for (TObjectIterator<UMyObject> It; It; ++It)
{
    UMyObject* myObject = *It;
    // ...
}
```

## Cloner un acteur
```cpp
AMyActor* CreateCloneOfMyActor(AMyActor* ExistingActor, FVector SpawnLocation, FRotator SpawnRotation)
{
    UWorld* world = ExistingActor->GetWorld();
    FActorSpawnParameters spawnParams;
    spawnParams.Template = ExistingActor;
    world->SpawnActor<AMyActor>(ExistingActor->GetClass(), SpawnLocation, SpawnRotation, spawnParams);
}
```

## Détruire un objet
```cpp
MyActor->Destroy(); // Détruit instantanément
MyActor->SetLifeSpan(1); // Détruit avec 1 seconde de délai
```

## Activation
```cpp
MyActor->SetActorHiddenInGame(true);    // Masque les composants visibles
MyActor->SetActorEnableCollision(false);    // Désactive la collision des composants
MyActor->SetActorTickEnabled(false);    // Désactive le tick
```

## Tags d'acteur
```cpp
MyActor.Tags.AddUnique(TEXT("MyTag"));
// Vérifie si un acteur possède ce tag
if (MyActor->ActorHasTag(FName(TEXT("MyTag"))));
{
    // ...
}
if (MyGameObject.CompareTag("MyTag"))
{
    // ...
}
```