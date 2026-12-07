This page mainly introduces algorithms related to the maximum flow problem.

## Overview

For basic concepts of network flow, please refer to [Introduction to Network Flow](../flow.md).

Let $G=(V,E)$ be a network with a source and a sink. We wish to specify a suitable flow $f$ on $G$ to maximize the total flow of the network $|f|$ (i.e., $\sum_{x \in V} f(s, x) - \sum_{x \in V} f(x, s)$). This problem is called the Maximum Flow Problem.

## Ford–Fulkerson Augmentation

Ford–Fulkerson augmentation is a general term for a class of algorithms used to compute maximum flow. This method employs a greedy strategy, solving for the maximum flow by repeatedly finding augmenting paths to update the flow.

### Overview

Given a network $G$ and a flow $f$ on $G$, we define the following:

For an edge $(u, v)$, we call the difference between its capacity and its flow the residual capacity $c_f(u,v)$, i.e., $c_f(u,v)=c(u,v)-f(u,v)$.

We call the subgraph consisting of all nodes in $G$ and edges with residual capacity greater than $0$ the residual network $G_f$, i.e., $G_f=(V,E_f)$, where $E_f=\left\{(u,v) \mid c_f(u,v)>0\right\}$.

???+ warning "Warning"
    As we will mention shortly, flow can be negative; therefore, edges in $E_f$ might not exist in $E$. This will be explained in detail after introducing the concept of augmentation.

We call a path from the source $s$ to the sink $t$ in $G_f$ an augmenting path. For an augmenting path, we add an equal amount of flow to every edge $(u, v)$ along the path to increase the total flow of the network; this process is called augmentation. Thus, solving for the maximum flow can be viewed as the superposition of flows obtained from several augmentations.

Furthermore, during the Ford–Fulkerson augmentation process, for every edge $(u, v)$, we create a reverse edge $(v, u)$. We adopt the convention $f(u, v) = -f(v, u)$. By introducing a "push-back" operation (i.e., when $f(u, v)$ increases, $f(v, u)$ decreases by the same amount) during each augmentation, this property is maintained.

???+ tip "Tip"
    In the implementation of maximum flow algorithms, we often need to support efficient access to reverse edges. In an adjacency matrix, this operation is trivial ($g_{u, v} \leftrightarrow g_{v, u}$). However, the mainstream implementation is the more efficient chain forward star (linked adjacency list). A common trick here is to number edges starting from an even number (usually $0$) and always add the reverse edge immediately after the forward edge so that their indices are adjacent. Thus, we can ensure that the edge with index $i$ and the edge with index $i \oplus 1$ are always reverse edges of each other.

Readers encountering this method for the first time might notice a counter-intuitive situation—the flow of the reverse edge $f(v, u)$ might be negative. In reality, we can observe that in the Ford–Fulkerson process, what truly matters is the residual capacity $c_f$, while the absolute value of $f(v, u)$ is irrelevant. We can treat the decrease in reverse edge flow as an increase in the residual capacity $c_f(v, u)$ of the reverse edge—this is consistent with the meaning of "push-back"—an increase in the residual capacity of a reverse edge means we might later traverse the reverse edge to cancel out the original forward augmentation, representing a "regret" operation.

The following example may help you understand this process. Suppose $G$ is a network with unit capacities. Consider the following process:

-   There are multiple augmenting paths in $G$. We choose an augmentation passing through $u$ and $v$ (as shown in the left figure), increasing the flow by $1$.
-   We notice that if we perform the augmentation in the middle figure, the local maximum flow is not $1$ but $2$. However, because the edge pointing to $u$ and the edge starting from $v$ exhausted their capacities in the first augmentation, we cannot perform the augmentation shown in the middle figure. This means our current flow is suboptimal, but locally there may be no other augmenting paths (using only original edges without reverse edges).
-   Now, introduce the push-back operation. After the first augmentation, pushing back means $c_f(v, u)$ increases by $1$ in residual capacity, which is equivalent to adding the edge $(v, u)$. Therefore, we can perform another augmentation passing through $p, v, u, q$ (as shown by the orange path in the right figure). The flow on the undirected edge $(u, v)$ cancels out over the two augmentations, and we are surprised to find that the result of superimposing the two augmentations is equivalent to the middle figure.

![](./images/max-flow-augment.svg)

The above example shows that the "cancellation" effect of pushing back allows us to avoid worrying about choosing augmenting paths in the "wrong" order.

It is easy to see that as long as an augmenting path exists in $G_f$, augmenting it will increase the total flow; otherwise, the total flow has reached the maximum possible value, and the process is complete. This is the Ford–Fulkerson augmentation process.

### Max-Flow Min-Cut Theorem

We have a general understanding of the Ford–Fulkerson idea, but how do we prove the correctness of this method? Why is the flow $f$ after augmentation finishes a maximum flow?

In fact, the correctness of Ford–Fulkerson augmentation is equivalent to the Max-Flow Min-Cut Theorem. This theorem states that for any network $G = (V, E)$, the maximum flow $f$ and the minimum cut $\{S, T\}$ on it always satisfy $|f| = ||S, T||$.

To prove the Max-Flow Min-Cut Theorem, we start with a lemma: for a network $G = (V, E)$, for any flow $f$ and any cut $\{S, T\}$, we always have $|f| \leq ||S, T||$, where equality holds if and only if all edges in $\{(u, v) | u \in S, v \in T\}$ are saturated (full flow), and all edges in $\{(u, v) | u \in T, v \in S\}$ are empty (zero flow).

???+ note "Proof"
    $$
    \begin{aligned}
    |f| & = f(s) \\
        & = \sum_{u \in S} f(u) \\
        & = \sum_{u \in S} \left( \sum_{v \in V} f(u, v) - \sum_{v \in V} f(v, u) \right) \\
        & = \sum_{u \in S} \left( \sum_{v \in T} f(u, v) + \sum_{v \in S} f(u, v) - \sum_{v \in T} f(v, u) - \sum_{v \in S} f(v, u) \right) \\
        & = \sum_{u \in S} \left( \sum_{v \in T} f(u, v) - \sum_{v \in T} f(v, u) \right) + \sum_{u \in S} \sum_{v \in S} f(u, v) - \sum_{u \in S} \sum_{v \in S} f(v, u) \\
        & = \sum_{u \in S} \left( \sum_{v \in T} f(u, v) - \sum_{v \in T} f(v, u) \right) \\
        & \leq \sum_{u \in S} \sum_{v \in T} f(u, v) \\
        & \leq \sum_{u \in S} \sum_{v \in T} c(u, v) \\
        & = ||S, T|| \\
    \end{aligned}
    $$
    
    To achieve equality, the first inequality requires all edges in $\{(u, v) \mid u \in T, v \in S\}$ to be empty, and the second inequality requires all edges in $\{(u, v) \mid u \in S, v \in T\}$ to be saturated. The lemma is proven.

So, for any network, is it always possible to satisfy the above equality conditions? If the answer is yes, the Max-Flow Min-Cut Theorem is proven. We attempt to prove this below.

???+ note "Proof"
    Suppose that after a round of augmentation, we obtain a flow $f$ such that no augmenting path exists in $G_f$, i.e., there is no path from $s$ to $t$ in $G_f$. Let $S$ be the set of nodes reachable from $s$ in $G_f$, and let $T = V \setminus S$.
    
    Clearly, $\{S, T\}$ is a cut in $G_f$, and $||S, T|| = \sum_{u \in S} \sum_{v \in T} c_f(u, v) = 0$. Since residual capacities are non-negative, this means for any $u \in S, v \in T, (u, v) \in E_f$, we have $c_f(u, v) = 0$. We discuss these edges by dividing them into edges existing in the original graph and reverse edges:
    
    -   $(u, v) \in E$: At this point, $c_f(u, v) = c(u, v) - f(u, v) = 0$, so $c(u, v) = f(u, v)$, meaning all edges in $\{(u, v) \mid u \in S, v \in T\}$ are saturated.
    -   $(v, u) \in E$: At this point, $c_f(u, v) = c(u, v) - f(v, u) = 0 - f(v, u) = 0$, meaning all edges in $\{(v, u) \mid u \in S, v \in T\}$ are empty.
    
    Therefore, after augmentation stops, the flow $f$ satisfies the equality conditions. Based on the size relationship indicated by the lemma, $f$ is a maximum flow of $G$, and $\{S, T\}$ is a minimum cut of $G$.

It is easy to see that Kőnig's theorem is a special case of the Max-Flow Min-Cut Theorem. In fact, they are both related to duality in linear programming.

### Time Complexity Analysis

In a network $G = (V, E)$ with integer capacities, trivially, assuming each augmentation carries an integer amount of flow, an upper bound for the time complexity of Ford–Fulkerson is $O(|E||f|)$, where $f$ is the maximum flow of $G$. This is because the complexity of a single augmentation is $O(|E|)$, and since each augmentation increases the total flow, the number of augmentations cannot exceed $|f|$.

The time complexity varies depending on the implementation of Ford–Fulkerson. Mainstream implementations include Edmonds–Karp, Dinic, SAP, ISAP, etc., which we will introduce in the following sections.

### Edmonds–Karp Algorithm

#### Algorithm Idea

How do we find an augmenting path in $G_f$? When considering a concrete implementation of Ford–Fulkerson, the most natural approach is to use BFS. In this case, Ford–Fulkerson manifests as the Edmonds–Karp algorithm. Its process is as follows:

-   If we can BFS from $s$ to $t$ in $G_f$, we have found a new augmenting path.

-   For the augmenting path $p$, we calculate the minimum residual capacity of the edges along $p$: $\Delta = \min_{(u, v) \in p} c_f(u, v)$. We add $\Delta$ flow to every edge on $p$ and subtract $\Delta$ flow from their reverse edges, increasing the maximum flow by $\Delta$.

-   Because we modified the flow, we obtain a new $G_f$. We repeat the above process on the new $G_f$ until no augmenting path exists, at which point the flow no longer increases.

The above algorithm is the Edmonds–Karp algorithm.

#### Time Complexity Analysis

Next, let us analyze the time complexity of the Edmonds–Karp algorithm.

Clearly, the time complexity of a single BFS augmentation is $O(|E|)$.

The upper bound for the total number of augmentations is $O(|V||E|)$. This claim is often falsely proven (or vaguely glossed over) in online resources. Below, we attempt to provide a more formal proof[^ref_ek].

???+ note "Proof of the Upper Bound on the Number of Augmentations"
    First, we introduce a lemma—the Shortest Path Non-decreasing Lemma. Specifically, let $d_f(u)$ be the distance (shortest path length) from node $u$ to source $s$ in $G_f$. For a given augmentation, let $f$ and $f'$ denote the flow before and after the augmentation. We assert that for any node $u$, augmentation always results in $d_{f'}(u) \geq d_f(u)$. We will prove this lemma shortly.
    
    Let us call the edge with the minimum residual capacity on an augmenting path a "saturated edge" (if multiple edges share the minimum, pick any). If a directed edge $(u, v)$ is chosen as a saturated edge, the augmentation clears its residual capacity, causing the saturated edge to disappear, and the push-back creates a new reverse edge (if it didn't exist before), i.e., $(u, v) \not \in E_{f'}$ and $(v, u) \in E_{f'}$. The above analysis tells us that for an undirected edge $(u, v)$, the two directions of augmentation always alternate.
    
    When augmenting along $(u, v)$ in $G_f$, $d_f(u) + 1 = d_f(v)$, and the residual network becomes $G_{f'}$. When augmenting along $(v, u)$ in $G_{f'}$, $d_{f'}(v) + 1 = d_{f'}(u)$. According to the Shortest Path Non-decreasing Lemma, $d_{f'}(v) \geq d_f(v)$. Combining these, we get $d_{f'}(u) \geq d_f(u) + 2$. In other words, if a directed edge $(u, v)$ is chosen as a saturated edge, then compared to the last time it was chosen, the distance from $u$ to $s$ increases by at least $2$.
    
    The distance from $s$ to any node cannot exceed $|V|$. Combining this with the property above, we find that each edge is chosen as a saturated edge $O(|V|)$ times. Multiplying by the number of edges, we get an upper bound of $O(|V||E|)$ for the total number of augmentations.
    
    Next, we prove the Shortest Path Non-decreasing Lemma, i.e., $d_{f'}(u) \geq d_f(u)$. This proof is not difficult but can be slightly convoluted; readers may want to pause and think for a moment.
    
    ???+ note "Proof of the Shortest Path Non-decreasing Lemma"
        Consider proof by contradiction. For a round of augmentation, assume there exist nodes whose distance to $s$ decreases after the augmentation. Let $v$ be the node among them with the smallest distance to $s$ after the augmentation (i.e., $v = \arg \min_{x \in V, d_{f'}(x) < d_f(x)} d_{f'}(x)$). Note that according to the assumption, $d_{f'}(v) < d_f(v)$ is given.
        
        In the shortest path from $s$ to $v$ in $G_{f'}$, let $u$ be the node preceding $v$, i.e., $d_{f'}(u) + 1 = d_{f'}(v)$.
        
        To avoid violating the "smallest distance" property of $v$, $u$ must satisfy $d_{f'}(u) \geq d_f(u)$.
        
        Adding $1$ to both sides of the inequality, we get $d_{f'}(v) \geq d_f(u) + 1$. Using the assumption for scaling, we get $d_f(v) > d_f(u) + 1$.
        
        Now we discuss the direction of augmentation on $(u, v)$.
        
        -   Suppose the directed edge $(u, v) \in E_f$. According to the "breadth-first" property of BFS, we have $d_f(u) + 1 \geq d_f(v)$. This contradicts the scaled result, leading to a contradiction.
        -   Suppose the directed edge $(u, v) \not \in E_f$. Based on the definition of $u$, we know $(u, v) \in E_{f'}$, so the existence of this edge must be the result of the current round of augmentation traversing $(v, u)$ and pushing back, which implies $d_f(v) + 1 = d_f(u)$. This also contradicts the scaled result, leading to a contradiction.
        
        Since augmentation along $(u, v)$ in any direction leads to a contradiction, the assumption is false, and the Shortest Path Non-decreasing Lemma is proven.

Multiplying the complexity of a single BFS augmentation by the upper bound on the number of augmentations, we get the time complexity of the Edmonds–Karp algorithm as $O(|V||E|^2)$.

#### Code Implementation

A possible implementation of the Edmonds–Karp algorithm is as follows.

??? note "Reference Code"
    ```cpp
    constexpr int MAXN = 250;
    constexpr int INF = 0x3f3f3f3f;
    
    struct Edge {
      int from, to, cap, flow;
    
      Edge(int u, int v, int c, int f) : from(u), to(v), cap(c), flow(f) {}
    };
    
    struct EK {
      int n, m;             // n: number of nodes, m: number of edges
      vector<Edge> edges;   // edges: set of all edges
      vector<int> G[MAXN];  // G: mapping from node x to indices of edges starting at x
      int a[MAXN], p[MAXN];  // a: max flow pushed to node x by the edge closest to x in BFS
                             // p: edge closest to node x in BFS
    
      void init(int n) {
        for (int i = 0; i < n; i++) G[i].clear();
        edges.clear();
      }
    
      void AddEdge(int from, int to, int cap) {
        edges.push_back(Edge(from, to, cap, 0));
        edges.push_back(Edge(to, from, 0, 0));
        m = edges.size();
        G[from].push_back(m - 2);
        G[to].push_back(m - 1);
      }
    
      int Maxflow(int s, int t) {
        int flow = 0;
        for (;;) {
          memset(a, 0, sizeof(a));
          queue<int> Q;
          Q.push(s);
          a[s] = INF;
          while (!Q.empty()) {
            int x = Q.front();
            Q.pop();
            for (int i = 0; i < G[x].size(); i++) {  // Iterate over edges starting at x
              Edge& e = edges[G[x][i]];
              if (!a[e.to] && e.cap > e.flow) {
                p[e.to] = G[x][i];  // G[x][i] is the edge closest to e.to
                a[e.to] =
                    min(a[x], e.cap - e.flow);  // Flow assigned to the edge closest to e.to
                Q.push(e.to);
              }
            }
            if (a[t]) break;  // Exit BFS if sink receives flow
          }
          if (!a[t])
            break;  // If sink receives no flow, source and sink are disconnected
          for (int u = t; u != s;
               u = edges[p[u]].from) {  // Trace path from s to t via u in BFS
            edges[p[u]].flow += a[t];      // Increase flow on path edges
            edges[p[u] ^ 1].flow -= a[t];  // Decrease flow on reverse path edges
          }
          flow += a[t];
        }
        return flow;
      }
    };
    ```

### Dinic's Algorithm

#### Algorithm Concept

Consider performing a BFS to layer the residual graph $G_f$ before each augmentation, partitioning nodes into layers based on their distance $d(u)$ from the source $s$. We allow flow through $u$ only to nodes $v$ in the next layer, effectively removing edges from $u$ to nodes in the same or previous layers. We call the remaining part of $G_f$ the Level Graph. Formally, $G_L = (V, E_L)$ is the level graph of $G_f = (V, E_f)$, where $E_L = \left\{ (u, v) \mid (u, v) \in E_f, d(u) + 1 = d(v) \right\}$.

If we find a maximal augmenting flow $f_b$ in the level graph $G_L$ such that it is impossible to further increase the flow $f_b$ solely within $G_L$, we call $f_b$ a Blocking Flow.

??? warning "Warning"
    Although we defined augmentation/augmenting flow for a single path above, in a generalized sense, the term "augmentation" can apply not only to a single path but also to the union of several augmenting flows—the latter is the sense in which we define a blocking flow.

After defining the level graph and blocking flow, the Dinic algorithm proceeds as follows:

1.  Perform a BFS on $G_f$ to construct the level graph $G_L$.
2.  Perform a DFS on $G_L$ to find a blocking flow $f_b$.
3.  Add $f_b$ to the original flow $f$, i.e., $f \leftarrow f + f_b$.
4.  Repeat the above process until no path exists from $s$ to $t$.

The resulting $f$ is the maximum flow.

Before analyzing the complexity, we must clarify the process of "finding a blocking flow $f_b$ via DFS on $G_L$." While BFS for the level graph should be trivial for readers of this page, the DFS process requires some technique—specifically, the current-arc optimization.

Note that during the DFS on $G_L$, if a node $u$ has many incoming and outgoing edges, and $u$ traverses its entire adjacency list every time it receives flow to decide where to push it, the local time complexity at $u$ could be as bad as $O(|E|^2)$. To avoid this, if we know at some point that an edge $(u, v)$ has been augmented to its limit (either the edge $(u, v)$ has no residual capacity or the subgraph downstream of $v$ is blocked), there is no need for $u$ to attempt pushing flow through $(u, v)$ again. Thus, for each node $u$, we maintain a pointer to the first edge in its adjacency list that is still worth trying. We call this pointer the "current arc" and this technique the "current-arc optimization."

??? note "Multi-path Augmentation"
    Multi-path augmentation is a constant-factor optimization for Dinic's algorithm: if we find an augmenting path $p$ from $s$ to $t$ in the level graph, we do not necessarily need to restart from $s$ to find the next path; instead, we can start from the last node on $p$ that still has residual capacity to find a branching path. Given its consistency with the backtracking structure, this optimization is natural in the DFS implementation.
    
    ??? failure "Common Misconception"
        Possibly due to widespread misinformation in online resources, many contestants mistakenly group current-arc optimization and multi-path augmentation as the two primary optimizations of Dinic's algorithm. In reality, current-arc optimization is necessary to guarantee the correctness of Dinic's time complexity, while multi-path augmentation is merely a constant-factor optimization that does not affect the asymptotic complexity.

#### Time Complexity Analysis

With the current-arc optimization applied, the time complexity analysis of Dinic's algorithm is as follows.

First, we attempt to prove that the time complexity of finding a blocking flow via DFS in a single augmentation phase is $O(|V||E|)$.

???+ note "Proof of Time Complexity for a Single Augmentation Phase"
    Consider each augmenting path in the blocking flow $f_b$. These are results of traversing edges along the current arc in $G_L$, where each path involves at most $|V|$ jumps.
    
    Each time an augmenting path is found, at least one saturated edge disappears (its residual capacity becomes zero). Let $E_1$ be the set of saturated edges cleared by the augmenting paths in $f_b$. Given the layered nature of $G_L$, once a saturated edge disappears, its reverse edge cannot be traversed by other paths in the same phase; thus, $E_1$ is a subset of $E_L$.
    
    Additionally, for cases where we traverse along a current arc but fail to find an augmenting path due to a blockage, let $E_2$ be the set of the last edges on these incomplete paths. Members of $E_2$ are not saturated, so $E_1$ and $E_2$ are disjoint, and $E_1 \cup E_2$ is still a subset of $E_L$.
    
    Since each member of $E_1 \cup E_2$ does not incur more than $|V|$ jumps (and some jumps are counted repeatedly when using multi-path augmentation), the total number of jumps in the DFS process cannot exceed $|V||E_L|$.
    
    ??? failure "A Common False Proof"
        For each node, we maintain the next edge that can be augmented, and the current arc changes at most $|E|$ times, so the worst-case time complexity for a single phase is $O(|V||E|)$.
    
    ??? bug "Bug"
        "The current arc changes at most $|E|$ times" does not imply "each node visits its outgoing edges at most $|E|$ times." This is because visiting a current arc does not necessarily exhaust its residual capacity; node $u$ may visit the same current arc multiple times.

Noting that the number of layers in the level graph cannot exceed $|V|$, if we can prove that the number of layers in the level graph strictly increases during the augmentation process, then the number of augmentation phases in Dinic's algorithm is $O(|V|)$. We now attempt to prove this conclusion[^ref_dinic].

???+ note "Proof of Monotonicity of Level Graph Layers"
    We introduce a concept from preflow-push algorithms (another class of max-flow algorithms)—distance labels. To facilitate our proof, let $d_f(u)$ be the distance from node $u$ to the **sink** $t$ in $G_f$ (layering from the sink instead of the source, which makes no essential difference). For a given phase, let $f$ and $f'$ denote the flow before and after the augmentation, respectively. After finding and adding the blocking flow in this phase, let the level graph change from $G_L = (V, E_L)$ to $G'_L = (V, E'_L)$.
    
    We define a loose temporary definition for distance labels: on a network $G = (V, E)$, let $h$ be a function from $V$ to $\mathbb{N}$. $h$ is a valid distance label on $G$ if and only if $h(u) \leq h(v) + 1$ holds for all $(u, v) \in E$.
    
    Examining all members $(u, v) \in E_{f'}$, we find that $(u, v) \in E_{f'}$ for one of two reasons:
    
    -   $(u, v) \in E_f$ and its residual capacity was not exhausted during this phase—by the definition of shortest paths, we have $d_f(u) \leq d_f(v) + 1$.
    -   $(u, v) \notin E_f$, but the blocking flow passed through $(v, u)$ during this phase, creating a reverse edge—by the definition of the level graph and blocking flow, we have $d_f(u) + 1 = d_f(v)$.
    
    These observations lead to the conclusion that $d_f$ is a valid distance label on $G_{f'}$, and consequently on its subgraph $G'_L$.
    
    Now, for an augmenting path $p = (s, \dots, u, v, \dots, t)$ in $G'_L$, consider adding nodes one by one in reverse order (from $t$ to $s$). Suppose node $v$ is already added and node $u$ is being added. After adding $u$, by the definition of the level graph, $d_{f'}(u)$ increases by 1 compared to $d_{f'}(v)$. Meanwhile, since $d_f$ is a distance label on $G'_L$, $d_f(u)$ could be $d_f(v) + 1$, or it could remain the same or decrease. Thus, after adding the entire path, we have $d_{f'}(s) \geq d_f(s)$, where equality holds if and only if $d_f(u) = d_f(v) + 1$ for all $(u, v) \in p$. If this inequality cannot hold as an equality, then $d_{f'}(s) > d_f(s)$—which is the conclusion that "the number of layers in the level graph strictly increases." We now prove that this inequality cannot be an equality.
    
    By contradiction, assume $d_{f'}(s) = d_f(s)$. We assert that in $G'_L$, $p$ must contain at least one edge $(u, v)$ that does not exist in $G_L$. If no such edge existed, given $d_f(s) = d_{f'}(s)$ and the definitions of the level graph and blocking flow, the augmentation in $G_L$ would not have been completed. Thus, our assertion must be true.
    
    Let $(u, v)$ be such an edge. It satisfies the assertion for one of two reasons:
    
    -   $(u, v) \in E_f$ but $d_f(u) \leq d_f(v) + 1$ does not hold as an equality, so by the definition of the level graph, $(u, v) \notin E_L$, and it is added to $E'_L$ in the next re-layering.
    -   $(u, v) \notin E_f$, meaning $(u, v)$ was created because the blocking flow passed through $(v, u)$ and pushed back, implying $d_f(u) = d_f(v) - 1$.
    
    Since in either case $d_f(u) \neq d_f(v) + 1$, the condition for $d_{f'}(s) = d_f(s)$ cannot be met, contradicting our assumption. The proposition is proven.
    
    ??? failure "Another Common False Proof"
        By contradiction: assume the number of layers in the level graph remains the same after a phase. Then there should still exist at least one augmenting path from $s$ to $t$ in the level graph with a layer difference of 1 between adjacent nodes. Since this path was not augmented, the phase is not finished. To avoid this contradiction, the proposition holds.
    
    ??? bug "Bug"
        "The shortest $s$-$t$ path in the new level graph is the same as the old one" does not imply "the augmentation in the old level graph was not finished." There is no reason to assume the edge sets of the two level graphs are identical; the shortest $s$-$t$ path in the new level graph might pass through edges that did not exist in the old one.

Multiplying the single-phase complexity $O(|V||E|)$ by the number of phases $O(|V|)$, the time complexity of Dinic's algorithm is $O(|V|^2|E|)$.

To make Dinic's algorithm approach its theoretical upper bound, one must construct networks with specific properties. Competitive programming problems often focus on modeling techniques. In such cases, our models usually do not contain the specific properties that make Dinic's algorithm slow; on the contrary, Dinic's algorithm is highly efficient on most graphs. Therefore, the constraints for network flow problems are usually large, and simply substituting $|V|$ and $|E|$ into $|V|^2|E|$ is not appropriate. In practice, accurate estimation requires experience with the actual efficiency of Dinic's algorithm.

#### Complexity Analysis in Special Cases

Dinic's algorithm has better time complexity on graphs with specific properties.

For a network $G = (V, E)$, if all edge capacities are 1, i.e., $c(u, v) \in \{0, 1\}$ for all $(u, v) \in E$, we call $G$ a Unit Capacity network.

In a unit capacity network, the time complexity of a single augmentation phase of Dinic's algorithm is $O(|E|)$.

???+ note "Proof"
    This is because each augmentation causes all edges on the augmenting path to become saturated and disappear, so each edge can be augmented at most once per phase.

In a unit capacity network, the number of augmentation phases is $O(|E|^{\frac{1}{2}})$.

???+ note "Proof"
    Layer the graph from source $s$, where $d_f(u)$ is the distance from $s$. Define $D_k = \{u \in V \mid d_f(u) = k\}$ and $S_k = \cup_{i \leq k} D_i$.
    
    Suppose we have performed $|E|^{\frac{1}{2}}$ phases. By the Pigeonhole Principle, there exists a $k$ such that the size of the edge set $\{(u, v) \mid u \in D_k, v \in D_{k+1}, (u, v) \in E_f\}$ is at most $\frac{|E|}{|E|^{\frac{1}{2}}} \approx |E|^{\frac{1}{2}}$. Clearly, $\{S_k, V - S_k\}$ is an $s$-$t$ cut in $G_f$ with capacity at most $|E|^{\frac{1}{2}}$. By the Max-Flow Min-Cut Theorem, the max flow is at most $|E|^{\frac{1}{2}}$, meaning at most $|E|^{\frac{1}{2}}$ more phases can be performed. Thus, the total number of phases is $O(|E|^{\frac{1}{2}})$.

In a unit capacity network, the number of augmentation phases is $O(|V|^{\frac{2}{3}})$.

???+ note "Proof"
    Suppose we have performed $2|V|^{\frac{2}{3}}$ phases. Since at most half ($|V|^{\frac{2}{3}}$) of the layers contain more than $|V|^{\frac{1}{3}}$ nodes, there exists a $k$ such that $|D_k| \leq |V|^{\frac{1}{3}}$ and $|D_{k+1}| \leq |V|^{\frac{1}{3}}$.
    
    To maximize the number of edges between $D_k$ and $D_{k+1}$, assume a complete bipartite graph, where the edge set size is at most $|V|^{\frac{2}{3}}$. Clearly, $\{S_k, V - S_k\}$ is an $s$-$t$ cut with capacity at most $|V|^{\frac{2}{3}}$. By the Max-Flow Min-Cut Theorem, the max flow is at most $|V|^{\frac{2}{3}}$, so the total number of phases is $O(|V|^{\frac{2}{3}})$.

In a unit capacity network, if every node $u$ (except source and sink) satisfies $\mathit{deg}_{\mathit{in}}(u) = 1$ or $\mathit{deg}_{\mathit{out}}(u) = 1$, the number of augmentation phases is $O(|V|^{\frac{1}{2}})$.

???+ note "Proof"
    We use the lemma: for such networks, any flow can be decomposed into several unit-flow, **node-disjoint** augmenting paths.
    
    Suppose we have performed $|V|^{\frac{1}{2}}$ phases. By the definition of the level graph, any new augmenting path has length at least $|V|^{\frac{1}{2}}$.
    
    Considering the path decomposition of the max flow, the number of augmenting paths cannot exceed $\frac{|V|}{|V|^{\frac{1}{2}}} \approx |V|^{\frac{1}{2}}$, meaning at most $|V|^{\frac{1}{2}}$ more phases can be performed. Thus, the total number of phases is $O(|V|^{\frac{1}{2}})$.

In summary:

-   On unit capacity networks, the total time complexity of Dinic's algorithm is $O(|E| \min(|E|^\frac{1}{2}, |V|^{\frac{2}{3}}))$.
-   On unit capacity networks where each node (except $s, t$) has $\mathit{deg}_{\mathit{in}}(u) = 1$ or $\mathit{deg}_{\mathit{out}}(u) = 1$, the complexity is $O(|E||V|^{\frac{1}{2}})$. For bipartite matching, we often use the Hopcroft–Karp algorithm, which is a special case of Dinic's algorithm on such networks.

#### Implementation

??? note "Reference Code"
    ```cpp
    struct MF {
      struct edge {
        int v, nxt, cap, flow;
      } e[N];
    
      int fir[N], cnt = 0;
    
      int n, S, T;
      ll maxflow = 0;
      int dep[N], cur[N];
    
      void init() {
        memset(fir, -1, sizeof fir);
        cnt = 0;
      }
    
      void addedge(int u, int v, int w) {
        e[cnt] = {v, fir[u], w, 0};
        fir[u] = cnt++;
        e[cnt] = {u, fir[v], 0, 0};
        fir[v] = cnt++;
      }
    
      bool bfs() {
        queue<int> q;
        memset(dep, 0, sizeof(int) * (n + 1));
    
        dep[S] = 1;
        q.push(S);
        while (q.size()) {
          int u = q.front();
          q.pop();
          for (int i = fir[u]; ~i; i = e[i].nxt) {
            int v = e[i].v;
            if ((!dep[v]) && (e[i].cap > e[i].flow)) {
              dep[v] = dep[u] + 1;
              q.push(v);
            }
          }
        }
        return dep[T];
      }
    
      int dfs(int u, int flow) {
        if ((u == T) || (!flow)) return flow;
    
        int ret = 0;
        for (int& i = cur[u]; ~i; i = e[i].nxt) {
          int v = e[i].v, d;
          if ((dep[v] == dep[u] + 1) &&
              (d = dfs(v, min(flow - ret, e[i].cap - e[i].flow)))) {
            ret += d;
            e[i].flow += d;
            e[i ^ 1].flow -= d;
            if (ret == flow) return ret;
          }
        }
        return ret;
      }
    
      void dinic() {
        while (bfs()) {
          memcpy(cur, fir, sizeof(int) * (n + 1));
          maxflow += dfs(S, INF);
        }
      }
    } mf;
    ```

### MPM Algorithm

The **MPM** (Malhotra, Pramodh-Kumar, and Maheshwari) algorithm finds the maximum flow in two ways: using a heap-based priority queue, which has a time complexity of $O(n^3 \log n)$; or using the common BFS approach, which has a time complexity of $O(n^3)$. Note that this section focuses exclusively on the analysis of the more efficient and concise $O(n^3)$ algorithm.

The overall structure of the MPM algorithm is similar to the Dinic algorithm, as it also operates in phases. In each phase, an augmenting path is found in the layered network of the residual graph of $G$. The main difference from the Dinic algorithm lies in the method of finding augmenting paths: the MPM algorithm finds augmenting paths in $O(n^2)$, which is more efficient than the Dinic algorithm.

The MPM algorithm considers vertex capacities rather than edge capacities. In the layered network $L$, if we define the capacity $p(v)$ of a vertex $v$ as the minimum of its incoming residual capacity and its outgoing residual capacity, we have:

$$
\begin{aligned}
p_{in}(v) &= \sum\limits_{(u,v) \in L} (c(u, v) - f(u, v)) \\
p_{out}(v) &= \sum\limits_{(v,u) \in L} (c(v, u) - f(v, u)) \\
p(v) &= \min (p_{in}(v), p_{out}(v))
\end{aligned}
$$

We call a node $r$ a reference node if and only if $p(r) = \min \{p(v)\}$. For a reference node $r$, we can always increase the flow passing through $r$ by $p(r)$ to make its capacity zero. This is because $L$ is a Directed Acyclic Graph (DAG) and the capacity of nodes in $L$ is at least $p(r)$, so we can always find a directed path from $s$ through $r$ to $t$. We then increase the flow of the edges along this path by $p(r)$. This path is the augmenting path for this phase. Finding the augmenting path can be done using BFS. After augmentation, all saturated edges can be removed from $L$ because they will not be used again in this phase. Similarly, all nodes other than $s$ and $t$ that have no outgoing or incoming edges can be removed.

#### Time Complexity Analysis

Each phase of the MPM algorithm requires $O(V^2)$, because there are at most $V$ iterations (since at least the selected reference node is removed), and in each iteration, we remove all edges passing through at most $V$ nodes. Summing these up, we get $O(V^2 + E) = O(V^2)$. Since the total number of phases is less than $V$, the total running time of the MPM algorithm is $O(V^3)$.

???+ note "Proof that the total number of phases is less than V"
    The MPM algorithm terminates in fewer than $V$ phases. To prove this, we must first prove two lemmas.
    
    **Lemma 1**: After each iteration, the distance from $s$ to each node does not decrease, i.e., $level_{i+1}[v] \ge level_{i}[v]$.
    
    **Proof**: Fix a phase $i$ and a node $v$. Consider any shortest path $P$ from $s$ to $v$ in $G_{i+1}^R$. The length of $P$ is equal to $level_{i+1}[v]$. Note that $G_{i+1}^R$ can only contain backward edges and forward edges of $G_{i}^R$. If $P$ does not contain any backward edges of $G_{i}^R$, then $level_{i+1}[v] \ge level_{i}[v]$ because $P$ is also a path in $G_{i}^R$. Now, assume $P$ has at least one backward edge and the first such edge is $(u, w)$. Then $level_{i+1}[u] \ge level_{i}[u]$ (by the first case). The edge $(u, w)$ does not belong to $G_{i}^R$, so $(w, u)$ was affected by the augmenting path of the previous iteration. This means $level_{i}[u] = level_{i}[w] + 1$. Furthermore, $level_{i+1}[w] = level_{i+1}[u] + 1$. From these two equations and $level_{i+1}[u] \ge level_{i}[u]$, we obtain $level_{i+1}[w] \ge level_{i}[w] + 2$. The same logic applies to the remainder of the path.
    
    **Lemma 2**: $level_{i+1}[t] > level_{i}[t]$.
    
    **Proof**: From Lemma 1, we conclude that $level_{i+1}[t] \ge level_{i}[t]$. Assume $level_{i+1}[t] = level_{i}[t]$. Note that $G_{i+1}^R$ can only contain backward edges and forward edges of $G_{i}^R$. This means there is a shortest path in $G_{i}^R$ that was not blocked by the augmenting path. This creates a contradiction.

#### Implementation

??? note "Reference Code"
    ```cpp
    struct MPM {
      struct FlowEdge {
        int v, u;
        long long cap, flow;
    
        FlowEdge() {}
    
        FlowEdge(int _v, int _u, long long _cap, long long _flow)
            : v(_v), u(_u), cap(_cap), flow(_flow) {}
    
        FlowEdge(int _v, int _u, long long _cap)
            : v(_v), u(_u), cap(_cap), flow(0ll) {}
      };
    
      constexpr static long long flow_inf = 1e18;
      vector<FlowEdge> edges;
      vector<char> alive;
      vector<long long> pin, pout;
      vector<list<int>> in, out;
      vector<vector<int>> adj;
      vector<long long> ex;
      int n, m = 0;
      int s, t;
      vector<int> level;
      vector<int> q;
      int qh, qt;
    
      void resize(int _n) {
        n = _n;
        ex.resize(n);
        q.resize(n);
        pin.resize(n);
        pout.resize(n);
        adj.resize(n);
        level.resize(n);
        in.resize(n);
        out.resize(n);
      }
    
      MPM() {}
    
      MPM(int _n, int _s, int _t) {
        resize(_n);
        s = _s;
        t = _t;
      }
    
      void add_edge(int v, int u, long long cap) {
        edges.push_back(FlowEdge(v, u, cap));
        edges.push_back(FlowEdge(u, v, 0));
        adj[v].push_back(m);
        adj[u].push_back(m + 1);
        m += 2;
      }
    
      bool bfs() {
        while (qh < qt) {
          int v = q[qh++];
          for (int id : adj[v]) {
            if (edges[id].cap - edges[id].flow < 1) continue;
            if (level[edges[id].u] != -1) continue;
            level[edges[id].u] = level[v] + 1;
            q[qt++] = edges[id].u;
          }
        }
        return level[t] != -1;
      }
    
      long long pot(int v) { return min(pin[v], pout[v]); }
    
      void remove_node(int v) {
        for (int i : in[v]) {
          int u = edges[i].v;
          auto it = find(out[u].begin(), out[u].end(), i);
          out[u].erase(it);
          pout[u] -= edges[i].cap - edges[i].flow;
        }
        for (int i : out[v]) {
          int u = edges[i].u;
          auto it = find(in[u].begin(), in[u].end(), i);
          in[u].erase(it);
          pin[u] -= edges[i].cap - edges[i].flow;
        }
      }
    
      void push(int from, int to, long long f, bool forw) {
        qh = qt = 0;
        ex.assign(n, 0);
        ex[from] = f;
        q[qt++] = from;
        while (qh < qt) {
          int v = q[qh++];
          if (v == to) break;
          long long must = ex[v];
          auto it = forw ? out[v].begin() : in[v].begin();
          while (true) {
            int u = forw ? edges[*it].u : edges[*it].v;
            long long pushed = min(must, edges[*it].cap - edges[*it].flow);
            if (pushed == 0) break;
            if (forw) {
              pout[v] -= pushed;
              pin[u] -= pushed;
            } else {
              pin[v] -= pushed;
              pout[u] -= pushed;
            }
            if (ex[u] == 0) q[qt++] = u;
            ex[u] += pushed;
            edges[*it].flow += pushed;
            edges[(*it) ^ 1].flow -= pushed;
            must -= pushed;
            if (edges[*it].cap - edges[*it].flow == 0) {
              auto jt = it;
              ++jt;
              if (forw) {
                in[u].erase(find(in[u].begin(), in[u].end(), *it));
                out[v].erase(it);
              } else {
                out[u].erase(find(out[u].begin(), out[u].end(), *it));
                in[v].erase(it);
              }
              it = jt;
            } else
              break;
            if (!must) break;
          }
        }
      }
    
      long long flow() {
        long long ans = 0;
        while (true) {
          pin.assign(n, 0);
          pout.assign(n, 0);
          level.assign(n, -1);
          alive.assign(n, true);
          level[s] = 0;
          qh = 0;
          qt = 1;
          q[0] = s;
          if (!bfs()) break;
          for (int i = 0; i < n; i++) {
            out[i].clear();
            in[i].clear();
          }
          for (int i = 0; i < m; i++) {
            if (edges[i].cap - edges[i].flow == 0) continue;
            int v = edges[i].v, u = edges[i].u;
            if (level[v] + 1 == level[u] && (level[u] < level[t] || u == t)) {
              in[u].push_back(i);
              out[v].push_back(i);
              pin[u] += edges[i].cap - edges[i].flow;
              pout[v] += edges[i].cap - edges[i].flow;
            }
          }
          pin[s] = pout[t] = flow_inf;
          while (true) {
            int v = -1;
            for (int i = 0; i < n; i++) {
              if (!alive[i]) continue;
              if (v == -1 || pot(i) < pot(v)) v = i;
            }
            if (v == -1) break;
            if (pot(v) == 0) {
              alive[v] = false;
              remove_node(v);
              continue;
            }
            long long f = pot(v);
            ans += f;
            push(v, s, f, false);
            push(v, t, f, true);
            alive[v] = false;
            remove_node(v);
          }
        }
        return ans;
      }
    };
    ```

### ISAP

In the Dinic algorithm, we run a BFS to layer the graph after finding augmenting paths. Is there a more efficient way?

The answer is the ISAP (Improved Shortest Augmenting Path) algorithm introduced below.

#### Algorithm

Similar to the Dinic algorithm, we first use BFS to layer the nodes in the graph, but here we perform the BFS on the reverse graph starting from $t$ to $s$.

After completing the layering process, we find augmenting paths using DFS.

The augmentation process is similar to Dinic's; we only choose nodes whose layer is exactly $1$ less than the current node's layer to augment.

Unlike Dinic, we do not re-run BFS to re-layer the nodes in the graph; instead, we perform the re-layering process during the augmentation itself.

Specifically, let $d_i$ be the layer of node $i$. When we finish the augmentation process at node $i$, we traverse all outgoing edges of $i$ in the residual network, find the neighbor $j$ with the minimum layer, and then set $d_i \gets d_j + 1$. In particular, if node $i$ has no outgoing edges in the residual network, set $d_i \gets n$.

It is easy to see that when $d_s \ge n$, there are no more augmenting paths in the graph, and the algorithm can be terminated.

Similar to Dinic, ISAP also uses the **Current Arc Optimization**.

ISAP also has another optimization: we record the number of nodes at each layer $num_i$. Whenever a node's layer is updated from $x$ to $y$, we update the $num$ array. If $num_x = 0$ after the update, it means a "gap" has appeared in the graph, making it impossible to find further augmenting paths. In this case, we can terminate the algorithm immediately (in implementation, simply set $d_s$ to $n$). This optimization is called the **GAP Optimization**.

#### Implementation

??? note "Reference Code"
    ```cpp
    struct Edge {
      int from, to, cap, flow;
    
      Edge(int u, int v, int c, int f) : from(u), to(v), cap(c), flow(f) {}
    };
    
    bool operator<(const Edge& a, const Edge& b) {
      return a.from < b.from || (a.from == b.from && a.to < b.to);
    }
    
    struct ISAP {
      int n, m, s, t;
      vector<Edge> edges;
      vector<int> G[MAXN];
      bool vis[MAXN];
      int d[MAXN];
      int cur[MAXN];
      int p[MAXN];
      int num[MAXN];
    
      void AddEdge(int from, int to, int cap) {
        edges.push_back(Edge(from, to, cap, 0));
        edges.push_back(Edge(to, from, 0, 0));
        m = edges.size();
        G[from].push_back(m - 2);
        G[to].push_back(m - 1);
      }
    
      bool BFS() {
        memset(vis, 0, sizeof(vis));
        queue<int> Q;
        Q.push(t);
        vis[t] = true;
        d[t] = 0;
        while (!Q.empty()) {
          int x = Q.front();
          Q.pop();
          for (int i = 0; i < G[x].size(); i++) {
            Edge& e = edges[G[x][i] ^ 1];
            if (!vis[e.from] && e.cap > e.flow) {
              vis[e.from] = true;
              d[e.from] = d[x] + 1;
              Q.push(e.from);
            }
          }
        }
        return vis[s];
      }
    
      void init(int n) {
        this->n = n;
        for (int i = 0; i < n; i++) G[i].clear();
        edges.clear();
      }
    
      int Augment() {
        int x = t, a = INF;
        while (x != s) {
          Edge& e = edges[p[x]];
          a = min(a, e.cap - e.flow);
          x = edges[p[x]].from;
        }
        x = t;
        while (x != s) {
          edges[p[x]].flow += a;
          edges[p[x] ^ 1].flow -= a;
          x = edges[p[x]].from;
        }
        return a;
      }
    
      int Maxflow(int s, int t) {
        this->s = s;
        this->t = t;
        int flow = 0;
        BFS();
        memset(num, 0, sizeof(num));
        for (int i = 0; i < n; i++) num[d[i]]++;
        int x = s;
        memset(cur, 0, sizeof(cur));
        while (d[s] < n) {
          if (x == t) {
            flow += Augment();
            x = s;
          }
          int ok = 0;
          for (int i = cur[x]; i < G[x].size(); i++) {
            Edge& e = edges[G[x][i]];
            if (e.cap > e.flow && d[x] == d[e.to] + 1) {
              ok = 1;
              p[e.to] = G[x][i];
              cur[x] = i;
              x = e.to;
              break;
            }
          }
          if (!ok) {
            int m = n - 1;
            for (int i = 0; i < G[x].size(); i++) {
              Edge& e = edges[G[x][i]];
              if (e.cap > e.flow) m = min(m, d[e.to]);
            }
            if (--num[d[x]] == 0) break;
            num[d[x] = m + 1]++;
            cur[x] = 0;
            if (x != s) x = edges[p[x]].from;
          }
        }
        return flow;
      }
    };
    ```

## Push-Relabel Algorithm

This method ignores flow conservation during the solving process and updates information for one node at a time to solve for the maximum flow.

### General Push-Relabel Algorithm

First, we introduce the main idea of the push-relabel algorithm and a feasible brute-force implementation.

The push-relabel algorithm updates nodes one by one until no nodes need to be updated, thereby finding the maximum flow.

The flow function maintained by the algorithm does not necessarily maintain flow conservation. For a node, we allow the flow entering the node to exceed the flow leaving it. The excess part is called the **preflow** $e(u)$ of node $u$ ($u \in V - \{s, t\}$):

$$
e(u)=\sum_{(x,u)\in E}f(x,u)-\sum_{(u,y)\in E}f(u,y)
$$

If $e(u) > 0$, node $u$ is said to be **overflowing**[^note1]. Note that when we refer to overflowing nodes, we do not include $s$ and $t$.

The push-relabel algorithm maintains a height $h(u)$ for each node and stipulates that an overflowing node $u$ can only push excess flow to nodes with a height less than $u$. If $u$ has no adjacent nodes with a height less than $u$, we modify $u$'s height (relabel).

#### Height Function[^note2]

Specifically, push-relabel maintains a mapping $h: V \to \mathbf{N}$ such that:

-   $h(s) = |V|, h(t) = 0$
-   $\forall (u, v) \in E_f, h(u) \le h(v) + 1$

$h$ is called the height function of the residual network $G_f = (V_f, E_f)$.

Lemma 1: Let $h$ be a height function on $G_f$. For any two nodes $u, v \in V$, if $h(u) > h(v) + 1$, then $(u, v)$ is not an edge in $G_f$.

The algorithm only performs pushes on edges where $h(u) = h(v) + 1$.

#### Push

Applicability: Node $u$ is overflowing, and there exists a node $v$ such that $(u, v) \in E_f$, $c(u, v) - f(u, v) > 0$, and $h(u) = h(v) + 1$. Then the push operation is applicable to $(u, v)$.

We push as much excess flow as possible from $u$ to $v$. During the push, we only care about the minimum of the excess flow and $c(u, v) - f(u, v)$, and we do not care whether $v$ is overflowing.

If $(u, v)$ becomes saturated after the push, remove it from the residual network.

#### Relabel

Applicability: If node $u$ is overflowing and $\forall (u, v) \in E_f, h(u) \le h(v)$, then the relabel operation is applicable to $u$.

Update $h(u)$ to $\min_{(u, v) \in E_f} h(v) + 1$.

#### Initialization

$$
\forall (u,v)\in E,~~f(u,v)=\begin{cases}
c(u,v),&u=s\\
0,&u\neq s
\end{cases}
$$

$$
\forall u\in V,~~h(u)=\begin{cases}
|V|,&u=s\\
0,&u\neq s
\end{cases}
$$

$$
e(u)=\sum_{(x,u)\in E}f(x,u)-\sum_{(u,y)\in E}f(u,y)
$$

The above saturates all edges $(s, v) \in E$ and raises $h(s)$ such that $(s, v) \notin E_f$ (since $h(s) > h(v)$ and the edge is saturated, there is no need to keep it in the residual network). It also initializes $e(s)$ to the negative of $\sum_{(s, v) \in E} f(s, v)$.

#### Algorithm Process

We scan the entire graph repeatedly; as long as there exists a node $u$ that satisfies the conditions for a push or relabel operation, we perform the corresponding operation.

As shown in the figure, the source is $0$ and the sink is $6$, with a total of $7$ nodes. For each node, the middle number is the ID, the bottom-left is the height $h(u)$, and the bottom-right is the excess flow $e(u)$. The depth of the node's color also represents its height. Edge weights represent residual capacity $c_f(u, v)$. The figure only shows edges with positive residual capacity, where green edges satisfy the height condition $h(u) = h(v) + 1$ for pushing:

![](./images/push-relabel-initial.svg)

We briefly browse the process of the entire algorithm. Here, the author uses a brute-force algorithm, which scans for overflowing nodes and updates them if found.

![](./images/push-relabel.svg)

The final result:

![](./images/push-relabel-final.svg)

It can be seen that part of the final excess flow has returned to $s$, and except for the source and sink, no other nodes are overflowing. At this point, the flow function $f$ satisfies flow conservation and is a maximum flow; the flow value is $e(t)$.

In practice, however, the paper[^ref1] points out that processing only overflowing nodes with height less than $n$ is sufficient to obtain the correct maximum flow value. However, in this case, the preflow does not satisfy the flow conservation property when the algorithm ends, so the actual flow on each edge cannot be determined.

#### Implementation

???+ note "Core Code"
    ```cpp
    constexpr int N = 1e4 + 4, M = 1e5 + 5, INF = 0x3f3f3f3f;
    int n, m, s, t, maxflow, tot;
    int ht[N], ex[N];
    
    void init() {  // Initialization
      for (int i = h[s]; i; i = e[i].nex) {
        const int &v = e[i].t;
        ex[v] = e[i].v, ex[s] -= ex[v], e[i ^ 1].v = e[i].v, e[i].v = 0;
      }
      ht[s] = n;
    }
    
    bool push(int ed) {
      const int &u = e[ed ^ 1].t, &v = e[ed].t;
      int flow = min(ex[u], e[ed].v);
      ex[u] -= flow, ex[v] += flow, e[ed].v -= flow, e[ed ^ 1].v += flow;
      return ex[u];  // Return 1 if u still overflows
    }
    
    void relabel(int u) {
      ht[u] = INF;
      for (int i = h[u]; i; i = e[i].nex)
        if (e[i].v) ht[u] = min(ht[u], ht[e[i].t]);
      ++ht[u];
    }
    ```

### HLPP Algorithm

The Highest Label Preflow Push (HLPP) algorithm is a variant of the generic preflow-push algorithm that always selects the overflowing node with the highest height. Its time complexity is $O(n^2\sqrt{m})$.

#### Algorithm Process

Specifically, the HLPP algorithm proceeds as follows:

1.  Initialization (based on the preflow-push algorithm);
2.  Select the overflowing node $u$ with the maximum height, and perform push operations on all edges from $u$ that can be pushed;
3.  If $u$ is still overflowing, relabel it and return to step 2;
4.  If there are no overflowing nodes, the algorithm terminates.

A paper[^ref2] testing the practical performance of maximum flow algorithms indicates that a significant portion of the time in preflow-based algorithms is spent on the relabeling step. Below are two optimizations from paper[^ref3] that can significantly reduce the number of relabeling operations.

#### BFS Optimization

The upper bound of HLPP is $O(n^2\sqrt{m})$, but it is often tight in practice. We can optimize the initialization of heights. Specifically, we initialize $h(u)$ as the shortest distance from $u$ to $t$; in particular, $h(s)=n$.

During the BFS, we also check the connectivity of the graph to rule out cases with no solution.

#### GAP Optimization

The condition for a push in HLPP is $h(u)=h(v)+1$. If at any point in the algorithm there exists some $k$ such that the number of nodes with $h(u)=k$ is $0$, then any node with $h(u)>k$ can never push excess flow to $t$. Therefore, the flow can only be pushed back to $s$. In this case, we immediately set their heights to at least $n+1$ to push them back to $s$ as quickly as possible, thereby reducing relabeling operations.

The implementation below follows the method in paper[^ref2], using $N*2-1$ buckets `B`, where `B[i]` records all overflowing nodes with current height $i$. It incorporates the two optimizations mentioned above and only processes overflowing nodes with heights less than $n$.

It is worth noting that the buckets used in paper[^ref2] are linked-list-based stacks, while the default container for `std::stack` in STL is `deque`. Simple tests show that `vector`, `deque`, and `list` perform similarly in practice for this problem.

#### Implementation

??? note "Luogu P4722 [Template] Maximum Flow (Enhanced Version) / Preflow Push"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    #include <stack>
    using namespace std;
    constexpr int N = 1200, M = 120000, INF = 0x3f3f3f3f;
    int n, m, s, t;
    
    struct qxx {
      int nex, t;
      long long v;
    };
    
    qxx e[M * 2 + 1];
    int h[N + 1], cnt = 1;
    
    void add_path(int f, int t, long long v) {
      e[++cnt] = qxx{h[f], t, v}, h[f] = cnt;
    }
    
    void add_flow(int f, int t, long long v) {
      add_path(f, t, v);
      add_path(t, f, 0);
    }
    
    int ht[N + 1];        // Height;
    long long ex[N + 1];  // Excess flow;
    int gap[N];           // Gap optimization. gap[i] stores count of nodes with height i
    stack<int> B[N];      // Bucket B[i] stores all nodes v with ht[v] == i
    int level = 0;        // Maximum height of overflowing nodes
    
    int push(int u) {      // Push excess flow through available edges as much as possible
      bool init = u == s;  // Whether currently initializing
      for (int i = h[u]; i; i = e[i].nex) {
        const int &v = e[i].t;
        const long long &w = e[i].v;
        // Ignore height difference of 1 during initialization
        if (!w || (init == false && ht[u] != ht[v] + 1) || ht[v] == INF) continue;
        long long k = init ? w : min(w, ex[u]);
        // Take min of residual capacity and excess flow; source excess can be negative during init
        if (v != s && v != t && !ex[v]) B[ht[v]].push(v), level = max(level, ht[v]);
        ex[u] -= k, ex[v] += k, e[i].v -= k, e[i ^ 1].v += k;  // push
        if (!ex[u]) return 0;  // Return if push is complete
      }
      return 1;
    }
    
    void relabel(int u) {  // Relabel (height)
      ht[u] = INF;
      for (int i = h[u]; i; i = e[i].nex)
        if (e[i].v) ht[u] = min(ht[u], ht[e[i].t]);
      if (++ht[u] < n) {  // Only process nodes with height less than n
        B[ht[u]].push(u);
        level = max(level, ht[u]);
        ++gap[ht[u]];  // New height, update gap
      }
    }
    
    bool bfs_init() {
      memset(ht, 0x3f, sizeof(ht));
      queue<int> q;
      q.push(t), ht[t] = 0;
      while (q.size()) {  // Reverse BFS, enqueue unvisited nodes
        int u = q.front();
        q.pop();
        for (int i = h[u]; i; i = e[i].nex) {
          const int &v = e[i].t;
          if (e[i ^ 1].v && ht[v] > ht[u] + 1) ht[v] = ht[u] + 1, q.push(v);
        }
      }
      return ht[s] != INF;  // Return 0 if graph is disconnected
    }
    
    // Select a node with max height; return 0 if no overflowing nodes left
    int select() {
      while (level > -1 && B[level].size() == 0) level--;
      return level == -1 ? 0 : B[level].top();
    }
    
    long long hlpp() {            // Return max flow
      if (!bfs_init()) return 0;  // Graph disconnected
      memset(gap, 0, sizeof(gap));
      for (int i = 1; i <= n; i++)
        if (ht[i] != INF) gap[ht[i]]++;  // Initialize gap
      ht[s] = n;
      push(s);  // Initialize preflow
      int u;
      while ((u = select())) {
        B[level].pop();
        if (push(u)) {  // Still overflowing
          if (!--gap[ht[u]])
            for (int i = 1; i <= n; i++)
              if (i != s && ht[i] > ht[u] && ht[i] < n + 1)
                ht[i] = n + 1;  // Nodes relabeled to n+1 are no longer overflowing
          relabel(u);
        }
      }
      return ex[t];
    }
    
    int main() {
      scanf("%d%d%d%d", &n, &m, &s, &t);
      for (int i = 1, u, v, w; i <= m; i++) {
        scanf("%d%d%d", &u, &v, &w);
        add_flow(u, v, w);
      }
      printf("%lld", hlpp());
      return 0;
    }
    ```

Get a feel for the execution process:

![](./images/hlpp.svg)

In the transition from pic13 to pic14, `Relabel(4)` is executed, and the GAP optimization is applied.

## References and Notes

[^ref_ek]: <http://pisces.ck.tp.edu.tw/~peng/index.php?action=showfile&file=f6cdf7ef750d7dc79c7d599b942acbaaee86a2e3e>

[^ref_dinic]: <https://people.orie.cornell.edu/dpw/orie633/LectureNotes/lecture9.pdf>

[^ref1]: Cherkassky B V, Goldberg A V. On implementing push-relabel method for the maximum flow problem\[C]//International Conference on Integer Programming and Combinatorial Optimization. Springer, Berlin, Heidelberg, 1995: 157-171.

[^ref2]: Ahuja R K, Kodialam M, Mishra A K, et al. Computational investigations of maximum flow algorithms\[J]. European Journal of Operational Research, 1997, 97(3): 509-542.

[^ref3]: Derigs U, Meier W. Implementing Goldberg's max-flow-algorithm—A computational investigation\[J]. Zeitschrift für Operations Research, 1989, 33(6): 383-403.

[^note1]: In English literature, this is usually referred to as "active".

[^note2]: In English literature, a node's height is usually called a "distance label". The term "height" used here originates from the corresponding chapters in *Introduction to Algorithms*. You can find the justification for this in the footnote on page 432 of *Introduction to Algorithms* (3rd Edition, Mechanical Industry Press).
