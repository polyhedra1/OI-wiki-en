This article introduces the A\* search algorithm.

The A\* search algorithm (A-star search algorithm, pronounced "A-star"), referred to as the A\* algorithm, is an algorithm used on weighted directed graphs to find the shortest path between a given start node and end node. It belongs to graph traversal and best-first search algorithms, and is also an improvement upon [BFS](./bfs.md).

## Algorithm

The goal of the A\* algorithm is to find the shortest path from the start node $s$ to the end node $t$ on a directed graph. Let $d(x,y)$ be the distance between nodes $x$ and $y$, which is the length of the shortest path between them. Denote $g(x)=d(s,x)$ as the distance function from the start node $s$ to node $x$, $h^*(x)$ as the distance function from node $x$ to the end node $t$, and $h(x)$ as an estimate of $h^*(x)$[^note1]. Finally, denote the estimated length of the shortest path from $s$ to $t$ passing through $x$ as

$$
f(x) = g(x) + h(x).
$$

During the search, the A\* algorithm pops a node with the minimum $f$ value from the priority queue at each step. Then, it pushes all its successor nodes $x$ into the priority queue and updates $f(x)$ using the actually recorded $g(x)$ and the estimated $h(x)$.

## Properties

Since the actual value of $h^*(x)$ is unknown during the search, an easily computable $h(x)$ must be used as its estimate. The actual complexity of A\* search depends on the properties of this heuristic function $h(x)$. It is easy to imagine that if $h \equiv h^*$, meaning the estimation is exact, the search process will proceed strictly along the shortest path. On the other hand, if $h \equiv 0$, the A\* algorithm degenerates into [Dijkstra's Algorithm](./../graph/shortest-path.md#dijkstras-algorithm); when $h \equiv 0$ and edge weights are all $1$, it becomes [BFS](./bfs.md).

Assume the graph has no negative-weight edges. If the estimate $h(x)$ never exceeds the actual distance $h^*(x)$, i.e., $0 \le h \le h^*$, the A\* algorithm is guaranteed to find the optimal solution. A heuristic function $h(x)$ satisfying this condition is called **admissible**. According to the previous discussion, the closer $h$ is to $h^*$, the higher the efficiency of the corresponding A\* algorithm. Generally, in the worst case, the algorithm will visit all nodes satisfying

$$
f(x) = g(x) + h(x) \le C^*
$$

where $C^*$ is the shortest distance between the start node $s$ and the end node $t$. Intuitively, the closer $h$ is to $h^*$, the fewer successor nodes satisfy this condition during each expansion, and thus the fewer branches the algorithm will search. Therefore, the A\* algorithm can be viewed as a "pruning" optimization on top of search algorithms.

If $h$ is not only admissible but also **consistent**, meaning that

$$
h(x) \le h(y) + d(x, y),
$$

then the A\* algorithm will never add a node that has already been popped from the queue back into the queue. The consistency condition can be understood as the triangle inequality between nodes $x, y,$ and $t$.

## Example Problems

A classic application of the A\* algorithm is solving the $k$-shortest path problem. For the description of this problem, the A\* approach, and the more optimal persistent leftist tree approach, please refer to the [$k$-Shortest Path Problem](./../graph/kth-path.md) page.

This section introduces a classic problem that can be solved using the A\* algorithm.

???+ example "[8-Puzzle](https://www.luogu.com.cn/problem/P1379)"
    On a $3\times 3$ chessboard, there are eight tiles, each labeled with a number from $1$ to $8$. There is one empty space left on the chessboard, represented by $0$. Tiles surrounding the empty space can be moved into it, turning their original positions into empty spaces. Given an initial layout and a target layout (to keep the problem simple, let the target state be as follows), find a sequence of moves with the minimum number of steps from the initial layout to the target layout.
    
    $$
    \begin{aligned}
    123\\
    804\\
    765
    \end{aligned}
    $$
    
    ??? note "Solution"
        The $h$ function can be defined as the number of tiles not in their correct target positions. It is easy to see that $h$ is both admissible and consistent. This problem can be solved using the A\* algorithm.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstring>
        #include <iostream>
        #include <queue>
        #include <set>
        using namespace std;
        constexpr int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};
        int fx, fy;
        char ch;
        
        struct matrix {
          int a[5][5];
        
          bool operator<(matrix x) const {
            for (int i = 1; i <= 3; i++)
              for (int j = 1; j <= 3; j++)
                if (a[i][j] != x.a[i][j]) return a[i][j] < x.a[i][j];
            return false;
          }
        } f, st;
        
        int h(matrix a) {
          int ret = 0;
          for (int i = 1; i <= 3; i++)
            for (int j = 1; j <= 3; j++)
              if (a.a[i][j] != st.a[i][j] && a.a[i][j] != 0) ret++;
          return ret;
        }
        
        struct node {
          matrix a;
          int t;
        
          bool operator<(node x) const { return t + h(a) > x.t + h(x.a); }
        } x;
        
        priority_queue<node> q;  // Search queue
        set<matrix> s;           // Prevent duplicates in search queue
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          st.a[1][1] = 1;  // Define standard table
          st.a[1][2] = 2;
          st.a[1][3] = 3;
          st.a[2][1] = 8;
          st.a[2][2] = 0;
          st.a[2][3] = 4;
          st.a[3][1] = 7;
          st.a[3][2] = 6;
          st.a[3][3] = 5;
          for (int i = 1; i <= 3; i++)  // Input
            for (int j = 1; j <= 3; j++) {
              cin >> ch;
              f.a[i][j] = ch - '0';
            }
          s.insert(f);
          q.push({f, 0});
          while (!q.empty()) {
            x = q.top();
            q.pop();
            if (!h(x.a)) {  // Check if it matches the standard matrix
              cout << x.t << '\n';
              return 0;
            }
            for (int i = 1; i <= 3; i++)
              for (int j = 1; j <= 3; j++)
                if (!x.a.a[i][j]) fx = i, fy = j;  // Find the position of the empty cell (number 0)
            for (int i = 0; i < 4; i++) {  // Search for the four possible move directions
              int xx = fx + dx[i], yy = fy + dy[i];
              if (1 <= xx && xx <= 3 && 1 <= yy && yy <= 3) {
                swap(x.a.a[fx][fy], x.a.a[xx][yy]);
                if (!s.count(x.a))
                  s.insert(x.a),
                      q.push({x.a, x.t + 1});  // After this move, push the new state into the search queue
                swap(x.a.a[fx][fy], x.a.a[xx][yy]);  // If not moving this way
              }
            }
          }
          return 0;
        }
        ```

## References and Notes

-   [A\* search algorithm - Wikipedia](https://en.wikipedia.org/wiki/A*_search_algorithm)

[^note1]: Here $h$ stands for heuristic. See [Heuristic Search - Wikipedia](https://zh.wikipedia.org/wiki/%E5%90%AF%E5%8F%91%E5%BC%8F%E6%90%9C%E7%B4%A2) and the Bounded relaxation section of [A\* search algorithm - Wikipedia](https://en.wikipedia.org/wiki/A*_search_algorithm#Bounded_relaxation) for details.
