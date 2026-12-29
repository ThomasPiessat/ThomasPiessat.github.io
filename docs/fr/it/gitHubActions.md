## Un pipeline de build classique pour créer une release avec GitHub Actions ressemble à ceci :
 
 Il faut d'abord placer un fichier yaml dans ./.github/workflow

### Déterminer quand déclencher l'action
Ici, l'action se déclenche lors d'un push sur main OU avec un tag commençant par *v* 
```sh
on:
  push:
    branches:
      - main
    tags:
      - "v*"
```

### Déterminer le type d'OS sur lequel exécuter l'action 
(windows, ubuntu)
```sh{3}
jobs:
 build:
   runs-on: windows-latest 
```

### Il faut récupérer (checkout) le dépôt
```sh
steps:
 - uses: actions/checkout@v4
```

### Il faut installer le composant nécessaire au build
Ex. dotnet :
```sh
- uses: actions/setup-dotnet@v4
  with:
    dotnet-version: 8.x
```

### Build :

### Créer la release : 
```sh
- name: Create Release
  id: create_release
  uses: actions/create-release@v1
  env:
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
  with:
    tag_name: ${{ steps.get_version.outputs.version }}
    release_name: Release ${{ steps.get_version.outputs.version }}
    draft: false
    prerelease: false
```

### Ajouter un asset
```sh
- name: Add asset
  uses: AButler/upload-release-assets@v3.0
  with:
   files: ./Draft.zip
   repo-token: ${{ secrets.GITHUB_TOKEN }}
   release-tag: ${{ steps.get_version.outputs.version }}
```

## Outils supplémentaires
### Zip
Si vous voulez zipper votre release
```sh
- name: Zip
   run: Compress-Archive -Path ./YOUR_PATH/bin/Release -DestinationPath ./Draft.zip
   shell: powershell
``` 

### Envoyer un artifact
```sh
- name: Upload Artifact
  uses: actions/upload-artifact@v4
  with:
      name: my-executable
      path: ./Draft.zip
```

### Utiliser la date comme version
```sh
- name: Version as date
  id: get_version
  run: echo "::set-output name=version::$(Get-Date -Format 'yyyy.MM.dd.HHmmss')"
```

### Exiger la réussite des jobs dépendants
```sh
jobs:
  job1:
  job2:
    needs: job1
  job3:
    needs: [job1, job2]
```

## Script de build final
```sh
name: Build WPF Application and Release

on:
  push:
    branches:
      - main
    tags:
      - "v*"
      
env: # variables d'environnement
  PROJECT_PATH: PROJECT_PATH/PROJECT_PATH.csproj

jobs:
  deploy: # peut être n'importe quoi
    runs-on: windows-latest
    permissions:
        id-token: write
        contents: read
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-dotnet@v4
        with:
          dotnet-version: 8.x

      - name: Restore
        run: dotnet restore ${{ env.PROJECT_PATH }}

      - name: Build
        run: dotnet build ${{ env.PROJECT_PATH }} -c Release --no-restore

      - name: Publish
        run: dotnet publish ${{ env.PROJECT_PATH }} -c Release --self-contained -r win-x64 -p:PublishSingleFile=true --no-build

      - name: Zip
        run: Compress-Archive -Path ./YOUR_PATH/bin/Release -DestinationPath ./Draft.zip
        shell: powershell

      - name: Version as date
        id: get_version
        run: echo "::set-output name=version::$(Get-Date -Format 'yyyy.MM.dd.HHmmss')"

      - name: Create Release
        id: create_release
        uses: actions/create-release@v1
        env:
          GITHUB_TOKEN: ${{ secrets.DEV_TOOL_TOKEN }} # c'est un token personnalisé
        with:
          tag_name: ${{ steps.get_version.outputs.version }}
          release_name: Release ${{ steps.get_version.outputs.version }}
          draft: false
          prerelease: false

      - name: Add asset
        uses: AButler/upload-release-assets@v3.0
        with:
         files: ./Draft.zip
         repo-token: ${{ secrets.DEV_TOOL_TOKEN }} # c'est un token personnalisé
         release-tag: ${{ steps.get_version.outputs.version }}
```

## Problèmes possibles
### Resource not accessible by integration
```txt
Error: Resource not accessible by integration // [!code error]
```
### Solutions

1- Désactiver puis réactiver l'intégration : allez dans les paramètres du dépôt, ouvrez la section « Integrations & services » (ou similaire), trouvez l'intégration GitHub Actions et désactivez-la. Réactivez-la ensuite. Cela peut aider à rafraîchir l'accès de l'intégration au dépôt.
<img src="/img/IT/GitHubActions/workflowPermissions.png" alt="Workflow Permissions"> 

2- Ajouter la permission dans le workflow
```sh
permissions:
  id-token: write # Nécessaire pour demander le JWT
  contents: read  # Nécessaire pour actions/checkout
```

3- Utiliser un Personal Access Token 
Allez dans les paramètres du dépôt
<img src="/img/IT/GitHubActions/secretToken.png" alt="Secret Token"> 

Ajoutez un nouveau secret pour stocker le token d'authentification
<img src="/img/IT/GitHubActions/saveRepoSecret.png" alt="Save Repo Secret"> 

Cliquez sur Add secret
Et voilà, Settings > Secrets > Actions liste maintenant le token secret que vous venez d'ajouter
<img src="/img/IT/GitHubActions/addSecret.png" alt="Add Secret">