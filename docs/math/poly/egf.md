author: sshwy, ComeIntoCalm

The exponential generating function (EGF) of a sequence $a$ is defined as the formal power series:

$$
\hat{F}(x)=\sum_{n}a_n \frac{x^n}{n!}
$$

## Basic Operations

The addition and subtraction of exponential generating functions are the same as those for ordinary generating functions, which means adding the coefficients of corresponding terms.

Consider the multiplication operation of exponential generating functions. For two sequences $a$ and $b$, let their exponential generating functions be $\hat{F}(x)$ and $\hat{G}(x)$ respectively. Then

$$
\begin{aligned}
\hat{F}(x)\hat{G}(x)
&=\sum_{i\ge 0}a_i\frac{x^i}{i!}\sum_{j\ge 0}b_j\frac{x^j}{j!}\\
&=\sum_{n\ge 0}x^{n}\sum_{i=0}^na_ib_{n-i}\frac{1}{i!(n-i)!}\\
&=\sum_{n\ge 0}\frac{x^{n}}{n!}\sum_{i=0}^n\binom{n}{i}a_ib_{n-i}
\end{aligned}
$$

Therefore, $\hat{F}(x)\hat{G}(x)$ is the exponential generating function of the sequence

$$
\left\langle \sum_{i=0}^n \binom{n}{i}a_ib_{n-i} \right\rangle
$$

## Closed Form

We also consider the closed form of exponential generating functions.

The exponential generating function of the sequence $\langle 1,1,1,\cdots\rangle$ is:

$$
\hat{F}(x) = \sum_{n \ge 0}\frac{x^n}{n!} = \mathrm{e}^x
$$

This is because expanding $\mathrm{e}^x$ into its Taylor series at $x = 0$ yields its infinite series form.

Similarly, the exponential generating function of the geometric sequence $\langle 1,p,p^2,\cdots\rangle$ is:

$$
\hat{F}(x) = \sum_{n\ge 0}\frac{p^nx^n}{n!}=\mathrm{e}^{px}
$$

## Exponential Generating Functions vs. Ordinary Generating Functions

How should we understand exponential generating functions? We define the exponential generating function of a sequence $a$ as:

$$
F(x)=\sum_{n\ge 0}a_n\frac{x^n}{n!}
$$

However, $F(x)$ is actually also the ordinary generating function of the sequence $\left\langle \dfrac{a_n}{n!} \right\rangle$.

There is no conflict between these two interpretations. In other words, different generating functions are simply shifts in perspective for understanding a problem.

## Combinatorial Meaning of Polynomial $\exp$ in EGFs

If you have not yet learned about polynomial $\exp$, please skip this section for now. This meaning is derived from understanding the $\exp$ function, and in a sense, it can deepen your understanding of EGFs.

In EGFs, $f(x)$ in $f^n(x)$ defaults to an EGF. Let's first consider the product of any two EGFs:

$$
\hat{H}(x) = \hat{F}(x)\hat{G}(x) = \sum_{n\geq 0} \left[ \sum_{i = 0}^n\binom {n}{i}f_ig_{n-i} \right] \frac{x^n}{n!}
$$

For $[x^k]\hat{H}(x)$ obtained by multiplying two EGFs, it is actually a convolution. If we consider $[x^k]\hat{H}(x)$ obtained by multiplying multiple EGFs, it is effectively the sum of the coefficients of all cases where we choose a term $x^{a_i}$ from each EGF such that $\sum_ia_i=k$.
From the perspective of sets, this represents the number of ways to partition $n$ labeled elements into $k>0$ labeled sets.

> If $k=0$, the coefficient is obviously the product of the constant terms of the original EGFs. However, certain requirements in the polynomial $\exp$ dictate that the constant term of $f(x)$ in $\exp(f(x))$ must be $0$; specific reasons for this will be explained later.

In the definition of polynomial coefficients (please refer to the combinatorial meaning of polynomial coefficients under permutations and combinations for details), sets are ordered by default. However, in $\exp(f(x))$, $f^k(x)$ represents the EGF obtained by multiplying $k$ copies of $f(x)$, and set partitions are obviously unordered. Therefore, its coefficient should be multiplied by $\dfrac{1}{k!}$.

Let $F_k(n)$ be the number of ways to partition $n$ labeled elements into $k$ non-empty unordered sets (the non-empty requirement arises because of $\exp$), and let $f_i$ be the number of specific combinatorial structures on a finite set of $i$ elements when they form a single set (which is the original EGF, counting the schemes for elements of this single set based solely on its size). Then $F_k(n)$ is:

$$
F_k(n)=\frac{n!}{k!}\sum_{\sum_{i}^ka_i=n}\prod_{j=1}^{k}\frac{f_{a_j}}{a_j!}
$$

Let the EGF of $f_n$ be $\hat{F}(x)$, i.e.:

$$
\hat{F}(x) = \sum_{n \geq 0} f_n\frac{x^n}{n!}
$$

Let the EGF of $F_k(n)$ be $G_k(x)$, then:

$$
\begin{aligned}
G_k(x)&=\sum_{n \geq 0} F_k(n)\frac{x^n}{n!}\\
&=\sum_{n \geq 0} x^n\frac{1}{k!}\sum_{\sum_i^k a_i=n}\prod_{j=1}^{k}\frac{f_{a_j}}{a_j!}\\
&=\frac{1}{k!}\sum_{n \geq 0}\sum_{\sum_i^k a_i=n}\prod_{j=1}^{k}\frac{f_{a_j}x^{a_j}}{a_j!}\\
&=\frac{1}{k!}\hat{F}^k(x)
\end{aligned}
$$

For all $k \ge 0$:

$$
\sum_{k \geq 0}G_k(x) = \sum_{k \geq 0}\frac{\hat{F}^k(x)}{k!} = \exp{\hat{F}(x)}
$$

The above derivation is obtained directly from a combinatorial perspective. We can also prove the relationship between $\exp(f(x))$ and $f(x)$ from a recurrence relation perspective.

Similarly, let $F_k(n)$ be the number of ways to partition $n$ labeled elements into $k$ non-empty sets (unordered), let $g_i$ be the number of internal ways to form a single set of $i$ elements (with the same meaning as $f_i$ above), and let $G(x)$ be the EGF of $\{g_i\}$ and $H_k(x)$ be the EGF of $\{F_k(n)\}$.

There are $g_i$ ways to choose $i$ elements out of $n$ to form a separate set, and $F_{k-1}(n-i)$ ways to form the remaining $k-1$ sets with the remaining $n-i$ elements. However, in the final partition scheme, every set in a single scheme will be enumerated as the separately chosen set, which results in $k$-fold overcounting. Therefore, we must also divide by $k$.

$$
\begin{aligned}
H_k(x) &= \sum_{n\ge 0}\cfrac{x^n}{n!}F_k(n)\\
&=\sum_{n\ge 0}\cfrac{x^n}{n!}\sum_{i=1}^{n-k+1}\binom n {i} F_{k-1}(n-i)\times g_i\times \cfrac{1}{k}\\
&=\cfrac{1}{k}\sum_{n\ge 0}\cfrac{x^n}{n!}\sum_{i=0}^{n}\binom n {i}F_{k-1}(n-i)\times g_i\\
&=\cfrac{1}{k}\cdot  H_{k-1}(x)G(x)
\end{aligned}
$$

The upper bound is derived from the non-empty set partition condition $n-(k-1)\ge i$ (each of the first $k-1$ sets must contain at least one element). However, if we set $F_{k-1}(n-i)$ to $0$ when it exceeds the enumeration upper bound, it will not affect the result.

After obtaining the recurrence relation, we can recursively expand it, with the base case $H_1(x)=G(x)$ when $k=1$.

$$
\begin{aligned}
H_k(x) &= \cfrac{1}{k}\cdot   H_{k-1}(x)G(x)\\
&= \cfrac{1}{k}\cdot\cfrac{1}{k-1}\cdot   H_{k-2}(x)G^2(x)\\
&=\cdots \\
&= \cfrac{1}{k}\cdot\cfrac{1}{k-1} \cdots\cfrac{1}{2}\cdot H_{1}(x)G^{k-1}(x)\\
&= \cfrac{1}{k!}G^{k}(x)\\
\end{aligned}
$$

Similarly, we have:

$$
\begin{aligned}
\sum_{k\ge 0}H_k(x)=\sum_{k\ge 0}\cfrac{G^k(x)}{k!}=\exp G(x)
\end{aligned}
$$

Obviously, **defining it as partition into non-empty sets** ($g_0=0$) is consistent with its intrinsic meaning. If **empty sets are included** ($g_0=1$), then $[x^n]G^k$ would receive contributions from $[x^n]G^y, y>k$ (by choosing constant terms in at least one $G$), leading to overcounting and failing to yield the desired quantity.

From the perspective of the recurrence relation, the product of multiple EGFs can also be viewed as a knapsack-like combination (the process of merging two sets of counting objects).

To summarize, the meaning of polynomial $\exp$ is: **the number of possible set families formed by labeled elements**, or the total number of ways to partition them into any number of non-empty subsets.

## Permutations and Circular Permutations

The exponential generating function for the number of permutations of length $n$ is

$$
\hat{P}(x)=\sum_{n\ge 0}\frac{n!x^n}{n!}=\sum_{n\ge 0}x^n=\frac{1}{1-x}
$$

A circular permutation is defined as the number of ways to arrange $1,2,\cdots,n$ into a circle. In other words, configurations that are equivalent under rotation are considered the same (though reflection is not equivalent).

The number of circular permutations of $n$ numbers is obviously $(n-1)!$. Therefore, the exponential generating function for the number of circular permutations of $n$ numbers is

$$
\hat{Q}(x)=\sum_{n\ge 1}\frac{(n-1)!x^n}{n!}=\sum_{n\ge 1}\frac{x^n}{n}=-\ln(1-x)=\ln\left( \frac{1}{1-x} \right)
$$

That is to say, $\exp \hat{Q}(x)=\hat{P}(x)$. But this is only a mathematical derivation. How can we intuitively understand why the $\exp$ of the EGF of circular permutations equals the EGF of permutations?

A permutation is composed of several permutation cycles. For example, $p=[4,3,2,5,1]$ has two permutation cycles:

![](./images/p1.svg)

(that is, we draw directed edges from $p_i$ to $i$)

Different permutation cycles lead to different permutations. For instance, if we change the second permutation cycle to

![](./images/p2.svg)

then the corresponding permutation is $[5,3,2,1,4]$.

In other words, the number of ways to form a permutation of length $n$ is the number of ways to:
1. Divide $1,2,\cdots,n$ into several sets.
2. Form a permutation cycle within each set.

The number of ways to form a permutation cycle from the numbers in a set is clearly the number of circular permutations of that set's size. Therefore, the number of permutations of length $n$ is: the product of the number of circular permutations of each set when $1,2,\cdots,n$ are partitioned into several sets.

This is the intuitive understanding of polynomial $\exp$.

By extension:
- If the EGF of **labeled** spanning trees on $n$ vertices is $\hat{F}(x)$, then the EGF of **labeled** spanning forests on $n$ vertices is $\exp \hat{F}(x)$ — intuitively understood as the product of the number of ways to partition $n$ vertices into several sets, with each set forming a spanning tree.
- If the EGF of labeled undirected connected graphs on $n$ vertices is $\hat{F}(x)$, then the EGF of labeled undirected graphs on $n$ vertices is $\exp \hat{F}(x)$. The latter can be easily computed as

$$
    \exp \hat{F}(x)=\sum_{n\ge 0}2^{\binom{n}{2}}\frac{x^n}{n!}
    $$

Therefore, to compute the former, we only need a single polynomial $\ln$.

Next, let's look at some applications of exponential generating functions.

## Applications

### Derangements

???+ note "Derangements"
    A derangement of length $n$ is defined as a permutation satisfying $p_i\ne i$.
    
    Find the exponential generating function of derangements.

Viewed from the perspective of permutation cycles, derangements are permutations without self-loops, meaning all their permutation cycles have a length greater than $1$. The exponential generating function of these cycles is

$$
\sum_{n\ge 2}\frac{x^n}{n}=-\ln\left(1-x\right)-x
$$

Therefore, the exponential generating function of derangements is $\exp(-\ln(1-x)-x)$.

### Fixed Points

???+ note "[Fixed Points](https://www.51nod.com/Html/Challenge/Problem.html#problemId=1728)"
    Problem Statement: Find the number of mappings $f:\{1,2,\cdots,n\}\to \{1,2,\cdots,n\}$ such that
    
    $$
    \underbrace{f\circ f\circ\cdots\circ f}_{k}=\underbrace{f\circ f\circ\cdots\circ f}_{k-1}
    $$
    
    $nk\le 2\times 10^6, 1\le k\le 3$.

Consider drawing a directed edge from $i$ to $f(i)$. This is equivalent to saying that taking $k$ steps and $k-1$ steps from any vertex $i$ leads to the same vertex. In other words, the cycles in the pseudoforest (functional graph) are self-loops, and the depth does not exceed $k$ (with the root vertex having a depth of $1$). This is equivalent to treating the pseudoforest as a forest of rooted trees. Thus, our problem reduces to: counting labeled rooted forests on $n$ vertices with a depth not exceeding $k$.

Consider rooted trees on $n$ labeled vertices with a depth not exceeding $k$, assuming their generating function is:

$$
\hat{F_k}(x)=\sum_{n\ge 0}f_{n,k}\frac{x^n}{n!}
$$

Consider computing $\hat{F_k}(x)$ via recurrence. A rooted tree with a depth not exceeding $k$ is simply a collection of rooted trees with a depth not exceeding $k-1$, all of whose root nodes are connected to a single new root node. Therefore,

$$
\hat{F_k}(x)=x\exp \hat{F}_{k-1}(x)
$$

Then the exponential generating function of the answer is $\exp \hat{F}_k(x)$. We just need to find its $n$-th coefficient.

### Lust

???+ note "[Lust](https://codeforces.com/contest/891/problem/E)"
    You are given a sequence of $n$ numbers $a_1,a_2,\cdots,a_n$, and a variable $s$ initialized to $0$. You are required to repeat the following operation $k$ times:
    
    - Randomly choose an $x$ from $1,2,\cdots,n$ with equal probability.
    - Add $\prod_{i\ne x}a_i$ to $s$.
    - Decrease $a_x$ by $1$.
    
    Find the expected value of $s$ after $k$ operations.
    
    $1\le n\le 5000, 1\le k\le 10^9, 0\le a_i\le 10^9$.

Assuming $a_i$ decreases by $b_i$ after $k$ operations, then effectively

$$
s=\prod_{i=1}^n a_i-\prod_{i=1}^n(a_i- b_i)
$$

Thus, our problem actually reduces to finding the expected value of $\prod_{i=1}^n (a_i- b_i)$ after $k$ operations.

We can compute the sum of $\prod_{i=1}^n (a_i- b_i)$ over all valid operation sequences and finally divide by $n^k$.

In a sequence of $k$ operations, the number of ways such that $i$ appears $b_i$ times is

$$
\frac{k!}{b_1!b_2!\cdots b_n!}
$$

This is similar to the coefficients in EGF multiplication.

Let the exponential generating function of $a_j$ be

$$
F_j(x)=\sum_{i\ge 0}(a_j-i)\frac{x^i}{i!}
$$

Then the answer is

$$
[x^k]\prod_{j=1}^nF_j(x)
$$

To compute the answer efficiently, we need to convert $F_j(x)$ into a closed form:

$$
\begin{aligned}
F_j(x)&=\sum_{i\ge 0}a_j\frac{x^i}{i!}-\sum_{i\ge 1}\frac{x^i}{(i-1)!}\\
&=a_j\mathrm{e}^x-x\mathrm{e}^x\\
&=(a_j-x)\mathrm{e}^x
\end{aligned}
$$

Therefore, we obtain

$$
\prod_{j=1}^nF_j(x)=\mathrm{e}^{nx}\prod_{j=1}^n(a_j-x)
$$

where $\prod_{j=1}^n(a_j-x)$ is a polynomial of degree $n$, which can be computed by brute force. Suppose its expanded form is $\sum_{i=0}^nc_ix^i$, then

$$
\begin{aligned}
\prod_{j=1}^nF_j(x)
&=\left(\sum_{i\ge 0} \frac{n^ix^i}{i!}\right)\left(\sum_{i=0}^nc_ix^i\right)\\
&=\sum_{i\ge 0}\sum_{j=0}^i c_jx^j\frac{n^{i-j}x^{i-j}}{(i-j)!}\\
&=\sum_{i\ge 0}\frac{x^{i}}{i!}\sum_{j=0}^i n^{i-j}i^{\underline{j}}c_j
\end{aligned}
$$

We just need to compute the coefficient of $x^k$ in this polynomial.
