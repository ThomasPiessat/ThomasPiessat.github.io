---
prev:
  text: 'Debug'
  link: '/fr/UnrealEngine/global/debug/debug'
---
# Draw Debug
## Draw Debug String 
DrawDebugString, DrawDebugLine et les autres fonctions similaires ne fonctionnent que pendant le jeu : elles dépendent de PlayerControllers et de HUD qui n'existent pas lorsque seul l'éditeur est lancé 
. Cela signifie :

✅ Vous verrez le texte de débogage pendant les sessions Play In Editor (PIE) ou Standalone.

❌ Vous ne verrez pas la sortie de DrawDebugString dans le viewport de l'éditeur, même dans les construction scripts.
```cpp
FVector TextLocation(WorldPos.X, WorldPos.Y, 50.0f); // Légèrement au-dessus du sol
float TextDuration = 15.0f;
FString DebugText = FString::Printf(TEXT("THIS IS A DEBUG TEXT"));

DrawDebugString(GetWorld(), TextLocation, DebugText, nullptr, FColor::White, TextDuration, false);
```

## Text Render
Si vous voulez que le texte de débogage soit visible dans le viewport de l'éditeur, même hors du jeu :

Attachez un ***UTextRenderComponent*** à votre acteur et mettez à jour son texte dynamiquement. Il est visible à la fois dans l'éditeur et à l'exécution, mais apparaît comme un texte 3D dans l'espace du monde.

```cpp
    UTextRenderComponent* TextComp = NewObject<UTextRenderComponent>(this);
    TextComp->SetText(FText::FromString(Text));
    TextComp->SetWorldSize(50.0f);
    TextComp->SetHorizontalAlignment(EHTA_Center);
    TextComp->SetVerticalAlignment(EVRTA_TextCenter);
    TextComp->SetTextRenderColor(FColor::Yellow);
    TextComp->SetupAttachment(RootComponent);
    TextComp->RegisterComponent();

    FVector LabelOffset(0, 0, 100); // Légèrement au-dessus du sol
    TextComp->SetWorldLocation(WorldPos + LabelOffset);

    CellLabels.Add(TextComp);
```

## Draw Debug Line
```cpp
float Duration = 15.0f;
DrawDebugLine(World, LastPoint, FirstPoint, FColor::Green, false, Duration, 0, 2.0f);
```