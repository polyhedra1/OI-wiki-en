author: sshwy

The thought process of Disjoint Set Union (DSU) and Kruskal's Reconstruction Tree are very similar, and both can be used to handle problems related to connectivity. This article introduces applications of the DSU idea through several example problems.

## A

???+ note "A"
    There are $n$ vertices, all of which are initially isolated vertices.
    
    Next, there are $m$ edge-addition operations. The $i$-th operation adds an undirected edge between $a_i$ and $b_i$. Let $L(i,j)$ denote the earliest time (after the $L(i,j)$-th operation) when vertices $i$ and $j$ become connected.
    
    After all $m$ operations, you need to find the value of $\sum_{i=1}^n\sum_{j=i+1}^nL(i,j)$.

This is an application of basic DSU, where DSU records the size of each subtree. Consider calculating the contribution of each operation. If the $i$-th operation connects $a_i$ and $b_i$ which belong to two different subtrees, we merge the two subtrees, and add the product of their subtree sizes multiplied by $i$ to the answer. The time complexity is $O(n\alpha(n))$.

## B

???+ note "B"
    There are $n$ vertices, all of which are initially isolated vertices.
    
    Next, there are $m$ edge-addition operations. The $i$-th operation adds an undirected edge between $a_i$ and $b_i$.
    
    Next, there are $q$ queries. The $i$-th query asks for the earliest time (after which operation) $u_i$ and $v_i$ become connected.

Consider recording a "DSU Spanning Tree" during DSU merges. That is, if the $i$-th operation connects $a_i$ and $b_i$ which belong to two different subtrees, we include the edge $(a_i, b_i)$ in the spanning tree with an edge weight of $i$. Then, the query translates to finding the maximum edge weight on the path from $u$ to $v$, which can be maintained using binary lifting on trees or Heavy-Light Decomposition (HLD). The time complexity is $O(n\log n)$.

Another method is to maintain a Kruskal's Reconstruction Tree, whose essence is the same as the DSU spanning tree. The complexity is also the same.

## C

???+ note "C"
    There are $n$ vertices, all of which are initially isolated vertices.
    
    Next, there are $m$ edge-addition operations. The $i$-th operation adds an undirected edge between $a_i$ and $b_i$.
    
    Next, there are $q$ queries. The $i$-th query asks for the size of the connected component containing the $x_i$-th vertex after the $t_i$-th operation.

Offline algorithm: Consider sorting the queries in ascending order of $t_i$. Process the queries using DSU as edges are added. The time complexity is $O(q\log q+(n+q)\alpha(n))$.

Online algorithm: The online algorithm for this problem can only use Kruskal's Reconstruction Tree. The difference between Kruskal's Reconstruction Tree and DSU is: when the $i$-th operation connects $a_i$ and $b_i$ belonging to two different subtrees, Kruskal's creates a new node $u$, and makes the roots of the subtrees containing $a_i$ and $b_i$ point to $u$ as its two children. Let the node weight of $u$ be $i$. For the initial $n$ vertices, their node weights are $0$.

For a query, we only need to find the largest connected component in the reconstruction tree containing $x_i$ such that the maximum node weight in this component does not exceed $t_i$. The answer to the query is the number of nodes with a weight of $0$ in this component, which is the number of leaf nodes.

Since the operation IDs are increasing, the node weight of a parent in the reconstruction tree is always greater than the node weights of its children. Therefore, we can use binary lifting on the path from $x_i$ to the root in the reconstruction tree to find the node with the maximum weight not exceeding $t_i$. The answer is obtained accordingly. The time complexity is $O(n\log n)$.

## D

???+ note "D"
    Given a 01 sequence $a_1,\ldots,a_n$ of length $n$, initially all elements are $0$. Next, $m$ operations are performed:
    
    - Set $a_x = 1$;
    - Find the position of the first $0$ from the left among $a_x, a_{x+1}, \ldots, a_n$.

Build a DSU where $f_i$ represents the position of the first $0$ in $a_i, a_{i+1}, \ldots, a_n$. Initially, $f_i = i$.

For an operation $a_x = 1$, if $a_x$ is already $1$, we do nothing. Otherwise, we set $f_x = f_{x+1}$.

The time complexity is $O(n\log n)$. If union by rank is used, the implementation becomes slightly more cumbersome, but it is still feasible. That means the time complexity can be $O(n\alpha(n))$.

## E

???+ note "E"
    Given three positive integer sequences $a$, $b$, and $c$ of length $n$. Iterate over $1\le i\le j\le n$, and find the maximum value of $a_i\cdot b_j\cdot \min_{i\le k\le j}c_k$.

There are many approaches to this problem as well; here we focus on the DSU approach. Consider $c_k$ in descending order of their values. This is equivalent to adding a point at $k$, and merging the connected components containing the points at $k-1$ and $k+1$ with it (if points exist at those positions). We record the maximum value of $a$ and the maximum value of $b$ on the connected component, allowing us to update the answer during merges. The time complexity is $O(n\log n)$.

## F

???+ note "F"
    Given a tree with $n$ vertices, followed by $m$ operations:
    
    - Add an edge from $a_i$ to $b_i$.
    - Ask whether there are at least two edge-disjoint paths between two vertices $u_i$ and $v_i$.

The query can be translated to: determine whether $u_i$ and $v_i$ are on the same simple cycle. Following the idea of shrinking biconnected components, every time we add an edge between $a_i$ and $b_i$, we can shrink the vertices on the tree path from $a_i$ to $b_i$ together. If the tree paths corresponding to two edges $(a_i, b_i)$ and $(a_j, b_j)$ intersect, then these two edges will be shrunk together.

In other words, the edge-addition operation can be understood as covering the edges on the tree path from $a_i$ to $b_i$ once. The query then becomes: determine whether there are any uncovered edges on the path from $u_i$ to $v_i$. If none exist, then $u_i$ and $v_i$ belong to the same biconnected component, and thus to the same simple cycle.

Consider maintaining this using DSU. Root the tree, and let $f_i$ denote the first uncovered edge on the path from $i$ to the root. For each edge-addition operation, we greedily jump through the DSU. After covering an edge, we merge the $f$ of the node corresponding to this edge with its parent. Thus, each edge is covered at most once, with a total complexity of $O(n\log n)$. Using DSU with union by rank can also achieve $O(n\alpha(n))$.

The maintenance method for this problem is similar to a tree version of problem D.

## G

???+ note "G"
    An undirected graph $G$ has $n$ vertices, initially all isolated (i.e., no edges).
    
    Next, there are $m$ edge-addition operations. The $i$-th operation adds an undirected edge between $a_i$ and $b_i$.
    
    After each operation, you need to find the number of bridges in the graph.
    
    A bridge is defined as follows: for an edge $(x,y)$ in $G$, if removing it increases the number of connected components, then $(x,y)$ is called a bridge.
    
    This is forced online.

This problem tests the understanding of DSU properties. Consider maintaining connectivity using DSU. For the block-forest (tree of 2-edge-connected components), consider maintaining a rooted tree, where $p_i$ denotes the parent of vertex $i$. That is, a DSU without path compression.

If the $i$-th operation connects $a_i$ and $b_i$ which belong to the same connected component, we need to shrink the vertices on the path from $a_i$ to $b_i$ in the block-forest. This can be maintained using DSU. Each contraction decreases the number of 2-edge-connected components by $1$, at most $n-1$ times. Therefore, the DSU complexity for the contraction part is $O(n\alpha(n))$.

To perform the contraction, we first need to find the LCA of $a_i$ and $b_i$ in the block-forest. We can maintain a visited marker array for this. Then, starting from $a_i$ and $b_i$, we alternate jumping up one step along their ancestors and mark the visited vertices. Once we jump to a vertex that was already marked, that vertex is the LCA of $a_i$ and $b_i$. The complexity of this algorithm is linearly proportional to the length of the path between $a_i$ and $b_i$, which is acceptable.

If $a_i$ and $b_i$ belong to two different connected components, we merge these two components, and the number of bridges increases by $1$. At this point, we need to connect the block-forests of the two endpoints, which means adding an edge between $a_i$ and $b_i$. Therefore, we need to re-root one of the trees and attach it to the other. Here we apply the idea of heuristic merging: we re-root the tree with fewer vertices. The total complexity of this is $O(n\log n)$.

In summary, the total complexity of this algorithm is $O(n\log n + m\log n)$.

## Summary

DSU and Kruskal's Reconstruction Tree share many commonalities, and the optimization of DSU (union by rank) is precisely an application of the heuristic merging idea. Therefore, flexible application of DSU can conveniently solve many graph theory problems related to connectivity.

**Some parts of this page are translated from the blog post [Поиск мостов в режиме онлайн](http://e-maxx.ru/algo/bridge_searching_online) and its English translation [Finding Bridges Online](https://cp-algorithms.com/graph/bridge-searching-online.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
