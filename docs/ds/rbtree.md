author: 0x03A6, abc1763613206, auuuu4, CCXXXI, Conless, Enter-tainer, fanenr, happyZYM, hsfzLZH1, iamtwz, LeverImmy, leverimmy, Lhcfl, Marcythm, RIvance, Tiphereth-A, trudbot, Xeniume, Xeonacid, YBYCS, yuhuoji

A Red-Black Tree is a type of self-balancing binary search tree. Each node stores an additional `color` field ("RED" or "BLACK") to ensure the tree remains balanced during insertion and deletion.

A Red-Black Tree is a variant of a 4-order B-tree ([2-3-4 tree](https://en.wikipedia.org/wiki/2%E2%80%933%E2%80%934_tree)).[^gilbas1978]

## Properties

A valid Red-Black Tree must satisfy the following four properties:

1.  Nodes are either red or black.
2.  NIL nodes (empty leaf nodes) are black.
3.  The children of a red node are black.
4.  Every path from a node to its descendant NIL nodes contains the same number of black nodes.

The following figure shows a valid Red-Black Tree:

![rbtree-example](images/rbtree-example.svg)

???+ note "Note"
    Some sources include a fifth property, which states that the root must be black. This rule requires that if the root is red after an insertion, it must be painted black. However, since the operation of painting the root black can be deferred until the deletion phase, this property is not strictly required (the implementation provided in this article satisfies it). For the sake of rigor, we quote the [original Wikipedia entry](https://en.wikipedia.org/wiki/Red%E2%80%93black_tree#Properties) here:
    
    > Some authors, e.g. Cormen & al.,[^cite_note-cormen2009-18]claim "the root is black" as fifth requirement; but not Mehlhorn & Sanders[^cite_note-mehlhorn2008-17]or Sedgewick & Wayne.[^cite_note-algs4-16]Since the root can always be changed from red to black, this rule has little effect on analysis. This article also omits it, because it slightly disturbs the recursive algorithms and proofs.

## Red-Black Tree Class Definition

```cpp
/**
 * An RBTree-based set implementation
 *
 * @tparam key_t key type
 * @tparam compare_t compare function
 */
template <typename key_t, typename compare_t = std::less<key_t>>
struct rb_tree {
  /**
   * Tree node
   */
  struct node_t {
    node_t *fa;     // == nullptr if root of the tree, otherwise parent
    node_t *ch[2];  // == nullptr if child is empty
                    // ch[0]: left child, ch[1]: right child
    key_t data;
    size_t sz;  // Size of subtree
    bool red;   // == true if node is red, otherwise black

    /**
     * Get child direction of current non-null node
     *
     * @return true if this node is right child of its parent, otherwise false
     */
    auto child_dir() const -> bool { return this == fa->ch[1]; }
  };

  using pointer = node_t *;
  using const_pointer = const node_t *;
  using pointer_const = node_t *const;

  const compare_t compare;
  pointer root;

  rb_tree() : compare{}, root{nullptr} {}
  // ...
};
```

???+ note "Note"
    In the storage of Red-Black Tree nodes, using an array to store child pointers can improve code reusability.

## Operations

???+ note "Note"
    There are multiple ways to implement Red-Black Tree insertion/deletion. This article adopts the implementation from *Introduction to Algorithms*, which divides insertion balancing into 3 cases and deletion balancing into 4 cases.

Operations such as traversal, finding the minimum/maximum value, searching for an element, finding the rank of an element, finding an element by rank, and finding predecessors/successors are the same as in a [Binary Search Tree](./bst.md) and will not be repeated here.

Additionally, in the code comments for insertion/deletion balancing below, we use the following conventions:

-   `p` denotes that node `p` is black;
-   `[p]` denotes that node `p` is red;
-   `{p}` denotes that node `p` is red or black;
-   `|p|` denotes that node `p` is a NIL node or its color is black.

### Rotation

Rotation is the key to maintaining balance in most balanced trees. It changes the depth of local nodes without altering the in-order traversal result of a valid BST.

![rbtree-rotations](images/rbtree-rotate.svg)

???+ note "Implementation"
    ```cpp
      /**
       * @param p root of subtree (may be same as {@code root})
       * @param dir direction. 0: left rotate; 1: right rotate
       * @return new root of subtree
       */
      auto rotate(pointer p, bool dir) -> pointer {
        auto g = p->fa;
        auto s = p->ch[!dir];  // new root of subtree
        assert(s);             // pointer to true node required
        s->sz = p->sz, p->sz = size(p->ch[dir]) + size(s->ch[dir]) + 1;
        auto c = s->ch[dir];
        if (c) c->fa = p;
        p->ch[!dir] = c, s->ch[dir] = p;
        p->fa = s, s->fa = g;
        if (g)
          g->ch[p == g->ch[1]] = s;
        else
          root = s;
        return s;
      }
    ```

### Insertion

Red-Black Tree insertion is similar to a standard BST. The newly inserted node is initially red. After insertion, the tree must be corrected based on the state of the inserted node and its related nodes to satisfy the four properties mentioned above.

???+ note "Implementation"
    ```cpp
      /**
       * @return nullptr if insert failed, otherwise pointer of inserted node
       */
      auto insert(const key_t &data) -> const_pointer {
        pointer n = new node_t;
        n->fa = n->ch[0] = n->ch[1] = nullptr;
        n->data = data, n->sz = 1;
        pointer now = root, p = nullptr;
        bool dir = 0;
        while (now) {
          p = now;
          dir = compare(now->data, data);
          now = now->ch[dir];
        }
        insert_fixup_leaf(p, n, dir);
        return n;
      }
      /**
       * Insert leaf node {@code n} to {@code p}
       *
       * @param p parent of node which will be inserted
       * @param n leaf node which will be inserted
       * @param dir direction of n, 0: left; 1: right
       */
      void insert_leaf(pointer_const p, pointer_const n, bool dir) {
        if (!p) {
          root = n;
          return;
        }
        p->ch[dir] = n, n->fa = p;
        auto now = p;
        while (now) now->sz++, now = now->fa;
      }
      /**
       * Insert leaf node {@code n} to {@code p}, then fixup
       *
       * @param p parent of node which will be inserted
       * @param n node which will be inserted
       * @param dir direction of n, 0: left; 1: right
       */
      void insert_fixup_leaf(pointer p, pointer n, bool dir) {
        n->red = p;
        insert_leaf(p, n, dir);
        // Fix double red
        // ...
        // Post process: color root black
        root->red = false;
      }
    ```

### Balancing After Insertion

???+ note "Note"
    To deepen your understanding, please verify for yourself whether Property 4 is satisfied after the balancing maintenance.

Since the inserted node must be red (unless it is the root), the insertion may violate Property 3, requiring balance maintenance.

Let the inserted node be $n$, its parent be $p$, its grandparent be $g$, and its uncle be $u$. From Property 3, we know $g$ must be black.

We recursively maintain the tree upwards from the insertion position. If $p$ is black, we can terminate; otherwise, we divide the situation into 3 cases.

```cpp
    while (is_red(p = n->fa)) {
      bool p_dir = p->child_dir();
      auto g = p->fa, u = g->ch[!p_dir];
      // ...
    }
```

#### Insert case 1

Both $p$ and $u$ are red. In this case, we only need to recolor.

![](images/rbtree-insert-case1.svg)

???+ note "Implementation"
    ```cpp
          // Case 1: both p and u are red
          //      g              [g]
          //     / \             / \
          //   [p] [u]   ==>    p   u
          //   /               /
          // [n]             [n]
          if (is_red(u)) {
            p->red = u->red = false;
            g->red = true;
            n = g;
            continue;
          }
    ```

#### Insert case 2

$p$ is red, $u$ is black, and the direction of $p$ relative to $g$ is different from the direction of $n$ relative to $p$.

In this case, we need to rotate node $p$ to convert it into the third case.

![](images/rbtree-insert-case2.svg)

???+ note "Implementation"
    ```cpp
          // p is red and u is black
          // Case 2: dir of n is different with dir of p
          //    g              g
          //   / \            / \
          // [p]  u   ==>   [n]  u
          //   \            /
          //   [n]        [p]
          if (n->child_dir() != p_dir) rotate(p, p_dir), std::swap(n, p);
    ```

#### Insert case 3

$p$ is red, $u$ is black, and the direction of $p$ relative to $g$ is the same as the direction of $n$ relative to $p$.

In this case, we need to rotate node $g$ to make $p$ the root of the subtree, then swap the colors of $p$ and $g$.

![](images/rbtree-insert-case3.svg)

???+ note "Implementation"
    ```cpp
          // Case 3: p is red, u is black and dir of n is same as dir of p
          //      g             p
          //     / \           / \
          //   [p]  u   ==>  [n] [g]
          //   /                   \
          // [n]                    u
          p->red = false, g->red = true;
          rotate(g, !p_dir);
    ```

### Deletion

Red-Black Tree deletion involves more steps than a standard BST. Specifically:

-   If the node $n$ to be deleted has two children, swap the data of $n$ with the minimum node $s$ in its right subtree, and set $n$ to $s$. Now $n$ cannot have two children.
-   If the node $n$ to be deleted has one child $s$. From Property 4, we know $s$ must be red, and from Property 3, we know $n$ must be black. Therefore, we simply replace the pointer to $n$ in its parent $p$ with the address of $s$, update $s$'s parent pointer to $p$, and then paint $s$ black.
-   If the node $n$ to be deleted has no children. If $n$ is the root or $n$ is red, we can delete it directly. Otherwise, deleting it directly would violate Property 4, requiring balance maintenance.

???+ note "Implementation"
    ```cpp
      /**
       * @return succeed or not
       */
      auto erase(const key_t &key) -> bool {
        auto p = lower_bound(key);
        if (!p || p->data != key) return false;
        erase(p);
        return true;
      }

      /**
       * @return {@code next(p)}
       */
      auto erase(pointer p) -> const_pointer {
        if (!p) return nullptr;
        pointer result;
        if (p->ch[0] && p->ch[1]) {
          auto s = leftmost(p->ch[1]);
          std::swap(s->data, p->data);
          result = p, p = s;
        } else
          result = next(p);
        erase_fixup_branch_or_leaf(p);
        delete p;
        return result;
      }
      /**
       * Erase node {@code n}
       *
       * @param n node which will be deleted, must have no more than 2 child
       */
      void erase_branch_or_leaf(pointer_const n) {
        auto p = n->fa, s = n->ch[0] ? n->ch[0] : n->ch[1];
        if (s) s->fa = p;
        if (!p) {
          root = s;
          return;
        }
        p->ch[n->child_dir()] = s;
        auto now = p;
        while (now) now->sz--, now = now->fa;
      }
      /**
       * Erase node {@code n}, then fixup
       *
       * @param n node which will be deleted, must have no more than 2 child
       */
      void erase_fixup_branch_or_leaf(pointer n) {
        bool n_dir = n == root ? false : n->child_dir();
        erase_branch_or_leaf(n);
        auto p = n->fa;
        if (!p) {  // n is root
          if (root) root->red = false;
          return;
        } else {
          auto s = p->ch[n_dir];
          if (s) {  // n has 1 child
            // n must be black and s must be red, so we need to color s black
            s->red = false;
            return;
          }
        }
        // n is not root but leaf with black color, need to be fixup
        // ...
        // Post process: see case 2 & case 4
        n->red = false;
      }
    ```

### Balancing After Deletion

???+ note "Note"
    To deepen your understanding, please verify for yourself whether Property 4 is satisfied after the balancing maintenance.

From the discussion above, $n$ is a black leaf node and is not the root. Let $n$'s parent be $p$, its sibling be $s$, and its nephews be $c$ and $d$.

Deletion maintenance is also performed recursively upwards from $n$. If $n$ is the root or $n$ is red, we can terminate; otherwise, we divide the situation into 4 cases.

```cpp
    while (p && !n->red) {
      auto s = p->ch[!n_dir];
      // Delete case 1
      // ...
      // Other cases
      // s must be black
      auto c = s->ch[n_dir], d = s->ch[!n_dir];
      // ...
    end_erase_fixup:
      p = n->fa;
      if (!p) break;
      n_dir = n->child_dir();
    }
```

#### Delete case 1

$s$ is red.

In this case, we rotate $p$ to make $s$ the root of the subtree, then swap the colors of $s$ and $p$ to convert it into one of the other three cases.

![](images/rbtree-remove-case1.svg)

???+ note "Implementation"
    ```cpp
          // Case 1: s is red
          //    p               s
          //   / \             / \
          // |n| [s]   ==>   [p]  d
          //     / \         / \
          //    c   d      |n|  c
          if (is_red(s)) {
            s->red = false, p->red = true;
            rotate(p, n_dir);
            s = p->ch[!n_dir];
          }
    ```

#### Delete case 2

The color of $p$ is uncertain, and $s$, $c$, and $d$ are all black.

In this case, we simply paint $s$ red.

![](images/rbtree-remove-case2.svg)

Note that if $p$ is red, it would violate Property 3, but if $p$ is red, we would have exited the loop, so we paint it black at the end.

???+ note "Implementation"
    ```cpp
          // Case 2: both c and d are black
          //   {p}          {p}
          //   / \          / \
          // |n|  s   ==> |n| [s]
          //     / \          / \
          //    c   d        c   d
          // p will be colored black in the end
          if (!is_red(c) && !is_red(d)) {
            s->red = true;
            n = p;
            goto end_erase_fixup;
          }
    ```

#### Delete case 3

The color of $p$ is uncertain, $s$ and $d$ are black, and $c$ is red.

In this case, we need to rotate $s$ so that $c$ becomes the root of the subtree originally corresponding to $s$, and swap the colors of $s$ and $c$ to convert it into the fourth case.

![](images/rbtree-remove-case3.svg)

???+ note "Implementation"
    ```cpp
          // Case 3: c is red and d is black
          //   {p}          {p}
          //   / \          / \
          // |n|  s   ==> |n|  c
          //     / \            \
          //   [c]  d           [s]
          //                      \
          //                       d
          if (!is_red(d)) {
            c->red = false, s->red = true;
            rotate(s, !n_dir);
            s = p->ch[!n_dir], c = s->ch[n_dir], d = s->ch[!n_dir];
          }
    ```

#### Delete case 4

The colors of $p$ and $c$ are uncertain, $s$ is black, and $d$ is red.

In this case, we need to rotate $p$ so that $s$ becomes the root of the subtree, swap the colors of $s$ and $p$, and paint $d$ black to terminate the balancing maintenance.

![](images/rbtree-remove-case4.svg)

???+ note "Implementation"
    ```cpp
          // Case 4: d is red
          //   {p}            {s}
          //   / \            / \
          // |n|  s   ==>    p   d
          //     / \        / \
          //   {c} [d]    |n| {c}
          s->red = p->red, p->red = d->red = false;
          rotate(p, n_dir), n = root;
    ```

## Reference Code

The following code implements a `set` using a Red-Black Tree:

??? note "Implementation"
    ```cpp
    /**
     * @file rbtree.hpp
     * @brief An RBTree-based set implementation
     * @details The set is sorted according to the {@code compare_t} function
     * provided; This implementation provides find, insert, remove, find order, find
     * key by order in O(log(n)) time.
     * @author [Tiphereth-A](https://github.com/Tiphereth-A)
     */

    #ifndef RBTREE_HPP
    #define RBTREE_HPP

    #include <cassert>
    #include <cstdint>
    #include <functional>

    using std::size_t;

    /**
     * An RBTree-based set implementation
     *
     * @tparam key_t key type
     * @tparam compare_t compare function
     */
    template <typename key_t, typename compare_t = std::less<key_t>>
    struct rb_tree {
      /**
       * Tree node
       */
      struct node_t {
        node_t *fa;     // == nullptr if root of the tree, otherwise parent
        node_t *ch[2];  // == nullptr if child is empty
                        // ch[0]: left child, ch[1]: right child
        key_t data;
        size_t sz;  // Size of subtree
        bool red;   // == true if node is red, otherwise black

        /**
         * Get child direction of current non-null node
         *
         * @return true if this node is right child of its parent, otherwise false
         */
        auto child_dir() const -> bool { return this == fa->ch[1]; }
      };

      using pointer = node_t *;
      using const_pointer = const node_t *;
      using pointer_const = node_t *const;

      const compare_t compare;
      pointer root;

      rb_tree() : compare{}, root{nullptr} {}


      ~rb_tree() {
        post_order([](auto it) { delete it; });
      }

      auto size() const -> size_t { return size(root); }

      template <typename F>
      void pre_order(F callback) {
        auto f = [&](auto &&f, pointer p) {
          if (!p) return;
          callback(p), f(f, p->ch[0]), f(f, p->ch[1]);
        };
        f(f, root);
      }

      template <typename F>
      void in_order(F callback) {
        auto f = [&](auto &&f, pointer p) {
          if (!p) return;
          f(f, p->ch[0]), callback(p), f(f, p->ch[1]);
        };
        f(f, root);
      }

      template <typename F>
      void post_order(F callback) {
        auto f = [&](auto &&f, pointer p) {
          if (!p) return;
          f(f, p->ch[0]), f(f, p->ch[1]), callback(p);
        };
        f(f, root);
      }

      auto leftmost(const_pointer p) const { return most(p, 0); }

      auto rightmost(const_pointer p) const { return most(p, 1); }

      auto prev(const_pointer p) const { return neighbour(p, 0); }

      auto next(const_pointer p) const { return neighbour(p, 1); }

      auto lower_bound(const key_t &key) const -> pointer {
        const_pointer now = root, ans = nullptr;
        while (now) {
          if (!compare(now->data, key))
            ans = now, now = now->ch[0];
          else
            now = now->ch[1];
        }
        return (pointer)ans;
      }

      auto upper_bound(const key_t &key) const -> pointer {
        const_pointer now = root, ans = nullptr;
        while (now) {
          if (compare(key, now->data))
            ans = now, now = now->ch[0];
          else
            now = now->ch[1];
        }
        return (pointer)ans;
      }

      // Order start from 0
      auto order_of_key(const key_t &key) const -> size_t {
        size_t ans = 0;
        auto now = root;
        while (now) {
          if (!compare(now->data, key))
            now = now->ch[0];
          else
            ans += size(now->ch[0]) + 1, now = now->ch[1];
        }
        return ans;
      }

      // Order start from 0
      auto find_by_order(size_t order) const -> const_pointer {
        const_pointer now = root, ans = nullptr;
        while (now && now->sz >= order) {
          auto lsize = size(now->ch[0]);
          if (order < lsize)
            now = now->ch[0];
          else {
            ans = now;
            if (order == lsize) break;
            now = now->ch[1], order -= lsize + 1;
          }
        }
        return ans;
      }

      /**
       * @return nullptr if insert failed, otherwise pointer of inserted node
       */
      auto insert(const key_t &data) -> const_pointer {
        pointer n = new node_t;
        n->fa = n->ch[0] = n->ch[1] = nullptr;
        n->data = data, n->sz = 1;
        pointer now = root, p = nullptr;
        bool dir = 0;
        while (now) {
          p = now;
          dir = compare(now->data, data);
          now = now->ch[dir];
        }
        insert_fixup_leaf(p, n, dir);
        return n;
      }

      /**
       * @return succeed or not
       */
      auto erase(const key_t &key) -> bool {
        auto p = lower_bound(key);
        if (!p || p->data != key) return false;
        erase(p);
        return true;
      }

      /**
       * @return {@code next(p)}
       */
      auto erase(pointer p) -> const_pointer {
        if (!p) return nullptr;
        pointer result;
        if (p->ch[0] && p->ch[1]) {
          auto s = leftmost(p->ch[1]);
          std::swap(s->data, p->data);
          result = p, p = s;
        } else
          result = next(p);
        erase_fixup_branch_or_leaf(p);
        delete p;
        return result;
      }

     private:
      static auto size(const_pointer p) -> size_t { return p ? p->sz : 0; }

      static auto is_red(const_pointer p) -> bool { return p ? p->red : false; }

      /**
       * @param dir 0: leftmost, 1: rightmost
       */
      auto most(const_pointer p, bool dir) const -> pointer {
        if (!p) return nullptr;
        while (p->ch[dir]) p = p->ch[dir];
        return (pointer)p;
      }

      /**
       * @param dir 0: prev, 1: next
       */
      auto neighbour(const_pointer p, bool dir) const -> pointer {
        if (!p) return nullptr;
        if (p->ch[dir]) return most(p->ch[dir], !dir);
        if (p == root) return nullptr;
        while (p && p->fa && p->child_dir() == dir) p = p->fa;
        return p ? p->fa : nullptr;
      }

      /**
       * Insert leaf node {@code n} to {@code p}
       *
       * @param p parent of node which will be inserted
       * @param n leaf node which will be inserted
       * @param dir direction of n, 0: left; 1: right
       */
      void insert_leaf(pointer_const p, pointer_const n, bool dir) {
        if (!p) {
          root = n;
          return;
        }
        p->ch[dir] = n, n->fa = p;
        auto now = p;
        while (now) now->sz++, now = now->fa;
      }

      /**
       * Erase node {@code n}
       *
       * @param n node which will be deleted, must have no more than 2 child
       */
      void erase_branch_or_leaf(pointer_const n) {
        auto p = n->fa, s = n->ch[0] ? n->ch[0] : n->ch[1];
        if (s) s->fa = p;
        if (!p) {
          root = s;
          return;
        }
        p->ch[n->child_dir()] = s;
        auto now = p;
        while (now) now->sz--, now = now->fa;
      }

      /**
       * @param p root of subtree (may be same as {@code root})
       * @param dir direction. 0: left rotate; 1: right rotate
       * @return new root of subtree
       */
      auto rotate(pointer p, bool dir) -> pointer {
        auto g = p->fa;
        auto s = p->ch[!dir];  // new root of subtree
        assert(s);             // pointer to true node required
        s->sz = p->sz, p->sz = size(p->ch[dir]) + size(s->ch[dir]) + 1;
        auto c = s->ch[dir];
        if (c) c->fa = p;
        p->ch[!dir] = c, s->ch[dir] = p;
        p->fa = s, s->fa = g;
        if (g)
          g->ch[p == g->ch[1]] = s;
        else
          root = s;
        return s;
      }

    #pragma GCC diagnostic ignored "-Wcomment"

      /**
       * Insert leaf node {@code n} to {@code p}, then fixup
       *
       * @param p parent of node which will be inserted
       * @param n node which will be inserted
       * @param dir direction of n, 0: left; 1: right
       */
      void insert_fixup_leaf(pointer p, pointer n, bool dir) {
        n->red = p;
        insert_leaf(p, n, dir);
        // Fix double red
        while (is_red(p = n->fa)) {
          bool p_dir = p->child_dir();
          auto g = p->fa, u = g->ch[!p_dir];
          // Case 1: both p and u are red
          //      g              [g]
          //     / \             / \
          //   [p] [u]   ==>    p   u
          //   /               /
          // [n]             [n]
          if (is_red(u)) {
            p->red = u->red = false;
            g->red = true;
            n = g;
            continue;
          }
          // p is red and u is black
          // Case 2: dir of n is different with dir of p
          //    g              g
          //   / \            / \
          // [p]  u   ==>   [n]  u
          //   \            /
          //   [n]        [p]
          if (n->child_dir() != p_dir) rotate(p, p_dir), std::swap(n, p);
          // Case 3: p is red, u is black and dir of n is same as dir of p
          //      g             p
          //     / \           / \
          //   [p]  u   ==>  [n] [g]
          //   /                   \
          // [n]                    u
          p->red = false, g->red = true;
          rotate(g, !p_dir);
        }
        // Post process: color root black
        root->red = false;
      }

      /**
       * Erase node {@code n}, then fixup
       *
       * @param n node which will be deleted, must have no more than 2 child
       */
      void erase_fixup_branch_or_leaf(pointer n) {
        bool n_dir = n == root ? false : n->child_dir();
        erase_branch_or_leaf(n);
        auto p = n->fa;
        if (!p) {  // n is root
          if (root) root->red = false;
          return;
        } else {
          auto s = p->ch[n_dir];
          if (s) {  // n has 1 child
            // n must be black and s must be red, so we need to color s black
            s->red = false;
            return;
          }
        }
        // n is not root but leaf with black color, need to be fixup
        while (p && !n->red) {
          auto s = p->ch[!n_dir];
          // Case 1: s is red
          //    p               s
          //   / \             / \
          // |n| [s]   ==>   [p]  d
          //     / \         / \
          //    c   d      |n|  c
          if (is_red(s)) {
            s->red = false, p->red = true;
            rotate(p, n_dir);
            s = p->ch[!n_dir];
          }
          // s must be black
          auto c = s->ch[n_dir], d = s->ch[!n_dir];
          // Case 2: both c and d are black
          //   {p}          {p}
          //   / \          / \
          // |n|  s   ==> |n| [s]
          //     / \          / \
          //    c   d        c   d
          // p will be colored black in the end
          if (!is_red(c) && !is_red(d)) {
            s->red = true;
            n = p;
            goto end_erase_fixup;
          }
          // Case 3: c is red and d is black
          //   {p}          {p}
          //   / \          / \
          // |n|  s   ==> |n|  c
          //     / \            \
          //   [c]  d           [s]
          //                      \
          //                       d
          if (!is_red(d)) {
            c->red = false, s->red = true;
            rotate(s, !n_dir);
            s = p->ch[!n_dir], c = s->ch[n_dir], d = s->ch[!n_dir];
          }
          // Case 4: d is red
          //   {p}            {s}
          //   / \            / \
          // |n|  s   ==>    p   d
          //     / \        / \
          //   {c} [d]    |n| {c}
          s->red = p->red, p->red = d->red = false;
          rotate(p, n_dir), n = root;
        end_erase_fixup:
          p = n->fa;
          if (!p) break;
          n_dir = n->child_dir();
        }
        // Post process: see case 2 & case 4
        n->red = false;
      }

    };

    #pragma GCC diagnostic warning "-Wcomment"

    #endif  // RBTREE_HPP
    ```

??? note "Example Problem: [Luogu P3369 Template: Balanced Binary Search Tree](https://www.luogu.com.cn/problem/P3369) and [Luogu P6136 Template: Balanced Binary Search Tree (Data Enhanced Version)](https://www.luogu.com.cn/problem/P6136)"
    ```cpp
    #include <cassert>
    #include <cstdint>
    #include <functional>

    using std::size_t;

    /**
     * An RBTree-based set implementation
     *
     * @tparam key_t key type
     * @tparam compare_t compare function
     */
    template <typename key_t, typename compare_t = std::less<key_t>>
    struct rb_tree {
      /**
       * Tree node
       */
      struct node_t {
        node_t *fa;     // == nullptr if root of the tree, otherwise parent
        node_t *ch[2];  // == nullptr if child is empty
                        // ch[0]: left child, ch[1]: right child
        key_t data;
        size_t sz;  // Size of subtree
        bool red;   // == true if node is red, otherwise black

        /**
         * Get child direction of current non-null node
         *
         * @return true if this node is right child of its parent, otherwise false
         */
        auto child_dir() const -> bool { return this == fa->ch[1]; }
      };

      using pointer = node_t *;
      using const_pointer = const node_t *;
      using pointer_const = node_t *const;

      const compare_t compare;
      pointer root;

      rb_tree() : compare{}, root{nullptr} {}


      ~rb_tree() {
        post_order([](auto it) { delete it; });
      }

      auto size() const -> size_t { return size(root); }

      template <typename F>
      void pre_order(F callback) {
        auto f = [&](auto &&f, pointer p) {
          if (!p) return;
          callback(p), f(f, p->ch[0]), f(f, p->ch[1]);
        };
        f(f, root);
      }

      template <typename F>
      void in_order(F callback) {
        auto f = [&](auto &&f, pointer p) {
          if (!p) return;
          f(f, p->ch[0]), callback(p), f(f, p->ch[1]);
        };
        f(f, root);
      }

      template <typename F>
      void post_order(F callback) {
        auto f = [&](auto &&f, pointer p) {
          if (!p) return;
          f(f, p->ch[0]), f(f, p->ch[1]), callback(p);
        };
        f(f, root);
      }

      auto leftmost(const_pointer p) const { return most(p, 0); }

      auto rightmost(const_pointer p) const { return most(p, 1); }

      auto prev(const_pointer p) const { return neighbour(p, 0); }

      auto next(const_pointer p) const { return neighbour(p, 1); }

      auto lower_bound(const key_t &key) const -> pointer {
        const_pointer now = root, ans = nullptr;
        while (now) {
          if (!compare(now->data, key))
            ans = now, now = now->ch[0];
          else
            now = now->ch[1];
        }
        return (pointer)ans;
      }

      auto upper_bound(const key_t &key) const -> pointer {
        const_pointer now = root, ans = nullptr;
        while (now) {
          if (compare(key, now->data))
            ans = now, now = now->ch[0];
          else
            now = now->ch[1];
        }
        return (pointer)ans;
      }

      // Order start from 0
      auto order_of_key(const key_t &key) const -> size_t {
        size_t ans = 0;
        auto now = root;
        while (now) {
          if (!compare(now->data, key))
            now = now->ch[0];
          else
            ans += size(now->ch[0]) + 1, now = now->ch[1];
        }
        return ans;
      }

      // Order start from 0
      auto find_by_order(size_t order) const -> const_pointer {
        const_pointer now = root, ans = nullptr;
        while (now && now->sz >= order) {
          auto lsize = size(now->ch[0]);
          if (order < lsize)
            now = now->ch[0];
          else {
            ans = now;
            if (order == lsize) break;
            now = now->ch[1], order -= lsize + 1;
          }
        }
        return ans;
      }

      /**
       * @return nullptr if insert failed, otherwise pointer of inserted node
       */
      auto insert(const key_t &data) -> const_pointer {
        pointer n = new node_t;
        n->fa = n->ch[0] = n->ch[1] = nullptr;
        n->data = data, n->sz = 1;
        pointer now = root, p = nullptr;
        bool dir = 0;
        while (now) {
          p = now;
          dir = compare(now->data, data);
          now = now->ch[dir];
        }
        insert_fixup_leaf(p, n, dir);
        return n;
      }

      /**
       * @return succeed or not
       */
      auto erase(const key_t &key) -> bool {
        auto p = lower_bound(key);
        if (!p || p->data != key) return false;
        erase(p);
        return true;
      }

      /**
       * @return {@code next(p)}
       */
      auto erase(pointer p) -> const_pointer {
        if (!p) return nullptr;
        pointer result;
        if (p->ch[0] && p->ch[1]) {
          auto s = leftmost(p->ch[1]);
          std::swap(s->data, p->data);
          result = p, p = s;
        } else
          result = next(p);
        erase_fixup_branch_or_leaf(p);
        delete p;
        return result;
      }

     private:
      static auto size(const_pointer p) -> size_t { return p ? p->sz : 0; }

      static auto is_red(const_pointer p) -> bool { return p ? p->red : false; }

      /**
       * @param dir 0: leftmost, 1: rightmost
       */
      auto most(const_pointer p, bool dir) const -> pointer {
        if (!p) return nullptr;
        while (p->ch[dir]) p = p->ch[dir];
        return (pointer)p;
      }

      /**
       * @param dir 0: prev, 1: next
       */
      auto neighbour(const_pointer p, bool dir) const -> pointer {
        if (!p) return nullptr;
        if (p->ch[dir]) return most(p->ch[dir], !dir);
        if (p == root) return nullptr;
        while (p && p->fa && p->child_dir() == dir) p = p->fa;
        return p ? p->fa : nullptr;
      }

      /**
       * Insert leaf node {@code n} to {@code p}
       *
       * @param p parent of node which will be inserted
       * @param n leaf node which will be inserted
       * @param dir direction of n, 0: left; 1: right
       */
      void insert_leaf(pointer_const p, pointer_const n, bool dir) {
        if (!p) {
          root = n;
          return;
        }
        p->ch[dir] = n, n->fa = p;
        auto now = p;
        while (now) now->sz++, now = now->fa;
      }

      /**
       * Erase node {@code n}
       *
       * @param n node which will be deleted, must have no more than 2 child
       */
      void erase_branch_or_leaf(pointer_const n) {
        auto p = n->fa, s = n->ch[0] ? n->ch[0] : n->ch[1];
        if (s) s->fa = p;
        if (!p) {
          root = s;
          return;
        }
        p->ch[n->child_dir()] = s;
        auto now = p;
        while (now) now->sz--, now = now->fa;
      }

      /**
       * @param p root of subtree (may be same as {@code root})
       * @param dir direction. 0: left rotate; 1: right rotate
       * @return new root of subtree
       */
      auto rotate(pointer p, bool dir) -> pointer {
        auto g = p->fa;
        auto s = p->ch[!dir];  // new root of subtree
        assert(s);             // pointer to true node required
        s->sz = p->sz, p->sz = size(p->ch[dir]) + size(s->ch[dir]) + 1;
        auto c = s->ch[dir];
        if (c) c->fa = p;
        p->ch[!dir] = c, s->ch[dir] = p;
        p->fa = s, s->fa = g;
        if (g)
          g->ch[p == g->ch[1]] = s;
        else
          root = s;
        return s;
      }

    #pragma GCC diagnostic ignored "-Wcomment"

      /**
       * Insert leaf node {@code n} to {@code p}, then fixup
       *
       * @param p parent of node which will be inserted
       * @param n node which will be inserted
       * @param dir direction of n, 0: left; 1: right
       */
      void insert_fixup_leaf(pointer p, pointer n, bool dir) {
        n->red = p;
        insert_leaf(p, n, dir);
        // Fix double red
        while (is_red(p = n->fa)) {
          bool p_dir = p->child_dir();
          auto g = p->fa, u = g->ch[!p_dir];
          // Case 1: both p and u are red
          //      g              [g]
          //     / \             / \
          //   [p] [u]   ==>    p   u
          //   /               /
          // [n]             [n]
          if (is_red(u)) {
            p->red = u->red = false;
            g->red = true;
            n = g;
            continue;
          }
          // p is red and u is black
          // Case 2: dir of n is different with dir of p
          //    g              g
          //   / \            / \
          // [p]  u   ==>   [n]  u
          //   \            /
          //   [n]        [p]
          if (n->child_dir() != p_dir) rotate(p, p_dir), std::swap(n, p);
          // Case 3: p is red, u is black and dir of n is same as dir of p
          //      g             p
          //     / \           / \
          //   [p]  u   ==>  [n] [g]
          //   /                   \
          // [n]                    u
          p->red = false, g->red = true;
          rotate(g, !p_dir);
        }
        // Post process: color root black
        root->red = false;
      }

      /**
       * Erase node {@code n}, then fixup
       *
       * @param n node which will be deleted, must have no more than 2 child
       */
      void erase_fixup_branch_or_leaf(pointer n) {
        bool n_dir = n == root ? false : n->child_dir();
        erase_branch_or_leaf(n);
        auto p = n->fa;
        if (!p) {  // n is root
          if (root) root->red = false;
          return;
        } else {
          auto s = p->ch[n_dir];
          if (s) {  // n has 1 child
            // n must be black and s must be red, so we need to color s black
            s->red = false;
            return;
          }
        }
        // n is not root but leaf with black color, need to be fixup
        while (p && !n->red) {
          auto s = p->ch[!n_dir];
          // Case 1: s is red
          //    p               s
          //   / \             / \
          // |n| [s]   ==>   [p]  d
          //     / \         / \
          //    c   d      |n|  c
          if (is_red(s)) {
            s->red = false, p->red = true;
            rotate(p, n_dir);
            s = p->ch[!n_dir];
          }
          // s must be black
          auto c = s->ch[n_dir], d = s->ch[!n_dir];
          // Case 2: both c and d are black
          //   {p}          {p}
          //   / \          / \
          // |n|  s   ==> |n| [s]
          //     / \          / \
          //    c   d        c   d
          // p will be colored black in the end
          if (!is_red(c) && !is_red(d)) {
            s->red = true;
            n = p;
            goto end_erase_fixup;
          }
          // Case 3: c is red and d is black
          //   {p}          {p}
          //   / \          / \
          // |n|  s   ==> |n|  c
          //     / \            \
          //   [c]  d           [s]
          //                      \
          //                       d
          if (!is_red(d)) {
            c->red = false, s->red = true;
            rotate(s, !n_dir);
            s = p->ch[!n_dir], c = s->ch[n_dir], d = s->ch[!n_dir];
          }
          // Case 4: d is red
          //   {p}            {s}
          //   / \            / \
          // |n|  s   ==>    p   d
          //     / \        / \
          //   {c} [d]    |n| {c}
          s->red = p->red, p->red = d->red = false;
          rotate(p, n_dir), n = root;
        end_erase_fixup:
          p = n->fa;
          if (!p) break;
          n_dir = n->child_dir();
        }
        // Post process: see case 2 & case 4
        n->red = false;
      }

    };

    #pragma GCC diagnostic warning "-Wcomment"
    #include <iostream>
    #include <numeric>
    #include <vector>

    template <bool P6136>  // == false: P3369, == true: P6136
    struct IO_luogu_P3369_P6136 {
      int last_ans = 0;
      std::size_t n, m;
      std::vector<int> a;
      std::vector<int> ans_list;

      void init() {
        std::cin >> n;
        if (!P6136) {
          m = n;
          return;
        }
        std::cin >> m;
        a.resize(n);
        for (auto &i : a) std::cin >> i;
      }

      int opt() {
        int x;
        std::cin >> x;
        return x;
      }

      int x() {
        int x;
        std::cin >> x;
        return P6136 ? x ^ last_ans : x;
      }

      void print(int ans) { ans_list.push_back(last_ans = ans); }

      void print_total_ans() {
        if (P6136)
          std::cout << std::accumulate(ans_list.begin(), ans_list.end(), 0,
                                       std::bit_xor<int>{})
                    << '\n';
        else
          for (auto &&i : ans_list) std::cout << i << '\n';
      }
    };

    // Change the template parameter here to false for the "Luogu P3369 [Template] Balanced Binary Search Tree" code
    IO_luogu_P3369_P6136<true> io;

    int main() {
      std::cin.tie(nullptr)->sync_with_stdio(false);
      io.init();
      std::size_t n = io.n, m = io.m;
      rb_tree<std::pair<int, int>> bt;
      int cnt = 0;
      for (auto i : io.a) bt.insert(std::make_pair(i, cnt++));
      for (int i = 0, opt, x; (std::size_t)i < m; ++i) {
        opt = io.opt(), x = io.x();
        switch (opt) {
          case 1:
            bt.insert({x, cnt++});
            break;
          case 2:
            bt.erase(bt.lower_bound({x, 0}));
            break;
          case 3:
            io.print((int)bt.order_of_key({x, 0}) + 1);
            break;
          case 4:
            io.print(bt.find_by_order((uint32_t)x - 1)->data.first);
            break;
          case 6:
            io.print(bt.upper_bound({x, n + m})->data.first);
            break;
          case 5:
            auto it = bt.lower_bound({x, 0});
            io.print((it ? bt.prev(it) : bt.rightmost(bt.root))->data.first);
            break;
        }
      }
      io.print_total_ans();
      return 0;
    }
    ```

## Relationship with 2-3-4 Trees

A 2-3-4 tree is a 4-order B-tree. Like general B-trees, 2-3-4 trees can perform search, insertion, and deletion operations in $O(\log n)$ time. 2-3-4 tree nodes are of three types: 2-nodes, 3-nodes, and 4-nodes, containing one, two, or three data elements, respectively. All leaf nodes are at the same depth (the bottom level), and all data is stored in order.

2-3-4 trees and Red-Black Trees are isomorphic; any Red-Black Tree corresponds uniquely to a 2-3-4 tree. Insertion and deletion operations on a 2-3-4 tree result in node expansion, splitting, and merging, which correspond to recoloring and rotation in a Red-Black Tree. The figure below shows the Red-Black Tree nodes corresponding to 2-nodes, 3-nodes, and 4-nodes of a 2-3-4 tree. Note that a 3-node in a 2-3-4 tree corresponds to both left-leaning and right-leaning red nodes in a Red-Black Tree, so multiple Red-Black Trees may correspond to a single 2-3-4 tree.

![2-3-4-tree-rbt-1](images/2-3-4-tree-rbt-1.svg)

The figure below shows a Red-Black Tree and its corresponding 2-3-4 tree. By moving the red nodes in the Red-Black Tree up to the left or right of their parent to form a B-tree node, we obtain the corresponding 2-3-4 tree. It can be observed that the number of nodes in a Red-Black Tree equals the number of data elements in a 2-3-4 tree.

![2-3-4-tree-rbt](images/2-3-4-tree-rbt-2.svg)

You can understand Red-Black Tree insertion and deletion operations by comparing them to 2-3-4 trees.[^234-vs-rbt]

## Use in Real-World Engineering Projects

Since the Red-Black Tree is currently the most efficient general-purpose in-memory balanced tree in the industry, it is widely used in real-world engineering projects. Below are several practical use cases along with links to their source code for comparative study.

### Linux

Source code:

-   [`linux/lib/rbtree.c`](https://elixir.bootlin.com/linux/latest/source/lib/rbtree.c)

All operations in the Linux Red-Black Tree implementation are performed using iterative loops. This ensures efficiency while maintaining high readability through extensive comments; it is highly recommended that readers study this implementation. Red-Black Trees are used extensively throughout the Linux kernel; a few classic examples are listed below.

-   [CFS Non-Real-Time Task Scheduling](https://www.kernel.org/doc/html/latest/scheduler/sched-design-CFS.html)

    Since kernel version 2.6.24, Linux has used the Completely Fair Scheduler (CFS). All non-real-time runnable processes are maintained in a Red-Black Tree, keyed by their virtual runtime, to achieve fairer and more efficient task scheduling. CFS deprecated the active/expired array approach and dynamic priority calculation. It no longer tracks task sleep time or distinguishes between interactive tasks; instead, it uses a Red-Black Tree with keys calculated based on time to select the next task, determining scheduling priority based on the CPU time consumed by all tasks.

-   [epoll](https://man7.org/linux/man-pages/man7/epoll.7.html)

    epoll, short for event poll, is a Linux kernel implementation of IO multiplexing and is an improved version of the original poll/select. The Linux implementation of epoll uses a Red-Black Tree to store file descriptors.

### Nginx

Source code:

-   [`nginx/src/core/ngx_rbtree.h`](https://github.com/nginx/nginx/blob/master/src/core/ngx_rbtree.h)
-   [`nginx/src/core/ngx_rbtree.c`](https://github.com/nginx/nginx/blob/master/src/core/ngx_rbtree.c)

The user-space timer in Nginx is implemented using a Red-Black Tree. All timer nodes are maintained by a single Red-Black Tree. In every loop of the worker process, the function `ngx_process_events_and_timers` is called, which in turn calls the timer processing function `ngx_event_expire_timers`. This function repeatedly extracts the node with the smallest time value from the Red-Black Tree, checks if it has expired, and executes its associated function until the extracted node has not yet expired.

There are many public resources available for analyzing the Red-Black Tree source code in Nginx, which readers can search for and study independently.

### C++

Source code:

-   GNU libstdc++

    -   [`libstdc++-v3/include/bits/stl_tree.h`](https://github.com/gcc-mirror/gcc/blob/master/libstdc%2B%2B-v3/include/bits/stl_tree.h)
    -   [`libstdc++-v3/src/c++98/tree.cc`](https://github.com/gcc-mirror/gcc/blob/master/libstdc%2B%2B-v3/src/c%2B%2B98/tree.cc)

    Additionally, `libstdc++` provides [`__gnu_cxx::rb_tree`](https://github.com/gcc-mirror/gcc/blob/master/libstdc%2B%2B-v3/include/ext/rb_tree) in `<ext/rb_tree>`, which inherits from `std::_Rb_tree` and can be considered a type alias for external use. Note that this header is **not** part of the C++ standard, so its use is not recommended unless necessary.

    `libstdc++` also provides a Red-Black Tree in its [`pb_ds`](../lang/pb-ds/tree.md) library.

-   LLVM libcxx
    -   [`libcxx/include/__tree`](https://github.com/llvm/llvm-project/blob/main/libcxx/include/__tree)

-   Microsoft STL
    -   [`stl/inc/xtree`](https://github.com/microsoft/STL/blob/main/stl/inc/xtree)

The internal data structure for `std::set` and `std::map` in most STL implementations is a Red-Black Tree (such as those mentioned above). However, it is worth noting that the C++ standard does not mandate that `std::set` and `std::map` must be implemented using Red-Black Trees, so one should not rely on the internal data structures of `std::set` and `std::map` in engineering projects.

### OpenJDK

Source code:

-   [`java.util.TreeMap<K, V>`](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/TreeMap.java)
-   [`java.util.TreeSet<K, V>`](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/TreeSet.java)
-   [`java.util.HashMap<K, V>`](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/HashMap.java)

`TreeMap` and `TreeSet` in the JDK use Red-Black Trees as their underlying data structure. Furthermore, since JDK 1.8, if the length of the linked list in any bucket of the `HashMap` internal hash table exceeds 8, it automatically converts to a Red-Black Tree to improve lookup efficiency.

## References

-   Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to algorithms*. MIT press.
-   [Red-Black Tree - Wikipedia](https://en.wikipedia.org/wiki/Red%E2%80%93black_tree)
-   [Red-Black Tree Visualization](https://www.cs.usfca.edu/~galles/visualization/RedBlack.html)

[^gilbas1978]: L. J. Guibas and R. Sedgewick, "A dichromatic framework for balanced trees," *19th Annual Symposium on Foundations of Computer Science (sfcs 1978)*, Ann Arbor, MI, USA, 1978, pp. 8-21, doi:[10.1109/SFCS.1978.3](https://doi.org/10.1109%2FSFCS.1978.3).

[^cite_note-cormen2009-18]: <https://en.wikipedia.org/wiki/Red–black_tree#cite_note-Cormen2009-18>

[^cite_note-mehlhorn2008-17]: <https://en.wikipedia.org/wiki/Red–black_tree#cite_note-Mehlhorn2008-17>

[^cite_note-algs4-16]: <https://en.wikipedia.org/wiki/Red–black_tree#cite_note-Algs4-16>: 432–447

[^234-vs-rbt]: [This blog post](https://www.cnblogs.com/zhenbianshu/p/8185345.html) provides a detailed description.
