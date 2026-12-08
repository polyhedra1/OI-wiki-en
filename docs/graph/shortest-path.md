author: du33169, lingkerio, Taoran-01

## Definition

(Do you remember these definitions? Please make sure you understand the basics in [Graph Theory Concepts](./concept.md) before reading the following content.)

-   Path
-   Shortest path
-   Shortest paths in directed graphs, shortest paths in undirected graphs
-   Single-source shortest path, all-pairs shortest paths

## Notation

For convenience, the meanings of some notations that will be used below are given here.

-   $n$ is the number of vertices in the graph, and $m$ is the number of edges in the graph;
-   $s$ is the source vertex of the shortest path;
-   $D(u)$ is the **actual** shortest path length from vertex $s$ to vertex $u$;
-   $dis(u)$ is the **estimated** shortest path length from vertex $s$ to vertex $u$. At any time, $dis(u) \geq D(u)$ holds. In particular, when the shortest path algorithm terminates, we should have $dis(u)=D(u)$;
-   $w(u,v)$ is the weight of the edge $(u,v)$.

## Properties

For a graph with positive edge weights, the shortest path between any two vertices will not pass through duplicate vertices.

For a graph with positive edge weights, the shortest path between any two vertices will not pass through duplicate edges.

For a graph with positive edge weights, the number of vertices in any shortest path between any two vertices will not exceed $n$, and the number of edges will not exceed $n-1$.

## Floyd's Algorithm

It is used to find the shortest paths between all pairs of vertices.

It has a relatively high time complexity, but a small constant factor, and is easy to implement (only three `for` loops).

It is applicable to any graph, whether directed or undirected, with positive or negative edge weights, provided that the shortest paths exist (i.e., no negative cycles).

### Implementation

We define an array `f[k][x][y]` representing the shortest path length from vertex $x$ to vertex $y$ allowing only vertices $1$ through $k$ as intermediate vertices (that is, paths within the subgraph $V'={1, 2, \ldots, k}$; note that $x$ and $y$ do not necessarily belong to this subgraph).

Clearly, `f[n][x][y]` is the shortest path length from vertex $x$ to vertex $y$ (since $V'={1, 2, \ldots, n}$ is $V$ itself, and the shortest path it represents is the required path).

Next, let's consider how to compute the values in the `f` array.

`f[0][x][y]` is the edge weight between $x$ and $y$, or $0$, or $+\infty$ (When should `f[0][x][y]` be $+\infty$? When there is a direct edge between $x$ and $y$, its value is their edge weight; when $x = y$, it is $0$ because the distance to itself is zero; when there is no direct edge between $x$ and $y$, it is $+\infty$).

`f[k][x][y] = min(f[k-1][x][y], f[k-1][x][k]+f[k-1][k][y])` (`f[k-1][x][y]` is the shortest path not passing through vertex $k$, while `f[k-1][x][k]+f[k-1][k][y]` is the shortest path passing through vertex $k$).

The above two lines are obviously correct, so this approach requires $O(N^3)$ space. We need to increase the problem scale sequentially ($k$ from $1$ to $n$) and determine the shortest path between any two points under the current problem scale.

=== "C++"
    ```cpp
    for (k = 1; k <= n; k++) {
      for (x = 1; x <= n; x++) {
        for (y = 1; y <= n; y++) {
          f[k][x][y] = min(f[k - 1][x][y], f[k - 1][x][k] + f[k - 1][k][y]);
        }
      }
    }
    ```

=== "Python"
    ```python
    for k in range(1, n + 1):
        for x in range(1, n + 1):
            for y in range(1, n + 1):
                f[k][x][y] = min(f[k - 1][x][y], f[k - 1][x][k] + f[k - 1][k][y])
    ```

Since the first dimension has no impact on the result, we can find that the first dimension of the array can be omitted, and we can directly change it to `f[x][y] = min(f[x][y], f[x][k]+f[k][y])`.

???+ note "Proof that the first dimension has no impact on the result"
    For a given `k`, when updating `f[k][x][y]`, the elements involved always come from the $k$-th row and $k$-th column of the `f[k-1]` array. Then we can find that for a given `k`, when updating `f[k][k][y]` or `f[k][x][k]`, no numerical updates will ever occur, because according to the formula `f[k][k][y] = min(f[k-1][k][y], f[k-1][k][k]+f[k-1][k][y])`, where `f[k-1][k][k]` is 0, this value is always `f[k-1][k][y]`. The proof for `f[k][x][k]` is similar.
    
    Therefore, if the first dimension is omitted, under a given `k`, the elements used in the update of each element have not been updated in this iteration, so omitting the first dimension does not affect the result.

=== "C++"
    ```cpp
    for (k = 1; k <= n; k++) {
      for (x = 1; x <= n; x++) {
        for (y = 1; y <= n; y++) {
          f[x][y] = min(f[x][y], f[x][k] + f[k][y]);
        }
      }
    }
    ```

=== "Python"
    ```python
    for k in range(1, n + 1):
        for x in range(1, n + 1):
            for y in range(1, n + 1):
                f[x][y] = min(f[x][y], f[x][k] + f[k][y])
    ```

In summary, the time complexity is $O(N^3)$, and the space complexity is $O(N^2)$.

### Applications

???+ question "Given a undirected graph with positive weights, find a cycle with the minimum sum of weights."
    First of all, this must be a simple cycle.
    
    Think about how this cycle is formed.
    
    Consider the vertex $u$ with the largest index on the cycle.
    
    `f[u-1][x][y]` together with $(u,x)$ and $(u,y)$ form the cycle.
    
    By enumerating $u$ during the Floyd's algorithm process, we can calculate the minimum of this sum.
    
    The time complexity is $O(n^3)$.
    
    For more details, see the [Minimum Cycle](./min-cycle.md) section.

???+ question "Given whether there is a directed edge between any two points in a directed graph, determine whether any two points are connected."
    This problem is equivalent to finding the **transitive closure of a graph**.
    
    We only need to follow the Floyd's process, adding vertices one by one to make determinations.
    
    The only difference is that the edge weights become $1/0$, and $\min$ is replaced by the **OR** operation.
    
    Going a step further and optimizing with `bitset`, the complexity can be reduced to $O(\frac{n^3}{w})$.
    
    ```cpp
    // std::bitset<SIZE> f[SIZE];
    for (k = 1; k <= n; k++)
      for (i = 1; i <= n; i++)
        if (f[i][k]) f[i] = f[i] | f[k];
    ```

## Bellman-Ford Algorithm

The Bellman-Ford algorithm is a shortest path algorithm based on the relaxation operation. It can find shortest paths in graphs with negative edge weights and can determine whether shortest paths exist.

In the domestic OI community, you may have heard of "SPFA", which is an implementation of the Bellman-Ford algorithm.

### Algorithm

First, let's introduce the relaxation operation used by the Bellman-Ford algorithm (Dijkstra's algorithm also uses relaxation operations).

For an edge $(u,v)$, the relaxation operation corresponds to the following formula: $dis(v) = \min(dis(v), dis(u) + w(u, v))$.

The meaning of this is clear: we try to use the path $S \to u \to v$ (where the path $S \to u$ takes the shortest path) to update the shortest path length of vertex $v$. If this path is better, we update it.

What the Bellman-Ford algorithm does is to continuously try to relax every edge in the graph. Each round of the loop tries to relax all edges in the graph once, and the algorithm stops when no successful relaxation operations occur in a single loop.

Each loop takes $O(m)$ time, so how many loops can there be at most?

When the shortest path exists, since a single relaxation operation increases the number of edges in the shortest path by at least $1$, and the maximum number of edges in a shortest path is $n-1$, the entire algorithm executes at most $n-1$ rounds of relaxation operations. Therefore, the total time complexity is $O(nm)$.

However, there is another case: if starting from vertex $s$, reaching a negative cycle, the relaxation operations will continue indefinitely. Note that the previous argument already showed that for graphs where shortest paths exist, relaxation operations are executed at most $n-1$ rounds. Therefore, if there are still edges that can be relaxed during the $n$-th round of loops, it indicates that starting from vertex $s$, a negative cycle can be reached.

???+ warning "Common misconceptions in negative cycle detection"
    It should be noted that when running the Bellman-Ford algorithm with $s$ as the source vertex, if no negative cycle is detected, it only means that a negative cycle cannot be reached starting from vertex $s$, and does not mean that there are no negative cycles in the graph.
    
    Therefore, if it is necessary to determine whether there is a negative cycle in the entire graph, the most rigorous approach is to create a supersource vertex, add an edge with a weight of $0$ from the supersource vertex to each node in the graph, and then run the Bellman-Ford algorithm starting from the supersource vertex.

### Implementation

??? note "Reference Implementation"
    === "C++"
        ```cpp
        struct Edge {
          int u, v, w;
        };
        
        vector<Edge> edge;
        
        int dis[MAXN], u, v, w;
        constexpr int INF = 0x3f3f3f3f;
        
        bool bellmanford(int n, int s) {
          memset(dis, 0x3f, (n + 1) * sizeof(int));
          dis[s] = 0;
          bool flag = false;  // Check if relaxation occurs during a round of iteration
          for (int i = 1; i <= n; i++) {
            flag = false;
            for (int j = 0; j < edge.size(); j++) {
              u = edge[j].u, v = edge[j].v, w = edge[j].w;
              if (dis[u] == INF) continue;
              // Infinity plus or minus a constant remains infinity
              // Therefore, edges originating from vertices with shortest path length INF cannot be relaxed
              if (dis[v] > dis[u] + w) {
                dis[v] = dis[u] + w;
                flag = true;
              }
            }
            // Stop the algorithm when there are no relaxable edges
            if (!flag) {
              break;
            }
          }
          // If relaxation still occurs in the n-th round, it means vertex s can reach a negative cycle
          return flag;
        }
        ```
    
    === "Python"
        ```python
        class Edge:
            def __init__(self, u=0, v=0, w=0):
                self.u = u
                self.v = v
                self.w = w
        
        
        INF = 0x3F3F3F3F
        edge = []
        
        
        def bellmanford(n, s):
            dis = [INF] * (n + 1)
            dis[s] = 0
            for i in range(1, n + 1):
                flag = False
                for e in edge:
                    u, v, w = e.u, e.v, e.w
                    if dis[u] == INF:
                        continue
                    # Infinity plus or minus a constant remains infinity
                    # Therefore, edges originating from vertices with shortest path length INF cannot be relaxed
                    if dis[v] > dis[u] + w:
                        dis[v] = dis[u] + w
                        flag = True
                # Stop the algorithm when there are no relaxable edges
                if not flag:
                    break
            # If relaxation still occurs in the n-th round, it means vertex s can reach a negative cycle
            return flag
        ```

### Queue Optimization: SPFA

That is, Shortest Path Faster Algorithm.

Most of the time, we do not need so many useless relaxation operations.

Clearly, only the edges connected to vertices that were relaxed in the previous step have the potential to trigger relaxation operations in the next step.

Therefore, we use a queue to maintain "which vertices might trigger relaxation operations", so that we only visit the necessary edges.

SPFA can also be used to determine whether vertex $s$ can reach a negative cycle. We just need to record how many edges the shortest path has passed through. When it passes through at least $n$ edges, it indicates that vertex $s$ can reach a negative cycle.

??? note "Implementation"
    === "C++"
        ```cpp
        struct edge {
          int v, w;
        };
        
        vector<edge> e[MAXN];
        int dis[MAXN], cnt[MAXN], vis[MAXN];
        queue<int> q;
        
        bool spfa(int n, int s) {
          memset(dis, 0x3f, (n + 1) * sizeof(int));
          dis[s] = 0, vis[s] = 1;
          q.push(s);
          while (!q.empty()) {
            int u = q.front();
            q.pop(), vis[u] = 0;
            for (auto ed : e[u]) {
              int v = ed.v, w = ed.w;
              if (dis[v] > dis[u] + w) {
                dis[v] = dis[u] + w;
                cnt[v] = cnt[u] + 1;  // Record the number of edges traversed by the shortest path
                if (cnt[v] >= n) return false;
                // Without passing through a negative cycle, the shortest path traverses at most n - 1 edges
                // Therefore, if more than n edges are traversed, it definitely indicates a negative cycle
                if (!vis[v]) q.push(v), vis[v] = 1;
              }
            }
          }
          return true;
        }
        ```
    
    === "Python"
        ```python
        from collections import deque
        
        
        class Edge:
            def __init__(self, v=0, w=0):
                self.v = v
                self.w = w
        
        
        e = [[] for i in range(MAXN)]
        INF = 0x3F3F3F3F
        
        
        def spfa(n, s):
            dis = [INF] * (n + 1)
            cnt = [0] * (n + 1)
            vis = [False] * (n + 1)
            q = deque()
        
            dis[s] = 0
            vis[s] = True
            q.append(s)
            while q:
                u = q.popleft()
                vis[u] = False
                for ed in e[u]:
                    v, w = ed.v, ed.w
                    if dis[v] > dis[u] + w:
                        dis[v] = dis[u] + w
                        cnt[v] = cnt[u] + 1  # Record the number of edges traversed by the shortest path
                        if cnt[v] >= n:
                            return False
                        # Without passing through a negative cycle, the shortest path traverses at most n - 1 edges
                        # Therefore, if more than n edges are traversed, it definitely indicates a negative cycle
                        if not vis[v]:
                            q.append(v)
                            vis[v] = True
            return True
        ```

Although SPFA runs very fast in most cases, its worst-case time complexity is $O(nm)$, and it is not difficult to construct counterexamples to hack it to this complexity. Therefore, it should be used with caution in exams (Dijkstra's algorithm is preferred when there are no negative edge weights; when there are negative edge weights and the graph has no special properties, if SPFA is part of the standard solution, the problem should not provide data ranges that Bellman-Ford cannot pass).

???+ note "Other Optimizations of Bellman-Ford"
    In addition to queue optimization (SPFA), Bellman-Ford has other forms of optimizations. These optimizations have obvious effects on certain graphs, but on some special graphs, the worst-case complexity can reach exponential levels.
    
    -   Heap Optimization: Replace the queue with a heap. The difference from Dijkstra is that a node is allowed to enter the queue multiple times. In graphs with negative edge weights, it can be hacked to exponential time complexity.
    -   Stack Optimization: Replace the queue with a stack (turning the original BFS process into DFS). It may have higher efficiency when searching for negative cycles, but the worst-case time complexity remains exponential.
    -   LLL Optimization: Replace the ordinary queue with a double-ended queue. Compare the distance of the newly enqueued node with the average distance of the nodes in the queue. If it is larger, insert it at the tail of the queue; otherwise, insert it at the head.
    -   SLF Optimization: Replace the ordinary queue with a double-ended queue. Compare the distance of the newly enqueued node with the front of the queue. If it is larger, insert it at the tail of the queue; otherwise, insert it at the head.
    -   D'Esopo-Pape Algorithm: Replace the ordinary queue with a double-ended queue. If a node has not been enqueued before, insert it at the tail of the queue; otherwise, insert it at the head.
    -   
    For more optimizations and Hack methods targeting these optimizations, you can refer to [fstqwq's answer on Zhihu](https://www.zhihu.com/question/292283275/answer/484871888) (in Chinese).

## Dijkstra's Algorithm

Dijkstra's algorithm (/ˈdɪkstrə/ or /ˈdɛɪkstrə/) was discovered by Dutch computer scientist E. W. Dijkstra in 1956 and published publicly in 1959. It is an algorithm used to solve the single-source shortest path problem on **non-negative weight graphs**.

### Algorithm

The vertices are divided into two sets: the set of vertices with determined shortest path lengths (denoted as the set $S$) and the set of vertices with undetermined shortest path lengths (denoted as the set $T$). Initially, all vertices belong to the set $T$.

Initialize $dis(s) = 0$, and $dis$ for all other vertices to $+\infty$.

Then repeat the following operations:

1.  From the set $T$, select the vertex with the minimum shortest path length and move it to the set $S$.
2.  Perform relaxation operations on all outgoing edges of the vertices that were just added to the set $S$.

Repeat until the set $T$ is empty, at which point the algorithm terminates.

### Time Complexity

The naive implementation approach is to directly search $T$ by brute force for the vertex with the minimum shortest path length after each operation 2 completes. The total time complexity for operation 2 is $O(m)$, the total time complexity for operation 1 is $O(n^2)$, and the overall time complexity of the process is $O(n^2 + m) = O(n^2)$.

A heap can be used to optimize this process: every time an edge $(u, v)$ is successfully relaxed, $v$ is inserted into the heap (if $v$ is already in the heap, `Decrease-key` is performed directly), and operation 1 simply takes the top element of the heap. There are a total of $O(m)$ `Decrease-key` operations and $O(n)$ `pop` operations. Choosing different heaps can yield different complexities; refer to the [Heap](../ds/heap.md) page. The optimal complexity achievable with heap optimization is $O(n \log n + m)$, which can be achieved using structures such as Fibonacci heaps.

In particular, a priority queue can be used for maintenance. In this case, the `Decrease-key` operation cannot be performed, but it can be handled by re-inserting the vertex into the queue upon each relaxation, and checking whether the vertex has already been relaxed when popped (skipping it if it has). The complexity is $O(m \log n)$, and its advantage is a simpler implementation.

The heap here can also be implemented using a segment tree, with a complexity of $O(m \log n)$. With some special non-recursive segment tree implementations, this approach has a smaller constant factor than a heap. Furthermore, segment trees support more operations, which are required to maintain certain special graph problems.

In sparse graphs, $m = O(n)$, making heap-optimized Dijkstra's algorithm significantly more efficient. In dense graphs, $m = O(n^2)$, making the naive implementation more favorable.

### Correctness Proof

Below, we use mathematical induction to prove the correctness of Dijkstra's algorithm under the premise that **all edge weights are non-negative** [^1].

Simply put, what we need to prove is that when executing operation 1, the shortest paths of the extracted vertex $u$ are already determined, meaning $D(u) = dis(u)$ holds.

Initially, $S = \varnothing$, and the assumption holds.

Next, we use proof by contradiction.

Let vertex $u$ be the first vertex in the algorithm whose condition $D(u) = dis(u)$ fails when it is added to the set $S$. Since vertex $s$ must satisfy $D(u) = dis(u) = 0$ and it is necessarily the first vertex added to the set $S$, before adding $u$ to $S$, we have $S \neq \varnothing$. If there is no path from $s$ to $u$, then $D(u) = dis(u) = +\infty$, which contradicts the assumption.

Thus, there must exist a path $s \to x \to y \to u$, where $y$ is the first vertex on the path from $s$ to $u$ that belongs to the set $T$, and $x$ is the predecessor of $y$ (clearly $x \in S$). Note that it is possible that $s = x$ or $y = u$, meaning $s \to x$ or $y \to u$ could be empty paths.

Since the vertices added before vertex $u$ all satisfy $D(u) = dis(u)$, when vertex $x$ is added to the set $S$, we have $D(x) = dis(x)$. At this point, the edge $(x, y)$ will be relaxed, from which it can be proved that when $u$ is added to $S$, $D(y) = dis(y)$ must hold.

Now we prove that $D(u) = dis(u)$ holds. In the path $s \to x \to y \to u$, since all edge weights in the graph are non-negative, we have $D(y) \leq D(u)$. Consequently, $dis(y) = D(y) \leq D(u) \leq dis(u)$. However, because vertex $u$ is extracted from the set $T$ during operation 1 while vertex $y$ has not yet been extracted from the set $T$, we have $dis(u) \leq dis(y)$ at that moment. This leads to $dis(y) = D(y) = D(u) = dis(u)$, which contradicts the assumption that $D(u) \neq dis(u)$. Therefore, the assumption does not hold.

Thus, we have proved that the shortest paths of the vertices extracted by operation 1 each time are already determined. The proposition is proved.

Notice that the key inequality $D(y) \leq D(u)$ in the proof process is derived under the condition that all edge weights on the graph are non-negative. When negative weight edges exist in the graph, this inequality no longer holds, and the correctness of Dijkstra's algorithm cannot be guaranteed, potentially yielding incorrect results.

### Implementation

Here we provide the implementations for both the $O(n^2)$ naive approach and the $O(m \log m)$ priority queue approach.

???+ note "Naive Implementation"
    === "C++"
        ```cpp
        struct edge {
          int v, w;
        };
        
        vector<edge> e[MAXN];
        int dis[MAXN], vis[MAXN];
        
        void dijkstra(int n, int s) {
          memset(dis, 0x3f, (n + 1) * sizeof(int));
          dis[s] = 0;
          for (int i = 1; i <= n; i++) {
            int u = 0, mind = 0x3f3f3f3f;
            for (int j = 1; j <= n; j++)
              if (!vis[j] && dis[j] < mind) u = j, mind = dis[j];
            vis[u] = true;
            for (auto ed : e[u]) {
              int v = ed.v, w = ed.w;
              if (dis[v] > dis[u] + w) dis[v] = dis[u] + w;
            }
          }
        }
        ```
    
    === "Python"
        ```python
        class Edge:
            def __init__(self, v=0, w=0):
                self.v = v
                self.w = w
        
        
        e = [[] for i in range(MAXN)]
        INF = 0x3F3F3F3F
        
        
        def dijkstra(n, s):
            dis = [INF] * (n + 1)
            vis = [0] * (n + 1)
        
            dis[s] = 0
            for i in range(1, n + 1):
                u = 0
                mind = INF
                for j in range(1, n + 1):
                    if not vis[j] and dis[j] < mind:
                        u = j
                        mind = dis[j]
                vis[u] = True
                for ed in e[u]:
                    v, w = ed.v, ed.w
                    if dis[v] > dis[u] + w:
                        dis[v] = dis[u] + w
        ```

???+ note "Priority Queue Implementation"
    === "C++"
        ```cpp
        struct edge {
          int v, w;
        };
        
        struct node {
          int dis, u;
        
          bool operator>(const node& a) const { return dis > a.dis; }
        };
        
        vector<edge> e[MAXN];
        int dis[MAXN], vis[MAXN];
        priority_queue<node, vector<node>, greater<node>> q;
        
        void dijkstra(int n, int s) {
          memset(dis, 0x3f, (n + 1) * sizeof(int));
          memset(vis, 0, (n + 1) * sizeof(int));
          dis[s] = 0;
          q.push({0, s});
          while (!q.empty()) {
            int u = q.top().u;
            q.pop();
            if (vis[u]) continue;
            vis[u] = 1;
            for (auto ed : e[u]) {
              int v = ed.v, w = ed.w;
              if (dis[v] > dis[u] + w) {
                dis[v] = dis[u] + w;
                q.push({dis[v], v});
              }
            }
          }
        }
        ```
    
    === "Python"
        ```python
        import heapq
        from collections import defaultdict
        
        
        def dijkstra(e, s):
            """
            Input:
            e: adjacency list
            s: source vertex
            Returns:
            dis: shortest path distance from s to each vertex
            """
            dis = defaultdict(lambda: float("inf"))
            dis[s] = 0
            q = [(0, s)]
            vis = set()
            while q:
                _, u = heapq.heappop(q)
                if u in vis:
                    continue
                vis.add(u)
                for v, w in e[u]:
                    if dis[v] > dis[u] + w:
                        dis[v] = dis[u] + w
                        heapq.heappush(q, (dis[v], v))
            return dis
        ```

## Johnson's All-Pairs Shortest Paths Algorithm

Like Floyd's algorithm, Johnson's algorithm can find the shortest paths between any pair of vertices in a graph without negative cycles. The algorithm was proposed by Donald B. Johnson in 1977.

The shortest path between any two vertices can be solved by iterating over each starting vertex and running Bellman–Ford's algorithm $n$ times, with a time complexity of $O(n^2m)$, or directly using Floyd's algorithm with a time complexity of $O(n^3)$.

Notice that the time complexity of the heap-optimized Dijkstra's algorithm for single-source shortest paths is better than that of Bellman–Ford. If we iterate over each starting vertex and run Dijkstra's algorithm $n$ times, we can solve this problem in $O(nm \log m)$ time complexity (depending on the implementation of Dijkstra's algorithm). This is more efficient than running Bellman–Ford $n$ times, and also more efficient than Floyd's algorithm on sparse graphs.

However, Dijkstra's algorithm cannot correctly solve shortest paths with negative weight edges, so the edges of the original graph must be preprocessed to ensure that all edge weights are non-negative.

An intuitive method is to add a positive number $x$ to the weights of all edges simultaneously so that all edge weights become non-negative. If the shortest path from the source to the destination in the new graph passes through $k$ edges, subtracting $kx$ from the shortest path length yields the actual shortest path.

However, this method is incorrect. Consider the graph below:

![](./images/shortest-path1.svg)

The shortest path from $1 \to 2$ is $1 \to 5 \to 3 \to 2$, with a length of $-2$.

What if we add $5$ to the weight of every edge?

![](./images/shortest-path2.svg)

The shortest path from $1 \to 2$ in the new graph is $1 \to 4 \to 2$, which is no longer the actual shortest path.

Johnson's algorithm uses a different method to re-label the edge weights of each edge.

We create a virtual node (let's number it $0$ here). We add an edge with a weight of $0$ from this node to all other nodes.

Next, we use Bellman–Ford's algorithm to find the shortest path from node $0$ to all other nodes, denoted as $h_i$.

If there exists an edge from node $u$ to node $v$ with an edge weight of $w$, we reassign the weight of this edge as $w + h_u - h_v$.

Then, running Dijkstra's algorithm $n$ rounds using each node as the starting point allows us to find the shortest path between any pair of nodes.

The initial Bellman–Ford algorithm is not the time bottleneck. If Dijkstra's algorithm is implemented using a `priority_queue`, the time complexity of the algorithm is $O(nm \log m)$.

### Correctness Proof

Why is this method of re-labeling edge weights correct?

Before discussing this question, let us discuss a physical concept—potential energy.

Potential energies, such as gravitational potential energy and electric potential energy, share a characteristic: the change in potential energy depends only on the relative positions of the starting point and the ending point, and is independent of the path taken from the start to the end.

Another characteristic of potential energy is that its absolute value often depends on the choice of the zero-potential reference point, but regardless of where the zero-potential point is set, the difference in potential energy between two points remains constant.

Now, back to the main topic.

On the re-labeled graph, the length expression of a path from point $s$ to point $t$, $s \to p_1 \to p_2 \to \dots \to p_k \to t$, is as follows:

$$(w(s,p_1)+h_s-h_{p_1})+(w(p_1,p_2)+h_{p_1}-h_{p_2})+ \dots +(w(p_k,t)+h_{p_k}-h_t)$$

Simplifying this gives:

$$w(s,p_1)+w(p_1,p_2)+ \dots +w(p_k,t)+h_s-h_t$$

Regardless of which path we take from $s$ to $t$, the value of $h_s - h_t$ remains unchanged, which perfectly matches the property of potential energy!

For convenience, we will refer to $h_i$ as the potential energy of point $i$ in the following discussion.

The length expression of the shortest path from $s$ to $t$ in the new graph above consists of two parts: the preceding sum of edge weights is the shortest path from $s$ to $t$ in the original graph, and the following part is the difference in potential energy between the two points. Since the potential energy difference between two points is a constant, the shortest path from $s$ to $t$ in the original graph corresponds directly to the shortest path from $s$ to $t$ in the new graph.

The above proves that after re-labeling the edge weights, the shortest paths on the new graph are still the shortest paths on the original graph. We also need to prove that all edge weights in the new graph are non-negative to ensure the correctness of Dijkstra's algorithm.

According to the triangle inequality, any edge $(u, v)$ on the graph satisfies: $h_v \leq h_u + w(u, v)$. The re-labeled weight of this edge is $w'(u, v) = w(u, v) + h_u - h_v \geq 0$. Thus, we have proved that the edge weights on the new graph are all non-negative.

In this way, we have proved the correctness of Johnson's algorithm.

## Comparison of Different Methods

| Shortest Path Algorithm | Floyd | Bellman–Ford | Dijkstra | Johnson |
| ----------------------- | ------------------------ | -------------------- | -------------------- | ------------------------ |
| Shortest Path Type | All-Pairs Shortest Paths | Single-Source | Single-Source | All-Pairs Shortest Paths |
| Applicable To | Arbitrary Graphs | Arbitrary Graphs | Non-negative Weight Graphs | Arbitrary Graphs |
| Can Detect Negative Cycles? | Yes | Yes | No | Yes |
| Time Complexity | $O(N^3)$ | $O(NM)$ | $O(M\log M)$ | $O(NM\log M)$ |

Note: The Dijkstra algorithm in the table above uses a `priority_queue` implementation when calculating the complexity.

## Outputting the Path

Maintain a `pre` array to record the source of transition when updating distances, and recursively output the path before the algorithm terminates.

For instance, Floyd records `pre[i][j] = k;`, while Bellman–Ford and Dijkstra typically record `pre[v] = u`.

## Some Special Cases

-   Shortest path on graphs where edge weights are only $0$ and $1$: [0-1 BFS](./bfs.md#deque-bfs);
-   Shortest path problems allowing at most $k$ operations such as modifying path costs: [Layered Graph Shortest Path](./node.md#shortest-path-in-layered-graphs).

## References and Notes

[^1]: *Introduction to Algorithms (3rd Chinese Edition)*, Mechanical Industry Press, 2013, pp. 384 - 385.
