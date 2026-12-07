author: FFjet, ChungZH, frank-xjh, hsfzLZH1, Xarfa, AndrewWayne, hcx1204

This page will briefly introduce two bidirectional search algorithms: "Bidirectional Simultaneous Search" and "Meet in the Middle".

## Bidirectional Simultaneous Search

### Definition

The basic idea of bidirectional simultaneous search is to perform [BFS](./bfs.md) or [DFS](./dfs.md) simultaneously from both the start and end nodes on the state graph.

If it is found that the two search frontiers meet, a feasible solution is considered to be found.

### Algorithm

Steps for bidirectional BFS:

```text
push start node and target node into queue q
mark start node as 1
mark target node as 2
while (queue q is not empty)
{
  expand s new nodes from q.front()
  
  if any newly expanded node is already marked with the other number
    then the two search frontiers have met
    then terminate the loop
  
  if the new s nodes were expanded from the start side
    then mark these s nodes as 1 and push them into q
  
  if the new s nodes were expanded from the target side
    then mark these s nodes as 2 and push them into q
}
```

### Example Problem

???+ note "Example Problem [Eight Puzzle](https://www.luogu.com.cn/problem/P1379)"
    On a $3\times 3$ chessboard, there are eight tiles, each labeled with a number from $1$ to $8$. There is one empty space on the board, represented by $0$. Tiles adjacent to the empty space can move into it. The problem to solve is: given an initial layout (initial state) and a target layout (to keep the problem simple, let the target state be $123804765$), find a method with the minimum number of steps to transition from the initial layout to the target layout.

??? note "Solution Idea"
    It is easy to think of a brute-force BFS. Even a brute-force BFS will not time out for this problem. However, we use it here as an example of bidirectional simultaneous search. We can alternately execute two BFSs, searching forward from the start state and backward from the target state respectively, which significantly shrinks the search tree. When one of the BFSs discovers a state that has already been visited by the other BFS, the answer is obtained.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <map>
    #include <queue>
    #include <string>
    using namespace std;

    struct State {
      int A[3][3];
      State() = default;

      State(string s) {
        for (int i = 0; i < 3; i++) {
          for (int j = 0; j < 3; j++) {
            A[i][j] = s[i * 3 + j] - '0';
          }
        }
      }

      friend bool operator<(const State &a, const State &b) {
        for (int i = 0; i < 3; i++) {
          for (int j = 0; j < 3; j++) {
            if (a.A[i][j] != b.A[i][j]) {
              return a.A[i][j] < b.A[i][j];
            }
          }
        }
        return false;
      }
    };

    int dir[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    void bfs(queue<State> &q, map<State, int> &m1, map<State, int> &m2) {
      auto u = q.front();
      q.pop();
      int xx, yy;
      for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
          if (u.A[i][j] == 0) {
            xx = i;
            yy = j;
          }
        }
      }
      for (int i = 0; i < 4; i++) {
        int tx = dir[i][0] + xx, ty = dir[i][1] + yy;
        if (tx >= 0 && tx < 3 && ty >= 0 && ty < 3) {
          auto v = u;
          swap(v.A[xx][yy], v.A[tx][ty]);
          if (m2.count(v)) {
            cout << m1[u] + m2[v] << endl;
            exit(0);
          }
          if (!m1.count(v)) {
            m1[v] = m1[u] + 1;
            q.push(v);
          }
        }
      }
    }

    int main() {
      string I, O;
      cin >> I;
      O = "123804765";
      State in = I, ou = O;
      queue<State> q1, q2;
      map<State, int> mp1, mp2;
      q1.push(in);
      mp1[in] = 0;
      q2.push(ou);
      mp2[ou] = 1;
      if (I == O) {
        cout << 0;
        return 0;
      }
      while (1) {
        bfs(q1, mp1, mp2);
        bfs(q2, mp2, mp1);
      }
      return 0;
    }
    ```

## Meet in the middle

???+ warning "Warning"
    What this section introduces is not [**Binary Search**](../basic/binary.md) (binary search is sometimes translated as "half-interval search" in Chinese, which can cause confusion).

### Introduction

The Meet in the Middle algorithm does not have a standardized Chinese translation; common translations include "Half-Search", "Bidirectional Search", or "Meet in the Middle".

It is suitable for cases where the input data size is small, but not small enough to allow a direct brute-force search.

### Algorithm

The main idea of the Meet in the Middle algorithm is to divide the entire search process into two halves, search them separately, and finally combine the results of the two halves.

### Properties

The complexity of brute-force search is often exponential. By switching to the Meet in the Middle algorithm, the exponent of the complexity can be halved, reducing the complexity from $O(a^b)$ to $O(a^{b/2})$.

### Example Problem

???+ note "Example Problem [USACO09NOV Lights](https://www.luogu.com.cn/problem/P2962)"
    There are $n$ lamps, each connected to several other lamps. Each lamp has a switch. If you press the switch of a lamp, the switch states of this lamp and all lamps connected to it will be flipped. Initially, all lamps are turned off. You need to turn on all the lamps, and you want to find the minimum number of switch presses.
    
    $1\le n\le 35$.

??? note "Solution Idea"
    If we use a brute-force DFS to search for the states of the switches, the time complexity would be $O(2^n)$, which obviously times out. However, if we use Meet in the Middle, the time complexity can be optimized to $O(n2^{n/2})$. Meet in the Middle allows us to first find the states reachable using only switches numbered $1$ to $\mathrm{mid}$, and then find the states reachable using the remaining switches. If the lamps turned on in the first half and the second half are complementary, combining these two halves yields a valid scheme to turn on all lamps. In concrete implementation, we can store the states of the first half and the minimum number of presses to reach each state in a map. When searching the second half, for each generated configuration, we can combine it with the complementary first-half configuration to update the answer.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <map>
    using namespace std;

    int n, m, ans = 0x7fffffff;
    map<long long, int> f;
    long long a[40];

    int main() {
      cin >> n >> m;
      a[0] = 1;
      for (int i = 1; i < n; ++i) a[i] = a[i - 1] * 2;  // Perform preprocessing

      for (int i = 1; i <= m; ++i) {  // Handle input edge conditions
        int u, v;
        cin >> u >> v;
        --u;
        --v;
        a[u] |= ((long long)1 << v);
        a[v] |= ((long long)1 << u);
      }

      for (int i = 0; i < (1 << (n / 2)); ++i) {  // Search the first half
        long long t = 0;
        int cnt = 0;
        for (int j = 0; j < n / 2; ++j) {
          if ((i >> j) & 1) {
            t ^= a[j];
            ++cnt;
          }
        }
        if (!f.count(t))
          f[t] = cnt;
        else
          f[t] = min(f[t], cnt);
      }

      for (int i = 0; i < (1 << (n - n / 2)); ++i) {  // Search the second half
        long long t = 0;
        int cnt = 0;
        for (int j = 0; j < (n - n / 2); ++j) {
          if ((i >> j) & 1) {
            t ^= a[n / 2 + j];
            ++cnt;
          }
        }
        if (f.count((((long long)1 << n) - 1) ^ t))
          ans = min(ans, cnt + f[(((long long)1 << n) - 1) ^ t]);
      }

      cout << ans;

      return 0;
    }
    ```

## External Links

-   [What is meet in the middle algorithm w.r.t. competitive programming? - Quora](https://www.quora.com/What-is-meet-in-the-middle-algorithm-w-r-t-competitive-programming)
-   [Meet in the Middle Algorithm - YouTube](https://www.youtube.com/watch?v=57SUNQL4JFA)
