author: StudyingFather, Backl1ght, countercurrent-time, Ir1d, greyqz, MicDZ, ouuan

`bitset` is frequently used for decision and counting problems that are difficult to maintain with conventional data structures, while Mo's Algorithm can maintain interval information that is similarly challenging. Combining the two allows us to leverage the advantages of both.

## Example Problem [Luogu P4688 [Ynoi2016] Falling into the Rabbit Hole](https://www.luogu.com.cn/problem/P4688)

This problem fits the characteristics of Mo's Algorithm combined with `bitset` mentioned above. We can use a `bitset` to store all the values that appear within each interval. The answer to a group of queries is simply the sum of the lengths of all intervals minus the number of elements in their intersection multiplied by $3$ ($3$ times the intersection size).

However, using `bitset` within Mo's Algorithm also requires adjusting the algorithm to fit the characteristics of `bitset`:

1.  `bitset` does not handle the simultaneous occurrence of multiple identical values very well. We can use the sum of the discretized value of the current element and its occurrence count in the current interval as the object to insert into the `bitset`.
2.  In our usual implementation of Mo's Algorithm, we might not pay attention to the order of the four pointer-moving operations. As a result, during pointer movement, the left endpoint of an interval might temporarily appear to the right of the right endpoint, resulting in a negative interval length and thus a negative element count. In other cases, this has no effect, but in this problem, the elements inserted into the `bitset` depend on the element count. Therefore, we must carefully order the four pointer-moving functions, placing the statements that move the left and right pointers outward (to the left and right, respectively) before those that move them inward, preventing negative values from being inserted into the `bitset`.
3.  Although `bitset` is space-efficient, it still cannot withstand a data scale of $10^5 \times 10^5$. Therefore, we need to divide the queries into constant-sized blocks and process them separately, ensuring that the time complexity remains unchanged while the space usage is kept just within the limits.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <bitset>
    #include <cmath>
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr int N = 100005, M = N / 3 + 10;
    int n, m, maxn;
    int a[N], ans[M], cnt[N];
    bitset<N> sum[M], now;

    struct query {
      int l, r, id;

      bool operator<(const query& x) const {
        if (l / maxn != x.l / maxn) return l < x.l;
        return (l / maxn) & 1 ? r < x.r : r > x.r;
      }
    } q[M * 3];

    void static_set() {
      static int tmp[N];
      memcpy(tmp, a, sizeof(a));
      sort(tmp + 1, tmp + n + 1);
      for (int i = 1; i <= n; i++)
        a[i] = lower_bound(tmp + 1, tmp + n + 1, a[i]) - tmp;
    }

    void add(int x) {
      now.set(x + cnt[x]);
      cnt[x]++;
    }

    void del(int x) {
      cnt[x]--;
      now.reset(x + cnt[x]);
    }

    void solve() {
      int cnt = 0, tot = 0;
      now.reset();
      for (tot = 0; tot < M - 5 && m; tot++) {
        m--;
        ans[tot] = 0;
        sum[tot].set();
        for (int j = 0; j < 3; j++) {
          cin >> q[cnt].l >> q[cnt].r;
          q[cnt].id = tot;
          ans[tot] += q[cnt].r - q[cnt].l + 1;
          cnt++;
        }
      }
      sort(q, q + cnt);
      for (int i = 0, l = 1, r = 0; i < cnt; i++) {
        while (l > q[i].l) add(a[--l]);
        while (r < q[i].r) add(a[++r]);
        while (l < q[i].l) del(a[l++]);
        while (r > q[i].r) del(a[r--]);
        sum[q[i].id] &= now;
      }
      for (int i = 0; i < tot; i++)
        cout << ans[i] - (int)sum[i].count() * 3 << '\n';
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      for (int i = 1; i <= n; i++) cin >> a[i];
      static_set();
      maxn = sqrt(n);
      solve();
      memset(cnt, 0, sizeof(cnt));
      solve();
      memset(cnt, 0, sizeof(cnt));
      solve();
      return 0;
    }
    ```

## Practice Problems

-   [Luogu P3674 Xiao Qingxin's Scum's Wish](https://www.luogu.com.cn/problem/P3674)
-   [Luogu P5355 [Ynoi2017] Youni's Corn Field](https://www.luogu.com.cn/problem/P5355)
-   [Luogu P5313 [Ynoi2011] WBLT](https://www.luogu.com.cn/problem/P5313)
