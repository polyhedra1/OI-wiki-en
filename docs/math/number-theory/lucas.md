Prerequisites: [Modular Factorial](./factorial.md)

## Introduction

This article discusses how to compute large combinations modulo an integer. Combinations, also known as binomial coefficients, refer to the expression:

$$
\binom{n}{k} = \dfrac{n!}{k!(n-k)!}.
$$

When the problem size is small, combinations can be computed using the [recurrence formula](../combinatorics/combination.md#properties-of-combination-counts-binomial-corollaries) in $O(nk)$ time; or, under a sufficiently large prime modulus $p>n$, by computing the factorials of the numerator and denominator in $O(n)$ time. However, when the problem size is very large ($n\sim 10^{18}$), these methods are no longer applicable.

Based on Lucas's theorem and its generalization, this article discusses a method for computing combinations when the modulus is not too large ($m \sim 10^6$). More precisely, this method can be used whenever the sum of all prime powers in the unique factorization of the modulus $m=\prod p_i^{e_i}$ (i.e., $\sum p_i^{e_i}$) is on the order of $10^6$, because the preprocessing of the algorithm is roughly of this scale.

## Lucas's Theorem

First, we consider the case where the modulus is a prime $p$. In this case, we have Lucas's theorem:

???+ note "Lucas's Theorem"
    For a prime $p$, we have
    
    $$
    \binom{n}{k}\equiv \binom{\lfloor n/p\rfloor}{\lfloor k/p\rfloor}\binom{n\bmod p}{k\bmod p}\pmod p.
    $$
    
    where the binomial coefficient $\dbinom{n}{k}$ is defined to be $0$ when $n<k$.

??? note "Proof Using Generating Functions"
    Consider the value of $\displaystyle\binom{p}{n} \bmod p$. Since
    
    $$
    \binom{p}{n} = \frac{p!}{n!(p-n)!},
    $$
    
    when $n\neq 0,p$, the denominator contains no factor of $p$ while the numerator does, so the fraction must be a multiple of $p$, meaning its remainder modulo $p$ is $0$; when $n=0,p$, the fraction is simply $1$. Therefore,
    
    $$
    \binom{p}{n} \equiv [n=0\lor n=p] \pmod p.
    $$
    
    Let $f(x) = ax^n + bx^m$. In general, by the [binomial expansion](../combinatorics/combination.md#binomial-theorem) and [Fermat's little theorem](./fermat.md#fermats-little-theorem), we have
    
    $$
    \begin{aligned}
    (f(x))^p 
    &= \left(ax^n + bx^m\right)^p \\
    &= \sum_{k=0}^p\binom{p}{k}(ax^n)^k(bx^m)^{p-k}\\
    &\equiv a^px^{pn} + b^px^{pm} \\
    &\equiv a(x^p)^n+b(x^p)^m\\
    &= f(x^p) \pmod p.
    \end{aligned}
    $$
    
    where the congruence on the third line uses the conclusion established above, namely that the binomial coefficient is not a multiple of $p$ only when $k=0,p$.
    
    Using this conclusion, consider the binomial expansion:
    
    $$
    \begin{aligned}
    (1+x)^n &= (1+x)^{p\lfloor n/p\rfloor}(1+x)^{n\bmod p} \\
    &\equiv (1+x^p)^{\lfloor n/p\rfloor}(1+x)^{n\bmod p} \pmod p.
    \end{aligned}
    $$
    
    On the left-hand side, the coefficient of the term $x^k$ is
    
    $$
    \binom{n}{k}\bmod p.
    $$
    
    Now let us compute the coefficient of the term $x^k$ on the right-hand side. The degree of every term in the first factor must be a multiple of $p$, while the degree of every term in the second factor must be less than $p$. The decomposition of $k$ as a sum of two such parts is unique, given by division with remainder: $k=p\lfloor k/p\rfloor +(k\bmod p)$. Therefore, the first factor can only contribute its term of degree $p\lfloor k/p\rfloor$, and the second factor can only contribute its term of degree $k\bmod p$. Hence, the coefficient of $x^k$ on the right-hand side is the product of the coefficients of the terms contributed by the two factors:
    
    $$
    \binom{\lfloor n/p\rfloor}{\lfloor k/p\rfloor}\binom{n\bmod p}{k\bmod p}\bmod p.
    $$
    
    Equating the coefficients on both sides yields Lucas's theorem.

??? note "Proof Using Modular Factorial Results"
    Here we provide a proof based on results from [modular factorial](./factorial.md#case-of-prime-modulus), to make it easier to connect with the exLucas method discussed later. Given the binomial coefficient
    
    $$
    \binom{n}{k} = \dfrac{n!}{k!(n-k)!}.
    $$
    
    separating the powers of $p$ and the remaining factors in the factorial $n!$ gives the decomposition:
    
    $$
    n! = p^{\nu_p(n!)}(n!)_p.
    $$
    
    which gives the following expression for the binomial coefficient:
    
    $$
    \binom{n}{k} = p^{\nu_p(n!)-\nu_p(k!)-\nu_p((n-k)!)}\dfrac{(n!)_p}{(k!)_p((n-k)!)_p}.
    $$
    
    Both the exponent $\nu_p(n!)$ and the factorial remainder $(n!)_p\bmod p$ have recurrence formulas:
    
    $$
    \begin{aligned}
    \nu_p(n!) &= \lfloor n/p\rfloor+\nu_p( \lfloor n/p\rfloor!),\\
    (n!)_p &\equiv (-1)^{\lfloor n/p\rfloor}\cdot (n\bmod p)!\cdot (\lfloor n/p\rfloor!)_p\pmod p.
    \end{aligned}
    $$
    
    The former is a corollary of Legendre's formula, and the latter is a corollary of Wilson's theorem.
    
    Substituting the recurrence formulas into the expression for the binomial coefficient and simplifying yields:
    
    $$
    \begin{aligned}
    \binom{n}{k} &\equiv (-p)^{\lfloor n/p\rfloor-\lfloor k/p\rfloor-\lfloor(n-k)/p\rfloor}\cdot\dfrac{(n\bmod p)!}{(k\bmod p)!((n-k)\bmod p)!} \\
    &\quad \cdot p^{\nu_p(\lfloor n/p\rfloor!)-\nu_p(\lfloor k/p\rfloor!)-\nu_p(\lfloor(n-k)/p\rfloor!)}\dfrac{(\lfloor n/p\rfloor!)_p}{(\lfloor k/p\rfloor!)_p(\lfloor(n-k)/p\rfloor!)_p} \pmod p.
    \end{aligned}
    $$
    
    Now consider the value of $\lfloor n/p\rfloor-\lfloor k/p\rfloor-\lfloor(n-k)/p\rfloor$. Since we have
    
    $$
    \begin{aligned}
    n &= \lfloor n/p\rfloor p + (n\bmod p),\\
    k &= \lfloor k/p\rfloor p + (k\bmod p),\\
    n-k &= \lfloor (n-k)/p\rfloor p + ((n-k)\bmod p),\\
    \end{aligned}
    $$
    
    subtracting the last two equations from the first gives
    
    $$
    (\lfloor n/p\rfloor-\lfloor k/p\rfloor-\lfloor(n-k)/p\rfloor)p = (k\bmod p)+((n-k)\bmod p)-(n\bmod p).
    $$
    
    On the right-hand side, the sum of the first two terms is strictly less than $2p$, and the third term $n\bmod p$ is precisely the remainder of the sum of the first two terms. Thus, the right-hand side must be non-negative, less than $2p$, and a multiple of $p$, so it can only be $0$ or $p$. This means $\lfloor n/p\rfloor-\lfloor k/p\rfloor-\lfloor(n-k)/p\rfloor$ can only be $0$ or $1$:
    
    -   If it is $0$, then $(n\bmod p) = (k\bmod p)+((n-k)\bmod p)$ also holds. Therefore, the exponent of the first factor in the expression above is $0$, so that factor equals $1$; the second factor is simply $\dbinom{n\bmod p}{k\bmod p}$; and the third factor, by the earlier expansion (noting that $\lfloor(n-k)/p\rfloor=\lfloor n/p\rfloor-\lfloor k/p\rfloor$ in this case), equals $\dbinom{\lfloor n/p\rfloor}{\lfloor k/p\rfloor}$. Thus, Lucas's theorem holds.
    -   If it is $1$, then the exponent of the first factor is $1$, so that factor equals $0$, making the remainder of the binomial coefficient zero. Meanwhile, $\dbinom{n\bmod p}{k\bmod p}$ on the right-hand side of Lucas's theorem must also be zero, because in this case $(n\bmod p)<(k\bmod p)$ must hold; otherwise, we would have
    
        $$
        ((n-k)\bmod p) = p + (n\bmod p) - (k\bmod p) \ge p.
        $$
    
        which clearly contradicts the definition of the remainder.
    
    Combining both cases proves Lucas's theorem. This proof shows that when computing combinations modulo a prime, the results obtained by Lucas's theorem and by the exLucas algorithm are equivalent.

Lucas's theorem states that when the modulus is a prime $p$, computing a large combination can be reduced to computing smaller combinations. On the right-hand side, the first combination can be computed recursively until $k=0$; the second combination can be computed directly or precomputed in advance. Written in code, this becomes:

???+ example "Illustration"
    ```cpp
    long long Lucas(long long n, long long k, long long p) {
      if (k == 0) return 1;
      return (C(n % p, k % p, p) * Lucas(n / p, k / p, p)) % p;
    }
    ```

Here, `C(n, k, p)` is used to compute combinations of small size.

The recursion performs at most $O(\log_p n)$ steps, so the complexity of the algorithm is $O(f(p)+g(p)\log_p n)$, where $f(p)$ is the complexity of precomputing combinations and $g(p)$ is the complexity of computing a single combination.

### Reference Implementation

The reference implementation below precomputes factorials and their modular inverses up to $p$ in $O(p)$ time, and then computes a single combination in $O(1)$ time:

??? example "Reference Implementation"
    ```cpp
    #include <iostream>
    #include <vector>

    class BinomModPrime {
      int p;
      std::vector<int> fa, ifa;

      // Calculate binom(n, k) mod p for n, k < p.
      int calc(int n, int k) {
        if (n < k) return 0;
        long long res = fa[n];
        res = (res * ifa[k]) % p;
        res = (res * ifa[n - k]) % p;
        return res;
      }

     public:
      BinomModPrime(int p) : p(p), fa(p), ifa(p) {
        // Factorials mod p till p.
        fa[0] = 1;
        for (int i = 1; i < p; ++i) {
          fa[i] = (long long)fa[i - 1] * i % p;
        }
        // Inverse of factorials mod p till p.
        ifa[p - 1] = p - 1;  // Wilson's theorem.
        for (int i = p - 1; i; --i) {
          ifa[i - 1] = (long long)ifa[i] * i % p;
        }
      }

      // Calculate binom(n, k) mod p.
      int binomial(long long n, long long k) {
        long long res = 1;
        while (n || k) {
          res = (res * calc(n % p, k % p)) % p;
          n /= p;
          k /= p;
        }
        return res;
      }
    };

    int main() {
      int t, p;
      std::cin >> t >> p;
      BinomModPrime bm(p);
      for (; t; --t) {
        long long n, k;
        std::cin >> n >> k;
        std::cout << bm.binomial(n, k) << '\n';
      }
      return 0;
    }
    ```

The time complexity of this implementation is $O(p+T\log_p n)$, where $T$ is the number of queries.

## exLucas Algorithm

Lucas's theorem requires the modulus $p$ to be prime; when the modulus is not prime, the exLucas algorithm is needed. Despite its name, this algorithm does not actually use Lucas's theorem in practice. Its key step is [computing factorials modulo a prime power](./factorial.md). The second proof above points out its connection to Lucas's theorem.

### Prime Power Modulo Case

First, consider the case where the modulus is a prime power $p^\alpha$. Separating the powers of $p$ and the remaining factors in $n!$ yields the decomposition:

$$
n! = p^{\nu_p(n!)}(n!)_p.
$$

where $\nu_p(n!)$ is the exponent of $p$ in the prime factorization of $n!$, and $(n!)_p$ is clearly coprime to $p$. Therefore, the combination can be written as:

$$
\binom{n}{k} = p^{\nu_p(n!)-\nu_p(k!)-\nu_p((n-k)!)}\dfrac{(n!)_p}{(k!)_p((n-k)!)_p}.
$$

In this formula, terms like $\nu_p(n!)$ can be computed using [Legendre's formula](./factorial.md#legendres-formula), and terms like $(n!)_p$ can be computed using the [recurrence relation](./factorial.md#case-of-prime-power-modulus). Because the latter are coprime to $p^\alpha$, the modular inverse of the product in the denominator can be computed using the [extended Euclidean algorithm](./inverse.md#extended-euclidean-algorithm). The problem is thus solved.

Note that if the exponent satisfies $\nu_p(n!)-\nu_p(k!)-\nu_p((n-k)!)\ge\alpha$, the remainder must be zero, and no further computation is necessary.

### General Modulo Case

When $m$ is a general composite number, we first perform [prime factorization](./pollard-rho.md) on it:

$$
m = p_1^{\alpha_1}p_2^{\alpha_2}\cdots p_s^{\alpha_s}.
$$

Then, by computing the remainder of the combination $\dbinom{n}{k}$ modulo each $p_i^{\alpha_i}$ separately, we obtain $s$ congruences:

$$
\begin{cases}
\dbinom{n}{k} \equiv r_1 &\pmod{p_1^{\alpha_1}}, \\
\dbinom{n}{k} \equiv r_2 &\pmod{p_2^{\alpha_2}}, \\
\quad\quad\cdots\\
\dbinom{n}{k} \equiv r_s &\pmod{p_s^{\alpha_s}}.
\end{cases}
$$

Finally, we use the [Chinese Remainder Theorem](./crt.md) to find the remainder modulo $m$.

### Reference Implementation

Finally, here is a reference implementation for the template problem [Binomial Coefficients](https://loj.ac/p/181).

??? example "Reference Implementation"
    ```cpp
    #include <iostream>
    #include <vector>

    // Extended Euclid.
    void ex_gcd(int a, int b, int& x, int& y) {
      if (!b) {
        x = 1;
        y = 0;
      } else {
        ex_gcd(b, a % b, y, x);
        y -= a / b * x;
      }
    }

    // Inverse of a mod m.
    int inverse(int a, int m) {
      int x, y;
      ex_gcd(a, m, x, y);
      return (x % m + m) % m;
    }

    // Coefficient in CRT.
    int crt_coeff(int m_i, int m) {
      long long mm = m / m_i;
      mm *= inverse(mm, m_i);
      return mm % m;
    }

    // Binomial Coefficient Calculator Modulo Prime Power.
    class BinomModPrimePower {
      int p, a, pa;
      std::vector<int> f;

      // Obtain multiplicity of p in n!.
      long long nu(long long n) {
        long long count = 0;
        do {
          n /= p;
          count += n;
        } while (n);
        return count;
      }

      // Calculate (n!)_p mod pa.
      long long fact_mod(long long n) {
        bool neg = p != 2 || pa <= 4;
        long long res = 1;
        while (n > 1) {
          if ((n / pa) & neg) res = pa - res;
          res = res * f[n % pa] % pa;
          n /= p;
        }
        return res;
      }

     public:
      BinomModPrimePower(int p, int a, int pa) : p(p), a(a), pa(pa), f(pa) {
        // Pretreatment.
        f[0] = 1;
        for (int i = 1; i < pa; ++i) {
          f[i] = i % p ? (long long)f[i - 1] * i % pa : f[i - 1];
        }
      }

      // Calculate Binom(n, k) mod pa.
      int binomial(long long n, long long k) {
        if (k < 0 || k > n) return 0;
        long long v = nu(n) - nu(n - k) - nu(k);
        if (v >= a) return 0;
        auto res = fact_mod(n - k) * fact_mod(k) % pa;
        res = fact_mod(n) * inverse(res, pa) % pa;
        for (; v; --v) res *= p;
        return res % pa;
      }
    };

    // Binomial Coefficient Calculator.
    class BinomMod {
      int m;
      std::vector<BinomModPrimePower> bp;
      std::vector<long long> crt_m;

     public:
      BinomMod(int n) : m(n) {
        // Factorize.
        for (int p = 2; p * p <= n; ++p) {
          if (n % p == 0) {
            int a = 0, pa = 1;
            for (; n % p == 0; n /= p, ++a, pa *= p);
            bp.emplace_back(p, a, pa);
            crt_m.emplace_back(crt_coeff(pa, m));
          }
        }
        if (n > 1) {
          bp.emplace_back(n, 1, n);
          crt_m.emplace_back(crt_coeff(n, m));
        }
      }

      // Calculate Binom(n, k) mod m.
      int binomial(long long n, long long k) {
        long long res = 0;
        for (size_t i = 0; i != bp.size(); ++i) {
          res = (bp[i].binomial(n, k) * crt_m[i] + res) % m;
        }
        return res;
      }
    };

    int main() {
      int t, m;
      std::cin >> t >> m;
      BinomMod bm(m);
      for (; t; --t) {
        long long n, k;
        std::cin >> n >> k;
        std::cout << bm.binomial(n, k) << '\n';
      }
      return 0;
    }
    ```

During preprocessing, this algorithm factorizes the modulus $m$ into prime powers, and then for each $p^\alpha$ precomputes the product of all natural numbers from $1$ to $p^\alpha$ that are not multiples of $p$, as well as its corresponding coefficient when merging answers with the Chinese Remainder Theorem. The preprocessing time complexity is $O(\sqrt{m}+\sum_ip_i^{\alpha_i})$. For each query, the time complexity is $O(\log m+\sum_i\log_{p_i}n)$, where the two terms represent the complexity of computing modular inverses and the complexity of computing exponents and factorial remainders, respectively.

## Practice Problems

-   [Luogu3807 [Template] Lucas's Theorem](https://www.luogu.com.cn/problem/P3807)
-   [SDOI2010 Ancient Pig Script (Lucas's Theorem)](https://loj.ac/problem/10229)
-   [Luogu4720 [Template] Extended Lucas](https://www.luogu.com.cn/problem/P4720)
-   [Ceizenpok’s formula](http://codeforces.com/gym/100633/problem/J)
