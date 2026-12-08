## Overview

The **Garsia–Wachs Algorithm** is an efficient algorithm used in computer science to construct **optimal binary search trees** and **alphabetic Huffman codes** in **log-linear time**. It is named after Adriano Garsia and Michelle L. Wachs, who published the related paper in 1977.

## Problem Description

Given an integer $n$, and $n+1$ non-negative weights $w_{0},w_{1},\dots ,w_{n}$, construct a rooted binary tree with $n$ internal nodes each having two children, which means the binary tree has $n+1$ leaf nodes. We establish a one-to-one mapping between the input sequence of length $n+1$ and the leaf order of the binary tree. The goal is to find a tree among all possible tree structures with $n$ internal nodes that minimizes the weighted sum of external path lengths from the root to each leaf.

### Optimal Binary Search Tree

This problem can be interpreted as constructing a binary search tree from $n$ ordered keys, assuming the tree will only be used to search for values that do not exist in the tree. In this case, the $n$ keys divide the space of searched values into $n+1$ intervals, and the weight of one of these intervals can serve as the probability that a searched value falls into that interval. The weighted sum of the external path lengths governs the expected time of a search.

### Alphabetic Huffman Codes

This problem can also be used to construct Huffman codes. This is a method of uniquely encoding $n+1$ given values using variable-length sequences of binary values. In this interpretation, the code for a value is given by the sequence of left and right steps from parent to child along the path from the root to the leaf in the tree (e.g., $0$ for left and $1$ for right). Unlike standard Huffman codes, a Huffman code constructed in this way is sorted alphabetically; that is, the sorting order of these binary codes matches the input order of the values. If the weight of a value is its frequency in the encoded message, the output of the Garsia–Wachs algorithm is an alphabetically sorted Huffman code that compresses the message length to the absolute minimum.

## Algorithm

The Garsia–Wachs algorithm generally consists of three phases:

1. Construct a binary tree with values at the leaves, noting that the order might be incorrect.
2. Compute the distances from the root to each leaf in the tree.
3. Construct another binary tree with the same leaf distances, but in the correct order.

![](./images/garsia-wachs.svg)

As shown in the figure above, in the first phase of the algorithm, a binary tree is constructed by finding and merging unordered triplets of the input sequence (left side), alongside the correctly sorted binary tree output by the algorithm, where leaf heights match those of the other tree.

The first phase of the algorithm is easier to describe if two sentinel values $\infty$ (or any sufficiently large finite value) are added at the beginning and end of the input sequence. Therefore, when using the Garsia–Wachs algorithm in competitive programming solutions, for an array $\mathit{num}$ of length $n$, we generally define $\mathit{num}[0] = \mathit{num}[n+1] = \infty$.

The first phase maintains a forest of single-node trees initially created for each non-sentinel input weight. Each tree is associated with a value, and the sum of the weights of its leaves forms a tree node for each non-sentinel input weight. To maintain the sequence of these values, there is a sentinel value at each end. The initial sequence is simply the order of leaf weights as given in the input. The following steps are then repeated, each step reducing the length of the input sequence until only a single tree contains all the leaves:

- Find the first three consecutive weight values $x$, $y$, and $z$ in the sequence such that $x \leq z$. Because the sentinel value at the end of the sequence is greater than any preceding finite values, such a triplet always exists.
- Remove $x$ and $y$ from the sequence, and create a new tree node as the parent of the $x$ and $y$ nodes, with a value of $x+y$.
- Reinsert the new node to the right of the value that is immediately to the left of $x$'s original position and is greater than or equal to $x+y$, and is closest to $x$. Because of the existence of the left sentinel value, such a position always exists.

To implement this phase efficiently, the algorithm can maintain the current sequence of values in any balanced binary search tree structure. Such a structure allows us to remove $x$ and $y$ and reinsert their new parent in logarithmic time. In each step, the weights located at even indices up to the $y$ value form a decreasing sequence, and the weights located at odd indices form another decreasing sequence. Therefore, the position to reinsert $x+y$ can be found by performing two binary searches using the balanced tree on these two decreasing sequences in logarithmic time. By performing a linear sequential search starting from the $z$ value of the previous triplet, we can find the first position satisfying $x \leq z$ in a total linear time complexity.

The proof of the third phase of the Garsia–Wachs algorithm—showing that another tree with the same distances exists and that this tree provides an optimal solution to the problem—is quite significant. However, because there are multiple ways to prove it and they are overly complex, the proof is omitted here. Assuming the correctness of the third phase, the second and third phases are easily implemented in linear time. Therefore, on an input sequence of length $n$, the total time complexity of the Garsia–Wachs algorithm is $O(n\log n)$.

## Applications

The functional programming language Haskell provides a functional implementation of the Garsia–Wachs algorithm via the [garsia-wachs package](https://hackage.haskell.org/package/garsia-wachs). It is mainly used to construct optimal search tables or to balance [rope](https://hackage.haskell.org/package/rope) data structures with optimal complexity.

???+ note "Note"
    **Rope** is a tool in Haskell used to manipulate bytestrings with optional annotations based on [finger trees](../ds/finger-tree.md).

## Example Problems

???+ note "[POJ 1738 An old Stone Game](http://poj.org/problem?id=1738)"
    There is an old stone game. At the beginning of the game, a player arranges $n$ ($1 \leq n \leq 50000$) piles of stones in a row. The goal is to merge the stones into a single pile following these rules: in each step of the game, a player can merge two adjacent piles into a new pile. The score is the total number of stones in the new pile. Please calculate the minimum possible total score.
    
    ??? note "Solution"
        Stone merging is a classic problem. Generally, we can solve it using interval DP. However, when the data scale is large—such as $n$ up to $50000$ in this problem—using the Garsia–Wachs algorithm is much more efficient: First, initialize an array $\mathit{num}$ of size $n$, where $\mathit{num}[0] = \mathit{num}[n+1] = \infty$. Second, in each step, find the smallest $i$ such that $\mathit{num}[i-1] \leq \mathit{num}[i+1]$, and merge $\mathit{num}[i-1]$ and $\mathit{num}[i]$ into $\mathit{temp}$; then find the largest preceding $j$ such that $\mathit{num}[j] > \mathit{temp}$, and move $\mathit{temp}$ right after $j$. Repeat this step until only $1$ pile remains.
        Regarding the requirement that only adjacent stone piles can be merged: since $\mathit{num}[j]\geq \mathit{num}[i-1] + \mathit{num}[i]$, we can view $\mathit{num}[j+1]$ through $\mathit{num}[i-2]$ as a unified $\mathit{num}[mid]$ block, meaning they must be merged first. Therefore, the problem requirements are not violated.

???+ note "[ATCODER N-Slimes](https://atcoder.jp/contests/dp/tasks/dp_n)"
    $N$ slimes are lined up in a row. Initially, the size of the $i$-th slime from the left is $a_{i}$. Taro tries to combine all the slimes into a single larger slime. He repeatedly performs the following operation until only one slime remains:
    Choose two adjacent slimes and combine them into a new slime. The size of the new slime is $x+y$, where $x$ and $y$ are the sizes of the slimes before combination. This step incurs a cost of $x+y$. The relative positions of the slimes do not change when they are combined. Find the minimum possible total cost.

## References and Further Reading

1. [Garsia–Wachs algorithm - Wikipedia](https://en.wikipedia.org/wiki/Garsia%E2%80%93Wachs_algorithm)
2. [Data.Algorithm.GarsiaWachs - Hackage Haskell](https://hackage.haskell.org/package/garsia-wachs-1.2/docs/Data-Algorithm-GarsiaWachs.html)
3. [garsia-wachs: A Functional Implementation of the Garsia-Wachs Algorithm](https://hackage.haskell.org/package/garsia-wachs)
4. [Sentinel value - Wikipedia](https://en.wikipedia.org/wiki/Sentinel_value)
5. [A new proof of the Garsia-Wachs algorithm](https://www.sciencedirect.com/science/article/abs/pii/0196677488900090)
