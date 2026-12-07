author: aaron20100919

Tree DP is dynamic programming on trees. Due to the inherent recursive nature of trees, Tree DP is usually implemented using recursion.

## Basics

Let's use the following problem to introduce the general process of Tree DP.

???+ note "Example Problem [Luogu P3372 / P1352 Strategic Meeting without Boss](https://www.luogu.com.cn/problem/P1352)"
    There are $n$ employees in a university, numbered from $1$ to $n$. There are subordinate relationships among them, which means their relations form a tree rooted at the president, where parent nodes are the direct superiors of child nodes. Now there is an anniversary party, and inviting any employee will increase a certain amount of happiness index $a_i$. However, if the direct supervisor of an employee attends the party, that employee will stubbornly refuse to attend. Therefore, write a program to calculate which employees should be invited to maximize the total happiness index, and output the maximum happiness index.

We define $f(i,0/1)$ as the optimal solution for the subtree rooted at $i$ (the second dimension being $0$ means $i$ does not attend the party, and $1$ means $i$ attends).

For each state, there are two choices (where $x$ below denotes a child of $i$):

-   When the supervisor does not attend the party, the subordinates can either attend or not attend, in which case $f(i,0) = \sum\max \{f(x,1),f(x,0)\}$;
-   When the supervisor attends the party, none of the subordinates will attend, in which case $f(i,1) = \sum{f(x,0)} + a_i$.

We can use DFS to update the optimal solution of the current node when returning from the recursive calls.

```cpp
#include <algorithm>
#include <iostream>
using namespace std;

struct edge {
  int v, next;
} e[6005];

int head[6005], n, cnt, f[6005][2], ans, is_h[6005], vis[6005];

void addedge(int u, int v) {  // Build the graph
  e[++cnt].v = v;
  e[cnt].next = head[u];
  head[u] = cnt;
}

void calc(int k) {
  vis[k] = 1;
  for (int i = head[k]; i; i = e[i].next) {  // Iterate over each child node of the current node
    if (vis[e[i].v]) continue;
    calc(e[i].v);
    f[k][1] += f[e[i].v][0];
    f[k][0] += max(f[e[i].v][0], f[e[i].v][1]);  // State transition equation
  }
  return;
}

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n;
  for (int i = 1; i <= n; i++) cin >> f[i][1];
  for (int i = 1; i < n; i++) {
    int l, k;
    cin >> l >> k;
    is_h[l] = 1;
    addedge(k, l);
  }
  for (int i = 1; i <= n; i++)
    if (!is_h[i]) {  // Start DFS from the root node
      calc(i);
      cout << max(f[i][1], f[i][0]);
      return 0;
    }
}
```

The state of Tree DP is generally the optimal solution of the current node. First, traverse all optimal solutions of the subtrees using DFS, then pass them upward to the parent node of the subtrees for transition, and finally, the value at the root node is the desired optimal solution.

### Practice Problems

-   [HDU 2196 Computer](https://acm.hdu.edu.cn/showproblem.php?pid=2196)

-   [POJ 1463 Strategic game](http://poj.org/problem?id=1463)

-   [\[POI2014\]FAR-FarmCraft](https://www.luogu.com.cn/problem/P3574)

## Knapsack on Trees

Knapsack problems on trees are, simply put, a combination of knapsack problems and Tree DP.

???+ note "Example Problem [Luogu P2014 CTSC1997 Course Selection](https://www.luogu.com.cn/problem/P2014)"
    There are $n$ courses, where the credit of the $i$-th course is $a_i$. Each course has zero or one prerequisite course. Courses with prerequisites require finishing their prerequisite course before they can be taken.
    
    A student needs to choose $m$ courses. Find the maximum credits they can obtain.
    
    $n,m \leq 300$

The characteristic that each course has at most one prerequisite is similar to the property in a rooted tree where a node has at most one parent.

Therefore, we can build a tree based on this property, and all courses form a forest. For ease of processing, we can add a dummy course with $0$ credits (numbered $0$) as the prerequisite for all courses that have no prerequisites. This turns the forest into a tree rooted at course $0$.

We define $f(u,i,j)$ as the maximum credit obtained in the subtree rooted at node $u$, after considering the first $i$ subtrees of $u$, by choosing $j$ courses.

The transition process combines the features of Tree DP and [Knapsack DP](./knapsack/basic.md). We iterate over each child $v$ of node $u$, and simultaneously iterate over how many courses are chosen in the subtree rooted at $v$, merging the subtree's results into $u$.

Let the number of children of node $x$ be $s_x$, and the size of the subtree rooted at $x$ be $\textit{siz}_x$. We can write the following state transition equation:

$$
f(u,i,j)=\max_{v,k \leq j,k \leq \textit{siz}_v} f(u,i-1,j-k)+f(v,s_v,k)
$$

Pay attention to the constraint conditions in the state transition equation above, which ensure that the algorithm does not visit meaningless states.

The second dimension of $f$ can be omitted using a rolling array. Note that in this case, $j$ must be iterated in reverse order.

It can be proven that the time complexity of this approach is $O(nm)$[^note1].

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <vector>
    using namespace std;
    int f[305][305], s[305], n, m;
    vector<int> e[305];

    int dfs(int u) {
      int p = 1;
      f[u][1] = s[u];
      for (auto v : e[u]) {
        int siz = dfs(v);
        // Note the upper and lower bounds of the two loops below
        // Only consider subtrees that have already been merged, and states where the number of selected courses exceeds m+1 are meaningless
        for (int i = min(p, m + 1); i; i--)
          for (int j = 1; j <= siz && i + j <= m + 1; j++)
            f[u][i + j] = max(f[u][i + j], f[u][i] + f[v][j]);  // State transition equation
        p += siz;
      }
      return p;
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      for (int i = 1; i <= n; i++) {
        int k;
        cin >> k >> s[i];
        e[k].push_back(i);
      }
      dfs(0);
      cout << f[0][m + 1];
      return 0;
    }
    ```

### Practice Problems

-   [「CTSC1997」 Course Selection](https://www.luogu.com.cn/problem/P2014)

-   [「JSOI2018」Infiltration](https://loj.ac/problem/2546)

-   [「SDOI2017」Apple Tree](https://loj.ac/problem/2268)

-   [「Codeforces Round 875 Div. 1」Problem D. Mex Tree](https://codeforces.com/contest/1830/problem/D)

## Rerooting DP

Rerooting DP in Tree DP is also known as "two-pass DFS". It usually does not specify a fixed root node, and changing the root node affects values such as the sum of child depths and the sum of node weights.

It typically requires two DFS passes. The first DFS preprocesses information such as depths and subtree weight sums, and the second DFS runs the rerooting dynamic programming.

Next, let's get familiar with this topic through some example problems.

???+ note "Example Problem [\[POI2008\]STA-Station](https://www.luogu.com.cn/problem/P3478)"
    Given a tree with $n$ nodes, find a node such that when this node is chosen as the root, the sum of depths of all nodes is maximized.

Let $u$ be the current node and $v$ be a child of the current node. First, we need $s_i$ to represent the number of nodes in the subtree rooted at $i$, and $s_u = 1 + \sum s_v$. Obviously, a DFS is required to calculate all $s_i$, preprocessing the subtree size for each node.

Consider state transition, which is where "rerooting" comes into play. Let $f_u$ be the sum of depths of all nodes when $u$ is the root.

$f_v \leftarrow f_u$ reflects the rerooting, which means transitioning from root $u$ to root $v$. Obviously, during the rerooting transition, using $v$ as the root instead of $u$ will change the depths of nodes in the tree. Specifically:

-   The depth of all nodes in the subtree of $v$ decreases by $1$, so the total sum of depths decreases by $s_v$;

-   The depth of all nodes not in the subtree of $v$ increases by $1$, so the total sum of depths increases by $n - s_v$;

Based on these two conditions, we can derive the state transition equation $f_v = f_u - s_v + n - s_v = f_u + n - 2 \times s_v$.

Thus, during the second DFS traversal of the entire tree with state transitions $f_v = f_u + n - 2 \times s_v$, we can find the sum of depths when each node is the root. Finally, we just need to iterate over the depth sum for all roots to find the answer.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    using namespace std;

    int head[1000010 << 1], tot;
    long long n, sz[1000010], dep[1000010];
    long long f[1000010];

    struct node {
      int to, next;
    } e[1000010 << 1];

    void add(int u, int v) {  // Build the graph
      e[++tot] = {v, head[u]};
      head[u] = tot;
    }

    void dfs(int u, int fa) {  // Preprocessing via dfs
      sz[u] = 1;
      dep[u] = dep[fa] + 1;
      for (int i = head[u]; i; i = e[i].next) {
        int v = e[i].to;
        if (v != fa) {
          dfs(v, u);
          sz[u] += sz[v];
        }
      }
    }

    void get_ans(int u, int fa) {  // Second dfs for rerooting dp
      for (int i = head[u]; i; i = e[i].next) {
        int v = e[i].to;
        if (v != fa) {
          f[v] = f[u] - sz[v] * 2 + n;
          get_ans(v, u);
        }
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n;
      int u, v;
      for (int i = 1; i <= n - 1; i++) {
        cin >> u >> v;
        add(u, v);
        add(v, u);
      }
      dfs(1, 1);
      for (int i = 1; i <= n; i++) f[1] += dep[i];
      get_ans(1, 1);
      long long int ans = -1;
      int id;
      for (int i = 1; i <= n; i++) {  // Aggregate the answer
        if (f[i] > ans) {
          ans = f[i];
          id = i;
        }
      }
      cout << id << '\n';
      return 0;
    }
    ```

### Practice Problems

-   [AtCoder Educational DP Contest, Problem V, Subtree](https://atcoder.jp/contests/dp/tasks/dp_v)

-   [Educational Codeforces Round 67, Problem E, Tree Painting](https://codeforces.com/contest/1187/problem/E)

-   [POJ 3585 Accumulation Degree](http://poj.org/problem?id=3585)

-   [\[USACO10MAR\] Great Cow Gathering G](https://www.luogu.com.cn/problem/P2986)

-   [CodeForces 708C Centroids](http://codeforces.com/problemset/problem/708/C)

## References and Notes

[^note1]: [Complexity Proof of Subtree-Merging Knapsack-Type DP - LYD729's CSDN Blog](https://blog.csdn.net/lyd_7_29/article/details/79854245)
