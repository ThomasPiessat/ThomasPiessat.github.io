---
prev:
  text: 'Disque'
  link: './disk'
---
# Corriger les alertes Disk Info

## Alerte « Current Pending Sector Count » (secteurs en attente)

### 1. Que signifie l'alerte Current Pending Sector Count ?
L'alerte Current Pending Sector Count est assez sérieuse, car elle peut indiquer une panne imminente du disque dur. Les secteurs en attente sont en quelque sorte les précurseurs des secteurs réalloués, ce qui indique que le disque peut lâcher à tout moment.

### 2. La première chose à faire : sauvegarder toutes vos données
Comme indiqué ci-dessus, Current Pending Sector Count est un paramètre critique du disque dur et ne doit pas être ignoré. Sauvegarder vos données est une bonne pratique, même si le nombre de secteurs en attente est faible. Cela devient crucial lorsque votre disque dur commence à signaler une augmentation des secteurs en attente

### 3. Comment corriger l'alerte Current Pending Sector Count ?
Exécuter CHKDSK
Dans la fenêtre CMD, saisissez cette commande : chkdsk /r /f X: (X est ici la lettre du disque à analyser)
```cmd
chkdsk /r /f X:
```
