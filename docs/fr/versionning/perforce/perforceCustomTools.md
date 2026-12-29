## Outils personnalisés P4V

Vous pouvez ajouter des outils personnalisés pour étendre l'interface de P4V. Ils sont disponibles dans le menu Tools :

<img src="/img/Versionning/Perforce/CustomTool.png" alt="Custom Tool"> 

## Créer un outil de base

La chose la plus simple que l'on puisse faire est d'appeler ```CMD```. Créez un nouvel outil dans la liste déroulante :

<img src="/img/Versionning/Perforce/CreatingTool.png" alt="Creating Tool"> 

Ajoutez un appel à ```C:\Windows\System32\cmd.exe``` avec le paramètre ```/C```. Ici, on affiche simplement « foobar » avec echo.

<img src="/img/Versionning/Perforce/EditTool.png" alt="Edit Tool"> 

Une fois ajouté, il devient disponible dans le menu Tools :

<img src="/img/Versionning/Perforce/MenuTool.png" alt="Menu Tool">

Et le résultat, sans surprise :

<img src="/img/Versionning/Perforce/BoringResult.png" alt="Boring Result">

## Appeler des commandes P4

Un outil un peu plus utile consisterait à afficher la taille de téléchargement d'un dépôt :

<img src="/img/Versionning/Perforce/CallingP4Commands.png" alt="Calling P4 Commands">

Vous pouvez ensuite faire un clic droit sur un dépôt pour exécuter l'outil :

<img src="/img/Versionning/Perforce/ExecuteTool.png" alt="Execute Tool">

Ce qui affiche actuellement :

<img src="/img/Versionning/Perforce/Output.png" alt="Output">

Voici une liste d'arguments supplémentaires que vous pouvez passer :

## Importer/exporter des outils

On peut exporter les outils en XML pour les partager.