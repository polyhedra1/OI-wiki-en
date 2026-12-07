author: Early0v0

## Prerequisites

-   [Multiplicative Functions](./basic.md#multiplicative-functions)

## Definition

The Zhouge Sieve is a sieve method capable of computing prefix sums of most multiplicative functions in sublinear time complexity.

Below, we take the computation of $\displaystyle\sum_{i=1}^nf(i)$ as an example to explain the principles of the Zhouge Sieve in detail.

## Conventions

-   $\mathbb P$ denotes the set of prime numbers, and $p_i$ denotes the $i$-th prime number.
-   $m$ denotes the number of primes within $\sqrt n$.

## Requirements

When $p\in\mathbb P,c\in\mathbb N$, $f(p^c)$ is a low-degree polynomial with respect to $p$.

## Core Idea

-   For any integer in $[1,n]$, it has at most one prime factor greater than $\sqrt n$.
-   We exploit the property that $\left\lfloor\dfrac ni\right\rfloor$ ($i\in[1,n]\cap\mathbb N$) takes only $O(\sqrt n)$ distinct values to reduce the time complexity.

## Algorithm

All integers in $[1,n]$ are divided into two categories based on whether they have a prime factor greater than $\sqrt n$:

$$
\sum_{i=1}^nf(i)=\sum_{i=1}^n\left[\exists d\in(\sqrt n,n]\cap\mathbb P,d\mid i\right]f(i)+\sum_{i=1}^n\left[\forall d\in(\sqrt n,n]\cap\mathbb P,d\nmid i\right]f(i)
$$

For the first part, we enumerate the largest prime factor, which can be transformed using the properties of multiplicative functions:

$$
\sum_{i=1}^nf(i)=\sum_{i=1}^{\sqrt n}f(i)\cdot\left(\sum_{d=\lfloor\sqrt n\rfloor+1}^{\lfloor\frac ni\rfloor}[d\in\mathbb P]f(d)\right)+\sum_{i=1}^n\left[\forall d\in(\sqrt n,n]\cap\mathbb P,d\nmid i\right]f(i)
$$

The two parts can be computed separately.

### Part 1

> Compute $\displaystyle\sum_{i=1}^{\sqrt n}f(i)\cdot\left(\sum_{d=\lfloor\sqrt n\rfloor+1}^{\lfloor\frac ni\rfloor}[d\in\mathbb P]f(d)\right)$.

Consider enumerating $i$, and computing the expression inside the parentheses in $O(1)$ time.

Let $\displaystyle g(t,l)=\sum_{i=1}^l[\forall j\in[1,t],\gcd(i,p_j)=1]f(i)$, which is the sum of $f$ values of numbers in $[1,l]$ that are coprime to $p_1,p_2,\dots,p_t$.

Thus, the computation of Part 1 becomes $\displaystyle\sum_{i=1}^{\sqrt n}f(i)\cdot\left(g\left(m,\left\lfloor\frac ni\right\rfloor\right)-1\right)$.

The base case is $g(0,l)=\sum_{i=1}^lf(i)$, and the transition is $g(t,l)=g(t-1,l)-f(p_t)\cdot g\left(t-1,\left\lfloor\frac l{p_t}\right\rfloor\right)$.

There are $O(\sqrt n)$ possible values for $l$. For each value, we need to iterate over its prime factors, so the complexity would be $\displaystyle O\left(\frac{\sqrt n}{\ln\sqrt n}\cdot\sqrt n\right)= O\left(\frac n{\log n}\right)$, which requires optimization.

Notice that when $p_{t+1}>l$, the only valid number is $1$, so $g(t,l)=f(1)=1$ in this case.

Substituting into the recurrence relation gives: when $p_t^2>l$, $g(t,l)=g(t-1,l)-f(p_t)$.

Therefore, as soon as $p_t^2>l$ is encountered, we can stop the transitions. Let this $t$ be denoted as $t_l$. Then $\forall t>t_l, g(t,l)=g(t_l,l)-\sum_{i=t_l+1}^{t}f(p_i)$.

By precomputing the prefix sums of $f$ on primes, $g$ can be queried quickly, optimizing the time complexity to $O\left(\dfrac{n^{\frac{3}{4}}}{\log n}\right)$.

### Part 2

> Compute $\displaystyle\sum_{i=1}^n\left[\forall d\in(\sqrt n,n]\cap\mathbb P,d\nmid i\right]f(i)$.

Let $\displaystyle h(t,l)=\sum_{i=1}^l\left[i=\prod_{j=t}^mp_j^{c_j},c_j\in\mathbb N\right]f(i)$, which is the sum of $f$ values of all numbers in $[1,l]$ whose prime factors are all chosen from $p_t,p_{t+1},\dots,p_m$.

Part 2 is equivalent to finding $h(1,n)$.

The base case is $h(m+1,l)=1$, and the transition is $\displaystyle h(t,l)=h(t+1,l)+\sum_{c\in\mathbb N^*}f(p_t^c)\cdot h\left(t+1,\left\lfloor\frac l{p_t^c}\right\rfloor\right)$.

Since $l$ has $O(\sqrt n)$ possible values, the direct transition complexity is $\displaystyle O\left(\sqrt n\cdot\frac{\sqrt n}{\ln\sqrt n}\right)= O\left(\frac n{\log n}\right)$, which requires optimization.

Similar to the optimization of $g$, note that when $p_t>l$, the only number that can be formed using $p_t,p_{t+1},\dots,p_m$ is $1$, so $h(t,l)=f(1)=1$.

Similarly, we can deduce that $\forall p_t^2>l, h(t,l)=h(t+1,l)+f(p_t)$.

Therefore, as soon as $p_t^2>l$ is encountered, we stop the transitions. Let this $t$ be denoted as $t_l$. Subsequent uses of $h$ can be computed by adding $\displaystyle\sum_{i=p_{t_l}}^{\min(l,\sqrt n)}[i\in\mathbb P]f(i)$ to the current $h$ value.

The time complexity is optimized to $O\left(\dfrac{n^{\frac{3}{4}}}{\log n}\right)$.

### Summation

After computing the answers for Part 1 and Part 2, add them together to obtain $\displaystyle\sum_{i=1}^nf(i)$.

## References

[Study Notes on Multiplicative Function Linear Sieve / Min25 Sieve / Zhouge Sieve | Bill Yang's Blog](https://blog.bill.moe/multiplicative-function-sieves-notes)
