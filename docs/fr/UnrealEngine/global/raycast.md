# Dessiner un raycast

```cpp
    FHitResult HitResult;
    FCollisionQueryParams CollisionParams;
    CollisionParams.AddIgnoredActor(this); // S'ignorer soi-même

    // Effectue le raycast
    bool bHit = GetWorld()->LineTraceSingleByChannel(
        HitResult, 
        Start, 
        End, 
        ECC_Visibility, 
        CollisionParams
    );

    // Débogage : dessine le rayon dans le monde
    DrawDebugLine(GetWorld(), Start, End, FColor::Red, false, 2.0f, 0, 1.0f);

    if (bHit)
    {
        // Affiche le nom de l'objet touché
        UE_LOG(LogTemp, Warning, TEXT("Hit: %s"), *HitResult.GetActor()->GetName());
    }
```