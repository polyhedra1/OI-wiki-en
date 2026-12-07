## Introduction

Vandermonde's Identity is a formula for combining binomial coefficients, primarily used in the derivation of formulas in combinatorics.

## Vandermonde's Identity

$$
\sum_{i=0}^k\binom{n}{i}\binom{m}{k-i}=\binom{n+m}{k}
$$

### Proof

Consider the proof using the Binomial Theorem:

$$
\begin{aligned}
\sum_{k=0}^{n+m}\binom{n+m}{k}x^k&=(x+1)^{n+m}\\
&=(x+1)^n(x+1)^m\\
&=\sum_{r=0}^n\binom{n}{r}x^r\sum_{s=0}^m\binom{m}{s}x^s\\
&=\sum_{k=0}^{n+m}\sum_{r=0}^k\binom{n}{r}\binom{m}{k-r}x^k\\
\end{aligned}
$$

Thus, we have:

$$
\binom{n+m}{k}=\sum_{r=0}^k\binom{n}{r}\binom{m}{k-r}
$$

Alternatively, consider the combinatorial proof:

Choosing $k$ elements from a set of size $n+m$ is equivalent to splitting the set of size $n+m$ into two subsets of sizes $n$ and $m$, respectively, and then choosing $i$ elements from the set of size $n$ and $k-i$ elements from the set of size $m$. Since we iterate over all possible values of $i$, we only need to consider one such partition, as all partitions are equivalent.

## Corollaries

### Corollary 1 and Proof

$$
\sum_{i=-r}^{s}\binom{n}{r+i}\binom{m}{s-i}=\binom{n+m}{r+s}
$$

The proof is similar to that of the original formula.

### Corollary 2 and Proof

$$
\sum_{i=1}^n\binom{n}{i}\binom{n}{i-1}=\binom{2n}{n-1}
$$

Based on basic combinatorial knowledge, we have:

$$
\sum_{i=1}^n\binom{n}{i}\binom{n}{i-1}=\sum_{i=0}^{n-1}\binom{n}{i+1}\binom{n}{i}=\sum_{i=0}^{n-1}\binom{n}{n-1-i}\binom{n}{i}=\binom{2n}{n-1}
$$

### Corollary 3 and Proof

$$
\sum_{i=0}^n\binom{n}{i}^2=\binom{2n}{n}
$$

Based on basic combinatorial knowledge, we have:

$$
\sum_{i=0}^n\binom{n}{i}^2=\sum_{i=0}^n\binom{n}{i}\binom{n}{n-i}=\binom{2n}{n}
$$

### Corollary 4 and Proof

$$
\sum_{i=0}^m\binom{n}{i}\binom{m}{i}=\binom{n+m}{m}
$$

Based on basic combinatorial knowledge, we have:

$$
\sum_{i=0}^m\binom{n}{i}\binom{m}{i}=\sum_{i=0}^m\binom{n}{i}\binom{m}{m-i}=\binom{n+m}{m}
$$

Here, $\binom{n+m}{m}$ is the well-known number of paths in a grid. Therefore, we can consider a combinatorial proof.

In a grid, walking from $(0,0)$ to $(n,m)$ takes a total of $n+m$ steps. Let $(0,0)$ be the top-left corner of the grid, where we take $n$ steps downward and $m$ steps to the right; the number of ways is $\binom{n+m}{m}$.

From another perspective, we split the $n+m$ steps into two parts: first taking $n$ steps, then taking $m$ steps. If $i$ steps are taken to the right during the first $n$ steps, then $m-i$ steps must be taken to the right during the remaining $m$ steps, which proves the identity.

## Practice Problems

-   [CF785D Anton and School - 2](https://codeforces.com/problemset/problem/785/D)

-   [Luogu P2791 Kindergarten Basketball Problem](https://www.luogu.com.cn/problem/P2791)

## References and Notes

1.  [Vandermonde's Convolution Formula](https://www.cut-the-knot.org/arithmetic/algebra/VandermondeConvolution.shtml)
