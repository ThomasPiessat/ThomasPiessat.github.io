---
prev:
  text: 'Profiling'
  link: '/fr/UnrealEngine/global/profiling/profiling'
---
# Profiling mémoire

## Memory Insight
Dans les arguments du programme (Rider/VS), ajoutez 
Cela active MemoryInsight
```sh
-trace=default,bookmark,loadtime,memory -tracehost=127.0.0.1 -llm
```

## Rapport mémoire
Dans la console de commandes d'Unreal Engine
```sh
memreport -full
```
Le memreport sera enregistré dans **YourProject/Saved/Profiling/MemReports/**