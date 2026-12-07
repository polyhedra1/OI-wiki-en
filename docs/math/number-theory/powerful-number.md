## Definition

The Powerful Number sieve (hereinafter referred to as PN sieve) is similar to the Duijiao Sieve (Min_25 / Du sieve), or rather, an extension of the Du sieve that can be used to compute prefix sums of certain multiplicative functions.

**Requirements**:

-   There exists a function $g$ such that:
    -   $g$ is a multiplicative function.
    -   $g$ has an easily computable prefix sum.
    -   For any prime $p$, $g(p) = f(p)$.

Suppose we want to find the prefix sum of a multiplicative function $f$, denoted as $F(n) = \sum_{i=1}^{n} f(i)$.

## Powerful Number

**Definition**: For a positive integer $n$, let its prime factorization be $n = \prod_{i=1}^{m} p_{i}^{e_{i}}$. $n$ is a Powerful Number (PN) if and only if $\forall 1 \le i \le m, e_{i} > 1$.

**Property 1**: Every PN can be expressed in the form $a^{2}b^{3}$.

**Proof**: If $e_i$ is even, combine $p_{i}^{e_{i}}$ into $a^{2}$; if $e_i$ is odd, first combine $p_{i}^{3}$ into $b^{3}$, and then combine $p_{i}^{e_{i}-3}$ into $a^{2}$.

**Property 2**: There are at most $O(\sqrt{n})$ PN numbers up to $n$.

**Proof**: Consider enumerating $a$, and then count the number of valid $b$. The number of PN numbers is approximately

$$
\int_{1}^{\sqrt{n}} \sqrt[3]{\frac{n}{x^2}} \mathrm{d}x = O(\sqrt{n})
$$

So how do we find all PNs up to $n$? We can use a linear prime sieve to find all primes up to $\sqrt{n}$, and then use DFS to search over the exponents of each prime. Since there are at most $O(\sqrt{n})$ PNs up to $n$, the search is performed at most $O(\sqrt{n})$ times.

## PN Sieve

First, construct a multiplicative function $g$ whose prefix sum is easy to compute, such that for primes $p$, $g(p) = f(p)$. Let $G(n) = \sum_{i=1}^{n} g(i)$.

Next, construct a function $h = f / g$, where $/$ denotes Dirichlet convolution division. According to the properties of Dirichlet convolution, $h$ is also a multiplicative function, and thus $h(1) = 1$. We have $f = g * h$, where $*$ denotes Dirichlet convolution.

For a prime $p$, $f(p) = g(1)h(p) + g(p)h(1) = h(p) + g(p) \implies h(p) = 0$. Using $h(p)=0$ and the fact that $h$ is multiplicative, we can deduce that for any non-PN number $n$, $h(n) = 0$, meaning $h$ only takes non-zero (or effective) values at PNs.

Now, based on $f = g * h$, we have

$$
\begin{aligned}
F(n) &= \sum_{i = 1}^{n} f(i)\\
     &= \sum_{i = 1}^{n} \sum_{d|i} h(d) g\left(\frac{i}{d}\right)\\
     &= \sum_{d=1}^{n} \sum_{i=1}^{\lfloor \frac{n}{d}\rfloor} h(d) g(i)\\
     &= \sum_{d=1}^{n} h(d) \sum_{i=1}^{\lfloor \frac{n}{d}\rfloor}  g(i) \\
     &= \sum_{d=1}^{n} h(d) G\left(\left\lfloor \frac{n}{d}\right\rfloor\right)\\
     &= \sum_{\substack{d=1 \\ d \text{ is PN}}}^{n}h(d) G\left(\left\lfloor \frac{n}{d}\right\rfloor\right)
\end{aligned}
$$

Find all PNs in $O(\sqrt{n})$ time and compute all effective values of $h$. To compute the effective values of $h$, we only need to compute the values at $h(p^c)$, and then use the multiplicativity of $h$ to derive all its effective values. Finally, for each effective value $d$, we compute $h(d)G\left(\left\lfloor \dfrac{n}{d} \right\rfloor\right)$ and sum them up to get $F(n)$.

Now let's consider computing $h(p^c)$. There are two methods: one is to directly derive a closed-form formula for $h(p^c)$ in terms of $p$ and $c$, and then compute $h(p^c)$ using the formula; the other is to use $f = g * h$, which gives $f(p^c) = \sum_{i=0}^c g(p^i)h(p^{c-i})$. Rearranging this gives $h(p^c) = f(p^c) - \sum_{i=1}^{c}g(p^i)h(p^{c-i})$. We can then iterate over primes $p$ and exponents $c$ to solve for all $h(p^c)$.

### Algorithm Steps

1.  Construct $g$.
2.  Construct a method to quickly compute $G$.
3.  Compute $h(p^c)$.
4.  Search for PNs, accumulating the answer along the way.
5.  Obtain the result.

For step 3, we can either compute values directly using formulas, precompute them into a lookup table via enumeration, or compute them on-the-fly during the search.

### Properties

Taking the second method of computing $h(p^c)$ as an example, the analysis can be divided into two parts: computing $h(p^c)$ and searching.

For the first part, since the number of primes up to $\sqrt{n}$ is $O\left(\dfrac{\sqrt{n}}{\log n}\right)$, and the maximum exponent $c$ for each prime $p$ is at most $\log n$, computing $h(p^c)$ takes $(c - 1)$ iterations. Thus, the time complexity of the first part is $O\left(\dfrac{\sqrt{n}}{\log n} \cdot \log n \cdot \log n\right) = O(\sqrt{n}\log{n})$, which is a loose upper bound. Depending on the specific problem, additional optimizations can often be applied to lower the time complexity of this part.

For the searching part, since there are at most $O(\sqrt{n})$ PNs up to $n$, the search runs at most $O(\sqrt{n})$ times. For each PN, the time complexity depends on the method used to compute $G$. For example, assuming the time complexity of computing $G\left(\left\lfloor \dfrac{n}{d}\right\rfloor\right)$ is $O(1)$, the complexity of the second part is $O(\sqrt{n})$.

In particular, if we use the Du sieve to compute $G\left(\left\lfloor \dfrac{n}{d}\right\rfloor\right)$, the time complexity of the second part becomes the time complexity of the Du sieve, which is $O(n^{\frac{2}{3}})$. If $G(n)$ is computed once beforehand, and optimized with a linear sieve along with data structures supporting fast random access (such as `std::map` and `std::unordered_map` in C++) to cache larger values, all values of $G\left(\left\lfloor \dfrac{n}{d}\right\rfloor\right)$ needed during the Du sieve will already be cached in the linear sieve table or the `std::map`. This can be directly verified via programs.

Regarding space complexity, the bottleneck lies in storing $h(p^c)$. If a 2D array $a$ is used, where $a_{i,j}$ stores the value of $h(p_i^j)$, the space complexity is $O\left(\dfrac{\sqrt{n}}{\log n} \cdot \log n\right) = O(\sqrt{n})$.

## Example Problems

### [Luogu P5325 [Template] Min_25 Sieve](https://www.luogu.com.cn/problem/P5325)

**Problem Description**: Given the multiplicative function $f(p^k) = p^k(p^k-1)$, compute $\sum_{i=1}^{n} f(i)$.

It is easy to see that $f(p) = p(p-1) = \operatorname{id}(p)\varphi(p)$. We can construct $g(n) = \operatorname{id}(n)\varphi(n)$.

Consider using the Du sieve to compute $G(n)$. Based on $(\operatorname{id}\cdot \varphi) * \operatorname{id} = \operatorname{id}_2$, we get $G(n)= \sum_{i=1}^{n} i^2 - \sum_{d=2}^{n} d \cdot G\left(\left\lfloor \dfrac{n}{d} \right\rfloor\right)$.

The values of $h(p^k)$ can then be computed by iteration. We will omit the details of that method here.

Alternatively, for this problem, we can directly derive a formula for $h(p^k)$ in terms of $p$ and $k$ as follows:

$$
\begin{aligned}
& f(p^k) = \sum_{i=0}^{k} g(p^{k-i})h(p^i)\\
\iff & p^k(p^k-1) = \sum_{i=0}^{k} p^{k-i}\varphi(p^{k-i}) h(p^i)\\
\iff & p^k(p^k-1) = \sum_{i=0}^{k} p^{2k-2i-1}(p - 1) h(p^i)\\
\iff & p^k(p^k-1) = h(p^k) + \sum_{i=0}^{k-1} p^{2k-2i-1}(p - 1) h(p^i)\\
\iff & h(p^k) = p^k(p^k-1) - \sum_{i=0}^{k-1} p^{2k-2i-1}(p - 1) h(p^i)\\
\iff & h(p^k) - p^2h(p^{k-1}) = p^{k}(p^k-1)-p^{k+1}(p^{k-1}-1) - p(p-1)h(p^{k-1})\\
\iff & h(p^k) - ph(p^{k-1}) = p^{k+1} - p^k\\
\iff & \frac{h(p^k)}{p^k} - \frac{h(p^{k-1})}{p^{k-1}} = p - 1\\
\end{aligned}
$$

Then, using $h(p) = 0$, by accumulation we can deduce that $h(p^k) = (k-1)(p-1)p^k$.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <map>
    using namespace std;

    constexpr int MOD = 1e9 + 7;

    template <typename T>
    int mint(T x) {
      x %= MOD;
      if (x < 0) x += MOD;
      return x;
    }

    int add(int x, int y) { return x + y >= MOD ? x + y - MOD : x + y; }

    int mul(int x, int y) { return (long long)1 * x * y % MOD; }

    int sub(int x, int y) {
      return x < y ? x - y + MOD : x - y;  // Prevent negative numbers
    }

    int qp(int x, int y) {
      int r = 1;
      for (; y; y >>= 1) {
        if (y & 1) r = mul(r, x);
        x = mul(x, x);
      }
      return r;
    }

    int inv(int x) { return qp(x, MOD - 2); }

    namespace PNS {
    constexpr int N = 2e6 + 5;
    constexpr int M = 35;

    long long global_n;

    int g[N], sg[N];

    int h[N][M];
    bool vis_h[N][M];

    int ans;

    int pcnt, prime[N], phi[N];
    bool isp[N];

    void sieve(int n) {
      pcnt = 0;
      for (int i = 2; i <= n; ++i) isp[i] = true;  // Determine prime array
      phi[1] = 1;
      for (int i = 2; i <= n; ++i) {
        if (isp[i]) {
          ++pcnt;
          prime[pcnt] = i;
          phi[i] = i - 1;
        }
        for (int j = 1; j <= pcnt; ++j) {  // Filter out non-primes
          long long nxt = (long long)1 * i * prime[j];
          if (nxt > n) break;
          isp[nxt] = false;
          if (i % prime[j] == 0) {  // Case where i is not a prime
            phi[nxt] = phi[i] * prime[j];
            break;
          }
          phi[nxt] = phi[i] * phi[prime[j]];
        }
      }

      for (int i = 1; i <= n; ++i) g[i] = mul(i, phi[i]);

      sg[0] = 0;
      for (int i = 1; i <= n; ++i) sg[i] = add(sg[i - 1], g[i]);  // Prefix sums of function g
    }

    int inv2, inv6;

    void init() {
      sieve(N - 1);
      for (int i = 1; i <= pcnt; ++i) h[i][0] = 1, h[i][1] = 0;
      for (int i = 1; i <= pcnt; ++i) vis_h[i][0] = vis_h[i][1] = true;
      inv2 = inv(2);
      inv6 = inv(6);
    }

    int S1(long long n) { return mul(mul(mint(n), mint(n + 1)), inv2); }

    int S2(long long n) {
      return mul(mul(mint(n), mul(mint(n + 1), mint(n * 2 + 1))), inv6);
    }

    map<long long, int> mp_g;

    int G(long long n) {
      if (n < N) return sg[n];
      if (mp_g.count(n)) return mp_g[n];

      int ret = S2(n);
      for (long long i = 2, j; i <= n; i = j + 1) {
        j = n / (n / i);
        ret = sub(ret, mul(sub(S1(j), S1(i - 1)), G(n / i)));
      }
      mp_g[n] = ret;
      return ret;
    }

    void dfs(long long d, int hd, int pid) {
      ans = add(ans, mul(hd, G(global_n / d)));

      for (int i = pid; i <= pcnt; ++i) {
        if (i > 1 && d > global_n / prime[i] / prime[i]) break;  // Pruning

        int c = 2;
        for (long long x = d * prime[i] * prime[i]; x <= global_n;
             x *= prime[i], ++c) {  // Compute functions f and g
          if (!vis_h[i][c]) {
            int f = qp(prime[i], c);
            f = mul(f, sub(f, 1));
            int g = mul(prime[i], prime[i] - 1);
            int t = mul(prime[i], prime[i]);

            for (int j = 1; j <= c; ++j) {
              f = sub(f, mul(g, h[i][c - j]));
              g = mul(g, t);
            }
            h[i][c] = f;
            vis_h[i][c] = true;
          }

          if (h[i][c]) dfs(x, mul(hd, h[i][c]), i + 1);
        }
      }
    }

    int solve(long long n) {
      global_n = n;
      ans = 0;
      dfs(1, 1, 1);
      return ans;
    }
    }  // namespace PNS

    int main() {
      PNS::init();
      long long n;
      cin >> n;
      cout << PNS::solve(n) << '\n';
      return 0;
    }
    ```

### ["LOJ #6053" Simple Function](https://loj.ac/problem/6053)

Given $f(n)$:

$$
f(n) =
\begin{cases}
1 & n = 1 \\
p \oplus c & n=p^c \\
f(a)f(b) & n=ab \text{ and } a \perp b
\end{cases}
$$

It is easy to see:

$$
f(p) =
\begin{cases}
p + 1 & p = 2 \\
p - 1 & \text{otherwise} \\
\end{cases}
$$

Construct $g$ as

$$
g(n) =
\begin{cases}
3 \varphi(n) & 2 \mid n \\
\varphi(n) & \text{otherwise} \\
\end{cases}
$$

It is easy to prove that $g(p) = f(p)$ and $g$ is a multiplicative function.

Now let's consider computing $G(n)$.

$$
\begin{aligned}
G(n)
&= \sum_{i=1}^{n}[i \bmod 2 = 1] \varphi(i) + 3 \sum_{i=1}^{n}[i \bmod 2 = 0] \varphi(i)\\
&= \sum_{i=1}^{n} \varphi(i) + 2\sum_{i=1}^{n} [i \bmod 2 = 0]\varphi(i) \\
&= \sum_{i=1}^{n} \varphi(i) + 2\sum_{i=1}^{\lfloor \frac{n}{2} \rfloor} \varphi(2i)
\end{aligned}
$$

Let $S_1(n) = \sum_{i=1}^{n} \varphi(i)$ and $S_2(n) = \sum_{i=1}^{n} \varphi(2i)$, then $G(n) = S_1(n) + 2S_2\left(\left\lfloor \dfrac{n}{2} \right\rfloor\right)$.

When $2 \mid n$, we have

$$
\begin{aligned}
S_2(n)
&= \sum_{i=1}^{n} \varphi(2i) \\
&= \sum_{i=1}^{\frac{n}{2}} (\varphi(2(2i-1)) + \varphi(2(2i))) \\
&= \sum_{i=1}^{\frac{n}{2}} (\varphi(2i-1) + 2\varphi(2i)) \\
&= \sum_{i=1}^{\frac{n}{2}} (\varphi(2i-1) + \varphi(2i)) + \sum_{i=1}^{\frac{n}{2}} \varphi(2i) \\
&= \sum_{i=1}^{n} \varphi(i) + S_2\left(\frac{n}{2}\right)\\
&= S_1(n) + S_2\left(\left\lfloor \frac{n}{2} \right\rfloor\right)\\
\end{aligned}
$$

When $2 \nmid n$, we have

$$
\begin{aligned}
S_2(n)
&= S_2(n-1) + \varphi(2n) \\
&= S_2(n-1) + \varphi(n) \\
&= \sum_{i=1}^{n-1} \varphi(i) + S_2\left(\frac{n-1}{2}\right) + \varphi(n)\\
&= S_1(n) + S_2\left(\left\lfloor \frac{n}{2} \right\rfloor\right)\\
\end{aligned}
$$

In summary, $S_2(n) = S_1(n) + S_2\left(\left\lfloor \dfrac{n}{2} \right\rfloor\right)$.

$S_1$ can be computed using the Du sieve, and $S_2$ can be directly evaluated using the formula, allowing us to compute $G$.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <map>
    using namespace std;

    constexpr int MOD = 1e9 + 7;
    constexpr int inv2 = (MOD + 1) / 2;

    template <typename T>
    int mint(T x) {
      x %= MOD;
      if (x < 0) x += MOD;
      return x;
    }

    int add(int x, int y) {
      return x + y >= MOD ? x + y - MOD : x + y;  // Prevent exceeding modulo
    }

    int mul(int x, int y) { return (long long)1 * x * y % MOD; }

    int sub(int x, int y) {
      return x < y ? x - y + MOD : x - y;  // Prevent negative numbers
    }

    namespace PNS {
    constexpr int N = 2e6 + 5;
    constexpr int M = 35;

    long long global_n;

    int s1[N], s2[N];

    int h[N][M];
    bool vis_h[N][M];

    int ans;

    int pcnt, prime[N], phi[N];
    bool isp[N];

    void sieve(int n) {
      pcnt = 0;
      for (int i = 2; i <= n; ++i) isp[i] = true;  // Determine prime array
      phi[1] = 1;
      for (int i = 2; i <= n; ++i) {
        if (isp[i]) {
          ++pcnt;
          prime[pcnt] = i;
          phi[i] = i - 1;
        }
        for (int j = 1; j <= pcnt; ++j) {  // Filter out non-primes
          long long nxt = (long long)1 * i * prime[j];
          if (nxt > n) break;
          isp[nxt] = false;
          if (i % prime[j] == 0) {  // Case where i is not a prime
            phi[nxt] = phi[i] * prime[j];
            break;
          }
          phi[nxt] = phi[i] * phi[prime[j]];
        }
      }

      s1[0] = 0;
      for (int i = 1; i <= n; ++i) s1[i] = add(s1[i - 1], phi[i]);

      s2[0] = 0;
      for (int i = 1; i <= n / 2; ++i) {
        s2[i] = add(s2[i - 1], phi[2 * i]);
      }
    }

    void init() {
      sieve(N - 1);
      for (int i = 1; i <= pcnt; ++i) h[i][0] = 1;
      for (int i = 1; i <= pcnt; ++i) vis_h[i][0] = true;
    }

    map<long long, int> mp_s1;

    int S1(long long n) {
      if (n < N) return s1[n];
      if (mp_s1.count(n)) return mp_s1[n];

      int ret = mul(mul(mint(n), mint(n + 1)), inv2);
      for (long long i = 2, j; i <= n; i = j + 1) {
        j = n / (n / i);
        ret = sub(ret, mul(mint(j - i + 1), S1(n / i)));
      }
      mp_s1[n] = ret;
      return ret;
    }

    map<long long, int> mp_s2;

    int S2(long long n) {
      if (n < N / 2) return s2[n];
      if (mp_s2.count(n)) return mp_s2[n];
      int ret = add(S1(n), S2(n / 2));
      mp_s2[n] = ret;
      return ret;
    }

    int G(long long n) { return add(S1(n), mul(2, S2(n / 2))); }

    void dfs(long long d, int hd, int pid) {
      ans = add(ans, mul(hd, G(global_n / d)));

      for (int i = pid; i <= pcnt; ++i) {
        if (i > 1 && d > global_n / prime[i] / prime[i]) break;  // Pruning

        int c = 2;
        for (long long x = d * prime[i] * prime[i]; x <= global_n;
             x *= prime[i], ++c) {
          if (!vis_h[i][c]) {
            int f = prime[i] ^ c, g = prime[i] - 1;

            // Special case for p = 2
            if (i == 1) g = mul(g, 3);

            for (int j = 1; j <= c; ++j) {
              f = sub(f, mul(g, h[i][c - j]));
              g = mul(g, prime[i]);
            }
            h[i][c] = f;
            vis_h[i][c] = true;
          }

          if (h[i][c]) dfs(x, mul(hd, h[i][c]), i + 1);
        }
      }
    }

    int solve(long long n) {
      global_n = n;
      ans = 0;
      dfs(1, 1, 1);
      return ans;
    }
    }  // namespace PNS

    int main() {
      PNS::init();  // Preprocessing function
      long long n;
      cin >> n;
      cout << PNS::solve(n) << '\n';
      return 0;
    }
    ```

## Practice Problems

-   [PE708 Twos are all you need](https://projecteuler.net/problem=708)
-   [PE639 Summing a multiplicative function](https://projecteuler.net/problem=639)
-   [PE484 Arithmetic Derivative](https://projecteuler.net/problem=484)

## References

-   [Wallbreaker 5 - Brief Introduction to Powerful Number Sieve](https://www.cnblogs.com/wallbreaker5th/p/13901487.html)
-   [command_block - Du Sieve (+ Bell Series + Powerful Number)](https://www.luogu.com.cn/blog/command-block/du-jiao-shai)
