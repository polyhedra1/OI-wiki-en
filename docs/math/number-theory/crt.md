## Introduction

> The "Problem of Unknown Objects": There are objects whose number is unknown. If you count them by threes, you have two left over; if you count them by fives, you have three left over; if you count them by sevens, you have two left over. How many objects are there?

This is equivalent to finding an integer that satisfies: a remainder of $2$ when divided by $3$, a remainder of $3$ when divided by $5$, and a remainder of $2$ when divided by $7$.

This problem first appeared in *Sunzi Suanjing* (The Mathematical Classic of Sunzi), which also provided a specific method for solving it. In 1247, the Song Dynasty mathematician Qin Jiushao provided a complete and systematic solution to the "Problem of Unknown Objects" in the first and second volumes of his work *Shushu Jiuzhang* (Mathematical Treatise in Nine Sections). The mnemonic for the solution to the specific problem above was provided by the Ming Dynasty mathematician Cheng Dawei in *Suanfa Tongzong* (General Source of Computational Methods):

> Three people walking together, seventy are rare; five plum blossoms, twenty-one branches; seven people reunited, exactly half a month; divide by one hundred and five to know.

$2\times 70+3\times 21+2\times 15=233=2\times 105+23$, so the answer is $23$.

## Definition

The Chinese Remainder Theorem (CRT) can solve a system of linear congruences of the following form (where $n_1, n_2, \cdots, n_k$ are pairwise coprime):

$$
\begin{cases}
x &\equiv a_1 \pmod {n_1} \\
x &\equiv a_2 \pmod {n_2} \\
 &\vdots \\
x &\equiv a_k \pmod {n_k} \\
\end{cases}
$$

The "Problem of Unknown Objects" mentioned above is an instance of such a system of linear congruences.

## Algorithm

1. Calculate the product of all moduli $n = \prod_{i=1}^k n_i$.
2. For the $i$-th equation:
 1. Calculate $m_i = \frac{n}{n_i}$.
 2. Calculate the [modular multiplicative inverse](./inverse.md) $m_i^{-1}$ of $m_i$ modulo $n_i$.
 3. Calculate $c_i = m_i m_i^{-1}$ (**do not take the modulus with respect to $n_i$**).
3. The unique solution to the system modulo $n$ is: $x = \sum_{i=1}^k a_i c_i \pmod n$.

## Implementation

=== "C++"
    ```cpp
    LL CRT(int k, LL* a, LL* r) {
      LL n = 1, ans = 0;
      for (int i = 1; i <= k; i++) n = n * r[i];
      for (int i = 1; i <= k; i++) {
        LL m = n / r[i], b, y;
        exgcd(m, r[i], b, y);  // b * m mod r[i] = 1
        ans = (ans + a[i] * m * b % n) % n;
      }
      return (ans % n + n) % n;
    }
    ```

=== "Python"
    ```python
    def CRT(k, a, r):
        n = 1
        ans = 0
        for i in range(1, k + 1):
            n = n * r[i]
        for i in range(1, k + 1):
            m = n // r[i]
            # Exgcd, see Extended Euclidean Algorithm page, returns (gcd, x, y)
            _, b, _ = Exgcd(m, r[i])  # b * m mod r[i] = 1
            ans = (ans + a[i] * m * b % n) % n
        return (ans % n + n) % n
    ```

## Proof

We need to prove that the $x$ calculated by the algorithm above satisfies $x \equiv a_i \pmod{n_i}$ for any $i = 1, 2, \cdots, k$.

When $i \neq j$, we have $m_j \equiv 0 \pmod{n_i}$, so $c_j \equiv m_j \equiv 0 \pmod{n_i}$. Also, $c_i \equiv m_i \cdot (m_i^{-1} \bmod n_i) \equiv 1 \pmod{n_i}$. Therefore, we have:

$$
\begin{aligned}
x&\equiv \sum_{j=1}^k a_jc_j &\pmod {n_i} \\
 &\equiv a_ic_i &\pmod {n_i} \\
 &\equiv a_i \cdot m_i \cdot (m^{-1}_i \bmod n_i) &\pmod {n_i} \\
 &\equiv a_i &\pmod {n_i}
\end{aligned}
$$

That is, for any $i = 1, 2, \cdots, k$, the $x$ obtained by the algorithm always satisfies $x \equiv a_i \pmod{n_i}$, which proves the correctness of the algorithm for solving systems of congruences.

Since we placed no special restrictions on the input $a_i$, every set of inputs $\{a_i\}$ corresponds to a solution $x$. Furthermore, if $x \neq y$, there must exist some $i$ such that $x$ and $y$ are not congruent modulo $n_i$. Thus, there is a one-to-one mapping between the coefficient list $\{a_i\}$ and the solution $x$, meaning the system always has a unique solution.

## Explanation

Below is a demonstration of how CRT solves the "Problem of Unknown Objects":

1. $n = 3 \times 5 \times 7 = 105$.
2. Three people walking together, **seventy** are rare: $n_1 = 3, m_1 = n/n_1 = 35, m_1^{-1} \equiv 2 \pmod 3$, so $c_1 = 35 \times 2 = 70$.
3. Five plum blossoms, **twenty-one** branches: $n_2 = 5, m_2 = n/n_2 = 21, m_2^{-1} \equiv 1 \pmod 5$, so $c_2 = 21 \times 1 = 21$.
4. Seven people reunited, exactly **half a month** (15): $n_3 = 7, m_3 = n/n_3 = 15, m_3^{-1} \equiv 1 \pmod 7$, so $c_3 = 15 \times 1 = 15$.
5. Therefore, the unique solution to the system is $x \equiv 2 \times 70 + 3 \times 21 + 2 \times 15 \equiv 233 \equiv 23 \pmod{105}$. (Divide by **one hundred and five** to know).

## Garner's Algorithm

Another use of CRT is to represent a large integer using a set of smaller prime numbers.

For example, if $a$ satisfies the following system of linear equations, and $a < \prod_{i=1}^k p_i$ (where $p_i$ are primes):

$$
\begin{cases}
a &\equiv a_1 \pmod {p_1} \\
a &\equiv a_2 \pmod {p_2} \\
 &\vdots \\
a &\equiv a_k \pmod {p_k} \\
\end{cases}
$$

We can write $a$ in the following form (called the mixed-radix representation of $a$):

$$
a = x_1 + x_2 p_1 + x_3 p_1 p_2 + \ldots + x_k p_1 \ldots p_{k-1}
$$

**Garner's Algorithm** is used to calculate the coefficients $x_1, \ldots, x_k$.

Let $r_{ij}$ be the [inverse](./inverse.md) of $p_i$ modulo $p_j$:

$$
p_i \cdot r_{i,j} \equiv 1 \pmod{p_j}
$$

Substituting $a$ into the first equation we get:

$$
a_1 \equiv x_1 \pmod{p_1}
$$

Substituting into the second equation:

$$
a_2 \equiv x_1 + x_2 p_1 \pmod{p_2}
$$

Subtracting $x_1$ from both sides and dividing by $p_1$ gives:

$$
\begin{aligned}
 a_2 - x_1 &\equiv x_2 p_1 &\pmod{p_2} \\
 (a_2 - x_1) r_{1,2} &\equiv x_2 &\pmod{p_2} \\
 x_2 &\equiv (a_2 - x_1) r_{1,2} &\pmod{p_2}
\end{aligned}
$$

Similarly, we can obtain:

$$
x_k=(\dots((a_k-x_1)r_{1,k}-x_2)r_{2,k}-\dots)r_{k-1,k} \bmod p_k
$$

??? note "Implementation"
    === "C++"
        ```cpp
        for (int i = 0; i < k; ++i) {
          x[i] = a[i];
          for (int j = 0; j < i; ++j) {
            x[i] = r[j][i] * (x[i] - x[j]);
            x[i] = x[i] % p[i];
            if (x[i] < 0) x[i] += p[i];
          }
        }
        ```
    
    === "Python"
        ```python
        for i in range(0, k):
            x[i] = a[i]
            for j in range(0, i):
                x[i] = r[j][i] * (x[i] - x[j])
                x[i] = x[i] % p[i]
                if x[i] < 0:
                    x[i] = x[i] + p[i]
        ```

The time complexity of this algorithm is $O(k^2)$. In fact, Garner's algorithm does not require the moduli to be prime; it only requires them to be pairwise coprime. We have the following pseudocode:

$$
\begin{array}{ll}
&\textbf{Chinese Remainder Algorithm }\operatorname{cra}(\mathbf{v}, \mathbf{m})\text{:} \\
&\textbf{Input}\text{: }\mathbf{m}=(m_0,m_1,\dots,m_{n-1})\text{, }m_i\in\mathbb{Z}^+\land\gcd(m_i,m_j)=1\text{ for all } i\neq j\text{,} \\
&\qquad \mathbf{v}=(v_0,\dots,v_{n-1}) \text{ where }v_i=x\bmod m_i\text{.} \\
&\textbf{Output}\text{: }x\bmod{\prod_{i=0}^{n-1} m_i}\text{.} \\
1&\qquad \textbf{for }i\text{ from }1\text{ to }(n-1)\textbf{ do} \\
2&\qquad \qquad C_i\gets \left(\prod_{j=0}^{i-1}m_j\right)^{-1}\bmod{m_i} \\
3&\qquad x\gets v_0 \\
4&\qquad \textbf{for }i\text{ from }1\text{ to }(n-1)\textbf{ do} \\
5&\qquad \qquad u\gets (v_i-x)\cdot C_i\bmod{m_i} \\
6&\qquad \qquad x\gets x+u\prod_{j=0}^{i-1}m_j \\
7&\qquad \textbf{return }(x)
\end{array}
$$

It can be observed that the calculation process in the sixth line corresponds to the mixed-radix representation mentioned above.

## Applications

In some counting or number theory problems, for reasons such as increasing code length or difficulty, the given modulus is **not a prime number**!

However, if you perform prime factorization on it, you might find that it has no square factors, meaning the modulus is the product of distinct prime numbers.

In this case, you can calculate the result modulo each prime factor separately and then combine the answers using CRT.

The following problem is a good example.

???+ note "[Luogu P2480 [SDOI2010] Ancient Pig Literature](https://www.luogu.com.cn/problem/P2480)"
    Given $G, n$ ($1 \leq G, n \leq 10^9$), find:
    
    $$
    G^{\sum_{k\mid n}\binom{n}{k}} \bmod 999~911~659
    $$

First, when $G = 999,911,659$, the result is clearly $0$.

Otherwise, according to [Euler's Theorem](./fermat.md), the result is:

$$
G^{\sum_{k\mid n}\binom{n}{k} \bmod 999~911~658} \bmod 999~911~659
$$

Now consider how to calculate:

$$
\sum_{k\mid n}\binom{n}{k} \bmod 999~911~658
$$

Because $999,911,658$ is not prime, we cannot guarantee that $\forall x \in [1, 999,911,657]$, $x$ has a modular inverse, so we cannot calculate this expression directly.

Note that $999,911,658 = 2 \times 3 \times 4679 \times 35617$, where each prime factor has an exponent of one. We can consider calculating $\sum_{k|n} \binom{n}{k}$ modulo $2, 3, 4679,$ and $35617$ respectively, and then combine the results using the Chinese Remainder Theorem.

That is, we are actually looking for the solution to the following system of linear equations:

$$
\begin{cases}
x \equiv a_1 \pmod 2\\
x \equiv a_2 \pmod 3\\
x \equiv a_3 \pmod {4679}\\
x \equiv a_4 \pmod {35617}
\end{cases}
$$

To calculate a binomial coefficient modulo a small prime, we can use [Lucas's Theorem](./lucas.md).

## Extension: Non-coprime Moduli

### Two Equations

Suppose the two equations are $x \equiv a_1 \pmod{m_1}$ and $x \equiv a_2 \pmod{m_2}$.

Convert them into Diophantine equations: $x = m_1p + a_1 = m_2q + a_2$, where $p, q$ are integers. This gives $m_1p - m_2q = a_2 - a_1$.

By [Bézout's Identity](./bezouts.md), if $a_2 - a_1$ is not divisible by $\gcd(m_1, m_2)$, there is no solution.

Otherwise, we can find a feasible solution $(p, q)$ using the [Extended Euclidean Algorithm](./gcd.md).

The solution to the original system of two equations is $x \equiv b \pmod M$, where $b = m_1p + a_1$ and $M = \text{lcm}(m_1, m_2)$.

### Multiple Equations

Combine them pairwise using the method above.

## Practice Problems

- [[Template] Chinese Remainder Theorem (CRT) / Cao Chong Raises Pigs](https://www.luogu.com.cn/problem/P1495)
- [[Template] Extended Chinese Remainder Theorem](https://www.luogu.com.cn/problem/P4777)
- [「NOI2018」 Dragon Slayer](https://uoj.ac/problem/396)
- [「TJOI2009」 Guessing Numbers](https://www.luogu.com.cn/problem/P3868)

 **Some content on this page is translated from the blog post [Китайская теорема об остатках](http://e-maxx.ru/algo/chinese_theorem) and its English translation [Chinese Remainder Theorem](https://cp-algorithms.com/algebra/chinese-remainder-theorem.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
