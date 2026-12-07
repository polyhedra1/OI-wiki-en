???+ note "Tip"
    This article is currently under editing and discussion. You are welcome to contribute further learning routes or share your thoughts in the comment section!

This article introduces the learning route for competitive programming.

This learning route serves both as a guide for beginners learning competitive programming knowledge and as a review checklist.

## 1 C++ Language Basics

Start by learning C++ syntax, step by step.

### 1.1 Hello, World!

Begin your competitive programming journey with a `Hello, World!`!

At the same time, get a general idea of what the basic framework of a C++ source program looks like.

-   [Hello, World!](../lang/helloworld.md)
-   [C++ Language Basics](../lang/basic.md)

### 1.2 Variables and Operations

The original purpose of computers was to compute. Therefore, let's first learn how to perform some simple arithmetic tasks.

-   [Variables](../lang/var.md)
-   [Operations](../lang/op.md)

### 1.3 Control Flow

#### 1.3.1 Branching Structures

Sometimes it is necessary to execute different statements based on different conditions, which requires branching statements.

-   [Branching](../lang/branch.md)

Branching statements include the following:

-   `if` statement
-   `if-else` statement
-   `if-else if-else` statement
-   `switch` statement

#### 1.3.2 Looping Structures

To repeatedly execute several statements multiple times, you need to use looping statements.

-   [Loops](../lang/loop.md)

Looping statements include the following:

-   `for` statement
-   `while` statement
-   `do-while` statement

### 1.4 Arrays and Structures

Arrays are used to store a large amount of data of the same type, while structures can bundle several variables together.

-   [Arrays](../lang/array.md)
-   [Structures](../lang/struct.md)

### 1.5 Functions and Recursion

Use functions to modularize programs and reduce implementation costs.

Recursion is a hurdle for beginners. "Calling itself" doesn't sound easy to understand at first, but if you look closely at its core, you will find that "calling itself" is essentially no different from "calling others".

-   [Functions](../lang/func.md)
-   [Recursion & Divide and Conquer](../basic/divide-and-conquer.md)

## 2 CSP-J Introductory Level

### 2.1 Enumeration and Simulation

From now on, you are already able to use the C++ language to complete some simple tasks, but this is far from enough.

To solve some simple problems correctly, you need to learn how to implement code by enumerating or simulating the logic in your mind. This may not seem very efficient, but sometimes it is very useful.

-   [Enumeration](../basic/enumerate.md)
-   [Simulation](../basic/simulate.md)

### 2.2 Recursion and Divide and Conquer

Recursion refers to the method where a function continuously calls itself in its definition; whereas divide and conquer is the operation of continuously breaking down a problem into several subproblems, solving them, and then combining the results.

-   [Recursion & Divide and Conquer](../basic/divide-and-conquer.md)

### 2.3 Strings

When solving informatics problems, one data type you will frequently encounter is strings. You need to learn some STL functions used to manipulate strings. Of course, simulation is also a good way to solve string problems.

-   [String Basics](../string/basic.md)
-   [STL Functions](../string/lib-func.md)

### 2.4 Sorting

When you are given a set of data, how to turn them from unordered to ordered is also a very important problem. When you have no idea, consider sorting the array. This is also the foundation of many subsequent algorithms.

There are quite a few sorting methods, but once understood, remembering them is not difficult.

-   [Introduction to Sorting](../basic/sort-intro.md)
-   [Selection Sort](../basic/selection-sort.md)
-   [Bubble Sort](../basic/bubble-sort.md)
-   [Insertion Sort](../basic/insertion-sort.md)
-   [Counting Sort](../basic/counting-sort.md)
-   [Radix Sort](../basic/radix-sort.md)
-   [Quick Sort](../basic/quick-sort.md)
-   [Merge Sort](../basic/merge-sort.md)
-   [Heap Sort](../basic/heap-sort.md)
-   [Bucket Sort](../basic/bucket-sort.md)
-   [Sorting-related STL](../basic/stl-sort.md)

In the NOI syllabus, the introductory level only requires learning selection, bubble, and insertion sorts (a total of three sorting algorithms), but the difficulty of the rest is not high, and they may appear in the preliminary contest, so they are listed together.

### 2.5 Binary Search and Binary Lifting

Binary search essentially applies the idea of divide and conquer to continuously narrow down the search range until the answer is found. However, note that this search method must be applied to ordered data structures.

-   [Binary Search](../basic/binary.md)

Binary lifting is different; it continuously doubles to transform linear-range processing into logarithmic complexity, greatly optimizing the time complexity. (This topic requires a bit of mathematical foundation, and skipping it temporarily is not a big problem.)

-   [Binary Lifting](../basic/binary-lifting.md)

### 2.6 Search

In the introductory division, search problems often appear in maze-like problems, generally involving map-like data; in addition, search is also very commonly used to efficiently enumerate the construction of valid solutions, and can also be used for partial scoring.

#### 2.6.1 Depth-First Search (DFS)

Depth-First Search refers to an algorithm that uses recursive functions to conveniently implement brute-force enumeration. It has some similarities with the DFS algorithm in graph theory, but is not entirely the same.

-   [DFS (Search)](../search/dfs.md)

#### 2.6.2 Breadth-First Search (BFS)

Designing each state as a node in a graph allows for a carpet-style search.

-   [BFS (Search)](../search/bfs.md)

#### 2.6.3 Search Optimization

Many problems can be solved using DFS, but the complexity of this algorithm is obviously too high to pass. Therefore, some optimizations are needed to make it run faster. Such optimizations that prune away impossible attempts are called "pruning". BFS-related optimizations are more flexible, but the basic idea is the same.

-   [DFS Pruning Optimization](../search/opt.md)

### 2.7 Introduction to Data Structures

#### 2.7.1 Linear Data Structures

Arrays, linked lists, queues, and stacks are all linear structures. Clever use of these structures can make many convenient things possible.

-   [Stack](../ds/stack.md)
-   [Queue](../ds/queue.md)
-   [Linked List](../ds/linked-list.md)

#### 2.7.2 Complex Data Structures

-   [Trees and Binary Trees](../graph/tree-basic.md)
-   [Graph Concepts](../graph/concept.md)
-   [Graph Storage](../graph/save.md)

### 2.8 Introduction to Dynamic Programming

Dynamic Programming (DP) is a method for solving complex problems by breaking the original problem down into relatively simple subproblems.

Since dynamic programming is not a specific algorithm, but rather a method for solving specific problems, it appears in various data structures, and the types of problems associated with it are even more complex and diverse.

-   [Introduction to Dynamic Programming](../dp/index.md)

#### 2.8.1 Knapsack Problems

That is, given a knapsack with limited capacity, choose to put in several items with certain capacities and values, and solve how to place them to maximize the total value. This is the first hurdle that stops many OIers. From here on, algorithms start to become somewhat difficult to understand.

-   [Knapsack DP](../dp/knapsack/basic.md)

#### 2.8.2 Linear Dynamic Programming

One of the hardest parts of dynamic programming is designing states, which requires relevant construction techniques. Once you have written down the states and the state transition equations, completing a dynamic programming problem is not difficult.

-   [Construction](../basic/construction.md)
-   [Dynamic Programming Basics](../dp/basic.md)

Memoized search is a search implementation method that records the information of already traversed states to avoid repeatedly traversing the same state. Some problems can also use memoized search to lower the thinking difficulty.

Because memoized search ensures that each state is visited only once, it is also a common implementation of dynamic programming.

-   [Memoized Search](../dp/memo.md)

#### 2.8.3 Complex Dynamic Programming

Interval dynamic programming is an extension of linear dynamic programming. When dividing problems in stages, it heavily depends on the order of elements appearing within a stage and which elements from the preceding stages they are merged from.

-   [Interval DP](../dp/interval.md)

### 2.9 Mathematics

#### 2.9.1 High-Precision Algorithms

What should you do even when `long long` (or `int64`) is not enough? Use high-precision algorithms. Essentially, they simulate the four basic arithmetic operations.

-   [High-Precision Calculation](../math/bignum.md)

#### 2.9.2 Numeral Systems

In computers, besides binary, octal and hexadecimal are also commonly used. Sometimes learning to use the right numeral system is also of great help in solving problems.

-   [Numeral Systems](../math/numeral-sys/base.md)

#### 2.9.3 Bitwise Operations

Bitwise operations are operations performed based on the binary representation of integers. Because computers internally store data in binary, bitwise operations are quite fast.

There are 6 basic bitwise operations: bitwise AND, bitwise OR, bitwise XOR, bitwise NOT, left shift, and right shift.

-   [Bitwise Operations](../math/bit.md)

#### 2.9.4 Number Theory

-   [Number Theory Basics](../math/number-theory/basic.md)
-   [Primes](../math/number-theory/prime.md)
-   [Sieve Methods](../math/number-theory/sieve.md)
-   [Greatest Common Divisor](../math/number-theory/gcd.md)
-   [Euler's Totient Function](../math/number-theory/euler-totient.md)
-   [Prime Factorization](../math/number-theory/pollard-rho.md)

#### 2.9.5 Combinatorics

-   [Permutations and Combinations](../math/combinatorics/combination.md)
-   [Pigeonhole Principle](../math/combinatorics/drawer-principle.md)
-   [Inclusion-Exclusion Principle](../math/combinatorics/inclusion-exclusion-principle.md)

***

At this point, you have learned all the algorithms within the scope of the introductory division. However, to truly master them, you need to continue practicing enough problems to consolidate the knowledge points you have learned.
