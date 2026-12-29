# Astuces C#

## Structures readonly pour des types de données immuables
Les structures readonly sont idéales pour créer des types de données immuables : une fois l'objet créé, il ne peut plus être modifié.
```cpp
public readonly struct Point
{
    public double X { get; }
    public double Y { get; }
    
    public Point(double x, double y) => (X, Y) = (x, y);
}
```

## Ref returns et ref locals pour optimiser les performances
Les ref returns et ref locals permettent aux méthodes de renvoyer des références vers des variables, plutôt que les valeurs elles-mêmes. Cela peut améliorer nettement les performances pour les gros objets.
```cpp
public ref int Find(int[] numbers, int target)
{
    for (int i = 0; i < numbers.Length; i++)
    {
        if (numbers[i] == target)
            return ref numbers[i];
    }
    throw new IndexOutOfRangeException("Not found");
}
```