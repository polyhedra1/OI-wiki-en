author: Anguei, sshwy, Xeonacid, Ir1d, MonkeyOliver, hsfzLZH1

Vertex splitting is a graph modeling technique commonly used in [Network Flow](./flow.md) to handle problems involving **vertex weights or vertex capacity constraints**, and it is also frequently used for **layered graphs**.

## Maximum Flow with Vertex Capacity Constraints

If we convert vertices into edges, this problem can be solved directly using standard templates.

A vertex with a capacity constraint is transformed into the following structure: a subgraph consisting of two vertices $u, v$ and a directed edge $\left\langle u, v \right\rangle$. Here, vertex $u$ receives all incoming edges from other vertices in the original graph to this vertex, while vertex $v$ originates all outgoing edges from this vertex to other vertices in the original graph. The capacity of the edge $\left\langle u, v \right\rangle$ is set to the capacity limit of the original vertex. Then, applying a standard template solves the problem. This is the basic idea of vertex splitting.

If the original graph looks like this:

![](./images/node.svg)

The graph after vertex splitting looks like this:

![](./images/node-split.svg)

## Shortest Path in Layered Graphs

Layered graph shortest path problems arise, for example, when you have $k$ free-of-charge passages through a path, and you want to find the minimum total cost. For such problems, we can adopt a DP-like approach. Let $\text{dis}_{i, j}$ denote the shortest path from the starting node to node $i$ after using $j$ free passage privileges. Obviously, the $\text{dis}$ array can be transitioned as follows:

$\text{dis}_{i, j} = \min\{\min\{\text{dis}_{from, j - 1}\}, \min\{\text{dis}_{from,j} + w\}\}$

Here, $from$ represents a predecessor node of $i$, and $w$ represents the weight of the edge currently traversed. When $j - 1 \geq k$, $\text{dis}_{from, j} = \infty$.

In fact, this DP is equivalent to splitting each node into $k+1$ nodes, where each new node represents the original node reached after using a different number of free passage privileges. In other words, each node $u_i$ represents reaching node $u$ after using $i$ free passage privileges.

??? note "[JLOI2011 Flight Routes](https://www.luogu.com.cn/problem/P4568)"
    Problem Description: Given an undirected graph with $n$ vertices and $m$ edges, you can choose up to $k$ roads to pass through with zero cost. Find the minimum cost from $s$ to $t$.
    
    Reference Core Code:
    
    ```cpp
    struct State {    // Priority queue node structure
      int v, w, cnt;  // cnt indicates how many free passes have been used
    
      State() {}
    
      State(int v, int w, int cnt) : v(v), w(w), cnt(cnt) {}
    
      bool operator<(const State &rhs) const { return w > rhs.w; }
    };
    
    void dijkstra() {
      memset(dis, 0x3f, sizeof dis);
      dis[s][0] = 0;
      pq.push(State(s, 0, 0));  // Reaching the start point requires no free passes, distance is zero
      while (!pq.empty()) {
        const State top = pq.top();
        pq.pop();
        int u = top.v, nowCnt = top.cnt;
        if (done[u][nowCnt]) continue;
        done[u][nowCnt] = true;
        for (int i = head[u]; i; i = edge[i].next) {
          int v = edge[i].v, w = edge[i].w;
          if (nowCnt < k && dis[v][nowCnt + 1] > dis[u][nowCnt]) {  // Free pass available
            dis[v][nowCnt + 1] = dis[u][nowCnt];
            pq.push(State(v, dis[v][nowCnt + 1], nowCnt + 1));
          }
          if (dis[v][nowCnt] > dis[u][nowCnt] + w) {  // Free pass not available
            dis[v][nowCnt] = dis[u][nowCnt] + w;
            pq.push(State(v, dis[v][nowCnt], nowCnt));
          }
        }
      }
    }
    
    int main() {
      n = read(), m = read(), k = read();
      // I am used to 1-based indexing, but this problem uses 0 to n - 1, so adjustment is needed
      s = read() + 1, t = read() + 1;
      while (m--) {
        int u = read() + 1, v = read() + 1, w = read();
        add(u, v, w), add(v, u, w);  // This problem has bidirectional edges
      }
      dijkstra();
      int ans = std::numeric_limits<int>::max();  // Initialize ans to the maximum int value
      for (int i = 0; i <= k; ++i)
        ans = std::min(ans, dis[t][i]);  // Take the optimal value over all ways to reach the end
      println(ans);
    }
    ```
