# Multithreading et concurrence

## Comprendre le multithreading en C++
Le multithreading permet à un programme d'effectuer plusieurs tâches de façon concurrente dans le même espace de processus. Il consiste à créer plusieurs threads, chacun exécutant une partie du code du programme. En C++, les threads sont représentés par la classe ```std::thread```, qui fait partie de l'en-tête ```<thread>``` introduit en C++11.

## Créer et gérer des threads
**Créer un thread :** pour créer un thread, instanciez un objet std::thread et passez en argument la fonction que le thread doit exécuter.
```cpp
void task1() {
     // Code de la tâche ici 
}

std::thread t1(task1); // Crée un thread qui exécute task1
```
**Joindre des threads :** pour s'assurer qu'un thread a terminé son exécution avant de continuer, utilisez la méthode join(). Joindre un thread bloque le thread appelant jusqu'à ce que le thread représenté par l'objet std::thread se termine.
```cpp
t1.join(); // Le thread principal attend la fin de t1
```
**Détacher des threads :** les threads peuvent aussi être détachés, ce qui leur permet de s'exécuter indépendamment du thread principal. Un thread détaché libère automatiquement ses ressources lorsqu'il se termine.
```cpp
t1.detach(); // t1 s'exécutera indépendamment
```

## Concurrence et parallélisme
Bien qu'on les emploie souvent l'un pour l'autre, la concurrence et le parallélisme ont des sens distincts en programmation. La concurrence désigne la capacité d'un programme à gérer plusieurs tâches à la fois, sans qu'elles s'exécutent forcément simultanément. Le parallélisme, lui, consiste à effectuer plusieurs opérations réellement en parallèle, en tirant parti des processeurs multicœurs.

### Synchronisation et sûreté des données
Gérer l'accès aux données partagées est un aspect essentiel de la programmation multithread, pour éviter les data races et garantir la sûreté entre threads (thread safety).

**Mutex :** les mutex (exclusions mutuelles) servent à protéger les données partagées en garantissant qu'un seul thread à la fois peut y accéder.
```cpp
std::mutex mtx;
mtx.lock(); // Verrouille le mutex
 // Section critique
mtx.unlock(); // Déverrouille le mutex
```

**Lock guards :** C++ introduit std::lock_guard, un verrou de mutex lié à la portée, qui garantit que le mutex est correctement libéré lorsque l'exécution quitte la portée, ce qui évite les interblocages (deadlocks).
```cpp
{
     std::lock_guard<std::mutex> guard(mtx);

     // Section critique 
}
// Le mutex est libéré automatiquement ici
```