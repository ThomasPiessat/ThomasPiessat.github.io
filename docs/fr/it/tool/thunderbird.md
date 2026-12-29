# Thunderbird

## Synchroniser les filtres de messages Thunderbird avec OneDrive

### 1- Déplacer le fichier msgFilterRules.dat existant vers OneDrive :

```cmd
move "C:\Users\{username}\AppData\Roaming\Thunderbird\Profiles\{profile_name}.default-release\ImapMail\imap.gmail.com\msgFilterRules.dat" "C:\Users\{username}\OneDrive\Thunderbird\msgFilterRules.dat"
```
Assurez-vous que le dossier de destination (C:\Users\{username}\OneDrive\Thunderbird) existe. Sinon, créez-le d'abord.

### 2- Créer le lien symbolique :
```cmd
mklink "C:\Users\{username}\AppData\Roaming\Thunderbird\Profiles\{profile_name}.default-release\ImapMail\imap.gmail.com\msgFilterRules.dat" "C:\Users\{username}\OneDrive\Thunderbird\msgFilterRules.dat"
```

### 3- S'assurer que le dossier OneDrive existe :
Créez le dossier dans OneDrive s'il n'existe pas :
```cmd
mkdir "C:\Users\{username}\OneDrive\Thunderbird"
```

### 4 - Déplacer le fichier existant :
Déplacez le fichier msgFilterRules.dat existant vers OneDrive :
```cmd
move "C:\Users\{username}\AppData\Roaming\Thunderbird\Profiles\{profile_name}.default-release\ImapMail\imap.gmail.com\msgFilterRules.dat" "C:\Users\{username}\OneDrive\Thunderbird\msgFilterRules.dat"
```

### 5 - Créer le lien symbolique :
Créez le lien symbolique pointant vers le nouvel emplacement :
```cmd
mklink "C:\Users\{username}\AppData\Roaming\Thunderbird\Profiles\{profile_name}.default-release\ImapMail\imap.gmail.com\msgFilterRules.dat" "C:\Users\{username}\OneDrive\Thunderbird\msgFilterRules.dat"
```

## Sur chaque appareil

### 1- Supprimer le fichier existant (s'il est présent) :

```cmd
del "C:\Users\{username}\AppData\Roaming\Thunderbird\Profiles\{profile_name}.default-release\ImapMail\imap.gmail.com\msgFilterRules.dat"
```

### 2- Créer le lien symbolique :

```cmd
mklink "C:\Users\{username}\AppData\Roaming\Thunderbird\Profiles\{profile_name}.default-release\ImapMail\imap.gmail.com\msgFilterRules.dat" "C:\Users\{username}\OneDrive\Thunderbird\msgFilterRules.dat"
```
