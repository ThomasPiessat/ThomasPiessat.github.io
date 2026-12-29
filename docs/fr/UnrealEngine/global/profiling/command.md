---
prev:
  text: 'Profiling'
  link: '/fr/UnrealEngine/global/profiling/profiling'
---
# Commandes de profiling
## Comprendre les options de débogage du moteur
- Pour une capture GPU : activer les événements détaillés de noms de draw calls, etc.
```sh
r.RHISSetGPUCaptureOptions 1
```

- Pour une capture CPU : activer les informations détaillées de callstack
```sh
statNamedEvents
statVerboseNamedEvents
```

- Certains outils peuvent nécessiter l'activation de variables supplémentaires pour être pris en charge
```sh
bEnableMemoryAnalyser
bEnablePIXProfiling
```

## Réfléchir à la configuration du profiling 
- Supprimer toutes les optimisations qui ajustent l'image en fonction du temps de rendu (frametime)
    (vsync, smooth framerate, résolution dynamique)
- Créer un scénario de replay déterministe
- Ajouter un enregistrement automatisé du profiling/des captures (PIX, profiling PlayStation)

## Explorer le profiling
- Explorer la scène avec les viewports de visualisation, les commandes show (par ex. pour ne voir que les LOD d'un certain niveau) et les stats à l'écran

## Recherche du goulot d'étranglement

<img src="/img/Profiling/BottleneckInvestigation.png" alt="Bottleneck Investigation">