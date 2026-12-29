# Initialisation de variables et de tableaux

Vous pouvez choisir entre =, () et {} ; les écritures suivantes sont toutes correctes :
```cpp
int x = 3;
int x(3);
int x{3};
std::string name = "Some Name";
std::string name("Some Name");
std::string name{"Some Name"};
```

Soyez prudent lorsque vous utilisez une **liste d'initialisation** entre accolades {...} sur un type doté d'un constructeur **std::initializer_list**. Une liste non vide entre accolades privilégie le constructeur std::initializer_list chaque fois que c'est possible. Notez que les accolades vides {} sont un cas particulier : elles appellent le constructeur par défaut s'il existe. Pour forcer un constructeur sans std::initializer_list, utilisez des parenthèses au lieu des accolades.

```cpp
std::vector<int> v(100, 1);  // Un vector contenant 100 éléments : tous à 1.
std::vector<int> v{100, 1};  // Un vector contenant 2 éléments : 100 et 1.
```

De plus, la forme avec accolades empêche les conversions restrictives (narrowing) des types entiers. Cela peut éviter certains types d'erreurs de programmation.
```cpp
int pi(3.14);  // OK -- pi == 3.
int pi{3.14};  // Erreur de compilation : conversion restrictive.
```