## P4ENVIRO ou P4CONFIG

Sous Windows, ```p4 set``` place les variables dans le registre. Il est aussi possible de stocker les variables dans un fichier et de pointer vers celui-ci avec ```P4ENVIRO``` ou ```P4CONFIG```

La seule différence entre les deux est la façon dont les fichiers sont trouvés. ```P4ENVIRO``` nécessite un fichier à un emplacement précis :
```P4ENVIRO=F:\path\to\file\p4config.txt```

Tandis que ```P4CONFIG``` cherche le fichier dans les dossiers parents (à partir du CWD) :
```P4CONFIG=p4config.txt```

Si votre dossier de travail courant ne contient pas de fichier p4config.txt, un p4 set dans CMD renverra :
```P4CONFIG=p4config.txt (set) (config 'noconfig')```

Ce qui peut faire croire à certains que la configuration est incorrecte. Cependant, si vous passez dans un dossier de workspace où le dossier courant ou un dossier parent contient le fichier p4config.txt, celui-ci sera pris en compte et les bons paramètres s'afficheront.

En résumé, ```P4ENVIRO``` sert à centraliser la gestion des paramètres entre workspaces pour un projet à la fois. Avec ```P4CONFIG```, vous pouvez avoir des fichiers de paramètres dans plusieurs workspaces pour plusieurs projets. Il est alors plus facile de changer de variables p4 d'un projet à l'autre.