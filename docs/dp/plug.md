## Definition

Some [Bitmask DP](./state.md) problems require us to record the connectivity information of states. We generally refer to this type of problem visually as Plug DP or Connectivity State Compression DP. Examples include counting Hamiltonian paths on grid graphs, finding the number of black-and-white coloring schemes of a chessboard such that cells of the same color form a single connected component, and counting spanning trees on specific graphs. These problems usually require encoding the connectivity of states and discussing how connectivity changes during the state transition process.

## Introduction

### Domino Tiling and Contour-line DP

Let's review the past to master the new. Before we start learning Plug DP, let's recall a classic problem.

???+ note "Example Problem [HDU 1400] Mondriaan’s Dream](https://acm.hdu.edu.cn/showproblem.php?pid=1400)"
    Problem Statement: Given an $N\times M$ chessboard, find the number of ways to tile it completely using $1\times 2$ or $2\times 1$ dominoes.

When the scale of $n$ or $m$ is small, this type of problem can be solved using [Bitmask DP](./state.md). We divide stages row by row, letting $dp(i,s)$ denote the number of ways after considering the first $i$ rows, with the state of the $i$-th row being $s$. Each bit of the state $s$ here can represent whether that position has been covered by the previous row.

![domino](./images/domino.svg)

Another way to divide stages is cell-by-cell DP, also known as contour-line DP. Let $dp(i,j,s)$ denote the number of ways after considering up to row $i$, column $j$, with the current state on the contour line being $s$.

Although the state in cell-by-cell DP has an extra dimension, the time complexity of the transition is reduced to $O(1)$, so the overall time complexity remains unchanged. We use $f_0$ to represent the state of the current stage, $f_1$ to represent the state of the next stage, and $u = f_0(s)$ to represent the function value of the currently enumerated state. Then we have the following state transition equation:

```cpp
if (s >> j & 1) {       // If already covered
  f1[s ^ 1 << j] += u;  // Do not place
} else {                // If not covered
  if (j != m - 1 && (!(s >> j + 1 & 1))) f1[s ^ 1 << j + 1] += u;  // Horizontal placement
  f1[s ^ 1 << j] += u;                                             // Vertical placement
}
```

Observe that the equations for horizontal and vertical placements can be combined.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    constexpr int N = 11;
    long long f[2][1 << N], *f0, *f1;
    int n, m;
    
    int main() {
      while (cin >> n >> m && n) {
        f0 = f[0];
        f1 = f[1];
        fill(f1, f1 + (1 << m), 0);
        f1[0] = 1;
        for (int i = 0; i < n; ++i) {
          for (int j = 0; j < m; ++j) {
            swap(f0, f1);
            fill(f1, f1 + (1 << m), 0);
    #define u f0[s]
            for (int s = 0; s < 1 << m; ++s)
              if (u) {
                if (j != m - 1 && (!(s >> j & 3))) f1[s ^ 1 << j + 1] += u;  // Horizontal placement
                f1[s ^ 1 << j] += u;  // Vertical placement or do not place
              }
          }
        }
        cout << f1[0] << endl;
      }
    }
    ```

??? note "Practice Problem [SRM 671. Div 1 900] BearDestroys](https://archive.topcoder.com/ProblemStatement/pm/14069)"
    Problem Statement: Given an $n\times m$ matrix where each cell contains `E` or `S`.
    For a given matrix, there is a scoring scheme. Scan each cell in row-major order; if the cell has already been occupied by a domino, skip it.
    Otherwise, try to place a domino. If the direction of the domino goes outside the matrix or is occupied by other dominoes, the placement fails; switch to another placement or skip.
    If it is `E`, prioritize placing a $1\times 2$ domino.
    If it is `S`, prioritize placing a $2\times 1$ domino.
    The score of a matrix is the number of dominoes finally placed.
    Find the sum of scores over all $2^{nm}$ possible matrices.

### Terminology

Stage: The order in which dynamic programming executes, where the results of subsequent stages depend only on the results of preceding stages (no aftereffect). Many DP problems have multiple ways of dividing stages. For example, in the knapsack problem, we can usually divide stages either by items or by knapsack capacity (what the outer loop enumerates first). In the domino tiling problem, we can divide stages by rows, columns, cells, diagonals, and other features.

Contour Line: The dividing line between decided and undecided states.

![contour line](./images/contour_line.svg)

Plug: The existence of a plug in a certain direction of a cell indicates that this cell is connected to an adjacent cell in that direction.

![plug](./images/plug.svg)

## Path Models

### Multiple Circuits

#### Example Problem

???+ note "Example Problem [HDU 1693] Eat the Trees](https://acm.hdu.edu.cn/showproblem.php?pid=1693)"
    Problem Statement: Find the number of ways to cover an $N\times M$ chessboard with multiple circuits, where some positions contain obstacles.

Strictly speaking, the multiple circuits problem does not strictly belong to Plug DP because, just like the domino tiling problem above, we only need to record whether plugs exist and then combine and generate plugs in pairs.

Note that for a chessboard of width $m$, the width of the contour line is $m+1$, because it includes $m$ top plugs and $1$ left plug. After one row of iterations is completed, the leftmost left plug on the right side is usually an illegal state, and we need to supply the first left plug for the next row. Therefore, we need to adjust the current contour line state, usually by shifting all states to the left, which is called rolling (`roll()`).

??? note "Example Code"
    ```cpp
    #include <iostream>
    using namespace std;
    constexpr int N = 11;
    long long f[2][1 << (N + 1)], *f0, *f1;
    int n, m;

    int main() {
      int T;
      cin >> T;
      for (int Case = 1; Case <= T; ++Case) {
        cin >> n >> m;
        f0 = f[0];
        f1 = f[1];
        fill(f1, f1 + (1 << (m + 1)), 0);
        f1[0] = 1;  // Initialize
        for (int i = 0; i < n; ++i) {
          for (int j = 0; j < m; ++j) {
            bool bad;
            cin >> bad;
            bad ^= 1;
            swap(f0, f1);
            fill(f1, f1 + (1 << (m + 1)), 0);
            for (int s = 0; s < 1 << (m + 1); ++s)  // Specific DP transitions, above are initializations
              if (f0[s]) {
                bool lt = s >> j & 1, up = s >> (j + 1) & 1;
                if (bad) {
                  if (!lt && !up) f1[s] += f0[s];
                } else {
                  f1[s ^ 3 << j] += f0[s];
                  if (lt != up) f1[s] += f0[s];
                }
              }
          }
          swap(f0, f1);
          fill(f1, f1 + (1 << (m + 1)), 0);
          for (int s = 0; s < 1 << m; ++s) f1[s << 1] = f0[s];
        }
        cout << "Case " << Case << ": There are " << f1[0]
             << " ways to eat the trees.\n";
      }
    }
    ```

#### Practice Problems

??? note "Practice Problem [ZOJ 3466] The Hive II](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?problemSetProblemId=91827368730)"
    Problem Statement: Same as the previous problem, but the cells become hexagons.

### A Single Circuit

#### Example Problem

???+ note "Example Problem [Andrew Stankevich Contest 16 - Problem F] Pipe Layout](https://codeforces.com/gym/100220)"
    Problem Statement: Find the number of ways to cover an $N\times M$ chessboard with a single circuit.

In the state representation above, every time we merge a pair of connected plugs, we generate an independent circuit. Therefore, in this problem, we also need to distinguish the connectivity between plugs (here it comes!). This requires recording connectivity additionally in the state encoding.

#### State Encoding

Common encoding schemes include bracket representation and minimum representation. Here we focus on the more versatile minimum representation. We use an integer array of length $m+1$ to record the state of each plug on the contour line, where $0$ represents no plug, and we agree to use the same number to mark connected plugs.

Then the following two sets of encodings represent the same state:

-   `0 3 1 0 1 3`
-   `0 1 2 0 2 1`

We map all identical states to their lexicographically smallest representation. For example, `0 1 2 0 2 1` in the above example is a minimum representation.

We use the `b[]` array to represent the state of the plugs on the contour line. `bb[]` represents the minimum number each number is mapped to during minimum representation encoding. Note that $0$ indicates that the plug does not exist and cannot be mapped to other values.

??? note "Code Implementation"
    ```cpp
    int b[M + 1], bb[M + 1];
    
    int encode() {
      int s = 0;
      memset(bb, -1, sizeof(bb));
      int bn = 1;
      bb[0] = 0;
      for (int i = m; i >= 0; --i) {
    #define bi bb[b[i]]
        if (!~bi) bi = bn++;
        s <<= offset;
        s |= bi;
      }
      return s;
    }
    
    void decode(int s) {
      REP(i, m + 1) {
        b[i] = s & mask;
        s >>= offset;
      }
    }
    ```

Plugs always appear and disappear in pairs. Therefore, states like `0 1 2 0 1 2` are illegal. Legal states form a set of bracket sequences, and in practice, legal states can be very sparse.

#### Hand-written Hash Table

In some [Bitmask DP](./state.md) problems, legal states may be sparse (such as in this problem). To optimize time and space complexity, hash tables can be used to store legal DP states. C++ users can use [std::unordered\_map](http://www.cplusplus.com/reference/unordered_map/unordered_map/), but they can also write their own hash table to encapsulate the state transition function within it.

???+ note "Code Implementation"
    ```cpp
    constexpr int MaxSZ = 16796, Prime = 9973;
    
    struct hashTable {
      int head[Prime], next[MaxSZ], sz;
      int state[MaxSZ];
      long long key[MaxSZ];
    
      void clear() {
        sz = 0;
        memset(head, -1, sizeof(head));
      }
    
      void push(int s) {
        int x = s % Prime;
        for (int i = head[x]; ~i; i = next[i]) {
          if (state[i] == s) {
            key[i] += d;
            return;
          }
        }
        state[sz] = s, key[sz] = d;
        next[sz] = head[x];
        head[x] = sz++;
      }
    
      void roll() { REP(i, sz) state[i] <<= offset; }
    } H[2], *H0, *H1;
    ```

In the code above:

-   `MaxSZ` represents the upper bound of legal states, which can be estimated or precalculated to a more precise value.
-   `Prime` is a large prime number smaller than `MaxSZ`.
-   `head[]` points to the head nodes.
-   `next[]` points to subsequent state nodes.
-   `state[]` stores the state of the node.
-   `key[]` stores the key of the node, which is the number of ways in this problem.
-   `clear()` is the initialization function. Similar to a hand-written adjacency list, we only need to initialize the head node pointers.
-   `push()` is the state transition function, where `d` is a global variable (for laziness) representing the increment brought by each state transition. If found, `+=`, otherwise create a new node with state `s` and key `d`.
-   `roll()` rolls the contour line after iterating over an entire row.

Regarding the complexity analysis of hash tables and the differences between open addressing and closed hashing, please refer to the relevant chapters on hash tables in [*Introduction to Algorithms*](../contest/resources.md#books).

#### State Transitions

???+ note "Code Implementation"
    ```cpp
    REP(ii, H0->sz) {
      decode(H0->state[ii]);                  // Extract state and decode
      d = H0->key[ii];                        // Get increment delta
      int lt = b[j], up = b[j + 1];           // Left plug, top plug
      bool dn = i != n - 1, rt = j != m - 1;  // Bottom plug, right plug
      if (lt && up) {                         // If both left and top plugs exist
        if (lt == up) {                       // From the same connected component
          if (i == n - 1 &&
              j == m - 1) {  // Can only merge and close the loop at the last cell.
            push(j, 0, 0);
          }
        } else {  // Otherwise, these two connected components must be merged, as loop coverage is required in this problem
          REP(i, m + 1) if (b[i] == lt) b[i] = up;
          push(j, 0, 0);
        }
      } else if (lt || up) {  // If either left or top plug exists
        int t = lt | up;      // Get this plug
        if (dn) {             // If it can extend downwards
          push(j, t, 0);
        }
        if (rt) {  // If it can extend to the right
          push(j, 0, t);
        }
      } else {           // If neither left nor top plug exists
        if (dn && rt) {  // Generate a new pair of plugs
          push(j, m, m);
        }
      }
    }
    ```

??? note "Example Code"
    ```cpp
    #include <cassert>
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr int M = 10;
    constexpr int offset = 3, mask = (1 << offset) - 1;
    int n, m;
    long long ans, d;
    constexpr int MaxSZ = 16796, Prime = 9973;

    struct hashTable {
      int head[Prime], next[MaxSZ], sz;
      int state[MaxSZ];
      long long key[MaxSZ];

      void clear() {
        sz = 0;
        memset(head, -1, sizeof(head));
      }

      void push(int s) {
        int x = s % Prime;
        for (int i = head[x]; ~i; i = next[i]) {
          if (state[i] == s) {
            key[i] += d;
            return;
          }
        }
        state[sz] = s, key[sz] = d;
        next[sz] = head[x];
        head[x] = sz++;
      }

      void roll() {
        for (int i = 0; i < sz; i++) state[i] <<= offset;
      }
    } H[2], *H0, *H1;

    int b[M + 1], bb[M + 1];

    int encode() {
      int s = 0;
      memset(bb, -1, sizeof(bb));
      int bn = 1;
      bb[0] = 0;
      for (int i = m; i >= 0; --i) {
        if (!~bb[b[i]]) bb[b[i]] = bn++;
        s <<= offset;
        s |= bb[b[i]];
      }
      return s;
    }

    void decode(int s) {
      for (int i = 0; i < m + 1; i++) {
        b[i] = s & mask;
        s >>= offset;
      }
    }

    void push(int j, int dn, int rt) {
      b[j] = dn;
      b[j + 1] = rt;
      H1->push(encode());
    }

    int main() {
      cin >> n >> m;
      if (m > n) swap(n, m);
      H0 = H, H1 = H + 1;
      H1->clear();
      d = 1;
      H1->push(0);
      for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
          swap(H0, H1);
          H1->clear();
          for (int ii = 0; ii < (H0->sz); ii++) {
            decode(H0->state[ii]);
            d = H0->key[ii];
            int lt = b[j], up = b[j + 1];
            bool dn = i != n - 1, rt = j != m - 1;
            if (lt && up) {
              if (lt == up) {
                if (i == n - 1 && j == m - 1) {
                  push(j, 0, 0);
                }
              } else {
                for (int i = 0; i < m + 1; i++)
                  if (b[i] == lt) b[i] = up;
                push(j, 0, 0);
              }
            } else if (lt || up) {
              int t = lt | up;
              if (dn) {
                push(j, t, 0);
              }
              if (rt) {
                push(j, 0, t);
              }
            } else {
              if (dn && rt) {
                push(j, m, m);
              }
            }
          }
        }
        H1->roll();
      }
      assert(H1->sz <= 1);
      cout << (H1->sz == 1 ? H1->key[0] : 0) << endl;
    }
    ```

#### Practice Problems

??? note "Practice Problem [Ural 1519] Formula 1](https://acm.timus.ru/problem.aspx?space=1&num=1519)"
    Problem Statement: Find the number of ways to cover an $N\times M$ chessboard with a single circuit, where some positions contain obstacles.

??? note "Practice Problem [USACO 5.4.4] Betsy's Tours](https://hydro.ac/d/USACO/p/USACO544)"
    Problem Statement: An $N\times N$ square grid ($N\le 7$), find the total number of paths starting from the top-left corner and ending at the bottom-left corner that visit every cell. Although it is a single path, because the start and end points are fixed, it can be transformed into a single circuit problem.

??? note "Practice Problem [POJ 1739] Tony's Tour](http://poj.org/problem?id=1739)"
    Problem Statement: An $N\times M$ chessboard, find the total number of paths starting from the bottom-left corner and ending at the bottom-right corner that visit every cell, where some positions contain obstacles.

??? note "Practice Problem [USACO 6.1.1] Postal Vans](https://vjudge.net/problem/UVALive-2738)"
    Problem Statement: Find the number of ways to cover a $4\times N$ chessboard with a directed circuit, requiring high-precision arithmetic.

??? note "Practice Problem [HNOI 2007] Magical Amusement Park](https://www.luogu.com.cn/problem/P3190)"
    Problem Statement: Given an $n\times m$ grid graph, each cell has a weight. Find any circuit that maximizes the sum of weights visited.

??? note "Practice Problem [ProjectEuler 393] Migrating ants](https://projecteuler.net/problem=393)"
    Problem Statement: Cover an $n\times n$ square grid with multiple circuits. A scheme with $m$ circuits contributes $2^m$ to the answer. Find the sum of contributions of all schemes.

### A Single Path

#### Example Problem

???+ note "Example Problem [「ZOJ 3213」Beautiful Meadow](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?page=22&problemSetProblemId=91827367895)"
    Problem Statement: Given an $N\times M$ grid ($N, M \le 8$) where each cell has a weight, find a path that maximizes the sum of weights of the cells covered by the path.

This problem is a standard single-path problem. In single-path problems, there will still be independent plugs that cannot be paired within the encoded states. We need to additionally discuss the generation, merging, and disappearance of independent plugs in the state transition function. The generation and disappearance of independent plugs correspond to the endpoints of the path, so such events will not occur more than twice (once generated and once disappeared, or twice generated and then merged), otherwise, the final result will definitely contain multiple connected components.

We need to record the total number of times such events occur in the state. This information can be encoded into the state (note that when adjusting the contour, this additional information does not need to roll along), or we can add an extra dimension outside the `hashTable` array. In the sample program below, we choose the latter approach.

#### State Transitions

???+ note "Code Implementation"
    ```cpp
    REP(i, n) {
      REP(j, m) {
        checkMax(ans, A[i][j]);  // Handle the case of a single cell separately
        if (!A[i][j]) continue;  // If there is an obstacle, skip. Note that the state array does not need rolling here
        swap(H0, H1);
        REP(c, 3)
        H1[c].clear();  // c represents the total number of generation and disappearance events, at most 2
        REP(c, 3) REP(ii, H0[c].sz) {
          decode(H0[c].state[ii]);
          d = H0[c].key[ii] + A[i][j];
          int lt = b[j], up = b[j + 1];
          bool dn = A[i + 1][j], rt = A[i][j + 1];
          if (lt && up) {
            if (lt == up) {  // In a single-path problem, we cannot merge identical plugs.
              // Cannot deploy here...
            } else {  // There may be independent plugs involved in the merge, but the same code snippet can handle it
              REP(i, m + 1) if (b[i] == lt) b[i] = up;
              push(c, j, 0, 0);
            }
          } else if (lt || up) {
            int t = lt | up;
            if (dn) {
              push(c, j, t, 0);
            }
            if (rt) {
              push(c, j, 0, t);
            }
            // A plug disappears: if it is an independent plug, it means disappearance; if it is a paired plug, it is equivalent to generating an independent plug.
            // Either type of event requires c + 1.
            if (c < 2) {
              push(c + 1, j, 0, 0);
            }
          } else {
            d -= A[i][j];
            H1[c].push(H0[c].state[ii]);
            d += A[i][j];    // Skip plug generation, full coverage is not required in this problem
            if (dn && rt) {  // Generate a pair of plugs
              push(c, j, m, m);
            }
            if (c < 2) {  // Generate an independent plug
              if (dn) {
                push(c + 1, j, m, 0);
              }
              if (rt) {
                push(c + 1, j, 0, m);
              }
            }
          }
        }
      }
      REP(c, 3) H1[c].roll();  // End of row, adjust contour line
    }
    ```

??? note "Example Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    using namespace std;

    template <class T>
    bool checkMax(T &a, const T b) {
      return a < b ? a = b, true : false;
    }

    constexpr int N = 8, M = 8;
    constexpr int offset = 3, mask = (1 << offset) - 1;
    int A[N + 1][M + 1];
    int n, m;
    int ans, d;
    constexpr int MaxSZ = 16796, Prime = 9973;

    struct hashTable {
      int head[Prime], next[MaxSZ], sz;
      int state[MaxSZ];
      int key[MaxSZ];

      void clear() {
        sz = 0;
        memset(head, -1, sizeof(head));
      }

      void push(int s) {
        int x = s % Prime;
        for (int i = head[x]; ~i; i = next[i]) {
          if (state[i] == s) {
            checkMax(key[i], d);
            return;
          }
        }
        state[sz] = s, key[sz] = d;
        next[sz] = head[x];
        head[x] = sz++;
      }

      void roll() {
        for (int i = 0; i < sz; i++) state[i] <<= offset;
      }
    } H[2][3], *H0, *H1;

    int b[M + 1], bb[M + 1];

    int encode() {
      int s = 0;
      memset(bb, -1, sizeof(bb));
      int bn = 1;
      bb[0] = 0;
      for (int i = m; i >= 0; --i) {
        if (!~bb[b[i]]) bb[b[i]] = bn++;
        s <<= offset;
        s |= bb[b[i]];
      }
      return s;
    }

    void decode(int s) {
      for (int i = 0; i < m + 1; i++) {
        b[i] = s & mask;
        s >>= offset;
      }
    }

    void push(int c, int j, int dn, int rt) {
      b[j] = dn;
      b[j + 1] = rt;
      H1[c].push(encode());
    }

    void init() {
      cin >> n >> m;
      H0 = H[0], H1 = H[1];
      for (int c = 0; c < 3; c++) H1[c].clear();
      d = 0;
      H1[0].push(0);
      memset(A, 0, sizeof(A));
      for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) cin >> A[i][j];
    }

    void solve() {
      ans = 0;
      for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
          checkMax(ans, A[i][j]);  // Handle the case of a single cell separately
          if (!A[i][j]) continue;  // If there is an obstacle, skip. Note that the state array does not need rolling here
          swap(H0, H1);
          for (int c = 0; c < 3; c++)
            H1[c].clear();  // c represents the total number of generation and disappearance events, at most 2
          for (int c = 0; c < 3; c++)
            for (int ii = 0; ii < H0[c].sz; ii++) {
              decode(H0[c].state[ii]);
              d = H0[c].key[ii] + A[i][j];
              int lt = b[j], up = b[j + 1];
              bool dn = A[i + 1][j], rt = A[i][j + 1];
              if (lt && up) {
                if (lt == up) {  // In a single-path problem, we cannot merge identical plugs.
                  // Cannot deploy here...
                } else {  // There may be independent plugs involved in the merge, but the same code snippet can handle it
                  for (int i = 0; i < m + 1; i++)
                    if (b[i] == lt) b[i] = up;
                  push(c, j, 0, 0);
                }
              } else if (lt || up) {
                int t = lt | up;
                if (dn) {
                  push(c, j, t, 0);
                }
                if (rt) {
                  push(c, j, 0, t);
                }
                // A plug disappears: if it is an independent plug, it means disappearance; if it is a paired plug, it is equivalent to generating an independent plug.
                // Either type of event requires c + 1.
                if (c < 2) {
                  push(c + 1, j, 0, 0);
                }
              } else {
                d -= A[i][j];
                H1[c].push(H0[c].state[ii]);
                d += A[i][j];  // Skip plug generation, full coverage is not required in this problem
                if (dn && rt) {  // Generate a pair of plugs
                  push(c, j, m, m);
                }
                if (c < 2) {  // Generate an independent plug
                  if (dn) {
                    push(c + 1, j, m, 0);
                  }
                  if (rt) {
                    push(c + 1, j, 0, m);
                  }
                }
              }
            }
        }
        for (int c = 0; c < 3; c++) H1[c].roll();  // End of row, adjust contour line
      }
      for (int ii = 0; ii < H1[2].sz; ii++) checkMax(ans, H1[2].key[ii]);
      cout << ans << endl;
    }

    int main() {
      int T;
      cin >> T;
      while (T--) {
        init();
        solve();
      }
    }
    ```

#### Practice Problems

??? note "Practice Problem [「BZOJ 2310」ParkII](https://hydro.ac/p/bzoj-P2310)"
    Problem Statement: Given an $m\times n$ chessboard, where each grid cell has a weight, find a path coverage that maximizes the sum of weights of the points passed by the path.

??? note "Practice Problem [「NOI 2010 Day2」Travel Route](https://www.luogu.com.cn/problem/P1933)"
    Problem Statement: Given an $n\times m$ chessboard, where each cell has a 01 weight $T[x][y]$, find a path coverage satisfying:
    
    - The $i$-th visited grid cell $(x, y)$ satisfies $T[x][y] = L[i]$
    - One end of the path is on the boundary of the chessboard
    
    Find the number of feasible solutions.

## Coloring Model

In addition to path models, there is another common model that requires coloring the chessboard, treating adjacent nodes of the same color as connected. In path-type problems, we enumerate the direction of the current path during state transitions, whereas in coloring-type problems, we enumerate what color to paint the current node. In the coloring model, nodes with the same connectivity in the state may be more than two. But overall, it is still largely similar. Let us look at a classic example problem.

### Example Problem 「UVa 10572」Black & White

???+ note "Example Problem [「UVa 10572」Black & White](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=1513)"
    Problem Statement: Perform black and white coloring on uncolored grid cells within an $N\times M$ chessboard, requiring that all black regions and white regions are connected, and no $2\times 2$ subrectangle has the exact same color (for example, the situation in the figure below is illegal). Find the number of legal solutions and construct one legal solution.
    
    ![black\_and\_white1](./images/black_and_white1.svg)

### State Encoding

Let's first consider state encoding. Without considering connectivity, this is simply [SGU 197. Nice Patterns Strike Back](https://codeforces.com/problemsets/acmsguru/problem/99999/197), which can be easily solved directly using [Bitmask DP](./state.md). Now we need to reflect both color and connectivity information in the state. Inspecting the state at each position on the contour, every `Offset` bits of the binary representation describe a position on the contour. Since there are only two colors, black and white, we use the parity of the lowest bit to represent the color, and the remaining parts to represent connectivity.

Consider the nodes above the first row and the nodes to the left of the first column. To avoid special cases, we can introduce a third color to distinguish them. Here we observe that the connectivity information of these boundary states must be $0$, so no extra encoding for a third color is needed.

In path problems, our contour consists of $m$ up-plugs and $1$ left-plug. In this problem, since we also need to determine whether the $2\times 2$ subrectangle with the current cell as its bottom-right corner is legal, we need to record the color of the top-left cell. Therefore, the length of the contour remains $m+1$.

Such an encoding scheme still retains a lot of redundant information (connected regions must have the same color, and the top-left cell only needs color information rather than connectivity), but since hash tables and minimum representation are already used, the impact on time complexity is small. To reduce programming pressure, we will not refine it further.

In the worst-case scenario (such as alternating black and white in the first row), the connectivity information of each plug is different, so we need $4$ binary bits to record connectivity, plus the color information, making the `Offset` for this problem $5$ bits.

???+ note "Code Implementation"
    ```cpp
    constexpr int Offset = 5, Mask = (1 << Offset) - 1;
    int c[N + 2];
    int b[N + 2], bb[N + 3];
    
    T_state encode() {
      T_state s = 0;
      memset(bb, -1, sizeof(bb));
      int bn = 1;
      bb[0] = 0;
      for (int i = m; i >= 0; --i) {
    #define bi bb[b[i]]
        if (!~bi) bi = bn++;
        s <<= Offset;
        s |= (bi << 1) | c[i];
      }
      return s;
    }
    
    void decode(T_state s) {
      REP(i, m + 1) {
        b[i] = s & Mask;
        c[i] = b[i] & 1;
        b[i] >>= 1;
        s >>= Offset;
      }
    }
    ```

### Hand-Written Hash Table

Since we need to construct any arbitrary solution, we need to add an array field `pre[]` to our hash table here to record any predecessor of each state in the previous stage.

???+ note "Code Implementation"
    ```cpp
    constexpr int Prime = 9979, MaxSZ = 1 << 20;
    
    template <class T_state, class T_key>
    struct hashTable {
      int head[Prime];
      int next[MaxSZ], sz;
      T_state state[MaxSZ];
      T_key key[MaxSZ];
      int pre[MaxSZ];
    
      void clear() {
        sz = 0;
        memset(head, -1, sizeof(head));
      }
    
      void push(T_state s, T_key d, T_state u) {
        int x = s % Prime;
        for (int i = head[x]; ~i; i = next[i]) {
          if (state[i] == s) {
            key[i] += d;
            return;
          }
        }
        state[sz] = s, key[sz] = d, pre[sz] = u;
        next[sz] = head[x], head[x] = sz++;
      }
    
      void roll() { REP(ii, sz) state[ii] <<= Offset; }
    };
    
    hashTable<T_state, T_key> _H, H[N][N], *H0, *H1;
    ```

### Solution Reconstruction

With the above information, we can easily reconstruct the solution. First, traverse the states in the current hash table. If the number of connected components does not exceed $2$, count it towards the number of solutions. If the number of solutions is not $0$, we use the `pre` array in reverse order to construct the solution. Note that at the end of each row, because we performed the `Roll()` operation, the color needs to take `c[j+1]`.

???+ note "Code Implementation"
    ```cpp
    void print() {
      T_key z = 0;
      int u;
      REP(i, H1->sz) {
        decode(H1->state[i]);
        if (*max_element(b + 1, b + m + 1) <= 2) {
          z += H1->key[i];
          u = i;
        }
      }
      cout << z << endl;
      if (z) {
        DWN(i, n, 0) {
          B[i][m] = 0;
          DWN(j, m, 0) {
            decode(H[i][j].state[u]);
            int cc = j == m - 1 ? c[j + 1] : c[j];
            B[i][j] = cc ? 'o' : '#';
            u = H[i][j].pre[u];
          }
        }
        REP(i, n) puts(B[i]);
      }
      puts("");
    }
    ```

### State Transitions

Let us denote:

- `cc`: the color of the cell currently being colored
- `lf`: the color of the left cell
- `up`: the color of the upper cell
- `lu`: the color of the top-left cell

We use $-1$ to indicate that a color does not exist. Next, we discuss state transitions, which fall into three categories: merging, inheritance, and generation:

???+ note "State Transitions - Code"
    ```cpp
    void trans(int i, int j, int u, int cc) {
      decode(H0->state[u]);
      int lf = j ? c[j - 1] : -1, lu = b[j] ? c[j] : -1,
          up = b[j + 1] ? c[j + 1] : -1;  // No color is also a kind of color!
      if (lf == cc && up == cc) {         // Merge
        if (lu == cc) return;             // Case where 2x2 subrectangles are identical
        int lf_b = b[j - 1], up_b = b[j + 1];
        REP(i, m + 1) if (b[i] == up_b) { b[i] = lf_b; }
        b[j] = lf_b;
      } else if (lf == cc || up == cc) {  // Inherit
        if (lf == cc)
          b[j] = b[j - 1];
        else
          b[j] = b[j + 1];
      } else {                                             // Generate
        if (i == n - 1 && j == m - 1 && lu == cc) return;  // Special case handling
        b[j] = m + 2;
      }
      c[j] = cc;
      if (!ok(i, j, cc)) return;  // Check if generating a closed connected component leads to invalidity
      H1->push(encode(), H0->key[u], u);
    }
    ```

For the last case, it should be noted that if a closed connected region has already been generated, we can no longer use its color for coloring, otherwise this color would appear in two connected components. It seems we need to additionally record this event; you can refer to the approach in [「ZOJ 3213」Beautiful Meadow](#example-problem_2) by opening an extra dimension to record this event. However, taking advantage of the special properties of this problem, we can also handle it via a special check.

???+ note "Special Check - Code"
    ```cpp
    bool ok(int i, int j, int cc) {
      if (cc == c[j + 1]) return true;
      int up = b[j + 1];
      if (!up) return true;
      int c1 = 0, c2 = 0;
      REP(i, m + 1) if (i != j + 1) {
        if (b[i] == b[j + 1]) {  // Same connectivity implies same color
          assert(c[i] == c[j + 1]);
        }
        if (c[i] == c[j + 1] && b[i] == b[j + 1]) ++c1;
        if (c[i] == c[j + 1]) ++c2;
      }
      if (!c1) {               // If a new closed connected component is generated
        if (c2) return false;  // If there is still the same color on the contour line
        if (i < n - 1 || j < m - 2) return false;
      }
      return true;
    }
    ```

Let's discuss further the case where a connected component disappears. After coloring each cell, if no other cell is connected to the cell above it, a closed connected component will be formed. This event can only occur in the last two columns of the last row; otherwise, to prevent $2\times 2$ same-color connected blocks from appearing later, this color will inevitably appear again, except for the following case:

    2 2
    o#
    #o

We handle this case with a special check, allowing us to be lazy and avoid recording whether a closed connected component has been generated previously in this problem.

??? note "Example Code"
    ```cpp
    #include <algorithm>
    #include <cassert>
    #include <cstring>
    #include <iostream>
    using namespace std;
    using T_state = long long;
    using T_key = int;
    constexpr int N = 8;
    int n, m;
    char A[N + 1][N + 1], B[N + 1][N + 1];
    constexpr int Offset = 5, Mask = (1 << Offset) - 1;
    int c[N + 2];
    int b[N + 2], bb[N + 3];

    T_state encode() {
      T_state s = 0;
      memset(bb, -1, sizeof(bb));
      int bn = 1;
      bb[0] = 0;
      for (int i = m; i >= 0; --i) {
        if (!~bb[b[i]]) bb[b[i]] = bn++;
        s <<= Offset;
        s |= (bb[b[i]] << 1) | c[i];
      }
      return s;
    }

    void decode(T_state s) {
      for (int i = 0; i < m + 1; i++) {
        b[i] = s & Mask;
        c[i] = b[i] & 1;
        b[i] >>= 1;
        s >>= Offset;
      }
    }

    constexpr int Prime = 9979, MaxSZ = 1 << 20;

    template <class T_state, class T_key>
    struct hashTable {
      int head[Prime];
      int next[MaxSZ], sz;
      T_state state[MaxSZ];
      T_key key[MaxSZ];
      int pre[MaxSZ];

      void clear() {
        sz = 0;
        memset(head, -1, sizeof(head));
      }

      void push(T_state s, T_key d, T_state u) {
        int x = s % Prime;
        for (int i = head[x]; ~i; i = next[i]) {
          if (state[i] == s) {
            key[i] += d;
            return;
          }
        }
        state[sz] = s, key[sz] = d, pre[sz] = u;
        next[sz] = head[x], head[x] = sz++;
      }

      void roll() {
        for (int ii = 0; ii < sz; ii++) state[ii] <<= Offset;
      }
    };

    hashTable<T_state, T_key> _H, H[N][N], *H0, *H1;

    bool ok(int i, int j, int cc) {
      if (cc == c[j + 1]) return true;
      int up = b[j + 1];
      if (!up) return true;
      int c1 = 0, c2 = 0;
      for (int i = 0; i < m + 1; i++)
        if (i != j + 1) {
          if (b[i] == b[j + 1]) {  // Same connectivity implies same color
            assert(c[i] == c[j + 1]);
          }
          if (c[i] == c[j + 1] && b[i] == b[j + 1]) ++c1;
          if (c[i] == c[j + 1]) ++c2;
        }
      if (!c1) {               // If a new closed connected component is generated
        if (c2) return false;  // If there is still the same color on the contour line
        if (i < n - 1 || j < m - 2) return false;
      }
      return true;
    }

    void trans(int i, int j, int u, int cc) {
      decode(H0->state[u]);
      int lf = j ? c[j - 1] : -1, lu = b[j] ? c[j] : -1,
          up = b[j + 1] ? c[j + 1] : -1;  // No color is also a kind of color!
      if (lf == cc && up == cc) {         // Merge
        if (lu == cc) return;             // Case where 2x2 subrectangles are identical
        int lf_b = b[j - 1], up_b = b[j + 1];
        for (int i = 0; i < m + 1; i++)
          if (b[i] == up_b) {
            b[i] = lf_b;
          }
        b[j] = lf_b;
      } else if (lf == cc || up == cc) {  // Inherit
        if (lf == cc)
          b[j] = b[j - 1];
        else
          b[j] = b[j + 1];
      } else {                                             // Generate
        if (i == n - 1 && j == m - 1 && lu == cc) return;  // Special case handling
        b[j] = m + 2;
      }
      c[j] = cc;
      if (!ok(i, j, cc)) return;  // Check if generating a closed connected component leads to invalidity
      H1->push(encode(), H0->key[u], u);
    }

    void init() {
      cin >> n >> m;
      for (int i = 0; i < n; i++) cin >> A[i];
    }

    void solve() {
      H1 = &_H, H1->clear(), H1->push(0, 1, 0);
      for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
          H0 = H1, H1 = &H[i][j], H1->clear();
          for (int u = 0; u < H0->sz; u++) {
            if (A[i][j] == '.' || A[i][j] == '#') trans(i, j, u, 0);
            if (A[i][j] == '.' || A[i][j] == 'o') trans(i, j, u, 1);
          }
        }
        H1->roll();
      }
    }

    void print() {
      T_key z = 0;
      int u;
      for (int i = 0; i < H1->sz; i++) {
        decode(H1->state[i]);
        if (*max_element(b + 1, b + m + 1) <= 2) {
          z += H1->key[i];
          u = i;
        }
      }
      cout << z << endl;
      if (z) {
        for (int i = n - 1; i >= 0; i--) {
          B[i][m] = 0;
          for (int j = m - 1; j >= 0; j--) {
            decode(H[i][j].state[u]);
            int cc = j == m - 1 ? c[j + 1] : c[j];
            B[i][j] = cc ? 'o' : '#';
            u = H[i][j].pre[u];
          }
        }
        for (int i = 0; i < n; i++) cout << B[i] << '\n';
      }
      cout << '\n';
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int T;
      cin >> T;
      while (T--) {
        init();
        solve();
        print();
      }
    }
    ```

### Practice Problems

??? note "Practice Problem [「Topcoder SRM 312. Div1 Hard」CheapestIsland](https://archive.topcoder.com/ProblemStatement/pm/6482)"
    Problem Statement: Given a grid graph where each cell has a weight, find the connected component with the minimum sum of weights.

??? note "Practice Problem [「JLOI 2009」Mysterious Creature](https://www.luogu.com.cn/problem/P3886)"
    Problem Statement: Given a grid graph where each cell has a weight, find the connected component with the maximum sum of weights.

??? note "Practice Problem [「AtCoder Beginner Contest 211. Problem E」Red Polyomino](https://atcoder.jp/contests/abc211/tasks/abc211_e)"
    Problem Statement: Given an $N\times N$ chessboard graph, where each cell is initially black or white. You can choose exactly $K$ white cells and paint them red. Find how many coloring schemes satisfy the condition that the red cells form a connected component.

## Graph Theory Models

???+ note "Example Problem [「NOI 2007 Day2」Spanning Tree Counting](https://www.luogu.com.cn/problem/P2109)"
    Problem Statement: Spanning tree counting for a special class of graphs, where each node is connected by an edge to exactly its first $k$ preceding nodes.

???+ note "Example Problem [「2015 ACM-ICPC Asia Shenyang Regional Contest - Problem E」Efficient Tree](https://acm.hdu.edu.cn/showproblem.php?pid=5513)"
    Problem Statement: Given an $N\times M$ grid graph and the edge weights between adjacent 4-connected cells.
    For a spanning tree, the score of each node is $1 + [\text{there is an edge pointing upwards}] + [\text{there is an edge pointing to the left}]$.
    The score of the spanning tree is the product of the scores of all nodes.
    
    You need to find: the sum of edge weights of the minimum spanning tree, and the sum of scores of all minimum spanning trees.
    ($n\le 800, m\le 7$)

## Practical Section

### Example Problem

???+ note "Example Problem [«HDU 4113» Construct the Great Wall](https://acm.hdu.edu.cn/showproblem.php?pid=4113)"
    Problem Statement: Construct a set of loops in an $N\times M$ grid to partition all `x` and `o` characters.

There is a class of plug DP problems that require us to construct a set of walls on a grid to separate certain elements on the board. We can call these wall-building problems. Such problems can be viewed either as coloring models or as path models.

![greatwall](./images/greatwall.svg)

In this problem, if viewed as a coloring model, we not only need to additionally discuss the perimeter of the colored region, but also need to determine illegal cases caused by touching at corners (Figure 2). Furthermore, unlike [«UVa 10572» Black & White](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=1513), this problem requires the walls to be simple polygons, so the following cross-shaped or figure-eight-like configuration is illegal.

    3 3
    ooo
    oxo
    ooo

Therefore, we use a path model, transforming it into [a single loop](#a-single-circuit) to handle.

We perform DP along the grid intersections (thus the width and height need to be increased by $1$). During each transition, we need to ensure that all `x` are outside the loop and all `o` are inside the loop. Thus, we also need to maintain whether the current position is inside the loop. We can either add a dimension to the state to record this information, or directly count the parity of the number of down-plugs that appeared up to this position (ray-casting algorithm).

??? note "Example Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    using namespace std;
    #define REP(i, n) for (int i = 0; i < n; ++i)
    
    template <class T>
    bool checkMin(T &a, const T b) {
      return b < a ? a = b, true : false;
    }
    
    constexpr int N = 10, M = N;
    constexpr int offset = 3, mask = (1 << offset) - 1;
    int n, m;
    int d;
    constexpr int INF = 0x3f3f3f3f;
    int b[M + 1], bb[M + 1];
    
    int encode() {
      int s = 0;
      memset(bb, -1, sizeof(bb));
      int bn = 1;
      bb[0] = 0;
      for (int i = m; i >= 0; --i) {
    #define bi bb[b[i]]
        if (!~bi) bi = bn++;
        s <<= offset;
        s |= bi;
      }
      return s;
    }
    
    void decode(int s) {
      REP(i, m + 1) {
        b[i] = s & mask;
        s >>= offset;
      }
    }
    
    constexpr int MaxSZ = 16796, Prime = 9973;
    
    struct hashTable {
      int head[Prime], next[MaxSZ], sz;
      int state[MaxSZ];
      int key[MaxSZ];
    
      void clear() {
        sz = 0;
        memset(head, -1, sizeof(head));
      }
    
      void push(int s) {
        int x = s % Prime;
        for (int i = head[x]; ~i; i = next[i]) {
          if (state[i] == s) {
            checkMin(key[i], d);
            return;
          }
        }
        state[sz] = s, key[sz] = d;
        next[sz] = head[x];
        head[x] = sz++;
      }
    
      void roll() { REP(i, sz) state[i] <<= offset; }
    } H[2], *H0, *H1;
    
    char A[N + 1][M + 1];
    
    void push(int i, int j, int dn, int rt) {
      b[j] = dn;
      b[j + 1] = rt;
      if (A[i][j] != '.') {
        bool bad = A[i][j] == 'o';
        REP(jj, j + 1) if (b[jj]) bad ^= 1;
        if (bad) return;
      }
      H1->push(encode());
    }
    
    int solve() {
      cin >> n >> m;
      int ti, tj;
      REP(i, n) {
        scanf("%s", A[i]);
        REP(j, m) if (A[i][j] == 'o') ti = i, tj = j;
        A[i][m] = '.';
      }
      REP(j, m + 1) A[n][j] = '.';
      ++n, ++m, ++ti, ++tj;
      H0 = H, H1 = H + 1;
      H1->clear();
      d = 0;
      H1->push(0);
      int z = INF;
      REP(i, n) {
        REP(j, m) {
          swap(H0, H1);
          H1->clear();
          REP(ii, H0->sz) {
            decode(H0->state[ii]);
            d = H0->key[ii] + 1;
            int lt = b[j], up = b[j + 1];
            bool dn = i != n - 1, rt = j != m - 1;
            if (lt && up) {
              if (lt == up) {
                int cnt = 0;
                REP(i, m + 1) if (b[i])++ cnt;
                if (cnt == 2 && i == ti && j == tj) {
                  checkMin(z, d);
                }
              } else {
                REP(i, m + 1) if (b[i] == lt) b[i] = up;
                push(i, j, 0, 0);
              }
            } else if (lt || up) {
              int t = lt | up;
              if (dn) {
                push(i, j, t, 0);
              }
              if (rt) {
                push(i, j, 0, t);
              }
            } else {
              --d;
              push(i, j, 0, 0);
              ++d;
              if (dn && rt) {
                push(i, j, m, m);
              }
            }
          }
        }
        H1->roll();
      }
      if (z == INF) z = -1;
      return z;
    }
    
    int main() {
      int T;
      cin >> T;
      for (int Case = 1; Case <= T; ++Case) {
        printf("Case #%d: %d\n", Case, solve());
      }
    }
    ```

### Practice Problems

??? note "Practice Problem [«SCOI 2011» Floor](https://www.luogu.com.cn/problem/P3272)"
    Problem Statement: There are some obstacles at certain positions on an $r\times c$ grid. Find the number of ways to pave all unblocked cells using L-shaped tiles.

??? note "Practice Problem [«HDU 4796» Winter's Coming](https://acm.hdu.edu.cn/showproblem.php?pid=4796)"
    Problem Statement: Perform black, white, and gray coloring on the uncolored grid points within an $N\times M$ board. It is required that all black regions and white regions are connected, and the black regions and white regions are respectively connected to the top and bottom boundaries of the board, while the black regions and white regions cannot be adjacent to each other. Each cell has a corresponding cost. Find a coloring scheme that minimizes the cost of the gray regions.
    
    ![4796](./images/4796.jpg)

??? note "Practice Problem [«ZOJ 2125» Rocket Mania](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?page=11&problemSetProblemId=91827365624)"
    Problem Statement: Each cell on a $9\times 6$ map contains a type of pipe (`-`, `T`, `L`, `+`, or none). The pipes can be rotated by 0°, 90°, 180°, or 270°. Find the maximum number of rows on the right boundary of the map that can be connected to the left boundary of row X through the pipes.

??? note "Practice Problem [«ZOJ 2126» Rocket Mania Plus](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?page=11&problemSetProblemId=91827365625)"
    Problem Statement: Each cell on a $9\times 6$ map contains a type of pipe (`-`, `T`, `L`, `+`, or none). The pipes can be rotated by 0°, 90°, 180°, or 270°. Find the maximum number of rows on the right boundary of the map that can be connected to the left boundary through the pipes.

??? note "Practice Problem [«World Finals 2009/2010 Harbin» Channel](https://qoj.ac/problem/13134)"
    Problem Statement: On a grid map where `.` represents open space and `#` represents stones, find the longest path satisfying:
    
    1. The starting point is in the top-left corner, and the ending point is in the bottom-right corner.
    2. It cannot pass through stones.
    3. The path itself cannot form a ring in the sense of 8-connectivity (meaning it cannot touch even at corners).

??? note "Practice Problem [«HDU 3958» Tower Defence](https://acm.hdu.edu.cn/showproblem.php?pid=3958)"
    Problem Statement: This can be transformed into finding a non-touching longest path from $\mathit{S}$ to $\mathit{T}$, where they are allowed to touch at corners.

??? note "Practice Problem [«UVa 10531» Maze Statistics](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=1472)"
    Problem Statement: There is an $N\times M$ graph, where each cell independently has a probability $\mathit{p}$ of becoming an obstacle. You need to walk from the top-left corner of the maze to the bottom-right corner. Find the probability of each cell being an obstacle in a **solvable maze (i.e., the start and end points are 4-connected)**. ($N \le 5$, $M \le 6$)

??? note "Practice Problem [«Aizu 2452» Pipeline Plans](https://judge.u-aizu.ac.jp/onlinejudge/description.jsp?id=2452)"
    Problem Statement: There are 12 types of pattern tiles, with the quantity of each type given. They are required to be paved onto a rectangular floor that can be viewed as an $R\times C$ grid graph, with one tile per cell, such that the center of the top-left cell is connected to the center of the bottom-right cell via the lines on the tile patterns. $(2 \le R \times C \le 15)$
    
    ![](./images/plug-tiles.svg)

??? note "Practice Problem [«SDOI 2014» Circuit Board](https://www.luogu.com.cn/problem/P3314)"
    Problem Statement: An $N\times M$ circuit board has some positions as obstacles that wires cannot pass through. Given $K$ pairs of cells, it is required that each pair of cells is connected by a wire, and the wires do not intersect each other (allowing one wire to enter the current cell from the top boundary and leave from the left boundary, while another wire can enter the cell from the bottom boundary and leave from the right boundary). Treating wires as undirected edges, find the minimum total wire length and the number of valid schemes satisfying the requirements.

??? note "Practice Problem [«SPOJ CAKE3» Delicious Cake](https://www.spoj.com/problems/CAKE3)"
    Problem Statement: A cake can be viewed as an $N\times M$ grid. Now, cut the cake into several pieces along the grid lines. How many different cutting methods are there? Two cutting methods are considered the same if and only if each resulting piece of cake has the same shape and is in the same position. ($\min(N,M) \le 5, \max(N,M) \le 130$)

## References and Notes

Plug DP problems usually have high coding difficulty and complex case analysis, making them a relatively [niche area](https://github.com/OI-wiki/libs/blob/master/topic/7-%E7%8E%8B%E5%A4%A9%E6%87%BF-%E8%AE%BA%E5%81%8F%E9%A2%98%E7%9A%84%E5%8D%B1%E5%AE%B3.ppt) in OI/ACM. The most classic material on this topic is the 2008 National टीम Training Camp paper by [Danqi Chen](https://www.cs.princeton.edu/~danqic/) — [Dynamic Programming Problems Based on Connectivity State Compression](https://github.com/AngelKitty/review_the_national_post-graduate_entrance_examination/tree/master/books_and_notes/professional_courses/data_structures_and_algorithms/sources/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2008%E8%AE%BA%E6%96%87%E9%9B%86/%E9%99%88%E4%B8%B9%E7%90%A6%E3%80%8A%E5%9F%BA%E4%BA%8E%E8%BF%9E%E9%80%9A%E6%80%A7%E7%8A%B6%E6%80%81%E5%8E%8B%E7%BC%A9%E7%9A%84%E5%8A%A8%E6%80%81%E8%A7%84%E5%88%92%E9%97%AE%E9%A2%98%E3%80%8B). Additionally, `notonlysuccess` from HDU wrote two progressive thematic tutorial blogs in 2011, which are also rare and valuable resources, though they now require excavation in the Web Archive.

-   [notonlysuccess, [Topic Series] Plug DP](https://web.archive.org/web/20110815044829/http://www.notonlysuccess.com/?p=625)
-   [notonlysuccess, [Complete Edition] Plug DP](https://web.archive.org/web/20111007185146/http://www.notonlysuccess.com/?p=931)

### Domino Tiling

[HDU 1400 "Mondriaan's Dream"](https://acm.hdu.edu.cn/showproblem.php?pid=1400) also appears in [*Introduction to Competitive Programming: Training Guide*](../contest/resources.md#books) and serves as an example problem in the section "Dynamic Programming on Profiles". [Domino Tiling](https://en.wikipedia.org/wiki/Domino_tiling) is a classic set of mathematical problems. By slightly modifying the constraints, one can obtain subproblems of varying difficulties that require different algorithms to solve.

When $m=2$ is restricted, domino tiling is equivalent to the Fibonacci sequence. [*Concrete Mathematics*](https://www.csie.ntu.edu.tw/~r97002/temp/Concrete%20Mathematics%202e.pdf) uses this problem to introduce the Fibonacci sequence and derives its analytical solution using multiple methods.

When $m\le 10, n\le 10^9$, the transition equations can be preprocessed into matrix form, and [matrix multiplication can be used for acceleration](http://www.matrix67.com/blog/archives/276).

![domino\_v2\_transform\_matrix](./images/domino_v2_transform_matrix.svg)

When $n, m\le 100$, the [FKT Algorithm](https://en.wikipedia.org/wiki/FKT_algorithm) can be used to compute the number of perfect matchings of its corresponding planar graph.

-   [51nod 1031: Domino Tiling](https://www.51nod.com/Html/Challenge/Problem.html#problemId=1031)
-   [51nod 1033: Domino Tiling V2](https://www.51nod.com/Html/Challenge/Problem.html#problemId=1033)|[Vijos 1194: Domino](https://vijos.org/p/1194)
-   [51nod 1034: Domino Tiling V3](https://www.51nod.com/Html/Challenge/Problem.html#problemId=1034)|[Ural 1594: Aztec Treasure](https://acm.timus.ru/problem.aspx?space=1&num=1594)
-   [Wolfram MathWorld, Chebyshev Polynomial of the Second Kind](https://mathworld.wolfram.com/ChebyshevPolynomialoftheSecondKind.html)

### A Single Path

"A Single Path" is a special case of the [Hamiltonian Path](https://en.wikipedia.org/wiki/Hamiltonian_path) problem on [Grid Graphs](https://mathworld.wolfram.com/GridGraph.html). The decision problem of finding a Hamiltonian path is an important member of the [NP-complete](https://en.wikipedia.org/wiki/NP-completeness) family.
