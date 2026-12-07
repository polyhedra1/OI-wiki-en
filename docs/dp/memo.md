## Definition

Memoized search (or memoization) is a search implementation technique that avoids redundant traversal of the same states by recording the information of previously visited states.

Since memoized search ensures that each state is visited only once, it is also a common implementation method for dynamic programming.

## Overview

???+ note "[\[NOIP2005\] Herb Gathering](https://www.luogu.com.cn/problem/P1048)"
    There are $M$ different herbs in a cave. Gathering each herb takes some time $t_i$, and each herb has its own value $v_i$. You are given a total time $T$. During this time, you can gather some herbs to maximize the total value of the gathered herbs.
    
    $1 \leq T \leq 10^3$, $1 \leq t_i,v_i,M \leq 100$

### Naive [DFS](../search/dfs.md) Approach

An easy-to-implement naive approach is: record three parameters during the search—the current item index, the remaining time, and the accumulated value. Then, enumerate whether to choose the current item and transition to the corresponding state.

???+ note "Implementation"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;

        int n, t;
        int tcost[103], mget[103];
        int ans = 0;

        void dfs(int pos, int tleft, int tans) {
          if (tleft < 0) return;
          if (pos == n + 1) {
            ans = max(ans, tans);
            return;
          }
          dfs(pos + 1, tleft, tans);
          dfs(pos + 1, tleft - tcost[pos], tans + mget[pos]);
        }

        int main() {
          cin >> t >> n;
          for (int i = 1; i <= n; i++) cin >> tcost[i] >> mget[i];
          dfs(1, t, 0);
          cout << ans << endl;
          return 0;
        }
        ```
    
    === "Python"
        ```python
        tcost = [0] * 103
        mget = [0] * 103
        ans = 0


        def dfs(pos, tleft, tans):
            global ans
            if tleft < 0:
                return
            if pos == n + 1:
                ans = max(ans, tans)
                return
            dfs(pos + 1, tleft, tans)
            dfs(pos + 1, tleft - tcost[pos], tans + mget[pos])


        t, n = map(lambda x: int(x), input().split())
        for i in range(1, n + 1):
            tcost[i], mget[i] = map(lambda x: int(x), input().split())
        dfs(1, t, 0)
        print(ans)
        ```

The time complexity of this approach is exponential and cannot pass this problem.

### Optimization

Why is the above approach inefficient? Because the search visits the same state multiple times.

After querying a state, if we store its information, we can directly reuse it upon subsequent visits, thereby avoiding repetitive calculations. This fully utilizes the characteristic of many dynamic programming problems having a large number of overlapping subproblems, embodying the "memoization" idea of trading space for time.

For this problem, we can add an array `mem` on top of the naive DFS to record the return value of each `dfs(pos,tleft)`. Initially, all values in `mem` are set to `-1` (representing that they have not been solved yet). Every time we need to visit a state, if the value of the corresponding state in `mem` is `-1`, we recursively visit that state. Otherwise, we directly use the value stored in `mem`.

This ensures that each state is visited at most once, so the time complexity of this algorithm is $O(TM)$.

???+ note "Implementation"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <cstring>
        #include <iostream>
        using namespace std;

        const int INF = 0x3f3f3f3f;
        int n, t;
        int tcost[103], mget[103];
        int mem[103][1003];

        int dfs(int pos, int tleft) {
          if (mem[pos][tleft] != -1)
            return mem[pos][tleft];  // Return the previously recorded value directly if the state has been visited
          if (pos == n + 1) return mem[pos][tleft] = 0;
          int dfs1, dfs2 = -INF;
          dfs1 = dfs(pos + 1, tleft);
          if (tleft >= tcost[pos])
            dfs2 = dfs(pos + 1, tleft - tcost[pos]) + mget[pos];  // State transition
          return mem[pos][tleft] = max(dfs1, dfs2);  // Finally, store the value of the current state
        }

        int main() {
          memset(mem, -1, sizeof(mem));
          cin >> t >> n;
          for (int i = 1; i <= n; i++) cin >> tcost[i] >> mget[i];
          cout << dfs(1, t) << endl;
          return 0;
        }
        ```
    
    === "Python"
        ```python
        INF = 0x3F3F3F3F
        tcost = [0] * 103
        mget = [0] * 103
        mem = [[-1 for i in range(1003)] for j in range(103)]


        def dfs(pos, tleft):
            if mem[pos][tleft] != -1:
                return mem[pos][tleft]
            if pos == n + 1:
                mem[pos][tleft] = 0
                return mem[pos][tleft]
            dfs1 = dfs2 = -INF
            dfs1 = dfs(pos + 1, tleft)
            if tleft >= tcost[pos]:
                dfs2 = dfs(pos + 1, tleft - tcost[pos]) + mget[pos]
            mem[pos][tleft] = max(dfs1, dfs2)
            return mem[pos][tleft]


        t, n = map(lambda x: int(x), input().split())
        for i in range(1, n + 1):
            tcost[i], mget[i] = map(lambda x: int(x), input().split())
        print(dfs(1, t))
        ```

## Connections and Differences with Iterative DP

When solving dynamic programming problems, memoized search and iterative DP use the same state representation and similar state transitions. Therefore, their code structures are highly similar, and their time complexities are generally the same.

Below is the iterative DP code (for easy comparison, rolling array optimization is not used). As can be seen, the two implementation forms are very similar.

```cpp
#include <algorithm>
#include <iostream>
using namespace std;

int n, t, w[105], v[105], f[105][1005];

int main() {
  cin >> t >> n;
  for (int i = 1; i <= n; i++) cin >> w[i] >> v[i];
  for (int i = 1; i <= n; i++)
    for (int j = 0; j <= t; j++) {
      f[i][j] = f[i - 1][j];
      if (j >= w[i])
        f[i][j] = max(f[i][j], f[i - 1][j - w[i]] + v[i]);  // State transition equation
    }
  cout << f[n][t];
  return 0;
}
```

When solving dynamic programming problems, both memoized search and iterative DP ensure that each state is solved at most once. Their implementation methods differ slightly: iterative DP establishes a strict visiting order to avoid redundant visits; while memoized search does not explicitly mandate a visiting order, it marks visited states to achieve the same objective.

Compared with iterative DP, because memoized search does not require a strictly defined visiting order, it is sometimes easier to implement and can handle boundary conditions more conveniently, which is a major advantage of memoized search. However, at the same time, memoized search is harder to optimize using rolling arrays, and due to recursion, its execution efficiency is lower than iterative DP. Therefore, one should choose the more suitable implementation method based on the specific problem.

## How to Write Memoized Search

### Method 1

1. Write out the DP state and transition equation for the problem.
2. Write the DFS function based on them.
3. Add the memoization array.

Example:

$dp_{i} = \max\{dp_{j}+1\}\quad (1 \leq j < i \land a_{j}<a_{i})$ (Longest Increasing Subsequence)

Converted to:

=== "C++"
    ```cpp
    int dfs(int i) {
      if (mem[i] != -1) return mem[i];
      int ret = 1;
      for (int j = 1; j < i; j++)
        if (a[j] < a[i]) ret = max(ret, dfs(j) + 1);
      return mem[i] = ret;
    }
    
    int main() {
      memset(mem, -1, sizeof(mem));
      // Reading part omitted
      int ret = 0;
      for (int j = 1; j <= n; j++) {
        ret = max(ret, dfs(j));
      }
      cout << ret << endl;
    }
    ```

=== "Python"
    ```python
    def dfs(i):
        if mem[i] != -1:
            return mem[i]
        ret = 1
        for j in range(1, i):
            if a[j] < a[i]:
                ret = max(ret, dfs(j) + 1)
        mem[i] = ret
        return mem[i]
    ```

### Method 2

1. Write the brute-force search program for the problem (preferably [dfs](../search/dfs.md)).
2. Modify this DFS into a DFS that "does not rely on external variables".
3. Add the memoization array.

Example: The "Herb Gathering" example in this article.
