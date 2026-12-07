author: Marcythm, partychicken, Xeonacid, hhc0001

## Overview

When optimizing DP, we can not only start from the transition process to accelerate transitions, but sometimes we can also start from the state definition and optimize the complexity by changing the state design.

Most of these optimizations are non-generic and difficult to apply directly to multiple problems. Therefore, the following sections start from specific example problems, hoping to provide readers with conceptual inspiration.

## Example 1

???+ note "Problem Statement"
    Given two strings $A$ and $B$ of lengths $n$ and $m$ respectively, consisting only of lowercase letters, find the Longest Common Subsequence (LCS) of $A$ and $B$. $(n\le 10^6,m\le 10^3)$

### Naive Approach

You solved it at a glance; isn't this just a template problem?

Define the state $f_{i,j}$ as the length of the Longest Common Subsequence between the prefix of $A$ of length $i$ and the prefix of $B$ of length $j$. Then we have:

$$
f_{i,j}=
\begin{cases}
\max(f_{i-1,j},f_{i,j-1}) & ,A_i \neq B_j \\
f_{i-1,j-1}+1 & ,A_i = B_j 
\end{cases}
$$

The time complexity of the above approach is $O(nm)$, which cannot pass this problem.

### Better Approach

Upon closer reflection, we discover a property: the final answer will not exceed $m$.

Thinking further, we notice that LCS satisfies a greedy property.

We change the state definition: let $f_{i,j}$ be the length of the shortest prefix of $A$ whose Longest Common Subsequence with the prefix of $B$ of length $i$ has length $j$ (i.e., swapping the answer and the first-dimensional state of the naive approach).

By precomputing the occurrence positions of the next $a, b, \cdots, z$ for each position in $A$, we can perform forward transitions in $O(1)$ time.

The complexity is $O(m^2+26n)$, which can pass this problem.

## Example 2

???+ note "Problem Statement"
    Given an unweighted directed graph with $n$ vertices, determine whether the graph contains a Hamiltonian cycle. $(2\le n\le 20)$

### Naive Approach

Seeing the constraints, we consider bitmask DP.

Let $f_{s,i}$ indicate whether vertex $i$ can be reached starting from vertex $1$ while visiting only the subset of vertices in $s$. Let $g$ be the adjacency matrix of the original graph. Then we have:

$$
f_{s, i} = \bigvee_{j\in s, j\neq i}f_{s \setminus \{i\}, j}\wedge g_{j, i} \left(i\in s\right)
$$

The time complexity is $O(n^2 \times 2^n)$. With a nice implementation it might pass, but it is not elegant.

### Better Approach

In the state design above, each DP value only represents a `bool` value, which feels somewhat wasteful.

We can consider packing $f_{s,1}, f_{s,2}, \dots, f_{s,n}$ into an `int` for each state $s$, and similarly compress the adjacency matrix. This allows transitions to be done in $O(1)$ time.

The time complexity is $O(n^2/w\times 2^n)$, which can pass this problem, where $w$ is the word size of `int`.

## Example 3

???+ note "Problem Statement"
    A conventional knapsack problem. Let $n$ be the number of items, $m$ be the knapsack capacity, $v_i$ and $w_i$ be the volume and value of the $i$-th item respectively. $1 \le n \le 10^3$, $1 \le m, v_i \le \color{red}{10^{18}}$, $1 \le \sum w_i \le 10^3$.

### Naive Approach

This is a standard knapsack problem.

Define the state $f_{i, j}$ as the maximum total value obtained by choosing from the first $i$ items with a total volume of $j$ currently packed in the knapsack.

It is easy to get $f_{i, j} = \max(f_{i - 1, j}, f_{i - 1, j - v_i} + w_i)$.

Since $v_i \le 10^{18}$, this approach cannot pass the problem.

### Better Approach

Swap the answer and the second dimension of the state. Let $f_{i, j}$ be the minimum total volume required when choosing from the first $i$ items such that **the total value of the items** in the knapsack is $j$.

Similarly, it is easy to get $f_{i, j} = \min(f_{i - 1, j}, f_{i - 1, j - w_i} + v_i)$.

Note that when the second dimension of the state changes, the transition must change accordingly.

The time complexity is $O(n \sum w_i)$, which can pass this problem.
