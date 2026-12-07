author: DanJoshua, opsiff, yzy-1, yingqi-z20

## Definition

Since the definition of **source and sink** has been removed, the definition of a **cut** needs to be redefined.

(In fact, the definition of a cut in network flow differs from the one in Wikipedia, but since the cuts typically encountered are "minimum cut problems with source and sink", this concept has become conventional.)

### Cut

A cut of a graph is an edge set whose removal makes a network flow graph disconnected (i.e., partitioned into two subgraphs).

That is: in an undirected graph $G = (V, E)$, let $C$ be a set of arcs in graph $G$. If removing all arcs in $C$ from $G$ causes graph $G$ to become a disconnected graph, then $C$ is called a cut of graph $G$.

### Minimum Cut Problem with Source and Sink

Same as the definition in [Minimum Cut](./flow/min-cut.md).

### Minimum Cut Problem without Source and Sink

The cut with the minimum sum of arc weights. Also known as the global minimum cut.

Obviously, directly running network flow is not feasible here.

***

## Stoer–Wagner Algorithm

### Introduction

The Stoer–Wagner algorithm was proposed by *Mechthild Stoer* and *Frank Wagner* in 1995. It is an algorithm that uses **recursion** to solve the global minimum cut problem on **undirected graphs with positive edge weights**.

### Properties

The algorithm complexity is $O(|V||E| + |V|^{2}\log|V|)$, which can generally be roughly approximated as $O(|V|^3)$.

Its implementation is based on the following fundamental fact: Let $S$ and $T$ be any two points in graph $G$. Then for any cut $C$ of graph $G$, either $S$ and $T$ are in the same connected component, or $C$ is an ${S-T}$ cut.

### Procedure

1. Arbitrarily choose two points $s$ and $t$ in graph $G$, and find the $s-t$ minimum cut of graph $G$ using these two points as the source and sink (defined as *cut of phase*), and update the current answer.
2. "Contract" points $s$ and $t$. If $|V|$ in graph $G$ is greater than $1$, return to the first step.
3. Output the minimum of all *cut of phases*.

Contracting two points $s$ and $t$: delete the edge $(s, t)$ between $s$ and $t$. For any point $k$ in $G \setminus \{s, t\}$, delete $(t, k)$ and add its edge weight $d(t, k)$ to $d(s, k)$.

Explanation: If $s$ and $t$ are in the same connected component, then for a point $k$ in $G \setminus \{s, t\}$, suppose $(k, s) \in C_{\min}$, then $(k, t) \in C_{\min}$ must also hold. Otherwise, since $s$ and $t$ are connected, and $k$ and $t$ are connected, $s$ and $k$ would be in the same connected component, making $C = C_{\min} \setminus \{(t, k)\}$ better than $C_{\min}$. The reverse is also true. Therefore, $s$ and $t$ can be regarded as the same point.

Step 1 considers the case where $s$ and $t$ are not in the same connected component, and Step 2 considers the remaining cases. Since executing Step 2 decreases $|V|$ by $1$ each time, the algorithm will terminate after $|V| - 1$ iterations.

### Finding the S-T Minimum Cut

(Obviously not via network flow.)

Assume that after several contractions, the current graph is $G'=(V', E')$, and we execute Step 1.

We construct a set $A$, initially letting $A = \varnothing$.

We repeatedly add the node from $V'$ that satisfies $i \notin A$ and has the maximum weight function $w(A, i)$ to the set $A$, until $|A| = |V'|$.

The definition of the weight function is:

$w(A, i) = \sum_{j \in A} d(i, j)$

(if $(i, j) \notin E'$, then $d(i, j) = 0$).

It is easy to see that the order in which all points are added to $A$ is fixed. Let $\operatorname{ord}(i)$ denote the $i$-th point added to $A$, $t = \operatorname{ord}(|V'|)$, $s = \operatorname{ord}(|V'|-1)$; let $\operatorname{pos}(v)$ denote the size of $|A|$ after $v$ is added to $A$, i.e., the order in which $v$ was added.

Then the minimum cut from $s$ to $t$ is simply $w(A, t)$ at the moment $t$ is added to $A$.

### Proof

A point $v$ is defined to be activated if and only if, when $v$ is being added to $A$, the last point $u$ currently in $A$ was added earlier than $v$, and in the graph $G'' = (V', E'\setminus C)$, $u$ and $v$ are not in the same connected component.

![Stoer-Wagner1](./images/stoer-wagner-1.svg)

As shown in the figure, the blue and yellow regions are two different connected components, and the numbers in square brackets represent the order of addition to $A$. Gray nodes are active nodes, while white nodes are inactive nodes.

Define $A_v = \{u \mid \operatorname{pos}(u) < \operatorname{pos}(v)\}$, which are the points strictly added earlier than $v$ to $A$, and let $E_v$ be the edge set of the induced subgraph of $E'$ (with vertex set $A_v \cup\{v\}$). (Note that it includes point $v$.)

Define the induced cut $C_v$ as $C \cap E_v$. $w(C_v) = \sum_{(i,j) \in C_v} d(i, j)$.

???+ note "Lemma 1"
    For any activated point $v$, $w(A_v, v) \le w(C_v)$.
    
    Proof: By mathematical induction.
    
    For the first activated point $v_0$, by definition $w(A_{v_0}, v_0) = w(C_{v_0})$.
    
    For any subsequent two activated points $u$ and $v$, assuming $\operatorname{pos}(v) < \operatorname{pos}(u)$, we have:
    
    $w(A_u, u) = w(A_v, u) + w(A_u - A_v, u)$
    
    Also, we know:
    
    $w(A_v, u) \le w(A_v, v)$ and $w(A_v, v) \le w(C_v)$. Combining these, we get:
    
    $w(A_u, u) \le w(C_v) + w(A_u - A_v, u)$
    
    Since $w(A_u - A_v, u)$ contributes to $w(C_u)$ but not to $w(C_v)$, given that all edge weights are positive, we can deduce:
    
    $w(A_u,u) \le w(C_u)$
    
    Thus, the lemma is proven by induction.

Since $\operatorname{pos}(s) = \operatorname{pos}(t)-1$, and $s, t$ are not in the same connected component, $t$ will be activated. From this, we can conclude that $w(A_t, t) \le w(C_t) = w(C)$.

??? note "[Luogu P5632 [Template] Stoer–Wagner Algorithm](https://www.luogu.com.cn/problem/P5632)"
    ```cpp
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr int N = 601;
    int fa[N], siz[N], edge[N][N];

    int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }

    int dist[N], vis[N], bin[N];
    int n, m;

    int contract(int &s, int &t) {  // Find s,t
      memset(dist, 0, sizeof(dist));
      memset(vis, false, sizeof(vis));
      int i, j, k, mincut, maxc;
      for (i = 1; i <= n; i++) {
        k = -1;
        maxc = -1;
        for (j = 1; j <= n; j++)
          if (!bin[j] && !vis[j] && dist[j] > maxc) {
            k = j;
            maxc = dist[j];
          }
        if (k == -1) return mincut;
        s = t;
        t = k;
        mincut = maxc;
        vis[k] = true;
        for (j = 1; j <= n; j++)
          if (!bin[j] && !vis[j]) dist[j] += edge[k][j];
      }
      return mincut;
    }

    constexpr int inf = 0x3f3f3f3f;

    int Stoer_Wagner() {
      int mincut, i, j, s, t, ans;
      for (mincut = inf, i = 1; i < n; i++) {
        ans = contract(s, t);
        bin[t] = true;
        if (mincut > ans) mincut = ans;
        if (mincut == 0) return 0;
        for (j = 1; j <= n; j++)
          if (!bin[j]) edge[s][j] = (edge[j][s] += edge[j][t]);
      }
      return mincut;
    }

    int main() {
      ios::sync_with_stdio(false), cin.tie(nullptr);
      cin >> n >> m;
      if (m < n - 1) {
        cout << 0;
        return 0;
      }
      for (int i = 1; i <= n; ++i) fa[i] = i, siz[i] = 1;
      for (int i = 1, u, v, w; i <= m; ++i) {
        cin >> u >> v >> w;
        int fu = find(u), fv = find(v);
        if (fu != fv) {
          if (siz[fu] > siz[fv]) swap(fu, fv);
          fa[fu] = fv, siz[fv] += siz[fu];
        }
        edge[u][v] += w, edge[v][u] += w;
      }
      int fr = find(1);
      if (siz[fr] != n) {
        cout << 0;
        return 0;
      }
      cout << Stoer_Wagner();
      return 0;
    }
    ```

***

### Complexity Analysis and Optimization

The time complexity of the *contract* operation is $O(|E| + |V|\log|V|)$.

There are $O(|V|)$ *contract* operations in total, making the overall time complexity $O(|E||V| + |V|^2\log|V|)$.

Based on the experience with [Shortest Path](./shortest-path.md), the bottleneck of the algorithm lies in finding the point with the maximum weight.

During a single *contract* operation, we need to query the heap top $|V|$ times and perform decrease-key operations on weights $|E|$ times.

A Fibonacci heap can handle $O(\log|V|)$ heap-top queries and $O(1)$ decrease-key operations, achieving a theoretical complexity of $O(|E| + |V|\log|V|)$. However, because Fibonacci heaps have a large constant factor and high implementation complexity, their practical application value is relatively low.

(In actual tests, even with `-O2` optimization, passing requires careful handling of judge performance fluctuations.)
