author: isdanni

???+ warning "Note"
    This chapter is optional reading. Please ensure you have a certain understanding of Functional Programming before reading.

## Overview

A **Finger Tree** is a **purely functional** data structure introduced by Ralf Hinze and Ross Paterson.

## Why Finger Trees?

In functional programming, lists are a very common data structure. Almost all functional languages support sequence-based operations, including adding and deleting elements at both ends (deque operations), inserting, concatenating, and deleting at arbitrary nodes, finding elements that meet certain criteria, and splitting sequences into sub-sequences. However, implementing more complex operations efficiently is very difficult in these languages. Even when corresponding implementations exist, they are usually extremely complex and hard to use in practice.

Finger trees provide a purely functional sequence data structure that supports operations such as access, addition to the front and end of a sequence in amortized constant time, and concatenation and random access in logarithmic time. In addition to favorable asymptotic runtime bounds, finger trees are also very versatile: when combined with a [monoidal tag](https://en.wikipedia.org/wiki/Monoidal_category) on elements, finger trees can be used to implement efficient random-access sequences, ordered sequences, interval trees, and priority queues.

## Basic Structure

A finger tree stores data at the "fingers" (leaves) of the tree, providing access in amortized constant time. A finger is a point from which a data structure can be accessed efficiently. In imperative languages, this is referred to as a pointer. In a finger tree, a "finger" is a structure pointing to the ends or leaf nodes of a sequence. Finger trees also store the results of applying some associative operation to their descendants in each internal node. The data stored in internal nodes can be used to provide functionality beyond standard tree-like data structures.

1. The depth of a finger tree is computed from bottom to top.
2. The first level of a finger tree, which consists of the leaf nodes, contains only values and has a depth of $0$. The second level has a depth of $1$. The third level has a depth of $2$, and so on.
3. The closer a node is to the root, the deeper the subtrees of the original tree (before it became a finger tree) that the node points to. Thus, moving down the tree goes from the leaves to the root, which is the reverse of typical tree data structures. To achieve this structure, we must ensure that the original tree has a uniform depth. When declaring node objects, we must parameterize them by the type of their child nodes. Nodes on the spine with depth $1$ and above point to trees, and through this parameterization, they can be represented by nested nodes.

### Turning a Tree into a Finger Tree

???+ note "Note"
    A **2-3 tree** is a tree-like data structure where every node with children (internal node) has either two children ($2$-node) and one data element, or three children ($3$-node) and two data elements. A 2-3 tree is a B-tree of order $3$. Nodes outside the tree (leaf nodes) have no children and contain one or two data elements.

We begin the process with a balanced 2-3 tree. For a finger tree to work properly, all leaf nodes must be at the same level. As shown in the figure below (images taken from the finger tree paper):

![](./images/finger-tree-1.svg)

A finger is "a structure that provides efficient access to nodes of a tree near a particular position." To build a finger tree, we place fingers at both the left and right ends of the tree, take the leftmost and rightmost internal nodes of the tree and pull them up so that the rest of the tree hangs between them. This gives us amortized constant-time access to the ends of the sequence.

![](./images/finger-tree-2.svg)

This new data structure is called a finger tree. A finger tree consists of several layers (blue boxes below) distributed along its spine (brown line):

![](./images/finger-tree-3.svg)

```haskell
data FingerTree a = Empty
                  | Single a
                  | Deep (Digit a) (FingerTree (Node a)) (Digit a)

data Digit a = One a | Two a a | Three a a a | Four a a a a
data Node a = Node2 a a | Node3 a a a
```

The numbers in the example are nodes with letters. Each list is partitioned by the prefix or suffix of each node on the spine. In the transformed 2-3 tree, the lists of numbers at the top level appear to have lengths of two or three, while those at lower levels have lengths of only one or two. To make certain applications of finger trees run efficiently, finger trees allow $1$ to $4$ subtrees at each level. The numbers in a finger tree can be converted into a list, such as:

```haskell
type Digit a = One a | Two a a | Three a a a | Four a a a a
```

The top layer has elements of type $a$, and the next layer has elements of type $Node\ a$. Because of the nodes between the spine and the leaves, this generally means that the $n$-th layer of the tree has elements of type $Node^n\ a$, or $2$ to $3$ trees of depth $n$. This means that a sequence of $n$ elements is represented by a tree of depth $\Theta(\log n)$. Elements at a distance $d$ from the nearest end are stored in the tree at a depth of $\Theta(\log d)$.

### Deque Operations

Finger trees can also be used to build efficient deques. Regardless of whether the structure is persistent, all operations require amortized $\Theta(1)$ time. It can be viewed as an extension of implicit deques [^okasaki1999purely]:

1. Replacing pairs with 2-3 nodes provides enough flexibility to support efficient concatenation. (To maintain constant-time deque operations, Digits must be extended to four.)
2. Annotating internal nodes with a monoid allows for efficient splitting.

```haskell
data ImplicitDeque a = Empty
                     | Single a
                     | Deep (Digit a) (ImplicitDeque (a, a)) (Digit a)

data Digit a = One a | Two a a | Three a a a
```

## Time Complexity

Finger trees provide amortized constant-time access to the "fingers" (leaves) of the tree where data is stored, and logarithmic-time concatenation and splitting based on the size of the smaller portion. They also store the results of applying some associative operation to their descendants in each internal node. The "summary" data stored in internal nodes can be used to provide functionality beyond that of a standard tree.

| Operation | Finger Tree | Annotated 2-3 Tree | List | Vector |
| --- | --- | --- | --- | --- |
| `cons`, `snoc` | $O(1)$ | $O(\log n)$ | $O(1)$ / $O(n)$ | $O(n)$ |
| `viewl`, `viewr` | $O(1)$ | $O(\log n)$ | $O(1)$ / $O(n)$ | $O(1)$ |
| `measure` / `length` | $O(1)$ | $O(1)$ | $O(n)$ | $O(1)$ |
| `append` | $O(\log \min(l_1, l_2))$ | $O(\log n)$ | $O(n)$ | $O(m+n)$ |
| `split` | $O(\log \min(n, l-n))$ | $O(\log n)$ | $O(n)$ | $O(1)$ |
| `replicate` | $O(\log n)$ | $O(\log n)$ | $O(n)$ | $O(n)$ |
| `fromList`, `toList`, `reverse` | $O(l)$ / $O(l)$ / $O(l)$ | $O(l)$ | $O(1)$ / $O(1)$ / $O(n)$ | $O(n)$ |
| `index` | $O(\log \min(n, l-n))$ | $O(\log n)$ | $O(n)$ | $O(1)$ |

## Applications

Finger trees can be used to build other trees. For example, marking internal nodes with the minimum priority of their child nodes allows the implementation of a priority queue; marking nodes with the number of leaves in their children implements indexed lists/arrays. Other applications include random-access sequences (as described below), ordered sequences, and interval trees.

Finger trees can provide average $O(1)$ push, reversal, and pop operations, along with $O(\log n)$ append and split operations. They can also be adapted for indexed or sorted sequences. Like all functional data structures, they are persistently immutable by nature; that is, older versions of the tree are always preserved.

Regarding code implementations, the finite sequence `Seq` in Haskell's core libraries is implemented using 2-3 finger trees ([Data.Sequence](https://hackage.haskell.org/package/containers-0.6.5.1/docs/Data-Sequence.html)), and OCaml's `BatFingerTree` module [implementation](https://ocaml-batteries-team.github.io/batteries-included/hdoc2/BatFingerTree.html) also uses a general finger tree data structure. Finger trees can be implemented with or without lazy evaluation, though laziness allows for simpler implementations.

## References and Further Reading

1. Ralf Hinze and Ross Paterson, "[Finger trees: a simple general-purpose data structure](http://www.staff.city.ac.uk/~ross/papers/FingerTree.html)", Journal of Functional Programming 16:2 (2006) pp 197-217.
2. [Finger Tree - Wikipedia](https://en.wikipedia.org/wiki/Finger_tree)

[^okasaki1999purely]: [Purely Functional Data Structures](https://www.cambridge.org/us/academic/subjects/computer-science/programming-languages-and-applied-logic/purely-functional-data-structures), Chris Okasaki (1999)
