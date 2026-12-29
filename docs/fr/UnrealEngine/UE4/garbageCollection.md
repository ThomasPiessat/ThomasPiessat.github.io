# Garbage Collection
## Allocation brute sur le tas en C et C++ 
Gestion manuelle de la mémoire

<img src="/img/UE/GarbageCollection/HeapAllocation.png" alt="Heap Allocation"> 

## Comptage de références (pointeurs intelligents)
Gestion automatique de la mémoire

<img src="/img/UE/GarbageCollection/ReferenceCounting.png" alt="Reference Counting"> 

## Commandes GC utiles

- Utile pour déboguer les crashs et pour les stress tests
```sh
gc.ForceCollectGarbageEveryFrame
```

- Affiche dans les logs tous les UObjects du Root Set
```sh
ListRootSetObjects
```

- Affiche dans les logs les objets garbage non libérés
Mettre à 2 pour exporter (dump) un échantillon
```sh
gc.GarbageReferenceTrackingEnabled
```

- Petit résumé des clusters
```sh
gc.ListClusters
```