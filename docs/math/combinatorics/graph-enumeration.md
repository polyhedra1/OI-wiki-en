In combinatorics, graph enumeration is a branch that studies the counting of graphs satisfying specific properties. [Generating functions](../poly/intro.md), [Pólya Enumeration Theorem](./polya.md), the [symbolic method](../poly/symbolic-method.md#cycle-construction-for-sets), and [OEIS](https://oeis.org/) are the most important mathematical tools for solving such problems. Graph enumeration can be divided into two major categories: labeled and unlabeled. In most cases[^1], the labeled version of a problem is simpler than its corresponding unlabeled version, so we will first examine the counting of labeled problems.

[^1]: Unlabeled binary trees might be a counterexample. In cases where the structure is simple, the corresponding permutation group is the identity group, and the labeled version can be obtained directly by multiplying by $n!$.

## Labeled Trees

This is Cayley's formula. See the [Prüfer Sequence](../../graph/prufer.md) article. We can also obtain this result using the [Kirchhoff's Matrix Tree Theorem](../../graph/matrix-tree.md) or [generating functions](../poly/intro.md#generating-functions) and the [Lagrange Inversion Theorem](https://codeforces.com/blog/entry/104184).

### Practice Problems

-   [Hihocoder 1047. Random Tree](https://vjudge.net/problem/HihoCoder-1047)

## Labeled Connected Graphs

### Example Problem "POJ 1737" Connected Graph

???+ note "Example Problem [「POJ 1737」 Connected Graph](http://poj.org/problem?id=1737)"
    Problem Statement: Find the number of labeled connected graphs with $n$ nodes ($n \leq 50$).

This type of problem first appeared in the "Eight Problems of the Men" series by Lou Tiancheng. Let $g_n$ be the number of labeled graphs with $n$ nodes, and $c_n$ be the sequence to be found. A graph with $n$ nodes has at most $\binom{n}{2}$ edges, and each edge has two states (present or absent), which are independent. Thus, $g_n = 2^{\binom{n}{2}}$. We fix one node and enumerate the size of the connected component it belongs to. We then need to choose $i-1$ nodes from the remaining $n-1$ nodes to form a connected component. The nodes outside the connected component can be connected arbitrarily, leading to the following recurrence relation:

$$
\begin{align}
\sum_{i=1}^{n} \binom{n-1}{i-1} c_i g_{n-i} &= g_n \\
c_n &= g_n - \sum_{i=1}^{n-1} \binom{n-1}{i-1} c_i g_{n-i} 
\end{align}
$$

Rearranging the terms gives an $O(n^2)$ recurrence formula for the $c_n$ sequence, which can solve this problem.

### Example Problem "Team Training Assignment 2013" Urban Planning

???+ note "Example Problem [「Team Training Assignment 2013」 Urban Planning](https://www.luogu.com.cn/problem/P4841)"
    Problem Statement: Find the number of labeled connected graphs with $n$ nodes ($n \leq 130000$).

For sequence problems with larger data ranges, we often need to construct generating functions for these sequences to use efficient polynomial algorithms.

#### Method 1: Divide and Conquer FFT

The recurrence formula above can be viewed as a self-convolution, so it can be calculated using divide and conquer FFT with a complexity of $O(n\log^2n)$.

#### Method 2: Polynomial Inversion

Expand the binomial coefficient in the recurrence formula above and transform it:

$$
\begin{align}
\sum_{i=1}^{n} \binom{n-1}{i-1} c_i g_{n-i} &= g_n \\
\sum_{i=1}^{n} \frac{c_i}{(i-1)!} \frac{g_{n-i}}{(n-i)!} &= \frac{g_n}{(n-1)!}
\end{align}
$$

Construct the polynomial:

$$
\begin{align}
C(x) &= \sum_{n=1} \frac{c_n}{(n-1)!} x^n \\
G(x) &= \sum_{n=0} \frac{g_n}{n!} x^n \\
H(x) &= \sum_{n=1} \frac{g_n}{(n-1)!} x^n
\end{align}
$$

Substituting into the equation above gives $CG = H$. After using [Polynomial Inversion](../poly/elementary-func.md#polynomial-inversion), solve for $C(x)$ via convolution.

#### Method 3: Polynomial exp

Another approach is to use the [combinatorial meaning of polynomial exp in EGF](../poly/egf.md#combinatorial-meaning-of-polynomial-exp-in-egf). Let the EGFs of labeled connected graphs and simple graphs be $C(x)$ and $G(x)$ respectively. Then they have the following relationship:

$$
\begin{align}
\exp(C(x)) &= G(x) \\
C(x) &= \ln(G(x))
\end{align}
$$

Solve for $C(x)$ using [Polynomial ln](../poly/elementary-func.md#polynomial-logarithm-and-exponential-functions).

## Labeled Eulerian Graphs and Bipartite Graphs

### Example Problem "SPOJ KPGRAPHS" Counting Graphs

???+ note "Example Problem [「SPOJ KPGRAPHS」 Counting Graphs](http://www.spoj.com/problems/KPGRAPHS/)"
    Problem Statement: Find the number of labeled graphs with $n$ nodes satisfying the following properties ($n \leq 1000$):
    
    -   Connected graphs [A001187](https://oeis.org/A001187).
    -   Eulerian graphs [A033678](https://oeis.org/A033678).
    -   Bipartite graphs [A047864](https://oeis.org/A047864).

This problem limits the code length, so polynomial templates cannot be used directly, but generating functions can still help us analyze it.

The previous example already solved the connected graph problem. Now consider Eulerian graphs. Note that the methods for counting connected graphs can be generalized to labeled connected graphs satisfying any property. For example, we can replace $g_n$ in the connected graph recurrence formula with the number of graphs where all vertex degrees are even; the resulting $c_n$ will be the number of Eulerian graphs.

We encapsulate the recurrence process of POJ 1737 into a "connectivity" function:

```cpp
void ln(Int C[], Int G[]) {
  for (int i = 1; i <= n; ++i) {
    C[i] = G[i];
    for (int j = 1; j <= i - 1; ++j)
      C[i] -= binom[i - 1][j - 1] * C[j] * G[i - j];
  }
}
```

The first two questions can be solved easily:

```cpp
for (int i = 1; i <= n; ++i) G[i] = pow(2, binom[i][2]);
ln(C, G);
for (int i = 1; i <= n; ++i) G[i] = pow(2, binom[i - 1][2]);
ln(E, G);
```

Note that this connectivity recurrence process is actually equivalent to taking the polynomial ln of its EGF. Similarly, we can write an inverse connectivity function, which is equivalent to taking the polynomial exp of its EGF.

```cpp
void exp(Int G[], Int C[]) {
  for (int i = 1; i <= n; ++i) {
    G[i] = C[i];
    for (int j = 1; j <= i - 1; ++j)
      G[i] += binom[i - 1][j - 1] * C[j] * G[i - j];
  }
}
```

Next, we discuss the counting of labeled bipartite graphs.

Let $b_n$ be the number of bipartite graphs with $n$ nodes, and $g_n$ be the number of graphs with $n$ nodes that are 2-colored such that no edges exist between nodes of the same color. Enumerating the number of nodes of one color, we have[^2]:

$$
g_n = \sum_{i=0}^{n} \binom{n}{i}2^{i(n-i)}
$$

[^2]: [PinkRabbit's blog](https://www.luogu.com.cn/blog/PinkRabbit/solution-sp4420) tells us that this sequence can also be optimized using [Chirp Z-Transform](../poly/czt.md).

Next, we establish the relationship between $g_n$ and $b_n$ using two different methods.

#### Method 1: Double Counting

Let $c_{n, k}$ be the number of bipartite graphs with $k$ connected components. It is not difficult to obtain the following relationship:

$$
\begin{align}
b_n &= \sum_{i=1}^{n} c_{n, i} \\
g_n &= \sum_{i=1}^{n} c_{n, i} 2^i 
\end{align}
$$

Comparing the two expressions for $g_n$ and expanding:

$$
\begin{align}
\sum_{i=0}^{n} \binom{n}{i}2^{i(n-i)} &= \sum_{i=1}^{n} c_{n, i} 2^i \\
c_{n, k} &= \sum_{i=1}^{n-1} \binom{n-1}{i-1} c_{i, 1}c_{n-i,k-1}
\end{align}
$$

It is not difficult to obtain the recurrence relation for $b_n$ with a complexity of $O(n^3)$. Further using the Principle of Inclusion-Exclusion, it can be optimized to $O(n^2)$ to pass this problem.

#### Method 2: Connectivity Recurrence

Both Method 2 and Method 3 use connected bipartite graphs $b1_n$ [A001832](https://oeis.org/A001832) to build a bridge between $g_n$ and $b_n$.

Note that for each connected bipartite graph, there are exactly two different coloring methods, corresponding to two different connected 2-colored graphs. Therefore, performing connectivity on $g_n$ yields a sequence that is exactly twice $b1_n$, while $b_n$ is obtained by performing inverse connectivity on $b1_n$.

Therefore:

```cpp
for (int i = 1; i <= n; ++i) {
  G[i] = 0;
  for (int j = 0; j < i + 1; ++j) G[i] += binom[i][j] * pow(2, j * (i - j));
}
ln(B1, G);
for (int i = 1; i <= n; ++i) B1[i] /= 2;
exp(B, B1);
```

The complexity of both recurrences is $O(n^2)$, which can pass this problem.

#### Method 3: Polynomial exp

We note that we can also understand the above recurrence process using EGF.

Let $G(x)$ be the EGF of $g_n$, $B1(x)$ be the EGF of $b1_n$, and $B(x)$ be the EGF of $b_n$. Applying the method from approach 2, we have:

$$
\begin{align}
G(x) &= \exp(2B1(x)) \\
B(x) &= \exp(B1(x))  \\
     &= \exp(\frac{\ln{G(x)}}{2}) \\
     &= \sqrt{G}
\end{align}
$$

Differentiating both sides of the equation and comparing coefficients, we can obtain an easy-to-code recurrence formula to solve the problem. Note that Method 2 and Method 3 are essentially the same, and generally, Method 3 can achieve better time complexity.

$$
\begin{align}
B_n^2 &= G  \\
2B_nB_n' &= G' 
\end{align}
$$

??? note "Reference Code"
    ```cpp
    #include <iostream>
    using namespace std;

    using LL = long long;
    constexpr int MOD = int(1e9) + 7;

    // <<= '2. Number Theory .,//{
    namespace NT {
    void INC(int& a, int b) {
      a += b;
      if (a >= MOD) a -= MOD;
    }

    int sum(int a, int b) {
      a += b;
      if (a >= MOD) a -= MOD;
      return a;
    }

    void DEC(int& a, int b) {
      a -= b;
      if (a < 0) a += MOD;
    }

    int dff(int a, int b) {
      a -= b;
      if (a < 0) a += MOD;
      return a;
    }

    void MUL(int& a, int b) { a = (LL)a * b % MOD; }

    int pdt(int a, int b) { return (LL)a * b % MOD; }

    int _I(int b) {
      int a = MOD, x1 = 0, x2 = 1, q;
      while (1) {
        q = a / b, a %= b;
        if (!a) return x2;
        DEC(x1, pdt(q, x2));

        q = b / a, b %= a;
        if (!b) return x1;
        DEC(x2, pdt(q, x1));
      }
    }

    void DIV(int& a, int b) { MUL(a, _I(b)); }

    int qtt(int a, int b) { return pdt(a, _I(b)); }

    int pow(int a, LL b) {
      int c(1);
      while (b) {
        if (b & 1) MUL(c, a);
        MUL(a, a), b >>= 1;
      }
      return c;
    }

    template <class T>
    T pow(T a, LL b) {
      T c(1);
      while (b) {
        if (b & 1) c *= a;
        a *= a, b >>= 1;
      }
      return c;
    }

    template <class T>
    T pow(T a, int b) {
      return pow(a, (LL)b);
    }

    struct Int {
      int val;

      operator int() const { return val; }

      Int(int _val = 0) : val(_val) {
        val %= MOD;
        if (val < 0) val += MOD;
      }

      Int(LL _val) : val(_val) {
        _val %= MOD;
        if (_val < 0) _val += MOD;
        val = _val;
      }

      Int& operator+=(const int& rhs) {
        INC(val, rhs);
        return *this;
      }

      Int operator+(const int& rhs) const { return sum(val, rhs); }

      Int& operator-=(const int& rhs) {
        DEC(val, rhs);
        return *this;
      }

      Int operator-(const int& rhs) const { return dff(val, rhs); }

      Int& operator*=(const int& rhs) {
        MUL(val, rhs);
        return *this;
      }

      Int operator*(const int& rhs) const { return pdt(val, rhs); }

      Int& operator/=(const int& rhs) {
        DIV(val, rhs);
        return *this;
      }

      Int operator/(const int& rhs) const { return qtt(val, rhs); }

      Int operator-() const { return MOD - *this; }
    };

    }  // namespace NT

    using namespace NT;

    constexpr int N = int(1e3) + 9;
    Int binom[N][N], C[N], E[N], B[N], B1[N], G[N];
    int n;

    void ln(Int C[], Int G[]) {
      for (int i = 1; i <= n; ++i) {
        C[i] = G[i];
        for (int j = 1; j <= i - 1; ++j)
          C[i] -= binom[i - 1][j - 1] * C[j] * G[i - j];
      }
    }

    void exp(Int G[], Int C[]) {
      for (int i = 1; i <= n; ++i) {
        G[i] = C[i];
        for (int j = 1; j <= i - 1; ++j)
          G[i] += binom[i - 1][j - 1] * C[j] * G[i - j];
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);

      n = 1000;
      for (int i = 0; i < n + 1; ++i) {
        binom[i][0] = 1;
        for (int j = 0; j < i; ++j)
          binom[i][j + 1] = binom[i - 1][j] + binom[i - 1][j + 1];
      }

      for (int i = 1; i <= n; ++i) G[i] = pow(2, binom[i][2]);
      ln(C, G);
      for (int i = 1; i <= n; ++i) G[i] = pow(2, binom[i - 1][2]);
      ln(E, G);
      for (int i = 1; i <= n; ++i) {
        G[i] = 0;
        for (int j = 0; j < i + 1; ++j) G[i] += binom[i][j] * pow(2, j * (i - j));
      }
      ln(B1, G);
      for (int i = 1; i <= n; ++i) B1[i] /= 2;
      exp(B, B1);

      int T;
      cin >> T;
      while (T--) {
        cin >> n;
        cout << "Connected: " << C[n] << '\n'
             << "Eulerian: " << E[n] << '\n'
             << "Bipartite: " << B[n] << "\n\n";
      }
    }
    ```

### Practice Problems

-   [UOJ Goodbye Jihai D. New Year's Chase](https://uoj.ac/contest/50/problem/498)
-   [BZOJ 3864. Big Friend and Multi-way Tree](https://hydro.ac/p/bzoj-P3864)
-   [BZOJ 2863. Angry Head of State](https://hydro.ac/p/bzoj-P2863)
-   [Luogu P6295. Labeled DAG Counting](https://www.luogu.com.cn/problem/P6295)
-   [LOJ 6569. Cactus Counting](https://loj.ac/p/6569)
-   [LOJ 6570. Caterpillar Counting](https://loj.ac/p/6570)
-   [Luogu P5434. Labeled Desert Counting](https://www.luogu.com.cn/problem/P5434)
-   [Luogu P3343. [ZJOI2015] Fantasy Land After the Earthquake](https://www.luogu.com.cn/problem/P3343)
-   [HDU 5279. YJC plays Minecraft](https://acm.hdu.edu.cn/showproblem.php?pid=5279)
-   [Luogu P7364. Labeled Bipartite Graph Counting](https://www.luogu.com.cn/problem/P7364)
-   [Luogu P5827. Biconnected Graph Counting](https://www.luogu.com.cn/problem/P5827)
-   [Luogu P5828. Edge-Biconnected Graph Counting](https://www.luogu.com.cn/problem/P5828)
-   [Luogu P6596. How Many of Them](https://www.luogu.com.cn/problem/P6596)
-   [Luogu U152448. Labeled Strongly Connected Graph Counting](https://www.luogu.com.cn/problem/U152448)
-   [Project Euler 434. Rigid graphs](https://projecteuler.net/problem=434)

## Riddell's Formula

The aforementioned usage of the `exp` of an EGF is sometimes referred to as Riddell's formula for labeled graphs. The [Euler transform of generating functions](../poly/symbolic-method.md#multiset-construction-of-sets) is sometimes also called Riddell's formula for unlabeled graphs; the latter first appeared in Euler's research on partition numbers. In addition to solving graph theory counting problems, it also appears in the complete knapsack problem.

For a given sequence $a_i$ and its corresponding OGF $A(x)$, the Euler transform of $A(x)$ is defined as:

$$
\begin{align}
\mathcal{E}(A(x)) &= \prod_{i} (1-x^i)^{-a_i}  \\
                  &= \exp (\sum_{i} \frac{A(x^i)}{i})  
\end{align}
$$

Let $b_i$ be the coefficients of $\mathcal{E}(A(x))$, and define an auxiliary array $c_i = \sum_{d|i} d a_d$. Then we have the recurrence relation:

$$
n b_n = c_n + \sum_{i=1}^{n-1} c_i b_{n-i}
$$

## Unlabeled Trees

### Example Problem "SPOJ PT07D" Let us count 1 2 3

???+ note "Example Problem [SPOJ PT07D: Let us count 1 2 3](https://www.spoj.com/problems/PT07D/)"
    Problem Statement: Find the number of trees with $n$ nodes satisfying the following properties:
    
    -   Labeled rooted trees [A000169](https://oeis.org/A000169).
    -   Labeled unrooted trees [A000272](https://oeis.org/A000272).
    -   Unlabeled rooted trees [A000081](https://oeis.org/A000081).
    -   Unlabeled unrooted trees [A000055](https://oeis.org/A000055).

#### Rooted Trees

The labeled case has been solved previously. Now, consider unlabeled rooted trees. Let their OGF be $F(x)$. Applying the Euler transform, we get:

$$
F(x) = x\mathcal{E}(F(x))
$$

The coefficients can be extracted accordingly.

#### Unrooted Trees

Consider inclusion-exclusion: we subtract the cases where the root is not the centroid from the rooted tree counts, while discussing the parity of $n$.

When $n$ is odd:

There must exist a subtree of size $\geq \left\lceil \frac{n}{2}\right\rceil$. Enumerating the size of this subtree gives:

$$
g_n = f_n - \sum_{i=\left\lceil\frac{n}{2}\right\rceil}^{n-1} f_i f_{n-i}
$$

When $n$ is even:

Note that when there are two centroids, the process above only subtracts the case once, so we must also subtract:

$$
g_n = f_n - \sum_{i=\frac{n}{2}+1}^{n-1} f_i f_{n-i} - \binom{f_{\frac{n}{2}}}{2}
$$

### Example Problem "Luogu P5900" Unlabeled Unrooted Tree Counting

???+ note "Example Problem [Luogu P5900: Unlabeled Unrooted Tree Counting](https://www.luogu.com.cn/problem/P5900)"
    Problem Statement: Find the number of unlabeled unrooted trees with $n$ nodes ($n \leq 200000$).

For larger data ranges, the approach is the same; use polynomial templates after the Euler transform.

## Unlabeled Simple Graphs

### Example Problem "SGU 282. Isomorphism" Isomorphism

???+ note "Example Problem [SGU 282: Isomorphism](https://codeforces.com/problemsets/acmsguru/problem/99999/282)"
    Problem Statement: Find the number of ways to color the edges of an unlabeled complete graph with $n$ nodes using $m$ colors.

Note that when $m = 2$, the object being sought is the unlabeled simple graph [A000088](https://oeis.org/A000088). Considering Polya Enumeration Theorem:

$$
\frac{1}{|G|}\sum_{g\in G} m^{c(g)}
$$

In this problem, the permutation group $G$ is the edge permutation group generated by the $n$-th order symmetric group of the vertices. However, the brute-force approach has an enumeration complexity of $O(n!)$, which is too slow to pass.

Consider classifying by the cycle structure of the permutations. Each cycle structure corresponds to a partition of the number. We use `dfs()` to generate partitions. The problem then reduces to finding the number of permutations $w(p)$ corresponding to each partition $p$ and the number of cycles $c(p)$ in each class of permutations. The answer is:

$$
\frac{1}{|G|} \sum_{p \in P} w(p) m^{c(p)}
$$

Consider $w(p)$. Each partition corresponds to a cyclic permutation, and the order between partitions of the same size does not matter. Thus, we have:

$$
w(p) = \frac{n!}{\prod_{i}(p_i)\prod_{i}(q_i!)} 
$$

Here $q_i$ denotes the number of times a partition of size $i$ appears in $p$.

Consider $c(p)$. The cycles of the point set affected by $p$ are simply $|p|$, but the problem involves edge coloring, so we must also consider the edge permutation group generated by the vertex permutation.

If an edge connects two vertices in the same cycle, let the cycle size be $p_i$. The number of cycles generated by the edge is exactly $\left\lfloor \frac{p_i}{2} \right\rfloor$.

If an edge connects two vertices in two different cycles, let their sizes be $p_i$ and $p_j$. The length of each cycle segment is $\operatorname{lcm}(p_i, p_j)$. Thus, the number of cycles generated by the edge is exactly $\frac{p_i p_j}{\operatorname{lcm}(p_i, p_j)} = \gcd(p_i, p_j)$.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <vector>
    using namespace std;

    using LL = long long;
    int MOD = int(1e9) + 7;

    namespace NT {
    void INC(int& a, int b) {
      a += b;
      if (a >= MOD) a -= MOD;
    }

    int sum(int a, int b) {
      a += b;
      if (a >= MOD) a -= MOD;
      return a;
    }

    void DEC(int& a, int b) {
      a -= b;
      if (a < 0) a += MOD;
    }

    int dff(int a, int b) {
      a -= b;
      if (a < 0) a += MOD;
      return a;
    }

    void MUL(int& a, int b) { a = (LL)a * b % MOD; }

    int pdt(int a, int b) { return (LL)a * b % MOD; }

    int _I(int b) {
      int a = MOD, x1 = 0, x2 = 1, q;
      while (1) {
        q = a / b, a %= b;
        if (!a) return x2;
        DEC(x1, pdt(q, x2));

        q = b / a, b %= a;
        if (!b) return x1;
        DEC(x2, pdt(q, x1));
      }
    }

    void DIV(int& a, int b) { MUL(a, _I(b)); }

    int qtt(int a, int b) { return pdt(a, _I(b)); }

    int pow(int a, LL b) {
      int c(1);
      while (b) {
        if (b & 1) MUL(c, a);
        MUL(a, a), b >>= 1;
      }
      return c;
    }

    template <class T>
    T pow(T a, LL b) {
      T c(1);
      while (b) {
        if (b & 1) c *= a;
        a *= a, b >>= 1;
      }
      return c;
    }

    template <class T>
    T pow(T a, int b) {
      return pow(a, (LL)b);
    }

    struct Int {
      int val;

      operator int() const { return val; }

      Int(int _val = 0) : val(_val) {
        val %= MOD;
        if (val < 0) val += MOD;
      }

      Int(LL _val) : val(_val) {
        _val %= MOD;
        if (_val < 0) _val += MOD;
        val = _val;
      }

      Int& operator+=(const int& rhs) {
        INC(val, rhs);
        return *this;
      }

      Int operator+(const int& rhs) const { return sum(val, rhs); }

      Int& operator-=(const int& rhs) {
        DEC(val, rhs);
        return *this;
      }

      Int operator-(const int& rhs) const { return dff(val, rhs); }

      Int& operator*=(const int& rhs) {
        MUL(val, rhs);
        return *this;
      }

      Int operator*(const int& rhs) const { return pdt(val, rhs); }

      Int& operator/=(const int& rhs) {
        DIV(val, rhs);
        return *this;
      }

      Int operator/(const int& rhs) const { return qtt(val, rhs); }

      Int operator-() const { return MOD - *this; }
    };

    }  // namespace NT

    using namespace NT;

    constexpr int N = int(5e1) + 9;
    Int Fact[N];
    vector<vector<int>> Partition;
    vector<int> cur;
    int n, m;

    void gen(int n = ::n, int s = 1) {
      if (!n) {
        Partition.push_back(cur);
      } else if (n >= s) {
        cur.push_back(s);
        gen(n - s, s);
        cur.pop_back();
        gen(n, s + 1);
      }
    }

    Int w(const vector<int> P) {
      Int z = Fact[n];
      int c = 0, l = P.front();

      for (auto p : P) {
        z /= p;
        if (p != l) {
          z /= Fact[c];
          l = p;
          c = 1;
        } else {
          ++c;
        }
      }

      z /= Fact[c];
      return z;
    }

    int gcd(int x, int y) { return y ? gcd(y, x % y) : x; }

    int c(const vector<int> P) {
      int z = 0;
      for (int i = 0; i < P.size(); ++i) {
        z += P[i] / 2;
        for (int j = 0; j < i; ++j) z += gcd(P[i], P[j]);
      }
      return z;
    }

    int main() {
      cin >> n >> m >> MOD;
      Fact[0] = 1;
      for (int i = 1; i <= n; ++i) Fact[i] = Fact[i - 1] * i;

      gen();

      Int res = 0;
      for (auto P : Partition) {
        res += w(P) * pow(m, c(P));
      }
      res /= Fact[n];
      cout << res << endl;
    }
    ```

## Practice Problems

-   [CodeForces 438 E. The Child and Binary Tree](https://codeforces.com/problemset/problem/438/E)
-   [Luogu P5448. [THUPC2018] Good Graph Counting](https://www.luogu.com.cn/problem/P5448)
-   [Luogu P5818. [JSOI2011] Isomer Counting](https://www.luogu.com.cn/problem/P5818)
-   [Luogu P6597. Alkene Counting](https://www.luogu.com.cn/problem/P6597)
-   [Luogu P6598. Alkane Counting](https://www.luogu.com.cn/problem/P6598)
-   [Luogu P4128. [SHOI2006] Colored Graphs](https://www.luogu.com.cn/problem/P4128)
-   [Luogu P4727. [HNOI2009] Graph Isomorphism Counting](https://www.luogu.com.cn/problem/P4727)
-   [AtCoder Beginner Contest 222 H. Binary Tree](https://atcoder.jp/contests/abc222/tasks/abc222_h)
-   [AtCoder Beginner Contest 284 Ex. Count Unlabeled Graphs](https://atcoder.jp/contests/abc284/tasks/abc284_h)
-   [Luogu P4708. Drawing](https://www.luogu.com.cn/problem/P4708)
-   [Luogu P7592. Counting Trees (2021 CoE-II E)](https://www.luogu.com.cn/problem/P7592)
-   [Luogu P5206. [WC2019] Counting Trees](https://www.luogu.com.cn/problem/P5206)

## References

1.  [WC2015, Gu Yuzhou's Camper Exchange Material: Graphical Enumeration](https://github.com/lychees/ACM-Training/blob/master/Note/%E5%86%AC%E4%BB%A4%E8%90%A5/2015/%E9%A1%BE%E6%98%B1%E6%B4%B2%E8%90%A5%E5%91%98%E4%BA%A4%E6%B5%81%E8%B5%84%E6%96%99%20Graphical%20Enumeration.pdf)
2.  [WC2019, Generating Functions, Polynomial Algorithms, and Graph Counting](https://github.com/lychees/ACM-Training/tree/master/Note/%E5%86%AC%E4%BB%A4%E8%90%A5/2019/d4)
3.  [Counting labeled graphs - Algorithms for Competitive Programming](https://cp-algorithms.com/combinatorics/counting_labeled_graphs.html)
4.  [Graphical Enumeration Paperback, Frank Harary, Edgar M. Palmer](https://github.com/lychees/ACM-Training/blob/master/Note/Book/)
5.  [The encyclopedia of integer sequences, N. J. A. Sloane, Simon Plouffe](https://github.com/lychees/ACM-Training/blob/master/Note/Book/The%20encyclopedia%20of%20integer%20sequences%20\(N.%20J.A.%20Sloane%2C%20Simon%20Plouffe\).pdf)
6.  [Combinatorial Problems and Exercises, László Lovász](https://github.com/lychees/ACM-Training/blob/master/Note/Book/Combinatorial%20Problems%20and%20Exercises_L%C3%A1szl%C3%B3%20Lov%C3%A1sz.pdf)
7.  [Graph Theory and Additive Combinatorics](https://yufeizhao.com/gtacbook/)
