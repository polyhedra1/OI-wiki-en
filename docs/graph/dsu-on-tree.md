author: abc1763613206, cesonic, Ir1d, MingqiHuang, xinchengo, xiaofu-15191, hsefz-ChenJunJie

## Introduction

What is a heuristic algorithm?

Heuristic algorithms are optimizations for certain algorithms based on human experience and intuition.

For example, the most common one is the heuristic merging in Disjoint Set Union (DSU). The code looks like this:

```cpp
void merge(int x, int y) {
  int xx = find(x), yy = find(y);
  if (size[xx] < size[yy]) swap(xx, yy);
  fa[yy] = xx;
  size[xx] += size[yy];
}
```

Here, for two sets of different sizes, we merge the smaller set into the larger one, rather than merging the larger set into the smaller one.

Why? The size of the set can be considered as the height of the set (in normal cases), and merging a set with a smaller height into one with a larger height obviously helps us find the parent more efficiently.

Letting the tree with the smaller height become a subtree of the tree with the larger height is an optimization that can be called a heuristic merging algorithm.

## Algorithm Content

DSU on tree is an algorithm for certain offline problems on trees that is faster than or equal to most other algorithms and is easier to understand and implement.

Consider the following problem: [Counting Colors on a Tree](https://www.luogu.com.cn/problem/U41492).

???+ note "Example Problem Introduction"
    Given a tree with $n$ nodes rooted at $1$, where node $u$ has color $c_u$, for each node $u$, query how many distinct colors appear in the subtree rooted at $u$.
    
    $n\le 2\times 10^5$.

![dsu-on-tree-1.png](./images/dsu-on-tree-1.svg)

Most solutions for this type of problem involve using complex data structures (like nested trees). If the problem can be solved offline, is there a simpler method?

## Process

Since it supports offline processing, consider outputting the answer in $O(1)$ after preprocessing.

The time complexity of a naive brute-force preprocessing is $O(n^2)$, which involves traversing each subtree for every node. The complexity of each traversal is clearly on the order of $n$, and there are $n$ nodes, so the total complexity is $O(n^2)$.

We can observe that the answer for each node is derived from its subtrees and itself. Consider using this property to solve the problem.

First, preprocess the subtree size and the "heavy child" for each node. The heavy child is defined the same way as in Heavy-Light Decomposition (HLD), i.e., the child with the largest subtree size. This process can be completed in $O(n)$ time.

We use $cnt_i$ to represent the frequency of color $i$, and $ans_u$ to represent the answer for node $u$.

When traversing node $u$, follow these steps:

1.  Traverse the light (non-heavy) children of $u$ and calculate their answers, but **do not retain the influence of these traversals on the $cnt$ array**.
2.  Traverse the heavy child of $u$ and **retain its influence on the $cnt$ array**.
3.  Traverse the subtree nodes of the light children of $u$ again, adding the contributions of these nodes to obtain the answer for $u$.

![dsu-on-tree-2.png](./images/dsu-on-tree-2.svg)

The figure above shows an example.

In this way, for each node, we traverse the heavy subtree once and the non-heavy subtrees twice, which is clearly the most efficient approach.

By executing this process, we obtain the answers for all subtrees of this node.

Why not merge the first and third steps? Because the $cnt$ array cannot be reused; otherwise, the space complexity would be too high. We need to complete this within $O(n)$ space.

Clearly, if a node $u$ is traversed $x$ times, its heavy child will be traversed $x$ times, and its light children (if any) will be traversed $2x$ times.

Note that after each traversal of a light child, the $cnt$ array must be cleared.

## Proof

Similar to Heavy-Light Decomposition, we define heavy edges and light edges (an edge connecting to a heavy child is a heavy edge, others are light edges). Regarding the definition of heavy children and heavy edges, see the figure below. For a tree with $n$ nodes:

The number of light edges from the root to any node on the tree is at most $\log n$. Suppose there are $x$ light edges from the root to a node, and the subtree size of that node is $y$. Clearly, the subtree size of a child connected by a light edge is less than half of its parent's subtree size. Thus, $y < n/2^x$. Since $n > 2^x$, it follows that $x < \log n$.

Furthermore, if a node is the heavy child of its parent, its subtree is the largest among its siblings. Therefore, for any node, the parent nodes connected by heavy edges on the path to the root will not traverse this node when calculating their answers. Thus, the number of times a node is traversed equals the number of light edges on the path to the root $+1$ (the $+1$ is because it must be traversed itself). Therefore, the number of times a node is traversed is $\le \log n + 1$. The total time complexity is $O(n(\log n + 1)) = O(n \log n)$, and outputting the answers takes $O(m)$.

![dsu-on-tree-3.png](./images/dsu-on-tree-3.svg)

*The bold edges in the figure are heavy edges, and the child nodes connected by heavy edges are heavy children.*

## Optimization

As mentioned in the proof, DSU on tree uses the concept of light and heavy children from Heavy-Light Decomposition to accelerate merging. Given this, we can also directly use the DFS order obtained from Heavy-Light Decomposition to convert recursion into iteration, further optimizing the constant factor of DSU on tree.

The DFS order itself has the following property: the subtree of a node is always contiguous in the DFS order. Therefore, we can traverse the DFS order array in reverse. This ensures that when we traverse a node, its subtree nodes have already been processed.

The DFS order obtained from Heavy-Light Decomposition has the following excellent property: a heavy chain is always contiguous in the DFS order. Therefore, when traversing nodes in reverse DFS order, for a node at the top of a heavy chain, the next node to be traversed is definitely not its parent, so its influence must be cleared. Besides that, for nodes not at the top of a heavy chain, the previous node traversed is either its heavy child or a node from another branch whose influence has already been cleared, so it can directly inherit its influence. Based on this, we use the DFS order to quickly count the influence of all light children and record the answer.

The above process is called the non-recursive/iterative implementation of DSU on tree (also known as the DFS order implementation of DSU on tree). Compared to the original recursive implementation, it reduces the time and space overhead of recursive function calls and achieves significant constant optimization, **especially when dealing with trees containing many chain-like structures, where it has a significant advantage in stack space.**

## Implementation

??? example "Reference Implementation"
    === "Recursive Implementation"
        ```cpp
        #include <cstdio>
        #include <vector>
        using namespace std;

        constexpr int N = 2e5 + 5;

        int n, m;

        // g[u]: stores nodes adjacent to u
        vector<int> g[N];

        // sz: subtree size
        // big: heavy child
        // col: node color
        // L[u]: DFS order of node u
        // R[u]: maximum DFS order in node u's subtree
        // Node[i]: node with DFS order i
        // totdfn: node counter, also the maximum DFS order visited
        // ans: stores the answer
        // cnt[i]: count of nodes with color i
        // totColor: number of distinct colors encountered
        int sz[N], big[N], col[N], L[N], R[N], Node[N], totdfn;
        int ans[N], cnt[N], totColor;

        void add(int u) {
          if (cnt[col[u]] == 0) ++totColor;
          cnt[col[u]]++;
        }

        void del(int u) {
          cnt[col[u]]--;
          if (cnt[col[u]] == 0) --totColor;
        }

        int getAns() { return totColor; }

        void dfs0(int u, int p) {
          L[u] = ++totdfn;
          Node[totdfn] = u;
          sz[u] = 1;
          for (int v : g[u])
            if (v != p) {
              dfs0(v, u);
              sz[u] += sz[v];
              if (!big[u] || sz[big[u]] < sz[v]) big[u] = v;
            }
          R[u] = totdfn;
        }

        void dfs1(int u, int p, bool keep) {
          // calculate answer for light children
          for (int v : g[u])
            if (v != p && v != big[u]) {
              dfs1(v, u, false);
            }
          // calculate answer for heavy child and preserve data for inheritance
          if (big[u]) {
            dfs1(big[u], u, true);
          }
          for (int v : g[u])
            if (v != p && v != big[u]) {
              // subtree nodes form a contiguous DFS order range, can be traversed directly
              for (int i = L[v]; i <= R[v]; i++) {
                add(Node[i]);
              }
            }
          add(u);
          ans[u] = getAns();
          if (!keep) {
            for (int i = L[u]; i <= R[u]; i++) {
              del(Node[i]);
            }
          }
        }

        int main() {
          scanf("%d", &n);
          for (int i = 1; i < n; i++) {
            int u, v;
            scanf("%d%d", &u, &v);
            g[u].push_back(v);
            g[v].push_back(u);
          }
          for (int i = 1; i <= n; i++) scanf("%d", &col[i]);
          dfs0(1, 0);
          dfs1(1, 0, false);
          scanf("%d", &m);
          for (int i = 1; i <= m; i++) {
            int q;
            scanf("%d", &q);
            printf("%d\n", ans[q]);
          }
          return 0;
        }
        ```
    
    === "Non-recursive Implementation"
        ```cpp
        #include <cstdio>
        #include <vector>
        using namespace std;

        constexpr int N = 2e5 + 5;

        int n, m;

        // g[u]: stores nodes adjacent to u
        vector<int> g[N];

        // sz: subtree size
        // son[u]: ID of node u's heavy child
        // col: node color
        // dfn[u]: DFS order of node u
        // bottom[u]: maximum DFS order in node u's subtree
        // totdfn: node counter, also the maximum DFS order visited
        // fa[u]: ID of node u's parent
        // top[u]: ID of the top node of the heavy chain containing u
        // rnk[i]: node with DFS order i
        // ans[u]: stores the answer
        // cnt[i]: count of nodes with color i
        // totColor: number of distinct colors encountered
        int sz[N], son[N], col[N], dfn[N], fa[N], bottom[N], totdfn;
        int top[N], rnk[N];
        int ans[N], cnt[N], totColor;

        void add(int u) {
          if (cnt[col[u]] == 0) ++totColor;
          cnt[col[u]]++;
        }

        void del(int u) {
          cnt[col[u]]--;
          if (cnt[col[u]] == 0) --totColor;
        }

        int getAns() { return totColor; }

        void dfs0(int u, int p) {
          sz[u] = 1;
          fa[u] = p;
          for (int v : g[u])
            if (v != p) {
              dfs0(v, u);
              sz[u] += sz[v];
              if (!son[u] || sz[son[u]] < sz[v]) son[u] = v;
            }
        }

        void dfs1(int u, int t) {
          rnk[bottom[u] = dfn[u] = ++totdfn] = u;
          top[u] = t;
          if (!son[u]) return;
          dfs1(son[u], t);
          for (int v : g[u])
            if (v != fa[u] && v != son[u]) dfs1(v, v);
          bottom[u] = totdfn;
        }

        void dsu_on_tree() {
          for (int i = totdfn; i >= 1; i--) {
            int u = rnk[i];
            for (int v : g[u])
              if (v != fa[u] && v != son[u]) {
                for (int i = dfn[v]; i <= bottom[v]; i++) {
                  add(rnk[i]);
                }
              }
            add(u);
            ans[u] = getAns();
            if (u == top[u]) {
              for (int i = dfn[u]; i <= bottom[u]; i++) {
                del(rnk[i]);
              }
            }
          }
        }

        int main() {
          scanf("%d", &n);
          for (int i = 1; i < n; i++) {
            int u, v;
            scanf("%d%d", &u, &v);
            g[u].push_back(v);
            g[v].push_back(u);
          }
          for (int i = 1; i <= n; i++) scanf("%d", &col[i]);
          dfs0(1, 1);
          dfs1(1, 1);
          dsu_on_tree();
          scanf("%d", &m);
          for (int i = 1; i <= m; i++) {
            int q;
            scanf("%d", &q);
            printf("%d\n", ans[q]);
          }
          return 0;
        }
        ```

## Applications

1.  Problems where the intended solution is DSU on tree.

    For example, [CF741D](http://codeforces.com/problemset/problem/741/D). Given a tree where each node has a weight represented by a letter from 'a' to 'v', each query asks to find a path in a subtree such that the characters on the path can be rearranged to form a palindrome.

    Since it becomes a palindrome after rearrangement, a character appearing twice is equivalent to not appearing at all. That is, the path must satisfy the condition that **at most one character appears an odd number of times**.

    The standard approach is to perform a DFS for each node, and upon reaching a node, brute-force all letters to find paths where the number of characters with odd frequencies is $\le 1$, then take the maximum length. This is $O(n^2 \log n)$, which can be optimized to $O(n \log^2 n)$ using DSU on tree. For specific details, refer to the extended reading below.

2.  Problems that can be solved with DSU tricks.

    It can be used to solve partial points for problems intended for nested trees (without modification operations), and the complexity of DSU is better than the $O(n\sqrt{m})$ of Mo's Algorithm on trees.

## Practice Problems

[CF600E Lomsat gelral](http://codeforces.com/problemset/problem/600/E)

Problem translation: Nodes in a tree have colors. A color dominates a subtree if and only if no other color appears more frequently in that subtree. Find the sum of all colors that dominate each subtree.

[UOJ284 Happy Game Chicken](https://uoj.ac/problem/284)

[CF1709E XOR Tree](https://codeforces.com/contest/1709/problem/E)

## References and Notes

[DSU on tree introduced by the author of CF741D](http://codeforces.com/blog/entry/44351)

[Solution by the same author](http://codeforces.com/blog/entry/48871)
