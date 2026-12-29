# Importer un dépôt Git externe
## Cloner via HTTPS :
```sh
  git clone https://gitlab.com/gitlab-tests/sample-project.git'
```

## Cloner via SSH :
```sh
  git clone git@gitlab.com:gitlab-org/gitlab.git
```

## Récupérer les derniers changements du projet :
```sh
  git pull _REMOTE_ _name-of-branch_
```

## Créer une branche :
```sh
  git branch _branch-name_
```

## Afficher les branches :
```sh
git branch or git branch --list
```

## Git checkout :
Cette commande sert à passer d'une branche à une autre
```sh
git checkout _name-of-branch_
```

## Revenir à un ancien commit :
```sh
git checkout _commit_hash_
```

## Supprimer une branche :
```sh
git branch -d _branch-name_
```

## Renommer une branche Git locale : 
Sélectionnez la branche Git à renommer
```sh
git checkout old-name
```

Renommez ensuite la branche Git locale. 
```sh 
git branch -m new-name”.
```

##
# Configuration
## Lister/voir toute la configuration :
```sh
git config --list
```

## Vérifier le nom d'utilisateur :
```sh
git config user.name
```

## Définir le nom d'utilisateur :
```sh
git config user.name "your_name"
```

## Vérifier votre e-mail :
```sh
git config user.email
```

## Définir/changer votre e-mail :
```sh
git config user.email "your@email.com"
```

# Initialiser un dépôt Git
## Initialiser le projet sur la branche main :
Placez-vous dans le dossier racine de votre projet.
Initialisez le dossier local en tant que dépôt Git
Si vous utilisez Git 2.28.0 ou une version ultérieure
```sh
git init -b main
```

## Ajouter les fichiers dans votre nouveau dépôt local :
Cela les indexe (stage) pour le premier commit.
```sh
git add .
```

## Commiter les fichiers :
Cela enregistre les fichiers indexés dans le premier commit.
```sh
git commit -m "First commit"
```

## Vérifier l'état du travail :
Affiche l'état du répertoire de travail et de la zone de staging
```sh
git status 
```

## Pour ajouter des fichiers non suivis :
```sh
git add <file path>
```

# Ajouter un dépôt local à GitHub :
Créez un nouveau dépôt sur GitHub.com
Dans l'invite de commandes, ajoutez l'URL du dépôt distant vers lequel votre dépôt local sera poussé.
```sh
git remote add origin <REMOTE_URL>
```
## Pousser les changements de votre dépôt local vers GitHub.com :
```sh
git push origin main
```
