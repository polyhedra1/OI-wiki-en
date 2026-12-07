author: jifbt, Mayuri0v0

## Definition

For the definitions of the following concepts, please refer to [Graph Theory Concepts](./concept.md):

-   Edge connectivity, edge cut;
-   Vertex connectivity, vertex cut;
-   Clique.

## Properties

### Whitney's Inequality

**Whitney's Inequality** (1932) establishes a relation between the vertex connectivity $\kappa$, the edge connectivity $\lambda$, and the minimum degree $\delta$:

$$
\kappa \le \lambda \le \delta
$$

???+ note "Proof"
    Intuitively, if there is an edge cut of size $\lambda$, picking one endpoint from each of these edges yields a vertex cut of size at most $\lambda$, so the first inequality holds.
    
    All edges incident to a vertex of minimum degree (choose one arbitrarily if there are multiple) form an edge cut of size $\delta$, so the second inequality holds as well.

This inequality cannot be improved; in other words, for every triplet satisfying it, there exists a graph that achieves it.

???+ note "Construction"
    Connect two cliques of size $\delta + 1$ using $\lambda$ edges, such that $\lambda$ and $\kappa$ distinct vertices from the two cliques respectively are incident to these edges.

### Menger's Theorem

From the [Maximum Flow Minimum Cut Theorem](./flow/min-cut.md) (also known as the Ford–Fulkerson Theorem), it follows that the maximum number of pairwise edge-disjoint paths between two vertices is equal to the minimum size of an edge cut separating them (this corollary is also known as **Menger's Theorem** — Translator's Note).

## Computation

Assume all edge weights in the graphs below are $1$.

### Computing Edge Connectivity via Maximum Flow

Iterate over all vertex pairs $(s, t)$, and run a maximum flow with edge capacities equal to $1$, taking $s$ as the source and $t$ as the sink. This requires $O(n^2)$ max flow computations. Using the Edmonds–Karp algorithm, the complexity is $O(|V|^3 |E|^2)$. Using the Dinic algorithm yields a better complexity of $O(|V|^2 |E| \min(|V|^{2/3}, |E|^{1/2}))$.

### Global Minimum Cut

Using the [Stoer–Wagner Algorithm](./stoer-wagner.md), we only need to run a source-sink-free minimum cut once. The time complexity is $O(|V||E| + |V|^{2}\log|V|)$, which can generally be approximated as $O(|V|^3)$.

### Vertex Connectivity

Again, we iterate over all vertex pairs. This time, we split each vertex $x$ (other than the source and sink) into two vertices $x_1$ and $x_2$, with a directed edge $(x_1, x_2)$ between them. We replace each original edge $(u, v)$ in the graph with two directed edges: $(u_2, v_1)$ and $(v_2, u_1)$. Under this construction, the maximum flow equals the size of the minimum vertex cut between $s$ and $t$ (also known as the local vertex connectivity). The complexity is the same as that of computing edge connectivity using maximum flow.

**This page was translated from the blog posts [Рёберная связность. Свойства и нахождение](http://e-maxx.ru/algo/rib_connectivity) and [Вершинная связность. Свойства и нахождение](http://e-maxx.ru/algo/vertex_connectivity), along with their English translation [Edge connectivity/Vertex connectivity](https://cp-algorithms.com/graph/edge_vertex_connectivity.html). The copyright of the Russian version is Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**

## Further Reading

-   The paper [*Connectivity Algorithms*](https://www.cse.msu.edu/~cse835/Papers/Graph_connectivity_revised.pdf) reviews recent advances in algorithms for computing connectivity. Interested readers may check it out.
