## Introduction

Trees in graph theory are structured just like trees in real life, except that when we deal with problems, we are accustomed to placing the root at the top. This data structure looks like an inverted tree, hence the name.

## Definition

A tree without a fixed root node is called an **unrooted tree**. There are several equivalent formal definitions of an unrooted tree:

-   A connected undirected graph with $n$ nodes and $n-1$ edges.

-   An undirected, acyclic, connected graph.

-   An undirected graph with one and only one simple path between any two nodes.

-   A connected graph in which every edge is a bridge.

-   A graph with no cycles such that adding an edge between any two distinct points results in a graph containing a unique cycle.

Based on an unrooted tree, designating a node as the **root** forms a **rooted tree**. A rooted tree is still often represented as an undirected graph, but with defined hierarchical relationships between nodes, as detailed below.

## Tree Definitions

### Applicable to Both Unrooted and Rooted Trees

-   **Forest**: A graph in which each connected component is a tree. By definition, a single tree is also a forest.

-   **Spanning tree**: A spanning subgraph of a connected undirected graph that is also a tree. That is, choosing $n - 1$ edges from the graph's edge set to connect all vertices.

-   **Leaf node (in an unrooted tree)**: A node with a degree of at most $1$.

    ???+ question "Why is it not strictly a degree of $1$?"
        Consider $n = 1$.

-   **Leaf node (in a rooted tree)**: A node with no children.

### Applicable Only to Rooted Trees

-   **Parent node**: For each node except the root, it is defined as the second node on the path from that node to the root.  
    The root node has no parent.
-   **Ancestor**: Any node on the path from a node to the root, excluding the node itself.  
    The set of ancestors of the root node is empty.
-   **Child node**: If $u$ is the parent of $v$, then $v$ is a child node of $u$.  
    The order of child nodes is generally not distinguished, with binary trees being an exception.
-   **Depth of a node**: The number of edges on the path to the root node.
-   **Height of a tree**: The maximum depth of all nodes.
-   **Sibling**: Multiple child nodes sharing the same parent are siblings to each other.
-   **Descendant**: A child node and the descendants of the child node.  
    Alternatively understood as: if $u$ is an ancestor of $v$, then $v$ is a descendant of $u$.

![tree-definition.svg](images/tree-definition.svg)

-   **Subtree**: The subgraph formed by a node after removing the edge connected to its parent.

    ![tree-definition-subtree.svg](images/tree-definition-subtree.svg)

## Special Trees

-   **Chain / Path graph**: A tree in which no node is connected to more than $2$ edges.

-   **Star**: A tree in which there exists a node $u$ such that all nodes other than $u$ are connected to $u$.

-   **Rooted binary tree**: A rooted tree in which each node has at most two children (child nodes). The order of the two child nodes is often distinguished, called the left child node and right child node respectively.  
    In most cases, the term **binary tree** refers to a rooted binary tree.

-   **Full / Proper binary tree**: A binary tree in which the number of children of each node is either 0 or 2. In other words, each node is either a leaf, or both its left and right subtrees are non-empty.

    ![](images/tree-binary-proper.svg)

-   **Complete binary tree**: A binary tree in which the degrees of nodes in only the bottom two layers can be less than 2, and the nodes in the bottom layer are all concentrated in the leftmost consecutive positions of that layer.

    ![](images/tree-binary-complete.svg)

-   **Perfect binary tree**: A binary tree in which all leaf nodes have the same depth, and the number of child nodes for all non-leaf nodes is 2.

    ![](images/tree-binary-perfect.svg)

???+ warning "Warning"
    The Chinese translation for a proper binary tree is not fixed, and the definitions of complete binary trees and full binary trees vary across different textbooks. You should judge based on the context when encountering them.

What OIers refer to as a "full binary tree" mostly means a perfect binary tree.

## Storage

### Recording Parents Only

Use an array `parent[N]` to record the parent node of each node.

This method yields less information and is not convenient for top-down traversal. It is commonly used in bottom-up recurrence problems.

### Adjacency List

-   For an unrooted tree: Allocate a linear list for each node to record all nodes connected to it.
    ```cpp
    std::vector<int> adj[N];
    ```
-   For a rooted tree:
    -   Method 1: If an undirected graph is given, it can still be stored in the above format. The following text will introduce how to distinguish the hierarchical relationship of nodes.
    -   Method 2: If the input data ensures the hierarchical relationship of nodes, this information can be utilized. Allocate a linear list for each node to record all its child nodes; if necessary, its parent node can also be recorded in another array.
        ```cpp
        std::vector<int> children[N];
        int parent[N];
        ```
        Of course, other methods (such as linked lists) can also replace `std::vector`.

### Left-Child Right-Sibling Representation

#### Algorithm

For a rooted tree, there is a simple representation method.

First, determine an arbitrary order for all child nodes of each node.

Then, record two values for each node: its **first child node** `child[u]` and its **next sibling node** `sib[u]`. If there are no child nodes, `child[u]` is empty; if the node is the last child of its parent, `sib[u]` is empty.

#### Implementation

Traversing all child nodes of a node can be implemented as follows.

```cpp
int v = child[u];  // Start from the first child
while (v != EMPTY_NODE) {
  // ...
  // Process child node v
  // ...
  v = sib[v];  // Move to the next child, which is a sibling of v
}
```

It can also be abbreviated as the following form.

```cpp
for (int v = child[u]; v != EMPTY_NODE; v = sib[v]) {
  // ...
  // Process child node v
  // ...
}
```

### Binary Tree

It is necessary to record the left and right child nodes of each node.

???+ note "Implementation"
    ```cpp
    int parent[N];
    int lch[N], rch[N];
    // -- or --
    int child[N][2];
    ```

## Tree Traversal

### DFS on Trees

DFS on a tree is a process of visiting the root node first, and then recursively visiting the subtrees of each child of the root node.

It can be used to find information such as the depth and parent of each node.

### Binary Tree DFS Traversal

#### Pre-order Traversal

![preorder](images/tree-basic-preorder.svg)

Traverse the binary tree in the order of **Root, Left, Right**.

???+ note "Implementation"
    ```cpp
    void preorder(BiTree* root) {
      if (root) {
        cout << root->key << " ";
        preorder(root->left);
        preorder(root->right);
      }
    }
    ```

#### In-order Traversal

![inorder](images/tree-basic-inorder.svg)

Traverse the binary tree in the order of **Left, Root, Right**.

???+ note "Implementation"
    ```cpp
    void inorder(BiTree* root) {
      if (root) {
        inorder(root->left);
        cout << root->key << " ";
        inorder(root->right);
      }
    }
    ```

#### Post-order Traversal

![postorder](images/tree-basic-postorder.svg)

Traverse the binary tree in the order of **Left, Right, Root**.

???+ note "Implementation"
    ```cpp
    void postorder(BiTree* root) {
      if (root) {
        postorder(root->left);
        postorder(root->right);
        cout << root->key << " ";
      }
    }
    ```

#### Reconstruction

Given the in-order traversal sequence and another sequence, the third sequence can be found.

![reverse](images/tree-basic-reverse.svg)

1.  The first element of the pre-order is the `root`, and the last element of the post-order is the `root`.
2.  First determine the root node, then according to the in-order traversal, the elements to the left of the root form the left subtree, and the elements to the right form the right subtree.
3.  Each subtree can be regarded as a brand new tree, still following the rules above.

### BFS on Trees

Starting from the tree root, nodes are visited strictly level by level.

The depth and parent node of each node can also be conveniently found during the BFS process.

#### Level-order Traversal of Trees

Tree level-order traversal refers to traversing nodes horizontally level by level, according to the hierarchical relationship from the root node to the leaf nodes. According to the definition of BFS, the traversal order obtained by BFS is a type of level-order traversal. However, level-order traversal requires distinguishing different levels, so its results are usually represented as a 2D array.

For example, the level-order traversal result of the tree shown below is `[[1], [2, 3, 4], [5, 6]]` (from left to right in each level).

![tree-basic-levelOrder](images/tree-basic-levelOrder.svg)

???+ note "Implementation"
    ```cpp
    vector<vector<int>> levelOrder(Node* root) {
      if (!root) {
        return {};
      }
      vector<vector<int>> res;
      queue<Node*> q;
      q.push(root);
      while (!q.empty()) {
        int currentLevelSize = q.size();  // Number of nodes at the current level
        res.push_back(vector<int>());
        for (int i = 0; i < currentLevelSize; ++i) {
          Node* cur = q.front();
          q.pop();
          res.back().push_back(cur->val);
          for (Node* child : cur->children) {  // Add all child nodes
            q.push(child);
          }
        }
      }
      return res;
    }
    ```

### Binary Tree Morris Traversal

The core problem of binary tree traversal is how to return to the current node and continue traversal after traversing its child nodes. Both recursive and non-recursive methods of binary tree traversal use a stack structure to record the return path to achieve movement from lower layers to upper layers. Its space complexity is $O(\log n)$ at best and $O(n)$ at worst (when the binary tree is linear).

The essence of Morris traversal is to avoid using stacks by utilizing the idle `right` pointers of lower-layer nodes to point back to some node in the upper layer, thereby completing the movement from lower to upper layers.

#### Morris Traversal Algorithm

Suppose we arrive at the current node `cur`, starting at the root node position.

1.  Traversal stops if `cur` is empty, otherwise proceed with the following process.
2.  If `cur` has no left subtree, move `cur` to the right (`cur = cur->right`).
3.  If `cur` has a left subtree, find the rightmost node in the left subtree, denoted as `mostRight`.
    -   If the `right` pointer of `mostRight` points to null, make it point to `cur`, and then move `cur` to the left (`cur = cur->left`).
    -   If the `right` pointer of `mostRight` points to `cur`, modify it back to `null`, and then move `cur` to the right (`cur = cur->right`).

For example, `cur` starts visiting from node 1.

![tree-basic-morris-1](images/tree-basic-morris-1.svg)

When `cur` visits node 2 for the first time, it finds node 4, the rightmost node in the left subtree, and points the `right` pointer of 4 to `cur` (node 2).

![tree-basic-morris-2](images/tree-basic-morris-2.svg)

`cur` returns to the upper layer via the `right` pointer of 4. When visiting node 2 for the second time, it finds node 4, the rightmost node in the left subtree, modifies the `right` pointer of 4 to `null`, and then continues to visit the right subtree. Subsequent processes are omitted.

![tree-basic-morris-1](images/tree-basic-morris-1.svg)

The access order of the entire tree is `1242513637`. It can be seen that nodes with a left subtree are visited twice, while nodes without a left subtree are visited only once.

???+ note "Implementation"
    ```cpp
    void morris(TreeNode* root) {
      TreeNode* cur = root;
      while (cur) {
        if (!cur->left) {
          // If the current node has no left child, output its value and move to the right subtree
          std::cout << cur->val << " ";
          cur = cur->right;
          continue;
        }
        // Find the rightmost node of the current node's left subtree
        TreeNode* mostRight = cur->left;
        while (mostRight->right && mostRight->right != cur) {
          mostRight = mostRight->right;
        }
        if (!mostRight->right) {
          // If the right pointer of the rightmost node is null, point it to the current node and move to the left subtree
          mostRight->right = cur;
          cur = cur->left;
        } else {
          // If the right pointer of the rightmost node points to the current node, the left subtree has been traversed; output the current node's value and move to the right subtree
          mostRight->right = nullptr;
          std::cout << cur->val << " ";
          cur = cur->right;
        }
      }
    }
    ```

### Unrooted Tree

#### Algorithm

Tree traversal is generally Depth-First Search. The most important thing to watch out for during this process is avoiding visiting nodes repeatedly.

Since a tree is an acyclic graph, one only needs to record which node the current node was visited from, and then enter all adjacent nodes except that node to avoid repeated visits.

???+ note "Implementation"
    ```cpp
    void dfs(int u, int from) {
      // Recursively visit all child nodes except from
      // For the starting node, from is empty, so all adjacent nodes will be visited, as expected
      for (int v : adj[u])
        if (v != from) {
          dfs(v, u);
        }
    }
    
    // When traversal begins
    int EMPTY_NODE = -1;  // A non-existent ID
    int root = 0;         // Arbitrarily pick a node as the starting point
    dfs(root, EMPTY_NODE);
    ```

### Rooted Tree

For a rooted tree, it is necessary to distinguish the hierarchical relationships of nodes.

Examining the traversal process above, if we traverse starting from the root, the value of `from` when visiting a node is the ID of its parent node.

Using this method, the parent nodes and child node lists of all nodes can be obtained from undirected inputs.

**Some parts of this page are cited from the blog post [Binary Tree: Pre-order, In-order, and Post-order Traversal](https://blog.csdn.net/weixin_43357638/article/details/99730284), licensed under CC 4.0 BY-SA.**
