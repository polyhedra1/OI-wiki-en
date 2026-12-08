author: Marcythm, Xeonacid, CSPNOIP

## Definition

Based on the idea behind this sieve, it is also known as the "Extended Eratosthenes Sieve".

Because it was invented and first used by [Min\_25](https://web.archive.org/web/20211104125457/http://min-25.hatenablog.com/), it is called the "Min\_25 Sieve".

## Properties

It can solve prefix sum problems for a class of **multiplicative functions** in $O\left(\frac{n^{\frac{3}{4}}}{\log{n}}\right)$ or $\Theta\left(n^{1 - \epsilon}\right)$ time complexity.

Requirements: $f(p)$ is a sum of completely multiplicative functions in $p$ that can be evaluated quickly (for example, a polynomial), and $f(p^{c})$ can be evaluated quickly.

## Notation

-   **Unless otherwise specified, the domain of all variables denoted by $p$ in this section is the set of all prime numbers.**
-   $x / y := \left\lfloor\frac{x}{y}\right\rfloor$
-   $\operatorname{isprime}(n) := [ |\{d : d \mid n\}| = 2 ]$, which is $1$ when $n$ is prime and $0$ otherwise.
-   $p_{k}$: the $k$-th smallest prime among all primes (e.g., $p_{1} = 2, p_{2} = 3$). In particular, let $p_{0} = 1$.
-   $\operatorname{lpf}(n) := [1 < n] \min\{p : p \mid n\} + [1 = n]$, i.e., the smallest prime factor of $n$. In particular, when $n=1$, its value is $1$.
-   $F_{\mathrm{prime}}(n) := \sum_{2 \le p \le n} f(p)$
-   $F_{k}(n) := \sum_{i = 2}^{n} [p_{k} \le \operatorname{lpf}(i)] f(i)$

## Explanation

Observing the definition of $F_{k}(n)$, we can see that the answer is $F_{1}(n) + f(1) = F_{1}(n) + 1$.

Consider how to compute $F_{k}(n)$. By enumerating the smallest prime factor of each $i$ and its exponent, we obtain the recurrence relation:

$$
\begin{aligned}
    F_{k}(n)
    &= \sum_{i = 2}^{n} [p_{k} \le \operatorname{lpf}(i)] f(i) \\
    &= \sum_{\substack{k \le i \\ p_{i}^{2} \le n}} \sum_{\substack{c \ge 1 \\ p_{i}^{c} \le n}} f\left(p_{i}^{c}\right) ([c > 1] + F_{i + 1}\left(n / p_{i}^{c}\right)) + \sum_{\substack{k \le i \\ p_{i} \le n}} f(p_{i}) \\
    &= \sum_{\substack{k \le i \\ p_{i}^{2} \le n}} \sum_{\substack{c \ge 1 \\ p_{i}^{c} \le n}} f\left(p_{i}^{c}\right) ([c > 1] + F_{i + 1}\left(n / p_{i}^{c}\right)) + F_{\mathrm{prime}}(n) - F_{\mathrm{prime}}(p_{k - 1}) \\
    &= \sum_{\substack{k \le i \\ p_{i}^{2} \le n}} \sum_{\substack{c \ge 1 \\ p_{i}^{c + 1} \le n}} \left(f\left(p_{i}^{c}\right) F_{i + 1}\left(n / p_{i}^{c}\right) + f\left(p_{i}^{c + 1}\right)\right) + F_{\mathrm{prime}}(n) - F_{\mathrm{prime}}(p_{k - 1})
\end{aligned}
$$

The last step is based on the fact that for $c$ satisfying $p_{i}^{c} \le n < p_{i}^{c + 1}$, we have $p_{i}^{c + 1} > n \iff n / p_{i}^{c} < p_{i} < p_{i + 1}$, and thus $F_{i + 1}\left(n / p_{i}^{c}\right) = 0$.  
Its base case is $F_{k}(n) = 0 (p_{k} > n)$.

Assuming we have already computed all values of $F_{\mathrm{prime}}(n)$, there are two ways to compute all $F_{k}(n)$:

1.  Compute directly according to the recurrence relation.
2.  Enumerate $p$ in descending order for transitions; since the increment from the transition is non-zero only when $p^{2} \le n$, we can optimize it using suffix sums following the recurrence relation.

Now consider how to compute $F_{\mathrm{prime}}{(n)}$.  
Observing the process of computing $F_{k}(n)$, it is easy to see that $F_{\mathrm{prime}}$ only ever needs to be evaluated at the $O(\sqrt{n})$ points $1, 2, \dots, \left\lfloor\sqrt{n}\right\rfloor, n / \sqrt{n}, \dots, n / 2, n$.  
In general, $f(p)$ is a low-degree polynomial in $p$, which can be expressed as $f(p) = \sum a_{i} p^{c_{i}}$.  
Then for each $p^{c_{i}}$, its contribution to $F_{\mathrm{prime}}(n)$ is $a_{i} \sum_{2 \le p \le n} p^{c_{i}}$.  
Considering the contribution of each $p^{c_{i}}$ separately, the problem reduces to: given $n, s$, and $g(p) = p^{s}$, find $\sum_{p \le m} g(p)$ for all $m = n / i$.

???+ tip "Note"
    $g(p) = p^{s}$ is a completely multiplicative function!

Therefore, let $G_{k}(n) := \sum_{i = 2}^{n} \left[p_{k} < \operatorname{lpf}(i) \lor \operatorname{isprime}(i)\right] g(i)$, which is the sum of $g$ values of the remaining numbers after the $k$-th round of the Sieve of Eratosthenes.  
For a composite number $x \le n$, it must hold that $\operatorname{lpf}(x) \le \sqrt{x} \le \sqrt{n}$. Let $p_{\ell(n)}$ be the largest prime not exceeding $\sqrt{n}$; then $\sum_{2\le p\le n}g(p) = G_{\ell(n)}(n)$, meaning all remaining numbers after $\ell$ rounds of the Sieve of Eratosthenes are prime.
Consider the base case of $G$, which is clearly $G_{0}(n) = \sum_{i = 2}^{n} g(i)$. (Remember? We specifically defined $p_{0} = 1$.)  
For the transition, considering the process of the Sieve of Eratosthenes and analyzing the contribution of each part separately, we have:

1.  For $n < p_{k}^{2}$, the value of $G$ remains unchanged, i.e., $G_{k}(n) = G_{k - 1}(n)$.
2.  For $p_{k}^{2} \le n$, the numbers sieved out must have $p_{k}$ as a prime factor, giving $-g(p_{k}) G_{k - 1}(n / p_{k})$.
3.  In the second part, since $p_{k}^{2} \le n \iff p_{k} \le n / p_{k}$, numbers $i$ satisfying $\operatorname{lpf}(i) < p_{k}$ are subtracted extra times. This part should be added back, giving $g(p_{k}) G_{k - 1}(p_{k - 1})$.

Thus, we have:

$$
G_{k}(n) = G_{k - 1}(n) - \left[p_{k}^{2} \le n\right] g(p_{k}) (G_{k - 1}(n / p_{k}) - G_{k - 1}(p_{k - 1}))
$$

## Complexity Analysis

For computing $F_{k}(n)$, the time complexity of the first method is proven to be $O\left(n^{1 - \epsilon}\right)$ (see Section 2.3 of Zhu Zhenting's National Training Team paper [*"Summation Problems of Some Special Number-Theoretic Functions"*](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2018%E8%AE%BA%E6%96%87%E9%9B%86.pdf));  
For the second method, it is essentially the second part of the Zhouge Sieve, which is also mentioned in Ren Zhizhou's paper [*"Several Methods for Summing Multiplicative Functions"*](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2016%E8%AE%BA%E6%96%87%E9%9B%86.pdf) (Section 6.5.4), and its time complexity is proven to be $O\left(\frac{n^{\frac{3}{4}}}{\log{n}}\right)$.

As for computing $F_{\mathrm{prime}}(n)$, its implementation is in fact identical to the first part of the Zhouge Sieve.  
Considering that for each $m = n / i$, a contribution to the time complexity only occurs when enumerating $p_{k}$ satisfying $p_{k}^{2} \le m$ for transitions, the time complexity can be estimated as:

$$
\begin{aligned}
    T(n)
    &= \sum_{i^{2} \le n} O\left(\pi\left(\sqrt{i}\right)\right) + \sum_{i^{2} \le n} O\left(\pi\left(\sqrt{\frac{n}{i}}\right)\right) \\
    &= \sum_{i^{2} \le n} O\left(\frac{\sqrt{i}}{\ln{\sqrt{i}}}\right) + \sum_{i^{2} \le n} O\left(\frac{\sqrt{\frac{n}{i}}}{\ln{\sqrt{\frac{n}{i}}}}\right) \\
    &= O\left(\int_{1}^{\sqrt{n}} \frac{\sqrt{\frac{n}{x}}}{\log{\sqrt{\frac{n}{x}}}} \mathrm{d} x\right) \\
    &= O\left(\frac{n^{\frac{3}{4}}}{\log{n}}\right)
\end{aligned}
$$

Regarding space complexity, we can observe that both $F_{k}$ and $F_{\mathrm{prime}}$ are only evaluated at the $O(\sqrt{n})$ valid points of the form $n / i$. Storing only these valid values optimizes the space complexity to $O(\sqrt{n})$.

First, we can obtain all valid values through a single pass of number-theoretic blocking (floor division grouping) and store them in an array $\text{lis}$ of size $O(\sqrt{n})$. For a valid value $v$, let $\text{id}(v)$ denote the index of $v$ in $\text{lis}$; clearly, for all valid values $v$, $\text{id}(v) \le \sqrt{n}$.

Then we handle valid values $\le \sqrt{n}$ and $> \sqrt{n}$ separately: for a valid value $v \le \sqrt{n}$, we use an array $\text{le}$ to record its $\text{id}(v)$, i.e., $\text{le}_v = \text{id}(v)$; for a valid value $v > \sqrt{n}$, we use an array $\text{ge}$ to record $\text{id}(v)$—since $v$ is too large, we record $\text{id}(v)$ via $v' = n / v < \sqrt{n}$, i.e., $\text{ge}_{v'} = \text{id}(v)$.

In this way, we can use two arrays of size $O(\sqrt{n})$ to store the $\text{id}$ of all valid values and query them in $O(1)$ time. When computing $F_{k}$ or $F_{\mathrm{prime}}$, using the $\text{id}$ of each valid value instead of the value itself as the index reduces the space complexity to $O(\sqrt{n})$.

## Algorithm

For computing $F_{k}(n)$, in practice we usually choose the first method due to its lower implementation difficulty, and it often outperforms the second method when the input size is relatively small;

For computing $F_{\mathrm{prime}}(n)$, we can directly implement it according to the recurrence relation.

For $p_{k}^{2} \le n$, we can use a linear sieve to precompute $s_{k} := F_{\mathrm{prime}}(p_{k})$ to replace $F_{\mathrm{prime}}(p_{k - 1})$ in the recurrence relation of $F_{k}$.  
Correspondingly, $G_{k - 1}(p_{k - 1}) = \sum_{i = 1}^{k - 1} g(p_{i})$ in the recurrence relation of $G$ can also be precomputed in this way.

When using the Extended Eratosthenes Sieve to find the prefix sum of a **multiplicative function** $f$, the following points should be clarified:

-   How to quickly (usually in linear time complexity) sieve the first $\sqrt{n}$ values of $f$;
-   The polynomial representation of $f(p)$;
-   How to quickly evaluate $f(p^{c})$.

After clarifying these points, simply implement the following steps in order:

1.  Sieve the primes in $[1, \sqrt{n}]$ and the first $\sqrt{n}$ values of $f$;
2.  For each term in the polynomial representation of $f(p)$, sieve the corresponding $G$, and combine them to obtain all $O(\sqrt{n})$ useful values of $F_{\mathrm{prime}}$;
3.  Implement the recursion according to the recurrence relation of $F_{k}$ to find $F_{1}(n)$.

## Example Problems

???+ example "[Luogu P4213 [Template] Du's Sieve](https://www.luogu.com.cn/problem/P4213)"
    Find $\displaystyle \sum_{i = 1}^{n} \varphi(i)$ and $\displaystyle \sum_{i = 1}^{n} \mu(i)$.
    
    ??? note "Solution"
        To find the prefix sum of $\varphi(i)$, first note that $f(p) = p - 1$. For the linear term $(p)$ of $f(p)$, we have $g(p) = p, G_{0}(n) = \sum_{i = 2}^{n} g(i) = \frac{(n + 2) (n - 1)}{2}$; for the constant term $(-1)$ of $f(p)$, we have $g(p) = -1, G_{0}(n) = \sum_{i = 2}^{n} g(i) = -n + 1$. Sieving twice and summing the results yields all $O(\sqrt{n})$ required values of $F_{\mathrm{prime}}$.
        
        To find the prefix sum of $\mu(i)$, note that $f(p) = -1$. Thus $g(p) = -1, G_{0}(n) = \sum_{i = 2}^{n} g(i) = -n + 1$. Sieving directly yields all $O(\sqrt{n})$ required values of $F_{\mathrm{prime}}$.

???+ example "[LOJ 6053 Simple Function](https://loj.ac/p/6053)"
    Given $f(n)$:
    
    $$
    f(n) = \begin{cases}
        1 & n = 1 \\
        p \operatorname{xor} c & n = p^{c} \\
        f(a)f(b) & n = ab \land a \perp b
    \end{cases}
    $$
    
    Find $\displaystyle \sum_{i = 1}^{n} f(i)$.
    
    ??? note "Solution"
        It is easy to see that $f(p) = p - 1 + 2[p = 2]$. We can sieve it in the same way as $\varphi$, with a special case check for $2$.
    
    ??? note "Reference Code"
        ```cpp
        /* [LOJ #6053] Simple Function */
        #include <cmath>
        #include <iostream>
        
        constexpr int MAXS = 200000;  // 2sqrt(n)
        constexpr int mod = 1000000007;
        
        template <typename x_t, typename y_t>
        void inc(x_t &x, const y_t &y) {
          x += y;
          (mod <= x) && (x -= mod);
        }
        
        template <typename x_t, typename y_t>
        void dec(x_t &x, const y_t &y) {
          x -= y;
          (x < 0) && (x += mod);
        }
        
        template <typename x_t, typename y_t>
        int sum(const x_t &x, const y_t &y) {
          return x + y < mod ? x + y : (x + y - mod);
        }
        
        template <typename x_t, typename y_t>
        int sub(const x_t &x, const y_t &y) {
          return x < y ? x - y + mod : (x - y);
        }
        
        template <typename _Tp>
        int div2(const _Tp &x) {
          return ((x & 1) ? x + mod : x) >> 1;
        }
        
        // Prevent negative numbers and apply modulo
        template <typename _Tp>
        long long sqrll(const _Tp &x) {  // Square function
          return (long long)x * x;
        }
        
        int pri[MAXS / 7], lpf[MAXS + 1], spri[MAXS + 1], pcnt;
        
        void sieve(const int &n) {
          for (int i = 2; i <= n; ++i) {
            if (lpf[i] == 0) {  // Record primes
              lpf[i] = ++pcnt;
              pri[lpf[i]] = i;
              spri[pcnt] = sum(spri[pcnt - 1], i);  // Prefix sum
            }
            for (int j = 1, v; j <= lpf[i] && (v = i * pri[j]) <= n; ++j) lpf[v] = j;
          }
        }
        
        long long global_n;
        int lim;
        int le[MAXS + 1],  // x <= \sqrt{n}
            ge[MAXS + 1];  // x > \sqrt{n}
        #define idx(v) (v <= lim ? le[v] : ge[global_n / v])
        
        int G[MAXS + 1][2], Fprime[MAXS + 1];
        long long lis[MAXS + 1];
        int cnt;
        
        void init(const long long &n) {
          for (long long i = 1, j, v; i <= n; i = n / j + 1) {
            j = n / i;
            v = j % mod;
            lis[++cnt] = j;
            (j <= lim ? le[j] : ge[global_n / j]) = cnt;
            G[cnt][0] = sub(v, 1ll);
            G[cnt][1] = div2((long long)(v + 2ll) * (v - 1ll) % mod);
          }
        }
        
        void calcFprime() {
          for (int k = 1; k <= pcnt; ++k) {
            const int p = pri[k];
            const long long sqrp = sqrll(p);
            for (int i = 1; lis[i] >= sqrp; ++i) {
              const long long v = lis[i] / p;
              const int id = idx(v);
              dec(G[i][0], sub(G[id][0], k - 1));
              dec(G[i][1], (long long)p * sub(G[id][1], spri[k - 1]) % mod);
            }
          }
          /* F_prime = G_1 - G_0 */
          for (int i = 1; i <= cnt; ++i) Fprime[i] = sub(G[i][1], G[i][0]);
        }
        
        int f_p(const int &p, const int &c) {
          /* f(p^{c}) = p xor c */
          return p ^ c;
        }
        
        int F(const int &k, const long long &n) {
          if (n < pri[k] || n <= 1) return 0;
          const int id = idx(n);
          long long ans = Fprime[id] - (spri[k - 1] - (k - 1));
          if (k == 1) ans += 2;
          for (int i = k; i <= pcnt && sqrll(pri[i]) <= n; ++i) {
            long long pw = pri[i], pw2 = sqrll(pw);
            for (int c = 1; pw2 <= n; ++c, pw = pw2, pw2 *= pri[i])
              ans +=
                  ((long long)f_p(pri[i], c) * F(i + 1, n / pw) + f_p(pri[i], c + 1)) %
                  mod;
          }
          return ans % mod;
        }
        
        using std::cin;
        using std::cout;
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> global_n;
          lim = sqrt(global_n);  // Upper bound
        
          sieve(lim + 1000);  // Preprocessing
          init(global_n);
          calcFprime();
          cout << (F(1, global_n) + 1ll + mod) % mod << '\n';
        
          return 0;
        }
        ```
