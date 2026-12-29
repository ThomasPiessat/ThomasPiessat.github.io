# Logging et débogage avancés en C++

## Bibliothèques de logging
En C++20, l'en-tête ```<source_location>``` a été ajouté avec std::source_location. Il fournit des informations sur le code source, que vous pouvez utiliser dans vos logs. Regardez l'exemple suivant :

```cpp
#include <iostream>
#include <source_location>

void logMessage(const std::string& message, const std::source_location& loc = std::source_location::current()) 
{
  std::cout << "Message: " << message << std::endl;
  std::cout << "File: " << loc.file_name() << std::endl;
  std::cout << "Line: " << loc.line() << std::endl;
  std::cout << "Function: " << loc.function_name() << std::endl;
  std::cout << "Column: " << loc.column() << std::endl;
}

int main() 
{
  logMessage("Hello world!");
  return 0;
}
```
Ici, la fonction ```logMessage``` prend en paramètres une chaîne contenant le message de log et un ```std::source_location```, qui utilise par défaut l'emplacement actuel dans le code source (```std::source_location::current()```). La sortie de l'exemple ci-dessus est la suivante :

```txt
Message: Hello world!
File: example.cpp
Line: 13
Function: main
Column: 3
```
De plus, C++20 introduit l'en-tête ```<format>``` pour simplifier le formatage des affichages, à la manière de printf en C. Voici un exemple de base :

```cpp
int main() {
  int a = 5;
  double b = 10.1234;
  std::cout << std::format("a = {}, b = {:.2f}", a, b) << std::endl;
  return 0;
}
```
```txt
a = 5, b = 10.12
```

## Stratégies de logging

Pour des logs vraiment efficaces, vous devez définir un ensemble de niveaux de log. Au strict minimum, il faut un niveau ERROR et un niveau INFO. La plupart des bibliothèques de logging proposent toutefois quelques niveaux de plus, présentés ci-dessous du plus au moins détaillé :
```txt
VERBOSE
DEBUG
INFO
WARNING
ERROR
FATAL
```
- Les messages FATAL sont rares et représentent des erreurs catastrophiques.
- Les messages ERROR représentent des erreurs qui font échouer une fonctionnalité, mais qui sont moins graves que les messages FATAL.
- Les messages WARNING représentent un comportement inattendu qui ne fait pas échouer de fonctionnalité.
- Les messages INFO sont très courants et servent à signaler qu'un événement s'est produit ou à enregistrer toute autre information utile.
- Les messages DEBUG sont utilisés pour des événements utiles au débogage du logiciel, lorsqu'une granularité plus fine est nécessaire.
- Les messages VERBOSE sont réservés aux messages les plus détaillés, que l'on peut ignorer dans la plupart des cas mais qui peuvent être utiles lors de sessions de débogage approfondies.