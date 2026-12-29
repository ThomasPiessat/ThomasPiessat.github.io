## Installation Dotnet
```sh
dotnet tool install --global dotnet-ef
```

## Compiler un projet et ses dépendances :
```sh
dotnet build
```

## Compiler un projet et ses dépendances avec la configuration Release :
```sh
dotnet build --configuration Release		
```

## Compiler un projet et ses dépendances pour un runtime précis (dans cet exemple, Ubuntu 18.04) :
```sh		
dotnet build --runtime ubuntu.18.04-x64		
```

## Compiler le projet en utilisant la source de packages NuGet indiquée pendant la restauration (SDK .NET Core 2.0 et versions ultérieures) :
```sh
dotnet build --source c:\packages\mypackages		
```

## Compiler le projet et définir la version 1.2.3.4 comme paramètre de build avec l'option MSBuild -p :
```sh	
dotnet build -p:Version=1.2.3.4		
```

## Créer un fichier de solution
L'exemple suivant crée un fichier .sln dans le dossier courant, avec le nom de fichier indiqué :
```sh	
dotnet new sln --name MySolution	
```