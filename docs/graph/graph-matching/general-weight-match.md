author: accelsao, Henry-ZHR, yuhuoji

This page introduces the transition from maximum weight maximum matching in general graphs to maximum weight perfect matching (maximum weight matching can be converted into maximum weight perfect matching by adding zero-weight edges).

## Prerequisites

### Blossom

The difference between general graph matching and bipartite graph matching is that general graphs may contain odd cycles. Even cycles can be treated as bipartite graphs.

The Blossom Algorithm handles odd cycles by shrinking them into a **Blossom**, and setting all vertices inside the blossom as even vertices. Since all vertices on the blossom can become even vertices, the entire blossom can be directly contracted into a single even vertex. Note that a blossom can contain other blossoms.

This can also be formulated as a linear programming and duality problem, but with some special handling for blossoms.

### Vertex Labeling and Equality Edge

Define $z_u$ as the vertex labeling of vertex $u$, which has the same meaning as the vertex labeling defined in the Kuhn-Munkres (KM) algorithm. Define an edge $e(u,v)$ as an "Equality Edge" if and only if the sum of the labels of vertex $u$ and vertex $v$ equals the weight of edge $e$ ($z_u + z_v = w(e)$). At this time, the edge slack is $z_e = z_u + z_v − w(e) = 0$.

## Linear Programming for Maximum Weight Perfect Matching in General Graphs

### Definition

Since a blossom has at least three vertices, it becomes a single vertex after contraction. Let $O$ be the set of odd-sized sets of size $\ge 3$ (containing all blossoms), and let $\gamma(S)$ denote the edges within set $S$.

$$
\begin{aligned}
& \text{Let} S\subseteq V \\
& \gamma(S)=\{(u,v)\in E:u\in S,v\in S\} \\
& O=\{B\subseteq V:|B|\text{is odd and}|B|\geq3\} \\
\end{aligned}
$$

### Dual Problem

???+ note "Primal Problem"
    $$
    \begin{aligned}
    & \max\sum_{e\in E}w(e)x_e \\
    & \text{Constraint:} \\
    & x(\delta(u))=1:\forall u\in V \\
    & x(\gamma(B))\leq\lfloor\frac{|B|}{2}\rfloor:\forall B\in O \\
    & x_e\geq0:\forall e\in E \\
    \end{aligned}
    $$

We then convert the problem into its dual problem via Primal-Dual.

???+ note "Dual Problem"
    $$
    \begin{aligned}
    & \min\sum_{u\in V}z_u+\sum_{B\in O}\left\lfloor\frac{|B|}{2}\right\rfloor z_B \\
    & \text{Constraint:} \\
    & z_B\geq0:\forall B\in O \\
    & z_e\geq0:\forall e\in E \\
    & \text{Let} e=(u,v), \text{Here} \\
    & \begin{array}{lll}
    z_e & = & z_u + z_v - w(e) + \sum_{\substack{B \in O \\ u,v \in \gamma(B)}} z_B
    \end{array}
    \end{aligned}
    $$

Edges with $x_e=1$ are matching edges, and edges with $x_e=0$ are non-matching edges. Just like in bipartite graphs, we must satisfy $x_e\in\{0,1\}:\forall e\in E$. Therefore, in a maximum weight perfect matching, all matching edges must be **equality edges**.

Unlike bipartite graphs, general graphs have extra $z_B$ variables to handle. Below we consider when $z_B > 0$.

It can be seen that making $z_B = 0$ as much as possible is the best practice, but when forced, $z_B > 0$ must be allowed. We let $z_B > 0$ only when $x(\gamma(B)) = \left\lfloor \dfrac{|B|}2 \right\rfloor \text{ and } x(\delta(B)) = 1$. Because outside of these conditions, having $z_B > 0$ is meaningless.

According to the complementary slackness conditions, we have the following correspondences:

- For any selected edge $e$, we must have $z_e = 0$.

    $$
    x_e>0 \longrightarrow z_e=0,\quad \forall e\in E
    $$

- For any selected set $B$, $z_B > 0 \longrightarrow x(\gamma(B))= \left\lfloor \dfrac{|B|}2 \right\rfloor$, which means that for every set $B$ with $z_B > 0$, a number of edges equal to half of the set's size are selected. In other words, set $B$ is a blossom, and we select an edge within the blossom for augmentation. Meanwhile, we add a condition: $x(\delta(B)) = 1$, meaning $z_B > 0$ is meaningful only when blossom $B$ has exactly one edge connected to the outside.

    $$
    z_B>0 \longrightarrow x(\gamma(B))=\left\lfloor\frac{|B|}2\right\rfloor, x(\delta(B))=1\quad \forall B\in O
    $$

Using the concept of **equality edges** combined with the previous blossom algorithm: we continuously expand using augmenting paths formed by "equality edges". Since the edges used for expansion are all "equality edges", the resulting maximum weight perfect matching will still consist entirely of "equality edges".

### Handling Blossoms

When a blossom is encountered, it must be contracted into a single even vertex. All vertices in the blossom are set as even vertices, and its $z_B = 0$.

Since blossoms are preserved after contraction and will only be expanded when certain conditions are met, we cannot record blossoms using previous methods.

Unless otherwise specified, the vertices mentioned previously include even vertices formed by blossom contractions.

Since blossoms may also be contracted into vertices and added to the queue, and the number of blossoms is not fixed, we cannot iterate over each vertex to check for augmenting paths as before. Therefore, during Breadth-First Search (BFS), all unmatched vertices must be pushed into the queue.

This will simultaneously generate many alternating trees.

### Four Steps of the Algorithm

The algorithm can be divided into four steps.

1. GROW (Equality Edge): Form alternating trees using "equality edges".
2. AUGMENT: Find augmenting paths and expand the matching.
3. SHRINK: Contract blossoms into a single vertex.
4. EXPAND: Unfold blossoms.

![general-weight-match-1](images/general-weight-match-1.svg)

During the AUGMENT phase, since all unmatched vertices reside in different alternating trees, when an augmentation occurs, if the even vertices of two alternating trees are connected together, it indicates that an augmenting path has been found.

### Unable to Find Equality Edges for Expansion

Just like in bipartite graphs, there can be cases where no "equality edges" can be found for expansion. At this point, we need to adjust the vertex labeling.

### Adjusting Vertex Labeling

The vertex labeling must still maintain the greater-than-or-equal property, must not change existing "equality edges", and should keep $z_B$ as small as possible.

???+ note "Definition of Odd/Even Vertex Symbols"
    $u^−$ denotes that $u$ is an odd vertex on the alternating tree. 
    $u^+$ denotes that $u$ is an even vertex on the alternating tree. 
    $u^\varnothing$ denotes that $u$ is not on any alternating tree. 
    All subsequent references to $B$ default to being blossoms, and simultaneously represent the vertex after blossom contraction. 
    Blossoms can also be classified as odd or even blossoms, so symbols like $B^+$, $B^−$, and $B^\varnothing$ also apply.

Suppose there are currently $r$ alternating trees $T_i=(U_{t_i},V_{t_i}):1\leq i\leq r$, let

$$
\begin{aligned}
d1 &= \min(\{z_e: e = (u^+,v^\varnothing)\}) \\
d2 &= \min(\{z_e: e = (u^+,v^+), ~ u^+ \in T_i, ~ v^+ \in T_j, ~ i \neq j\}) / 2 \\
d3 &= \min(\{z_{B^-}: B^- \in O\}) / 2
\end{aligned}
$$

Note that $B$ here is a vertex after blossom contraction, so it can have parity.

Let $d = \min(d_1, d_2, d_3)$, and let

$$
\begin{aligned}
z_{u^+} - &= d \\
z_{v^-} + &= d \\
z_{B^+} + &= 2d \\
z_{B^-} - &= 2d \\
\end{aligned}
$$

If $z_B = 0$ occurs ($d = d_3$), to prevent $z_B < 0$, this blossom must be expanded (EXPAND).
After expanding the blossom, only the alternating paths inside the blossom are kept, and the vertices inside the blossom that are not on the alternating paths are set as unvisited ($\varnothing$).

In this way, one (or more) equality edges are created, existing equality edges remain unchanged, the property $z_e \ge 0: \forall e \in E$ is maintained, and $z_B$ is increased by the minimum required amount, allowing us to continue searching for augmenting paths.

## Maximum Weight Matching in General Graphs

The above finds a maximum weight perfect matching. Finding a maximum weight matching requires an additional constraint on vertex labeling: for all matched vertices $u$, $z_u > 0$.

At the beginning, set all $z_u = \max(\{w(e): e \in E\}) / 2$.

Vertices with a vertex labeling of $0$ will eventually become unmatched vertices.

### Reference Code

For ease of implementation, edge weights are multiplied by $2$ to calculate the values of $z_e$, avoiding floating-point precision errors.

???+ note "Storage"
    ```cpp
    constexpr int INF = INT_MAX;
    constexpr int MAXN = 400;
    
    struct edge {
      int u, v, w;
    
      // Represents (u,v) as an edge with weight w
      edge() {}
    
      edge(int u, int v, int w) : u(u), v(v), w(w) {}
    };
    
    int n, n_x;
    // There are n vertices, numbered 1 to n
    // n_x represents the current vertex plus the number of blossoms, with IDs from n+1 to n_x being blossom nodes
    edge g[MAXN * 2 + 1][MAXN * 2 + 1];
    // Graph is stored using an adjacency matrix; since there are at most n-1 blossoms, the size is MAXN*
    vector<int> flower[MAXN * 2 + 1];
    // flower[b] records which vertices are in blossom b
    // We record the vertices in a blossom by only recording the outermost sub-blossoms
    ```

Below is an example of nested blossoms.

![general-weight-match-2](images/general-weight-match-2.svg)

Among them, $\{6, 5, 8\} \in b1$, $\{b1, 4, 3, 2, 11, 10, 9\} \in b2$. Stored as:

```text
flower[b2] = {b1, 4, 3, 2, 11, 10, 9} 
flower[b1] = {6, 5, 8}
```

![general-weight-match-3](images/general-weight-match-3.svg)

```text
flower[b2] = {9, b1, 4, 3, 2, 11, 10} 
flower[b1] = {5, 8, 6}
```

```cpp
int lab[MAXN * 2 + 1];
// lab[u] records z_u, and lab[b] records z_B
int match[MAXN * 2 + 1], slack[MAXN * 2 + 1], st[MAXN * 2 + 1],
    pa[MAXN * 2 + 1];
// match[x]=y means (x,y) is a matching, where x and y may be blossoms
// slack[x]=u means z(x,u) is the minimum edge weight among all edges adjacent to x
// Indicates the blossom containing vertex x. If x=b and b<=n, it means x
// is a normal vertex (not belonging to any blossom). Indicates that in the alternating tree, the parent of vertex v is u
int flower_from[MAXN * 2 + 1][MAXN + 1], S[MAXN * 2 + 1], vis[MAXN * 2 + 1];
/*
flower_from[b][x]=xs means the largest sub-blossom of b containing x is xs
x is a vertex inside b, xs is a blossom or vertex inside b, and either x=xs or x is one of the sub-vertices of xs
*/
// S[u]={-1: unvisited, 0: even vertex, 1: odd vertex}
// vis is only used during LCA finding to check if a vertex has been visited
queue<int> q;
// Queue used for BFS to find augmenting paths
```

![general-weight-match-4](images/general-weight-match-4.svg)

```text
flower_from[b2][6] = b1 
flower_from[b2][5] = b1 
flower_from[b2][9] = 9 
flower_from[b1][6] = 6 
and so on
```

```cpp
int e_delta(const edge &e) {
  // Calculate ze; for convenience, multiply all edge weights by 2 first
  // Calculating e_delta values directly inside a blossom leads to errors
  return lab[e.u] + lab[e.v] - g[e.u][e.v].w * 2;
}

void update_slack(int u, int x) {
  // Update slack[x] using u
  if (!slack[x] || e_delta(g[u][x]) < e_delta(g[slack[x]][x])) {
    slack[x] = u;
  }
}

void set_slack(int x) {
  // Calculate slack[x], where slack[x]=0 indicates x is a node in the alternating tree
  slack[x] = 0;
  for (int u = 1; u <= n; ++u) {
    if (g[u][x].w > 0 && st[u] != x && S[st[u]] == 0) {
      update_slack(u, x);
    }
  }
}
```

```cpp
void q_push(int x) {
  // Push x into the queue. We assume the queue cannot push a blossom directly
  if (x <= n)
    q.push(x);
  else {
    // To push a blossom, all original graph vertices inside the blossom must be added to the queue
    for (size_t i = 0; i < flower[x].size(); i++) {
      q_push(flower[x][i]);
    }
  }
}

void set_st(int x, int b) {
  // Set the blossom containing x to b
  st[x] = b;
  if (x > n) {
    // If x is also a blossom, the blossoms of vertices inside x must also be set to b
    for (size_t i = 0; i < flower[x].size(); ++i) {
      set_st(flower[x][i], b);
    }
  }
}
```

```cpp
int get_pr(int b, int xr) {
  // xr is a vertex in flower[b], and the return value pr is its position
  // For implementation convenience, we make flower[b][0]~flower[b][pr] the alternating path inside the blossom
  int pr = find(flower[b].begin(), flower[b].end(), xr) - flower[b].begin();
  if (pr % 2 == 1) {
    // Check its position in the blossom. If flower[b][0]~flower[b][pr] is not an alternating path
    // reverse the entire blossom and recalculate pr
    // Make flower[b][0]~flower[b][pr] the alternating path inside the blossom
    reverse(flower[b].begin() + 1, flower[b].end());
    return (int)flower[b].size() - pr;
  } else
    return pr;
}
```

![general-weight-match-5](images/general-weight-match-5.svg)

If `get_pr(b2,11)` is used, `flower[b2]` becomes `{9,10,11,2,3,4,b1}`, and returns 2.

If `get_pr(b2,2)` is used, `flower[b2]` becomes `{9,b1,4,3,2,11,10}`, and returns 4.

```cpp
void set_match(int u, int v) {
  // Set u and v as a matched edge; u and v may be blossoms
  match[u] = g[u][v].v;
  if (u > n) {
    // If u is a blossom
    edge e = g[u][v];
    int xr = flower_from[u][e.u];  // Find which blossom in flower[u] contains e.u
    int pr = get_pr(u, xr);  // Find the position of xr and make 0~pr the alternating path inside the blossom
    for (int i = 0; i < pr; ++i) {  // Reverse the matched and unmatched edges along the alternating path inside the blossom
      set_match(flower[u][i], flower[u][i ^ 1]);
    }
    set_match(xr, v);  // Set (xr,v) as a matched edge
    rotate(flower[u].begin(), flower[u].begin() + pr, flower[u].end());
    // Finally, set pr as the base of the blossom, because the storage convention keeps flower[u][0] as the base
    // Therefore, flower[u][pr] needs to be rotated to the front
  }
}

void augment(int u, int v) {
  // Augment all ancestors of u, and set (u,v) as a matched edge
  for (;;) {
    int xnv = st[match[u]];
    set_match(u, v);
    if (!xnv) return;
    set_match(xnv, st[pa[xnv]]);
    u = st[pa[xnv]];
    v = xnv;
  }
}

int get_lca(int u, int v) {
  // Find the LCA of u and v in the alternating tree
  static int t = 0;
  for (++t; u || v; swap(u, v)) {
    if (u == 0) continue;
    if (vis[u] == t) return u;
    vis[u] = t;  // This method avoids clearing the vis array
    u = st[match[u]];
    if (u) u = st[pa[u]];
  }
  return 0;
}
```

???+ note "Adding an Odd Blossom"
    ```cpp
    void add_blossom(int u, int lca, int v) {
      // Shrink the blossom formed by u, v, and their LCA into a single vertex b
      // The LCA of u and v in the alternating tree serves as the base of the blossom
      int b = n + 1;
      while (b <= n_x && st[b]) ++b;
      if (b > n_x) ++n_x;
      // Find the ID of the currently unused blossom
      lab[b] = 0;             // Set zB=0
      S[b] = 0;               // The entire blossom is an even vertex
      match[b] = match[lca];  // Set the matched edge of the blossom to the matched edge of its base
      flower[b].clear();
      flower[b].push_back(lca);
      for (int x = u, y; x != lca; x = st[pa[y]]) {
        flower[b].push_back(x);
        y = st[match[x]];
        flower[b].push_back(y);
        q_push(y);
      }
      reverse(flower[b].begin() + 1, flower[b].end());
      for (int x = v, y; x != lca; x = st[pa[y]]) {
        flower[b].push_back(x);
        y = st[match[x]];
        flower[b].push_back(y);
        q_push(y);
      }
      // Add all vertices in b to flower[b] in a circular manner, with the base as the first element
      set_st(b, b);  // Set the containing blossom of all elements inside the entire blossom to b
      for (int x = 1; x <= n_x; ++x) {
        g[b][x].w = 0;
        g[x][b].w = 0;
      }
      for (int x = 1; x <= n; ++x) {
        flower_from[b][x] = 0;
      }
      for (size_t i = 0; i < flower[b].size(); ++i) {
        int xs = flower[b][i];
        for (int x = 1; x <= n_x; ++x) {
          // Set the edge between b and x to the one adjacent to x inside b with the minimum e_delta
          if (g[b][x].w == 0 || e_delta(g[xs][x]) < e_delta(g[b][x])) {
            g[b][x] = g[xs][x];
            g[x][b] = g[x][xs];
          }
        }
        for (int x = 1; x <= n; ++x) {
          if (flower_from[xs][x]) {
            // If the vertex xs inside b contains x
            // then flower_from[b][x] will be xs
            flower_from[b][x] = xs;
          }
        }
      }
      set_slack(b);
      // Finally, the slack value of b must be set
    }
    ```

???+ note "Expanding a Blossom"
    ```cpp
    void expand_blossom(int b) {
      // When b is an odd blossom and zB=0, b must be expanded
      // Since only b is expanded, if b contains other blossoms
      // they do not need to be expanded
      for (size_t i = 0; i < flower[b].size(); ++i) {
        set_st(flower[b][i], flower[b][i]);
        // First, set the containing blossom of each element in flower[b] to itself
      }
      int xr = flower_from[b][g[b][pa[b]].u];
      // xr represents which blossom in flower[b] contains the parent of b on the alternating path
      int pr = get_pr(b, xr);  // Find the position of xr and make 0~pr the alternating path inside the blossom
      for (int i = 0; i < pr; i += 2) {
        // Expand the alternating path into the alternating tree
        // and push the even vertices in the alternating path into the queue
        int xs = flower[b][i];
        int xns = flower[b][i + 1];
        pa[xs] = g[xns][xs].u;
        S[xs] = 1;
        S[xns] = 0;
        slack[xs] = 0;
        set_slack(xns);
        q_push(xns);
      }
      S[xr] = 1;  // At this point, xr will be an odd vertex or odd blossom
      pa[xr] = pa[b];
      for (size_t i = pr + 1; i < flower[b].size(); ++i) {
        // Mark all vertices in the blossom that are no longer on the alternating path as unvisited
        int xs = flower[b][i];
        S[xs] = -1;
        set_slack(xs);
      }
      st[b] = 0;
    }
    ```

???+ note "Trying to Augment an Equality Edge"
    ```cpp
    bool on_found_edge(const edge &e) {
      // Find an equality edge e during BFS
      // Perform the following processing on it
      // Here u must be an even vertex
      int u = st[e.u], v = st[e.v];
      if (S[v] == -1) {
        // v is an unvisited vertex
        pa[v] = e.u;
        S[v] = 1;
        int nu = st[match[v]];
        slack[v] = 0;
        slack[nu] = 0;
        S[nu] = 0;
        q_push(nu);
      } else if (S[v] == 0) {
        // v is an even vertex
        int lca = get_lca(u, v);
        if (!lca) {  // lca=0 means u and v are in different alternating trees, an augmenting path exists
          augment(u, v);
          augment(v, u);
          return true;  // Found an augmenting path
        } else
          add_blossom(u, lca, v);
        // Otherwise, if u and v are in the same tree, they form a blossom; blossom contraction is needed
      }
      return false;
    }
    ```

???+ note "Augmentation"
    ```cpp
    bool matching() {
      memset(S + 1, -1, sizeof(int) * n_x);
      memset(slack + 1, 0, sizeof(int) * n_x);
      q = queue<int>();  // Clear the queue
      for (int x = 1; x <= n_x; ++x) {
        if (st[x] == x && !match[x]) {
          // Add all unmatched vertices to the queue and mark them as even vertices
          pa[x] = 0;
          S[x] = 0;
          q_push(x);
        }
      }
      if (q.empty()) return false;  // All vertices are matched
      for (;;) {
        while (q.size()) {
          // BFS
          int u = q.front();
          q.pop();
          if (S[st[u]] == 1) continue;
          for (int v = 1; v <= n; ++v) {
            if (g[u][v].w > 0 && st[u] != st[v]) {
              if (e_delta(g[u][v]) == 0) {
                if (on_found_edge(g[u][v])) return true;
              } else
                update_slack(u, st[v]);
            }
          }
        }
        // Modify lab values
        int d = INF;
        for (int u = 1; u <= n; ++u) {
          // This is to prevent lab < 0 from occurring
          // Terminate the program as long as any lab[u]=0
          if (S[st[u]] == 0) d = min(d, lab[u]);
        }
        for (int b = n + 1; b <= n_x; ++b) {
          if (st[b] == b && S[b] == 1) d = min(d, lab[b] / 2);
        }
        for (int x = 1; x <= n_x; ++x)
          if (st[x] == x && slack[x]) {
            if (S[x] == -1)
              d = min(d, e_delta(g[slack[x]][x]));
            else if (S[x] == 0)
              d = min(d, e_delta(g[slack[x]][x]) / 2);
          }
        for (int u = 1; u <= n; ++u) {
          if (S[st[u]] == 0) {
            if (lab[u] == d) return false;
            // Terminate the program immediately if lab[u]=0
            lab[u] -= d;
          } else if (S[st[u]] == 1)
            lab[u] += d;
        }
        for (int b = n + 1; b <= n_x; ++b) {
          if (st[b] == b) {
            if (S[st[b]] == 0)
              lab[b] += d * 2;
            else if (S[st[b]] == 1)
              lab[b] -= d * 2;
          }
        }
        q = queue<int>();  // Clear the queue
        for (int x = 1; x <= n_x; ++x) {
          // Check if an augmenting path has been formed
          if (st[x] == x && slack[x] && st[slack[x]] != x &&
              e_delta(g[slack[x]][x]) == 0)
            if (on_found_edge(g[slack[x]][x])) return true;
        }
        for (int b = n + 1; b <= n_x; ++b) {
          // EXPAND operation: expand all odd blossoms with lab[b]=0
          if (st[b] == b && S[b] == 1 && lab[b] == 0) expand_blossom(b);
        }
      }
      return false;
    }
    ```

???+ note "Main Function"
    ```cpp
    pair<long long, int> weight_blossom() {
      // Main function, initialize at the beginning
      memset(match + 1, 0, sizeof(int) * n);
      n_x = n;  // No blossoms initially
      int n_matches = 0;
      long long tot_weight = 0;
      for (int u = 0; u <= n; ++u) {
        // Set the blossom containing each vertex to itself first
        st[u] = u;
        flower[u].clear();
      }
      int w_max = 0;
      for (int u = 1; u <= n; ++u)
        for (int v = 1; v <= n; ++v) {
          // When u is a vertex, the only vertex it contains is itself
          flower_from[u][v] = (u == v ? u : 0);
          w_max = max(w_max, g[u][v].w);
          // Find the maximum edge weight
        }
      for (int u = 1; u <= n; ++u) lab[u] = w_max;
      // Set all labs to the maximum edge weight
      // Since edge weights are multiplied by 2 to calculate ze, division by 2 is unnecessary here
      while (matching()) ++n_matches;
      for (int u = 1; u <= n; ++u)
        if (match[u] && match[u] < u) tot_weight += g[u][match[u]].w;
      return make_pair(tot_weight, n_matches);
    }
    ```

???+ note "Initialization"
    Important: Must be initialized before use
    
    ```cpp
    void init_weight_graph() {
      // Must initialize before inputting edges into the graph
      // Since it is maximum weight matching, set non-existent edges to 0
      for (int u = 1; u <= n; ++u)
        for (int v = 1; v <= n; ++v) g[u][v] = edge(u, v, 0);
    }
    ```

## Complexity Analysis

Each blossom is contracted or expanded at most once during a single BFS. The time complexity of each contraction or expansion is $O(|V|)$. There are at most $O(|V|)$ blossoms in total, so processing blossoms takes $O(|V|^2)$ time. Meanwhile, BFS takes $O(|V| + |E|)$ time complexity. Therefore, finding an augmenting path takes $O(|V| + |E|) + O(|V|^2) = O(|V|^2)$ time complexity.

At most $|V|$ BFS runs are performed. Thus, the total time complexity is $O(|V|^3)$.

## Practice Problems

- [UOJ #81. Maximum Weight Matching in General Graphs](https://uoj.ac/problem/81)

## References

1. [Kolmogorov, Vladimir (2009), "Blossom V: A new implementation of a minimum cost perfect matching algorithm"](http://pub.ist.ac.at/~vnk/papers/BLOSSOM5.html)
2. [From Hungarian Algorithm to Weighted Blossom Tree - Detailed Explanation of Duality in Graph Matching](https://www.luogu.com.cn/blog/potassium/solution-p6699)
