This article introduces (planar) graphs and their related concepts.

## Planar Graphs

If a graph $G$ can be drawn in a plane $S$ such that no edges intersect except at their endpoints, then $G$ is said to be embeddable in plane $S$, and $G$ is called a **planar graph**. The resulting drawing without intersecting edges is called a planar representation or **planar embedding** of $G$. This planar embedding of a planar graph is also called a **plane graph**.

???+ info "Planar Graph"
    In different Chinese texts, the meaning of the Chinese term for "planar graph / plane graph" may vary. In this article's definition, a planar graph is a graph-theoretic object that may be embedded in the plane in different ways; a plane graph is a geometric object that, in addition to its graph-theoretic structure, requires a specified way of drawing the graph. The same planar graph often corresponds to multiple plane graphs. Therefore, if the conclusions stated in this article depend only on the graph-theoretic structure, the term "planar graph" will be used; if they depend on the planar embedding of the graph, the term "plane graph" will be used.

The following are simple examples of plane graphs:

![](images/planar-1.svg)

(Left: Butterfly graph; Right: Complete graph of order 4, $K_4$)

The following are simple examples of non-planar graphs:

![](images/planar-2.svg)

(Left: Complete graph of order 5, $K_5$; Right: Complete bipartite graph with 3 vertices in each part, $K_{3,3}$)

## Properties

This section introduces the properties of plane graphs.

### Faces and Their Degrees

Let $G$ be a plane graph. The edges of $G$ divide the plane into several regions, each of which is called a **face** of $G$. The unbounded region is called the **unbounded face** or **external face**, while the bounded regions are called finite or internal faces. Every plane graph has exactly one external face.

The circuit formed by all edges surrounding a face is called the **boundary** of that face, and the edges in the boundary are said to be **incident** to the face. The length of the boundary is called the **degree** of the face. When calculating the degree of a face, every cut edge is counted twice. The sum of the degrees of all faces in a plane graph is equal to twice the number of edges $|E|$.

In a plane graph, the boundary of a face of degree 1 corresponds to a self-loop in the graph, and the boundary of a face of degree 2 usually corresponds to a pair of multiple edges in the graph[^face-2]. In a simple connected plane graph with $|V| \ge 3$ vertices, all faces have a degree of at least 3.

### Euler's Formula

An important property of plane graphs is **Euler's formula**. It gives the relationship between the number of vertices $|V|$, the number of edges $|E|$, and the number of faces $|F|$ of a graph.

???+ note "Euler's Formula"
    For a connected plane graph $G$, we have
    
    $$
    |V| - |E| + |F| = 2.
    $$
    
    ??? note "Proof"
        We apply mathematical induction on the number of faces $|F|$. The base case is $|F|=1$. In this case, the plane graph has exactly one external face, and all edges are cut edges. Therefore, the graph $G$ is a tree, which must satisfy $|E|=|V|-1$. Substituting this into Euler's formula shows it holds. Assume Euler's formula holds for plane graphs with $|F|=k$ faces. For a plane graph $G$ with $|F|=k+1$ faces, there must exist a non-cut edge $e$ that is a common edge between two different faces. Removing edge $e$ from the graph results in a graph $G-e$ with $|V|$ vertices, $|E|-1$ edges, and $|F|-1$ faces. By the inductive hypothesis, Euler's formula holds for $G-e$, i.e., $|V|-(|E|-1)+(|F|-1)=2$. Rearranging this yields Euler's formula for graph $G$. Thus, by mathematical induction, Euler's formula holds for all plane graphs.

???+ note "Corollary"
    For a plane graph $G$ with $k$ connected components, we have
    
    $$
    |V| - |E| + |F| = k + 1.
    $$
    
    ??? note "Proof"
        Each connected component of graph $G$ is a plane graph, but these components share the same external face. Therefore, applying Euler's formula directly to these connected components and summing them up, the total number of vertices and edges is correct, but the total number of faces is increased by $(k-1)$ because the unique external face is counted $k$ times in total. Taking this correction into account, we get $|V|-|E|+|F| = 2k - (k-1) = k+1$.

From this, we can derive the relationship between the number of edges and vertices in a plane graph.

???+ note "Theorem"
    For a plane graph $G$ with $k$ connected components, if every face of $G$ has a degree of at least $l \ge 3$, then
    
    $$
    |E| \le \dfrac{l}{l-2}(|V|-k-1).
    $$
    
    ??? note "Proof"
        Since the degree of each face of $G$ is at least $l$, the sum of the degrees of all faces is at least $l|F|$, i.e., $2|E| \ge l|F|$. Substituting this into the corollary of Euler's formula $|V| - |E| + |F| = k + 1$, we get
        
        $$
        2|E| \ge l(k + 1 - |V| + |E|).
        $$
        
        Using $l \ge 3$ to solve for $|E|$, we obtain
        
        $$
        |E| \le \dfrac{l}{l-2}(|V|-k-1).
        $$

???+ note "Corollary"
    Let $G$ be a simple planar graph with $|V| \ge 3$. Then
    
    $$
    |E| \le 3|V|-6.
    $$
    
    ??? note "Proof"
        When $G$ is connected, all face degrees are at least 3. In the theorem above, taking $k=1$ and $l=3$ yields $|E| \le 3|V|-6$.
        
        When $G$ is disconnected, there are two cases:
        
        -   If there exists a connected component with at least 3 vertices, then for these components, we can establish the inequality $|E_i| \le 3|V_i|-6$. For connected components with fewer than 3 vertices, we must have $|E_i| \le |V_i| \le 3|V_i|$. Summing the inequalities for all connected components yields $|E| \le 3|V|-6$.
        -   If all connected components have fewer than 3 vertices, then overall we must have $|E| \le |V|$. Since $|V| \ge 3$ implies $|V| \le 3|V|-6$, the inequality $|E| \le 3|V|-6$ still holds.
        
        In summary, the proposition is proven.

This corollary shows that simple planar graphs are sparse graphs.

### Dual Graphs

Every plane graph has a corresponding (geometric) dual graph.

![](images/planar-dual-1.svg)

Let $G$ be a plane graph. We can construct the graph $G^*$ as follows:

1.  Place a vertex $v_i^*$ inside each face $f_i$ of $G$.
2.  For every edge $e$ of $G$, if $e$ is on the common boundary of faces $f_i$ and $f_j$, draw an edge $e^*$ connecting $v_i^*$ and $v_j^*$ such that it intersects $e$ exactly once and does not intersect any other edges of $G$ or $G^*$. Specifically, when $e$ appears on the boundary of only one face $f_i$, draw a self-loop associated with $v_i^*$ that intersects $e$.

The graph $G^*$ obtained in this way is called the **dual graph** of $G$.

???+ note "Theorem"
    Let $G^*$ be the dual graph of a plane graph $G$. Then $G^*$ is a connected plane graph. Furthermore, $G^{**}$ is isomorphic to $G$ if and only if $G$ is a connected graph.
    
    ??? note "Proof"
        The construction of $G^*$ guarantees that it is a plane graph. We also need to prove that $G^*$ is connected. For any two vertices $v^*_i, v^*_j$ in $G^*$, let the line segment connecting $v^*_i$ and $v^*_j$ in the plane pass through faces and edges of $G$ in the sequence $f_i, e_{s_1}, f_{s_1}, \dots, f_{s_{r-1}}, e_{s_r}, f_j$. These correspond to vertices and edges $v_i^*, e_{s_1}^*, v^*_{s_1}, \dots, v^*_{s_{r-1}}, e^*_{s_r}, v^*_j$ in the dual graph. From the construction of $G^*$, adjacent vertices and edges in the sequence are incident, so this describes a path in $G^*$. Thus, $G^*$ is connected.
        
        $G^{**}$ is the dual graph of $G^*$, which must be connected. Therefore, for $G$ to be isomorphic to $G^{**}$, a necessary condition is that $G$ is connected. Next, we prove this condition is also sufficient. To do this, we only need to show that when $G$ is connected, $G$ satisfies the construction requirements of the dual graph of $G^*$. Since the edges of $G^*$ and $G$ are naturally in correspondence, we only need to show that each face of $G^*$ contains exactly one vertex of $G$. For any face $f^*$ of $G^*$, let $e^*$ be an edge on its boundary; then one of the endpoints of the corresponding edge $e$ in $G$ must be inside face $f^*$. Therefore, there is at least one vertex of $G$ in face $f^*$. Since both $G^*$ and $G$ are connected, Euler's formula holds. Since $G$ and $G^*$ have the same number of edges, and the number of faces of $G$ equals the number of vertices of $G^*$, the number of vertices of $G$ must equal the number of faces of $G^*$. Thus, each face of $G^*$ contains exactly one vertex of $G$. The proposition is proven.

There are many correspondences between the structure of a plane graph and its dual graph:

-   Faces in $G$ correspond to vertices in $G^*$, edges in $G$ correspond to edges in $G^*$, and vertices in $G$ correspond to faces in $G^*$.
-   Self-loops in $G$ correspond to cut edges in $G^*$, and self-loops in $G^*$ correspond to cut edges in $G$.
-   Edge cut sets in $G$ correspond to circuits in $G^*$, and circuits in $G^*$ correspond to edge cut sets in $G$.

It should be noted that the concept of a dual graph only applies to a specific plane graph and cannot be defined for an arbitrary planar graph. In fact, the dual graphs of two isomorphic plane graphs are not necessarily isomorphic. That is, the dual graphs of different planar embeddings of the same graph may be different.

???+ example "Example"
    The figure below shows two isomorphic plane graphs whose dual graphs are not isomorphic.
    
    ![](images/planar-dual-2.svg)
    
    The reason the dual graphs are not isomorphic is that the right graph has a face of degree 1, and its dual graph has a vertex of degree 1, while the left graph does not.

Transforming problems about planar graphs into the dual graph is sometimes easier. A typical example is that the [minimum cut](./flow/min-cut.md) problem for planar graphs can be transformed into the [shortest path](./shortest-path.md) problem in the dual graph. Let $G$ be a planar graph with edge weights, and $s, t$ be two of its vertices. We want to find the minimum $s$-$t$ cut.

![](images/planar-dual-3.svg)

As shown in the figure, by choosing an appropriate planar embedding, $s$ and $t$ can be made to appear on the boundary of the external face of $G$. Additionally, by adding rays extending from $s$ and $t$, the external face is divided into two parts, $f_{+}$ and $f_{-}$. Based on this graph, construct the dual graph and assign edge weights to the corresponding edges in the dual graph. Then, the path (red thick line) between the vertices corresponding to faces $f_{+}$ and $f_{-}$ in the dual graph $G^*$ corresponds one-to-one with the $s$-$t$ edge cut set (black thick line) in graph $G$, and both have the same weight. Thus, solving for the shortest path in the dual graph yields the minimum $s$-$t$ cut in graph $G$.

A common misconception is to claim that the minimum cut of a planar graph equals the shortest path in the dual graph based on the transformation method above. In fact, it only applies when there exists a planar embedding of $G$ such that $s$ and $t$ are on the same face. However, in competitive programming problems where this knowledge point is tested, the given graphs often possess and come with such a planar embedding. Here is a theorem that can be used to determine its existence.

???+ note "Theorem"
    For two vertices $s, t$ of a planar graph $G=(V, E)$, there exists a planar embedding of $G$ such that $s$ and $t$ are on the same face if and only if $(V, E \cup \{(s, t)\})$ is a planar graph.
    
    ??? note "Proof"
        If there exists a planar embedding of $G$ such that $s$ and $t$ are on the same face, then an edge $(s, t)$ can be added within that face while maintaining the planarity of the graph.
        
        If $(V, E \cup \{(s, t)\})$ is a planar graph, then for any planar embedding of it, $s$ and $t$ are both on the face containing edge $(s, t)$. After removing $(s, t)$, $s$ and $t$ remain on the same face. The proposition is proven.

For example, in the figure below, adding the edge $(s, t)$ results in the non-planar graph $K_5$, so it does not have such a planar embedding, and the transformation above is not applicable.

![](images/planar-st.svg)

[^face-2]: Note that this refers to the boundary of the face. If a face is bounded by a pair of multiple edges, its degree is 2.

### Further Results

Of course, there are many other famous results regarding planar graphs. This section briefly lists them without discussion.

???+ note "Four Color Theorem"
    Planar graphs (without self-loops) are $4$-colorable.

???+ note "Fáry's Theorem"
    Every simple planar graph has a planar embedding where all edges are straight line segments.

???+ note "Theorem (Wood)"
    A planar graph has at most $8|V|-16$ maximal cliques.

???+ note "Theorem (Tutte)"
    Every $4$-connected planar graph is a Hamiltonian graph.

## Recognition

This section discusses methods to determine whether a given graph is a planar graph.

### Forbidden Graphs

The most classic characterization of planar graphs is given by **forbidden graphs**.

First, $K_5$ and $K_{3,3}$ are not planar graphs.

???+ note "Theorem"
    $K_5$ and $K_{3,3}$ are not planar graphs.
    
    ??? note "Proof"
        As stated earlier, a simple connected planar graph with $|V|\ge 3$ must satisfy
        
        $$
        |E| \le \dfrac{l}{l-2}(|V|-2).
        $$
        
        where $l$ is the minimum face degree. For $K_5$, $l=3, |V|=5, |E|=10$, so $K_5$ cannot be drawn as a planar graph. For $K_{3,3}$, $l=4, |V|=6, |E|=9$, so $K_{3,3}$ cannot be drawn as a planar graph.

In fact, these are the minimal structures that make a graph non-planar. That is, as long as a graph does not contain these two graphs as sub-structures (in a certain sense), the graph must be planar.

The first planarity testing theorem is Kuratowski's Theorem. It uses the concept of graph homeomorphism: two graphs $G_1$ and $G_2$ are said to be **homeomorphic** if they are isomorphic, or if they become isomorphic after repeatedly inserting or deleting vertices of degree $2$. Based on this, the following result can be stated:

???+ note "Kuratowski's Theorem"
    A graph $G$ is planar if and only if it does not contain a subgraph homeomorphic to $K_5$ or $K_{3,3}$.

Another related theorem is Wagner's Theorem. It uses the contraction operation to characterize planar graphs. The contraction operation refers to repeatedly contracting an edge of a graph into a single vertex. Based on this, the following result can be stated:

???+ note "Wagner's Theorem"
    A graph $G$ is planar if and only if it does not contain a subgraph that can be contracted to $K_5$ or $K_{3,3}$.

It is relatively obvious that planar graphs do not contain these types of subgraphs, so the key part of both theorems lies in the sufficiency of the respective forbidden graph conditions. Since a subgraph homeomorphic to $K_5$ or $K_{3,3}$ can always be contracted to them, but the converse is not necessarily true, Kuratowski's Theorem provides a weaker and easier-to-verify condition for determining planarity.

### Planarity Testing Algorithms

Although it may not seem easy, the planarity testing problem actually has many linear-time algorithms. However, because these algorithms are usually quite complex to implement, they almost never appear in competitive programming.

The earliest linear-time algorithm is the Hopcroft–Tarjan algorithm[^ht74], but its implementation is quite complex. The de Fraysseix–Ossona de Mendez–Rosenstiehl algorithm (also known as the LR planarity algorithm) [^dor06][^df08][^bra09] further improved the flow of the Hopcroft–Tarjan algorithm and is currently one of the best planarity testing algorithms. Python's NetworkX library [implements](https://github.com/networkx/networkx/blob/main/networkx/algorithms/planarity.py) this algorithm.

Another equally excellent algorithm is the Boyer–Myrvold algorithm [^bm99][^bm04]. It can determine whether a given graph is planar in linear time. Moreover, if the graph is planar, the algorithm will output a planar embedding; otherwise, the algorithm will output a Kuratowski subgraph (i.e., a subgraph homeomorphic to $K_5$ or $K_{3,3}$). The C++ Boost library [implements](https://www.boost.org/doc/libs/1_67_0/boost/graph/planar_detail/boyer_myrvold_impl.hpp) this algorithm.

For more related algorithms, please refer to the literature provided at the end of this article.

## Special Planar Graphs

This section introduces several classes of special planar graphs.

### Maximal Planar Graphs

For a simple planar graph $G$, if adding an edge between any two non-adjacent vertices results in a graph that is no longer planar, $G$ is called a **maximal planar graph**. A planar embedding of a maximal planar graph is called a **maximal plane graph**.

???+ note "Theorem"
    A maximal planar graph $G$ must be connected. Furthermore, when $|V|\ge 3$, the graph $G$ has no cut edges.
    
    ??? note "Proof"
        If a planar graph $G$ is disconnected, then for any planar embedding, one can choose two vertices belonging to different connected components and connect them within the outer face. The resulting graph is clearly still planar, which means $G$ is not a maximal planar graph. Therefore, a maximal planar graph must be connected.
        
        If a planar graph $G$ has $|V|\ge 3$ and has a cut edge $e=(u,v)$, then the graph $G-e$ has exactly two connected components, with $u$ and $v$ belonging to different components. Suppose the component containing $v$ has at least two vertices. Then, one can first draw the component $G_1$ containing $u$ on the plane, select any face $f$ of $G_1$ whose boundary contains $u$, and draw the other component $G_2$ inside face $f$. Since $G_2$ is a simple graph, the boundary of its outer face cannot be a self-loop, so there must exist at least another vertex $w\neq u,v$. Connecting $v$ and $w$ to $u$ respectively yields a planar graph containing $G$ as a subgraph. Thus, $G$ is not a maximal planar graph. Therefore, a maximal planar graph with $|V|\ge 3$ must have no cut edges.

The structure of maximal planar graphs can be described more precisely.

???+ note "Theorem"
    For a planar graph $G$ with $|V|\ge 3$, it is a maximal planar graph if and only if it is a simple graph and every face has degree $3$.
    
    ??? note "Proof"
        The sufficiency of the condition is obvious. We only need to prove the necessity: in a maximal planar graph $G$ with $|V|\ge 3$, every face has degree $3$. Since $G$ is a connected simple planar graph and $|V|\ge 3$, all face degrees are at least $3$. Thus, if the proposition were false, there would exist a face $f$ with boundary length at least $4$. Since $G$ has no cut edges, this boundary must be a cycle. Let this cycle be $v_1v_2v_3v_4\cdots v_1$. If $v_1$ and $v_3$ are not adjacent, connecting $v_1$ and $v_3$ inside face $f$ would not violate planarity, contradicting the maximality of $G$. Thus, $v_1$ and $v_3$ must be adjacent. Similarly, $v_2$ and $v_4$ must be adjacent. However, the edges $(v_1,v_3)$ and $(v_2,v_4)$ cannot both appear inside face $f$. This means that the two edges must lie outside face $f$. But this is impossible: no matter how they are drawn, these two edges must intersect. Therefore, there are no faces of degree greater than $3$ in $G$. The original proposition is proven.

???+ note "Corollary"
    For a maximal planar graph $G$ with $|V|\ge 3$, we always have $|E|=3|V|-6$ and $|F|=2|V|-4$.

Since every face in a maximal planar graph is bounded by three edges, maximal planar graphs are also called **plane triangulations**.

### Outerplanar Graphs

Let $G$ be a planar graph. If $G$ has a planar embedding $\tilde{G}$ such that all vertices of $G$ lie on the boundary of one face of $\tilde{G}$, then $G$ is called an **outerplanar graph**. This embedding is also called an outerplanar embedding or an **outerplane graph**. Usually, the face whose boundary passes through all vertices is drawn as the outer face.

![](images/planar-outer.svg)

Outerplanar graphs are planar graphs, but the converse is not necessarily true. Outerplanar graphs can also be characterized using forbidden graphs.

???+ note "Theorem"
    A graph $G$ is outerplanar if and only if it does not contain a subgraph homeomorphic to $K_4$ or $K_{2,3}$.

For outerplanar graphs, we can also discuss the concept of maximal outerplanar graphs. For a simple outerplanar graph $G$, if adding an edge between any two non-adjacent vertices results in a graph that is no longer outerplanar, $G$ is called a **maximal outerplanar graph**. A maximal outerplanar embedding of a maximal outerplanar graph is called a **maximal outerplane graph**. A maximal outerplane graph is essentially a triangulation of a polygon in the plane.

???+ note "Theorem"
    For a maximal outerplanar graph $G$ with $|V|\ge 3$ where all vertices lie on the boundary of the outer face, the graph $G$ has exactly $|V|-2$ internal faces.
    
    ??? note "Proof"
        Apply mathematical induction on $|V|$. The base case is $|V|=3$. In this case, $G$ is a $3$-cycle and has only $1$ internal face, so the proposition holds. Assume the proposition holds for $|V|=k$. Now we prove that it holds for $|V|=k+1$.
        
        First, $G$ must have a vertex of degree $2$. Otherwise, except for vertices adjacent on the boundary of the outer face, all vertices would need to be connected to a third vertex. Let the vertices on the boundary of the outer face be numbered sequentially, and for each $i = 1,2,\cdots,k+1$, define $f(i)$ as the smallest index of a vertex connected to vertex $i$ that is not adjacent to it. Consider the possible values of $f(i)$. First, $1 < f(1)$. Since vertex $1$ is already connected to $f(1)$, the line between vertex $2$ and $f(2)$ cannot cross the edge $(1,f(1))$, so we must have $1 < 2 < f(2) < f(1)$. Similarly, $2 < 3 < f(3) < f(2)$. Since there are a finite number of vertices, this shrinking process must terminate in finite steps. Let $i^*$ be the maximum index $i$ satisfying $1 < \cdots < i-1 < i < f(i) < f(i-1) < \cdots < f(1)$. Since vertex $i^*$ and $f(i^*)$ are not adjacent, we must have $i^* < i^* + 1 < f(i^*)$. Repeating the previous argument, we should still have $i^* < i^*+1 < f(i^*+1) < f(i^*)$, which contradicts the maximality of $i^*$. This contradiction shows that $G$ must have a vertex of degree $2$.
        
        Let $v$ be a vertex of degree $2$. Deleting this vertex from $G$ yields an outerplanar graph $G-v$ with $k$ vertices. It must be a maximal outerplanar graph; otherwise, a method to validly add an edge to it would also apply to $G$. By the inductive hypothesis, $G-v$ has exactly $k-2$ internal faces, and deleting vertex $v$ reduces the number of internal faces of $G$ by exactly one. Thus, the number of internal faces of $G$ is $k-1$. The proposition is proven.

???+ note "Theorem"
    For an outerplanar graph $G$ with $|V|\ge 3$ where all vertices lie on the boundary of the outer face, $G$ is a maximal outerplanar graph if and only if the boundary of the outer face of $G$ is a cycle of length $|V|$, and all internal face boundaries are cycles of length $3$.
    
    ??? note "Proof"
        The sufficiency is obvious. In fact, consider connecting two non-adjacent vertices on the boundary of the outer face. If the connection occurs within the outer face, then not all vertices can appear on the boundary of a single face; otherwise, their connection must intersect the boundary of an internal face.
        
        Next, we prove the necessity. Suppose the boundary of the outer face $v_1v_2v_3\cdots v_nv_1~(n = |V|)$ is not a cycle. Then it must pass through a vertex multiple times, i.e., there exist $i\neq j$ with $i-j\neq\pm 1\pmod{n}$ such that $v_i=v_j$. Assume $1 < i < j < n$. At this point, edges associated with $v_{i-1}$ can only appear inside the bounded region enclosed by the circuit $v_jv_{j+1}\cdots v_nv_1\cdots v_{i-1}v_i$, and edges associated with $v_{i+1}$ can only appear inside the bounded region enclosed by the circuit $v_iv_{i+1}\cdots v_{j-1}v_{j}$, so $v_{i-1}$ and $v_{i+1}$ cannot be adjacent. We can add an edge $e$ connecting $v_{i-1}$ and $v_{i+1}$ in the outer face to obtain $G+e$. This is clearly also a planar graph, and all vertices are contained on the boundary of the outer face. This contradicts the maximal outerplanarity of $G$. Therefore, the outer face of $G$ must be a cycle of length $|V|$. The reason why all internal face boundaries of $G$ are cycles of length $3$ is consistent with the case of maximal planar graphs and will not be repeated.

???+ note "Corollary"
    For a maximal outerplanar graph $G$ with $|V|\ge 3$:
    
    1.  $|E|=2|V|-3$.
    2.  $G$ has at least $3$ vertices with degree $\le 3$, and at least $2$ vertices with degree $2$.
    3.  The vertex connectivity of $G$ is $2$.

## Practice Problems

-   [Luogu P3209 [HNOI2010] Planar Graph Testing](https://www.luogu.com.cn/problem/P3209)
-   [Luogu P3249 [HNOI2016] Mining Area](https://www.luogu.com.cn/problem/P3249)
-   [Luogu P4001 [ICPC-Beijing 2006] Wolf and Rabbit](https://www.luogu.com.cn/problem/P4001)
-   [Luogu P4073 [WC2013] Planar Graph](https://www.luogu.com.cn/problem/P4073)
-   [Luogu P7295 [USACO21JAN] Paint by Letters P](https://www.luogu.com.cn/problem/P7295)

## References and Notes

-   [Planar graph - Wikipedia](https://en.wikipedia.org/wiki/Planar_graph)
-   [Planarity testing - Wikipedia](https://en.wikipedia.org/wiki/Planarity_testing)
-   Bondy, John Adrian, and Uppaluri Siva Ramachandra Murty. Graph theory with applications. Vol. 290. London: Macmillan, 1976.
-   Diestel, Reinhard. Graph theory. Vol. 173. Springer Nature, 2025.
-   Patrignani, Maurizio. "Planarity Testing and Embedding." (2013): 1-42.

[^face-2]: However, this is not the only possibility. Two nested self-loops can also form a face of degree two. Additionally, the existence of a face of degree two does not necessarily imply that the graph is not simple; for example, in a graph with only one edge, the unique face (the outer face) is also of degree two.

[^ht74]: Hopcroft, John, and Robert Tarjan. "Efficient planarity testing." Journal of the ACM (JACM) 21, no. 4 (1974): 549-568.

[^dor06]: De Fraysseix, Hubert, Patrice Ossona De Mendez, and Pierre Rosenstiehl. "Trémaux trees and planarity." International Journal of Foundations of Computer Science 17, no. 05 (2006): 1017-1029.

[^df08]: De Fraysseix, Hubert. "Trémaux trees and planarity." Electronic Notes in Discrete Mathematics 31 (2008): 169-180.

[^bra09]: Brandes, Ulrik. "The left-right planarity test." Manuscript submitted for publication 3 (2009).

[^bm99]: Boyer, John M., and Wendy J. Myrvold. "Stop Minding Your p's and q's: A Simplified O (n) Planar Embedding Algorithm." In SODA, vol. 99, pp. 140-146. 1999.

[^bm04]: Boyer, John M., and Wendy J. Myrvold. "Simplified o (n) planarity by edge addition." Graph Algorithms and Applications 5 (2006): 241.
