author: sshwy, zhouyuyang2002, StudyingFather, Ir1d, ouuan, Enter-tainer, AtomAlpaca

## Introduction

A Cartesian tree is a binary tree where each node consists of a key-value pair $(k, w)$. The keys $k$ satisfy the Binary Search Tree (BST) property, while the values $w$ satisfy the heap property. If the keys $k$ and $w$ of a Cartesian tree are determined, with all $k$ being distinct and all $w$ being distinct, then the structure of this Cartesian tree is unique. As shown in the figure below:

![eg](./images/cartesian-tree-1.svg)

(Image source: Wikipedia)

The Cartesian tree above treats the array element values as the values $w$, and the array indices as the keys $k$. It can be observed that the keys $k$ of this tree satisfy the BST property, while the values $w$ satisfy the min-heap property. According to the property of a binary search tree, the indices within any subtree of this special Cartesian tree form a contiguous interval.

In competitive programming, when using a Cartesian tree, the array indices are typically used as the first component $k$ of the tuple, where the array indices $k$ satisfy the BST property.

In the following sections, whenever $k$ and $w$ are used, it is assumed by default that $k$ satisfies the BST property and $w$ satisfies the heap property.

## Constructing a Cartesian tree with a Monotonic Stack

### Algorithm

We consider inserting the elements into the current Cartesian tree in ascending order of $k$.

For a Cartesian tree, we define the "right chain" as the path starting from the root node and continually taking the right child until reaching a node without a right child. After inserting a new node, this node will definitely lie on the right chain. Because we insert in ascending order of $k$ (which satisfies the BST property), the newly inserted node must be at the **extreme right** of the tree. This node cannot be a left child and initially has no right child.

Then, we compare $w$ of the right chain nodes with the current node $u$ from bottom to top. If we find a node $x$ on the right chain such that $w_x < w_u$, we attach $u$ as the right child of $x$, and $x$'s original right subtree becomes the left subtree of $u$.

The red boxed part in the figure is the right chain that we maintain at all times:

![build](./images/cartesian-tree-2.svg)

Clearly, each number enters and leaves the right chain at most once (or in other words, each point exists in the right chain for a contiguous period of time). We can use a monotonic stack to maintain the right chain nodes of the current Cartesian tree. When a point is no longer on the right chain, we pop it. Since each point enters and leaves at most once, the time complexity is $O(n)$.

???+ note "Cartesian Trees and Treaps"
    In fact, a Treap is a special type of Cartesian tree, except that the values of $w$ in a Treap are completely random. A Treap has a linear-time construction algorithm; if the keys $k$ are sorted in advance, the monotonic stack algorithm described above can be used, though it is rarely done this way.

### C++ Implementation

```cpp
// stk maintains the sequence indices corresponding to nodes in the Cartesian tree
for (int i = 1; i <= n; i++) {
  int k = top;  // top represents the stack top before the operation, k represents the current stack top
  while (k > 0 && w[stk[k]] > w[i]) k--;  // Maintain nodes on the right chain
  if (k) rs[stk[k]] = i;  // stack_top.right_child := current_element
  if (k < top) ls[i] = stk[k + 1];  // current_element.left_child := last_popped_element
  stk[++k] = i;                     // Push current element onto the stack
  top = k;
}
```

## Example Problems

???+ note "[HDU 1506. Largest Rectangle in a Histogram](https://acm.hdu.edu.cn/showproblem.php?pid=1506)"
    Given $n$ positions, where the height at each position is $h_i$, find the largest subrectangle. As shown in the figure below:
    
    ![eg](./images/cartesian-tree-3.svg)
    
    The shaded region represents the largest subrectangle in the figure.

??? note "Solution Idea"
    Specifically, we treat the index as the key $k$ and $h_i$ as the value $w$ satisfying the min-heap property, constructing a Cartesian tree for $(i, h_i)$.
    
    Thus, we iterate over each node $u$, taking $w_u$ (i.e., the height $h$ of node $u$) as the height of the largest subrectangle. Since the Cartesian tree we constructed satisfies the min-heap property, the heights of all nodes within $u$'s subtree are greater than or equal to $w_u$. Furthermore, we know that the indices within $u$'s subtree form a contiguous interval. Therefore, we only need to know the subtree size to calculate the maximum subrectangle area for this interval. We update the answer using the value calculated from each point. Obviously, this can be completed in a single DFS, so the time complexity is $O(n)$.

??? note "Reference Implementation"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    using namespace std;
    using ll = long long;
    constexpr int N = 100000 + 10, INF = 0x3f3f3f3f;

    struct node {
      int idx, val, par, ch[2];

      friend bool operator<(node a, node b) { return a.idx < b.idx; }

      void init(int _idx, int _val, int _par) {
        idx = _idx, val = _val, par = _par, ch[0] = ch[1] = 0;
      }
    } tree[N];

    int root, top, stk[N];
    ll ans;

    int cartesian_build(int n) {  // Build the tree satisfying the min-heap property
      for (int i = 1; i <= n; i++) {
        int k = i - 1;
        while (tree[k].val > tree[i].val) k = tree[k].par;
        tree[i].ch[0] = tree[k].ch[1];
        tree[k].ch[1] = i;
        tree[i].par = k;
        tree[tree[i].ch[0]].par = i;
      }
      return tree[0].ch[1];
    }

    int dfs(int x) {  // A single DFS is enough to update the answers
      if (!x) return 0;
      int sz = dfs(tree[x].ch[0]);
      sz += dfs(tree[x].ch[1]);
      ans = max(ans, (ll)(sz + 1) * tree[x].val);
      return sz + 1;
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int n, hi;
      while (cin >> n, n) {
        tree[0].init(0, 0, 0);
        for (int i = 1; i <= n; i++) {
          cin >> hi;
          tree[i].init(i, hi, 0);
        }
        root = cartesian_build(n);
        ans = 0;
        dfs(root);
        cout << ans << '\n';
      }
      return 0;
    }
    ```

## References

[Cartesian tree - Wikipedia](https://en.wikipedia.org/wiki/Cartesian_tree)
