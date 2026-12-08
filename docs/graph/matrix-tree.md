author: pw384, s0cks5, Watersail2005, Xeonacid

The Matrix Tree Theorem solves the problem of counting spanning trees in a graph.

## Notation Declaration

In this article, graphs (whether undirected or directed) are allowed to have multiple edges, but are assumed to have no self-loops by default.

??? note "Case with Self-loops"
    Self-loops do not affect the number of spanning trees; simply ignore them when calculating the Laplace matrix. However, when counting Eulerian circuits using the BEST theorem, degrees must include self-loops.

### Undirected Graph Case

Let $G$ be an undirected graph with $n$ vertices. Define the degree matrix $D(G)$ as

$$
D_{ii}(G) = \mathrm{deg}(i),\ D_{ij} = 0,\ i\neq j.
$$

Let $\#e(i,j)$ be the number of edges connecting vertex $i$ and vertex $j$, and define the adjacency matrix $A$ as

$$
A_{ij}(G)=A_{ji}(G)=\#e(i,j),\ i\neq j.
$$

Define the Laplace matrix (also known as the Kirchhoff matrix) $L$ as

$$
L(G) = D(G) - A(G).
$$

Let $t(G)$ denote the number of spanning trees of graph $G$.

### Directed Graph Case

Let $G$ be a directed graph with $n$ vertices. Define the out-degree matrix $D^\mathrm{out}(G)$ as

$$
D^\mathrm{out}_{ii}(G) = \mathrm{deg}^\mathrm{out}(i),\ D^\mathrm{out}_{ij} = 0,\ i\neq j.
$$

Define the in-degree matrix $D^\mathrm{in}(G)$ similarly.

Let $\#e(i,j)$ be the number of directed edges from vertex $i$ to vertex $j$, and define the adjacency matrix $A$ as

$$
A_{ij}(G)=\#e(i,j),\ i\neq j.
$$

Define the out-degree Laplace matrix $L^\mathrm{out}$ as

$$
L^\mathrm{out}(G) = D^\mathrm{out}(G) - A(G).
$$

Define the in-degree Laplace matrix $L^\mathrm{in}$ as

$$
L^\mathrm{in}(G) = D^\mathrm{in}(G) - A(G).
$$

Let $t^\mathrm{root}(G,k)$ denote the number of rooted spanning trees of $G$ rooted at $k$ where all edges point towards the root. Such a tree is called an arborescence (specifically, an in-arborescence).

Let $t^\mathrm{leaf}(G,k)$ denote the number of rooted spanning trees of $G$ rooted at $k$ where all edges point away from the root. Such a tree is called an out-arborescence.

## Theorem Statement

The Matrix Tree Theorem has several forms.

Define $[n]=\{1,2,\cdots,n\}$. The submatrix $A_{S,T}$ is the submatrix obtained by selecting elements $A_{i,j}$ where $i\in S$ and $j\in T$.

???+ note "Theorem 1 (Matrix Tree Theorem, Undirected Graph, Determinant Form)"
    For an undirected graph $G$ and any $k$, we have
    
    $$
    t(G) = \det L(G)_{[n]\setminus\{k\},[n]\setminus\{k\}}.
    $$
    
    That is, all $(n-1)$-order principal minors of the Laplace matrix of an undirected graph are equal, and each is equal to the number of spanning trees of the graph.

???+ note "Corollary 1 (Matrix Tree Theorem, Undirected Graph, Eigenvalue Form)"
    Let $\lambda_1\ge\lambda_2\ge\cdots\ge\lambda_{n-1}\ge\lambda_n=0$ be the $n$ eigenvalues of $L(G)$. Then
    
    $$
    t(G) = \frac{1}{n}\lambda_1\lambda_2\cdots\lambda_{n-1}.
    $$

???+ note "Theorem 2 (Matrix Tree Theorem, Directed Graph In-Arborescence, Determinant Form)"
    For a directed graph $G$ and any $k$, we have
    
    $$
    t^\mathrm{root}(G,k) = \det L^\mathrm{out}(G)_{[n]\setminus\{k\},[n]\setminus\{k\}}.
    $$
    
    That is, the principal minor obtained by deleting the $k$-th row and $k$-th column of the out-degree Laplace matrix equals the number of in-arborescences rooted at $k$.

Therefore, to count all in-arborescences of a graph, simply sum $t^\mathrm{root}(G,k)$ over all possible roots $k$.

???+ note "Theorem 3 (Matrix Tree Theorem, Directed Graph Out-Arborescence, Determinant Form)"
    For a directed graph $G$ and any $k$, we have
    
    $$
    t^\mathrm{leaf}(G,k) = \det L^\mathrm{in}(G)_{[n]\setminus\{k\},[n]\setminus\{k\}}.
    $$
    
    That is, the principal minor obtained by deleting the $k$-th row and $k$-th column of the in-degree Laplace matrix equals the number of out-arborescences rooted at $k$.

Therefore, to count all out-arborescences of a graph, simply sum $t^\mathrm{leaf}(G,k)$ over all possible roots $k$.

???+ note "Note"
    In-arborescences are sometimes called "root-directed" trees, but because calculating them uses out-degrees, the term "in-arborescence" is used here to avoid confusion between $\mathrm{in}$ and $\mathrm{out}$.

## Proof of the Theorem

Noting that the forms of the theorems above are extremely similar, we provide a unified proof and extend the conclusions to weighted graphs.

The general outline of the proof is as follows:

-   First, all cases can be reduced to the case of counting in-arborescences in a directed graph;
-   Use matrix language to provide the necessary and sufficient conditions for a set of selected edges to form an in-arborescence;
-   Relate the edge selection process to the determinant of the Laplace matrix using the Cauchy–Binet formula;
-   Finally, convert the determinant-based conclusions into eigenvalue-based conclusions.

### Lemma: Cauchy–Binet Formula

???+ note "Lemma 1 (Cauchy–Binet)"
    Given an $n\times m$ matrix $A$ and an $m\times n$ matrix $B$, we have
    
    $$
    \det(AB)=\sum_{S\subset[m];~|S|=n}\det A_{[n],S}\det B_{S,[n]},
    $$
    
    Here, the summation is over all subsets $S$ of $[m]$ with size $n$. If $n>m$, then $\det(AB)=0$.
    
    ??? note "Proof (Combinatorial Perspective)"
        Referring to the model in ["NOI2021" Path Intersections](https://loj.ac/p/3533), first consider the combinatorial meaning of the determinant. For an $n\times n$ matrix $C$, construct a Directed Acyclic Graph (DAG) $G=(V,E)$ where the vertex set is $V=[2]\times[n]\subset\mathbb R^2$, representing two columns of points in the plane. Let the left column be $L=\{l_i=(1,i):i\in[n]\}$ and the right column be $R=\{r_i=(2,i):i\in[n]\}$. The directed edge set is $E=\{(l_i,r_j):i,j\in[n]\}$ with edge weights $w(l_i,r_j)=C_{i,j}$. In the graph, a subset of edges $E^\sigma\subset E$ of size $n$ is called a path group if all starting points are distinct and all ending points are distinct. Clearly, a path group $E^\sigma$ corresponds one-to-one with a permutation $\sigma$ on $[n]$. If drawn in the plane, these edges may intersect; the number of intersections (counted with multiplicity) equals the number of inversions of $\sigma$. This is because edge $(l_i,r_{\sigma(i)})$ and edge $(l_j,r_{\sigma(j)})$ intersect if and only if $(i-j)(\sigma(i)-\sigma(j))< 0$, which is an inversion pair. For convenience, we define the parity of the path group as the parity of the number of intersections. Thus, if we count these path groups by weight, subtracting the count of path groups with an odd number of intersections from those with an even number, we obtain the Leibniz expansion of the determinant:
        
        $$
        \det(C)=\sum_{\sigma\in S_n}\mathrm{sgn}(\sigma)\prod_{i\in[n]}C_{i,\sigma(i)},
        $$
        
        where $S_n$ is the symmetric group on $[n]$ and $\mathrm{sgn}(\sigma)$ is the sign of the permutation $\sigma$.
        
        After understanding the combinatorial meaning of the determinant, we can use the following model to prove the Cauchy–Binet formula. For an $n\times m$ matrix $A$ and an $m\times n$ matrix $B$, construct a DAG $G=(V,E)$ with $V=L\cup D\cup R$, where $L=\{l_i=(1,i):i\in[n]\}$, $D=\{d_i=(2,i):i\in[m]\}$, and $R=\{r_i=(3,i):i\in[n]\}$. The edge set is $E=E_L\cup E_R$, where $E_L=\{(l_i,d_j):i\in[n],j\in[m]\}$ and $E_R=\{(d_j,r_i):j\in[m],i\in[n]\}$, with weights $w(l_i,d_j)=A_{i,j}$ and $w(d_j,r_i)=B_{j,i}$. Considering path groups from $L$ through $D$ to $R$ (where paths do not share vertices), we show that both sides of the Cauchy–Binet formula calculate this signed count.
        
        For the left side, based on graph $G$, construct a new graph $G'$ with vertex set $V'=L\cup R$ and edges $E'=\{(l_i,r_j):i,j\in[n]\}$, where the edge weight is $\sum_{k\in[m]}A_{i,k}B_{k,j}$, which is exactly $(AB)_{i,j}$. This simplifies the three-layer graph to two layers. However, path groups in $G'$ do not correspond one-to-one with those in $G$. Since each path in $G'$ corresponds to multiple simple paths in $G$, counting path groups in $G'$ involves products that effectively combine paths in $G$, potentially sharing intermediate vertices. These cases cancel out because for $i_1 < i_2$ and $j_1 < j_2$, the two path pairs $(l_{i_1}\rightarrow d\rightarrow r_{j_1}, l_{i_2}\rightarrow d\rightarrow r_{j_2})$ and $(l_{i_1}\rightarrow d\rightarrow r_{j_2}, l_{i_2}\rightarrow d\rightarrow r_{j_1})$ have opposite intersection parities. Thus, $\det(AB)$ provides the signed count.
        
        For the right side, it enumerates all possible combinations of intermediate points. Given any subset $S\subset D$ with $|S|=n$, the signed count of paths from $L$ to $R$ passing through $S$ is the product of the signed counts of paths from $L$ to $S$ and from $S$ to $R$. Summing over all $S$ yields the right side.
    
    ??? note "Proof (Algebraic Perspective)"
        The combinatorial proof can be translated into an algebraic one. Alternatively, when $m<n$, the determinant is zero because
        
        $$
        \mathrm{rank}(AB)\le \min\{\mathrm{rank}(A),\mathrm{rank}(B)\}\le m< n.
        $$
        
        When $m=n$, Cauchy–Binet is simply the property that the determinant of a product is the product of the determinants.
        
        When $m>n$, note that
        
        $$
        x^{m-n}\det(xI_n+AB) = \det(xI_m+BA).
        $$
        
        Using the known result that the coefficient of $x^{n-k}$ in $\det(xI_n+C)$ is the sum of all $k$-order principal minors of $C$, comparing coefficients on both sides yields
        
        $$
        \det(AB) = \sum_{S\subset[m];~|S|=n}\det (BA)_{S,S} = \sum_{S\subset[m];~|S|=n}\det B_{S,[n]}\det A_{[n],S} = \sum_{S\subset[m];~|S|=n}\det A_{[n],S}\det B_{S,[n]}.
        $$
        
        where the second equality uses the $m=n$ case.

### Characterizing Graph Structure with Incidence Matrices

For a directed graph $G=(V,E)$ with $n$ vertices and $m$ edges, where each edge $e$ is assigned a weight $w(e)$, we can define the $m \times n$ out-degree incidence matrix

$$
M^\mathrm{out}_{ij}=\begin{cases}
\sqrt{w(e_i)},&\exists u(e_i=(v_j,u)),\\
0,&\textrm{otherwise},
\end{cases}
$$

and the $m \times n$ in-degree incidence matrix

$$
M^\mathrm{in}_{ij}=\begin{cases}
\sqrt{w(e_i)},&\exists u(e_i=(u,v_j)),\\
0,&\textrm{otherwise}.
\end{cases}
$$

Each row records an edge: the out-degree incidence matrix $M^\mathrm{out}$ records the starting vertex of the edge, and the in-degree incidence matrix $M^\mathrm{in}$ records the ending vertex of the edge.

A simple calculation shows

$$
D^\mathrm{out}(G) = (M^\mathrm{out})^T M^\mathrm{out},\ A(G) = (M^\mathrm{out})^T M^\mathrm{in},\ D^\mathrm{in}(G) = (M^\mathrm{in})^T M^\mathrm{in}.
$$

Furthermore, we have

$$
L^\mathrm{out}(G) = (M^\mathrm{out})^T (M^\mathrm{out}-M^\mathrm{in}),\ L^\mathrm{in}(G) = (M^\mathrm{in}-M^\mathrm{out})^T M^\mathrm{in}.
$$

The Cauchy–Binet formula mentioned earlier shows that the principal minors of the Laplacian matrix are actually sums of various substructures. Each substructure reflects the properties of the corresponding subgraph.

???+ note "Lemma 2"
    For a vertex subset $W \subseteq V$ and an edge subset $S \subseteq E$, if they satisfy $|W|=|S| \le n$, then when the subgraph $T=(V,S)$ is an arborescence rooted at $V \setminus W$, the corresponding expression
    
    $$
    \det(M^\mathrm{out}_{S,W})\det(M^\mathrm{out}_{S,W}-M^\mathrm{in}_{S,W})
    $$
    
    is equal to $\prod_{e \in S} w(e)$, denoted as $w(T)$; otherwise, the expression is equal to zero.
    
    ??? note "Proof"
        Without loss of generality, assume $w(e)=1$. According to the multilinearity of the determinant, each row of the determinant can extract a factor of $\sqrt{w(e)}$, and the product of these factors is $w(T)$.
        
        First, analyze the conditions under which the two factors are zero. Each row of the first factor $\det(M^\mathrm{out}_{S,W})$ contains at most one non-zero entry, which is $+1$. If any row is all zeros, or if two rows have their $+1$ in the same column, the determinant must be zero. Therefore, the determinant is non-zero if and only if each row and each column has exactly one $+1$, meaning the starting vertex of every edge in $S$ is in $W$, and every vertex in $W$ is exactly the starting vertex of one edge in $S$. It is known that for $T$ to be an arborescence rooted at $V \setminus W$, a necessary condition is that every vertex except the root has exactly one parent, which necessarily makes this factor non-zero; however, the converse is not necessarily true because we cannot guarantee the absence of cycles, so we must examine the second factor. Note that the endpoints of $S$ are not necessarily in $W$.
        
        Assume the first factor is non-zero. Then the subgraph $T$ is an arborescence if and only if $T$ contains no cycles. At this point, each row of the latter term $\det(M^\mathrm{out}_{S,W}-M^\mathrm{in}_{S,W})$ contains one $+1$, but may contain one or zero $-1$s. For an edge whose endpoint is also in $W$, if the endpoint of $e_i$ is the starting vertex of $e_j$, adding the row corresponding to $e_j$ to the row corresponding to $e_i$ eliminates the $-1$ in the $e_i$ row. One can imagine that this row describes a simple path where $e_i$ and $e_j$ are connected head-to-tail. If a new $-1$ appears in this row, it means the endpoint of $e_j$ is also in $W$, and the position of the $-1$ is the endpoint of $e_j$. Thus, we can continue to find an edge that starts at the endpoint of $e_j$ and add it to the row again. Such an edge always exists because the previous argument states that every vertex in $W$ is exactly the starting vertex of one edge in $S$. This process continues until the row no longer contains a $-1$, which is equivalent to continuously adding new edges to the simple path $e_i \to e_j \to \dots \to e_k$. At this point, if only one $+1$ remains in the row, it means the endpoint of $e_k$ is not in the chosen vertex set $W$, and the process terminates; if the last added edge happens to cancel out the existing $+1$, i.e., the row becomes zero, it means the endpoint of the new edge $e_k$ is the starting vertex of the initial edge $e_i$, implying a cycle exists; if this process never terminates, the path enters a cycle, and the rows corresponding to the edges in the cycle will also become zero. Therefore, the necessary and sufficient condition for no cycles is that the determinant can be transformed into a form where each row has exactly one $+1$ through the operations above. Since the positions of these $+1$s are the starting vertices of the edges corresponding to each row, the resulting matrix is effectively $M^\mathrm{out}_{S,W}$, so the determinants of the two are equal.
        
        In summary, if $T$ is not an arborescence, then either $\det(M^\mathrm{out}_{S,W})=0$ or $\det(M^\mathrm{out}_{S,W}-M^\mathrm{in}_{S,W})=0$; otherwise, both are non-zero, and their product is equal to $\left(\det(M^\mathrm{out}_{S,W})\right)^2=1$.

### Matrix Tree Theorem for Weighted Directed Graphs

We can now prove the main result of this article. The Matrix Tree Theorems mentioned earlier are all special cases of this theorem.

???+ note "Theorem 4 (Matrix Tree Theorem, Weighted Directed Graph Arborescence, Determinant Form)"
    For any $k$, we have
    
    $$
    \sum_{T\in\mathcal T^\mathrm{root}(G,k)}w(T)=\det L^\mathrm{out}(G)_{[n]\setminus\{k\},[n]\setminus\{k\}}.
    $$
    
    where $\mathcal T^\mathrm{root}(G,k)$ is the set of arborescences of $G$ rooted at $k$.
    
    ??? note "Proof"
        Let $W=[n] \setminus \{k\}$ be the set of remaining vertices excluding vertex $k$. Then, according to the Cauchy–Binet formula, the right-hand side can be written as
        
        $$
        \det L^\mathrm{out}(G)_{W,W} = \sum_{S\subset[m];~|S|=n-1}\det(M^\mathrm{out}_{S,W})\det(M^\mathrm{out}_{S,W}-M^\mathrm{in}_{S,W}).
        $$
        
        Iterating over all $S$, by Lemma 2, the right-hand side accumulates $w(T)$ if and only if $T=(V,S)$ forms an arborescence rooted at $V \setminus W = \{k\}$, i.e., $T$ is an arborescence rooted at $k$.

When $w(e)=1$, the weight of each tree is $1$, so the left-hand side is the count of all trees, i.e., $t^\mathrm{root}(G,k)$, which yields Theorem 2. By analogy, the conclusion can be directly extended to anti-arborescences, yielding Theorem 3. Finally, to obtain the spanning tree count for undirected graphs, we can apply the following corollary.

???+ note "Corollary 2 (Matrix Tree Theorem, Weighted Undirected Graph, Determinant Form)"
    For an undirected graph $G$ and any $k$, we have
    
    $$
    \sum_{T\in\mathcal T(G)}w(T) = \det L(G)_{[n]\setminus\{k\},[n]\setminus\{k\}}.
    $$
    
    where $\mathcal T(G)$ is the set of spanning trees of $G$. This also shows that all $(n-1)$-order principal minors of $L(G)$ are equal.
    
    ??? note "Proof"
        For an undirected graph $G=(V,E)$, we can construct a directed graph $G'=(V,E')$, where $E'=\{(v_i,v_j):(v_i,v_j) \in E\} \cup \{(v_j,v_i):(v_i,v_j) \in E\}$, i.e., each undirected edge in $G$ is split into two directed edges with opposite directions in the directed graph. For any chosen $k$, the arborescences rooted at $k$ in $G'$ are in one-to-one correspondence with the spanning trees in $G$. To go from the former to the latter, one simply removes the orientation of the edges and the selection of the root; to go from the latter to the former, one simply selects the orientation of the edges as directed away from the chosen root $k$. Therefore, we have
        
        $$
        \sum_{T\in\mathcal T(G)}w(T) = \sum_{T\in\mathcal T^\mathrm{root}(G',k)}w(T) = \det L^\mathrm{out}(G')_{[n]\setminus\{k\},[n]\setminus\{k\}} = \det L(G)_{[n]\setminus\{k\},[n]\setminus\{k\}}.
        $$
        
        This uses the result $L^\mathrm{out}(G')=L(G)$, which is easy to verify directly.

### Eigenvalue Form

We still consider the conclusions for directed graphs first.

???+ note "Theorem 5"
    For a directed graph $G$, define the multivariate polynomial
    
    $$
    \chi(x_1,\cdots,x_n)=\det(\mathrm{diag}(x_1,\cdots,x_n)-L^\mathrm{out}(G)).
    $$
    
    where $\mathrm{diag}(x_1, \dots, x_n)$ refers to a diagonal matrix with $x_1, \dots, x_n$ as diagonal elements. Then,
    
    $$
    (-1)^{n-r}[x_{k_1}\cdots x_{k_r}]\chi(x_1,\cdots,x_n)
    $$
    
    is equal to the (weighted) count of arborescences rooted at $\{k_1, \dots, k_r\}$ in $G$.
    
    ??? note "Proof"
        Following the proof of Theorem 4, note that if we let $W=[n] \setminus \{k_1, \dots, k_r\}$, then the expression in the theorem is $\det L^\mathrm{out}(G)_{W,W}$ (this can be observed directly from the Leibniz expansion of the determinant). According to the Cauchy–Binet formula, it is equal to
        
        $$
        \det L^\mathrm{out}(G)_{W,W} = \sum_{S\subset[m];~|S|=n-r}\det(M^\mathrm{out}_{S,W})\det(M^\mathrm{out}_{S,W}-M^\mathrm{in}_{S,W}).
        $$
        
        Iterating over all $S$, by Lemma 2, the right-hand side accumulates $w(T)$ if and only if $T=(V,S)$ forms an arborescence rooted at $V \setminus W = \{k_1, \dots, k_r\}$.

Substituting $x$ for all variables, we obtain the characteristic polynomial of the Laplacian matrix

$$
P(x) = \det(xI-L^\mathrm{out}(G)) = \chi(x,\cdots,x).
$$

???+ note "Lemma 3"
    The Laplacian matrix $L^\mathrm{out}(G)$ has at least one eigenvalue of zero.
    
    ??? note "Proof"
        It suffices to prove that its determinant is zero. Following the proofs of Theorems 4 and 5, take $W=[n]$ (i.e., the set of roots is empty); then the value of this determinant should be equal to the number of arborescences with zero roots. This does not exist, so the determinant is equal to zero.

???+ note "Corollary 3"
    For a directed graph $G$, the sum of the weights of all arborescences consisting of $k$ trees is equal to the coefficient
    
    $$
    (-1)^{n-k}[x^k]P(x).
    $$
    
    ??? note "Proof"
        Sum over all possible choices of $k$ roots.

A $k$-spanning forest is a spanning subgraph of a graph such that the subgraph has $k$ connected components and is acyclic.

???+ note "Corollary 4"
    Let $\mathcal T_k(G)$ be the set of $k$-spanning forests of an undirected graph $G$, and $P(x)=\det(xI-L(G))$ be the characteristic polynomial of its Laplacian matrix. Then
    
    $$
    \sum_{T\in\mathcal T_k(G)}w(T)Q(T) = (-1)^{n-k}[x^k]P(x).
    $$
    
    where $Q(T)$ is the product of the number of vertices in each connected component of the forest $T$. Specifically, when $k=1$, $Q(T)=n$, thus
    
    $$
    n\sum_{T\in\mathcal T(G)}w(T) = \lambda_1\lambda_2\cdots\lambda_{n-1}.
    $$
    
    ??? note "Proof"
        Following the proof of Corollary 2, we can directly use the conclusion of Corollary 3. Each $k$-spanning forest in a directed graph corresponds to a $k$-spanning forest in an undirected graph. However, since each $k$-spanning forest $T$ has $Q(T)$ ways to choose roots, it will appear in $Q(T)$ arborescences of the directed graph.

## Applications

### Cayley's Formula

???+ note "Corollary 5 (Cayley)"
    The number of labeled unrooted trees of size $n$ is $n^{n-2}$.
    
    ??? note "Proof"
        Equivalently, we only need to find the number of spanning trees of a complete graph with $n$ vertices, which is $n^{n-2}$. To do this, write down the Laplace matrix:
        
        $$
        L(G) = \left(\begin{matrix} n-1 & -1 & \cdots & -1 \\ -1 & n-1 & \cdots & -1 \\ \vdots & \vdots & \ddots & \vdots \\ -1 & -1 & \cdots & n-1  \end{matrix}\right)_{n\times n}.
        $$
        
        Calculating any of its principal minors, we have:
        
        $$
        \det(nI_{n-1}-{\bf 1}{\bf 1}^T) = n^{n-1}\det(I_{n-1}-n^{-1}{\bf 1}{\bf 1}^T) = n^{n-1}(1-n^{-1}{\bf 1}^T{\bf 1}) = n^{n-1}(1-(n-1)/n) = n^{n-2}.
        $$
        
        Applying Theorem 1 yields the conclusion.

### BEST Theorem

Prerequisites: [Eulerian Graph](./euler.md)

This theorem relates the number of Eulerian circuits in a directed Eulerian graph to the number of rooted arborescences of the graph, thereby solving the problem of counting Eulerian circuits in directed graphs. Note that the problem of counting Eulerian circuits in an arbitrary undirected graph is #P-complete.

When implementing this algorithm, one should first determine whether the given graph is an Eulerian graph, remove all vertices with degree zero, then construct the graph to calculate the number of rooted arborescences, and finally obtain the count of Eulerian circuits using the BEST theorem. Note that if the number of Eulerian circuits is required to start from a specific vertex, the answer must be multiplied by the out-degree of that vertex, which is equivalent to enumerating the first edge in the circuit.

Before proving the BEST theorem, we need the following result.

???+ note "Property (Criterion for Directed Eulerian Graphs)"
    A directed graph has an Eulerian circuit if and only if its non-zero degree vertices are strongly connected and the in-degree of every vertex equals its out-degree.

For an Eulerian graph, since the in-degree and out-degree are equal, we can omit the superscript and denote them as $\mathrm{deg}(v)$. The BEST theorem can be stated as follows:

???+ note "Theorem 6 (BEST Theorem)"
    Let $G$ be a directed Eulerian graph, and $k$ be an arbitrary vertex. Then the total number of distinct Eulerian circuits $\mathrm{ec}(G)$ of $G$ is:
    
    $$
    \mathrm{ec}(G) = t^\mathrm{root}(G,k)\prod_{v\in V}(\deg (v) - 1)!.
    $$
    
    This also implies that for any two vertices $k, k'$ in an Eulerian graph $G$, $t^\mathrm{root}(G,k)=t^\mathrm{root}(G,k')$.
    
    ??? note "Proof"
        The general idea of the proof is to establish a correspondence between Eulerian circuits starting at $k$, rooted arborescences rooted at $k$, and the permutations of outgoing edges at each vertex. After specifying that an Eulerian circuit starts from $k$, the count to be proven should be equal to:
        
        $$
        \mathrm{deg}(k)\mathrm{ec}(G) = t^\mathrm{root}(G,k)\deg(k)!\prod_{v\neq k}(\deg (v) - 1)!.
        $$
        
        The construction corresponding to the combinatorial meaning of this count is as follows. For an Eulerian circuit starting at $k$, based on the order of appearance of each edge in the circuit, we can construct:
        
        -   A rooted arborescence rooted at $k$, consisting of the last outgoing edge at every non-root vertex, i.e., $t^\mathrm{root}(G,k)$,
        -   The permutation order of all outgoing edges at the root $k$, i.e., $\mathrm{deg}(k)!$, and
        -   The permutation order of all outgoing edges at non-root vertices $v\neq k$ except for the last outgoing edge, i.e., $(\mathrm{deg}(v)-1)!$.
        
        Below, we show that the mapping obtained by such a construction is a bijection.
        
        On one hand, given an Eulerian circuit, we must prove that the last outgoing edges at all non-root vertices form a rooted arborescence. According to the construction, each non-root vertex in the tree indeed has only one outgoing edge, so we only need to prove that these edges do not form a cycle. Note that if all vertices are sorted according to the order of their last appearance in the Eulerian circuit, the last outgoing edge of a non-root vertex must point to a vertex that appears strictly later in the order. If a cycle exists, there must be a vertex in the cycle that appears latest; since it is in the cycle, it points to a vertex that does not appear later, which contradicts the above. Therefore, the last outgoing edges of non-root vertices must form a rooted arborescence.
        
        On the other hand, given any rooted arborescence and the permutation order of the remaining outgoing edges, one can reconstruct an Eulerian circuit such that the circuit, when subjected to the construction above, yields the given rooted arborescence and the permutation order of the remaining edges. To do this, simply start from the root $k$. Whenever you reach a vertex, choose the earliest available outgoing edge from the given permutation order as the next edge in the Eulerian circuit. If all outgoing edges in the permutation at that vertex have already been traversed, choose the outgoing edge belonging to the rooted arborescence as the next edge. Because the graph is Eulerian, the in-degree of each vertex equals its out-degree, so this process will not terminate at a non-root vertex; thus, the resulting path is indeed a circuit. To prove that the resulting path is a valid Eulerian circuit, we only need to prove that this process traverses all edges.
        
        If it does not, there must be some outgoing edge of some vertex $v$ that was not traversed. Consider vertex $v$. Vertex $v$ cannot be the root, because the process eventually terminates at the root, and if the root still had remaining outgoing edges, this would contradict the termination of the process. Thus, $v$ must not be the root. According to the process described above, if a non-root vertex $v$ has any remaining outgoing edges, the tree edge $e$ must remain. Let $e=(v,u)$. Since some incoming edge of $u$ was not traversed, and given that the out-degree of $u$ equals its in-degree, some outgoing edge of $u$ must not have been traversed. Then, we can similarly consider vertex $u$. These inferences move the vertex under consideration from $v$ to $u$, i.e., one step closer to the root along the rooted arborescence. By induction, it can be proven that some outgoing edge of the root $k$ must not have been traversed. We have already shown this is impossible, thus reaching a contradiction. This proves that the path obtained in the previous paragraph is indeed a valid Eulerian circuit.
        
        It can be verified that these mappings are injective, and therefore they must be bijections. The original proposition is proven.

## Implementation

Write the Laplace matrix according to the graph, delete one row and one column, and calculate the determinant of the resulting matrix. The determinant can be calculated using Gaussian elimination.

For example, the number of spanning trees of a square graph:

$$
\begin{pmatrix}
2 & 0 & 0 & 0 \\
0 & 2 & 0 & 0 \\
0 & 0 & 2 & 0 \\
0 & 0 & 0 & 2 \end{pmatrix}-\begin{pmatrix}
0 & 1 & 0 & 1 \\
1 & 0 & 1 & 0 \\
0 & 1 & 0 & 1 \\
1 & 0 & 1 & 0 \end{pmatrix}=\begin{pmatrix}
2 & -1 & 0 & -1 \\
-1 & 2 & -1 & 0 \\
0 & -1 & 2 & -1 \\
-1 & 0 & -1 & 2 \end{pmatrix}
$$

$$
\begin{vmatrix}
2 & -1 & 0 \\
-1 & 2 & -1 \\
0 & -1 & 2 \end{vmatrix} = 4
$$

This can be solved using Gaussian elimination with a time complexity of $O(n^3)$.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdlib>
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr double eps = 1e-7;
    
    struct matrix {
      static constexpr int MAXN = 20;
      int n, m;
      double mat[MAXN][MAXN];
    
      matrix() { memset(mat, 0, sizeof(mat)); }
    
      void print() {
        cout << "MATRIX " << n << " " << m << endl;
        for (int i = 0; i < n; i++) {
          for (int j = 0; j < m; j++) {
            cout << mat[i][j] << "\t";
          }
          cout << endl;
        }
      }
    
      void random(int n) {
        this->n = n;
        this->m = n;
        for (int i = 0; i < n; i++)
          for (int j = 0; j < n; j++) mat[i][j] = rand() % 100;
      }
    
      void initSquare() {
        this->n = 4;
        this->m = 4;
        memset(mat, 0, sizeof(mat));
        mat[0][1] = mat[0][3] = -1;
        mat[1][0] = mat[1][2] = -1;
        mat[2][1] = mat[2][3] = -1;
        mat[3][0] = mat[3][2] = -1;
        mat[0][0] = mat[1][1] = mat[2][2] = mat[3][3] = 2;
        this->n--;  // Remove a row
        this->m--;  // Remove a column
      }
    
      double gauss() {
        double ans = 1;
        for (int i = 0; i < n; i++) {
          int sid = i;
          for (int j = i + 1; j < n; j++)
            if (abs(mat[j][i]) > abs(mat[sid][i])) sid = j;
          if (abs(mat[sid][i]) <= eps) return 0;
          if (sid != i) {
            for (int j = 0; j < n; j++) swap(mat[sid][j], mat[i][j]);
            ans = -ans;
          }
          for (int j = i + 1; j < n; j++) {
            double ratio = mat[j][i] / mat[i][i];
            for (int k = 0; k < n; k++) {
              mat[j][k] -= mat[i][k] * ratio;
            }
          }
        }
        for (int i = 0; i < n; i++) ans *= mat[i][i];
        return ans;
      }
    };
    
    int main() {
      srand(1);
      matrix T;
      // T.random(2);
      T.initSquare();
      T.print();
      double ans = T.gauss();
      T.print();
      cout << ans << endl;
    }
    ```

## Example Problems

???+ note "Example Problem 1: [HEOI2015] Little Z's Room"
    **Solution** A standard Matrix Tree Theorem problem. Treat each empty room as a node, construct the graph based on the input information, obtain the Laplace matrix, delete the $i$-th row and $i$-th column of $L$, and calculate the determinant of this minor. The method to calculate the determinant is to use Gaussian elimination to transform it into an upper triangular matrix and then calculate the product of the diagonal. Additionally, this problem requires performing Gaussian elimination over $\mathbb{Z}/10^9\mathbb{Z}$, which can be done using the Euclidean algorithm.

???+ note "Example Problem 2: [FJOI2007] Rotavirus"
    **Solution** There are many ways to solve this problem; using the Matrix Tree Theorem is the most direct. When the input is $n$, it is easy to write its $(n+1)$-order Laplace matrix as:
    
    $$
    L_n = \begin{bmatrix}
    n&  -1&  -1&  -1&  \cdots&  -1&  -1\\
    -1&  3&  -1&  0&  \cdots&  0&  -1\\
    -1&  -1&  3&  -1&  \cdots&  0&  0\\
    -1&  0&  -1&  3&  \cdots&  0&  0\\
    \vdots&  \vdots&  \vdots&  \vdots&  \ddots&  \vdots&  \vdots\\
    -1&  0&  0&  0&  \cdots&  3&  -1\\
    -1&  -1&  0&  0&  \cdots&  -1&  3\\
    \end{bmatrix}_{n+1}
    $$
    
    Calculate the determinant of its $n$-order minor; the rest is just high-precision calculation.

??? note "Example Problem 2+"
    Strengthen the data for Example Problem 2, requiring $n\leq 100000$, but the answer is modulo 1000007. (Solving this requires some linear algebra knowledge.)
    
    **Solution** After deriving the recurrence relation, use matrix exponentiation to find the answer.
    
    The process of deriving the recurrence relation:
    
    Note that the matrix obtained after deleting the first row and first column of $L_n$ has a regular pattern, so we are essentially calculating the determinant of the matrix:
    
    $$
    M_n = \begin{bmatrix}
    3&  -1&  0&  \cdots&  0&  -1\\
    -1&  3&  -1&  \cdots&  0&  0\\
    0&  -1&  3&  \cdots&  0&  0\\
    \vdots&  \vdots&  \vdots&  \ddots&  \vdots&  \vdots\\
    0&  0&  0&  \cdots&  3&  -1\\
    -1&  0&  0&  \cdots&  -1&  3\\
    \end{bmatrix}_{n}
    $$
    
    Expand the determinant of $M_n$ along the first column to get:
    
    $$
    \det M_n = 3\det \begin{bmatrix}
    3&  -1&  \cdots&  0&  0\\
    -1&  3&  \cdots&  0&  0\\
    \vdots&  \vdots&  \ddots&  \vdots&  \vdots\\
    0&  0&  \cdots&  3&  -1\\
    0&  0&  \cdots&  -1&  3\\
    \end{bmatrix}_{n-1} + \det\begin{bmatrix}
    -1&  0&  \cdots&  0&  -1\\
    -1&  3&  \cdots&  0&  0\\
    \vdots&  \vdots&  \ddots&  \vdots&  \vdots\\
    0&  0&  \cdots&  3&  -1\\
    0&  0&  \cdots&  -1&  3\\
    \end{bmatrix}_{n-1} + (-1)^n \det\begin{bmatrix}
    -1&  0&  \cdots&  0&  -1\\
    3&  -1&  \cdots&  0&  0\\
    -1&  3&  \cdots&  0&  0\\
    \vdots&  \vdots&  \ddots&  \vdots&  \vdots\\
    0&  0&  \cdots&  3&  -1\\
    \end{bmatrix}_{n-1}
    $$
    
    Let the determinants of the three matrices above be $d_{n-1}, a_{n-1}, b_{n-1}$.  
    Note that $d_n$ is a tridiagonal determinant; using a similar expansion method, we can obtain the recurrence formula $d_n=3d_{n-1}-d_{n-2}$. Similarly, using the expansion method, we can obtain $a_{n-1}=-d_{n-2}-1$, and $(-1)^n b_{n-1}=-d_{n-2}-1$.  
    Substituting these recurrence formulas into the equation above, we get:
    
    $$
    \det M_n = 3d_{n-1}-2d_{n-2}-2
    $$
    
    $$
    d_n = 3d_{n-1}-d_{n-2}
    $$
    
    Thus, we conjecture that $\det M_n$ is also a non-homogeneous second-order linear recurrence. Using the method of undetermined coefficients, the final recurrence formula is:
    
    $$
    \det M_n = 3\det M_{n-1} - \det M_{n-2} + 2
    $$
    
    Rewriting it as $(\det M_n+2) = 3(\det M_{n-1}+2) - (\det M_{n-2} + 2)$, the answer can be found using matrix exponentiation.

???+ note "Example Problem 3: [BZOJ3659] WHICH DREAMED IT"
    **Solution** This is a direct application of the BEST theorem, but note that since the problem states "two ways of completing the task are considered different if and only if the order of using keys is different," for each Eulerian circuit, room 1 can start along any outgoing edge, so the answer must be multiplied by the out-degree of room 1.

???+ note "Example Problem 4: [Joint Provincial Selection 2020 A] Homework"
    **Solution** First, use Möbius inversion to transform the problem into calculating the sum of edge weights of all spanning trees, which is omitted here as it is not directly related to this article.
    
    Write the terms of the determinant as $w_ix+1$. The final answer is the coefficient of the linear term of the determinant, because the answer is actually the number of spanning trees after fixing one edge $\times$ the sum of the weights of these edges; the edge multiplied by the linear term coefficient is the fixed edge. At this point, terms higher than the first degree can be ignored, with complexity $O(n^3)$.
    
    [Beijing Provincial Selection Training 2019] Spanning Tree Counting is a more general case: calculating the sum of the $k$-th powers of the weights of spanning trees. Construct the terms of the determinant using a similar method; see the Luogu solution for details.

???+ note "Example Problem 5: [AGC051D] C4"
    **Solution** Counting Eulerian circuits in an undirected graph is #P-complete, but the graph in this problem is relatively simple. Once the number of edges from $S$ to $T$ among the $S-T$ edges is determined, the orientation schemes for the other three types of edges are determined. Then, directly applying the BEST theorem yields an $O(a+b+c+d)$ approach.
