author: Backl1ght, c-forrest, Enter-tainer, Great-designer, Henry-ZHR, huayucaiji, hsfzLZH1, Ir1d, kenlig, ksyx, Marcythm, MegaOwIer, Menci, Nanarikom, nanmenyangde, ouuan, purple-vine, shawlleyw, sshwy, StudyingFather, Tiphereth-A, Xeonacid

Prerequisites: [Dirichlet Convolution](./dirichlet.md), [Square-Root Decomposition](./sqrt-decomposition.md)

This article introduces the Dirichlet hyperbola method, which can be used to compute the prefix sums of the Dirichlet convolution of two arithmetic functions in sublinear time complexity. Through the analysis of this algorithm, the concept of the block sieve naturally arises; based on this, this article will further introduce a fast algorithm for block sieve convolution. Finally, this article will introduce Du's sieve, which can be used to compute the prefix sums of the quotient of two arithmetic functions under Dirichlet convolution.

## Dirichlet Hyperbola Method

The Dirichlet hyperbola method can be used to compute the prefix sums of the Dirichlet convolution of two arithmetic functions.

Let $f,g,h$ be arithmetic functions such that $h = f\ast g$. Then, by the definition of Dirichlet convolution, in the prefix sum of $h$,

$$
H(n) = \sum_{k=1}^nh(k) = \sum_{k=1}^n\sum_{xy=k}f(x)g(y).
$$

the summation ranges over the exact set of lattice points below the hyperbola $xy=n$ in the first quadrant (excluding the coordinate axes). Let the weight of a lattice point $(x,y)$ be $f(x)g(y)$; then $H(n)$ is the sum of these weights.

![](./images/dirichlet-hyperbola.svg)

As shown in the figure, this sum of weights can be computed using the Inclusion-Exclusion Principle:

$$
H(n) = \sum_{x=1}^{\lfloor x_0\rfloor}f(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right) + \sum_{y=1}^{\lfloor y_0\rfloor}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) - F(\lfloor x_0\rfloor)G(\lfloor y_0\rfloor).
$$

where $F$ and $G$ are the prefix sum functions of $f$ and $g$ respectively, and $(x_0,y_0)$ is any point on the hyperbola $xy=n$. In this expression, the first term represents the sum of weights in the green region of the figure, the second term represents the sum of weights in the orange region, and the third term represents the sum of weights in the overlapping part of the two regions. This expression contains only $\lfloor x_0\rfloor + \lfloor y_0\rfloor + 1$ terms. With an appropriately chosen $(x_0,y_0)$, its computational complexity is significantly better than computing the prefix sum of $h(n)$ by brute force. This is the **Dirichlet hyperbola method**.

### Computing Point Values of Convolution Prefix Sums

The most basic application of the Dirichlet hyperbola method is computing the point value $H(n)$ of the prefix sum function.

If the point values of $F$ and $G$ are known (or can be computed in $O(1)$ time), and consequently the point values of $f$ and $g$ are also known, then every term in the Dirichlet hyperbola method expression can be computed in $O(1)$ time, making the total time complexity $O(x_0+y_0)$. Since $x_0y_0=n$, by the AM-GM inequality, the minimum time complexity of $O(\sqrt{n})$ is achieved when $x_0=y_0=\sqrt{n}$.

This is not a new result. In the Dirichlet hyperbola method expression, setting $x_0 > n$ yields

$$
H(n) = \sum_{x=1}^nf(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right).
$$

Using the [Square-Root Decomposition](./sqrt-decomposition.md) technique, when the point values of $F$ and $G$ are known, this expression can be computed in $O(\sqrt{n})$ time. This is actually almost equivalent to the algorithm obtained in this section: both methods require essentially the same known information, and the expressions they compute are roughly the same.

??? note "Note on Equivalence"
    Examining the computation process of square-root decomposition closely reveals that the expression actually computed is
    
    $$
    H(n) = \sum_{y\in D(n)}\left(F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)-F\left(\left\lfloor\dfrac{n}{y+1}\right\rfloor\right)\right)G(y).
    $$
    
    where $D(n) = \left\{\left\lfloor\dfrac{n}{x}\right\rfloor : 1 \le x \le n,~x\in\mathbf N_+\right\}$ is the set of key points in square-root decomposition.
    
    By the properties of square-root decomposition, for $x\le\sqrt{n}$, the corresponding block heights $y = \lfloor n/x\rfloor$ are all distinct, so the lengths of these blocks are all $1$, i.e.,
    
    $$
    \left\lfloor\dfrac{n}{y+1}\right\rfloor + 1 = x = \left\lfloor\dfrac{n}{y}\right\rfloor.
    $$
    
    Therefore, the sum corresponding to these blocks is
    
    $$
    I_1 = \sum_{x=1}^{\lfloor\sqrt{n}\rfloor}\left(F(x)-F(x-1)\right)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right) = \sum_{x=1}^{\lfloor\sqrt{n}\rfloor}f(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right).
    $$
    
    For the remaining blocks, the height $y$ ranges over $1,2,\cdots,y^*= \left\lfloor\dfrac{n}{\lfloor\sqrt{n}\rfloor + 1}\right\rfloor$. Applying [Abel's summation by parts](https://en.wikipedia.org/wiki/Summation_by_parts) (the discrete form of integration by parts) to the remaining sum gives
    
    $$
    \begin{aligned}
    I_2 &= \sum_{y=1}^{y^*}\left(F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)-F\left(\left\lfloor\dfrac{n}{y+1}\right\rfloor\right)\right)G(y) \\
    &= \sum_{y=1}^{y^*}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) - F\left(\left\lfloor\dfrac{n}{y^*+1}\right\rfloor\right)G(y^*).
    \end{aligned}
    $$
    
    The properties of square-root decomposition show that $\lfloor n/\lfloor \sqrt{n}\rfloor\rfloor \ge \lfloor \sqrt{n}\rfloor$. Thus, there are two cases:
    
    -   When $\lfloor n/\lfloor \sqrt{n}\rfloor\rfloor = \lfloor \sqrt{n}\rfloor$, we must have $y^* < \lfloor \sqrt{n}\rfloor$. Since it is adjacent to the block containing $x = \lfloor \sqrt{n}\rfloor$, their block heights can differ by exactly one, i.e., $y^* = \lfloor \sqrt{n}\rfloor - 1$. In this case, we have
    
        $$
        \begin{aligned}
        I_2 &= \sum_{y=1}^{\lfloor\sqrt{n}\rfloor-1}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) - F(\lfloor\sqrt{n}\rfloor)G(\lfloor\sqrt{n}\rfloor-1)\\
        &= \sum_{y=1}^{\lfloor\sqrt{n}\rfloor-1}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) -  F(\lfloor\sqrt{n}\rfloor)\left(G(\lfloor\sqrt{n}\rfloor) - g(\lfloor\sqrt{n}\rfloor)\right) \\
        &= \sum_{y=1}^{\lfloor\sqrt{n}\rfloor}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) - F(\lfloor\sqrt{n}\rfloor)G(\lfloor\sqrt{n}\rfloor).
        \end{aligned}
        $$
    
    -   When $\lfloor n/\lfloor \sqrt{n}\rfloor\rfloor > \lfloor \sqrt{n}\rfloor$, we must have $y^* = \lfloor \sqrt{n}\rfloor$. Substituting directly into the summation gives
    
        $$
        I_2 = \sum_{y=1}^{\lfloor\sqrt{n}\rfloor}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) - F(\lfloor\sqrt{n}\rfloor)G(\lfloor\sqrt{n}\rfloor).
        $$
    
    In summary, aside from one Abel's summation by parts, the computation process of square-root decomposition is actually computing the following expression:
    
    $$
    H(n) = \sum_{x=1}^{\lfloor\sqrt{n}\rfloor}f(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right) + \sum_{y=1}^{\lfloor\sqrt{n}\rfloor}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) - F(\lfloor\sqrt{n}\rfloor)G(\lfloor\sqrt{n}\rfloor).
    $$
    
    This is precisely the Dirichlet hyperbola method expression when $(x_0,y_0)=(\sqrt{n},\sqrt{n})$. Therefore, the computational processes of the two algorithms can be considered almost equivalent. Moreover, because the Dirichlet hyperbola method exploits more properties of square-root decomposition and avoids unnecessary computations present in naive square-root decomposition, it has a smaller constant factor.

In practical problems, the condition that all point values of $F$ and $G$ are known may be too strong. However, the Dirichlet hyperbola method (or the corresponding square-root decomposition) does not actually require all point values of $F$ and $G$. Observing the summation expression shows that we only need the values of $F$ and $G$ at the set of key points of square-root decomposition,

$$
D(n) = \left\{\left\lfloor\dfrac{n}{x}\right\rfloor : 1 \le x \le n,~x\in\mathbf N_+\right\}
$$

This is both the set of all block heights and the set of all block right endpoints. Note that by the [properties](./sqrt-decomposition.md#properties) of square-root decomposition, this set contains all integer values $1\le x\le\sqrt{n}$; therefore, knowing the values of $F$ and $G$ at $D(n)$ is equivalent to knowing the values of $f$ and $g$ at all $1\le x\le\sqrt{n}$. The size of this set is $\Theta(\sqrt{n})$, so when computing $H(n)$, we only need to know the point values of $F$ and $G$ on a sparse set. This observation is the key to optimizing the computation of prefix sums of arithmetic functions.

## Block Sieve and Its Convolution

Sometimes, $h=f\ast g$ is not the final function whose prefix sum needs to be computed, but merely one of the intermediate steps. According to the previous analysis, for subsequent computations, we need to find the values of the prefix sum function $H$ at the set $D(n)$. This is called the **block sieve** of the arithmetic function $h$:

$$
\mathcal S_h(n) = \left\{H(x) : x \in D(n)\right\}.
$$

This section discusses methods for solving the **block sieve convolution** problem: given the block sieves of $f$ and $g$, find the block sieve of their Dirichlet convolution $h = f\ast g$.

### Naive Algorithm

The naive algorithm simply treats the computation of the block sieve as $|D(n)|$ separate computations of prefix sum point values. The total time complexity of doing so is

$$
\begin{aligned}
O\left(\sum_{d\in D(n)}\sqrt{d}\right) &= O\left(\sum_{x=1}^{\lfloor\sqrt{n}\rfloor}\sqrt{x} + \sum_{x=1}^{\lfloor\sqrt{n}\rfloor}\sqrt{\dfrac{n}{x}}\right) \\
&= O\left(\int_1^{\sqrt{n}}\sqrt{x}\mathrm{d}x + \int_1^{\sqrt{n}}\sqrt{\dfrac{n}{x}}\mathrm{d}x\right)\\
&= O(n^{3/4}).
\end{aligned}
$$

Precisely because the block sieve is sparse, the entire block sieve can be computed in sublinear time.

However, this algorithm is clearly too brute-force. The smaller elements in the set $D(n)$ are relatively dense, so adjacent prefix sums in the block sieve do not differ by much; we can directly compute the point values of the convolution $h$ and then take its prefix sums. This is faster than computing the prefix sum point value individually for each point. For example, computing the prefix sum point values separately for $x = 1,2,\cdots,\lfloor\sqrt{n}\rfloor$ takes

$$
O\left(\sum_{x=1}^{\lfloor\sqrt{n}\rfloor}\sqrt{x}\right) = O(n^{3/4})
$$

time; however, directly computing the point values of $h$ at these points and accumulating them only takes $O(n^{1/2}\log n)$ time. Nevertheless, if we only know the block sieves of $f$ and $g$ and no additional information, this approach cannot further improve the algorithm's complexity. This is because the block sieve only contains point value information for $x \le \sqrt{n}$, which at most allows computing the point values of $h$ at $1\le x\le\sqrt{n}$, while computing the remaining prefix sum point values still requires $O(n^{3/4})$ time.

### Optimization Using Point Value Information

If the known information includes not only the block sieves of $f$ and $g$, but also more of their point values, then the complexity of this algorithm can indeed be improved. In practice, this algorithm is typically applied when the point values of $f$ and $g$ can be precomputed quickly.

Choose $z \ge \sqrt{n}$. The block sieve of the convolution $h$ is divided into two parts:

-   Compute the point values of the convolution $h = f\ast g$ for $1\le x \le z$, and then directly accumulate them to obtain the point values of $H$ for $1\le x\le z$.
-   For $x\in D(n)$ with $x > z$, compute the point value of $H$ at $x$ using the Dirichlet hyperbola method.

In the general case, the time complexity of doing this is

$$
\begin{aligned}
O\left(z\log z + \sum_{d\in D(n),~d\ge z}\sqrt{d}\right) &= O\left(z\log z + \sum_{x=1}^{n/z}\sqrt{\dfrac{n}{x}}\right)\\
&= O\left(z\log z + \int_1^{n/z}\sqrt{\dfrac{n}{x}}\mathrm{d}x\right)\\
&= O\left(z\log z + \dfrac{n}{\sqrt{z}}\right).
\end{aligned}
$$

When $z=\left(\dfrac{n}{\log n}\right)^{2/3}$, the total time complexity is minimized at $O\left(n^{2/3}(\log n)^{1/3}\right)$.

Of course, the complexity of [computing point values](./dirichlet.md#computation-of-dirichlet-convolutions) of Dirichlet convolution depends on the properties of $f,g,$ and $h$. When $f,g,$ and $h$ have special properties, the optimal threshold and complexity vary slightly:

-   If $f$ or $g$ is multiplicative, then when $z=\left(\dfrac{n}{\log\log n}\right)^{2/3}$, the total time complexity is minimized at $O\left(n^{2/3}(\log\log n)^{1/3}\right)$.
-   If $h$ is multiplicative, then when $z=n^{2/3}$, the total time complexity is minimized at $O(n^{2/3})$.

Applying this optimization does not require all point values of $f$ and $g$, only their point values for $1\le x\le z$. Because this algorithm also obtains the point values of $h$ for $1\le x\le z$, when $h$ serves as an intermediate variable, the point values of $h$ can likewise be used to optimize subsequent computation steps. The block sieve of an arithmetic function, together with these point values, constitutes an augmented block sieve: they are all the necessary information to compute convolution prefix sums in $O(n^{2/3+\varepsilon})$ time.

### Fast Block Sieve Convolution

Prerequisites: [Fast Fourier Transform (FFT)](../poly/fft.md)

???+ warning "Note"
    Beginners may skip this section.

This section discusses the fast block sieve convolution algorithm proposed by Kangyang Zhou in his 2024 National Training Team paper. It can compute the values of the convolution $\mathcal S_h$ of block sieves $\mathcal S_f$ and $\mathcal S_g$ in $O(\sqrt{n}\log^2n)$ time. This algorithm does not rely on additional point-value information or the multiplicativity of arithmetic functions, though its implementation is relatively complex.

The block sieve convolution problem aims to compute the prefix sums of

$$
h(z) = \sum_{xy=z} f(x)g(y)
$$

at the block sieve $D(n) = \{\left\lfloor n / t\right\rfloor : 1\le t \le n\}$. For this problem, a single contribution can be labeled by $(x,y,t)$, representing the process of adding the term $f(x)g(y)$ to the prefix sum at $\left\lfloor n / t\right\rfloor$. The algorithm divides these contributions into several groups for processing.

First, consider the contributions of all points with $x > \sqrt{n}$ to this series of prefix sums; the contributions with $y > \sqrt{n}$ are analogous. Since every contribution must satisfy $xy \le \lfloor n / t\rfloor$, i.e., $xyt \le n$, we only need to enumerate all possible $t,y$. Using prefix sum techniques together with the information in the block sieve $\mathcal S_f$, we can compute this part of the contributions in $O(\sum_{t,y: ty\le\sqrt{n}} 1) = O(\sqrt{n}\log n)$ time.

Next, consider the contributions where $\left\lfloor n / t\right\rfloor\le\sqrt{n}$. This part can also be handled by brute-force enumeration of all possible $x,y$, with time complexity still being $O(\sum_{x,y:xy\le\sqrt{n}}1) = O(\sqrt{n}\log n)$. This part actually obtains the values of the function $h$ at the first $\lfloor\sqrt{n}\rfloor$ points of $D(n)$.

Now consider the remaining contributions, namely those satisfying $x,y\le\sqrt{n}$ and $\left\lfloor n / t\right\rfloor > \sqrt{n}$. Every contribution must satisfy $xyt\le n$, which is equivalent to $\ln x + \ln y \le \ln(n/t)$. Choose a positive number $S$; we can approximate this condition using $\lceil S\ln x\rceil + \lceil S\ln y\rceil \le S\ln(n/t)$. Define polynomials $\sigma_f(u)$ and $\sigma_g(u)$ such that their coefficients $[u^k]\sigma_f$ and $[u^k]\sigma_g$ equal the sum of $f(x)$ over all $x$ satisfying $\lceil S\ln x\rceil = k$ and the sum of $g(y)$ over all $y$ satisfying $\lceil S\ln y\rceil = k$, respectively (considering only the part where $x,y\le\sqrt{n}$). Using the Fast Fourier Transform (FFT), we can obtain their product $\sigma_f\sigma_g$, whose coefficient $[u^k](\sigma_f\sigma_g)$ represents the sum of $f(x)g(y)$ when $\lceil S\ln x\rceil + \lceil S\ln y\rceil = k$. Therefore, for each remaining $\lfloor n/t\rfloor$ in $D(n)$, we simply find the largest $k$ satisfying $k \le S\ln(n/t)$ to obtain an estimated value for this part of the contributions.

Finally, we correct the error in this part of the contributions. Earlier, we attempted to approximate $\ln x + \ln y \le \ln(n/t)$ using the stronger condition $\lceil S\ln x\rceil + \lceil S\ln y\rceil \le S\ln(n/t)$, which may omit some contributions. This can only happen when $\lceil S\ln x\rceil + \lceil S\ln y\rceil > S\ln(n/t)$, so we have

$$
S\ln x + 1 +  S\ln y + 1 \ge \lceil S\ln x\rceil + \lceil S\ln y\rceil >  S\ln(n/t) \ge S\ln x + S\ln y.
$$

This is equivalent to

$$
xyt \in (n\mathrm{e}^{-2/S},n].
$$

This is an interval of length $O(n/S)$. By enumerating all possible contributions $(x,y,t)$ within this interval and checking one by one whether each was omitted, we can complete the error correction. To quickly enumerate all contributions in the interval, we can first sieve all primes not exceeding $\sqrt{n}$, and divide the integers in the interval by these primes; the remaining factor must be a prime greater than $\sqrt{n}$. Thus, we can obtain the prime factorization of all integers in the interval, and consequently enumerate all possible $(x,y,t)$ rapidly.

Let us analyze the time complexity of computing this final part of the contributions. When estimating the contributions, we need to multiply polynomials of length $S\log n$, which takes $O(S\log n\log(S\log n))$ time. During error correction, preprocessing the prime factorizations takes $O(\sqrt{n}+(n/S)\log\log n)$ time, and enumerating all contributions in the interval takes $O(\sum_{k\in(n\mathrm{e}^{-2/S},n]}d_3(k))$ time, where $d_3(n)$ denotes the number of ways to factor $n$ into a product of three ordered integers. Results in analytic number theory[^piltz] state that:

$$
\sum_{k\le n}d_3(k) = nP(\log n) + O(n^{43/96+\varepsilon}),
$$

where $P(\cdot)$ is a quadratic polynomial. Since the time complexity of the first two steps is already $O(\sqrt{n}\log n)$, ignoring all $o(\sqrt{n}\log n)$ terms, the time complexity of computing this final part of the contributions is

$$
O\left(S\log n\log(S\log n) + \dfrac{n}{S} \log^2n\right).
$$

Taking $S = \sqrt{n}$, we obtain a time complexity of $O(\sqrt{n}\log^2n)$. This is also the total time complexity of the algorithm.

??? example "Reference Implementation"
    ```cpp
    struct BlockSieve {
      long long n, b;
      std::vector<int> s1, s2;

      BlockSieve(long long _n)
          : n(_n), b(std::sqrt(_n + 0.25l)), s1(b + 1), s2(b + 1) {}

      int& operator[](long long x) { return x <= b ? s1[x] : s2[n / x]; }
    };

    // Fast block sieve convolution by ZKY.
    BlockSieve block_sieve_convolute(const BlockSieve& f, const BlockSieve& g) {
      // Special cases for n <= 3 are not implemented.
      // The upper bound is a loose bound for NTT to work for M = 998244353.
      assert(f.n == g.n && f.n > 3 && f.n < 1e11);
      long long n = f.n, b = f.b;
      BlockSieve h(n);
      std::vector<int> df(b + 1), dg(b + 1);
      for (int i = 1; i <= b; ++i) {
        df[i] = (f.s1[i] + M - f.s1[i - 1]) % M;
        dg[i] = (g.s1[i] + M - g.s1[i - 1]) % M;
      }
      // Prefix sum trick for x or y > sqrt(n).
      for (int t = 1; t <= n / (b + 1); ++t) {
        long long x;
        for (int y = 1; (x = n / (t * y)) > b; ++y) {
          (h.s2[t] += (long long)dg[y] * (f.s2[n / x] + M - f.s1[b]) % M) %= M;
          (h.s2[t] += (long long)df[y] * (g.s2[n / x] + M - g.s1[b]) % M) %= M;
        }
      }
      // Brutal force for small x*y.
      for (int x = 1; x <= b; ++x) {
        for (int y = 1; x * y <= b; ++y) {
          (h.s1[x * y] += (long long)df[x] * dg[y] % M) %= M;
        }
      }
      for (int i = 1; i <= b; ++i) {
        (h.s1[i] += h.s1[i - 1]) %= M;
      }
      // Approximation.
      std::vector<int> id1(b + 1);
      for (int i = 1; i <= b; ++i) {
        id1[i] = std::ceil(b * std::log(i));
      }
      std::vector<long double> id2(b + 1);
      for (int i = 1; i <= b; ++i) {
        id2[i] = b * std::log(1.0l * n / i);
      }
      std::vector<int> sf(id1[b] + 1), sg(id1[b] + 1);
      for (int i = 1; i <= b; ++i) {
        (sf[id1[i]] += df[i]) %= M;
        (sg[id1[i]] += dg[i]) %= M;
      }
      auto sh = ntt_mul(sf, sg);
      for (int i = 1; i < (int)sh.size(); ++i) {
        (sh[i] += sh[i - 1]) %= M;
      }
      for (int t = 1; t <= n / (b + 1); ++t) {
        int k = std::min((int)std::floor(id2[t]), (int)sh.size() - 1);
        (h.s2[t] += sh[k]) %= M;
      }
      // Correction.
      auto primes = get_primes(b);  // Obtain primes not exceeding b.
      long long l = n * std::exp(-2.0l / b);
      std::vector<long long> co(n - l + 1);
      std::iota(co.begin(), co.end(), l);
      std::vector<std::vector<std::pair<long long, int>>> fac(n - l + 1);
      for (int p : primes) {
        for (int i = (l + p - 1) / p * p - l; i <= n - l; i += p) {
          int e = 0;
          for (; co[i] % p == 0; co[i] /= p) ++e;
          fac[i].emplace_back(p, e);
        }
      }
      for (int i = 0; i <= n - l; ++i) {
        if (co[i] != 1) {
          fac[i].emplace_back(co[i], 1);
        }
      }
      long long num = 0;
      std::vector<std::pair<long long, int>> cur;
      auto dfs = [&](auto&& dfs, int k, int x, int y) {
        if (k == (int)cur.size()) {
          auto t = num / x / y;
          if (t && t <= n / (b + 1) && id1[x] + id1[y] > id2[t]) {
            (h.s2[t] += (long long)df[x] * dg[y] % M) %= M;
          }
          return;
        }
        auto p = cur[k].first;
        auto e = cur[k].second;
        long long nx = x;
        for (int e1 = 0; e1 <= e; ++e1) {
          if (e1) {
            nx *= p;
            if (nx > b) break;
          }
          long long ny = y;
          for (int e2 = 0; e1 + e2 <= e; ++e2) {
            if (e2) {
              ny *= p;
              if (ny > b) break;
            }
            dfs(dfs, k + 1, nx, ny);
          }
        }
      };
      for (int i = 0; i <= n - l; ++i) {
        num = l + i;
        cur = fac[i];
        dfs(dfs, 0, 1, 1);
      }
      return h;
    }
    ```

## Du's Sieve

Earlier, we discussed how to compute the prefix sums of the Dirichlet convolution of arithmetic functions. This section considers its inverse process: given $f \ast g = h$ with $f$ and $h$ known, compute the prefix sums of $g$:

$$
G(n) = \sum_{x=1}^ng(x).
$$

In other words, this section considers computing the prefix sums of the quotient of two arithmetic functions in the sense of Dirichlet convolution. Throughout this section, we assume $f(1)\neq 0$ to ensure that $f$ is invertible.

To this end, setting $x_0 > n$ in the formula of the Dirichlet hyperbola method yields

$$
H(n) = \sum_{x=1}^{n}f(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right).
$$

Solving directly for $G(n)$ gives

$$
G(n) = \dfrac{1}{f(1)}\left(H(n)-\sum_{x=2}^nf(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right)\right).
$$

This is the formula for Du's sieve. In fact, for any $x_0 \ge 1$, we always have

$$
G(n) = \dfrac{1}{f(1)}\left(H(n)-\sum_{x=2}^{\lfloor x_0\rfloor}f(x)G\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right) - \sum_{y=1}^{\lfloor y_0\rfloor}F\left(\left\lfloor\dfrac{n}{y}\right\rfloor\right)g(y) + F(\lfloor x_0\rfloor)G(\lfloor y_0\rfloor)\right).
$$

Regardless of the form, this is a recurrence relation for $G(n)$. To compute the value of $G(n)$, we need to compute the values of $G$ at $D(n)\setminus\{n\}$. Because $D(n)$ possesses a [recursive structure](./sqrt-decomposition.md#properties)—that is, for $m\in D(n)$, we always have $D(m)\subseteq D(n)$—throughout the entire recursive computation, each value of $G$ at an element of $D(n)$ only needs to be computed once. In other words, when computing $G(n)$, we actually obtain the block sieve $\mathcal S_g(n)$ of $g$.

In implementation, one can use a recursive approach with memoization to avoid redundant computations. Alternatively, one can use an iterative approach, computing the value of $G$ at each point in $D(n)$ in increasing order. In this case, the summation in the formula can be computed using either number-theoretic square-root decomposition or the Dirichlet hyperbola method.

The complexities of these implementations are the same. Since Du's sieve always yields a block sieve, the complexity of Du's sieve is essentially equivalent to the complexity of computing a block sieve. If the only known information consists of the block sieves of $F$ and $H$, then the complexity of Du's sieve is $O(n^{3/4})$. If for some $z\ge\sqrt{n}$, the point values of $g$ for $1\le x \le z$ can be preprocessed in $T_0(z)$ time, then the complexity of Du's sieve is

$$
O\left(T_0(z) + \dfrac{n}{\sqrt{z}}\right).
$$

When $g$ is a multiplicative function, a linear sieve can be applied, meaning $T_0(z)=\Theta(z)$, so the optimal choice is to preprocess up to $z = n^{2/3}$, giving a total time complexity of $O(n^{2/3})$. For more general cases, the total time complexity is $O(n^{2/3}(\log n)^{1/3})$. All of these are completely consistent with the analysis in the block sieve section.

??? warning "Omission of memoization in a recursive implementation leads to incorrect complexity"
    In the formula for Du's sieve, computing the value of $G(n)$ depends on the values of $G$ in $D(n)\setminus\{n\}$. The key to guaranteeing the complexity here is noticing the recursive structure of the set $D(n)$: when $m\in D(n)$, $D(m)\subseteq D(n)$. Using this property, the computation can be accelerated via memoization. With memoization, as shown earlier, the algorithm's complexity is $O(n^{3/4})$. What we wish to point out here is that without memoization, the algorithm's complexity is wrong.
    
    Let $T(n)$ be the complexity of computing $G(n)$ using the recursive method without memoization. Then, we have
    
    $$
    \begin{aligned}
    T(n) &= \Theta(\sqrt{n}) + \sum_{d\in D(n),~d\neq n}T(d)\\
    &= \Theta(\sqrt{n}) + \sum_{x=1}^{\lfloor n/\lfloor\sqrt{n}\rfloor\rfloor - 1} T(x) + \sum_{x = 2}^{\lfloor\sqrt{n}\rfloor}T\left(\left\lfloor\dfrac{n}{x}\right\rfloor\right).
    \end{aligned}
    $$
    
    Using a proof approach similar to the [Master Theorem](../../basic/complexity.md#master-theorem), it can be shown that the last term dominates the growth of this expression, and $T(n)\in\Theta(n^\alpha)$, where $\alpha\approx 1.73$ is the root of $\zeta(\alpha)=2$.

When applying Du's sieve to compute the prefix sums of an arithmetic function $g$, the key lies in finding suitable $f$ and $h$ such that $h=f\ast g$ and the block sieves of both $f$ and $h$ are easy to compute. Sometimes such $f$ and $h$ are obvious; other times, they need to be derived using properties of Dirichlet convolution, or found by computing the corresponding Dirichlet generating functions or Bell series (when multiplicativity holds). The example problems below illustrate these cases.

## Example Problems

This section introduces several problems on computing the prefix sums of arithmetic functions.

???+ example "[AtCoder Regular Contest 116 C - Multiple Sequences](https://atcoder.jp/contests/arc116/tasks/arc116_c)"
    Given positive integers $N$ and $M$. Calculate the number of sequences $A$ of length $N$ satisfying $1 \le A_i \le M$ and that $A_i$ divides $A_{i+1}$. Output the answer modulo $998244353$. Constraints: $1 \le N, M \le 2\times 10^5$.
    
    ??? note "Solution"
        Let $f_n(m)$ be the number of sequences of length $n$ with $A_n=m$. Then the final answer is $\sum_{m=1}^M f_N(m)$. To compute $f_n(m)$, consider applying dynamic programming. The state transition equation is:
        
        $$
        f_n(m) = \sum_{k\mid m}f_{n-1}(k).
        $$
        
        Using the notation of Dirichlet convolution, this can be written as $f_n = f_{n-1}\ast 1$, where $1$ is the constant arithmetic function. Noting that $f_1 = 1$, by induction we have $f_n = 1 ^{\ast n}$. That is, $f_n$ is the convolution of $n$ constant functions. The final answer is the prefix sum of $f_N$. Since only multiplicative functions are involved in the process, using the method for computing the prefix sum of Dirichlet convolutions introduced earlier, a single convolution prefix sum computation takes only $O(M^{2/3})$ time; further using [Binary Exponentiation](../binary-exponentiation.md), we only need to compute $O(\log N)$ convolution prefix sums to obtain the prefix sum of $f_N$. The overall time complexity is $O(M^{2/3}\log N)$.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <cassert>
        #include <cmath>
        #include <iostream>
        #include <vector>
        
        constexpr int M = 998244353;
        
        // Compute the Dirichlet convolution h = f * g.
        // Assume that h is multiplicative.
        auto dirichlet_convolute(const std::vector<int>& f, const std::vector<int>& g) {
          int n = f.size() - 1;
          std::vector<int> h(n + 1), primes, rem(n + 1), lpf(n + 1);
          std::vector<bool> vis(n + 1);
          h[1] = 1;
          for (int x = 2; x <= n; ++x) {
            if (!vis[x]) {
              primes.push_back(x);
              rem[x] = 1;
              lpf[x] = x;
            }
            for (int p : primes) {
              if (x * p > n) break;
              vis[x * p] = true;
              rem[x * p] = x % p ? x : rem[x];
              lpf[x * p] = p;
              if (x % p == 0) break;
            }
            if (rem[x] == 1) {  // prime powers.
              for (int k = x; k; k /= lpf[x]) {
                (h[x] += (long long)f[k] * g[x / k] % M) %= M;
              }
            } else {  // other cases.
              h[x] = (long long)h[rem[x]] * h[x / rem[x]] % M;
            }
          }
          return h;
        }
        
        // Block sieve convolution for multiplicative functions.
        struct BlockSieve {
          int n, z;
          std::vector<int> f, F, F2;
        
          BlockSieve(int _n, int _z)
              : n(_n), z(_z), f(_z + 1), F(_z + 1), F2(_n / _z + 1) {}
        
          int sum(int x) const { return x <= z ? F[x] : F2[n / x]; }
        
          BlockSieve operator*(const BlockSieve& oth) const {
            assert(n == oth.n && z == oth.z);
            BlockSieve res(n, z);
            res.f = dirichlet_convolute(f, oth.f);
            for (int i = 1; i <= z; ++i) {
              res.F[i] = (res.F[i - 1] + res.f[i]) % M;
            }
            for (int i = 1; i <= n / z; ++i) {
              int k = n / i;
              int sqr = std::sqrt(k + 0.25l);
              for (int x = 1; x <= sqr; ++x) {
                (res.F2[i] += (long long)f[x] * oth.sum(k / x) % M) %= M;
                (res.F2[i] += (long long)sum(k / x) * oth.f[x] % M) %= M;
              }
              (res.F2[i] += (M - (long long)sum(sqr) * oth.sum(sqr) % M)) %= M;
            }
            return res;
          }
        };
        
        int main() {
          int n, k;
          std::cin >> k >> n;
          int z = std::pow(n, 2.0l / 3);
          // Initialization of inputs.
          BlockSieve po(n, z);
          for (int i = 1; i <= z; ++i) {
            po.f[i] = 1;
            po.F[i] = i;
          }
          for (int i = 1; i <= n / z; ++i) {
            po.F2[i] = n / i;
          }
          BlockSieve res(n, z);
          res.f[1] = 1;
          for (int i = 1; i <= z; ++i) {
            res.F[i] = 1;
          }
          for (int i = 1; i <= n / z; ++i) {
            res.F2[i] = 1;
          }
          // Binary exponentiation.
          for (; k; k >>= 1) {
            if (k & 1) res = res * po;
            po = po * po;
          }
          std::cout << res.sum(n) << std::endl;
          return 0;
        }
        ```

???+ example "[P4213 [Template] Du's Sieve (Sum)](https://www.luogu.com.cn/problem/P4213)"
    Let $\mu$ and $\varphi$ be the Möbius function and Euler's totient function, respectively. Find the values of $S_1(n)= \sum_{i=1}^{n} \mu(i)$ and $S_2(n)= \sum_{i=1}^{n} \varphi(i)$. Constraints: $1\leq n<2^{31}$.
    
    ??? note "Solution"
        Note the Dirichlet convolution identities:
        
        $$
        \varepsilon = \mu \ast 1,~ \operatorname{id} = \varphi \ast 1.
        $$
        
        where $\varepsilon(n) = [n=1]$ is the identity element function of Dirichlet convolution, $\operatorname{id}(n) = n$ is the identity function, and $1(n) = 1$ is the constant function. Since the prefix sums of all three functions can be computed in $O(1)$ time and all three are multiplicative functions, they can be computed in $O(n^{2/3})$ time using Du's Sieve introduced earlier.
        
        Another method for computing the prefix sum of Euler's totient function is to use [Möbius Inversion](./mobius.md). Note that
        
        $$
        \begin{aligned}
        S_2(n) &= \sum_{i=1}^n\varphi(i) = \sum_{i=1}^n\sum_{j=1}^i[i\perp j] \\
        &= \sum_{i=1}^n\sum_{j=1}^i\sum_d\mu(d)[d\mid i][d\mid j] \\
        &= \sum_d\mu(d)\dfrac{1}{2}\left\lfloor\dfrac{n}{d}\right\rfloor\left(\left\lfloor\dfrac{n}{d}\right\rfloor+1\right).
        \end{aligned}
        $$
        
        During the number-theoretic block decomposition, the prefix sum of $\mu(d)$ is needed, which can be precomputed using Du's Sieve. The time complexity remains $O(n^{2/3})$.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <cstring>
        #include <iostream>
        #include <map>
        using namespace std;
        constexpr int MAXN = 2000010;
        long long T, n, pri[MAXN], cur, mu[MAXN], sum_mu[MAXN];
        bool vis[MAXN];
        map<long long, long long> mp_mu;
        
        long long S_mu(long long x) {  // Compute prefix sum of mu
          if (x < MAXN) return sum_mu[x];
          if (mp_mu[x]) return mp_mu[x];  // Return directly if the mu value for this size is already in map
          long long ret = (long long)1;
          for (long long i = 2, j; i <= x; i = j + 1) {
            j = x / (x / i);
            ret -= S_mu(x / i) * (j - i + 1);
          }
          return mp_mu[x] = ret;  // Path compression for future calculations
        }
        
        long long S_phi(long long x) {  // Compute prefix sum of phi
          long long ret = (long long)0;
          long long j;
          for (long long i = 1; i <= x; i = j + 1) {
            j = x / (x / i);
            ret += (S_mu(j) - S_mu(i - 1)) * (x / i) * (x / i);
          }
          return (ret - 1) / 2 + 1;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> T;
          mu[1] = 1;
          for (int i = 2; i < MAXN; i++) {  // Precompute mu array using linear sieve
            if (!vis[i]) {
              pri[++cur] = i;
              mu[i] = -1;
            }
            for (int j = 1; j <= cur && i * pri[j] < MAXN; j++) {
              vis[i * pri[j]] = true;
              if (i % pri[j])
                mu[i * pri[j]] = -mu[i];
              else {
                mu[i * pri[j]] = 0;
                break;
              }
            }
          }
          for (int i = 1; i < MAXN; i++)
            sum_mu[i] = sum_mu[i - 1] + mu[i];  // Compute prefix sum of mu array
          while (T--) {
            cin >> n;
            cout << S_phi(n) << ' ' << S_mu(n) << '\n';
          }
          return 0;
        }
        ```

???+ example "[Luogu P3768 Simple Math Problem](https://www.luogu.com.cn/problem/P3768)"
    Given $p$ and $n$, compute
    
    $$
    \sum_{i=1}^n\sum_{j=1}^nij\cdot\gcd(i,j)\pmod p.
    $$
    
    Constraints: $n\leq 10^{10}$, $5\times 10^8\leq p\leq 1.1\times 10^9$, and $p$ is prime.
    
    ??? note "Solution"
        Using the properties of [Euler's Totient Function](./euler-totient.md), we perform the following inversion:
        
        $$
        \begin{aligned}
        T(n) &= \sum_{i=1}^n\sum_{j=1}^nij\cdot\gcd(i,j)\\
        &= \sum_{i=1}^n\sum_{j=1}^nij\sum_d\varphi(d)[d\mid i][d\mid j]\\
        &= \sum_d\varphi(d)\left(\sum_{i=1}^{\lfloor n/d\rfloor}id\right)\left(\sum_{j=1}^{\lfloor n/d\rfloor}jd\right)\\
        &= \sum_d d^2\varphi(d) F\left(\left\lfloor\dfrac{n}{d}\right\rfloor\right)^2.
        \end{aligned}
        $$
        
        where $F(n) = \dfrac{1}{2}n(n+1)$. This expression can be computed via number-theoretic block decomposition, which requires precomputing the prefix sum of $d^2\varphi(d)$.
        
        To do this, we can use Du's Sieve. Let $f(n)=(\operatorname{id}^2\varphi)(n)$ and $S(n)=\sum_{i=1}^n f(i)$. The key to applying Du's Sieve is constructing a function $g$ such that both $f\ast g$ and $g$ can be summed quickly. Earlier, we discussed how to precompute the prefix sum of $\varphi$ using Du's Sieve, which only requires the relation $\operatorname{id} = \varphi\ast 1$. Compared to $\varphi$, $f$ here has an extra factor of $\operatorname{id}^2$. Since $\operatorname{id}$ is a completely multiplicative function, by the [properties](./dirichlet.md#properties) of Dirichlet convolution, we can similarly multiply each term by $\operatorname{id}^2$ to obtain
        
        $$
        \operatorname{id}^3 = f \ast \operatorname{id}^2.
        $$
        
        Since the prefix sums of $\operatorname{id}^2(n)=n^2$ and $\operatorname{id}^3(n)=n^3$ can both be computed in $O(1)$ time, the prefix sum of $f$ can be precomputed in $O(n^{2/3})$ time. Combined with number-theoretic block decomposition, the overall time complexity remains $O(n^{2/3})$.
        
        Another method to express such multiplicative functions as a quotient (in the sense of Dirichlet convolution) of two functions is to use [Dirichlet Generating Functions](./dirichlet.md#dirichlet-generating-functions).
    
    ??? note "Reference Implementation"
        ```cpp
        // Don't shrink the array to save memory, or it will get stuck at 80
        #include <cmath>
        #include <iostream>
        #include <map>
        using namespace std;
        constexpr int N = 5e6, NP = 5e6, SZ = N;
        long long n, P, inv2, inv6, s[N];
        int phi[N], p[NP], cnt, pn;
        bool bp[N];
        map<long long, long long> s_map;
        
        long long ksm(long long a, long long m) {  // For computing modular inverse
          long long res = 1;
          while (m) {
            if (m & 1) res = res * a % P;
            a = a * a % P, m >>= 1;
          }
          return res;
        }
        
        void prime_work(int k) {  // Linear sieve for phi and s
          bp[0] = bp[1] = true, phi[1] = 1;
          for (int i = 2; i <= k; i++) {
            if (!bp[i]) p[++cnt] = i, phi[i] = i - 1;
            for (int j = 1; j <= cnt && i * p[j] <= k; j++) {
              bp[i * p[j]] = true;
              if (i % p[j] == 0) {
                phi[i * p[j]] = phi[i] * p[j];
                break;
              } else
                phi[i * p[j]] = phi[i] * phi[p[j]];
            }
          }
          for (int i = 1; i <= k; i++)
            s[i] = (1ll * i * i % P * phi[i] % P + s[i - 1]) % P;
        }
        
        long long s3(long long k) {  // Sum of cubes
          return k %= P, (k * (k + 1) / 2) % P * ((k * (k + 1) / 2) % P) % P;
        }
        
        long long s2(long long k) {  // Sum of squares
          return k %= P, k * (k + 1) % P * (k * 2 + 1) % P * inv6 % P;
        }
        
        long long calc(long long k) {  // Compute S(k)
          if (k <= pn) return s[k];
          if (s_map[k]) return s_map[k];  // Use map for discrete storage of values exceeding pn
          long long res = s3(k), pre = 1, cur;
          for (long long i = 2, j; i <= k; i = j + 1)
            j = k / (k / i), cur = s2(j),
            res = (res - calc(k / i) * (cur - pre) % P) % P, pre = cur;
          return s_map[k] = (res + P) % P;
        }
        
        long long solve() {
          long long res = 0, pre = 0, cur;
          for (long long i = 1, j; i <= n; i = j + 1) {
            j = n / (n / i);
            cur = calc(j);
            res = (res + (s3(n / i) * (cur - pre)) % P) % P;
            pre = cur;
          }
          return (res + P) % P;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> P >> n;
          inv2 = ksm(2, P - 2), inv6 = ksm(6, P - 2);
          pn = (long long)pow(n, 0.666667);  // n^(2/3)
          prime_work(pn);
          cout << solve();
          return 0;
        }
        ```

## Practice Problems

-   [AtCoder Xmas Contest 2019 D - Sum of (-1)^f(n)](https://atcoder.jp/contests/xmascon19/tasks/xmascon19_d)

## References and Notes

-   Ren Zhizhou. 2016. "Several Methods for Summing Multiplicative Functions." 2016 IOI China National Team Candidate Paper.
-   Zhou Kangyang. 2024. "Some Advances on Summation Problems of Multiplicative Functions." 2024 IOI China National Team Candidate Paper.
-   [Dirichlet hyperbola method - Wikipedia](https://en.wikipedia.org/wiki/Dirichlet_hyperbola_method)
-   [Time and Space Complexity Analysis of Du's Sieve - riteme.site](https://riteme.site/blog/2018-9-11/time-space-complexity-dyh-algo.html)
-   [A Simplified Exposition of Common Arithmetic Function Summation Methods in OI by negiizhao - UOJ](https://negiizhao.blog.uoj.ac/blog/7165)
-   [Dirichlet Product and Prefix Sums of Arithmetic Functions by maspy](https://maspypy.com/dirichlet-%e7%a9%8d%e3%81%a8%e3%80%81%e6%95%b0%e8%ab%96%e9%96%a2%e6%95%b0%e3%81%ae%e7%b4%af%e7%a9%8d%e5%92%8c)
-   [Dirichlet convolution. Part 1: Fast prefix sum computations by adamant - Codeforces](https://codeforces.com/blog/entry/117635)

[^piltz]: [Piltz divisor problem - Divisor summatory function - Wikipedia](https://en.wikipedia.org/wiki/Divisor_summatory_function#Piltz_divisor_problem)
