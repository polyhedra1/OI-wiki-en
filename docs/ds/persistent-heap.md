Persistent leftist heaps are generally used to solve the $k$-th shortest path problem.

If the time complexity of a mergeable heap is not amortized, its time complexity for a single operation after persistence is guaranteed to be $O(\log n)$, meaning it will not degenerate due to pathological test data.

## Persistent Leftist Tree

Before studying this content, please first review the relevant concepts of [Leftist Tree](./leftist-tree.md).

### Algorithm

Review the merge process of a leftist tree. Suppose we want to merge two leftist trees rooted at $x$ and $y$ respectively, and the maintained leftist tree satisfies the min-heap property:

1. If either $x$ or $y$ is a null node, return $x+y$.

2. Choose the node with the smaller value between $x$ and $y$ as the root of the merged leftist tree.

3. Recursively merge the right subtree of $x$ with $y$, and set the resulting root node as the right child of $x$.

4. Maintain the leftist property of the currently merged leftist tree, update the `dist` value, and return the chosen root node.

Since each recursion decreases `dist[x] + dist[y]` by one, and `dist[x]` is $O(\log n)$, at most $O(\log n)$ nodes are modified in a single operation. Therefore, the time complexity of this process is $O(\log n)$.

Persistence requires preserving historical information so that previous versions can be accessed later. To make a leftist tree persistent, we need to copy the path that is modified along the way.

Thus, the merge process of a persistent leftist tree is as follows:

1. If either $x$ or $y$ is a null node, return $x+y$.

2. Choose the node with the smaller value between $x$ and $y$, and create a copy $p$ of this node as the root of the merged leftist tree.

3. Recursively merge the right subtree of $p$ with $y$, and set the resulting root node as the right child of $p$.

4. Maintain the leftist property of the leftist tree rooted at $p$, update its `dist` value, and return $p$.

Since a leftist tree modifies and creates at most $O(\log n)$ nodes per operation, let $m$ be the number of operations. The time complexity and space complexity of the persistent leftist tree are both $O(m\log n)$.

### Reference Implementation

```cpp
int merge(int x, int y) {
  if (!x || !y) return x + y;
  if (v[x] > v[y]) swap(x, y);
  int p = ++cnt;
  lc[p] = lc[x];
  v[p] = v[x];
  rc[p] = merge(rc[x], y);
  if (dist[lc[p]] < dist[rc[p]]) swap(lc[p], rc[p]);
  dist[p] = dist[rc[p]] + 1;
  return p;
}
```
