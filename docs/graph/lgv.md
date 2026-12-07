## Overview

The Lindström–Gessel–Viennot lemma, or LGV lemma, is a powerful tool used to solve problems such as counting non-intersecting paths in a Directed Acyclic Graph (DAG).

Prerequisites: Basic concepts in [Graph Theory](./concept.md), [Matrices](../math/linear-algebra/matrix.md), and [Calculating Determinants via Gaussian Elimination](../math/numerical/gauss.md).

The LGV lemma is only applicable to **Directed Acyclic Graphs (DAGs)**.

## Definition

Let $\omega(P)$ denote the product of the weights of all edges in path $P$. (When counting paths, edge weights can be set to $1$. In fact, edge weights can also be generating functions.)

Let $e(u, v)$ denote the sum of $\omega(P)$ for **every** path $P$ from $u$ to $v$, i.e., $e(u, v)=\sum\limits_{P:u\rightarrow v}\omega(P)$.

Let $A$ be a subset of vertices in the DAG, with size $n$, representing the set of starting points.

Let $B$ be a subset of vertices in the DAG, also with size $n$, representing the set of ending points.

A set of non-intersecting paths $S$ from $A$ to $B$ is defined as: $S_i$ is a path from $A_i$ to $B_{\sigma(S)_i}$ (where $\sigma(S)$ is a permutation), such that for any $i \neq j$, $S_i$ and $S_j$ share no common vertices.

Let $t(\sigma)$ denote the number of inversions in the permutation $\sigma$.

## Lemma

$$
M = \begin{bmatrix}e(A_1,B_1)&e(A_1,B_2)&\cdots&e(A_1,B_n)\\
e(A_2,B_1)&e(A_2,B_2)&\cdots&e(A_2,B_n)\\
\vdots&\vdots&\ddots&\vdots\\
e(A_n,B_1)&e(A_n,B_2)&\cdots&e(A_n,B_n)\end{bmatrix}
$$

$$
\det(M)=\sum\limits_{S:A\rightarrow B}(-1)^{t(\sigma(S))}\prod\limits_{i=1}^n \omega(S_i)
$$

where $\sum\limits_{S:A\rightarrow B}$ denotes the sum over every set of non-intersecting paths $S$ from $A$ to $B$ satisfying the conditions above.

### Proof

From the definition of a determinant, we have:

$$
\begin{align}
\det(M)&=\sum_{\sigma}(-1)^{t(\sigma)}\prod_{i=1}^n e(A_i,B_{\sigma(i)})\\
&=\sum_{\sigma}(-1)^{t(\sigma)}\prod_{i=1}^n \sum_{P:A_i\to B_{\sigma(i)}} \omega(P)
\end{align}
$$

Observe that $\prod\limits_{i=1}^n \sum\limits_{P:A_i\to B_{\sigma(i)}} \omega(P)$ is actually the sum of $\omega(P)$ for all path groups $P$ from $A$ to $B$ with permutation $\sigma$.

$$
\begin{align}
&\sum_{\sigma}(-1)^{t(\sigma)}\prod_{i=1}^n \sum_{P:A_i\to B_{\sigma(i)}} \omega(P)\\
=&\sum_{\sigma}(-1)^{t(\sigma)}\sum_{P=\sigma}\omega(P)\\
=&\sum_{P:A\to B}(-1)^{t(\sigma)}\prod_{i=1}^n \omega(P_i)
\end{align}
$$

Here $P$ is an arbitrary path group.

Let $U$ be the set of non-intersecting path groups, and $V$ be the set of intersecting path groups.

$$
\begin{align}
&\sum_{P:A\to B}(-1)^{t(\sigma)}\prod_{i=1}^n \omega(P_i)\\
=&\sum_{U:A\to B}(-1)^{t(U)}\prod_{i=1}^n \omega(U_i)+\sum_{V:A\to B}(-1)^{t(V)}\prod_{i=1}^n \omega(V_i)
\end{align}
$$

Suppose $P$ contains an intersecting path group $P_i: a_1 \to u \to b_1$ and $P_j: a_2 \to u \to b_2$. Then there must exist a corresponding intersecting path group $P_i'= a_1 \to u \to b_2$ and $P_j'= a_2 \to u \to b_1$, where all other paths in $P'$ are identical to $P$. We have $\omega(P)=\omega(P')$ and $t(P)=t(P') \pm 1$.

Therefore, we have $\sum\limits_{V:A\to B}(-1)^{t(\sigma)}\prod\limits_{i=1}^n \omega(V_i)=0$.

Thus, $\det(M)=\sum\limits_{U:A\to B}(-1)^{t(U)}\prod\limits_{i=1}^n \omega(U_i)$.

Q.E.D.[^1]

## Example Problems

???+ note "Example 1 [CF348D Turtles](https://codeforces.com/contest/348/problem/D)"
    Problem Statement: There is an $n \times m$ grid, where some cells are passable and others are not. A turtle can only move from $(x, y)$ to $(x+1, y)$ or $(x, y+1)$. Find the number of non-intersecting paths from $(1, 1)$ to $(n, m)$ modulo $10^9+7$. $2 \le n, m \le 3000$.

This is a direct application of the LGV lemma. Considering all valid paths, any path starting from $(1,1)$ must pass through $A=\{(1,2), (2,1)\}$, and any path reaching the destination must pass through $B=\{(n-1, m), (n, m-1)\}$. Thus, $A$ and $B$ can be chosen immediately. Applying the LGV lemma, the answer is:

$$
\begin{vmatrix}
f(a_1, b_1) & f(a_1, b_2) \\
f(a_2, b_1) & f(a_2, b_2)
\end{vmatrix} = f(a_1, b_1)\times f(a_2, b_2) - f(a_1, b_2)\times f(a_2, b_1)
$$

where $f(a, b)$ is the number of paths from $a$ to $b$ in the graph. The path counting problem with obstacles can be solved directly using $O(nm)$ DP, making $f$ easy to compute. The final complexity is $O(nm)$.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <string>

    using namespace std;

    using ll = long long;
    constexpr int MOD = 1e9 + 7;
    constexpr int SIZE = 3010;

    string board[SIZE];
    int dp[SIZE][SIZE];

    int f(int x1, int y1, int x2, int y2) {
      memset(dp, 0, sizeof dp);

      dp[x1][y1] = board[x1][y1] == '.';
      for (int i = 1; i <= x2; i++) {
        for (int j = 1; j <= y2; j++) {
          if (board[i][j] == '#') {
            continue;
          }
          dp[i][j] = (dp[i][j] + dp[i - 1][j]) % MOD;
          dp[i][j] = (dp[i][j] + dp[i][j - 1]) % MOD;
        }
      }
      return dp[x2][y2] % MOD;
    }

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);

      int n, m;
      cin >> n >> m;

      for (int i = 1; i <= n; i++) {
        cin >> board[i];
        board[i] = " " + board[i];
      }

      ll f11 = f(1, 2, n - 1, m);
      ll f12 = f(1, 2, n, m - 1);
      ll f21 = f(2, 1, n - 1, m);
      ll f22 = f(2, 1, n, m - 1);

      ll ans = ((f11 * f22) % MOD - (f12 * f21) % MOD + MOD) % MOD;
      cout << ans << '\n';

      return 0;
    }
    ```

???+ note "Example 2 [HDU 5852 Intersection is not allowed!](https://acm.hdu.edu.cn/showproblem.php?pid=5852)"
    Problem Statement: There is an $n \times n$ grid. A piece can only move from $(x, y)$ to $(x, y+1)$ or $(x+1, y)$. There are $k$ pieces. Initially, the $i$-th piece is at $(1, a_i)$, and it must reach $(n, b_i)$. The paths must be pairwise non-intersecting. Find the number of ways modulo $10^9+7$. $1 \le n \le 10^5$, $1 \le k \le 100$, given $1 \le a_1 < a_2 < \dots < a_k \le n$ and $1 \le b_1 < b_2 < \dots < b_k \le n$.

Observe that if the paths are non-intersecting, they must connect $a_i$ to $b_i$. Therefore, in the LGV lemma, we must have $\sigma(S)_i=i$, so there is no need to consider the sign of the permutation. Set edge weights to $1$ and apply the lemma directly.

The number of paths from $(1, a_i)$ to $(n, b_j)$ is equivalent to choosing $n-1$ downward steps out of $n-1+b_j-a_i$ total steps, so $e(A_i, B_j)=\binom{n-1+b_j-a_i}{n-1}$.

The determinant can be calculated using Gaussian elimination.

The complexity is $O(n+k(k^2 + \log p))$, where $\log p$ is the complexity of calculating the modular inverse.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>

    using ll = long long;

    constexpr int K = 105;
    constexpr int N = 100005;
    constexpr int mod = 1e9 + 7;

    int T, n, k, a[K], b[K], fact[N << 1], m[K][K];

    int qpow(int x, int y) {
      int out = 1;
      while (y) {
        if (y & 1) out = (ll)out * x % mod;
        x = (ll)x * x % mod;
        y >>= 1;
      }
      return out;
    }

    int c(int x, int y) {
      return (ll)fact[x] * qpow(fact[y], mod - 2) % mod *
             qpow(fact[x - y], mod - 2) % mod;
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      fact[0] = 1;
      for (int i = 1; i < N * 2; ++i) fact[i] = (ll)fact[i - 1] * i % mod;

      cin >> T;

      while (T--) {
        cin >> n >> k;

        for (int i = 1; i <= k; ++i) cin >> a[i];
        for (int i = 1; i <= k; ++i) cin >> b[i];

        for (int i = 1; i <= k; ++i) {
          for (int j = 1; j <= k; ++j) {
            if (a[i] <= b[j])
              m[i][j] = c(b[j] - a[i] + n - 1, n - 1);
            else
              m[i][j] = 0;
          }
        }

        for (int i = 1; i < k; ++i) {
          if (!m[i][i]) {
            for (int j = i + 1; j <= k; ++j) {
              if (m[j][i]) {
                std::swap(m[i], m[j]);
                break;
              }
            }
          }
          if (!m[i][i]) continue;
          int inv = qpow(m[i][i], mod - 2);
          for (int j = i + 1; j <= k; ++j) {
            if (!m[j][i]) continue;
            int mul = (ll)m[j][i] * inv % mod;
            for (int p = i; p <= k; ++p) {
              m[j][p] = (m[j][p] - (ll)m[i][p] * mul % mod + mod) % mod;
            }
          }
        }

        int ans = 1;

        for (int i = 1; i <= k; ++i) ans = (ll)ans * m[i][i] % mod;

        cout << ans << '\n';
      }

      return 0;
    }
    ```

## References

[^1]: The proof is sourced from [Zhihu - Proof of the LGV Lemma](https://zhuanlan.zhihu.com/p/517819133)
