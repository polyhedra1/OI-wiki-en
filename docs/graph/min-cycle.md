## Introduction

???+ question "Problem"
    Given a graph, find the minimum weight cycle (girth) consisting of $n$ nodes ($n \ge 3$).

The minimum cycle of a graph is also known as the girth.

## Algorithm

### Brute Force

Let $w$ be the weight of an edge between $u$ and $v$, and $dis(u, v)$ be the shortest path between $u$ and $v$ after removing the edge $(u, v)$.

Then the minimum cycle in an undirected graph is $dis(u, v) + w$.

Note that if you are finding the minimum cycle in a directed graph, the corresponding formula is $dis(v, u) + w$.

The total time complexity is $O(n^2m)$.

### Dijkstra

Related link: [Shortest Path/Dijkstra](./shortest-path.md#dijkstras-algorithm)

#### Process

Enumerate all edges. For each edge, remove it and run Dijkstra from the starting node of that edge. The logic is the same as above.

#### Properties

Time complexity: $O(m(n + m) \log n)$.

### Floyd

Related link: [Shortest Path/Floyd](./shortest-path.md#floyds-algorithm)

#### Process

Let $val(u, v)$ be the weight of the edge between $u$ and $v$ in the original graph.

We observe a property of the Floyd algorithm: when the outermost loop reaches node $k$ (before the $k$-th iteration starts), the shortest path array $dis_{u, v}$ represents the shortest path from $u$ to $v$ using only intermediate nodes with indices in the range $[1, k)$.

By the definition of a minimum cycle, it must contain at least three vertices. Let $w$ be the vertex with the largest index in the cycle, and $u, v$ be the two vertices adjacent to $w$ on the cycle. When the outermost loop reaches $k = w$, the length of this cycle is $dis_{u, v} + val(v, w) + val(w, u)$.

Therefore, during the loop, for each $k$, we enumerate all pairs $(i, j)$ such that $i < k$ and $j < k$ to update the answer.

#### Recording the Path

We now know the cycle is in the form $u \to k \to v$, followed by a path from $v$ back to $u$ (where all intermediate nodes have indices $< k$).

The problem reduces to finding the path $v \leadsto u$. By the triangle inequality $dis_{u, v} \le dis_{u, i} + dis_{i, v}$, we can record $pos_{u, v} = j$ to indicate that $j$ is a point such that $dis_{u, v} = dis_{u, j} + dis_{j, v}$. Clearly, $j$ lies on the path $v \leadsto u$.

Thus, we can split the path into $v \leadsto j$ and $j \leadsto u$ and process them recursively.

???+ note "Proof that recursion does not enter an infinite loop"
    Use proof by contradiction.
    
    Suppose the cycle passes through a node $u$ more than once. Then there must be a path starting from $u$ and returning to $u$ after traversing several edges, which would form a new cycle.
    
    Since there are no negative cycles in the graph (if there were, a minimum cycle would not be well-defined), the weight of the new cycle must be less than or equal to the original cycle.
    
    Therefore, if we extract this smaller cycle, we will not visit node $u$ twice. The assumption is false; hence, the cycle will not visit any node more than once.
    
    So, when recursing on two points $u$ and $v$, their $pos_{u, v}$ must not be equal to the indices of $u$ or $v$, meaning a new node is added.
    
    Specifically, when $u$ and $v$ are adjacent, we return directly.
    
    Since the total number of nodes is $n$, the number of new additions (i.e., recursion depth) cannot exceed $n$. Thus, the recursion will not enter an infinite loop.

#### Properties

Time complexity: $O(n^3)$.

#### Implementation

Below are the reference implementations in C++ and Python (including path recording):

=== "C++"
    ```cpp
    // Number of nodes n
    int val[MAXN + 1][MAXN + 1];  // Adjacency matrix of the original graph
    int cnt, path[MAXN + 5];      // Record path and length of the minimum cycle
    
    void get_path(int u, int v) {  // Get path between u and v
      if (pos[u][v] == 0) return;
    
      int k = pos[u][v];
      get_path(u, k);
      path[++cnt] = k;
      get_path(k, v);
    }
    
    void Floyd(const int &n) {
      static int dis[MAXN + 1][MAXN + 1];  // Shortest path matrix
      static int pos[MAXN + 1][MAXN + 1];
      memcpy(dis, val, sizeof(val));
      memset(pos, 0, sizeof(pos));
      for (int k = 1; k <= n; ++k) {
        for (int i = 1; i < k; ++i)
          for (int j = 1; j < i; ++j)
            if (ans >
                (long long)val[i][k] + val[k][j] + dis[i][j]) {  // Found a shorter cycle
              // Since j < i < k is guaranteed, the three nodes are distinct, avoiding zero-length cycles.
              ans = val[i][k] + val[k][j] + dis[i][j], cnt = 0;
              path[++cnt] = i, path[++cnt] = k,
              path[++cnt] = j;  // Add nodes i, k, j sequentially
              get_path(j, i);   // Add path from j to i
            }
    
        for (int i = 1; i <= n; ++i)  // Standard Floyd-Warshall shortest path update
          for (int j = 1; j <= n; ++j) {
            if (dis[i][j] > dis[i][k] + dis[k][j]) {
              dis[i][j] = dis[i][k] + dis[k][j];
              pos[i][j] = k;  // Current path can be updated via k
            }
          }
      }
    }
    ```

=== "Python"
    ```python
    # Define a sufficiently large value for infinity
    INF = sys.maxsize
    
    
    def get_path(i, j, pos, path, cnt):
        """
        Recursively retrieve intermediate nodes on the shortest path from node i to node j.
    
        Args:
            i (int): starting node (0-based index).
            j (int): ending node (0-based index).
            pos (list[list[int]]): matrix recording intermediate nodes; pos[i][j] = k means the shortest path from i to j passes through k.
            path (list[int]): list storing path nodes (0-based index).
            cnt (int): current number of nodes in the path.
    
        Returns:
            int: updated number of nodes in the path.
        """
        # If pos[i][j] is -1, there is no intermediate node between i and j
        if pos[i][j] == -1:
            return cnt
    
        # Get intermediate node k
        k = pos[i][j]
        # Recursively get path from i to k
        cnt = get_path(i, k, pos, path, cnt)
        # Add intermediate node k to the path
        path[cnt] = k
        cnt += 1
        # Recursively get path from k to j
        cnt = get_path(k, j, pos, path, cnt)
        return cnt
    
    
    def find_minimum_cycle_undirected(n, edges):
        """
        Find the minimum cycle in an undirected graph using the Floyd-Warshall algorithm.
    
        Args:
            n (int): number of vertices in the graph (1 to n).
            edges (list[tuple]): list of edges (u, v, w) denoting an edge between u and v with weight w.
                                 Vertex indices are 1 to n.
    
        Returns:
            tuple: length and path of the minimum cycle.
                   Returns (INF, []) if no cycle exists.
                   The path is a list of vertex indices (1-based index).
        """
        # Use 0-based indexing internally
        N = n
        # Initialize adjacency matrix g with original edge weights
        g = [[INF for _ in range(N)] for _ in range(N)]
        # Initialize shortest path matrix dis, initially same as g
        dis = [[INF for _ in range(N)] for _ in range(N)]
        # Initialize pos matrix to record intermediate nodes of shortest paths
        pos = [[-1 for _ in range(N)] for _ in range(N)]
    
        # Initialize diagonal to 0 (distance to self)
        for i in range(N):
            g[i][i] = 0
            dis[i][i] = 0
    
        # Build adjacency matrix from input edges (undirected graph)
        for u, v, w in edges:
            # Convert 1-based index to 0-based
            u -= 1
            v -= 1
            # Edges are bidirectional for undirected graphs
            g[u][v] = min(g[u][v], w)
            g[v][u] = min(g[v][u], w)
            dis[u][v] = min(dis[u][v], w)
            dis[v][u] = min(dis[v][u], w)
    
        # Initialize minimum cycle length to infinity
        min_cycle_len = INF
        # Initialize minimum cycle path
        min_cycle_path = []
    
        # Core of Floyd-Warshall algorithm
        # k as the intermediate node (0-based index)
        for k in range(N):
            # Check if a smaller cycle can be formed via node k before updating dis[i][j]
            # Cycle consists of i -> k -> j -> ... -> i
            # dis[i][j] here considers nodes 0 to k-1 as intermediate nodes
            # Follow C++ loop order i < k and j < i (0-based)
            for i in range(k):  # 0 <= i < k
                for j in range(i):  # 0 <= j < i
                    # Check if i, k, j form a cycle connected by dis[i][j]
                    # Ensure original edges g[i][k] and g[k][j] exist (not INF)
                    # Ensure shortest path dis[i][j] exists (not INF)
                    if g[i][k] != INF and g[k][j] != INF and dis[i][j] != INF:
                        current_cycle_len = g[i][k] + g[k][j] + dis[i][j]
                        if current_cycle_len < min_cycle_len:
                            min_cycle_len = current_cycle_len
                            # Reconstruct path
                            path = [0] * (N + 5)  # Temporary array to store path, sufficiently large
                            cnt = 0
                            # Add to path in order i, k, j
                            path[cnt] = i
                            cnt += 1
                            path[cnt] = k
                            cnt += 1
                            path[cnt] = j
                            cnt += 1
                            # Get intermediate nodes on shortest path from j to i (using dis and pos)
                            cnt = get_path(j, i, pos, path, cnt)
                            # Extract actual path nodes (remove unused parts)
                            # Convert 0-based index to 1-based
                            min_cycle_path = [node + 1 for node in path[:cnt]]
    
            # Standard Floyd-Warshall shortest path update
            for i in range(N):
                for j in range(N):
                    if (
                        dis[i][k] != INF
                        and dis[k][j] != INF
                        and dis[i][j] > dis[i][k] + dis[k][j]
                    ):
                        dis[i][j] = dis[i][k] + dis[k][j]
                        # Record that shortest path from i to j passes through k
                        pos[i][j] = k
    
        return min_cycle_len, min_cycle_path
    ```

## Template Problem

??? note "[AcWing 344 Sightseeing Tour](https://www.acwing.com/problem/content/346)"
    Given an undirected graph with $n$ nodes, find a cycle containing at least $3$ nodes such that the nodes in the cycle are distinct and the sum of the edge weights is minimized.
    
    This problem is known as the minimum cycle problem in an undirected graph.
    
    You need to output the path of the minimum cycle. If the minimum cycle is not unique, any one of them is acceptable.
    
    $n \le 100$

The time complexity $O(n^3)$ is acceptable; use the Floyd-based minimum cycle algorithm.

=== "C++"
    ```cpp
    #include <bits/stdc++.h>
    using lint = long long;
    // Define a large constant for max nodes
    const int MAXN = 110;
    
    // Define a large value for infinity, initialize min cycle length
    lint ans = 1e9;  // lint is an alias for long long
    
    // Number of nodes n, number of edges m
    // cnt records number of nodes in min cycle path
    // path stores nodes of the min cycle
    int n, m, cnt, path[MAXN];
    
    // g stores original adjacency matrix
    // dis stores shortest path matrix (updated during Floyd-Warshall)
    // pos records intermediate nodes; pos[i][j] = k means path i to j passes through k
    int g[MAXN][MAXN], dis[MAXN][MAXN], pos[MAXN][MAXN];
    
    // Recursive function: get intermediate nodes on shortest path from u to v
    // Reconstruct path based on pos matrix
    void get_path(int u, int v) {
      // If pos[u][v] is 0, no intermediate node exists, return
      if (pos[u][v] == 0) return;
    
      // Get intermediate node k
      int k = pos[u][v];
      // Recursively get path from u to k
      get_path(u, k);
      // Add intermediate node k to path
      path[++cnt] = k;
      // Recursively get path from k to v
      get_path(k, v);
    }
    
    // Floyd-Warshall function: find minimum cycle in graph
    void Floyd() {
      // Outer loop: k as intermediate node (1 to n)
      for (int k = 1; k <= n; ++k) {
        // Inner loops: i and j, check if node k forms a smaller cycle
        // Loop order: i from 1 to k-1, j from 1 to i-1
        // This checks cycles formed by i -> k -> j -> ... -> i
        for (int i = 1; i < k; ++i)
          for (int j = 1; j < i; ++j)
            // Check if connecting i and j via k forms a smaller cycle
            // Cycle length is weight g[i][k] + g[k][j]
            // + current shortest path dis[i][j]
            if (ans > (long long)g[i][k] + g[k][j] + dis[i][j]) {
              // Found a smaller cycle
              ans = g[i][k] + g[k][j] + dis[i][j];  // Update minimum cycle length
              cnt = 0;                              // Reset path count
              // Add i, k, j to path sequentially
              path[++cnt] = i, path[++cnt] = k, path[++cnt] = j;
              // Get intermediate nodes on shortest path from j to i, add to path
              get_path(j, i);
            }
    
        // Standard Floyd-Warshall shortest path update
        // i from 1 to n, j from 1 to n
        for (int i = 1; i <= n; ++i)
          for (int j = 1; j <= n; ++j) {
            // If a shorter path from i to j is found via k
            if (dis[i][j] > dis[i][k] + dis[k][j]) {
              // Update shortest path
              dis[i][j] = dis[i][k] + dis[k][j];
              // Record that shortest path from i to j passes through k
              pos[i][j] = k;
            }
          }
      }
    }
    
    // Main function
    int main() {
      // Read n and m
      std::cin >> n >> m;
      // Initialize adjacency matrix g with infinity
      memset(g, 0x3f, sizeof(g));
      // Set distance to self as 0
      for (int i = 1; i <= n; ++i) g[i][i] = 0;
      // Read m edges, build adjacency matrix g
      // For undirected graphs, take the smaller weight
      for (int i = 0, u, v, w; i < m; ++i) {
        std::cin >> u >> v >> w;
        g[u][v] = g[v][u] = std::min(g[u][v], w);
      }
      // Copy g to dis
      memcpy(dis, g, sizeof(g));
      // Call Floyd to find min cycle
      Floyd();
      // Check if cycle exists based on min cycle length
      if (ans == 1e9) {  // If length is still infinity, no cycle exists
        puts("No solution.");
      } else {
        // If cycle exists, print path nodes
        // std::cout << "ans = " << ans << std::endl; // Print min cycle length (commented out)
        // Print path nodes separated by spaces
        for (int i = 1; i <= cnt; ++i)
          std::cout << path[i]
                    << (i == cnt ? "" : " ");  // No space after the last node
        std::cout << std::endl;                // Newline after printing path
      }
      return 0;
    }
    ```

=== "Python"
    ```python
    import copy
    import sys
    
    # Define a sufficiently large value for infinity
    INF = sys.maxsize
    
    
    def get_path(i, j, pos, path, cnt):
        """
        Recursively retrieve intermediate nodes on the shortest path from node i to node j.
    
        Args:
            i (int): starting node (0-based index).
            j (int): ending node (0-based index).
            pos (list[list[int]]): matrix recording intermediate nodes; pos[i][j] = k means the shortest path from i to j passes through k.
            path (list[int]): list storing path nodes (0-based index).
            cnt (int): current number of nodes in the path.
    
        Returns:
            int: updated number of nodes in the path.
        """
        # If pos[i][j] is -1, no intermediate node exists
        if pos[i][j] == -1:
            return cnt
    
        # Get intermediate node k
        k = pos[i][j]
        # Recursively get path from i to k
        cnt = get_path(i, k, pos, path, cnt)
        # Add intermediate node k to path
        path[cnt] = k
        cnt += 1
        # Recursively get path from k to j
        cnt = get_path(k, j, pos, path, cnt)
        return cnt
    
    
    def find_minimum_cycle_undirected(n, edges):
        """
        Find the minimum cycle in an undirected graph using the Floyd-Warshall algorithm.
    
        Args:
            n (int): number of vertices in the graph (1 to n).
            edges (list[tuple]): list of edges (u, v, w) denoting an edge between u and v with weight w.
                                 Vertex indices are 1 to n.
    
        Returns:
            tuple: length and path of the minimum cycle.
                   Returns (INF, []) if no cycle exists.
                   The path is a list of vertex indices (1-based index).
        """
        # Use 0-based indexing internally
        N = n
        # Initialize adjacency matrix g with original weights
        g = [[INF for _ in range(N)] for _ in range(N)]
        # Initialize shortest path matrix dis, initially same as g
        dis = [[INF for _ in range(N)] for _ in range(N)]
        # Initialize pos matrix to record intermediate nodes
        pos = [[-1 for _ in range(N)] for _ in range(N)]
    
        # Initialize diagonal to 0
        for i in range(N):
            g[i][i] = 0
            dis[i][i] = 0
    
        # Build adjacency matrix from input (undirected)
        for u, v, w in edges:
            # Convert 1-based to 0-based index
            u -= 1
            v -= 1
            # Edges are bidirectional
            g[u][v] = min(g[u][v], w)
            g[v][u] = min(g[v][u], w)
            dis[u][v] = min(dis[u][v], w)
            dis[v][u] = min(dis[v][u], w)
    
        # Initialize min cycle length to infinity
        min_cycle_len = INF
        # Initialize min cycle path
        min_cycle_path = []
    
        # Core of Floyd-Warshall algorithm
        # k as intermediate node (0-based)
        for k in range(N):
            # Check if node k forms a smaller cycle before updating dis[i][j]
            # Cycle consists of i -> k -> j -> ... -> i
            # dis[i][j] considers nodes 0 to k-1 as intermediate
            # Follow C++ loop order i < k and j < i (0-based)
            for i in range(k):  # 0 <= i < k
                for j in range(i):  # 0 <= j < i
                    # Check if i, k, j form a cycle connected by dis[i][j]
                    # Ensure original edges g[i][k] and g[k][j] exist
                    # Ensure shortest path dis[i][j] exists
                    if g[i][k] != INF and g[k][j] != INF and dis[i][j] != INF:
                        current_cycle_len = g[i][k] + g[k][j] + dis[i][j]
                        if current_cycle_len < min_cycle_len:
                            min_cycle_len = current_cycle_len
                            # Reconstruct path
                            path = [0] * (N + 5)  # Temporary array for path, sufficiently large
                            cnt = 0
                            # Add to path in order i, k, j
                            path[cnt] = i
                            cnt += 1
                            path[cnt] = k
                            cnt += 1
                            path[cnt] = j
                            cnt += 1
                            # Get intermediate nodes on shortest path from j to i
                            cnt = get_path(j, i, pos, path, cnt)
                            # Extract actual path nodes
                            # Convert 0-based to 1-based index
                            min_cycle_path = [node + 1 for node in path[:cnt]]
    
            # Standard Floyd-Warshall shortest path update
            for i in range(N):
                for j in range(N):
                    if (
                        dis[i][k] != INF
                        and dis[k][j] != INF
                        and dis[i][j] > dis[i][k] + dis[k][j]
                    ):
                        dis[i][j] = dis[i][k] + dis[k][j]
                        # Record that shortest path from i to j passes through k
                        pos[i][j] = k
    
        return min_cycle_len, min_cycle_path
    
    
    # --- Main Program Entry ---
    if __name__ == "__main__":
        # Read n and m
        n, m = map(int, sys.stdin.readline().split())
    
        # Read edge information
        edges = []
        for _ in range(m):
            u, v, w = map(int, sys.stdin.readline().split())
            edges.append((u, v, w))
    
        # Find minimum cycle
        min_len, path = find_minimum_cycle_undirected(n, edges)
    
        # Output results
        if min_len == INF:
            print("No solution.")
        else:
            # Print path nodes (1-based index), space-separated
            print(" ".join(map(str, path)))
    ```

## Example Problem 2

GDOI2018 Day 2 Patrol

Given an undirected graph with $n$ nodes and non-negative edge weights, perform $q$ operations of three types:
1. Delete a node and its incident edges.
2. Restore a deleted node and its incident edges.
3. Query the size of the minimum cycle containing node $x$.

For $50\%$ of the data, $n, q \le 100$.

For any simple cycle containing node $x$, there exist two edges adjacent to $x$. If we remove either one, the simple cycle becomes a simple path.

We can enumerate all edges adjacent to $x$, remove one at a time, and run Dijkstra.

Alternatively, run Floyd for each query to find the minimum cycle, $O(qn^3)$.

For $100\%$ of the data, $n, q \le 400$.

We still use the Floyd-based minimum cycle algorithm.

If there were no deletions, removing the query node $x$ would break the simple cycle into a simple path.

However, the second step of the solution is solved using Floyd.

Therefore, we need to find the distance between any two points without passing through the query node $x$.

How to do this online?

Force it offline and use an offline approach to avoid deletion operations.

Sort the queries in chronological order and build a segment tree over these queries.

The "existence time" of each node covers all queries except those where the node is deleted. If a node is queried $x$ times, its existence can be viewed as $x + 1$ intervals inserted into the segment tree.

After building the tree, traverse it. When entering a node, store a backup of the Floyd array, add all points inserted into this interval, and when leaving, restore the state using the backup array.

The time complexity of this approach is $O(qn^2 \log q)$.

There is also a more efficient online approach.

When querying node $x$, find the shortest path tree starting from $x$ and record which subtree of $x$ each node belongs to.

Then, there must exist a non-tree edge such that its two endpoints are in different subtrees of the root, and this non-tree edge + the paths from the two endpoints to the root form the minimum cycle.

Proof:
Clearly, the minimum cycle contains at least one non-tree edge whose endpoints are in different subtrees of the root.

Suppose this edge is $(u, v)$. The path from $x$ to $u$ in the shortest path tree is the shortest among all paths from $x$ to $u$, and the path from $x$ to $v$ is also the shortest. Thus, the cycle $x \to u \to v \to x$ cannot be longer than the minimum cycle.

We can enumerate all non-tree edges and update the answer.

The complexity of each query is the complexity of a single-source shortest path, which is $O(n^2)$.

The total time complexity is $O(qn^2)$.
