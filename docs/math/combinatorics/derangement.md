## Derangement

### Definition

A derangement is a permutation of the elements of a set such that no element appears in its original position. That is, for a permutation $P$ of $1 \sim n$, if $P_i \neq i$ for all $i$, then $P$ is called a derangement of $n$.

For example, the derangements of three elements are $\{2, 3, 1\}$ and $\{3, 1, 2\}$. The derangements of four elements are $\{2, 1, 4, 3\}$, $\{2, 3, 4, 1\}$, $\{2, 4, 1, 3\}$, $\{3, 1, 4, 2\}$, $\{3, 4, 1, 2\}$, $\{3, 4, 2, 1\}$, $\{4, 1, 2, 3\}$, $\{4, 3, 1, 2\}$, and $\{4, 3, 2, 1\}$. A derangement is a permutation with no fixed points, meaning it contains no cycles of length 1.

### Calculation via Inclusion-Exclusion Principle

Let the universal set $U$ be the set of all permutations of $1 \sim n$, where $|U| = n!$. Let $S_i$ be the set of permutations where $P_i = i$. Using the complement and the [Inclusion-Exclusion Principle](./inclusion-exclusion-principle.md), the problem becomes finding:

$$
\begin{aligned}
\left|\bigcap_{i=1}^n S_i\right|
&=|U|-\left|\bigcup_{i=1}^n\overline{S_i}\right|\\
&=n!-\sum_{k=1}^n(-1)^{k-1}\sum_{a_i<a_{i+1}}\left|\bigcap_{i=1}^{k}\overline{S_{a_i}}\right|
\end{aligned}
$$

where the summation is over all subsets $\{a_1, a_2, \dots, a_k\}$ of $\{1, 2, \dots, n\}$ such that $a_i < a_{i+1}$. Thus,

$$
\left|\bigcap_{i=1}^{k}\overline{S_{a_i}}\right|
$$

represents the number of permutations where $k$ specific elements $a_1, a_2, \dots, a_k$ satisfy $P_{a_i} = a_i$, while the remaining $n-k$ elements can be in any position. Therefore:

$$
\left|\bigcap_{i=1}^{k}\overline{S_{a_i}}\right|=(n-k)!
$$

There are $\binom{n}{k}$ ways to choose these $k$ elements. Summing over all $k$, we get:

$$
\begin{aligned}
&\sum_{k=1}^n(-1)^{k-1}\sum_{a_i<a_{i+1}}\left|\bigcap_{i=1}^{k}\overline{S_{a_i}}\right|\\
=&\sum_{k=1}^n(-1)^{k-1}\dbinom{n}{k}(n-k)!\\
=&\sum_{k=1}^n(-1)^{k-1}\frac{n!}{k!}\\
=&n!\sum_{k=1}^n\frac{(-1)^{k-1} }{k!}
\end{aligned}
$$

Thus, the number of derangements of $n$ elements is:

$$
D_n=n!-n!\sum_{k=1}^n\frac{(-1)^{k-1} }{k!}=n!\sum_{k=0}^n\frac{(-1)^k}{k!}
$$

The first few terms of the derangement sequence are $0, 1, 2, 9, 44, 265$ ([OEIS A000166](http://oeis.org/A000166)).

### Calculation via Recurrence

To concretize the derangement problem, consider the following:

There are $5$ distinct letters, numbered $1, 2, 3, 4, 5$, and $5$ corresponding envelopes, also numbered $1, 2, 3, 4, 5$. We want to place each letter into an envelope such that the number on the letter does not match the number on the envelope. How many ways can this be done?

Suppose we consider the $n$-th envelope. Initially, place the $n$-th letter into the $n$-th envelope, and then consider two cases for the recurrence:

-   The previous $n-1$ envelopes are all deranged.
-   Exactly one of the previous $n-1$ envelopes is not deranged, and the rest are deranged.

For the first case, where the previous $n-1$ envelopes are all deranged: since they are already deranged, the $n$-th letter only needs to be swapped with any of the previous $n-1$ positions, resulting in $D_{n-1} \times (n-1)$ possibilities.

For the second case, where exactly one of the previous $n-1$ envelopes is not deranged: the purpose of this case is that if one envelope among the $n-1$ is not deranged, swapping that specific letter with the $n$-th letter results in a complete derangement of length $n$.

Other cases cannot be transformed into a derangement of length $n$ with a single operation.

Thus, the number of derangements satisfies the recurrence relation:

$$
D_n=(n-1)(D_{n-1}+D_{n-2})
$$

Another recurrence relation is also given:

$$
D_n=nD_{n-1}+{(-1)}^n
$$

### Other Relations

The number of derangements has a simple expression involving rounding, and its growth rate differs from the factorial only by a constant:

$$
D_n=\left\lfloor\frac{n!}{\mathrm{e}} + \frac{1}{2}\right\rfloor
$$

As the number of elements increases, the probability $P$ of forming a derangement approaches:

$$
P=\lim_{n\to\infty}\frac{D_n}{n!}=\frac{1}{\mathrm{e}}
$$
