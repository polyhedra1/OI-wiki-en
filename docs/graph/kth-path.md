Prerequisites: [Dijkstra's Algorithm](./shortest-path.md#dijkstras-algorithm), [A* Algorithm](../search/astar.md), [Persistent Mergeable Heap](../ds/persistent-heap.md)

## Problem Description

Given a directed graph with $n$ nodes and $m$ edges, find the length of the $k$-th shortest path from $s$ to $t$.

???+ info "「Path」"
    The term "path" used here allows visiting the same edge or node multiple times, so the strict terminology should be "[walk](./concept.md#path)" rather than "path". The problem discussed here is strictly the **$k$-th shortest walk** problem. However, we follow the convention of using the term "path", while referring to paths that do not self-intersect as "simple paths".

## A* Algorithm

The A* algorithm is a search algorithm. It assigns an evaluation function $f(x) = g(x) + h(x)$ to each current state $x$, where $g(x)$ is the actual cost from the initial state to the current state, and $h(x)$ is the estimated cost of the best path from the current state to the target state. During the search, we always extract the state $x$ with the optimal $f(x)$ and expand all its successor states. A **priority queue** can be used to maintain these values.

To solve the $k$-th shortest path problem, let $h(x)$ be the length of the shortest path from the current node to the target node $t$. This value can be precomputed for every node by running a single-source shortest path algorithm on the reversed graph starting from $t$. Each state needs to record two values: the current node $x$ and the distance traveled $g(x)$, denoted as $(x, g(x))$. Initially, add the state $(s, 0)$ to the priority queue. In each step, extract the state with the minimum $f(x) = g(x) + h(x)$, enumerate all outgoing edges from node $x$, and add the corresponding successor states to the priority queue. When a node is extracted from the priority queue for the $k$-th time, the $g(x)$ of that state is the length of the $k$-th shortest path from the starting node $s$ to that node.

This search process can be optimized. Since we only need the $k$-th shortest path from the start node to the target node, once a node has been extracted $k$ times, any subsequent states for that node do not need to expand their successors. These states will not affect the final answer because the previous $k$ extractions already formed $k$ valid paths to that node, which is sufficient to construct the first $k$ shortest paths to the target node.

Since each node is expanded at most $k$ times and each edge is added to the priority queue at most $k$ times, the time complexity of the algorithm is $O(km \log km)$, and the space complexity is $O(km)$. Compared to a brute-force search, the A* algorithm prunes the search space towards the target node $t$, but this only improves the constant factor rather than the asymptotic complexity. Although the algorithm described here does not have an optimal complexity, it can find the first $k$ shortest paths from the start node $s$ to every node (in the shortest path tree rooted at $t$) within the same complexity.

### Implementation

??? example "Reference implementation for [Library Checker - K-Shortest Walk](https://judge.yosupo.jp/problem/k_shortest_walk)"
    ```cpp
    // Submission: https://judge.yosupo.jp/submission/311622
    #include <iostream>
    #include <queue>
    #include <vector>

    constexpr long long inf = 0x3f3f3f3f3f3f3f3f;

    struct Edge {
      int u, v, c;

      Edge(int u, int v, int c) : u(u), v(v), c(c) {}
    };

    int n, m, s, t, k;
    std::vector<std::vector<int>> gr, ig;  // Graph and inverse graph.
    std::vector<Edge> edges;               // Edges.
    std::priority_queue<std::pair<long long, int>,
                        std::vector<std::pair<long long, int>>, std::greater<>>
        pq;

    std::vector<long long> dist_t;

    // Calculate distances to the destination node t. (Dijkstra)
    void calc_distances_to_t() {
      dist_t.assign(n, inf);
      dist_t[t] = 0;
      pq.emplace(dist_t[t], t);
      while (!pq.empty()) {
        long long di = pq.top().first;
        int cur = pq.top().second;
        pq.pop();
        if (di > dist_t[cur]) continue;
        for (auto e : ig[cur]) {
          int nxt = edges[e].u;
          auto di_nxt = di + edges[e].c;
          if (di_nxt < dist_t[nxt]) {
            dist_t[nxt] = di_nxt;
            pq.emplace(di_nxt, nxt);
          }
        }
      }
    }

    std::vector<long long> ans;

    // Find the k shortest walk. (A* search)
    // Complexity: O(k * m * log(k * m)).
    void find_k_shortest_walks() {
      ans.assign(k, -1);
      std::vector<int> cnt(n);
      pq.emplace(dist_t[s], s);
      while (!pq.empty()) {
        long long cost = pq.top().first;
        int cur = pq.top().second;
        pq.pop();
        // Skip unreachable nodes.
        if (cost >= inf) continue;
        if (cur == t) ans[cnt[t]] = cost;
        ++cnt[cur];
        // Terminate when the destination has been visited k times.
        if (cnt[t] >= k) break;
        // Expand the same node at most k times.
        if (cnt[cur] > k) continue;
        for (auto e : gr[cur]) {
          int nxt = edges[e].v;
          auto cost_nxt = cost - dist_t[cur] + edges[e].c + dist_t[nxt];
          pq.emplace(cost_nxt, nxt);
        }
      }
    }

    int main() {
      // Input.
      std::cin >> n >> m >> s >> t >> k;
      gr.resize(n);
      ig.resize(n);
      edges.reserve(m);
      for (int i = 0; i < m; ++i) {
        int u, v, c;
        std::cin >> u >> v >> c;
        edges.emplace_back(u, v, c);
        gr[u].push_back(i);
        ig[v].push_back(i);
      }
      // Calculate.
      calc_distances_to_t();
      find_k_shortest_walks();
      // Output.
      for (auto x : ans) std::cout << x << '\n';
      return 0;
    }
    ```

## Persistent Mergeable Heap Approach

The aforementioned algorithm finds the $k$-th shortest path to all nodes. If we only need the $k$-th shortest path to a specific target node $t$, we can do better. This section provides an approach based on persistent mergeable heaps with a complexity of $O(m \log m + k \log k)$.

### Shortest Path Tree and Sidetracks

The bottleneck of the previous algorithm is that the answer is only updated when the target node $t$ is reached. However, different paths may be very similar. For example, a second-shortest path might differ from the shortest path only by a small detour, while the rest of the path remains identical; the previous algorithm might redundantly search these identical edges to find the second-shortest path. Since only the detour part is critical, to obtain the first $k$ shortest paths, we only need to consider the $k$ least-cost detours. This leads to the concept of the shortest path tree.

Run a single-source shortest path algorithm on the reversed graph starting from the target node $t$, recording the shortest path length $h(x)$ from each node $x$ to $t$, and the first edge $f_x$ on the shortest path from $x$ to $t$; if there are multiple optimal choices, pick the one recorded during the Dijkstra relaxation. All these edges $f_x$ and their endpoints form a tree, and the simple path from any node $x$ to the root $t$ in this tree is a shortest path from $x$ to $t$. This is the **shortest path tree** $T$.

After obtaining the shortest path tree $T$, we can calculate how much extra distance each edge not in $T$ adds. For an edge $e = (u, v) \notin T$ with weight $w$, we define a new edge from $u$ to $v$ with cost $\Delta(e) = w + h(v) - h(u)$. We call these edges with weight $\Delta(e)$ **sidetracks**, and the weight $\Delta(e)$ is called the sidetrack cost. Since $h(u) \le w + h(v)$, the sidetrack cost is always non-negative. If an edge's endpoints are not both in the shortest path tree $T$, it will not affect the calculation of the $k$-th shortest path to $t$ and can be ignored.

The figure below shows a directed graph $G$ on the left, and its corresponding shortest path tree $T$ (thick edges) and sidetracks (thin edges) on the right:

![](./images/k-shortest-path-1.svg)

Let $P$ be the sequence of edges in a path from $s$ to $t$, and let $P'$ be the sequence obtained by removing edges in $P$ that belong to $T$. For any two adjacent edges $e_1 = (u_1, v_1)$ and $e_2 = (u_2, v_2)$ in $P'$, they must satisfy:

-   Condition $(*)$: The start node $u_2$ of the latter edge is an ancestor (possibly itself) of the end node $v_1$ of the former edge in the shortest path tree $T$. For the first edge, the "end node of the former edge" is defined as $s$.

This is because in the original path $P$, there are several tree edges from $T$ connecting $v_1$ and $u_2$. Conversely, for any sequence of sidetracks $P'$ satisfying condition $(*)$, there exists a unique path $P$ in $G$ corresponding to it, because the simple path between $v_1$ and $u_2$ in $T$ is unique. This shows that any path $P$ in the original graph corresponds one-to-one with a sequence of sidetracks $P'$ satisfying condition $(*)$. Furthermore, the length of path $P$ is equal to the shortest path length $h(s)$ plus the sum of these sidetrack costs:

$$
h(s)+\sum_{e\in P'}\Delta(e).
$$

These discussions show that the task of finding the $k$-th shortest path is equivalent to finding the $k$-th smallest cost sequence of sidetracks $P'$ that satisfies condition $(*)$.

To handle condition $(*)$, instead of searching for ancestors in the shortest path tree during each query, we can propagate the set of sidetracks of each node down to its descendants in the shortest path tree. This is equivalent to constructing the following graph $G'$:

![](./images/k-shortest-path-2.svg)

In this graph, condition $(*)$ translates to the requirement that edges in $P'$ must be connected head-to-tail, meaning $P'$ is a path in $G'$. The problem is further reduced to finding the $k$-th shortest path starting from $s$ to **any node** in this graph. Unlike the original $k$-th shortest path problem, we no longer require the path to end at the target node $t$.

The transformed problem is easy to solve. Start from the node $s$ and use a priority queue to expand paths in increasing order of length (the same node can be extracted multiple times). Each time a node is extracted from the priority queue, it corresponds to a path in $G'$, which in turn corresponds to a path to $t$ in the original graph $G$.

### Persistent Mergeable Heap Optimization

The algorithm's logic is clear. However, a naive implementation is too slow. In graph $G'$, the number of edges at a single node can be $\Theta(m)$, so expanding a node might require pushing $\Theta(m)$ edges into the priority queue. In fact, it is unnecessary to push all edges: in many cases, only the shortest ones will be extracted later. We can push the entire set of edges at a single node as a single unit into the priority queue, provided we can quickly access the shortest edge in that set.

This suggests using a min-heap to store the set of edges at each node. In the priority queue, we only store these heaps, where the cost is the path cost associated with the heap's top edge. Each time we extract the top heap, we must also extract the top edge from that heap. Then, we push the heap (after removing the top edge) back into the priority queue, and also push the heap corresponding to the sidetracks at the destination of the extracted edge.

Using heaps to store edge sets also solves the problem of propagating edge sets down the shortest path tree. Since propagating requires merging the current node's edge set into its children's, the heap must support the merge operation. Since we cannot destroy the current node's edge set when merging into children, the heap must also support persistence. This is exactly what a persistent mergeable heap provides.

The complete algorithm is as follows:

1.  Run a single-source shortest path algorithm from $t$ to build the shortest path tree.
2.  Construct the sidetrack set for each node in the shortest path tree and store them in persistent mergeable heaps.
3.  Traverse the shortest path tree from $t$ downwards (e.g., in BFS order), merging each node's heap into its children's heaps.
4.  Record the shortest path length $h(s)$ as the first answer, then start from $s$ and push its heap into the priority queue.
5.  Extract the top heap, record the answer, push the heap (after removing the top edge) back into the priority queue, and push the heap of the destination node of the extracted edge into the priority queue.

Persistent mergeable heaps are typically implemented using Leftist Trees or Randomized Heaps. The last step can be further optimized: since these heaps are binary trees, after removing the top, we would normally merge the left and right children and push the new root into the priority queue. However, we can avoid the merge operation and simply push the two child heaps directly into the priority queue. This saves the $O(\log m)$ cost of a single merge. Since at most three new heaps are pushed into the priority queue after each extraction, the size of the priority queue is $O(k)$, reducing the per-query time complexity to $O(\log k)$. The total query complexity is $O(k \log k)$.

Since building the shortest path tree and the persistent mergeable heaps takes $O(m \log m)$, the total time complexity of the algorithm is $O(m \log m + k \log k)$.

### Implementation

??? example "Reference implementation for [Library Checker - K-Shortest Walk](https://judge.yosupo.jp/problem/k_shortest_walk)"
    ```cpp
    // Submission: https://judge.yosupo.jp/submission/311623
    #include <algorithm>
    #include <ctime>
    #include <iostream>
    #include <queue>
    #include <random>
    #include <vector>

    std::mt19937_64 rng(static_cast<std::mt19937_64::result_type>(time(nullptr)));

    constexpr long long inf = 0x3f3f3f3f3f3f3f3f;

    // Persistent Randomized Heap.
    struct PersistentRandomizedHeap {
      static constexpr int N = 1e7;
      int id;
      std::vector<int> rt, lc, rc, to;
      std::vector<long long> va;

      int new_node(long long cost, int _to) {
        ++id;
        va[id] = cost;
        to[id] = _to;
        return id;
      }

      int copy_node(int x) {
        ++id;
        lc[id] = lc[x];
        rc[id] = rc[x];
        va[id] = va[x];
        to[id] = to[x];
        return id;
      }

      int meld(int x, int y, std::mt19937_64::result_type rand) {
        if (!x || !y) return x | y;
        if (va[x] > va[y]) std::swap(x, y);
        x = copy_node(x);
        if (rand & 1) std::swap(lc[x], rc[x]);
        rc[x] = meld(rc[x], y, rand >> 1);
        return x;
      }

      PersistentRandomizedHeap() : id(0), rt(N), lc(N), rc(N), to(N), va(N) {}

      void insert(int i, long long cost, int _to) {
        rt[i] = meld(rt[i], new_node(cost, _to), rng());
      }

      void merge(int i, int j) { rt[i] = meld(rt[i], rt[j], rng()); }

    } heaps;

    struct Edge {
      int u, v, c;

      Edge(int u, int v, int c) : u(u), v(v), c(c) {}
    };

    int n, m, s, t, k;
    std::vector<std::vector<int>> gr, ig;
    std::vector<Edge> edges;
    std::priority_queue<std::pair<long long, int>,
                        std::vector<std::pair<long long, int>>, std::greater<>>
        pq;

    std::vector<long long> dist_t;
    std::vector<int> out;

    // Calculate distances to the destination node t. (Dijkstra)
    // Record the optimal outgoing edges which form the shortest path tree T.
    void calc_distances_to_t() {
      dist_t.assign(n, inf);
      dist_t[t] = 0;
      out.assign(n, -1);
      pq.emplace(dist_t[t], t);
      while (!pq.empty()) {
        long long di = pq.top().first;
        int cur = pq.top().second;
        pq.pop();
        if (di > dist_t[cur]) continue;
        for (auto e : ig[cur]) {
          int nxt = edges[e].u;
          auto di_nxt = di + edges[e].c;
          if (di_nxt < dist_t[nxt]) {
            dist_t[nxt] = di_nxt;
            out[nxt] = e;
            pq.emplace(di_nxt, nxt);
          }
        }
      }
    }

    // Construct sidetracks and propagate them through tree T.
    void build_sidetracks() {
      // Insert all valid sidetracks into heaps.
      for (int i = 0; i < m; ++i) {
        auto edge = edges[i];
        if (out[edge.u] != i && dist_t[edge.u] < inf && dist_t[edge.v] < inf) {
          heaps.insert(edge.u, edge.c + dist_t[edge.v] - dist_t[edge.u], edge.v);
        }
      }
      // Propagate sidetracks down the shortest path tree.
      std::queue<int> q;
      q.push(t);
      while (!q.empty()) {
        auto cur = q.front();
        q.pop();
        for (auto e : ig[cur]) {
          auto nxt = edges[e].u;
          if (out[nxt] == e) {
            heaps.merge(nxt, cur);
            q.push(nxt);
          }
        }
      }
    }

    std::vector<long long> ans;

    // Insert a non-empty heap into the priority queue.
    // Total cost is the heap top value adjusted by accumulated cost.
    void insert(int x, long long cost) {
      if (x) pq.emplace(cost + heaps.va[x], x);
    }

    // Find the k shortest paths in the sidetrack graph. (Dijkstra)
    // These correspond to the k shortest walks in the original graph.
    void find_k_shortest_walks() {
      int cnt = 0;
      ans.assign(k, -1);
      if (dist_t[s] >= inf) return;
      ans[cnt++] = dist_t[s];
      insert(heaps.rt[s], dist_t[s]);
      while (!pq.empty() && cnt < k) {
        auto cost = pq.top().first;
        int cur = pq.top().second;
        pq.pop();
        ans[cnt++] = cost;
        insert(heaps.lc[cur], cost - heaps.va[cur]);
        insert(heaps.rc[cur], cost - heaps.va[cur]);
        insert(heaps.rt[heaps.to[cur]], cost);
      }
    }

    int main() {
      // Input.
      std::cin >> n >> m >> s >> t >> k;
      gr.resize(n);
      ig.resize(n);
      edges.reserve(m);
      for (int i = 0; i < m; ++i) {
        int u, v, c;
        std::cin >> u >> v >> c;
        edges.emplace_back(u, v, c);
        gr[u].push_back(i);
        ig[v].push_back(i);
      }
      // Calculate.
      calc_distances_to_t();
      build_sidetracks();
      find_k_shortest_walks();
      // Output.
      for (auto x : ans) std::cout << x << '\n';
      return 0;
    }
    ```

## Practice Problems

-   ["SDOI2010" Magic Pig Academy](https://www.luogu.com.cn/problem/P2483)

## References

-   [[Tutorial] k shortest paths and Eppstein's algorithm by meooow - Codeforces](https://codeforces.com/blog/entry/102085)
