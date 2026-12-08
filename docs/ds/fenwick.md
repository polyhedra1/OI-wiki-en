author: HeRaNO, Zhoier, Ir1d, Xeonacid, wangdehu, ouuan, ranwen, ananbaobeichicun, Ycrpro, dbxxx-oi, HowieHz, y-kx-b

## Introduction

A Fenwick Tree (Binary Indexed Tree) is a data structure that supports **point updates** and **range queries** with a small code footprint.

??? note "What are "point updates" and "range queries"?"
    Suppose you have the following problem:
    
    Given an array $a$, you need to perform the following two operations:
    
    - Given $x, y$, increment $a[x]$ by $y$.
    - Given $l, r$, calculate the sum of $a[l \ldots r]$.
    
    The first operation is a "point update," and the second is a "range query."
    
    Similarly, there are "range updates" and "point queries." Examples include:
    
    - Range update: Given $l, r, x$, increment every element in $a[l \ldots r]$ by $x$.
    - Point query: Given $x$, find the value of $a[x]$.
    
    Note that range problems are generally strictly harder than point problems, because an operation on a single point is equivalent to an operation on a range of length 1.

The information and operations maintained by a standard Fenwick Tree must satisfy the **associative property** and be **invertible** (i.e., support difference operations), such as addition (sum), multiplication (product), or XOR.

- Associative property: $(x \circ y) \circ z = x \circ (y \circ z)$, where $\circ$ is a binary operator.
- Invertible: The operation has an inverse, meaning if $x \circ y$ and $x$ are known, $y$ can be determined.

Note that:

- For multiplication modulo $m$, the operation is invertible if every number has a modular multiplicative inverse (which is guaranteed if the modulus is a prime).
- Operations like $\gcd$ and $\max$ are not invertible, so they cannot be handled by a standard Fenwick Tree. However:
 - Two Fenwick Trees can be used to handle range maximum queries; see [Efficient Range Minimum Queries using Binary Indexed Trees](http://history.ioinformatics.org/oi/files/volume9.pdf#page=41).
 - This page will also introduce an extended Fenwick Tree that supports non-invertible information queries with $\Theta(\log^2 n)$ time complexity.

In fact, the problems solvable by a Fenwick Tree are a subset of those solvable by a Segment Tree: anything a Fenwick Tree can do, a Segment Tree can also do; the converse is not necessarily true. However, Fenwick Tree code is much shorter than Segment Tree code, and it has a smaller constant factor in time complexity, making it well worth learning.

Sometimes, with the help of difference arrays and auxiliary arrays, Fenwick Trees can also solve more advanced problems like **range addition with point queries** and **range addition with range sum queries**.

## Fenwick Tree

### Initial Intuition

Let's start with an example: How do we find the prefix sum $a[1 \ldots 7]$?

One way is: $a_1 + a_2 + a_3 + a_4 + a_5 + a_6 + a_7$, which requires summing 7 numbers.

But what if we know three values $A, B, C$, where $A$ is the sum of $a[1 \ldots 4]$, $B$ is the sum of $a[5 \ldots 6]$, and $C$ is the sum of $a[7 \ldots 7]$ (which is just $a[7]$)? You would answer: $A + B + C$, which only requires summing 3 numbers.

This is why a Fenwick Tree can quickly calculate information: we can always decompose a prefix $[1, n]$ into **no more than $\boldsymbol{\log n}$ intervals**, such that the information for these $\log n$ intervals is **already known**.

Thus, we only need to combine the information from these $\log n$ intervals to get the answer. Compared to merging $n$ pieces of information directly, the efficiency is greatly improved.

It is easy to see that the information must satisfy the associative property; otherwise, it could not be merged in this way.

The following diagram illustrates the working principle of a Fenwick Tree:

![](./images/fenwick.svg)

The eight squares at the bottom represent the original data array $a$. The uneven squares above (which represent the same array $a$) represent the "parent" array—the $c$ array.

The $c$ array stores the sum of specific intervals of the original array $a$. The information for these intervals is known, and the goal is to decompose the prefix query into these small intervals.

For example, from the diagram:

- $c_2$ covers $a[1 \ldots 2]$;
- $c_4$ covers $a[1 \ldots 4]$;
- $c_6$ covers $a[5 \ldots 6]$;
- $c_8$ covers $a[1 \ldots 8]$;
- The remaining $c[x]$ cover only $a[x]$ itself (which can be viewed as an interval $a[x \ldots x]$ of length 1).

It is easy to see that $c[x]$ always stores the total information for an interval whose right boundary is $x$. Let's ignore the left boundary for a moment and focus on how the Fenwick Tree performs queries.

Example: Calculate the sum of $a[1 \ldots 7]$.

Process: Start from $c_7$ and jump backwards. $c_7$ covers only $a_7$. Then find $c_6$, which covers $a[5 \ldots 6]$. Then jump to $c_4$, which covers $a[1 \ldots 4]$. Then attempt to jump to $c_0$, but $c_0$ does not exist, so we stop.

The $c$ values we found are $c_7, c_6, c_4$. These are exactly the three small intervals that decompose $a[1 \ldots 7]$, and the answer is $c_7 + c_6 + c_4$.

Example: Calculate the sum of $a[4 \ldots 7]$.

We still jump from $c_7$ to $c_6$ and then to $c_4$. At this point, we find that it covers the sum of $a[1 \ldots 4]$, but we don't want the $a[1 \ldots 3]$ part. What do we do? It's simple: just subtract the sum of $a[1 \ldots 3]$.

So, we can convert the query for the sum of $a[4 \ldots 7]$ into the sum of $a[1 \ldots 7]$ minus the sum of $a[1 \ldots 3]$.

![](images/fenwick-query.svg)

### Covered Intervals

The question is: how far to the left does the interval covered by $c[x] (x \ge 1)$ extend? In other words, what is the length of the interval?

In a Fenwick Tree, the length of the interval covered by $c[x]$ is defined as $2^k$, where:

- If the lowest bit is the 0-th bit, then $k$ is exactly the position of the lowest `1` bit in the binary representation of $x$.
- $2^k$ (the length of the interval covered by $c[x]$) is exactly the number formed by the lowest `1` bit and all trailing `0`s in the binary representation of $x$.

For example, which interval does $c_{88}$ cover?

Since $88_{(10)}=01011000_{(2)}$, the binary number formed by the lowest `1` and the following `0`s is `1000`, which is $8$. Therefore, $c_{88}$ covers 8 elements of array $a$.

Thus, $c_{88}$ represents the interval information for $a[81 \ldots 88]$.

We denote the number formed by the lowest `1` bit of $x$ and all trailing `0`s as $\operatorname{lowbit}(x)$. Then the interval covered by $c[x]$ is $[x-\operatorname{lowbit}(x)+1, x]$.

???+ warning "Note"
    $\operatorname{lowbit}$ does not refer to the position $k$ of the lowest `1` bit, but to the value $2^k$ formed by that `1` and all subsequent `0`s.

How to calculate `lowbit`? Based on bitwise operations, we get `lowbit(x) = x & -x`.

??? note "The principle of lowbit"
    Invert all bits of `x` and add 1 to get the two's complement binary encoding of `-x`. For example, the binary encoding of $6$ is `110`. Inverting it gives `001`, and adding 1 gives `010`.
    
    Suppose the original binary encoding of `x` is `(...)10...00`. Inverting it gives `[...]01...11`, and adding 1 gives `[...]10...00`, which is the binary encoding of `-x`. Here, the first `1` in the binary representation of `x` is the lowest `1` bit.
    
    Each bit in the ellipses `(...)` and `[...]` are opposites, so `x & -x = (...)10...00 & [...]10...00 = 10...00`. The result is `lowbit`.

???+ note "Implementation"
    === "C++"
        ```cpp
        int lowbit(int x) {
          // The number formed by the lowest set bit of x and all trailing zeros.
          // lowbit(0b01011000) == 0b00001000
          //          ~~~~^~~~
          // lowbit(0b01110010) == 0b00000010
          //          ~~~~~~^~
          return x & -x;
        }
        ```
    
    === "Python"
        ```python
        def lowbit(x):
            """
            The value formed by the lowest set bit (1) and all trailing 0s in the binary representation of x.
            lowbit(0b01011000) == 0b00001000
                    ~~~~~^~~
            lowbit(0b01110010) == 0b00000010
                    ~~~~~~~^~
            """
            return x & -x
        ```

### Range Query

Next, let's look at the implementation of Fenwick Tree operations, starting with range queries.

Recalling the process of querying $a[4 \ldots 7]$, we converted it into two sub-processes: querying the sum of $a[1 \ldots 7]$ and the sum of $a[1 \ldots 3]$, then taking the difference.

In fact, any range query can be handled this way: the sum of $a[l \ldots r]$ is the sum of $a[1 \ldots r]$ minus the sum of $a[1 \ldots l - 1]$. This converts a range problem into a prefix problem, which is easier to handle.

Converting range queries for $l \ldots r$ into prefix queries for $1 \ldots r$ and $1 \ldots l - 1$ and then taking the difference is a very common technique in competitive programming.

How do we perform prefix queries? Recall the process of querying $a[1 \ldots 7]$:

> Start from $c_7$ and jump backwards. $c_7$ covers only $a_7$. Then find $c_6$, which covers $a[5 \ldots 6]$. Then jump to $c_4$, which covers $a[1 \ldots 4]$. Then attempt to jump to $c_0$, but $c_0$ does not exist, so we stop.
>
> The $c$ values we found are $c_7, c_6, c_4$. These are exactly the three small intervals that decompose $a[1 \ldots 7]$. Merging them gives the answer $c_7 + c_6 + c_4$.

Observing the process above, each jump must land on the element immediately to the left of the current interval's left endpoint to serve as the right endpoint of the next interval, ensuring the prefix is decomposed without overlap or gaps. For example, if $c_6$ covers $a[5 \ldots 6]$, the next jump is to $5 - 1 = 4$, accessing $c_4$.

We can write the process for querying $a[1 \ldots x]$ as follows:

- Start from $c[x]$ and jump backwards. $c[x]$ covers $a[x-\operatorname{lowbit}(x)+1 \ldots x]$.
- Set $x \gets x - \operatorname{lowbit}(x)$. If $x = 0$, we have reached the end and terminate the loop; otherwise, return to the first step.
- Merge the $c$ values encountered.

In implementation, we don't necessarily need to find all $c$ values first and then merge them; we can merge them as we jump.

For example, if we are maintaining a sum, we can initialize `ans = 0`, and every time we jump to a $c[x]$, we perform `ans \gets ans + c[x]`. The final `ans` will be the result of merging all values.

???+ note "Implementation"
    === "C++"
        ```cpp
        int getsum(int x) {  // Sum of a[1]..a[x]
          int ans = 0;
          while (x > 0) {
            ans = ans + c[x];
            x = x - lowbit(x);
          }
          return ans;
        }
        ```
    
    === "Python"
        ```python
        def getsum(x):  # Sum of a[1]..a[x]
            ans = 0
            while x > 0:
                ans = ans + c[x]
                x = x - lowbit(x)
            return ans
        ```

### Properties of the Fenwick Tree and Its Tree Structure

Before explaining point updates, we will first discuss some fundamental properties of the Fenwick Tree (Binary Indexed Tree) and the origin of its tree structure, which will help in better understanding point updates.

We adopt the following conventions:

- $l(x) = x - \operatorname{lowbit}(x) + 1$. That is, $l(x)$ is the left endpoint of the range covered by $c[x]$.
- For any positive integer $x$, it can always be represented as $s \times 2^{k + 1} + 2^k$, where $\operatorname{lowbit}(x) = 2^k$.
- In the following, "$c[x]$ and $c[y]$ are disjoint" means the ranges covered by $c[x]$ and $c[y]$ do not intersect, i.e., $[l(x), x]$ and $[l(y), y]$ are disjoint. Similar interpretations apply to phrases like "$c[x]$ is contained in $c[y]$".

**Property 1: For $x \le y$, either $c[x]$ and $c[y]$ are disjoint, or $c[x]$ is contained in $c[y]$.**

??? note "Proof"
    Proof: Suppose $c[x]$ and $c[y]$ intersect, i.e., $[l(x), x]$ and $[l(y), y]$ intersect. Then it must be that $l(y) \le x \le y$.
    
    Represent $y$ as $s \times 2^{k + 1} + 2^k$, then $l(y) = s \times 2^{k + 1} + 1$. Thus, $x$ can be represented as $s \times 2^{k + 1} + b$, where $1 \le b \le 2^k$.
    
    It is easy to see that $\operatorname{lowbit}(x) = \operatorname{lowbit}(b)$. Also, since $b - \operatorname{lowbit}(b) \ge 0$,
    
    we have $l(x) = x - \operatorname{lowbit}(x) + 1 = s \times 2^{k + 1} + b - \operatorname{lowbit}(b) + 1 \ge s \times 2^{k + 1} + 1 = l(y)$, which means $l(y) \le l(x) \le x \le y$.
    
    Therefore, if $c[x]$ and $c[y]$ intersect, the range covered by $c[x]$ must be completely contained within $c[y]$.

**Property 2: $c[x]$ is strictly contained in $c[x + \operatorname{lowbit}(x)]$.**

??? note "Proof"
    Proof: Let $y = x + \operatorname{lowbit}(x)$, $x = s \times 2^{k + 1} + 2^k$, then $y = (s + 1) \times 2^{k + 1}$, and $l(x) = s \times 2^{k + 1} + 1$.
    
    It is easy to see that $\operatorname{lowbit}(y) \ge 2^{k + 1}$, so $l(y) = (s + 1) \times 2^{k + 1} - \operatorname{lowbit}(y) + 1 \le s \times 2^{k + 1} + 1 = l(x)$, which means $l(y) \le l(x) \le x < y$.
    
    Therefore, $c[x]$ is strictly contained in $c[x + \operatorname{lowbit}(x)]$.

**Property 3: For any $x < y < x + \operatorname{lowbit}(x)$, $c[x]$ and $c[y]$ are disjoint.**

??? note "Proof"
    Proof: Let $x = s \times 2^{k + 1} + 2^k$, then $y = x + b = s \times 2^{k + 1} + 2^k + b$, where $1 \le b < 2^k$.
    
    It is easy to see that $\operatorname{lowbit}(y) = \operatorname{lowbit}(b)$. Also, since $b - \operatorname{lowbit}(b) \ge 0$,
    
    we have $l(y) = y - \operatorname{lowbit}(y) + 1 = x + b - \operatorname{lowbit}(b) + 1 > x$, which means $l(x) \le x < l(y) \le y$.
    
    Therefore, $c[x]$ and $c[y]$ are disjoint.

With these three properties as a foundation, let us look at the tree structure of the Fenwick Tree (please ignore the edges from $a$ to $c$).

![](./images/fenwick.svg)

In fact, the tree structure of the Fenwick Tree is a graph where an edge exists from $x$ to $x + \operatorname{lowbit}(x)$, where $x + \operatorname{lowbit}(x)$ is the parent of $x$.

Note that when considering the tree structure of the Fenwick Tree, we do not consider the impact of the tree's size; we treat it as an infinite tree for ease of analysis. In actual implementation, we only use $c[x]$ for $x \le n$, where $n$ is the length of the original array.

This tree naturally satisfies many elegant properties, some of which are listed below (let $fa[u]$ denote the direct parent of $u$):

- $u < fa[u]$.
- $u$ is greater than any of its descendants and smaller than any of its ancestors.
- The $\operatorname{lowbit}$ of node $u$ is strictly smaller than the $\operatorname{lowbit}$ of $fa[u]$.

??? note "Proof"
    Let $y = x + \operatorname{lowbit}(x)$, $x = s \times 2^{k + 1} + 2^k$, then $y = (s + 1) \times 2^{k + 1}$. It is easy to see that $\operatorname{lowbit}(y) \ge 2^{k + 1} > \operatorname{lowbit}(x)$. Q.E.D.

- The height of node $x$ is $\log_2\operatorname{lowbit}(x)$, which is the position of the lowest `1` bit in the binary representation of $x$.

??? note "Definition of Height"
    The height $h(x)$ of node $x$ satisfies: if $x \bmod 2 = 1$, then $h(x) = 0$; otherwise, $h(x) = \max(h(y)) + 1$, where $y$ represents all children of $x$ (at this point, $x$ has at least one child $x - 1$).
    
    In other words, the height of a node is exactly one greater than its tallest child. If a node has no children, its height is $0$.
    
    The concept of height is introduced here to make the explanation of complexity more convenient later.

- $c[u]$ is strictly contained in $c[fa[u]]$ (Property 2).
- $c[u]$ is strictly contained in $c[v]$, where $v$ is any ancestor of $u$ (by induction on the previous property).
- $c[u]$ strictly contains $c[v]$, where $v$ is any descendant of $u$ (the inverse of the property above).
- For any $v' > u$, if $v'$ is not an ancestor of $u$, then $c[u]$ and $c[v']$ are disjoint.

??? note "Proof"
    Among $u$ and its ancestors, there must exist a node $v$ such that $v < v' < fa[v]$. According to Property 3, $c[v']$ is disjoint from $c[v]$. Since $c[v]$ contains $c[u]$, $c[v']$ is disjoint from $c[u]$.

- For any $v < u$, if $v$ is not in the subtree of $u$, then $c[u]$ and $c[v]$ are disjoint (the inverse of the property above).
- For any $v > u$, $c[u]$ is strictly contained in $c[v]$ if and only if $v$ is an ancestor of $u$ (a summary of the properties above). This is the core principle of point updates in a Fenwick Tree.
- Let $u = s \times 2^{k + 1} + 2^k$. The number of its children is $k = \log_2\operatorname{lowbit}(u)$, and their indices are $u - 2^t$ ($0 \le t < k$).
 - Example: Suppose $k = 3$, the binary index of $u$ is `...1000`. Then $u$ has three children with binary indices `...0111`, `...0110`, and `...0100`.

??? note "Proof"
    Subtracting $2^t$ from a number $x$ flips the $t$-th bit of $x$ while keeping lower bits unchanged.
    
    Consider a child $v$ of $u$. We have $v + \operatorname{lowbit}(v) = u$, which means $v = u - 2^t$ and $\operatorname{lowbit}(v) = 2^t$. Let $u = s \times 2^{k + 1} + 2^k$.
    
    **Consider $0 \le t < k$**: The $t$-th bit and all bits to the right of $u$ are $0$. Thus, for $v = u - 2^t$, the $t$-th bit becomes $1$, and bits to the right remain $0$, **satisfying** $\operatorname{lowbit}(v) = 2^t$.
    
    **Consider $t = k$**: Then $v = u - 2^k$. The $k$-th bit of $v$ becomes $0$, **not satisfying** $\operatorname{lowbit}(v) = 2^t$.
    
    **Consider $t > k$**: Then $v = u - 2^t$. The $k$-th bit of $v$ is $1$, so $\operatorname{lowbit}(v) = 2^k$, **not satisfying** $\operatorname{lowbit}(v) = 2^t$.

- The ranges covered by all children of $u$ in $c$ concatenate exactly to form $[l(u), u - 1]$.
 - Example: Suppose $k = 3$, the binary index of $u$ is `...1000`. Then $u$ has three children with binary indices `...0111`, `...0110`, and `...0100`.
 - `c[...0100]` represents `a[...0001 ~...0100]`.
 - `c[...0110]` represents `a[...0101 ~...0110]`.
 - `c[...0111]` represents `a[...0111 ~...0111]`.
 - It is easy to see that the union of the three ranges above is exactly `a[...0001 ~...0111]`, i.e., $[l(u), u - 1]$.

??? note "Proof"
    The children of $u$ can always be represented as $u - 2^t$ ($0 \le t < k$). It is easy to see that the smaller the $t$, the larger $u - 2^t$, and the further to the right the represented range is. Let $f(t) = u - 2^t$. Then $f(k - 1), f(k - 2), \ldots, f(0)$ constitute the children of $u$ from left to right.
    
    It is easy to see that $\operatorname{lowbit}(f(t)) = 2^t$, so $l(f(t)) = u - 2^t - 2^t + 1 = u - 2^{t + 1} + 1$.
    
    Consider two adjacent children $f(t + 1)$ and $f(t)$. The right endpoint of the range covered by the former is $f(t + 1) = u - 2^{t + 1}$, and the left endpoint of the range covered by the latter is $l(f(t)) = u - 2^{t + 1} + 1$. They are perfectly adjacent.
    
    Consider the leftmost child $f(k - 1)$. Its left boundary $l(f(k - 1)) = u - 2^k + 1$ is exactly $l(u)$.
    
    Consider the rightmost child $f(0)$. Its right boundary is exactly $u - 1$.
    
    Therefore, the ranges covered by these children concatenate exactly to form $[l(u), u - 1]$.

### Point Update

Now let's consider how to perform a point update on $a[x]$.

Our goal is to maintain the $c$ array quickly and correctly. To ensure efficiency, we only need to traverse and update all $c[y]$ that cover $a[x]$, because all other $c$ values clearly remain unchanged.

Any $c[y]$ that covers $a[x]$ must contain $c[x]$ (according to Property 1), so $y$ is an ancestor of $x$ in the Fenwick tree structure. Therefore, we start from $x$ and repeatedly jump to the parent until we exceed the size of the original array.

Let $n$ be the size of $a$. It is straightforward to write the process for a point update on $a[x]$:

- Initially, let $x' = x$.
- Update $c[x']$.
- Let $x' \gets x' + \operatorname{lowbit}(x')$. If $x' > n$, we have reached the end, so terminate the loop; otherwise, return to the second step.

The type of range information and the type of point update together determine how $c[x']$ is updated. Here are a few examples:

- If $c[x']$ maintains a range sum and the update is to add $p$ to $a[x]$, the update method is to add $p$ to all $c[x']$.
- If $c[x']$ maintains a range product and the update is to multiply $a[x]$ by $p$, the update method is to multiply all $c[x']$ by $p$.

However, the flexibility of point updates means that the update operation and the maintained information are not necessarily the same. For example, if $c[x']$ maintains a range sum and the update is to assign $p$ to $a[x]$, we can consider converting this to adding $p - a[x]$ to $a[x]$. If the update is to multiply $a[x]$ by $p$, we can consider converting it to adding $a[x] \times p - a[x]$ to $a[x]$.

Below is the implementation for maintaining a range sum with point addition.

???+ note "Implementation"
    === "C++"
        ```cpp
        void add(int x, int k) {
          while (x <= n) {  // Do not go out of bounds
            c[x] = c[x] + k;
            x = x + lowbit(x);
          }
        }
        ```
    
    === "Python"
        ```python
        def add(x, k):
            while x <= n:  # Do not go out of bounds
                c[x] = c[x] + k
                x = x + lowbit(x)
        ```

### Building the Tree

This refers to building the Fenwick tree based on the initially provided sequence (pre-processing all $c$ values).

Generally, this can be directly converted into $n$ point updates, with a time complexity of $\Theta(n \log n)$ (complexity analysis follows).

For example, given the sequence $a = (5, 1, 4)$, to build the tree, simply treat it as a point addition of $5$ to $a[1]$, $1$ to $a[2]$, and $4$ to $a[3]$.

There is also a $\Theta(n)$ method for building the tree, which can be found in the [$\Theta(n)$ Tree Construction](#thetan-building) section of this page.

### Complexity Analysis

The space complexity is clearly $\Theta(n)$.

Time complexity:

- For range query operations: The entire iteration process of $x \gets x - \operatorname{lowbit}(x)$ can be viewed as the process of gradually changing all $1$s in the binary representation of $x$ to $0$s from the lowest bit to the highest bit. The number of intervals split is equal to the number of $1$s in the binary representation of $x$ (i.e., $\operatorname{popcount}(x)$). Therefore, the time complexity of a single query is $\Theta(\log n)$.
- For point update operations: When jumping to parents, the height visited strictly increases, and we always have $x \le n$. Since the height of node $x$ is $\log_2\operatorname{lowbit}(x)$, the height reached will not exceed $\log_2 n$, so the number of $c$ values visited is on the order of $\log n$. Therefore, the complexity of a single point update is $\Theta(\log n)$.

## Range Addition and Range Sum

Prerequisite: [Prefix Sum & Difference Array](../basic/prefix-sum.md).

This problem can be solved by using two Fenwick trees to maintain the difference array.

Consider the difference array $d$ of sequence $a$, where $d[i] = a[i] - a[i - 1]$. Since the prefix sum of the difference array is the original array, $a_i = \sum_{j=1}^i d_j$.

Similarly, we consider converting the range sum query into prefix sum queries using the difference array. To query the sum of $a[1 \ldots r]$, i.e., $\sum_{i=1}^{r} a_i$, we derive:

$$
\begin{aligned}
&\sum_{i=1}^{r} a_i\\=&\sum_{i=1}^r\sum_{j=1}^i d_j
\end{aligned}
$$

Observing this formula, it is easy to see that each $d_j$ is added a total of $r - j + 1$ times. Continuing the derivation:

$$
\begin{aligned}
&\sum_{i=1}^r\sum_{j=1}^i d_j\\=&\sum_{i=1}^r d_i\times(r-i+1)
\\=&\sum_{i=1}^r d_i\times (r+1)-\sum_{i=1}^r d_i\times i
\end{aligned}
$$

$\sum_{i=1}^r d_i$ cannot derive the value of $\sum_{i=1}^r d_i \times i$, so we need to use two Fenwick trees to maintain the sum information of $d_i$ and $d_i \times i$ respectively.

How do we perform range addition? Consider the effect of adding $v$ to the range $a[l \ldots r]$ on $d$.

Because the difference is $d[i] = a[i] - a[i - 1]$:

- $a[l]$ increases by $v$ while $a[l - 1]$ remains unchanged, so the value of $d[l]$ increases by $v$.
- $a[r + 1]$ remains unchanged while $a[r]$ increases by $v$, so the value of $d[r + 1]$ decreases by $v$.
- For any $i$ not equal to $l$ or $r+1$, $a[i]$ and $a[i - 1]$ either both remain unchanged or both increase by $v$. Thus, $a[i] + v - (a[i - 1] + v)$ is still $a[i] - a[i - 1]$, so other $d[i]$ values remain unchanged.

It is not hard to think of the maintenance method: for the Fenwick tree maintaining $d_i$, perform a point addition of $v$ at $l$ and $-v$ at $r + 1$; for the Fenwick tree maintaining $d_i \times i$, perform a point addition of $v \times l$ at $l$ and $-v \times (r + 1)$ at $r + 1$.

For the weaker problem, "Range Addition and Point Query," one only needs to use a Fenwick tree to maintain a difference array $d_i$. To query the point value $a[x]$, simply calculate the sum of $d[1 \ldots x]$.

Here is the code for "Range Addition and Range Sum":

???+ note "Implementation"
    === "C++"
        ```cpp
        int t1[MAXN], t2[MAXN], n;
        
        int lowbit(int x) { return x & (-x); }
        
        void add(int k, int v) {
          int v1 = k * v;
          while (k <= n) {
            t1[k] += v, t2[k] += v1;
            // Note: cannot write t2[k] += k * v, as k is no longer the original array index
            k += lowbit(k);
          }
        }
        
        int getsum(int *t, int k) {
          int ret = 0;
          while (k) {
            ret += t[k];
            k -= lowbit(k);
          }
          return ret;
        }
        
        void add1(int l, int r, int v) {
          add(l, v), add(r + 1, -v);  // Convert range addition into two point updates
        }
        
        long long getsum1(int l, int r) {
          return (r + 1ll) * getsum(t1, r) - 1ll * l * getsum(t1, l - 1) -
                 (getsum(t2, r) - getsum(t2, l - 1));
        }
        ```
    
    === "Python"
        ```python
        t1 = [0] * MAXN
        t2 = [0] * MAXN
        n = 0
        
        
        def lowbit(x):
            return x & (-x)
        
        
        def add(k, v):
            v1 = k * v
            while k <= n:
                t1[k] = t1[k] + v
                t2[k] = t2[k] + v1
                k = k + lowbit(k)
        
        
        def getsum(t, k):
            ret = 0
            while k:
                ret = ret + t[k]
                k = k - lowbit(k)
            return ret
        
        
        def add1(l, r, v):
            add(l, v)
            add(r + 1, -v)
        
        
        def getsum1(l, r):
            return (
                (r) * getsum(t1, r)
                - l * getsum(t1, l - 1)
                - (getsum(t2, r) - getsum(t2, l - 1))
            )
        ```

Based on this principle, one should be able to implement "Range Multiplication and Range Product," "Range XOR with a value and Range XOR sum," etc., as long as the maintained information and the range operation satisfy the same algebraic properties. Interested readers are encouraged to try it themselves.

## Two-Dimensional Fenwick Tree

### Point Update and Submatrix Query

A two-dimensional Fenwick tree, also known as a Fenwick tree of Fenwick trees, is used to maintain point updates and prefix information on a two-dimensional array.

Similar to a one-dimensional Fenwick tree, we use $c(x, y)$ to represent the total information of the matrix $a(x - \operatorname{lowbit}(x) + 1, y - \operatorname{lowbit}(y) + 1) \ldots a(x, y)$, which is the total information of a matrix with $a(x, y)$ as the bottom-right corner, height $\operatorname{lowbit}(x)$, and width $\operatorname{lowbit}(y)$.

For point updates, let:

$$
f(x, i) = \begin{cases}x &i = 0\\f(x, i - 1) + \operatorname{lowbit}(f(x, i - 1)) & i > 0\\\end{cases}
$$

That is, $f(x, i)$ is the $i$-th level ancestor of $x$ in the Fenwick tree structure (the $0$-th level ancestor is itself).

Then only elements in $c(f(x, i), f(y, j))$ cover $a(x, y)$. When updating $a(x, y)$, we only need to update all $c(f(x, i), f(y, j))$ where $f(x, i) \le n$ and $f(y, j) \le m$.

??? note "Proof of Correctness"
    $c(p, q)$ covers $a(x, y)$; find the range of $p$ and $q$.
    
    Consider a one-dimensional Fenwick tree $c_1$ of size $n$ (corresponding to the original array $a_1$) and a one-dimensional Fenwick tree $c_2$ of size $m$ (corresponding to the original array $a_2$).
    
    The proposition is equivalent to: the condition where $c_1(p)$ covers $a_1[x]$ and $c_2(q)$ covers $a_2[y]$.
    
    That is, in the Fenwick tree structure, $p$ is a point among $x$ and its ancestors, and $q$ is a point among $y$ and its ancestors.
    
    Therefore, $p = f(x, i)$ and $q = f(y, j)$.

For queries, we let:

$$
g(x, i) = \begin{cases}x &i = 0\\g(x, i - 1) - \operatorname{lowbit}(g(x, i - 1)) & i, g(x, i - 1) > 0\\0&\text{otherwise.}\end{cases}
$$

Then we merge all $c(g(x, i), g(y, j))$ where $g(x, i), g(y, j) > 0$.

??? note "Proof of Correctness"
    Let $\circ$ denote the operator for merging two pieces of information (e.g., if the information is a range sum, then $\circ = +$).
    
    Consider a one-dimensional Fenwick tree $c_1$; $c_1[g(x, 0)] \circ c_1[g(x, 1)] \circ c_1[g(x, 2)] \circ \cdots$ exactly represents the information of the interval $[1 \ldots x]$ in the original array.
    
    Similarly, let $t(x) = c(x, g(y, 0)) \circ c(x, g(y, 1)) \circ c(x, g(y, 2)) \circ \cdots$, then $t(x)$ exactly represents the information of the matrix $a(x - \operatorname{lowbit}(x) + 1, 1) \ldots a(x, y)$.
    
    Again, similarly, $t(g(x, 0)) \circ t(g(x, 1)) \circ t(g(x, 2)) \circ \cdots$ represents the information of the matrix $a(1, 1) \ldots a(x, y)$.
    
    In fact, if the function $t(x)$ is viewed as a Fenwick tree, it is equivalent to a Fenwick tree nested within another Fenwick tree, which is the origin of the name "Fenwick tree of Fenwick trees."

Below is the code for point addition and submatrix sum query.

???+ note "Implementation"
    === "Point Addition"
        ```cpp
        void add(int x, int y, int v) {
          for (int i = x; i <= n; i += lowbit(i)) {
            for (int j = y; j <= m; j += lowbit(j)) {
              // Note: must use a loop variable here, cannot use while (x <= n) like in 1D arrays
              c[i][j] += v;
            }
          }
        }
        ```
    
    === "Submatrix Sum Query"
        ```cpp
        int sum(int x, int y) {
          int res = 0;
          for (int i = x; i > 0; i -= lowbit(i)) {
            for (int j = y; j > 0; j -= lowbit(j)) {
              res += c[i][j];
            }
          }
          return res;
        }
        
        int ask(int x1, int y1, int x2, int y2) {
          // Query submatrix sum
          return sum(x2, y2) - sum(x2, y1 - 1) - sum(x1 - 1, y2) + sum(x1 - 1, y1 - 1);
        }
        ```

### Submatrix Addition and Submatrix Sum

Prerequisites: [Prefix Sum & Difference](../basic/prefix-sum.md) and the [Range Addition and Range Sum](#range-addition-and-range-sum) section on this page.

Similar to the "Range Addition and Range Sum" problem for a 1D Fenwick Tree, consider maintaining a difference array.

The difference array for a 2D array is defined as follows:

$$
d(i, j) = a(i, j) - a(i - 1, j) - a(i, j - 1) + a(i - 1, j - 1). 
$$

??? note "Why define it this way?"
    This is because, by definition, performing a 2D prefix sum on the difference matrix should yield the original matrix, as these are inverse operations.
    
    The formula for a 2D prefix sum is:
    
    $s(i, j) = s(i - 1, j) + s(i, j - 1) - s(i - 1, j - 1) + a(i, j)$
    
    Therefore, letting $a$ be the original array and $d$ be the difference array, we have:
    
    $a(i, j) = a(i - 1, j) + a(i, j - 1) - a(i - 1, j - 1) + d(i, j)$
    
    Rearranging the terms gives the formula for the 2D difference:
    
    $d(i, j) = a(i, j) - a(i - 1, j) - a(i, j - 1) + a(i - 1, j - 1)$

With this, adding $v$ to the submatrix with top-left corner $(x_1, y_1)$ and bottom-right corner $(x_2, y_2)$ is equivalent to performing four point additions on the difference array: add $v$ to $d(x_1, y_1)$ and $d(x_2 + 1, y_2 + 1)$, and add $-v$ to $d(x_2 + 1, y_1)$ and $d(x_1, y_2 + 1)$.

As for the reason, express each of these four $d$ values using the definition and analyze the change in each term.

For example, if the initial difference array is $0$, after adding $v$ to the submatrix $a(2, 2) \ldots a(3, 4)$, the difference array becomes:

$$
\begin{pmatrix}0&0&0&0&0\\0&v&0&0&-v\\0&0&0&0&0\\0&-v&0&0&v\end{pmatrix}
$$

(Where the submatrix $a(2, 2) \ldots a(3, 4)$ is exactly the $2 \times 3$ matrix in the center above.)

Therefore, the approach for submatrix addition is to convert it into four point additions on the difference array.

Now consider querying the submatrix sum:

For a point $(x, y)$, its 2D prefix sum can be expressed as:

$$
\sum_{i = 1}^x\sum_{j = 1}^y\sum_{h = 1}^i\sum_{k = 1}^j d(h, k)
$$

The reason is that the prefix sum of the prefix sum of the difference array is the original prefix sum.

Similar to the 1D Fenwick Tree "Range Addition and Range Sum" problem, the number of times $d(h, k)$ appears is $(x - h + 1) \times (y - k + 1)$.

Continuing the derivation:

$$
\begin{aligned}
&\sum_{i = 1}^x\sum_{j = 1}^y\sum_{h = 1}^i\sum_{k = 1}^j d(h, k)
\\=&\sum_{i = 1}^x\sum_{j = 1}^y d(i, j) \times (x - i + 1) \times (y - j + 1)
\\=&\sum_{i = 1}^x\sum_{j = 1}^y d(i, j) \times (xy + x + y + 1) - d(i, j) \times i \times (y + 1) - d(i, j) \times j \times (x + 1) + d(i, j) \times i \times j
\end{aligned}
$$

Thus, we need to maintain four Fenwick Trees to store the sum information for $d(i, j)$, $d(i, j) \times i$, $d(i, j) \times j$, and $d(i, j) \times i \times j$.

Of course, similar to the 1D case, if you only need submatrix addition and point queries, maintaining a single difference array and querying the prefix sum is sufficient.

The implementation is provided below:

???+ note "Implementation"
    ```cpp
    using ll = long long;
    ll t1[N][N], t2[N][N], t3[N][N], t4[N][N];
    
    void add(ll x, ll y, ll z) {
      for (int X = x; X <= n; X += lowbit(X))
        for (int Y = y; Y <= m; Y += lowbit(Y)) {
          t1[X][Y] += z;
          t2[X][Y] += z * x;  // Note: use z * x, not z * X; same for the rest
          t3[X][Y] += z * y;
          t4[X][Y] += z * x * y;
        }
    }
    
    void range_add(ll xa, ll ya, ll xb, ll yb,
                   ll z) {  // Submatrix from (xa, ya) to (xb, yb)
      add(xa, ya, z);
      add(xa, yb + 1, -z);
      add(xb + 1, ya, -z);
      add(xb + 1, yb + 1, z);
    }
    
    ll ask(ll x, ll y) {
      ll res = 0;
      for (int i = x; i; i -= lowbit(i))
        for (int j = y; j; j -= lowbit(j))
          res += (x + 1) * (y + 1) * t1[i][j] - (y + 1) * t2[i][j] -
                 (x + 1) * t3[i][j] + t4[i][j];
      return res;
    }
    
    ll range_ask(ll xa, ll ya, ll xb, ll yb) {
      return ask(xb, yb) - ask(xb, ya - 1) - ask(xa - 1, yb) + ask(xa - 1, ya - 1);
    }
    ```

## Value Fenwick Tree and Applications

We know that a standard Fenwick Tree is built on the original sequence, where $c_6$ represents the interval information of $a[5 \ldots 6]$.

However, we can also build a Fenwick Tree on the value array of the original sequence; this is called a Value Fenwick Tree.

??? note "What is a value array?"
    A value array $b$ of a sequence $a$ satisfies the condition that $b[x]$ is the number of occurrences of $x$ in $a$.
    
    For example: The value array of $a = (1, 3, 4, 3, 4)$ is $b = (1, 0, 2, 2)$.
    
    Clearly, the size of $b$ depends on the range of values in $a$.
    
    If the range of values in the original sequence is too large, and the relative order of values is more important than the specific values themselves, we often [coordinate compress](../misc/discrete.md) the original array before building the value array.
    
    Additionally, the value array is a representation of the unordered nature of the original array: it focuses on describing the elements of the array while ignoring their order. If two arrays contain the same elements but in different orders, their value arrays are identical.
    
    Therefore, for problems where the order of the given array does not affect the answer, thinking in terms of the value array is generally more intuitive, such as in [[NOIP2021] Sequence](https://www.luogu.com.cn/problem/P7961).

By using a Value Fenwick Tree, we can solve several classic problems.

### Point Modification, Query Global $k$-th Smallest

Here we only discuss the $k$-th smallest problem; the $k$-th largest problem can be easily converted to the $k$-th smallest.

This problem can be solved via coordinate compression if the range of values in the original sequence $a$ is too large. Note that you must also include the values involved in point modifications in the coordinate compression, not just the elements in the original array $a$.

For point modification, a single modification in the original sequence is converted into two point modifications in the value array. Specifically, if $a[x]$ is changed from $y$ to $z$, the modification in the value array $b$ is: subtract $1$ from $b[y]$ and add $1$ to $b[z]$.

For querying the $k$-th smallest, consider binary searching for $x$, querying the prefix sum of the value array $[1, x]$, and finding $x_0$ such that the prefix sum of $[1, x_0] < k$ and the prefix sum of $[1, x_0 + 1] \ge k$. Then the $k$-th smallest number is $x_0 + 1$ (note: here we assume the prefix sum of $[1, 0]$ is $0$).

The time complexity of this approach is $\Theta(\log^2 n)$.

Consider replacing binary search with binary lifting.

Let $x = 0$, $\mathrm{sum} = 0$, and iterate $i$ from $\log_2 n$ down to $0$:

- Query the interval sum $t$ of $[x + 1 \ldots x + 2^i]$ in the value array.
- If $\mathrm{sum} + t < k$, the expansion is successful: $x \gets x + 2^i$, $\mathrm{sum} \gets \mathrm{sum} + t$; otherwise, the expansion fails, and we do nothing.

The $x$ obtained this way is the maximum value such that the prefix sum $[1 \ldots x] < k$, so the final answer is $x + 1$.

While it seems this method does not improve time efficiency, in fact, querying the interval sum of $[x + 1 \ldots x + 2^i]$ only requires accessing the value of $c[x + 2^i]$.

The reason is simple: consider $\operatorname{lowbit}(x + 2^i)$, which must be $2^i$ because $x$ has only accumulated $2^j$ for $j > i$ previously. Therefore, the interval represented by $c[x + 2^i]$ is exactly $[x + 1 \ldots x + 2^i]$.

Thus, the time complexity is reduced to $\Theta(\log n)$.

???+ note "Implementation"
    === "C++"
        ```cpp
        // Query k-th smallest using Fenwick tree on values
        int kth(int k) {
          int sum = 0, x = 0;
          for (int i = log2(n); ~i; --i) {
            x += 1 << i;                   // Try to extend
            if (x > n || sum + t[x] >= k)  // If extension fails
              x -= 1 << i;
            else
              sum += t[x];
          }
          return x + 1;  // Return n + 1 if not found
        }
        ```
    
    === "Python"
        ```python
        # Query k-th smallest using Fenwick tree on values
        def kth(k):
            sum = 0
            x = 0
            i = int(log2(n))
            while ~i:
                x = x + (1 << i)  # Try to extend
                if x > n or sum + t[x] >= k:  # If extension fails
                    x = x - (1 << i)
                else:
                    sum = sum + t[x]
                i = i - 1
            return x + 1  # Return n + 1 if not found
        ```

### Global Inversions (Global 2D Partial Order)

Related reading and reference implementation: [Inversions](../math/permutation.md#inversions)

Global inversions can also be cleverly solved using a Value Fenwick Tree. The problem is: given a sequence $a$ of length $n$, find the number of pairs $(i, j)$ such that $i < j$ and $a[i] > a[j]$.

This problem can be solved via coordinate compression if the range of values in $a$ is too large.

We consider iterating $i$ from $n$ down to $1$ as the index of the first element in the inversion pair, then calculating how many $j > i$ satisfy $a[j] < a[i]$, and finally accumulating the answer.

In fact, we only need to do the following (let the current $a[i] = x$):

- Query the prefix sum of $b[1 \ldots x - 1]$, which is the number of inversions with $a[i]$ as the left endpoint.
- Increment $b[x]$ by $1$.

The reason is very natural: elements appearing in $b[1 \ldots x - 1]$ are definitely smaller than the current $x = a[i]$, and the reverse iteration of $i$ naturally ensures that these elements already in the value array have an index $j$ in the original array greater than the current index $i$.

Let's illustrate with an example: $a = (4, 3, 1, 2, 1)$.

Scan $i$ from $5$ to $1$:

- $a[5] = 1$, query prefix sum $b[1 \ldots 0]$, which is $0$; increment $b[1]$, $b = (1, 0, 0, 0)$.
- $a[4] = 2$, query prefix sum $b[1 \ldots 1]$, which is $1$; increment $b[2]$, $b = (1, 1, 0, 0)$.
- $a[3] = 1$, query prefix sum $b[1 \ldots 0]$, which is $0$; increment $b[1]$, $b = (2, 1, 0, 0)$.
- $a[2] = 3$, query prefix sum $b[1 \ldots 2]$, which is $3$; increment $b[3]$, $b = (2, 1, 1, 0)$.
- $a[1] = 4$, query prefix sum $b[1 \ldots 3]$, which is $4$; increment $b[4]$, $b = (2, 1, 1, 1)$.

So the final answer is $0 + 1 + 0 + 3 + 4 = 8$.

Note that the two steps of querying $b[1 \ldots x - 1]$ and incrementing $b[x]$ after traversing $i$ can be swapped (increment $b[x]$ first, then query $b[1 \ldots x - 1]$) without affecting the answer. Two perspectives explain this:

- Modifying $b[x]$ does not affect the query of $b[1 \ldots x - 1]$.
- After swapping, we are essentially querying pairs where $i \le j$ and $a[i] > a[j]$. Since $a[i] > a[j]$ cannot hold when $i = j$, $i \le j$ is equivalent to $i < j$, so this is equivalent to the original inversion problem.

If querying the number of non-strict inversions ($i < j$ and $a[i] \ge a[j]$), you must query the sum of $b[1 \ldots x]$, and the two steps cannot be swapped. Two perspectives explain this:

- Modifying $b[x]$ **does** affect the query of $b[1 \ldots x]$.
- After swapping, we are essentially querying pairs where $i \le j$ and $a[i] \ge a[j]$. Since $a[i] \ge a[j]$ always holds when $i = j$, $i \le j$ **is not equivalent** to $i < j$, so it is not equivalent to the original problem.

If you want to query the number of pairs where $i \le j$ and $a[i] \ge a[j]$, then the two steps must be swapped.

Additionally, for the original inversion problem, there is another approach: iterate $j$ from $1$ to $n$ and query how many $i < j$ satisfy $a[i] > a[j]$. The steps are as follows (let $x = a[j]$):

- Query the interval sum of $b[x + 1 \ldots V]$ ($V$ is the size of $b$, i.e., the range of $a$ or the coordinate-compressed range).
- Increment $b[x]$ by $1$.

Reason: Elements appearing in $b[x + 1 \ldots V]$ are definitely larger than the current $x = a[j]$, and the forward iteration of $j$ naturally ensures that these elements already in the value array have an index $i$ in the original array smaller than the current index $j$.

Furthermore, counting inversions can also be solved via [Merge Sort](../basic/merge-sort.md#inversions). This method avoids coordinate compression. The time complexity is also $O(n \log n)$. Reference implementations for both algorithms are in the [Inversions](../math/permutation.md#inversions) section.

## Fenwick Tree for Non-Difference-Based Information

This applies to problems such as maintaining range extrema.

Note that while this method has a small code footprint, the time complexity for both point updates and range queries is $\Theta(\log^2 n)$, which is inferior to the $\Theta(\log n)$ complexity of a Segment Tree.

### Range Queries

We follow the same logic as before, jumping forward from $r$ using $\operatorname{lowbit}$, but we must not jump beyond the left boundary $l$.

Therefore, if we jump to $c[x]$, we first check if the next jump target $x - \operatorname{lowbit}(x)$ is less than $l$:

- If it is less than $l$, we merge the **single element $\boldsymbol{a[x]}$** into the total result and then jump to $c[x - 1]$.
- If it is greater than or equal to $l$, it means we have not crossed the boundary; we merge $c[x]$ normally and then jump to $c[x - \operatorname{lowbit}(x)]$.

Taking range maximum queries as an example, the implementation is provided below:

???+ note "Implementation"
    ```cpp
    int getmax(int l, int r) {
      int ans = 0;
      while (r >= l) {
        ans = max(ans, a[r]);
        --r;
        for (; r - lowbit(r) >= l; r -= lowbit(r)) {
          // Note: do not write the loop condition as r - lowbit(r) + 1 >= l
          // Otherwise, if l = 1, r will jump to 0 and cause an infinite loop
          ans = max(ans, C[r]);
        }
      }
      return ans;
    }
    ```

It can be proven that the time complexity of the above algorithm is $\Theta(\log^2 n)$.

??? note "Proof of Time Complexity"
    Consider the highest bit where $r$ and $l$ differ. There must be a $1$ at this position for $r$ and a $0$ for $l$ (since $r \ge l$).
    
    If $r$ still has a $1$ after this position, then $r - \operatorname{lowbit}(r) \ge l$ must hold, so the next step will definitely flip the lowest $1$ bit of $r$ to $0$.
    
    If the $1$ at this position is the lowest $1$ bit of $r$, then whether we perform $r \gets r - \operatorname{lowbit}(r)$ or $r \gets r - 1$, this $1$ bit will definitely become $0$.
    
    Therefore, after at most $\log n$ transformations, the highest bit where $r$ and $l$ differ must decrease by one position. Thus, the total time complexity is $\Theta(\log^2 n)$.

### Point Updates

???+ note "Note"
    Please understand the following two properties of the Fenwick Tree's tree structure before proceeding with this section.
    
    - Let $u = s \times 2^{k + 1} + 2^k$. The number of its children is $k = \log_2\operatorname{lowbit}(u)$, and their indices are $u - 2^t (0 \le t < k)$.
    - The intervals covered by all children of $u$ in $c$ concatenate exactly to $[l(u), u - 1]$.
    
    The meanings and proofs of these two properties can be found in the [Properties of the Fenwick Tree and its Tree Structure](#properties-of-the-fenwick-tree-and-its-tree-structure) section of this page.

After updating $a[x]$, we only need to update $c[y]$ where $y$ is an ancestor of $x$ in the Fenwick Tree's tree structure.

For extrema (taking the maximum as an example), a common incorrect idea is that if $a[x]$ is updated to $p$, we update all $c[y]$ to $\max(c[y], p)$. Here is a counterexample: in $(1, 2, 3, 4, 5)$, changing $5$ to $4$ results in a maximum of $4$, but the update logic above would result in $5$. Simply setting $c[y]$ to $p$ is also incorrect; a counterexample is changing $3$ to $4$ in the same sequence.

In fact, for non-difference-based information, $c[y]$ cannot be updated directly based on $p$. This is because an update is equivalent to "removing" the old value from the original interval and "adding" a new value. "Removing" requires an "inverse operation," but non-difference-based information does not support inverse operations, so $c[y]$ cannot be updated directly.

In other words, for every affected $c[y]$, we must reconstruct the information for that interval.

Consider the children of $c[y]$. Their information must be correct (because we update children before parents), and these children cover the interval $[l(y), y - 1]$. By merging the single element $a[y]$, we can reconstruct the interval $[l(y), y]$, which is exactly $c[y]$. Thus, we can reconstruct each $c$ that needs updating using at most $\log n$ interval merges.

???+ note "Implementation"
    ```cpp
    void update(int x, int v) {
      a[x] = v;
      for (int i = x; i <= n; i += lowbit(i)) {
        // Enumerate affected intervals
        C[i] = a[i];
        for (int j = 1; j < lowbit(i); j *= 2) {
          C[i] = max(C[i], C[i - j]);
        }
      }
    }
    ```

It is easy to see that the time complexity of the above algorithm is $\Theta(\log^2 n)$.

### Building the Tree

One can consider decomposing this into $n$ point updates, resulting in $\Theta(n \log^2 n)$ build time.

There are also $\Theta(n)$ build methods; see Method 1 in the [$\Theta(n)$ Building](#thetan-building) section of this page.

## Tricks

### $\Theta(n)$ Building

Taking range sum maintenance as an example.

Method 1:

The value of each node is obtained by summing the values of all its direct children. Therefore, we can consider the contribution in reverse: after determining the value of a child, use it to update its direct parent.

???+ note "Implementation"
    === "C++"
        ```cpp
        // Θ(n) build tree
        void init() {
          for (int i = 1; i <= n; ++i) {
            t[i] += a[i];
            int j = i + lowbit(i);
            if (j <= n) t[j] += t[i];
          }
        }
        ```
    
    === "Python"
        ```python
        # Θ(n) build tree
        def init():
            for i in range(1, n + 1):
                t[i] = t[i] + a[i]
                j = i + lowbit(i)
                if j <= n:
                    t[j] = t[j] + t[i]
        ```

Method 2:

As mentioned earlier, $c[i]$ represents the interval $[i-\operatorname{lowbit}(i)+1, i]$. We can precompute a prefix sum array $\mathrm{sum}$ and then calculate the $c$ array.

???+ note "Implementation"
    === "C++"
        ```cpp
        // Θ(n) build tree
        void init() {
          for (int i = 1; i <= n; ++i) {
            t[i] = sum[i] - sum[i - lowbit(i)];
          }
        }
        ```
    
    === "Python"
        ```python
        # Θ(n) build tree
        def init():
            for i in range(1, n + 1):
                t[i] = sum[i] - sum[i - lowbit(i)]
        ```

### Timestamp Optimization

A common technique for handling multiple test cases. If you clear the Fenwick Tree naively for every input, you might exceed the time limit. Instead, use a $\mathrm{tag}$ array to store the last time a node was used (i.e., the index of the most recent test case). During each operation, check if the time in the $\mathrm{tag}$ at that position matches the current test case index to determine whether the value should be $0$ or the value stored in the array.

???+ note "Implementation"
    === "C++"
        ```cpp
        // Timestamp optimization
        int tag[MAXN], t[MAXN], Tag;
        
        void reset() { ++Tag; }
        
        void add(int k, int v) {
          while (k <= n) {
            if (tag[k] != Tag) t[k] = 0;
            t[k] += v, tag[k] = Tag;
            k += lowbit(k);
          }
        }
        
        int getsum(int k) {
          int ret = 0;
          while (k) {
            if (tag[k] == Tag) ret += t[k];
            k -= lowbit(k);
          }
          return ret;
        }
        ```
    
    === "Python"
        ```python
        # Timestamp optimization
        tag = [0] * MAXN
        t = [0] * MAXN
        Tag = 0
        
        
        def reset():
            global Tag
            Tag = Tag + 1
        
        
        def add(k, v):
            while k <= n:
                if tag[k] != Tag:
                    t[k] = 0
                t[k] = t[k] + v
                tag[k] = Tag
                k = k + lowbit(k)
        
        
        def getsum(k):
            ret = 0
            while k:
                if tag[k] == Tag:
                    ret = ret + t[k]
                k = k - lowbit(k)
            return ret
        ```

## Practice Problems

- [Fenwick Tree 1: Point Update, Range Query](https://loj.ac/problem/130)
- [Fenwick Tree 2: Range Update, Point Query](https://loj.ac/problem/131)
- [Fenwick Tree 3: Range Update, Range Query](https://loj.ac/problem/132)
- [2D Fenwick Tree 1: Point Update, Range Query](https://loj.ac/problem/133)
- [2D Fenwick Tree 2: Range Update, Point Query](https://loj.ac/problem/134)
- [2D Fenwick Tree 3: Range Update, Range Query](https://loj.ac/problem/135)
