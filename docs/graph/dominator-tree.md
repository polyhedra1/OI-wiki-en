## Introduction

In 1959, the concept of "domination" was proposed by Reese T. Prosser in [a paper on network flow](http://portal.acm.org/ft_gateway.cfm?id=1460314&type=pdf&coll=GUIDE&dl=GUIDE&CFID=79528182&CFTOKEN=33765747), though no specific algorithm for solving it was provided. It was not until 1969 that Edward S. Lowry and C. W. Medlock first proposed [an efficient algorithm](http://portal.acm.org/ft_gateway.cfm?id=362838&type=pdf&coll=GUIDE&dl=GUIDE&CFID=79528182&CFTOKEN=33765747). The currently most widely used Lengauer–Tarjan algorithm was proposed by Lengauer and Tarjan in 1979 in [a paper](https://www.cs.princeton.edu/courses/archive/fall03/cs528/handouts/a%20fast%20algorithm%20for%20finding.pdf).

In the competitive programming community, the concept of a dominator tree was first introduced in [ZJOI2012 Disaster](https://www.luogu.com.cn/problem/P2597), where it was also referred to as an "extinction tree." Chen Sunli also introduced this algorithm in his 2020 National Training Team paper.

Currently, dominator trees are not very popular in competitive programming, and related problems are rare. However, they are widely used in industry, especially in the field of compilers.

This article will introduce the concept of dominator trees and several methods for solving them.

## Domination Relationship

Given an arbitrary directed graph with a designated entry node $s$, for a node $u$, if every path from $s$ to $u$ passes through a node $v$, we say that $v$ **dominates** $u$, also called $v$ is a **dominator** of $u$, denoted as $v\ dom\ u$.

For nodes unreachable from $s$, discussing their domination relationship is meaningless. Therefore, unless otherwise specified, this article assumes $s$ can reach all nodes in the graph.

![](images/dominator-tree-1.svg)

For example, in this directed graph, $2$ is dominated by $1$, $3$ is dominated by $1$ and $2$, $4$ is dominated by $1, 2,$ and $3$, $5$ is dominated by $1$ and $2$, etc.

### Lemmas

In the following lemmas, we assume $u, v, w \neq s$.

**Lemma 1:** $s$ is a dominator of all nodes; every node is a dominator of itself.

**Proof:** Obviously, any path from $s$ to $u$ must pass through both $s$ and $u$.

**Lemma 2:** The domination relationship derived by considering only simple paths is the same as that derived by considering all paths.

**Proof:** For non-simple paths, let $S$ be the set of nodes visited between two occurrences of the same node. If we remove the nodes in $S$, we can map each non-simple path to a simple path.

In $S$, nodes that are in the non-simple path but not in the simple path cannot be dominators, because there is at least one simple path from $s$ to $u$ that does not include these nodes. Meanwhile, nodes present in both the simple and non-simple paths only need to be discussed in the context of the simple path.

In summary, removing non-simple paths has no effect on the domination relationship.

**Lemma 3:** If $u\ dom\ v$ and $v\ dom\ w$, then $u\ dom\ w$.

**Proof:** Any path through $w$ must pass through $v$, and any path through $v$ must pass through $u$. Therefore, any path through $w$ must pass through $u$, i.e., $u\ dom\ w$.

**Lemma 4:** If $u\ dom\ v$ and $v\ dom\ u$, then $u=v$.

**Proof:** Suppose $u \neq v$. Then any path reaching $v$ must have already reached $u$, and any path reaching $u$ must have already reached $v$, which is a contradiction.

**Lemma 5:** If $u \neq v \neq w$, $u\ dom\ w$, and $v\ dom\ w$, then either $u\ dom\ v$ or $v\ dom\ u$.

**Proof:** Consider a path $s \rightarrow \dots \rightarrow u \rightarrow \dots \rightarrow v \rightarrow \dots \rightarrow w$. If there is no domination relationship between $u$ and $v$, there must exist a path from $s$ to $v$ that does not pass through $u$. This implies the existence of a path $s \rightarrow \dots \rightarrow v \rightarrow \dots \rightarrow w$ that does not pass through $u$, which contradicts $u\ dom\ w$.

### Solving Domination Relationships

#### Node Deletion Method

A conclusion equivalent to the definition: If removing a node from the graph makes some nodes unreachable, then the removed node dominates those unreachable nodes.

Therefore, we can simply try removing each node and performing a DFS. The time complexity is $O(n^3)$. The core code is provided below.

```cpp
// Assume n nodes in the graph, start node s = 1
std::bitset<N> vis;
std::vector<int> edge[N];
std::vector<int> dom[N];

void dfs(int u, int del) {
  vis[u] = true;
  for (int v : edge[u]) {
    if (v == del or vis[v]) {
      continue;
    }
    dfs(v, del);
  }
}

void getdom() {
  for (int i = 2; i <= n; ++i) {
    vis.reset();
    dfs(1, i);
    for (int j = 1; j <= n; ++j) {
      if (!vis[j]) {
        dom[j].push_back(i);
      }
    }
  }
}
```

#### Data-Flow Iterative Method

The data-flow iterative method is also a less common topic in competitive programming, so we provide a brief introduction here.

Data-flow analysis is a concept in compiler theory used to analyze how data flows along execution paths in a program. The data-flow iterative method involves setting up equations on the nodes of a program's flow graph and iteratively solving them to obtain data-flow values for certain points. Here, we treat the directed graph as a program flow graph.

In this problem, the equation is:

$$
dom(u)=\{u\} \cup \left(\bigcap_{v\in pre(u)}{dom(v)}\right)
$$

where $pre(u)$ is defined as the set of predecessor nodes of $u$. This equation can be derived from Lemma 3.

In plain language, the set of dominators of a node is the intersection of the dominator sets of all its predecessors, plus the node itself. We iterate the dominator set for each node based on this equation until the answers no longer change.

To improve efficiency, we want all predecessors of the current node to have completed their iteration in each round. Therefore, we use the reverse post-order traversal obtained from a depth-first search to perform the iterations.

The reference implementation of the core code is provided below. This requires pre-processing the set of predecessors for each node and the reverse post-order of the graph, which is not the main focus of this article and is therefore not provided here.

```cpp
std::vector<int> pre[N];  // Predecessor of each node
std::vector<int> ord;     // Reverse post-order of the graph
std::bitset<N> dom[N];
std::vector<int> Dom[N];

void getdom() {
  dom[1][1] = true;
  flag = true;
  while (flag) {
    flag = false;
    for (int u : ord) {
      std::bitset<N> tmp;
      tmp[u] = true;
      for (int v : pre[u]) {
        tmp &= dom[v];
      }
      if (tmp != dom[u]) {
        dom[u] = tmp;
        flag = true;
      }
    }
  }
  for (int i = 2; i <= n; ++i) {
    for (int j = 1; j <= n; ++j) {
      if (dom[i][j]) {
        Dom[i].push_back(j);
      }
    }
  }
}
```

It is easy to see that the complexity of the above algorithm is $O(n^2)$.

## Dominator Tree

In the previous section, we found that except for $s$, a node has at least two dominators: $s$ and itself.

Among the dominators of any node $u$, the node $v$ that is closest to $u$ (excluding $u$ itself) is called the **immediate dominator** of $u$, denoted as $idom(u) = v$. Obviously, except for $s$ which has no immediate dominator, every node has a unique immediate dominator.

If we consider adding an edge from $idom(u)$ to $u$ for every node $u$ except $s$, we form a directed graph with $n$ nodes and $n-1$ edges. According to Lemma 3 and Lemma 4, the domination relationship between different nodes does not form cycles, so these edges do not form cycles, and the resulting graph is a tree. We call this tree the **dominator tree** of the original graph.

## Solving the Dominator Tree

### Solving via `dom`

Consider the set of dominators $\{s_1, s_2, \dots, s_k\}$ for a node $u$. There must exist a path $s \rightarrow \dots \rightarrow s_1 \rightarrow \dots \rightarrow s_2 \rightarrow \dots \rightarrow \dots \rightarrow s_k \rightarrow \dots \rightarrow u$. Obviously, the immediate dominator of $u$ is $s_k$. Therefore, the definition of the immediate dominator is equivalent to:

For the set of dominators $S$ of a node $u$, if $v \in S$ satisfies $\forall w \in S \setminus \{u, v\}, w\ dom\ v$, then $idom(u) = v$.

Therefore, after obtaining the set of dominators for each node using the algorithm described above, we can easily obtain the immediate dominator for each node based on the definition above, thereby constructing the dominator tree. The reference code is provided below.

```cpp
std::bitset<N> dom[N];
std::vector<int> Dom[N];
int idom[N];

void getidom() {
  for (int u = 2; u <= n; ++u) {
    for (int v : Dom[u]) {
      std::bitset<N> tmp = (dom[v] & dom[u]) ^ dom[u];
      if (tmp.count() == 1 and tmp[u]) {
        idom[u] = v;
        break;
      }
    }
  }
  for (int u = 2; u <= n; ++u) {
    e[idom[u]].push_back(u);
  }
}
```

### Special Case: Trees

Obviously, the dominator tree of a tree-structured graph is the tree itself.

### Special Case: DAGs

DAGs have a property: when solved in topological order, the solution obtained earlier will not be affected by subsequent solutions. Using this, we can quickly find the dominator tree of a DAG.

???+ warning "Reminder"
    It is worth noting that the DAG here can only have one starting node. If there are multiple starting nodes, nodes dominated by the starting nodes may have multiple parents in the dominator tree, making it impossible to express the domination relationship simply using a dominator tree.

**Lemma 6:** In a directed graph, $v\ dom\ u$ if and only if $\forall w \in pre(u), v\ dom\ w$.

**Proof:** First, we prove sufficiency. Consider any path from $s$ to $u$; it must pass through a node $w \in pre(u)$. Since $v$ dominates this node, any path from $s$ to $u$ must pass through $v$. Thus, $v\ dom\ u$.

Next, we prove necessity. If $\exists w \in pre(u)$ such that $v$ does not dominate $w$, there must exist a path $s \rightarrow \dots \rightarrow w \rightarrow \dots \rightarrow u$ that does not pass through $v$. Therefore, $v$ does not dominate $u$.

We find that the dominators of $u$ must be the common ancestors of all its predecessors in the dominator tree. Thus, the immediate dominator of $u$ is the LCA of all its predecessors in the dominator tree. Considering that binary lifting can be used to solve LCA and support adding a node at a time, the above algorithm is clearly feasible.

The reference implementation is provided below:

```cpp
std::stack<int> sta;
std::vector<int> e[N], g[N], tree[N];  // g is the reversed graph, tree is the dominator tree
int n, s, in[N], tpn[N], dep[N], idom[N];  // n is total nodes, s is start node, in is in-degree
int fth[N][17];

void topo(int s) {
  sta.push(s);
  while (!sta.empty()) {
    int u = sta.top();
    sta.pop();
    tpn[++tot] = u;
    for (int v : e[u]) {
      --in[v];
      if (!in[v]) {
        sta.push(v);
      }
    }
  }
}

int lca(int u, int v) {
  if (dep[u] < dep[v]) {
    std::swap(u, v);
  }
  for (int i = 15; i >= 0; --i) {
    if (dep[fth[u][i]] >= dep[v]) {
      u = fth[u][i];
    }
  }
  if (u == v) {
    return u;
  }
  for (int i = 15; i >= 0; --i) {
    if (fth[u][i] != fth[v][i]) {
      u = fth[u][i];
      v = fth[v][i];
    }
  }
  return fth[u][0];
}

void build() {
  topo(s);
  for (int i = 1; i <= n; ++i)
    for (int j = 0; j <= 15; ++j) fth[i][j] = s;
  for (int i = 1; i <= n; ++i) {
    int u = tpn[i];
    if (g[u].size()) {
      int v = g[u][0];
      for (int j = 1, q = g[u].size(); j < q; ++j) {
        v = lca(v, g[u][j]);
      }
      tree[v].push_back(u);
      fth[u][0] = v;
      dep[u] = dep[v] + 1;
      for (int i = 1; i <= 15; ++i) {
        fth[u][i] = fth[fth[u][i - 1]][i - 1];
      }
    }
  }
}

```

### Lengauer–Tarjan Algorithm

The Lengauer–Tarjan algorithm is one of the most well-known algorithms for finding the dominator tree. It can compute the dominator tree of a directed graph in $O(m\alpha(m, n))$ time complexity. This algorithm introduces the concept of **semidominators** and uses them to assist in finding immediate dominators.

#### Conventions

First, we perform a DFS on the directed graph starting from $s$. The nodes and edges visited form a tree $T$. We call the edges traversed tree edges and the others non-tree edges. Let $dfn(u)$ denote the order in which node $u$ was visited; define $u < v$ if and only if $dfn(u) < dfn(v)$.

#### Semidominators

The semidominator of a node $u$, denoted as $sdom(u)$, is the node $v$ with the smallest $dfn$ such that there exists a path $v = v_0 \rightarrow v_1 \rightarrow \dots \rightarrow v_k = u$ where for all $1 \le i \le k - 1$, $v_i > u$. Formally:

$sdom(u) = \min(v|\exists v=v_0 \rightarrow v_1 \rightarrow\dots \rightarrow v_k = u, \forall 1\le i\le k - 1, v_i > u)$

We find that semidominators have some useful properties:

**Lemma 7:** For any node $u$, $sdom(u) < u$.

**Proof:** According to the definition, it is easy to see that the parent $fa(u)$ of $u$ in $T$ also satisfies the condition to be a semidominator, and $fa(u) < u$. Therefore, no node greater than $u$ can be its semidominator.

**Lemma 8:** For any node $u$, $idom(u)$ is an ancestor of $u$ in $T$.

**Proof:** The path from $s$ to $u$ in $T$ corresponds to a path in the original graph, so $idom(u)$ must lie on this path.

**Lemma 9:** For any node $u$, $sdom(u)$ is an ancestor of $u$ in $T$.

**Proof:** Suppose $sdom(u)$ is not an ancestor of $u$. Then $sdom(u)$ cannot have an edge to any node with a DFS order greater than or equal to $u$ (otherwise, this node would be in the subtree of $sdom(u)$ rather than another subtree), which is a contradiction.

**Lemma 10:** For any node $u$, $idom(u)$ is an ancestor of $sdom(u)$.

**Proof:** Consider the path from $s$ to $sdom(u)$ and then the path from the definition to $u$. By definition, nodes on the path from $sdom(u)$ to $u$ do not dominate $u$, so $idom(u)$ must be an ancestor of $sdom(u)$.

**Lemma 11:** For any nodes $u \neq v$ where $v$ is an ancestor of $u$, either $v$ is an ancestor of $idom(u)$, or $idom(u)$ is an ancestor of $idom(v)$.

**Proof:** For any node $w$ between $v$ and $idom(v)$, by the definition of immediate dominators, there must exist a path from $s$ to $idom(v)$ and then to $v$ that does not pass through $w$. Therefore, these nodes $w$ cannot be $idom(u)$, so $idom(u)$ must be either a descendant of $v$ or an ancestor of $idom(v)$.

Based on the above lemmas, we can obtain the following theorem:

**Theorem 1:** The semidominator of a node $u$ is the minimum of its predecessors and the semidominators of all ancestors of its predecessors in $T$ that are greater than $u$. Formally: $sdom(u)=\min(\{v|\exists v \rightarrow u, v < u \} \cup \{sdom(w) | w > u\ and\ \exists w \rightarrow \dots \rightarrow v \rightarrow u \})$.

**Proof:** Let $x$ be the right side of the equation above.

First, we prove $sdom(u) \le x$. According to Lemma 7, this is equivalent to proving that both parts satisfy the condition to be a semidominator. The case where $x$ is a predecessor of $u$ is obvious. For the second part, we concatenate the path $x=v_0\rightarrow\dots\rightarrow v_j=w$ from the definition of the semidominator with a path in $T$ satisfying $\forall i\in[j, k-1], v_i\ge w > u$, and the edge $v \rightarrow u$, constructing a path that satisfies the semidominator definition.

Next, we prove $sdom(u) \ge x$. Consider the path $sdom(u)=v_0\rightarrow v_1 \rightarrow\dots\rightarrow v_k=u$ from the definition. It is easy to see that $k=1$ and $k > 1$ correspond to the two selection methods in the definition. If $k=1$, there exists a directed edge $sdom(u) \rightarrow u$, which proves the claim by Lemma 7. If $k > 1$, let $j$ be the smallest index such that $j \ge 1$ and $v_j$ is an ancestor of $v_{k-1}$ in $T$. Such a $j$ must exist.

We prove that $v_0 \rightarrow \dots \rightarrow v_j$ is a path satisfying the condition to be a semidominator of $v_j$, i.e., $\forall i \in [1, j), v_i > v_j$. If not, let $i$ be the index that minimizes $v_i$ among those where $v_i < v_j$. Then all nodes on the path $v_i \rightarrow \dots \rightarrow v_j$ are not less than $v_i$. By the properties of the DFS tree, $v_i$ must be an ancestor of $v_j$, and thus an ancestor of $v_{k-1}$, which contradicts the minimality of $j$. Thus $sdom(v_j) \le sdom(u)$. Since $x \le sdom(v_j)$, we have $sdom(u) \ge x$. Combined with $sdom(u) \le x$, we have $x = sdom(u)$.

According to Theorem 1, we can compute the semidominator for each node. The bottleneck in calculating semidominators is the second case; we can optimize this using a weighted DSU, updating the minimum value during path compression.

```cpp
void dfs(int u) {
  dfn[u] = ++dfc;
  pos[dfc] = u;
  for (int i = h[0][u]; i; i = e[i].x) {
    int v = e[i].v;
    if (!dfn[v]) {
      dfs(v);
      fth[v] = u;
    }
  }
}

int find(int x) {
  if (fa[x] == x) {
    return x;
  }
  int tmp = fa[x];
  fa[x] = find(fa[x]);
  if (dfn[sdm[mn[tmp]]] < dfn[sdm[mn[x]]]) {
    mn[x] = mn[tmp];
  }
  return fa[x];
}

void getsdom() {
  dfs(1);
  for (int i = 1; i <= n; ++i) {
    mn[i] = fa[i] = sdm[i] = i;
  }
  for (int i = dfc; i >= 2; --i) {
    int u = pos[i], res = INF;
    for (int j = h[1][u]; j; j = e[j].x) {
      int v = e[j].v;
      if (!dfn[v]) {
        continue;
      }
      find(v);
      if (dfn[v] < dfn[u]) {
        res = std::min(res, dfn[v]);
      } else {
        res = std::min(res, dfn[sdm[mn[v]]]);
      }
    }
    sdm[u] = pos[res];
    fa[u] = fth[u];
  }
}

```

#### Solving for Immediate Dominators

##### Converting to a DAG

But I still don't know what semidominators are for!

We consider adding directed edges $sdom(u) \rightarrow u$ for every $u$ in $T$. According to Lemma 9, the resulting graph $G$ must be a DAG. According to Lemma 10, adding these edges does not change the dominance relationship. Thus, we have converted the original graph into a DAG and can solve it using the algorithm mentioned above.

##### Solving via Semidominators

Building a bunch of graphs is not very elegant!

**Theorem 2:** For any node $u$, if every node $v$ on the path from $sdom(u)$ to $u$ in $T$ (excluding $sdom(u)$) satisfies $sdom(v) \ge sdom(u)$, then $idom(u) = sdom(u)$.

**Proof:** By Lemma 10, we know $idom(u)$ is $sdom(u)$ or one of its ancestors, so we only need to prove $sdom(u) \ dom \ u$.

Consider any path $P$ from $s$ to $u$. We need to prove $sdom(u)$ must be in $P$. Let $v$ be the last node in $P$ such that $v < sdom(u)$. If $v$ does not exist, then $sdom(u) = idom(u) = s$. Otherwise, let $w$ be the first node in $P$ after $v$ that lies on the path from $sdom(u)$ to $u$ in the DFS tree.

We prove $sdom(w) \le v < sdom(u)$. Consider the path $v = v_0 \rightarrow \dots \rightarrow v_k = w$ in $P$. If the claim is false, there exists $i \in [1, k-1]$ such that $v_i < w$. Then there must exist some $j \in [i, k-1]$ such that $v_j$ is an ancestor of $w$. From the choice of $v$, we know $sdom(u) \le v_j$, so $v_j$ is also on the path from $sdom(u)$ to $u$ in the DFS tree, which contradicts the definition of $w$. Thus $sdom(w) \le v < sdom(u)$. Combined with the theorem's condition, we have $w = sdom(u)$, meaning path $P$ contains $sdom(u)$.

**Theorem 3:** For any node $u$, let $v$ be the node with the minimum semidominator on the path from $sdom(u)$ to $u$ in $T$ (excluding $sdom(u)$). Then $sdom(v) \le sdom(u)$ and $idom(v) = idom(u)$.

**Proof:** Since $u$ itself satisfies the condition for $v$, $sdom(v) \le sdom(u)$.

Since $idom(u)$ is an ancestor of $v$ in $T$, by Lemma 11, $idom(u)$ is also an ancestor of $idom(v)$. We only need to prove $idom(v)$ dominates $u$.

Consider any path $P$ from $s$ to $u$. We need to prove $idom(v)$ is in $P$. Let $x$ be the last node in $P$ such that $x < idom(v)$. If $x$ does not exist, $idom(v) = s$. Otherwise, let $y$ be the first node in $P$ after $x$ that lies on the path from $idom(v)$ to $u$ in the DFS tree.

Similar to the proof of Theorem 2, we get $sdom(y) \le x$. By Lemma 10, $sdom(y) \le x < idom(v) \le sdom(v)$. By the definition of $v$, $y$ cannot be a descendant of $sdom(u)$. On the other hand, $y$ cannot be both a descendant of $idom(v)$ and an ancestor of $v$, otherwise the path from $s$ to $sdom(y)$, then along $P$ to $y$, and finally along the DFS tree to $v$ would not pass through $idom(v)$, contradicting the definition of dominators. Thus $y = idom(v)$, meaning $P$ contains $idom(v)$.

Based on these two theorems, we can obtain the relationship between $sdom(u)$ and $idom(u)$.

Let $v$ be the node with the minimum $sdom(v)$ on the path from $sdom(u)$ to $u$ in $T$ (excluding $sdom(u)$). Then:

$$
idom(u) =
\left\{ 
\begin{aligned} 
& sdom(u), &\text{if}\ sdom(u) = sdom(v)
\\
&idom(v), &\text{otherwise}
\end{aligned}
\right.
$$

We only need to make slight modifications to the code for calculating semidominators.

```cpp
struct E {
  int v, x;
} e[MAX * 4];

int h[3][MAX * 2];

int dfc, tot, n, m, u, v;
int fa[MAX], fth[MAX], pos[MAX], mn[MAX], idm[MAX], sdm[MAX], dfn[MAX],
    ans[MAX];

void add(int x, int u, int v) {
  e[++tot] = {v, h[x][u]};
  h[x][u] = tot;
}

void dfs(int u) {
  dfn[u] = ++dfc;
  pos[dfc] = u;
  for (int i = h[0][u]; i; i = e[i].x) {
    int v = e[i].v;
    if (!dfn[v]) {
      dfs(v);
      fth[v] = u;
    }
  }
}

int find(int x) {
  if (fa[x] == x) {
    return x;
  }
  int tmp = fa[x];
  fa[x] = find(fa[x]);
  if (dfn[sdm[mn[tmp]]] < dfn[sdm[mn[x]]]) {
    mn[x] = mn[tmp];
  }
  return fa[x];
}

void tar(int st) {
  dfs(st);
  for (int i = 1; i <= n; ++i) {
    fa[i] = sdm[i] = mn[i] = i;
  }
  for (int i = dfc; i >= 2; --i) {
    int u = pos[i], res = INF;
    for (int j = h[1][u]; j; j = e[j].x) {
      int v = e[j].v;
      if (!dfn[v]) {
        continue;
      }
      find(v);
      if (dfn[v] < dfn[u]) {
        res = std::min(res, dfn[v]);
      } else {
        res = std::min(res, dfn[sdm[mn[v]]]);
      }
    }
    sdm[u] = pos[res];
    fa[u] = fth[u];
    add(2, sdm[u], u);
    u = fth[u];
    for (int j = h[2][u]; j; j = e[j].x) {
      int v = e[j].v;
      find(v);
      if (sdm[mn[v]] == u) {
        idm[v] = u;
      } else {
        idm[v] = mn[v];
      }
    }
    h[2][u] = 0;
  }
  for (int i = 2; i <= dfc; ++i) {
    int u = pos[i];
    if (idm[u] != sdm[u]) {
      idm[u] = idm[idm[u]];
    }
  }
}

```

## Example Problems

### [Luogu P5180 [Template] Dominator Tree](https://www.luogu.com.cn/problem/P5180)

You can either solve for the dominance relationships directly and record how many nodes each node dominates during the process, or construct the dominator tree and calculate the size of each node's subtree.

The code for the latter approach is provided below.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    using std::cin;
    using std::cout;
    constexpr int MAX = 3e5 + 5;
    constexpr int INF = 0x5ffffff;

    struct E {
      int v, x;
    } e[MAX * 4];

    int n, m, u, v, tot, dfc;
    int ans[MAX], dfn[MAX], pos[MAX], sdm[MAX], idm[MAX], fa[MAX], mn[MAX],
        fth[MAX];
    int h[3][MAX * 2];

    void add(int x, int u, int v) {
      e[++tot] = {v, h[x][u]};
      h[x][u] = tot;
    }

    void dfs(int u) {
      dfn[u] = ++dfc;
      pos[dfc] = u;
      for (int i = h[0][u]; i; i = e[i].x) {
        int v = e[i].v;
        if (!dfn[v]) {
          dfs(v);
          fth[v] = u;
        }
      }
    }

    int find(int x) {
      if (fa[x] == x) {
        return x;
      }
      int tmp = fa[x];
      fa[x] = find(fa[x]);
      if (dfn[sdm[mn[tmp]]] < dfn[sdm[mn[x]]]) {
        mn[x] = mn[tmp];
      }
      return fa[x];
    }

    void tar(int st) {
      dfs(st);
      for (int i = 1; i <= n; ++i) {
        mn[i] = fa[i] = sdm[i] = i;
      }
      for (int i = dfc; i >= 2; --i) {
        int u = pos[i], res = INF;
        for (int j = h[1][u]; j; j = e[j].x) {
          int v = e[j].v;
          if (!dfn[v]) {
            continue;
          }
          find(v);
          if (dfn[v] < dfn[u]) {
            res = std::min(res, dfn[v]);
          } else {
            res = std::min(res, dfn[sdm[mn[v]]]);
          }
        }
        sdm[u] = pos[res];
        fa[u] = fth[u];
        add(2, sdm[u], u);
        u = fth[u];
        for (int j = h[2][u]; j; j = e[j].x) {
          int v = e[j].v;
          find(v);
          if (u == sdm[mn[v]]) {
            idm[v] = u;
          } else {
            idm[v] = mn[v];
          }
        }
        h[2][u] = 0;
      }
      for (int i = 2; i <= dfc; ++i) {
        int u = pos[i];
        if (idm[u] != sdm[u]) {
          idm[u] = idm[idm[u]];
        }
      }
      for (int i = dfc; i >= 2; --i) {
        ++ans[pos[i]];
        ans[idm[pos[i]]] += ans[pos[i]];
      }
      ++ans[1];
    }

    int main() {
      cin >> n >> m;
      for (int i = 1; i <= m; ++i) {
        cin >> u >> v;
        add(0, u, v);
        add(1, v, u);
      }
      tar(1);
      for (int i = 1; i <= n; ++i) {
        cout << ans[i] << ' ';
      }
    }
    ```

### [ZJOI2012 Disaster](https://www.luogu.com.cn/problem/P2597)

Simply construct the dominator tree on the DAG and then calculate the size of each node.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <stack>
    #include <vector>

    using std::cin;
    using std::cout;
    using std::stack;
    using std::vector;

    constexpr int MAX = 65536;
    int n, x, tot;
    int d[MAX], w[MAX], siz[MAX], p[MAX], f[MAX][17];
    vector<int> e[MAX], g[MAX], h[MAX];
    stack<int> s;

    void topo() {
      s.push(0);
      for (int i = 1; i <= n; ++i) {
        if (!w[i]) {
          e[0].push_back(i);
          g[i].push_back(0);
          ++w[i];
        }
      }
      while (!s.empty()) {
        int x = s.top();
        s.pop();
        p[++tot] = x;
        for (int i : e[x]) {
          --w[i];
          if (!w[i]) {
            s.push(i);
          }
        }
      }
    }

    int lca(int u, int v) {
      if (d[u] < d[v]) {
        std::swap(u, v);
      }
      for (int i = 15; i >= 0; --i) {
        if (d[f[u][i]] >= d[v]) {
          u = f[u][i];
        }
      }
      if (u == v) {
        return u;
      }
      for (int i = 15; i >= 0; --i) {
        if (f[u][i] != f[v][i]) {
          u = f[u][i];
          v = f[v][i];
        }
      }
      return f[u][0];
    }

    void dfs(int x) {
      siz[x] = 1;
      for (int i : h[x]) {
        dfs(i);
        siz[x] += siz[i];
      }
    }

    void build() {
      for (int i = 2; i <= n + 1; ++i) {
        int x = p[i], y = g[x][0];
        for (int j = 1, q = g[x].size(); j < q; ++j) {
          y = lca(y, g[x][j]);
        }
        h[y].push_back(x);
        d[x] = d[y] + 1;
        f[x][0] = y;
        for (int i = 1; i <= 15; ++i) {
          f[x][i] = f[f[x][i - 1]][i - 1];
        }
      }
    }

    int main() {
      cin >> n;
      for (int i = 1; i <= n; ++i) {
        while (true) {
          cin >> x;
          if (!x) {
            break;
          }
          e[x].push_back(i);
          g[i].push_back(x);
          ++w[i];
        }
      }
      topo();
      build();
      dfs(0);
      for (int i = 1; i <= n; ++i) {
        cout << siz[i] - 1 << '\n';
      }
      return 0;
    }
    ```
