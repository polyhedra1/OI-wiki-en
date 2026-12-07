## Classification

![](images/container-1.svg)

### Sequence Containers

-   **Vector** (`vector`): A sequence table that allows efficient insertion of elements at the back.
-   **Array** (`array`): **C++11**, a fixed-size sequence table, a simple wrapper around C-style arrays.
-   **Deque** (`deque`): A sequence table that allows efficient insertion of elements at both ends.
-   **List** (`list`): A linked list that can be traversed in both directions.
-   **Forward List** (`forward_list`): A linked list that can only be traversed in one direction.

### Associative Containers

-   **Set** (`set`): A container used to store **distinct** elements in an ordered manner. It is implemented as a Red-Black Tree consisting of nodes, where each node contains an element, and nodes are arranged according to a predicate that compares element values.
-   **Multiset** (`multiset`): A container used to store elements in an ordered manner. It allows duplicate elements.
-   **Map** (`map`): A collection of {key, value} pairs, arranged according to a predicate that compares the keys.
-   **Multimap** (`multimap`): A multiset of {key, value} pairs, which is a map that allows duplicate keys.

???+ note "What is a Predicate ([**Predicate**](https://en.wikipedia.org/wiki/Predicate_%28mathematical_logic%29))?"
    A predicate is a function that returns either true or false. STL containers frequently use predicates as template parameters.

### Unordered (Associative) Containers

-   **Unordered (Multi)set** (`unordered_set`/`unordered_multiset`): **C++11**, the difference from `set`/`multiset` is that elements are unordered and only the "existence of an element" matters; implemented using hashing.
-   **Unordered (Multi)map** (`unordered_map`/`unordered_multimap`): **C++11**, the difference from `map`/`multimap` is that keys are unordered and only the "mapping between keys and values" matters; implemented using hashing.

### Container Adapters

Container adapters are not actually containers. They lack certain features of containers (e.g., iterators, `clear()` functions, etc.).

> "An adapter is a mechanism that makes the behavior of one thing resemble the behavior of another." Adapters wrap containers to make them exhibit different behaviors.

-   **Stack** (`stack`): A Last-In-First-Out (LIFO) container, which is by default a wrapper around a deque (`deque`).
-   **Queue** (`queue`): A First-In-First-Out (FIFO) container, which is by default a wrapper around a deque (`deque`).
-   **Priority Queue** (`priority_queue`): A queue where the order of elements is determined by a predicate acting on the stored values; by default, it is a wrapper around a vector (`vector`).

## Common Features

### Container Declaration

All follow the form `containerName<typeName,...> name`, but the number and form of template parameters (parameters inside `<>`) vary depending on the specific container.

The fundamental reason is that the STL is the "Standard Template Library," so all containers are template classes.

### Iterators

Please refer to [Iterators](./iterator.md).

### Common Functions

`=`: Includes assignment operators and copy constructors.

`begin()`: Returns an iterator pointing to the first element.

`end()`: Returns an iterator pointing to the element following the last element. `end()` does not point to an actual element, but it is the successor of the last element.

`size()`: Returns the number of elements in the container.

`max_size()`: Returns the **theoretical** maximum number of elements the container can store. This varies depending on the container type and the type of variables stored.

`empty()`: Returns whether the container is empty.

`swap()`: Swaps two containers.

`clear()`: Clears the container.

`==`/`!=`/`<`/`>`/`<=`/`>=`: Compares the size of two containers lexicographically. (When comparing element sizes, the element type for `map` and `multimap` is `pair<const key, value>`; unordered containers do not support `<`/`>`/`<=`/`>=`.)
