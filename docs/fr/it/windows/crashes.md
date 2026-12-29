---
prev:
  text: 'Windows'
  link: './windows'
---
# Écran bleu de la mort (BSOD)

## Vérifier l'intégrité du système
Ouvrez l'**Invite de commandes** en tant qu'**administrateur**, puis exécutez :
```sh
sfc /scannow
```

## Redémarrer dans le firmware UEFI/BIOS
Enregistrez votre travail, ouvrez l'**Invite de commandes** ou le **Terminal** en tant qu'**administrateur**, puis exécutez :
```sh
shutdown /r /fw /t 0
```
L'ordinateur redémarrera directement dans les paramètres du firmware UEFI/BIOS.

## Vérifier la mémoire
Lancer un diagnostic de la mémoire : (peut prendre un certain temps)

Tapez **mdsched.exe** dans le menu Démarrer → choisissez de redémarrer maintenant et de rechercher les problèmes.