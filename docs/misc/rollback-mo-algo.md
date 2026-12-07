author: StudyingFather, Backl1ght, countercurrent-time, Ir1d, greyqz, MicDZ, ouuan, YOYO-UIAT

## Introduction

In some problems involving range transitions, we may encounter a situation where both addition and deletion operations cannot be easily supported simultaneously. When either only additions are feasible or only deletions are feasible, Rollback Mo's Algorithm (also known as Mo's Algorithm with Rollback) can be used to solve the problem within $O(n \sqrt m)$ time. The core idea of Rollback Mo's Algorithm is: since only one operation can be supported, we will use only that operation, and leave the rest to rollbacks.

Rollback Mo's Algorithm is divided into two types: Rollback Mo's Algorithm with only additions and Rollback Mo's Algorithm with only deletions. Below, we only introduce the one with only additions. The version with only deletions differs only slightly in implementation, so it will not be repeated here.

## Example Problem [JOISC 2014 Day1 Historical Research](https://loj.ac/problem/2874)

You are given an array $A$ of length $n$ and $m$ queries $(1 \leq n, m \leq 10^5)$. Each query asks for the maximum importance of a number within a range $[L, R]$, and you are required to **output its importance**. The importance of a number $i$ is defined as $i$ multiplied by the number of times $i$ appears in the range.

In this problem, it is easy to update the answer when adding an element, but difficult when deleting an element. This is because if an addition affects the answer, the new answer must be the importance of the newly added number. However, if the maximum importance number in the range changes after a deletion, it is difficult to determine what the new maximum importance number is. Therefore, standard Mo's Algorithm struggles to solve this problem.

## Algorithm

-   Divide the original sequence into blocks. Sort the queries in ascending order, using the block index of the left endpoint as the primary key and the right endpoint as the secondary key.
-   Process the queries in order:
    -   If the block $B$ of the current query's left endpoint is different from the block of the previous query's left endpoint, initialize the Mo's algorithm range's left endpoint to the right endpoint of block $B$ plus $1$, and initialize the Mo's algorithm range's right endpoint to the right endpoint of block $B$;
    -   If the left and right endpoints of the query belong to the same block, scan the range directly to answer the query;
    -   If the left and right endpoints of the query belong to different blocks:
        -   If the query's right endpoint is greater than the Mo's algorithm range's right endpoint, continuously expand the right endpoint until the Mo's algorithm range's right endpoint equals the query's right endpoint;
        -   Continuously expand the Mo's algorithm range's left endpoint to the left until it equals the query's left endpoint;
        -   Answer the query;
        -   Undo the modifications made to the left endpoint of the Mo's algorithm range, rolling the left endpoint back to the right endpoint of block $B$ plus $1$.

## Complexity Proof

Assume the block size in Rollback Mo's Algorithm is $b$:

-   For queries where the left and right endpoints are in the same block, they can be calculated in $O(b)$ time;
-   For other queries, consider queries whose left endpoints are in the same block. Their right endpoints are monotonically increasing, so the time complexity of moving the right endpoint is $O(n)$. The movement of the left endpoint for a single query does not exceed $b$. Since there are $\frac{n}{b}$ blocks, the total complexity is $O(mb + \frac{n^2}{b})$. Taking $b = \frac{n}{\sqrt{m}}$ yields the optimal time complexity of $O(n\sqrt{m})$.

## Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <iostream>
    using namespace std;
    using ll = long long;
    constexpr int N = 1e5 + 5;
    int n, q;
    int x[N], t[N], m;

    struct Query {
      int l, r, id;
    } Q[N];

    int pos[N], L[N], R[N], sz, tot;
    int cnt[N], __cnt[N];
    ll ans[N];

    bool cmp(const Query& A, const Query& B) {
      if (pos[A.l] == pos[B.l]) return A.r < B.r;
      return pos[A.l] < pos[B.l];
    }

    void build() {
      sz = sqrt(n);
      tot = n / sz;
      for (int i = 1; i <= tot; i++) {
        L[i] = (i - 1) * sz + 1;
        R[i] = i * sz;
      }
      if (R[tot] < n) {
        ++tot;
        L[tot] = R[tot - 1] + 1;
        R[tot] = n;
      }
    }

    void Add(int v, ll& Ans) {
      ++cnt[v];
      Ans = max(Ans, 1LL * cnt[v] * t[v]);
    }

    void Del(int v) { --cnt[v]; }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> q;
      for (int i = 1; i <= n; i++) cin >> x[i], t[++m] = x[i];
      for (int i = 1; i <= q; i++) cin >> Q[i].l >> Q[i].r, Q[i].id = i;

      build();

      // Sort queries
      for (int i = 1; i <= tot; i++)
        for (int j = L[i]; j <= R[i]; j++) pos[j] = i;
      sort(Q + 1, Q + 1 + q, cmp);

      // Coordinate compression
      sort(t + 1, t + 1 + m);
      m = unique(t + 1, t + 1 + m) - (t + 1);
      for (int i = 1; i <= n; i++) x[i] = lower_bound(t + 1, t + 1 + m, x[i]) - t;

      int l = 1, r = 0, last_block = 0, __l;
      ll Ans = 0, tmp;
      for (int i = 1; i <= q; i++) {
        // Brute-force scan if query endpoints belong to the same block
        if (pos[Q[i].l] == pos[Q[i].r]) {
          for (int j = Q[i].l; j <= Q[i].r; j++) ++__cnt[x[j]];
          for (int j = Q[i].l; j <= Q[i].r; j++)
            ans[Q[i].id] = max(ans[Q[i].id], 1LL * t[x[j]] * __cnt[x[j]]);
          for (int j = Q[i].l; j <= Q[i].r; j++) --__cnt[x[j]];
          continue;
        }

        // Reinitialize Mo's algorithm range when entering a new block
        if (pos[Q[i].l] != last_block) {
          while (r > R[pos[Q[i].l]]) Del(x[r]), --r;
          while (l < R[pos[Q[i].l]] + 1) Del(x[l]), ++l;
          Ans = 0;
          last_block = pos[Q[i].l];
        }

        // Expand the right endpoint
        while (r < Q[i].r) ++r, Add(x[r], Ans);
        __l = l;
        tmp = Ans;

        // Expand the left endpoint
        while (__l > Q[i].l) --__l, Add(x[__l], tmp);
        ans[Q[i].id] = tmp;

        // Rollback
        while (__l < l) Del(x[__l]), ++__l;
      }
      for (int i = 1; i <= q; i++) cout << ans[i] << '\n';
      return 0;
    }
    ```

## References

-   [Rollback Mo's Algorithm and Its Simple Applications | Parsnip's Blog](https://www.cnblogs.com/Parsnip/p/10969989.html)
