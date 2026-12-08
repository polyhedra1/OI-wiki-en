Before reading this article, please read [Maximum Flow](./max-flow.md) first and make sure you are proficient in maximum flow algorithms.

## Overview

Network flow with demands (circulation with demands) essentially assigns a flow upper bound $c(u,v)$ and a flow lower bound $b(u,v)$ to each edge in the flow network. In other words, a feasible flow must satisfy $b(u,v) \leq f(u,v) \leq c(u,v)$. At the same time, flow conservation must hold for all vertices except the source and the sink.

Depending on the problem requirements, we can use network flow with demands to solve different problems.

## Circulation with Demands (No Sources and Sinks)

Given a flow network $G$ with no sources and sinks, determine whether there exists a way to assign a flow to each edge such that the flow on every edge satisfies the upper and lower bounds, and flow conservation holds at every vertex.

We can assume that each edge initially carries $b(u,v)$ flow, which we call the initial flow. At the same time, we add an edge from $u$ to $v$ with capacity $c(u,v) - b(u,v)$ in the new graph. Now, consider making adjustments on this new graph.

Since maximum flow requires the initial flow conservation condition to be satisfied (maximum flow can be viewed as maximum flow with demands where lower bounds are $0$), the constructed initial flow is very likely to violate initial flow conservation. Let $M$ be the initial incoming flow minus the initial outgoing flow for a vertex.

If $M = 0$, the flow is conserved at this vertex, and no auxiliary edges are needed.

If $M > 0$, the incoming flow is too large. We need to create an auxiliary source $S'$ and add an auxiliary edge from $S'$ to this vertex with capacity $M$.

If $M < 0$, the outgoing flow is too large. We need to create an auxiliary sink $T'$ and add an auxiliary edge from this vertex to $T'$ with capacity $-M$.

If the auxiliary edges are saturated, it means the flow conservation condition for this vertex can be satisfied; otherwise, it cannot. (Because the original graph will only satisfy the flow conservation conditions after adding the auxiliary flows.)

After constructing the graph, run a maximum flow from $S'$ to $T'$. If all edges leaving $S'$ are saturated, then a feasible circulation exists; otherwise, no such circulation exists.

### Example Problem

???+ note "[Luogu P14578 [Template] Circulation with Demands (No Sources and Sinks)](https://www.luogu.com.cn/problem/P14578)"
    Given a directed graph $G$ with $n$ vertices and $m$ directed edges, each edge has a flow lower bound $l_i$ and a flow upper bound $r_i$.
    
    Construct a solution such that the flow $w_i$ of each edge satisfies the flow constraints $l_i \leq w_i \leq r_i$, and flow is conserved at every vertex (i.e., the incoming flow equals the outgoing flow for every vertex), or report that no solution exists.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <queue>
        using namespace std;
        constexpr int MAXN = 3e4 + 10;
        constexpr int INF = 1e9 + 10;
        int n, m, s = 0, t;
        int ecnt = 1, head[MAXN], dep[MAXN], now[MAXN], l[MAXN], d[MAXN], id[MAXN];
        
        struct edge {
          int to, nxt, w;
        } e[MAXN];
        
        void add_edge(int u, int v, int w) {
          e[++ecnt] = {v, head[u], w};
          head[u] = ecnt;
        }
        
        void init() {
          for (int i = 0; i <= n + 1; i++) dep[i] = 0;
          for (int i = 0; i <= n + 1; i++) now[i] = head[i];
        }
        
        int bfs() {
          init();
          queue<int> q;
          q.push(s);
          dep[s] = 1;
          while (!q.empty()) {
            int x = q.front();
            q.pop();
            for (int i = head[x]; i; i = e[i].nxt) {
              int v = e[i].to;
              if (dep[v] || !e[i].w) continue;
              dep[v] = dep[x] + 1;
              q.push(v);
            }
          }
          return dep[t];
        }
        
        int dfs(int x, int flow) {
          if (x == t) return flow;
          int ret = 0;
          for (int i = now[x]; i; i = e[i].nxt) {
            now[x] = i;
            int v = e[i].to;
            if (dep[v] != dep[x] + 1 || !e[i].w) continue;
            int w = dfs(v, min(flow - ret, e[i].w));
            e[i].w -= w;
            e[i ^ 1].w += w;
            ret += w;
            if (ret == flow) return ret;
          }
          return ret;
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr);
          cin >> n >> m;
          s = 0, t = n + 1;
          for (int i = 1; i <= m; i++) {
            int u, v, r;
            cin >> u >> v >> l[i] >> r;
            add_edge(u, v, r - l[i]);
            add_edge(v, u, 0);
            id[i] = ecnt;
            d[v] += l[i];
            d[u] -= l[i];
          }
          long long sum = 0;
          for (int i = 1; i <= n; i++) {
            if (d[i] > 0) {
              add_edge(s, i, d[i]);
              add_edge(i, s, 0);
              sum += d[i];
            } else if (d[i] < 0) {
              add_edge(i, t, -d[i]);
              add_edge(t, i, 0);
            }
          }
          long long ans = 0;
          while (bfs()) ans += dfs(s, INF);
          if (ans < sum) {
            cout << "No\n";
            return 0;
          }
          cout << "Yes\n";
          for (int i = 1; i <= m; i++) cout << e[id[i]].w + l[i] << "\n";
          return 0;
        }
        ```

## Feasible Flow with Demands (With Source and Sink)

Given a flow network $G$ with a source and a sink, determine whether there exists a way to assign a flow to each edge such that the flow on every edge satisfies the upper and lower bounds, and flow conservation holds at every vertex except the source and the sink.

Let the source be $S$ and the sink be $T$.

We can add an edge from $T$ to $S$ with an upper bound of $\infty$ and a lower bound of $0$, thereby reducing the problem to a circulation with demands problem with no sources and sinks.

If a solution exists, the feasible flow from $S$ to $T$ equals the flow of the auxiliary edge from $T$ to $S$.

## Maximum Flow with Demands (With Source and Sink)

Given a flow network $G$ with a source and a sink, determine whether there exists a way to assign a flow to each edge such that the flow on every edge satisfies the upper and lower bounds, and flow conservation holds at every vertex except the source and the sink. If it exists, find the maximum flow that satisfies these constraints.

We first find any feasible flow in the network. If no solution is found, we can terminate immediately.

Otherwise, remove all auxiliary edges and adjust on the residual network.

We run a maximum flow from $S$ to $T$ again on the residual network. The sum of the feasible flow and this maximum flow gives the answer.

??? warning "A Very Common Pitfall"
    The maximum flow from $S$ to $T$ must be run directly on the residual network obtained after solving the feasible flow with demands problem.
    
    Never run it on the original flow network.

## Minimum Flow with Demands (With Source and Sink)

Given a flow network $G$ with a source and a sink, determine whether there exists a way to assign a flow to each edge such that the flow on every edge satisfies the upper and lower bounds, and flow conservation holds at every vertex except the source and the sink. If it exists, find the minimum flow that satisfies these constraints.

Similarly, we consider pushing back (retracting) unnecessary flow in the residual network.

We first find any feasible flow in the network. If no solution is found, we can terminate immediately.

Otherwise, consider the residual network after removing all auxiliary edges.

We run a maximum flow from $T$ to $S$ on this residual network. The feasible flow minus this maximum flow gives the answer.

??? note "[AHOI 2014 Branching Storylines](https://loj.ac/problem/2226)"
    For each storyline edge from $x$ to $y$ with cost $v$, set its upper bound to $\infty$ and lower bound to $1$.
    
    For each vertex, add an edge to $T$ with weight $c$, upper bound $\infty$, and lower bound $1$.
    
    The source $S$ is node $1$.
    
    Run a minimum-cost feasible flow with demands with source and sink.
    
    Since the solution for minimum-cost feasible flow is similar to minimum feasible flow, it is not elaborated further here.
