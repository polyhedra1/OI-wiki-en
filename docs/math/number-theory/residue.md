Prerequisite Knowledge: [Discrete Logarithm](./discrete-logarithm.md)

This article discusses high-order residues and roots of unity under modular arithmetic, and introduces algorithms for modular square roots and root extraction.

## High-Order Residues

High-order residues under modular arithmetic can be viewed as the feasibility of extracting high-order roots under modulo. It is a generalization of [Quadratic Residues](./quad-residue.md).

???+ abstract "$k$-th Residue"
    Let integer $k \ge 2$, integer $a$, and positive integer $m$ be coprime. If there exists an integer $x$ such that
    
    $$
    x^k\equiv a\pmod m,
    $$
    
    then $a$ is called a **$k$-th residue** modulo $m$, and $x$ is called a **$k$-th root** of $a$ modulo $m$. Otherwise, $a$ is called a **$k$-th nonresidue** modulo $m$.

In other words, the $k$-th root of $a$ modulo $m$ exists if and only if $a$ is a $k$-th residue modulo $m$.

### Properties

Similar to quadratic residues, we can discuss the determination, count, and number of residue classes of $k$-th residues. Like other [congruence equation](./congruence-equation.md) problems, they can be reduced to prime power moduli via the [Chinese Remainder Theorem](./crt.md). Depending on the existence of primitive roots, this is further divided into cases where the modulus is an odd prime power or a power of $2$.

The case of odd prime power moduli is relatively simple. In fact, for all cases where primitive roots exist, we have the following conclusion:

???+ note "Theorem"
    Let integer $k \ge 2$, integer $a$, and positive integer $m$ be coprime. Assume that the primitive root modulo $m$ exists, and $g$ is a primitive root modulo $m$. Let $d = \gcd(k, \varphi(m))$ and $d' = \dfrac{\varphi(m)}{d}$, where $\varphi(m)$ is the [Euler's Totient Function](./euler-totient.md). Then:
    
    1.  $a$ is a $k$-th residue modulo $m$ if and only if
    
        $$
        a^{d'} \equiv 1 \pmod m.
        $$
    2.  When $a$ is a $k$-th

## Roots of Unity

As a special case of $k$-th roots, this section discusses the concept of $k$-th (primitive) roots of unity. It can be seen as the counterpart of the $k$-th [roots of unity](../complex.md#roots-of-unity) in the complex field $\mathbf C$ within the reduced residue system modulo $m$, denoted as $\mathbf Z_m^*$. When the modulus $m$ is appropriate, replacing the complex roots $\omega_k$ with primitive $k$-th roots of unity modulo $m$ can accelerate computations.

Similar to the case of the complex field, we have the following definition:

???+ abstract "$k$-th Roots of Unity Modulo $m$"
    For a modulus $m$, an element $x$ such that $x^k \equiv 1 \pmod m$ is called a **$k$-th root of unity modulo $m$**. In particular, if $x$ is a $k$-th root of unity modulo $m$ and is not a $k'$-th root of unity modulo $m$ for any $k' < k$, then $x$ is also called a **primitive $k$-th root of unity modulo $m$**.

Comparing this with the [definition of a primitive root](./primitive-root.md#primitive-root), we see that a primitive root $g$ is simply a primitive $\varphi(m)$-th root of unity modulo $m$, where $\varphi(m)$ is the [Euler's totient function](./euler-totient.md).

When a primitive $k$-th root of unity modulo $m$ exists, its algebraic properties are consistent with those of the primitive complex $k$-th root of unity $\omega_k$, allowing it to replace $\omega_k$ in various computations. For example, applying it in the [Fast Fourier Transform](../poly/fft.md) yields the [Number Theoretic Transform](../poly/ntt.md) over finite fields[^fnnt].

### Properties

In the complex field, (primitive) roots of unity of any order always exist. However, this is not the case for (primitive) roots of unity in number theory.

???+ note "Properties"
    For a modulus $m$, let $\lambda(m)$ be its [Carmichael function](./primitive-root.md#carmichael-function). Then:
    
    1.  All integers $a$ coprime to $m$ are primitive $\delta_m(a)$-th roots of unity modulo $m$, where $\delta_m(a)$ is the [order](./primitive-root.md#order) of $a$ modulo $m$.
    2.  If an element $a$ is a $k$-th root of unity modulo $m$, and $k'$ is any multiple of $k$, then $a$ is also a $k'$-th root of unity modulo $m$.
    3.  If an element $a$ is a $k$-th (primitive) root of unity modulo $m$, then the element $a^\ell$ is a $\dfrac{k}{\gcd(k,\ell)}$-th (primitive, respectively) root of unity modulo $m$.
    4.  As $k'$ ranges over the divisors of $k$, the primitive $k'$-th roots of unity modulo $m$ form a partition of the $k$-th roots of unity modulo $m$. Furthermore, for $\ell \perp k$, the mapping $x \mapsto x^\ell$ gives a bijection between the $k$-th roots of unity, and it preserves the aforementioned partition: it maps primitive $k'\mid k$-th roots of unity to primitive $k'$-th roots of unity.
    5.  A primitive $k$-th root of unity modulo $m$ exists if and only if $k \mid \lambda(m)$. In particular, a primitive $\lambda(m)$-th root of unity modulo $m$ always exists, which is called a **$\lambda$-primitive root modulo $m$**.
    6.  An element $a$ is a primitive $k$-th root of unity modulo $m$ if and only if $a^k \equiv 1 \pmod m$ and for every prime factor $p \mid k$, $a^{k/p} \not\equiv 1 \pmod m$.
    
    ??? note "Proof"
        By the definition of order, all integers $a$ coprime to $m$ are primitive $\delta_m(a)$-th roots of unity modulo $m$, where $\delta_m(a)$ is the order of $a$ modulo $m$. Conversely, if $a$ is a $k$-th root of unity modulo $m$, then $\gcd(a^k, m) = 1$, which implies $\gcd(a, m) = 1$. Therefore, $a$ is a (primitive) root of unity modulo $m$ if and only if $a$ is coprime to $m$. This proves Property 1.
        
        Verifying the definition directly, as long as $k \mid k'$, $a^k \equiv 1 \pmod m$ implies $a^{k'} \equiv 1 \pmod m$, which is Property 2. According to the [properties of order](./primitive-root.md#cyclic-structure-of-powers), we know that
        
        $$
        \delta_m(a^\ell) = \dfrac{\delta_m(a)}{\gcd(\delta_m(a),\ell)}.
        $$
        
        If $a$ is a primitive $k$-th root of unity modulo $m$, then $\delta_m(a) = k$. Substituting this directly into the above formula shows that $a^\ell$ is a primitive $\dfrac{k}{\gcd(k,\ell)}$-th root of unity modulo $m$. If $a$ is merely a $k$-th root of unity modulo $m$, let it be a primitive $k'$-th root of unity for some $k' \mid k$. Thus $a^\ell$ is a primitive $\dfrac{k'}{\gcd(k',\ell)}$-th root of unity modulo $m$. Since $k' \mid k$, we have
        
        $$
        \dfrac{k'}{\gcd(k',\ell)} \mid \dfrac{k}{\gcd(k,\ell)},
        $$
        
        By Property 2, $a^\ell$ is a $k$-th root of unity modulo $m$. This proves Property 3.
        
        For $k' \mid k$, by Property 2, primitive $k'$-th roots of unity modulo $m$ are necessarily $k$-th roots of unity modulo $m$. Conversely, every $k$-th root of unity $a$ modulo $m$ is a primitive $\delta_m(a)$-th root of unity with $\delta_m(a) \mid k$. These sets are pairwise disjoint and thus form a partition. For $\ell \perp k$, we always have $\ell \perp k'$. Hence, for any primitive $k'$-th root of unity $a$ modulo $m$, $a^\ell$ is also a primitive $k'$-th root of unity modulo $m$. Taking $\ell' = \ell^{-1} \bmod k$, one can verify that $x \mapsto x^\ell$ and $x \mapsto x^{\ell'}$ are inverse mappings of each other, making $x \mapsto x^\ell$ a bijection. This proves Property 4.
        
        By the properties of the Carmichael function, a primitive $\lambda(m)$-th root of unity modulo $m$ always exists. Let it be $a$, so $\delta_m(a) = \lambda(m)$. For $k \mid \lambda(m)$, let $k' = \dfrac{\lambda(m)}{k}$. We always have
        
        $$
        \delta_m(a^{k'}) = \dfrac{\lambda(m)}{\gcd(\lambda(m),k')} = \dfrac{\lambda(m)}{k'} = k.
        $$
        
        Therefore, $a^{k'}$ is a primitive $k$-th root of unity. By the definition of the Carmichael function, the orders of all $x \perp m$ divide $\lambda(m)$. This gives Property 5.
        
        By almost repeating the proof of the [primitivity test theorem](./primitive-root.md#primitive-root-primality-test), we obtain Property 6. This test effectively verifies whether $\delta_m(a) = k$.

From these properties, it can be seen that compared to the case where primitive roots exist, the $\lambda$-primitive root modulo $m$ plays a similar foundational role. Unlike primitive roots, the powers of a $\lambda$-primitive root cannot be used to generate all roots of unity modulo $m$. Nonetheless, since the density of $\lambda$-primitive roots is not low[^lambda-density], if one indeed needs to find a primitive $k$-th root of unity, one can first find a $\lambda$-primitive root using randomized methods, and then obtain a primitive $k$-th root of unity by exponentiation.

If a $k$-th root of $a$ modulo $m$ is known, all $k$-th roots of $a$ modulo $m$ can be generated by multiplying it by all $k$-th roots of unity modulo $m$.

???+ note "Theorem"
    Let $x$ be a $k$-th root of $a$ modulo $m$. As $r$ ranges over all $k$-th roots of unity modulo $m$, $xr$ ranges over all $k$-th roots of $a$ modulo $m$.
    
    ??? note "Proof"
        For any two $k$-th roots $x, y$ of $a$ modulo $m$, let $r = x^{-1}y \bmod m$. Then $r$ satisfies $r^k \equiv 1 \pmod m$, meaning $r$ is a $k$-th root of unity modulo $m$. Conversely, as long as $r$ is a $k$-th root of unity modulo $m$, we have $(xr)^k = x^k r^k \equiv a \pmod m$, which means $xr$ is a $k$-th root of $a$ modulo $m$.

Using $k$-th roots of unity to generate all $k$-th roots is analogous to using the solutions of a homogeneous linear system to generate the general solution of a non-homogeneous linear system.

The preceding discussion applies to the general case. When primitive roots exist, the structure of roots of unity is even simpler:

???+ note "Theorem"
    For a modulus $m$, suppose a primitive root modulo $m$ exists, and let $a$ be a primitive $k$-th root of unity modulo $m$. Then $b$ is a $k$-th root of unity modulo $m$ if and only if it can be expressed as a power of $a$.
    
    ??? note "Proof"
        Let $g$ be a primitive root modulo $m$. Then all elements coprime to $m$ can be expressed as powers of $g$. Let $a$ be a primitive $k$-th root of unity modulo $m$, which is equivalent to saying
        
        $$
        \delta_m(a) = \delta_m(g^{\operatorname{ind}_ga}) = \dfrac{\varphi(m)}{\gcd(\varphi(m),\operatorname{ind}_ga)} = k.
        $$
        
        Similarly, $b$ is a $k$-th root of unity modulo $m$ if and only if
        
        $$
        \delta_m(b) = \delta_m(g^{\operatorname{ind}_gb}) = \dfrac{\varphi(m)}{\gcd(\varphi(m),\operatorname{ind}_gb)} = k' \mid k.
        $$
        
        Therefore, we have
        
        $$
        \gcd(\varphi(m),\operatorname{ind}_ga) \mid \gcd(\varphi(m),\operatorname{ind}_gb)\mid \operatorname{ind}_gb.
        $$
        
        According to the [analysis](./linear-equation.md) of linear congruences, this condition is equivalent to the equation
        
        $$
        (\operatorname{ind}_ga) x \equiv \operatorname{ind}_gb \pmod{\varphi(m)}
        $$
        
        having a solution. Exponentiating $g$ with this condition yields $a^x \equiv b \pmod m$, meaning $b$ can be expressed as a power of $a$.

This theorem shows that when primitive roots exist, all $k$-th roots of unity exhibit the structure of a [cyclic group](../algebra/group-theory.md#cyclic-groups), and the primitive $k$-th roots of unity are the generators of this cyclic group. As we will see shortly, the Tonelli-Shanks algorithm exploits this fact to accelerate the discrete logarithm part of square root computations.

## Extracting Roots Modulo $m$

Furthermore, we can consider the total time complexity of the algorithm. The time complexities for computing $\varphi(m)$, $d$, and $\ell$ are all $O(\log m)$. Next, we need to perform prime factorization $d=\prod_p{p^e}$, which can be completed in $O(m^{1/4})$ time using the [Pollard Rho Algorithm](./pollard-rho.md#pollard-rho-algorithm). Finally, the total time complexity of sequentially finding the $p^e$-th roots is

$$
O\left(\sum_{e < s}p^{1/2+\varepsilon}\right).
$$

Since prime factors $p$ satisfying $e < s$ appear at least $2$ times in $\varphi(m)$, we must have $p < m^{1/2}$. Therefore, the total time complexity is $O(m^{1/4+\varepsilon})$.

In fact, in this scenario, we can still achieve a time complexity of $O(m^{1/4+\varepsilon})$ without using the Pollard Rho algorithm for prime factorization. Specifically, we only need to perform trial division to factor $d$, stopping the enumeration at prime factors not exceeding $m^{1/4}$. Let $z$ be the integer obtained after removing these small prime factors. Then, for any prime factor $p > m^{1/4}$ of $z$, we must have $\nu_p(\varphi(m)) < 4$, where $\nu_p(n)$ denotes the exponent of $p$ in the prime factorization of $n$. Since we only need to consider

$$
1 \le e = \nu_p(d) < s = \nu_p(\varphi(m)) < 4
$$

there can be at most one prime factor $p$ satisfying this condition; otherwise, if there were more, their exponents in $\varphi(m)$ would all be at least $2$, and their total product would strictly exceed $m$. To isolate this (potentially existing) unique large prime factor, we only need to calculate

$$
p^\star=\gcd\left(z,\dfrac{\varphi(m)}{z}\right) = \prod_{p\mid z,~\nu_p(d) < \nu_p(\varphi(m))}p^{\min\{\nu_p(d),\nu_p(\varphi(m))-\nu_p(d)\}}.
$$

Enumerating all possibilities of $\nu_p(d)$ and $\nu_p(\varphi(m))$ shows that the exponent of $p$ in the product must be $1$, so what is computed this way is precisely the unique large prime factor $p^\star$ (if it exists). As for the remaining part $z/p^\star$, since it can only contain several prime factors satisfying $e=s$, no further factorization is needed.

The reference implementation for finding the $k$-th root modulo a prime $k$-th root is as follows:

??? example "Reference Implementation for Template Problem [Library Checker - Kth Root (Mod)](https://judge.yosupo.jp/problem/kth_root_mod)"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <iostream>
    #include <random>
    #include <tuple>
    #include <unordered_map>
    #include <vector>

    std::mt19937 rng(std::random_device{}());

    // Binary exponentiation.
    int pow(int a, int b, int m = 0) {
      int res = 1;
      for (; b; b >>= 1) {
        if (b & 1) res = m ? (long long)res * a % m : res * a;
        a = m ? (long long)a * a % m : a * a;
      }
      return res;
    }

    // Find a P-th non-residue mod M.
    int non_residue(int p, int m, int phi) {
      std::uniform_int_distribution<int> dis(1, m - 1);
      while (true) {
        int c = dis(rng);
        if (pow(c, phi / p, m) != 1) return c;
      }
      return -1;
    }

    // Euclidean Algorithm.
    int gcd(int a, int b) { return b ? gcd(b, a % b) : a; }

    // Extended Euclidean Algorithm.
    int ex_gcd(int a, int b, int& x, int& y) {
      if (!b) {
        x = 1;
        y = 0;
        return a;
      } else {
        int d = ex_gcd(b, a % b, y, x);
        y -= a / b * x;
        return d;
      }
    }

    // Returns the modular inverse of A modulo M.
    // Assumes that gcd(A, M) = 1, so the inverse exists.
    int inv(int a, int m) {
      int x, y;
      ex_gcd(a, m, x, y);
      return (x % m + m) % m;
    }

    // Subroutine: Find a P^E-th root of A mod M.
    int peth_root_mod_m(int p, int e, int a, int m, int phi) {
      int s = 0, r = phi, pe = pow(p, e);
      for (; r % p == 0; r /= p, ++s);
      int q = pe - inv(r, pe);
      int ans = pow(a, ((long long)q * r + 1) / pe % phi, m);
      int eta = non_residue(p, m, phi);
      std::unordered_map<int, int> mp;
      int zeta = pow(eta, r, m);
      int xi = pow(eta, phi / p, m);
      // Precompute powers for BSGS.
      int B = std::sqrt((s - e) * p + 0.25l) + 1;
      int pB = p / B + 1;
      int po0 = pow(xi, pB, m);
      for (int j = 1, po1 = 1; j <= B; ++j) {
        po1 = (long long)po1 * po0 % m;
        mp[po1] = j;
      }
      // Compute p-adic digits of h.
      for (int j = 0; j < s - e; ++j) {
        int err = (long long)pow(ans, pe, m) * inv(a, m) % m;
        int xi_hj = pow(err, pow(p, s - e - j - 1), m);
        long long hj = 0;
        // BSGS query.
        for (int i = 1; i <= pB; ++i) {
          xi_hj = (long long)xi_hj * xi % m;
          if (mp.count(xi_hj)) {
            hj = mp[xi_hj] * pB - i;
            break;
          }
        }
        ans = (long long)ans * pow(zeta, phi - hj * pow(p, j) % phi, m) % m;
      }
      return ans;
    }

    // Find a K-th root of A modulo prime P.
    int kth_root_mod_p(int k, int a, int p) {
      a %= p;
      if (k == 0) return a == 1 ? 0 : -1;
      if (a == 0) return 0;
      int d = gcd(k, p - 1);
      if (pow(a, (p - 1) / d, p) != 1) return -1;
      a = pow(a, inv(k / d, (p - 1) / d), p);
      for (int dp = 2; dp * dp <= d && dp * dp * dp * dp < p; ++dp) {
        if (d % dp == 0) {
          int de = 0;
          for (; d % dp == 0; d /= dp, ++de);
          a = peth_root_mod_m(dp, de, a, p, p - 1);
        }
      }
      if (d != 1) {
        int dp = gcd(d, (p - 1) / d), de = 0;
        if (dp != 1) {
          for (; d % dp == 0; d /= dp, ++de);
          a = peth_root_mod_m(dp, de, a, p, p - 1);
        }
        if (d != 1) a = peth_root_mod_m(d, 1, a, p, p - 1);
      }
      return a;
    }

    void solve() {
      int k, y, p;
      std::cin >> k >> y >> p;
      std::cout << kth_root_mod_p(k, y, p) << '\n';
    }

    int main() {
      int t;
      std::cin >> t;
      for (; t; --t) {
        solve();
      }
    }
    ```

### Handling the General Case

Consider the general case where the modulus $m$ is a prime power $p^e$, but $\gcd(a,m)>1$. If $a\equiv 0\pmod{m}$, then

$$
x \equiv p^{\lceil e/k \rceil}\ell\pmod{p^e},~\ell=0,1,\cdots,p^{e-\lceil e/k\rceil}-1
$$

are all solutions to the original equation. Next, we examine the case where $a\not\equiv 0\pmod{m}$. Let $a = p^sa'$ with $p\perp a'$. Consequently, let $x=p^zx'$ with $p\perp x'$, and we have

$$
x^k = p^{kz}(x')^k\equiv p^sa'\pmod{p^e}.
$$

Since $(x')^k\perp p$, this equation holds if and only if $kz = s$ and $(x')^k\equiv a'\pmod{p^{e-s}}$. The first equation has a solution $z=\dfrac{s}{k}$ if and only if $k\mid s$; and the second equation has already been solved. Note that because the modulus of the general solution to the second equation differs from that of the original equation, each solution $x'$ of the second equation corresponds to several solutions of the original equation:

$$
x \equiv p^{s/k}(x' + \ell p^{e-s})\pmod{p^e},~\ell = 0,1,\cdots, p^{s-s/k}-1.
$$

The reference implementation for finding all $k$-th roots under any modulus is as follows:

??? example "Reference Code for Template Problem [Luogu P5668 [Template] N-th Residue](https://www.luogu.com.cn/problem/P5668)"
    === "Naive Algorithm"
        ```cpp
        #include <algorithm>
        #include <cmath>
        #include <iostream>
        #include <tuple>
        #include <unordered_map>
        #include <vector>

        struct PrimePower {
          int p, e, pe;

          PrimePower(int p, int e, int pe) : p(p), e(e), pe(pe) {}
        };

        // Factorization.
        auto factorize(int n) {
          std::vector<PrimePower> ans;
          for (int x = 2; x * x <= n; ++x) {
            int e = 0, pe = 1;
            for (; n % x == 0; n /= x, ++e, pe *= x);
            if (e) ans.emplace_back(x, e, pe);
          }
          if (n > 1) ans.emplace_back(n, 1, n);
          return ans;
        }

        // Binary exponentiation.
        int pow(int a, int b, int m = 0) {
          int res = 1;
          for (; b; b >>= 1) {
            if (b & 1) res = m ? (long long)res * a % m : res * a;
            a = m ? (long long)a * a % m : a * a;
          }
          return res;
        }

        // Find a primitive root modulo odd prime power.
        int primitive_root(PrimePower pp) {
          std::vector<int> exp;
          int phi = pp.pe / pp.p * (pp.p - 1);
          for (auto factor : factorize(pp.p - 1)) {
            exp.push_back(phi / factor.p);
          }
          if (pp.e != 1) exp.push_back(phi / pp.p);
          int ans = 0;
          bool succ = false;
          while (!succ) {
            ++ans;
            succ = true;
            for (int b : exp) {
              if (pow(ans, b, pp.pe) == 1) {
                succ = false;
                break;
              }
            }
          }
          return ans;
        }

        // Discrete logarithm. (BSGS Algorithm)
        int log(int g, int a, int m) {
          int b = std::sqrt(m + 0.25l) + 1;
          std::unordered_map<int, int> mp;
          int po0 = a % m, po1 = 1;
          for (int i = 0; i < b; ++i) {
            mp[po0] = i;
            po0 = (long long)po0 * g % m;
          }
          po0 = pow(g, b, m);
          for (int j = 1; j <= b; ++j) {
            po1 = (long long)po1 * po0 % m;
            if (mp.count(po1)) return j * b - mp[po1];
          }
          return -1;
        }

        // Extended Euclidean Algorithm.
        int ex_gcd(int a, int b, int& x, int& y) {
          if (!b) {
            x = 1;
            y = 0;
            return a;
          } else {
            int d = ex_gcd(b, a % b, y, x);
            y -= a / b * x;
            return d;
          }
        }

        // Returns the modular inverse of A modulo M.
        // Assumes that gcd(A, M) = 1, so the inverse exists.
        int inv(int a, int m) {
          int x, y;
          ex_gcd(a, m, x, y);
          return (x % m + m) % m;
        }

        // Solves the linear congruence equation: Ax = B mod N.
        // Return the least nonnegative solution and the common difference.
        std::pair<int, int> solve_linear(int a, int b, int n) {
          int x, y;
          int d = ex_gcd(a, n, x, y);
          if (b % d) return {-1, -1};
          n /= d;
          x = ((long long)x * (b / d) % n + n) % n;
          return {x, n};
        }

        // Subroutine: Find all the K-th roots with a primitive root G known.
        std::vector<int> calc(int g, int k, int a, int p, int pe) {
          int ind = log(g, a, pe);
          if (ind == -1) return {};
          int mm = p == 2 ? pe / 4 : pe / p * (p - 1);
          int y0, d;
          std::tie(y0, d) = solve_linear(k, ind, mm);
          if (y0 == -1) return {};
          int ans = pow(g, y0, pe), po = pow(g, d, pe);
          std::vector<int> res(mm / d);
          for (auto& x : res) {
            x = ans;
            ans = (long long)ans * po % pe;
          }
          return res;
        }

        // Find all the K-th roots of A modulo prime power P^E.
        std::vector<int> kth_roots_mod_pe(int k, int a, PrimePower pp) {
          int p = pp.p, e = pp.e, pe = pp.pe;
          a %= pe;
          if (a == 0) {
            int d = pow(p, (e - 1) / k + 1);
            std::vector<int> res(pe / d);
            for (int i = 0; i < pe / d; ++i) {
              res[i] = i * d;
            }
            return res;
          }
          int s = 0;
          for (; a % p == 0; a /= p, ++s);
          if (s % k) return {};
          int psk = pow(p, s / k), pss = pow(p, s - s / k), pes = pow(p, e - s);
          std::vector<int> res;
          if (p != 2) {
            int g = primitive_root(PrimePower(p, e - s, pes));
            res = calc(g, k, a, p, pes);
          } else if (pes == 2) {
            res.push_back(a);
          } else if (k & 1) {
            int z = a % 4 == 3;
            a = z ? pes - a : a;
            res = calc(5, k, a, p, pes);
            if (z) {
              for (auto& x : res) x = pes - x;
            }
          } else {
            if (a % 4 == 3) return {};
            res = calc(5, k, a, p, pes);
            int m = res.size();
            res.reserve(m * 2);
            for (int i = 0; i < m; ++i) {
              res.push_back(pes - res[i]);
            }
          }
          int m = res.size();
          res.reserve(m * pss);
          for (int j = 1; j < pss; ++j) {
            for (int i = 0; i < m; ++i) {
              res.push_back(res.end()[-m] + pes);
            }
          }
          for (auto& x : res) x *= psk;
          return res;
        }

        // Find all the K-th roots of A modulo positive integer M.
        std::vector<int> kth_roots_mod_m(int k, int a, int m) {
          auto factors = factorize(m);
          int m0 = 0;
          std::vector<std::vector<int>> sols;
          for (const auto& pp : factors) {
            sols.push_back(kth_roots_mod_pe(k, a, pp));
            if (sols.back().empty()) return {};
          }
          std::vector<int> ans;
          for (int i = 0; i < (int)factors.size(); ++i) {
            auto pp = factors[i];
            if (!i) {
              m0 = pp.pe;
              ans = sols[i];
            } else {
              long long m1 = pp.pe * inv(pp.pe, m0);
              long long m2 = m0 * inv(m0, pp.pe);
              m0 *= pp.pe;
              std::vector<int> _ans;
              _ans.reserve(ans.size() * sols[i].size());
              for (auto x : ans) {
                for (auto y : sols[i]) {
                  _ans.push_back((m1 * x + m2 * y) % m0);
                }
              }
              ans.swap(_ans);
            }
          }
          return ans;
        }

        void solve() {
          int n, m, k;
          std::cin >> n >> m >> k;
          auto ans = kth_roots_mod_m(n, k, m);
          if (ans.empty()) {
            std::cout << 0 << '\n';
            return;
          }
          std::cout << ans.size() << '\n';
          std::sort(ans.begin(), ans.end());
          for (auto x : ans) std::cout << x << ' ';
          std::cout << '\n';
        }

        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            solve();
          }
        }
        ```
    
    === "Modified Tonelli–Shanks Algorithm"
        ```cpp
        #include <algorithm>
        #include <cmath>
        #include <iostream>
        #include <random>
        #include <tuple>
        #include <unordered_map>
        #include <vector>

        std::mt19937 rng(std::random_device{}());

        struct PrimePower {
          int p, e, pe;

          PrimePower(int p, int e, int pe) : p(p), e(e), pe(pe) {}
        };

        // Factorization.
        auto factorize(int n) {
          std::vector<PrimePower> ans;
          for (int x = 2; x * x <= n; ++x) {
            int e = 0, pe = 1;
            for (; n % x == 0; n /= x, ++e, pe *= x);
            if (e) ans.emplace_back(x, e, pe);
          }
          if (n > 1) ans.emplace_back(n, 1, n);
          return ans;
        }

        // Binary exponentiation.
        int pow(int a, int b, int m = 0) {
          int res = 1;
          for (; b; b >>= 1) {
            if (b & 1) res = m ? (long long)res * a % m : res * a;
            a = m ? (long long)a * a % m : a * a;
          }
          return res;
        }

        // Find a primitive root modulo odd prime power.
        int primitive_root(PrimePower pp) {
          std::vector<int> exp;
          int phi = pp.pe / pp.p * (pp.p - 1);
          for (auto factor : factorize(pp.p - 1)) {
            exp.push_back(phi / factor.p);
          }
          if (pp.e != 1) exp.push_back(phi / pp.p);
          int ans = 0;
          bool succ = false;
          while (!succ) {
            ++ans;
            succ = true;
            for (int b : exp) {
              if (pow(ans, b, pp.pe) == 1) {
                succ = false;
                break;
              }
            }
          }
          return ans;
        }

        // Euclidean Algorithm.
        int gcd(int a, int b) { return b ? gcd(b, a % b) : a; }

        // Extended Euclidean Algorithm.
        int ex_gcd(int a, int b, int& x, int& y) {
          if (!b) {
            x = 1;
            y = 0;
            return a;
          } else {
            int d = ex_gcd(b, a % b, y, x);
            y -= a / b * x;
            return d;
          }
        }

        // Returns the modular inverse of A modulo M.
        // Assumes that gcd(A, M) = 1, so the inverse exists.
        int inv(int a, int m) {
          int x, y;
          ex_gcd(a, m, x, y);
          return (x % m + m) % m;
        }

        // Find a P-th non-residue mod M.
        int non_residue(int p, int m, int phi) {
          std::uniform_int_distribution<int> dis(1, m - 1);
          while (true) {
            int c = dis(rng);
            if (gcd(c, m) == 1 && pow(c, phi / p, m) != 1) return c;
          }
          return -1;
        }

        // Subroutine: Find a P^E-th root of A mod M.
        int peth_root_mod_m(int p, int e, int a, int m, int phi) {
          if (m == 2) return 1;
          int s = 0, r = phi, pe = pow(p, e);
          for (; r % p == 0; r /= p, ++s);
          int q = pe - inv(r, pe);
          int ans = pow(a, ((long long)q * r + 1) / pe % phi, m);
          int eta = non_residue(p, m, phi);
          std::unordered_map<int, int> mp;
          int zeta = pow(eta, r, m);
          int xi = pow(eta, phi / p, m);
          // Precompute powers for BSGS.
          int B = std::sqrt((s - e) * p + 0.25l) + 1;
          int pB = pe / B + 1;
          int po0 = pow(xi, pB, m);
          for (int j = 1, po1 = 1; j <= B; ++j) {
            po1 = (long long)po1 * po0 % m;
            mp[po1] = j;
          }
          // Compute p-adic digits of h.
          for (int j = 0; j < s - e; ++j) {
            int err = (long long)pow(ans, pe, m) * inv(a, m) % m;
            int xi_hj = pow(err, pow(p, s - e - j - 1), m);
            long long hj = 0;
            // BSGS query.
            for (int i = 1; i <= pB; ++i) {
              xi_hj = (long long)xi_hj * xi % m;
              if (mp.count(xi_hj)) {
                hj = mp[xi_hj] * pB - i;
                break;
              }
            }
            ans = (long long)ans * pow(zeta, phi - hj * pow(p, j) % phi, m) % m;
          }
          return ans;
        }

        // Find a K-th root of A modulo prime P^E.
        int kth_root_mod_pe(int k, int a, int pe, int phi) {
          a %= pe;
          if (k == 0) return a == 1 ? 0 : -1;
          if (a == 0) return 0;
          int d = gcd(k, phi);
          if (pow(a, phi / d, pe) != 1) return -1;
          a = pow(a, inv(k / d, phi / d), pe);
          for (int dp = 2; dp * dp <= d && dp * dp * dp * dp < pe; ++dp) {
            if (d % dp == 0) {
              int de = 0;
              for (; d % dp == 0; d /= dp, ++de);
              a = peth_root_mod_m(dp, de, a, pe, phi);
            }
          }
          if (d != 1) {
            int dp = gcd(d, phi / d), de = 0;
            if (dp != 1) {
              for (; d % dp == 0; d /= dp, ++de);
              a = peth_root_mod_m(dp, de, a, pe, phi);
            }
            if (d != 1) a = peth_root_mod_m(d, 1, a, pe, phi);
          }
          return a;
        }

        // Subroutine: Find all the K-th roots with a primitive root G known.
        std::vector<int> calc(int g, int k, int a, int p, int pe) {
          int mm = p == 2 ? pe / 4 : pe / p * (p - 1);
          int ans = kth_root_mod_pe(k, a, pe, mm);
          if (ans == -1) return {};
          int d = mm / gcd(k, mm);
          int po = pow(g, d, pe);
          std::vector<int> res(mm / d);
          for (auto& x : res) {
            x = ans;
            ans = (long long)ans * po % pe;
          }
          return res;
        }

        // Find all the K-th roots of A modulo prime power P^E.
        std::vector<int> kth_roots_mod_pe(int k, int a, PrimePower pp) {
          int p = pp.p, e = pp.e, pe = pp.pe;
          a %= pe;
          if (a == 0) {
            int d = pow(p, (e - 1) / k + 1);
            std::vector<int> res(pe / d);
            for (int i = 0; i < pe / d; ++i) {
              res[i] = i * d;
            }
            return res;
          }
          int s = 0;
          for (; a % p == 0; a /= p, ++s);
          if (s % k) return {};
          int psk = pow(p, s / k), pss = pow(p, s - s / k), pes = pow(p, e - s);
          std::vector<int> res;
          if (p != 2) {
            int g = primitive_root(PrimePower(p, e - s, pes));
            res = calc(g, k, a, p, pes);
          } else if (pes == 2) {
            res.push_back(a);
          } else if (k & 1) {
            int z = a % 4 == 3;
            a = z ? pes - a : a;
            res = calc(5, k, a, p, pes);
            if (z) {
              for (auto& x : res) x = pes - x;
            }
          } else {
            if (a % 4 == 3) return {};
            res = calc(5, k, a, p, pes);
            int m = res.size();
            res.reserve(m * 2);
            for (int i = 0; i < m; ++i) {
              res.push_back(pes - res[i]);
            }
          }
          int m = res.size();
          res.reserve(m * pss);
          for (int j = 1; j < pss; ++j) {
            for (int i = 0; i < m; ++i) {
              res.push_back(res.end()[-m] + pes);
            }
          }
          for (auto& x : res) x *= psk;
          return res;
        }

        // Find all the K-th roots of A modulo positive integer M.
        std::vector<int> kth_roots_mod_m(int k, int a, int m) {
          auto factors = factorize(m);
          int m0 = 0;
          std::vector<std::vector<int>> sols;
          for (const auto& pp : factors) {
            sols.push_back(kth_roots_mod_pe(k, a, pp));
            if (sols.back().empty()) return {};
          }
          std::vector<int> ans;
          for (int i = 0; i < (int)factors.size(); ++i) {
            auto pp = factors[i];
            if (!i) {
              m0 = pp.pe;
              ans = sols[i];
            } else {
              long long m1 = pp.pe * inv(pp.pe, m0);
              long long m2 = m0 * inv(m0, pp.pe);
              m0 *= pp.pe;
              std::vector<int> _ans;
              _ans.reserve(ans.size() * sols[i].size());
              for (auto x : ans) {
                for (auto y : sols[i]) {
                  _ans.push_back((m1 * x + m2 * y) % m0);
                }
              }
              ans.swap(_ans);
            }
          }
          return ans;
        }

        void solve() {
          int n, m, k;
          std::cin >> n >> m >> k;
          auto ans = kth_roots_mod_m(n, k, m);
          if (ans.empty()) {
            std::cout << 0 << '\n';
            return;
          }
          std::cout << ans.size() << '\n';
          std::sort(ans.begin(), ans.end());
          for (auto x : ans) std::cout << x << ' ';
          std::cout << '\n';
        }

        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            solve();
          }
        }
        ```

## References and Notes

-   Feng, Keqin. *Elementary Number Theory and Its Applications*.
-   [Root of unity modulo n - Wikipedia](https://en.wikipedia.org/wiki/Root_of_unity_modulo_n)
-   [No.981 General Power Root Explanation by 37zigen](https://yukicoder.me/problems/no/981/editorial)

[^fnnt]: In fact, the modulus $m$ does not necessarily have to be a prime. As long as $a$ is a $k=2^e$-th primitive root of unity modulo $m$, it can be used for the Fast Number Theoretic Transform modulo $m$. However, because the $2^e$ typically needed is relatively large, this implies that every prime factor in the modulus $m$ is of the form $c2^e+1$. Consequently, individual prime factors are large, and the modulus $m$ is usually even larger. Thus, the general modulus case is not as commonly used as the prime modulus case.

[^lambda-density]: According to the [conclusions regarding the number of primitive roots](./primitive-root.md#number-of-primitive-roots), the number of $\lambda$-primitive roots is precisely $\varphi(\lambda(m))$, where $\varphi(\cdot)$ and $\lambda(\cdot)$ are Euler's totient function and Carmichael's function, respectively. Since for almost all integers $m$, we have $\lambda(m)/m = \exp(-(1+o(1))\log\log m\log\log\log m)$, and there exists $C > 0$ such that for integers $m > 2$, $\varphi(m)/m \ge C / \log\log m$, it follows that for almost all integers $m$, $\varphi(\lambda(m))/m = \exp(-(1+o(1))\log\log m\log\log\log m)$. Here, the $o(1)$ term
