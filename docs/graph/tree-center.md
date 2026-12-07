author: littleparrot12345

## Definition

In a tree, if node $x$ acts as the root such that the longest path starting from $x$ is minimized, then $x$ is called a **center** of the tree.

## Properties

-   The center of a tree is not necessarily unique, but there are at most $2$ centers, and they are adjacent to each other.
-   The center of a tree always lies on the diameter of the tree.
-   The paths from all points in the tree to their respective farthest points must intersect at the center of the tree.
-   When the center of the tree is the root node, the two paths leading to the endpoints of the diameter are the longest path and the second longest path, respectively.
-   When merging two trees with a single edge, connecting the centers of the two trees minimizes the diameter of the new tree.
-   The distance from the center of the tree to any other node does not exceed half of the tree's diameter.

## Algorithm

Find a node $x$ such that when it is treated as the root, the length of the longest path is minimized.

### Steps

1.  Maintain $len1_x$, representing the longest path within the subtree of node $x$.
2.  Maintain $len2_x$, representing the longest path in the subtree of node $x$ that does not overlap with $len1_x$.
3.  Maintain $up_x$, representing the longest path outside the subtree of node $x$, which must pass through the parent of $x$.
4.  Find a node $x$ that minimizes $\max(len1_x, up_x)$; then $x$ is the center of the tree.

???+ note "Reference Code"
    ```cpp
    // This code defaults node numbering to start from 1, i.e., i ∈ [1,n], and uses vector for graph storage
    int d1[N], d2[N], up[N], x, y, mini = 1e9;  // d1 and d2 correspond to len1 and len2 mentioned above
    
    struct node {
      int to, val;  // to is the target node of the edge, val is the edge weight
    };
    
    vector<node> nbr[N];
    
    void dfsd(int cur, int fa) {  // Calculate len1 and len2
      for (node nxtn : nbr[cur]) {
        int nxt = nxtn.to, w = nxtn.val;  // nxt is the node connected by this edge, w is the edge weight
        if (nxt == fa) {
          continue;
        }
        dfsd(nxt, cur);
        if (d1[nxt] + w > d1[cur]) {  // Can update the longest chain
          d2[cur] = d1[cur];
          d1[cur] = d1[nxt] + w;
        } else if (d1[nxt] + w > d2[cur]) {  // Cannot update the longest chain, but can update the second longest chain
          d2[cur] = d1[nxt] + w;
        }
      }
    }
    
    void dfsu(int cur, int fa) {
      for (node nxtn : nbr[cur]) {
        int nxt = nxtn.to, w = nxtn.val;
        if (nxt == fa) {
          continue;
        }
        up[nxt] = up[cur] + w;
        if (d1[nxt] + w != d1[cur]) {  // If the longest chain in its own subtree is not in the nxt subtree
          up[nxt] = max(up[nxt], d1[cur] + w);
        } else {  // The longest chain in its own subtree is in the nxt subtree, can only use the second longest chain
          up[nxt] = max(up[nxt], d2[cur] + w);
        }
        dfsu(nxt, cur);
      }
    }
    
    void GetTreeCenter() {  // Find the center(s) of the tree, denoted as x and y (if they exist)
      dfsd(1, 0);
      dfsu(1, 0);
      for (int i = 1; i <= n; i++) {
        if (max(d1[i], up[i]) < mini) {  // Found the current point that minimizes max(len1[x], up[x])
          mini = max(d1[i], up[i]);
          x = i;
          y = 0;
        } else if (max(d1[i], up[i]) == mini) {  // The other center
          y = i;
        }
      }
    }
    ```

### Example

Suppose we have a tree as shown below:

```text
           A
          / \
         B   C
        / \   \
       D   E   F
```

-   The diameter of the tree is $D \rightarrow B \rightarrow A \rightarrow C \rightarrow F$, with a length of $4$.
-   The center of the tree is node $A$, because the longest paths starting from $A$ (to $D$ or $F$) are both $2$.
-   If $B$ or $C$ were chosen as the root of the tree, the longest paths starting from these nodes would increase, so they are not the center of the tree.

### Time Complexity

The time complexity of the above algorithm is $O(n)$, where $n$ is the number of nodes in the tree.

## References

-   [TutorialsPoint: Centers of a Tree](https://www.tutorialspoint.com/centers-of-a-tree)
-   [ProofWiki: Definition of Center of Tree](https://proofwiki.org/wiki/Definition:Center_of_Tree)
-   [Wikipedia: Tree (graph theory)](https://en.wikipedia.org/wiki/Tree_%28graph_theory%29#Properties)
