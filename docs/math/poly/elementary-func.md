author: 97littleleaf11, abc1763613206, CCXXXI, EndlessCheng, Enter-tainer, fps5283, Great-designer, H-J-Granger, hly1204, hsfzLZH1, huayucaiji, Ir1d, kenlig, Marcythm, ouuan, SamZhangQingChuan, shuzhouliu, sshwy, StudyingFather, test12345-pupil, Tiphereth-A, TrisolarisHD, untitledunrevised

This page covers common elementary function operations on polynomials. Specifically, this page includes the following topics:

1.  Polynomial Inverse
2.  Polynomial Square Root
3.  Polynomial Division
4.  Polynomial Modulo
5.  Polynomial Exponential Function
6.  Polynomial Logarithmic Function
7.  Polynomial Trigonometric Functions
8.  Polynomial Inverse Trigonometric Functions

??? note "Elementary and Non-Elementary Functions"
    The definition of elementary functions is as follows [^ref1]:
    
    If there exists a mapping $u\to \partial u$ in a field $F$ satisfying:
    
    1.  $\partial(u+v)=\partial u+\partial v$
    2.  $\partial(uv)=u\partial v+v\partial u$
    
    then this field is called a **differential field**.
    
    If a function $u$ over the differential field $F$ satisfies any of the following conditions, $u$ is called an elementary function:
    
    1.  $u$ is an algebraic function over $F$.
    2.  $u$ is an exponential-type function over $F$, meaning there exists $a\in F$ such that $\partial u=u\partial a$.
    3.  $u$ is a logarithmic-type function over $F$, meaning there exists $a\in F$ such that $\partial u=\frac{\partial a}{a}$.
    
    The following are common elementary functions:
    
    1.  Algebraic functions: Functions $f(x)$ for which there exists a finite-degree polynomial $P$ such that $P(f(x))=0$, such as $2x+1$, $\sqrt{x}$, $(1+x^2)^{-1}$, $|x|$.
    2.  Exponential functions
    3.  Logarithmic functions
    4.  Trigonometric functions
    5.  Inverse trigonometric functions
    6.  Hyperbolic functions
    7.  Inverse hyperbolic functions
    8.  Compositions of the above functions, such as:
    
        $$
        \frac{\mathrm{e}^{\tan x}}{1+x^2}\sin\left(\sqrt{1+\ln^2 x}\right)
        $$
    
        $$
        -\mathrm{i} \ln\left(x+\mathrm{i}\sqrt{1-x^2}\right)
        $$
    
    The following are common non-elementary functions:
    
    1.  Error function:
    
        $$
        \operatorname{erf}(x):=\frac{2}{\sqrt{\pi}}\int_{0}^{x}\exp\left(-t^2\right)\mathrm{d}t
        $$

## Polynomial Inverse

Given a polynomial $f\left(x\right)$, find $f^{-1}\left(x\right)$ modulo $x^n$.

### Method

#### Binary Doubling (HLD-like / Iterative Doubling)

First, it is easy to know that

$$
\left[x^{0}\right]f^{-1}\left(x\right)=\left(\left[x^{0}\right]f\left(x\right)\right)^{-1}
$$

Suppose we have already found the inverse $f^{-1}_{0}\left(x\right)$ of $f\left(x\right)$ modulo $x^{\left\lceil\frac{n}{2}\right\rceil}$.
We have:

$$
\begin{aligned}
    f\left(x\right)f^{-1}_{0}\left(x\right)&\equiv 1 &\pmod{x^{\left\lceil\frac{n}{2}\right\rceil}}\\
    f\left(x\right)f^{-1}\left(x\right)&\equiv 1 &\pmod{x^{\left\lceil\frac{n}{2}\right\rceil}}\\
    f^{-1}\left(x\right)-f^{-1}_{0}\left(x\right)&\equiv 0 &\pmod{x^{\left\lceil\frac{n}{2}\right\rceil}}
\end{aligned}
$$

Squaring both sides gives:

$$
f^{-2}\left(x\right)-2f^{-1}\left(x\right)f^{-1}_{0}\left(x\right)+f^{-2}_{0}\left(x\right)\equiv 0 \pmod{x^{n}}
$$

Multiplying both sides by $f\left(x\right)$ and rearranging terms gives:

$$
f^{-1}\left(x\right)\equiv f^{-1}_{0}\left(x\right)\left(2-f\left(x\right)f^{-1}_{0}\left(x\right)\right) \pmod{x^{n}}
$$

This can be calculated recursively.

**Time Complexity**

$$
T\left(n\right)=T\left(\frac{n}{2}\right)+O\left(n\log{n}\right)=O\left(n\log{n}\right)
$$

#### Newton's Method

See [Newton's Method](./newton.md#newtons-method).

#### Graeffe's Method

To find $f^{-1}(x)\bmod x^{2n}$, consider

$$
\begin{aligned}
f^{-1}(x)\bmod x^{2n}&= f(-x)(f(x)f(-x))^{-1}\bmod x^{2n}\\
&=f(-x)g^{-1}(x^2)\bmod x^{2n}
\end{aligned}
$$

We only need to find $g^{-1}(x)\bmod x^n$ to recover $g^{-1}(x^2)\bmod x^{2n}$, because $f(x)f(-x)$ is an even function. The time complexity is the same as above.

### Code

??? note "Polynomial Inverse"
    ```cpp
    constexpr int MAXN = 262144;
    constexpr int mod = 998244353;
    
    using i64 = long long;
    using poly_t = int[MAXN];
    using poly = int *const;
    
    void polyinv(const poly &h, const int n, poly &f) {
      /* f = 1 / h = f_0 (2 - f_0 h) */
      static poly_t inv_t;
      std::fill(f, f + n + n, 0);
      f[0] = fpow(h[0], mod - 2);
      for (int t = 2; t <= n; t <<= 1) {
        const int t2 = t << 1;
        std::copy(h, h + t, inv_t);
        std::fill(inv_t + t, inv_t + t2, 0);
    
        DFT(f, t2);
        DFT(inv_t, t2);
        for (int i = 0; i != t2; ++i)
          f[i] = (i64)f[i] * sub(2, (i64)f[i] * inv_t[i] % mod) % mod;
        IDFT(f, t2);
    
        std::fill(f + t, f + t2, 0);
      }
    }
    ```

### Example Problems

1.  Counting labeled simple undirected connected graphs: [POJ 1737 "Connected Graph"](http://poj.org/problem?id=1737)

## Polynomial Square Root

Given a polynomial $g\left(x\right)$, find $f\left(x\right)$ such that:

$$
f^{2}\left(x\right)\equiv g\left(x\right) \pmod{x^{n}}
$$

### Method

#### Binary Doubling

First, we discuss the case where $\left[x^0\right]g(x)$ is non-zero.

It is easy to see that:

$$
\left[x^0\right]f(x) = \sqrt{\left[x^0\right]g(x)}
$$

If $\left[x^0\right]g(x)$ has no square root, then the polynomial $g(x)$ has no square root.

> $\left[x^0\right]g(x)$ may have multiple square roots; selecting different roots will yield different $f(x)$.

Suppose we have already found the square root $f_{0}\left(x\right)$ of $g\left(x\right)$ modulo $x^{\left\lceil\frac{n}{2}\right\rceil}$, then we have:

$$
\begin{aligned}
    f_{0}^{2}\left(x\right)&\equiv g\left(x\right) &\pmod{x^{\left\lceil\frac{n}{2}\right\rceil}}\\
    f_{0}^{2}\left(x\right)-g\left(x\right)&\equiv 0 &\pmod{x^{\left\lceil\frac{n}{2}\right\rceil}}\\
    \left(f_{0}^{2}\left(x\right)-g\left(x\right)\right)^{2}&\equiv 0 &\pmod{x^{n}}\\
    \left(f_{0}^{2}\left(x\right)+g\left(x\right)\right)^{2}&\equiv 4f_{0}^{2}\left(x\right)g\left(x\right) &\pmod{x^{n}}\\
    \left(\frac{f_{0}^{2}\left(x\right)+g\left(x\right)}{2f_{0}\left(x\right)}\right)^{2}&\equiv g\left(x\right) &\pmod{x^{n}}\\
    \frac{f_{0}^{2}\left(x\right)+g\left(x\right)}{2f_{0}\left(x\right)}&\equiv f\left(x\right) &\pmod{x^{n}}\\
    2^{-1}f_{0}\left(x\right)+2^{-1}f_{0}^{-1}\left(x\right)g\left(x\right)&\equiv f\left(x\right) &\pmod{x^{n}}
\end{aligned}
$$

This can be calculated via binary doubling.

**Time Complexity**

$$
T\left(n\right)=T\left(\frac{n}{2}\right)+O\left(n\log{n}\right)=O\left(n\log{n}\right)
$$

There is also an implementation with a smaller constant factor: when maintaining $f\left(x\right)$ via doubling, maintain $f^{-1}\left(x\right)$ simultaneously rather than computing the inverse from scratch each time.

> When $\left[x^{0}\right]g\left(x\right)\neq 1$, it may be necessary to use quadratic residues to compute $\left[x^{0}\right]f\left(x\right)$.

The above method requires knowing the inverse of $f_{0}(x)$, so the constant term cannot be $0$.

If $\left[x^0\right]g(x) = 0$, we can factor $g(x)$ into $x^{k}h(x)$, where $\left[x^0\right]h(x) \not = 0$.

-   If $k$ is odd, then $g(x)$ has no square root.

-   If $k$ is even, we find the square root of $h(x)$, denoted as $\sqrt{h(x)}$, and then obtain $f(x) \equiv x^{k/2} \sqrt{h(x)} \pmod{x^{n}}$.

??? note "Luogu Template Problem [P5205 [Template] Polynomial Square Root](https://www.luogu.com.cn/problem/P5205) Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;

    constexpr int MAXN = 1 << 20, mod = 998244353;

    int a[MAXN], b[MAXN], g[MAXN], gg[MAXN];

    int qpow(int x, int y) {  // Binary exponentiation
      int ans = 1;

      while (y) {
        if (y & 1) {
          ans = (long long)1 * ans * x % mod;
        }
        x = (long long)1 * x * x % mod;
        y >>= 1;
      }
      return ans;
    }

    int inv2 = qpow(2, mod - 2);  // Modular inverse

    void change(int *f, int len) {
      for (int i = 1, j = len / 2; i < len - 1; i++) {
        if (i < j) {
          swap(f[i], f[j]);
        }

        int k = len / 2;
        while (j >= k) {
          j -= k;
          k /= 2;
        }
        if (j < k) {
          j += k;
        }
      }
    }

    void NTT(int *f, int len, int type) {  // NTT
      change(f, len);

      for (int q = 2; q <= len; q <<= 1) {
        int nxt = qpow(3, (mod - 1) / q);
        for (int i = 0; i < len; i += q) {
          int w = 1;

          for (int k = i; k < i + (q >> 1); k++) {
            int x = f[k];
            int y = (long long)1 * w * f[k + (q / 2)] % mod;

            f[k] = (x + y) % mod;
            f[k + (q / 2)] = (x - y + mod) % mod;
            w = (long long)1 * w * nxt % mod;
          }
        }
      }

      if (type == -1) {
        reverse(f + 1, f + len);
        int iv = qpow(len, mod - 2);

        for (int i = 0; i < len; i++) {
          f[i] = (long long)1 * f[i] * iv % mod;
        }
      }
    }

    void inv(int deg, int *f, int *h) {  // Compute polynomial inverse
      if (deg == 1) {
        h[0] = qpow(f[0], mod - 2);
        return;
      }

      inv((deg + 1) >> 1, f, h);

      int len = 1;
      while (len < deg * 2) {  // Doubling
        len *= 2;
      }

      copy(f, f + deg, gg);
      fill(gg + deg, gg + len, 0);

      NTT(gg, len, 1);
      NTT(h, len, 1);
      for (int i = 0; i < len; i++) {
        h[i] = (long long)1 * (2 - (long long)1 * gg[i] * h[i] % mod + mod) % mod *
               h[i] % mod;
      }

      NTT(h, len, -1);
      fill(h + deg, h + len, 0);
    }

    int n, t[MAXN];

    // deg: degree
    // f: input polynomial array
    // h: result array
    void sqrt(int deg, int *f, int *h) {
      if (deg == 1) {
        h[0] = 1;
        return;
      }

      sqrt((deg + 1) >> 1, f, h);

      int len = 1;
      while (len < deg * 2) {  // Doubling
        len *= 2;
      }
      fill(g, g + len, 0);
      inv(deg, h, g);
      copy(f, f + deg, t);
      fill(t + deg, t + len, 0);
      NTT(t, len, 1);
      NTT(g, len, 1);
      NTT(h, len, 1);

      for (int i = 0; i < len; i++) {
        h[i] = (long long)1 * inv2 *
               ((long long)1 * h[i] % mod + (long long)1 * g[i] * t[i] % mod) % mod;
      }
      NTT(h, len, -1);
      fill(h + deg, h + len, 0);
    }

    int main() {
      cin >> n;

      for (int i = 0; i < n; i++) {
        cin >> a[i];
      }
      sqrt(n, a, b);

      for (int i = 0; i < n; i++) {
        cout << b[i] << ' ';
      }

      return 0;
    }
    ```

#### Newton's Method

See [Newton's Method](./newton.md#newtons-method).

### Example Problems

1.  [Codeforces Round #250, E. The Child and Binary Tree](https://codeforces.com/contest/438/problem/E)

## Polynomial Division & Modulo

Given polynomials $f\left(x\right)$ and $g\left(x\right)$, find the quotient $Q\left(x\right)$ and remainder $R\left(x\right)$ of $f\left(x\right)$ divided by $g\left(x\right)$.

### Solution

We notice that if we can eliminate the effect of $R\left(x\right)$, we can directly solve this using [Polynomial Inversion](#polynomial-inversion).

Consider constructing the transformation:

$$
f^{R}\left(x\right)=x^{\operatorname{deg}{f}}f\left(\frac{1}{x}\right)
$$

Observation shows that its

### Code

??? note "Polynomial Trigonometric Functions"
    Notice that we are performing NTT over $\mathbb{Z}_{998244353}$, so the imaginary unit $\mathrm{i}$ should correspondingly be replaced by $86583718$ or $911660635$:
    
    $$
    \begin{aligned}
               & \mathrm{i} = \sqrt{-1} \equiv \sqrt{998244352} \pmod{998244353}       \\
      \implies & \phantom{\text{or}} \quad \mathrm{i} \equiv 86583718 \pmod{998244353} \\
               & \text{or} \quad \mathrm{i} \equiv 911660635 \pmod{998244353}
    \end{aligned}
    $$
    
    ```cpp
    constexpr int MAXN = 262144;
    constexpr int mod = 998244353;
    constexpr int imgunit = 86583718; /* sqrt(-1) = sqrt(998233452) */
    
    using i64 = long long;
    using poly_t = int[MAXN];
    using poly = int *const;
    
    void polytri(const poly &h, const int n, poly &sin_t, poly &cos_t) {
      /* sin(f) = (exp(i * f) - exp(- i * f)) / 2i */
      /* cos(f) = (exp(i * f) + exp(- i * f)) / 2 */
      /* tan(f) = sin(f) / cos(f) */
      assert(h[0] == 0);
      static poly_t tri1_t, tri2_t;
    
      for (int i = 0; i != n; ++i) tri2_t[i] = (i64)h[i] * imgunit % mod;
      polyexp(tri2_t, n, tri1_t);
      polyinv(tri1_t, n, tri2_t);
    
      if (sin_t != nullptr) {
        const int invi = fpow(pls(imgunit, imgunit), mod - 2);
        for (int i = 0; i != n; ++i)
          sin_t[i] = (i64)(tri1_t[i] - tri2_t[i] + mod) * invi % mod;
      }
      if (cos_t != nullptr) {
        for (int i = 0; i != n; ++i) cos_t[i] = div2(pls(tri1_t[i], tri2_t[i]));
      }
    }
    ```

## Polynomial Inverse Trigonometric Functions

Given a polynomial $f\left(x\right)$, compute $\arcsin{f\left(x\right)}$, $\arccos{f\left(x\right)}$, and $\arctan{f\left(x\right)}$ modulo $x^{n}$.

### Method

Similar to the method for computing polynomial $\ln$, we can differentiate and then integrate the inverse trigonometric functions to obtain:

$$
\begin{aligned}
    \frac{\mathrm{d}}{\mathrm{d} x} \arcsin{x} &= \frac{1}{\sqrt{1 - x^{2}}} \\
    \arcsin{x} &= \int \frac{1}{\sqrt{1 - x^{2}}} \mathrm{d} x \\
    \frac{\mathrm{d}}{\mathrm{d} x} \arccos{x} &= - \frac{1}{\sqrt{1 - x^{2}}} \\
    \arccos{x} &= - \int \frac{1}{\sqrt{1 - x^{2}}} \mathrm{d} x \\
    \frac{\mathrm{d}}{\mathrm{d} x} \arctan{x} &= \frac{1}{1 + x^{2}} \\
    \arctan{x} &= \int \frac{1}{1 + x^{2}} \mathrm{d} x
\end{aligned}
$$

Substituting $f\left(x\right)$ yields:

$$
\begin{aligned}
    \frac{\mathrm{d}}{\mathrm{d} x} \arcsin{f\left(x\right)} &= \frac{f'\left(x\right)}{\sqrt{1 - f^{2}\left(x\right)}} \\
    \arcsin{f\left(x\right)} &= \int \frac{f'\left(x\right)}{\sqrt{1 - f^{2}\left(x\right)}} \mathrm{d} x \\
    \frac{\mathrm{d}}{\mathrm{d} x} \arccos{f\left(x\right)} &= - \frac{f'\left(x\right)}{\sqrt{1 - f^{2}\left(x\right)}} \\
    \arccos{f\left(x\right)} &= - \int \frac{f'\left(x\right)}{\sqrt{1 - f^{2}\left(x\right)}} \mathrm{d} x \\
    \frac{\mathrm{d}}{\mathrm{d} x} \arctan{f\left(x\right)} &= \frac{f'\left(x\right)}{1 + f^{2}\left(x\right)} \\
    \arctan{f\left(x\right)} &= \int \frac{f'\left(x\right)}{1 + f^{2}\left(x\right)} \mathrm{d} x
\end{aligned}
$$

We can solve this directly according to the formula.

### Code

??? note "Polynomial Inverse Trigonometric Functions"
    ```cpp
    constexpr int MAXN = 262144;
    constexpr int mod = 998244353;
    
    using i64 = long long;
    using poly_t = int[MAXN];
    using poly = int *const;
    
    void derivative(const poly &h, const int n, poly &f) {
      for (int i = 1; i != n; ++i) f[i - 1] = (i64)h[i] * i % mod;
      f[n - 1] = 0;
    }
    
    void integrate(const poly &h, const int n, poly &f) {
      for (int i = n - 1; i; --i) f[i] = (i64)h[i - 1] * inv[i] % mod;
      f[0] = 0; /* C */
    }
    
    void polyarcsin(const poly &h, const int n, poly &f) {
      /* arcsin(f) = ∫ f' / sqrt(1 - f^2) dx  */
      static poly_t arcsin_t;
      const int t = n << 1;
      std::copy(h, h + n, arcsin_t);
      std::fill(arcsin_t + n, arcsin_t + t, 0);
    
      DFT(arcsin_t, t);
      for (int i = 0; i != t; ++i) arcsin_t[i] = sqr(arcsin_t[i]);
      IDFT(arcsin_t, t);
    
      arcsin_t[0] = sub(1, arcsin_t[0]);
      for (int i = 1; i != n; ++i)
        arcsin_t[i] = arcsin_t[i] ? mod - arcsin_t[i] : 0;
    
      polysqrt(arcsin_t, n, f);
      polyinv(f, n, arcsin_t);
      derivative(h, n, f);
    
      DFT(f, t);
      DFT(arcsin_t, t);
      for (int i = 0; i != t; ++i) arcsin_t[i] = (i64)f[i] * arcsin_t[i] % mod;
      IDFT(arcsin_t, t);
    
      integrate(arcsin_t, n, f);
    }
    
    void polyarccos(const poly &h, const int n, poly &f) {
      /* arccos(f) = - ∫ f' / sqrt(1 - f^2) dx  */
      polyarcsin(h, n, f);
      for (int i = 0; i != n; ++i) f[i] = f[i] ? mod - f[i] : 0;
    }
    
    void polyarctan(const poly &h, const int n, poly &f) {
      /* arctan(f) = ∫ f' / (1 + f^2) dx  */
      static poly_t arctan_t;
      const int t = n << 1;
      std::copy(h, h + n, arctan_t);
      std::fill(arctan_t + n, arctan_t + t, 0);
    
      DFT(arctan_t, t);
      for (int i = 0; i != t; ++i) arctan_t[i] = sqr(arctan_t[i]);
      IDFT(arctan_t, t);
    
      inc(arctan_t[0], 1);
      std::fill(arctan_t + n, arctan_t + t, 0);
    
      polyinv(arctan_t, n, f);
      derivative(h, n, arctan_t);
    
      DFT(f, t);
      DFT(arctan_t, t);
      for (int i = 0; i != t; ++i) arctan_t[i] = (i64)f[i] * arctan_t[i] % mod;
      IDFT(arctan_t, t);
    
      integrate(arctan_t, n, f);
    }
    ```

## References and Links

[^ref1]: [Elementary function——Wikipedia](https://en.wikipedia.org/wiki/Elementary_function)
