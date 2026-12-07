author: c-forrest, Enter-tainer, giiiiiithub, hly1204, iamtwz, Ir1d, kigawas, ksyx, luxuryspark567, mgt, orzAtalod, sandyzikun, SunsetGlow95, Tiphereth-A, current2020, untitledunrevised, yuhuoji

Left-Leaning Red-Black Tree is a variant of the [Red-Black Tree](./rbtree.md) that imposes certain constraints on the positions of red edges (nodes), establishing a one-to-one correspondence between its insert and delete operations and the [2–3 Tree](https://en.wikipedia.org/wiki/2%E2%80%933_tree).

We assume that the reader has already mastered at least one rotation-based balanced binary search tree, so rotation operations will not be explained in this article.

## Red-Black Tree

### Properties

A Red-Black Tree satisfies the following properties:

1.  Each node is either red or black;
2.  NIL nodes (empty leaf nodes) are black;
3.  Both children of every red node must be black, meaning there cannot be two consecutive red nodes on any path from any leaf to the root;
4.  Every simple path from a given node to any of its descendant leaves contains the same number of black nodes (black-height balance).

This guarantees that the longest path from the root to any leaf (alternating red and black) is no more than twice as long as the shortest path (all black), thereby ensuring the tree's balance.

Maintaining these properties is quite complex. When inserting a node, we must first color it red; otherwise, Property 4 would be violated. Even so, we might still violate Property 3, thus requiring adjustments. Deleting a node is even more troublesome; similar to insertion, we cannot simply delete a black node, as it would disrupt the black-height balance. How can we resolve these issues conveniently?

## Left-Leaning Red-Black Tree (LLRBT)

### Explanation

A Left-Leaning Red-Black Tree is an easily implemented variant of the Red-Black Tree.

In the LLRBT diagrams below, edges have colors rather than nodes. We conventionally refer to a node's color as the color of its parent edge.

An LLRBT imposes further restrictions on a Red-Black Tree: the left and right children of any black node must be:

-   Both black; or
-   The left child is red and the right child is black.

Valid cases:

![llrbt1](./images/llrbt-1.svg)

Invalid cases:

![llrbt2](./images/llrbt-2.svg)

This is the "Left-Leaning" property of the LLRBT: red edges can only lean to the left.

### Operations

#### Insertion

We first use standard BST insertion to insert a red leaf node at the bottom of the tree, and then perform bottom-up adjustments to restore the LLRBT properties. The adjustment process is described below:

![llrbt3](./images/llrbt-3.svg)

After insertion, a right-leaning red edge may be produced, which requires a single left rotation:

![llrbt4](./images/llrbt-4.svg)

Consider that a left rotation may produce two consecutive left-leaning red edges:

![llrbt5](./images/llrbt-5.svg)

Therefore, a single right rotation is needed. After the right rotation, we should execute `color_flip`: i.e., flip the colors of the node and its two children.

![llrbt6](./images/llrbt-6.svg)

This eliminates the right-leaning red edge.

??? note "Reference Code (Partial)"
    ```cpp
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::fix_up(
        Set::Node *root) const {
      if (is_red(root->rc) && !is_red(root->lc))  // fix right leaned red link
        root = rotate_left(root);
      if (is_red(root->lc) &&
          is_red(root->lc->lc))  // fix doubly linked left leaned red link
        // if (root->lc == nullptr), then the second expr won't be evaluated
        root = rotate_right(root);
      if (is_red(root->lc) && is_red(root->rc))
        // break up 4 node
        color_flip(root);
      root->size = size(root->lc) + size(root->rc) + 1;
      return root;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::insert(
        Set::Node *root, const Key &key) const {
      if (root == nullptr) return new Node(key, kRed, 1);
      if (root->key == key)
        ;
      else if (cmp_(key, root->key))  // if (key < root->key)
        root->lc = insert(root->lc, key);
      else
        root->rc = insert(root->rc, key);
      return fix_up(root);
    }
    ```

#### Deletion

The deletion operation is based on this idea: we cannot delete a black node because doing so violates the black-height. Therefore, we need to ensure that the node we ultimately delete is red.

##### Deleting the Minimum Node

First, let's try deleting the minimum value in the entire tree.

How can we ensure the final deleted node is red? We need to maintain an invariant during the downward recursion: if the current node is `h`, we must ensure that either `h` is red or `h->lc` is red.

Consider the correctness of this approach: if we can successfully maintain this invariant through various rotations and color flips, then when we reach the minimum node `h_min`, either `h_min` is red or `h_min`'s left subtree is red—but `h_min` has no left subtree at all! This guarantees that the minimum node must be red. Since it is red, we can safely delete it and then adjust the tree using the same adjustment logic as insertion.

Now let's consider how to satisfy this invariant. Note that we will **temporarily** violate several LLRBT properties during the downward recursion, but we will restore them as we return from the recursion.

As illustrated in the diagram below, this is a relatively simple case where `h->rc->lc` is black. We only need a single color flip:

![llrbt-7](./images/llrbt-7.svg)

Furthermore, after the flip shown above, `h->rc` and `h->rc->lc` will not form consecutive red edges.

However, if `h->rc->lc` is red, the situation becomes more complex:

![llrbt-8](./images/llrbt-8.svg)

If we only flip colors, it will produce consecutive red edges that cannot be repaired upon returning from the recursion, so alternative handling is required.

Then we can perform the deletion:

??? note "Reference Code (Partial)"
    ```cpp
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::move_red_left(
        Set::Node *root) const {
      color_flip(root);
      if (is_red(root->rc->lc)) {
        // assume that root->rc != nullptr when calling this function
        root->rc = rotate_right(root->rc);
        root = rotate_left(root);
        color_flip(root);
      }
      return root;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::delete_min(
        Set::Node *root) const {
      if (root->lc == nullptr) {
        delete root;
        return nullptr;
      }
      if (!is_red(root->lc) && !is_red(root->lc->lc)) {
        // make sure either root->lc or root->lc->lc is red
        // thus make sure we will delete a red node in the end
        root = move_red_left(root);
      }
      root->lc = delete_min(root->lc);
      return fix_up(root);
    }
    ```

##### Deleting an Arbitrary Node

First, let's consider deleting a leaf node: similar to deleting the minimum, we need to maintain an invariant during the deletion of an arbitrary value. However, this is slightly special because we don't just move to the left; we can move in both left and right directions. Therefore, the invariant maintained during deletion is: when moving left, if the current node is `h`, we must ensure that `h` is red or `h->lc` is red; when moving right, if the current node is `h`, we must ensure that `h` is red or `h->rc` is red. This guarantees that we will always end up deleting a red node.

Next, consider deleting a non-leaf node: we simply find the minimum node in its right subtree (if it exists), replace the current node's value with that minimum node's value, and then delete the minimum node from the right subtree.

![llrbt-9](./images/llrbt-9.svg)

What if there is no right subtree? We need to rotate the left subtree over so that this problem no longer occurs.

??? note "Reference Code (Partial)"
    ```cpp
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::delete_arbitrary(
        Set::Node *root, Key key) const {
      if (cmp_(key, root->key)) {
        // key < root->key
        if (!is_red(root->lc) && !(is_red(root->lc->lc)))
          root = move_red_left(root);
        // ensure the invariant: either root->lc or root->lc->lc (or root and
        // root->lc after diving into the function) is red, to ensure we will
        // eventually delete a red node. therefore we will not break the black
        // height balance
        root->lc = delete_arbitrary(root->lc, key);
      } else {
        // key >= root->key
        if (is_red(root->lc)) root = rotate_right(root);
        if (key == root->key && root->rc == nullptr) {
          delete root;
          return nullptr;
        }
        if (!is_red(root->rc) && !is_red(root->rc->lc)) root = move_red_right(root);
        if (key == root->key) {
          root->key = get_min(root->rc);
          root->rc = delete_min(root->rc);
        } else {
          root->rc = delete_arbitrary(root->rc, key);
        }
      }
      return fix_up(root);
    }
    ```

## Implementation

The following code implements a `Set` using an LLRBT, which is an ordered set with unique elements:

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <memory>
    #include <string>
    #include <vector>
    
    template <class Key, class Compare = std::less<Key>>
    class Set {
     private:
      enum NodeColor { kBlack = 0, kRed = 1 };
    
      struct Node {
        Key key;
        Node *lc{nullptr}, *rc{nullptr};
        size_t size{0};
        NodeColor color;  // the color of the parent link
    
        Node(Key key, NodeColor color, size_t size)
            : key(key), color(color), size(size) {}
    
        Node() = default;
      };
    
      void destroyTree(Node *root) const {
        if (root != nullptr) {
          destroyTree(root->lc);
          destroyTree(root->rc);
          root->lc = root->rc = nullptr;
          delete root;
        }
      }
    
      bool is_red(const Node *nd) const {
        return nd == nullptr ? false : nd->color;  // kRed == 1, kBlack == 0
      }
    
      size_t size(const Node *nd) const { return nd == nullptr ? 0 : nd->size; }
    
      Node *rotate_left(Node *node) const {
        // left rotate a red link
        //          <1>                   <2>
        //        /    \\               //    \
        //       *      <2>    ==>     <1>     *
        //             /   \          /   \
        //            *     *        *     *
        Node *res = node->rc;
        node->rc = res->lc;
        res->lc = node;
        res->color = node->color;
        node->color = kRed;
        res->size = node->size;
        node->size = size(node->lc) + size(node->rc) + 1;
        return res;
      }
    
      Node *rotate_right(Node *node) const {
        // right rotate a red link
        //            <1>               <2>
        //          //    \           /    \\
        //         <2>     *   ==>   *      <1>
        //        /   \                    /   \
        //       *     *                  *     *
        Node *res = node->lc;
        node->lc = res->rc;
        res->rc = node;
        res->color = node->color;
        node->color = kRed;
        res->size = node->size;
        node->size = size(node->lc) + size(node->rc) + 1;
        return res;
      }
    
      NodeColor neg_color(NodeColor n) const { return n == kBlack ? kRed : kBlack; }
    
      void color_flip(Node *node) const {
        node->color = neg_color(node->color);
        node->lc->color = neg_color(node->lc->color);
        node->rc->color = neg_color(node->rc->color);
      }
    
      Node *insert(Node *root, const Key &key) const;
      Node *delete_arbitrary(Node *root, Key key) const;
      Node *delete_min(Node *root) const;
      Node *move_red_right(Node *root) const;
      Node *move_red_left(Node *root) const;
      Node *fix_up(Node *root) const;
      const Key &get_min(Node *root) const;
      void serialize(Node *root, std::vector<Key> *) const;
      void print_tree(Set::Node *root, int indent) const;
      Compare cmp_ = Compare();
      Node *root_{nullptr};
    
     public:
      using KeyType = Key;
      using ValueType = Key;
      using SizeType = std::size_t;
      using DifferenceType = std::ptrdiff_t;
      using KeyCompare = Compare;
      using ValueCompare = Compare;
      using Reference = Key &;
      using ConstReference = const Key &;
    
      Set() = default;
    
      Set(Set &) = default;
    
      Set(Set &&) noexcept = default;
    
      ~Set() { destroyTree(root_); }
    
      SizeType size() const;
    
      SizeType count(const KeyType &key) const;
    
      SizeType erase(const KeyType &key);
    
      void clear();
    
      void insert(const KeyType &key);
    
      bool empty() const;
    
      std::vector<Key> serialize() const;
    
      void print_tree() const;
    };
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::SizeType Set<Key, Compare>::count(
        ConstReference key) const {
      Node *x = root_;
      while (x != nullptr) {
        if (key == x->key) return 1;
        if (cmp_(key, x->key))  // if (key < x->key)
          x = x->lc;
        else
          x = x->rc;
      }
      return 0;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::SizeType Set<Key, Compare>::erase(
        const KeyType &key) {
      if (count(key) > 0) {
        if (!is_red(root_->lc) && !(is_red(root_->rc))) root_->color = kRed;
        root_ = delete_arbitrary(root_, key);
        if (root_ != nullptr) root_->color = kBlack;
        return 1;
      } else {
        return 0;
      }
    }
    
    template <class Key, class Compare>
    void Set<Key, Compare>::clear() {
      destroyTree(root_);
      root_ = nullptr;
    }
    
    template <class Key, class Compare>
    void Set<Key, Compare>::insert(const KeyType &key) {
      root_ = insert(root_, key);
      root_->color = kBlack;
    }
    
    template <class Key, class Compare>
    bool Set<Key, Compare>::empty() const {
      return size(root_) == 0;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::insert(
        Set::Node *root, const Key &key) const {
      if (root == nullptr) return new Node(key, kRed, 1);
      if (root->key == key)
        ;
      else if (cmp_(key, root->key))  // if (key < root->key)
        root->lc = insert(root->lc, key);
      else
        root->rc = insert(root->rc, key);
      return fix_up(root);
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::delete_min(
        Set::Node *root) const {
      if (root->lc == nullptr) {
        delete root;
        return nullptr;
      }
      if (!is_red(root->lc) && !is_red(root->lc->lc)) {
        // make sure either root->lc or root->lc->lc is red
        // thus make sure we will delete a red node in the end
        root = move_red_left(root);
      }
      root->lc = delete_min(root->lc);
      return fix_up(root);
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::move_red_right(
        Set::Node *root) const {
      color_flip(root);
      if (is_red(root->lc->lc)) {  // assume that root->lc != nullptr when calling
                                   // this function
        root = rotate_right(root);
        color_flip(root);
      }
      return root;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::move_red_left(
        Set::Node *root) const {
      color_flip(root);
      if (is_red(root->rc->lc)) {
        // assume that root->rc != nullptr when calling this function
        root->rc = rotate_right(root->rc);
        root = rotate_left(root);
        color_flip(root);
      }
      return root;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::fix_up(
        Set::Node *root) const {
      if (is_red(root->rc) && !is_red(root->lc))  // fix right leaned red link
        root = rotate_left(root);
      if (is_red(root->lc) &&
          is_red(root->lc->lc))  // fix doubly linked left leaned red link
        // if (root->lc == nullptr), then the second expr won't be evaluated
        root = rotate_right(root);
      if (is_red(root->lc) && is_red(root->rc))
        // break up 4 node
        color_flip(root);
      root->size = size(root->lc) + size(root->rc) + 1;
      return root;
    }
    
    template <class Key, class Compare>
    const Key &Set<Key, Compare>::get_min(Set::Node *root) const {
      Node *x = root;
      // will crash as intended when root == nullptr
      for (; x->lc != nullptr; x = x->lc);
      return x->key;
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::SizeType Set<Key, Compare>::size() const {
      return size(root_);
    }
    
    template <class Key, class Compare>
    typename Set<Key, Compare>::Node *Set<Key, Compare>::delete_arbitrary(
        Set::Node *root, Key key) const {
      if (cmp_(key, root->key)) {
        // key < root->key
        if (!is_red(root->lc) && !(is_red(root->lc->lc)))
          root = move_red_left(root);
        // ensure the invariant: either root->lc or root->lc->lc (or root and
        // root->lc after diving into the function) is red, to ensure we will
        // eventually delete a red node. therefore we will not break the black
        // height balance
        root->lc = delete_arbitrary(root->lc, key);
      } else {
        // key >= root->key
        if (is_red(root->lc)) root = rotate_right(root);
        if (key == root->key && root->rc == nullptr) {
          delete root;
          return nullptr;
        }
        if (!is_red(root->rc) && !is_red(root->rc->lc)) root = move_red_right(root);
        if (key == root->key) {
          root->key = get_min(root->rc);
          root->rc = delete_min(root->rc);
        } else {
          root->rc = delete_arbitrary(root->rc, key);
        }
      }
      return fix_up(root);
    }
    
    template <class Key, class Compare>
    std::vector<Key> Set<Key, Compare>::serialize() const {
      std::vector<int> v;
      serialize(root_, &v);
      return v;
    }
    
    template <class Key, class Compare>
    void Set<Key, Compare>::serialize(Set::Node *root,
                                      std::vector<Key> *res) const {
      if (root == nullptr) return;
      serialize(root->lc, res);
      res->push_back(root->key);
      serialize(root->rc, res);
    }
    
    template <class Key, class Compare>
    void Set<Key, Compare>::print_tree(Set::Node *root, int indent) const {
      if (root == nullptr) return;
      print_tree(root->lc, indent + 4);
      std::cout << std::string(indent, '-') << root->key << std::endl;
      print_tree(root->rc, indent + 4);
    }
    
    template <class Key, class Compare>
    void Set<Key, Compare>::print_tree() const {
      print_tree(root_, 0);
    }
    ```

## Relationship with 2–3 Trees

A 2–3 tree is a B-tree of order 3, where each node is either a 2-node or a 3-node, storing one or two data elements respectively. Non-leaf 2-nodes and 3-nodes must have exactly two or three children. Moreover, all data stored in a 2–3 tree is ordered.

A 2–3 tree and an LLRBT are substantially equivalent. A node in a 2–3 tree can store 1 or 2 elements, whereas a node in a red-black tree can only store a single element. As shown in the figures below, a 2-node in a 2–3 tree corresponds to a single black node, while a 3-node corresponds to one red node and one black node (where `bc` can be viewed as parallel).

![2-3-tree-rbt](images/2-3-tree-rbt-1.svg)

![2-3-tree-rbt](images/2-3-tree-rbt-2.svg)

The figure below shows an LLRBT corresponding to a 2–3 tree.

![2-3-tree-rbt](images/2-3-tree-rbt-3.svg)

The insertion and deletion operations of 2–3 trees and LLRBTs have a one-to-one correspondence.[^23-vs-llrbt]

## References and Extended Reading

-   [Left-Leaning Red-Black Trees](https://sedgewick.io/wp-content/themes/sedgewick/papers/2008LLRB.pdf) - Robert Sedgewick, Princeton University
-   [Balanced Search Trees](https://algs4.cs.princeton.edu/lectures/keynote/33BalancedSearchTrees-2x2.pdf) - _Algorithms_, Robert Sedgewick | Kevin Wayne

[^23-vs-llrbt]: [This blog post](https://riteme.site/blog/2016-3-12/2-3-tree-and-red-black-tree.html) provides a detailed description. The "Red-Black Tree" mentioned in the article actually refers to the "Left-Leaning Red-Black Tree".
