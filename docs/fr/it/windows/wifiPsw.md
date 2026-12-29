---
prev:
  text: 'Windows'
  link: './windows'
---
# Afficher le mot de passe Wi-Fi
Ouvrez l'**Invite de commandes** puis exécutez :
```sh
netsh
```

Affichez tous les profils possibles
```sh
wlan show profile
```

Sélectionnez ensuite le profil (le réseau)
```sh
wlan show profile "YOUPROFILE" key=clear
```
Sous **Key Content** (« Contenu de la clé » sur un Windows en français), vous verrez le mot de passe Wi-Fi du profil sélectionné

