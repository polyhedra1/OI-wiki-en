author: Ir1d, greyqz, yjl9903, Anguei, Marcythm, ChungZH, Xeonacid, ylxmf2005

BFS stands for [Breadth First Search](https://en.wikipedia.org/wiki/Breadth-first_search). It is one of the most fundamental and important search algorithms on graphs.

"Breadth-first" means that we attempt to visit nodes at the same depth level first. Only after all nodes at the current level have been visited do we proceed to the next level.

As a result, the path found by the BFS algorithm is the **shortest** valid path from the starting point. In other words, this path contains the minimum number of edges.

When BFS terminates, every node has been visited via the shortest path from the starting point.

The algorithm can be visualized as fire spreading across a graph: initially, only the starting point is on fire. At each time step, every node currently on fire spreads the flame to all its adjacent nodes.

## Implementation

The C++ and Python code implementations below are based on the adjacency list representation using the "chain forward star" (linked forward star) method. For details on this storage method, please refer to the [Graph Storage](./save.md) page.

=== "Pseudocode"
    ```text
    bfs(s) {
      q = new queue()
      q.push(s), visited[s] = true
      while (!q.empty()) {
        u = q.pop()
        for each edge(u, v) {
          if (!visited[v]) {
            q.push(v)
            visited[v] = true
          }
        }
      }
    }
    ```

=== "C++"
    ```cpp
    void bfs(int u) {
      while (!Q.empty()) Q.pop();
      Q.push(u);
      vis[u] = 1;
      d[u] = 0;
      p[u] = -1;
      while (!Q.empty()) {
        u = Q.front();
        Q.pop();
        for (int i = head[u]; i; i = e[i].nxt) {
          if (!vis[e[i].to]) {
            Q.push(e[i].to);
            vis[e[i].to] = 1;
            d[e[i].to] = d[u] + 1;
            p[e[i].to] = u;
          }
        }
      }
    }
    
    void restore(int x) {
      vector<int> res;
      for (int v = x; v != -1; v = p[v]) {
        res.push_back(v);
      }
      std::reverse(res.begin(), res.end());
      for (int i = 0; i < res.size(); ++i) printf("%d", res[i]);
      puts("");
    }
    ```

=== "Python"
    ```python
    from queue import Queue
    
    
    def bfs(u):
        Q = Queue()
        Q.put(u)
        vis[u] = True
        d[u] = 0
        p[u] = -1
        while Q.qsize() != 0:
            u = Q.get()
            i = head[u]
            while i:
                if vis[e[i].to] == False:
                    Q.put(e[i].to)
                    vis[e[i].to] = True
                    d[e[i].to] = d[u] + 1
                    p[e[i].to] = u
                i = e[i].nxt
    
    
    def restore(x):
        res = []
        v = x
        while v != -1:
            res.append(v)
            v = p[v]
        res.reverse()
        for i in range(0, len(res)):
            print(res[i])
    ```

Specifically, we use a queue $Q$ to keep track of the nodes to be processed, and a boolean array `vis[]` to mark whether a node has been visited.

Initially, we set the `vis` value of all nodes to 0, indicating they have not been visited. Then, we push the starting point $s$ into the queue $Q$ and set `vis[s]` to 1.

Afterward, we repeatedly extract the node $u$ from the front of the queue $Q$, then mark all unvisited neighbors $v$ of $u$ as visited and push them into the queue $Q$.

The loop continues until the queue $Q$ is empty, signifying that the BFS has finished.

During the BFS process, we can also record additional information. For example, in the code above, the `d` array is used to record the shortest distance (minimum number of edges) from the starting point to a node, and the `p` array records the predecessor node from which the current node was reached.

With the `d` array, we can easily obtain the distance from the starting point to any node.

With the `p` array, we can easily reconstruct the shortest path from the starting point to a node. The `restore` function in the code above uses this array to sequentially output the nodes visited along the shortest path from the starting point to node $x$.

Time Complexity: $O(n + m)$

Space Complexity: $O(n)$ (for the `vis` array and the queue)

## Open-Closed Lists

When implementing BFS, we essentially place unvisited nodes into a container called "open" and visited nodes into a container called "closed".

## BFS on Trees/Graphs

### BFS Sequence

Similar to a DFS sequence, a BFS sequence refers to the order of node indices visited during the BFS process.

### BFS on General Graphs

If the original graph is disconnected, only the nodes reachable from the starting point can be visited.

The BFS sequence is generally not unique.

Similarly, by recording the predecessor of each node during the BFS process, the resulting tree structure is called a BFS tree.

## Applications

-   Find the shortest path from a starting point to all other nodes in an unweighted graph.
-   Find all connected components in $O(n+m)$ time. (We simply perform a BFS starting from each unvisited node; clearly, each BFS will traverse one connected component.)
-   If we treat game moves as edges (transitions) in a state graph, BFS can be used to find the minimum number of steps required to reach one state from another.
-   Find the shortest cycle in a directed unweighted graph. (Perform a BFS starting from each node; when we are about to return to the starting point, we know we have encountered a cycle. The shortest cycle of the graph is the minimum of the shortest cycles found in each BFS.)
-   Find edges on a shortest path between $(a, b)$. (Perform BFS starting from $a$ and $b$ respectively to obtain two `d` arrays. Then, for every edge $(u, v)$, if $d_a[u] + 1 + d_b[v] = d_a[b]$, then the edge lies on a shortest path.)
-   Find nodes on a shortest path between $(a, b)$. (Perform BFS starting from $a$ and $b$ respectively to obtain two `d` arrays. Then, for every node $v$, if $d_a[v] + d_b[v] = d_a[b]$, then the node lies on a shortest path.)
-   Find a shortest path with an even length. (We need to construct a new graph by splitting each node into two: the original edge $(u, v)$ becomes $((u, 0), (v, 1))$ and $((u, 1), (v, 0))$. Perform BFS on the new graph; the shortest path between $(s, 0)$ and $(t, 0)$ is the answer.)
-   Find the shortest path in a graph with edge weights of 0/1; see the Deque BFS section below.

## Deque BFS

If you are unfamiliar with the `deque` container, please refer to the [deque section](../lang/csl/sequence-container.md#deque).

Deque BFS is also known as 0-1 BFS.

### Scope of Application

It applies when edge weights are either 0 or 1 (or can be transformed into such weights), or to shortest path problems that can be reduced to these weights.

For example, in a maze problem, if you can spend 1 coin to move 5 steps or move 1 step for free, this can be solved using 0-1 BFS.

### Implementation

Generally, we push nodes reached via edges with weight 0 to the front of the deque, and nodes reached via edges with weight 1 to the back. This ensures that the weights from the front to the back of the deque remain monotonically non-decreasing, just like in a standard BFS.

Here is the pseudocode:

```cpp
while (queue is not empty) {
  int u = front of queue;
  pop front;
  for (each neighbor v of u) {
    update data
    if (...)
      push to front;
    else
      push to back;
  }
}
```

### Example Problem

### [Codeforces 173B](http://codeforces.com/problemset/problem/173/B)

In an $n \times m$ grid, a laser is fired from the top-left corner towards the right. Whenever it hits a '#', you can choose to have the beam shoot in all four directions or do nothing. The goal is to find the minimum number of '#' that must be activated to make the beam exit towards the right on the $n$-th row.

The optimal solution for this problem is not 0-1 BFS, but it is applicable, which reduces the cognitive load. Many contestants used this approach during the contest.

The approach is simple: shooting in one direction costs 0, while shooting in all four directions costs 1. Then, simply run the algorithm.

#### Code

```cpp
#include <deque>
#include <iostream>
using namespace std;

constexpr int INF = 1 << 29;
int n, m;
char grid[1001][1001];
int dist[1001][1001][4];
int fx[] = {1, -1, 0, 0};
int fy[] = {0, 0, 1, -1};
deque<int> q;  // Deque

void add_front(int x, int y, int dir, int d) {  // Add to front
  if (d < dist[x][y][dir]) {
    dist[x][y][dir] = d;
    q.push_front(dir);
    q.push_front(y);
    q.push_front(x);
  }
}

void add_back(int x, int y, int dir, int d) {  // Add to back
  if (d < dist[x][y][dir]) {
    dist[x][y][dir] = d;
    q.push_back(x);
    q.push_back(y);
    q.push_back(dir);
  }
}

int main() {
  cin >> n >> m;
  for (int i = 0; i < n; i++) cin >> grid[i];

  for (int i = 0; i < n; i++)
    for (int j = 0; j < m; j++)
      for (int k = 0; k < 4; k++) dist[i][j][k] = INF;

  add_front(n - 1, m - 1, 3, 0);

  while (!q.empty()) {  // For the search process, refer to the solution above
    int x = q[0], y = q[1], dir = q[2];
    q.pop_front();
    q.pop_front();
    q.pop_front();
    int d = dist[x][y][dir];
    int nx = x + fx[dir], ny = y + fy[dir];
    if (nx >= 0 && nx < n && ny >= 0 && ny < m)
      add_front(nx, ny, dir, d);  // Condition check
    if (grid[x][y] == '#')
      for (int i = 0; i < 4; i++)
        if (i != dir) add_back(x, y, i, d + 1);
  }
  if (dist[0][0][3] == INF)
    cout << -1 << endl;
  else
    cout << dist[0][0][3] << endl;
  return 0;
}
```

## Priority Queue BFS

A priority queue is equivalent to a binary heap. STL provides [`std::priority_queue`](../lang/csl/container-adapter.md), which makes it easy to use.

In a priority queue-based BFS, we extract the node with the minimum cost from the front of the queue at each step and continue the search. It is easy to prove that this greedy strategy is correct because the search expanded from this node will never update nodes that already have a higher cost. In other words, we do not need to consider updating those higher-cost nodes.

Of course, each node might be pushed into the queue multiple times, but with different costs. Once a node is extracted from the priority queue for the first time, there is no need to search from it again; it can be ignored. Therefore, in a priority queue BFS, each node is processed only once.

Compared to standard BFS with a regular queue, the time complexity increases by a factor of $\log n$ due to maintaining the priority queue. However, standard BFS might push and pop each node multiple times, leading to a time complexity of $O(n^2)$ rather than $O(n)$. Thus, priority queue BFS is usually faster.

Wait, doesn't this sound like the heap-optimized [Dijkstra](./shortest-path.md#dijkstras-algorithm) algorithm? In fact, heap-optimized Dijkstra *is* a priority queue BFS.

## Practice Problems

-   [「NOIP2017」Cheese](https://uoj.ac/problem/332)

Deque BFS:

-   [CF1063B. Labyrinth](https://codeforces.com/problemset/problem/1063/B)
-   [CF173B. Chamber of Secrets](https://codeforces.com/problemset/problem/173/B)
-   [「BalticOI 2011 Day1」Switch the Lamp On](https://loj.ac/p/2632)

## References

<https://cp-algorithms.com/graph/breadth-first-search.html>
