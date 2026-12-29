---
prev:
  text: 'Perforce'
  link: '/fr/versionning/perforce/perforce'
---
# Quelques commandes Perforce utiles
## Synchroniser vos fichiers :
```sh
p4 sync
```
## Synchroniser vos fichiers à une version antérieure :
```sh
p4 sync @n
```
## Synchroniser les fichiers à la dernière révision du dépôt :
```sh
p4 sync @n+1
```
## Définir le P4 Ignore :
```sh
p4 set p4ignore=_filename.ext_
```
## Ouvrir tous les fichiers en édition :
```sh
p4 edit
```
## Accepter les changements que vous avez faits :
```sh
p4 resolve -ay
```
## Soumettre les changements :
::: warning
Assurez-vous de ne pas avoir ce caractère " ' " dans la description d'une changelist
:::
```sh
p4 submit
```
