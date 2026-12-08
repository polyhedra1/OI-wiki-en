author: Ir1d, Marcythm, LucienShui, Anguei, H-J-Granger, CornWorld, ttzc

This article introduces the concept and fundamental properties of the centroid of a tree.

## Definition

If, after removing a vertex $v$ from a tree $T$, every connected component in the resulting graph $T\setminus\{v\}$ has a size no greater than half the number of vertices in the original tree, then vertex $v$ is called the **centroid** of the tree. The size of the largest connected component obtained after removing a vertex is also called the **weight** of that vertex. Using this concept, the definition of a centroid can be stated as a vertex whose weight is no greater than half the number of vertices in the tree.

???+ info "Subtrees"
    This article may involve unrooted trees, rooted trees, and trees obtained by re-rooting a rooted tree at a non-root vertex. To avoid confusion, this article uses $T$ to denote an unrooted tree and $T^{(v)}$ to denote a rooted tree with vertex $v$ as the root. The term "subtree" mentioned in this article refers to the tree formed by a vertex and all its descendants in a **rooted tree**. In a rooted tree $T^{(v)}$, the subtree corresponding to vertex $u$ is denoted as $T^{(v)}_u$. A subtree defined this way naturally includes the entire tree itself. If we wish to explicitly exclude the entire tree, we will call it a "proper subtree."
    
    In an unrooted tree, a "subtree" usually refers to one of its connected subgraphs. When discussing centroids, some authors use the term "subtree" specifically to refer to a maximal connected subgraph that does not contain a certain vertex, or to one of the two connected components obtained after removing a specific edge. It is easy to verify that the sets of "subtrees" defined in these two ways are identical and do not include the entire tree itself. Since this is inconsistent with the set of subtrees in rooted trees, this article will avoid using the concept of "subtree" for unrooted trees.
    
    In practice, when solving for the centroid or handling certain problems, there is usually a default root. In this case, among the connected components obtained by removing a non-root vertex $v$, besides the subtrees corresponding to the children of $v$, there is also an "upward" subtree. Let $u$ be the parent of vertex $v$; this "upward" subtree is $T_u^{(v)}$. This article will explicitly refer to such subgraphs as "upward" subtrees. Unless otherwise specified, subtrees mentioned in this article do not include these "upward" subtrees.

Note that the resulting connected components are also unrooted trees. By removing the centroid of a tree, the tree is partitioned into several trees, each at most half the size of the original tree. This property of the centroid makes it possible to apply divide-and-conquer strategies on trees. This is known as [Centroid Decomposition](./tree-divide.md#centroid-decomposition).

## Properties

This section discusses the properties of the centroid. First, the centroid of a tree has the following equivalent definitions:

???+ note "Equivalent Definitions"
    A vertex $v$ in a tree $T$ is its centroid if and only if any of the following conditions hold:
    
    === "Unrooted Tree Version"
        1.  After removing vertex $v$ from the tree, every connected component in the graph $T\setminus\{v\}$ has a size no greater than half the number of vertices in the original tree.
        2.  Among all maximum connected component sizes obtained by removing a vertex, the value obtained by removing vertex $v$ is the minimum.
        3.  Among the sums of distances from all vertices to a specific vertex, the sum of distances to vertex $v$ is the minimum.
    
    === "Rooted Tree Version"
        1.  When the tree is rooted at $v$, the size of any proper subtree is no greater than half the number of vertices in the original tree.
        2.  Among all maximum proper subtree sizes obtained by rooting the tree at a specific vertex, the value obtained by rooting at $v$ is the minimum.
        3.  Among the sums of depths of all vertices when the tree is rooted at a specific vertex, the sum of depths when rooted at $v$ is the minimum.
    
    ??? note "Proof"
        First, let's introduce some notation. The rooted and unrooted versions of the statements are clearly equivalent. Define $W(x)=\max_{u\sim x}|T_u^{(x)}|$, where $u\sim x$ denotes that $u$ and $x$ are adjacent. Define $S(x)=\sum_{u\in T}d(u,x)$, where $d(u,x)$ denotes the distance between vertex $u$ and $x$. Then, Definition 1 is equivalent to requiring $W(v)\le |T|/2$, Definition 2 is equivalent to requiring $v\in\arg\min_{x\in T}W(x)$, and Definition 3 is equivalent to requiring $v\in\arg\min_{x\in T}S(x)$. We need to prove that these three conditions are equivalent.
        
        Interpret $S(x)$ as the sum of depths of all vertices when rooted at $x$. Consider the change in $S(x)$ when the root changes from vertex $v$ to an adjacent vertex $u$. Note that after removing the edge $(v,u)$ from the tree, the two resulting connected components are the subtrees $T_v^{(u)}$ and $T_u^{(v)}$. Before and after the re-rooting, the depth of every vertex in subtree $T_v^{(u)}$ increases by $1$, and the depth of every vertex in subtree $T_u^{(v)}$ decreases by $1$. Therefore, the change in the sum of depths is:
        
        $$
        \Delta S_{v\to u} = S(u) - S(v) = |T_v^{(u)}| - |T_u^{(v)}| = |T| - 2|T_u^{(v)}|.
        $$
        
        Thus, the condition of Definition 1 is equivalent to requiring $\Delta S_{v\to u}\ge 0$ for all vertices $u$ adjacent to $v$, which means $v$ is a local minimum of $S(\cdot)$.
        
        Conversely, assume $v$ is a (one of the) minimum point(s) of $S(\cdot)$ (i.e., Definition 3). It must exist and must be a local minimum. Consider the rooted tree $T^{(v)}$ with $v$ as the root. Let $u\neq v$ be a non-root vertex, and on the directed path from $v$ to $u$, let $y$ be the vertex immediately following $v$ (possibly $u$), and $x$ be the vertex immediately preceding $u$ (possibly $v$). Then, because $T_u^{(x)}\subseteq T_y^{(v)}$, we have:
        
        $$
        2|T_x^{(u)}| = 2|T| - 2|T_u^{(x)}| \ge 2|T| - 2|T_y^{(v)}| \ge |T|.
        $$
        
        where the last step uses the fact that $v$ is a local minimum of $S(\cdot)$. At this point, there are two cases:
        
        -   There exists a vertex $u$ such that $2|T_x^{(u)}|=|T|$ holds. In this case, according to the inequality above, we must have $(x,u)=(v,y)$, and $|T_v^{(u)}|=|T_{u}^{(v)}| = |T|/2$. That is, the vertex $u$ satisfying the equality must be adjacent to $v$; and because the sum of sizes of subtrees corresponding to all neighbors of $v$ is $|T|-1<|T|$, there can be only one such vertex $u$. In this case, for all other vertices $u'\neq u,v$, there must exist $x'\sim u'$ such that $|T_{x'}^{(u')}| > |T|/2$. The set of vertices satisfying Condition 1 is $\{v,u\}$.
        
            Note that when removing any vertex, the sum of the sizes of the resulting connected components is always $|T|-1$. Therefore, as long as there is a connected component with size no less than $|T|/2$, it must be the maximum connected component. Thus, for this case, $W(v)=W(u)=|T|/2$, and for all $u'\neq u,v$, $W(u') > |T|/2$. Therefore, the set of vertices satisfying Condition 2 is $\arg\min W(\cdot) = \{v,u\}$.
        
            Also, because $\Delta S_{v\to u} = 0$, we have $S(v)=S(u)$. Since $v$ is a minimum point, $u$ must also be a minimum point. For $u'\neq u,v$, there exists $x'\sim u'$ such that $|T_{x'}^{(u')}| > |T|/2$, which violates the condition required for a local minimum, so $u'$ cannot be a minimum point. Therefore, the set of vertices satisfying Condition 3 is $\arg\min S(\cdot) = \{v,u\}$.
        -   There is no vertex $u$ such that $2|T_x^{(u)}|=|T|$ holds. In this case, for all vertices $u\neq v$, there exists a vertex $x\sim u$ such that $|T_x^{(u)}| > |T|/2$. Repeating the previous analysis, for all vertices $u\neq v$, $W(u) > |T|/2$, and $u$ is not a local minimum of $S(\cdot)$. Therefore, the only vertex satisfying Condition 1 is $v$, and $\arg\min W(\cdot)=\arg\min S(\cdot) = \{v\}$.
        
        In either case, the set of vertices satisfying the three conditions is the same. This proves the equivalence of the three definitions.

In addition to these equivalent definitions, the centroid of a tree has the following common properties:

???+ note "Properties"
    1.  If the centroid of a tree is not unique, there are exactly two. These two centroids are adjacent. Furthermore, after removing the edge connecting them, the tree is split into two connected components of equal size.
    2.  If a leaf is added to or removed from a tree, its centroid moves by at most one edge.
    3.  If two trees are connected by an edge to form a new tree, the centroid of the new tree lies on the path connecting the centroids of the original two trees.
    4.  The centroid of a rooted tree must lie on the heavy chain starting from the root. The centroid of a tree must be an ancestor of the centroid of the subtree corresponding to the heavy child of the root.
    
    ??? note "Proof"
        Property 1 can be derived from the proof of the equivalent definitions of the centroid.
        
        Property 2 only requires considering the case of adding a leaf node. This is further divided into two cases:
        
        -   Tree $T$ has only one centroid $v$. Let $x$ be the newly added leaf node, and in the new tree, the connected component containing $x$ in $T\cup\{x\}\setminus\{v\}$ is $B\cup\{x\}$. Because $v$ is the unique centroid of $T$, $2|B| < |T|$, which means $2|B|+1\le |T|$. Consequently:
        
            $$
            2|B\cup\{x\}| = 2(|B|+1) \le |T| + 1 = |T\cup\{x\}|.
            $$
        
            Therefore, $v$ remains the centroid of the new tree $T\cup\{x\}$. Even if the centroid of the new tree is not unique, it must be a neighbor of $v$. Thus, the centroid moves by at most one edge.
        -   Tree $T$ has two centroids $u,v$. At this point, the two connected components $T_u^{(v)}$ and $T_v^{(u)}$ obtained by removing $(u,v)$ have equal size, both being $|T|/2$. Assume the newly added leaf node $x$ is connected to the component $T_v^{(u)}$ containing $v$. Then, because:
        
            $$
            |T_v^{(u)}\cup\{x\}| = |T|/2 + 1 > (|T|+1)/2 = |T\cup\{x\}|/2,
            $$
        
            $u$ is no longer the centroid of the new tree. Conversely, because after removing $v$, there is still a connected component $T_u^{(v)}$ of size $|T|/2$, and the sum of the sizes of other connected components is:
        
            $$
            |T\cup\{x\}| - 1 - |T_u^{(v)}| = |T|/2 \le |T_u^{(v)}|,
            $$
        
            $v$ remains the centroid of the new tree. Because the number of vertices in the new tree is odd, the centroid must be unique. Thus, the centroid also moves by at most one edge.
        
        Summarizing the analysis of both cases, we find that the centroid of the new tree must lie on the path between the centroid of the old tree and the newly added leaf node.
        
        Property 3 can be explained by induction. Let the new edge added when connecting $T$ and $T'$ be $(x,y)$, with $x\in T, y\in T'$. Assume the (a) centroid of the new tree is in $T$. Consider the process starting from tree $T$ and adding vertices of $T'$ one by one as leaf nodes. Fix a centroid $c$ of tree $T$. It can be proven by induction that the (a) centroid of the tree always lies on the path connecting $c$ and vertex $x$. The base case is trivial. Assume the proposition holds up to a certain point. Let the current centroid be $v$. From the analysis of Property 2, the centroid of the new tree must lie on the path connecting the newly added node and the current centroid $v$. Since it cannot move outside of tree $T$, we only need to consider the intersection of the path with tree $T$, which is the path connecting the current centroid $v$ and vertex $x$. According to the inductive hypothesis, $v$ lies on the path connecting $c$ and $x$, so the new centroid must also lie on the path connecting $c$ and $x$. By induction, the proposition holds.
        
        Property 4 can be explained by combining [Properties of Heavy-Light Decomposition](./hld.md#properties-of-heavy-light-decomposition). Let $v$ be a (one of the) centroid(s) of tree $T$. When $v$ is the root, the proposition is obviously true. Now assume $v$ is a non-root vertex and $u$ is its parent. Because $|T_u^{(v)}| \le |T|/2$, the size of the subtree containing $v$ is at least $|T|/2$. However, if the path to the root passes through a light edge, the size of the subtree containing it would be strictly less than $|T|/2$, a contradiction. Therefore, it must lie on the heavy chain starting from the root. Furthermore, according to the definition of heavy chains, the heavy chain starting from the root in the subtree corresponding to the heavy child is a part of the heavy chain starting from the root in the original tree; moreover, according to Property 3, after adding the root and all subtrees corresponding to its light children to the subtree of the heavy child, the centroid position moves along the path between the current centroid and the root, so the new centroid must be an ancestor of the old centroid (including itself).

## Algorithm

Based on the equivalent definitions of the centroid, there are two methods to find all centroids of a tree in $O(n)$ time, where $n$ is the size of the tree.

### DFS to Count Subtree Sizes

Calculate the size of each subtree using DFS. For each vertex, record the sizes of the subtrees corresponding to all its children, and use the total number of vertices minus the current subtree size to obtain the size of the "upward" subtree. Then, the centroid can be found according to the definition.

??? example "Reference Implementation"
    ```cpp
    const int MAXN = 50005;

    int n;
    // This code assumes node indices start from 1, i.e., i ∈ [1,n]
    int siz[MAXN],  // The 'size' of this node (number of nodes in all subtrees + itself)
        weight[MAXN];  // The 'weight' of this node, i.e., the maximum size among all subtrees
    vector<int> centroids;  // Used to record the centroid of the tree (stores node index)
    vector<int> g[MAXN];

    void dfs(int cur, int fa) {  // cur represents the current node
      siz[cur] = 1;
      weight[cur] = 0;
      for (int v : g[cur]) {
        if (v != fa) {  // v represents the node pointed to by this directed edge
          dfs(v, cur);
          siz[cur] += siz[v];
          weight[cur] = max(weight[cur], siz[v]);
        }
      }
      weight[cur] = max(weight[cur], n - siz[cur]);
      if (weight[cur] <= n / 2) {  // Calculate based on the definition of tree centroid
        centroids.push_back(cur);
      }
    }

    void get_centroids() { dfs(1, 0); }
    ```

### Re-rooting DP to Count Depth Sums

Alternatively, one can use re-rooting DP to calculate the sum of depths of all vertices (i.e., the sum of distances to the current root) when the tree is rooted at different vertices. According to the definition, one only needs to find the vertex that minimizes this depth sum.

??? example "Reference Implementation"
    ```cpp
    const int N = 50005;

    int n, siz[N];
    long long dp[N], ans[N];
    vector<int> g[N], centroids;

    // Calculate the sum of distances from node 1 to all other nodes
    void dfs1(int u, int fa) {
      siz[u] = 1;
      dp[u] = 0;
      for (int v : g[u]) {
        if (v == fa) continue;
        dfs1(v, u);
        siz[u] += siz[v];
        dp[u] += dp[v] + siz[v];  // Sum of distances from subtree nodes to u
      }
    }

    // Calculate the sum of distances for all nodes as roots using rerooting DP
    void dfs2(int u, int fa) {
      for (int v : g[u]) {
        if (v == fa) continue;
        ans[v] = ans[u] - siz[v] + (n - siz[v]);
        dfs2(v, u);
      }
    }

    // Find the centroid of the tree
    void get_centroids() {
      dfs1(1, 0);
      ans[1] = dp[1];
      dfs2(1, 0);

      long long mini = std::numeric_limits<long long>::max();
      for (int i = 1; i <= n; i++) {
        if (ans[i] < mini) {
          mini = ans[i];
          centroids = {i};
        } else if (ans[i] == mini)
          centroids.push_back(i);
      }
    }
    ```

## Example Problem

???+ example "[Codeforces Round 359 (Div. 1) B. Kay and Snowflake](https://codeforces.com/problemset/problem/685/B)"
    Given a rooted tree, find the centroid of every subtree.
    
    ??? note "Solution"
        According to Property 4, for a subtree rooted at $u$, its centroid must lie on the path between the centroid of the subtree rooted at $u$'s heavy child and vertex $u$.
        
        Similar to the DFS method mentioned above, for each subtree rooted at $u$, first find the centroid of the subtree corresponding to its heavy child (the centroid of a leaf node is itself), then start from that centroid and move upwards to check if the vertices on the path are centroids; if none of the vertices on the path are centroids, then $u$ itself is the centroid.
        
        Since the centroids of subtrees along the same heavy chain only move upwards along that chain, the total number of upward checks for each heavy chain is proportional to the length of the heavy chain. Therefore, all subtree centroids can be found in $O(n)$ time.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <vector>
        using namespace std;
        
        constexpr int N = 3e5 + 5;
        
        int n, q;  // Number of nodes, number of queries
        int fa[N];
        vector<int> son[N];
        int siz[N],     // Subtree size
            ans[N],     // The centroid of the subtree rooted at u is ans[u]
            weight[N];  // Node weight (excluding the upward subtree)
        
        void dfs(int u) {
          siz[u] = 1, ans[u] = u;
          int hson = 0;  // Heavy child node
          for (int v : son[u]) {
            dfs(v);
            siz[u] += siz[v];
            if (siz[v] > weight[u]) weight[u] = siz[v], hson = v;
          }
          if (hson) {
            int p = ans[hson];
            while (p != u) {
              if (max(weight[p], siz[u] - siz[p]) <= siz[u] / 2) {
                ans[u] = p;
                break;
              } else
                p = fa[p];
            }
          }
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin >> n >> q;
          for (int v = 2; v <= n; v++) cin >> fa[v], son[fa[v]].push_back(v);
          dfs(1);
          while (q--) {
            int u;
            cin >> u;
            cout << ans[u] << '\n';
          }
          return 0;
        }
        ```

## Practice Problems

-   [Gym 101649G Godfather](https://codeforces.com/gym/101649/problem/G)
-   [POJ 1655 Balancing Act](http://poj.org/problem?id=1655)
-   [Luogu P1364 Hospital Setting](https://www.luogu.com.cn/problem/P1364)
-   [Codeforces 1406C Link Cut Centroids](https://codeforces.com/contest/1406/problem/C)
-   [Codeforces 708C Centroids](https://codeforces.com/problemset/problem/708/C)

## References

-   [Some Properties and Dynamic Maintenance of the "Centroid" of a Tree - fanhq666](https://web.archive.org/web/20181122041458/http://fanhq666.blog.163.com/blog/static/81943426201172472943638) ([CNBlogs Repost](https://www.cnblogs.com/qlky/p/5781081.html))
-   [Tree Diameter, Tree Centroid, and Tree Centroid Decomposition - cyendra](https://www.cnblogs.com/zinthos/p/3899075.html)
-   [Properties and Proofs of the Tree Centroid - suxxsfe](https://www.cnblogs.com/suxxsfe/p/13543253.html)
-   *Dictionary of Informatics Olympiad*, Chapter 2.4.7.11, Section 1: Tree Centroid
