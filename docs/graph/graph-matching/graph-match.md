author: 310552025atNYCU, accelsao, Chrogeek, Enter-tainer, iamtwz, mcendu, Shen-Linwood, shuzhouliu, StudyingFather, t4rf9, Tiphereth-A, TrickEye, wlbksy, Xeonacid, yuhuoji, c-forrest, aaron20100919

## Introduction

A **matching** or **independent edge set** is a set of edges in a graph that do not share any common endpoints. Graph matching algorithms aim to find a maximum-cardinality or maximum-weight matching in a given bipartite or general graph.

### Alternating Tree

Another concept closely related to augmenting paths is the alternating tree. It is a tree generated during the process of searching for an augmenting path via DFS or BFS starting from an unmatched vertex $r$.

For a graph $G=(V,E)$ and a matching $M$ of it, if a subgraph $H\subseteq G$ is a tree rooted at an unmatched vertex $r$, and the path connecting $r$ to any $v\in V(H)$ is an alternating path, then $H$ is called an **alternating tree**. Vertices on the tree with an even depth are called even vertices, and those with an odd depth are called odd vertices.

The figure below illustrates a possible alternating tree obtained by performing a BFS starting from the unmatched vertex $1$. (In the figure, red edges are matching edges, black edges are non-matching edges; dark vertices are matched vertices, and light vertices are unmatched vertices.)

![](images/alternating-tree.svg)

## Existence of Perfect Matchings

In graph matching theory, there are two important existence theorems that can be used to determine whether a perfect matching exists in a bipartite or general graph.

### Hall's Theorem

Suppose $G=(X,Y,E)$ is a bipartite graph with $|X|\le |Y|$. For a matching $M$ of $G$, if all vertices in $X$ are matched vertices, then $M$ is called an **$X$-perfect matching**, sometimes referred to simply as a perfect matching (of the bipartite graph $G$). This is the maximum possible matching that can be achieved in a bipartite graph. Hall's Theorem provides a necessary and sufficient condition for the existence of such a matching.

Hall's Theorem states that as long as for any subset of $X$, there are sufficiently many vertices in $Y$ that can be matched with it, an $X$-perfect matching is guaranteed to exist.

???+ note "Hall's Theorem"
    Suppose $G=(X,Y,E)$ is a bipartite graph with $|X|\le |Y|$. For any $W\subseteq X$, let $N_G(W)$ denote the set of all vertices in graph $G$ adjacent to at least one vertex in $W$. Then, an $X$-perfect matching exists if and only if $|W|\le |N_G(W)|$ holds for all $W\subseteq X$.
    
    ??? note "Proof"
        The condition is obviously necessary. Suppose an $X$-perfect matching $M$ exists, then every vertex in $X$ is matched to a distinct vertex in $Y$. The set $N_G(W)$ includes at least those vertices matched with the vertices in $W$, so its size is at least $|W|$.
        
        The condition is also sufficient. Suppose an $X$-perfect matching does not exist; then there must exist a maximum matching $M$ such that a vertex $v\in X$ remains unmatched. Let $Z$ be the set of all vertices reachable via alternating paths starting from $v$, and let $S=Z\cap X$ and $T=Z\cap Y$. The set $S\setminus\{v\}$ must consist entirely of matched vertices, because $G$ is a bipartite graph, and the length of any alternating path from $v$ to a vertex in $X$ must be even, with its last edge being a matching edge; the set $T$ must also consist entirely of matched vertices, otherwise an augmenting path would exist, which contradicts the fact that $M$ is a maximum matching by Berge's Lemma. Since all of them are matched vertices, and matching can only occur between $X$ and $Y$, the vertices in $S\setminus\{v\}$ and $T$ are in a one-to-one correspondence, meaning $|T|=|S|-1$. Meanwhile, since the vertices in $T$ are already matched with vertices in $S$, we have at least $T\subseteq N_G(S)$; however, for any $u\in N_G(S)$, let it be adjacent to $v'\in S$, then we can always extend the alternating path reaching $v'$ to reach $u$, hence $u\in T$: this shows that $T=N_G(S)$. These arguments show that $|N_G(S)|<|S|$, which contradicts the condition assumed by Hall's Theorem. This proves that an $X$-perfect matching exists.

???+ note "Corollary"
    Every $k$-regular bipartite graph ($k \ge 1$) has a perfect matching. More generally, for any bipartite graph $G = (X, Y, E)$, the size of a maximum matching is $|X| - \max_{W \subseteq X}(|W| - |N_G(W)|)$.

## Common Algorithms

A fundamental problem in combinatorial optimization is finding the maximum matching and maximum-weight matching in a graph.

### Maximum Bipartite Matching

See the [Maximum Bipartite Matching](./bigraph-match.md) page.

In unweighted bipartite graphs, it can be solved in $O(|V||E|)$ time using Kuhn's algorithm, or in $O(\sqrt{|V|}|E|)$ time using the Hopcroft–Karp algorithm (or Dinic's algorithm).
