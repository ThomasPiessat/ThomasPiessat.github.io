# Utiliser les attributs en C++

Tous les (bons) programmeurs savent qu'ajouter des commentaires au code est important pour sa maintenabilité et sa clarté. Commenter le code permet de transmettre certaines intentions aux futurs développeurs sans leur parler directement, par exemple qu'une fonction sera bientôt obsolète, ou d'expliquer un algorithme complexe.

Parfois, ce ne sont pas les autres développeurs que le code déroute, mais le compilateur ! Dans certains cas, on peut ajouter des options de compilation ou des directives ```#pragma``` dans le code pour supprimer des avertissements du compilateur, mais ce n'est pas toujours idéal.

Heureusement, à partir de C++11, puis avec C++14, C++17 et au-delà, des _attributs_ ont été ajoutés au langage pour fournir des informations supplémentaires sur le code et indiquer au compilateur et aux développeurs le comportement attendu.

## Syntaxe des spécificateurs d'attributs
La syntaxe de base pour spécifier un attribut utilise des doubles crochets, comme ```[[attribute]]```. Pour spécifier plusieurs attributs, utilisez soit une liste séparée par des virgules à l'intérieur des doubles crochets, soit plusieurs attributs entre doubles crochets. Par exemple :

```cpp
[[attribute1]] [[attribute2]] [[attribute3]]
int myFunc();

// OU

[[attribute1, attribute2, attribute3]]
int myFunc();
```

L'emplacement d'un attribut détermine l'entité à laquelle il s'applique. Examinez les exemples suivants :
```cpp
// Attribut appliqué à la valeur de retour
[[myattribute]] int myFunc(int value);

// Attribut appliqué à la fonction
int [[myattribute]] myFunc(int value);

// Attribut appliqué au paramètre de la fonction
int myFunc([[myattribute]] int value);

// Attribut appliqué à la variable
[[myattribute]] int thing = myFunc(10);
```

## Attributs standards

Voici des exemples d'attributs standards (jusqu'à C++17) utilisables quel que soit le compilateur choisi. Lorsque c'est pertinent, chaque attribut est accompagné d'un exemple où son absence peut entraîner un avertissement, une erreur ou un comportement indéfini, et d'un exemple qui l'utilise correctement.

- ```[[noreturn]]``` : indique qu'une fonction ne rend jamais la main

```cpp
// Incorrect
[[noreturn]] void throwSign(int i) {
  // Comportement indéfini si i <= 0
  if (i > 0) {
    throw "Positive";
  }
}

// Correct
[[noreturn]] void infiniteLoop() {
  // La fonction ne rendra pas la main à cause de la boucle infinie
  while (true) {
    // Faire quelque chose
  }
}
```

- ```[[deprecated]]``` : indique qu'une fonction, une classe ou une variable est obsolète. Peut fournir un message d'explication
```cpp
[[deprecated("Use updatedFunc() instead")]] void oldFunc() {
  // Implémentation de la fonction
}
```

- ```[[fallthrough]]``` : indique que le passage au case suivant (fallthrough) est intentionnel

```cpp
// Incorrect
switch (value) {
  case 1:
    // Du code (sans break)
  case 2: // Avertissement possible du compilateur pour le fallthrough
    // Code pour le cas 1 et le cas 2
    break;
  default:
    // Code pour le cas par défaut
    break;
}

// Correct
switch (value) {
  case 1:
    // Du code
    [[fallthrough]]; // Fallthrough, pas de break
  case 2:
    // Code pour le cas 1 et le cas 2
    break;
  default:
    // Code pour le cas par défaut
    break;
}
```

- ```[[nodiscard]]``` : encourage le compilateur à avertir si une valeur de retour n'est pas utilisée
```cpp
// Incorrect
[[nodiscard]] int someFunc() { return 0; };
int main() {
  someFunc(); // Avertissement possible du compilateur : valeur nodiscard ignorée
  return 0;
}

// Correct
[[nodiscard]] int someFunc() { return 0; };
int main() {
  int value = someFunc();
  std::cout << "Value: " << value << std::endl;
  return 0;
}
```

- ```[[maybe_unused]]``` : supprime l'avertissement du compilateur sur les entités inutilisées
```cpp
// Incorrect
int myFunc(int a, int b) {
  return a; // Avertissement possible du compilateur car "b" n'est pas utilisé
}

// Correct
int myFunc(int a, [[maybe_unused]] int b) {
  return a;
}
```

Quelques attributs supplémentaires ont été ajoutés en C++20, et d'autres encore en C++23, mais ils seront abordés dans de futurs articles.

## Attributs non standards

Les compilateurs populaires comme GCC, Clang et MSVC ont leurs propres méthodes pour ajouter des attributs. Par exemple, MSVC a le mot-clé ```__declspec``` pour les attributs qui lui sont propres, et GCC a le mot-clé ```__attribute__```.

Cependant, ces compilateurs commencent à ajouter des attributs avec la nouvelle syntaxe standard du C++, en utilisant le nom du compilateur comme préfixe. Par exemple, MSVC propose ```[[msvc::forceinline]]``` et d'autres attributs, tandis que GCC propose ```[[gnu::always_inline]]```.

## Conclusion

Les attributs offrent un moyen propre de communiquer certains comportements du code au compilateur sans options de compilation, ainsi qu'aux autres développeurs sans commentaires supplémentaires. Les attributs standards du C++ permettent de compiler votre code avec n'importe quel compilateur en obtenant le même comportement. Ils aident les programmeurs C++ à écrire un code clair et efficace, qui exprime leurs intentions et réduit le nombre d'avertissements du compilateur.