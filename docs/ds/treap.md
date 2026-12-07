author: Dev-XYS, ttzytt, Sora233, qwqAutomaton

Prerequisites: [Naive Binary Search Tree](./bst.md), [Heap Basics](./heap.md).

## Overview

A Treap (Tree + Heap) is a **weakly balanced** **Binary Search Tree (BST)**.

In addition to the **value** ($\textit{val}$) that needs to be maintained, each node in a Treap has an additional random **priority** ($\textit{priority}$). The values satisfy the Binary Search Tree property, while the priorities satisfy the Heap property (either a min-heap or a max-heap).

The Binary Search Tree property states:

-   The values ($\textit{val}$) of all nodes in the left subtree are smaller than the parent node.
-   The values ($\textit{val}$) of all nodes in the right subtree are larger than the parent node.

The Heap property states:

-   The priority ($\textit{priority}$) of child nodes is larger or smaller than that of the parent node (depending on whether it is a min-heap or a max-heap).

It is easy to see that if we only used the same value, combining these two data structures would result in a linked list. Therefore, we introduce a heap value $\textit{priority}$ on top of the search tree. We maintain the search tree property for the $\textit{val}$ and the heap property for the $\textit{priority}$. The $\textit{priority}$ value is assigned randomly.

The figure below shows an example of a Treap (using a min-heap, where the root node has the smallest priority).

![An Example of a Treap](./images/treap-treap-example.svg)

Why do we go to such lengths to make this data structure satisfy both tree and heap properties, and why assign the heap value randomly?

To understand this, we must first understand the problem with naive Binary Search Trees. When inserting a new node into a naive search tree, we start recursing from the root. If the new node is smaller than the current node, we recurse to the left; otherwise, we recurse to the right.

When we find that the current node has no child in the required direction, we make the new node the left or right child of the current node based on its value.

If the values of the inserted nodes are random (i.e., inserted in a random order), the height of the naive search tree is small (close to $\log n$, where $n$ is the number of nodes), and the number of nodes at each level is large; the tree shape is very "fat." The Treap in the figure above is an example of this. Thus, the complexity of any operation will be around $O(\log n)$.

However, this is only the complexity under random conditions. If we insert nodes into a naive search tree in the following highly ordered sequence:

```plain
1 2 3 4 5
```

Then the tree will degenerate into a linked list, becoming very "thin and long" (each inserted node is larger than the previous ones, so they are all placed as right children):

![Example of Degenerating into a Chain](./images/treap-search-tree-chain.svg)

It is easy to see that the query complexity changes from $O(\log n)$ to $O(n)$.

To solve this problem and reach a "balanced" state, the Treap uses the random priority to satisfy the heap property, effectively "shuffling" the insertion order of the nodes. This allows the Binary Search Tree to achieve ideal complexity and avoids the problem of degenerating into a linked list.

## Proof of Treap Complexity

Since the complexity of all Treap operations is related to the depth of the nodes being operated on, we first prove that the expected depth of all nodes is $O(\log n)$.

### Notation Conventions

For convenience, we define:

-   $n$ is the number of nodes.
-   In a Treap node, the value satisfying the BST property is called the **value**, and the one satisfying the heap property (which is random) is called the **priority**. Assume the priority satisfies the min-heap property.
-   $x_k$ denotes the node with the $k$-th smallest value.
-   $X_{i,j}$ denotes the set $\{x_i, x_{i+1}, \dots, x_{j-1}, x_j\}$, i.e., the set of nodes from the $i$-th to the $j$-th when sorted by value in ascending order.
-   $\operatorname{dep}(x)$ denotes the depth of node $x$. The root node is defined to have a depth of $0$.
-   $Y_{i,j}$ is an indicator random variable that is $1$ if $x_i$ is an ancestor of $x_j$, and $0$ otherwise. Specifically, $Y_{i,i} = 0$.
-   $\Pr(A)$ denotes the probability that event $A$ occurs.

### Proof of Expected Node Depth

Since the depth of node $x_i$ is equal to the number of its ancestors, we have:

$$
\operatorname{dep}(x_i)=\sum_{k=1}^nY_{k,i}.
$$

By the linearity of expectation:

$$
E(\operatorname{dep}(x_i))=E\left(\sum_{k=1}^nY_{k,i}\right)=\sum_{k=1}^nE(Y_{k,i}).
$$

Since $Y_{k,i}$ is an indicator random variable, its expectation is equal to the probability that it is $1$:

$$
E(\operatorname{dep}(x_i))=\sum_{k=1}^n\Pr(Y_{k,i}=1).
$$

We first prove the lemma: $Y_{i,j} = 1$ if and only if the priority of $x_i$ is the smallest in $X_{i,j}$.

??? note "Proof of the Lemma"
    Consider the cases for $x_i$ and $x_j$:
    
    1.  If $x_i$ is the root: Since the priority satisfies the min-heap property, $x_i$ has the smallest priority, and for any $x_j$, $x_i$ is an ancestor of $x_j$.
    2.  If $x_j$ is the root: Similarly, $x_j$ has the smallest priority, so $x_i$ cannot have the smallest priority in $X_{i,j}$; also, $x_i$ is not an ancestor of $x_j$.
    3.  If $x_i$ and $x_j$ are in different subtrees of the root (one left, one right), then the root $r \in X_{i,j}$. Thus, $x_i$'s priority cannot be the smallest in $X_{i,j}$ (because the root's priority is smaller). Also, since $x_i$ and $x_j$ belong to different subtrees, $x_i$ is not an ancestor of $x_j$.
    4.  If $x_i$ and $x_j$ are in the same subtree of the root, we can treat this subtree as a new Treap and recursively apply the proof above.

Based on the lemma, the expected depth can be transformed into:

$$
E(\operatorname{dep}(x_i))=\sum_{k=1}^n\Pr(x_k=\min X_{i,k}\land k\neq i).
$$

Since node priorities are random, we assume that any node in the set $X_{i,j}$ has an equal probability of having the smallest priority:

$$
\begin{aligned}
E(\operatorname{dep}(x_i))&=\sum_{k=1}^n\Pr(x_k=\min X_{i,k}\land k\neq i)\\
&=\sum_{k=1}^{n}\Pr(x_k=\min X_{i,k})-1\\
&=\sum_{k=1}^n\dfrac{1}{|i-k|+1}-1\\
&=\sum_{k=1}^{i-1}\dfrac{1}{i-k+1}+\sum_{k=i+1}^n\dfrac{1}{k-i+1}\\
&=\sum_{j=2}^i\dfrac 1j+\sum_{j=2}^{n-i+1}\dfrac 1j\\
&\le 2\sum_{j=2}^n\dfrac 1j < 2\sum_{j=2}^n\int_{j-1}^j\dfrac 1x\mathrm dx\\
&=2\int_1^n\dfrac 1x\mathrm dx=2\ln n=O(\log n).
\end{aligned}
$$

Therefore, the expected depth of each node is $O(\log n)$.

Since the complexity of operations in a naive Binary Search Tree is $O(h)$, and the complexity of maintaining the heap property in a Treap is also $O(h)$, the expected complexity of all Treap operations is $O(\log n)$.

???+ note "Intuitive Understanding of Expected Complexity"
    First, we need to realize that a node's $\textit{priority}$ attribute is directly related to the level it resides in. Recalling the heap property:
    
    -   The child node's value ($\textit{priority}$) is larger or smaller than the parent's (depending on whether it is a min-heap or max-heap).
    
    We find that nodes at lower levels, such as the root of the entire tree, will have smaller $\textit{priority}$ attributes (in a min-heap). Furthermore, in a naive search tree, nodes inserted earlier are more likely to have smaller depths. We can understand the $\textit{priority}$ attribute as being associated with the insertion order; thus, we can see how the Treap uses $\textit{priority}$ to shuffle the insertion order of nodes.

When inserting a new node into a Treap, we need to maintain both the tree and heap properties. The search tree property can be maintained during insertion, while the heap property can be maintained using two methods: rotation or split/merge. Treaps using these methods are called **Rotational Treaps** and **Non-rotational Treaps**, respectively.

## Rotational Treap

A **Rotational Treap** maintains balance via rotations, similar to AVL tree rotations, divided into **left rotation** and **right rotation**. That is, it performs balancing operations on the Treap based on heap priorities while satisfying the Binary Search Tree condition.

When solving standard balanced tree problems, the Rotational Treap has a smaller constant factor compared to other balanced trees.

The code in the following explanation implements a Rotational Treap using pointers; a complete array-based implementation is provided at the end.

???+ info "Info"
    The `rank` in the code represents the priority mentioned earlier ($\textit{priority}$ attribute), which satisfies the min-heap property.

### Node Structure

```cpp
struct Node {
  Node *ch[2];  // Addresses of the two child nodes
  int val, rank;
  int rep_cnt;  // Frequency of the current value (val)
  int siz;      // Size of the subtree rooted at the current node

  Node(int val) : val(val), rep_cnt(1), siz(1) {
    ch[0] = ch[1] = nullptr;
    rank = rand();
    // Note: rank is randomly assigned during initialization
  }

  void upd_siz() {
    // Recalculate size after rotations and deletions
    siz = rep_cnt;
    if (ch[0] != nullptr) siz += ch[0]->siz;
    if (ch[1] != nullptr) siz += ch[1]->siz;
  }
};
```

### Rotation

The rotation operation is a crucial part of the Treap, primarily used to adjust the levels of different nodes while maintaining the Treap's tree properties, thereby satisfying the heap property.

Left and right rotations might not be easy to distinguish at first; here are two distinct characteristics:

The meaning of the rotation operation:

-   Without affecting the search tree property, make the subtree in the opposite direction of the rotation the new root (e.g., a left rotation makes the right subtree the root).
-   Without affecting the properties, after the rotation, the child node in the same direction as the rotation becomes the original root (e.g., in a left rotation, the left child after rotation is the root before rotation).

Left and right rotations are inverse operations, as shown in the figure below.

![Rotation Operation](./images/treap-rotate.svg)

```cpp
enum rot_type { LF = 1, RT = 0 };

void _rotate(Node *&cur,
             rot_type dir) {  // dir parameter: 0 for right rotation, 1 for left rotation
  // Note: cur is passed by reference, so modifications affect the original pointer
  // cur, the variable is updated accordingly. If this cur is a child of another
  // tree, it will be correctly located via ch

  // The following code explains the left rotation case
  Node *tmp = cur->ch[dir];  // Make C the root node
                             // The tmp here
                             // is a temporary node pointer pointing to the new root

  /* Left rotation: make the right child the root
   *         A                 C
   *        / \               / \
   *       B  C    ---->     A   E
   *         / \            / \
   *        D   E          B   D
   */
  cur->ch[dir] = tmp->ch[!dir];    // Make D the right child of A
  tmp->ch[!dir] = cur;             // Make A the left child of C
  cur->upd_siz(), tmp->upd_siz();  // Update size information
  cur = tmp;  // Assign the temporary C-tree pointer to the current root (cur is a reference)
}
```

### Insertion

Similar to insertion in a standard Binary Search Tree, but we must maintain the heap property of the priorities via rotations during the insertion process.

```cpp
void _insert(Node *&cur, int val) {
  if (cur == nullptr) {
    // Create a new node if it doesn't exist
    cur = new Node(val);
    return;
  } else if (val == cur->val) {
    // If the value already exists, increment its frequency
    cur->rep_cnt++;
    cur->siz++;
  } else if (val < cur->val) {
    // Maintain BST property: insert smaller values to the left, larger to the right
    _insert(cur->ch[0], val);
    if (cur->ch[0]->rank < cur->rank) {
      // In a min-heap, the parent node must have a smaller priority
      // Since the new left child is smaller than the parent, rotate it up
      _rotate(cur, RT);  // Note: based on rotation properties, right rotation is needed to move the left child up
    }
    cur->upd_siz();  // Update size after insertion
  } else {
    _insert(cur->ch[1], val);
    if (cur->ch[1]->rank < cur->rank) {
      _rotate(cur, LF);
    }
    cur->upd_siz();
  }
}
```

### Deletion

Deletion requires case-by-case analysis. The size of the tree changes after deletion, so be sure to update it. If the node to be deleted has both left and right subtrees, consider which node should become the parent after deletion (maintaining the node with the smaller rank on top).

```cpp
void _del(Node *&cur, int val) {
  if (val > cur->val) {
    _del(cur->ch[1], val);
    // If the value is larger, go to the right subtree; otherwise, go left
    cur->upd_siz();
  } else if (val < cur->val) {
    _del(cur->ch[0], val);
    cur->upd_siz();
  } else {
    if (cur->rep_cnt > 1) {
      // If the node to delete has duplicates, simply decrement the frequency
      cur->rep_cnt--, cur->siz--;
      return;
    }
    uint8_t state = 0;
    state |= (cur->ch[0] != nullptr);
    state |= ((cur->ch[1] != nullptr) << 1);
    // 00: no children, 01: left only, 10: right only, 11: both
    Node *tmp = cur;
    switch (state) {
      case 0:
        delete cur;
        cur = nullptr;
        // If no children, delete the node directly
        break;
      case 1:  // Left child only
        cur = tmp->ch[0];
        // Replace root with left child and delete the old root. Note: tmp is copied
        // from cur, and cur is a reference
        delete tmp;
        break;
      case 2:  // Right child only
        cur = tmp->ch[1];
        delete tmp;
        break;
      case 3:
        rot_type dir = cur->ch[0]->rank < cur->ch[1]->rank
                           ? RT
                           : LF;  // dir is the child with the smaller rank
        _rotate(cur, dir);  // Rotation moves the child with smaller priority up. rt is 0,
                            // and lf is 1, which is the inverse of the actual subtree index
        _del(
            cur->ch[!dir],
            val);  // After rotation, the original root is in the rotation direction, so
                   // continue to delete the original root
                   // If the node to delete is in the "upper" part of the tree, we rotate it
                   // until it has no children (or only one), then delete it
        cur->upd_siz();
        // Deletion changes the tree size
        break;
    }
  }
}
```

### Query Rank by Value

Operation meaning: Query the rank of the value `val` in the subtree rooted at `cur` (the number of nodes in the subtree with values less than `val` + 1).

```cpp
int _query_rank(Node *cur, int val) {
  int less_siz = cur->ch[0] == nullptr ? 0 : cur->ch[0]->siz;
  // Number of nodes in the tree smaller than val
  if (val == cur->val)
    // If this is the node being searched for
    return less_siz + 1;
  else if (val < cur->val) {
    if (cur->ch[0] != nullptr)
      return _query_rank(cur->ch[0], val);
    else
      return 1;  // If the left subtree is empty and it's smaller than the minimum, it is the minimum
  } else {
    if (cur->ch[1] != nullptr)
      // If the search value is larger, the left subtree and the node itself are smaller
      // Add these two values, plus the result from searching the right side
      // (Rank of val in the subtree rooted at the right child)
      return less_siz + cur->rep_cnt + _query_rank(cur->ch[1], val);
    else
      return cur->siz + 1;
    // If no right subtree, return total tree size + 1 (less_siz + cur->rep_cnt + 1)
  }
}
```

### Query Value by Rank

To query a value by its rank, we first need to know how to determine which part of the tree the target node resides in:

The following table illustrates the decision logic:

| Left Subtree | Root Node / Current Node | Right Subtree |
| :--- | :--- | :--- |
| Rank $\le$ Size of Left Subtree | Rank $>$ Size of Left Subtree, AND $\le$ Size of Left Subtree + Frequency of Root | Rank $>$ Size of Left Subtree + Frequency of Root |

Note that when recursing into the right subtree, the original `rank` must be adjusted. Recursion is equivalent to searching for the value with a specific rank within the right subtree; to convert the rank to be relative to the right subtree, we must subtract the size of the left subtree and the frequency of the root node from the original `rank`.

You can imagine all nodes as a sorted array or a number line (as shown below):

    1 -> |Nodes in Left Subtree|Root Node|Nodes in Right Subtree| -> n
                               ^
                               Target Rank
                         ⬇ Convert to rank relative to right subtree
    1 -> |Nodes in Right Subtree| -> n
           ^
           Target Rank

The conversion method here is to simply subtract the size of the left subtree and the frequency of the root node from the rank.

```cpp
int _query_val(Node *cur, int rank) {
  // Query the value of the node with the k-th smallest rank
  int less_siz = cur->ch[0] == nullptr ? 0 : cur->ch[0]->siz;
  // less_siz is the size of the left subtree
  if (rank <= less_siz)
    return _query_val(cur->ch[0], rank);
  else if (rank <= less_siz + cur->rep_cnt)
    return cur->val;
  else
    return _query_val(cur->ch[1], rank - less_siz - cur->rep_cnt);  // See above
}
```

### Query Predecessor (First node smaller than val)

Note that a global variable within the class, `q_prev_tmp`, is used here.

This value is only updated when `val` is greater than the current node's value. Therefore, returning this variable effectively returns the last value that was smaller than `val` encountered during the traversal.

```cpp
int _query_prev(Node *cur, int val) {
  if (val <= cur->val) {
    // Still larger than val, search in the left subtree
    if (cur->ch[0] != nullptr) return _query_prev(cur->ch[0], val);
  } else {
    // q_prev_tmp is only updated when entering this else block
    q_prev_tmp = cur->val;
    // Current node is smaller than val, but not necessarily the largest, so search right
    if (cur->ch[1] != nullptr) _query_prev(cur->ch[1], val);
    // Subsequent recursion might not update q_prev_tmp
    // Return this value; it is the last node that entered this else block
    // cur->val
    return q_prev_tmp;
  }
  return NIL;
}
```

### Query Successor (First node larger than val)

This is very similar to the previous operation, just with the comparison operators swapped.

```cpp
int _query_nex(Node *cur, int val) {
  if (val >= cur->val) {
    if (cur->ch[1] != nullptr) return _query_nex(cur->ch[1], val);
  } else {
    q_nex_tmp = cur->val;
    if (cur->ch[0] != nullptr) _query_nex(cur->ch[0], val);
    return q_nex_tmp;
  }
  return NIL;
}
```

## Treap without Rotations (Unrotated Treap)

The operational style of an unrotated Treap makes it inherently suitable for maintaining sequences, persistence, and other features.

**Unrotated Treap**, also known as a Split-Merge Treap, has only two core operations: **Split** and **Merge**. Through these two operations, it is often more convenient to implement other functionalities compared to a rotated Treap. We will introduce these two operations one by one below.

???+ note "Note"
    When discussing unrotated Treaps, one should mention **FHQ-Treap** (by Fan Haoqiang). It is a persistent, unrotated Treap that supports range operations. For more details, please refer to the "Fan Haoqiang on Data Structures" presentation.

### Split

#### Split by Value

The split process accepts two parameters: the root pointer `cur` and the key value `key`. The result is the splitting of the Treap pointed to by the root into two Treaps: the first Treap contains all nodes with values (`val`) less than or equal to `key`, and the second Treap contains all nodes with values greater than `key`.

The process first checks if `key` is less than the value of `cur`. If it is, it means `cur` and its entire right subtree are greater than `key`, belonging to the second Treap. Of course, there might be a portion of the left subtree that is also greater than `key`, so we must continue to recursively split the left subtree. We take the part of the left subtree that is greater than `key` and make it the left child of `cur`, ensuring that all nodes in the resulting `cur` subtree are greater than `key`.

Correspondingly, if `key` is greater than or equal to the value of `cur`, it means the entire left subtree of `cur` and `cur` itself are less than or equal to `key`, belonging to the first Treap. Furthermore, the right subtree of `cur` might also contain nodes less than or equal to `key`, so we need to continue to recursively split the right subtree. We take the part of the right subtree that is less than or equal to `key` and make it the right child of `cur`, ensuring that all nodes in the resulting `cur` subtree are less than or equal to `key`.

The figure below shows the case of splitting by value when the value of `cur` is less than or equal to `key`. [^ref1]

![Split by Value](./images/treap-none-rot-split-by-val.svg)

```cpp
pair<Node *, Node *> split(Node *cur, int key) {
  if (cur == nullptr) return {nullptr, nullptr};
  if (cur->val <= key) {
    // cur and its left subtree belong to the first split tree
    auto temp = split(cur->ch[1], key);
    // However, part of its right subtree might also be smaller than key
    cur->ch[1] = temp.first;
    // Extract the part smaller than key as cur's right subtree, making cur < key
    // The remaining right subtree becomes the second treap after splitting
    cur->upd_siz();
    // Update size after splitting
    return {cur, temp.second};
  } else {
    // Same as above
    auto temp = split(cur->ch[0], key);
    cur->ch[0] = temp.second;
    cur->upd_siz();
    return {temp.first, cur};
  }
}
```

#### Split by Rank

Compared to splitting by value, this operation is more similar to querying a value by rank in a rotated Treap (where the rank of a node is the number of nodes in the tree with values smaller than it + 1):

This function accepts two parameters, the node pointer `cur` and the rank `rk`, and returns three Treaps after splitting.

In this result, every node in the first Treap has a rank less than `rk`, the second Treap has a rank equal to `rk` (and contains only one node, as there cannot be multiple nodes with the same rank; if there were, they would be handled by the `cnt` field in the `Node` struct), and the third Treap contains nodes with ranks greater than `rk`.

The key to this operation lies in determining which part of the tree contains the node whose rank equals `rk`, which is a crucial part of the rank-based query in a rotated Treap, as explained in detail previously.

Furthermore, the recursive part of this operation is very similar to splitting by value, so it will not be repeated here.

```cpp
tuple<Node *, Node *, Node *> split_by_rk(Node *cur, int rk) {
  if (cur == nullptr) return {nullptr, nullptr, nullptr};
  int ls_siz = cur->ch[0] == nullptr ? 0 : cur->ch[0]->siz;
  if (rk <= ls_siz) {
    // Nodes with rank equal to rk are in the left subtree
    Node *l, *mid, *r;
    tie(l, mid, r) = split_by_rk(cur->ch[0], rk);
    cur->ch[0] = r;  // Ranks in the returned third treap are all greater than rk
    // After setting cur's left subtree to r, all nodes in cur have rank > rk
    cur->upd_siz();
    return {l, mid, cur};
  } else if (rk <= ls_siz + cur->cnt) {
    // The current node has rank equal to rk
    Node *lt = cur->ch[0];
    Node *rt = cur->ch[1];
    cur->ch[0] = cur->ch[1] = nullptr;
    // The second treap after splitting has only one node, set its subtree to null
    return {lt, cur, rt};
  } else {
    // Nodes with rank equal to rk are in the right subtree
    // Recursive process is the same as above
    Node *l, *mid, *r;
    tie(l, mid, r) = split_by_rk(cur->ch[1], rk - ls_siz - cur->cnt);
    cur->ch[1] = l;
    cur->upd_siz();
    return {cur, mid, r};
  }
}
```

### Merge

The merge process accepts two parameters: the root pointer `u` of the left Treap and the root pointer `v` of the right Treap. It must satisfy the condition that all node values in `u` are less than or equal to all node values in `v`. Generally, the two Treaps being merged are those that were split from a single Treap, so it is easy to satisfy the condition that all node values in `u` are less than those in `v`.

In a rotated Treap, we use rotation operations to maintain the heap property of `priority` while preserving the binary search tree property. In an unrotated Treap, we use merging to achieve the same effect.

Since the two Treaps are already ordered, we only need to consider which tree to "place on top" and which to "place below" during the merge, i.e., determining which tree becomes the subtree of the other. Obviously, according to the heap property, we need to place the one with the smaller `priority` on top (we use a min-heap here).

At the same time, we must satisfy the binary search tree property. Therefore, if the `priority` of the root of `u` is smaller than that of `v`, then `u` becomes the new root, and because `v` has larger values than `u`, it should be merged with the right subtree of `u`. Conversely, `v` becomes the new root, and because `u` has smaller values than `v`, it is merged with the left subtree of `v`.

```cpp
Node *merge(Node *u, Node *v) {
  // The two input trees already satisfy the BST property
  // And all values in u are < all values in v
  // Maintain heap property during merge
  // Using a min-heap here
  if (u == nullptr && v == nullptr) return nullptr;
  if (u != nullptr && v == nullptr) return u;
  if (v != nullptr && u == nullptr) return v;

  if (u->prio < v->prio) {
    // u has smaller priority, so u should be the parent
    u->ch[1] = merge(u->ch[1], v);
    // Since v > u, make v the right child of u
    u->upd_siz();
    return u;
  } else {
    // v has smaller priority, so v should be the parent
    v->ch[0] = merge(u, v->ch[0]);
    // u < v, so the recursive parameters are set accordingly
    v->upd_siz();
    return v;
  }
}
```

### Insertion

In an unrotated Treap, basic operations such as insertion, deletion, and querying rank by value can be implemented using either standard binary search tree methods or by using split and merge. Generally, using split and merge is more concise, though it may be slightly slower [^ref2]. To help better understand the unrotated Treap, all operations below are implemented using split and merge.

When implementing the insertion operation, we utilize the properties of the split operation. Specifically, nodes with values less than or equal to `val` are split into the first Treap.

Thus, suppose we split the current Treap based on `val`. We obtain two trees that satisfy the following conditions:

$$
\begin{aligned}
T_1 &\le val\\
T_2 &> val
\end{aligned}
$$

Where $T_1$ represents the set of nodes split into the first Treap, and $T_2$ represents the second.

If we then continue to split $T_1$ based on `val - 1`, we obtain two trees that satisfy the following conditions:

$$
\begin{gathered}
T_{1\ \text{left}} \le val - 1\\
T_{1\ \text{right}} > val - 1 \ \And \ T_{1\ \text{right}} \le val
\end{gathered}
$$

Where $T_{1\ \text{left}}$ represents the set of nodes split into the first Treap after splitting $T_1$, and $T_{1\ \text{right}}$ represents the second. In the equation above, the condition $\And \ T_{1\ \text{right}} \le val$ in the latter part comes from the condition $T_1 \le val$ satisfied by $T_1$.

It is not difficult to see that as long as `val` and the node values are integers (which is the case in most usage scenarios), there is only one node that satisfies the condition of $T_{1\ \text{right}}$, which is the node whose value equals `val`.

During insertion, if we find that a node satisfying $T_{1\ \text{right}}$ exists, we can simply increment its frequency count; otherwise, we create a new node.

Note that after splitting the tree, we must use the merge operation to "glue" it back together so it can be used again. Also, be aware that the order of parameters in the merge operation is strict: all node values in the first tree must be less than those in the second.

```cpp
void insert(int val) {
  auto temp = split(root, val);
  // Split the tree into two based on val
  // Note: split implementation puts subtrees equal to val in the left tree
  auto l_tr = split(temp.first, val - 1);
  // l_tr's left subtree <= val - 1; if = val exists, it's in the right subtree
  Node *new_node;
  if (l_tr.second == nullptr) {
    // Create new node if it doesn't exist, otherwise increment frequency
    new_node = new Node(val);
  } else {
    l_tr.second->cnt++;
    l_tr.second->upd_siz();
  }
  Node *l_tr_combined =
      merge(l_tr.first, l_tr.second == nullptr ? new_node : l_tr.second);
  // Merge T_1 left and T_1 right
  root = merge(l_tr_combined, temp.second);
  // Merge T_1 and T_2
}
```

### Deletion

The deletion operation uses a method similar to insertion: find the node with a value equal to $\textit{val}$ and remove it.

```cpp
void del(int val) {
  auto temp = split(root, val);
  auto l_tr = split(temp.first, val - 1);
  if (l_tr.second->cnt > 1) {
    // If frequency > 1, simply decrement
    l_tr.second->cnt--;
    l_tr.second->upd_siz();
    l_tr.first = merge(l_tr.first, l_tr.second);
  } else {
    if (temp.first == l_tr.second) {
      // If T_1 only contains this node, set to null to mark as deleted
      temp.first = nullptr;
    }
    delete l_tr.second;
    l_tr.second = nullptr;
  }
  root = merge(l_tr.first, temp.second);
}
```

### Query Rank by Value

The rank is defined as the number of nodes with values smaller than the given value plus 1. Therefore, we split the current tree based on $\textit{val} - 1$. The first tree resulting from the split satisfies:

$$
T_1 \le val - 1
$$

If the values in the tree and $\textit{val}$ are integers, then $T_1$ contains all nodes with values strictly less than $\textit{val}$.

```cpp
int qrank_by_val(Node* cur, int val) {
  auto temp = split(cur, val - 1);
  int ret = (temp.first == nullptr ? 0 : temp.first->siz) + 1;  // +1 by definition
  root = merge(temp.first, temp.second);  // Re-attach after splitting
  return ret;
}
```

### Query Value by Rank

After calling the `split_by_rk()` function, it returns three split treaps. The second treap contains exactly one node whose rank is equal to $\textit{rk}$, so we simply return the $\textit{val}$ of this node.

```cpp
int qval_by_rank(Node *cur, int rk) {
  Node *l, *mid, *r;
  tie(l, mid, r) = split_by_rk(cur, rk);
  int ret = mid->val;
  root = merge(merge(l, mid), r);
  return ret;
}
```

### Query Predecessor (Largest Value Smaller than val)

This problem can be transformed into finding the node with the largest rank among all nodes with values smaller than $\textit{val}$. We split the treap based on $\textit{val}-1$. All nodes in the first returned treap have values strictly less than $\textit{val}$. We then call `qval_by_rank()` to find the node with the largest value in this tree.

```cpp
int qprev(int val) {
  auto temp = split(root, val - 1);
  // temp.first is the subtree with values < val
  int ret = qval_by_rank(temp.first, temp.first->siz);
  // Query the largest value among all nodes smaller than val
  root = merge(temp.first, temp.second);
  return ret;
}
```

### Query Successor (Smallest Value Larger than val)

Similar to the previous operation, this can be transformed into finding the node with the smallest rank among all nodes with values larger than $\textit{val}$. After splitting based on $\textit{val}$, all nodes in the second returned treap have values strictly greater than $\textit{val}$.

Then, we query the value of the node with rank 1 in this tree (which is the node with the smallest value), successfully finding the first node larger than $\textit{val}$.

```cpp
int qnex(int val) {
  auto temp = split(root, val);
  int ret = qval_by_rank(temp.second, 1);
  // Query the smallest value among all nodes larger than val
  root = merge(temp.first, temp.second);
  return ret;
}
```

### Build

Converting a sequence $\{a_n\}$ of $n$ nodes into a treap.

One can naively insert these $n$ nodes one by one. Each time a node with value $v$ is inserted, the entire treap is split into two parts (values $\le v$ and values $> v$) based on $v$. Then, a new node with value $v$ is created, and the two parts are merged with the new node in ascending order. The time complexity for a single insertion is $O(\log n)$, and the total time complexity is $O(n\log n)$.

In some problems, there may be multiple operations involving inserting an ordered sequence, which requires building the tree in $O(n)$ time.

Method 1: During recursive construction, select the midpoint of the current interval as the root of the subtree and assign appropriate priority values to each node to ensure the heap property. This guarantees a tree height of $O(\log n)$.

Method 2: During recursive construction, select the midpoint of the current interval as the root and assign a random priority to each node. This guarantees a tree height of $O(\log n)$, though it does not strictly satisfy the heap property. This is still correct because the priorities in a non-rotating treap are used to randomize the `merge` operation rather than to guarantee the tree height.

Method 3: Observe that a treap is a Cartesian tree. Use the $O(n)$ construction method for Cartesian trees by maintaining the right chain with a monotonic stack.

### Interval Operations on Non-Rotating Treap

#### Build

A major advantage of the non-rotating treap over the rotating treap is its ability to implement various interval operations. Below, we use the [template problem](https://loj.ac/problem/105) of the "Artistic Balanced Tree" to introduce interval operations on a treap.

> You need to write a data structure (refer to the problem title) to maintain an ordered sequence.
>
> It must provide the following operations: reverse an interval. For example, if the original sequence is $5\ 4\ 3\ 2\ 1$ and the interval to reverse is $[2, 4]$, the result is $5\ 2\ 3\ 4\ 1$.
> For $100\%$ of the data, $1 \le n$ (initial interval length), $m$ (number of reversals) $\le 10^5$.

This problem requires interval reversal. First, consider how to build the tree to represent the initial interval.

We simply insert the indices of the interval into the treap sequentially. In this way, an in-order traversal (traverse left subtree, then current node, then right subtree) yields the interval [^ref3].

We know that in a naive Binary Search Tree, inserting nodes in increasing order results in a long chain, and an in-order traversal naturally yields the interval.

<div align=center>
  <img style="width: 50%; " src="../images/treap-search-tree-chain.svg" >
</div>

As shown in the figure above, inserting nodes in the order $1\ 2\ 3\ 4\ 5$ into a naive search tree results in $1\ 2\ 3\ 4\ 5$ during an in-order traversal.

However, in a treap, after inserting nodes in increasing order, the tree structure is adjusted based on $\textit{priority}$ during the merge operation. How can we ensure that the in-order traversal still outputs the correct sequence?

You can refer to the [monotonic stack construction method for Cartesian trees](./cartesian-tree.md) to understand this.

Let the newly inserted node be $\textit{u}$.

First, because nodes are inserted in increasing order, each newly inserted node will definitely be connected to the right chain of the treap (the chain formed by traversing from the root to the right child).

Starting from the root, the priorities of nodes on the right chain are increasing (min-heap). We can find the first node on the right chain whose $\textit{priority}$ is greater than $\textit{u}$, call this node $\textit{v}$, and replace it with $\textit{u}$.

Since $\textit{u}$ is greater than all other nodes currently in the tree, we need to make $\textit{v}$ and its subtree the left child of $\textit{u}$. At this point, $\textit{u}$ has no right child.

It can be observed that in an in-order traversal, $\textit{u}$ is always the last node visited (because $\textit{u}$ is the last node in the right chain, and in an in-order traversal, the right subtree is visited last).

The figure below shows the changes when inserting node 5 into a treap that already contains nodes 1–4 in increasing order. This figure helps in understanding the process of inserting in increasing order.

![Inserting a Node](./images/treap-none-rot-seg-build.svg)

#### Interval Reversal

To reverse the interval $[l, r]$, the basic idea is to split the tree into three intervals: $[1, l - 1]$, $[l, r]$, and $[r + 1, n]$, and then reverse the middle part $[l, r]$ [^ref3].

The specific reversal operation involves swapping the left and right children of every node in the subtree representing the interval. The figure below shows the treap after reversing intervals $[3, 4]$ and $[3, 5]$ from the previous figure.

![Range Reversal](./images/treap-none-rot-seg-flip-ex.svg)

Note that if we perform the reversal this way, we would need to swap $r - l$ nodes for every reversal of $[l, r]$. Such frequent operations clearly cannot satisfy the $10^5$ data constraint. The $O(n \times \log_2 n)$ complexity for a single reversal is even worse than a brute-force approach (because besides the linear time to swap nodes, we also spend $O(\log_2 n)$ time to locate the nodes).

Observing the problem requirements, we realize that since we only need to output the final sequence, we don't need to perform the swaps immediately. Thus, we can use a lazy tag, commonly used in segment trees, to optimize the complexity. When swapping, we simply mark the parent node, indicating that all left and right children in this subtree need to be swapped.

In a segment tree, we typically push down lazy tags during updates and queries. This is because the range we want to update/query may not coincide with the range covered by the lazy tag, so we must push down the tag to ensure the values are correct.

The same applies to a non-rotating treap. Specifically, we split the treap into the three trees mentioned above, apply the lazy tag to the middle tree, and then merge them. Since the interval we want to reverse may not coincide with the interval represented by the lazy tag, we must push down the tag during the split. Furthermore, since split and merge operations change the nodes and their associated tags, we must also push down the lazy tag before merging.

In other words, when split or merge operations change the tree structure, tags should be pushed down before modifying the left and right child information. If we modify the child information first, we lose the target for pushing down the tag [^ref4].

<!-- TODO: Add a figure explaining why tags need to be pushed down during split and merge -->

The following is the code explanation, referencing [^ref3].

Since most operations in interval manipulation are the same as in a standard non-rotating treap, we only explain the parts that differ.

#### Push Down Tag

Note that the lazy tag here indicates that the left and right children of every node in this subtree need to be swapped. If the current node's children also have lazy tags, the two reversals cancel each other out. If the children do not need to be reversed, the lazy tag must be pushed down to them.

```cpp
// pushdown is a Node member function; to_rev is the lazy tag
void pushdown() {
  swap(ch[0], ch[1]);
  if (ch[0] != nullptr) ch[0]->to_rev ^= 1;
  if (ch[1] != nullptr) ch[1]->to_rev ^= 1;
  to_rev = false;
}

void check_tag() {
  if (to_rev) pushdown();
}
```

#### Split

Note that in this problem, due to the reversal operation, the $\textit{val}$ in the treap no longer satisfies the Binary Search Tree property (see the figure in the Interval Reversal section), so we cannot decide whether to recurse into the left or right subtree based on $\textit{val}$.

Therefore, the split here is more similar to splitting by rank in a standard non-rotating treap; we decide based on the size of the current tree, i.e., based on the position of the current node in the tree.

The first treap returned contains nodes whose ranks are all less than or equal to $\textit{sz}$, while the second treap contains nodes whose ranks are all greater than $\textit{sz}$.

```cpp
#define siz(_) (_ == nullptr ? 0 : _->siz)

pair<Node*, Node*> split(Node* cur, int sz) {
  // Judge based on tree size
  if (cur == nullptr) return {nullptr, nullptr};
  cur->check_tag();
  // Push down before splitting
  if (sz <= siz(cur->ch[0])) {
    auto temp = split(cur->ch[0], sz);
    cur->ch[0] = temp.second;
    cur->upd_siz();
    return {temp.first, cur};
  } else {
    auto temp =
        split(cur->ch[1],
              sz - siz(cur->ch[0]) -
                  1);  // This conversion is explained in "Query value by rank" for rotating treaps
    cur->ch[1] = temp.first;
    cur->upd_siz();
    return {cur, temp.second};
  }
}
```

#### Merge

The only thing to note is to push down the lazy tag before merging.

```cpp
Node *merge(Node *sm, Node *bg) {
  // small, big
  if (sm == nullptr && bg == nullptr) return nullptr;
  if (sm != nullptr && bg == nullptr) return sm;
  if (sm == nullptr && bg != nullptr) return bg;
  sm->check_tag(), bg->check_tag();
  if (sm->prio < bg->prio) {
    sm->ch[1] = merge(sm->ch[1], bg);
    sm->upd_siz();
    return sm;
  } else {
    bg->ch[0] = merge(sm, bg->ch[0]);
    bg->upd_siz();
    return bg;
  }
}
```

#### Interval Reversal

As introduced earlier, split the tree into $[1, l - 1]$, $[l, r]$, and $[r + 1, n]$, apply the tag to the middle interval, and then merge them back.

```cpp
void seg_rev(int l, int r) {
  // less and more are relative to l
  auto less = split(root, l - 1);
  // All nodes <= l - 1 will be in the left subtree of less
  auto more = split(less.second, r - l + 1);
  // Range of the first r - l + 1 elements starting from l
  more.first->to_rev = true;
  root = merge(less.first, merge(more.first, more.second));
}
```

#### In-order Traversal Printing

Be careful to push down the tag during printing.

```cpp
void print(Node* cur) {
  if (cur == nullptr) return;
  cur->check_tag();
  // In-order traversal: left subtree, then self, then right subtree
  print(cur->ch[0]);
  cout << cur->val << " ";
  print(cur->ch[1]);
}
```

## Complete Code

### Rotational Treap

#### Pointer Implementation

??? note "Complete Code"
    The following is the complete version of the code explained above, serving as a template for a standard balanced binary search tree.
    
    ```cpp
    // author: (ttzytt)[ttzytt.com]
    #include <cstdint>
    #include <cstdio>
    #include <cstdlib>
    using namespace std;
    
    struct Node {
      Node *ch[2];
      int val, rank;
      int rep_cnt;
      int siz;
    
      Node(int val) : val(val), rep_cnt(1), siz(1) {
        ch[0] = ch[1] = nullptr;
        rank = rand();
      }
    
      void upd_siz() {
        siz = rep_cnt;
        if (ch[0] != nullptr) siz += ch[0]->siz;
        if (ch[1] != nullptr) siz += ch[1]->siz;
      }
    };
    
    class Treap {
     private:
      Node *root;
    
      constexpr static int NIL = -1;  // Indicates the queried value does not exist
    
      enum rot_type { LF = 1, RT = 0 };
    
      int q_prev_tmp = 0, q_nex_tmp = 0;
    
      void _rotate(Node *&cur, rot_type dir) {  // 0 for right rotation, 1 for left rotation
        Node *tmp = cur->ch[dir];
        cur->ch[dir] = tmp->ch[!dir];
        tmp->ch[!dir] = cur;
        cur->upd_siz(), tmp->upd_siz();
        cur = tmp;
      }
    
      void _insert(Node *&cur, int val) {
        if (cur == nullptr) {
          cur = new Node(val);
          return;
        } else if (val == cur->val) {
          cur->rep_cnt++;
          cur->siz++;
        } else if (val < cur->val) {
          _insert(cur->ch[0], val);
          if (cur->ch[0]->rank < cur->rank) {
            _rotate(cur, RT);
          }
          cur->upd_siz();
        } else {
          _insert(cur->ch[1], val);
          if (cur->ch[1]->rank < cur->rank) {
            _rotate(cur, LF);
          }
          cur->upd_siz();
        }
      }
    
      void _del(Node *&cur, int val) {
        if (val > cur->val) {
          _del(cur->ch[1], val);
          cur->upd_siz();
        } else if (val < cur->val) {
          _del(cur->ch[0], val);
          cur->upd_siz();
        } else {
          if (cur->rep_cnt > 1) {
            cur->rep_cnt--, cur->siz--;
            return;
          }
          uint8_t state = 0;
          state |= (cur->ch[0] != nullptr);
          state |= ((cur->ch[1] != nullptr) << 1);
          // 00: no children, 01: left only, 10: right only, 11: both
          Node *tmp = cur;
          switch (state) {
            case 0:
              delete cur;
              cur = nullptr;
              break;
            case 1:  // Left child only
              cur = tmp->ch[0];
              delete tmp;
              break;
            case 2:  // Right child only
              cur = tmp->ch[1];
              delete tmp;
              break;
            case 3:
              rot_type dir = cur->ch[0]->rank < cur->ch[1]->rank ? RT : LF;
              _rotate(cur, dir);
              _del(cur->ch[!dir], val);
              cur->upd_siz();
              break;
          }
        }
      }
    
      int _query_rank(Node *cur, int val) {
        int less_siz = cur->ch[0] == nullptr ? 0 : cur->ch[0]->siz;
        if (val == cur->val)
          return less_siz + 1;
        else if (val < cur->val) {
          if (cur->ch[0] != nullptr)
            return _query_rank(cur->ch[0], val);
          else
            return 1;
        } else {
          if (cur->ch[1] != nullptr)
            return less_siz + cur->rep_cnt + _query_rank(cur->ch[1], val);
          else
            return cur->siz + 1;
        }
      }
    
      int _query_val(Node *cur, int rank) {
        int less_siz = cur->ch[0] == nullptr ? 0 : cur->ch[0]->siz;
        if (rank <= less_siz)
          return _query_val(cur->ch[0], rank);
        else if (rank <= less_siz + cur->rep_cnt)
          return cur->val;
        else
          return _query_val(cur->ch[1], rank - less_siz - cur->rep_cnt);
      }
    
      int _query_prev(Node *cur, int val) {
        if (val <= cur->val) {
          if (cur->ch[0] != nullptr) return _query_prev(cur->ch[0], val);
        } else {
          q_prev_tmp = cur->val;
          if (cur->ch[1] != nullptr) _query_prev(cur->ch[1], val);
          return q_prev_tmp;
        }
        return NIL;
      }
    
      int _query_nex(Node *cur, int val) {
        if (val >= cur->val) {
          if (cur->ch[1] != nullptr) return _query_nex(cur->ch[1], val);
        } else {
          q_nex_tmp = cur->val;
          if (cur->ch[0] != nullptr) _query_nex(cur->ch[0], val);
          return q_nex_tmp;
        }
        return NIL;
      }
    
     public:
      void insert(int val) { _insert(root, val); }
    
      void del(int val) { _del(root, val); }
    
      int query_rank(int val) { return _query_rank(root, val); }
    
      int query_val(int rank) { return _query_val(root, rank); }
    
      int query_prev(int val) { return _query_prev(root, val); }
    
      int query_nex(int val) { return _query_nex(root, val); }
    };
    
    Treap tr;
    
    int main() {
      srand(0);
      int t;
      scanf("%d", &t);
      while (t--) {
        int mode;
        int num;
        scanf("%d%d", &mode, &num);
        switch (mode) {
          case 1:
            tr.insert(num);
            break;
          case 2:
            tr.del(num);
            break;
          case 3:
            printf("%d\n", tr.query_rank(num));
            break;
          case 4:
            printf("%d\n", tr.query_val(num));
            break;
          case 5:
            printf("%d\n", tr.query_prev(num));
            break;
          case 6:
            printf("%d\n", tr.query_nex(num));
            break;
        }
      }
    }
    ```

#### Array Implementation

The following is the template code for a standard balanced binary search tree from BZOJ, implemented using arrays.

??? note "Complete Code"
    ```cpp
    #include <iostream>

    constexpr int MAXN = 100005;
    constexpr int INF = 1 << 30;

    int n;

    struct treap {  // Maintain as a data structure for direct use
      int l[MAXN], r[MAXN], val[MAXN], rnd[MAXN], size_[MAXN], w[MAXN];
      int sz, ans, rt;

      void pushup(int x) { size_[x] = size_[l[x]] + size_[r[x]] + w[x]; }

      void lrotate(int &k) {
        int t = r[k];
        r[k] = l[t];
        l[t] = k;
        size_[t] = size_[k];
        pushup(k);
        k = t;
      }

      void rrotate(int &k) {
        int t = l[k];
        l[k] = r[t];
        r[t] = k;
        size_[t] = size_[k];
        pushup(k);
        k = t;
      }

      void insert(int &k, int x) {  // Insertion
        if (!k) {
          sz++;
          k = sz;
          size_[k] = 1;
          w[k] = 1;
          val[k] = x;
          rnd[k] = rand();
          return;
        }
        size_[k]++;
        if (val[k] == x) {
          w[k]++;
        } else if (val[k] < x) {
          insert(r[k], x);
          if (rnd[r[k]] < rnd[k]) lrotate(k);
        } else {
          insert(l[k], x);
          if (rnd[l[k]] < rnd[k]) rrotate(k);
        }
      }

      bool del(int &k, int x) {  // Node deletion
        if (!k) return false;
        if (val[k] == x) {
          if (w[k] > 1) {
            w[k]--;
            size_[k]--;
            return true;
          }
          if (l[k] == 0 || r[k] == 0) {
            k = l[k] + r[k];
            return true;
          } else if (rnd[l[k]] < rnd[r[k]]) {
            rrotate(k);
            return del(k, x);
          } else {
            lrotate(k);
            return del(k, x);
          }
        } else if (val[k] < x) {
          bool succ = del(r[k], x);
          if (succ) size_[k]--;
          return succ;
        } else {
          bool succ = del(l[k], x);
          if (succ) size_[k]--;
          return succ;
        }
      }

      int queryrank(int k, int x) {
        if (!k) return 0;
        if (val[k] == x)
          return size_[l[k]] + 1;
        else if (x > val[k]) {
          return size_[l[k]] + w[k] + queryrank(r[k], x);
        } else
          return queryrank(l[k], x);
      }

      int querynum(int k, int x) {
        if (!k) return 0;
        if (x <= size_[l[k]])
          return querynum(l[k], x);
        else if (x > size_[l[k]] + w[k])
          return querynum(r[k], x - size_[l[k]] - w[k]);
        else
          return val[k];
      }

      void querypre(int k, int x) {
        if (!k) return;
        if (val[k] < x)
          ans = k, querypre(r[k], x);
        else
          querypre(l[k], x);
      }

      void querysub(int k, int x) {
        if (!k) return;
        if (val[k] > x)
          ans = k, querysub(l[k], x);
        else
          querysub(r[k], x);
      }
    } T;

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      srand(123);
      cin >> n;
      int opt, x;
      for (int i = 1; i <= n; i++) {
        cin >> opt >> x;
        if (opt == 1)
          T.insert(T.rt, x);
        else if (opt == 2)
          T.del(T.rt, x);
        else if (opt == 3) {
          cout << T.queryrank(T.rt, x) << '\n';
        } else if (opt == 4) {
          cout << T.querynum(T.rt, x) << '\n';
        } else if (opt == 5) {
          T.ans = 0;
          T.querypre(T.rt, x);
          cout << T.val[T.ans] << '\n';
        } else if (opt == 6) {
          T.ans = 0;
          T.querysub(T.rt, x);
          cout << T.val[T.ans] << '\n';
        }
      }
      return 0;
    }
    ```

### Non-rotational Treap (FHQ Treap)

#### Pointer Implementation

??? note "Complete Code"
    The following is the complete version of the code explained above, serving as a template for a standard balanced binary search tree.
    
    ```cpp
    
    // author: (ttzytt)[ttzytt.com]
    #include <cstdio>
    #include <cstdlib>
    #include <ctime>
    #include <tuple>
    using namespace std;
    
    struct Node {
      Node *ch[2];
      int val, prio;
      int cnt;
      int siz;
    
      Node(int _val) : val(_val), cnt(1), siz(1) {
        ch[0] = ch[1] = nullptr;
        prio = rand();
      }
    
      Node(Node *_node) {
        val = _node->val, prio = _node->prio, cnt = _node->cnt, siz = _node->siz;
      }
    
      void upd_siz() {
        siz = cnt;
        if (ch[0] != nullptr) siz += ch[0]->siz;
        if (ch[1] != nullptr) siz += ch[1]->siz;
      }
    };
    
    struct none_rot_treap {
    #define _3 second.second
    #define _2 second.first
      Node *root;
    
      pair<Node *, Node *> split(Node *cur, int key) {
        if (cur == nullptr) return {nullptr, nullptr};
        if (cur->val <= key) {
          auto temp = split(cur->ch[1], key);
          cur->ch[1] = temp.first;
          cur->upd_siz();
          return {cur, temp.second};
        } else {
          auto temp = split(cur->ch[0], key);
          cur->ch[0] = temp.second;
          cur->upd_siz();
          return {temp.first, cur};
        }
      }
    
      tuple<Node *, Node *, Node *> split_by_rk(Node *cur, int rk) {
        if (cur == nullptr) return {nullptr, nullptr, nullptr};
        int ls_siz = cur->ch[0] == nullptr ? 0 : cur->ch[0]->siz;
        if (rk <= ls_siz) {
          Node *l, *mid, *r;
          tie(l, mid, r) = split_by_rk(cur->ch[0], rk);
          cur->ch[0] = r;
          cur->upd_siz();
          return {l, mid, cur};
        } else if (rk <= ls_siz + cur->cnt) {
          Node *lt = cur->ch[0];
          Node *rt = cur->ch[1];
          cur->ch[0] = cur->ch[1] = nullptr;
          return {lt, cur, rt};
        } else {
          Node *l, *mid, *r;
          tie(l, mid, r) = split_by_rk(cur->ch[1], rk - ls_siz - cur->cnt);
          cur->ch[1] = l;
          cur->upd_siz();
          return {cur, mid, r};
        }
      }
    
      Node *merge(Node *u, Node *v) {
        if (u == nullptr && v == nullptr) return nullptr;
        if (u != nullptr && v == nullptr) return u;
        if (v != nullptr && u == nullptr) return v;
        if (u->prio < v->prio) {
          u->ch[1] = merge(u->ch[1], v);
          u->upd_siz();
          return u;
        } else {
          v->ch[0] = merge(u, v->ch[0]);
          v->upd_siz();
          return v;
        }
      }
    
      void insert(int val) {
        auto temp = split(root, val);
        auto l_tr = split(temp.first, val - 1);
        Node *new_node;
        if (l_tr.second == nullptr) {
          new_node = new Node(val);
        } else {
          l_tr.second->cnt++;
          l_tr.second->upd_siz();
        }
        Node *l_tr_combined =
            merge(l_tr.first, l_tr.second == nullptr ? new_node : l_tr.second);
        root = merge(l_tr_combined, temp.second);
      }
    
      void del(int val) {
        auto temp = split(root, val);
        auto l_tr = split(temp.first, val - 1);
        if (l_tr.second->cnt > 1) {
          l_tr.second->cnt--;
          l_tr.second->upd_siz();
          l_tr.first = merge(l_tr.first, l_tr.second);
        } else {
          if (temp.first == l_tr.second) {
            temp.first = nullptr;
          }
          delete l_tr.second;
          l_tr.second = nullptr;
        }
        root = merge(l_tr.first, temp.second);
      }
    
      int qrank_by_val(Node *cur, int val) {
        auto temp = split(cur, val - 1);
        int ret = (temp.first == nullptr ? 0 : temp.first->siz) + 1;
        root = merge(temp.first, temp.second);
        return ret;
      }
    
      int qval_by_rank(Node *cur, int rk) {
        Node *l, *mid, *r;
        tie(l, mid, r) = split_by_rk(cur, rk);
        int ret = mid->val;
        root = merge(merge(l, mid), r);
        return ret;
      }
    
      int qprev(int val) {
        auto temp = split(root, val - 1);
        int ret = qval_by_rank(temp.first, temp.first->siz);
        root = merge(temp.first, temp.second);
        return ret;
      }
    
      int qnex(int val) {
        auto temp = split(root, val);
        int ret = qval_by_rank(temp.second, 1);
        root = merge(temp.first, temp.second);
        return ret;
      }
    };
    
    none_rot_treap tr;
    
    int main() {
      srand(time(nullptr));
      int t;
      scanf("%d", &t);
      while (t--) {
        int mode;
        int num;
        scanf("%d%d", &mode, &num);
        switch (mode) {
          case 1:
            tr.insert(num);
            break;
          case 2:
            tr.del(num);
            break;
          case 3:
            printf("%d\n", tr.qrank_by_val(tr.root, num));
            break;
          case 4:
            printf("%d\n", tr.qval_by_rank(tr.root, num));
            break;
          case 5:
            printf("%d\n", tr.qprev(num));
            break;
          case 6:
            printf("%d\n", tr.qnex(num));
            break;
        }
      }
    }
    ```

### Interval Operations with Non-rotational Treap

#### Pointer Implementation

??? note "Complete Code"
    The following is the complete version of the code explained above, serving as a template for the "Artistic Balanced Tree" problem.
    
    ```cpp
    
    // author: (ttzytt)[ttzytt.com]
    #include <cstdlib>
    #include <ctime>
    #include <iostream>
    using namespace std;
    
    // Reference: https://www.cnblogs.com/Equinox-Flower/p/10785292.html
    struct Node {
      Node* ch[2];
      int val, prio;
      int cnt;
      int siz;
      bool to_rev = false;  // Reverse every node in this subtree
    
      Node(int _val) : val(_val), cnt(1), siz(1) {
        ch[0] = ch[1] = nullptr;
        prio = rand();
      }
    
      int upd_siz() {
        siz = cnt;
        if (ch[0] != nullptr) siz += ch[0]->siz;
        if (ch[1] != nullptr) siz += ch[1]->siz;
        return siz;
      }
    
      void pushdown() {
        swap(ch[0], ch[1]);
        if (ch[0] != nullptr) ch[0]->to_rev ^= 1;
        // If children also need reversing, two reversals cancel out; otherwise,
        // the tag must be pushed to children
        if (ch[1] != nullptr) ch[1]->to_rev ^= 1;
        to_rev = false;
      }
    
      void check_tag() {
        if (to_rev) pushdown();
      }
    };
    
    struct Seg_treap {
      Node* root;
    #define siz(_) (_ == nullptr ? 0 : _->siz)
    
      pair<Node*, Node*> split(Node* cur, int sz) {
        // Split based on tree size
        if (cur == nullptr) return {nullptr, nullptr};
        cur->check_tag();
        if (sz <= siz(cur->ch[0])) {
          // Left subtree is sufficient
          auto temp = split(cur->ch[0], sz);
          // Left subtree is not fully needed; temp.second is discarded
          cur->ch[0] = temp.second;
          cur->upd_siz();
          return {temp.first, cur};
        } else {
          // Left part plus a portion of the right (including the node itself)
          auto temp = split(cur->ch[1], sz - siz(cur->ch[0]) - 1);
          cur->ch[1] = temp.first;
          cur->upd_siz();
          return {cur, temp.second};
        }
      }
    
      Node* merge(Node* sm, Node* bg) {
        // small, big
        if (sm == nullptr && bg == nullptr) return nullptr;
        if (sm != nullptr && bg == nullptr) return sm;
        if (sm == nullptr && bg != nullptr) return bg;
        sm->check_tag(), bg->check_tag();
        if (sm->prio < bg->prio) {
          sm->ch[1] = merge(sm->ch[1], bg);
          sm->upd_siz();
          return sm;
        } else {
          bg->ch[0] = merge(sm, bg->ch[0]);
          bg->upd_siz();
          return bg;
        }
      }
    
      void insert(int val) {
        auto temp = split(root, val);
        auto l_tr = split(temp.first, val - 1);
        Node* new_node;
        if (l_tr.second == nullptr) new_node = new Node(val);
        Node* l_tr_combined =
            merge(l_tr.first, l_tr.second == nullptr ? new_node : l_tr.second);
        root = merge(l_tr_combined, temp.second);
      }
    
      void seg_rev(int l, int r) {
        // less and more are relative to l
        auto less = split(root, l - 1);
        // All nodes <= l - 1 will be to the left of less
        auto more = split(less.second, r - l + 1);
        // Extract the first r - l + 1 elements starting from l
        more.first->to_rev = true;
        root = merge(less.first, merge(more.first, more.second));
      }
    
      void print(Node* cur) {
        if (cur == nullptr) return;
        cur->check_tag();
        print(cur->ch[0]);
        cout << cur->val << " ";
        print(cur->ch[1]);
      }
    };
    
    Seg_treap tr;
    
    int main() {
      srand(time(nullptr));
      int n, m;
      cin >> n >> m;
      for (int i = 1; i <= n; i++) tr.insert(i);
      while (m--) {
        int l, r;
        cin >> l >> r;
        tr.seg_rev(l, r);
      }
      tr.print(tr.root);
    }
    ```

## Example Problems

[Standard Balanced Tree](https://loj.ac/problem/104)

[Artistic Balanced Tree (Splay)](https://loj.ac/problem/105)

["ZJOI2006" Bookshelf](https://www.luogu.com.cn/problem/P2596)

["NOI2005" Maintain Sequence](https://www.luogu.com.cn/problem/P2042)

[CF 702F T-Shirts](http://codeforces.com/problemset/problem/702/F)

## References and Notes

[^ref1]: The design of this diagram is based on the [Treap entry on Wikipedia](https://en.wikipedia.org/wiki/Treap).

[^ref2]: <https://charleswu.site/archives/1051>

[^ref3]: <https://www.cnblogs.com/Equinox-Flower/p/10785292.html>

[^ref4]: <https://www.luogu.com.cn/blog/85514/fhq-treap-xue-xi-bi-ji>
