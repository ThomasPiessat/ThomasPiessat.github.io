# Mémoire virtuelle, segments, pagination et grandes pages

## Mémoire virtuelle par segments

L'idée de la segmentation est que la mémoire d'un processus est divisée en un certain nombre de _segments_ continus. Chaque segment possède une correspondance entre l'adresse dans le processus, l'adresse virtuelle, et l'adresse en mémoire physique. Les segments peuvent avoir la taille dont le programme a besoin.

Une adresse virtuelle peut ressembler à ceci :
```sh
[ 4 bits for the segment number| 28 bits for the segment offset ]
```
Dans un tel schéma, il y a jusqu'à 2⁴ segments d'une taille maximale de 2²⁸. Autrement dit, chaque segment peut faire au plus 256M. J'ai choisi ces nombres au hasard. Dans cet article, j'utiliserai des adresses virtuelles sur 32 bits et des adresses physiques sur 64 bits, simplement pour bien les distinguer.

On peut donc se retrouver avec une image comme celle-ci :
<img src="/img/GeneralProg/virtualMemory.png" alt="Virtual Memory"> 

Comme vous pouvez le voir, j'ai compressé la mémoire physique pour montrer qu'il y en a beaucoup. Les zones vides représentent la mémoire inutilisée. Les zones colorées peuvent se déplacer n'importe où dans la mémoire physique.

Le fait est que, et c'est un euphémisme, la mémoire virtuelle segmentée n'est pas très populaire. Pourquoi ? Eh bien, pour beaucoup de raisons.

- Les segments peuvent être gros, et donc en transférer un sur le disque (swap) peut coûter extrêmement cher. Un swap de 256M !
- La taille des segments est plafonnée : si votre programme a besoin d'une allocation plus grande qu'un segment, c'est la galère. Les processeurs 8086 et 80286 sont connus pour avoir utilisé des segments de 64k, ce qui était franchement affreux.
- Les segments sont de taille variable, donc l'espace d'adressage physique se fragmente. L'OS ne peut défragmenter qu'avec des déplacements coûteux de zones mémoire potentiellement énormes.

Parlons des autres choses qui posent problème ici :

- Si un processus veut agrandir l'un de ses segments, il n'y a peut-être pas la place en mémoire physique ; là encore, l'OS doit déplacer de la mémoire.
- Si beaucoup de processus tournent, l'OS devra peut-être en arrêter ÉNORMÉMENT pour faire ce déplacement, aïe !
- De même, si un processus rend de la mémoire, il n'est pas facile de la réutiliser, car la taille rendue peut être quelconque. La mémoire physique se fragmente exactement comme avec _malloc/realloc/free_.
- Tous les autres problèmes habituels de _malloc_ sont présents : fragmentation interne et externe, etc.

À cause de ces faiblesses, dans les systèmes modernes, les segments ne servent plus que de constructions logiques, utilisées par les chargeurs et les éditeurs de liens pour regrouper des données apparentées dans le même bloc de mémoire physique, et non comme technique de traduction d'adresses. On les appelle parfois aussi des sections.

## Mémoire virtuelle par pagination
Après avoir vu les segments, j'ai découvert la pagination, qui existe essentiellement pour contourner les problèmes ci-dessus. Le schéma de correspondance virtuelle est à peu près le même qu'avant, sauf que l'adresse virtuelle est maintenant divisée en unités plus petites et de taille égale. Il y en a donc bien sûr davantage, et cela aura son importance. Un système avec pagination peut ressembler à ceci :
```sh
[ 20-bit page number | 12-bit page offset ]
```
Ici, il y a donc jusqu'à 2²⁰ pages (environ un million) de 2¹² octets chacune (4k), soit 2³² octets de mémoire adressable (c'est-à-dire 4 Go).

::: info
Remarque : dans les processeurs modernes, les véritables entrées de la table des pages sont bien plus compliquées que cette simplification.
::: 

Ce type de choix est aujourd'hui la façon standard de procéder. Alors, pourquoi est-ce mieux ?

- Le système d'exploitation ne propose qu'une seule taille d'allocation, la taille d'une page (4k ici) : jamais de fragmentation.
- Pour sa virtualisation, l'OS peut transférer vers et depuis le disque une unité bien plus petite (4k), ce qui représente une quantité d'E/S beaucoup plus raisonnable. Notez que dans un tel système, on parle généralement de pagination plutôt que de swapping, et que le stockage associé est souvent appelé fichier d'échange (page file) pour la même raison.
- L'OS n'a jamais à déplacer la mémoire physique.
- La gestion du stockage associé est plus simple. Il grandit aussi par blocs de 4k : l'OS peut l'agrandir selon les besoins par multiples de 4k, et n'importe quelle section de 4k du fichier peut être utilisée par n'importe quelle page.
- Les autres parties du système d'exploitation qui cherchent à utiliser de la mémoire, comme le cache disque, peuvent raisonnablement en obtenir et en libérer sans trop perturber les allocations habituelles.
- Remarque : je n'ai pas fait de schéma pour cette configuration, car n'importe quelle page peut littéralement se trouver n'importe où en mémoire physique. Vous pouvez donc dessiner les flèches que vous voulez. Je n'en voyais pas l'intérêt.

Tout cela a cependant un prix. Les segments étaient gros, il n'y en avait donc que peu à gérer. Les pages sont petites en comparaison, il y en a donc plus. Beaucoup plus. Dans cet exemple, jusqu'à un million de pages. Ces pages peuvent être stockées n'importe où en mémoire physique, et l'OS peut donc avoir besoin d'un million d'entrées pour associer chaque page à son adresse physique.

Chacune de ces entrées ressemble à ceci :
```sh
[ 52-bit base address | 12-bits assumed to be zero, unstored]
```
Et, bien sûr, cela fait jusqu'à un million d'entrées pour chaque processus ! Impossible de stocker autant d'informations dans les registres d'une MMU. Le processeur doit utiliser une partie de sa mémoire principale pour cela. Ce stockage est souvent appelé la table des pages (Page Table).

Les tables des pages modernes sont des bêtes compliquées, car on veut qu'elles soient denses, tout en autorisant beaucoup de trous dans les adresses mappées. Je n'entrerai pas dans les détails ici ; disons simplement qu'un système à plusieurs niveaux, avec des groupes de pages, permet d'obtenir l'adresse de base finale.

Dans un système de 1 To (2⁴⁰ octets), il me faudrait 2²⁸ entrées de table des pages (environ 256 millions) pour mapper toute la mémoire. Si chaque entrée fait 8 octets, cela donne 2³¹ octets, soit 2 Go. Et cela ne mappe les pages qu'une seule fois !

Dans un système en fonctionnement, l'OS peut avoir besoin de plus d'entrées que cela, car plusieurs processus mappent les pages de différentes manières. Même le fait qu'une page mémoire ait été transférée sur le disque doit être représenté. Et bien sûr, le cache disque a lui aussi besoin de mappings…

Cela fait beaucoup de mappings.

Avec les mappings de pages en mémoire ordinaire, on est mal parti. Aucun système raisonnable ne pourrait exister s'il fallait effectuer de nombreuses lectures en mémoire ordinaire pour traduire une adresse, avant de pouvoir faire une seule vraie lecture ou écriture dans cette même mémoire.

## Le Translation Lookaside Buffer
Le Translation Lookaside Buffer (TLB) est un autre cache à l'intérieur du processeur. Comme le cache mémoire classique, le TLB est souvent séparé en un cache pour les instructions (le code), l'ITLB, et un autre pour les données, le DTLB. Ce n'est pas obligatoire, mais c'est assez courant. Et comme pour le cache mémoire classique, avoir beaucoup de défauts de TLB (TLB misses) est pénible.

Le TLB contient l'adresse physique d'un ensemble de pages récemment mappées. Si votre code utilise plusieurs fois la même page (cas courant), ou d'autres pages récemment utilisées, le processeur n'a pas besoin de consulter à nouveau la table des pages. S'il doit le faire… eh bien, la table des pages est elle-même en mémoire et peut aussi être en cache, donc il l'obtiendra peut-être rapidement. Ou peut-être pas. En cas de défaut de TLB, il faudra peut-être payer plusieurs lectures. Chaque lecture peut prendre environ 50 ns, donc un mauvais défaut de TLB peut coûter… 150 ns ? En supposant qu'il n'y ait pas de pagination ?

C'est mauvais.

Un processeur moderne peut exécuter (en gros) 1000 instructions dans ce laps de temps. Donc oui, vraiment mauvais.

Qu'est-ce qui peut provoquer beaucoup de défauts de TLB ?

- Votre processus utilise beaucoup de mémoire (données ou code) et a donc besoin de beaucoup d'entrées de table des pages, plus que le TLB ne peut en contenir.
- Votre processus utilise la mémoire de manière aléatoire plutôt qu'ordonnée (autrement dit, vos accès ont une mauvaise localité).
- D'autres processus du même système font ce qui précède et gâchent tout pour les autres (c'est à cause des mauvais élèves qu'on ne peut pas avoir de belles choses).

Notez qu'un TLB peut faire 1 ou 2 kilo-octets, de quoi contenir environ 256 entrées. Ce n'est pas beaucoup.

## Les pages de 2M dans divers systèmes
Revenons à la discussion du début, lorsque nous parlions de la mémoire virtuelle par segments. Beaucoup de ces problèmes commencent à s'appliquer de nouveau :

- Des segments de 2M coûtent plus cher à transférer sur le disque.
- Un processus qui crée beaucoup de pages de 2M peut pénaliser la mémoire des autres processus ; une autorisation supplémentaire devrait donc probablement être exigée.
- La mémoire physique se fragmente, et allouer 2M de mémoire contiguë pour une page de 2M peut être difficile. Vous risquez de ne pas obtenir la mémoire rapidement au moment voulu (en supposant des tailles de pages hybrides).
- Pour travailler systématiquement avec des pages de 2M, il peut falloir déplacer d'autres pages, ce qui impose des coûts de swap à d'autres processus que celui qui pagine (là encore, en supposant des tailles de pages hybrides).
- On peut obtenir une bonne partie des avantages des pages de 2M en regroupant automatiquement les entrées de la table des pages lorsque des pages consécutives sont trouvées, ce qui augmente l'efficacité du TLB.
- Un grand avantage des pages plus grandes est la réduction des défauts de page (page faults) à la première utilisation, mais un OS pourrait charger automatiquement une entrée regroupée lors d'une grosse allocation et précharger sans défaut (peut-être avec une indication), même sans garantie que la mémoire sous-jacente reste une page de 2M. Personnellement, cette solution me plaît bien.
- Un système avec seulement quelques tailles de pages est loin d'être aussi problématique que des segments de taille quelconque, mais on voit que les mêmes considérations commencent à apparaître. Des pages plus grandes et uniformes (par ex. toutes de 2M) ont leurs propres contraintes, dont je parlerai probablement dans un autre article.

## Résumé et conclusion
Il semble que les différents systèmes d'exploitation en soient à des stades d'évolution différents sur ce sujet. Mais une chose m'est apparue clairement dans la discussion sur Twitter : allouer un gros bloc de mémoire devient de plus en plus normal, et la gestion ordinaire des pages laisse aujourd'hui beaucoup de performances inexploitées. Tout le monde peut convenir que des allocations plus rapides par le système d'exploitation sont une bonne chose, et que moins d'entrées dans le TLB profite à tous. Il me semble aussi que c'est encore plus difficile à faire pour le code que pour les données. La localité du code est un problème difficile depuis l'époque où l'on ne pouvait qu'ajuster les segments dans son gestionnaire d'overlays.