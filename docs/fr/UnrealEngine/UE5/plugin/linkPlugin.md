---
prev:
  text: 'Plugin'
  link: '/fr/UnrealEngine/UE5/plugin/plugin'
---
# Lier un plugin UE5

## Résumé rapide
| Commande	| Type	       | Description                                                                | 
| --------- | :----------: | -------------------------------------------------------------------------: |
|mklink /D	|Lien symbolique | Comme un raccourci : fonctionne entre disques, peut pointer vers une cible inexistante.  |
|mklink /J	|Jonction	   | Comme un lien physique : fonctionne uniquement avec des dossiers et sur le même disque. |


## Lien symbolique (peut traverser les disques) :
```cmd
mklink /D "D:\MyGame\Plugins\MyPlugin" "E:\PluginRepo"
```

## Jonction (doit être sur le même disque) :
```cmd
mklink /J "D:\MyGame\Plugins\MyPlugin" "D:\PluginRepo"
```

## Si vous essayez /J entre deux disques, vous obtiendrez :
```cmd
Cannot create junction for D:\MyGame\Plugins\MyPlugin
The system cannot move the file to a different disk drive.
```