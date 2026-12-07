## Introduction

A bipartite graph, also known as a bigraph, is a graph with a special structure. Its vertex set can be partitioned into two disjoint subsets such that every edge in the graph connects a pair of vertices between these two sets, with no edges connecting vertices within the same set.

Thanks to this simple structure, bipartite graphs not only exhibit many elegant properties, but are also widely used in real-world modeling scenarios such as task assignment, recommendation systems, and matching markets. Many optimization problems that are difficult on general graphs can be solved efficiently and accurately on bipartite graphs.

## Definition

If the vertex set $V$ of a graph $G=(V,E)$ can be divided into two disjoint subsets $X$ and $Y$ such that both endpoints of every edge $e\in E$ belong to $X$ and $Y$ respectively, then graph $G$ is called a **bipartite graph**. The sets $X$ and $Y$ are often called its two **parts**, or respectively the left part and the right part of the bipartite graph. When the two parts $X$ and $Y$ of a bipartite graph are known, the bipartite graph $G$ can also be represented by a triple $(X, Y, E)$.

A typical bipartite graph is shown in the figure below.

![](./images/bi-graph-1.svg)

Trees, even cycles, grid graphs, etc., are all common examples of bipartite graphs.

## Characterization

A bipartite graph can also be equivalently defined by the following properties:

- Graph $G$ is 2-colorable. That is, all vertices of the graph can be colored using at most two colors such that adjacent vertices have different colors.
- There are no odd-length cycles in graph $G$.

The first property is equivalent to the definition of a bipartite graph: simply color the two parts of the bipartite graph with two different colors.

The second property is slightly more complex. Let's try to coloring graph $G$ with two colors. The coloring of different connected components does not interfere with each other, so we can consider them one by one. Choose an arbitrary vertex $s$ in a connected component, perform a DFS, and record the distance (i.e., depth) of each vertex $v$ in the connected component from $s$ on the DFS search tree. Starting from $s$, induction on the DFS search tree shows that if a feasible coloring method exists, the vertices must be colored into two colors based on the parity of the distance from each vertex $v$ to the starting root $s$.

![](./images/bi-graph-2.svg)

Next, consider the edges that are not in the search tree. If both endpoints of these non-tree edges have different colors, it means the current coloring scheme is valid; otherwise, no feasible scheme exists. Furthermore, two vertices have different colors if and only if their distances to the tree root $s$ have different parities, which is equivalent to saying that adding the non-tree edge forms an even cycle rather than an odd cycle. Therefore, as long as there are no odd cycles, these non-tree edges must connect points of different colors, and consequently the entire graph can be colored with two colors, proving that the graph must be a bipartite graph.

## Recognition

To determine whether a graph is a bipartite graph, we can simply use the equivalent characterization above and attempt to color the graph. To do this, we can use [DFS](./dfs.md) or [BFS](./bfs.md) to traverse the graph. If an odd cycle is discovered—meaning a situation where coloring is impossible—then it is not a bipartite graph; otherwise, it is a bipartite graph.

The specific procedure is as follows:

- Traverse the vertices. If an uncolored vertex is found, it indicates a new connected component has been discovered.
- Choose one color arbitrarily to color this vertex, and use it as the starting point to perform [DFS](./dfs.md) or [BFS](./bfs.md) to try coloring this connected component.
- When traversing adjacent vertices, if an already colored vertex is found, check whether its color is the same as the current vertex. If it is the same, then it is not a bipartite graph, and we return directly; otherwise, continue the traversal.
- If an uncolored vertex is found, color it with the opposite color of the current vertex.

The reference code is as follows:

???+ example "Reference Code"
    ```cpp
    int n;
    std::vector<std::vector<int>> gr;
    std::vector<int> colors, vis;

    // Depth-first search to color vertices.
    bool dfs(int cr) {
      vis[cr] = true;
      for (int nt : gr[cr]) {
        if (vis[nt]) {
          if (colors[cr] == colors[nt]) return false;
        } else {
          colors[nt] = colors[cr] ^ 1;
          if (!dfs(nt)) return false;
        }
      }
      return true;
    }

    // Check whether the graph GR is bipartite.
    // If so, the vector COLORS will store a feasible coloring.
    bool check_bipartite() {
      for (int i = 1; i <= n; ++i) {
        // Check connected components one by one.
        if (!vis[i]) {
          colors[i] = 0;
          if (!dfs(i)) return false;
        }
      }
      return true;
    }
    ```

The time complexity is $O(|V|+|E|)$.

## Applications

Due to their simple structure, many graph-theoretic optimization problems can be solved efficiently on bipartite graphs. For details, refer to the related main articles.

- Maximum Clique (trivial)
- Minimum Vertex Coloring (trivial)
- [Minimum Edge Coloring](./color.md#constructive-proof-of-vings-theorem-for-bipartite-graphs)
- [Maximum Matching](./graph-matching/bigraph-match.md)
- [Minimum Edge Cover](./graph-matching/graph-match.md#minimum-weight-edge-cover)
- [Minimum Vertex Cover](./graph-matching/bigraph-match.md#minimum-vertex-cover-in-bipartite-graphs)
- [Maximum Independent Set](./graph-matching/bigraph-match.md#maximum-independent-set-in-bipartite-graphs)
- [Maximum Weight Matching](./graph-matching/bigraph-weight-match.md)
- [Bipartite Graph Game](../math/game-theory/impartial-game.md#bipartite-graph-game)
