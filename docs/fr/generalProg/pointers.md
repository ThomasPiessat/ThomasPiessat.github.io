# Pointeurs

Les pointeurs jouent un rôle crucial dans la gestion de la mémoire : ce sont des variables qui contiennent l'adresse d'une autre variable et permettent de manipuler des adresses mémoire. Ils offrent un accès direct à la mémoire, ce qui rend le traitement des données plus efficace. Ils permettent aussi de renvoyer plusieurs valeurs depuis une fonction, contribuent à économiser la mémoire et améliorent la vitesse d'exécution en accédant directement aux emplacements mémoire lors de la manipulation des données. Ils peuvent référencer le même espace mémoire depuis différents endroits et servent à l'allocation et à la libération dynamiques de la mémoire, d'où leur importance.

<img src="/img/GeneralProg/Pointers/pointerVariableDef.png" alt="Pointer Variable Definition"> 

## Types de données des pointeurs

<img src="/img/GeneralProg/Pointers/pointerDataTypes.png" alt="Pointer Data Types"> 

## Initialiser des pointeurs en C

```cpp
int a = 10;     
int *ptr;       //déclaration du pointeur
ptr = &a;       //initialisation du pointeur avec la variable int a 
```

Une fois un pointeur déclaré, il est crucial de l'initialiser avant de l'utiliser dans un programme. L'initialisation consiste à affecter l'adresse d'une variable à la variable pointeur. En langage C, l'opérateur d'adresse « & » sert à obtenir l'adresse d'une variable.

<img src="/img/GeneralProg/Pointers/pointer.png" alt="Pointer"> 

<img src="/img/GeneralProg/Pointers/pointerAllocation.png" alt="Pointer Allocation"> 

Le compilateur réserve toujours 8 octets pour la variable pointeur, quel que soit son type de données. Le type du pointeur ne détermine pas la taille en mémoire de la variable pointeur, mais le comportement des opérations effectuées sur celle-ci.

Opérations : lecture, écriture, incrémentation, décrémentation
```cpp
//une lecture sur la variable address donne 1 octet de données
char* address = (char*) 0x0007FF8E3C3824

//une lecture sur la variable address donne 4 octets de données
int* address = (int*) 0x0007FF8E3C3824

//une lecture sur la variable address donne 8 octets de données
long long int* address = (long long int*) 0x0007FF8E3C3824
```

## Déréférencer le pointeur pour lire des données

```cpp
//1 octet de données est lu via le pointeur et stocké dans la variable "data"
char data = *address;
```

```* — opérateur « valeur à l'adresse »```

```& — opérateur « adresse de »```

## Opération d'écriture sur un pointeur

```cpp
//déréférencer un pointeur pour écrire des données
*address1 = 0x89;
```
<img src="/img/GeneralProg/Pointers/writingOperation.png" alt="Writing Operation"> 

## Comment les pointeurs sont-ils utilisés en programmation embarquée ?

- Les pointeurs permettent un accès direct aux emplacements mémoire, ce qui facilite une manipulation efficace des données. Dans les systèmes embarqués aux ressources limitées, manipuler directement la mémoire peut être plus efficace que d'utiliser des abstractions de plus haut niveau.
- Les pointeurs sont essentiels pour gérer la mémoire allouée dynamiquement, ce qui permet une utilisation efficace des ressources.
- Les pointeurs peuvent servir à accéder aux registres et à les manipuler, ce qui permet d'interagir avec divers périphériques comme les GPIO
- Les pointeurs servent à manipuler des structures et des structures de données dynamiques comme les listes chaînées. Cela permet de créer des structures de données flexibles et extensibles, même dans des environnements aux ressources limitées.

## Pointeur intelligent (Smart Pointer) :

La gestion manuelle de la mémoire (`new`/`delete`) peut être risquée. Le C++ moderne introduit les pointeurs intelligents pour gérer les ressources.

Exemple : utiliser `std::unique_ptr`
```cpp
#include <iostream>
#include <memory> // Pour les pointeurs intelligents
using namespace std;

class Cat {
public:
    Cat() { cout << "Cat created!" << endl; }
    ~Cat() { cout << "Cat destroyed!" << endl; }
    void meow() { cout << "Meow!" << endl; }
};

int main() {
    unique_ptr<Cat> catPtr = make_unique<Cat>(); // Crée un pointeur intelligent
    catPtr->meow(); // Accède à une fonction membre

    // Pas besoin de delete ; unique_ptr nettoie automatiquement.
    return 0;
}
```

## Pointeur partagé (Shared Pointer) :

Un `std::shared_ptr` est un pointeur intelligent qui conserve la propriété partagée d'un objet via un pointeur. Plusieurs instances de `shared_ptr` peuvent partager la propriété du même objet. L'objet est supprimé lorsque le dernier `shared_ptr` qui pointe vers lui est détruit ou réinitialisé.

Exemple :
```cpp
#include <memory>

int main() {
    std::shared_ptr<int> sharedPtr = std::make_shared<int>(42);
    std::shared_ptr<int> anotherSharedPtr = sharedPtr;  // Propriété partagée

    // Quand sharedPtr et anotherSharedPtr sortent tous deux de la portée, l'objet est supprimé.
    return 0;
}
``` 

## Pointeur faible (Weak Pointer) :

Un `std::weak_ptr` est un pointeur intelligent qui ne participe pas à la propriété de l'objet. Il sert à casser les références circulaires dans les situations où un `shared_ptr` pourrait créer un cycle. Un weak_ptr s'utilise souvent avec un `shared_ptr`.

Exemple :
```cpp
#include <memory>

int main() {
    std::shared_ptr<int> sharedPtr = std::make_shared<int>(42);
    std::weak_ptr<int> weakPtr = sharedPtr;  // N'augmente pas le compteur de références

    // Utilise weakPtr pour créer temporairement un shared_ptr
    if (std::shared_ptr<int> tempSharedPtr = weakPtr.lock()) {
        // Utiliser tempSharedPtr
    }

    // Pas besoin de libérer explicitement l'objet ; il le sera quand sharedPtr sortira de la portée.
    return 0;
}
```

## Pointeur souple (Soft Pointer) :

Un pointeur souple n'est pas un type standard du C++, mais il existe dans certains langages de programmation. Dans le contexte du garbage collection, une référence souple autorise le garbage collector à collecter l'objet, mais celui-ci peut le garder en vie s'il reste assez de mémoire. En C++, `std::weak_ptr` joue un rôle similaire.