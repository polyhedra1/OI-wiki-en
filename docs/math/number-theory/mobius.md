author: hydingsy, hyp1231, ranwen, 383494

Prerequisites: [Square Root Decomposition](./sqrt-decomposition.md), [Dirichlet Convolution](./dirichlet.md#dirichlet-convolution)

Möbius inversion is an important topic in number theory. For certain functions $f(n)$ whose values are difficult to compute directly, but whose multiple sums or divisor sums $g(n)$ are easy to evaluate, Möbius inversion can be used to simplify the computation and find the values of $f(n)$.

## Möbius Function

The Möbius function is defined as

$$
\mu(n)=
\begin{cases}
1,&n=1,\\
0,&n\text{ is divisible by a square }>1,\\
(-1)^k,&n\text{ is the product of }k\text{ distinct primes}.\\
\end{cases}
$$

Specifically, suppose the prime factorization of a positive integer $n$ is $n=\prod_{i=1}^kp_i^{e_i}$, where $p_i$ are prime numbers and $e_i$ are positive integers. Then the three cases correspond to:

1. $\mu(1) = 1$;
2. If there exists some $i$ such that $e_i > 1$, meaning any prime factor appears more than once, then $\mu(n)=0$;
3. Otherwise, $e_i = 1$ for all $i$, meaning each prime factor appears at most once, then $\mu(n)=(-1)^k$, where $k$ is the number of distinct prime factors.

### Properties

It is easy to verify from the definition that the Möbius function $\mu(n)$ is a multiplicative function, but not a completely multiplicative function. Beyond this, its most important property is the following identity:

???+ note "Property"
    For any positive integer $n$, we have
    
    $$
    \sum_{d\mid n}\mu(d) = [n = 1] =
    \begin{cases}
    1,&n=1,\\
    0,&n\neq 1.\\
    \end{cases}
    $$
    
    where $[\cdot]$ is the Iverson bracket.
    
    ??? note "Proof"
        Let $n=\prod_{i=1}^kp_i^{e_i}$, and let $n' = \prod_{i=1}^kp_i$. According to the [Binomial Theorem](../combinatorics/combination.md#binomial-theorem), we have
        
        $$
        \sum_{d\mid n}\mu(d) = \sum_{d\mid n'}\mu(d) = \sum_{i=0}^k\binom{k}{i}(-1)^i = (1 + (-1))^k = [k = 0] = [n = 1].
        $$

Using Dirichlet convolution, this expression can be written as $\varepsilon = 1 * \mu$. That is, the Möbius function is the Dirichlet inverse of the constant function $1$.

This property has a very common application:

$$
[i\perp j] = [\gcd(i,j) = 1] = \sum_{d\mid\gcd(i,j)} \mu(d) = \sum_{d}[d\mid i][d\mid j]\mu(d).
$$

It transforms the condition of coprimality into a summation involving the Möbius function, facilitating further derivations.

### Computation

If we need to compute the value of the Möbius function $\mu(n)$ for a single $n$, we can use its [prime factorization](./pollard-rho.md). For example, when $n$ is not too large, $\mu(n)$ can be computed in $O(\sqrt{n})$ time.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        int mu(int n) {
          int res = 1;
          for (int i = 2; i * i <= n; ++i) {
            if (n % i == 0) {
              n /= i;
              // Check if square-free.
              if (n % i == 0) return 0;
              res = -res;
            }
          }
          // The remaining factor must be prime.
          if (n > 1) res = -res;
          return res;
        }
        ```
    
    === "Python"
        ```python
        def mu(n):
            res = 1
            i = 2
            while i * i <= n:
                if n % i == 0:
                    n //= i
                    # Check if square-free
                    if n % i == 0:
                        return 0
                    res = -res
                i += 1
            # The remaining factor must be prime
            if n > 1:
                res = -res
            return res

        ```

If we need to precompute the values of $\mu(n)$ for the first $n$ positive integers, we can use the fact that it is a multiplicative function and compute it in $O(n)$ time via a [Linear Sieve](./sieve.md#sieving-mobius-function).

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        std::vector<int> get_mu(int n) {
          std::vector<int> mu(n + 1), primes;
          std::vector<bool> not_prime(n + 1);
          primes.reserve(n);
          mu[1] = 1;
          for (int x = 2; x <= n; ++x) {
            if (!not_prime[x]) {
              primes.push_back(x);
              mu[x] = -1;
            }
            for (int p : primes) {
              if (x * p > n) break;
              not_prime[x * p] = true;
              if (x % p == 0) {
                mu[x * p] = 0;
                break;
              } else {
                mu[x * p] = -mu[x];
              }
            }
          }
          return mu;
        }
        ```
    
    === "Python"
        ```python
        def get_mu(n):
            mu = [0] * (n + 1)
            primes = []
            not_prime = [False] * (n + 1)

            mu[1] = 1
            for x in range(2, n + 1):
                if not not_prime[x]:
                    primes.append(x)
                    mu[x] = -1
                for p in primes:
                    if x * p > n:
                        break
                    not_prime[x * p] = True
                    if x % p == 0:
                        mu[x * p] = 0
                        break
                    else:
                        mu[x * p] = -mu[x]
            return mu

        ```

## Möbius Inversion

The most important application of the Möbius function is Möbius inversion.

???+ note "Möbius Inversion"
    Let $f(n)$ and $g(n)$ be two number-theoretic functions. Then,
    
    $$
    f(n) = \sum_{d\mid n}g(d) \iff g(n) = \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)f(d).
    $$
    
    ??? note "Proof 1"
        Verifying directly, we have:
        
        $$
        \begin{aligned}
        \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)f(d)
        &= \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)\sum_{k\mid d}g(k)\\
        &= \sum_{k\mid n}g(k)\sum_d[k\mid d\mid n]\mu\left(\dfrac{n}{d}\right)\\
        &= \sum_{k\mid n}g(k)\sum_{d\mid n}\left[\frac{n}{d}\mid\frac{n}{k}\right]\mu\left(\dfrac{n}{d}\right)\\
        &= \sum_{k\mid n}g(k)\left[\frac{n}{k} = 1\right] \\
        &= g(n).
        \end{aligned}
        $$
        
        The key step in transforming the formula is swapping the order of summation and noting that $k\mid d\mid n$ is equivalent to $\dfrac{n}{d}\mid\dfrac{n}{k}$. The second-to-last equality is equivalent to summing the Möbius function over the divisors $\dfrac{n}{d}$ of $\dfrac{n}{k}$, which equals $\left[\dfrac{n}{k} = 1\right]$. This expression is non-zero only at $n=k$, finally yielding $g(n)$.
    
    ??? note "Proof 2"
        Using Dirichlet convolution, the proposition is equivalent to
        
        $$
        f = 1 * g \iff g = \mu * f.
        $$
        
        Using $1 * \mu = \varepsilon$, convolving both sides of the left equation with $\mu$ yields
        
        $$
        f * \mu = (1 * g) * \mu = (1 * \mu) * g = \varepsilon * g = g.
        $$

In summations of number-theoretic functions involving various divisibility relations, Möbius inversion is a powerful transformation tool.

???+ example "Examples"
    1.  The [Euler's totient function](./euler-totient.md) $\varphi(n)$ satisfies the relation $n = \sum_{d\mid n}\varphi(d)$, which is $\mathrm{id}=1*\varphi$. Inverting it gives $\varphi = \mu * \mathrm{id}$, meaning
    
        $$
        \varphi(n) = \sum_{d\mid n}d\mu\left(\dfrac{n}{d}\right).
        $$
    2.  The divisor function $\sigma_k(n) = \sum_{d\mid n}d^k$, which is $\sigma_k = 1 * \mathrm{id}_k$. Inverting it gives $\mathrm{id}_k = \mu * \sigma_k$, meaning
    
        $$
        n^k = \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)\sigma_k(d).
        $$
    3.  The number of distinct prime factors function $\omega(n)=\sum_{d\mid n}[d\in\mathbf P]$, which is $\omega = 1* \mathbf{1}_{\mathbf P}$, where $\mathbf{1}_{\mathbf P}$ is the indicator function of the set of primes $\mathbf P$. Inverting it gives $\mathbf{1}_{\mathbf P} = \mu * \omega$, meaning
    
        $$
        [n\in\mathbf P] = \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)\omega(d).
        $$
    4.  Consider the number-theoretic function $\Lambda(n)$ satisfying $\log n = \sum_{d\mid n}\Lambda(d)$. This is the Möbius inversion of the logarithm function, also known as the von Mangoldt function:
    
        $$
        \Lambda(n) = \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)\log d = 
        \begin{cases}
        \log p, & n = p^e,~p\in\mathbf P,~e\in\mathbf N_+, \\
        0, &\text{otherwise}.
        \end{cases}
        $$

??? note "Appendix: Proof of the Expression for $\Lambda(n)$"
    For a prime power $n=p^e~(e\in\mathbf N_+)$, we have
    
    $$
    \Lambda(n) = \sum_{i=0}^e\mu(p^{e-i})\log p^i = \log p^{e} - \log p^{e-1} = \log p.
    $$
    
    For $n=1$, we clearly have $\Lambda(n)=\log 1=0$. For other composite numbers $n$, we have
    
    $$
    \Lambda(n) = \sum_{d\mid n}\mu(d)(\log n-\log d) = \left(\sum_{d\mid n}\mu(d)\right)\log n-\sum_{d\mid n}\mu(d)\log d.
    $$
    
    According to the properties of the Möbius function, the coefficient of the $\log n$ term is $[n=1]=0$. For the subsequent term, we can further decompose $d$ into a product of prime factors. For any prime $p\mid n$, let $n=p^em$ and $p\perp m$ (since $n$ is not a prime power, $m>1$), and consider the coefficient of $\log p$ (only square-free $d$ contribute):
    
    $$
    -\sum_{p\mid d\mid n}\mu(d) = -\sum_{d'\mid m}\mu(pd') = \sum_{d'\mid m}\mu(d') = [m=1]=0.
    $$
    
    Thus, for any composite number $n$ with more than one prime factor, $\Lambda(n)=0$.

### Extended Forms

In addition to the basic form above, Möbius inversion has several common extended forms. First, we can consider its multiple sum form.

???+ note "Extension 1"
    Let $f(n)$ and $g(n)$ be two number-theoretic functions. Then,
    
    $$
    f(n) = \sum_{n\mid d}g(d) \iff g(n) = \sum_{n\mid d}\mu\left(\dfrac{d}{n}\right)f(d).
    $$
    
    ??? note "Proof"
        Verifying directly, we have:
        
        $$
        \begin{aligned}
        \sum_{n\mid d}\mu\left(\dfrac{d}{n}\right)f(d)
        &= \sum_{n\mid d}\mu\left(\dfrac{d}{n}\right)\sum_{d\mid k}g(k)\\
        &= \sum_{n\mid k}g(k)\sum_{d}[n\mid d\mid k]\mu\left(\dfrac{d}{n}\right)\\
        &= \sum_{n\mid k}g(k)\sum_{n\mid d}\left[\dfrac{d}{n}\mid\dfrac{k}{n}\right]\mu\left(\dfrac{d}{n}\right)\\
        &= \sum_{n\mid k}g(k)\left[\dfrac{k}{n}=1\right]\\
        &= g(n).
        \end{aligned}
        $$
        
        This is completely dual to the derivation of the basic form.

Secondly, Möbius inversion is not restricted to addition; it actually holds for operations in any [Abel group](../algebra/basic.md#groups). For example, it has the following multiplicative form:

???+ note "Extension 2"
    Let $f(n)$ and $g(n)$ be two number-theoretic functions. Then,
    
    $$
    f(n) = \prod_{d\mid n}g(d) \iff g(n) = \prod_{d\mid n}f(d)^{\mu(n/d)}.
    $$
    
    ??? note "Proof"
        Verifying directly, we have:
        
        $$
        \begin{aligned}
        \prod_{d\mid n}f(d)^{\mu(n/d)}
        &= \prod_{d\mid n}\left(\prod_{k\mid d}g(k)\right)^{\mu(n/d)}\\
        &= \prod_{k\mid n}g(k)\uparrow\left(\sum_d[k\mid d\mid n]\mu\left(\dfrac{n}{d}\right)\right)\\
        &= \prod_{k\mid n}g(k)\uparrow\left(\sum_{d\mid n}\left[\frac{n}{d}\mid\frac{n}{k}\right]\mu\left(\dfrac{n}{d}\right)\right)\\
        &= \prod_{k\mid n}g(k)\uparrow\left[\frac{n}{k} = 1\right] \\
        &= g(n).
        \end{aligned}
        $$
        
        Here, $a\uparrow b = a^b$ is the Knuth up-arrow notation. Comparing with the proof of the basic form, we can see that the only difference is that addition is replaced by multiplication, and multiplication is replaced by exponentiation.

From the perspective of Dirichlet convolution, Möbius inversion simply exploits the fact that "the Möbius function is the Dirichlet inverse of the constant function". It is easy to imagine that relations similar to Möbius inversion hold equally for general [Dirichlet inverses](./dirichlet.md#dirichlet-convolution).

???+ note "Extension 3"
    Let $f(n)$, $g(n)$, and $\alpha(n)$ be number-theoretic functions, and let $\alpha^{-1}(n)$ be the Dirichlet inverse of $\alpha(n)$, i.e.,
    
    $$
    [n=1] = \sum_{d\mid n}\alpha\left(\dfrac{n}{d}\right)\alpha^{-1}(d).
    $$
    
    Then,
    
    $$
    f(n) = \sum_{d\mid n}\alpha\left(\dfrac{n}{d}\right)g(d) \iff g(n) = \sum_{d\mid n}\alpha^{-1}\left(\dfrac{n}{d}\right)f(d).
    $$
    
    ??? note "Proof"
        Verifying directly, we have:
        
        $$
        \begin{aligned}
        \sum_{d\mid n}\alpha^{-1}\left(\dfrac{n}{d}\right)f(d)
        &= \sum_{d\mid n}\alpha^{-1}\left(\dfrac{n}{d}\right)\sum_{k\mid d}\alpha\left(\dfrac{d}{k}\right)g(k)\\
        &= \sum_{k\mid n}g(k)\sum_d[k\mid d\mid n]\alpha\left(\dfrac{d}{k}\right)\alpha^{-1}\left(\dfrac{n}{d}\right)\\
        &= \sum_{k\mid n}g(k)\sum_{d\mid n}\left[\frac{n}{d}\mid\frac{n}{k}\right]\alpha\left(\dfrac{d}{k}\right)\alpha^{-1}\left(\dfrac{n/k}{d/k}\right)\\
        &= \sum_{k\mid n}g(k)\left[\frac{n}{k} = 1\right] \\
        &= g(n).
        \end{aligned}
        $$
        
        Compared to the proof of the basic form, we only need to replace the second-to-last equality with the definition of the Dirichlet inverse.

???+ note "Corollary"
    Let $f(n)$ and $g(n)$ be number-theoretic functions, and let $t(n)$ be a completely multiplicative function. Then,
    
    $$
    f(n) = \sum_{d\mid n}t\left(\dfrac{n}{d}\right)g(d) \iff g(n) = \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)t\left(\dfrac{n}{d}\right)f(d).
    $$
    
    ??? note "Proof"
        From the [properties](./dirichlet.md#properties) of Dirichlet convolution, for a completely multiplicative function $t(n)$, its Dirichlet inverse is $\mu(n)t(n)$.

Finally, Möbius inversion can also be generalized to complex-valued functions on $[1,+\infty)$, rather than being limited to number-theoretic functions. The basic form of Möbius inversion can be seen as a special case where complex-valued functions evaluate to zero at all non-integer points.

???+ note "Extension 4"
    Let $F(x)$ and $G(x)$ be complex-valued functions on $[1,+\infty)$. Then,
    
    $$
    F(x) = \sum_{n = 1}^{\lfloor x\rfloor}G\left(\dfrac{x}{n}\right) \iff G(x) = \sum_{n = 1}^{\lfloor x\rfloor}\mu(n)F\left(\dfrac{x}{n}\right).
    $$
    
    ??? note "Proof"
        We can extend the definitions of $F$ and $G$ such that $F(x)=G(x)=0$ whenever $x < 1$. Then the proposition is equivalent to:
        
        $$
        F(x) = \sum_n G\left(\dfrac{x}{n}\right) \iff G(x) = \sum_n \mu(n)F\left(\dfrac{x}{n}\right).
        $$
        
        These summations are all over $n\in\mathbf N_+$.
        
        Verifying directly, we have:
        
        $$
        \begin{aligned}
        \sum_n \mu(n)F\left(\dfrac{x}{n}\right)
        &= \sum_n\mu(n)\sum_d G\left(\dfrac{x/n}{d}\right)\\
        &= \sum_k G\left(\dfrac{x}{k}\right)\sum_{n\mid k}\mu(n)\\
        &= \sum_k G\left(\dfrac{x}{k}\right)[k=1]\\
        &= G(x).
        \end{aligned}
        $$
        
        where to obtain the second equality, we set $k = nd$.

???+ note "Corollary"
    Let $f(n)$ and $g(n)$ be number-theoretic functions. Then,
    
    $$
    f(n) = \sum_{k=1}^ng\left(\left\lfloor\dfrac{n}{k}\right\rfloor\right) \iff g(n)=\sum_{k=1}^n\mu(k)f\left(\left\lfloor\dfrac{n}{k}\right\rfloor\right).
    $$
    
    ??? note "Proof"
        We simply choose $F(x)=f(\lfloor x\rfloor)$ and $G(x)=g(\lfloor x\rfloor)$.

These extended forms can be combined with one another to yield even more complex inversion relations.

### Dirichlet Prefix Sum

Prerequisites: [Prefix Sum and Difference](../../basic/prefix-sum.md)

Consider the basic form of the Möbius inversion relation:

$$
f(n) = \sum_{d\mid n}g(d) \iff g(n) = \sum_{d\mid n}\mu\left(\dfrac{n}{d}\right)f(d).
$$

In the left-hand side equation, the value of $f(n)$ is the sum of the values of $g$ over all divisors of $n$. If we understand $a \mid b$ as $a$ coming before $b$, then $f(n)$ can be understood in some sense as the prefix sum of $g(n)$. Therefore, in the domestic competitive programming community, the process of finding $\{f(k)\}_{k=1}^n$ from $\{g(k)\}_{k=1}^n$ is also called **Dirichlet Prefix Sum**, and the corresponding inverse process is called Dirichlet Difference. Most of these methods appear in scenarios where we need to preprocess the values of a number-theoretic function at the first $N$ points.

Next, let's discuss the computation of the Dirichlet prefix sum. If we treat each prime number as a dimension, this is a form of high-dimensional prefix sum. Recall the [Prefix Sums along Each Dimension](../../basic/prefix-sum.md#dimension-by-dimension-prefix-sum) algorithm for high-dimensional prefix sums: iterate through all dimensions one by one, and accumulate the value of each position into its successor positions in that dimension. For number-theoretic functions, this is equivalent to iterating through all prime numbers $p$ from smallest to largest, and accumulating the function value at $n$ into $np$. This is consistent with the traversal order of the [Eratosthenes Sieve](./sieve.md#sieve-of-eratosthenes). Therefore, this algorithm can compute the Dirichlet prefix sum of a sequence of length $n$ in $O(n \log \log n)$ time. Similarly, using dimension-by-dimension differences, the Dirichlet difference of the sequence can be computed within the same time complexity.

???+ example "Reference Implementation"
    === "Dirichlet Prefix Sum"
        ```cpp
        std::vector<int> dirichlet_presum(const std::vector<int>& g) {
          int n = g.size() - 1;
          std::vector<int> f(g);
          std::vector<bool> vis(n + 1);
          for (int x = 2; x <= n; ++x) {
            if (vis[x]) continue;
            for (int y = 1, xy = x; xy <= n; ++y, xy += x) {
              vis[xy] = true;
              f[xy] += f[y];
            }
          }
          return f;
        }
        ```
    
    === "Dirichlet Difference"
        ```cpp
        std::vector<int> dirichlet_diff(const std::vector<int>& f) {
          int n = f.size() - 1;
          std::vector<int> g(f);
          std::vector<int> vis(n + 1);
          for (int x = 2; x <= n; ++x) {
            if (vis[x]) continue;
            for (int y = n / x, xy = x * y; y; --y, xy -= x) {
              vis[xy] = true;
              g[xy] -= g[y];
            }
          }
          return g;
        }
        ```

This computational method can be generalized to extended forms such as multiple sums (Extension 1), product forms (Extension 2), and replacing constant functions with completely multiplicative functions (corollary of Extension 3).

## Example Problems

This section demonstrates the application methods of Möbius inversion and some common transformation techniques through example problems. First, let's familiarize ourselves with the basic technique of handling the greatest common divisor condition in summation formulas through an example.

???+ example "[Luogu P2522 [HAOI 2011] Problem b](https://www.luogu.com.cn/problem/P2522)"
    $T$ test cases. For each test case, compute the value of:
    
    $$
    \sum_{i=x}^{n}\sum_{j=y}^{m}[\gcd(i,j)=k].
    $$
    
    Constraints: $1 \le T, x, y, n, m, k \le 5 \times 10^4$.
    
    ??? note "Solution"
        According to the principle of inclusion-exclusion, the original expression can be divided into $4$ blocks to process, and each block has the form:
        
        $$
        f(n,m,k)=\sum_{i=1}^{n}\sum_{j=1}^{m}[\gcd(i,j)=k].
        $$
        
        For such expressions, the standard derivation process follows: factoring out the common divisor, applying the properties of the Möbius function, and swapping the order of summation.
        
        First, since $i$ and $j$ can only take multiples of $k$, we can factor out this common divisor first—which is equivalent to substituting $i = ki'$ and $j = kj'$, yielding:
        
        $$
        f(n,m,k)=\sum_{i=1}^{\lfloor n/k\rfloor}\sum_{j=1}^{\lfloor m/k\rfloor}[\gcd(i,j)=1].
        $$
        
        Then, using the property of the Möbius function:
        
        $$
        [\gcd(i,j)=1] = \sum_{d\mid\gcd(i,j)}\mu(d) = \sum_d[d\mid i][d\mid j]\mu(d).
        $$
        
        Substituting this into the expression and swapping the order of summation gives:
        
        $$
        f(n,m,k)=\sum_d\mu(d)\left(\sum_{i=1}^{\lfloor n/k\rfloor}[d\mid i]\right)\left(\sum_{j=1}^{\lfloor m/k\rfloor}[d\mid j]\right).
        $$
        
        The advantage of this operation is that when $d$ is fixed, the terms involving $i$ and $j$ in the summation are separated and can be summed independently. Next, since
        
        $$
        \sum_{i=1}^{\lfloor n/k\rfloor}[d\mid i] = \left\lfloor\dfrac{\lfloor n/k\rfloor}{d}\right\rfloor,~\sum_{j=1}^{\lfloor m/k\rfloor}[d\mid j]=\left\lfloor\dfrac{\lfloor m/k\rfloor}{d}\right\rfloor,
        $$
        
        we have
        
        $$
        f(n,m,k)=\sum_d\mu(d)\left\lfloor\dfrac{\lfloor n/k\rfloor}{d}\right\rfloor\left\lfloor\dfrac{\lfloor m/k\rfloor}{d}\right\rfloor.
        $$
        
        After preprocessing $\mu(d)$ using a linear sieve and computing its prefix sums, we can solve it using number-theoretic block division (integer division rounding). The total time complexity is $O(N + T\sqrt{N})$, where $N$ is the upper bound of $n, m$, and $T$ is the number of test cases.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;
        constexpr int N = 50000;
        int mu[N + 5], p[N + 5];
        bool flg[N + 5];
        
        void init() {
          int tot = 0;
          mu[1] = 1;
          for (int i = 2; i <= N; ++i) {
            if (!flg[i]) {
              p[++tot] = i;
              mu[i] = -1;
            }
            for (int j = 1; j <= tot && i * p[j] <= N; ++j) {
              flg[i * p[j]] = true;
              if (i % p[j] == 0) {
                mu[i * p[j]] = 0;
                break;
              }
              mu[i * p[j]] = -mu[i];
            }
          }
          for (int i = 1; i <= N; ++i) mu[i] += mu[i - 1];
        }
        
        int solve(int n, int m) {
          int res = 0;
          for (int i = 1, j; i <= min(n, m); i = j + 1) {
            j = min(n / (n / i), m / (m / i));
            res += (mu[j] - mu[i - 1]) * (n / i) * (m / i);  // Derived formula
          }
          return res;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          int T, a, b, c, d, k;
          init();  // Preprocess mu array
          cin >> T;
          for (int i = 1; i <= T; i++) {
            cin >> a >> b >> c >> d >> k;
            // According to the principle of inclusion-exclusion, the answer for 1<=x<=b && 1<=y<=d minus the answer for 1<=x<=b && 1<=y<=c-1
            //   plus the answer for 1<=x<=a-1 && 1<=y<=d and the answer for 1<=x<=a-1 && 1<=y<=c-1
            //   gives the answer for a<=x<=b && c<=y<=d
            // If you don't understand this step, you can draw a coordinate graph to understand it
            cout << solve(b / k, d / k) - solve(b / k, (c - 1) / k) -
                        solve((a - 1) / k, d / k) + solve((a - 1) / k, (c - 1) / k)
                 << '\n';
          }
          return 0;
        }
        ```

The next two example problems demonstrate the method of enumerating common divisors and using the [Sieve Method](./sieve.md#general-multiplicative-functions) to compute the values of general multiplicative functions.

???+ example "[SPOJ LCMSUM](https://www.spoj.com/problems/LCMSUM/)"
    $T$ test cases. For each test case, compute the value of:
    
    $$
    \sum_{i=1}^n \operatorname{lcm}(i,n).
    $$
    
    Constraints: $1 \le T \le 3 \times 10^5, ~ 1 \le n \le 10^6$.
    
    ??? note "Solution 1"
        The problem provides the least common multiple, but the greatest common divisor is often easier to handle. Therefore, we first transform it:
        
        $$
        f(n)=\sum_{i=1}^n \operatorname{lcm}(i,n) = \sum_{i=1}^n \frac{i\cdot n}{\gcd(i,n)}.
        $$
        
        Factor out $n$ and enumerate the greatest common divisor $k$:
        
        $$
        f(n)=n\sum_{k\mid n}\sum_{i=1}^n\dfrac{i}{k}[\gcd(i,n)=k].
        $$
        
        For the inner summation, this is the most common case containing the greatest common divisor. Repeating the standard processing flow, we get:
        
        $$
        \begin{aligned}
        f(n) &= n\sum_{k\mid n}\sum_{i=1}^{n/k}i\left[\gcd\left(i,\dfrac{n}{k}\right)=1\right]\\
        &= n\sum_{k\mid n}\sum_{i=1}^{n/k}i\sum_d\mu(d)[d\mid i]\left[d\mid \dfrac{n}{k}\right]\\
        &= n\sum_{k\mid n}\sum_d\mu(d)\left[d\mid \dfrac{n}{k}\right]\left(\sum_{i=1}^{n/k}i[d\mid i]\right).
        \end{aligned}
        $$
        
        Again, the summation with respect to $i$ is separated from the rest and can be handled individually. The final summation is actually an arithmetic progression sum: (let $i = di'$)
        
        $$
        \sum_{i=1}^{n/k}i[d\mid i] = d\frac{1}{2}\left(\dfrac{n}{kd}+1\right)\dfrac{n}{kd}=:dG\left(\dfrac{n}{kd}\right).
        $$
        
        From this, we obtain the following expression:
        
        $$
        f(n) = n\sum_{k\mid n}\sum_d\mu(d)\left[d\mid \dfrac{n}{k}\right]dG\left(\dfrac{n}{kd}\right).
        $$
        
        After enumerating common divisors, double summations of this form are very common. For this, there is also a fixed solution method: set the product as a new variable $\ell = kd$, and swap the order of summation once more. Since $d \mid (n/k)$ is equivalent to $d \mid \ell \mid n$, the original expression transforms into:
        
        $$
        f(n) = n\sum_{\ell\mid n}G\left(\dfrac{n}{\ell}\right)\sum_{d\mid\ell}\mu(d)d.
        $$
        
        Let $F(\ell) = \sum_{d \mid \ell} \mu(d)d$, then the original expression takes the form:
        
        $$
        f(n) = n\sum_{\ell\mid n}G\left(\dfrac{n}{\ell}\right)F(\ell).
        $$
        
        Because $\mu(d)d$ is a multiplicative function, its convolution $F(n)$ with the constant function $1$ is also a multiplicative function. Although the above expression presents the summation in the form of a Dirichlet convolution, $G(n)$ is not a multiplicative function, so the overall summation is not multiplicative. However, $G(n)$ is a polynomial, so it is actually a linear combination of several completely multiplicative functions. Therefore, we have
        
        $$
        f(n) = \dfrac{1}{2}n\left(\sum_{\ell\mid n}\left(\dfrac{n}{\ell}\right)^2F(\ell) + \sum_{\ell\mid n}\dfrac{n}{\ell}F(\ell)\right).
        $$
        
        Both terms (excluding coefficients) are multiplicative functions, which can be directly preprocessed using a linear sieve (alternatively, after linearly sieving the inner function, we can preprocess it in $O(n \log \log n)$ time using a Dirichlet prefix sum). Specifically, let
        
        $$
        H_s(n) = \sum_{\ell\mid n}\left(\dfrac{n}{\ell}\right)^sF(\ell),~s=1,2.
        $$
        
        To derive their expressions, we only need to determine their values at prime powers. To this end, for a prime $p$ and a positive exponent $e$, we have
        
        $$
        \begin{aligned}
        F(p^e) &= \mu(1) + \mu(p)p + \sum_{j=2}^e\mu(p^j)p^j = 1-p,\\
        H_s(p^e) &= (p^e)^{s}F(1) + \sum_{j=1}^e(p^{e-j})^sF(p^j) = p^{es} + (1-p)\dfrac{1-p^{es}}{1-p^s},~s=1,2.
        \end{aligned}
        $$
        
        In particular, $H_1(p^e) = 1$ is a constant function, while
        
        $$
        H_2(p^e) = p^{2e} + (1-p)\dfrac{1-p^{2e}}{1-p^2} = H_2(p^{e-1}) + p^{2e} - p^{2e-1}.
        $$
        
        This can be easily solved using a linear sieve. After preprocessing $H_2(n)$ with a linear sieve, a single query can be answered in $O(1)$ time via the expression $f(n) = (n/2)(H_2(n) + 1)$. The total time complexity is $O(N + T)$, where $N$ is the upper bound of $n$, and $T$ is the number of test cases.
        
        In the reference implementation, taking advantage of the special properties of this problem's expression, further derivation of the linear sieve part is done, which is not strictly necessary. Using only the values at prime powers, preprocessing can still be completed in $O(N)$ time. These derivations are detailed in Solution 2.
    
    ??? note "Solution 2"
        For this problem, there is a more flexible approach. As seen from Solution 1,
        
        $$
        f(n) = n\sum_{k\mid n}\sum_{i=1}^{n/k}i\left[\gcd\left(i,\dfrac{n}{k}\right)=1\right] = n\sum_{k\mid n}F\left(\dfrac{n}{k}\right).
        $$
        
        If we do not continue with Möbius inversion at this step, but instead observe that the subsequent summation is actually the sum of integers not exceeding $d = n/k$ and coprime to it. For $d > 1$, because integers coprime to $d$ appear in pairs—meaning $i$ and $d-i$ are simultaneously coprime to $d$—we have
        
        $$
        F(d)=\sum_{i=1}^{d}i[i\perp d] = \sum_{i=1}^{d}(d-i)[i\perp d] = \dfrac{1}{2}d\sum_{i=1}^{d}[i\perp d] = \dfrac{1}{2}d\varphi(d).
        $$
        
        For $d = 1$, we have
        
        $$
        F(d)=1=\dfrac{1}{2}+\dfrac{1}{2}d\varphi(d).
        $$
        
        Consequently, the original expression can be expressed as
        
        $$
        f(n) = \dfrac{1}{2}n\left(\sum_{d\mid n}d\varphi(d) + 1\right).
        $$
        
        Since $G(n) = \sum_{d \mid n} d\varphi(d)$ is the Dirichlet convolution of the multiplicative function $n\varphi(n)$ and the constant function $1$, it is also a multiplicative function and can be preprocessed using a linear sieve. To this end, we only need to determine its value at prime powers. For a prime $p$ and a positive exponent $e$, we have
        
        $$
        G(p^e) = 1 + \sum_{i=1}^ep^i\cdot p^{i-1}(p-1) = G(p^{e-1}) + p^{2e} - p^{2e-1}.
        $$
        
        It can be seen that this expression is consistent with the result derived in Solution 1. The total time complexity of this method remains $O(N + T)$.
        
        Finally, using the expression of the multiplicative function in this problem, the computation process of the linear sieve can be further optimized. For a prime $p$, we have
        
        $$
        G(p) = 1 - p + p^2.
        $$
        
        The key to the linear sieve is that for a general $n$, we need to find the value of $G(pn)$. This is further divided into two cases. When $p \perp n$, since $G$ is a multiplicative function,
        
        $$
        G(pn) = G(p)G(n).
        $$
        
        Otherwise, when $p \mid n$, let $n = p^em$ with $p \perp m$, we have
        
        $$
        \begin{aligned}
        G(pn) &= G(p^{e+1})G(m)\\
        &= G(p^e)G(m) + (p^{2e+2} - p^{2e+1})G(m)\\
        &= G(n) + (p^{2e+2} - p^{2e+1})G(m).
        \end{aligned}
        $$
        
        Direct verification shows that this expression also holds for the case $p \perp n$ (i.e., $e = 0$). When $p \mid n$, we also have
        
        $$
        G(n) - G\left(\dfrac{n}{p}\right) = (p^{2e}-p^{2e-1})G(m).
        $$
        
        Substituting into the above equation gives
        
        $$
        G(pn) = G(n) + p^2\left(G(n) - G\left(\dfrac{n}{p}\right)\right).
        $$
        
        This simplifies the computation of the linear sieve part. Of course, this derivation is not mandatory; for multiplicative functions without special properties, the linear sieve computation can be completed directly using $G(pn) = G(p^{e+1})G(m)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        constexpr int N = 1000000;
        int tot, p[N + 5];
        long long g[N + 5];
        bool flg[N + 5];  // Marking array
        
        void solve() {
          g[1] = 1;
          for (int i = 2; i <= N; ++i) {
            if (!flg[i]) {
              p[++tot] = i;
              g[i] = (long long)1 * i * (i - 1) + 1;
            }
            for (int j = 1; j <= tot && i * p[j] <= N; ++j) {
              flg[i * p[j]] = true;
              if (i % p[j] == 0) {
                g[i * p[j]] =
                    g[i] + (g[i] - g[i / p[j]]) * p[j] * p[j];  // Substitute into the derived formula
                break;
              }
              g[i * p[j]] = g[i] * g[p[j]];
            }
          }
        }
        
        using std::cin;
        using std::cout;
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          int T, n;
          solve();  // Preprocess g array
          cin >> T;
          for (int i = 1; i <= T; ++i) {
            cin >> n;
            cout << (g[n] + 1) * n / 2 << '\n';
          }
          return 0;
        }
        ```

???+ example "[BZOJ 2154 [National Training Team] Crash's Number Table](https://hydro.ac/p/bzoj-P2154)"
    Compute the value of:
    
    $$
    \sum_{i=1}^n\sum_{j=1}^m\operatorname{lcm}(i,j)\mod{20101009}.
    $$
    
    Constraints: $1 \le n, m \le 10^7$.
    
    ??? note "Solution"
        Ignore the modulo operation during the derivation. Let
        
        $$
        f(n,m) = \sum_{i=1}^n\sum_{j=1}^m\operatorname{lcm}(i,j).
        $$
        
        Again, convert the least common multiple to the greatest common divisor, enumerate the common divisor, and apply the standard processing flow to get
        
        $$
        \begin{aligned}
        f(n,m)
        &= \sum_k\sum_{i=1}^n\sum_{j=1}^m\dfrac{ij}{k}[\gcd(i,j)=k] \\
        &= \sum_k\sum_{i=1}^{\lfloor n/k\rfloor}\sum_{j=1}^{\lfloor m/k\rfloor} kij[\gcd(i,j)=1]\\
        &= \sum_k\sum_{i=1}^{\lfloor n/k\rfloor}\sum_{j=1}^{\lfloor m/k\rfloor} kij\sum_d\mu(d)[d\mid i][d\mid j]\\
        &= \sum_kk\sum_d\mu(d)\left(\sum_{i=1}^{\lfloor n/k\rfloor}i[d\mid i]\right)\left(\sum_{j=1}^{\lfloor m/k\rfloor}j[d\mid j]\right).
        \end{aligned}
        $$
        
        Once more, the summation separates with respect to $i$ and $j$. First, compute these inner sums by factoring out the common divisor (i.e., letting $i = di'$), yielding
        
        $$
        \sum_{i=1}^{\lfloor n/k\rfloor}i[d\mid i] = d\sum_{i=1}^{\lfloor\lfloor n/k\rfloor/d\rfloor}i = dG\left(\left\lfloor\dfrac{\lfloor n/k\rfloor}{d}\right\rfloor\right) = dG\left(\left\lfloor\dfrac{n}{kd}\right\rfloor\right).
        $$
        
        where $G(n) = \frac{1}{2}n(n+1)$ is the arithmetic progression sum, and the last equality uses the properties of the [floor function](./basic.md#rounding-functions). Symmetrically, the other sum can be computed similarly. Substituting back into the previous expression, we get
        
        $$
        f(n,m) = \sum_k k\sum_{d}\mu(d)d^2G\left(\left\lfloor\dfrac{n}{kd}\right\rfloor\right)G\left(\left\lfloor\dfrac{m}{kd}\right\rfloor\right).
        $$
        
        Consistent with the previous case, for such expressions enumerating common divisors, we usually need to enumerate the product $\ell = kd$ and swap the order of summation again:
        
        $$
        f(n,m) = \sum_{\ell}\left(\sum_{d\mid\ell}\mu(d)d\ell\right)G\left(\left\lfloor\dfrac{n}{\ell}\right\rfloor\right)G\left(\left\lfloor\dfrac{m}{\ell}\right\rfloor\right).
        $$
        
        Let
        
        $$
        F(\ell) = \sum_{d\mid\ell}\mu(d)d\ell.
        $$
        
        This is the product of the multiplicative function $\ell$ and the multiplicative function $\sum_{d \mid \ell} \mu(d)d$, so it is also a multiplicative function and can be directly preprocessed using a linear sieve, along with its prefix sums. Then, we can use number-theoretic block division to compute the value of $f(n, m)$. The total time complexity is $O(\min\{n, m\})$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        
        int main() {
          constexpr int M = 20101009;
          int n, m;
          std::cin >> n >> m;
          if (n > m) std::swap(n, m);
          std::vector<int> f(n + 1), vis(n + 1), prime;
          prime.reserve(n);
          f[1] = 1;
          for (int x = 2; x <= n; ++x) {
            if (!vis[x]) {
              prime.emplace_back(x);
              f[x] = 1 - x;
            }
            for (int p : prime) {
              if (1LL * p * x > n) break;
              vis[x * p] = 1;
              f[x * p] = x % p ? (1 - p) * f[x] : f[x];
              if (x % p == 0) break;
            }
          }
          for (int x = 1; x <= n; ++x) {
            f[x] = 1LL * x * f[x] % M + M;
            f[x] = (f[x] + f[x - 1]) % M;
          }
          long long res = 0;
          for (int l = 1, r; l <= n; l = r + 1) {
            int nn = n / l, mm = m / l;
            r = std::min(n / nn, m / mm);
            int g_n = (1LL * nn * (nn + 1) / 2) % M;
            int g_m = (1LL * mm * (mm + 1) / 2) % M;
            res += 1LL * g_n * g_m % M * (f[r] - f[l - 1] + M) % M;
          }
          std::cout << (res % M) << '\n';
          return 0;
        }
        ```

The next example problem is relatively special, requiring a transformation of the divisor count function of a product.

???+ example "[LOJ 2185. [SDOI2015] Sum of Divisor Counts](https://loj.ac/problem/2185)"
    $T$ test cases. For each test case, compute the value of:
    
    $$
    \sum_{i=1}^n\sum_{j=1}^m\sigma_0(ij).
    $$
    
    where $\sigma_0(n) = \sum_{d \mid n} 1$ represents the number of divisors of $n$.
    
    Constraints: $1 \le n, m, T \le 5 \times 10^4$.
    
    ??? note "Solution"
        The difficulty of this problem lies in transforming $\sigma_0(ij)$ into an expression involving the greatest common divisor. Since $\sigma_0$ is a multiplicative function, we can first consider the case of prime powers. For a prime $p$ and non-negative exponents $e_1, e_2$, let $i = p^{e_1}, j = p^{e_2}$, and we have
        
        $$
        \sigma_0(ij) = 1 + e_1 + e_2 = \sum_{x\mid i}\sum_{y\mid j}[x\perp y].
        $$
        
        For the general case, let $i = \prod_p i_p$ and $j = \prod_p j_p$, where $i_p, j_p$ are the prime power factors corresponding to $p$ in the prime factorization of $i$ and $j$ respectively. Then, we have
        
        $$
        \sigma_0(ij) = \prod_p\sigma_0(i_pj_p)= \prod_p\sum_{x_p\mid i_p}\sum_{y_p\mid j_p}[x_p\perp y_p].
        $$
        
        Notice that enumerating the divisors $x_p$ for each prime power factor $i_p$ of $i$ is equivalent to enumerating all divisors $x$ of $i$ and then decomposing them into all prime power factors $x_p$; and similarly for $j$. Therefore, using the distributive law of multiplication, the expression becomes
        
        $$
        \sigma_0(ij) = \sum_{x\mid i}\sum_{y\mid j}\prod_p[x_p\perp y_p] = \sum_{x\mid i}\sum_{y\mid j}[x\perp y].
        $$
        
        The last step uses the conclusion: $x \perp y$ if and only if $x_p \perp y_p$ holds for every prime factor $p$.
        
        After obtaining this expression, we can apply the standard processing flow:
        
        $$
        \begin{aligned}
        \sigma_0(ij) 
        &= \sum_{x\mid i}\sum_{y\mid j}[x\perp y]\\
        &= \sum_{x\mid i}\sum_{y\mid j}\sum_d\mu(d)[d\mid x][d\mid y]\\
        &= \sum_d\mu(d)\left(\sum_{x}[d\mid x\mid i]\right)\left(\sum_{y}[d\mid y\mid j]\right)\\
        &= \sum_d\mu(d)[d\mid i][d\mid j]\sigma_0\left(\dfrac{i}{d}\right)\sigma_0\left(\dfrac{j}{d}\right).
        \end{aligned}
        $$
        
        The meaning of the last derivation step is that the function takes non-zero values only when $d \mid i$ and $d \mid j$, and at this point, enumerating $x$ satisfying $d \mid x \mid i$ is equivalent to enumerating the divisors $\frac{x}{d}$ of $\frac{i}{d}$, and similarly for $y$.
        
        Substituting this expression back into the original formula and swapping the order of summation:
        
        $$
        \begin{aligned}
        f(n,m)
        &= \sum_{i=1}^n\sum_{j=1}^m\sigma_0(ij)\\
        &= \sum_{i=1}^n\sum_{j=1}^m\sum_d\mu(d)[d\mid i][d\mid j]\sigma_0\left(\dfrac{i}{d}\right)\sigma_0\left(\dfrac{j}{d}\right)\\
        &= \sum_d\mu(d)\left(\sum_{i=1}^n[d\mid i]\sigma_0\left(\dfrac{i}{d}\right)\right)\left(\sum_{j=1}^m[d\mid j]\sigma_0\left(\dfrac{j}{d}\right)\right)\\
        &= \sum_d\mu(d)\left(\sum_{i=1}^{\lfloor n/d\rfloor}\sigma_0(i)\right)\left(\sum_{j=1}^{\lfloor m/d\rfloor}\sigma_0(j)\right).
        \end{aligned}
        $$
        
        Let $G(n) = \sum_{i=1}^n \sigma_0(i)$, and we have
        
        $$
        f(n,m)=\sum_{d}\mu(d)G\left(\left\lfloor\dfrac{n}{d}\right\rfloor\right)G\left(\left\lfloor\dfrac{m}{d}\right\rfloor\right).
        $$
        
        This can be solved using number-theoretic block division. We only need to preprocess the prefix sums of $\mu(n)$ and $\sigma_0(n)$. The total time complexity is $O(N + T\sqrt{N})$, where $N$ is the upper bound of $n, m$, and $T$ is the number of test cases.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;
        constexpr long long N = 5e4 + 5;
        long long n, m, T, pr[N], mu[N], d[N], t[N],
            cnt;  // t represents the multiplicity of the smallest prime factor of i
        bool bp[N];
        
        void prime_work(long long k) {
          bp[0] = bp[1] = true, mu[1] = 1, d[1] = 1;
          for (long long i = 2; i <= k; i++) {  // Linear sieve
            if (!bp[i]) pr[++cnt] = i, mu[i] = -1, d[i] = 2, t[i] = 1;
            for (long long j = 1; j <= cnt && i * pr[j] <= k; j++) {
              bp[i * pr[j]] = true;
              if (i % pr[j] == 0) {
                mu[i * pr[j]] = 0;
                d[i * pr[j]] = d[i] / (t[i] + 1) * (t[i] + 2);
                t[i * pr[j]] = t[i] + 1;
                break;
              } else {
                mu[i * pr[j]] = -mu[i];
                d[i * pr[j]] = d[i] << 1;
                t[i * pr[j]] = 1;
              }
            }
          }
          for (long long i = 2; i <= k; i++)
            mu[i] += mu[i - 1], d[i] += d[i - 1];  // Compute prefix sums
        }
        
        long long solve() {
          long long res = 0, mxi = min(n, m);
          for (long long i = 1, j; i <= mxi; i = j + 1) {  // Integer division chunking
            j = min(n / (n / i), m / (m / i));
            res += d[n / i] * d[m / i] * (mu[j] - mu[i - 1]);
          }
          return res;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> T;
          prime_work(50000);  // Preprocessing
          while (T--) {
            cin >> n >> m;
            cout << solve() << '\n';
          }
          return 0;
        }
        ```

The final example problem demonstrates how to apply the multiplicative version of Möbius inversion.

???+ example "[Luogu P5221 Product](https://www.luogu.com.cn/problem/P5221)"
    Compute the value of:
    
    $$
    \prod_{i=1}^n\prod_{j=1}^n\dfrac{\operatorname{lcm}(i,j)}{\gcd(i,j)}\pmod{104857601}.
    $$
    
    Constraints: $1 \le n \le 1 \times 10^6$.
    
    ??? note "Solution 1"
        Ignore the modulo operation during the derivation. Let
        
        $$
        f(n) = \prod_{i=1}^n\prod_{j=1}^n\dfrac{\operatorname{lcm}(i,j)}{\gcd(i,j)}.
        $$
        
        Again, convert the least common multiple to the greatest common divisor:
        
        $$
        f(n) = \prod_{i=1}^n\prod_{j=1}^n\dfrac{ij}{(\gcd(i,j))^2}.
        $$
        
        Note that the products of these factors are independent and can be computed separately. Let
        
        $$
        g(n) = \prod_{i=1}^n\prod_{j=1}^n\gcd(i,j).
        $$
        
        The original expression is equal to:
        
        $$
        f(n) = \dfrac{(n!)^{2n}}{g(n)^2}.
        $$
        
        The main task is to solve the calculation of $g(n)$. The processing flow for it is similar to what was described earlier, but needs to be changed to the corresponding multiplicative version. First, enumerate and factor out the common divisor:
        
        $$
        \begin{aligned}
        g(n) &= \prod_k\prod_{i=1}^n\prod_{j=1}^nk\uparrow[\gcd(i,j)=k]\\
        &= \prod_k\prod_{i=1}^{\lfloor n/k\rfloor}\prod_{j=1}^{\lfloor n/k\rfloor}k\uparrow[\gcd(i,j)=1].
        \end{aligned}
        $$
        
        where $a \uparrow b = a^b$ is Knuth's up-arrow notation. Then, substitute $[\gcd(i, j) = 1] = \sum_d \mu(d)[d \mid i][d \mid j]$, and convert the summation in the exponent into a product of powers, yielding:
        
        $$
        g(n) = \prod_k\prod_d\prod_{i=1}^{\lfloor n/k\rfloor}\prod_{j=1}^{\lfloor n/k\rfloor}k\uparrow(\mu(d)[d\mid i][d\mid j]).
        $$
        
        Further factor out terms (i.e., let $i = di', j = dj'$), and apply the properties of the [floor function](./basic.md#rounding-functions), getting:
        
        $$
        g(n) = \prod_k\prod_d\prod_{i=1}^{\lfloor n/(kd)\rfloor}\prod_{j=1}^{\lfloor n/(kd)\rfloor}k\uparrow\mu(d).
        $$
        
        Then separate the products with respect to $i$ and $j$. We find that the product terms do not contain $i$ and $j$, so this is equivalent to raising the product term to a power:
        
        $$
        g(n) = \prod_k\prod_d k\uparrow\left(\mu(d)\left\lfloor\dfrac{n}{kd}\right\rfloor^2\right).
        $$
        
        Because we enumerated the common divisor earlier, we need to swap the order of the product for this expression again. Let $\ell = kd$, and we have:
        
        $$
        \begin{aligned}
        g(n) &= \prod_{\ell}\prod_{d\mid\ell}\left(\dfrac{\ell}{d}\right)\uparrow\left(\mu(d)\left\lfloor\dfrac{n}{\ell}\right\rfloor^2\right)\\
        &= \prod_\ell\left(\prod_{d\mid\ell}\left(\dfrac{\ell}{d}\right)\uparrow\mu(d)\right)\uparrow\left\lfloor\dfrac{n}{\ell}\right\rfloor^2.
        \end{aligned}
        $$
        
        Let
        
        $$
        F(n) = \prod_{d\mid n}\left(\dfrac{n}{d}\right)\uparrow\mu(d).
        $$
        
        It is easy to find that this is a product-form Möbius inversion regarding $\tilde F(n) = n$. Even without knowing its explicit expression, we can use the [Dirichlet Difference](#dirichlet-prefix-sum) method to preprocess it in $O(n \log \log n)$ time. Of course, since the form of $\tilde F(n)$ is very simple, the expression for $F(n)$ can be directly obtained:
        
        $$
        F(n) = 
        \begin{cases}
        p, & n = p^e,~p\in\mathbf P,~e\in\mathbf N_+, \\
        1, &\text{otherwise}.
        \end{cases}
        $$
        
        The [von Mangoldt function](#mobius-inversion) is its natural logarithm. After obtaining the values of $F(n)$, directly applying the product version of number-theoretic block division allows us to find the value of $g(n)$ in $O(\sqrt{n})$ time, and thus obtain the value of $f(n)$. The total time complexity is $O(n)$.
        
        It is worth noting that when dealing with calculations involving products, [Euler's Theorem](./fermat.md) is often required, so the modulo used for the exponent part is different from the modulo given by the problem.
    
    ??? note "Solution 2"
        The difficulty in deriving the product version lies in the relatively unfamiliar handling of products and powers. Therefore, for such problems, one can also take logarithms before derivation. For this problem, let us only consider the derivation of $g(n)$. Taking the logarithm of both sides, we get:
        
        $$
        \log g(n) = \sum_{i=1}^n\sum_{j=1}^n\log\gcd(i,j).
        $$
        
        For such expressions containing greatest common divisors, directly applying the standard derivation procedure yields:
        
        $$
        \begin{aligned}
        \log g(n) 
        &= \sum_k\log k\sum_{i=1}^n\sum_{j=1}^n[\gcd(i,j)=k]\\
        &= \sum_k\log k\sum_{i=1}^{\lfloor n/k\rfloor}\sum_{j=1}^{\lfloor n/k\rfloor}[\gcd(i,j)=1]\\
        &= \sum_k\log k\sum_d\mu(d)\left(\sum_{i=1}^{\lfloor n/k\rfloor}[d\mid i]\right)\left(\sum_{j=1}^{\lfloor n/k\rfloor}[d\mid j]\right)\\
        &= \sum_k\log k\sum_d\mu(d)\left\lfloor\dfrac{n}{kd}\right\rfloor^2\\
        &= \sum_{\ell}\left(\sum_{d\mid\ell}\mu(d)\log\dfrac{\ell}{d}\right)\left\lfloor\dfrac{n}{\ell}\right\rfloor^2\\
        &= \sum_{\ell}\Lambda(\ell)\left\lfloor\dfrac{n}{\ell}\right\rfloor^2.
        \end{aligned}
        $$
        
        where $\Lambda(n)$ is the [von Mangoldt function](#mobius-inversion). Exponentiating this derivation result gives the same result as Solution 1.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        
        int pow(int a, int b, int m) {
          int res = 1;
          for (int po = a; b; b >>= 1) {
            if (b & 1) res = 1LL * res * po % m;
            po = 1LL * po * po % m;
          }
          return res;
        }
        
        int main() {
          constexpr int M = 104857601;
          int n;
          std::cin >> n;
          // Get F(n), i.e., exp(Lambda(n)).
          std::vector<int> vis(n + 1), prime, pf(n + 1), rem(n + 1);
          prime.reserve(n);
          for (int x = 2; x <= n; ++x) {
            if (!vis[x]) {
              prime.emplace_back(x);
              pf[x] = x;
              rem[x] = 1;
            }
            for (int p : prime) {
              if (1LL * p * x > n) break;
              vis[x * p] = 1;
              pf[x * p] = p;
              rem[x * p] = x % p ? x : rem[x];
              if (x % p == 0) break;
            }
          }
          pf[1] = 1;
          for (int x = 2; x <= n; ++x) {
            pf[x] = rem[x] == 1 ? pf[x] : 1;
          }
          // Prefix products and their inverses.
          std::vector<int> pm(n + 1), ip(n + 1);
          pm[0] = 1;
          for (int x = 1; x <= n; ++x) {
            pm[x] = 1LL * pm[x - 1] * pf[x] % M;
          }
          int inv = pow(pm[n], M - 2, M);
          ip[0] = 1;
          for (int x = n; x >= 1; --x) {
            ip[x] = inv;
            inv = 1LL * inv * pf[x] % M;
          }
          // Calculate g(n).
          int res = 1;
          for (int l = 1, r; l <= n; l = r + 1) {
            r = n / (n / l);
            int a = 1LL * pm[r] * ip[l - 1] % M;
            int b = 1LL * (n / l) * (n / l) % (M - 1);
            res = 1LL * res * pow(a, b, M) % M;
          }
          // Take square and then inverse.
          res = pow(res, M - 3, M);
          // Get factorials.
          int fac = 1;
          for (int x = 1; x <= n; ++x) {
            fac = 1LL * fac * x % M;
          }
          // Final answer.
          res = 1LL * res * pow(fac, 2 * n, M) % M;
          std::cout << res << std::endl;
          return 0;
        }
        ```

## Practice Problems

-   [Luogu P3312 [SDOI2014] Table](https://www.luogu.com.cn/problem/P3312)
-   [Luogu P3700 [CQOI2017] Little Q's Table](https://www.luogu.com.cn/problem/P3700)
-   [Luogu P3704 [SDOI2017] Number Table](https://www.luogu.com.cn/problem/P3704)
-   [Luogu P3768 Simple Math Problem](https://www.luogu.com.cn/problem/P3768)
-   [Luogu P4464 [National Training Team] JZPKIL](https://www.luogu.com.cn/problem/P4464)
-   [Luogu P4619 [SDOI2018] Old Quiz](https://www.luogu.com.cn/problem/P4619)
-   [Luogu P5518 [MtOI2019] Phantom Orchestra](https://www.luogu.com.cn/problem/P5518)
-   [Luogu P6222 Simple Problem Enhanced Edition](https://www.luogu.com.cn/problem/P6222)
-   [Luogu P6825 "EZEC-4" Summation](https://www.luogu.com.cn/problem/P6825)
-   [Luogu P7486 "Stoi2031" Rainbow](https://www.luogu.com.cn/problem/P7486)
-   [AtCoder Grand Contest 038 C - LCMs](https://atcoder.jp/contests/agc038/tasks/agc038_c)
-   [Codeforces 1139 D. Steps to One](https://codeforces.com/problemset/problem/1139/D)

## References

-   [Möbius function - Wikipedia](https://en.wikipedia.org/wiki/M%C3%B6bius_function)
-   [Möbius inversion formula - Wikipedia](https://en.wikipedia.org/wiki/M%C3%B6bius_inversion_formula)
-   [Von Mangoldt function - Wikipedia](https://en.wikipedia.org/wiki/Von_Mangoldt_function)
-   [algocode Algorithm Blog](https://web.archive.org/web/20190523150159/https://algocode.net/2018/04/18/20180418-KB-Mobius-Inversion-Formula/)
