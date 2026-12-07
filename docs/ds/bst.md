author: 2323122, aofall, AtomAlpaca, Bocity, CoelacanthusHex, countercurrent-time, Early0v0, Enter-tainer, fearlessxjdx, Great-designer, H-J-Granger, hsfzLZH1, iamtwz, Ir1d, ksyx, Marcythm, NachtgeistW, ouuan, Persdre, shuzhouliu, StudyingFather, SukkaW, Tiphereth-A, wsyhb, Yesphet, yuhuoji, lingkerio, bililateral, q-wind

## Definition

A Binary Search Tree (BST) is a binary tree data structure defined as follows:

1. An empty tree is a binary search tree.

2. If the left subtree of a binary search tree is not empty, the additional weights of all nodes in its left subtree are less than the value of its root node.

3. If the right subtree of a binary search tree is not empty, the additional weights of all nodes in its right subtree are greater than the value of its root node.

4. The left and right subtrees of a binary search tree are also binary search trees.

The time spent on basic operations on a binary search tree is proportional to the height of the tree. For a binary search tree with $n$ nodes, the optimal time complexity for these operations is $O(\log n)$, and the worst-case is $O(n)$. The expected height of a randomly constructed binary search tree is $O(\log n)$.

## Algorithm

### Definition of Binary Search Tree Nodes

???+ note "Implementation"
    ```cpp
    struct TreeNode {
      int key;
      TreeNode* left;
      TreeNode* right;
      // Maintain other information, such as height, node count, etc.
      int size;   // Size of the subtree rooted at the current node
      int count;  // Duplicate count of the current node
    
      TreeNode(int value)
          : key(value), size(1), count(1), left(nullptr), right(nullptr) {}
    };
    ```

### Traversing a Binary Search Tree

From the recursive definition of a binary search tree, the in-order traversal of the weights of a binary search tree yields a non-decreasing sequence. The time complexity is $O(n)$.

The code to traverse a binary search tree is as follows:

???+ note "Implementation"
    ```cpp
    void inorderTraversal(TreeNode* root) {
      if (root == nullptr) {
        return;
      }
      inorderTraversal(root->left);
      std::cout << root->key << " ";
      inorderTraversal(root->right);
    }
    ```

### Finding the Minimum/Maximum Value

From the properties of a binary search tree, the minimum value in a binary search tree is the vertex of the leftmost chain of the tree, and the maximum value is the vertex of the rightmost chain of the tree. The time complexity is $O(h)$.

???+ note "Implementation"
    ```cpp
    int findMin(TreeNode* root) {
      if (root == nullptr) {
        return -1;
      }
      while (root->left != nullptr) {
        root = root->left;
      }
      return root->key;
    }
    
    int findMax(TreeNode* root) {
      if (root == nullptr) {
        return -1;
      }
      while (root->right != nullptr) {
        root = root->right;
      }
      return root->key;
    }
    ```

### Searching for an Element

Search for a node with a value of `value` in the binary search tree rooted at `root`.

The cases are analyzed as follows:

- If `root` is empty, return `false`.
- If the weight of `root` equals `value`, return `true`.
- If the weight of `root` is greater than `value`, continue searching in the left subtree of `root`.
- If the weight of `root` is less than `value`, continue searching in the right subtree of `root`.

The time complexity is $O(h)$.

???+ note "Implementation"
    ```cpp
    bool search(TreeNode* root, int target) {
      if (root == nullptr) {
        return false;
      }
      if (root->key == target) {
        return true;
      } else if (target < root->key) {
        return search(root->left, target);
      } else {
        return search(root->right, target);
      }
    }
    ```

Insertion, deletion, and modification all require searching in the binary search tree first.

### Inserting an Element

Insert a node with a value of `value` into the binary search tree rooted at `root`.

The cases are analyzed as follows:

- If `root` is empty, directly return a new node with a value of `value`.

- If the weight of `root` equals `value`, increment the occurrence count of this value in the node's auxiliary field by $1$.

- If the weight of `root` is greater than `value`, insert a node with a weight of `value` into the left subtree of `root`.

- If the weight of `root` is less than `value`, insert a node with a weight of `value` into the right subtree of `root`.

The time complexity is $O(h)$.

???+ note "Implementation"
    ```cpp
    TreeNode* insert(TreeNode* root, int value) {
      if (root == nullptr) {
        return new TreeNode(value);
      }
      if (value < root->key) {
        root->left = insert(root->left, value);
      } else if (value > root->key) {
        root->right = insert(root->right, value);
      } else {
        root->count++;  // Node values are equal, increase duplicate count
      }
      root->size = root->count + (root->left ? root->left->size : 0) +
                   (root->right ? root->right->size : 0);  // Update the subtree size of the node
      return root;
    }
    ```

### Deleting an Element

Delete a node with a value of `value` from the binary search tree rooted at `root`.

First, search for the node with the weight `value` in the binary search tree, and analyze the cases as follows:

- If the auxiliary `count` of this node is greater than $1$, simply decrement `count`.

- If the auxiliary `count` of this node is $1$:

    - If `root` is a leaf node, simply delete the node.

    - If `root` is a chain node (i.e., a node with only one child), return this child.

    - If `root` has two non-empty children, typically replace it with the maximum value of its left subtree (the rightmost node of the left subtree) or the minimum value of its right subtree (the leftmost node of the right subtree), and then delete it.

Time complexity: $O(h)$.

???+ note "Implementation"
    The method is called using `root = remove(root, 1)` to indicate deleting the node with value 1 in the tree rooted at `root`, and returns the new root node.
    
    ```cpp
    // The return value here is the new root after deleting value
    TreeNode* remove(TreeNode* root, int value) {
      if (root == nullptr) {
        return root;
      }
      if (value < root->key) {
        root->left = remove(root->left, value);
      } else if (value > root->key) {
        root->right = remove(root->right, value);
      } else {
        if (root->count > 1) {
          root->count--;  // Node duplicate count greater than 1, decrease duplicate count
        } else {
          if (root->left == nullptr) {
            TreeNode* temp = root->right;
            delete root;
            return temp;
          } else if (root->right == nullptr) {
            TreeNode* temp = root->left;
            delete root;
            return temp;
          } else {
            TreeNode* successor = findMinNode(root->right);
            root->key = successor->key;
            root->count = successor->count;  // Update duplicate count
            // When successor->count > 1, the node should also be deleted, otherwise
            // subsequent deletions will only decrease the duplicate count
            successor->count = 1;
            root->right = remove(root->right, successor->key);
          }
        }
      }
      // Continue maintaining size, do not write as --root->size;
      // because value might not be in the tree, so deletion may not have occurred
      root->size = root->count + (root->left ? root->left->size : 0) +
                   (root->right ? root->right->size : 0);
      return root;
    }
    
    // Here, the minimum value of the right subtree is used as an example
    TreeNode* findMinNode(TreeNode* root) {
      while (root->left != nullptr) {
        root = root->left;
      }
      return root;
    }
    ```

### Finding the Rank of an Element

Rank is defined as the number of elements strictly smaller than the first occurrence of the identical element after sorting the array elements in ascending order, plus one.

To find the rank of an element, first jump from the root node to this element. If jumping to the right, add the size of the left subtree plus the repetition count of the current node to the answer. Finally, add the size of the left subtree of the destination node plus one to the answer.

Time complexity: $O(h)$.

???+ note "Implementation"
    ```cpp
    int queryRank(TreeNode* root, int v) {
      if (root == nullptr) return 0;
      if (root->key == v) return (root->left ? root->left->size : 0) + 1;
      if (root->key > v) return queryRank(root->left, v);
      return queryRank(root->right, v) + (root->left ? root->left->size : 0) +
             root->count;
    }
    ```

### Finding the Element of Rank $k$

In a subtree, the rank of the root node depends on the size of its left subtree.

- If the size of its left subtree is greater than or equal to $k$, the element is in the left subtree;

- If the size of its left subtree is in the range $[k-\textit{count}, k-1]$ (where `count` is the number of occurrences of the current node's value), then the element is the root node of the subtree;

- If the size of its left subtree is less than $k-\textit{count}$, the element is in the right subtree.

Time complexity: $O(h)$.

???+ note "Implementation"
    ```cpp
    int querykth(TreeNode* root, int k) {
      if (root == nullptr) return -1;  // Or return other appropriate values according to requirements
      if (root->left) {
        if (root->left->size >= k) return querykth(root->left, k);
        if (root->left->size + root->count >= k) return root->key;
      } else {
        if (k <= root->count) return root->key;
      }
      return querykth(root->right,
                      k - (root->left ? root->left->size : 0) - root->count);
    }
    ```

## Introduction to Balanced Trees

One of the purposes of using search trees is to shorten the time for inserting, deleting, modifying, and searching nodes (insertion, deletion, and modification all include search operations).

Regarding search efficiency, if the height of a tree is $h$, in the worst case, searching for a key requires comparing it $h$ times, and the search time complexity (also known as the Average Search Length, ASL) does not exceed $O(h)$. All operations in an ideal binary search tree can have their time shortened to $O(\log n)$ (where $n$ is the total number of nodes).

However, the $O(\log n)$ time complexity is only an ideal case. In the worst case, a search tree may degenerate into a linked list. Imagine a binary search tree where every node has only a right child; its properties become identical to a linked list, and the time for all operations (insertion, deletion, modification, search) becomes $O(n)$.

It can be seen that the complexity of operations is related to the tree height $h$. This leads to the introduction of balanced trees, which maintain the height (balance) of the tree through certain operations to reduce the complexity of operations.

### Definition of Balance

Regarding whether a search tree is "**balanced**", different balanced trees have different definitions of "**balance**". For example, for a binary search tree rooted at $T$, if the heights of the left and right subtrees differ greatly, or if the number of nodes in the left subtree is much greater than that in the right subtree, this tree clearly lacks balance.

A common definition of balance for binary search trees is: for a tree rooted at $T$, the difference in height between the left and right subtrees of every node is at most 1.

- In a [Splay Tree](splay.md), any access operation (search, insertion, or deletion) on any node moves the accessed node to the root position of the tree.

- In an [AVL Tree](avl.md), each node $N$ maintains height information of the tree rooted at $N$. The definition of balance in an AVL Tree is: if $T$ is an AVL Tree, its left and right subtrees must also be AVL Trees, and $|height(T->left) - height(T->right)| \leq 1$.

- In a [Size Balanced Tree](sbt.md), each node $N$ maintains the number of nodes `size` in the tree rooted at $N$. The definition of balance is: the `size` of any node is not less than the `size` of all nephew nodes (the children of its sibling).

Furthermore, for search trees containing the same set of element values, the balanced state may not be unique. In other words, two different search trees may contain the same set of element values, and both may be balanced.

### Balance Adjustment Process

A search tree that violates the balance conditions can have its balance restored through adjustments.

For binary balanced trees, the balance adjustment operations are divided into **Left Rotate (or zag)** and **Right Rotate (or zig)**. Since a binary balanced tree must keep its in-order traversal sequence unchanged during adjustments, neither of these operations alters the in-order traversal sequence.

Right rotation is introduced first here. Right rotation is also known as "single right rotation" or "LL balance rotation". The right rotation operation on node $A$ is defined as: rotate $A$'s left child $B$ up and to the right, replacing $A$ to become the root node; rotate node $A$ down and to the right to become the root node of $B$'s right subtree; and $B$'s original right subtree becomes $A$'s left subtree.

![bst-rotate](images/bst-rotate.svg)

The right rotation operation only changes three sets of node associations, which is equivalent to a cyclic permutation of three edges, so it is necessary to temporarily store one node before cyclically updating them.

The general update sequence for a right rotation operation is: temporarily store node $B$ (the new root node), make $A$'s left child point to $B$'s right subtree $T2$, then make $B$'s right child pointer point to $A$, and finally make $A$'s parent pointer point to the temporarily stored $B$.

By complete analogy, there is a corresponding left rotation operation, also known as "single left rotation" or "RR balance rotation". The left rotation operation is the mirror image of the right rotation operation.

The code for left and right rotations is given below.

???+ note "Implementation"
    ```cpp
    TreeNode* rotateLeft(TreeNode* root) {
      TreeNode* newRoot = root->right;
      root->right = newRoot->left;
      newRoot->left = root;
      // Update information of related nodes
      updateHeight(root);
      updateHeight(newRoot);
      return newRoot;  // Return the new root node
    }
    
    TreeNode* rotateRight(TreeNode* root) {
      TreeNode* newRoot = root->left;
      root->left = newRoot->right;
      newRoot->right = root;
      updateHeight(root);
      updateHeight(newRoot);
      return newRoot;
    }
    ```

When calling this sample code, you need to save the parent node `pre` of `root`. The method returns a pointer to the new root node, and you only need to update `pre` to point to the new root node.

#### Four Types of Balance Violations

Although the definitions of different binary balanced trees vary, the differences lie only in the information maintained by the nodes and the information that needs to be updated after rotation adjustments. There are only the following four types of balance violations in binary balanced trees. Balance adjustments only include left and right rotations. The four cases are introduced below, followed by a comparison of different binary balanced trees.

LL Type: Balance is violated because the left subtree of $T$'s left child is too long.

Adjustment method: Right rotate node $T$.

![bst-LL](images/bst-LL.svg)

RR Type: Similar to the LL type, balance is violated because the right subtree of $T$'s right child is too long.

Adjustment method: Left rotate node $T$.

![bst-RR](images/bst-RR.svg)

LR Type: Balance is violated because the right subtree of $T$'s left child is too long.

Adjustment method: Left rotate node $L$ first to become an LL type, then right rotate node $T$.

![bst-LR](images/bst-LR.svg)

RL Type: Similar to the LR type, balance is violated because the left subtree of $T$'s right child is too long.

Adjustment method: Right rotate node $R$ first to become an RR type, then left rotate node $T$.

![bst-RL](images/bst-RL.svg)
