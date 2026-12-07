The composition and functional inverse of formal power series are also common operations on formal power series. For an arbitrary $f$ without special properties, we have previously mostly used an $O\left(n^2\right)$ algorithm (which still requires FFT) to compute $f(g) \bmod{x^n}$ where $f\in\mathbb{C}\left\lbrack\left\lbrack x\right\rbrack\right\rbrack$ and $g\in x\mathbb{C}\left\lbrack\left\lbrack x\right\rbrack\right\rbrack$. However, due to its low efficiency, it has fewer applications. Here we introduce Kinoshita and Li's $O\left(\mathsf{M}\left(n\right)\log n\right)$ algorithm, where $O\left(\mathsf{M}\left(n\right)\right)$ is the time required to multiply two polynomials of degree $O\left(n\right)$.

## Composition of Formal Power Series / Polynomials

To compute $f\left(g\left(x\right)\right)\bmod{x^n}$, every coefficient of $f\left(g\left(x\right)\right)$ must be a sum of a finite number of terms. Therefore, previously it was required that $f(x)\in\mathbb{C}\left\lbrack\left\lbrack x\right\rbrack\right\rbrack$ and $g(x)\in x\mathbb{C}\left\lbrack\left\lbrack x\right\rbrack\right\rbrack$, and this condition can also be satisfied if $f(x),g(x)\in\mathbb{C}\left\lbrack x\right\rbrack$. Since we need to truncate the coefficients of $f\left(g\left(x\right)\right)$, we might as well directly consider the case where both $f(x)$ and $g(x)$ are polynomials. For $f(x)=\sum_{j=0}^{n-1}f_jx^j$, we have

$$
f\left(g\left(x\right)\right)=\sum_{j=0}^{n-1}f_jg\left(x\right)^j
$$

We consider the rational function over the ring $\mathbb{C}\left\lbrack x\right\rbrack\left(\left( y\right)\right)$:

$$
\begin{aligned}
\frac{f\left(y^{-1}\right)}{1-y\cdot g(x)}&=\sum_{j\geq 0}\left(\cdots +f_jy^{-j}+\cdots\right)g(x)^jy^j \\
f\left(g\left(x\right)\right)&=\left\lbrack y^0\right\rbrack\frac{f\left(y^{-1}\right)}{1-y\cdot g(x)}
\end{aligned}
$$

According to the Bostan–Mori algorithm mentioned in [Linear Recurrence](./linear-recurrence.md), Kinoshita and Li pointed out that it can be modified into a bivariate form:

$$
\begin{aligned}
\frac{P\left(y\right)}{Q\left(x,y\right)}\bmod{x^n}&=\left(\frac{P\left(y\right)}{Q\left(x,y\right)Q\left(-x,y\right)}\bmod{x^n}\right)Q\left(-x,y\right)\bmod{x^n} \\
&=\left(\frac{P(y)}{V(x^2,y)}\bmod{x^n}\right)Q\left(-x,y\right)\bmod{x^n} \\
&=\left.\left(\frac{P(y)}{V(z,y)}\bmod{z^{\left\lceil n/2\right\rceil}}\right)\right|_{z=x^2}Q\left(-x,y\right)\bmod{x^n}
\end{aligned}
$$

With such recursive computation, when $n=1$ we only need to compute

$$
\frac{P(y)}{Q(x,y)}\bmod{x}=\frac{P(y)}{Q(0,y)}\in\mathbb{C}\left(\left( y\right)\right)
$$

When computing $\dfrac{P(y)}{V(z,y)}\bmod{z^{\left\lceil n/2\right\rceil}}\in\mathbb{C}\left\lbrack z\right\rbrack\left(\left( y\right)\right)$, we do not need to keep all coefficients of $y$, because ultimately we only need to extract the coefficient of $y^0$, so the coefficients of $y^{>0}$ are unnecessary. Furthermore, since the former needs to be multiplied by several "**polynomials**" of the form $Q(-x,y)\in\mathbb{C}\left\lbrack x,y\right\rbrack$ after being computed, we only need to keep the coefficients that contribute to $y^0$. We are now ready to present the pseudocode:

$$
\begin{array}{ll}
&\textbf{Algorithm }\operatorname{\mathsf{Comp}}\left(P(y),Q(x,y),n,m\right)\text{:} \\
&\textbf{Input}\text{: }P=\sum_{0\leq j< n}p_jy^{-j}\in\mathbb{C}((y)),Q\in\mathbb{C}\left\lbrack x,y\right\rbrack ,n,m\in\mathbb{N}_{>0}\text{.} \\
&\textbf{Output}\text{: }\left\lbrack y^{\left(-m,0\right\rbrack}\right\rbrack\dfrac{P(y)}{Q(x,y)}\bmod{x^n}\text{.} \\
&\textbf{Require}\text{: }\left\lbrack x^0y^0\right\rbrack Q=1\text{.} \\
1&\textbf{if }n=1\textbf{ then return }\left(\left\lbrack y^{-m+1}\right\rbrack\frac{P(y)}{Q(0,y)},\dots ,\left\lbrack y^0\right\rbrack\frac{P(y)}{Q(0,y)}\right) \\
2&V(x^2,y)\gets Q(x,y)Q(-x,y)\bmod{x^n} \\
3&d\gets\deg_y Q\left(-x,y\right)\\
4&\left(t_{-(m+d)+1},\dots ,t_0\right)\gets \operatorname{\mathsf{Comp}}\left(P(y),V(x,y),\left\lceil n/2\right\rceil,m+d\right) \\
5&T(x,y)\gets \sum_{j=-(m+d)+1}^0t_jy^j \\
6&U(x,y)=\sum_{j=-(m+d)+1}^d u_jy^j\gets T(x^2,y)Q(-x,y)\bmod{x^n} \\
7&\textbf{return }\left(u_{-m+1},\dots ,u_0\right)
\end{array}
$$

Then we have

$$
f\left(g\left(x\right)\right)\bmod{x^n}=\operatorname{\mathsf{Comp}}\left(f\left(y^{-1}\right),1-y\cdot g(x),\max\left\lbrace 1+\deg f,n\right\rbrace ,1\right)\bmod{x^n}
$$

Note that the third parameter is present because $g(0)$ may not be zero. If $\deg f\geq n$, we cannot truncate $f(x)$ directly to compute $f\left(g(x)\right)$. Alternatively, we can choose to compute $f(g)=f\circ \left(x+g(0)\right)\circ \left(g-g(0)\right)$, where we can take $F:=f\left(x+g(0)\right)\bmod{x^n}$ and $G:=g-g(0)$, and instead compute $\operatorname{\mathsf{Comp}}\left(F\left(y^{-1}\right),1-y\cdot G(x),n,1\right)$.

Additionally, due to call limitations, $Q(0,y)^{-1}$ at the base case of recursion can be derived directly without using the formal power series multiplicative inverse algorithm; we only need to perform one multiplication and then extract the required coefficients.

## Common Special Forms of Composition

The [Elementary Functions of Polynomials](./elementary-func.md) that we commonly use can all be computed via composition:

$$
\begin{aligned}
g(0)=1&,\space g^{-1}=1+(1-g)+(1-g)^2+\cdots \\
g(0)=1&,\space \log g=-\dfrac{1-g}{1}-\dfrac{(1-g)^2}{2}-\dfrac{(1-g)^3}{3}-\cdots \\
g(0)=0&,\space \exp g=1+\dfrac{g}{1!}+\dfrac{g^2}{2!}+\dfrac{g^3}{3!}+\cdots \\
g(0)=1&,\space g^e=1+\dfrac{e}{1!}(g-1)+\dfrac{e(e-1)}{2!}(g-1)^2+\cdots
\end{aligned}
$$

We will also use power functions in the computation of functional inverses.

### Kronecker Substitution

Before analyzing the time complexity, let us first consider how to perform bivariate polynomial multiplication. One idea is to "pack" the coefficients. This method was introduced by Kronecker in 1882 using $y\mapsto x^N$ to reduce multiplication over $R\left\lbrack x,y\right\rbrack$ to multiplication over $R\left\lbrack x\right\rbrack$, provided that $N$ is sufficiently large.

Let $\deg_x \left(AB\right)<N$. After computing $A\left(x,x^N\right)B\left(x,x^N\right)$, we can still recover $A(x,y)B(x,y)$, and the "packing" and "unpacking" times are linear.

We use Kronecker substitution and then compute univariate polynomial multiplication. It is not hard to see that when $n$ is a power of two, the above algorithm can be completed in $O\left(\mathsf{M}\left(n\right)\log n\right)$ time, because in each recursive step the degree of $y$ doubles while the degree of $x$ halves.

??? note "Template ([Luogu P5373 [Template] Polynomial Functional Composition](https://www.luogu.com.cn/problem/P5373))"
    The code has been slightly simplified and modified from the original algorithm to make it shorter.
    
    ```cpp
    #include <algorithm>
    #include <cassert>
    #include <cstdio>
    #include <tuple>
    #include <utility>
    #include <vector>

    using uint = unsigned;
    using ull = unsigned long long;
    constexpr uint MOD = 998244353;

    constexpr uint PowMod(uint a, ull e) {
      for (uint res = 1;; a = (ull)a * a % MOD) {
        if (e & 1) res = (ull)res * a % MOD;
        if ((e /= 2) == 0) return res;
      }
    }

    constexpr uint InvMod(uint a) { return PowMod(a, MOD - 2); }

    constexpr uint QUAD_NONRESIDUE = 3;
    constexpr int LOG2_ORD = 23;  // __builtin_ctz(MOD - 1)
    constexpr uint ZETA = PowMod(QUAD_NONRESIDUE, (MOD - 1) >> LOG2_ORD);
    constexpr uint INV_ZETA = InvMod(ZETA);

    std::vector<uint> GetFFTRoot(int n) {
      assert((n & (n - 1)) == 0);
      if (n / 2 == 0) return {};
      std::vector<uint> root(n / 2);
      root[0] = 1;
      for (int i = 0; (1 << i) < n / 2; ++i)
        root[1 << i] = PowMod(ZETA, 1LL << (LOG2_ORD - i - 2));
      for (int i = 1; i < n / 2; ++i)
        root[i] = (ull)root[i - (i & (i - 1))] * root[i & (i - 1)] % MOD;
      return root;
    }

    void Butterfly(uint a[], int n, const uint root[]) {
      assert((n & (n - 1)) == 0);
      for (int i = n; i >= 2; i /= 2)
        for (int j = 0; j < n; j += i)
          for (int k = j; k < j + i / 2; ++k) {
            const uint u = a[k];
            a[k + i / 2] = (ull)a[k + i / 2] * root[j / i] % MOD;
            if ((a[k] += a[k + i / 2]) >= MOD) a[k] -= MOD;
            if ((a[k + i / 2] = u + MOD - a[k + i / 2]) >= MOD) a[k + i / 2] -= MOD;
          }
    }

    void InvButterfly(uint a[], int n, const uint root[]) {
      assert((n & (n - 1)) == 0);
      for (int i = 2; i <= n; i *= 2)
        for (int j = 0; j < n; j += i)
          for (int k = j; k < j + i / 2; ++k) {
            const uint u = a[k];
            if ((a[k] += a[k + i / 2]) >= MOD) a[k] -= MOD;
            a[k + i / 2] = (ull)(u + MOD - a[k + i / 2]) * root[j / i] % MOD;
          }
    }

    void FFT(uint a[], int n, const uint root[]) { Butterfly(a, n, root); }

    void InvFFT(uint a[], int n, const uint root[]) {
      InvButterfly(a, n, root);
      std::reverse(a + 1, a + n);
      const uint invn = InvMod(n);
      for (int i = 0; i < n; ++i) a[i] = (ull)a[i] * invn % MOD;
    }

    void TransposedFFT(uint a[], int n, const uint root[]) {
      InvButterfly(a, n, root);
    }

    void TransposedInvFFT(uint a[], int n, const uint root[]) {
      const uint invn = InvMod(n);
      for (int i = 0; i < n; ++i) a[i] = (ull)a[i] * invn % MOD;
      std::reverse(a + 1, a + n);
      Butterfly(a, n, root);
    }

    // Formal power series composition, find f(g) mod x^n, requires g(0) = 0
    std::vector<uint> FPSComp(std::vector<uint> f, std::vector<uint> g, int n) {
      assert(g.empty() || g[0] == 0);
      int N = 1;
      while (N < n) N *= 2;
      const std::vector<uint> root = GetFFTRoot(N * 4);
      // [y^(-1)] (f(y) / (-g(x) + y)) mod x^n in R[x]((y^(-1)))
      const auto KinoshitaLi = [&N, &root](auto&& KinoshitaLi, std::vector<uint>& P,
                                           std::vector<uint> Q, int d, int n) {
        assert((int)P.size() == N * 2);
        assert((int)Q.size() == N * 2);
        if (n == 1) return;
        Q.resize(N * 4);
        Q[N * 2] = 1;
        FFT(Q.data(), N * 4, root.data());
        if (n > 2) {
          std::vector<uint> V(N * 2);
          for (int i = 0; i < N * 4; i += 2) V[i / 2] = (ull)Q[i] * Q[i + 1] % MOD;
          InvFFT(V.data(), N * 2, root.data());
          assert(V[0] == 1);
          V[0] = 0;
          for (int i = 0; i < d * 2; ++i)
            fill_n(begin(V) + (i * n + n / 2), n / 2, 0u);
          KinoshitaLi(KinoshitaLi, P, std::move(V), d * 2, n / 2);
        }
        FFT(P.data(), N * 2, root.data());
        for (int i = 0; i < N * 4; i += 2)
          std::swap(Q[i] = (ull)Q[i] * P[i / 2] % MOD,
                    Q[i + 1] = (ull)Q[i + 1] * P[i / 2] % MOD);
        InvFFT(Q.data(), N * 4, root.data());
        for (int i = 0; i < d; ++i)
          fill_n(copy_n(begin(Q) + (i + d) * n * 2, n, begin(P) + i * n * 2), n,
                 0u);
      };
      f.resize(N * 2);
      g.resize(N * 2);
      for (int i = N - 1; i >= 0; --i) f[i * 2] = f[i], f[i * 2 + 1] = 0;
      for (int i = 0; i < N; ++i) g[i] = (g[i] != 0 ? MOD - g[i] : 0);
      fill_n(begin(g) + N, N, 0u);
      KinoshitaLi(KinoshitaLi, f, std::move(g), 1, N);
      f.resize(n);
      return f;
    }

    std::pair<std::vector<uint>, std::vector<uint>> GetFactorial(int n) {
      if (n == 0) return {};
      std::vector<uint> factorial(n), inv_factorial(n);
      factorial[0] = inv_factorial[0] = 1;
      if (n == 1) return {factorial, inv_factorial};
      std::vector<uint> inv(n);
      inv[1] = 1;
      for (int i = 2; i < n; ++i)
        inv[i] = (ull)(MOD - MOD / i) * inv[MOD % i] % MOD;
      for (int i = 1; i < n; ++i)
        factorial[i] = (ull)factorial[i - 1] * i % MOD,
        inv_factorial[i] = (ull)inv_factorial[i - 1] * inv[i] % MOD;
      return {factorial, inv_factorial};
    }

    // f(x) |-> f(x + c)
    std::vector<uint> TaylorShift(std::vector<uint> f, uint c) {
      if (f.empty() || c == 0) return f;
      const int n = (int)f.size();
      std::vector<uint> factorial, inv_factorial;
      tie(factorial, inv_factorial) = GetFactorial(n);
      for (int i = 0; i < n; ++i) f[i] = (ull)f[i] * factorial[i] % MOD;
      std::vector<uint> g(n);
      uint cp = 1;
      for (int i = 0; i < n; ++i)
        g[i] = (ull)cp * inv_factorial[i] % MOD, cp = (ull)cp * c % MOD;
      int N = 1;
      while (N < n * 2 - 1) N *= 2;
      const std::vector<uint> root = GetFFTRoot(N);
      f.resize(N);
      g.resize(N);
      TransposedInvFFT(f.data(), N, root.data());
      FFT(g.data(), N, root.data());
      for (int i = 0; i < N; ++i) f[i] = (ull)f[i] * g[i] % MOD;
      TransposedFFT(f.data(), N, root.data());
      f.resize(n);
      for (int i = 0; i < n; ++i) f[i] = (ull)f[i] * inv_factorial[i] % MOD;
      return f;
    }

    // Polynomial composition, find f(g) mod x^n
    std::vector<uint> PolyComp(const std::vector<uint>& f,
                               const std::vector<uint>& g, int n) {
      if (g.empty() || g[0] == 0) return FPSComp(f, g, n);
      std::vector<uint> gg = g;
      gg[0] = 0;
      return FPSComp(TaylorShift(f, g[0]), std::move(gg), n);
    }

    int main() {
      int n, m;
      std::scanf("%d%d", &n, &m);
      std::vector<uint> f(n + 1), g(m + 1);
      for (int i = 0; i <= n; ++i) std::scanf("%u", &f[i]);
      for (int i = 0; i <= m; ++i) std::scanf("%u", &g[i]);
      const std::vector<uint> res = PolyComp(f, g, n + 1);
      for (int i = 0; i <= n; ++i) {
        if (i != 0) std::printf(" ");
        std::printf("%u", res[i]);
      }
      std::puts("");
      return 0;
    }
    ```

## Functional Inverse of Formal Power Series

Given $f\in x\mathbb{C}\left\lbrack\left\lbrack x\right\rbrack\right\rbrack$ with $f'(0)\neq 0$, find $g(x)\bmod{x^n}$ satisfying $f(g)\equiv g(f)\equiv x\pmod{x^n}$.

According to [Lagrange Inversion](./lagrange-inversion.md), for $n>1,k\geq 0$ we have

$$
\left\lbrack x^{n-1}\right\rbrack f(x)^k=\frac{k}{n-1}\left\lbrack x^{n-1-k}\right\rbrack \left(\frac{g(x)}{x}\right)^{-(n-1)}
$$

That is, if we can compute $\left\lbrack x^{n-1}\right\rbrack f(x)^k$ for $k=0,1,\dots ,n-1$, we can find its functional inverse.

Kinoshita and Li pointed out that we can consider the bivariate rational function

$$
\frac{1}{1-y\cdot f(x)}=\sum_{j\geq 0}f(x)^jy^j
$$

And this problem has a more general form known as the Power Projection problem: we consider computing

$$
u:=\left\lbrack x^{n-1}\right\rbrack\frac{P(x,y)}{Q(x,y)}\bmod{y^m}
$$

When $n-1=0$, we obviously have $u=\dfrac{P(0,y)}{Q(0,y)}\bmod{y^m}$. Otherwise, we have

$$
\frac{P(x,y)}{Q(x,y)}=\frac{P(x,y)Q(-x,y)}{Q(x,y)Q(-x,y)}=\frac{U_e\left(x^2,y\right)+xU_o\left(x^2,y\right)}{V\left(x^2,y\right)}
$$

Then

$$
\begin{aligned}
u&=\begin{cases}
\left\lbrack x^{n-1}\right\rbrack\dfrac{U_e\left(x^2,y\right)}{V\left(x^2,y\right)}&\text{ if }n-1\text{ is even,} \\
\left\lbrack x^{n-1}\right\rbrack\dfrac{xU_o\left(x^2,y\right)}{V\left(x^2,y\right)}&\text{ if }n-1\text{ is odd.}
\end{cases} \\
&=\begin{cases}
\left\lbrack x^{\left\lceil n/2\right\rceil-1}\right\rbrack\dfrac{U_e\left(x,y\right)}{V\left(x,y\right)}&\text{ if }n-1\text{ is even,} \\
\left\lbrack x^{\left\lceil n/2\right\rceil-1}\right\rbrack\dfrac{U_o\left(x,y\right)}{V\left(x,y\right)}&\text{ if }n-1\text{ is odd.}
\end{cases}
\end{aligned}
$$

We present its pseudocode:

$$
\begin{array}{ll}
&\textbf{Algorithm }\operatorname{\mathsf{PowProj}}\left(P(x,y),Q(x,y),n,m\right)\text{:} \\
&\textbf{Input}\text{: }P,Q\in\mathbb{C}\left\lbrack x,y\right\rbrack ,n,m\in\mathbb{N}_{>0}\text{.} \\
&\textbf{Output}\text{: }\left\lbrack x^{n-1}\right\rbrack\dfrac{P(x,y)}{Q(x,y)}\bmod{y^m}\text{.} \\
&\textbf{Require}\text{: }\left\lbrack x^0y^0\right\rbrack Q=1\text{.} \\
1&\textbf{while }n>1\textbf{ do} \\
2&\qquad U(x,y)\gets P(x,y)Q(-x,y)\bmod{x^n}\bmod{y^m} \\
3&\qquad \textbf{if }n-1\text{ is even }\textbf{then} \\
4&\qquad\qquad P(x,y)\gets \sum_{j=0}^{\left\lceil n/2\right\rceil +1}\left(\left\lbrack x^{2j}\right\rbrack U(x,y)\right)x^j \\
5&\qquad \textbf{else} \\
6&\qquad\qquad P(x,y)\gets \sum_{j=0}^{\left\lceil n/2\right\rceil +1}\left(\left\lbrack x^{2j+1}\right\rbrack U(x,y)\right)x^j \\
7&\qquad \textbf{end if} \\
8&\qquad V(x,y)\gets Q(x,y)Q(-x,y)\bmod{x^n}\bmod{y^m} \\
9&\qquad Q(x,y)\gets \sum_{j=0}^{\left\lceil n/2\right\rceil +1}\left(\left\lbrack x^{2j}\right\rbrack V(x,y)\right)x^j \\
10&\qquad n\gets \left\lceil n/2\right\rceil \\
11&\textbf{end while} \\
12&\textbf{return }\left(\frac{P(0,y)}{Q(0,y)}\bmod{y^m}\right)
\end{array}
$$

Similarly, we can directly derive $Q(0,y)^{-1}$ without computing the multiplicative inverse of a formal power series. Thus, the algorithm for the functional inverse is

$$
\begin{array}{ll} &\textbf{Algorithm }\operatorname{\mathsf{Rev}}(f(x),n)\text{:} \\
&\textbf{Input}\text{: }f\in x\mathbb{C}\left\lbrack\left\lbrack x\right\rbrack\right\rbrack, f'(0)\neq 0,n\in\mathbb{N}_{\geq 2}\text{.} \\
&\textbf{Output}\text{: }g(x)\bmod{x^n} \text{ such that }f(g)\equiv g(f)\equiv x\pmod{x^n}\text{.} \\
1&t\gets f'(0) \\
2&F(x)\gets f\left(t^{-1}x\right) \\
3&\sum_{k=0}^{n-1}a_ky^k\gets \operatorname{\mathsf{PowProj}}\left(1,1-y\cdot F(x),n,n\right) \\
4&G(x)\gets \sum_{k=1}^{n-1}\frac{n-1}{k}a_{k}x^{n-1-k} \\
5&H(x)\gets \left(G(x)^{1/(n-1)}\right)^{-1}\bmod{x^{n-1}} \\
6&\textbf{return }\left((t^{-1}x) \circ \left(x\cdot H\right)\right)
\end{array}
$$

??? note "Template ([Luogu P5809 [Template] Polynomial Functional Inverse](https://www.luogu.com.cn/problem/P5809))"
    The code has been slightly simplified and modified from the original algorithm to make it shorter.
    
    ```cpp
    #include <algorithm>
    #include <cassert>
    #include <cstdio>
    #include <tuple>
    #include <utility>
    #include <vector>

    using uint = unsigned;
    using ull = unsigned long long;
    constexpr uint MOD = 998244353;

    constexpr uint PowMod(uint a, ull e) {
      for (uint res = 1;; a = (ull)a * a % MOD) {
        if (e & 1) res = (ull)res * a % MOD;
        if ((e /= 2) == 0) return res;
      }
    }

    constexpr uint InvMod(uint a) { return PowMod(a, MOD - 2); }

    constexpr uint QUAD_NONRESIDUE = 3;
    constexpr int LOG2_ORD = 23;  // __builtin_ctz(MOD - 1)
    constexpr uint ZETA = PowMod(QUAD_NONRESIDUE, (MOD - 1) >> LOG2_ORD);
    constexpr uint INV_ZETA = InvMod(ZETA);

    std::vector<uint> GetFFTRoot(int n) {
      assert((n & (n - 1)) == 0);
      if (n / 2 == 0) return {};
      std::vector<uint> root(n / 2);
      root[0] = 1;
      for (int i = 0; (1 << i) < n / 2; ++i)
        root[1 << i] = PowMod(ZETA, 1LL << (LOG2_ORD - i - 2));
      for (int i = 1; i < n / 2; ++i)
        root[i] = (ull)root[i - (i & (i - 1))] * root[i & (i - 1)] % MOD;
      return root;
    }

    void Butterfly(uint a[], int n, const uint root[]) {
      assert((n & (n - 1)) == 0);
      for (int i = n; i >= 2; i /= 2)
        for (int j = 0; j < n; j += i)
          for (int k = j; k < j + i / 2; ++k) {
            const uint u = a[k];
            a[k + i / 2] = (ull)a[k + i / 2] * root[j / i] % MOD;
            if ((a[k] += a[k + i / 2]) >= MOD) a[k] -= MOD;
            if ((a[k + i / 2] = u + MOD - a[k + i / 2]) >= MOD) a[k + i / 2] -= MOD;
          }
    }

    void InvButterfly(uint a[], int n, const uint root[]) {
      assert((n & (n - 1)) == 0);
      for (int i = 2; i <= n; i *= 2)
        for (int j = 0; j < n; j += i)
          for (int k = j; k < j + i / 2; ++k) {
            const uint u = a[k];
            if ((a[k] += a[k + i / 2]) >= MOD) a[k] -= MOD;
            a[k + i / 2] = (ull)(u + MOD - a[k + i / 2]) * root[j / i] % MOD;
          }
    }

    void FFT(uint a[], int n, const uint root[]) { Butterfly(a, n, root); }

    void InvFFT(uint a[], int n, const uint root[]) {
      InvButterfly(a, n, root);
      std::reverse(a + 1, a + n);
      const uint invn = InvMod(n);
      for (int i = 0; i < n; ++i) a[i] = (ull)a[i] * invn % MOD;
    }

    void TransposedFFT(uint a[], int n, const uint root[]) {
      InvButterfly(a, n, root);
    }

    void TransposedInvFFT(uint a[], int n, const uint root[]) {
      const uint invn = InvMod(n);
      for (int i = 0; i < n; ++i) a[i] = (ull)a[i] * invn % MOD;
      std::reverse(a + 1, a + n);
      Butterfly(a, n, root);
    }

    // Formal power series composition, find f(g) mod x^n, requires g(0) = 0
    std::vector<uint> FPSComp(std::vector<uint> f, std::vector<uint> g, int n) {
      assert(g.empty() || g[0] == 0);
      int N = 1;
      while (N < n) N *= 2;
      const std::vector<uint> root = GetFFTRoot(N * 4);
      // [y^(-1)] (f(y) / (-g(x) + y)) mod x^n in R[x]((y^(-1)))
      const auto KinoshitaLi = [&N, &root](auto&& KinoshitaLi, std::vector<uint>& P,
                                           std::vector<uint> Q, int d, int n) {
        assert((int)P.size() == N * 2);
        assert((int)Q.size() == N * 2);
        if (n == 1) return;
        Q.resize(N * 4);
        Q[N * 2] = 1;
        FFT(Q.data(), N * 4, root.data());
        if (n > 2) {
          std::vector<uint> V(N * 2);
          for (int i = 0; i < N * 4; i += 2) V[i / 2] = (ull)Q[i] * Q[i + 1] % MOD;
          InvFFT(V.data(), N * 2, root.data());
          assert(V[0] == 1);
          V[0] = 0;
          for (int i = 0; i < d * 2; ++i)
            fill_n(begin(V) + (i * n + n / 2), n / 2, 0u);
          KinoshitaLi(KinoshitaLi, P, std::move(V), d * 2, n / 2);
        }
        FFT(P.data(), N * 2, root.data());
        for (int i = 0; i < N * 4; i += 2)
          std::swap(Q[i] = (ull)Q[i] * P[i / 2] % MOD,
                    Q[i + 1] = (ull)Q[i + 1] * P[i / 2] % MOD);
        InvFFT(Q.data(), N * 4, root.data());
        for (int i = 0; i < d; ++i)
          fill_n(copy_n(begin(Q) + (i + d) * n * 2, n, begin(P) + i * n * 2), n,
                 0u);
      };
      f.resize(N * 2);
      g.resize(N * 2);
      for (int i = N - 1; i >= 0; --i) f[i * 2] = f[i], f[i * 2 + 1] = 0;
      for (int i = 0; i < N; ++i) g[i] = (g[i] != 0 ? MOD - g[i] : 0);
      fill_n(begin(g) + N, N, 0u);
      KinoshitaLi(KinoshitaLi, f, std::move(g), 1, N);
      f.resize(n);
      return f;
    }

    std::pair<std::vector<uint>, std::vector<uint>> GetFactorial(int n) {
      if (n == 0) return {};
      std::vector<uint> factorial(n), inv_factorial(n);
      factorial[0] = inv_factorial[0] = 1;
      if (n == 1) return {factorial, inv_factorial};
      std::vector<uint> inv(n);
      inv[1] = 1;
      for (int i = 2; i < n; ++i)
        inv[i] = (ull)(MOD - MOD / i) * inv[MOD % i] % MOD;
      for (int i = 1; i < n; ++i)
        factorial[i] = (ull)factorial[i - 1] * i % MOD,
        inv_factorial[i] = (ull)inv_factorial[i - 1] * inv[i] % MOD;
      return {factorial, inv_factorial};
    }

    // Binomial convolution
    // Baitian Li, one of the authors of the Kinoshita-Li algorithm, in the 2021
    // training camp paper "Theoretical Framework of Generating Function Calculation in Informatics Olympiad" mentioned
    // Taylor Shift algorithm is the transpose of binomial convolution
    std::vector<uint> BinConv(std::vector<uint> f, uint c) {
      if (f.empty() || c == 0) return f;
      const int n = (int)f.size();
      std::vector<uint> factorial, inv_factorial;
      tie(factorial, inv_factorial) = GetFactorial(n);
      for (int i = 0; i < n; ++i) f[i] = (ull)f[i] * inv_factorial[i] % MOD;
      std::vector<uint> g(n);
      uint cp = 1;
      for (int i = 0; i < n; ++i)
        g[i] = (ull)cp * inv_factorial[i] % MOD, cp = (ull)cp * c % MOD;
      int N = 1;
      while (N < n * 2 - 1) N *= 2;
      const std::vector<uint> root = GetFFTRoot(N);
      f.resize(N);
      g.resize(N);
      FFT(f.data(), N, root.data());
      FFT(g.data(), N, root.data());
      for (int i = 0; i < N; ++i) f[i] = (ull)f[i] * g[i] % MOD;
      InvFFT(f.data(), N, root.data());
      f.resize(n);
      for (int i = 0; i < n; ++i) f[i] = (ull)f[i] * factorial[i] % MOD;
      return f;
    }

    // Power Projection: [x^(n-1)] (f g^i) for i = 0, ..., n-1
    // It is not difficult to find that this algorithm is the transpose of the PolyComp algorithm
    std::vector<uint> PowProj(std::vector<uint> f, std::vector<uint> g, int n) {
      const uint c = g.empty() ? 0u : g[0];
      if (!g.empty()) g[0] = 0;
      int N = 1;
      while (N < n) N *= 2;
      const std::vector<uint> root = GetFFTRoot(N * 4);
      // [x^(n-1)] (f(x) / (-g(x) + y)) in R[x]((y^(-1)))
      const auto KinoshitaLi = [&N, &root](std::vector<uint>& P,
                                           std::vector<uint>& Q, int d, int n) {
        assert((int)P.size() == N * 2);
        assert((int)Q.size() == N * 2);
        P.insert(begin(P), N * 2, 0u);
        uint* const nP = P.data() + N * 2;
        Q.resize(N * 4);
        for (; n > 1; d *= 2, n /= 2) {
          Q[N * 2] = 1;
          TransposedInvFFT(P.data(), N * 4, root.data());
          FFT(Q.data(), N * 4, root.data());
          for (int i = N * 4 - 2; i >= 0; i -= 2)
            nP[i / 2] = ((ull)P[i] * Q[i + 1] + (ull)P[i + 1] * Q[i]) % MOD;
          TransposedFFT(nP, N * 2, root.data());
          if (n == 2) break;
          for (int i = 0; i < N * 4; i += 2) Q[i / 2] = (ull)Q[i] * Q[i + 1] % MOD;
          InvFFT(Q.data(), N * 2, root.data());
          assert(Q[0] == 1);
          Q[0] = 0;
          for (int i = 0; i < d * 2; ++i) {
            std::fill_n(nP + i * n, n / 2, 0u);
            fill_n(begin(Q) + (i * n + n / 2), n / 2, 0u);
          }
          fill_n(begin(P), N * 2, 0u);
          fill_n(begin(Q) + N * 2, N * 2, 0u);
        }
        P.erase(begin(P), begin(P) + N * 2);
      };
      f.insert(begin(f), N - n, 0u);
      f.resize(N);
      reverse(begin(f), end(f));
      f.insert(begin(f), N, 0u);
      g.resize(N * 2);
      for (int i = 0; i < N; ++i) g[i] = (g[i] != 0 ? MOD - g[i] : 0);
      fill_n(begin(g) + N, N, 0u);
      KinoshitaLi(f, g, 1, N);
      for (int i = 0; i < N; ++i) f[i] = f[i * 2 + 1];
      f.resize(n);
      return BinConv(std::move(f), c);
    }

    // Formal power series power function, compute g^e mod x^n, requires g(0) = 1
    std::vector<uint> FPSPow1(std::vector<uint> g, uint e, int n) {
      assert(!g.empty() && g[0] == 1);
      if (n == 1) return std::vector<uint>{1u};
      std::vector<uint> inv(n), f(n);
      inv[1] = f[0] = 1;
      for (int i = 2; i < n; ++i)
        inv[i] = (ull)(MOD - MOD / i) * inv[MOD % i] % MOD;
      for (int i = 1; i < n; ++i)
        f[i] = (ull)f[i - 1] * (e + MOD + 1 - i) % MOD * inv[i] % MOD;
      g[0] = 0;
      return FPSComp(std::move(f), std::move(g), n);
    }

    std::vector<uint> FPSRev(std::vector<uint> f, int n) {
      assert(f.size() >= 2 && f[0] == 0 && f[1] != 0);
      if (n == 1) return std::vector<uint>{0u};
      f.resize(n);
      const uint invf1 = InvMod(f[1]);
      uint invf1p = 1;
      for (int i = 0; i < n; ++i)
        f[i] = (ull)f[i] * invf1p % MOD, invf1p = (ull)invf1p * invf1 % MOD;
      std::vector<uint> inv(n);
      inv[1] = 1;
      for (int i = 2; i < n; ++i)
        inv[i] = (ull)(MOD - MOD / i) * inv[MOD % i] % MOD;
      std::vector<uint> proj = PowProj(std::vector<uint>{1u}, std::move(f), n);
      for (int i = 1; i < n; ++i)
        proj[i] = (ull)proj[i] * (n - 1) % MOD * inv[i] % MOD;
      reverse(begin(proj), end(proj));
      std::vector<uint> res = FPSPow1(proj, MOD - inv[n - 1], n - 1);
      for (int i = 0; i < n - 1; ++i) res[i] = (ull)res[i] * invf1 % MOD;
      res.insert(begin(res), 0);
      return res;
    }

    int main() {
      int n;
      std::scanf("%d", &n);
      std::vector<uint> f(n);
      for (int i = 0; i < n; ++i) std::scanf("%u", &f[i]);
      const std::vector<uint> res = FPSRev(f, n);
      for (int i = 0; i < n; ++i) {
        if (i != 0) std::printf(" ");
        std::printf("%u", res[i]);
      }
      std::puts("");
      return 0;
    }
    ```

### Derivation via the Transposition Principle

The Power Projection problem is the transpose of Modular Composition. Kinoshita and Li pointed out that our composition algorithm above can be directly obtained by transposing the Power Projection algorithm. Similarly, if an optimization can be applied to the Power Projection algorithm, it can also be applied to the Modular Composition algorithm. We omit the details.

## References

1.  Yasunori Kinoshita, Baitian Li. [Power Series Composition in Near-Linear Time](https://arxiv.org/abs/2404.05177). FOCS 2024.
2.  Alin Bostan, Ryuhei Mori. [A Simple and Fast Algorithm for Computing the N-th Term of a Linearly Recurrent Sequence](https://arxiv.org/abs/2008.08822). SOSA 2021: 118-132.
3.  R. P. Brent and H. T. Kung. 1978. [Fast Algorithms for Manipulating Formal Power Series](https://doi.org/10.1145/322092.322099). J. ACM 25, 4 (Oct. 1978), 581–595.
4.  Daniel J. Bernstein. "[Fast multiplication and its applications](https://cr.yp.to/papers.html#multapps)." Pages 325–384 in Algorithmic number theory: lattices, number fields, curves and cryptography, edited by Joe Buhler, Peter Stevenhagen, Cambridge University Press, 2008, ISBN 978-0521808545.
