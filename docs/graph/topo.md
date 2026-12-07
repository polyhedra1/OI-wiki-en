author: marscheng1

## Definition

Topological sorting is the problem of ordering all the nodes in a directed acyclic graph (DAG).

Taking course registration in a university semester as an example, courses may include: "Programming", "Algorithmic Languages", "Advanced Mathematics", "Discrete Mathematics", "Compiling Techniques", "General Physics", "Data Structures", "Database Systems", etc. According to the example, when we want to study "Data Structures", we must first complete "Discrete Mathematics", which gives us the prerequisite for studying "Compiling Techniques". Of course, "Compiling Techniques" also has an even earlier prerequisite, "Algorithmic Languages". These courses correspond to vertices $u$, and the directed edges $(u, v)$ between vertices correspond to the order in which courses must be taken. Arranging these courses such that the schedule respects the logical dependencies is the process of topological sorting.

![topo](images/topo-example-1.svg)

However, suppose one day the course scheduler falls asleep and says that to study Data Structures, one must first study Operating Systems, while the prerequisite of Operating Systems is Data Structures. Which one should be taken first (ignoring simultaneous enrollment)? Here, a cycle appears between Data Structures and Operating Systems. Obviously, students now cannot figure out what to study first, and topological sorting becomes impossible. This is because if there are cycles in a directed graph, topological sorting cannot be performed.

Therefore, in a [DAG (Directed Acyclic Graph)](./dag.md), the vertices are arranged into a linear sequence such that for every directed edge $(u, v)$ from vertex $u$ to $v$, $u$ appears before $v$ in the sequence.

Alternatively, given a DAG, if there is a edge from $i$ to $j$, then $j$ is considered to depend on $i$. If there is a path from $i$ to $j$ ($i$ can reach $j$), then $j$ is said to indirectly depend on $i$.

The goal of topological sorting is to order all nodes such that a node appearing earlier does not depend on any node appearing later.

## AOV Network

In daily life, a large project can be seen as a collection of sub-projects, and there must be a certain precedence order among these sub-projects—that is, certain sub-projects must be completed before others can begin.

We use a directed graph to represent the precedence relationships between sub-projects, where the precedence relationships are represented by directed edges. Such a directed graph is called an Activity On Vertex Network, or **AOV Network**. An AOV Network must be a directed acyclic graph, meaning it contains no loops. Unlike a general DAG, the activities of an AOV are represented on the vertices. (The example diagram above is an AOV Network.)

In an AOV Network, vertices represent activities, and arcs represent the precedence relationships between activities. An AOV Network should not contain cycles, so that a vertex sequence can be found in which the predecessor activities of each vertex's activity all appear before that vertex. Such a sequence is called a topological sequence (the topological sequence of an AOV Network is not necessarily unique), and the process of constructing a topological sequence from an AOV Network is called topological sorting. Therefore, topological sorting can also be explained as arranging all activities in an AOV Network into a sequence such that the predecessor activities of each activity appear before it (the topological sort of an AOV Network is also not necessarily unique).

-   Predecessor Activity: The activity at the starting point of a directed edge is called the predecessor activity of the endpoint (an activity can only proceed when all of its predecessors are completed).

-   Successor Activity: The activity at the endpoint of a directed edge is called the successor activity of the starting point.

The way to check whether an AOV Network contains cycles is to construct a topological sequence and see if it includes all vertices.

### Steps to Construct a Topological Sequence

1.  Choose a node with an in-degree of zero from the graph.
2.  Output the vertex, and delete this vertex and all its outgoing edges from the graph.

Repeat the above two steps until all vertices are output and the topological sorting is complete, or until there are no vertices with an in-degree of zero left in the graph. In the latter case, it indicates that the graph has cycles, topological sorting cannot be completed, and a deadlock has occurred.

## Critical Paths and AOE Networks

Corresponding to the AOV Network is the **AOE Network (Activity On Edge Network)**, which is a network where edges represent activities. An AOE Network is a weighted directed acyclic graph where vertices represent events, and arc weights represent the durations of activities. Typically, AOE Networks can be used to estimate the completion time of a project. An AOE Network should be acyclic, with a unique start vertex (source) of in-degree zero and a unique finish vertex (sink) of out-degree zero.

![topo](images/topo-example-2.svg)

Some activities in an AOE Network can be performed in parallel, so the shortest time to complete the entire project is the length of the longest activity path from the start vertex to the finish vertex (here, path length refers to the sum of the durations of each activity along the path, i.e., the sum of arc weights, not the number of arcs on the path). Because a project requires all activities within it to be completed, the longest activity path is also the critical path, which determines the total time required to complete the project.

### Basic Concepts Related to AOE Networks

-   Activity: In an AOE Network, arcs represent activities. The weight of an arc represents the duration of the activity, which begins after its predecessor event (i.e., the starting point of the arc) is triggered.

-   Event: In an AOE Network, vertices represent events, which are triggered after all their predecessor activities (i.e., arcs pointing to the vertex) are completed.

-   Earliest Occurrence Time of Event (Vertex) $v_i$: The earliest possible time the event can occur, denoted as $ve(i)$. It determines the earliest occurrence time of all activities starting from this vertex. Obviously, the earliest occurrence time of the source is 0. Because an event can only occur after all its predecessor activities are completed, it equals the maximum path length from the start point to this vertex, written recursively as: $ve(i) = \max\{ve(j) + val^j_i ~\vert~ j \in pre_i\}$, where $val^j_i$ represents the edge weight from $j$ to $i$ (i.e., the duration of the activity from $j$ to $i$), and $pre_i$ represents the set of all predecessor events of $i$.

-   Latest Occurrence Time of Event (Vertex) $v_i$: The latest time the event can occur without delaying the entire project duration, denoted as $vl(i)$. It determines the latest start time of all activities ending at this state, and it equals the minimum of the latest start times of all successor activities of the event, i.e., $vl(i) = \min\{vl(j) - val^i_j ~\vert~ j \in nxt_i\}$, where $val^i_j$ represents the edge weight from $i$ to $j$ (i.e., the duration of the activity from $i$ to $j$), and $nxt_i$ represents the set of all successor events of $i$.

-   Earliest Start Time of Activity (Arc) $(u, v)$: The earliest possible start time of the activity, denoted as $e(u,v)$. Obviously, it equals the earliest occurrence time of its predecessor event, i.e., $e(u,v)=ve(u)$.

-   Latest Start Time of Activity (Arc) $(u, v)$: The latest time the activity can start without delaying the entire project duration, denoted as $l(u,v)$. It equals the latest occurrence time of its successor event minus the duration (weight) of this activity, i.e., $l(u,v)=vl(v)-val^u_v$, where $val^u_v$ represents the edge weight from $u$ to $v$ (i.e., the duration of the activity from $u$ to $v$).

-   Critical Path: The longest path from the source to the sink in an AOE Network.

-   Critical Activity: An activity on the critical path, whose earliest start time and latest start time are equal.

### Finding Earliest and Latest Occurrence Times via DP

Calculated in topological order: earliest occurrence times are pushed forward from front to back, and latest occurrence times are pushed backward from back to front, using the recurrence relations described in **Basic Concepts Related to AOE Networks** above.

## Kahn's Algorithm

### Algorithm

Initially, a set $S$ contains all nodes with an in-degree of $0$, and $L$ is an empty list.

In each step, remove a node $u$ from $S$ (chosen arbitrarily) and append it to $L$, then remove all outgoing edges $(u, v_1), (u, v_2), (u, v_3) \cdots$ from $u$. For each edge $(u, v)$, if removing it causes the in-degree of node $v$ to drop to $0$, insert $v$ into $S$.

Repeat the above process until the set $S$ is empty. Check if there are any remaining edges in the graph. If so, the graph must contain a cycle; otherwise, return $L$, where the order of vertices in $L$ represents the result of the topological sort.

First, let's look at the pseudocode from [Wikipedia](https://en.wikipedia.org/wiki/Topological_sorting#Kahn's_algorithm)

???+ note "Implementation"
    ```text
    L ← Empty list that will contain the sorted elements
    S ← Set of all nodes with no incoming edges
    while S is not empty do
        remove a node n from S
        insert n into L
        for each node m with an edge e from n to m do
            remove edge e from the graph
            if m has no other incoming edges then
                insert m into S
    if graph has edges then
        return error (graph has at least one cycle)
    else
        return L (a topologically sorted order)
    ```

The core of the code is maintaining a set of vertices with an in-degree of 0.

You can refer to this graph:

![topo](images/topo-example.svg)

The result of sorting it is: 2 -> 8 -> 0 -> 3 -> 7 -> 1 -> 5 -> 6 -> 9 -> 4 -> 11 -> 10 -> 12

### Time Complexity

Assuming the graph $G = (V, E)$ requires traversing the entire graph to initialize the set $S$ of nodes with an in-degree of $0$, and checks every edge, the complexity is $O(E+V)$. Subsequent operations on the set clearly take $O(E+V)$ time complexity as well.

Thus, the total time complexity is $O(E+V)$.

### Implementation

=== "C++"
    ```cpp
    int n, m;
    vector<int> G[MAXN];
    int in[MAXN];  // Store the in-degree of each node
    
    bool toposort() {
      vector<int> L;
      queue<int> S;
      for (int i = 1; i <= n; i++)
        if (in[i] == 0) S.push(i);
      while (!S.empty()) {
        int u = S.front();
        S.pop();
        L.push_back(u);
        for (auto v : G[u]) {
          if (--in[v] == 0) {
            S.push(v);
          }
        }
      }
      if (L.size() == n) {
        for (auto i : L) cout << i << ' ';
        return true;
      }
      return false;
    }
    ```

=== "Python"
    ```python
    from collections import defaultdict, deque
    
    
    def topo_sort(graph):
        lst = []
        in_degree = defaultdict(int)
        for u in graph:
            for v in graph[u]:
                in_degree[v] += 1
    
        s = deque([u for u in graph if in_degree[u] == 0])
        while s:
            u = s.popleft()
            lst.append(u)
            for v in graph.get(u, []):
                in_degree[v] -= 1
                if in_degree[v] == 0:
                    s.append(v)
    
        return None if any(in_degree.values()) else lst
    ```

## DFS Algorithm

### Implementation

=== "C++"
    ```cpp
    using Graph = vector<vector<int>>;  // Adjacency list
    
    struct TopoSort {
      enum class Status : uint8_t { to_visit, visiting, visited };
    
      const Graph& graph;
      const int n;
      vector<Status> status;
      vector<int> order;
      vector<int>::reverse_iterator it;
    
      TopoSort(const Graph& graph)
          : graph(graph),
            n(graph.size()),
            status(n, Status::to_visit),
            order(n),
            it(order.rbegin()) {}
    
      bool sort() {
        for (int i = 0; i < n; ++i) {
          if (status[i] == Status::to_visit && !dfs(i)) return false;
        }
        return true;
      }
    
      bool dfs(const int u) {
        status[u] = Status::visiting;
        for (const int v : graph[u]) {
          if (status[v] == Status::visiting) return false;
          if (status[v] == Status::to_visit && !dfs(v)) return false;
        }
        status[u] = Status::visited;
        *it++ = u;
        return true;
      }
    };
    ```

=== "Python"
    ```python
    from enum import Enum, auto
    
    
    class Status(Enum):
        to_visit = auto()
        visiting = auto()
        visited = auto()
    
    
    def topo_sort(graph: list[list[int]]) -> list[int] | None:
        n = len(graph)
        status = [Status.to_visit] * n
        order = []
    
        def dfs(u: int) -> bool:
            status[u] = Status.visiting
            for v in graph[u]:
                if status[v] == Status.visiting:
                    return False
                if status[v] == Status.to_visit and not dfs(v):
                    return False
            status[u] = Status.visited
            order.append(u)
            return True
    
        for i in range(n):
            if status[i] == Status.to_visit and not dfs(i):
                return None
    
        return order[::-1]
    ```

Time Complexity: $O(E+V)$, Space Complexity: $O(V)$

### Proof of Correctness

Consider a graph. If a node with an in-degree of $0$ is removed and the new graph can be topologically sorted, then the original graph can also be topologically sorted. Conversely, if the original graph can be topologically sorted, it can still be sorted after removing such a node.

### Applications

Topological sorting can determine whether a graph contains cycles and can also be used to check whether a graph is a single chain. Topological sorting can be used to find critical paths in AOE networks and estimate the shortest project completion time.

### Finding the Lexicographically Smallest/Largest Topological Sort

Replace the queue in Kahn's algorithm with a priority queue implemented using a max-heap/min-heap. The total time complexity in this case is $O(E+V \log{V})$.

## Practice Problems

[CF 1385E](https://codeforces.com/problemset/problem/1385/E): Requires construction via topological sorting.

[Luogu P1347](https://www.luogu.com.cn/problem/P1347): Topological Sort Template.

## References

1.  Discrete Mathematics and Its Applications. ISBN: 9787111555391
2.  [Topological sorting - Wikipedia](https://en.wikipedia.org/wiki/Topological_sorting)
3.  [Data Structures Lecture 9 (Graphs: Topological Sorting, Critical Paths, Shortest Paths) - Zhihu Column](https://zhuanlan.zhihu.com/p/164751109)
