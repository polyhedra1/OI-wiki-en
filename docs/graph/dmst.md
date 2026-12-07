## Definition

A Minimum Spanning Tree in a directed graph is called a **Minimum Spanning Arborescence** (or Directed Minimum Spanning Tree).

A commonly used algorithm is the Chu-Liu/Edmonds' algorithm, which can solve the Minimum Spanning Arborescence problem in $O(nm)$ time.

## Algorithm

1.  For each node, select the incoming edge with the minimum weight.
2.  If there are no cycles, the algorithm terminates; otherwise, contract the cycles and update the distances of other nodes to the cycles.

## Implementation

```cpp
bool solve() {
  ans = 0;
  int u, v, root = 0;
  for (;;) {
    f(i, 0, n) in[i] = 1e100;
    f(i, 0, m) {
      u = e[i].s;
      v = e[i].t;
      if (u != v && e[i].w < in[v]) {
        in[v] = e[i].w;
        pre[v] = u;
      }
    }
    f(i, 0, m) if (i != root && in[i] > 1e50) return 0;
    int tn = 0;
    memset(id, -1, sizeof id);
    memset(vis, -1, sizeof vis);
    in[root] = 0;
    f(i, 0, n) {
      ans += in[i];
      v = i;
      while (vis[v] != i && id[v] == -1 && v != root) {
        vis[v] = i;
        v = pre[v];
      }
      if (v != root && id[v] == -1) {
        for (int u = pre[v]; u != v; u = pre[u]) id[u] = tn;
        id[v] = tn++;
      }
    }
    if (tn == 0) break;
    f(i, 0, n) if (id[i] == -1) id[i] = tn++;
    f(i, 0, m) {
      u = e[i].s;
      v = e[i].t;
      e[i].s = id[u];
      e[i].t = id[v];
      if (e[i].s != e[i].t) e[i].w -= in[v];
    }
    n = tn;
    root = id[root];
  }
  return ans;
}
```

## Tarjan's DMST Algorithm

Tarjan proposed an algorithm that can solve the Minimum Spanning Arborescence problem in $O(m+n\log n)$ time.

The description of the algorithm and the reference code here are based on the lecture notes of Professor Uri Zwick; for more details, please refer to the original paper.

### Algorithm

Tarjan's algorithm consists of two processes: **Contraction** and **Expansion**. We will first introduce the **Contraction** process.

The algorithm requires the input graph to be strongly connected; if it is not, add $O(n)$ edges with infinite weight to make it strongly connected.

We need a heap to store information such as the incoming edge index, incoming edge weight, and the total cost of the node. Since there are heap merging operations in the subsequent process, we use a [Leftist Tree](../ds/leftist-tree.md) and [Disjoint Set Union (DSU)](../ds/dsu.md) for implementation. In each step of the algorithm, we choose an arbitrary node $v$ that is not the root and does not have its incoming edge in the heap. Then, we add the minimum incoming edge of $v$ to the heap. If the newly added edge forms a cycle in the heap, we contract the nodes forming the cycle. We can call these contracted nodes **super-nodes**, and then continue the process. If all vertices are contracted into a single super-node, the contraction process ends. After the contraction is finished, we obtain a contraction tree, and then perform the expansion operation on it.

The edges in the heap always form a path $v_0\leftarrow v_1\leftarrow \dots\leftarrow v_k$. Since the graph is strongly connected, this path must exist, and $v_i$ can be either an original single node or a contracted super-node.

Initially, $v_0=a$, where $a$ is an arbitrary node in the graph. Each time we select a minimum incoming edge $v_k\leftarrow u$, if $u$ is not one of the nodes $v_0, v_1, \dots, v_k$, we extend the node to $v_{k+1}=u$. If $u$ is one of these nodes $v_i$, we have found a cycle $v_i\leftarrow\dots\leftarrow v_k\leftarrow v_i$, and we contract them into a super-node $c$.

Put all nodes or super-nodes into a queue $P$, and initially select an arbitrary node $a$. As long as the queue is not empty, perform the following steps:

1.  Select the minimum incoming edge of $a$, ensuring there are no self-loops, and find the node $b$ at the other end. If node $b$ has not been recorded yet, it means no cycle has been formed; set $a\leftarrow b$ and continue the current operation to search for a cycle.

2.  If $b$ has already been recorded, it means a cycle has appeared. Increment the total number of nodes, re-number all nodes on the cycle, merge the heaps, and update the total weight of the node/super-node. The weight update operation involves collecting all incoming edges of the nodes on the cycle and subtracting the weight of the incoming edges on the cycle.

![dmst1](./images/dmst-1.svg)

Taking the image as an example, the strongly connected graph on the left forms the contraction tree on the right after contraction, where $a$ is the super-node formed by contracting node 1 and node 2, $b$ is the super-node formed by contracting node 3, node 4, and node 5, and $A$ is the super-node formed by contracting the two super-nodes $a$ and $b$.

The expansion process is relatively simple. Starting from the originally required root node $r$, expand each cycle on the path from $r$ to the root of the contraction tree. Then, take the ancestor node $f_r$ of $r$ as the starting point and expand the cycles on the path from it to the root, until all nodes have been traversed.

### Implementation

```cpp
#include <cstdio>
#include <cstring>
#include <queue>
#include <vector>
using namespace std;

using ll = long long;
constexpr int MAXN = 102;
constexpr int INF = 0x3f3f3f3f;

struct UnionFind {
  int fa[MAXN << 1];

  UnionFind() { memset(fa, 0, sizeof(fa)); }

  void clear(int n) { memset(fa + 1, 0, sizeof(int) * n); }

  int find(int x) { return fa[x] ? fa[x] = find(fa[x]) : x; }

  int operator[](int x) { return find(x); }
};

struct Edge {
  int u, v, w, w0;
};

struct Heap {
  Edge *e;
  int rk, constant;
  Heap *lch, *rch;

  Heap(Edge *_e) : e(_e), rk(1), constant(0), lch(NULL), rch(NULL) {}

  void push() {
    if (lch) lch->constant += constant;
    if (rch) rch->constant += constant;
    e->w += constant;
    constant = 0;
  }
};

Heap *merge(Heap *x, Heap *y) {
  if (!x) return y;
  if (!y) return x;
  if (x->e->w + x->constant > y->e->w + y->constant) swap(x, y);
  x->push();
  x->rch = merge(x->rch, y);
  if (!x->lch || x->lch->rk < x->rch->rk) swap(x->lch, x->rch);
  if (x->rch)
    x->rk = x->rch->rk + 1;
  else
    x->rk = 1;
  return x;
}

Edge *extract(Heap *&x) {
  Edge *r = x->e;
  x->push();
  x = merge(x->lch, x->rch);
  return r;
}

vector<Edge> in[MAXN];
int n, m, fa[MAXN << 1], nxt[MAXN << 1];
Edge *ed[MAXN << 1];
Heap *Q[MAXN << 1];
UnionFind id;

void contract() {
  bool mark[MAXN << 1];
  // Record each node and its connected neighbors.
  for (int i = 1; i <= n; i++) {
    queue<Heap *> q;
    for (int j = 0; j < in[i].size(); j++) q.push(new Heap(&in[i][j]));
    while (q.size() > 1) {
      Heap *u = q.front();
      q.pop();
      Heap *v = q.front();
      q.pop();
      q.push(merge(u, v));
    }
    Q[i] = q.front();
  }
  mark[1] = true;
  for (int a = 1, b = 1, p; Q[a]; b = a, mark[b] = true) {
    // Find the minimum incoming edge and its endpoint to ensure no cycles.
    do {
      ed[a] = extract(Q[a]);
      a = id[ed[a]->u];
    } while (a == b && Q[a]);
    if (a == b) break;
    if (!mark[a]) continue;
    // Contract detected cycles, renumber nodes within cycles, and update total weight.
    for (a = b, n++; a != n; a = p) {
      id.fa[a] = fa[a] = n;
      if (Q[a]) Q[a]->constant -= ed[a]->w;
      Q[n] = merge(Q[n], Q[a]);
      p = id[ed[a]->u];
      nxt[p == n ? b : p] = a;
    }
  }
}

ll expand(int x, int r);

ll expand_iter(int x) {
  ll r = 0;
  for (int u = nxt[x]; u != x; u = nxt[u]) {
    if (ed[u]->w0 >= INF)
      return INF;
    else
      r += expand(ed[u]->v, u) + ed[u]->w0;
  }
  return r;
}

ll expand(int x, int t) {
  ll r = 0;
  for (; x != t; x = fa[x]) {
    r += expand_iter(x);
    if (r >= INF) return INF;
  }
  return r;
}

void link(int u, int v, int w) { in[v].push_back({u, v, w, w}); }

int main() {
  int rt;
  scanf("%d %d %d", &n, &m, &rt);
  for (int i = 0; i < m; i++) {
    int u, v, w;
    scanf("%d %d %d", &u, &v, &w);
    link(u, v, w);
  }
  // Ensure strong connectivity.
  for (int i = 1; i <= n; i++) link(i > 1 ? i - 1 : n, i, INF);
  contract();
  ll ans = expand(rt, n);
  if (ans >= INF)
    puts("-1");
  else
    printf("%lld\n", ans);
  return 0;
}
```

## References

Uri Zwick. (2013), [Directed Minimum Spanning Trees](http://www.cs.tau.ac.il/~zwick/grad-algo-13/directed-mst.pdf), Lecture notes on "Analysis of Algorithms"

<https://riteme.site/blog/2018-6-18/mdst.html#_3>
