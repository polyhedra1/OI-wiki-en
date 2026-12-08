author: Ir1d, sshwy, StudyingFather, Marcythm, partychicken, H-J-Granger, NachtgeistW, countercurrent-time, Enter-tainer, Tiphereth-A, weiranfu, greyqz, iamtwz, Konano, ksyx, ouuan, paigeman, wolfdan666, AngelKitty, CCXXXI, cjsoft, diauweb, Early0v0, ezoixx130, GekkaSaori, GoodCoder666, Henry-ZHR, HeRaNO, Link-cute, LovelyBuggies, LuoshuiTianyi, Makkiy, mgt, minghu6, odeinjul, oldoldtea, P-Y-Y, PotassiumWings, SamZhangQingChuan, shenshuaijie, Suyun514, weiyong1024, Xeonacid, xyf007, Alisahhh, Alphnia, c-forrest, cbw2007, dhbloo, fps5283, GavinZhengOI, Gesrua, hsfzLZH1, hydingsy, kenlig, kxccc, lychees, Menci, Peanut-Tang, PlanariaIce, sbofgayschool, shawlleyw, Siyuan, SukkaW, TianKong-y, tLLWtG, WAAutoMaton, x4Cx58x54, xk2013, zhb2000, zhufengning, hhc0001

## Knapsack-Related Tricks

### Knapsack with Generalized Items

For this type of knapsack problem, a single item $i$ does not have a fixed cost and value; instead, its value depends on the cost allocated to it. In a knapsack problem with a total capacity of $V$, when the cost allocated to item $i$ is $v_i$, the obtained value is $h_i(v_i)$.

We can iterate over the weight $w'$ allocated to the $i$-th item. The item's value at this point will be $h_i(w')$, making the total value $f_{i - 1, w - w'} + h_i(w')$. Therefore, the state transition equation is $f_{i, j} = \max \limits_{0 \le k \le j}(f_{i - 1, j - k} + h_i(k))$. In fact, this whole process describes a $(\max, +)$ convolution.

### Grouped Knapsack

???+ note "[Luogu P1757 - Grouped Knapsack](https://www.luogu.com.cn/problem/P1757)"
    There are $n$ items and a knapsack of size $m$. The $i$-th item has a value of $w_i$ and a volume of $v_i$. In addition, each item belongs to a group, and at most one item can be chosen from each group. Find the maximum total value of items the knapsack can hold.

This type of problem simply changes "choose one item from all items" to "choose one item from the current group". Therefore, we can just solve a 0-1 knapsack once for each group.

Let's look at how to store the data. Let $t_{k,i}$ denote the index of the $i$-th item in the $k$-th group, and let $\mathit{cnt}_k$ denote the number of items in the $k$-th group.

#### Implementation

=== "C++"
    ```cpp
      for (int k = 1; k <= ts; k++)          // Loop through each group
        for (int i = m; i >= 0; i--)         // Loop through knapsack capacity
          for (int j = 1; j <= cnt[k]; j++)  // Loop through each item in the current group
            if (i >= w[t[k][j]])             // Sufficient knapsack capacity
              dp[i] =
                  max(dp[i],
                      dp[i - w[t[k][j]]] + c[t[k][j]]);  // State transition like 0-1 knapsack
    ```

=== "Python"
    ```python
    for k in range(1, ts + 1):  # Loop through each group
        for i in range(m, -1, -1):  # Loop through knapsack capacity
            for j in range(1, cnt[k] + 1):  # Loop through each item in the current group
                if i >= w[t[k][j]]:  # Sufficient knapsack capacity
                    dp[i] = max(
                        dp[i], dp[i - w[t[k][j]]] + c[t[k][j]]
                    )  # State transition like 0-1 knapsack
    ```

Note here: **The order of loops must not be mixed up**, as this ensures correctness.

### Reversible Knapsack (Rollback Knapsack)

An ordinary 0-1 knapsack can directly use DP to find the number of ways, but sometimes we encounter scenarios like "all items can be chosen except a few specific ones", and usually these forbidden items appear repeatedly in the same group of items (e.g., in some complex tree knapsacks). Direct DP in these cases may result in TLE, so a reversible knapsack is needed to handle it.

Notice that the items in a knapsack are unordered: for any two items, the order in which they are placed does not affect the current state. We can consider **every item as the last one to be placed**. Therefore, we can first precalculate the DP for all items, and then revoke the contribution of a specific item. That is:

$$
dp_j \gets dp_j - dp_{j - w_i}
$$

Note that when looping, iterate from smallest to largest; otherwise, the contribution pattern would correspond to an unbounded knapsack (complete knapsack).

## Miscellaneous Knapsack Topics

### Outputing the Solution

Outputting the solution means recording how a certain state in the knapsack was reached. Let $g_{i,v}$ indicate whether the $i$-th item was chosen when occupying a space of $v$, and record the chosen strategy (chosen or not) during the transition. Pseudocode for outputting:

```cpp
int v = V;  // Record the current storage space

// Since the last item stores the final state, loop backwards from the last item
for (i from last item down to first item) {
  if (g[i][v]) {
    item i was selected;
    v -= weight of item i;
  } else {
    item i was not selected;
  }
}
```

### Finding the Total Number of Optimal Solutions

To find the total number of optimal solutions, we need to slightly modify the definition of the $\mathit{dp}$ array in the 0-1 knapsack. The DP state $f_{i,j}$ represents the maximum total value achievable when "exactly filling" a knapsack of capacity $j$ using only the first $i$ items.

After this modification, each DP state can be accompanied by a $g_{i,j}$ to represent the number of ways.

$f_{i,j}$ represents the maximum value when considering only the first $i$ items and the knapsack volume is "exactly" $j$.

$g_{i,j}$ represents the number of optimal solutions when considering only the first $i$ items and the knapsack volume is "exactly" $j$.

Transition equations:

If $f_{i,j} = f_{i-1,j}$ and $f_{i,j} \neq f_{i-1,j-v}+w$, it means not choosing to put the item into the knapsack is optimal, and the number of ways is transitioned from $g_{i-1,j}$.

If $f_{i,j} \neq f_{i-1,j}$ and $f_{i,j} = f_{i-1,j-v}+w$, it means choosing to put the item into the knapsack is optimal, and the number of ways is transitioned from $g_{i-1,j-v}$.

If $f_{i,j} = f_{i-1,j}$ and $f_{i,j} = f_{i-1,j-v}+w$, it means both choices achieve the optimal solution, and the number of ways is the sum of $g_{i-1,j}$ and $g_{i-1,j-v}$.

Initial conditions:

```cpp
memset(f, 0xcf, sizeof(f));
// Since we are finding the maximum, initialize to negative infinity to prevent transitions from unfulfilled states
// If finding the minimum, initialize to positive infinity 0x3f
f[0] = 0;
g[0] = 1;  // Packing nothing is a valid option
```

Since the maximum volume of the knapsack might not be fully filled, the optimal solution is not necessarily $f_{m}$.

Finally, by finding the value of the optimal solution, we sum up the number of ways from the $g_{j}$ array for all states that achieve this optimal solution.

???+ note "Implementation"
    ```cpp
    for (int i = 0; i < N; i++) {
      for (int j = V; j >= v[i]; j--) {
        int tmp = std::max(dp[j], dp[j - v[i]] + w[i]);
        int c = 0;
        if (tmp == dp[j]) c += cnt[j];                       // If transitioning from dp[j]
        if (tmp == dp[j - v[i]] + w[i]) c += cnt[j - v[i]];  // If transitioning from dp[j-v[i]]
        dp[j] = tmp;
        cnt[j] = c;
      }
    }
    int max = 0;  // Find the optimal solution
    for (int i = 0; i <= V; i++) {
      max = std::max(max, dp[i]);
    }
    int res = 0;
    for (int i = 0; i <= V; i++) {
      if (dp[i] == max) {
        res += cnt[i];  // Sum up the number of optimal solutions
      }
    }
    ```

### The $k$-th Best Solution of a Knapsack

An ordinary 0-1 knapsack asks for the optimal solution. By making slight modifications to the standard knapsack DP method—adding a dimension to record the top $k$ optimal solutions for the current state—we can obtain the algorithm for the $k$-th best solution of a 0-1 knapsack.
Specifically: $f_{i,j,k}$ records the $k$-th largest value obtainable when choosing a subset of the first $i$ items with a total volume of $j$. This state can be understood as extending the standard 0-1 knapsack's $f_{i,j}$ (which records a single value) to record an ordered sequence of top solutions. During the transition, the standard knapsack's optimal solution is found via $f_{i,j}=\max(f_{i-1,j},f_{i-1,j-v_i}+w_i)$. Now, we need to merge two decreasing sequences of size $k$, namely $f_{i-1,j}$ and $f_{i-1,j-v_i}+w_i$, and keep the top $k$ largest values after merging into $f_{i,j}$. This step uses a two-pointer approach with a time complexity of $O(k)$, making the overall time complexity $O(nmk)$. In terms of space, similar to the standard knapsack, the first dimension can be compressed, yielding a space complexity of $O(mk)$.

??? note "Example Problem [HDU 2639 Bone Collector II](https://acm.hdu.edu.cn/showproblem.php?pid=2639)"
    Find the strictly $k$-th best solution of a 0-1 knapsack. $n \leq 100, v \leq 1000, k \leq 30$

??? note "Implementation"
    ```cpp
    const int kMaxM = 1010, kMaxK = 33;

    int w[kMaxM], c[kMaxM], dp[kMaxM][kMaxK];

    void solve(int n, int m, int K) {
      for (int i = 0; i <= m; i++) {
        for (int j = 1; j <= K; j++) dp[i][j] = 0;
      }
      int i, j, p, x, y, z;
      int a[kMaxK], b[kMaxK];
      for (i = 0; i < n; i++) {
        for (j = m; j >= c[i]; j--) {
          for (p = 1; p <= K; p++) {
            a[p] = dp[j - c[i]][p] + w[i];
            b[p] = dp[j][p];
          }
          a[p] = b[p] = -1;
          x = y = z = 1;
          while (z <= K && (a[x] != -1 || b[y] != -1)) {
            if (a[x] > b[y])
              dp[j][z] = a[x++];
            else
              dp[j][z] = b[y++];
            if (dp[j][z] != dp[j][z - 1]) z++;
          }
        }
      }
    }
    ```

## Knapsack-Related Problems

### Mixed Knapsack

A mixed knapsack combines 0-1 knapsacks, unbounded knapsacks, and bounded knapsacks. Some items can only be chosen once, some infinitely many times, and some up to $k$ times.

Such problems might seem difficult at first, but the choice of each item remains independent. Therefore, we just need to determine which type of knapsack the current item belongs to and process it with the corresponding method.

#### Example Problem

???+ note "[Luogu P1833 - Cherry Blossoms](https://www.luogu.com.cn/problem/P1833)"
    There are $n$ types of cherry blossom trees and a total time length of $T$. Some cherry blossom trees can only be viewed once, some up to $A_{i}$ times, and some infinitely many times. Each cherry blossom tree has an aesthetic value of $C_{i}$. Find which cherry blossom trees to view within time $T$ to maximize the total aesthetic value.

??? note "Core Code"
    ```cpp
      for (int i = 1; i <= n; i++) {
        if (cnt[i] == 0) {  // If quantity is unlimited, use the core code of complete knapsack
          for (int weight = w[i]; weight <= W; weight++) {
            dp[weight] = max(dp[weight], dp[weight - w[i]] + v[i]);
          }
        } else {  // If quantity is limited, use the core code of bounded knapsack; it can also handle 0-1 knapsack problems
          for (int weight = W; weight >= w[i]; weight--) {
            for (int k = 1; k * w[i] <= weight && k <= cnt[i]; k++) {
              dp[weight] = max(dp[weight], dp[weight - k * w[i]] + k * v[i]);
            }
          }
        }
      }
    ```

Practice Problems: [HDU 5410 CRB and His Birthday](https://acm.hdu.edu.cn/showproblem.php?pid=2639) (Note: original URL matches HDU 5410)

### Two-Dimensional Cost Knapsack

???+ note "[Luogu P1855 - Exploiting kkksc03](https://www.luogu.com.cn/problem/P1855)"
    There are $n$ tasks to complete. Completing the $i$-th task takes $t_i$ minutes and incurs a cost of $c_i$ yuan.
    
    Now you have $T$ minutes and $W$ yuan to handle these tasks. Find the maximum number of tasks that can be completed.

This problem is clearly a 0-1 knapsack problem, except that choosing an item consumes two costs (funds and time). We simply need to add a dimension to the state to store the second cost. The state transition equation then becomes $f_{i, j, k} = \max(f_{i - 1, j, k}, f_{i - 1, j - t_i, k - c_i} + w_i)$. In this problem, all $w_i$ are $1$.

At this point, we must note that adding another dimension to store the item index is inappropriate, as it easily leads to MLE.

#### Implementation

=== "C++"
    ```cpp
      for (int k = 1; k <= n; k++) {
        cin >> mi >> ti;
        for (int i = m; i >= mi; i--)    // Iterate through the budget
          for (int j = t; j >= ti; j--)  // Iterate through the time
            dp[i][j] = max(dp[i][j], dp[i - mi][j - ti] + 1);
      }
    ```

=== "Python"
    ```python
    for k in range(1, n + 1):
        for i in range(m, mi - 1, -1):  # Iterate through the budget
            for j in range(t, ti - 1, -1):  # Iterate through the time
                dp[i][j] = max(dp[i][j], dp[i - mi][j - ti] + 1)
    ```

### Knapsack with Dependencies

???+ note "[Luogu P1064 - Jinming's Budget Plan](https://www.luogu.com.cn/problem/P1064)"
    Jinming has $n$ yuan and wants to buy $m$ items. The $i$-th item has a price of $v_i$ and an importance degree of $p_i$. Some items are attachments subordinate to a master item; to buy an attachment, its master item must be purchased.
    
    The goal is to maximize the sum of $v_i \times p_i$ for all purchased items.

This can be directly handled as a [Tree Knapsack](../tree.md#knapsack-on-trees). Note that all knapsacks should be merged together at the end.

## References and Notes

- [Nine Lectures on Knapsack Problems - Tianyi Cui](https://github.com/tianyicui/pack).
