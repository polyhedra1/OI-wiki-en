This page will briefly introduce the concept, implementation, and applications of Eulerian graphs.

## Definition

Only finite graphs are discussed in this article.

In graph theory, an **Eulerian path** (or Eulerian trail) is a path in a finite graph that visits every edge exactly once. An **Eulerian circuit** (or Eulerian cycle) is an Eulerian path that starts and ends on the same vertex.
If a graph contains an Eulerian circuit, it is called an **Eulerian graph**. If a graph does not contain an Eulerian circuit but contains an Eulerian path, it is called a **semi-Eulerian graph**.

??? warning "Warning"
    Although the term "path" is used in the definition here, strictly speaking, the concept being used is a "trail". An Eulerian path and an Eulerian circuit can only use each edge exactly once, but there is no restriction on the number of times vertices can be visited.

## Properties

Below we assume that the graph $G$ under discussion contains no isolated vertices. This assumption is without loss of generality, because for a graph $G$ with isolated vertices, the following properties still hold for the graph $G'$ obtained by removing all isolated vertices from $G$.

For a connected graph $G$, the following three properties are equivalent:

1.  $G$ is an Eulerian graph;
2.  The degrees of all vertices in $G$ are even (for a directed graph, the in-degree of each vertex equals its out-degree);
3.  $G$ can be decomposed into the union of several edge-disjoint circuits.

We prove their equivalence below.

If a graph $G$ is an Eulerian graph, then the degrees of all vertices in $G$ are even: consider starting from an arbitrary vertex and traversing an Eulerian circuit. The degree of each vertex $v$ equals the number of times we leave vertex $v$ plus the number of times we arrive at vertex $v$. Moreover, since the trajectory of the traversal forms a closed circuit, for each vertex $v$, the number of times we leave the vertex equals the number of times we arrive at it. This means that the degree of each vertex is of the form $2k$, which is even.
In particular, for directed graphs, by the same proof process, the in-degree of each vertex equals its out-degree.

If the degrees of all vertices in a graph $G$ are even (or in-degrees equal out-degrees), then it can be decomposed into the disjoint union of several edge-disjoint circuits: consider starting from an arbitrary vertex $u$, choosing an arbitrary outgoing edge $(u, v)$, moving to the corresponding adjacent vertex $v$, and deleting $(u, v)$, until returning to the initial starting vertex $u$. It can be proven that this process must eventually return to $u$: whenever we arrive at a new vertex $v \neq u$, according to the previous property, the remaining degree of this vertex is odd, meaning there must still exist an outgoing edge, and the process will not terminate at vertex $v$. (In other words, the process will stop if and only if it returns to vertex $u$.) Furthermore, since the number of edges in graph $G$ is finite, this process must stop in a finite number of steps, thereby eventually returning to $u$ and obtaining a circuit. Note that in the preceding proof we only used the property that all vertex degrees are even, and after finding and deleting a circuit, the remaining part of the graph still satisfies this property. We can continuously repeat this process until the remaining graph is empty, thereby decomposing $G$ into several edge-disjoint circuits.
Furthermore, each circuit can be decomposed at its repeatedly visited vertices into the disjoint union of several simple cycles, so the simple circuits in the above property can also be replaced by simple cycles.

If a connected graph $G$ can be decomposed into the disjoint union of several edge-disjoint circuits, then $G$ is an Eulerian graph: for a set of edge-disjoint circuits, repeatedly choose two circuits that share a common vertex and merge them into a single circuit, repeating this process until no two circuits share a common vertex.
It can be proven that the remaining circuit when this process ends is unique. For any two edge-disjoint circuits $P_1$ and $P_2$, if $P_1$ and $P_2$ share a vertex, they can be merged directly at the shared vertex; otherwise, choose any vertex $v_1$ on $P_1$ and vertex $v_2$ on $P_2$. By the connectivity of $G$, there exists a path of edges $e_1, e_2, \ldots, e_k$ connecting $v_1$ and $v_2$, where each edge $e_i$ is contained in some circuit $C_i$, and $P_1$ shares a vertex with $C_1$, $C_i$ shares a vertex with $C_{i+1}$, and $C_k$ shares a vertex with $P_2$ (or $C_i = C_{i+1}$, which does not affect the proof). In this case, $P_1$ and $P_2$ can be merged via $C_1, \ldots, C_k$. That is to say, any two circuits can be merged, the final remaining circuit must be unique, and the edge set composing this circuit is the union of all edge-disjoint circuits, which is $E(G)$. This circuit is an Eulerian circuit on $G$, making $G$ an Eulerian graph.

The above properties also constitute the criteria for identifying an Eulerian graph. Specifically, a graph is an Eulerian graph if and only if its non-zero-degree vertices are mutually (strongly) connected, and all vertex degrees are even (or in-degrees equal out-degrees).

For semi-Eulerian graphs, their properties are similar to those of Eulerian graphs: a semi-Eulerian graph has exactly two vertices of odd degree, and these two vertices serve as the two endpoints of the Eulerian path. By connecting these two points, a semi-Eulerian graph can be converted into an Eulerian graph. By removing any edge from an Eulerian graph, a semi-Eulerian graph can be obtained.
From this, the criterion for a semi-Eulerian graph can be derived: a graph is a semi-Eulerian graph if and only if its non-zero-degree vertices are (weakly) connected, and there are exactly two vertices of odd degree. For a directed graph, the second condition is that there exist exactly two vertices $u$ and $v$ such that $\deg^+(u) - \deg^-(u) = 1$, $\deg^+(v) - \deg^-(v) = -1$, while all other vertices have their in-degrees equal to their out-degrees.

## Construction of Eulerian Circuits/Eulerian Paths

Here we introduce the most commonly used Hierholzer's algorithm. The core idea of this algorithm is to utilize the third point of the Eulerian graph properties mentioned above, namely that an Eulerian graph can be decomposed into the union of several edge-disjoint circuits.
We can notice that the proof above actually mentions a completely feasible operation of merging edge-disjoint circuits into an Eulerian circuit, and its implementation is not difficult when using appropriate data structures to store them (such as using a linked-list-like structure to store cycles).

The specific workflow of the algorithm is to first find a circuit from the graph as the current circuit, then repeatedly select a point with non-zero remaining degree from the current circuit, start from this point to find a new simple circuit, and merge this simple circuit with the current circuit, repeating this process until all points in the current circuit have no remaining degree. At this point, the current circuit becomes the Eulerian circuit.

This algorithm is also applicable to directed graphs. For a semi-Eulerian graph, we can find a path connecting the two odd-degree vertices as the current path, then repeatedly select a point with non-zero degree to find a simple circuit and merge it with the current path, finally obtaining an Eulerian path.

### Implementation

The pseudocode for Hierholzer's algorithm is as follows:

$$
\begin{array}{ll}
1 &  \textbf{Input. } \text{The edges of the graph } e , \text{ where each element in } e \text{ is } (u, v) \\
2 &  \textbf{Output. } \text{The vertices of the Euler Road of the input graph}.\\
3 &  \textbf{Method. } \\
4 &  \textbf{Function } \text{Hierholzer } (v) \\
5 &  \qquad circle \gets \text{Find a Circle in } e \text{ beginning with } v \\
6 &  \qquad \textbf{if } circle=\varnothing \\
7 &  \qquad\qquad \textbf{return } v \\
8 &  \qquad e \gets e-circle \\
9 &  \qquad \textbf{for} \text{ each } v \in circle \\
10&  \qquad\qquad v \gets \text{Hierholzer}(v) \\
11&  \qquad \textbf{return } circle \\
12&  \textbf{Endfunction}\\
13&  \textbf{return } \text{Hierholzer}(\text{any vertex})
\end{array}
$$

### Time Complexity Analysis

The time complexity of Hierholzer's algorithm is $O(|E| + |V|)$.

Notice that in the aforementioned correctness analysis, the process of finding simple circuits on an Eulerian graph or semi-Eulerian graph (or the initial path of a semi-Eulerian graph) requires **no backtracking**. As long as we keep walking along the remaining edges, we are guaranteed to find the desired circuit or path, and **each edge is visited only once**.
To exploit this property, the implementation should use a linked-list-like structure to store the edges in the graph, such as an adjacency list or forward star, so that each edge can be deleted immediately after being visited. If a naive adjacency matrix is used for storage, each edge lookup takes $O(|V|)$ time, resulting in a total complexity of $O(|V||E|)$.

???+ note "Note"
    In fact, the exact time complexity of this algorithm should be $O(|E|)$ rather than $O(|V| + |E|)$. This is because the algorithm can be implemented in a way that depends on the edges rather than the vertices, by maintaining a global linked list of remaining edges to find the next circuit.

If we need to output the lexicographically smallest Eulerian path or circuit, the edges need to be sorted, resulting in a time complexity of $\Theta(|E|\log |E|)$ or $\Theta(|E|)$ (using counting sort or radix sort).

### Applications

Directed Eulerian graphs can be used in computer decoding.

Suppose there are $m$ letters, and we want to construct a disk with $m^n$ sectors, with one letter placed on each sector, such that every $n$ consecutive positions on the disk correspond to a symbol string of length $n$. Rotating the disk through one full revolution ($m^n$ steps) yields $m^n$ distinct symbol strings of length $n$ generated by the $m$ letters.

![](images/euler1.svg)

Construct the following directed Eulerian graph:

Let $S = \{a_1, a_2, \cdots, a_m\}$, and construct $D=\langle V, E\rangle$ as follows:

$V = \{a_{i_1}a_{i_2}\cdots a_{i_{n-1}} \mid a_i \in S, 1 \leq i \leq n - 1 \}$

$E = \{a_{j_1}a_{j_2}\cdots a_{j_n} \mid a_j \in S, 1 \leq j \leq n\}$

Define the incidence relation between vertices and edges in $D$ as follows:

Vertex $a_{i_1}a_{i_2}\cdots a_{i_{n-1}}$ originates $m$ edges: $a_{i_1}a_{i_2}\cdots a_{i_{n-1}}a_r, r=1, 2, \cdots, m$.

Edge $a_{j_1}a_{j_2}\cdots a_{j_n}$ enters vertex $a_{j_2}a_{j_3}\cdots a_{j_{n}}$.

![](images/euler2.svg)

Such a graph $D$ is connected, and the in-degree of each vertex equals its out-degree (both equal to $m$), so $D$ is a directed Eulerian graph.

Find any Eulerian circuit $C$ in $D$, take the last letter of each edge in $C$, and arrange them in a circle on the disk according to the order of the edges in $C$.

## Example Problems

???+ note "[Luogu P2731 Riding the Fence](https://www.luogu.com.cn/problem/P2731)"
    Given an undirected graph with 500 vertices, find an Eulerian path or Eulerian circuit for this graph. If there are multiple solutions, output the lexicographically smallest one.
    
    In this problem, the Eulerian path or circuit does not need to visit all vertices.
    
    The number of edges $m$ satisfies $1\leq m \leq 1024$.
    
    ??? note "Solution"
        This problem is a direct application of Hierholzer's algorithm.
        
        Answers can be stored using `std::stack<int>`, because if the found traversal is not a circuit, that portion must be placed at the end.
        
        Note that an adjacency matrix cannot be used to store the graph, otherwise the time complexity will degenerate to $\Theta(nm)$. Since edges need to be sorted, it is recommended to use forward star or `std::vector` for storage. The reference code uses `std::vector`.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <stack>
        #include <vector>
        using namespace std;
        
        struct edge {
          int to;
          bool exists;
          int revref;
        
          bool operator<(const edge& b) const { return to < b.to; }
        };
        
        vector<edge> beg[505];
        int cnt[505];
        
        constexpr int dn = 500;
        stack<int> ans;
        
        void Hierholzer(int x) {  // Key function
          for (int& i = cnt[x]; i < (int)beg[x].size();) {
            if (beg[x][i].exists) {
              edge e = beg[x][i];
              beg[x][i].exists = beg[e.to][e.revref].exists = false;
              ++i;
              Hierholzer(e.to);
            } else {
              ++i;
            }
          }
          ans.push(x);
        }
        
        int deg[505];
        int reftop[505];
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          for (int i = 1; i <= dn; ++i) {
            beg[i].reserve(1050);  // Use reserve for vector to avoid dynamic allocation and speed up
          }
        
          int m;
          cin >> m;
          for (int i = 1; i <= m; ++i) {
            int a, b;
            cin >> a >> b;
            beg[a].push_back(edge{b, true, 0});
            beg[b].push_back(edge{a, true, 0});
            ++deg[a];
            ++deg[b];
          }
        
          for (int i = 1; i <= dn; ++i) {
            if (!beg[i].empty()) {
              sort(beg[i].begin(), beg[i].end());  // Must sort to apply lexicographical greedy strategy
            }
          }
        
          for (int i = 1; i <= dn; ++i) {
            for (int j = 0; j < (int)beg[i].size(); ++j) {
              beg[i][j].revref = reftop[beg[i][j].to]++;
            }
          }
        
          int bv = 0;
          for (int i = 1; i <= dn; ++i) {
            if (!deg[bv] && deg[i]) {
              bv = i;
            } else if (!(deg[bv] & 1) && (deg[i] & 1)) {
              bv = i;
            }
          }
        
          Hierholzer(bv);
        
          while (!ans.empty()) {
            cout << ans.top() << '\n';
            ans.pop();
          }
        }
        ```

## Practice Problems

-   [SGU 101 Domino](https://codeforces.com/problemsets/acmsguru/problem/99999/101)

-   [POJ 1780 Code](http://poj.org/problem?id=1780)

-   [Luogu P1127 Word Chain](https://www.luogu.com.cn/problem/P1127)

-   [Luogu P1333 Ruirui's Sticks](https://www.luogu.com.cn/problem/P1333)

-   [Luogu P1341 Unordered Letter Pairs](https://www.luogu.com.cn/problem/P1341)

-   [Luogu P6066 \[USACO05JAN\] Watchcow S](https://www.luogu.com.cn/problem/P6066)

-   [Luogu P6628 \[ChinaOI 2020 Round 2 B] Lilac Road](https://www.luogu.com.cn/problem/P6628)

-   [Luogu P3520 \[POI 2011\] SMI-Garbage](https://www.luogu.com.cn/problem/P3520)
