# Générer les fichiers de projet

<a href="/downloads/GenerateFiles.bat" download>Télécharger GenerateFiles.bat</a>

Placez le fichier à côté de votre `.uproject` et exécutez-le, ou glissez-déposez un `.uproject` dessus.

::: danger À VÉRIFIER AVANT D'EXÉCUTER
Indiquez la version de votre moteur dans `UNREAL_VERSION` (ou son chemin complet dans `UNREAL_FOLDER`, pour un moteur compilé depuis les sources).

Le script supprime les dossiers `.vs`, `Intermediate` et `DerivedDataCache` ainsi que les fichiers `.sln` du projet, puis régénère les fichiers de projet. Fermez d'abord Unreal Editor et Visual Studio.
:::

<<< @/public/downloads/GenerateFiles.bat
