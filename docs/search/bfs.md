## Introduction

Breadth-First Search (BFS) is a fundamental algorithm in graph theory, detailed in the [BFS (Graph Theory)](../graph/bfs.md) page. In **Search Algorithms**, BFS generally refers to a search method that expands states layer by layer using a queue structure, sharing the same underlying concept as BFS in graph theory. It is particularly well-suited for solving **shortest path** or **minimum steps** problems.

## Explanation

The core idea of BFS is **layer-by-layer expansion**, scanning reachable positions level by level starting from the source node. The path length when the target is encountered for the first time is guaranteed to be the shortest path. This approach ensures both the layered structure and optimality of the search.

In actual execution, BFS starts from the starting point and first visits all directly reachable nodes, which form the first layer of the search. Then, treating these reachable nodes as new starting points, it visits their neighbors in turn to form the second layer. This process continues outwards until the target node is found or all reachable nodes are traversed. During this process, the algorithm utilizes a queue and a visited array to push newly discovered nodes (those not yet recorded in the visited array) into the queue in order, ensuring that nodes in the same layer are processed sequentially according to their visitation order, thereby strictly following the logic of "layer-by-layer expansion."

BFS excels at quickly finding the **shortest path** or **minimum steps**. When the algorithm encounters the target for the first time at a certain layer, the path length (number of steps) traversed up to that point is guaranteed to be the shortest. This is because the "layer-by-layer expansion" mechanism of BFS ensures that the algorithm visits each node using the fewest possible steps: much like starting from the origin and searching along the most direct paths until reaching the destination, avoiding any detours or redundant steps. For such problems, BFS is typically more efficient than DFS.

However, compared to DFS, BFS also has its drawbacks. Generally speaking, BFS requires more memory, lacks a natural backtracking process, and depth pruning is relatively less flexible than in DFS.

## Example Problems

???+ example "Example Problem [Luogu B3625 Maze Exploration](https://www.luogu.com.cn/problem/B3625)"
    In an $n \times m$ maze matrix, `.` represents a walkable area, and `#` represents an obstacle. Starting from $(1,1)$, you can move in the four directions of up, down, left, and right at each step. Determine whether you can reach the destination $(n,m)$.
    
    ??? note "Solution"
        During implementation, use a queue to store the coordinates to be processed, along with a visited marker array to avoid duplicate calculations. When expanding outward from a node, consider the four directions: up, down, left, and right, which correspond to $(x, y + 1)$, $(x, y - 1)$, $(x + 1, y)$, and $(x - 1, y)$. Direction arrays are used in the code. Be careful to avoid positions with obstacles.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <iostream>
        #include <queue>
        using namespace std;
        
        char a[110][110];    // Store maze map
        bool vis[110][110];  // Record visited status
        int n, m;            // Maze size
        
        struct node {
          int x, y;
        };  // Define coordinate structure
        
        int dx[] = {0, 0, 1, -1}, dy[] = {1, -1, 0, 0};  // Direction array (right, left, down, up)
        
        // Check if coordinate is valid
        bool chk(int x, int y) {
          return (x >= 1 && x <= n && y >= 1 && y <= m  // Boundary check
                  && !vis[x][y]                         // Not visited
                  && a[x][y] != '#');                   // Not an obstacle
        }
        
        bool bfs() {
          queue<node> q;
          q.push({1, 1});  // Push start point into queue
          vis[1][1] = 1;   // Mark start point as visited
          while (!q.empty()) {
            node p = q.front();  // Dequeue front coordinate
            q.pop();
            int px = p.x, py = p.y;
            if (px == n && py == m) return true;  // Return immediately upon reaching end
            // Expand in four directions
            for (int i = 0; i < 4; ++i) {
              int nx = px + dx[i], ny = py + dy[i];
              if (chk(nx, ny)) {   // Validity check
                q.push({nx, ny});  // Push new coordinate into queue
                vis[nx][ny] = 1;   // Mark as visited
              }
            }
          }
          return false;
        }
        
        int main() {
          cin >> n >> m;
          for (int i = 1; i <= n; ++i)
            for (int j = 1; j <= m; ++j) cin >> a[i][j];
          cout << (bfs() ? "Yes" : "No") << endl;
          return 0;
        }
        ```

???+ example "Example Problem [Luogu P1135 Strange Elevator](https://www.luogu.com.cn/problem/P1135)"
    There are $n$ floors and an elevator. When the elevator is on the $i$-th floor, it can move up or down by a fixed number of floors $k_i$. If the resulting floor is invalid (i.e., not between $1$ and $n$), the corresponding operation cannot be performed. Question: What is the minimum number of elevator operations required to go from floor $a$ to floor $b$? If it is unreachable, output $-1$.
    
    ??? note "Solution"
        This problem requires calculating the shortest path, which is precisely what BFS excels at solving. During implementation, you need to maintain both the floor position to be processed and the shortest distance from the starting floor $a$ to the current floor in the queue, along with a visited marker array to prevent pushing the same element multiple times. When expanding outward from node $i$, you should expand to $i + k_i$ and $i - k_i$, taking care not to reach invalid floors. When reaching a valid floor that has not been visited yet, you need to add it to the queue and record the shortest distance to this floor as the shortest distance to the current floor plus one. When node $b$ is reached for the first time, the recorded shortest distance is the final answer.
        
        In the code, a distance array is directly recorded, and whether the distance equals its default value (i.e., $-1$) is used to determine whether a node has been visited yet.
    
    ??? note "Reference Implementation"
        ```cpp
        #include <iostream>
        #include <queue>
        using namespace std;
        const int N = 210;
        int n, a, b, k[N], d[N];
        
        int main() {
          cin >> n >> a >> b;
          for (int i = 1; i <= n; ++i) cin >> k[i];
          for (int i = 1; i <= n; ++i) d[i] = -1;
          queue<int> q;
          d[a] = 0;
          q.push(a);
          while (!q.empty()) {
            int x = q.front();
            q.pop();
            if (x == b) {
              break;
            }
            int y = x + k[x];
            if (y <= n && d[y] == -1) {
              d[y] = d[x] + 1;
              q.push(y);
            }
            y = x - k[x];
            if (y >= 1 && d[y] == -1) {
              d[y] = d[x] + 1;
              q.push(y);
            }
          }
          cout << d[b] << endl;
          return 0;
        }
        ```

## Practice Problems

-   [Luogu P1443 Horse Traversal](https://www.luogu.com.cn/problem/P1443)
-   [Luogu P3956 \[NOIP 2017 Popular Group\] Chessboard](https://www.luogu.com.cn/problem/P3956)
-   [Luogu P1126 Robot Carrying Heavy Objects](https://www.luogu.com.cn/problem/P1126)
