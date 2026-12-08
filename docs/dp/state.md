## Introduction

Bitmask DP is a type of dynamic programming where state sets are converted into integers and recorded within the DP states to facilitate state transitions.

To achieve lower time complexity, it is usually necessary to find states with a smaller total count. In most problems, binary states are utilized, using an $n$-bit binary number to represent the conditions of $n$ independent binary states.

Using state compression typically involves bitwise operations. For details on basic bitwise operations, see the [Bitwise Operations](../math/bit.md) page.

## Example 1

???+ note "[SCOI2005 Mutual Invaders](https://loj.ac/problem/2153)"
    Place $K$ kings in an $N \times N$ chessboard ($1 \leq N \leq 9, 1 \leq K \leq N \times N$) such that no two kings attack each other. Find the total number of valid placements.
    
    A king can attack the 8 adjacent squares around it: up, down, left, right, top-left, bottom-left, top-right, and bottom-right.

### Explanation

Let $f(i, j, l)$ denote the number of valid placement schemes considering the first $i$ rows, where the $i$-th row has state $j$, and a total of $l$ kings have been placed on the chessboard.

For a state numbered $j$, we use a binary integer $sit(j)$ to represent the placement of kings. A binary digit of $sit(j)$ being $0$ means no king is placed at the corresponding position, and $1$ means a king is placed there. We use $sta(j)$ to denote the number of kings in this state, which is the number of $1$s in the binary number $sit(j)$. For example, the state shown in the figure below can be represented by the binary number $100101$ (the left side of the chessboard corresponds to the lower bits of the binary number), giving $sit(j) = 100101_{(2)} = 37, sta(j) = 3$.

![](./images/state-kings.svg)

Let the current row's state be $j$ and the previous row's state be $x$. We can obtain the following state transition equation: $f(i, j, l) = \sum f(i-1, x, l - sta(j))$.

Let the previous row's state be numbered $x$. Under the premise that the current row and the previous row do not conflict, we enumerate all possible $x$ to transition. The transition equation is:

$$
f(i,j,l) = \sum f(i-1,x,l-sta(j))
$$

### Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    long long sta[2005], sit[2005], f[15][2005][105];
    int n, k, cnt;

    void dfs(int x, int num, int cur) {
      if (cur >= n) {  // There is a new valid state
        sit[++cnt] = x;
        sta[cnt] = num;
        return;
      }
      dfs(x, num, cur + 1);  // Do not place a king at the cur position
      dfs(x + (1 << cur), num + 1,
          cur + 2);  // Place a king at the cur position; no kings can be placed in adjacent positions
    }

    bool compatible(int j, int x) {
      if (sit[j] & sit[x]) return false;
      if ((sit[j] << 1) & sit[x]) return false;
      if (sit[j] & (sit[x] << 1)) return false;
      return true;
    }

    int main() {
      cin >> n >> k;
      dfs(0, 0, 0);  // Precompute all valid states for a single row
      for (int j = 1; j <= cnt; j++) f[1][j][sta[j]] = 1;
      for (int i = 2; i <= n; i++)
        for (int j = 1; j <= cnt; j++)
          for (int x = 1; x <= cnt; x++) {
            if (!compatible(j, x)) continue;  // Exclude invalid transitions
            for (int l = sta[j]; l <= k; l++) f[i][j][l] += f[i - 1][x][l - sta[j]];
          }
      long long ans = 0;
      for (int i = 1; i <= cnt; i++) ans += f[n][i][k];  // Accumulate the answer
      cout << ans << endl;
      return 0;
    }
    ```

## Example 2

???+ note "[POI2004 PRZ](https://www.luogu.com.cn/problem/P5911)"
    There are $n$ people who need to cross a bridge. The $i$-th person has a weight of $w_i$ and takes $t_i$ time to cross the bridge. These people are divided into several groups when crossing, and subsequent groups can only cross after all members of a given group have completely crossed. The maximum weight capacity of the bridge is $W$. Find the minimum time required for all these people to cross the bridge.
    
    $100 \le W \le 400$, $1 \le n \le 16$, $1 \le t_i \le 50$, $10 \le w_i \le 100$.

### Explanation

Let $S$ be a subset of the set formed by all people. Let $t(S)$ denote the maximum crossing time for people in $S$, $w(S)$ denote the total weight of all people in $S$, and $f(S)$ denote the minimum time required for all people in $S$ to completely cross the bridge. Then:

$$
\begin{cases}
    f(\varnothing)=0,\\
    f(S)=\min\limits_{T\subseteq S;~w(T)\leq W}\left\{t(T)+f(S\setminus T)\right\}.
\end{cases}
$$

Note that here we should not directly enumerate all subsets and check if they are sub-subsets, but instead use [Submask Enumeration](../math/binary-set.md#iterating-over-all-submasks-of-all-masks), achieving a time complexity of $O(3^n)$.

### Implementation

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <limits>
    #include <vector>
    using namespace std;

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int W, n;
      cin >> W >> n;
      const int S = (1 << n) - 1;
      vector<int> ts(S + 1), ws(S + 1);
      for (int j = 0, t, w; j < n; ++j) {
        cin >> t >> w;
        for (int i = 0; i <= S; ++i)
          if (i & (1 << j)) {
            ts[i] = max(ts[i], t);
            ws[i] += w;
          }
      }
      vector<int> dp(S + 1, numeric_limits<int>::max() / 2);
      for (int i = 0; i <= S; ++i) {
        if (ws[i] <= W) dp[i] = ts[i];
        for (int j = i; j; j = i & (j - 1))
          if (ws[i ^ j] <= W) dp[i] = min(dp[i], dp[j] + ts[i ^ j]);
      }
      cout << dp[S] << '\n';
      return 0;
    }
    ```

## Practice Problems

-   [NOI2001 Artillery Position](https://loj.ac/problem/10173)
-   [USACO06NOV Corn Fields](https://www.luogu.com.cn/problem/P1879)
-   [China Collegiate Programming Contest 2018 A Pair of Chessboards](https://loj.ac/problem/2471)
