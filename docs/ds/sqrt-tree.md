## Introduction

Given a sequence ${\left\langle a_i\right\rangle}_{i=1}^n$ of length $n$ and an associative operation $\circ$ (for example, $\gcd, \min, \max, +, \operatorname{and}, \operatorname{or}, \operatorname{xor}$ all satisfy associativity), we need to answer range queries $[l,r]$, computing $a_l\circ a_{l+1}\circ\dotsb\circ a_{r}$.

A Sqrt Tree can preprocess the data in $O(n\log\log n)$ time and answer queries in $O(1)$ time.

## Explanation

### Sequence Decomposition

First, we divide the entire sequence into $O(\sqrt{n})$ blocks, each of size $O(\sqrt{n})$. For each block, we compute:

1.  $P_i$: prefix range queries within the block.
2.  $S_i$: suffix range queries within the block.
3.  An additional array $\left\langle B_{i,j}\right\rangle$ representing the range answer from block $i$ to block $j$.

For example, suppose $\circ$ represents addition $+$, and the sequence is $\{1,2,3,4,5,6,7,8,9\}$.

First, we divide the sequence into three blocks: $\{1,2,3\}$, $\{4,5,6\}$, and $\{7,8,9\}$.

Then the prefix range answers and suffix range answers for each block are:

$$
\begin{aligned}
&P_1=\{1,3,6\},S_1=\{6,5,3\}\\
&P_2=\{4,9,15\},S_2=\{15,11,6\}\\
&P_3=\{7,15,24\},S_3=\{24,17,9\}\\
\end{aligned}
$$

The $B$ array is:

$$
B=\begin{bmatrix}
6 & 21 & 45\\
0 & 15 & 39\\
0 & 0 & 24\\
\end{bmatrix}
$$

(For invalid cases where $i>j$, we assume the answer is 0).

Clearly, we can preprocess these values in $O(n)$ time, and the space complexity is also $O(n)$. Once processed, we can use them to answer cross-block queries in $O(1)$ time. However, when the entire query range falls within a single block, further processing is needed.

### Constructing a Tree

We can recursively construct the above structure within each block to support intra-block queries. Blocks of size $1$ can answer queries in $O(1)$ time. This builds a tree where each node represents a range of the sequence. Leaf nodes have a range length of $1$ or $2$. A node of size $k$ has $O(\sqrt{k})$ child nodes, so the total height of the tree is $O(\log\log n)$, and the total range length at each level is $O(n)$. Therefore, the complexity of building this tree is $O(n\log\log n)$.

??? note "Proof of Tree Height"
    By definition, let the subtree height of a node "controlling" $n$ elements be $T(n)$, we can write the recurrence relation:
    
    $$
    T(n)=T(\sqrt n)+1
    $$
    
    Using the substitution $n=2^m$, we get:
    
    $$
    T(2^m)=T(2^{\frac m2})+1
    $$
    
    Further defining $S(m)=T(2^m)$, and substituting it in:
    
    $$
    S(m)=S(\dfrac m2)+1
    $$
    
    According to the Master Theorem, $S(m)=O(\log m)$, hence $T(n)=S(\log n)=O(\log\log n)$.

Now we can answer queries in $O(log\log n)$ time. For a query $[l,r]$, we only need to quickly find the node $u$ with the minimum range length that contains $[l,r]$, such that $[l,r]$ crosses blocks within $u$'s decomposition, allowing us to compute the answer in $O(1)$ time. The overall complexity for a single query is $O(\log\log n)$ because the tree height is $O(\log\log n)$. However, we can still optimize this process.

### Optimizing Query Complexity

A natural idea is to binary search the height, and then check validity in $O(1)$ time. This reduces the complexity to $O(\log\log\log n)$. However, we can accelerate this process even further.

Let us assume that:

1.  The size of every block is an integer power of $2$.
2.  The block size at each level is uniform.

To achieve this, we need to pad the end of the sequence with some $0$ elements so that its length becomes a power of $2$. Although some blocks may double in size compared to the original, the size remains $O(\sqrt{k})$, so the complexity of preprocessing the blocks remains $O(n)$.

Now we can easily check whether a query range is entirely contained within a single block. For a range $[l,r]$ (0-indexed), we write the endpoints in binary. For example, for $k=4, l=39, r=46$, their binary representations are:

$$
l = 39_{10} = 100111_2,
r = 46_{10} = 101110_2
$$

We know that the range length at each level is uniform, and the block size is also uniform ($2^k=2^4=16$ in the example above). These blocks completely cover the entire sequence, so the first block represents the elements $[0,15]$ (binary representation $[000000_2, 001111_2]$), the second block represents $[16,31]$ (binary representation $[010000_2, 011111_2]$), and so on. We observe that the positions of elements within the same block differ only in the last $k$ bits ($k=4$ in the above example). Since $l$ and $r$ in the example also differ only in the last $k$ bits, they belong to the same block.

Therefore, we need to check whether the two endpoints of the range differ only in the last $k$ bits, i.e., $l\oplus r\le 2^k-1$. Thus, we can quickly find the level where the answer range resides:

1.  For each $i\in [1,n]$, we find the highest set bit (the most significant bit of $1$) of $i$.
2.  Now for a query $[l,r]$, we compute the highest set bit of $l\oplus r$, which allows us to quickly determine the level of the answer range.

Thus, we can answer queries in $O(1)$ time.

## Element Update Process

We can update elements on a Sqrt Tree, supporting both point updates and range updates.

### Point Update

Consider a point assignment operation $a_x=\text{val}$, and we want to efficiently update the information.

#### Naive Implementation

First, let's look at what happens to a Sqrt Tree after a point update.

Consider a node of length $l$ and its corresponding sequence: $\left\langle P_i\right\rangle,\left\langle S_i\right\rangle,\left\langle B_{i,j}\right\rangle$. It is easy to see that only $O(\sqrt{l})$ elements change in $\left\langle P_i\right\rangle$ and $\left\langle S_i \right\rangle$. However, $O(l)$ elements change in $\left\langle B_{i,j}\right\rangle$. Therefore, we need to update $O(l)$ elements on the tree. Hence, the complexity of a point update on a Sqrt Tree is $O(n+\sqrt{n}+\sqrt{\sqrt{n}}+\dotsb)=O(n)$.

#### Replacing the B Array with a Sqrt Tree

Notice that the bottleneck of point updates lies in updating $\left\langle B_{i,j}\right\rangle$ at the root node. Therefore, we try to replace $\left\langle B_{i,j}\right\rangle$ at the root node with another Sqrt Tree, which we call $index$. Its role is the same as the original 2D array, maintaining the answer for the entire query range. Other non-root nodes still use $\left\langle B_{i,j}\right\rangle$ for maintenance. Note that if the root node of a Sqrt Tree has an $index$ structure, we say the Sqrt Tree has **indices**; if the root node has a $\left\langle B_{i,j}\right\rangle$ structure, we say it has **no indices**. The $index$ tree itself has no indices.

Therefore, we can update the $index$ tree as follows:

1.  Update $\left\langle P_i\right\rangle$ and $\left\langle S_i\right\rangle$ in $O(\sqrt{n})$ time.
2.  Update $index$. Its length is $O(n)$, but we only need to update a single element in it (the element representing the block that changed). The time complexity of this step is $O(\sqrt{n})$ (using the naive implementation algorithm).
3.  Enter the child node that changed and update the information in $O(\sqrt{n})$ time using the naive implementation algorithm.

Note that the query complexity remains $O(1)$ because we use the $index$ tree at most once. Thus, the complexity of a point update is $O(\sqrt{n})$.

### Range Update

The Sqrt Tree also supports range cover operations $\operatorname{Update}(l,r,x)$, which assigns $x$ to all numbers in the range $[l,r]$. There are two ways to implement this: one takes $O(\sqrt{n}\log\log n)$ time to update information and $O(1)$ time to query; the other takes $O(\sqrt{n})$ time to update information, but increases the query time to $O(\log\log n)$.

We can push lazy tags on the Sqrt Tree similarly to a Segment Tree. However, there is a slight difference in a Sqrt Tree. Since pushing down a lazy tag of a node can take $O(\sqrt{n})$ time, instead of pushing down tags during queries, we check whether the parent node has a tag, and if so, push it down.

#### First Implementation

In the first implementation, we only attach lazy tags to nodes at the $1\text{-st}$ level (nodes with range length $O(\sqrt{n})$). When pushing down tags, we directly update the entire subtree with a complexity of $O(\sqrt{n}\log\log n)$. The operation process is as follows:

1.  Consider the nodes at the $1\text{-st}$ level. For those nodes completely contained within the update range, attach a lazy tag to them.

2.  There are two blocks that are partially covered by the range. We directly **rebuild** these two blocks in $O(\sqrt{n}\log\log n)$ time. If a block already carried a previous lazy tag, we push it down during the rebuild.

3.  Update $\left\langle P_i\right\rangle$ and $\left\langle S_i\right\rangle$ of the root node with a time complexity of $O(\sqrt{n})$.

4.  Rebuild the $index$ tree with a time complexity of $O(\sqrt{n}\log\log n)$.

Now we can efficiently complete range updates. How do we answer queries using lazy tags? The operation is as follows:

1.  If our query range is contained within a block that has a lazy tag, we can use the lazy tag to compute the answer.

2.  If our query spans multiple blocks, we only need to care about the answers for the leftmost and rightmost incomplete blocks. The answers for the middle blocks can be queried in the $index$ tree (since the $index$ tree is rebuilt after each modification), with a complexity of $O(1)$.

Therefore, the query complexity remains $O(1)$.

#### Second Implementation

In this implementation, we can attach a lazy tag to every node. Therefore, when processing queries, we need to consider the lazy tags of ancestors, and the query complexity becomes $O(\log\log n)$. However, the time complexity of updating information becomes faster. The operation process is as follows:

1.  For blocks completely contained within the update range, we add lazy tags to these blocks with a complexity of $O(\sqrt{n})$.
2.  For blocks partially covered by the update range, update $\left\langle P_i\right\rangle$ and $\left\langle S_i\right\rangle$ with a complexity of $O(\sqrt{n})$ (since there are only two modified blocks).
3.  Update the $index$ tree with a complexity of $O(\sqrt{n})$ (using the same update algorithm).
4.  Update $\left\langle B_{i,j}\right\rangle$ for subtrees without indices.
5.  Recursively update the two ranges that were not fully covered.

The time complexity is $O(\sqrt{n}+\sqrt{\sqrt{n}}+\dotsb)=O(\sqrt{n})$.

## Implementation

The following implementation builds the tree in $O(n\log\log n)$ time, answers queries in $O(1)$ time, and performs point updates in $O(\sqrt{n})$ time.

```cpp
SqrtTreeItem op(const SqrtTreeItem &a, const SqrtTreeItem &b);

int log2Up(int n) {
  int res = 0;
  while ((1 << res) < n) {
    res++;
  }
  return res;
}

class SqrtTree {
 private:
  int n, lg, indexSz;
  vector<SqrtTreeItem> v;
  vector<int> clz, layers, onLayer;
  vector<vector<SqrtTreeItem>> pref, suf, between;

  void buildBlock(int layer, int l, int r) {
    pref[layer][l] = v[l];
    for (int i = l + 1; i < r; i++) {
      pref[layer][i] = op(pref[layer][i - 1], v[i]);
    }
    suf[layer][r - 1] = v[r - 1];
    for (int i = r - 2; i >= l; i--) {
      suf[layer][i] = op(v[i], suf[layer][i + 1]);
    }
  }

  void buildBetween(int layer, int lBound, int rBound, int betweenOffs) {
    int bSzLog = (layers[layer] + 1) >> 1;
    int bCntLog = layers[layer] >> 1;
    int bSz = 1 << bSzLog;
    int bCnt = (rBound - lBound + bSz - 1) >> bSzLog;
    for (int i = 0; i < bCnt; i++) {
      SqrtTreeItem ans;
      for (int j = i; j < bCnt; j++) {
        SqrtTreeItem add = suf[layer][lBound + (j << bSzLog)];
        ans = (i == j) ? add : op(ans, add);
        between[layer - 1][betweenOffs + lBound + (i << bCntLog) + j] = ans;
      }
    }
  }

  void buildBetweenZero() {
    int bSzLog = (lg + 1) >> 1;
    for (int i = 0; i < indexSz; i++) {
      v[n + i] = suf[0][i << bSzLog];
    }
    build(1, n, n + indexSz, (1 << lg) - n);
  }

  void updateBetweenZero(int bid) {
    int bSzLog = (lg + 1) >> 1;
    v[n + bid] = suf[0][bid << bSzLog];
    update(1, n, n + indexSz, (1 << lg) - n, n + bid);
  }

  void build(int layer, int lBound, int rBound, int betweenOffs) {
    if (layer >= (int)layers.size()) {
      return;
    }
    int bSz = 1 << ((layers[layer] + 1) >> 1);
    for (int l = lBound; l < rBound; l += bSz) {
      int r = min(l + bSz, rBound);
      buildBlock(layer, l, r);
      build(layer + 1, l, r, betweenOffs);
    }
    if (layer == 0) {
      buildBetweenZero();
    } else {
      buildBetween(layer, lBound, rBound, betweenOffs);
    }
  }

  void update(int layer, int lBound, int rBound, int betweenOffs, int x) {
    if (layer >= (int)layers.size()) {
      return;
    }
    int bSzLog = (layers[layer] + 1) >> 1;
    int bSz = 1 << bSzLog;
    int blockIdx = (x - lBound) >> bSzLog;
    int l = lBound + (blockIdx << bSzLog);
    int r = min(l + bSz, rBound);
    buildBlock(layer, l, r);
    if (layer == 0) {
      updateBetweenZero(blockIdx);
    } else {
      buildBetween(layer, lBound, rBound, betweenOffs);
    }
    update(layer + 1, l, r, betweenOffs, x);
  }

  SqrtTreeItem query(int l, int r, int betweenOffs, int base) {
    if (l == r) {
      return v[l];
    }
    if (l + 1 == r) {
      return op(v[l], v[r]);
    }
    int layer = onLayer[clz[(l - base) ^ (r - base)]];
    int bSzLog = (layers[layer] + 1) >> 1;
    int bCntLog = layers[layer] >> 1;
    int lBound = (((l - base) >> layers[layer]) << layers[layer]) + base;
    int lBlock = ((l - lBound) >> bSzLog) + 1;
    int rBlock = ((r - lBound) >> bSzLog) - 1;
    SqrtTreeItem ans = suf[layer][l];
    if (lBlock <= rBlock) {
      SqrtTreeItem add =
          (layer == 0) ? (query(n + lBlock, n + rBlock, (1 << lg) - n, n))
                       : (between[layer - 1][betweenOffs + lBound +
                                             (lBlock << bCntLog) + rBlock]);
      ans = op(ans, add);
    }
    ans = op(ans, pref[layer][r]);
    return ans;
  }

 public:
  SqrtTreeItem query(int l, int r) { return query(l, r, 0, 0); }

  void update(int x, const SqrtTreeItem &item) {
    v[x] = item;
    update(0, 0, n, 0, x);
  }

  SqrtTree(const vector<SqrtTreeItem> &a)
      : n((int)a.size()), lg(log2Up(n)), v(a), clz(1 << lg), onLayer(lg + 1) {
    clz[0] = 0;
    for (int i = 1; i < (int)clz.size(); i++) {
      clz[i] = clz[i >> 1] + 1;
    }
    int tlg = lg;
    while (tlg > 1) {
      onLayer[tlg] = (int)layers.size();
      layers.push_back(tlg);
      tlg = (tlg + 1) >> 1;
    }
    for (int i = lg - 1; i >= 0; i--) {
      onLayer[i] = max(onLayer[i], onLayer[i + 1]);
    }
    int betweenLayers = max(0, (int)layers.size() - 1);
    int bSzLog = (lg + 1) >> 1;
    int bSz = 1 << bSzLog;
    indexSz = (n + bSz - 1) >> bSzLog;
    v.resize(n + indexSz);
    pref.assign(layers.size(), vector<SqrtTreeItem>(n + indexSz));
    suf.assign(layers.size(), vector<SqrtTreeItem>(n + indexSz));
    between.assign(betweenLayers, vector<SqrtTreeItem>((1 << lg) + bSz));
    build(0, 0, n, 0);
  }
};
```

## Practice Problems

[CodeChef - SEGPROD](https://www.codechef.com/NOV17/problems/SEGPROD)

**Original translation of this page is adapted from [Sqrt Tree - Algorithms for Competitive Programming](https://cp-algorithms.com/data_structures/sqrt-tree.html), licensed under CC-BY-SA 4.0.**
