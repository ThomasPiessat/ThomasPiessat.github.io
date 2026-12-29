---
prev:
  text: 'Disque'
  link: './disk'
---
# Formater un disque

Ouvrez CMD puis tapez

```sh
diskpart
```
Une fenêtre devrait s'ouvrir

## Lister tous les disques
```sh
list disk
```
<img src="/img/IT/USBFormat/listDisk.png" alt="List Disk"> 

## Sélectionner le disque à nettoyer
```sh
select disk
```
<img src="/img/IT/USBFormat/selectDisk.png" alt="Select Disk"> 

## Nettoyer le disque
```sh
clean
```

## Créer une partition 
```sh
create partition primary
```

## Formater le disque (choisissez le format selon votre usage)
```sh
format fs=fat32 quick
```
<img src="/img/IT/USBFormat/formatDisk.png" alt="Format Disk"> 

## Enfin, activer la partition
```sh
active
```
<img src="/img/IT/USBFormat/activePartition.png" alt="Active Partition"> 

Votre disque est prêt à être utilisé