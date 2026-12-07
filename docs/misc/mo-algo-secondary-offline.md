author: Lyccrius, AtomAlpaca

## Overview

Sometimes we encounter problems that seem very suitable for Mo's Algorithm, but their single-step transitions are not $O(1)$. In such cases, directly using Mo's Algorithm—even if we tune the block size—will lead to an incorrect time complexity.

At this point, if the contribution of each transition to the answer can be expressed as a difference (i.e., using prefix differences), we can split these transitions, offline them, and process them in batches using other algorithms.

Let $f(x, l, r)$ denote the contribution of $x$ with respect to $[l, r]$.

For example, when expanding the current interval $[l, r]$ to $[l, r + 1]$, we need to calculate $f(a_{r + 1}, l, r)$. If it can be differenced, it can be written as $f(a_{r + 1}, 1, r) - f(a_{r + 1}, 1, l - 1)$, where the first term can be preprocessed for each $r$, and the second term can be stored offline corresponding to $l - 1$, then enumerated from smallest to largest and processed using a sweep line. Other transition directions can be handled similarly.

This algorithm of offlining the transitions once more on top of Mo's Algorithm (which is already an offline algorithm) is called **Two-Pass Mo's Algorithm** (or Quadratic Mo's Algorithm).

Let's understand this through actual problems.

## Example Problems

???+ note "[Luogu P5047 [Ynoi2019 Simulation Test] Yuno loves sqrt technology II](https://www.luogu.com.cn/problem/P5047)"
    Given a sequence $a$ of length $n$ and $m$ queries, each querying the number of inversions within a given interval.
    
    Data range: $1 \leq n, m \leq 10^5$, $0 \leq a_i \leq 10^9$.

Direct Mo's Algorithm requires at least $O(\log n)$ per transition, and the information needed for each transition is "the rank of a number within a certain interval." Since this information can be differenced with respect to the interval, we consider Two-Pass Mo's Algorithm.

Suppose we expand $[l, r]$ to $[l, r + 1]$; what we need is the number of elements in the interval $[l, r]$ that are greater than $a_{r + 1}$.
Let $f(x, r)$ denote the number of elements in $[1, r]$ that are greater than $a_x$, and let $g(x, r)$ denote the number of elements in $[1, r]$ that are smaller than $a_x$. Then the change in the answer can be written as $f(r + 1, r) - f(r + 1, l - 1)$.

Similarly, the change when shrinking $[l, r]$ to $[l, r - 1]$ can be written as $-f(r, r - 1) + f(r, l - 1)$; expanding $[l, r]$ to $[l - 1, r]$ can be written as $g(l - 1, r) - g(l - 1, l - 2)$, and shrinking $[l, r]$ to $[l + 1, r]$ can be written as $-g(l, r) + g(l, l - 1)$.

For $f(x, x - 1)$ and $g(x, x - 1)$ in these formulas, they can be preprocessed in $O(n \log n)$ time using a Fenwick Tree; for the remaining $f(x, p)$ and $g(x, p)$ terms, we store $x$ offline at $p$ and process them in batches.

Here is a trick to optimize space: we find that when processing each query, the $x$'s offlined to $p$ form a contiguous segment. Therefore, we do not need to store every single endpoint movement; we only need to store the adjusted segment. This reduces our space complexity from the total number of operations $O(n\sqrt{m})$ down to the number of queries $O(m)$.

Now we handle the subproblem obtained from our second offlining: adding numbers to a set and querying the rank of a number in the set. The total number of endpoint movements in Mo's Algorithm is $O(n\sqrt{m})$, while the array has a length of only $O(n)$. Thus, we consider using value-range square root decomposition with $O(\sqrt{n})$ insertion and $O(1)$ query to solve this problem.

Thus, we have solved this problem with a time complexity of $O(n \sqrt{m} + n \sqrt{n})$ and a space complexity of $O(n + m)$.

Finally, it is worth noting that what we obtain are the changes in the answer at each step rather than the answers themselves, so we need to compute their prefix sums to get the final answers.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstring>
    #include <iostream>
    #include <vector>

    constexpr int MAX = 1e5 + 5;
    constexpr int MAXX = 4e2 + 5;
    constexpr int MX = 1e5;
    typedef long long ll;

    int n, m, sz, _sz;
    int a[MAX], b[MAX], bl[MAX], st[MAXX], ed[MAXX], b1[MAXX], b2[MAX], p1[MAX],
        p2[MAX];
    ll ans[MAX];

    struct N {
      int l, r, id, x, y;
    };

    std::vector<N> v[MAX];

    struct Q {
      int l, r, id;
      ll ans = 0;
    } q[MAX];

    bool cmp(Q a, Q b) {
      if (a.l / _sz != b.l / _sz) {
        return a.l < b.l;
      }
      return ((a.l / _sz) & 1) ? a.r < b.r : a.r > b.r;
    }

    void init() {
      sz = sqrt(MX);
      for (int i = 1; i <= sz; ++i) {
        st[i] = (MX / sz) * (i - 1) + 1;
        ed[i] = (MX / sz) * i;
      }
      ed[sz] = MX;
      for (int i = 1; i <= sz; ++i) {
        for (int j = st[i]; j <= ed[i]; ++j) {
          bl[j] = i;
        }
      }
    }

    void clear() {
      memset(b1, 0, sizeof(b1));
      memset(b2, 0, sizeof(b2));
    }

    void mdf(int x) {
      for (int i = bl[x]; i <= sz; ++i) {
        ++b1[i];
      }
      for (int i = x; i <= ed[bl[x]]; ++i) {
        ++b2[i];
      }
    }

    int qry(int x) {
      if (!x) {
        return 0;
      }
      return b1[bl[x] - 1] + b2[x];
    }

    int main() {
      scanf("%d%d", &n, &m);
      init();
      _sz = sqrt(m);
      for (int i = 1; i <= n; ++i) {
        scanf("%d", &a[i]);
        b[i] = a[i];
      }
      std::sort(b + 1, b + n + 1);
      int len = std::unique(b + 1, b + n + 1) - b - 1;
      for (int i = 1; i <= n; ++i) {
        a[i] = std::lower_bound(b + 1, b + len + 1, a[i]) - b;
      }
      for (int i = 1; i <= n; ++i) {
        p1[i] = qry(a[i] - 1);
        p2[i] = qry(n) - qry(a[i]);
        mdf(a[i]);
      }
      for (int i = 1; i <= m; ++i) {
        scanf("%d%d", &q[i].l, &q[i].r);
        q[i].id = i;
      }
      std::sort(q + 1, q + m + 1, cmp);
      clear();
      for (int i = 1, L = 1, R = 0; i <= m; ++i) {
        int l = q[i].l, r = q[i].r;
        if (L > l) {
          v[R].push_back({l, L - 1, i, 1, 0});
        }
        while (L > l) {
          --L;
          q[i].ans -= p1[L];
        }
        if (R < r) {
          v[L - 1].push_back({R + 1, r, i, -1, 1});
        }
        while (R < r) {
          ++R;
          q[i].ans += p2[R];
        }
        if (L < l) {
          v[R].push_back({L, l - 1, i, -1, 0});
        }
        while (L < l) {
          q[i].ans += p1[L];
          ++L;
        }
        if (R > r) {
          v[L - 1].push_back({r + 1, R, i, 1, 1});
        }
        while (R > r) {
          q[i].ans -= p2[R];
          --R;
        }
      }
      for (int i = 1; i <= n; ++i) {
        mdf(a[i]);
        for (N j : v[i]) {
          for (int k = j.l; k <= j.r; ++k) {
            if (j.y == 0) {
              q[j.id].ans += j.x * qry(a[k] - 1);
            } else {
              q[j.id].ans += j.x * (i - qry(a[k]));
            }
          }
        }
      }
      for (int i = 2; i <= m; ++i) {
        q[i].ans += q[i - 1].ans;
      }
      for (int i = 1; i <= m; ++i) {
        ans[q[i].id] = q[i].ans;
      }
      for (int i = 1; i <= m; ++i) {
        printf("%lld\n", ans[i]);
      }
    }
    ```

???+ note "[Luogu P5501 [LnOI2019] Accept All, Reject None](https://www.luogu.com.cn/problem/P5501)"
    Multiple queries asking for the sum of "Abbi values" of all numbers in the interval $[l, r]$.
    
    The Abbi value is defined as: if $a_i$ is the $k$-th smallest number in the query interval $[l, r]$, then its "Abbi value" equals $ka_i$.

Let $f(x, r)$ be the sum of numbers in $[1, r]$ that are greater than $a_x$, and $g(x, r)$ be the count of numbers in $[1, r]$ that are greater than $a_x$. When we move the right endpoint to the right, the generated contribution is $f(r, r - 1) - f(r, l - 1) + a_r(r - l + 1 - (g(r, r - 1) -g(r, l - 1)))$. The other transition directions can be written similarly and will not be repeated here.

The terms $f(r, r - 1)$ and $g(r, r - 1)$ in the above formula can still be preprocessed, while the remaining terms can be offlined to the other endpoint and processed using a sweep line. What still needs to be handled are $O(n)$ insertions and $O(n\sqrt{m})$ rank queries, so they can likewise be solved using value-range square root decomposition.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstring>
    #include <iostream>
    #include <vector>

    constexpr int MAX = 1e5 + 5;
    constexpr int MAXX = 4e2 + 5;
    constexpr int MX = 1e5;

    typedef long long ll;

    ll n, m, sz, _sz, sm;
    ll st[MAXX], ed[MAXX], bl[MAX], a[MAX], ans[MAX], sm1[MAXX], sm3[MAXX],
        sm2[MAX], sm4[MAX], s[MAX], pre[MAX];

    void init() {
      sz = sqrt(MX);
      for (int i = 1; i <= sz; ++i) {
        st[i] = (MX / sz) * (i - 1) + 1;
        ed[i] = (MX / sz) * i;
      }
      ed[sz] = MX;
      for (int i = 1; i <= sz; ++i) {
        for (int j = st[i]; j <= ed[i]; ++j) {
          bl[j] = i;
        }
      }
    }

    void mdf(ll x) {
      sm += x;
      for (int i = bl[x]; i <= sz; ++i) {
        ++sm1[i];
        sm3[i] += x;
      }
      for (int i = x; i <= ed[bl[x]]; ++i) {
        ++sm2[i];
        sm4[i] += x;
      }
    }

    ll qry(ll x) {
      if (!x) {
        return 0;
      }
      return sm1[bl[x] - 1] + sm2[x];
    }

    ll _qry(ll x) {
      if (!x) {
        return 0;
      }
      return sm3[bl[x] - 1] + sm4[x];
    }

    void clear() {
      sm = 0;
      memset(sm1, 0, sizeof(sm1));
      memset(sm2, 0, sizeof(sm2));
      memset(sm3, 0, sizeof(sm3));
      memset(sm4, 0, sizeof(sm4));
    }

    struct Q {
      ll l, r, id, ans;
    } q[MAX];

    struct N {
      ll l, r, id, x;
    };

    std::vector<N> v[MAX];

    bool cmp(Q a, Q b) {
      if (a.l / _sz != b.l / _sz) {
        return a.l < b.l;
      } else {
        return ((a.l / _sz) & 1) ? a.r < b.r : a.r > b.r;
      }
    }

    int main() {
      scanf("%lld%lld", &n, &m);
      _sz = n / sqrt(m);
      init();
      for (int i = 1; i <= n; ++i) {
        scanf("%lld", &a[i]);
        s[i] = s[i - 1] + a[i];
      }
      for (int i = 1; i <= n; ++i) {
        pre[i] = qry(a[i] - 1) * a[i] + sm - _qry(a[i]);
        mdf(a[i]);
      }
      clear();
      for (int i = 1; i <= m; ++i) {
        scanf("%lld%lld", &q[i].l, &q[i].r);
        q[i].id = i;
      }
      std::sort(q + 1, q + m + 1, cmp);
      for (int i = 1, L = 1, R = 0; i <= m; ++i) {
        int l = q[i].l, r = q[i].r;
        if (L > l) {
          v[R].push_back({l, L - 1, i, 1});
        }
        while (L > l) {
          --L;
          q[i].ans -= pre[L];
        }
        if (R < r) {
          v[L - 1].push_back({R + 1, r, i, -1});
        }
        while (R < r) {
          ++R;
          q[i].ans += pre[R];
        }
        if (L < l) {
          v[R].push_back({L, l - 1, i, -1});
        }
        while (L < l) {
          q[i].ans += pre[L];
          ++L;
        }
        if (R > r) {
          v[L - 1].push_back({r + 1, R, i, 1});
        }
        while (R > r) {
          q[i].ans -= pre[R];
          --R;
        }
      }
      for (int i = 1; i <= n; ++i) {
        mdf(a[i]);
        for (N j : v[i]) {
          for (int k = j.l; k <= j.r; ++k) {
            q[j.id].ans += 1ll * j.x * (qry(a[k] - 1) * a[k] + sm - _qry(a[k]));
          }
        }
      }
      for (int i = 2; i <= m; ++i) {
        q[i].ans += q[i - 1].ans;
      }
      for (int i = 1; i <= m; ++i) {
        ans[q[i].id] = q[i].ans + s[q[i].r] - s[q[i].l - 1];
      }
      for (int i = 1; i <= m; ++i) {
        printf("%lld\n", ans[i]);
      }
      return 0;
    }
    ```
