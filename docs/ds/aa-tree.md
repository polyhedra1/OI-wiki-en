An AA tree is a balanced binary search tree structure used for efficient storage and retrieval of ordered data. It was introduced by Professor Arne Andersson in his 1993 paper "Balanced search trees made simple", with the design goal of reducing the number of distinct cases considered in red-black trees. AA trees can perform searches, insertions, and deletions in $O(\log N)$ time. Below is an example of an AA tree.

![aa-tree-1](images/aa-tree-1.svg)

An AA tree is a variation of a red-black tree. Unlike red-black trees, red nodes in an AA tree can only be added as right children. This causes AA trees to simulate 2-3 trees rather than 2-3-4 trees, which greatly simplifies maintenance operations. The maintenance algorithms for red-black trees require considering seven different cases to properly balance the tree.

![red-black tree](images/aa-tree-2.svg)

Because red nodes can only be right children, AA trees only need to consider two cases.

![aa-tree](images/aa-tree-3.svg)

## Definition

An AA tree follows the same rules as a red-black tree, with one additional rule: **red nodes cannot appear as left children**.

1. Every node is either red or black.
2. The root node is always black.
3. Leaf nodes (NULL) are always black.
4. Both children of a red node must be black, meaning no two adjacent red nodes can exist.
5. Every path from the root node to a NULL node contains the same number of black nodes.
6. Red nodes can only be right children.

## Balance Maintenance

Each node in an AA tree maintains a **level** field, similar to how each node in a red-black tree maintains a color field ("RED" or "BLACK"). The level constraints satisfy the following 5 conditions:

1. The level of every leaf node is 1.
2. The level of every left child is its parent's level minus 1.
3. The level of every right child is equal to its parent's level or its parent's level minus 1.
4. The level of every right grandchild is strictly less than its grandparent's level.
5. Every node with a level greater than 1 has two children.

![aa-tree-4](images/aa-tree-4.svg)

### Horizontal Link

A link where the child's level is equal to the parent's level is called a **horizontal link**, which is analogous to a red link in a red-black tree. Individual right horizontal links are allowed, but consecutive right horizontal links are not; left horizontal links are not allowed. These restrictions are stricter than those of red-black trees, making the balance maintenance of AA trees much simpler to implement than that of red-black trees.

![aa-tree-5](images/aa-tree-5.svg)

Insertion and deletion operations may temporarily cause an AA tree to lose balance (i.e., violate the AA tree invariants). Restoring balance requires only two different operations: "**skew**" and "**split**". "Skew" right-rotates a subtree containing a left horizontal link to replace it with a subtree containing a right horizontal link. "Split" left-rotates and increases the level to replace a subtree containing two or more consecutive right horizontal links with a subtree containing two fewer consecutive right horizontal links. The implementation of balance-preserving insertions and deletions is greatly simplified by relying on "skew" and "split" operations to modify the tree only when needed, rather than having the caller decide whether to perform a "skew" or "split".

### Split (Left Rotation)

This occurs when a consecutive rightward horizontal chain appears (three consecutive right children belong to the same level, with both node $R$ and node $X$ being red nodes).

At this point, rotate node $T$ to the left, treating nodes with a level less than or equal to this level as a subtree.

1. The right child of the subtree's root becomes the new subtree root;
2. The original subtree root becomes the left child of the new subtree root;
3. The level of the new subtree root is incremented by 1 ($\text{level} + 1$).

![aa-tree-split](images/aa-tree-split.svg)

???+ note "Pseudocode Implementation"
    $$
    \begin{array}{ll}
    1 & \textbf{function } \text{split}(\text{root}) \\
    2 & \qquad \textbf{if } \text{root}\rightarrow\text{right}\rightarrow\text{right}\rightarrow\text{level} == \text{root}\rightarrow\text{level} \\
    3 & \qquad\qquad \text{rotate\_left}(\text{root}) \\
    4 & \textbf{end function}
    \end{array}
    $$

### Skew (Right Rotation)

This occurs when a leftward horizontal chain appears (two consecutive left children belong to the same level).

Rotate node $T$ to the right, treating nodes with a level less than or equal to this level as a subtree.

1. The left child of the subtree's root becomes the new subtree root;
2. The original subtree root becomes the right child of the new subtree root.

![aa-tree-skew](images/aa-tree-skew.svg)

???+ note "Pseudocode Implementation"
    $$
    \begin{array}{ll}
    1 & \textbf{function } \text{skew}(\text{root}) \\
    2 & \qquad \textbf{if } \text{root}\rightarrow\text{left}\rightarrow\text{level} == \text{root}\rightarrow\text{level} \\
    3 & \qquad\qquad \text{rotate\_right}(\text{root}) \\
    4 & \textbf{end function}
    \end{array}
    $$

## Operations on AA Trees

An AA tree is itself a binary search tree, so search operations are identical to those of other binary search trees. Insertion and deletion operations are similar to *AVL* trees: first, insert or delete the key in the tree, then retrace back to the root along the search path, restructuring the tree along the way.

### Insertion

???+ note "Pseudocode Implementation"
    $$
    \begin{array}{ll}
    1 & \textbf{function } \text{insert}(\text{root}, \text{add}) \\
    2 & \qquad \textbf{if } \text{root} == \text{NULL} \\
    3 & \qquad\qquad \text{root} \gets \text{add} \\
    4 & \qquad \textbf{else if } \text{add}\rightarrow\text{key} < \text{root}\rightarrow\text{key} \qquad // use <= if duplicates are allowed \\ 
    5 & \qquad\qquad \text{insert}(\text{root}\rightarrow\text{left}, \text{add}) \\
    6 & \qquad \textbf{else if } \text{add}\rightarrow\text{key} > \text{root}\rightarrow\text{key} \\
    7 & \qquad\qquad \text{insert}(\text{root}\rightarrow\text{right}, \text{add}) \\
    8 & \qquad \textbf{end if} \\
    9 & \qquad \text{// If duplicates are not allowed, skew and split at each level} \\
    10 & \qquad \text{skew}(\text{root}); \\
    11 & \qquad \text{split}(\text{root}); \\
    12 & \textbf{end function}
    \end{array}
    $$

### Deletion

The deletion process is similar to other balanced binary search trees, where the deletion of an internal node is first converted into the deletion of a leaf node. The specific method is to replace the internal node with its closest predecessor or successor node. Since all nodes with a level greater than 1 in an AA tree have two children, the predecessor or successor node will reside at level 1, making the deletion of a level 1 node relatively straightforward.

???+ note "Pseudocode Implementation"
    $$
    \begin{array}{ll}
    1 &  \text{//To rebalance the tree} \\
    2 &  \textbf{if} \ \text{root->left->level} < \text{root->level} -1 \ \textbf{or} \ \text{root->right->level} < \text{root->level} -1 \\
    3 &  \{ \\
    4 & \qquad \textbf{if} \ \text{root->right->level} > \text{--root->level} \\
    5 & \qquad \{ \\
    6 & \qquad\qquad \text{root->right->level} \gets \text{root->level} \\
    7 & \qquad \} \\
    8 & \qquad \text{skew}(\text{root}) \\
    9 & \qquad \text{skew}(\text{root->right}) \\
    10 & \qquad \text{skew}(\text{root->right->right}) \\
    11 & \qquad \text{split}(\text{root}) \\
    12 & \qquad \text{split}(\text{root->right}) \\
    13 &  \} \\
    \end{array}
    $$

## Performance

The performance of AA trees is comparable to that of red-black trees. Although AA trees perform more rotations than red-black trees, the algorithms are simpler, and their overall performance is similar. The performance of red-black trees is more consistent across various scenarios, whereas AA trees tend to be flatter, which gives AA trees slightly faster search speeds.

## References

1. [AA tree - Wikipedia](https://en.wikipedia.org/wiki/AA_tree)
2. [Introduction to AA trees](https://iq.opengenus.org/aa-trees/)
3. [AA tree - Visualization](https://kubokovac.eu/gnarley-trees/AAtree.html)
4. [CMSC 420 Lecture 6: 2-3, Red-black, and AA trees](https://www.cs.umd.edu/class/fall2019/cmsc420-0201/Lects/lect06-aa.pdf)
