???+ note "Note"
    This article is translated from [e-maxx Prüfer Code](https://github.com/e-maxx-eng/e-maxx-eng/blob/master/src/graph/pruefer_code.md). Additionally, note that while the original text uses 0-based indexing for nodes, this article uses 1-based indexing, which is more common.

This article introduces the Prüfer sequence (Prüfer code), a method for representing a labeled tree as a unique sequence of integers.

Using the Prüfer sequence, we can prove [Cayley's formula](#cayleys-formula). We will also explain how to calculate the number of ways to add edges to a graph to make it connected.

**Note**: We do not consider trees with only 1 node.

## Prüfer Sequence

### Introduction

The Prüfer sequence can represent a labeled tree with $n$ nodes as a sequence of $n-2$ integers in the range $[1, n]$. You can also think of it as a bijection between the spanning trees of a complete graph and these sequences. It is frequently used in combinatorial counting problems.

Heinz Prüfer invented this sequence in 1918 to prove [Cayley's formula](#cayleys-formula).

### Constructing a Prüfer Sequence from a Tree

The Prüfer sequence is constructed as follows: repeatedly select the leaf node with the smallest label, remove it, and record the label of the node it was connected to in the sequence. After repeating this $n-2$ times, only two nodes remain, and the algorithm terminates.

Clearly, using a heap, this can be done with $O(n \log n)$ complexity.

???+ note "Implementation"
    === "C++"
        ```cpp
        // Code from original, nodes are 0-indexed
        vector<vector<int>> adj;
        
        vector<int> pruefer_code() {
          int n = adj.size();
          set<int> leafs;
          vector<int> degree(n);
          vector<bool> killed(n);
          for (int i = 0; i < n; i++) {
            degree[i] = adj[i].size();
            if (degree[i] == 1) leafs.insert(i);
          }
        
          vector<int> code(n - 2);
          for (int i = 0; i < n - 2; i++) {
            int leaf = *leafs.begin();
            leafs.erase(leafs.begin());
            killed[leaf] = true;
            int v;
            for (int u : adj[leaf])
              if (!killed[u]) v = u;
            code[i] = v;
            if (--degree[v] == 1) leafs.insert(v);
          }
          return code;
        }
        ```
    
    === "Python"
        ```python
        import heapq
        
        # Nodes are 0-indexed
        adj = [[]]
        
        
        def pruefer_code():
            n = len(adj)
            leafs = []  # Min-heap, root is the smallest leaf node index
            degree = [0] * n
            killed = [False] * n
            for i in range(n):
                degree[i] = len(adj[i])
                if degree[i] == 1:
                    heapq.heappush(leafs, i)
            code = [0] * (n - 2)
            for i in range(n - 2):
                leaf = heapq.heappop(leafs)
                killed[leaf] = True
                for u in adj[leaf]:
                    if not killed[u]:
                        v = u
                code[i] = v
                degree[v] -= 1
                if degree[v] == 1:
                    heapq.heappush(leafs, v)
            return code
        ```

For example, here is the construction process for the Prüfer sequence of a 7-node tree:

![Prüfer](./images/prufer-1.svg)

The final sequence is $2, 2, 3, 3, 2$.

Of course, there is also a linear construction algorithm.

### Linear Construction Algorithm for Prüfer Sequence

The essence of the linear construction is to maintain a pointer to the node we are about to remove. First, observe that the number of leaf nodes is non-strictly monotonically decreasing; when a leaf node is removed, the total number of leaf nodes either remains the same or decreases by 1.

Thus, we maintain a pointer $p$, which initially points to the leaf node with the smallest label. We also maintain the degree of each node to determine if a new leaf node is created when a node is removed. The operations are as follows:

1. Remove the node pointed to by $p$, and check if a new leaf node is created.
2. If a new leaf node is created, let its label be $x$. We compare $x$ with $p$. If $x > p$, we do nothing else; otherwise, we immediately remove $x$, then check if removing $x$ creates another new leaf node, and repeat step 2 until no new leaf node is created or the new leaf node's label is $> p$.
3. Increment the pointer $p$ until it encounters an unremoved leaf node.

#### Correctness

Repeating the above operations $n-2$ times completes the construction of the sequence. Now let's consider the correctness of the algorithm.

$p$ is the current smallest-labeled leaf node. If no leaf node is created after removing $p$, we must search for the next leaf node. If a leaf node $x$ is created:

- If $x > p$, then $p$ will eventually encounter it during its subsequent scan, so we do nothing.
- If $x < p$, because $p$ was originally the smallest label and $x$ is even smaller than $p$, $x$ is the current smallest-labeled leaf node and should be removed first. We remove $x$ and continue this consideration until there are no smaller leaf nodes.

Analyzing the algorithm's complexity, we find that each edge is visited at most once (when updating degrees), and the pointer traverses each node at most once, so the complexity is $O(n)$.

#### Implementation

=== "C++"
    ```cpp
    // Code from original, also 0-indexed
    vector<vector<int>> adj;
    vector<int> parent;
    
    void dfs(int v) {
      for (int u : adj[v]) {
        if (u != parent[v]) parent[u] = v, dfs(u);
      }
    }
    
    vector<int> pruefer_code() {
      int n = adj.size();
      parent.resize(n), parent[n - 1] = -1;
      dfs(n - 1);
    
      int ptr = -1;
      vector<int> degree(n);
      for (int i = 0; i < n; i++) {
        degree[i] = adj[i].size();
        if (degree[i] == 1 && ptr == -1) ptr = i;
      }
    
      vector<int> code(n - 2);
      int leaf = ptr;
      for (int i = 0; i < n - 2; i++) {
        int next = parent[leaf];
        code[i] = next;
        if (--degree[next] == 1 && next < ptr) {
          leaf = next;
        } else {
          ptr++;
          while (degree[ptr] != 1) ptr++;
          leaf = ptr;
        }
      }
      return code;
    }
    ```

=== "Python"
    ```python
    # Also 0-indexed
    adj = [[]]
    parent = []
    
    
    def dfs(v):
        for u in adj[v]:
            if u != parent[v]:
                parent[u] = v
                dfs(u)
    
    
    def pruefer_code():
        n = len(adj)
        parent[:] = [0] * n
        parent[n - 1] = -1
        dfs(n - 1)
    
        ptr = -1
        degree = [0] * n
        for i in range(0, n):
            degree[i] = len(adj[i])
            if degree[i] == 1 and ptr == -1:
                ptr = i
    
        code = [0] * (n - 2)
        leaf = ptr
        for i in range(0, n - 2):
            next = parent[leaf]
            code[i] = next
            degree[next] -= 1
            if degree[next] == 1 and next < ptr:
                leaf = next
            else:
                ptr = ptr + 1
                while degree[ptr] != 1:
                    ptr = ptr + 1
                leaf = ptr
        return code
    ```

### Properties of the Prüfer Sequence

1. After constructing the Prüfer sequence, two nodes remain in the original tree, one of which must be the node with the largest label, $n$.
2. The number of times each node appears in the sequence is its degree minus 1. (Nodes that do not appear are leaf nodes.)

### Reconstructing a Tree from a Prüfer Sequence

The method for reconstructing the tree is similar. Based on the properties of the Prüfer sequence, we can determine the degree of each node in the original tree, and then find the leaf node with the smallest label. This node must be connected to the node corresponding to the first number in the Prüfer sequence. Then, we decrement the degrees of both nodes by one.

By now, you might already know how to proceed. Each time, we select the smallest-labeled node with a degree of 1, connect it to the current node in the Prüfer sequence, and decrement both nodes' degrees. Finally, we are left with two nodes of degree 1, one of which is node $n$. Connect them. Using a heap to maintain this process, and adding a node to the heap whenever its degree drops to 1, results in a complexity of $O(n \log n)$.

???+ note "Implementation"
    ```cpp
    // Code from original
    vector<pair<int, int>> pruefer_decode(vector<int> const& code) {
      int n = code.size() + 2;
      vector<int> degree(n, 1);
      for (int i : code) degree[i]++;
    
      set<int> leaves;
      for (int i = 0; i < n; i++)
        if (degree[i] == 1) leaves.insert(i);
    
      vector<pair<int, int>> edges;
      for (int v : code) {
        int leaf = *leaves.begin();
        leaves.erase(leaves.begin());
    
        edges.emplace_back(leaf, v);
        if (--degree[v] == 1) leaves.insert(v);
      }
      edges.emplace_back(*leaves.begin(), n - 1);
      return edges;
    }
    ```

### Linear Time Tree Reconstruction

This is similar to the linear construction of the Prüfer sequence. When decrementing degrees, new leaf nodes are created. We check the relationship between this new leaf node and the pointer $p$; if it is smaller, we prioritize it.

#### Implementation

```cpp
// Code from original
vector<pair<int, int>> pruefer_decode(vector<int> const& code) {
  int n = code.size() + 2;
  vector<int> degree(n, 1);
  for (int i : code) degree[i]++;

  int ptr = 0;
  while (degree[ptr] != 1) ptr++;
  int leaf = ptr;

  vector<pair<int, int>> edges;
  for (int v : code) {
    edges.emplace_back(leaf, v);
    if (--degree[v] == 1 && v < ptr) {
      leaf = v;
    } else {
      ptr++;
      while (degree[ptr] != 1) ptr++;
      leaf = ptr;
    }
  }
  edges.emplace_back(leaf, n - 1);
  return edges;
}
```

From the above process, we can see that there is a bijection between Prüfer sequences and labeled unrooted trees.

## Cayley's Formula

A complete graph $K_n$ has $n^{n-2}$ spanning trees.

How to prove this? There are many methods, but using the Prüfer sequence is very simple. Any integer sequence of length $n-2$ with values in $[1, n]$ corresponds bijectively to a spanning tree via the Prüfer sequence, so the number of ways is $n^{n-2}$.

## Number of Ways to Connect a Graph

The Prüfer sequence is even more powerful than you might think. It can create formulas more general than [Cayley's formula](#cayleys-formula). For example, consider the following problem:

> A labeled undirected graph with $n$ nodes and $m$ edges has $k$ connected components. We want to add $k-1$ edges to make the entire graph connected. Find the number of ways to do this.

### Proof

Let $s_i$ be the number of nodes in the $i$-th connected component. We consider constructing a Prüfer sequence for the $k$ connected components. Since there are many ways to connect two connected components, this is not a standard Prüfer sequence. Let $d_i$ be the degree of the $i$-th connected component. Since the sum of degrees is twice the number of edges, $\sum_{i=1}^k d_i = 2k-2$. The number of ways to construct a Prüfer sequence for a given $d$ sequence is:

$$
\binom{k-2}{d_1-1,d_2-1,\cdots,d_k-1}=\frac{(k-2)!}{(d_1-1)!(d_2-1)!\cdots(d_k-1)!}
$$

For the $i$-th connected component, there are ${s_i}^{d_i}$ ways to connect it. Therefore, for a given $d$ sequence, the number of ways to make the graph connected is:

$$
\binom{k-2}{d_1-1,d_2-1,\cdots,d_k-1}\cdot \prod_{i=1}^k{s_i}^{d_i}
$$

Now we sum over all possible $d$ sequences, and the expression becomes:

$$
\sum_{d_i\ge 1, \sum_{i=1}^kd_i=2k-2}\binom{k-2}{d_1-1,d_2-1,\cdots,d_k-1}\cdot \prod_{i=1}^k{s_i}^{d_i}
$$

This is a rather unpleasant expression. But don't panic! We have the Multinomial Theorem:

$$
(x_1 + \dots + x_m)^p = \sum_{\substack{c_i \ge 0,\ \sum_{i=1}^m c_i = p}} \binom{p}{c_1, c_2, \cdots,c_m}\cdot \prod_{i=1}^m{x_i}^{c_i}
$$

Now, let's perform a substitution on the original expression. Let $e_i = d_i - 1$. Clearly, $\sum_{i=1}^k e_i = k-2$. The expression becomes:

$$
\sum_{e_i\ge 0, \sum_{i=1}^ke_i=k-2}\binom{k-2}{e_1,e_2,\cdots,e_k}\cdot \prod_{i=1}^k{s_i}^{e_i+1}
$$

Simplifying, we get:

$$
(s_1+s_2+\cdots+s_k)^{k-2}\cdot \prod_{i=1}^ks_i
$$

That is:

$$
n^{k-2}\cdot\prod_{i=1}^ks_i
$$

is the answer.

## Practice Problems

- [Luogu P6086 [Template] Prüfer Sequence](https://www.luogu.com.cn/problem/P6086) (Template problem)
- [Luogu P11039 [MX-X3-T6] "RiOI-4" TECHNOPOLIS 2085](https://www.luogu.com.cn/problem/P11039)
- [UVa #10843 - Anne's game](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=20&page=show_problem&problem=1784)
- [Timus #1069 - Prufer Code](http://acm.timus.ru/problem.aspx?space=1&num=1069)
- [Codeforces - Clues](http://codeforces.com/contest/156/problem/D)
- [Topcoder - TheCitiesAndRoadsDivTwo](https://archive.topcoder.com/ProblemStatement/pm/10774)
