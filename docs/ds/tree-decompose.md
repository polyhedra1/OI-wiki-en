author: ouuan, Ir1d, Marcythm, Xeonacid

## Methods of Tree Partitioning

You can refer to [True - Mo's Algorithm on Trees](../misc/mo-algo-on-tree.md).

You can also refer to [ouuan's Blog: Detailed Explanation of Mo's Algorithm, Mo's Algorithm with Modifications, and Mo's Algorithm on Trees - Mo's Algorithm on Trees](https://ouuan.github.io/莫队、带修莫队、树上莫队详解/#树上莫队).

For Mo's Algorithm on Trees, you can similarly refer to the two articles above.

## Applications of Tree Partitioning

Aside from Mo's Algorithm, tree partitioning can also be flexibly applied to certain tree-related problems. However, problems solvable by tree partitioning often have more efficient approaches, so there are relatively few related problems.

As a side note, the tree partitioning solution for "gty's Girlfriend Tree" can be hacked by a star graph.

### [BZOJ4763 Setsuna](https://hydro.acp/bzoj-P4763)

First, partition the tree. Then, for the key nodes of each block, precompute the bitset of colors on the path from each key node to its ancestors that are also key nodes, as well as the nearest key node ancestor for each key node. The complexity is $O(n\sqrt{n} + \frac{nc}{32})$, where $n\sqrt{n}$ is the complexity of brute-force jumping upwards from each key node, and $\frac{nc}{32}$ is the complexity of storing $O(n)$ `bitsets`.

When answering a query, first brute-force jump from the endpoints of the path to the key node of their respective blocks, then jump block by block upwards until reaching the block containing the $\operatorname{LCA}$, and finally brute-force jump to the $\operatorname{LCA}$. The `bitsets` between key nodes have already been precomputed, and the remaining parts are computed during the brute-force jumps. The single-query complexity is $O(\sqrt{n} + \frac{c}{32})$, where $\sqrt{n}$ is the complexity of intra-block brute-force jumps and inter-block upward jumps, and $O(\frac{c}{32})$ is the complexity of merging the precomputed results with the results of the brute-force jumps. The number of distinct colors can be queried using `bitset`'s `count()`, and the $\operatorname{mex}$ can be found using `bitset`'s `_Find_first()`.

Therefore, the total complexity is $O((n + m)(\sqrt{n} + \frac{c}{32}))$.

??? note "Reference Code"
    ```cpp
    #include <bitset>
    #include <cctype>
    #include <iostream>

    #if defined(_MSC_VER) && !defined(__clang__)
    #include <immintrin.h>
    #endif

    using namespace std;

    constexpr int N = 100010;
    constexpr int B = 666;
    constexpr int C = 30000;

    void add(int u, int v);
    void dfs(int u);

    int head[N], nxt[N << 1], to[N << 1], cnt;
    int n, m, type, c[N], fa[N], dep[N], sta[N], top, tot, bl[N], key[N / B + 5],
        p[N], keyid[N];
    bool vis[N];
    bitset<C> bs[N / B + 5][N / B + 5], temp;

    template <size_t N>
    size_t find_first(std::bitset<N> b) {
    #if defined(__GNUC__) && !defined(__clang__)
      return b._Find_first();
    #elif defined(_MSC_VER) && !defined(__clang__)
      using word_t = decltype(b._Getword(0));
      constexpr ptrdiff_t word_len = CHAR_BIT * sizeof(word_t);
      constexpr ptrdiff_t words = N == 0 ? 0 : (N - 1) / word_len;
      size_t ans = 0;
      for (size_t i = 0; i <= words; ++i)
        if (b._Getword(i) != 0) {
          if (sizeof(word_t) == sizeof(unsigned int))
            return i * word_len + _tzcnt_u32(b._Getword(i));
          else
            return i * word_len + _tzcnt_u64(b._Getword(i));
        }
      return N;
    #else
      auto s = b.to_string();
      for (size_t i = s.size() - 1; ~i; --i)
        if (s[i] & 1) return s.size() - 1 - i;
      return N;
    #endif
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int i, u, v, x, y, k, lastans = 0;
      cin >> n >> m >> type;

      for (i = 1; i <= n; ++i) cin >> c[i];

      for (i = 1; i < n; ++i) {
        cin >> u >> v;
        add(u, v);
        add(v, u);
      }

      dfs(1);

      if (!tot) ++tot;
      if (keyid[key[tot]] == tot) keyid[key[tot]] = 0;
      key[tot] = 1;
      keyid[1] = tot;
      while (top) bl[sta[top--]] = tot;

      for (i = 1; i <= tot; ++i) {  // Preprocessing
        if (vis[key[i]]) continue;
        vis[key[i]] = true;
        temp.reset();
        for (u = key[i]; u; u = fa[u]) {
          temp[c[u]] = 1;
          if (keyid[u]) {
            if (!p[key[i]] && u != key[i]) p[key[i]] = u;
            bs[keyid[key[i]]][keyid[u]] = temp;
          }
        }
      }

      while (m--) {
        cin >> k;
        temp.reset();
        while (k--) {
          cin >> x >> y;
          u = x ^= lastans;
          v = y ^= lastans;

          while (key[bl[x]] != key[bl[y]]) {
            if (dep[key[bl[x]]] > dep[key[bl[y]]]) {
              if (x == u) {  // If it is the first jump, brute-force jump to the key point
                while (x != key[bl[u]]) {
                  temp[c[x]] = 1;
                  x = fa[x];
                }
              } else
                x = p[x];  // Otherwise, jump a whole block
            } else {
              if (y == v) {
                while (y != key[bl[v]]) {
                  temp[c[y]] = 1;
                  y = fa[y];
                }
              } else
                y = p[y];
            }
          }

          if (keyid[x]) temp |= bs[keyid[key[bl[u]]]][keyid[x]];
          if (keyid[y]) temp |= bs[keyid[key[bl[v]]]][keyid[y]];

          while (x != y) {
            if (dep[x] > dep[y]) {
              temp[c[x]] = 1;
              x = fa[x];
            } else {
              temp[c[y]] = 1;
              y = fa[y];
            }
          }
          temp[c[x]] = true;
        }
        int ans1 = temp.count(), ans2 = find_first(~temp);
        cout << ans1 << ' ' << ans2 << '\n';
        lastans = (ans1 + ans2) * type;
      }

      return 0;
    }

    void dfs(int u) {  // Find points according to the problem
      int i, v, t = top;
      for (i = head[u]; i; i = nxt[i]) {
        v = to[i];
        if (v == fa[u]) continue;
        fa[v] = u;
        dep[v] = dep[u] + 1;
        dfs(v);
        if (top - t >= B) {
          key[++tot] = u;
          if (!keyid[u]) keyid[u] = tot;
          while (top > t) bl[sta[top--]] = tot;
        }
      }
      sta[++top] = u;
    }

    void add(int u, int v) {
      nxt[++cnt] = head[u];
      head[u] = cnt;
      to[cnt] = v;
    }
    ```

### [BZOJ4812 Yuno Plays Poker](https://hydro.ac/p/bzoj-P4812)

This problem is essentially identical to the previous one, with the only difference being how to calculate the answer after obtaining the `bitset`.

~~Since BZOJ uses a total time limit across all test cases and is hard to hack, you can pass it using `_Find_next()`.~~

The correct approach is to process every $16$ bits together, precomputing the number of consecutive ones from the high end, consecutive ones from the low end, and the contribution in the middle for $2^{16}$ possible cases. However, this requires writing a custom `bitset`, because the standard library's `bitset` does not allow extracting a specific $16$-bit slice...

You can refer to [this blog post](https://www.cnblogs.com/FallDream/p/bzoj4763.html) for the code.
