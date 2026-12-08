author: Ir1d, greyqz, yjl9903, partychicken, ChungZH, qq1010903229, Marcythm, Acfboy, shenshuaijie, Craneplayz

## Introduction

DFS stands for [Depth First Search](https://en.wikipedia.org/wiki/Depth-first_search). It is an algorithm used for traversing or searching trees or graphs. The core idea of depth-first search is to always try to move deeper into the graph/tree.

This algorithm is often introduced alongside BFS. However, apart from the fact that both can traverse connected components of a graph, their purposes are entirely different, and there are rarely situations where the two algorithms can be used interchangeably.

DFS is often used to refer to searches implemented using recursive functions, but in reality, the two concepts are not identical. For details on this search paradigm, please refer to [DFS (Search)](../search/dfs.md).

## Algorithm

The most prominent feature of DFS is that it **recursively calls itself**. Similar to BFS, DFS marks the nodes it has visited and skips already visited nodes when traversing the graph, ensuring that **each node is visited exactly once**. Any function that satisfies these two rules is a generalized DFS.

Specifically, the general structure of DFS is as follows:

    DFS(v) // v can be a vertex in a graph, or an abstract concept such as a DP state.
      Mark v as visited
      for u in neighbors of v
        if u is not marked as visited then
          DFS(u)
        end
      end
    end

The code above contains only the essential structure required for DFS. In practical applications, code is usually extended based on this framework to accomplish other operations by leveraging the properties of DFS.

## Properties

The typical time complexity of this algorithm is $O(n+m)$ and the space complexity is $O(n)$, where $n$ represents the number of vertices and $m$ represents the number of edges. Note that the space complexity includes the stack space, and the stack space complexity is $O(n)$. This time complexity can only be achieved if traversing an edge takes $O(1)$ time on average, such as when using forward star or adjacency lists to store the graph; this complexity may not be guaranteed if an adjacency matrix is used.

> Note: Most current algorithmic competitions (including NOIP, most provincial selections, and various events organized by CCF) support **unlimited stack space**, meaning that stack space is not restricted separately, though the total memory space is still constrained by the problem statement. However, most operating systems impose additional limits on stack space, so some methods are needed to remove the stack space limit during local debugging:
>
> - On Windows, the usual method is to add `-Wl,--stack=1000000000` to the **compilation options**, which sets the stack space limit to 1000000000 bytes.
> - On Linux, the usual method is to run `ulimit -s unlimited` **in the terminal** before running the program, which sets the stack space to unlimited. This only needs to be executed once per terminal session and remains effective for all subsequent program runs.

## Implementation

### Stack Implementation

DFS can be implemented using a [Stack](../ds/stack.md) as a temporary container for nodes during traversal; this corresponds closely to BFS, which is implemented using a [Queue](../ds/queue.md).

=== "C++"
    ```cpp
    vector<vector<int>> adj;  // Adjacency list
    vector<bool> vis;         // Record whether nodes have been visited
    
    void dfs(int s) {
      stack<int> st;
      st.push(s);
      vis[s] = true;
    
      while (!st.empty()) {
        int u = st.top();
        st.pop();
    
        for (int v : adj[u]) {
          if (!vis[v]) {
            vis[v] = true;  // Ensure no duplicate elements in the stack
            st.push(v);
          }
        }
      }
    }
    ```

=== "Python"
    ```python
    # adj : List[List[int]] Adjacency list
    # vis : List[bool] Record whether nodes have been visited
    
    
    def dfs(s: int) -> None:
        stack = [s]  # Use a list to simulate a stack and add the starting point to the stack
        vis[s] = True  # Starting point is visited
    
        while stack:  # Continue while the stack is not empty
            u = (
                stack.pop()
            )  # Pop and discard the last element (top of the stack), which can be interpreted as moving to element u
    
            for v in adj[u]:  # For each neighbor v of u
                if not vis[v]:  # If v has not been visited before
                    vis[v] = True  # Ensure no duplicate elements in the stack
                    stack.append(v)  # Push v onto the stack
    ```

### Recursive Implementation

The evaluation of function calls during recursion follows the same order as pushing and popping elements from a stack, which is why the virtual address space occupied by function calls is called the Call Stack. DFS can be implemented recursively.

Using an [Adjacency List](./save.md#adjacency-list) as the graph representation:

=== "C++"
    ```cpp
    vector<vector<int>> adj;  // Adjacency list
    vector<bool> vis;         // Record whether nodes have been visited
    
    void dfs(const int u) {
      vis[u] = true;
      for (int v : adj[u])
        if (!vis[v]) dfs(v);
    }
    ```

=== "Python"
    ```python
    # adj : List[List[int]] Adjacency list
    # vis : List[bool] Record whether nodes have been visited
    
    
    def dfs(u: int) -> None:
        vis[u] = True
        for v in adj[u]:
            if not vis[v]:
                dfs(v)
    ```

Taking [Linked Forward Star](./save.md#forward-star-linked-list-implementation) as an example:

=== "C++"
    ```cpp
    void dfs(int u) {
      vis[u] = 1;
      for (int i = head[u]; i; i = e[i].x) {
        if (!vis[e[i].t]) {
          dfs(e[i].t);
        }
      }
    }
    ```

=== "Java"
    ```Java
    public void dfs(int u) {
        vis[u] = true;
        for (int i = head[u]; i != 0; i = e[i].x) {
            if (!vis[e[i].t]) {
                dfs(e[i].t);
            }
        }
    }
    ```

=== "Python"
    ```python
    def dfs(u):
        vis[u] = True
        i = head[u]
        while i:
            if vis[e[i].t] == False:
                dfs(e[i].t)
            i = e[i].x
    ```

### DFS Order

DFS order refers to the sequence of node identifiers visited during the DFS execution process.

We find that each subtree corresponds to a contiguous segment (an interval) in the DFS order.

### Bracket Sequence

During DFS, a left parenthesis `(` is recorded when entering a node, and a right parenthesis `)` is recorded when exiting.

Each node appears twice. The depths of any two adjacent nodes differ by 1.

### DFS on General Graphs

For disconnected graphs, DFS can only visit the connected component where the starting node resides.

For connected graphs, the DFS order is generally not unique.

Note: The DFS order of a tree is also not unique.

Recording which node each node was visited from during the DFS process results in a tree structure known as a DFS Tree. A DFS Tree is a spanning tree of the original graph.

[DFS Trees](./scc.md#dfs-spanning-tree) have many properties, such as being used to find [Strongly Connected Components](./scc.md).
