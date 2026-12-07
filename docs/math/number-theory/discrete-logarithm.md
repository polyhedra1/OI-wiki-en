## Definition

Prerequisite: [Order and Primitive Root](./primitive-root.md).

The definition of a discrete logarithm is analogous to that of a logarithm. Let $m$ be a positive integer that has a primitive root, and let $g$ be one of its primitive roots. For an integer $a$ satisfying $(a, m) = 1$, we know there exists a unique integer $0 \le k < \varphi(m)$ such that

$$
g^k\equiv a\pmod m
$$

We call this $k$ the discrete logarithm of $a$ to the base $g$ modulo $m$, denoted as $k = \operatorname{ind}_g a$. If no confusion arises, it can be written as $\operatorname{ind} a$.

Clearly, $\operatorname{ind}_g 1 = 0$ and $\operatorname{ind}_g g = 1$.

## Properties

The properties of discrete logarithms are also similar to those of logarithms.

???+ note "Properties"
    Let $g$ be a primitive root modulo $m$, and $(a, m) = (b, m) = 1$. Then:
    
    1.  $\operatorname{ind}_g(ab) \equiv \operatorname{ind}_g a + \operatorname{ind}_g b \pmod{\varphi(m)}$
    
        Furthermore, $(\forall n \in \mathbf{N}), \operatorname{ind}_g a^n \equiv n \operatorname{ind}_g a \pmod{\varphi(m)}$
    2.  If $g_1$ is also a primitive root modulo $m$, then $\operatorname{ind}_g a \equiv \operatorname{ind}_{g_1} a \cdot \operatorname{ind}_g g_1 \pmod{\varphi(m)}$
    3.  $a \equiv b \pmod m \iff \operatorname{ind}_g a = \operatorname{ind}_g b$

???+ note "Proof"
    1.  $g^{\operatorname{ind}_g(ab)} \equiv ab \equiv g^{\operatorname{ind}_g a} g^{\operatorname{ind}_g b} \equiv g^{\operatorname{ind}_g a + \operatorname{ind}_g b} \pmod m$
    2.  Let $x = \operatorname{ind}_{g_1} a$, then $a \equiv g_1^x \pmod m$. Also let $y = \operatorname{ind}_g g_1$, then $g_1 \equiv g^y \pmod m$.
    
        Therefore, $a \equiv g^{xy} \pmod m$, which means $\operatorname{ind}_g a \equiv xy \equiv \operatorname{ind}_{g_1} a \cdot \operatorname{ind}_g g_1 \pmod{\varphi(m)}$
    3.  Note that
    
        $$
        \begin{aligned}
            \operatorname{ind}_g a=\operatorname{ind}_g b&\iff \operatorname{ind}_g a\equiv\operatorname{ind}_g b\pmod{\varphi(m)}\\
            &\iff g^{\operatorname{ind}_g a}\equiv g^{\operatorname{ind}_g b}\pmod m\\
            &\iff a\equiv b\pmod m
        \end{aligned}
        $$

## Baby-step Giant-step Algorithm

Currently, there is no polynomial-time classical algorithm for the discrete logarithm problem (the input size of the discrete logarithm problem is the number of bits of the input data). In cryptography, this fact is used to design many asymmetric encryption algorithms, such as [Ed25519](https://en.wikipedia.org/wiki/EdDSA#Ed25519).

In competitive programming, BSGS (Baby-step Giant-step) is commonly used to solve the discrete logarithm problem. Formally, for $a, b, m \in \mathbf{Z}^+$, this algorithm can solve the following in $O(\sqrt{m})$ time:

$$
a^x \equiv b \pmod m
$$

where $a \perp m$. The solution $x$ satisfies $0 \le x < m$. (Note that $m$ is not necessarily a prime number.)

### Algorithm Description

Let $x = A \lceil \sqrt{m} \rceil - B$, where $0 \le A, B \le \lceil \sqrt{m} \rceil$. Then $a^{A \lceil \sqrt{m} \rceil - B} \equiv b \pmod m$. With a slight rearrangement, we get $a^{A \lceil \sqrt{m} \rceil} \equiv b a^B \pmod m$.

Since $a$ and $b$ are known, we can first calculate all values of $b a^B$ on the right side of the equation, enumerate $B$, and store them in a `hash` table or `map`. Then, we calculate $a^{A \lceil \sqrt{m} \rceil}$ one by one, enumerate $A$, and check if there is a matching $b a^B$. This allows us to find all $x$, where $x = A \lceil \sqrt{m} \rceil - B$.

Note that $A$ and $B$ are both no greater than $\lceil \sqrt{m} \rceil$, so the time complexity is $\Theta(\sqrt{m})$. Using a `map` adds a logarithmic factor.

??? note "Why is $a \perp m$ required?"
    Note that we solve for $A$ and $B$. We need to ensure that $a^{A \lceil \sqrt{m} \rceil} \equiv b a^B \pmod m$ can be transformed back to $a^{A \lceil \sqrt{m} \rceil - B} \equiv b \pmod m$. The latter is obtained by dividing both sides of the former by $a^B$, so we must have $a^B \perp m$, which implies $a \perp m$.

## Extended BSGS Algorithm

For $a, b, m \in \mathbf{Z}^+$, we want to solve

$$
a^x\equiv b\pmod m
$$

where $a$ and $m$ are not necessarily coprime.

When $(a, m) = 1$, $a$ has a modular inverse modulo $m$, so the BSGS algorithm can be used. Therefore, we find a way to make them coprime.

Specifically, let $d_1 = (a, m)$. If $d_1 \nmid b$, the original equation has no solution. Otherwise, divide the equation by $d_1$ to get

$$
\frac{a}{d_1}\cdot a^{x-1}\equiv \frac{b}{d_1}\pmod{\frac{m}{d_1}}
$$

If $a$ and $\frac{m}{d_1}$ are still not coprime, divide again. Let $d_2 = (a, \frac{m}{d_1})$. If $d_2 \nmid \frac{b}{d_1}$, the equation has no solution; otherwise, divide by $d_2$ to get

$$
\frac{a^2}{d_1d_2}\cdot a^{x-2}≡\frac{b}{d_1d_2} \pmod{\frac{m}{d_1d_2}}
$$

Similarly, continue this process until $a \perp \frac{m}{d_1 d_2 \cdots d_k}$.

Let $D = \prod_{i=1}^k d_i$. The equation becomes:

$$
\frac{a^k}{D}\cdot a^{x-k}\equiv\frac{b}{D} \pmod{\frac{m}{D}}
$$

Since $a \perp \frac{m}{D}$, it follows that $\frac{a^k}{D} \perp \frac{m}{D}$. Thus, $\frac{a^k}{D}$ has a modular inverse. Move it to the right side of the equation, and this becomes a standard BSGS problem. After solving for $x-k$, add $k$ to get the solution to the original equation.

Note that we must not exclude cases where the solution is less than or equal to $k$. Therefore, perform a $\Theta(k)$ enumeration before eliminating factors, directly verifying $a^i \equiv b \pmod m$ to avoid missing such cases.

## Fast Discrete Logarithm Based on Value Range Preprocessing

The time complexity of the BSGS algorithm mentioned above is $O(\sqrt{m})$ per query, which is inefficient when there are many queries. If the modulus is a fixed prime $p$ for every query, we can use a fast algorithm based on value range preprocessing.

We know that $\operatorname{ind}_g(ab) \equiv \operatorname{ind}_g a + \operatorname{ind}_g b \pmod{p-1}$. Therefore, we can calculate discrete logarithms for all primes using the BSGS algorithm, and the discrete logarithms of composite numbers can be expressed as the sum of discrete logarithms of their prime factors. However, the complexity is still not optimal. We consider precomputing only a portion of the discrete logarithms. Specifically, we precompute discrete logarithms for $1$ to $L = \lfloor \sqrt{p} \rfloor + 1$. Note that the BSGS block size $B$ **cannot** be $O(\sqrt{L})$ because the complexity of BSGS preprocessing (inserting into a hash table) is $O(B)$, and the total number of queries is $O(\pi(L))$. The total time complexity is $O(B + \frac{\pi(L)p}{B})$. The optimal $B$ is $O(\sqrt{\pi(L)p})$. By the [Prime Number Theorem](./prime.md), $\pi(n) \sim \frac{n}{\log n}$, so the total preprocessing time complexity can be balanced to $O\left(\frac{p^{3/4}}{\log^{1/2} p}\right)$.

Next is how to find the answer. Suppose we want to find $\operatorname{ind}_g y$. If $y \le L$, return the value directly. Otherwise, let $p = vy + r$, where $v = \lfloor \frac{p}{y} \rfloor < L$, $r = p \bmod y$, and $y = \frac{p-r}{v}$. Thus,

$$
\begin{aligned}
\operatorname{ind}_g y &\equiv \operatorname{ind}_g (p-r)-\operatorname{ind}_g v\\
&\equiv \operatorname{ind}_g (-r)-\operatorname{ind}_g v\\
&\equiv \operatorname{ind}_g (p-1)+\operatorname{ind}_g r-\operatorname{ind}_g v \pmod{p-1}.
\end{aligned}
$$

Note that $\operatorname{ind}_g (p-1) = (p-1)/2$, so we only need to recursively calculate the discrete logarithm of $r$.

We can also consider another expression for $y$. Note that $p = vy + r = (v+1)y + r - y$, so $y = \frac{p-r+y}{v+1}$. Thus,

$$
\operatorname{ind}_g y\equiv \operatorname{ind}_g (y-r)-\operatorname{ind}_g (v+1) \pmod{p-1}.
$$

We have $v+1 \le L$, so we only need to recursively calculate the discrete logarithm of $y-r$.

Combining these two methods, we have $\min\{r, y-r\} \le \frac{y}{2}$, so recursively calculating the smaller side achieves a query complexity of $O(\log p)$.

Thus, we have obtained an algorithm with a time complexity of $O\left(\frac{p^{3/4}}{\log^{1/2} p}\right) - O(\log p)$.

??? example "[Luogu 11175 [Template] Fast Discrete Logarithm Based on Value Range Preprocessing](https://www.luogu.com.cn/problem/P11175)"
    ```cpp
    #include <cmath>
    #include <iostream>
    #include <unordered_map>
    using namespace std;

    const int N = 1'000'000;  // sqrt(P * sqrt(P) / ln(P))

    unordered_map<int, int> M;
    int Lg[N], p[N], t;
    bool vis[N];
    int P, g, B, sq, LP_1, inv;

    int fadd(int x, int y, int P) {
      x += y;
      if (x >= P) x -= P;
      return x;
    }

    int fsub(int x, int y, int P) {
      x -= y;
      if (x < 0) x += P;
      return x;
    }

    int fmul(int x, int y, int P) { return 1ll * x * y % P; }

    int qpow(int x, int y) {
      int ans = 1;
      while (y) {
        if (y & 1) ans = fmul(ans, x, P);
        x = fmul(x, x, P);
        y >>= 1;
      }
      return ans;
    }

    int calc(int x) {
      int s = x;
      for (int i = 0; i <= P / B; ++i) {
        if (M.find(s) != M.end()) return i * B + M[s];
        s = fmul(s, inv, P);
      }
      return -1;
    }

    void init() {
      int s = 1;
      for (int i = 0; i < B; ++i) {
        if (M.find(s) != M.end()) break;
        M[s] = i, s = fmul(s, g, P);
      }
      inv = qpow(qpow(g, B), P - 2);
      for (int i = 2; i <= sq; ++i) {
        if (!vis[i]) {
          p[++t] = i;
          Lg[i] = calc(i);
        }
        for (int j = 1; j <= t && p[j] * i <= sq; ++j) {
          vis[p[j] * i] = true;
          Lg[p[j] * i] = fadd(Lg[p[j]], Lg[i], P - 1);
          if (i % p[j] == 0) break;
        }
      }
    }

    int solve(int y) {
      if (y <= sq) return Lg[y];
      int v = P / y, r = P % y;
      if (r < y - r) return fadd(fsub(solve(r), Lg[v], P - 1), LP_1, P - 1);
      return fsub(solve(y - r), Lg[v + 1], P - 1);
    }

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      cin >> P >> g;
      sq = sqrt(P) + 1;
      B = sqrt(1ll * P * sqrt(P) / log(P));
      init();
      LP_1 = (P - 1) / 2;  // g ^ LP_1 = P - 1 (mod P)
      int T;
      cin >> T;
      while (T--) {
        int x;
        cin >> x;
        cout << solve(x) << '\n';
      }
      return 0;
    }
    ```

## Practice Problems

-   [SPOJ MOD](https://www.spoj.com/problems/MOD/) (Template)
-   [SDOI2013 Random Number Generator](https://www.luogu.com.cn/problem/P3306)
-   [SGU261 Discrete Roots](https://codeforces.com/problemsets/acmsguru/problem/99999/261) (Template)
-   [SDOI2011 Calculator](https://loj.ac/problem/10214) (Template)
-   [Luogu 4195 [Template] exBSGS/Spoj 3105 Mod](https://www.luogu.com.cn/problem/P4195) (Template)
-   [Codeforces - Lunar New Year and a Recursive Sequence](https://codeforces.com/contest/1106/problem/F)
-   [LOJ 6542 Discrete Logarithm](https://loj.ac/problem/6542) (Index calculus method, not a template)

**Some content and code on this page are translated from the blog post [Дискретное извлечение корня](http://e-maxx.ru/algo/discrete_root) and its English translation [Discrete Root](https://cp-algorithms.com/algebra/discrete-root.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**

## References

1.  [Discrete logarithm - Wikipedia](https://en.wikipedia.org/wiki/Discrete_logarithm)
2.  Pan Chengdong, Pan Chengbiao. *Elementary Number Theory*.
3.  Feng Keqin. *Elementary Number Theory and Its Applications*.
