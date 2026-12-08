This page provides an overview of some concepts in graph theory. Some of these concepts are not common in OI; OIers only need to master the basics and can refer back to this page when encountering unfamiliar concepts during their studies.

??? warning "Warning"
    Definitions in graph theory often vary across different textbooks; please judge based on the context.

## Graph

A **graph** is an ordered pair $G=(V(G), E(G))$. Here, $V(G)$ is a non-empty set called the **vertex set**, and each element in $V$ is called a **vertex** or **node**. $E(G)$ is a set of edges between vertices in $V(G)$, called the **edge set**.

We commonly denote a graph as $G=(V, E)$.

When both $V$ and $E$ are finite sets, $G$ is called a **finite graph**.

When $V$ or $E$ is an infinite set, $G$ is called an **infinite graph**.

There are various types of graphs, including **undirected graphs**, **directed graphs**, and **mixed graphs**.

If $G$ is an undirected graph, each element in $E$ is an unordered pair $(u, v)$, called an **undirected edge**, or simply an **edge**, where $u, v \in V$. Let $e = (u, v)$; then $u$ and $v$ are called the **endpoints** of $e$.

If $G$ is a directed graph, each element in $E$ is an ordered pair $(u, v)$, sometimes written as $u \to v$, called a **directed edge** or **arc** (or simply an **edge** if no confusion arises). Let $e = u \to v$; then $u$ is called the **tail** of $e$, and $v$ is called the **head** of $e$. The tail and head are also called the **endpoints** of $e$. We say $u$ is the direct predecessor of $v$, and $v$ is the direct successor of $u$.

???+ note "Why is the start called the tail and the end called the head?"
    Edges are usually represented by arrows, and an arrow points from the "tail" to the "head".

If $G$ is a mixed graph, $E$ contains both **directed edges** and **undirected edges**.

If every edge $e_k=(u_k, v_k)$ in $G$ is assigned a number as its **weight**, $G$ is called a **weighted graph**. If these weights are all positive real numbers, $G$ is called a **positive-weighted graph**.

The number of vertices $|V(G)|$ in graph $G$ is also called the **order** of $G$.

Visually, a graph consists of a set of points and edges connecting these points.

## Adjacency

In an undirected graph $G = (V, E)$, if a vertex $v$ is an endpoint of an edge $e$, then $v$ and $e$ are said to be **incident** or **adjacent**. For two vertices $u$ and $v$, if there exists an edge $(u, v)$, then $u$ and $v$ are said to be **adjacent**.

The **neighborhood** of a vertex $v \in V$ is the set of all vertices adjacent to it, denoted by $N(v)$.

The neighborhood of a vertex set $S$ is the set of all vertices adjacent to at least one vertex in $S$, denoted by $N(S)$, i.e.:

$$
N(S) = \bigcup_{v \in S} N(v)
$$

## Simple Graph

**Loop**: For an edge $e = (u, v)$ in $E$, if $u = v$, then $e$ is called a loop.

**Multiple edge**: If there exist two identical elements (edges) $e_1, e_2$ in $E$, they are called (a set of) multiple edges.

**Simple graph**: A graph is called a simple graph if it contains no loops or multiple edges. In any simple undirected graph with at least two vertices, there must exist at least two vertices with the same degree. ([Pigeonhole Principle](../math/combinatorics/drawer-principle.md))

If a graph contains loops or multiple edges, it is called a **multigraph**.

??? warning "Warning"
    In undirected graphs, $(u, v)$ and $(v, u)$ count as a set of multiple edges, whereas in directed graphs, $u \to v$ and $v \to u$ are not considered multiple edges.

??? warning "Warning"
    In problems, unless otherwise specified, loops and multiple edges may exist; you should consider them specially when solving problems.

## Degree

The number of edges incident to a vertex $v$ is called the **degree** of the vertex, denoted by $d(v)$. Specifically, for an edge $(v, v)$, each such edge contributes $2$ to $d(v)$.

For an undirected simple graph, $d(v) = |N(v)|$.

Handshaking Lemma (also known as the Fundamental Theorem of Graph Theory): For any undirected graph $G = (V, E)$, $\sum_{v \in V} d(v) = 2 |E|$.

Corollary: In any graph, the number of vertices with odd degrees must be even.

If $d(v) = 0$, $v$ is called an **isolated vertex**.

If $d(v) = 1$, $v$ is called a **leaf vertex** or **pendant vertex**.

If $2 \mid d(v)$, $v$ is called an **even vertex**.

If $2 \nmid d(v)$, $v$ is called an **odd vertex**. The number of odd vertices in a graph is even.

If $d(v) = |V| - 1$, $v$ is called a **universal vertex**.

For a graph, the minimum of the degrees of all nodes is called the **minimum degree** of $G$, denoted by $\delta(G)$; the maximum is called the **maximum degree** of $G$, denoted by $\Delta(G)$. That is: $\delta(G) = \min_{v \in G} d(v)$, $\Delta(G) = \max_{v \in G} d(v)$.

In a directed graph $G = (V, E)$, the number of edges starting at a vertex $v$ is called the **out-degree** of the vertex, denoted by $d^+(v)$. The number of edges ending at a vertex $v$ is called the **in-degree** of the vertex, denoted by $d^-(v)$. Clearly, $d^+(v) + d^-(v) = d(v)$.

For any directed graph $G = (V, E)$:

$$
\sum_{v \in V} d^+(v) = \sum_{v \in V} d^-(v) = \left| E \right|
$$

If for an undirected graph $G = (V, E)$, the degree of every vertex is a fixed constant $k$, then $G$ is called a **$k$-regular graph**.

If a sequence $a$ is given and there exists a graph $G$ whose degree sequence is $a$, then $a$ is said to be **graphical**.

If a sequence $a$ is given and there exists a simple graph $G$ whose degree sequence is $a$, then $a$ is said to be **simply graphical**.

## Path

**Walk**: A walk is a sequence of edges connecting a series of vertices, which can be of finite or infinite length. Formally, a finite walk $w$ is a sequence of edges $e_1, e_2, \ldots, e_k$ such that there exists a sequence of vertices $v_0, v_1, \ldots, v_k$ satisfying $e_i = (v_{i-1}, v_i)$, where $i \in [1, k]$. Such a walk can be abbreviated as $v_0 \to v_1 \to v_2 \to \cdots \to v_k$. Generally, the number of edges $k$ is called the **length** of the walk (if the edges are weighted, the length usually refers to the sum of the weights of the edges on the walk, though other definitions may apply in specific problems).

**Trail**: For a walk $w$, if $e_1, e_2, \ldots, e_k$ are all distinct, then $w$ is called a trail.

**Path** (also called **simple path**): For a trail $w$, if all vertices in the sequence of vertices it connects are distinct, then $w$ is called a path.

**Circuit**: For a trail $w$, if $v_0 = v_k$, then $w$ is called a circuit.

**Cycle** (also called **simple circuit**): For a circuit $w$, if $v_0 = v_k$ is the only repeated pair of vertices in the vertex sequence, then $w$ is called a cycle.

??? warning "Warning"
    The definitions of paths may vary in different contexts. For example, "path" might refer to what is defined here as a "walk," and "cycle" might refer to a "circuit." If you encounter such terms in a problem without specific clarifications like "simple path" or "non-simple path" (i.e., "walk" in this text), it is best to clarify what is meant.

## Subgraph

For a graph $G = (V, E)$, if there exists another graph $H = (V', E')$ such that $V' \subseteq V$ and $E' \subseteq E$, then $H$ is called a **subgraph** of $G$, denoted as $H \subseteq G$.

If for $H \subseteq G$, it satisfies that for all $u, v \in V'$, whenever $(u, v) \in E$, we have $(u, v) \in E'$, then $H$ is called an **induced subgraph** of $G$.

It is easy to see that an induced subgraph of a graph is determined solely by the subset of vertices. Therefore, the induced subgraph with vertex set $V'$ ($V' \subseteq V$) is called the subgraph induced by $V'$, denoted as $G \left[ V' \right]$.

If $H \subseteq G$ satisfies $V' = V$, then $H$ is called a **spanning subgraph** of $G$.

Clearly, $G$ is a subgraph, spanning subgraph, and induced subgraph of itself; an [empty graph](#special-graphs) is a spanning subgraph of $G$. Both the original graph $G$ and the empty graph are trivial subgraphs of $G$.

If a spanning subgraph $F$ of an undirected graph $G$ is a $k$-regular graph, then $F$ is called a **$k$-factor** of $G$.

If the induced subgraph $H = G \left[ V^\ast \right]$ of a directed graph $G = (V, E)$ satisfies that for all $v \in V^\ast$, if $(v, u) \in E$, then $u \in V^\ast$, then $H$ is called a **closed subgraph** of $G$.

## Connectivity

### Undirected Graphs

For an undirected graph $G = (V, E)$, for $u, v \in V$, if there exists a path such that $v_0 = u$ and $v_k = v$, then $u$ and $v$ are said to be **connected**. By definition, any vertex is connected to itself, and the two endpoints of any edge are connected.

If an undirected graph $G = (V, E)$ satisfies that any two vertices are connected, then $G$ is called a **connected graph**, and this property of $G$ is called **connectivity**.

If $H$ is a connected subgraph of $G$, and there exists no $F$ such that $H \subsetneq F \subseteq G$ and $F$ is a connected graph, then $H$ is a **connected component** (maximal connected subgraph) of $G$.

### Directed Graphs

For a directed graph $G = (V, E)$, for $u, v \in V$, if there exists a path such that $v_0 = u$ and $v_k = v$, then $u$ is said to be able to **reach** $v$. By definition, any vertex can reach itself, and the start of any edge can reach its end. (Connectivity in undirected graphs can be viewed as bidirectional reachability.)

If all nodes in a directed graph are mutually reachable, the graph is called **strongly connected**.

If a directed graph becomes a connected graph after replacing its directed edges with undirected edges, the original directed graph is called **weakly connected**.

Similar to connected components, there are **weakly connected components** (maximal weakly connected subgraphs) and **strongly connected components** (maximal strongly connected subgraphs).

For related algorithms, please refer to [Strongly Connected Components](./scc.md).

### Cuts

For related algorithms, please refer to [Articulation Points and Bridges](./cut.md) and [Biconnected Components](./bcc.md).

In this section, "connectivity" in directed graphs generally refers to "strong connectivity".

For a connected graph $G = (V, E)$, if $V' \subseteq V$ and $G\left[V\setminus V'\right]$ (i.e., removing the vertices in $V'$ from $G$) is not a connected graph, then $V'$ is a **vertex cut** (or separating set) of $G$. A vertex cut of size one is also called an **articulation point** (or cut vertex).

For a connected graph $G = (V, E)$ and an integer $k$, if $|V| \ge k+1$ and $G$ does not have a vertex cut of size $k-1$, then $G$ is called **$k$-vertex-connected**. The largest $k$ for which this holds is called the **vertex connectivity** of $G$, denoted as $\kappa(G)$. (For non-complete graphs, the vertex connectivity is the size of the minimum vertex cut, while the vertex connectivity of a complete graph $K_n$ is $n-1$.)

For a graph $G = (V, E)$ and $u, v \in V$ such that $u \ne v$, $u$ and $v$ are not adjacent, and $u$ can reach $v$, if $V' \subseteq V$, $u, v \notin V'$, and $u$ and $v$ are not connected in $G\left[V\setminus V'\right]$, then $V'$ is called a vertex cut from $u$ to $v$. The size of the minimum vertex cut from $u$ to $v$ is called the **local vertex connectivity** from $u$ to $v$, denoted as $\kappa(u, v)$.

Similar definitions can be made for edges:

For a connected graph $G = (V, E)$, if $E' \subseteq E$ and $G' = (V, E\setminus E')$ (i.e., removing the edges in $E'$ from $G$) is not a connected graph, then $E'$ is an **edge cut** of $G$. An edge cut of size one is also called a **bridge**.

For a connected graph $G = (V, E)$ and an integer $k$, if $G$ does not have an edge cut of size $k-1$, then $G$ is called **$k$-edge-connected**. The largest $k$ for which this holds is called the **edge connectivity** of $G$, denoted as $\lambda(G)$. (For any graph, the edge connectivity is the size of the minimum edge cut.)

For a graph $G = (V, E)$ and $u, v \in V$ such that $u \ne v$ and $u$ can reach $v$, if $E' \subseteq E$ and $u$ and $v$ are not connected in $G'=(V, E\setminus E')$, then $E'$ is called an edge cut from $u$ to $v$. The size of the minimum edge cut from $u$ to $v$ is called the **local edge-connectivity** from $u$ to $v$, denoted as $\lambda(u, v)$.

**Biconnected** is almost identical to $2$-vertex-connected, except for a graph consisting of two vertices connected by a single edge, which is biconnected but not $2$-vertex-connected. In other words, a connected graph without articulation points is biconnected.

**$2$-edge-connected** is identical to $2$-edge-connected. In other words, a connected graph without bridges is $2$-edge-connected.

Similar to connected components, there are **biconnected components** (maximal biconnected subgraphs) and **$2$-edge-connected components** (maximal $2$-edge-connected subgraphs).

**Whitney's Theorem**: For any graph $G$, $\kappa(G) \le \lambda(G) \le \delta(G)$. (The three terms in the inequality are vertex connectivity, edge connectivity, and minimum degree, respectively.)

## Sparse/Dense Graphs

If the number of edges in a graph is much smaller than the square of the number of vertices, it is a **sparse graph**.

If the number of edges in a graph is close to the square of the number of vertices, it is a **dense graph**.

These concepts do not have strict definitions and are generally used to discuss the efficiency difference between algorithms with [time complexity](../basic/complexity.md) $O(|V|^2)$ and $O(|E|)$ (on dense graphs, these two types of algorithms have similar efficiency, while on sparse graphs, $O(|E|)$ algorithms are significantly more efficient).

## Complement Graph

For an undirected simple graph $G = (V, E)$, its **complement graph** is a graph denoted as $\bar G$, such that $V \left( \bar G \right) = V \left( G \right)$, and for any pair of nodes $(u, v)$, $(u, v) \in E \left( \bar G \right)$ if and only if $(u, v) \notin E \left( G \right)$.

## Transpose Graph

For a directed graph $G = (V, E)$, its **transpose graph** is the graph obtained by keeping the vertex set the same and reversing every edge. That is, if the transpose graph of $G$ is $G'=(V, E')$, then $E'=\{(v, u) \mid (u, v) \in E\}$.

## Special Graphs

If an undirected simple graph $G$ satisfies the condition that there is an edge between any two distinct vertices, $G$ is called a **complete graph**, and a complete graph of order $n$ is denoted as $K_n$. If a directed graph $G$ satisfies the condition that there are two edges in different directions between any two distinct vertices, $G$ is called a **complete digraph**.

A graph with an empty edge set is called an **edgeless graph**, **empty graph**, or **null graph**, and an edgeless graph of order $n$ is denoted as $\overline{K}_n$ or $N_n$. $N_n$ and $K_n$ are complementary graphs of each other.

??? warning "Warning"
    **Null graph** can also refer to the **order-zero graph** $K_0$, which is a graph with both an empty vertex set and an empty edge set.

If a directed simple graph $G$ satisfies the condition that there is exactly one edge (in one direction) between any two distinct vertices, $G$ is called a **tournament graph**.

If all edges of an undirected simple graph $G = \left( V, E \right)$ form exactly one cycle, $G$ is called a **cycle graph**, and a cycle graph of order $n$ ($n \geq 3$) is denoted as $C_n$. It is easy to see that a graph is a cycle graph if and only if it is a $2$-regular connected graph.

If an undirected simple graph $G = \left( V, E \right)$ satisfies the condition that there exists a vertex $v$ acting as a dominating vertex, and no edges exist between the remaining vertices, $G$ is called a **star graph**, and a star graph of order $n + 1$ ($n \geq 1$) is denoted as $S_n$.

If an undirected simple graph $G = \left( V, E \right)$ satisfies the condition that there exists a vertex $v$ acting as a dominating vertex, and the other vertices form a cycle, $G$ is called a **wheel graph**, and a wheel graph of order $n + 1$ ($n \geq 3$) is denoted as $W_n$.

If all edges of an undirected simple graph $G = \left( V, E \right)$ form exactly one simple path, $G$ is called a **chain** (or **path graph**), and a chain of order $n$ is denoted as $P_n$. It is easy to see that a chain is obtained by removing one edge from a cycle graph.

If an undirected connected graph contains no cycles, it is called a **tree**. For related content, see [Tree Basics](./tree-basic.md).

If an undirected connected graph contains exactly one cycle, it is called a **pseudotree**.

If a directed weakly connected graph has an in-degree of $1$ for every vertex, it is called an **out-branching pseudotree** (or **unicyclic directed graph**).

If a directed weakly connected graph has an out-degree of $1$ for every vertex, it is called an **in-branching pseudotree** (or **functional graph**).

Multiple trees can form a **forest**, multiple pseudotrees can form a **pseudoforest**, multiple out-branching pseudotrees can form an **out-branching pseudoforest**, and multiple in-branching pseudotrees can form an **in-branching pseudoforest** (or **functional graph**).

If every edge of an undirected connected graph belongs to at most one cycle, it is called a **cactus**. Multiple cacti can form a **desert**.

If the vertex set of a graph can be divided into two parts such that there are no edges within either part, the graph is a **bipartite graph**. If there is an edge between any two vertices not in the same part in a bipartite graph, the graph is a **complete bipartite graph** (or **biclique**). A complete bipartite graph with $n$ vertices in one part and $m$ vertices in the other is denoted as $K_{n, m}$. For related content, see [Bipartite Graph](./bi-graph.md).

If a graph can be drawn in a plane such that no two edges intersect except at their endpoints, the graph is a **planar graph**. For a simple connected planar graph $G=(V, E)$ with $|V|\ge 3$, $|E|\le 3|V|-6$.  
**Kuratowski's Theorem**: A graph is planar if and only if it does not contain a subgraph that is **homeomorphic** to $K_5$ or $K_{3, 3}$. Two graphs $G$ and $G'$ are homeomorphic if both can be transformed into the same graph by adding a number of vertices of degree $2$ onto their edges[^ref1].

## Isomorphism

For two graphs $G$ and $H$, if there exists a bijection $f : V(G) \to V(H)$ such that $(u,v)\in E(G)$ if and only if $(f(u),f(v))\in E(H)$, then $f$ is called an **isomorphism** from $G$ to $H$, and the graphs $G$ and $H$ are said to be **isomorphic**, denoted as $G \cong H$.

From the definition, if $G \cong H$, the following must hold:

-   $|V(G)|=|V(H)|, |E(G)|=|E(H)|$
-   $G$ and $H$ have the same non-increasing sequence of vertex degrees
-   $G$ and $H$ have isomorphic induced subgraphs

## Binary Operations on Undirected Simple Graphs

For undirected simple graphs, we can define the following binary operations:

**Intersection**: The intersection of graphs $G = \left( V_1, E_1 \right)$ and $H = \left( V_2, E_2 \right)$ is defined as $G \cap H = \left( V_1 \cap V_2, E_1 \cap E_2 \right)$.

It is easy to prove that the intersection of two undirected simple graphs is still an undirected simple graph.

**Union**: The union of graphs $G = \left( V_1, E_1 \right)$ and $H = \left( V_2, E_2 \right)$ is defined as $G \cup H = \left( V_1 \cup V_2, E_1 \cup E_2 \right)$.

**Sum / Direct Sum**: For $G = \left( V_1, E_1 \right)$ and $H = \left( V_2, E_2 \right)$, construct any $H' \cong H$ such that $V \left( H' \right) \cap V_1 = \varnothing$ ($H'$ can be equal to $H$). Any graph isomorphic to $G \cup H'$ is called the sum/direct sum/disjoint union of $G$ and $H$, denoted as $G + H$ or $G \oplus H$.

If the vertex sets of $G$ and $H$ are already disjoint, then $G \cup H = G + H$.

For example, a forest can be defined as the sum of several trees.

???+ note "Difference between Union and Sum"
    One can understand that "union" merges vertices and edges with the same "names" in the two graphs, while "sum" does not.

## Special Vertex/Edge Sets

### Dominating Set

For an undirected graph $G=(V, E)$, if $V'\subseteq V$ and for all $v\in(V\setminus V')$ there exists an edge $(u, v)\in E$ such that $u\in V'$, then $V'$ is a **dominating set** of graph $G$.

The size of the minimum dominating set of an undirected graph $G$ is denoted as $\gamma(G)$. Finding the minimum dominating set of a graph is [NP-hard](../misc/cc-basic.md#p-vs-np-mathsfpmathsfnp).

For a directed graph $G=(V, E)$, if $V'\subseteq V$ and for all $v\in(V\setminus V')$ there exists an edge $(u, v)\in E$ such that $u\in V'$, then $V'$ is an **out-dominating set** of graph $G$. Similarly, one can define an **in-dominating set** for a directed graph.

The size of the minimum out-dominating set of a directed graph $G$ is denoted as $\gamma^+(G)$, and the size of the minimum in-dominating set is denoted as $\gamma^-(G)$.

### Edge Dominating Set

For a graph $G=(V, E)$, if $E'\subseteq E$ and for all $e\in(E\setminus E')$ there exists an edge in $E'$ that shares a common vertex with $e$, then $E'$ is an **edge dominating set** of graph $G$.

Finding the minimum edge dominating set of a graph is [NP-hard](../misc/cc-basic.md#p-vs-np-mathsfpmathsfnp).

### Independent Set

For a graph $G=(V, E)$, if $V'\subseteq V$ and no two vertices in $V'$ are adjacent, then $V'$ is an **independent set** of graph $G$.

The size of the maximum independent set of a graph $G$ is denoted as $\alpha(G)$. Finding the maximum independent set of a graph is [NP-hard](../misc/cc-basic.md#p-vs-np-mathsfpmathsfnp).

[^ref1]: This refers to subdivision of edges.

### Matching

For a graph $G=(V, E)$, if $E'\subseteq E$ such that no two distinct edges in $E'$ share a common endpoint, and no edge in $E'$ is a self-loop, then $E'$ is a **matching** of graph $G$, also known as an **independent edge set**. If a vertex is an endpoint of an edge in the matching, it is said to be **matched** or **saturated**; otherwise, it is **unmatched**.

A matching with the maximum number of edges is called a **maximum-cardinality matching**. The size of the maximum matching of graph $G$ is denoted by $\nu(G)$.

If the edges are weighted, the matching with the maximum sum of weights is called a **maximum-weight matching**.

If a matching is such that adding any other edge would violate the matching property, it is a **maximal matching**. A maximum matching is a maximal matching, and every maximum matching is a maximal matching. A maximal matching is necessarily an edge dominating set, but an edge dominating set is not necessarily a matching. The size of the minimum maximal matching is equal to the size of the minimum edge dominating set, but the minimum edge dominating set is not necessarily a matching. Finding the minimum maximal matching is NP-hard.

If every vertex in a graph is matched in a matching, it is a **perfect matching**. If exactly one vertex is unmatched in a matching, it is a **near-perfect matching**.

Counting the number of matchings or perfect matchings in a general graph or bipartite graph is [#P-complete](../misc/cc-basic.md#p).

For a matching $M$, a path is called an **alternating path** if it starts at an unmatched vertex and its edges alternate between being in $M$ and not in $M$. An alternating path that ends at an unmatched vertex is called an **augmenting path**.

**Tutte's Theorem**: An undirected graph $G$ of order $n$ has a perfect matching if and only if for every $V' \subset V(G)$, $p_{\text{odd}}(G-V')\leq |V'|$, where $p_{\text{odd}}$ denotes the number of connected components of odd order.

**Tutte's Theorem (Corollary)**: Every bridgeless 3-regular graph has a perfect matching.

### Vertex Cover

For a graph $G=(V, E)$, if $V'\subseteq V$ such that $\forall e\in E$, at least one endpoint of $e$ is in $V'$, then $V'$ is a **vertex cover** of graph $G$.

In a graph without isolated vertices, a vertex cover must be a dominating set, but a minimal vertex cover is not necessarily a minimal dominating set.

A set of vertices is a vertex cover if and only if its complement is an independent set; therefore, the complement of a minimum vertex cover is a maximum independent set. Finding the minimum vertex cover of a graph is [NP-hard](../misc/cc-basic.md#p-vs-np-mathsfpmathsfnp).

The size of any matching in a graph does not exceed the size of any vertex cover. For a complete bipartite graph $K_{n, m}$, the sizes of both the maximum matching and the minimum vertex cover are $\min(n, m)$.

### Edge Cover

For a graph $G=(V, E)$, if $E'\subseteq E$ such that $\forall v\in V$, $v$ is incident to at least one edge in $E'$, then $E'$ is an **edge cover** of graph $G$.

The size of the minimum edge cover is denoted by $\rho(G)$, which can be obtained by greedily extending a maximum matching: for every unmatched vertex, add one of its incident edges to the maximum matching to obtain a minimum edge cover.

A maximum matching can also be obtained from a minimum edge cover: for every pair of edges in the minimum edge cover that share a common vertex, remove one of them.

The size of the minimum edge cover plus the size of the maximum matching equals the number of vertices in the graph, i.e., $\rho(G)+\nu(G)=|V(G)|$.

The size of the maximum matching of a graph does not exceed the size of the minimum edge cover, i.e., $\nu(G)\le\rho(G)$. Specifically, a perfect matching is always a minimum edge cover, which is the only case where the equality holds.

The size of any independent set of a graph does not exceed the size of any edge cover. For a complete bipartite graph $K_{n, m}$, the sizes of both the maximum independent set and the minimum edge cover are $\max(n, m)$.

### Clique

For a graph $G=(V, E)$, if $V'\subseteq V$ such that any two distinct vertices in $V'$ are adjacent, then $V'$ is a **clique** of graph $G$. The subgraph induced by a clique is a complete graph.

If a clique is such that adding any other vertex would violate the clique property, it is a **maximal clique**.

The size of the maximum clique of a graph is denoted by $\omega(G)$. The size of the maximum clique is equal to the size of the maximum independent set of its complement graph, i.e., $\omega(G)=\alpha(\bar{G})$. Finding the maximum clique of a graph is [NP-hard](../misc/cc-basic.md#p-vs-np-mathsfpmathsfnp).

## References

[OI Transit - Graph Theory Concepts](https://yhx-12243.github.io/OI-transit/memos/14.html)

[Wikipedia](https://en.wikipedia.org/wiki/Glossary_of_graph_theory_terms) (and corresponding entries for related concepts)

Discrete Mathematics (Revised Edition), edited by Tian Wencheng and Zhou Luxin, Tianjin Literature and Art Publishing House, pp. 184-187.

Dai Yiqi, Hu Guanzhang, Chen Wei. Graph Theory and Algebraic Structures [M]. Beijing: Tsinghua University Press, 1995.

[^ref1]: This operation is also called subdivision.
