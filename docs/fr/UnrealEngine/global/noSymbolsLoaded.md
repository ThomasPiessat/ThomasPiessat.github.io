## Aucun symbole n'a été chargé pour ce document
Allez dans la fenêtre ```Modules``` (```Debug``` > ```Windows``` > ```Modules```) pendant le débogage et vérifiez si votre module est chargé.

- Si votre module est chargé, consultez la colonne ```Symbol Status``` pour voir si les symboles ont été chargés.
    - Si les symboles ne sont pas chargés, consultez l'état des symboles pour diagnostiquer le problème. Dans le menu contextuel d'un module de la fenêtre Modules, sélectionnez Symbol Load Information... pour voir où le débogueur a cherché les symboles. Pour plus d'informations sur le chargement des symboles, voir Specify Symbol (.pdb) and Source Files.
    - Si les symboles sont chargés, le PDB ne contient pas d'informations sur vos fichiers sources. Voici quelques causes possibles :
        - Si vos fichiers sources ont été ajoutés récemment, vérifiez qu'une version à jour du module est bien chargée.
        - Il est possible de créer des PDB allégés (stripped) avec l'option /PDBSTRIPPED de l'éditeur de liens. Ces PDB ne contiennent pas d'informations sur les fichiers sources. Vérifiez que vous utilisez un PDB complet et non un PDB allégé.
        - Le fichier PDB est partiellement corrompu. Supprimez le fichier et recompilez entièrement le module pour essayer de résoudre le problème.
* Si votre module n'est pas chargé, vérifiez les points suivants pour en trouver la cause :
    - Vérifiez que vous déboguez le bon processus.
    - Vérifiez que vous déboguez le bon code. Vous pouvez voir quel type de code le débogueur est configuré pour déboguer dans la fenêtre Processes (```Debug``` > ```Windows``` > ```Processes```). Par exemple, si vous essayez de déboguer du code C#, vérifiez que votre débogueur est configuré pour le type et la version de .NET appropriés (par exemple, Managed (v4*), Managed (v2*/v3*) ou Managed (CoreCLR)).