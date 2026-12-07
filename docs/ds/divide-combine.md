## Problems Regarding Segments

We introduce this topic with a simple problem:

> For a permutation of $1-n$, we call an interval with a contiguous range of values a "segment." Find the number of segments in a permutation. For example, the segments of $\{5, 3, 4, 1, 2\}$ are: $[1,1], [2,2], [3,3], [4,4], [5,5], [2,3], [4,5], [1,3], [2,5], [1,5]$.

Seeing this, one might feel that maintaining the set of values for each interval is computationally expensive. While a Segment Tree can query whether a specific interval is a segment, it is not well-suited for counting the total number of segments.

Here, we introduce a fascinating data structure: the **PQ Tree** (or **Permutation Tree**)!

## Contiguous Segments

Before introducing the PQ Tree, let's establish some prerequisites. Since the definitions provided in some LCA lecture notes can be difficult to grasp, we provide some slightly less formal (but more intuitive) definitions here.

### Permutations and Contiguous Segments

**Permutation**: A permutation $P$ of order $n$ is a sequence of size $n$ such that $P_i$ takes on all values from $1, 2, \dots, n$. Formally, an $n$-order permutation $P$ is an ordered set satisfying:

1.  $|P|=n$.
2.  $\forall i, P_i \in [1, n]$.
3.  $\nexists i, j \in [1, n], P_i = P_j$.

**Contiguous Segment**: For a permutation $P$, a contiguous segment $(P, [l, r])$ is defined as an interval $[l, r]$ such that the set of values $\{P_i \mid l \le i \le r\}$ is contiguous. Formally, for a permutation $P$, a contiguous segment is an interval $[l, r]$ satisfying:

$$
(\nexists\ x,z\in[l,r],y\notin[l,r],\ P_x<P_y<P_z)
$$

Specifically, when $l > r$, we consider this an empty contiguous segment, denoted as $(P, \varnothing)$.

Let $I_P$ be the set of all contiguous segments of permutation $P$, and we define $(P, \varnothing) \in I_P$.

### Operations on Contiguous Segments

Since contiguous segments are defined by intervals and value ranges, we can define intersection, union, and difference operations.

Let $A = (P, [a, b])$ and $B = (P, [x, y])$, where $A, B \in I_P$. The relations and operations are:

1.  $A \subseteq B \iff x \le a \wedge b \le y$.
2.  $A = B \iff a = x \wedge b = y$.
3.  $A \cap B = (P, [\max(a, x), \min(b, y)])$.
4.  $A \cup B = (P, [\min(a, x), \max(b, y)])$.
5.  $A \setminus B = (P, \{i \mid i \in [a, b] \wedge i \notin [x, y]\})$.

These operations are essentially standard set operations applied to intervals.

### Properties of Contiguous Segments

Some obvious properties of contiguous segments: If $A, B \in I_P, A \cap B \neq \varnothing, A \not\subseteq B, B \not\subseteq A$, then $A \cup B, A \cap B, A \setminus B, B \setminus A \in I_P$.

Proof? The essence of the proof lies in the properties of set intersection, union, and difference.

## PQ Tree

Now for the main point. As you might have guessed, a PQ Tree is a tree composed of contiguous segments. However, since a permutation can have up to $O(n^2)$ contiguous segments, we extract the "fundamental" ones to form the PQ Tree.

### Primitive Segments

The formal term is **Primitive Contiguous Segments**.

For a permutation $P$, a primitive segment $M$ is a segment in $I_P$ such that there exists no other segment in $I_P$ that intersects it without being contained within it or containing it. Formally, $X \in I_P$ is primitive if $\forall A \in I_P, X \cap A = (P, \varnothing) \vee X \subseteq A \vee A \subseteq X$.

Let $M_P$ be the set of all primitive segments. Clearly, $(P, \varnothing) \in M_P$.

Primitive segments only have disjoint or containment relationships. Furthermore, **a contiguous segment can be composed of several disjoint primitive segments**. The largest primitive segment is the entire permutation itself, which contains all other primitive segments. Thus, primitive segments form a tree structure called a **PQ Tree**. More strictly, the PQ Tree of a permutation $P$ consists of **all primitive segments** of $P$.

Let's look at an example. Consider the permutation $P = \{9, 1, 10, 3, 2, 5, 7, 6, 8, 4\}$. The PQ Tree formed by its primitive segments is as follows:

![p1](./images/div-com-1.svg)

In the diagram, we haven't explicitly labeled the primitive segments, but **each node represents a primitive segment**. We only labeled the value range of each primitive segment. For example, the node $[5, 8]$ represents the primitive segment $(P, [6, 9]) = \{5, 7, 6, 8\}$. This leads to the question: **What are P-nodes and Q-nodes?**

### P-nodes and Q-nodes

We provide the definitions here and discuss their validity later.

1.  **Value Range**: For a node $u$, we denote its value range as $[u_l, u_r]$.
2.  **Child Sequence**: For a node $u$ in the PQ Tree, its children form an **ordered** sequence based on their value ranges (a single number $x$ is treated as the interval $[x, x]$). We call this the child sequence, denoted $S_u$.
3.  **Child Permutation**: For a child sequence $S_u$, the permutation formed by discretizing its elements into positive integers is called the child permutation. For example, for node $[5, 8]$, the child sequence is $\{[5, 5], [6, 7], [8, 8]\}$. After sorting and labeling the intervals, the child permutation is $\{1, 2, 3\}$. Similarly, the child permutation for node $[4, 8]$ is $\{2, 1\}$. The child permutation of node $u$ is denoted $P_u$.
4.  **Q-node**: A node is a Q-node if its child permutation is either sorted or reverse-sorted. Formally, if $P_u = \{1, 2, \dots, |S_u|\}$ or $P_u = \{|S_u|, |S_u|-1, \dots, 1\}$, it is a Q-node. **Leaf nodes have no child sequence, and we consider them Q-nodes.**
5.  **P-node**: A node that is not a Q-node is a P-node.

From the diagram, only $[1, 10]$ is not a Q-node, because its child permutation is $\{3, 1, 4, 2\}$.

### Properties of P-nodes and Q-nodes

The naming of P-nodes and Q-nodes stems from their properties. First, a very obvious property: for any node $u$ in the PQ Tree, the union of the intervals in its child sequence is the value range of $u$. That is, $\bigcup_{i=1}^{|S_u|} S_u[i] = [u_l, u_r]$.

For a **Q-node** $u$: Any **sub-interval** of its child sequence forms a **contiguous segment**. Formally, $\forall S_u[l \sim r]$, $\bigcup_{i=l}^r S_u[i] \in I_P$.

For a **P-node** $u$: No sub-interval of its child sequence with **length greater than 1 (where length refers to the number of elements in the child sequence, not the length of the value range)** forms a **contiguous segment**. Formally, $\forall S_u[l \sim r], l < r$, $\bigcup_{i=l}^r S_u[i] \notin I_P$.

The property of Q-nodes is easy to prove. Since the child permutation is either sorted or reverse-sorted and the value ranges are contiguous, any contiguous sub-sequence forms a contiguous segment.

The property of P-nodes might be harder to grasp: why does **no** sub-interval of length $> 1$ form a contiguous segment?

We use proof by contradiction. Suppose for a node $u$, there exists a **maximal** sub-interval $S_u[l \sim r]$ in its child sequence that forms a contiguous segment. Then $A = \bigcup_{i=l}^r S_u[i] \in I_P$, which implies $A$ is a primitive segment! (Because $A$ is the longest in the child sequence, there is no segment that intersects it without being contained in it). This would mean you didn't use all primitive segments to form the PQ Tree. Contradiction.

### Construction of the PQ Tree

LCA provided a linear-time algorithm for constructing the PQ Tree[^ref1]. Below, we present a more accessible $O(n \log n)$ algorithm.

#### Incremental Method

We consider an incremental approach. Use a stack to maintain the PQ forest formed by the first $i-1$ elements. It is **crucial to emphasize** that at any time, nodes in the stack are either P-nodes or Q-nodes. Now consider the current element $P_i$.

1.  Check if it can become a child of the stack top. If so, make it a child, pop the stack top, and treat the result as the current node. Repeat until the stack is empty or it cannot become a child.
2.  If it cannot become a child, check if several consecutive nodes at the top of the stack can be merged with the current node (the method for checking this is described below). Treat the merged node as the current node.
3.  Repeat until no further operations can be performed. Then, push the current node onto the stack.

#### Specific Strategy

If the current node can become a child of the stack top, the stack top must be a Q-node. If it were a P-node, merging would create a sub-contiguous segment, violating the P-node property.

If it cannot become a child, we check if the top nodes can be merged with the current node. Let $l$ be the left endpoint of the current node's range. We calculate $L_i$, the maximum left endpoint of a contiguous segment ending at $i$ such that the left endpoint is $< l$.

1.  If $L_i$ does not exist, the current node cannot be merged.
2.  If $t_l = L_i$ (where $t$ is the stack top), this is a merge of two nodes, resulting in a **Q-node**.
3.  Otherwise, there must exist a node $t'$ in the stack with left endpoint ${t'}_l = L_i$. We can merge from the current node up to $t'$ to form a **P-node**.

#### Checking for Mergability

Finally, we consider how to handle $L_i$. A contiguous segment $(P, [l, r])$ is equivalent to the condition that the range maximum minus range minimum equals the range length minus 1:

$$
\max_{l\le i\le r}P_i-\min_{l\le i\le r}P_i=r-l
$$

Since $P$ is a permutation, for any interval $[l, r]$:

$$
\max_{l\le i\le r}P_i-\min_{l\le i\le r}P_i\ge r-l
$$

We maintain $\max_{l \le i \le r} P_i - \min_{l \le i \le r} P_i - (r - l)$. Finding a contiguous segment is equivalent to querying for a minimum of 0!

With this, we can use a Segment Tree. During the $i$-th increment, we maintain an array $Q$ where $Q_j = \max_{j \le k \le i} P_k - \min_{j \le k \le i} P_k - (i - j)$. We want to find the smallest $j$ such that $Q_j = 0$. This is equivalent to finding the minimum in $Q_{1 \sim i-1}$.

When moving from $i$ to $i+1$, we update $Q_j$ using monotonic stacks to maintain the ranges where $\max$ and $\min$ are constant. This allows us to perform range additions on the Segment Tree.

For details, see the implementation below.

### Implementation

The following code is adapted from [Dami Bing's Blog](https://www.cnblogs.com/Paul-Guderian/p/11020708.html), with added comments.

```cpp
#include <algorithm>
#include <cstdio>
using namespace std;
constexpr int N = 200010;

int n, m, a[N], st1[N], st2[N], tp1, tp2, rt;
int L[N], R[N], M[N], id[N], cnt, typ[N], bin[20], st[N], tp;

// This code is based on CERC2017 Intrinsic Interval
// Array a is the permutation from the original problem
// st1 and st2 are monotonic stacks, tp1/tp2 are stack tops, rt is the root of the PQ-tree
// L and R arrays store the boundaries of PQ-tree nodes; M array is used during construction
// id stores node IDs for permutation positions; typ marks prime or linear nodes
// st stores PQ-tree node IDs, tp is the stack top
struct RMQ {  // Preprocess RMQ (Max & Min)
  int lg[N], mn[N][17], mx[N][17];

  void chkmn(int& x, int y) {
    if (x > y) x = y;
  }

  void chkmx(int& x, int y) {
    if (x < y) x = y;
  }

  void build() {
    for (int i = bin[0] = 1; i < 20; ++i) bin[i] = bin[i - 1] << 1;
    for (int i = 2; i <= n; ++i) lg[i] = lg[i >> 1] + 1;
    for (int i = 1; i <= n; ++i) mn[i][0] = mx[i][0] = a[i];
    for (int i = 1; i < 17; ++i)
      for (int j = 1; j + bin[i] - 1 <= n; ++j)
        mn[j][i] = min(mn[j][i - 1], mn[j + bin[i - 1]][i - 1]),
        mx[j][i] = max(mx[j][i - 1], mx[j + bin[i - 1]][i - 1]);
  }

  int ask_mn(int l, int r) {
    int t = lg[r - l + 1];
    return min(mn[l][t], mn[r - bin[t] + 1][t]);
  }

  int ask_mx(int l, int r) {
    int t = lg[r - l + 1];
    return max(mx[l][t], mx[r - bin[t] + 1][t]);
  }
} D;

// Maintain L_i

struct SEG {  // Segment tree
#define ls (k << 1)
#define rs (k << 1 | 1)
  int mn[N << 1], ly[N << 1];  // Range add; range minimum

  void pushup(int k) { mn[k] = min(mn[ls], mn[rs]); }

  void mfy(int k, int v) { mn[k] += v, ly[k] += v; }

  void pushdown(int k) {
    if (ly[k]) mfy(ls, ly[k]), mfy(rs, ly[k]), ly[k] = 0;
  }

  void update(int k, int l, int r, int x, int y, int v) {
    if (l == x && r == y) {
      mfy(k, v);
      return;
    }
    pushdown(k);
    int mid = (l + r) >> 1;
    if (y <= mid)
      update(ls, l, mid, x, y, v);
    else if (x > mid)
      update(rs, mid + 1, r, x, y, v);
    else
      update(ls, l, mid, x, mid, v), update(rs, mid + 1, r, mid + 1, y, v);
    pushup(k);
  }

  int query(int k, int l, int r) {  // Query position of 0
    if (l == r) return l;
    pushdown(k);
    int mid = (l + r) >> 1;
    if (!mn[ls])
      return query(ls, l, mid);
    else
      return query(rs, mid + 1, r);
    // Returns current position if 0 is not found
  }
} T;

int o = 1, hd[N], dep[N], fa[N][18];

struct Edge {
  int v, nt;
} E[N << 1];

void add(int u, int v) {  // Add edge to tree structure
  E[o] = Edge{v, hd[u]};
  hd[u] = o++;
}

void dfs(int u) {
  for (int i = 1; bin[i] <= dep[u]; ++i) fa[u][i] = fa[fa[u][i - 1]][i - 1];
  for (int i = hd[u]; i; i = E[i].nt) {
    int v = E[i].v;
    dep[v] = dep[u] + 1;
    fa[v][0] = u;
    dfs(v);
  }
}

int go(int u, int d) {
  for (int i = 0; i < 18 && d; ++i)
    if (bin[i] & d) d ^= bin[i], u = fa[u][i];
  return u;
}

int lca(int u, int v) {
  if (dep[u] < dep[v]) swap(u, v);
  u = go(u, dep[u] - dep[v]);
  if (u == v) return u;
  for (int i = 17; ~i; --i)
    if (fa[u][i] != fa[v][i]) u = fa[u][i], v = fa[v][i];
  return fa[u][0];
}

// Check if current interval is a contiguous segment
bool judge(int l, int r) { return D.ask_mx(l, r) - D.ask_mn(l, r) == r - l; }

// Build tree
void build() {
  for (int i = 1; i <= n; ++i) {
    // Monotonic stack
    // The minimum in [st1[tp1-1]+1, st1[tp1]] is a[st1[tp1]]
    // Pop from stack and add back the over-subtracted Min
    // Segment tree leaf j maintains values from j to current i
    // Max{j,i}-Min{j,i}-(i-j)
    // Range add is just a tag
    // Monotonic stack assists segment tree update from i-1 to i
    // After updating to i, query global minimum to check for solutions

    while (tp1 && a[i] <= a[st1[tp1]])  // Monotonically increasing stack, maintaining Min
      T.update(1, 1, n, st1[tp1 - 1] + 1, st1[tp1], a[st1[tp1]]), tp1--;
    while (tp2 && a[i] >= a[st2[tp2]])
      T.update(1, 1, n, st2[tp2 - 1] + 1, st2[tp2], -a[st2[tp2]]), tp2--;

    T.update(1, 1, n, st1[tp1] + 1, i, -a[i]);
    st1[++tp1] = i;
    T.update(1, 1, n, st2[tp2] + 1, i, a[i]);
    st2[++tp2] = i;

    id[i] = ++cnt;
    L[cnt] = R[cnt] = i;  // L and R refer to the boundaries of the node's interval
    int le = T.query(1, 1, n), now = cnt;
    while (tp && L[st[tp]] >= le) {
      if (typ[st[tp]] && judge(M[st[tp]], i)) {
        // Check if it can be a child, if so, proceed
        R[st[tp]] = i, M[st[tp]] = L[now], add(st[tp], now), now = st[tp--];
      } else if (judge(L[st[tp]], i)) {
        typ[++cnt] = 1;  // Linear nodes are constructed this way
        L[cnt] = L[st[tp]], R[cnt] = i, M[cnt] = L[now];
        // M array records the left endpoint of the rightmost child for parent validation
        add(cnt, st[tp--]), add(cnt, now);
        now = cnt;
      } else {
        add(++cnt, now);  // Create a new node and add 'now' as a child
        // Merge if a contiguous segment cannot be formed from the current node
        // Until a node that forms a contiguous segment is found
        // Such a node is guaranteed to exist
        do add(cnt, st[tp--]);
        while (tp && !judge(L[st[tp]], i));
        L[cnt] = L[st[tp]], R[cnt] = i, add(cnt, st[tp--]);
        now = cnt;
      }
    }
    st[++tp] = now;  // Incremental step ends, push current node to stack

    T.update(1, 1, n, 1, i, -1);  // Subtract 1 globally as the right endpoint moves forward
  }

  rt = st[1];  // The last remaining node in the stack is the root
}

// Distinguish prime/linear LCA; leaves are treated as prime
void query(int l, int r) {
  int x = id[l], y = id[r];
  int z = lca(x, y);
  if (typ[z] & 1)
    l = L[go(x, dep[x] - dep[z] - 1)], r = R[go(y, dep[y] - dep[z] - 1)];
  // Special case for linear nodes as they may not be the smallest segment containing l, r
  // Sub-intervals of linear nodes are also contiguous; one is sufficient
  else
    l = L[z], r = R[z];
  printf("%d %d\n", l, r);
}

int main() {
  scanf("%d", &n);
  for (int i = 1; i <= n; ++i) scanf("%d", &a[i]);
  D.build();
  build();
  dfs(rt);
  scanf("%d", &m);
  for (int i = 1; i <= m; ++i) {
    int x, y;
    scanf("%d%d", &x, &y);
    query(x, y);
  }
  return 0;
}

// 20190612
// PQ-tree
```

## References and Links

[Dami Bing's Blog - [Study Notes] PQ Tree](https://www.cnblogs.com/Paul-Guderian/p/11020708.html)

[^ref1]: Liu Chengao. Simple Data Structures for Contiguous Segments. WC2019 Camper Exchange.
