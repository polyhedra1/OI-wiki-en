This page briefly introduces the concept and applications of backtracking.

## Overview

Backtracking is a technique frequently used in [Depth-First Search (DFS)](./dfs.md) and [Breadth-First Search (BFS)](./bfs.md).

Its essence is: when a path is blocked, turn back.

## Algorithm

1. Construct the state-space tree;
2. Traverse the tree;
3. If a boundary condition is met, stop searching further down this path and instead search another branch;
4. When the target condition is reached, output the result.

## Example Problems

???+ example "[USACO 1.5.4 Checker Challenge](https://www.luogu.com.cn/problem/P1219)"
    There is a $6 \times 6$ checkerboard as shown below, and six checkers are placed on it such that at most one checker exists in each row, each column, and each diagonal (including the two main diagonals).
    
    ```plain
    0   1   2   3   4   5   6
      -------------------------
    1 |   | O |   |   |   |   |
      -------------------------
    2 |   |   |   | O |   |   |
      -------------------------
    3 |   |   |   |   |   | O |
      -------------------------
    4 | O |   |   |   |   |   |
      -------------------------
    5 |   |   | O |   |   |   |
      -------------------------
    6 |   |   |   |   | O |   |
      -------------------------
    ```
    
    The layout above can be described by the sequence $\{2, 4, 6, 1, 3, 5\}$, where the $i$-th number indicates that there is a checker at column $a_i$ of the $i$-th row, as shown below:
    
    Row number $i$: $\{1, 2, 3, 4, 5, 6\}$
    
    Column number $a_i$: $\{2, 4, 6, 1, 3, 5\}$
    
    This is just one of the checker placement schemes. Please write a program to find all schemes and output them using the serialization method above, sorted in lexicographical order. You only need to output the first $3$ solutions and the total number of solutions on the last line. Note: You need to optimize your program to ensure efficiency on larger board sizes.
    
    ??? note "Reference Code"
        ```cpp
        // This code is a DFS implementation of backtracking
        #include <iostream>
        using namespace std;
        int ans[14], check[3][28] = {0}, sum = 0, n;
        
        void eq(int line) {
          if (line > n) {  // If all n rows have been searched
            sum++;
            if (sum > 3)
              return;
            else {
              for (int i = 1; i <= n; i++) cout << ans[i] << ' ';
              cout << '\n';
              return;
            }
          }
          for (int i = 1; i <= n; i++) {
            if ((!check[0][i]) && (!check[1][line + i]) &&
                (!check[2][line - i + n])) {  // Determine whether placement at a position is valid
              ans[line] = i;
              check[0][i] = 1;
              check[1][line + i] = 1;
              check[2][line - i + n] = 1;
              eq(line + 1);
              // Recurse downwards and then backtrack for the next recursion round
              check[0][i] = 0;
              check[1][line + i] = 0;
              check[2][line - i + n] = 0;
            }
          }
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n;
          eq(1);
          cout << sum;
          return 0;
        }
        ```

???+ example "[Maze](https://www.luogu.com.cn/problem/P1605)"
    There is an $N \times M$ maze with $T$ obstacles. Obstacles are impassable. Given the coordinates of the starting point and the ending point, and given that each cell can be visited at most once, find how many ways there are to go from the starting point to the ending point. Movement in the maze includes four directions: up, down, left, and right, moving by one cell at a time. The data guarantees that there are no obstacles at the starting point.
    
    ??? note "Reference Code"
        ```cpp
        // This code is a BFS implementation of backtracking
        #include <cstring>
        #include <iostream>
        #include <queue>
        using namespace std;
        int n, m, k, x, y, a, b, ans;
        int dx[4] = {0, 0, 1, -1}, dy[4] = {1, -1, 0, 0};  // Four directions
        bool vis[6][6];
        
        struct oo {
          int x, y, used[6][6];
        };
        
        oo sa;
        
        void bfs() {
          queue<oo> q;
          sa.x = x;
          sa.y = y;
          sa.used[x][y] = 1;
          q.push(sa);
          while (!q.empty()) {  // BFS queue
            oo now = q.front();
            q.pop();
            for (int i = 0; i < 4; i++) {  // Enumerate moving in four directions
              int sx = now.x + dx[i];
              int sy = now.y + dy[i];
              if (now.used[sx][sy] || vis[sx][sy] || sx == 0 || sy == 0 || sx > n ||
                  sy > m)
                continue;
              if (sx == a && sy == b) {
                ans++;
                continue;
              }
              sa.x = sx;
              sa.y = sy;
              memcpy(sa.used, now.used, sizeof(now.used));
              sa.used[sx][sy] = 1;
              q.push(sa);  // Assume moving in this direction and put it into the BFS queue
            }
          }
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m >> k;
          cin >> x >> y >> a >> b;
          for (int i = 1, aa, bb; i <= k; i++) {
            cin >> aa >> bb;
            vis[aa][bb] = true;  // Obstacle positions are impassable
          }
          bfs();
          cout << ans;
          return 0;
        }
        ```
