## Introduction

**Matroid** is an abstract algebraic structure proposed by Hassler Whitney in 1935, aimed at unifying and generalizing the concept of independence, such as linear independence in linear algebra and acyclicity in graph theory.

Matroids provide powerful theoretical tools for handling optimization problems related to independence. They are widely used in fields such as combinatorics, graph theory, and algorithm design, and have played a particularly important role in providing mathematical theoretical support for optimization methods like greedy algorithms.

## Definition

### Matroid

A **Matroid** can be represented as $M = (E, \mathcal{I})$, where:

- $E$ is a finite set, called the **Ground Set**.
- $\mathcal{I}$ is a family of subsets of $E$, called the **Family of Independent Sets**, and the sets within it are called **Independent Sets**. It satisfies the following three properties:

 - **Non-emptiness**: The empty set is independent, i.e., $\emptyset \in \mathcal{I}$.

 - **Hereditary Property**: Any subset of an independent set is also an independent set. If $I \in \mathcal{I}$, then for any $I' \subseteq I$, we have $I' \in \mathcal{I}$.

 - **Exchange Property**: If $I, J \in \mathcal{I}$ and $|I| < |J|$, then there exists $j \in J \setminus I$ such that $I \cup \{j\} \in \mathcal{I}$.

If a structure of the form $(E, \mathcal{I})$ satisfies the three properties above, it is called a matroid.

### Basis

A **Basis** is a maximal independent set in a matroid, i.e., an independent set to which no more elements can be added while maintaining independence. The set of all bases is called the **Family of Bases**, denoted by $\mathcal{B}$.

**Properties**:

1. **Equicardinality**: All bases have the same size, which is called the **Rank** of the matroid.

2. **Exchange Property**: Any independent set can be extended to a basis by adding elements from a basis.

### Circuit

A **Circuit** is a minimal dependent set in a matroid, i.e., all its proper subsets are independent, but the set itself is not independent. No two circuits can have an inclusion relationship.

### Rank

The **Rank Function** $r: 2^E \rightarrow \mathbb{Z}_{\geq 0}$ maps subsets of the ground set $E$ to non-negative integers. For any $S \subseteq E$, $r(S)$ is defined as the size of the largest independent set in $S$, i.e.,

$$
r(S) = \max \{ |I| \mid I \subseteq S \wedge I \in \mathcal{I} \}.
$$

**Properties**:

1. **Non-negativity**: For any $S \subseteq E$, $0 \leq r(S) \leq |S|$.

2. **Monotonicity**: If $A \subseteq B \subseteq E$, then $r(A) \leq r(B)$.

3. **Submodularity**: For any $A, B \subseteq E$, $r(A \cup B) + r(A \cap B) \leq r(A) + r(B)$.

## Typical Examples

### 1. Uniform Matroid

**Definition**: Given a ground set $E$ and a non-negative integer $k$, the independent set family of the uniform matroid $U_{k,E}$ consists of all subsets with size at most $k$, represented as:

$$
\mathcal{I} = \{ I \subseteq E \mid |I| \leq k \}. 
$$

- **Bases**: All subsets of size $k$.

- **Circuits**: All subsets of size $k + 1$.

- **Rank**: $r(E) = \min(k, |E|)$, meaning at most $k$ elements can be in an independent set.

### 2. Graphical Matroid

**Definition**: Given an undirected graph $G = (V, E)$, the ground set of the graphical matroid $M(G)$ is the edge set $E$, and its independent set family consists of all edge sets that do not contain cycles, i.e., all forests.

- **Bases**: Spanning trees of the graph (in the case of a connected graph). A spanning tree is a maximal independent set; no more edges can be added without forming a cycle.

- **Circuits**: Simple cycles in the graph. Removing any edge from a cycle leaves the remaining part as an independent set.

- **Rank**: $r(E) = |V| - c$, where $c$ is the number of connected components in the graph. For a connected undirected graph, its rank is equal to the number of vertices minus one, i.e., $|V| - 1$.

### 3. Linear Matroid

**Definition**: A linear matroid is based on a vector space. Given a vector space $V$, the ground set $E$ is a finite set of vectors in $V$, and its independent set family consists of all linearly independent subsets of vectors in $E$.

- **Bases**: Maximal linearly independent sets of vectors, whose size equals the dimension of the subspace spanned by $E$.

- **Circuits**: Minimal linearly dependent sets of vectors, where any proper subset is independent, but the set itself is linearly dependent.

- **Rank**: The rank of a linear matroid $r(E) = \dim(\operatorname{span}E)$, which is the dimension of the subspace spanned by $E$. The size of an independent set cannot exceed the dimension of the vector space.

### 4. Partition Matroid

**Definition**: Partition the ground set $E$ into disjoint subsets $E_1, E_2, \dots, E_m$, and assign a non-negative integer $k_i$ to each subset $E_i$. The independent set family of a partition matroid consists of subsets that satisfy the condition that the number of elements chosen from each part does not exceed $k_i$, represented as:

$$
\mathcal{I} = \left\{ I \subseteq E \mid \forall i,\, |I \cap E_i| \leq k_i \right\}. 
$$

- **Bases**: Independent sets satisfying $|I \cap E_i| = \min(k_i, |E_i|)$ are bases of the partition matroid. Each basis selects exactly $\min(k_i, |E_i|)$ elements from each subset.

- **Circuits**: Circuits of a partition matroid are minimal dependent sets, i.e., subsets consisting of $k_i+1$ elements from some $E_i$.

- **Rank**: The rank of a partition matroid is $r(E) = \sum_{i=1}^m \min(k_i, |E_i|)$, i.e., the size of the largest independent set equals the sum of the maximum number of elements that can be selected from each subset.

### 5. Colored Matroid

**Definition**: A colored matroid is a special form of a partition matroid where each element is assigned a color. Given a ground set $E$ and a color set $C$, each element $e \in E$ is associated with a color $c \in C$. The independent sets of a colored matroid must not only satisfy the independence conditions of a general matroid but also adhere to specified restrictions on colors, such as limiting the maximum number of elements of the same color in an independent set.

- **Bases**: Bases of a colored matroid are maximal independent sets that comply with both color restrictions and independence conditions.

- **Circuits**: Circuits are minimal dependent sets containing at least one element set that violates independence or color restrictions.

- **Rank**: The rank of a colored matroid is the size of the largest independent set satisfying the color restrictions. It depends on both the structure of the matroid and the specific color constraints.

## Construction and Operations

### Duality

Given a matroid $M = (E, \mathcal{I})$, its **Dual Matroid** $M^* = (E, \mathcal{I}^*)$ is defined as:

$$
\mathcal{I}^* = \{ I^* \subseteq E \mid \exists B \in \mathcal{I}, |B| = r(E), B \subseteq E \setminus I^* \}. 
$$

**Properties**:

- **Bases**: The bases of the dual matroid $M^*$ are the complements of the bases of $M$ in the ground set $E$. In other words, if $B$ is a basis of $M$, then $E \setminus B$ is a basis of $M^*$.

- **Rank Function**: The rank function of the dual matroid is $r^*(S) = |S| - r(E) + r(E \setminus S)$, where $S$ is a subset of $E$. This means the rank of the dual matroid can be calculated using the size of the ground set, the rank of the original matroid, and the rank after removing $S$ from the ground set.

- **Reflexivity**: The dual of the dual matroid is the original matroid, i.e., $(M^*)^* = M$.

**Example**:

For an undirected graph $G = (V, E)$, the dual $M(G)^*$ of the graphical matroid $M(G)$ is the matroid composed of the cutsets of the graph. The bases of $M(G)$ are the spanning trees of the graph, while the bases of its dual $M(G)^*$ are the complements of these spanning trees. The circuits of the dual $M(G)^*$ are the minimal cutsets of the graph, which are the minimal sets of edges that partition the graph into two disconnected components.

For example, consider a simple triangle graph $G$ with edge set $E = \{e_1, e_2, e_3\}$. The bases of $M(G)$ are sets of two edges (e.g., $\{e_1, e_2\}$), while the bases of the dual matroid $M(G)^*$ are sets of a single edge (e.g., $\{e_3\}$). The circuits of $M(G)^*$ are sets of two edges (i.e., minimal cutsets, such as $\{e_2, e_3\}$), because removing these two edges would split the graph into two connected components.

### Deletion and Contraction

**Deletion**:

For $A \subseteq E$, the matroid $M$ after deleting $A$ results in a new matroid $M \setminus A$, whose independent set family $\mathcal{I}'$ is defined as:

$$
\mathcal{I}' = \{ I \subseteq E \setminus A \mid I \in \mathcal{I} \}. 
$$

It can be seen that the deletion operation simply removes certain elements from the matroid and keeps the independent sets formed by the remaining elements; the original independence structure is preserved, only the elements are removed.

**Contraction**:

For $A \subseteq E$, the matroid $M$ after contracting $A$ results in a matroid $M / A$, whose independent set family $\mathcal{I}''$ is defined as:

$$
\mathcal{I}'' = \left\{ I \subseteq E \setminus A \,\bigg|\, \exists B \subseteq A,\, B \in \mathcal{I},\, r(B) = r(A),\, I \cup B \in \mathcal{I} \right\}
$$

The contraction operation can be understood as contracting the elements in set $A$ and considering the independent sets formed by the remaining elements together with the basis of $A$. The result of contraction depends on the basis of set $A$; the contracted independent sets are essentially those obtained after reducing subsets of higher rank in the original matroid.

**Example - Graphical Matroid**:

- **Deletion**: In a graphical matroid, the deletion operation is equivalent to deleting edges from the graph. After deleting an edge from a graph $G$, we consider the independent sets formed by the remaining edges, i.e., edge sets that do not contain cycles. For example, if an edge is deleted from a triangle graph, the remaining two edges still form a forest.

- **Contraction**: The contraction operation is equivalent to contracting an edge into a vertex. For a graphical matroid, contracting an edge is equivalent to merging the two endpoints of that edge into a single vertex and removing the edge. After merging the vertices, the other edges in the graph can still form independent sets. For example, in a triangle graph, contracting any edge will merge two vertices into one, and the remaining two edges will form a new matroid.

## Matroids and Greedy Algorithms

**Problem Description**:

One of the applications of matroids is solving optimization problems using greedy algorithms. Specifically, given a matroid $M = (S, \mathcal{I})$, where $S$ is the ground set and $\mathcal{I}$ is the family of independent sets. For each element $x \in S$, we assign a positive integer weight $w(x)$. The goal is to find an independent set with the maximum total weight, formalized as:

$$
\max_{A \in \mathcal{I}} w(A) = \max_{A \in \mathcal{I}} \sum_{x \in A} w(x)
$$

Clearly, the maximum weight independent set must be a maximal independent set. If an independent set $A$ is not maximal, there exists an element $x$ that can be added to $A$. Since $w(x) > 0$, adding this element increases the total weight, implying that $A$ is not the maximum weight independent set.

### Steps

The greedy algorithm to solve for the maximum weight independent set is as follows:

1. **Sort Elements**: Sort the ground set $S$ in descending order of weight, denoted as the sequence $e_1, e_2, \dots, e_n$.
2. **Initialize**: Set the independent set $A = \emptyset$.
3. **Construct Independent Set**: Consider the sorted elements $e_i$ one by one. If $A \cup \{ e_i \} \in \mathcal{I}$, update $A = A \cup \{ e_i \}$.
4. **Output Result**: The final set $A$ is the maximum weight independent set.

**Complexity Analysis**:

Let $n = |S|$ be the size of the ground set, and $f(n)$ be the complexity of determining whether a set is independent. The time complexity of the greedy algorithm is:

$$
O(n \log n + n f(n))
$$

where $O(n \log n)$ is the complexity of sorting, and $O(n f(n))$ is the complexity of checking independence one by one.

???+ note "Note"
    - In graphic matroids, [Disjoint Set Union (DSU)](../ds/dsu.md) can be used to efficiently detect if a cycle is formed, making $f(n)$ close to constant time.
    - In linear matroids, independence testing usually involves matrix operations, the complexity of which depends on the specific implementation.

**Proof of Correctness**:

Let $M = (S, \mathcal{I})$ be a matroid, $A \in \mathcal{I}$ be an independent set, and $A$ be a subset of some maximum weight independent set $T$. Define the set $P = \{ x \in S \setminus A \mid A \cup \{x\} \in \mathcal{I} \}$, which is the set of all elements that maintain the independence of $A$ when added.

Let $y$ be the element in $P$ with the maximum weight. Then $A' = A \cup \{ y \}$ is also a subset of some maximum weight independent set. The proof is as follows:

Suppose $A' = A \cup \{ y \}$ is not a subset of any maximum weight independent set. Then there exists a maximum weight independent set $T$ such that $|A'| < |T|$.

Since $|A'| < |T|$, according to the **Exchange Property** of matroids, there exists $x \in T \setminus A'$ such that $A' \cup \{ x \} \in \mathcal{I}$.

Using the **Exchange Property**, we can repeatedly add $x$ to $A'$ to construct a new independent set $A''$ such that $|A''| = |T|$.

Let $K = A'' \cap T$. Then $x = T \setminus K$ and $y = A'' \setminus K$. Since $y$ is the element in $P$ with the maximum weight, we have $w(x) \leq w(y)$.

Therefore, $w(A'') = w(K) + w(y) \geq w(K) + w(x) = w(T)$. At this point:

- If $w(A'') > w(T)$, then $T$ is not a maximum weight independent set, which contradicts the assumption.
- If $w(A'') = w(T)$, then $A''$ is a maximum weight independent set, and $A'$ is its subset, which contradicts the assumption that $A'$ is not a subset of any maximum weight independent set.

In summary, the assumption is false, meaning $A' = A \cup \{ y \}$ must be a subset of some maximum weight independent set. Thus, by repeatedly applying the greedy strategy, we can eventually find the maximum weight independent set.

### Example

**Minimum Spanning Tree**:

Given a connected undirected graph $G = (V, E)$, each edge $e \in E$ has a weight $w(e)$. The goal is to find a spanning tree that contains all vertices with the minimum total weight.

**Matroid Construction**:

To formalize the Minimum Spanning Tree problem as a matroid problem, we can construct a graphic matroid $M(G)$:

- **Ground Set**: $S = E$, i.e., all edges in the graph.
- **Family of Independent Sets**: $\mathcal{I}$ is the set of all edge sets that do not contain cycles (i.e., all forests).

**Greedy Algorithm**:

Within the framework of graphic matroids, [Kruskal's Algorithm](../graph/mst.md#kruskals-algorithm) is a typical greedy algorithm based on matroid theory that can be used to construct a Minimum Spanning Tree. Although [Prim's Algorithm](../graph/mst.md#prims-algorithm) is also an effective greedy algorithm that can find a Minimum Spanning Tree, it does not strictly rely on the greedy property of matroids. Therefore, in the discussion of matroid theory, Kruskal's algorithm is the primary instance of a greedy algorithm.

- **Kruskal's Algorithm**:
 1. **Edge Sorting**: Sort all edges by weight in ascending order.
 2. **Stepwise Selection**: Select the edge with the minimum weight one by one. If adding it does not form a cycle, add it to the spanning tree.
 3. **Termination Condition**: Repeat the process until the spanning tree contains $|V| - 1$ edges.

- **Prim's Algorithm**:
 - **Principle**: Prim's algorithm starts from an initial vertex and gradually expands the spanning tree by selecting the minimum weight edge connecting a vertex inside the tree to one outside.
 - Although Prim's algorithm is also greedy, its selection strategy differs from other greedy algorithms based on the matroid exchange property. Therefore, in the strict sense of matroid theory, Prim's algorithm is not considered a typical matroid greedy algorithm.

## Matroid Intersection

For two matroids $M_1 = (S, \mathcal{I}_1)$ and $M_2 = (S, \mathcal{I}_2)$ defined on the same ground set $S$, if $\mathcal{I} = \mathcal{I}_1 \cap \mathcal{I}_2$ satisfies the three properties of a matroid independent set family, then $M = (S, \mathcal{I})$ is called the **intersection** of $M_1$ and $M_2$.

**Note**: The intersection of any two matroids is not necessarily a matroid. It only forms a matroid if the intersection of their independent set families satisfies the three properties defining a matroid.

### Problem Description

1. **Maximum Independent Set**: Find the largest independent set (i.e., the independent set with the maximum cardinality) in $\mathcal{I}_1 \cap \mathcal{I}_2$.
2. **Weighted Maximum Independent Set**: Given a weight function $w: S \to \mathbb{R}$, find the independent set with the maximum total weight in $\mathcal{I}_1 \cap \mathcal{I}_2$.

### Algorithm

**Unweighted Version**:

1. **Initialize**: Choose an initial independent set $I \in \mathcal{I}_1 \cap \mathcal{I}_2$, usually $I = \emptyset$.
2. **Iterate**:
 - **Construct Exchange Graph**: Construct the exchange graph $D_{M_1, M_2}(I)$ based on the current independent set $I$.
 - **Path Selection**: Find an augmenting path $P$ from the source $s$ to the sink $t$ in the exchange graph.
 - **Augment**: Traverse each node along the path $P$ from $s$ to $t$:
 - If the node belongs to the left partition (i.e., an element in $I$), remove this element from $I$.
 - If the node belongs to the right partition (i.e., an element in $S \setminus I$), add this element to $I$.
 - **Repeat**: After updating the independent set $I$, repeat the above steps until no new augmenting path can be found.
3. **Result**: The final independent set $I$ is a maximum independent set in the matroid intersection $M = M_1 \cap M_2$.

**Weighted Version**:

To find the maximum weight independent set, the algorithm needs to optimize the selection of the augmenting path.

1. **Weight Setting**: For each element $e \in S$, define its weight $w'(e)$ in the exchange graph:
 - **Left Partition Nodes** (elements in $I$): $w'(e) = -w(e)$.
 - **Right Partition Nodes** (elements in $S \setminus I$): $w'(e) = w(e)$.
2. **Path Selection**: In the exchange graph $D_{M_1, M_2}(I)$, find an **augmenting path** $P$ from source $s$ to sink $t$ such that the total weight of the independent set $I$ increases the most after augmentation.
 - **Augmentation Condition**: The sum of weights of elements added along path $P$ is greater than the sum of weights of elements removed, i.e., $\sum_{y \in \text{added elements}} w(y) > \sum_{x \in \text{removed elements}} w(x)$.
3. **Augmentation Operation**: Traverse each node along path $P$ from $s$ to $t$:
 - If the node belongs to the left partition (i.e., an element in $I$), remove this element from $I$.
 - If the node belongs to the right partition (i.e., an element in $S \setminus I$), add this element to $I$.
4. **Iterate**: Repeat steps 1 to 3, continuously constructing the exchange graph and searching for augmenting paths to gradually optimize the total weight of the independent set $I$.
5. **Termination Condition**: The algorithm terminates when no path satisfying the augmentation condition can be found in the exchange graph.
6. **Result**: The final independent set $I$ is a **maximum weight independent set** in the matroid intersection $M = M_1 \cap M_2$.

**Complexity**:

- **Number of Augmentations**: Let the maximum ranks of the two matroids be $r_1$ and $r_2$, respectively. The maximum number of augmentations is $\min(r_1, r_2)$.

- **Complexity per Augmentation**:
 - The complexity of constructing the exchange graph is $O(n^2)$, where $n = |S|$.
 - The complexity of finding an augmenting path depends on the path search strategy, typically $O(n^2)$, for example, using Breadth-First Search.

- **Total Time Complexity**: The overall time complexity is $O(r \cdot n^2)$, where $r = \min(r_1, r_2)$.

## Example Problems

**Minimum Spanning Tree**:

Given an undirected graph $G = (V, E)$, each edge $e \in E$ has a weight $w(e)$. Find a spanning tree that includes all vertices such that the total weight is minimized.

- Detailed introduction: [Minimum Spanning Tree](../graph/mst.md).
- Template problem: [Luogu P3366 [Template] Minimum Spanning Tree](https://www.luogu.com.cn/problem/P3366).

??? note "Solution Approach"
    Use Kruskal's algorithm: sort all edges by weight in non-decreasing order, then greedily select edges. If adding an edge does not form a cycle, include it in the spanning tree. The resulting spanning tree is the Minimum Spanning Tree.

**Colorful Graph**:

Given an undirected graph $G = (V, E)$ where each edge has a color attribute, find the largest edge set such that:

1. The selected edges do not form any cycles.
2. The number of edges of each color does not exceed $k$ (where $k$ is a given positive integer).

??? note "Solution Approach"
    1. **Matroid Modeling**:
    
    - **Graphic Matroid ($M_1$)**: Defined by all edge sets that do not form a cycle; the independent set family $\mathcal{I}_1$ contains all edge sets that are acyclic.
    - **Partition Matroid ($M_2$)**: Defined by edge sets where the number of edges of each color does not exceed $k$; the independent set family $\mathcal{I}_2$ contains all edge sets satisfying the color count constraint $\leq k$.
    2. **Solving Matroid Intersection**: By solving $M = M_1 \cap M_2$, find the largest edge set that is both acyclic and satisfies the color count constraints.

**Constrained Resource Allocation Problem**:

In a resource allocation problem, there is a set of resources $R = \{r_1, r_2, \dots, r_n\}$ and a set of projects $P = \{p_1, p_2, \dots, p_m\}$. Each project $p_i$ requires a certain amount of resources, and the total allocation of each resource cannot exceed its supply.

**Goal**: Find a resource allocation scheme that satisfies all project requirements without exceeding resource supplies.

??? note "Solution Approach"
    1. **Matroid Modeling**:
    
    - **Demand Matroid ($M_1$)**: Defined by allocation schemes that satisfy the resource requirements of each project; the independent set family $\mathcal{I}_1$ contains all resource allocation sets that meet project demands.
    - **Supply Matroid ($M_2$)**: Defined by allocation schemes that do not exceed the supply of each resource; the independent set family $\mathcal{I}_2$ contains all resource allocation sets that satisfy the resource supply limits.
    2. **Solving Matroid Intersection**: By solving $M = M_1 \cap M_2$, find a resource allocation scheme that both satisfies all project requirements and stays within resource supply limits.

## References and Notes

1. [Wikipedia - Matroid](https://en.wikipedia.org/wiki/Matroid)
2. [Baidu Baike - Matroid](https://baike.baidu.com/item/%E6%8B%9F%E9%98%B5)
3. [Luogu - Matroids and Optimization Problems](https://www.luogu.com.cn/article/87d02q9f)
4. [Luogu - From Matroid Basics to the Shannon Switching Game](https://www.luogu.com.cn/article/fuj3x886)
