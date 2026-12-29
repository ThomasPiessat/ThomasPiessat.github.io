---
prev:
  text: 'Windows'
  link: './windows'
---

# Comment trouver n'importe quelle bibliothèque (.lib / .dll) sous Windows (PowerShell)

Cette section explique comment localiser n'importe quelle dépendance installée sur votre système
(par ex. spdlog.lib, zlib.dll, vulkan-1.lib, etc.)

Utile pour :
- résoudre des conflits de build
- déboguer des erreurs de l'éditeur de liens
- s'assurer qu'une seule version d'une bibliothèque est installée
- vérifier quelle lib votre projet utilise (vcpkg, Conan, système, dossier personnalisé)

## Trouver une bibliothèque n'importe où sur votre machine
```powershell
Get-ChildItem -Path C:\ -Filter spdlog.lib -Recurse -ErrorAction SilentlyContinue
```

## Chercher dans la chaîne d'outils MSVC
```powershell
Get-ChildItem "C:\Program Files\Microsoft Visual Studio" -Recurse -Include *spdlog*
```