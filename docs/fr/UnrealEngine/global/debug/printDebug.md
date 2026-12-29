---
prev:
  text: 'Debug'
  link: '/fr/UnrealEngine/global/debug/debug'
---
# Afficher des messages de débogage dans UE4
```cpp
// https://wiki.unrealengine.com/Logs,_Printing_Messages_To_Yourself_During_Runtime#Related_Tutorial
GEngine-&gt;AddOnScreenDebugMessage(-1, 5.f, FColor::White, TEXT("This message will appear on the screen!"))
```

# Écrire des logs dans Unreal Engine
# Écrire des logs avec UE_LOG
```cpp
UE_LOG(LogTemp, Warning, TEXT("Warning Text"));
```

# Aide-mémoire : exemples de formatage
## Logger une FString
```cpp
UE_LOG(LogTemp, Warning, TEXT("The Actor's name is %s"), *YourActor-&gt;GetName());
```

## Logger un booléen
```cpp
UE_LOG(LogTemp, Warning, TEXT("The boolean value is %s"), ( bYourBool ? TEXT("true") : TEXT("false") ));
```

## Logger un entier
```cpp
UE_LOG(LogTemp, Warning, TEXT("The integer value is: %d"), YourInteger);
```

## Logger un float
```cpp
UE_LOG(LogTemp, Warning, TEXT("The float value is: %f"), YourFloat);
```

## Logger un FVector
```cpp
UE_LOG(LogTemp, Warning, TEXT("The vector value is: %s"), *YourVector.ToString());
```

## Logger avec plusieurs spécificateurs
```cpp
UE_LOG(LogTemp, Warning, TEXT("Current values are: vector %s, float %f, and integer %d"
```

# Écrire des logs avec UE_LOGFMT
::: warning
Cette macro a été introduite avec Unreal Engine 5.2 et peut ne pas être disponible dans les versions antérieures du moteur.
Pour utiliser UE_LOGFMT, vous devez faire un #include "Logging/StructuredLog.h", soit dans le fichier courant, soit dans un fichier lié.
:::

Les développeurs Unreal Engine expérimentés connaissent bien la macro UE_LOG, et en particulier certaines de ses bizarreries.

UE_LOG est extrêmement verbeuse : le développeur doit constamment entourer le texte du log avec la macro TEXT.
UE_LOG est aussi incapable d'afficher des types de base comme les booléens ou les FString, le type de chaîne standard d'Unreal.
UE_LOG oblige à tenir compte des types lors de l'affichage de différentes variables : float, entiers, booléens, chaînes.

La nouvelle macro UE_LOGFMT aide à atténuer beaucoup de ces problèmes. Dans sa forme la plus simple, UE_LOGFMT s'utilise ainsi :

```cpp
UE_LOGFMT(LogTemp, Log, "This message will print to my log");
```
Pour afficher des variables dans les logs, UE_LOGFMT offre une syntaxe plus propre et plus cohérente. Par exemple :
```cpp
FString Name("SomeName");
int32 Value = 999;
UE_LOGFMT(LogTemp, Log, "Printing my Name {0} with Value {1}", Name, Value);
```

UE_LOGFMT accepte les paramètres de deux façons :

## Paramètres positionnels
Les valeurs des champs doivent correspondre exactement aux champs référencés par l'instruction de log.
```cpp
UE_LOGFMT(LogCore, Warning, "Loading '{0}' failed with error {1}", Package-&gt;GetName(), ErrorCode);
```

Dans cet exemple, la première variable rencontrée dans l'instruction de log ({0}) est remplacée par la valeur de Package-&gt;GetName().
La deuxième variable ({1}) est remplacée par ErrorCode.

Dans cet exemple, l'ordre de Package-&gt;GetName et ErrorCode est implicitement important pour déduire les valeurs remplacées dans l'instruction de log.

## Paramètres nommés
Les champs doivent contenir tous les champs référencés par Format. L'ordre n'a pas d'importance et les champs supplémentaires sont autorisés.
```cpp
UE_LOGFMT(LogCore, Warning, "Loading '{Name}' failed with error {Error}", ("Error", ErrorCode), ("Name", Package-&gt;GetName()), ("Flags", LoadFlags));
```
Dans cet exemple, la première variable rencontrée dans l'instruction de log ({Name}) est remplacée par la valeur associée à l'identifiant ("Name", ...).
La deuxième variable ({Error}) est remplacée par la valeur associée à l'identifiant ("Error", ...).

Le tableau suivant liste tous les niveaux de verbosité disponibles, du moins verbeux au plus verbeux :

| Niveau de verbosité |	Affiché dans la console ? |	Affiché dans le log de l'éditeur ? |	Remarques |
| --------------- | :-----------------: | :----------------------: | -----------------------------------------------: |
| Fatal	          | Oui	                | N/A	                     | Fait planter la session, même si les logs sont désactivés |
| Error	          | Oui	                | Oui	                     | Le texte du log est en rouge                     |
| Warning	        | Oui	                | Oui	                     | Le texte du log est en jaune                     |
| Display         | Oui	                | Oui	                     | Le texte du log est en gris                      |
| Log	            | Non	                | Oui	                     | Le texte du log est en gris                      |
| Verbose	        | Non	                | Non	                     |                                                  |
| VeryVerbose	    | Non	                | Non                      |                                                  |
