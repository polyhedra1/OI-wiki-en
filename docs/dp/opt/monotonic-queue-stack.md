author: liujiaxi123456, Marcythm, hsfzLZH1, Ir1d, greyqz, Anguei, billchenchina, Chrogeek, ChungZH

## Introduction

Prerequisites: [Monotonic Queue](../../ds/monotonic-queue.md), [Monotonic Stack](../../ds/monotonic-stack.md).

Monotonic queues are primarily used to maintain the extremum of a sliding window where both endpoints are non-decreasing, while monotonic stacks are primarily used to find the first element to the left/right that is greater/less than the current element.

???+ note "Note"
    -   To find the minimum, maintain a **monotonically increasing/non-decreasing** queue/stack; vice versa for the maximum.
    -   When comparing elements, use **less than or equal to/greater than or equal to** for strictly monotonic structures, and **less than/greater than** for non-decreasing/non-increasing structures.

## Steps for Monotonic Queue Optimization

-   Add the required element: Repeatedly add elements to the monotonic queue until the current element reaches the right boundary of the required interval, ensuring all necessary elements are in the queue.
-   Pop out-of-bounds front elements: The monotonic queue essentially maintains the extremum of all inserted elements, but we often need the extremum of a specific interval. Thus, we pop elements that fall outside the left boundary to ensure all elements in the queue are within the target interval.
-   Retrieve the extremum: Simply take the front of the queue as the answer.

## Steps for Monotonic Stack Optimization

-   Pop invalid stack tops: By comparing the current element with the stack top, pop elements that violate the monotonic property. Taking a monotonically increasing stack (where the top is the maximum, maintaining the minimum) as an example, pop all elements in the stack that are greater than or equal to the current element.
-   Add the current element: Push the current element onto the stack.

## Monotonic Queue Optimization for Bounded Knapsack Problem

???+ note "Problem Description"
    You have $n$ items, each with weight $w_i$, value $v_i$, and quantity $k_i$. You have a knapsack with a weight capacity $W$. You want to select items such that their total value is maximized without exceeding the weight capacity. Find the maximum value.

If you are unfamiliar with knapsack DP, please read [Knapsack DP](../knapsack/basic.md) first. Let $f_{i,j}$ be the maximum value obtained by putting the first $i$ items into a knapsack of capacity $j$. The naive transition equation is:

$$
f_{i,j}=\max_{k=0}^{k_i}(f_{i-1,j-k\times w_i}+v_i\times k)
$$

The time complexity is $O(W\sum k_i)$.

Consider optimizing the transition of $f_i$. For convenience, let $g_{x,y}=f_{i,x\times w_i+y}$ and $g'_{x,y}=f_{i-1,x\times w_i+y}$, where $0\le y < w_i$. The transition equation can be expressed as:

$$
g_{x,y}=\max_{k=0}^{k_i}(g'_{x-k,y}+v_i\times k)
$$

Let $G_{x,y}=g'_{x,y}-v_i\times x$. Then the equation becomes:

$$
g_{x,y}=\max_{k=0}^{k_i}(G_{x-k,y})+v_i\times x
$$

This transforms into a classic form for monotonic queue optimization. $G_{x,y}$ can be calculated in $O(1)$, so for a fixed $y$, we can calculate $g_{x,y}$ in $O\left( \left\lfloor \dfrac{W}{w_i} \right\rfloor \right)$ time. Thus, the complexity to find all $g_{x,y}$ is $O\left( \left\lfloor \dfrac{W}{w_i} \right\rfloor \right)\times O(w_i)=O(W)$. The total complexity of the transition is reduced to $O(nW)$.

When implementing, we need to iterate over $y$ first to ensure that we can use the monotonic queue optimization while iterating over $x$. The monotonic queue stores $x-k$ (not $k$ itself). When using it, we need to retrieve the corresponding $G_{x-k,y}$ using `f[last][q.front() * w[i] + y] - q.front() * v[i]`. It is easy to see that $x-k\in [x - k_i, x]$, so when iterating over $x$, we need to remove elements from the queue that are outside this range.

??? note "Reference Code"
    ```cpp
    #include <array>
    #include <deque>
    #include <iostream>

    constexpr int MAXV = 4e4 + 10;
    constexpr int MAXN = 1e2 + 10;

    using namespace std;

    int n, W, last = 0, now = 1;
    array<int, MAXN> v, w, k;
    array<array<int, MAXV>, 2> f;
    deque<int> q;

    int main() {
      ios::sync_with_stdio(false);
      cin >> n >> W;
      for (int i = 1; i <= n; i++) {
        cin >> v[i] >> w[i] >> k[i];
      }
      for (int i = 1; i <= n; i++) {
        for (int y = 0; y < w[i]; y++) {
          // Clear the queue
          deque<int>().swap(q);
          for (int x = 0; x * w[i] + y <= W; x++) {
            // Remove elements out of range
            while (!q.empty() && q.front() < x - k[i]) {
              q.pop_front();
            }
            // Maintain queue monotonicity
            while (!q.empty() && f[last][q.back() * w[i] + y] - q.back() * v[i] <
                                     f[last][x * w[i] + y] - x * v[i]) {
              q.pop_back();
            }
            q.push_back(x);
            f[now][x * w[i] + y] =
                f[last][q.front() * w[i] + y] - q.front() * v[i] + x * v[i];
          }
        }
        swap(last, now);
      }
      cout << f[last][W] << endl;
      return 0;
    }
    ```

## Practice Problems

???+ note "Example Problem [CF372C Watching Fireworks is Fun](http://codeforces.com/problemset/problem/372/C)"
    Problem Summary: There are $n$ positions in a town and $m$ fireworks to be set off. The $i$-th firework is set off at time $t_i$ at position $a_i$. If you are at position $x$ when the firework is set off, you gain $b_i-|a_i-x|$ happiness.
    
    You can start at any position, and you can move at most $d$ units of distance per unit of time. Now you need to maximize the total happiness you can obtain.

Let $f_{i,j}$ be the maximum happiness you can obtain at position $j$ when the $i$-th firework is set off.

The state transition equation is: $f_{i,j}=\max\{f_{i-1,k}+b_i-|a_i-j|\}$, where $j-(t_{i}-t_{i-1})\times d\le k\le j+(t_{i}-t_{i-1})\times d$.

Try to transform it:

Since $b_i$ is a constant in the $\max$ function, we can move it outside:

$f_{i,j}=\max\{f_{i-1,k}+b_i-|a_i-j|\}=\max\{f_{i-1,k}-|a_i-j|\}+b_i$

If $i$ and $j$ are fixed, then $|a_i-j|$ is also fixed, so we can move this part outside as well:

Finally, the expression becomes:

$$
f_{i,j}=\max\{f_{i-1,k}-|a_i-j|\}+b_i=\max\{f_{i-1,k}\}-|a_i-j|+b_i
$$

Next, consider monotonic queue optimization. Since the $\max$ in the final expression only depends on the maximum value of a continuous segment in the previous state, when calculating the state for a new $i$, we only need to construct a monotonic queue from the previous $f_{i-1}$. By maintaining the monotonic queue, we can calculate $\max\{f_{i-1,k}\}$ in amortized $O(1)$ time, thereby calculating $f_{i,j}$ according to the formula.

The total time complexity is $O(nm)$.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    using namespace std;
    using ll = long long;

    constexpr int MAXN = 150000 + 10;
    constexpr int MAXM = 300 + 10;

    ll f[2][MAXN];
    ll a[MAXM], b[MAXM], t[MAXM];
    int n, m, d;

    int que[MAXN];

    int fl = 1;

    void init() {
      memset(f, 207, sizeof(f));
      memset(que, 0, sizeof(que));
      for (int i = 1; i <= n; i++) f[0][i] = 0;
      fl = 1;
    }

    void dp() {
      init();
      for (int i = 1; i <= m; i++) {
        int l = 1, r = 0, k = 1;
        for (int j = 1; j <= n;
             j++) {  // Monotonic queue optimization used here; see above for derivation
          for (; k <= min(1ll * n, j + d * (t[i] - t[i - 1])); k++) {
            while (l <= r && f[fl ^ 1][que[r]] <= f[fl ^ 1][k]) r--;
            que[++r] = k;
          }

          while (l <= r && que[l] < max(1ll, j - d * (t[i] - t[i - 1]))) l++;
          f[fl][j] = f[fl ^ 1][que[l]] - abs(a[i] - j) + b[i];
        }

        fl ^= 1;
      }
    }

    int main() {
      cin >> n >> m >> d;
      for (int i = 1; i <= m; i++) cin >> a[i] >> b[i] >> t[i];

      // then dp
      dp();
      ll ans = -1e18;
      for (int i = 1; i <= n; i++) ans = max(ans, f[fl ^ 1][i]);
      cout << ans << endl;
      return 0;
    }
    ```

-   [Luogu P1886: Sliding Window](https://loj.ac/problem/10175)
-   [NOI 2005: Magnificent Waltz](https://www.luogu.com.cn/problem/P2254)
-   [SCOI 2010: Stock Trading](https://loj.ac/problem/10183)
