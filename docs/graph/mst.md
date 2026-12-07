author: Chrogeek, Enter-tainer, HeRaNO, Ir1d, Marcythm, ShadowsEpic, StudyingFather, Xeonacid, bear-good, billchenchina, diauweb, diauweb, greyqz, kawa-yoiko, ouuan, partychicken, sshwy, stevebraveman, zhouyuyang2002, renbaoshuo, Hszzzx, y-kx-b, toprise

## Definition

Before reading the following content, please make sure you have read [Graph Theory Concepts](./concept.md) and [Tree Basics](./tree-basic.md), and understand the following definitions:

1. Spanning Subgraph
2. Spanning Tree

We define the **Minimum Spanning Tree** (MST) of an undirected connected graph as a spanning tree with the minimum sum of edge weights.

Note: Only connected graphs have spanning trees. For disconnected graphs, only spanning forests exist.

## Kruskal's Algorithm

Kruskal's algorithm is a common and easy-to-implement minimum spanning tree algorithm invented by Kruskal. The basic idea of this algorithm is to add edges in increasing order of their weights, making it a greedy algorithm.

### Prerequisites

[Disjoint Set Union (DSU)](../ds/dsu.md), [Greedy](../basic/greedy.md), [Graph Storage](./save.md).

### Implementation

Illustration:

![](./images/mst-2.apng)

Pseudocode:

<!--
```pseudo
\begin{algorithm}
\caption{Kruskal}
\begin{algorithmic}
\INPUT{ The edges of the graph $e$ where each element in $e$ is $(u, v, w)$ denoting that there is an edge between $u$ and $v$ weighted $w$. }
\OUTPUT The edges of the MST of the input graph
\STATE $result \gets \varnothing$
\STATE sort $e$ into nondecreasing order by weight $w$
\FOR{each $(u, v, w)$ in the sorted $e$}
    \IF{$u$ \AND $v$ are not connected in the union-find set}
        \STATE connect $u$ \AND $v$ in the union-find set
        \STATE $result \gets result \bigcup (u, v, w)$
    \ENDIF
\ENDFOR
\RETURN $result$
\end{algorithmic}
\end{algorithm}
```
-->

$$
\begin{array}{ll}
1 &  \textbf{Input. } \text{The edges of the graph } e , \text{ where each element in } e \text{ is } (u, v, w) \\
  &  \text{ denoting that there is an edge between } u \text{ and } v \text{ weighted } w . \\
2 &  \textbf{Output. } \text{The edges of the MST of the input graph}.\\
3 &  \textbf{Method. } \\ 
4 &  result \gets \varnothing \\
5 &  \text{sort } e \text{ into nondecreasing order by weight } w \\ 
6 &  \textbf{for} \text{ each } (u, v, w) \text{ in the sorted } e \\ 
7 &  \qquad \textbf{if } u \text{ and } v \text{ are not connected in the union-find set } \\
8 &  \qquad\qquad \text{connect } u \text{ and } v \text{ in the union-find set} \\
9 &  \qquad\qquad  result \gets result\;\bigcup\ \{(u, v, w)\} \\
10 &  \textbf{return }  result
\end{array}
$$

Although the algorithm is simple, it requires appropriate data structures to support it... Specifically, we need to maintain a forest, query whether two nodes are in the same tree, and connect two trees.

Abstractly speaking, we need to maintain a bunch of **sets**, query whether two elements belong to the same set, and merge two sets.

Among these, querying whether two points are connected and connecting two points can be maintained using DSU.

If we use an $O(m\log m)$ sorting algorithm, and a DSU with $O(m\alpha(m, n))$ or $O(m\log n)$ time complexity, we can obtain Kruskal's algorithm with a time complexity of $O(m\log m)$.

### Proof

The idea is very simple: to build a minimum spanning tree, we start with the edge of the smallest weight, and add edges in increasing order of their weights. If adding an edge creates a cycle, we discard that edge, and continue until $n-1$ edges are added, forming a tree.

Proof: Use induction to prove that at any moment, the set of edges chosen by Kruskal's algorithm is contained in some MST.

Base case: At the very beginning of the algorithm, this is obviously true (a minimum spanning tree exists).

Inductive step: Assume it holds at some moment, with the current edge set being $F$, and let $T$ be an MST containing $F$. Consider the next edge $e$ to be added.

If $e$ belongs to $T$, then it holds.

Otherwise, $T+e$ must contain a cycle. Consider another edge $f$ on this cycle that does not belong to $F$ (at least one such edge exists).

First, the weight of $f$ cannot be smaller than that of $e$, otherwise $f$ would have been selected before $e$.

Then, the weight of $f$ cannot be greater than that of $e$, otherwise $T+e-f$ would be a spanning tree better than $T$.

Therefore, $T+e-f$ contains $F$ and is also a minimum spanning tree, so the induction holds.

### Example Problem

???+ note "[Luogu P1195 Pocket Sky](https://www.luogu.com.cn/problem/P1195)"
    There are $n$ clouds, and you need to connect them into $k$ cotton candies. Connecting cloud $X_i$ and $Y_i$ incurs a cost of $L_i$. Find the minimum total cost.

??? note "Example Code"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;

        int fa[1010];  // Define parent
        int n, m, k;

        struct edge {
          int u, v, w;
        };

        int l;
        edge g[10010];

        void add(int u, int v, int w) {
          l++;
          g[l].u = u;
          g[l].v = v;
          g[l].w = w;
        }

        // Standard Union-Find
        int findroot(int x) { return fa[x] == x ? x : fa[x] = findroot(fa[x]); }

        void Merge(int x, int y) {
          x = findroot(x);
          y = findroot(y);
          fa[x] = y;
        }

        bool cmp(edge A, edge B) { return A.w < B.w; }

        // Kruskal's algorithm
        void kruskal() {
          int tot = 0;  // Store the number of selected edges
          int ans = 0;  // Store the total cost
          for (int i = 1; i <= m; i++) {
            int xr = findroot(g[i].u), yr = findroot(g[i].v);
            if (xr != yr) {        // If parents are different
              Merge(xr, yr);       // Union
              tot++;               // Increment edge count
              ans += g[i].w;       // Increase cost
              if (tot == n - k) {  // Check if the selected edges satisfy k marshmallows
                cout << ans << '\n';
                return;
              }
            }
          }
          cout << "No Answer\n";  // Cannot be connected
        }

        int main() {
          cin >> n >> m >> k;
          if (n == k) {  // Special case handling
            cout << "0\n";
            return 0;
          }
          for (int i = 1; i <= n; i++) {  // Initialize
            fa[i] = i;
          }
          for (int i = 1; i <= m; i++) {
            int u, v, w;
            cin >> u >> v >> w;
            add(u, v, w);  // Add edge
          }
          sort(g + 1, g + m + 1, cmp);  // Sort edges by weight first
          kruskal();
          return 0;
        }
        ```
    
    === "Python"
        ```python
        class Edge:
            def __init__(self, u, v, w):
                self.u = u
                self.v = v
                self.w = w


        fa = [0] * 1010  # Define parent
        g = []


        def add(u, v, w):
            g.append(Edge(u, v, w))


        # Standard Union-Find
        def findroot(x):
            if fa[x] == x:
                return x
            fa[x] = findroot(fa[x])
            return fa[x]


        def Merge(x, y):
            x = findroot(x)
            y = findroot(y)
            fa[x] = y


        # Kruskal's algorithm
        def kruskal():
            tot = 0  # Store the number of selected edges
            ans = 0  # Store the total cost
            for e in g:
                x = findroot(e.u)
                y = findroot(e.v)
                if x != y:  # If parents are different
                    fa[x] = y  # Union
                    tot += 1  # Increment edge count
                    ans += e.w  # Increase cost
                    if tot == n - k:  # Check if the selected edges satisfy k marshmallows
                        print(ans)
                        return
            print("No Answer")  # Cannot be connected


        if __name__ == "__main__":
            n, m, k = map(int, input().split())
            if n == k:  # Special case handling
                print("0")
                exit()
            for i in range(1, n + 1):  # Initialize
                fa[i] = i
            for i in range(1, m + 1):
                u, v, w = map(int, input().split())
                add(u, v, w)  # Add edge
            g.sort(key=lambda edge: edge.w)  # Sort edges by weight first
            kruskal()
        ```
    
    === "Java"
        ```java
        import java.util.Arrays;
        import java.util.Scanner;

        class Edge {
            int u;
            int v;
            int w;

            Edge(int u, int v, int w) {
                this.u = u;
                this.v = v;
                this.w = w;
            }
        }

        public class Main {
            static int[] parent = new int[1010];  // Define parent
            static int m, n, k;  // n represents the number of vertices, m represents the number of edges, k represents the required number of marshmallows

            static Edge[] edges = new Edge[10010];
            static int l;

            static void addEdge(int u, int v, int w) {
                edges[++l] = new Edge(u, v, w);
            }

            // Standard Union-Find
            static int findroot(int x) {
                if (parent[x] != x) {
                    parent[x] = findroot(parent[x]);
                }
                return parent[x];
            }

            static void Merge(int x, int y) {
                x = findroot(x);
                y = findroot(y);
                parent[x] = y;
            }

            static boolean cmp(Edge A, Edge B) {
                return A.w < B.w;
            }

            // Kruskal's algorithm
            static void kruskal() {
                int tot = 0;  // Store the number of selected edges
                int ans = 0;  // Store the total cost

                for (int i = 1; i <= m; i++) {
                    int xr = findroot(edges[i].u);
                    int yr = findroot(edges[i].v);
                    if (xr != yr) {   // If parents are different
                        Merge(xr, yr); // Union
                        tot++; // Increment edge count
                        ans += edges[i].w; // Increase cost
                        if (tot == n - k) {  // Check if the selected edges satisfy k marshmallows
                            System.out.println(ans);
                            return;
                        }
                    }
                }
                System.out.println("No Answer");  // Cannot be connected
            }

            public static void main(String[] args) {
                Scanner scanner = new Scanner(System.in);
                n = scanner.nextInt();
                m = scanner.nextInt();
                k = scanner.nextInt();

                if (n == k) { // Special case handling
                    System.out.println("0");
                    return;
                }

                // Initialize
                for (int i = 1; i <= n; i++) {
                    parent[i] = i;
                }
                for (int i = 1; i <= m; i++) {
                    int u = scanner.nextInt();
                    int v = scanner.nextInt();
                    int w = scanner.nextInt();
                    addEdge(u, v, w);  // Add edge
                }
                Arrays.sort(edges, 1, m + 1, (a, b) -> Integer.compare(a.w, b.w));  // Sort edges by weight first
                kruskal();
                scanner.close();
            }
        }
        ```

## Prim's Algorithm

Prim's algorithm is another common and easy-to-implement minimum spanning tree algorithm. The basic idea of this algorithm is to start from a single node and continuously add points (instead of adding edges like Kruskal's algorithm).

### Implementation

Illustration:

![](./images/mst-3.apng)

Specifically, each time we choose the node with the minimum distance, and use new edges to update the distances of other nodes.

Actually, this is the same as Dijkstra's algorithm: each time we find the point with the minimum distance, which can be done by a brute-force search or maintained using a heap.

The heap-optimized version is similar to the heap-optimized Dijkstra, but if we use a binary heap or other heaps that do not support $O(1)$ decrease-key operations, the complexity is not superior to Kruskal's, and the constant factor is also larger than Kruskal's. Therefore, Kruskal's algorithm is generally used. On dense graphs, especially complete graphs, the complexity of brute-force Prim is better than Kruskal's, but it is **not necessarily** faster in practice.

Brute-force: $O(n^2+m)$.

Binary Heap: $O((n+m) \log n)$.

Fibonacci Heap: $O(n \log n + m)$.

Pseudocode:

$$
\begin{array}{ll}
1 &  \textbf{Input. } \text{The nodes of the graph }V\text{ ; the function }g(u, v)\text{ which}\\
  &  \text{means the weight of the edge }(u, v)\text{; the function }adj(v)\text{ which}\\
  &  \text{means the nodes adjacent to }v.\\
2 &  \textbf{Output. } \text{The sum of weights of the MST of the input graph.} \\
3 &  \textbf{Method.} \\
4 &  result \gets 0 \\
5 & \text{choose an arbitrary node in }V\text{ to be the }root \\
6 &  dis(root)\gets 0 \\
7 &  \textbf{for } \text{each node }v\in(V-\{root\}) \\
8 &  \qquad  dis(v)\gets\infty \\
9 &  rest\gets V \\
10 &  \textbf{while }  rest\ne\varnothing \\
11 &  \qquad cur\gets \text{the node with the minimum }dis\text{ in }rest \\
12 &  \qquad  result\gets result+dis(cur) \\
13 &  \qquad  rest\gets rest-\{cur\} \\
14 &  \qquad  \textbf{for}\text{ each node }v\in adj(cur) \\
15 &  \qquad\qquad  dis(v)\gets\min(dis(v), g(cur, v)) \\
16 &  \textbf{return }  result 
\end{array}
$$

Note: The code above only finds the weight of the minimum spanning tree. If you need to output the actual edges, you also need to record which edge each point's $dis$ value corresponds to.

??? note "Code Implementation"
    ```cpp
    // Prim's algorithm optimized with binary heap.
    #include <cstring>
    #include <iostream>
    #include <queue>
    using namespace std;
    constexpr int N = 5050, M = 2e5 + 10;
    
    struct E {
      int v, w, x;
    } e[M * 2];
    
    int n, m, h[N], cnte;
    
    void adde(int u, int v, int w) { e[++cnte] = E{v, w, h[u]}, h[u] = cnte; }
    
    struct S {
      int u, d;
    };
    
    bool operator<(const S &x, const S &y) { return x.d > y.d; }
    
    priority_queue<S> q;
    int dis[N];
    bool vis[N];
    
    int res = 0, cnt = 0;
    
    void Prim() {
      memset(dis, 0x3f, sizeof(dis));
      dis[1] = 0;
      q.push({1, 0});
      while (!q.empty()) {
        if (cnt >= n) break;
        int u = q.top().u, d = q.top().d;
        q.pop();
        if (vis[u]) continue;
        vis[u] = true;
        ++cnt;
        res += d;
        for (int i = h[u]; i; i = e[i].x) {
          int v = e[i].v, w = e[i].w;
          if (w < dis[v]) {
            dis[v] = w, q.push({v, w});
          }
        }
      }
    }
    
    int main() {
      cin >> n >> m;
      for (int i = 1, u, v, w; i <= m; ++i) {
        cin >> u >> v >> w, adde(u, v, w), adde(v, u, w);
      }
      Prim();
      if (cnt == n)
        cout << res;
      else
        cout << "No MST.";
      return 0;
    }
    ```

### Proof

Starting from any single node, divide the nodes into two categories: joined and unjoined.

Each time, among the unjoined nodes, find the node that has the minimum distance to any joined node.

Then add this node and connect it with that minimum-weight edge.

Repeat $n-1$ times.

Proof: We show that at each step, there exists a minimum spanning tree containing the selected edge set.

Base case: When there is only one node, it is obviously true.

Inductive step: If it holds at some step, with the current edge set $F$ belonging to an MST $T$, and the next edge to be added is $e$.

If $e$ belongs to $T$, then it holds.

Otherwise, consider another edge $f$ on the cycle in $T+e$ that can be added to the current edge set.

First, the weight of $f$ must not be less than the weight of $e$, otherwise $f$ would have been chosen instead of $e$.

Then, the weight of $f$ must not be greater than the weight of $e$, otherwise $T+e-f$ would be a smaller spanning tree.

Therefore, the weights of $e$ and $f$ are equal, and $T+e-f$ is also a minimum spanning tree containing $F$.

## Borůvka's Algorithm

Next, we introduce another algorithm for finding the minimum spanning tree—Borůvka's algorithm. The idea of this algorithm is a combination of the first two algorithms. It can be used to find the minimum spanning forest of an undirected graph. (For an undirected connected graph, this is the minimum spanning tree.)

Borůvka's algorithm has advantages in problems where edges have many special properties, such as the complete graph problem in [CF888G](https://codeforces.com/problemset/problem/888/G).

To describe this algorithm, we need to introduce some definitions:

1. Define $E'$ as the edges of the minimum spanning forest we have found so far. During the execution of the algorithm, we gradually add edges to $E'$. A **connected component** is defined as a subset of vertices $V'\subseteq V$ such that any two vertices $u$ and $v$ in this subset are connected (mutually reachable) in the subgraph formed by the edges in $E'$.
2. Define the **cheapest edge** (or minimum edge) of a connected component as the edge with the minimum weight among all edges connecting it to other connected components.

Initially, $E'=\varnothing$, and each vertex is its own connected component:

1. Determine which connected component each vertex belongs to. Set the cheapest edge of each connected component to "none".
2. Iterate through each edge $(u, v)$. If $u$ and $v$ are not in the same connected component, use the weight of this edge to update the cheapest edges of the connected components containing $u$ and $v$ respectively.
3. If all connected components have no cheapest edge, exit the program; at this point, $E'$ is the edge set of the minimum spanning forest of the original graph. Otherwise, add the cheapest edge of each connected component that has one to $E'$, and return to step 1.

An example is illustrated through the following dynamic diagram (source: [Wikipedia](https://en.wikipedia.org/wiki/Bor%C5%AFvka%27s_algorithm)):

![eg](./images/mst-1.apng)

When the original graph is connected, each iteration reduces the number of connected components by at least half, so the algorithm iterates at most $O(\log V)$ times. When the original graph is disconnected, it is equivalent to multiple subproblems, so the algorithm complexity is $O(E\log V)$. The pseudocode of the algorithm is given below (modified from [Wikipedia](https://en.wikipedia.org/wiki/Bor%C5%AFvka%27s_algorithm)):

$$
\begin{array}{ll}
1 &  \textbf{Input. } \text{A graph }G\text{ whose edges have distinct weights. } \\
2 &  \textbf{Output. } \text{The minimum spanning forest of }G .  \\
3 &  \textbf{Method. }  \\
4 & \text{Initialize a forest }F\text{ to be a set of one-vertex trees} \\
5 &  \textbf{while } \text{True} \\
6 &  \qquad \text{Find the components of }F\text{ and label each vertex of }G\text{ by its component } \\
7 &  \qquad \text{Initialize the cheapest edge for each component to "None"} \\
8 &  \qquad  \textbf{for } \text{each edge }(u, v)\text{ of }G  \\
9 &  \qquad\qquad  \textbf{if }  u\text{ and }v\text{ have different component labels} \\
10 &  \qquad\qquad\qquad  \textbf{if }  (u, v)\text{ is cheaper than the cheapest edge for the component of }u  \\
11 &  \qquad\qquad\qquad\qquad\text{ Set }(u, v)\text{ as the cheapest edge for the component of }u \\
12 &  \qquad\qquad\qquad  \textbf{if }  (u, v)\text{ is cheaper than the cheapest edge for the component of }v  \\
13 &  \qquad\qquad\qquad\qquad\text{ Set }(u, v)\text{ as the cheapest edge for the component of }v  \\
14 &  \qquad  \textbf{if }\text{ all components'cheapest edges are "None"} \\
15 &  \qquad\qquad  \textbf{return }  F \\
16 &  \qquad  \textbf{for }\text{ each component whose cheapest edge is not "None"} \\
17 &  \qquad\qquad\text{ Add its cheapest edge to }F \\
\end{array}
$$

Note that edge comparisons usually require a secondary key (such as sorting by edge ID) to break ties when edge weights are equal.

## Practice Problems

- [「HAOI2006」Clever Monkey](https://www.luogu.com.cn/problem/P2504)
- [「SCOI2005」Busy Metropolis](https://loj.ac/problem/2149)

## Uniqueness of Minimum Spanning Tree

Consider the uniqueness of a minimum spanning tree. If an edge **is not in the edge set of the minimum spanning tree**, and can replace another edge with the **same weight that is in the edge set of the minimum spanning tree**, then this minimum spanning tree is not unique.

For Kruskal's algorithm, we simply count how many edges with the current weight can be placed versus how many were actually placed. If these two values are different, it means that these edges formed a cycle with previous edges (this cycle contains at least two edges of the current weight; otherwise, according to DSU, this edge could not be placed), which means the minimum spanning tree is not unique.

To find edges with the same weight as the current edge, we only need to record head and tail pointers and use a monotonic queue to solve this efficiently in $O(\alpha(m))$ time complexity ($m$ being the number of edges), which is basically the same as the time complexity of the original algorithm.

??? note "Example Problem: [POJ 1679](http://poj.org/problem?id=1679)"
    ```cpp
    #include <algorithm>
    #include <iostream>

    struct Edge {
      int x, y, z;
    };

    int f[100001];
    Edge a[100001];

    int cmp(const Edge& a, const Edge& b) { return a.z < b.z; }

    int find(int x) { return f[x] == x ? x : f[x] = find(f[x]); }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int t;
      cin >> t;
      while (t--) {
        int n, m;
        cin >> n >> m;
        for (int i = 1; i <= n; i++) f[i] = i;
        for (int i = 1; i <= m; i++) cin >> a[i].x >> a[i].y >> a[i].z;
        std::sort(a + 1, a + m + 1, cmp);  // Sort first
        int num = 0, ans = 0, tail = 0, sum1 = 0, sum2 = 0;
        bool flag = true;
        for (int i = 1; i <= m + 1; i++) {  // Then add edges using Union-Find
          if (i > tail) {
            if (sum1 != sum2) {
              flag = false;
              break;
            }
            sum1 = 0;
            for (int j = i; j <= m + 1; j++) {
              if (j > m || a[j].z != a[i].z) {
                tail = j - 1;
                break;
              }
              if (find(a[j].x) != find(a[j].y)) ++sum1;
            }
            sum2 = 0;
          }
          if (i > m) break;
          int x = find(a[i].x);
          int y = find(a[i].y);
          if (x != y && num != n - 1) {
            sum2++;
            num++;
            f[x] = f[y];
            ans += a[i].z;
          }
        }
        if (flag)
          cout << ans << '\n';
        else
          cout << "Not Unique!\n";
      }
      return 0;
    }
    ```

## Second-Best Minimum Spanning Tree

### Non-Strict Second-Best Minimum Spanning Tree

#### Definition

In an undirected graph, a spanning tree with the minimum sum of edge weights among all spanning trees whose sum of edge weights is **greater than or equal to** that of the minimum spanning tree.

#### Solution Method

- Find the minimum spanning tree $T$ of the undirected graph, and let its weight sum be $M$.
- Iterate through each unselected edge $e = (u,v,w)$, and find the edge with the maximum weight $e' = (s,t,w')$ on the path from $u$ to $v$ in $T$. Then replacing $e'$ with $e$ in $T$ yields a spanning tree $T'$ with a weight sum of $M' = M + w - w'$.
- Take the minimum $M'$ over all obtained answers.

How do we find the maximum edge weight on the path between $u$ and $v$?

We can use binary lifting to maintain this. Precompute the $2^i$-th ancestor of each node and the maximum edge weight on the path to that $2^i$-th ancestor. This allows us to directly compute the maximum edge weight during the binary lifting LCA process.

### Strict Second-Best Minimum Spanning Tree

#### Definition

In an undirected graph, a spanning tree with the minimum sum of edge weights among all spanning trees whose sum of edge weights is **strictly greater** than that of the minimum spanning tree.

#### Solution Method

Consider the process of solving the non-strict second-best minimum spanning tree just discussed. Why was the obtained solution non-strict?

Because the minimum spanning tree guarantees that the maximum edge weight on the path from $u$ to $v$ in the spanning tree is **not greater than** the maximum edge weight of any other path from $u$ to $v$. In other words, when the weight of the edge we use for replacement is equal to the weight of the replaced edge in the original spanning tree, the resulting second-best spanning tree is non-strict.

The natural remedy is: while maintaining the maximum edge weight on the path to the $2^i$-th ancestor, we also maintain the **strictly second-maximum edge weight**. When the weight of the replacement edge equals the maximum edge weight on the path in the original spanning tree, we use the strictly second-maximum value for replacement instead.

This process can be solved using binary lifting with a time complexity of $O(m \log m)$.

??? note "Code Implementation"
    ```cpp
    #include <algorithm>
    #include <iostream>
    
    constexpr int INF = 0x3fffffff;
    constexpr long long INF64 = 0x3fffffffffffffffLL;
    
    struct Edge {
      int u, v, val;
    
      bool operator<(const Edge &other) const { return val < other.val; }
    };
    
    Edge e[300010];
    bool used[300010];
    
    int n, m;
    long long sum;
    
    class Tr {
     private:
      struct Edge {
        int to, nxt, val;
      } e[600010];
    
      int cnt, head[100010];
    
      int pnt[100010][22];
      int dpth[100010];
      // Maximum edge weight on the path to the ancestor
      int maxx[100010][22];
      // Second maximum edge weight on the path to the ancestor, -INF if it does not exist
      int minn[100010][22];
    
     public:
      void addedge(int u, int v, int val) {
        e[++cnt] = Edge{v, head[u], val};
        head[u] = cnt;
      }
    
      void insedge(int u, int v, int val) {
        addedge(u, v, val);
        addedge(v, u, val);
      }
    
      void dfs(int now, int fa) {
        dpth[now] = dpth[fa] + 1;
        pnt[now][0] = fa;
        minn[now][0] = -INF;
        for (int i = 1; (1 << i) <= dpth[now]; i++) {
          pnt[now][i] = pnt[pnt[now][i - 1]][i - 1];
          int kk[4] = {maxx[now][i - 1], maxx[pnt[now][i - 1]][i - 1],
                       minn[now][i - 1], minn[pnt[now][i - 1]][i - 1]};
          // Get the maximum value from four values
          std::sort(kk, kk + 4);
          maxx[now][i] = kk[3];
          // Get the strict second maximum value
          int ptr = 2;
          while (ptr >= 0 && kk[ptr] == kk[3]) ptr--;
          minn[now][i] = (ptr == -1 ? -INF : kk[ptr]);
        }
    
        for (int i = head[now]; i; i = e[i].nxt) {
          if (e[i].to != fa) {
            maxx[e[i].to][0] = e[i].val;
            dfs(e[i].to, now);
          }
        }
      }
    
      int lca(int a, int b) {
        if (dpth[a] < dpth[b]) std::swap(a, b);
    
        for (int i = 21; i >= 0; i--)
          if (dpth[pnt[a][i]] >= dpth[b]) a = pnt[a][i];
    
        if (a == b) return a;
    
        for (int i = 21; i >= 0; i--) {
          if (pnt[a][i] != pnt[b][i]) {
            a = pnt[a][i];
            b = pnt[b][i];
          }
        }
        return pnt[a][0];
      }
    
      int query(int a, int b, int val) {
        int res = -INF;
        for (int i = 21; i >= 0; i--) {
          if (dpth[pnt[a][i]] >= dpth[b]) {
            if (val != maxx[a][i])
              res = std::max(res, maxx[a][i]);
            else
              res = std::max(res, minn[a][i]);
            a = pnt[a][i];
          }
        }
        return res;
      }
    } tr;
    
    int fa[100010];
    
    int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }
    
    void Kruskal() {
      int tot = 0;
      std::sort(e + 1, e + m + 1);
      for (int i = 1; i <= n; i++) fa[i] = i;
    
      for (int i = 1; i <= m; i++) {
        int a = find(e[i].u);
        int b = find(e[i].v);
        if (a != b) {
          fa[a] = b;
          tot++;
          tr.insedge(e[i].u, e[i].v, e[i].val);
          sum += e[i].val;
          used[i] = true;
        }
        if (tot == n - 1) break;
      }
    }
    
    int main() {
      std::ios::sync_with_stdio(false);
      std::cin.tie(nullptr);
    
      std::cin >> n >> m;
      for (int i = 1; i <= m; i++) {
        int u, v, val;
        std::cin >> u >> v >> val;
        e[i] = Edge{u, v, val};
      }
    
      Kruskal();
      long long ans = INF64;
      tr.dfs(1, 0);
    
      for (int i = 1; i <= m; i++) {
        if (!used[i]) {
          int _lca = tr.lca(e[i].u, e[i].v);
          // Find the maximum edge weight on the path not equal to e[i].val
          long long tmpa = tr.query(e[i].u, _lca, e[i].val);
          long long tmpb = tr.query(e[i].v, _lca, e[i].val);
          // Such an edge may not exist, update the answer only if such an edge exists
          if (std::max(tmpa, tmpb) > -INF)
            ans = std::min(ans, sum - std::max(tmpa, tmpb) + e[i].val);
        }
      }
      // Output -1 if the second minimum spanning tree does not exist
      std::cout << (ans == INF64 ? -1 : ans) << '\n';
      return 0;
    }
    ```

## Bottleneck Spanning Tree

### Definition

A bottleneck spanning tree of an undirected graph $G$ is a spanning tree whose maximum edge weight is minimized among all spanning trees of $G$.

### Properties

**The minimum spanning tree is a sufficient but not necessary condition for the bottleneck spanning tree.** That is, a minimum spanning tree is always a bottleneck spanning tree, but a bottleneck spanning tree is not necessarily a minimum spanning tree.

We can prove by contradiction that a minimum spanning tree is a bottleneck spanning tree: Suppose the maximum edge weight in the minimum spanning tree is $w$. If the minimum spanning tree were not a bottleneck spanning tree, all edge weights in the bottleneck spanning tree would be strictly less than $w$. We could simply remove the longest edge from the original minimum spanning tree, and use an edge from the bottleneck spanning tree to connect the two trees formed after removal. The resulting new spanning tree would have a smaller weight sum than the original minimum spanning tree, leading to a contradiction.

### Example Problem

???+ note "POJ 2395 Out of Hay"
    Given $n$ farms and $m$ edges, farms are numbered from 1 to $n$. A person starts from farm 1 and wants to visit all other farms. Find the maximum weight of water he needs to carry along this journey. Note that whenever he reaches a farm, he can resupply water, and the total path length should be minimized.
    The problem asks for the maximum edge of the bottleneck tree, which can be solved by finding the minimum spanning tree.

## Minimum Bottleneck Path

### Definition

A minimum bottleneck path from $x$ to $y$ in an undirected graph $G$ is a simple path such that the maximum edge weight on this path is minimized among all simple paths from $x$ to $y$.

### Properties

According to the definition of a minimum spanning tree, the maximum edge weight on the minimum bottleneck path from $x$ to $y$ is equal to the maximum edge weight on the path from $x$ to $y$ in the minimum spanning tree. Although the minimum spanning tree is not unique, the maximum edge weight on the path from $x$ to $y$ is the same and minimal for every minimum spanning tree. That is to say, the path from $x$ to $y$ in any minimum spanning tree is a minimum bottleneck path.

However, not every minimum bottleneck path has a corresponding minimum spanning tree such that the path is a simple path on that tree.

For example, in the following figure:

![](./images/mst-5.svg)

The minimum bottleneck paths from 1 to 4 are clearly the following two: 1-2-3-4 and 1-3-4.

However, edge 1-2 does not appear in any minimum spanning tree.

### Applications

Since minimum bottleneck paths are not unique, queries generally ask for the maximum edge weight on the minimum bottleneck path.

In other words, we need to query the maximum edge weight on a path in the minimum spanning tree.

Binary lifting and Heavy-Light Decomposition can both solve this and will not be elaborated further here.

## Kruskal Reconstruction Tree

### Definition

During Kruskal's algorithm, we add several edges in increasing order of their weights. We still follow this order.

First, create $n$ sets, each containing exactly one node, with a node weight of $0$.

Each edge addition merges two sets. We can create a new node with a node weight equal to the added edge's weight, and set the root nodes of the two sets as the left and right children of this new node respectively. Then we merge the two sets and the new node into a single set, setting the new node as the root.

It is easy to see that after $n-1$ rounds, we obtain a binary tree with exactly $n$ leaves, and every non-leaf node has exactly two children. This tree is called the Kruskal Reconstruction Tree.

For example:

![](./images/mst-5.svg)

The Kruskal Reconstruction Tree for this graph is as follows:

![](./images/mst-6.svg)

### Properties

It is easy to see that:
The minimum value of the maximum edge weight on all simple paths between two points in the original graph = The maximum edge weight on the simple path between two points in the minimum spanning tree = The weight of the LCA of the two points in the Kruskal Reconstruction Tree.

That is to say, all points $y$ such that the minimum value of the maximum edge weight on the simple path to point $x$ is $\leq val$ all lie within a certain subtree in the Kruskal Reconstruction Tree, and they are precisely all the leaf nodes of that subtree.

We can find the shallowest node on the path from $x$ to the root in the Kruskal Reconstruction Tree whose weight is $\leq val$. Obviously, this is the root node of the subtree containing all qualifying nodes.

If we need to find the maximum value of the minimum edge weight on all simple paths between two points in the original graph, we run Kruskal's algorithm by adding edges in decreasing order of their edge weights.

??? note "[「LOJ 137」Minimum Bottleneck Path Enhanced Version](https://loj.ac/problem/137)"
    ```cpp
    #include <algorithm>
    #include <iostream>

    using namespace std;

    constexpr int MAX_VAL_RANGE = 280010;

    int n, m, log2Values[MAX_VAL_RANGE + 1];

    namespace TR {
    struct Edge {
      int to, nxt, val;
    } e[400010];

    int cnt, head[140010];

    void addedge(int u, int v, int val = 0) {
      e[++cnt] = Edge{v, head[u], val};
      head[u] = cnt;
    }

    int val[140010];

    namespace LCA {
    int sec[280010], cnt;
    int pos[140010];
    int dpth[140010];

    void dfs(int now, int fa) {
      dpth[now] = dpth[fa] + 1;
      sec[++cnt] = now;
      pos[now] = cnt;

      for (int i = head[now]; i; i = e[i].nxt) {
        if (fa != e[i].to) {
          dfs(e[i].to, now);
          sec[++cnt] = now;
        }
      }
    }

    int dp[280010][20];

    void init() {
      dfs(2 * n - 1, 0);
      for (int i = 1; i <= 4 * n; i++) {
        dp[i][0] = sec[i];
      }
      for (int j = 1; j <= 19; j++) {
        for (int i = 1; i + (1 << j) - 1 <= 4 * n; i++) {
          dp[i][j] = dpth[dp[i][j - 1]] < dpth[dp[i + (1 << (j - 1))][j - 1]]
                         ? dp[i][j - 1]
                         : dp[i + (1 << (j - 1))][j - 1];
        }
      }
    }

    int lca(int x, int y) {
      int l = pos[x], r = pos[y];
      if (l > r) {
        swap(l, r);
      }
      int k = log2Values[r - l + 1];
      return dpth[dp[l][k]] < dpth[dp[r - (1 << k) + 1][k]]
                 ? dp[l][k]
                 : dp[r - (1 << k) + 1][k];
    }
    }  // namespace LCA
    }  // namespace TR

    using TR::addedge;

    namespace GR {
    struct Edge {
      int u, v, val;

      bool operator<(const Edge &other) const { return val < other.val; }
    } e[100010];

    int fa[140010];

    int find(int x) { return fa[x] == 0 ? x : fa[x] = find(fa[x]); }

    void kruskal() {  // Minimum spanning tree
      int tot = 0, cnt = n;
      sort(e + 1, e + m + 1);
      for (int i = 1; i <= m; i++) {
        int fau = find(e[i].u), fav = find(e[i].v);
        if (fau != fav) {
          cnt++;
          fa[fau] = fa[fav] = cnt;
          addedge(fau, cnt);
          addedge(cnt, fau);
          addedge(fav, cnt);
          addedge(cnt, fav);
          TR::val[cnt] = e[i].val;
          tot++;
        }
        if (tot == n - 1) {
          break;
        }
      }
    }
    }  // namespace GR

    int ans;
    int A, B, C, P;

    int rnd() { return A = (A * B + C) % P; }

    void initLog2() {
      for (int i = 2; i <= MAX_VAL_RANGE; i++) {
        log2Values[i] = log2Values[i >> 1] + 1;
      }
    }

    int main() {
      initLog2();  // Preprocessing
      cin >> n >> m;
      for (int i = 1; i <= m; i++) {
        int u, v, val;
        cin >> u >> v >> val;
        GR::e[i] = GR::Edge{u, v, val};
      }
      GR::kruskal();
      TR::LCA::init();
      int Q;
      cin >> Q;
      cin >> A >> B >> C >> P;

      while (Q--) {
        int u = rnd() % n + 1, v = rnd() % n + 1;
        ans += TR::val[TR::LCA::lca(u, v)];
        ans %= 1000000007;
      }
      cout << ans;
      return 0;
    }
    ```

??? note "[NOI 2018 Return](https://uoj.ac/problem/393)"
    First, precompute the shortest path from each node to the root.
    
    We construct the maximum spanning tree based on altitude. Obviously, the nodes reachable in each query are those whose minimum edge weight on the path to the query node in the maximum spanning tree is $> p$.
    
    According to the properties of the Kruskal Reconstruction Tree, these nodes all lie within a single subtree and form all its leaf nodes.
    
    That is to say, we only need to compute the minimum node weight of the leaves for each subtree in the Kruskal Reconstruction Tree to support subtree queries.
    
    The root node of the query can be found using binary lifting on the Kruskal Reconstruction Tree.
    
    Time complexity is $O((n+m+Q) \log n)$.
