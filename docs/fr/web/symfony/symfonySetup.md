---
prev:
  text: 'Symfony'
  link: '/fr/web/symfony/symfony'
next:
  text: ''
  link: ''
---
# Configuration de Symfony

## Installer les dépendances avec Composer

```bash
composer install
```

Si vous rencontrez :
::: warning
Your lock file does not contain a compatible set of packages. Please run ***composer update***.
:::

Ce message indique que le fichier composer.lock contient des versions de dépendances obsolètes ou potentiellement incompatibles avec votre environnement actuel.

Exécutez ***composer update***
```bash
composer update
```

## Configurer la base de données : 

(Si aucune base de données n'existe encore)
Assurez-vous que votre base de données est démarrée et configurée, puis exécutez :
```bash
php bin/console doctrine:database:create
```

## Exécuter les migrations et charger les fixtures (le cas échéant) : 

Si le projet contient des migrations de base de données et des fixtures, vous pouvez exécuter :
```bash
php bin/console doctrine:migrations:migrate
php bin/console doctrine:fixtures:load
```

##  Vider le cache de Symfony :

Symfony met parfois en cache une configuration obsolète. Videz le cache pour que les changements prennent effet :
```bash
php bin/console cache:clear
```

## Lancer le serveur Symfony : 

Démarrez le serveur intégré de Symfony pour lancer l'application :
```bash
symfony server:start
```

## Arrêter le serveur Symfony : 

Arrêtez le serveur Symfony :
```bash
symfony server:stop
```

## État du serveur Symfony : 

Vérifiez l'état du serveur Symfony :
```bash
symfony server:status
```
