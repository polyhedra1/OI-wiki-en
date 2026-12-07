author: haloneko

## Overview

Before reading the following content, make sure you understand the basics in [Graph Theory Concepts](./concept.md).

Strong connectivity is defined as: A directed graph $G$ is strongly connected if any two nodes in $G$ are mutually reachable.

A Strongly Connected Component (SCC) is defined as a maximal strongly connected subgraph.

Here we will introduce how to find strongly connected components.

## Tarjan's Algorithm

### Introduction

Robert E. Tarjan (1948–), born in Pomona, California, USA, is a computer scientist.

Tarjan has invented many algorithms and data structures. Many algorithms he invented are named after him, which can sometimes lead to confusion between different algorithms, such as Tarjan's algorithm for finding various connectivity components, Tarjan's algorithm for finding LCA (Lowest Common Ancestor). DSU (Disjoint Set Union), Splay trees, and Toptrees were also invented by Tarjan.

What we will introduce here is Tarjan's algorithm for finding strongly connected components in a directed graph.

### DFS Spanning Tree

Before introducing the algorithm, let's understand the **DFS Spanning Tree**. Consider the following directed graph as an example:

![DFS Spanning Tree](./images/dfs-tree.svg)

When running the DFS algorithm on a directed graph $G$, due to the directed nature of the edges, starting from a single node may not be able to visit all nodes in the graph. Therefore, we need to traverse the entire vertex set: for each unvisited node, initiate a DFS. In each complete DFS process starting from a certain start node, the tree edges traversed (see below) form a tree, called the **DFS Spanning Tree**. After visiting all nodes, the collection of obtained DFS spanning trees forms the **DFS Spanning Forest** of the directed graph.

Note that the specific structure of the spanning tree (and spanning forest) and the classification of edges below depend on the choice of the DFS start node and the order in which adjacent vertices are visited.

The edges of a directed graph $G$ can be divided into four categories:

1.  **Tree edge**: Indicated by black edges in the diagram. Each time the search finds an unvisited node, a tree edge is formed. All adjacent tree edges constitute the DFS spanning tree.
2.  **Back edge**: Also known as a reverse edge, indicated by red edges in the diagram (i.e., $7 \to 1$). It refers to a non-tree edge during the search process from a node to one of its ancestor nodes.
3.  **Forward edge**: Indicated by green edges in the diagram (i.e., $3 \to 6$). It refers to a non-tree edge during the search process from a node to a descendant node in its subtree.
4.  **Cross edge**: Indicated by blue edges in the diagram (i.e., $9 \to 7$). It refers to an edge during the search process from a node to an already visited node that is neither an ancestor nor a descendant, i.e., an edge that does not belong to the above three categories.

Let us consider the relationship between the DFS spanning tree and strongly connected components.

If node $u$ is the first node of a strongly connected component encountered in the search tree, then the remaining nodes of this strongly connected component must be in the subtree rooted at $u$ in the search tree. Node $u$ is called the root of this strongly connected component.

Proof by contradiction: Suppose there is a node $v$ in this strongly connected component but not in the subtree rooted at $u$. Then the path from $u$ to $v$ must contain an edge leaving the subtree. However, such an edge can only be a cross edge or a back edge, both of which require the pointed-to node to have already been visited. This contradicts the fact that $v$ is not in the subtree rooted at $u$. Q.E.D.

### Tarjan's Algorithm for Finding Strongly Connected Components

Tarjan's algorithm is based on [Depth-First Search](./dfs.md) on the graph. We treat each connectivity component as a subtree in the search tree. During the search process, we maintain a stack, pushing unvisited nodes of the search tree onto the stack, and popping nodes whose answers have been finalized.

In Tarjan's algorithm, the following variables are maintained for each node $u$:

1.  $\textit{dfn}_u$: The discovery time (order) of node $u$ during depth-first search.
2.  $\textit{low}_u$: The earliest node still in the stack that can be reached from the subtree of $u$. Let the subtree rooted at $u$ in the search tree be $\textit{Subtree}_u$. $\textit{low}_u$ is defined as the minimum $\textit{dfn}$ of the following nodes: nodes still in the stack that can be reached from $\textit{Subtree}_u$ via a non-search-tree edge.

The dfn values of all nodes in a node's subtree are greater than the node's own dfn value.

Along a path starting from the root, dfn values are strictly increasing, and low values are strictly non-decreasing.

Search all nodes in the graph in depth-first order, maintain the `dfn` and `low` variables for each node, and push the visited nodes onto the stack. Whenever a strongly connected element is found, pop the corresponding number of elements from the stack according to the size of the component. During the search process, for each outgoing edge $(u, v)$ of node $u$, consider 3 cases:

1.  $v$ has not been visited yet: Continue depth-first search on $v$. During the backtracking process, update $\textit{low}_u$ with $\textit{low}_v$. Since there is a direct path from $u$ to $v$, any node still in the stack that $v$ can reach can also be reached by $u$.
2.  $v$ has been visited and is in the stack: According to the definition of low values, update $\textit{low}_u$ with $\textit{dfn}_v$.
3.  $v$ has been visited and is no longer in the stack: This means $v$ has been fully searched, and its connectivity component has been processed, so no operation is needed for it.

For a strongly connected component graph, we can easily see that there is one and only one $u$ in this connected graph such that $\textit{dfn}_u = \textit{low}_u$. This node must be the first node visited in this strongly connected component during the depth-first traversal, because its dfn and low values are the smallest and will not be affected by other nodes in this strongly connected component.

Therefore, during the backtracking process, check whether $\textit{dfn}_u = \textit{low}_u$ holds. If it holds, then $u$ and the nodes above it in the stack form an SCC.

Writing the above algorithm as pseudo-code:

???+ note "Implementation"
    ```text
    TARJAN_SEARCH(int u)
        vis[u]=true
        low[u]=dfn[u]=++dfncnt
        push u to the stack
        for each (u,v) then do
            if v hasn't been searched then
                TARJAN_SEARCH(v) // Search
                low[u]=min(low[u],low[v]) // Backtrack
            else if v has been in the stack then
                low[u]=min(low[u],dfn[v])
        if dfn[u] equal to low[u] then
            ++scccnt
            while top of stack not equal to u then
                scc[top of stack] = scccnt
                pop stack
            scc[u] = scccnt
            pop stack // Process and remove remaining u
    ```

### Implementation

=== "C++"
    ```cpp
    int dfn[N], low[N], dfncnt, s[N], in_stack[N], tp;
    int scc[N], sc;  // SCC ID of node i
    int sz[N];       // Size of SCC i
    
    void tarjan(int u) {
      low[u] = dfn[u] = ++dfncnt, s[++tp] = u, in_stack[u] = 1;
      for (int i = h[u]; i; i = e[i].nex) {
        const int &v = e[i].t;
        if (!dfn[v]) {
          tarjan(v);
          low[u] = min(low[u], low[v]);
        } else if (in_stack[v]) {
          low[u] = min(low[u], dfn[v]);
        }
      }
      if (dfn[u] == low[u]) {
        ++sc;
        do {
          scc[s[tp]] = sc;
          sz[sc]++;
          in_stack[s[tp]] = 0;
        } while (s[tp--] != u);
      }
    }
    ```

=== "Python"
    ```python
    N = 100005
    dfn = [0] * N
    low = [0] * N
    dfncnt = 0
    s = [0] * N
    in_stack = [False] * N
    tp = 0
    scc = [0] * N
    sc = 0  # SCC ID of node i
    sz = [0] * N  # Size of SCC i
    
    
    def tarjan(u):
        global dfncnt, tp, sc
        dfncnt = dfncnt + 1
        low[u] = dfn[u] = dfncnt
        tp = tp + 1
        s[tp] = u
        in_stack[u] = True
        i = h[u]
        while i:
            v = e[i].t
            if dfn[v] == 0:
                tarjan(v)
                low[u] = min(low[u], low[v])
            elif in_stack[v]:
                low[u] = min(low[u], dfn[v])
            i = e[i].nex
        if dfn[u] == low[u]:
            sc = sc + 1
            while True:
                x = s[tp]
                scc[x] = sc
                sz[sc] = sz[sc] + 1
                in_stack[x] = False
                tp = tp - 1
                if x == u:
                    break
    ```

Time complexity: $O(n + m)$.

### Relationship Between Component Labels and Topological Order

During its execution, Tarjan's algorithm actually discovers strongly connected components in a certain **reverse topological order**. This is because the algorithm finishes visiting nodes without outgoing edges first during depth-first search, which is the opposite of topological sorting.

If we condense all strongly connected components in the graph into single nodes, and perform topological sorting on the DAG formed by these condensed nodes, the resulting order will be the reverse of the strongly connected component labeling order given by Tarjan's algorithm.

Therefore, it can be said that in the condensed DAG, **the labeling order of the strongly connected components (after condensation) is the reverse of their topological order**. However, note that this statement only holds when considering the dependency relationships between strongly connected components (i.e., directed edges from one strongly connected component to another). The internal nodes of a single strongly connected component do not satisfy the definition of topological order due to the presence of cycles.

## Kosaraju's Algorithm

### Introduction

Kosaraju's algorithm was first proposed by S. Rao Kosaraju in an unpublished paper in 1978, but Micha Sharir published it first.

### Algorithm

The algorithm relies on two simple DFS passes:

First DFS: Choose an arbitrary vertex as the starting point, traverse all unvisited vertices, and number the vertices before backtracking (i.e., post-order traversal).

Second DFS: In the transposed graph (reversed graph), start from the vertex with the largest label, and the set of visited vertices forms a strongly connected component. Then choose the vertex with the largest label among the remaining unvisited nodes, and repeat the above process.

After the two DFS passes are completed, the strongly connected components are found. The time complexity of Kosaraju's algorithm is $O(n + m)$.

### Implementation

=== "C++"
    ```cpp
    // g is the original graph, g2 is the transpose graph
    
    void dfs1(int u) {
      vis[u] = true;
      for (int v : g[u])
        if (!vis[v]) dfs1(v);
      s.push_back(u);
    }
    
    void dfs2(int u) {
      color[u] = sccCnt;
      for (int v : g2[u])
        if (!color[v]) dfs2(v);
    }
    
    void kosaraju() {
      sccCnt = 0;
      for (int i = 1; i <= n; ++i)
        if (!vis[i]) dfs1(i);
      for (int i = n - 1; i >= 0; --i)
        if (!color[s[i]]) {
          ++sccCnt;
          dfs2(s[i]);
        }
    }
    ```

=== "Python"
    ```python
    # g is the original graph, g2 is the transpose graph
    N = 100005
    vis = [False] * N
    color = [0] * N
    s = []  # Post-order traversal
    sccCnt = 0
    
    
    def dfs1(u):
        vis[u] = True
        for v in g[u]:
            if not vis[v]:
                dfs1(v)
        s.append(u)
    
    
    def dfs2(u):
        color[u] = sccCnt
        for v in g2[u]:
            if color[v] == 0:
                dfs2(v)
    
    
    def kosaraju():
        global sccCnt
        sccCnt = 0
        for i in range(1, n + 1):
            if not vis[i]:
                dfs1(i)
        for i in range(len(s) - 1, -1, -1):
            if color[s[i]] == 0:
                sccCnt = sccCnt + 1
                dfs2(s[i])
    ```

## Gabow's Algorithm

### Algorithm

Gabow's algorithm is another implementation of Tarjan's algorithm. While Tarjan's algorithm uses dfn and low to calculate the roots of strongly connected components, Gabow maintains a node stack and a second stack to determine when to pop nodes belonging to the same strongly connected component from the first stack. During the DFS process starting from node $w$, when a path shows that a group of nodes all belong to the same strongly connected component, as long as the discovery time of the node at the top of the stack is greater than the discovery time of the root node $w$, that node is popped from the second stack, leaving only the root node $w$ at the end. Every node popped during this process belongs to the same strongly connected component.

When backtracking to a certain node $w$, if this node is at the top of the second stack, it indicates that this node is the starting node of a strongly connected component, and all nodes searched after this node belong to the same strongly connected component. Thus, those nodes are popped from the first stack to form a strongly connected component.

### Implementation

=== "C++"
    ```cpp
    int gabow(int u) {
      stack1[++p1] = u;
      stack2[++p2] = u;
      low[u] = ++dfs_clock;
      for (int i = head[u]; i; i = e[i].next) {
        int v = e[i].to;
        if (!low[v])
          gabow(v);
        else if (!sccno[v])
          while (low[stack2[p2]] > low[v]) p2--;
      }
      if (stack2[p2] == u) {
        p2--;
        scc_cnt++;
        do {
          sccno[stack1[p1]] = scc_cnt;
          // all_scc[scc_cnt] ++;
        } while (stack1[p1--] != u);
      }
      return 0;
    }
    
    void find_scc(int n) {
      dfs_clock = scc_cnt = 0;
      p1 = p2 = 0;
      memset(sccno, 0, sizeof(sccno));
      memset(low, 0, sizeof(low));
      for (int i = 1; i <= n; i++)
        if (!low[i]) gabow(i);
    }
    ```

=== "Python"
    ```python
    def gabow(u):
        global p1, p2, dfs_clock, scc_cnt
        p1 = p1 + 1
        stack1[p1] = u
        p2 = p2 + 1
        stack2[p2] = u
        dfs_clock = dfs_clock + 1
        low[u] = dfs_clock
        i = head[u]
        while i:
            v = e[i].to
            if low[v] == False:
                gabow(v)
            elif sccno[v] == False:
                while low[stack2[p2]] > low[v]:
                    p2 = p2 - 1
            i = e[i].next
        if stack2[p2] == u:
            p2 = p2 - 1
            scc_cnt = scc_cnt + 1
            while True:
                x = stack1[p1]
                sccno[x] = scc_cnt
                p1 = p1 - 1
                if x == u:
                    break
    
    
    def find_scc(n):
        global p1, p2, dfs_clock, scc_cnt
        dfs_clock = scc_cnt = 0
        p1 = p2 = 0
        sccno[:] = [0] * len(sccno)
        low[:] = [0] * len(low)
        for i in range(1, n + 1):
            if low[i] == False:
                gabow(i)
    ```

## Applications

We can condense each strongly connected component of a graph into a single node.

This yields a DAG, on which operations such as topological sorting can be performed.

For a simple example, finding a path that may pass through duplicate nodes, requiring the maximum number of distinct nodes visited.

## Practice Problems

[USACO Fall/HAOI 2006 Popular Cows](https://loj.ac/problem/10091)

[POJ1236 Network of Schools](http://poj.org/problem?id=1236)
