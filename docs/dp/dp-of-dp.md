author: Hope666666

## Introduction

This article will introduce the concept of "DP on DP" (also known as DP squared or DP over DP), and demonstrate how to apply it to specific problems through two examples.

## Concept

"DP on DP" refers to an algorithmic technique where the subproblem-solving process of a dynamic programming algorithm (which is itself typically a DP) is abstracted into an automaton (a Deterministic Finite Automaton, or DFA), and a new layer of DP is then designed on top of this automaton.

This technique is primarily applied to a class of **sequence counting**, **probability**, or **expectation** problems. A typical problem has the following structure:

-   Given an alphabet $\Sigma$ and a set of "valid sequences" of length $n$ over it, $A\subseteq\Sigma^n$. Depending on the alphabet, the sequences can be binary strings, numeric strings, state sequences, etc.
-   For each specific sequence $s\in\Sigma^n$, dynamic programming can be used to determine whether it is valid (i.e., $s\in A$), compute its weight, or find related values.
-   Ultimately, we want to compute the number of sequences in set $A$, their total weight, expected value, etc.

At this point, enumerating all sequences is infeasible. Therefore, we consider abstracting the process of "determining whether a sequence is valid" (i.e., the inner DP) into a [Deterministic Finite Automaton (DFA)](../misc/fsm.md#deterministic-finite-automaton). Generally, for a fixed sequence $s\in\Sigma^n$, the state function of the inner DP can be expressed as $g(i,x;s)$, which represents the value of a certain quantity after processing the prefix of $s$ of length $i$, with other state components denoted by $x$. Accordingly, the state transition equation of the inner DP is

$$
g(i,\cdot;s) = G(g(i-1,\cdot;s),s_i).
$$

That is, the function $g(i,\cdot;s)$ is uniquely determined by the previous function $g(i-1,\cdot;s)$ and the current character $s_i$. If we view the function $g(i,\cdot;s)$ as a state of the automaton, the state transition equation of the inner DP provides a transition for the automaton. Therefore, the automaton $(Q,\Sigma,\delta,q_0,F)$ corresponding to the inner DP has the following structure:

-   The state set $Q$ is the set of functions $g(i,\cdot;s)$ corresponding to all possible $s\in\Sigma^n$ and $i=0,1,\cdots,n$;
-   The transition function $\delta:Q\times\Sigma\to Q$ is given by $G$ from the inner DP's state transition equation;
-   The initial state $q_0$ is usually straightforward, corresponding to the initial state of the inner DP;
-   The set of accepting states $F$ corresponds to all valid sequences $s\in A$.

The function $g(i,\cdot;s)$ itself can be quite complex. Therefore, when solving specific problems, it is usually necessary to use [State Compression](./state.md) or combine it with DFA minimization to compress the state space. This is also the main reason why DP on DP can significantly reduce time and space complexities compared to brute-force DP.

After abstracting the inner DP into a DFA, we can design a new DP on this DFA to solve the original problem, which is the outer DP. For ease of presentation, let us take a simple counting problem as an example. The state function of the outer DP is defined as $f(i,q)$, representing the number of prefixes of length $i$ that reach state $q\in Q$ in the DFA. Its state transition equation is

$$
f(i,q) = \sum_{c\in\Sigma}\sum_{q'\in Q:\delta(q',c)=q} f(i-1,q').
$$

The initial value is naturally $f(0,q_0)=1$, and the final answer required can usually be easily computed from $\{f(n,q):q\in F\}$. The outer DP is actually a special case of [DP on DAGs](./dag.md).

## Examples

The following two examples will illustrate the general approach of DP on DP in detail.

### Example 1

???+ example "[Hero meet devil](https://www.luogu.com.cn/problem/P10614)"
    Given a string $S$ over the alphabet `ACGT` with $|S|\le 15$. For each $0\leq i \leq |S|$, find the number of strings $T$ of length $m$ over the alphabet `ACGT` such that the length of the Longest Common Subsequence (LCS) between $T$ and $S$ is $i$.
    
    ??? note "Solution"
        We might first think of a DP: let $f_{i,j}$ be the number of ways to form a string $T$ of length $i$ whose LCS with $S$ has length $j$. However, this cannot be transitioned easily because the primary issue is that we do not know which characters correspond to this LCS.
        
        Consider the naive process of finding the LCS. Let $g_{i,j}$ be the length of the LCS between the first $i$ characters of $T$ and the first $j$ characters of $S$. We have
        
        $$
        g_{i,j} = \max\{g_{i-1,j},g_{i,j-1},g_{i-1,j-1}+[T_i=S_j]\}.
        $$
        
        We find that for a fixed $i$, we only need to record the value of each position in the 1D array $g_i$ to accurately maintain the LCS state between $S$ and the prefix of $T$ of length $i$. Since the length of $S$ is at most $15$, this approach is feasible.
        
        Thus, we redefine the state as $f_{i,x}$, representing the number of ways to form $T$ of length $i$ such that the DP array with $S$ (i.e., $g_i$) is in state $x$. This DP seemingly has many states, but since $g_{i,j}-g_{i,j-1}\in\{0,1\}$, we can maintain the difference array of $g_i$, reducing the number of states to $2^{|S|}$.
        
        Now let us consider how to transition. It is easy to see that if we know the array $g_i$ and the character $T_{i+1}$, we can compute $g_{i+1}$ via the naive LCS transitions (i.e., the DP equation above). Thus, the naive LCS becomes the inner DP that assists $f$ in transitioning.
        
        Therefore, we iterate over $T_{i+1}$, compute the transitioned state $x'$ from $x$, and then add $f_{i,x}$ to $f_{i+1,x'}$ to complete the state transition of the outer DP. Finally, letting $\textit{ans}_i$ be the answer for an LCS length of $i$, we iterate over each state $x$ and add $f_{m,x}$ to $\textit{ans}_{\operatorname{popcount}(x)}$.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstring>
        #include <iostream>
        #include <string>
        using namespace std;
        
        const int MOD = 1e9 + 7;
        const int MAXN = 100;
        
        int T, a[MAXN + 1], h[MAXN + 1];
        int g[MAXN + 1], m, n;
        int nxt[1 << 16]
               [4];  // State transition table: nxt[mask][ch] represents the new state after appending ch to mask
        int f[1001]
             [1 << 16];  // DP array: f[i][mask] represents the number of ways for length i at state mask
        int ans[MAXN +
                1];  // Final answer: ans[i] represents the number of ways when length is m and contains i matching positions
        
        void add(int &x, int y) { x = (x + y) % MOD; }
        
        int calc(int mask, int x) {  // Given the current mask state and current character
                                     // x (0~3), return the new state
          int res = 0;
          for (int i = 0; i < n; ++i) g[i + 1] = g[i] + ((mask >> i) & 1);
        
          for (int i = 1; i <= n; ++i) {
            if (a[i] == x)
              h[i] = g[i - 1] + 1;
            else
              h[i] = max(h[i - 1], g[i]);
          }
        
          for (int i = 1; i <= n; ++i)
            if (h[i] > h[i - 1]) res |= (1 << (i - 1));
        
          return res;
        }
        
        int popcount(int x) {  // Count the number of 1s in mask (i.e., how many positions are matched)
          int res = 0;
          while (x) {
            res += x & 1;
            x >>= 1;
          }
          return res;
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr);
        
          cin >> T;
          while (T--) {
            string S;
            cin >> S >> m;
            n = S.length();
        
            memset(f, 0, sizeof(f));
            memset(ans, 0, sizeof(ans));
            memset(a, 0, sizeof(a));
        
            for (int i = 0; i < n; ++i) {
              if (S[i] == 'A') a[i + 1] = 0;
              if (S[i] == 'C') a[i + 1] = 1;
              if (S[i] == 'G') a[i + 1] = 2;
              if (S[i] == 'T') a[i + 1] = 3;
            }
        
            int lim = (1 << n);
            for (int i = 0; i < lim; ++i)
              for (int j = 0; j < 4; ++j) nxt[i][j] = calc(i, j);
        
            f[0][0] = 1;
            for (int i = 0; i < m; ++i)
              for (int j = 0; j < lim; ++j)
                if (f[i][j])
                  for (int k = 0; k < 4; ++k) add(f[i + 1][nxt[j][k]], f[i][j]);
        
            for (int i = 0; i < lim; ++i) add(ans[popcount(i)], f[m][i]);
        
            for (int i = 0; i <= n; ++i) cout << ans[i] << '\n';
          }
        
          return 0;
        }
        ```

### Example 2

???+ example "[[ZJOI2019] Mahjong](https://loj.ac/p/3042)"
    Suppose there are $n$ distinct tile ranks in Mahjong, with $4$ tiles for each rank. A meld is defined as three consecutive tiles of ranks $i, i+1, i+2$ (a sequence/chow) or three identical tiles of rank $i, i, i$ (a triplet/pung), and a pair is two identical tiles of rank $i, i$. A Mahjong tile sequence is defined as winning (Mahjong) if and only if it (viewed as a multiset) can be partitioned into four melds and one pair, or seven distinct pairs. Given an initial hand of $13$ tiles, the remaining $4n-13$ tiles are shuffled uniformly at random and drawn one by one. What is the expected number of additional tiles to be drawn until there exists a winning subsegment of tiles? Output the answer modulo $998244353$.
    
    ??? note "Solution"
        First, for a hand of tiles, we only need to consider the count of each tile rank rather than their order. Therefore, for any prefix of a tile hand, we can convert it into a sequence of length $n$ where each position is an integer between $0$ and $4$. Initially, the count of the $i$-th tile is $a_i$, which restricts the $i$-th number $x_i$ in the sequence to be an integer within $[a_i, 4]$. Note that the converted sequence does not consider the order of drawing, but the sequence of Mahjong tiles in the problem does.
        
        Let $X$ be the minimum number of draws required to win. Directly computing the expectation $\mathbf E[X]$ is difficult, so we can consider the following transformation. Let $h_i$ be the number of ways to choose $i$ tiles from the remaining tiles (different instances of the same tile rank are treated as distinct) such that the hand **does not win**. In the corresponding tile sequence, these $i$ tiles must appear before the remaining $(4n-13-i)$ tiles, but since the relative order among these $i$ tiles and the remaining $(4n-13-i)$ tiles is arbitrary, the number of tile sequences where drawing only the first $i$ tiles does not win is
        
        $$
        h_i\cdot i!(4n-13-i)!.
        $$
        
        Since the total number of tile sequences is $(4n-13)!$, the probability of not winning after drawing only the first $i$ tiles is
        
        $$
        \mathbf P[X>i] = \dfrac{h_i\cdot i!(4n-13-i)!}{(4n-13)!}.
        $$
        
        Using the tail sum formula, we can obtain the required expectation:
        
        $$
        \mathbf E[X] = \sum_{i=0}^\infty\mathbf P[X>i] = 1 + \sum_{i=1}^{4n-13}\dfrac{h_i\cdot i!(4n-13-i)!}{(4n-13)!}.
        $$
        
        Thus, the problem reduces to computing $h_i$. We use the DP on DP method to solve this problem.
        
        First, consider the inner DP, which uses dynamic programming to determine whether a (converted) sequence corresponds to a winning hand. The case of seven pairs is relatively easy; we focus on the first winning form. To this end, let $g_{0/1,i,j,k}$ be the maximum number of melds after processing the first $i$ tile ranks, with $j$ groups of $(i-1, i)$ and $k$ single tiles of rank $i$ remaining, and with/without a pair (represented by $0/1$). If we run the DP on a sequence and the resulting $g_{1,n}$ contains a number greater than or equal to $4$, then this sequence is winning.
        
        The state transitions of this DP are quite complex. We discuss them in two steps. First, consider the transitions of $g_{0/1,i}$. This corresponds to adding $x_i$ tiles of rank $i$ to the current hand without forming a new pair, and seeing how the number of melds transitions. Obviously, if we want to get $\ell$ sequences, $j$ items of $(i-1, i)$, and $k$ single tiles of rank $i$ after adding $x_i$ tiles of rank $i$, we should transition from $(g_{0/1,i-1})_{\ell,j}$ (this choice minimizes waste), and use the remaining tiles $(x_i-\ell-j-k)$ to form as many triplets as possible. Exhausting all possibilities yields the following transition equation:
        
        $$
        \tilde G(g_{0/1,i-1}, x_i)_{j,k} = \max\left\{(g_{0/1,i-1})_{\ell,j} + \ell + \left\lfloor\dfrac{x_i-\ell-j-k}{3}\right\rfloor:\ell+j+k\le x_i\right\}.
        $$
        
        Second, consider the case where a pair needs to be formed. When adding $x_i$ tiles of rank $i$, there are three types of transitions:
        
        -   Transition from $g_{0,i-1}$ plus $x_i$ tiles to $g_{0,i}$;
        -   Transition from $g_{1,i-1}$ plus $x_i$ tiles to $g_{1,i}$;
        -   If $x_i\ge 2$, transition from $g_{0,i-1}$ plus $x_i-2$ tiles to $g_{1,i}$.
        
        This gives all transitions for obtaining $g_i$ from $g_{i-1}$ by adding $x_i$ tiles.
        
        Having resolved the state transitions of the inner DP, we can construct the **Mahjong Automaton**. The transitions of the automaton are those of the inner DP above, and we also need to consider how to represent each state of the automaton. Each state corresponds to a possible value of $g_i$, which has three dimensions $(0/1, j, k)$. Because the $(i-1, i)$ and $i$ retained in the dimensions of $j$ and $k$ are used for forming sequences in the future, and three identical sequences can always be reorganized into three triplets, we only need to consider the demand for forming at most $2$ identical sequences. Therefore, each tile type only needs to retain at most $2$, i.e., $j,k\in\{0,1,2\}$. Thus, $g_i$ can be represented as a $2\times 3\times 3$ array. In addition, to maintain the seven-pairs winning hand, we also need to add a counter to each state to represent the maximum number of pairs that can currently be formed.
        
        The value of each element in the array $g_i$ can be in $\{-\infty\}\cup\mathbf N$, but since a number of melds greater than or equal to $4$ constitutes a winning hand, we can cap the value of each element at $4$. Since any winning sequence remains a winning sequence when adding any further tiles, we can use the idea of DFA minimization to compress all winning states into a single state. Therefore, for non-winning states, the value of each position in $g_1$ only needs to consider $\{-\infty\}\cup\{0,1,2,3\}$, while the value of each position in $g_0$ is $\{-\infty\}\cup\{0,1,2,3,4\}$. In implementation, $-\infty$ is represented by $-1$.
        
        Even so, the number of possible states is still quite large, totaling $1+7\times 5^9\times 6^9$. Exhausting all of them is unrealistic. In fact, the vast majority of these possibilities will never actually appear in a Mahjong automaton. To avoid considering non-existent states, we can use a BFS approach, starting from the initial state and expanding states step by step until reaching the winning state. The automaton obtained this way has $N = 2092$ states.
        
        Finally, consider how to run DP on the Mahjong automaton (i.e., the outer DP). Let $f_{i,j,k}$ be the number of ways after processing the first $i$ tile ranks, having drawn a total of $j$ tiles, and reaching state $k$ in the Mahjong automaton. During the transition, we iterate over the number of drawn tiles $0\leq t\leq 4-a_i$, where $a_i$ is the number of tiles of rank $i$ in the initial $13$ tiles. We multiply the previous number of ways by the number of ways to choose $t$ tiles out of $4-a_i$, which is $\dbinom{4-a_i}{t}$, and accumulate them. Formally:
        
        $$
        f_{i,j+t,k'} \gets f_{i,j+t,k'} + \dbinom{4-a_i}{t}f_{i-1,j,k}.
        $$
        
        where $k'=\delta(k,a_i+t)$ represents the state after adding $a_i+t$ tiles to automaton state $k$. After the outer DP finishes, we can compute the number of ways to have drawn $i$ tiles and still not won, which is
        
        $$
        h_i=\sum_{k\notin F} f_{n,i,k},
        $$
        
        where $F$ is the set of winning states. Substituting this into the expression mentioned earlier gives the required expectation.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        #include <iostream>
        #include <map>
        #include <unordered_map>
        using namespace std;
        
        const int N = 100, M = 400, mod = 998244353;
        
        int n, m, a[N + 5], fact[M + 5], inv[M + 5];
        
        inline int C(int x, int y) {
          return 1LL * fact[x] * inv[y] % mod * inv[x - y] % mod;
        }
        
        class HuAutomation {  // Mahjong winning automaton
         private:
          class Mat {
           private:
            int f[3][3];
        
           public:
            Mat() {
              for (int i = 0; i <= 2; i++)
                for (int j = 0; j <= 2; j++) f[i][j] = -1;
            }
        
            int* operator[](const int& x) { return f[x]; }
        
            inline bool operator==(Mat x) const {
              for (int i = 0; i <= 2; i++)
                for (int j = 0; j <= 2; j++)
                  if (f[i][j] != x[i][j]) return 0;
              return 1;
            }
        
            inline bool operator<(Mat x) const {
              for (int i = 0; i <= 2; i++)
                for (int j = 0; j <= 2; j++)
                  if (f[i][j] != x[i][j]) return f[i][j] < x[i][j];
              return 0;
            }
        
            inline bool Check() {
              for (int i = 0; i <= 2; i++)
                for (int j = 0; j <= 2; j++)
                  if (f[i][j] > 3) return 1;
              return 0;
            }
        
            inline void Upd(Mat x, int t) {
              // Update values from existing matrix x into the current matrix, simulating the state after adding t tiles of the current type
              for (int i = 0; i <= 2; i++)
                for (int j = 0; j <= 2; j++)
                  if (x[i][j] != -1)
                    for (int k = 0; k < 3 && i + j + k <= t; k++)
                      f[j][k] = max(f[j][k], min(i + x[i][j] + (t - i - j - k) / 3, 4));
              // i,j,k,(t-i-j-k)
              // Represents enumerating the number of tiles used for melds, for keeping (i-1,i), for keeping i, and for directly forming melds respectively
              // Limit to a maximum of 4 melds during updates
            }
          };
        
          struct node {
            int t, state[5];
            Mat F[2];
        
            node() {
              for (int i = 0; i <= 4; i++) state[i] = 0;
              t = 0;
              for (int i = 0; i <= 1; i++) F[i] = Mat();
            }
        
            inline bool Check() { return t == -1 || t >= 7 || F[1].Check(); }
        
            node Hu() {
              node x;
              x.t = -1;
              return x;
            }
        
            bool operator<(const node& x) const {
              if (t == x.t) {
                if (F[0] == x.F[0]) return F[1] < x.F[1];
                return F[0] < x.F[0];
              }
              return t < x.t;
            }
        
            node operator+(int x) {      // Add x new tiles
              if (Check()) return Hu();  // Return immediately if winning condition is met
              node res;
              res.F[0].Upd(F[0], x), res.F[1].Upd(F[1], x);  // Update
              res.t = t;
              if (x > 1) res.F[1].Upd(F[0], x - 2), ++res.t;
              if (res.Check()) res = Hu();  // Check if winning condition is met
              return res;
            }
          } A[2100];
        
          map<node, int> mp;
        
          inline int Get(node x) {
            if (mp.count(x)) return mp[x];
            mp[x] = ++tot;
            A[tot] = x;
            return tot;
          }
        
          inline void Expand(int x) {
            // Build state transition graph:
            // For the current state A[x], try adding 0~4 tiles of the same type to get 5 new states
            for (int i = 0; i <= 4; i++) A[x].state[i] = Get(A[x] + i);
          }
        
          inline node Hu() {
            node x;
            x.t = -1;
            return x;
          }
        
          inline node Emp() {
            node x;
            x.F[0][0][0] = 0;
            return x;
          }
        
         public:
          int tot, f[N + 5][M + 5][2100];
        
          inline void Build() {
            A[1] = Emp(), A[2] = Hu();  // State 1 is the initial valid state, 2 is the winning state
            mp[A[1]] = 1, mp[A[2]] = 2;
            tot = 2;
            Expand(1);
            for (int i = 3; i <= tot; i++)
              Expand(i);  // Enumerate all reachable states to build the state graph (since 2
                          // is the winning state, it does not need to be expanded)
          }
        
          void DP() {
            f[0][0][1] = 1;
            for (int i = 1; i <= n; i++)
              for (int j = m; j >= 0; j--)
                for (int k = 1; k <= tot; k++)
                  if (f[i - 1][j][k])
                    for (int t = 0; t <= 4 - a[i]; t++)
                      // Enumerate how many of this tile can be added (cannot exceed 4, total existing a[i]), perform combinatorial transition
                      (f[i][j + t][A[k].state[a[i] + t]] +=
                       1LL * f[i - 1][j][k] * C(4 - a[i], t) % mod) %= mod;
          }
        } Hfu;
        
        inline long long qpow(long long x, int y) {
          long long res = 1;
          while (y) {
            if (y & 1) res = res * x % mod;
            x = x * x % mod;
            y >>= 1;
          }
          return res;
        }
        
        void init(int n) {
          fact[0] = 1;
          for (int i = 1; i <= n; i++) fact[i] = 1LL * fact[i - 1] * i % mod;
          inv[n] = qpow(fact[n], mod - 2);
          for (int i = n - 1; i >= 0; i--) inv[i] = 1LL * inv[i + 1] * (i + 1) % mod;
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr);
        
          int ans = 0;
          Hfu.Build();  // State graph construction
          cin >> n;
          for (int i = 1; i <= 13; i++) {
            int x, y;
            cin >> x;
            cin >> y;
            ++a[x];
          }
          m = (n << 2) - 13;
          init(m);
          Hfu.DP();
        
          for (int i = 1; i <= m; i++) {
            (ans += 1LL * Hfu.f[n][i][1] * fact[i] % mod * fact[m - i] % mod) %= mod;
            for (int j = 3; j <= Hfu.tot; j++)  // Since node 2 is a winning node, it is not counted
              (ans += 1LL * Hfu.f[n][i][j] * fact[i] % mod * fact[m - i] % mod) %= mod;
            // f[i][j][k]: represents the number of ways after processing the first i types of tiles, drawing a total of j tiles, and reaching state k on the mahjong winning automaton
            // node. Summing f[n][i][j] here,
            // each way is multiplied by i! (to arrange these i tiles) × (m - i)!
            // (to arrange the remaining tiles), then summed and moduloed
          }
        
          cout << (1LL * ans * inv[m] + 1) % mod;
          // The final answer multiplied by inv[m] is dividing by m!, i.e., removing the total permutations, and the final +1 is because the DP definition is having drawn i
          // tiles without winning yet
          return 0;
        }
        ```

## Practice Problems

-   [CF979E Kuro and Topological Parity](https://codeforces.com/problemset/problem/979/E)
-   [\[TJOI2018\] Garden Party](https://loj.ac/p/2575)
-   [\[NOI2022\] Removing Stones](https://loj.ac/p/3848)
