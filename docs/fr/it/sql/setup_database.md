---
prev:
  text: 'SQL'
  link: '/fr/it/sql/sql'
next:
  text: 'Accueil'
  link: '/fr/it/it'
---
# Configurer votre base de données

Maintenant que vous êtes connecté au ***MySQL Command Line Client***, vous pouvez configurer la base de données et l'utilisateur de ***your_project***.

## 1. Créer une base de données

Pour créer une base de données, utilisez la commande suivante en remplaçant ***your_project*** par le nom souhaité :
```sql
CREATE DATABASE your_project;
```

Pour confirmer que la base de données a été créée, listez toutes les bases :
```sql
SHOW DATABASES;
```

## 2. Créer un utilisateur de base de données

Créez un nouvel utilisateur MySQL en remplaçant ***project_user*** et ***your_password*** par le nom d'utilisateur et le mot de passe souhaités :
```sql
CREATE USER 'project_user'@'localhost' IDENTIFIED BY 'your_password';
```

## 3. Accorder des permissions à l'utilisateur

Accordez à l'utilisateur ***project_user*** que vous venez de créer toutes les permissions nécessaires pour accéder à la base ***your_project*** et la modifier :
```sql
GRANT ALL PRIVILEGES ON symfony_project.* TO 'project_user'@'localhost';
```

Appliquez les changements pour que les permissions prennent effet :
```sql
FLUSH PRIVILEGES;
```

## Vérifier si l'utilisateur existe déjà

Vérifiez si ***project_user*** existe déjà :
```sql
SELECT User, Host FROM mysql.user WHERE User = 'project_user';
```

## Supprimer l'utilisateur existant (s'il est trouvé)

Si l'utilisateur ***project_user*** apparaît dans la liste, supprimez-le :
```sql
DROP USER 'project_user'@'localhost';
```