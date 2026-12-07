author: isdanni,xyf007

A PQ-tree is a tree-based data structure that represents a set of permutations over a collection of elements. It was discovered and named by Kellogg S. Booth and George S. Lueker in 1976 to solve the following problem:

> Given $m$ subsets $S_i$, find a permutation of $1 \sim n$ such that the elements of each subset appear consecutively.

A PQ-tree can be constructed in $O(n + \sum |S_i|)$ time. The construction method introduced in this article has a time complexity of $O(nm)$.

## Definition

A PQ-tree has three types of nodes: **leaf nodes**, **P-nodes**, and **Q-nodes**. A leaf node represents an element in the permutation, a P-node indicates that its children can be permuted arbitrarily, and a Q-node indicates that the order of its children can be reversed. All non-leaf nodes are either P-nodes or Q-nodes. A P-node has at least 2 children, and a Q-node has at least 3 children.  
Due to the definition of the nodes, a PQ-tree itself represents **all** valid solutions, and its pre-order traversal gives one of them.  
The following figure shows a PQ-tree.  
![](./images/pq-tree-1.svg)  
Its pre-order traversal $1, 2, 3, 4, 5$ represents a valid solution. If the children of the P-node are rearranged as $4, 2, 3$, we get another valid solution $1, 4, 2, 3, 5$. Keeping the order of the P-node's children unchanged and reversing the order of the Q-node's children gives another valid solution $5, 3, 2, 4, 1$.

## Construction

**PQ-trees use the first-child next-sibling representation.**

We construct a PQ-tree incrementally.

First, build a tree whose root is a P-node with a total of $n$ children, namely $1, 2, \ldots, n$, representing the PQ-tree without any restrictions. As restrictions are continuously added, we modify this tree.

When a new restriction subset $S$ is added, we mark all leaf nodes belonging to this subset as **black**, and leaf nodes not in this subset as **white**. For all non-leaf nodes, if all their children are black, mark them as black; if all their children are white, mark them as white; otherwise, mark them as **gray**. In the following figures, black, white, and gray nodes are represented by black, gray, and half-black-half-gray respectively. Circles and rectangles represent P-nodes and Q-nodes respectively, and triangles represent subtrees.

We require the nodes in the PQ-tree to be sorted by color.

### Bottom-Up Approach

The smallest subtree containing all black nodes is called the **relevant subtree**, and the root of the relevant subtree (not necessarily the root of the entire tree) is called the **relevant root**.

The process of adding a restriction is called reduction. A reduction consists of two phases: the bubble phase and the reduction phase.

#### Bubble Phase

The bubble phase only processes the relevant subtree. We mark all nodes in the relevant subtree as black or gray, and compute the number of relevant children for each node. To do this efficiently, we process the relevant subtree from the leaves to the root. This requires recording the parent node of each node, but during the reduction phase, a node's parent often needs to be modified. To construct in linear time, only the children of P-nodes and **the last child of Q-nodes** always record the correct parent node. For other children of Q-nodes, their parents are updated in the bubble phase using the parent of the last child.

When encountering an intermediate node, check whether its sibling already has a valid parent node. If not, mark the current node as **blocked**. If its sibling subsequently gets a valid parent, modify this node's parent and unmark it. If at the end of the bubble phase, there is still a contiguous segment of blocked nodes (such as case Q3 below), a "pseudo-node" without a parent becomes the parent of this block and is removed during the reduction phase.

#### Reduction Phase

The reduction phase uses a queue to process nodes. First, push all leaf nodes within the restriction into the queue. Each time, pop the front node $u$ and process it. If the parent of $u$ is also a node within the relevant subtree, then push $\mathit{fa}_u$ into the queue.  
For each node $u$, we discuss several cases. If it does not fall into any of these cases, there is no solution.

##### Leaf Nodes

Mark $u$ as black.

##### P-Nodes

If all children are black, mark $u$ as black.  
![](./images/pq-tree-2.svg)  
![](./images/pq-tree-3.svg)

If $u$ has both black and white children, and $u$ is the relevant root, create a new P-node $v$ to become the root of all its black children.  
![](./images/pq-tree-4.svg)  
![](./images/pq-tree-5.svg)

If $u$ has both black and white children, and $u$ is not the relevant root, perform the following operations:

- Create a new P-node $f$ to become the root of all black children.
- Create a new P-node $e$ to become the root of all white children.
- If $e$ (and/or $f$) has only one child, do not create a new node; instead, directly assign $e$ (and/or $f$) to that child.
- Change $u$ into a Q-node, set its children to $e$ and $f$, and mark it as gray.

Notice that according to the previous definition, a Q-node has at least 3 children, so we treat $u$ here as a "pseudo-node" and continue processing it later.  
![](./images/pq-tree-6.svg)  
![](./images/pq-tree-7.svg)

If $u$ has a gray child $p$, and $u$ is the relevant root, create a new P-node $v$ as the root of all its black children, set the sibling of $v$ to $p$'s last black child, and then set $v$ as $p$'s last child.  
![](./images/pq-tree-8.svg)  
![](./images/pq-tree-9.svg)

If $u$ has a gray child $p$, and $u$ is not the relevant root, perform the following operations:

- Create a new P-node $f$ to become the root of all black children.
- Create a new P-node $e$ to become the root of all white children.
- If $e$ (and/or $f$) has only one child, do not create a new node; instead, directly assign $e$ (and/or $f$) to that child.
- Set the sibling of $e$ to $p$'s last white child, and then set $e$ as $p$'s last child.
- Set the sibling of $f$ to $p$'s last black child, and then set $f$ as $p$'s last child.

![](./images/pq-tree-10.svg)  
![](./images/pq-tree-11.svg)

If $u$ has exactly two gray children $p_1, p_2$, perform the following operations:

- Create a new P-node $f$ to become the root of all black children.
- If $f$ has only one child, do not create a new node; instead, directly assign $f$ to that child.
- Set the sibling of $p_1$'s last black child to $f$.
- Set the sibling of $f$ to $p_2$'s last black child.
- Set the last child of $p_2$ to $p_2$'s last white child.

It can be seen that $p_2$ is thus merged into $p_1$.  
![](./images/pq-tree-12.svg)  
![](./images/pq-tree-13.svg)

##### Q-Nodes

If $u$ has only black children, mark $u$ as black.  
![](./images/pq-tree-14.svg)  
![](./images/pq-tree-15.svg)

If $u$ has one gray child $p$, and all children with the same mark appear contiguously, perform the following operations:

- Let $p_f$ be $p$'s last black child, $p_e$ be $p$'s last white child, $f$ be $p$'s black sibling, and $e$ be $p$'s white sibling.
- Set the sibling of $f$ to $p_f$, and the sibling of $e$ to $p_e$.
- If $p$ has no white or black sibling, set $u$'s last child to $p$'s last child.
- Delete $p$.

![](./images/pq-tree-16.svg)  
![](./images/pq-tree-17.svg)

If $u$ has exactly two gray children $p_1, p_2$, and all children with the same mark appear contiguously, simply perform the previous operation on both $p_1$ and $p_2$.  
![](./images/pq-tree-18.svg)  
![](./images/pq-tree-19.svg)

This construction method is from the original paper, but implementation is somewhat inconvenient.

### Top-Down Approach

Most implementations in competitive programming nowadays adopt this method. The approach is actually similar, and most of the cases appearing below can be found above.

Notice that according to the previous coloring process, all black and white nodes already satisfy the conditions, so we **only need to process gray nodes**.

#### P-Nodes

- If $u$ has more than two gray children, there is no solution.
- If $u$ has only one gray child and no black children, recursively process the gray child.
- Otherwise, first clear $u$'s children, then add all white children. Create a new Q-node $q_1$ to become a child of $u$. Add all gray children into $q_1$. Create a new P-node $p$ as the root of all black children, and insert $p$ into the middle of $q_1$. (This corresponds to all cases for P-nodes in the bottom-up approach.)

Notice that we will require that for the two gray nodes, all white children are on the left and all black children are on the right (or vice versa), so we need to implement a split function `split`, which can split the nodes of this subtree into black and white parts while preserving **all possible** orderings of the nodes in the resulting subtrees.

#### Q-Nodes

- Find the positions $l, r$ of the leftmost and rightmost non-white nodes. If there are any non-black nodes within $[l+1, r-1]$, there is no solution.
- If there are no black nodes and only one gray node, recursively process this gray node; otherwise, simply split the nodes at positions $l$ and $r$.

#### Split Function

Let the node to be split be $u$. We want to split $u$ into a forest where the left side is entirely white and the right side is entirely black. If $u$ is not a gray node, return its subtree directly. Consider only the case where $u$ is a gray node.  
If $u$ is a P-node:

- If $u$ has at least two gray children, there is no solution.
- Otherwise, the left side consists of all white children, the middle recursively processes the gray child, and the right side consists of all black children. Notice that to preserve all possibilities, we need to create two new P-nodes as the roots of the white children and black children respectively. (This corresponds to case P4 of the bottom-up approach.)
- Delete $u$.

If $u$ is a Q-node:

- If neither the forward nor the reverse order satisfies white-gray-black, there is no solution.
- If there are at least two gray children, there is also no solution.
- Otherwise, simply recursively split the gray child.
- Delete $u$.

Finally, delete all redundant nodes (nodes with only one child).

## Code Implementation

```cpp
class PQTree {
 public:
  PQTree() {}

  void Init(int n) {
    n_ = n, rt_ = tot_ = n + 1;
    for (int i = 1; i <= n; i++) g_[rt_].emplace_back(i);
  }

  void Insert(const std::string &s) {
    s_ = s;
    Dfs0(rt_);
    Work(rt_);
    while (g_[rt_].size() == 1) rt_ = g_[rt_][0];
    Remove(rt_);
  }

  std::vector<int> ans() {
    DfsAns(rt_);
    return ans_;
  }

  ~PQTree() {}

 private:
  int n_, rt_, tot_, pool_[100001], top_, typ_[100001] /* 0-P 1-Q */,
      col_[100001] /* 0-black 1-white 2-grey */;
  std::vector<int> g_[100001], ans_;
  std::string s_;

  void Fail() {
    std::cout << "NO\n";
    std::exit(0);
  }

  int NewNode(int ty) {
    int x = top_ ? pool_[top_--] : ++tot_;
    typ_[x] = ty;
    return x;
  }

  void Delete(int u) { g_[u].clear(), pool_[++top_] = u; }

  void Dfs0(int u) {  // get color of each node
    if (u >= 1 && u <= n_) {
      col_[u] = s_[u] == '1';
      return;
    }
    bool c0 = false, c1 = false;
    for (auto &&v : g_[u]) {
      Dfs0(v);
      if (col_[v]) c1 = true;
      if (col_[v] != 1) c0 = true;
    }
    if (c0 && !c1)
      col_[u] = 0;
    else if (!c0 && c1)
      col_[u] = 1;
    else
      col_[u] = 2;
  }

  bool Check(const std::vector<int> &v) {
    int p2 = -1;
    for (int i = 0; i < static_cast<int>(v.size()); i++)
      if (col_[v[i]] == 2) {
        if (p2 != -1) return false;
        p2 = i;
      }
    if (p2 == -1)
      for (int i = 0; i < static_cast<int>(v.size()); i++)
        if (col_[v[i]]) {
          p2 = i;
          break;
        }
    for (int i = 0; i < p2; i++)
      if (col_[v[i]]) return false;
    for (int i = p2 + 1; i < static_cast<int>(v.size()); i++)
      if (col_[v[i]] != 1) return false;
    return true;
  }

  std::vector<int> Split(int u) {
    if (col_[u] != 2) return {u};
    std::vector<int> ng;
    if (typ_[u]) {  // Q
      if (!Check(g_[u])) {
        std::reverse(g_[u].begin(), g_[u].end());
        if (!Check(g_[u])) Fail();
      }
      for (auto &&v : g_[u])
        if (col_[v] != 2) {
          ng.emplace_back(v);
        } else {
          auto s = Split(v);
          ng.insert(ng.end(), s.begin(), s.end());
        }
    } else {  // P
      std::vector<int> son[3];
      for (auto &&x : g_[u]) son[col_[x]].emplace_back(x);
      if (son[2].size() > 1) Fail();
      if (!son[0].empty()) {
        int n0 = NewNode(0);
        g_[n0] = son[0];
        ng.emplace_back(n0);
      }
      if (!son[2].empty()) {
        auto s = Split(son[2][0]);
        ng.insert(ng.end(), s.begin(), s.end());
      }
      if (!son[1].empty()) {
        int n1 = NewNode(0);
        g_[n1] = son[1];
        ng.emplace_back(n1);
      }
    }
    Delete(u);
    return ng;
  }

  void Work(int u) {
    if (col_[u] != 2) return;
    if (typ_[u]) {  // Q
      int l = 1e9, r = -1e9;
      for (int i = 0; i < static_cast<int>(g_[u].size()); i++)
        if (col_[g_[u][i]]) checkmin(l, i), checkmax(r, i);
      for (int i = l + 1; i < r; i++)
        if (col_[g_[u][i]] != 1) Fail();
      if (l == r && col_[g_[u][l]] == 2) {
        Work(g_[u][l]);
        return;
      }
      std::vector<int> ng;
      for (int i = 0; i < l; i++) ng.emplace_back(g_[u][i]);
      auto s = Split(g_[u][l]);
      ng.insert(ng.end(), s.begin(), s.end());
      for (int i = l + 1; i < r; i++) ng.emplace_back(g_[u][i]);
      if (l != r) {
        s = Split(g_[u][r]);
        std::reverse(s.begin(), s.end());
        ng.insert(ng.end(), s.begin(), s.end());
      }
      for (int i = r + 1; i < static_cast<int>(g_[u].size()); i++)
        ng.emplace_back(g_[u][i]);
      g_[u] = ng;
    } else {  // P
      std::vector<int> son[3];
      for (auto &&x : g_[u]) son[col_[x]].emplace_back(x);
      if (son[1].empty() && son[2].size() == 1) {
        Work(son[2][0]);
        return;
      }
      g_[u].clear();
      if (son[2].size() > 2) Fail();
      g_[u] = son[0];
      int n1 = NewNode(1);
      g_[u].emplace_back(n1);
      if (son[2].size() >= 1) {
        auto s = Split(son[2][0]);
        g_[n1].insert(g_[n1].end(), s.begin(), s.end());
      }
      if (son[1].size()) {
        int n2 = NewNode(0);
        g_[n1].emplace_back(n2);
        g_[n2] = son[1];
      }
      if (son[2].size() >= 2) {
        auto s = Split(son[2][1]);
        std::reverse(s.begin(), s.end());
        g_[n1].insert(g_[n1].end(), s.begin(), s.end());
      }
    }
  }

  void Remove(int u) {  // remove the nodes with only one child
    for (auto &&v : g_[u]) {
      int tv = v;
      while (g_[tv].size() == 1) {
        int t = tv;
        tv = g_[tv][0];
        Delete(t);
      }
      v = tv, Remove(v);
    }
  }

  void DfsAns(int u) {
    if (u >= 1 && u <= n_) {
      ans_.emplace_back(u);
      return;
    }
    for (auto &&v : g_[u]) DfsAns(v);
  }
} T;
```

## Practice Problems

- [CF243E Matrix](https://codeforces.com/problemset/problem/243/E)
- [CF1552I Organizing a Music Festival](https://codeforces.com/contest/1552/problem/I)

## References

- Booth, Kellogg S. & Lueker, George S. (1976). ["Testing for the consecutive ones property, interval graphs, and graph planarity using PQ-tree algorithms"](https://www.sciencedirect.com/science/article/pii/S0022000076800451?via%3Dihub). *[Journal of Computer and System Sciences](https://en.wikipedia.org/wiki/Journal_of_Computer_and_System_Sciences)*. **13**(3): 335–379. [doi](https://en.wikipedia.org/wiki/Doi_%28identifier%29):[10.1016/S0022-0000(76)80045-1](https://doi.org/10.1016%2FS0022-0000%2876%2980045-1).
- [PQ Tree Algorithm and Consecutive Ones Problem](https://gregable.com/2008/11/pq-tree-algorithm.html)
- [CF243E Matrix PQTree - RainAir's Blog](https://blog.aor.sd.cn/archives/1657/)
