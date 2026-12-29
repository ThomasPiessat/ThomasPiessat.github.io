# Référence

Une référence, comme un pointeur, stocke l'adresse d'un objet situé ailleurs en mémoire. Contrairement à un pointeur, une référence ne peut plus, une fois initialisée, désigner un autre objet ni être mise à null.

Plusieurs déclarateurs et initialiseurs peuvent apparaître dans une liste séparée par des virgules après un même spécificateur de déclaration. Par exemple :

```cpp
int &i;
int &i, &j;
```

## Exemple
```cpp
// references.cpp
#include <stdio.h>
struct S {
   short i;
};

int main() {
   S  s;   // Déclare l'objet.
   S& SRef = s;   // Déclare et initialise la référence.
   s.i = 3;

   printf_s("%d\n", s.i);
   printf_s("%d\n", SRef.i);

   SRef.i = 4;
   printf_s("%d\n", s.i);
   printf_s("%d\n", SRef.i);
}
```

### Sortie
```cpp
3
3
4
4
```