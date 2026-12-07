author: iamtwz, Chrogeek, Enter-tainer, StudyingFather, aofall, CCXXXI, CoelacanthusHex, frank-xjh, Great-designer, greyqz, guodong2005, henrytbtrue, Ir1d, kZime, lihaoyu1234, Marcythm, MegaOwIer, Menci, nalemy, orzAtalod, ouuan, Persdre, segment-tree, ShaoChenHeng, shuzhouliu, sshwy, Struggler-q, Tiphereth-A, TrisolarisHD, Xeonacid, yuhuoji

## Definition

Euler's totient function, denoted as $\varphi(n)$, counts the number of positive integers less than or equal to $n$ that are coprime to $n$.

For example, $\varphi(1) = 1$.

When $n$ is a prime number, it is clear that $\varphi(n) = n - 1$.

## Properties

-   Euler's totient function is a [multiplicative function](./basic.md#multiplicative-function).

    That is, for any two integers $a, b$ such that $\gcd(a, b) = 1$, we have $\varphi(ab) = \varphi(a)\varphi(b)$.

    In particular, when $n$ is odd, $\varphi(2n) = \varphi(n)$.

    For the proof, see [Composition of Residue Systems](./basic.md#composition-of-residue-systems).

-   $n = \sum_{d \mid n}{\varphi(d)}$.

    ???+ note "Proof"
        This can be derived using knowledge of [Möbius Inversion](./mobius.md).
        
        Alternatively, consider this: if $\gcd(k, n) = d$, then $\gcd(\dfrac{k}{d},\dfrac{n}{d}) = 1$, where $k \le n$.
        
        If we let $f(x)$ be the number of integers $k$ such that $\gcd(k, n) = x$, then $n = \sum_{i = 1}^n{f(i)}$.
        
        Based on the proof above, we find that $f(x) = \varphi(\dfrac{n}{x})$, thus $n = \sum_{d \mid n}\varphi(\dfrac{n}{d})$. Noting the symmetry between divisors $d$ and $\dfrac{n}{d}$, the expression simplifies to $n = \sum_{d \mid n}\varphi(d)$.

-   If $n = p^k$, where $p$ is a prime, then $\varphi(n) = p^k - p^{k - 1}$.
    (This follows directly from the definition.)

-   By the Fundamental Theorem of Arithmetic, let $n = \prod_{i=1}^{s}p_i^{k_i}$, where $p_i$ are distinct primes. Then $\varphi(n) = n \times \prod_{i = 1}^s{\dfrac{p_i - 1}{p_i}}$.

    ???+ note "Proof"
        -   Lemma: Let $p$ be any prime, then $\varphi(p^k)=p^{k-1}\times(p-1)$.
        
            Proof: Clearly, among all numbers from $1$ to $p^k$, all numbers except the $p^{k-1}$ multiples of $p$ are coprime to $p^k$. Thus, $\varphi(p^k)=p^k-p^{k-1}=p^{k-1}\times(p-1)$. Q.E.D.
        
        Next, we prove $\varphi(n) = n \times \prod_{i = 1}^s{\dfrac{p_i - 1}{p_i}}$. By the Fundamental Theorem of Arithmetic and the multiplicative property of the $\varphi(x)$ function:
        
        $$
        \begin{aligned}
            \varphi(n) &= \prod_{i=1}^{s} \varphi(p_i^{k_i}) \\
            &= \prod_{i=1}^{s} (p_i-1)\times {p_i}^{k_i-1}\\
            &=\prod_{i=1}^{s} {p_i}^{k_i} \times(1 - \frac{1}{p_i})\\
            &=n~ \prod_{i=1}^{s} (1- \frac{1}{p_i})
            &\square
        \end{aligned}
        $$

-   For any positive integers $m, n$, $\varphi(mn)\varphi(\gcd(m,n))=\varphi(m)\varphi(n)\gcd(m,n)$.

    This can be calculated directly from the previous property.

## Implementation

If you only need to calculate the Euler's totient value for a single number, you can compute it directly from the definition while performing prime factorization. This process can be optimized using the [Pollard's Rho](./pollard-rho.md) algorithm.

???+ note "Reference Implementation"
    === "C++"
        ```cpp
        #include <cmath>
        
        int euler_phi(int n) {
          int ans = n;
          for (int i = 2; i * i <= n; i++)
            if (n % i == 0) {
              ans = ans / i * (i - 1);
              while (n % i == 0) n /= i;
            }
          if (n > 1) ans = ans / n * (n - 1);
          return ans;
        }
        ```
    
    === "Python"
        ```python
        import math
        
        
        def euler_phi(n):
            ans = n
            for i in range(2, math.isqrt(n) + 1):
                if n % i == 0:
                    ans = ans // i * (i - 1)
                    while n % i == 0:
                        n = n // i
            if n > 1:
                ans = ans // n * (n - 1)
            return ans
        ```

If you need the Euler's totient values for multiple numbers, you can use the linear sieve method mentioned later.

For details, see: [Sieve Methods for Euler's Totient Function](./sieve.md#sieve-methods-for-euler-s-totient-function)

## Applications

Euler's totient function is often used to simplify sums involving greatest common divisors. Some Chinese literature refers to this as **Euler Inversion**[^1].

Substituting $n=\gcd(a,b)$ into the identity

$$
n=\sum_{d \mid n}\varphi(d)
$$

we get

$$
\gcd(a,b) = \sum_{d \mid \gcd(a,b)}\varphi(d) = \sum_d [d \mid a][d \mid b]\varphi(d),
$$

where $[\cdot]$ is the Iverson bracket. Summing over this expression, we obtain

$$
\sum_{i=1}^n\gcd(i,n)=\sum_{d}\sum_{i=1}^n[d \mid i][d \mid n]\varphi(d)=\sum_d\left\lfloor\frac{n}{d}\right\rfloor[d \mid n]\varphi(d)=\sum_{d \mid n}\left\lfloor\frac{n}{d}\right\rfloor\varphi(d).
$$

The key observation here is that $\sum_{i=1}^n[d \mid i]=\lfloor\frac{n}{d}\rfloor$, meaning the number of integers $i$ between $1$ and $n$ that are divisible by $d$ is $\lfloor\frac{n}{d}\rfloor$.

Using this formula, one can iterate over divisors to compute the sum. For multiple queries, one can precompute the prefix sums of the Euler's totient function and use number-theoretic block decomposition (square root decomposition) to answer queries.

???+ note "[GCD SUM](https://www.luogu.com.cn/problem/P2398)"
    Given $n\le 100000$, calculate
    
    $$
    \sum_{i=1}^n\sum_{j=1}^n\gcd(i,j).
    $$
    
    ??? note "Approach"
        Following the derivation above, we can obtain
        
        $$
        \sum_{i=1}^n\sum_{j=1}^n\gcd(i,j) = \sum_{d=1}^n\left\lfloor\frac{n}{d}\right\rfloor^2\varphi(d).
        $$
        
        In this case, we need to compute the Euler's totient function from $1$ to $n$, which can be done in $O(n)$ using a linear sieve.

## Euler's Theorem

A theorem closely related to Euler's totient function is Euler's Theorem, which states:

If $\gcd(a, m) = 1$, then $a^{\varphi(m)} \equiv 1 \pmod{m}$.

### Extended Euler's Theorem

There is also an Extended Euler's Theorem, used to handle general cases of $a$ and $m$:

$$
a^b\equiv
\begin{cases}
a^{b\bmod\varphi(m)},\,&\gcd(a,\,m)=1\\
a^b,&\gcd(a,\,m)\ne1,\,b<\varphi(m)\\
a^{b\bmod\varphi(m)+\varphi(m)},&\gcd(a,\,m)\ne1,\,b\ge\varphi(m)
\end{cases}
\pmod m
$$

For proofs and practice problems, see [Euler's Theorem](./fermat.md).

## Practice Problems

-   [SPOJ ETF. Euler Totient Function](http://www.spoj.com/problems/ETF/)
-   [UVa 10179. Irreducible Basic Fractions](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1120)
-   [UVa 10299. Relatives](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1240)
-   [UVa 11327. Enumerating Rational Numbers](http://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2302)
-   [TIMUS 1673. Admission to Exam](http://acm.timus.ru/problem.aspx?space=1&num=1673)
-   [Luogu P1390 Sum of GCDs](https://www.luogu.com.cn/problem/P1390)
-   [Luogu P2155 [SDOI2008] Princess Salad's Confusion](https://www.luogu.com.cn/problem/P2155)
-   [Luogu P2568 GCD](https://www.luogu.com.cn/problem/P2568)

## References and Notes

[^1]: This terminology is not found in academic journals or international forums; caution should be exercised when using it.
