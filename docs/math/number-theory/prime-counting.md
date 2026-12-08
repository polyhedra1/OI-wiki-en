author: Peanut-Tang, Early0v0, Vxlimo, GHLinZhengyu, 1196131597, c-forrest

This article introduces sublinear algorithms for the prime-counting problem. The prime-counting problem asks for the number of primes not exceeding $n$, denoted as $\pi(n)$. For $n \sim 10^8$, it can be computed within $\tilde O(n)$ time using [Sieving Algorithms](./sieve.md). However, when $n \sim 10^{10}$ or even larger, enumeration-based algorithms like sieves become inapplicable. To address this scenario, this article introduces a series of relatively easy-to-implement algorithms, with time complexities mostly between $\tilde O(n^{2/3})$ and $\tilde O(n^{3/4})$.

The prime-counting problem is a special case of the prefix sum of prime powers. The Lucy algorithm introduced in this article can be directly generalized to compute the prefix sums of prime powers, and this generalization forms a part of multiplicative function summation algorithms such as [Min\_25 Sieve](./min-25.md).

???+ tip "Tip"
    This article presents several prime-counting algorithms. To maintain readability, heavy constant-factor optimizations have been omitted. These algorithms vary in time/space performance and implementation difficulty, so readers can choose the appropriate algorithm according to their needs. For data in the range $10^{11} \sim 10^{13}$, the algorithm in the [Lehmer's Truncation Rule](#lehmers-truncation-rule) section is often sufficiently efficient and simple to implement, while the [Optimized Lucy Algorithm](#further-optimizations) is slightly more complex to implement but exhibits exceptional time and space performance. For smaller data ranges, the [Original Lucy Algorithm](#lucys-algorithm) is the simplest to implement and has broader applications in multiplicative function summation.

## Basic Concepts and Notation

This article uses the following notation:

-   $\mathbf P$ is the set of (positive) primes, and $p_a$ is the $a$-th smallest prime (1-indexed). For convenience, let $p_0 = 1$. In this article, the letters $p$ and $q$ always denote primes.
-   $\operatorname{lpf}(n)$ denotes the smallest prime factor of $n$. Additionally, let $\operatorname{lpf}(1) = +\infty$.
-   $D(x) = \{\lfloor x/i\rfloor : i = 1,2,\dots,\lfloor x\rfloor\}$. Its properties are detailed in the [Properties of Number Theory Division](./sqrt-decomposition.md#properties) section.
-   $\pi(x)$ is the number of primes not exceeding $x$.
-   $\varphi(x,a)=\#\{n \in\mathbf N_+ : n \le x,~ (p\mid n \implies p > p_a)\}$ is the number of positive integers not exceeding $x$ all of whose prime factors are greater than $p_a$.
-   $P_k(x,a)=\#\{n\in\mathbf N_+ : n \le x,~ n = q_1q_2\cdots q_k,~ \forall i(q_i > p_a)\}$ is the number of positive integers not exceeding $x$ whose number of prime factors (counted with multiplicity) is exactly $k$, and all of whose prime factors are greater than $p_a$.
-   $S(x,a)$ is the number of integers greater than $1$ and not exceeding $x$ that remain after sieving with the first $a$ primes in the Eratosthenes sieve.

These functions satisfy the following simple properties:

-   $\varphi(x,0) = \lfloor x\rfloor$.
-   $S(x,a) = \varphi(x,a) + \min\{\pi(x),a\} - 1$.
-   $\varphi(x,a) = \sum_{k=0}^{\infty} P_k(x,a)$.
-   $P_0(x,a) = 1$.
-   $P_1(x,a) = \pi(x) - \min\{\pi(x),a\}$.
-   For $x < p_{a+1}^k$, $P_k(x,a) = 0$.

All of these properties can be easily derived from their definitions.

## Meissel–Lehmer Algorithm

Substituting the expressions for $P_0$ and $P_1$ into the expansion of $\varphi$, and simplifying slightly, we get

$$
\pi(x) = \varphi(x,a) + a - 1 - P_2(x,a) - P_3(x,a) - \cdots.
$$

This means that $\pi(x)$ can be obtained by computing the value of $\varphi(x,a)$, with the error given by a series of $P_k$ terms. As the value of $a$ increases, the number of error terms decreases. In particular, for $a = \pi(\sqrt{x})$, we have $P_2(x,a)=P_3(x,a)=\cdots=0$, which means

$$
\pi(x) = \varphi(x,\pi(\sqrt{x})) + \pi(\sqrt{x}) - 1.
$$

For $\pi(x^{1/3}) \le a < \pi(\sqrt{x})$, the term $P_2(x,a)$ is non-zero, but subsequent terms are still zero, i.e.,

$$
\pi(x) = \varphi(x,a) + a - 1 - P_2(x,a).
$$

Similarly, for $\pi(x^{1/4}) \le a < \pi(x^{1/3})$, both $P_2(x,a)$ and $P_3(x,a)$ are non-zero, and so on. In short, using these relations, the computation of $\pi(x)$ can be transformed into the computation of $\varphi(x,a)$ and the $P_k(x,a)$ terms. Any algorithm relying on these transformation relations can be called a Meissel–Lehmer algorithm.

For $\varphi(x,a)$, we have the following recurrence relation:

$$
\varphi(x,a) = \varphi(x,a - 1) - \varphi\left(\dfrac{x}{p_a},a-1\right).
$$

Naturally, the boundary condition is given by $\varphi(x,0) = \lfloor x\rfloor$.

???+ example "Example"
    Taking $x=30, a=2$ as an example ($p_a=3$), one step of the recursion is illustrated in the figure below:
    
    ![](images/phi-recurrence.svg)
    
    In the figure, the green cells represent all integers whose prime factors are greater than $p_a=3$ ($1$ has no prime factors and is also counted), while the green and orange cells combined represent all integers whose prime factors are greater than $2$. The number of the former is $\varphi(x,a)=\varphi(30,2)=10$, and the number of the latter is $\varphi(x,a-1)=\varphi(30,1)=15$.
    
    The difference between the two is precisely the orange portion: numbers divisible by $3$ and containing no prime factors smaller than $3$. Thus, the orange numbers all have the form $n=3k$. Since each prime factor of $k$ is also a prime factor of $n$, $k$ likewise contains no prime factors smaller than $3$, meaning $k$ itself also falls into either the green or orange categories; furthermore, from $3k\le 30$ we get $k\le\lfloor x/p_a\rfloor=10$. Conversely, the prime factors of $n=3k$ are simply $3$ and the prime factors of $k$, so as long as $k\le 10$ and $k$ contains no prime factors smaller than $3$, $n$ falls into the orange portion. The two sets are therefore in a one-to-one correspondence.
    
    The table is purposely arranged into $30/3=10$ columns, so the first row is precisely $1,\dots,10$. Such $k$ are precisely the green and orange cells inside the dashed box, totaling $\varphi(x/p_a,a-1)=\varphi(30/3,1)=5$ cells; the label $3\times k$ at the top right of each orange cell indicates the $k$ it corresponds to. Therefore,
    
    $$
    \varphi(x,a) = \varphi(x,a-1) - \varphi\left(\left\lfloor\dfrac{x}{p_a}\right\rfloor,a-1\right).
    $$
    
    That is, $\varphi(30,2)=\varphi(30,1)-\varphi(30/3,1)=15-5=10$.

Using this relation for recursive computation yields a binary tree. Fully expanding it gives

$$
\varphi(x,a) = \sum_{n\mid p_1p_2\cdots p_a} \mu(n)\left\lfloor\dfrac{x}{n}\right\rfloor.
$$

Thus, the number of leaf nodes in this binary tree equals the number of square-free $p_a$-smooth numbers not exceeding $x$ (i.e., integers containing no prime factors greater than $p_a$), which is $\Theta(x)$[^smooth]. This means that direct recursive computation still has a complexity of $\Omega(x)$. To compute it efficiently, this binary tree must be appropriately pruned. The main difference among various Meissel–Lehmer algorithms lies in the pruning method, referred to in the literature as **truncation rules**. Next, this section will focus on introducing several simple truncation rules.

Finally, we handle $P_k(x,a)$. Taking $P_2(x,a)$ as an example, we have

$$
\begin{aligned}
P_2(x,a) &= \sum_{i,j:~p_a < p_i\le p_j\le x/p_i} 1 = \sum_{i = a+1}^{\pi(\sqrt{x})}\sum_{j=i}^{\pi(x/p_i)} 1 \\
&= \sum_{i = a+1}^{\pi(\sqrt{x})}\left(\pi\left(\dfrac{x}{p_i}\right) - i + 1\right)\\
&= \sum_{i = a+1}^{\pi(\sqrt{x})}\pi\left(\dfrac{x}{p_i}\right)-\dfrac{1}{2}\left(\pi(\sqrt{x})+a-1\right)\left(\pi(\sqrt{x}) - a\right).
\end{aligned}
$$

This means the computation of $P_2(x,a)$ can be transformed into several computations of $\pi(x/p)$. For $k>2$, similar summation formulas exist, but the number of summation layers increases, making them gradually impractical. Most common algorithms choose $a\ge\pi(x^{1/3})$ to avoid computing more $P_k$ terms. In actual computation, it is typical to precompute the values of $\pi(x/p)$ for this part using a sieve.

Mathematicians considered the problem of computing $\pi(x)$ directly without enumeration long ago. Legendre gave the above expression for $a=\pi(\sqrt{x})$, but fully expanding $\varphi(x,a)$ produces too many terms to be practical for computation. In 1870, Meissel proposed that the computation could be done at $a=\pi(x^{1/3})$, reducing the number of terms in the expansion of $\varphi(x,a)$ while keeping the error easy to calculate. In 1959, Lehmer further refined and simplified the process. In 1985, Lagarias, Miller, and Odlyzko proposed a truncation rule that improved this approach to sublinear complexity for the first time, achieving a time complexity of $\tilde O(x^{2/3})$ and a space complexity of $\tilde O(x^{1/3})$. Subsequently, Deléglise and Rivat (1996), Gourdon (2001), and Staple (2015) made further optimizations along this direction, further reducing the power of $\log x$ in the complexity. It should be noted that to maintain good space complexity for handling scales like $x \sim 10^{26}$, these algorithms are usually quite complex. This section will greatly simplify the details and introduce only a few simple optimization ideas. This sacrifices some time and space performance, but makes the code easier to implement. Readers interested in the original treatments can refer to the literature at the end of the article for self-study.

Additionally, besides enumeration methods and the combinatorial methods introduced in this article, $\pi(x)$ can also be computed using analytic methods, achieving a time complexity of $\tilde O(\sqrt{x})$. However, they are not applicable to competitive programming and are not covered in this article.

### Lehmer's Truncation Rule

Lehmer (1959) proposed a truncation rule. For the following two cases, $\varphi(u,b)$ is no longer expanded:

1.  When $u < p_b$;
2.  When $b = c$, where $c$ is a pre-selected small positive integer.

For the first case, according to the previous discussion, we must have $\varphi(u,b)=1$, so no computation is needed. For the second case, we need to additionally compute the value of $\varphi(u,c)$. By definition, we have

$$
\varphi(u,c) = \sum_{n=1}^{u} \prod_{b=1}^{c} [p_b \nmid n].
$$

Since the divisibility relation by $p_b$ has a period of $p_b$, the summation term $\prod_{b=1}^{c} [p_b \nmid n]$ has a period of $p_c\# = \prod_{b=1}^{c}p_b$. Using this periodicity, we have

$$
\varphi(u,c) = \left\lfloor\dfrac{u}{p_c\#}\right\rfloor \varphi(p_c\#, c) + \varphi(u \bmod p_c\#, c).
$$

Therefore, as long as we precompute all values of $\varphi(n,c)$ for $n=0,1,2,\dots,p_c\#$ using the recurrence relation, we can quickly query the value of $\varphi(u,c)$ in the second case.

It should be noted that although these two truncation rules do improve computational efficiency, the asymptotic complexity of the algorithm is not significantly improved. Lagarias, Miller, and Odlyzko (1985) proved that in Lehmer's algorithm, the number of leaf nodes in the recursion tree is $\Omega\left(\dfrac{x}{\log^4 x}\right)$, so the time complexity remains $\tilde\Theta(x)$.

Of course, the first truncation rule proposed by Lehmer can be appropriately modified:

$$
\varphi(u,b) = \begin{cases}
1,  & u \le p_b,\\
\pi(u) - b + 1, & p_b < u \le p_b^2,\\
\pi(u) -\dfrac{1}{2}\left(\pi(\sqrt{u})+b-2\right)\left(\pi(\sqrt{u}) - b+1\right) + \sum\limits_{i = b+1}^{\pi(\sqrt{u})}\pi\left(\dfrac{u}{p_i}\right), & p_b^2 < u \le p_b^3.
\end{cases}
$$

The latter two cases utilize the relations derived previously. This modification further reduces the size of the recursion tree, but introduces more $\pi(u/p)$ terms that need to be computed. Since $u/p$ can reach up to $x/p_{c+1}$, to reduce ineffective pruning, we can set an upper bound $V$ on $u$ that triggers this rule, precomputing $\pi(u)$ for $[1,V]$; when $u > V$, normal recursion is still used.

The implementation of the modified Lehmer's truncation rule is given below:

??? example "Reference Implementation"
    ```cpp
    // Modified from sgtlaugh's codes:
    //   https://github.com/sgtlaugh/algovault/blob/master/code_library/fast_prime_counting.cpp
    // Submission:
    // * https://judge.yosupo.jp/submission/396797 (1e11)
    // * https://www.luogu.com.cn/record/295291689 (1e13)
    constexpr int V = 20000010;  // tuned for 1e12; at least sqrt{n} + 1.

    constexpr int C = 7;
    constexpr int N = 50;                            // N >= C must hold.
    constexpr int Q = 2 * 3 * 5 * 7 * 11 * 13 * 17;  // = p_C#

    std::vector<int> primes;
    std::array<int, V> pi{};
    std::array<std::array<int, Q + 1>, N> dp{};

    // Find the primes and pi below V.
    void sieve() {
      std::vector<bool> vis(V);
      for (int x = 2; x < V; ++x) {
        if (!vis[x]) primes.push_back(x);
        for (int p : primes) {
          if (x * p >= V) break;
          vis[x * p] = true;
          if (x % p == 0) break;
        }
      }
      for (int x = 2; x < V; ++x) {
        pi[x] = pi[x - 1] + !vis[x];
      }
    }

    // Initialization step.
    // First sieve, then obtain the value of phi(u, C) for u <= p_C#.
    void init() {
      sieve();
      for (int u = 1; u <= Q; ++u) dp[0][u] = u;
      for (int b = 1; b < N; ++b) {
        for (int u = 1; u <= Q; ++u) {
          dp[b][u] = dp[b - 1][u] - dp[b - 1][u / primes[b - 1]];
        }
      }
    }

    // Recursively find phi with Lehmer's truncation rule.
    long long phi(long long u, int b) {
      if (u <= Q && b < N) return dp[b][u];
      if (b == C) return dp[b][u % Q] + (u / Q) * dp[b][Q];
      long long p = primes[b - 1];
      if (u < V && p * p >= u) return pi[u] - b + 1;
      if (p * p * p < u || u >= V) return phi(u, b - 1) - phi(u / p, b - 1);
      int lim = pi[(int)std::sqrt(u + 0.25l)];
      long long res = pi[u] - (lim + b - 2) * (lim - b + 1) / 2;
      for (int i = b; i < lim; ++i) {
        res += pi[u / primes[i]];
      }
      return res;
    }

    // Meissel-Lehmer with a = pi(n^{1/3}) and Lehmer's truncation rule.
    long long lehmer_pi(long long n) {
      if (n < V) return pi[n];
      int sqr = std::sqrt(n + 0.25l);
      int a = std::cbrt(n + 0.25l);
      long long res = phi(n, pi[a]) + pi[a] - 1;
      for (int i = pi[a]; i < pi[sqr]; ++i) {
        res -= lehmer_pi(n / primes[i]) - i;
      }
      return res;
    }
    ```

Although the theoretical complexity of this implementation is difficult to prove [^sgtlaugh], its advantages are that the constant factor is very small, the implementation is simple, and the actual runtime efficiency is high. The values of constants such as $c, V, N$ in the code can be adjusted according to actual requirements.

### LMO Truncation Rule

Lagarias, Miller, and Odlyzko (1985) proposed another truncation rule. Choose $y$ such that $x^{1/3} \le y \le x^{2/5}$, and let $a=\pi(y)$. Then, for the following two cases, $\varphi(x/n,b)$ is no longer expanded:

1.  When $b=c$ and $n\le y$, where $c$ is a pre-selected small natural number;
2.  When $n > y$.

LMO referred to the first case as ordinary leaf nodes and the second case as special leaf nodes.

The advantage of this truncation rule is that it is easy to count the number of leaf nodes. Notice that different leaf nodes must have different $n$. Ordinary leaf nodes always satisfy $n \le y$, so their number is $O(y)$. Special leaf nodes always satisfy $n > y$ and $\dfrac{n}{\operatorname{lpf}(n)} \le y$. Thus, special leaf nodes can be divided into two categories: $\operatorname{lpf}(n) < \sqrt{y}$ and $\operatorname{lpf}(n) \ge \sqrt{y}$. In the first category, we must have $\operatorname{lpf}(n) < \sqrt{y}$, so the number of possible $\operatorname{lpf}(n)$ values does not exceed $\pi(\sqrt{y})$, while $\dfrac{n}{\operatorname{lpf}(n)} \le y$ has at most $y$ choices, so the possible number of $n$—that is, the total number of such nodes—also does not exceed $y\pi(\sqrt{y})$. In the second category, we must have $n=pq$ with $\sqrt{y} \le p < q \le y$, hence the number of such nodes is at most $\frac{1}{2}\pi(y)^2$. Combining both cases, the total number of special leaf nodes is $O\left(\dfrac{y^2}{\log^2x}\right)$.

For ordinary leaf nodes, the preprocessing method consistent with the previous description can be used. For special leaf nodes, to compute the value of $\varphi(x/n,b)$, by definition it can be understood as "the number of positive integers not exceeding $x/n$ whose smallest prime factor is strictly greater than $p_b$." (Note that it was previously set that $\operatorname{lpf}(1) = +\infty$.) After this transformation, all queries at special leaf nodes can be processed offline: precompute the values of $\operatorname{lpf}$ for integers in $[1,x/y]$ and sort them, then use a Fenwick tree to update and query. Considering the sorted offline queries and Fenwick tree operations, the time complexity of doing this is

$$
O\left(\dfrac{y^2}{\log^2x}\log \dfrac{y^2}{\log^2x} + \left(\dfrac{x}{y} + \dfrac{y^2}{\log^2x}\right)\log\pi\left(\dfrac{x}{y}\right)\right) = O\left(\dfrac{x}{y}\log x + \dfrac{y^2}{\log x}\right).
$$

Except for the computation of $\varphi(x,a)$ which is special, the computation of the remaining parts is similar to the previous section. We only need to precompute the values of $\pi(u)$ in $[1,x/y]$, and then use the previous relation to compute $P_2(x,a)$; for the case where $c > 0$, we also need to precompute the values of $\varphi(u,c)$. Note that to satisfy the needs of offline queries, during the recursive search for leaf nodes, we also need to record the sign preceding each leaf node, i.e., the value of $\mu(n)$, which is used to aggregate contributions. Thus, we obtain the complete algorithm.

Both the time and space complexity of this algorithm are $\tilde O(x^{2/3})$. If we choose $c = 0$, then the complexity of the other parts can be neglected, and the total complexity of this algorithm reaches a minimum of $O(x^{2/3}\log^{1/3}x)$ at $y = x^{1/3}\log^{2/3}x$. At this point, the space complexity of the algorithm is $O(x^{2/3}\log^{-2/3}x)$. If $c$ is chosen as a small positive integer, we need to balance the time and space costs of preprocessing with the constant-factor improvements in subsequent queries, but the overall complexity will not change.

A reference implementation of this algorithm when $c=0$ is given below:

??? example "Reference Implementation"
    ```cpp
    // Modified from Maksim1744's codes:
    //   https://codeforces.com/blog/entry/91632
    // Submission:
    // * https://judge.yosupo.jp/submission/396868 (1e11)
    // * https://www.luogu.com.cn/record/295345663 (1e13, MLE)
    // Submission: (lpf with segmented sieve)
    // * https://judge.yosupo.jp/submission/396984 (1e11)
    // * https://www.luogu.com.cn/record/295487031 (1e13)
    // Binary-indexed tree.
    struct BIT {
      int n;
      std::vector<int> su;

      BIT(int _n) : n(_n), su(_n + 1) {}

      void add(int x) {
        for (; x <= n; x += (x & (-x))) ++su[x];
      }

      int get(int x) {
        int res = 0;
        for (; x; x &= x - 1) res += su[x];
        return res;
      }
    };

    // Meissel-Lehmer with LMO's truncation rule and offline queries.
    long long lmo_pi(long long n) {
      long long y = std::pow(n, 0.36l);  // tuned for n = 1e12 or 1e13.
      long long s = n / y;
      if (n < 100) s = n;
      // Linear sieve.
      // lpf records the prime rank (0-indexed).
      std::vector<int> primes, lpf(s + 1, -1);
      for (int x = 2; x <= s; ++x) {
        if (lpf[x] == -1) {
          lpf[x] = primes.size();
          primes.push_back(x);
        }
        for (int i = 0; i < (int)primes.size(); ++i) {
          int p = primes[i];
          if (x * p > s) break;
          lpf[x * p] = i;
          if (x % p == 0) break;
        }
      }
      if (n < 100) return primes.size();
      // pi(y).
      int pi_y = std::upper_bound(primes.begin(), primes.end(), y) - primes.begin();
      long long res = pi_y;
      // P2(n,pi(y)) with two pointers.
      int ptr = primes.size() - 1;
      for (int i = pi_y; i < (int)primes.size(); ++i) {
        while (ptr >= i && (long long)primes[i] * primes[ptr] > n) --ptr;
        if (ptr < i) break;
        res -= ptr - i + 1;
      }
      // phi(n,pi(y)).
      std::vector<std::tuple<long long, int, signed char>> queries;
      auto phi = [&](auto&& phi, long long u, int b, signed char sign = 1) -> void {
        if (!u) return;
        if (!b) return (void)(res += u * sign);
        if (u <= s) return (void)queries.emplace_back(u, b, sign);
        phi(phi, u, b - 1, sign);
        phi(phi, u / primes[b - 1], b - 1, -sign);
      };
      phi(phi, n, pi_y);
      std::sort(queries.begin(), queries.end());
      int sz = primes.size(), idx = 2;
      BIT bit(sz);
      for (const auto& query : queries) {
        long long u;
        int b;
        signed char sign;
        std::tie(u, b, sign) = query;
        while (idx <= u) bit.add(sz - lpf[idx++]);
        res += sign * (bit.get(sz - b) + 1);
      }
      queries.clear();
      return res - 1;
    }
    ```

This offline approach has a high space complexity and is difficult to handle problems at the scale of $10^{13}$. The bottleneck is that preprocessing requires storing the $\operatorname{lpf}$ information in $[1,x/y]$. In fact, this information is only used for subsequent offline queries and only requires sequential single-pass access, so it can completely be computed during queries using [Segmented Sieve](./sieve.md#block-screening-segmented-sieve).

In fact, the original paper provided an implementation method entirely based on the segmented sieve. By completing the computations of $P_2(x,a)$ and $\varphi(x,a)$ within the segmented sieve, an algorithm with a time complexity of $\tilde O(x^{2/3})$ and a space complexity of $\tilde O(x^{1/3})$ is obtained. This requires enumerating all leaf nodes directly in some way and transforming the offline algorithm into an online algorithm. Next, a simple implementation method is introduced.

The core of the implementation is the segmented sieve: after precomputing the primes in $[1,y]$, divide $[1,x/y]$ into several blocks of length $y$, and apply the sieve to each block separately. When processing each block, we need to record the values of $\pi(u)$ and $\varphi(u,b)$ for elements within that block. Since these values are counts, they are easy to maintain during the blocking process. Next, we need to find which queries fall into the processing range of the current block. In the algorithm described earlier in this section, let $y=\tilde O(x^{1/3})$ and $c=0$. At this point, the number of primes $\pi(x)$ has the following expression:

$$
\begin{aligned}
\pi(x) &= \dfrac{1}{2}\left(\pi(\sqrt{x})+a-2\right)\left(\pi(\sqrt{x}) - a + 1\right) - \sum_{y < p\le\sqrt{x}}\pi\left(\dfrac{x}{p}\right) \\
&\quad +\sum_{n\le y}\mu(n)\varphi\left(\dfrac{x}{n},0\right) + \sum_{n > y,~{n}/{\operatorname{lpf}(n)}\le y,~\operatorname{lpf}(n)\le y}\mu(n)\varphi\left(\dfrac{x}{n},\pi(\operatorname{lpf}(n))-1\right).
\end{aligned}
$$

The first term only requires the value of $\pi(\sqrt{x})$, which can be computed when processing the block containing that element. The second term requires enumerating primes $p$ such that $x/p$ lies within the currently processed block; after solving for the interval in which $p$ resides, the corresponding prime sequence can be obtained via the segmented sieve. Since the interval containing $p$ does not include elements greater than $\sqrt{x}$, this inner segmented sieve only needs to use primes within $[1,x^{1/4}]$. The third term only requires enumerating elements in $[1,y]$. The fourth term requires enumerating primes in $[1,y]$ as $\operatorname{lpf}(n)$, thereby determining the range of values for $\dfrac{n}{\operatorname{lpf}(n)}$, and then enumerating elements within that range whose prime factors are no less than $\operatorname{lpf}(n)$ [^lmo-segsieve], so that the values of this part of the leaf nodes can be computed. When calculating the contribution of the current block, a Fenwick tree can be used to maintain it. In this way, while keeping the space complexity at $\tilde O(x^{1/3})$, the time complexity of $\tilde O(x^{2/3})$ can still be achieved. Of course, its implementation is somewhat more cumbersome compared to the offline algorithm.

??? example "Reference Implementation"
    ```cpp
    // An implementation of LMO section 3.
    // Submission:
    // * https://judge.yosupo.jp/submission/397047 (1e11)
    // * https://www.luogu.com.cn/record/295493092 (1e13)
    // Binary-indexed tree.
    struct BIT {
      int n;
      std::vector<int> su;

      void alloc(int _n) {
        n = _n;
        su.assign(_n + 1, 0);
      }

      BIT(int _n = 0) { alloc(_n); }

      void add(int x) {
        for (; x <= n; x += (x & (-x))) ++su[x];
      }

      int get(int x) {
        int res = 0;
        for (; x; x &= x - 1) res += su[x];
        return res;
      }
    };

    // Meissel-Lehmer with LMO's truncation rule and online queries.
    long long lmo_pi(long long n) {
      long long y = std::pow(n, 0.36l);  // tuned for 1e12.
      long long s = n / y;
      long long sqr = std::sqrt(n + 0.25l);
      // Linear sieve for [1,y].
      if (n < 100) y = n;
      // lpf records the prime rank (0-indexed).
      std::vector<int> primes, lpf(y + 1, -1), mu(y + 1);
      mu[1] = 1;
      for (int x = 2; x <= y; ++x) {
        if (lpf[x] == -1) {
          lpf[x] = primes.size();
          primes.push_back(x);
          mu[x] = -1;
        }
        for (int i = 0; i < (int)primes.size(); ++i) {
          int p = primes[i];
          if (x * p > y) break;
          lpf[x * p] = lpf[p];
          mu[x * p] = x % p ? -mu[x] : 0;
          if (x % p == 0) break;
        }
      }
      if (n < 100) return primes.size();
      // The ordinary leaves.
      long long res = 0;
      for (int i = 1; i <= y; ++i) {
        if (mu[i]) res += mu[i] * (n / i);
      }
      // Segmented sieve.
      // Counts from previous blocks. phi[sz] stores the prime counts.
      int sz = primes.size();
      std::vector<int> phi(sz + 1, 0);
      BIT bit;
      auto phi_at = [&](long long v, int i) -> long long {
        return phi[i] + v - bit.get(v);
      };
      for (int id = 0; id * y + 1 <= s; ++id) {
        int ll = id * y + 1;
        int rr = std::min((id + 1) * y, s);
        int len = rr - ll + 1;
        bit.alloc(len);
        std::vector<bool> vis(len);
        for (int i = 0; i < sz; ++i) {
          int p = primes[i];
          // Special leaves.
          int nl = std::max(n / (rr + 1) / p, y / p) + 1;
          int nr = std::min(n / ll / p, y);
          for (int j = nl; j <= nr; ++j) {
            if (mu[j] && lpf[j] > i) {
              res += -mu[j] * phi_at(n / p / j - ll + 1, i);
            }
          }
          // Accumulate this block's info.
          phi[i] = phi_at(len, i);
          // Sieve this block with p.
          for (int x = (ll - 1) / p * p + p; x <= rr; x += p) {
            if (!vis[x - ll]) {
              bit.add(x - ll + 1);
              vis[x - ll] = true;
            }
          }
        }
        // All the remaining in this block are primes.
        // Those prime counts in P2(x,a).
        int nl = std::max(n / (rr + 1) + 1, y + 1);
        int nr = std::min(n / ll, sqr);
        if (nr >= nl) {
          std::vector<bool> vis(nr - nl + 1);
          for (int i = 0; i < sz; ++i) {
            int p = primes[i];
            if ((long long)p * p > nr) break;
            for (int x = (nl - 1) / p * p + p; x <= nr; x += p) {
              vis[x - nl] = true;
            }
          }
          for (int x = nl; x <= nr; ++x) {
            if (!vis[x - nl]) {
              res -= phi_at(n / x - ll + 1, sz);
            }
          }
        }
        // Those constant terms.
        if (ll <= sqr && sqr <= rr) {
          auto pi_sqr = phi_at(sqr - ll + 1, sz);
          res += (pi_sqr + sz - 2) * (pi_sqr - sz + 1) / 2;
        }
        // Accumulate the prime count.
        phi[sz] = id ? phi_at(len, sz) : sz;
      }
      return res;
    }
    ```

The original paper and subsequent papers made more classifications and discussions regarding special leaf nodes, further optimizing the time and space complexity. However, the implementation presented in this section is sufficient to meet competitive programming needs, so more complex optimization ideas for the Meissel–Lehmer algorithm will not be discussed further.

[^sgtlaugh]: sgtlaugh's implementation: [https://github.com/sgtlaugh/competitive-programming/blob/master/number_theory/prime_counting_lehmer.cpp](https://github.com/sgtlaugh/competitive-programming/blob/master/number_theory/prime_counting_lehmer.cpp)
[^lmo-segsieve]: The implementation details can be found in the reference code or related literature, where the enumeration is carried out efficiently using segmented sieve techniques.

## Lucy's Algorithm

Applying the Meissel–Lehmer algorithm, one of the core problems to solve is that the recursion tree of $\varphi(x,a)$ is too large. This is because the termination condition of the recurrence relation for $\varphi(x,a)$ only occurs at $a=0$. Consider replacing $\varphi(x,a)$ with $S(x,a)$. Its advantage is that if $p_a^2 > x$, then when sieving with prime $p_a$ in the Eratosthenes sieve, no composite numbers will be sieved out (since they must have smaller prime factors), meaning $S(x,a)=S(x,a-1)$. This provides the possibility of early termination for the recursion tree. For the case $p_a^2\le x$, we have $a\le\pi(x)$, so $S(x,a) = \varphi(x,a)+a-1$. Furthermore, since $a-1\le\pi(x/p_a)$, we can correspondingly replace all terms in the recurrence relation of $\varphi(x,a)$ with $S(\cdot,\cdot)$, yielding the recurrence relation for $S(x,a)$. Combining both cases, the recurrence relation for $S(x,a)$ can be written as

$$
S(x,a) = S(x,a-1) - [p_a^2 \le x]\left(S\left(\dfrac{x}{p_a},a-1\right)-(a-1)\right).
$$

The boundary condition is $S(x,0)=\lfloor x\rfloor -1$. Finally, using the relation

$$
\pi(x) = S(x,\pi(\sqrt{x})),
$$

we can directly obtain the value of the prime-counting function $\pi(x)$.

???+ example "Example"
    Similarly, for the case $x=30, a=2$, the recurrence relation for $S(x,a)$ is illustrated in the figure below:
    
    ![](images/s-recurrence.svg)
    
    The initial interval of the Eratosthenes sieve is $[2,x] = [2,30]$, so grid $1$ is drawn in white and does not participate in the count. The gray grids are composite numbers already sieved out previously, and the orange grids are composite numbers sieved out in this round using the prime $p_a=3$; among the remaining grids, light purple represents previous primes, dark purple represents the current prime $3$, and green represents integers not yet sieved out (which could be primes or composites, such as $25$). Thus, $S(x,a-1)=S(30,1)=15$ is the sum of the orange, purple, and green grids, and $S(x,a)=S(30,2)=11$ is the sum of the purple and green grids; the difference between the two is precisely those $4$ orange grids.
    
    Similar to the case of $\varphi(x,a)$, these numbers still take the form $3k$, and since $3k\le 30$, $k$ falls within the dashed box $[2,\lfloor x/p_a\rfloor] = [2,10]$ ($k=1$ is not inside, which is precisely why $3$ itself is able to remain and not turn orange). The difference is that $k$ now only iterates over $3,5,7,9$ (marked in the upper right corner of each orange grid): $k$ must be a survivor from the previous round of sieving (otherwise $3k$ would have been sieved out along with $k$ long ago), i.e., $2,3,5,7,9$ within the box, totaling $S(x/p_a,a-1)=S(10,1)=5$ numbers; among these, primes smaller than $p_a$ must be removed—they are precisely the first $a-1$ primes, which here is just $k=2$—because $3\times 2=6$ was already sieved out by $2$. Hence
    
    $$
    S(x,a) = S(x,a-1) - \left(S\left(\left\lfloor\dfrac{x}{p_a}\right\rfloor, a-1\right) - (a-1)\right).
    $$
    
    This is $S(30,2)=S(30,1)-\bigl(S(10,1)-(2-1)\bigr)=15-(5-1)=11$.

This recurrence relation can be easily computed using dynamic programming. Since $S(x,a)=S(\lfloor x\rfloor,a)$, all division expressions in the recurrence relation can be regarded as integer divisions. According to [Properties of Square Root Decomposition](./sqrt-decomposition.md#properties), the values of the first dimension in dynamic programming must lie within the set $D(x)$, of which there are only $\Theta(\sqrt{x})$ kinds. Moreover, due to the special nature of the recurrence relation, the values of $S(\cdot,a)$ can be stored in an array of length $|D(x)|$; for each $a$, iterate over the elements in $D(x)$ from largest to smallest, updating the array using the recurrence relation until the elements are strictly smaller than $p_a^2$. Only $\pi(\sqrt{x})$ updates are needed to obtain the final result.

The space complexity of the algorithm is clearly $O(x^{1/2})$. As for the time complexity, the complexity of the preprocessing part is $O(x^{1/2})$, while the complexity of the dynamic programming part is given by

$$
I = \sum_{a=1}^{\pi(\sqrt{x})}|\{u\in D(x) : u \ge p_a^2\}|
$$

It can be estimated in two parts. For $a\in[1,\pi(x^{1/4})]$, since the summation term will not exceed $|D(x)|$, the sum of this part will not exceed $\pi(x^{1/4})|D(x)|$, which is $O(x^{3/4}\log^{-1}x)$. For $a\in(\pi(x^{1/4}),\pi(\sqrt{x})]$, we have $p_a^2 > \sqrt{x}$; from the structure of the set $D(x)$, the number of these elements is exactly $\lfloor x/p_a^2\rfloor$. Combining this with the Prime Number Theorem $p_a\sim a\log a$, we get

$$
\sum_{a=\pi(x^{1/4})+1}^{\pi(\sqrt{x})}\dfrac{x}{p_a^2} \in O\left(\int_{\pi(x^{1/4})}^{+\infty}\dfrac{x}{a^2\log^2a}da\right) = O\left(\dfrac{x^{3/4}}{\log x}\right).
$$

Adding the two parts together shows that the overall time complexity of the algorithm is $O(x^{3/4}\log^{-1}x)$.

In concrete implementation, the step of preprocessing primes not exceeding $\sqrt{x}$ can be merged into the dynamic programming process. One only needs to enumerate all integers $u$ in the interval $[2,\sqrt{x}]$ from smallest to largest and check the condition $S(u,\pi(u-1)) \neq S(u-1,\pi(u-1))$ to find all primes in the interval; when the condition holds, a dynamic transition needs to be performed. The reason is that when enumerating up to $u$, the algorithm has already transitioned to $S(\cdot,\pi(u-1))$, so $\pi(u) = S(u,\pi(u-1))$ and $\pi(u-1) = S(u-1,\pi(u-1))$, and the aforementioned condition holding necessarily means that $u$ is a prime. In addition, the value of $a-1$ in the dynamic transition equation can also be given by $S(u-1,\pi(u-1))$ without additional maintenance. Thus, we obtain the following implementation:

??? example "Reference Implementation"
    ```cpp
    // Modified from griff's codes:
    //   https://gbroxey.github.io/blog/2023/04/09/lucy-fenwick.html
    // Submission:
    // * https://judge.yosupo.jp/submission/397250 (1e11)
    // * https://www.luogu.com.cn/record/295680182 (1e13, TLE)

    // Lucy's Quotient DP to find pi.
    long long lucy_pi(long long n) {
      int s = std::sqrt(n + 0.25l);
      // D(n) = {floor(n/x): x=1,2,...,n}
      std::vector<long long> d;
      for (long long l = 1, r; l <= n; l = r + 1) {
        r = n / (n / l);
        d.push_back(r);
      }
      int m = d.size();
      auto id = [&](long long x) -> int { return x <= s ? x - 1 : m - n / x; };
      // Quotient DP.
      std::vector<long long> dp(m);
      for (int j = 0; j < m; ++j) dp[j] = d[j] - 1;
      for (int p = 2; p <= s; ++p) {
        if (dp[p - 1] == dp[p - 2]) continue;  // Only primes can survive.
        for (int j = m - 1; d[j] >= (long long)p * p; --j) {
          dp[j] -= dp[id(d[j] / p)] - dp[p - 2];
        }
      }
      return dp.back();
    }
    ```

This algorithm is simple to implement. Although its time complexity is slightly worse, due to its very small constant factor, it performs excellently on smaller data scales. More importantly, since $\pi(x)=S(x,a)$ holds for all $a\ge \pi(\sqrt{x})$, as a byproduct, the algorithm actually obtains the values of $\pi(\cdot)$ at all elements within the set $D(x)$. This property is particularly important in multiplicative function summation problems, and its generalizations and applications will be discussed later.

### Fenwick Tree Optimization

Using a Fenwick Tree, the time complexity of Lucy's algorithm can be easily reduced from $\tilde O(x^{3/4})$ to $\tilde O(x^{2/3})$.

To achieve this, choose a real number $y\in (\sqrt{x},x]$. The current state $S(\cdot,a)$ is maintained in two parts: the part greater than $y$ is computed recursively according to the aforementioned recurrence relation; the part not exceeding $y$ is maintained using the Eratosthenes sieve, updating and querying the current value of $S(\cdot,a)$ via a Fenwick Tree.

The space complexity of the algorithm is clearly $O(y)$. To calculate the time complexity of the algorithm, we need to consider the following three parts: for the Eratosthenes sieve part, every time a composite number is sieved out, the Fenwick Tree needs to be updated once, totaling $O(y)$ composite numbers, with a total time cost of $O(y\log y)$; for $p_a^2 \le y$, the state transition of the corresponding round needs to be performed $O(x/y)$ times, and during each transition, the query operation takes $O(\log y)$, occurring $O(\pi(\sqrt{y}))$ times in total, with a total time cost of

$$
O\left(\pi(\sqrt{y})\dfrac{x}{y}\log y\right) = O\left(\dfrac{x}{\sqrt{y}}\right)
$$

; finally, for $p_a^2 > y$, the state transition of the corresponding round needs to be performed $O(x/p_a^2)$ times, and using the method from the previous subsection, we know that the total time cost is

$$
O\left(\sum_{a=\pi(\sqrt{y})+1}^{\pi(\sqrt{x})}\dfrac{x}{p_a^2}\log y\right) = O\left(\dfrac{x}{\sqrt{y}}\right)
$$

Adding the three parts together and setting $y = x^{2/3}\log^{-2/3}x$, we obtain the overall time complexity $O(x^{2/3}\log^{1/3}x)$. At this time, the space complexity is also $\tilde O(x^{2/3})$.

??? example "Reference Implementation"
    ```cpp
    // Submission:
    // * https://judge.yosupo.jp/submission/397277 (1e11)
    // * https://www.luogu.com.cn/record/295680548 (1e13, TLE)
    // Binary-indexed tree.
    struct BIT {
      int n;
      std::vector<int> su;

      BIT(int _n) : n(_n), su(_n + 1) {}

      void add(int x) {
        for (; x <= n; x += (x & (-x))) ++su[x];
      }

      int get(int x) {
        int res = 0;
        for (; x; x &= x - 1) res += su[x];
        return res;
      }
    };

    // Lucy's Quotient DP to find pi, with BIT optimization.
    long long lucy_pi(long long n) {
      if (n <= 1) return 0;
      int s = std::sqrt(n + 0.25l);
      int y = std::pow(n / std::log(n), 2.0l / 3);
      y = std::max(y, s + 1);
      // D(n) = {floor(n/x): x=1,2,...,n}
      std::vector<long long> d;
      for (long long l = 1, r; l <= n; l = r + 1) {
        r = n / (n / l);
        d.push_back(r);
      }
      int m = d.size();
      auto id = [&](long long x) -> int { return x <= s ? x - 1 : m - n / x; };
      // Quotient DP.
      std::vector<bool> vis(y + 1);
      BIT bit(y);
      std::vector<long long> dp(m);
      for (int j = 0; j < m; ++j) dp[j] = d[j] - 1;
      auto eval = [&](long long x) -> long long {
        return x <= y ? x - 1 - bit.get(x) : dp[id(x)];
      };
      for (long long p = 2; p * p <= n; ++p) {
        if (vis[p]) continue;
        auto a_1 = eval(p - 1);
        auto lim = n / std::max(p * p, (long long)y);
        for (int i = 1; i <= lim; ++i) {
          dp.end()[-i] -= eval(n / (p * i)) - a_1;
        }
        // Sieve.
        for (auto x = p * p; x <= y; x += p) {
          if (!vis[x]) {
            vis[x] = true;
            bit.add(x);
          }
        }
      }
      return dp.back();
    }
    ```

It should be noted that although the theoretical time complexity is indeed reduced, the constant factor loss introduced by adding the Fenwick Tree makes the running efficiency of the algorithm decrease on smaller data scales, while the significantly worsened space consumption on larger data scales limits its usage. Therefore, the practicality of this optimization is not high.

### Further Optimizations

Although the Fenwick Tree successfully optimized Lucy's algorithm to $\tilde O(x^{2/3})$, the actual running efficiency is still not high. To obtain an efficient algorithm, Lucy's algorithm can be further optimized as follows: (let $z < w < y < x$, and all of them be powers of $x$)

1.  In the Fenwick Tree-optimized Lucy's algorithm, the time cost of the Eratosthenes sieve part is $O(y\log y)$. In fact, in the very first few rounds of state transitions, the number of sieved-out composite numbers is huge, and it is unnecessary to use a Fenwick Tree to maintain them. Therefore, we can choose $z < y$. When $p_a \le z$, only state transition equations are used; when $p_a > z$, the Fenwick Tree is introduced to maintain the portion of $S(\cdot,a)$ not exceeding $y$. Since all integers containing prime factors no greater than $z$ have already been sieved out when the Fenwick Tree is introduced, the remaining numbers—commonly referred to as $z$-rough numbers—not exceeding $y$ number only $O\left(\dfrac{y}{\log z}\right)$[^rough]. Thus, the time cost of the sieve part can be reduced to $O(y)$. The time cost introduced by these initial rounds of state transitions is $O(x^{1/2}z/\log x)$.

2.  The Lucy algorithm described previously ultimately yields the values of $\pi(\cdot)$ at all elements in $D(x)$. If we only want the value of $\pi(x)$, many state transitions are unnecessary. For example, to compute the value of $S(x,a)$, we only need the values of $S(x,a-1)$ and $S\left(\dfrac{x}{p_a},a-1\right)$; and to compute the values of these two terms, we only need the values of

    $$
    S(x,a-2),~ S\left(\dfrac{x}{p_a},a-2\right),~ S\left(\dfrac{x}{p_{a-1}},a-2\right),~ S\left(\dfrac{x}{p_ap_{a-1}},a-2\right)
    $$

    By induction, in the $i$-th round of state transition, the $n$ in the states $S\left(\dfrac{x}{n},i\right)$ whose values need to be known must be $p_i$-rough numbers. Since $p_i$-rough numbers are closed under multiplication, we only need to ensure that all $p_i$-rough numbers (as divisor nodes) are processed in each state transition to guarantee that the node values at all $p_i$-rough numbers are correct when the state transitions terminate.

    Of course, the set of $p_i$-rough numbers can be dynamically maintained during the sieving process[^lucy-rough]; alternatively, we can reuse the previously mentioned set of $z$-rough numbers to replace all $p_i$-rough numbers. Seemingly, the second approach does some redundant work, but both reduce the complexity of the dynamic transition part by a factor of $\log x$, differing only in the constant factor.

3.  Similar to the sieve part, the state transition part also suffers from the extra $\log x$ factor introduced by the Fenwick Tree. To reduce Fenwick Tree queries, the parts of the Fenwick Tree that will no longer be updated can be stored in a static array. Specifically, when the dynamic transition proceeds to the $i$-th round, the values of $S(u,i)$ for $u < p_i^2$ will no longer change, so they can be queried and stored in advance.

    Let us calculate the complexity improvement brought by this. To incorporate the impact of other optimizations, we assume here that state transitions with the Fenwick Tree sieve are only used to process the part where $z < p_i \le w$, and assume $y \ge w^2$ to ensure that the counting below is tight. Since the $u$ that needs state transitions must be of the form $\lfloor x/j\rfloor$, we just need to count the corresponding $j$. For ease of calculation, discussions at inequality boundaries are ignored. Since $u > y$, we must have $j < x / y$. If $jp_i < x / y$, the Fenwick Tree is not involved; if $x / y < jp_i < \min\{x/p_i^2,p_ix/y\}$, queries can only be made on the Fenwick Tree; if $\min\{x/p_i^3,x/y\} < j < x/y$, queries can be made in the static array or the Fenwick Tree. The total count for the first part is

    $$
    \sum_{z < p_i < w}\dfrac{x}{yp_i} = \dfrac{x}{y}\log\dfrac{\log w}{\log z} \in O\left(\dfrac{x}{y}\right).
    $$

    The total count for the second part is

    $$
    \sum_{z < p_i < y^{1/3}}\dfrac{x}{y}\left(1-\dfrac{1}{p_i}\right) + \sum_{y^{1/3} < p_i < w}\left(\dfrac{x}{p_i^3} - \dfrac{x}{yp_i}\right) \le \dfrac{x}{y}\pi(y^{1/3}) + \dfrac{x}{y^{2/3}\log y} \in O\left(\dfrac{x}{y^{2/3}\log y}\right).
    $$

    The total count for the third part is

    $$
    \sum_{y^{1/3} < p_i < w}\left(\dfrac{x}{y}-\dfrac{x}{p_i^3}\right) \le \pi(w)\dfrac{x}{y} \in O\left(\dfrac{xw}{y\log w}\right).
    $$

    The count of the first part is much smaller than the other two parts and can be ignored. When $w^2 \le y \ll w^3$, the total count of the third part is much larger than the second part. Only in this case will storing these values in a static array reduce the total time complexity of the state transition part by a factor of $\log x$; otherwise, the query operations of the second part will become the bottleneck. In summary, after introducing this optimization, the total time complexity of the dynamic transition part is

    $$
    O\left(\max\left\{\dfrac{x}{y^{2/3}},\dfrac{xw}{y\log x}\right\}\right).
    $$

    Notice that because the distribution of rough numbers is roughly uniform, the effect of the second optimization (i.e., the rough number optimization for the state transition part) is independent of this one. If the rough number optimization is applied simultaneously, the complexity obtained here can be reduced by yet another $\log x$ factor.

4.  State transitions can terminate early, updating only the part where $p_a\le w$, and the remaining part can be resolved using the idea of the Meissel–Lehmer algorithm. Unlike the Meissel–Lehmer algorithm which relies on $\varphi(x,a)$, $S(x,a)$ stores the required values of $\pi(x)$ up to $x \le p_a^2$, requiring no additional preprocessing. However, when combining with the previous optimization methods, attention must be paid to the impact of the rough number optimization in the dynamic programming part (i.e., Optimization 2), ensuring that uncorrectly updated values are not used. Doing this improves both the time and space complexity of the algorithm, but the exact improvement magnitude highly depends on the implementation of the remaining parts. Below, a detailed analysis of this part in the reference implementation will be given.

Combining these four minor optimizations together: choose any $w \le x^{1/3}$. For $z < w$ and $w^2 \le y < w^3$, the total time complexity of the sieve part and the state transition part is

$$
O\left(y + \dfrac{z\sqrt{x}}{\log x} + \dfrac{xw}{y\log x}\right).
$$

Thus, when $y=x^{5/8}\log^{-1}x$ and $z=w^{1/2}$, the total time complexity reaches $O\left(\dfrac{\sqrt{xw}}{\log x}\right)$. Here, $z$ is made as large as possible without increasing the overall complexity, in order to reduce the density of $z$-rough numbers and lower the algorithm's constant factor.

If the algorithm terminates early at $w=x^{1/3}$, the time and space complexities of the algorithm will both be at least[^complex-third] $O(x^{2/3}\log^{-1}x)$. Below, we show that terminating the algorithm at $w=x^{1/4}$ yields even lower time and space complexities.

Let $w=x^{1/4}$. Since it terminates early at $a=\pi(x^{1/4})$, to obtain $\pi(x)$, we need to use the relation:

$$
\pi(x) = S(x,a) - P_2(x,a) - P_3(x,a).
$$

From previous analysis, we know that

$$
P_2(x,a) = \sum_{i=a+1}^{\pi(\sqrt{x})}\pi\left(\dfrac{x}{p_i}\right) - \dfrac{1}{2}(\pi(\sqrt{x})+a-1)(\pi(\sqrt{x})-a).
$$

Since $p_a$ has already been sieved up to, $\pi(\sqrt{x})$ can be obtained from $S(\cdot,a)$. However, because $x/p_i\in[\sqrt{x},x^{3/4})$, the $\pi(\cdot)$ term in the summation still does not match $S(\cdot,a)$. Thus, expanding further, we have

$$
\sum_{i=a+1}^{\pi(\sqrt{x})}\pi\left(\dfrac{x}{p_i}\right) = \sum_{i=a+1}^{\pi(\sqrt{x})}S\left(\dfrac{x}{p_i},a\right) - \sum_{i=a+1}^{\pi(\sqrt{x})}P_2\left(\dfrac{x}{p_i},a\right).
$$

Substituting back into the previous expression, we get

$$
\begin{aligned}
\pi(x) &= S(x,a) + \dfrac{1}{2}(\pi(\sqrt{x})+a-1)(\pi(\sqrt{x})-a) \\
&\quad - \sum_{i=a+1}^{\pi(\sqrt{x})}S\left(\dfrac{x}{p_i},a\right) + \underbrace{ \sum_{i=a+1}^{\pi(\sqrt{x})}P_2\left(\dfrac{x}{p_i},a\right) - P_3(x,a) }_{\Delta(x)}.
\end{aligned}
$$

To compute $\Delta(x)$, consider its combinatorial meaning. From the definitions of $P_2(x,a)$ and $P_3(x,a)$, we have

$$
\begin{aligned}
\sum_{i=a+1}^{\pi(\sqrt{x})}P_2\left(\dfrac{x}{p_i},a\right) &= \#\{p_ip_jp_k \le x : a < i,~ a < j \le k\},\\
P_3(x,a) &= \#\{p_ip_jp_k \le x : a < i \le j \le k\}.
\end{aligned}
$$

Taking the difference between the two sets, we get

$$
\Delta(x) = \#\{p_ip_jp_k \le x : a < j,~ j < i,~ j \le k\}.
$$

To count, we still consider enumerating the smallest prime factor $p_j$ (since its enumeration upper bound is the smallest); for a fixed $j$, the remaining subscripts must satisfy $i > j$ and $k \ge j$; thus, splitting the special case $k=j$, the remaining cases have $i,k > j$, and using symmetry we can simplify further to obtain the following expression:

$$
\Delta(x) = \underbrace{\sum_{j=a+1}^{\pi(x^{1/3})}\left(\pi\left(\dfrac{x}{p_j^2}\right) - j\right)}_{i > j = k} + \underbrace{2\sum_{j=a+1}^{\pi(x^{1/3})}\left(\sum_{i=j+1}^{\pi(\sqrt{x/p_j})}\left(\pi\left(\dfrac{x}{p_ip_j}\right) - i\right) \right)}_{i > k > j \text{ or }k > i > j } + \underbrace{\sum_{j=a+1}^{\pi(x^{1/3})}\left(\pi\left(\sqrt{\dfrac{x}{p_j}}\right) - j\right)}_{i=k > j}.
$$

Rearranging the summation, we get

$$
\Delta(x) = \sum_{j=a+1}^{\pi(x^{1/3})}\left(\pi\left(\dfrac{x}{p_j^2}\right) - j + 2 \sum_{i=j+1}^{\pi(\sqrt{x/p_j})}\pi\left(\dfrac{x}{p_ip_j}\right) - \left( \pi\left(\sqrt{\dfrac{x}{p_j}}\right) ^ 2 - j^2 \right) \right).
$$

Using this expression, the complexity of computing $\Delta(x)$ is (refer to the previous section on Lucy's algorithm complexity for the estimation method)

$$
O\left(\sum_{x^{1/4} < p \le x^{1/3}}\pi\left(\sqrt{\dfrac{x}{p}}\right)\right) = O\left(\dfrac{x^{2/3}}{\log^2 x}\right).
$$

This is precisely the complexity of the final part of the computation. A simple check reveals that all $\pi(x/n)$ terms involved in computing $\Delta(x)$ satisfy $x/n\le\sqrt{x} < y$, so they can be directly obtained from $S(\cdot,a)$ stored in the Fenwick Tree (which needs to be stored in a static array in advance to avoid introducing additional $O(\log x)$ queries).

Combining with previous analysis, when $z=x^{1/8},~w=x^{1/4},~y=x^{5/8}\log^{-1}x$, the total time complexity of the sieve and dynamic programming parts is $O(x^{5/8}\log^{-1}x)$, so the overall time complexity of the algorithm is $O(x^{2/3}\log^{-2}x)$. The space complexity is simply the length of the Fenwick Tree, $O(y)=O(x^{5/8}\log^{-1}x)$.

??? example "Reference Implementation"
    ```cpp
    // Modified from Jianbianse's code:
    //   https://www.luogu.com.cn/article/q4d4jl20
    // Submission:
    // * https://judge.yosupo.jp/submission/398981 (1e11)
    // * https://www.luogu.com.cn/record/296415705 (1e13)
    long long count_pi(long long n) {
      if (n <= 1) return 0;
      // Constants.
      int v = std::sqrt(n + 0.25l);                // x^{1/2}.
      int w = std::sqrt(v + 0.25l);                // x^{1/4}. Phase II stops here.
      int z = std::min(w, (int)std::sqrt(w) * 2);  // ~x^{1/8}. Phase I stops here.
      int y = std::pow(n, 0.625l) / std::log(n) * 2;  // ~x^{5/8}/log(x). BIT size.
      y = std::min<long long>(std::max(y, v), n);
      int B = n / y;  // the largest j such that n/j >= y.
      B = std::min<long long>(n / (n / B), y);
      // Initialize.
      std::vector<long long> l(v + 1);  // l[i] = S(n/i, .)
      std::vector<int> s(y + 1);        // phase I: S(i, .); phase II: BIT.
      std::vector<bool> e(y + 1);       // e[i] == true once i has been crossed out.
      std::vector<int> pi(y + 1);       // prefix for e; then pi(.) for O(1) query.
      for (int i = 1; i <= v; ++i) l[i] = n / i - 1;  // Lucy DP initialization.
      for (int i = 1; i <= v; ++i) s[i] = i - 1;

      // ============ PHASE I: plain Lucy DP, p <= z ~ n^(1/8) ===================
      int p;
      for (p = 2; p <= z; ++p) {
        if (s[p] != s[p - 1]) {  // when p is prime.
          auto m = n / p;
          int t0 = s[p - 1];  // the number of primes < p.
          int t = v / p;      // splitting point by where n/(i*p) lands.
          // S(u, .) -= (S(u / p) - t0), case by case.
          for (int i = 1; i <= t; ++i) l[i] -= l[i * p] - t0;
          for (int i = t + 1; i <= v; ++i) l[i] -= s[m / i] - t0;
          for (int i = v, j = t; j >= p; --j)
            for (int k = j * p; i >= k; --i) s[i] -= s[j] - t0;
          // Sieve.
          for (int i = p * p; i <= y; i += p) e[i] = 1;
        }
      }
      // Obtain z-rough number list for [2,B].
      e[1] = 1;
      int id = 1;
      std::vector<int> roughs(B + 1);
      for (int i = 1; i <= B; ++i)
        if (!e[i]) roughs[id++] = i;
      roughs[id] = 0x7fffffff;  // sentinel: terminates every walk.
      // Build the BIT (i.e., Fenwick tree).
      for (int i = 1; i <= y; ++i) pi[i] = pi[i - 1] + e[i];
      for (int i = 1; i <= y; ++i) s[i] = pi[i] - pi[i & (i - 1)];
      // BIT query: obtain S(x,.).
      const auto query = [&](int x) -> int {
        int sum = x;
        for (; x; x &= x - 1) sum -= s[x];
        return sum;
      };
      // BIT modify: mark composite and add 1 in the BIT.
      const auto add = [&](int x) -> void {
        e[x] = 1;
        for (; x <= y; x += x & -x) ++s[x];
      };

      // ============ PHASE II: Lucy DP with BIT sieve, z < p <= n^(1/4) =========
      id = 1;
      for (; p <= w; ++p) {
        if (e[p]) continue;
        auto q = (long long)p * p;
        auto m = n / p;
        int t0 = query(p - 1);  // the number of primes < p.
        // freeze finalized values for O(1) query.
        // the frozen S(i, .) is actually pi(i).
        for (; id < q; ++id) pi[id] = query(id);
        // splitting point by where n/(i*p) lands.
        int t1 = B / p;
        int t2 = std::min<long long>(B, m / q);
        // S(u, .) -= (S(u / p) - t0), case by case.
        int i = 1, j = 1;
        for (; i <= t1; i = roughs[++j]) l[i] -= l[i * p] - t0;
        for (; i <= t2; i = roughs[++j]) l[i] -= query(m / i) - t0;
        for (; i <= B; i = roughs[++j]) l[i] -= pi[m / i] - t0;
        // Sieve (with BIT).
        for (int i = q; i <= y; i += p)
          if (!e[i]) add(i);
      }
      // freeze value till v=x^{1/2}.
      for (; id <= v; ++id) pi[id] = query(id);
      // prime list till v=x^{1/2}.
      std::vector<int> primes;
      primes.push_back(1);  // dummy, p_0=1.
      for (int i = 2; i <= v; ++i)
        if (!e[i]) primes.push_back(i);

      // ============ PHASE III: stop early, correct with P2 and P3 ==============
      // ---- -P2, part 1: the triangular part.
      l[1] += (pi[v] + pi[w] - 1LL) * (pi[v] - pi[w]) / 2;
      // ---- -P2, part 2: the sum of S(n/p,a).
      for (int i = pi[w] + 1; i <= pi[B]; ++i) l[1] -= l[primes[i]];
      for (int i = pi[B] + 1; i <= pi[v]; ++i) l[1] -= query(n / primes[i]);
      // ---- +Delta(n).
      for (int i = pi[w] + 1; i <= pi[v]; ++i) {
        int p = primes[i];
        auto m = n / p;
        int e = pi[m / p];  // pi(n/p^2).
        if (e <= i) break;  // i.e., p^3 > n.
        l[1] += e - i;
        long long t = 0;
        auto s = pi[(int)std::sqrt(m + 0.25l)];  // pi(sqrt(n/p)).
        for (int k = i + 1; k <= s; ++k) t += pi[m / primes[k]];
        l[1] += 2 * t - (long long)(i + s) * (s - i);
      }

      return l[1];
    }
    ```

Within the typical data ranges in competitive programming ($10^{10}\sim 10^{14}$), the time and space costs of this implementation are quite excellent. It should be noted that although in the theoretical complexity analysis, the final part is the complexity bottleneck, due to its smaller logarithmic factor and better constant factor, within the aforementioned data ranges, the actual bottleneck of the algorithm's performance remains the sieve and dynamic programming parts. This is precisely why optimizing their complexity is indispensable.

[^rough]: Refer to standard number theory literature for the estimation of the number of rough numbers.
[^lucy-rough]: Can be maintained similarly to the $z$-rough numbers.
[^complex-third]: This depends on whether further optimization details are balanced; under proper tuning, it reaches $O(x^{2/3}\log^{-1}x)$.

## Extension: Prefix Sum of Prime Powers

More generally, consider the following problem:

$$
F_{\text{prime}}(x) = \sum_{p\in\mathbf P,~p\le x}f(p).
$$

That is, compute the sum of values of an arithmetic function $f(\cdot)$ at prime numbers not exceeding $x$. The prime counting function $\pi(x)$ is a special case when $f \equiv 1$.

Assume that the arithmetic function $f$ satisfies the following conditions:

1. $f$ is a completely multiplicative function, meaning $f(mn) = f(m)f(n)$ holds for all positive integers $m, n$;
2. The prefix sum $F(x) = \sum_{n \le x} f(n)$ is easy to compute.

Common arithmetic functions satisfying these conditions include power functions and [Dirichlet characters](https://en.wikipedia.org/wiki/Dirichlet_character) (such as the [Legendre symbol](./quad-residue.md#definition)). Of course, if a function can be expressed as a linear combination of several functions satisfying these conditions, its prefix sum at primes can also be obtained. Therefore, the method in this section can handle cases where $f$ is a polynomial or a periodic function [^periodic]. Another more concise way to handle periodic functions is detailed in the example below.

Under these conditions, the previous recurrence relation can be generalized. Define $S(x,a)$ as the sum of $f(\cdot)$ values at the remaining integers in the interval $[2,x]$ after sieving out the first $a$ primes, i.e.,

$$
S(x,a) = \sum_{1 < n \le x,~ (n\in\mathbf P) \lor (\operatorname{lpf}(n) > p_a)} f(n).
$$

At this point, the previous recurrence relation for $S(x,a)$ can be rewritten as follows:

$$
S(x,a) = S(x,a-1) - [p_a^2 \le x]f(p_a)\left(S\left(\dfrac{x}{p_a},a-1\right)-S(p_{a}-1,a-1)\right).
$$

The base case is $S(x,0) = F(x) - 1$. The meaning expressed by this formula is similar to the previous one: in the Sieve of Eratosthenes, the composite numbers sieved out using $p_a$ must be the product of $p_a$ and some integer that has not yet been sieved out by the first $a-1$ primes. However, all integers not yet sieved out by the first $a-1$ primes also include the first $a-1$ primes themselves, which need to be additionally excluded. Therefore, to obtain the sum of function values at these composite numbers, by using **complete multiplicativity**, we can factor out the coefficient $f(p_a)$, and the remaining sum is $S(x/p_a, a-1)$ minus the contribution of the first $(a-1)$ primes $S(p_a-1, a-1)$. Note that this subtracted term can also be written as $S(p_{a-1}, a-1)$, as they are equal.

Using this recurrence relation, the value of $F_{\text{prime}}(x)$ can be computed in $O(x^{3/4}\log^{-1}x)$ time via Lucy's algorithm, with a space complexity of only $O(x^{1/2})$. The time complexity can be reduced to $\tilde O(x^{2/3})$ using a Fenwick tree, though it is not very practical.

??? example "Template Problem [Luogu P5493 Prime Prefix Statistics](https://www.luogu.com.cn/problem/P5493) Reference Implementation"
    ```cpp
    #include <cmath>
    #include <iostream>
    #include <vector>

    int solve(long long n, int k, int P) {
      int s = std::sqrt(n + 0.25l);
      // Linear sieve.
      std::vector<int> primes, vis(s + 1);
      for (int x = 2; x <= s; ++x) {
        if (!vis[x]) primes.push_back(x);
        for (int p : primes) {
          if (x * p > s) break;
          vis[x * p] = true;
          if (x % p == 0) break;
        }
      }
      // D(n) = {floor(n/x): x=1,2,...,n}.
      std::vector<long long> d;
      for (long long l = 1, r; l <= n; l = r + 1) {
        r = n / (n / l);
        d.push_back(r);
      }
      int m = d.size();
      auto id = [&](long long x) -> int { return x <= s ? x - 1 : m - n / x; };
      // binary exponentiation.
      auto pow = [&](long long a, int b) -> int {
        int res = 1, po = a % P;
        for (; b; b >>= 1) {
          if (b & 1) res = (long long)res * po % P;
          po = (long long)po * po % P;
        }
        return res;
      };
      // lagrange interpolation to initialize DP.
      std::vector<int> dp(m, P - 1), su(k + 2);
      for (int i = 1; i <= k + 1; ++i) {
        su[i] = (su[i - 1] + pow(i, k)) % P;
      }
      std::vector<int> ifa(k + 2);
      ifa[0] = ifa[1] = 1;
      for (int i = 2; i <= k + 1; ++i) {
        ifa[i] = (long long)(P - P / i) * ifa[P % i] % P;
      }
      for (int i = 2; i <= k + 1; ++i) {
        ifa[i] = (long long)ifa[i] * ifa[i - 1] % P;
      }
      for (int j = 0; j < m; ++j) {
        long long x = d[j] % P;
        std::vector<int> lp(k + 2), rp(k + 2);
        lp[0] = rp[k + 1] = 1;
        for (int i = 1; i <= k + 1; ++i) {
          lp[i] = lp[i - 1] * (x + P - (i - 1)) % P;
          rp[k + 1 - i] = rp[k + 2 - i] * (x + P - (k + 2 - i)) % P;
        }
        for (int i = 0; i <= k + 1; ++i) {
          dp[j] += ((k + 1 - i) % 2 ? P - 1LL : 1LL) * su[i] % P * lp[i] % P *
                   rp[i] % P * ifa[i] % P * ifa[k + 1 - i] % P;
          if (dp[j] >= P) dp[j] -= P;
        }
      }
      // Lucy's Quotient DP.
      for (int p : primes) {
        auto pk_ = (P - 1LL) * pow(p, k) % P;
        for (int j = m - 1; d[j] >= (long long)p * p; --j) {
          dp[j] += pk_ * (dp[id(d[j] / p)] + P - dp[p - 2]) % P;
          if (dp[j] >= P) dp[j] -= P;
        }
      }
      // Output.
      long long res = 0;
      for (int i = 1; i <= s; ++i) {
        res += (long long)i * i % P * dp.end()[-i] % P;
      }
      return res % P;
    }

    int main() {
      long long n;
      int k, p;
      std::cin >> n >> k >> p;
      std::cout << solve(n, k, p) << std::endl;
      return 0;
    }
    ```

In principle, for the generalized Lucy algorithm, it is recommended to precompute primes rather than merging them into dynamic programming. This is because the criterion $S(u,\pi(u-1)) \neq S(u-1,\pi(u-1))$ does not necessarily hold for general $f$. In addition, although this section only discusses the generalization of Lucy's algorithm, other algorithms can be similarly generalized; however, Lucy's algorithm can process the $F_\text{prime}$ values at all values within $D(x)$, which is more useful for subsequent multiplicative function summing, so only its generalization is introduced in this section.

## Examples

???+ example "[Codeforces 665 F. Four Divisors](https://codeforces.com/problemset/problem/665/F)"
    Given $n$, find the number of integers in $[1,n]$ that have exactly $4$ divisors, where $1 \le n \le 10^{11}$.
    
    ??? note "Solution"
        Integers with exactly $4$ divisors must be of the form $p^3$ or $pq$, where $p$ and $q$ are both primes and $p < q$. In the interval $[1,n]$, the total number of integers of the form $p^3$ is $\pi(n^{1/3})$; the total number of integers of the form $pq$ is
        
        $$
        \sum_{p < \sqrt{n}}\left(\pi\left(\dfrac{n}{p}\right)-\pi(p)\right)
        $$
        
        Since the prime counting functions involved in the above expression can all be computed from the values in the set $D(n)$, the problem can be solved by running Lucy's algorithm once. The time complexity is $O(n^{3/4}\log^{-1}n)$ and the space complexity is $O(n^{1/2})$.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <cmath>
        #include <iostream>
        #include <vector>
        
        long long solve(long long n) {
          int s = std::sqrt(n + 0.25l);
          // D(n) = {floor(n/x): x=1,2,...,n}
          std::vector<long long> d;
          for (long long l = 1, r; l <= n; l = r + 1) {
            r = n / (n / l);
            d.push_back(r);
          }
          int m = d.size();
          auto id = [&](long long x) -> int { return x <= s ? x - 1 : m - n / x; };
          // Lucy's Quotient DP to find pi.
          std::vector<long long> dp(m);
          for (int j = 0; j < m; ++j) dp[j] = d[j] - 1;
          for (int p = 2; p <= s; ++p) {
            if (dp[p - 1] == dp[p - 2]) continue;  // Only primes can survive.
            for (int j = m - 1; d[j] >= (long long)p * p; --j) {
              dp[j] -= dp[id(d[j] / p)] - dp[p - 2];
            }
          }
          // Count p^3.
          long long res = dp[(int)std::cbrt(n + 0.25l) - 1];
          // Count pq.
          for (int p = 2; p <= s; ++p) {
            if (dp[p - 1] == dp[p - 2]) continue;
            res += dp.end()[-p] - dp[p - 1];
          }
          return res;
        }
        
        int main() {
          long long n;
          std::cin >> n;
          std::cout << solve(n) << std::endl;
          return 0;
        }
        ```

???+ example "[LOJ 6028.「from CommonAnts」Prime Counting II](https://loj.ac/p/6028)"
    Given $n$ and $m$, find the number of primes in $[1,n]$ whose residues modulo $m$ are $0, 1, 2, \dots, m-1$ respectively, where $1 \le n \le 3 \times 10^{10}$, $1 < m \le 12$, and $n > m$.
    
    ??? note "Solution"
        For any residue $r = 0, 1, 2, \dots, m-1$, the function $[n\bmod m = r]$ is clearly a periodic function. As explained earlier, summing over Dirichlet characters can handle such problems, but it is overly tedious and involves complex number calculations. Therefore, this problem is solved using another approach.
        
        Consider adding a dimension to the state transition equation of Lucy's algorithm. Let $S(n,r,a)$ denote the number of integers in $[2,n]$ that have a residue $r$ modulo $m$ after being sieved by the first $a$ primes. Similar to the main text, the recurrence relation can be obtained as follows:
        
        $$
        S(n,t,a) = S(n,t,a-1) - [p_a^2 \le n]\sum_{0\le r<m,~rp_a\equiv t\pmod m}\left(S\left(\dfrac{n}{p_a},r,a-1\right)-S(p_{a}-1,r,a-1)\right).
        $$
        
        In the recurrence formula, the second parameter of the function uses division rather than multiplication, taking into account the possibility of $p_a \mid m$. The base case is $S(n,r,0) = \left\lfloor\dfrac{n-r}{m}\right\rfloor + [r > 1]$. Based on this, the problem can be solved via dynamic programming. The time complexity is $O(mn^{3/4}\log^{-1}n)$ and the space complexity is $O(mn^{1/2})$.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <cmath>
        #include <iostream>
        #include <numeric>
        #include <vector>
        
        std::vector<long long> solve(long long n, int m) {
          int s = std::sqrt(n + 0.25l);
          // Linear sieve.
          std::vector<int> primes, vis(s + 1);
          for (int x = 2; x <= s; ++x) {
            if (!vis[x]) primes.push_back(x);
            for (int p : primes) {
              if (x * p > s) break;
              vis[x * p] = true;
              if (x % p == 0) break;
            }
          }
          // D(n) = {floor(n/x): x=1,2,...,n}
          std::vector<long long> d;
          for (long long l = 1, r; l <= n; l = r + 1) {
            r = n / (n / l);
            d.push_back(r);
          }
          int sz = d.size();
          auto id = [&](long long x) -> int { return x <= s ? x - 1 : sz - n / x; };
          // Lucy DP mod MOD.
          std::vector<std::vector<long long>> dp(sz, std::vector<long long>(m));
          for (int j = 0; j < sz; ++j) {
            for (int r = 0; r < m; ++r) {
              dp[j][r] = (d[j] + m - r) / m - (r <= 1);
            }
          }
          for (int p : primes) {
            for (int j = sz - 1; d[j] >= (long long)p * p; --j) {
              for (int r = 0; r < m; ++r) {
                dp[j][r * p % m] -= dp[id(d[j] / p)][r] - dp[p - 2][r];
              }
            }
          }
          // Finalize.
          return dp.back();
        }
        
        int main() {
          long long n;
          int m;
          std::cin >> n >> m;
          auto res = solve(n, m);
          for (auto x : res) std::cout << x << '\n';
          return 0;
        }
        ```

## Practice Problems

-   [Counting Primes - Library Checker](https://judge.yosupo.jp/problem/counting_primes)
-   [P7884 [Template] Meissel-Lehmer](https://www.luogu.com.cn/problem/P7884)
-   [SPOJ NTHPRIME - Nth Prime](https://www.spoj.com/problems/NTHPRIME/)
-   [SPOJ SUMPRIM1 - Sum of primes](https://www.spoj.com/problems/SUMPRIM1/)
-   [SPOJ BBAD - Breaking Math](https://www.spoj.com/problems/BBAD/)
-   [SPOJ APS2 - Amazing Prime Sequence (hard)](https://www.spoj.com/problems/APS2/)
-   [SPOJ DIVFACT4 - Divisors of factorial (extreme)](https://www.spoj.com/problems/DIVFACT4/)

## References and Notes

-   [Meissel–Lehmer algorithm - Wikipedia](https://en.wikipedia.org/wiki/Meissel%E2%80%93Lehmer_algorithm)
-   [Lucy's Algorithm + Fenwick Trees - griff's math blog!](https://gbroxey.github.io/blog/2023/04/09/lucy-fenwick.html)
-   [Counting primes in $\tilde O(n^{2/3})$ by Maksim1744 - Codeforces](https://codeforces.com/blog/entry/91632)
-   [Solution to P7884 [Template] Meissel–Lehmer Algorithm by Jianbianse - Luogu](https://www.luogu.com.cn/article/q4d4jl20)
-   Lehmer, Derrick H. "On the exact number of primes less than a given limit." Illinois Journal of Mathematics 3, no. 3 (1959): 381-388.
-   Lagarias, Jeffrey C., Victor S. Miller, and Andrew M. Odlyzko. "Computing $\pi(x)$: the Meissel-Lehmer method." Mathematics of Computation 44.170 (1985): 537-560.
-   [Deléglise, Marc, and Joël Rivat. "Computing 𝜋 (𝑥): the Meissel, Lehmer, Lagarias, Miller, Odlyzko method." Mathematics of Computation 65.213 (1996): 235-245.](https://dl.acm.org/doi/abs/10.1090/s0025-5718-96-00674-6)
-   [Staple, Douglas B. "The combinatorial algorithm for computing $\pi(x)$." arXiv preprint arXiv:1503.01839 (2015).](https://arxiv.org/pdf/1503.01839)

[^lucy-rough]: For dynamically maintained implementations, refer to [the optimization techniques section in griff's blog](https://gbroxey.github.io/blog/2023/04/09/lucy-fenwick.html#trick-for-further-optimization).

[^periodic]: All arithmetic functions with a period $m$ that take non-zero values only at integers coprime to $m$ can be expressed as a linear combination of Dirichlet characters modulo $m$. Since computing prefix sums at primes only involves a finite number of integers not coprime to $m$, the original periodic function can always be appropriately adjusted to take zero at these integers, thereby expressing it as a linear combination of Dirichlet characters modulo $m$.

[^rough]: See [Buchstab function - Wikipedia](https://en.wikipedia.org/wiki/Buchstab_function#Applications).

[^complex-third]: After simple analysis, it can be seen that the time and space complexity of the algorithm is actually exactly $O(x^{2/3}\log^{-1}x)$.

[^sgtlaugh]: Although the original author noted in the code that the complexity is roughly $O(x^{2/3})$, actual measurements show that for a constant $V$, the complexity is roughly $\Theta(x)$. Even if $V$ is appropriately adjusted according to the problem scale, the complexity is at least $\Omega(x^{0.8})$.

[^smooth]: See [Smooth number - Wikipedia](https://en.wikipedia.org/wiki/Smooth_number#Distribution).

[^lmo-segsieve]: The total number of $n$ enumerated in this step is actually more than the number of special leaf nodes, but it does not affect the overall complexity. For the specific proof, refer to the original paper.
