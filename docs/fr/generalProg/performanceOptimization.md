# Optimisation des performances en C++ : bonnes pratiques

## Utiliser les bonnes structures de données
Choisir les structures de données appropriées peut avoir un impact énorme sur les performances. Utilisez ```std::vector``` pour les tableaux dynamiques, ```std::map``` ou ```std::unordered_map``` pour les paires clé-valeur, et ```std::set``` ou ```std::unordered_set``` pour les valeurs uniques. Évitez les listes chaînées lorsque vous avez besoin d'un accès aléatoire, car elles peuvent entraîner de mauvaises performances de cache.

Exemple : utiliser ```std::vector``` pour les tableaux dynamiques
```cpp
#include <vector>

int main() 
{
  std::vector<int> numbers;
  numbers.reserve(5);  // évite les copies multiples quand la capacité est atteinte (alloue la taille requise une seule fois)
  
  for(const int& i: {1, 2, 3, 4, 5})
    numbers.emplace_back(i); // utiliser emplace_back au lieu de push_back pour construire les objets directement dans le conteneur, en évitant des copies ou déplacements inutiles.
}
```

## Éviter les copies inutiles
Copier des objets peut coûter cher. Utilisez des références ou la sémantique de déplacement (```std::move```) lorsque vous passez ou renvoyez des objets, afin de limiter les copies inutiles. Si vous utilisez ```const std::string&```, essayez dans certains cas de le remplacer par ```std::string_view``` : les performances seront meilleures.

Exemple : éviter les copies inutiles
```cpp
// avec std::string
std::string prefix(const std::string& str) 
{
  if(str.length() >= 5) 
  {
    // extrait une partie de la chaîne
    auto substr = str.substr(1,4);
    // substr est une std::string
    // ...
    return substr;
 }
 return {};
}

// avec std::string_view
std::string_view prefix(std::string_view str) 
{
  if(str.length() >= 5) 
  {
    // extrait une partie de la chaîne
    auto substr = str.substr(1,4);
    // substr est une std::string_view
    // ...
    return substr;
 }
 return {};
}
```

## Préférer l'allocation sur la pile
Allouez les objets sur la pile (stack) chaque fois que possible, car l'allocation y est plus rapide que sur le tas (heap). N'utilisez l'allocation dynamique (par ex. ```new``` et ```delete```) que lorsque la durée de vie de l'objet dépasse la portée courante.

Exemple : allocation sur la pile
```cpp
int main() 
{
    int value = 42; // Allocation sur la pile
    // ...
    return 0; // Libéré automatiquement
}
```
Il faut toutefois noter que l'allocation sur la pile a des limites :

- Taille fixe : la mémoire de la pile est de taille fixe et limitée. Vous ne pouvez donc pas y allouer de très gros objets ni un nombre dynamique d'objets.
- Risque de débordement de pile (stack overflow) : une utilisation excessive de la pile peut provoquer un débordement si l'espace disponible est épuisé. Le tas n'a pas cette limitation.

## Profiler votre code
Les outils de profiling aident à identifier les goulots d'étranglement. Utilisez des outils comme ```gprof``` (GNU Profiler) ou des profilers propres à votre plateforme pour analyser le temps d'exécution et l'utilisation mémoire de votre code.

Étapes :
- Identifier combien de temps prend chaque partie du code
- Voir si de meilleures structures de données ou de meilleurs algorithmes permettent d'accélérer les choses

## Minimiser les allocations mémoire
Des allocations et libérations excessives peuvent dégrader les performances. Réutilisez les objets lorsque c'est possible et envisagez des pools d'objets pour ceux qui sont créés et détruits fréquemment.

Exemple : pool d'objets
```cpp
#include <iostream>
#include <vector>

template <typename T>
class ObjectPool 
{
public:
    using Ptr = std::unique_ptr<T>;

    ObjectPool(std::size_t size) 
    {
        objects_.reserve(size);
        for (std::size_t i = 0; i < size; ++i) 
        {
            objects_.push_back(std::make_unique<T>());
        }
    }

    Ptr acquire() 
    {
        if (objects_.empty()) 
        {
            return nullptr; // Aucun objet disponible
        }
        auto obj = std::move(objects_.back());
        objects_.pop_back();
        return obj;
    }

    void release(Ptr obj) 
    {
        objects_.push_back(std::move(obj));
    }

private:
    std::vector<std::unique_ptr<T>> objects_;
};

// Exemple d'utilisation
class MyObject 
{
public:
    void performTask() 
    {
        std::cout << "MyObject is performing a task." << std::endl;
    }
};

int main() 
{
    ObjectPool<MyObject> pool(5); // Crée un pool de 5 objets

    // Récupère des objets du pool et les utilise
    ObjectPool<MyObject>::Ptr obj1 = pool.acquire();
    ObjectPool<MyObject>::Ptr obj2 = pool.acquire();

    if (obj1 && obj2) 
    {
        obj1->performTask();
        obj2->performTask();
    }

    // Rend les objets au pool
    pool.release(std::move(obj1));
    pool.release(std::move(obj2));

    return 0;
}
```

## Optimiser les boucles
Les boucles sont souvent au cœur des algorithmes. Optimisez-les en minimisant leur surcoût, en réduisant les calculs inutiles et en utilisant les bonnes constructions (par ex. les boucles basées sur un intervalle, range-based loops).

Exemple : boucle basée sur un intervalle
```cpp
std::vector<int> numbers = {1, 2, 3, 4, 5};
int sum = 0;
for (const int& num : numbers) 
{
    sum += num;
}
```

## Options d'optimisation du compilateur
Les compilateurs C++ modernes proposent des options d'optimisation (par ex. ```-O2```, ```-O3```) qui peuvent améliorer nettement les performances du code. Utilisez-les à la compilation pour activer diverses techniques d'optimisation.
```cpp
g++ -O2 -o my_program my_program.cpp
```
GCC (GNU Compiler Collection) :
- ```O1``` : active les optimisations de base, comme l'élimination des sous-expressions communes et l'ordonnancement des instructions. C'est un bon équilibre entre optimisation et temps de compilation.
- ```O2``` : active des optimisations plus agressives, dont l'inlining de fonctions, l'optimisation des boucles et un meilleur ordonnancement du code. Le gain de performances est significatif.
- ```O3``` : active des optimisations encore plus agressives. Le code peut être plus rapide, mais le temps de compilation et la taille de l'exécutable peuvent augmenter.

## Réduire les appels de fonctions
Minimisez les appels de fonctions dans les boucles critiques. L'inlining (par ex. avec ```inline``` ou les optimisations du compilateur) peut éliminer le surcoût des appels.

Exemple : inlining de fonctions
```cpp
inline int square(int x) 
{
    return x * x;
}

int main() 
{
    int result = square(5); // Fonction inlinée
    return 0;
}
```

## Tenir compte du cache
Optimisez l'utilisation du cache en minimisant les défauts de cache (cache misses). Accédez aux données séquentiellement, évitez les accès mémoire non contigus et utilisez des structures de données qui favorisent la localité du cache.

## Mesurer et itérer
Mesurez les performances de votre code (benchmark) après chaque étape d'optimisation pour évaluer précisément l'impact des changements. Appliquez les optimisations de manière itérative, en vous concentrant sur les goulots d'étranglement les plus importants.
```cpp
#include <iostream>
#include <chrono>

int main() 
{
    auto start = std::chrono::high_resolution_clock::now();

    // Code à mesurer
    auto end = std::chrono::high_resolution_clock::now();
    std::chrono::duration<double> duration = end - start;
    std::cout << "Execution time: " << duration.count() << " seconds\n";

    return 0;
}
```