# Les atomiques en C++ — Qu'est-ce qu'un std::atomic ?

Partie radioactive du C++, std::atomic a été ajouté en C++11 pour déclarer une variable atomique, c'est-à-dire une variable dont la valeur change de manière atomique : on a la garantie qu'aucun autre processus/thread ne verra d'état intermédiaire.

Comme C++11 a introduit std::thread comme moyen standard, fourni par le langage, de créer des threads, il devait aussi offrir des moyens d'obtenir un comportement bien défini lorsque plusieurs threads lisent ou écrivent le même objet. Il a donc ajouté des primitives de synchronisation comme std::mutex, ainsi que les variables atomiques avec std::atomic. C'est à ces dernières que nous nous intéressons aujourd'hui : nous verrons le concept d'atomicité et quels types de données peuvent être rendus atomiques en C++.

## Qu'est-ce qu'une opération atomique ?
Une opération atomique est une opération dont on garantit qu'elle s'exécute comme une transaction unique et indivisible.

Lorsqu'une opération atomique est exécutée sur un objet par un thread donné, aucun autre thread ne peut lire ou modifier l'objet tant qu'elle est en cours. Les autres threads ne voient donc l'objet qu'avant ou après l'opération, sans état intermédiaire.

Regardons un peu de code pour comprendre.

```cpp
#include <iostream>
#include <thread>

int main()
{
    int sum = 0;
   
    auto f = [&sum]()
    {
        for(int i = 0; i < 1000000; i++)
        {
            sum += 1;
        }
    };

    std::thread t1(f);
    std::thread t2(f);

    t1.join();
    t2.join();
   
    std::cout << sum << std::endl;

    return 0;
}
```
Dans ce code, nous incrémentons sum sur deux threads sans aucune synchronisation entre eux. On pourrait naïvement supposer que le programme affiche toujours 2000000, puisque chacun des deux threads l'incrémente 1000000 fois. En compilant et en exécutant ce code, on découvre que ce n'est pas le cas.
```txt
$ g++ --version
g++ (GCC) 11.4.0

$ g++ -dumpmachine
x86_64-pc-cygwin

$ g++ nonatomic.cpp -o app

$ ./app
1508328

$ ./app
1096773

$ ./app
1303703
```

Chaque exécution affiche un résultat différent. C'est évidemment indésirable, mais que se passe-t-il exactement ?

Quand ```sum``` est incrémentée par un thread, la valeur doit être lue en mémoire, modifiée (incrémentée), puis réécrite en mémoire. Autrement dit, c'est une opération de lecture-modification-écriture (read-modify-write).

<img src="/img/GeneralProg/Atomics/non-atomically.png" alt="non-atomically">

Sans aucune synchronisation, les deux threads peuvent lire ```sum``` en mémoire avec la valeur ```0```, l'incrémenter, puis réécrire ```1``` en mémoire. Le résultat du thread qui écrit en premier est alors écrasé par l'autre thread.

C'est ce qu'on appelle une data race (situation de concurrence sur les données), qui est un comportement indéfini. Techniquement, tout peut arriver, y compris que votre programme devienne conscient et colonise l'espèce humaine. Mais en réalité, comme le montre notre exemple, on risque de perdre le résultat de certaines incrémentations.