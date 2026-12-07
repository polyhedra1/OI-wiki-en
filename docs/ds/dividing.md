author: Xarfa

## Introduction

A Partition Tree is a data structure used to solve the problem of finding the $K$-th largest element in a range. Its constant factor and conceptual difficulty are significantly lower than those of a Persistent Segment Tree. Furthermore, since the Partition Tree is closely tied to the "K-th largest" problem, it is a data structure based on sorting.

Prerequisite knowledge: [Persistent Segment Tree](persistent-seg.md#persistent-segment-tree)

## Algorithm

### Building the Tree

Building a Partition Tree is relatively simple, though more complex compared to other trees.

![](./images/dividing-1.svg)

As shown in the figure, each level contains an array that appears unordered. In fact, every number marked in red is **destined to be distributed to the left child**. What is the rule for distribution? It is compared with the **median of the current level**: if it is less than or equal to the median, it is assigned to the left; otherwise, it is assigned to the right. However, note that it is not strictly "less than or equal to goes left, otherwise right." This is because the median might have duplicates, and it also depends on the parity of $N$. The code implementation below demonstrates a clever application of this; you can refer to it.

We cannot sort every level every time; not only would the constant factor be high, but the theoretical complexity would also be unacceptable. We realize that finding the median only requires one initial sort. Why? For example, to find the median of $[l, r]$, we simply look at `num[mid]` in the pre-sorted array.

Two key arrays:

tree[log(N), N]: The tree itself, storing all values, with space complexity $O(n\log n)$.
toleft[log(N), n]: The number of elements from $1$ to $i$ that go into the left child at each level. This needs to be understood as a prefix sum.

???+ note "Implementation"
    ```pascal
    procedure Build(left,right,deep:longint); // left, right are interval endpoints, deep is the current depth
    var
      i,mid,same,ls,rs,flag:longint; // same is used to balance the count between left and right
    begin
      if left=right then exit; // reached the leaf node
      mid:=(left+right) >> 1;
      same:=mid-left+1;
      for i:=left to right do 
        if tree[deep,i]<num[mid] then
          dec(same);
      
      ls:=left; // first pointer assigned to the left child
      rs:=mid+1; // first pointer assigned to the right child
      for i:=left to right do
      begin
        flag:=0;
        if (tree[deep,i]<num[mid])or((tree[deep,i]=num[mid])and(same>0)) then // condition for assigning to the left
        begin
          flag:=1; tree[deep+1,ls]:=tree[deep,i]; inc(ls);
          if tree[deep,i]=num[mid] then // balance left and right counts
            dec(same);
        end
        else
        begin
          tree[deep+1,rs]:=tree[deep,i]; inc(rs);
        end;
        toleft[deep,i]:=toleft[deep,i-1]+flag;
      end;
      Build(left,mid,deep+1); // continue
      Build(mid+1,right,deep+1);
    end;
    ```

### Querying

Let's briefly touch upon the Persistent Segment Tree. When using a Persistent Segment Tree to find the $K$-th smallest element in a range, we use $K$ as a baseline: if we go left, we continue; if we go right, we subtract the count of the left side. The Partition Tree works similarly.

The difficult part of the query is the **range narrowing**. In the figure below, if we query from $3$ to $7$, the next level only needs to query from $2$ to $3$. Of course, we define $[\text{left}, \text{right}]$ as the narrowed range (the target range), while $[l, r]$ remains the range of the current node. Why mark the target range? Because it serves as the **baseline for determining whether the answer lies to the left or the right**.

![](./images/dividing-2.svg)

???+ note "Implementation"
    ```pascal
    function Query(left,right,k,l,r,deep:longint):longint;
    var
      mid,x,y,cnt,rx,ry:longint;
    begin
      if left=right then // l=r is fine, as the target interval must contain the answer
        exit(tree[deep,left]);
      mid:=(l+r) >> 1;
      x:=toleft[deep,left-1]-toleft[deep,l-1]; // count of elements from l to left-1 going to the left child
      y:=toleft[deep,right]-toleft[deep,l-1]; // count of elements from l to right going to the left child
      ry:=right-l-y; rx:=left-l-x; // ry is the count from l to right going to the right child, rx is from l to left
      cnt:=y-x; // count of elements from left to right going to the left child
      if cnt>=k then // standard persistent segment tree knowledge
        Query:=Query(l+x,l+y-1,k,l,mid,deep+1) // l+x shrinks the left boundary, l+y-1 shrinks the right. For the diagram, nodes 1 and 2 are discarded.
      else
        Query:=Query(mid+rx+1,mid+ry+1,k-cnt,mid+1,r,deep+1); // Similarly shrinking the interval, but on the right side. Note to subtract cnt from k.
    end;
    ```

## Properties

Time Complexity: A single query takes $O(\log n)$. For $m$ queries, the complexity is $O(m\log n)$.

Space Complexity: Only $O(n\log n)$ integers need to be stored.

Personal test results: Persistent Segment Tree: $1482 \text{ ms}$, Partition Tree: $889 \text{ ms}$. (Non-recursive, smaller constant factor).

## Applications of the Partition Tree

Example Problem: [Luogu P3157 [CQOI2011] Dynamic Inversions](https://www.luogu.com.cn/problem/P3157)

> Problem Summary: Given a permutation of $n$ elements ($n\leq 10^5$), there are $m$ queries ($m\leq 5\times 10^4$). Each time, delete a number from the permutation and find the number of inversions in the remaining permutation.

This problem can be solved using CDQ Divide and Conquer in $\Theta(n\log^2n)$ time and $\Theta(n)$ space, and the constant factor of CDQ is also very good.

If this problem were changed to be solved online, one would typically use a Fenwick Tree + Persistent Segment Tree (Nested Trees), with a time complexity of $\Theta(n\log^2n)$ and space complexity of $\Theta(n\log^2n)$. The constant factor is slightly larger, but it can also solve the problem.

Using a Partition Tree, one can solve this problem online in $\Theta(n\log^2n)$ time and $\Theta(n\log n)$ space, with a significantly smaller constant factor than the nested tree approach (roughly equivalent to CDQ).

???+ warning "Note"
    For ease of implementation, this article divides the large array into two smaller arrays based on the median of the positions. That is, the Partition Tree described below is essentially a merge sort process, rather than a quicksort process. The top-level large array is the sorted array, and the bottom level is the original array.

For each node in the Partition Tree, we call it a "right node" if and only if it is partitioned into the right child at the next level (i.e., those numbers that appear later in the original array). Similarly, we can define a "left node." If we sort the top level into an ordered array, similar to counting inversions using merge sort, we can see that the number of inversions in an array is the sum of the number of right nodes appearing before each left node.

Now consider the deletion operation. Deleting a left node reduces the total number of inversions by the number of right nodes that appeared before it, while deleting a right node reduces the number of inversions by the number of left nodes that appear after it. Thus, we can consider dynamically maintaining "the number of right nodes before each left node" and "the number of left nodes after each right node." This can be easily maintained using a Fenwick Tree.

Note that when using a Fenwick Tree, it can only calculate the contribution within the same block of the Partition Tree and cannot jump out of the block. There is a clever way to handle this for the Fenwick Tree.

Consider that the index range of each block in the Partition Tree is always of the form $[c\times 2^k+1, (c+1)\times 2^k]$. They are listed as follows (since the code does not involve processing the bottom level of the Partition Tree, we only list down to the second-to-last level):

    [0001 0010] [0011 0100] [0101 0110] [0111 1000] [1001 1010] [1011 1100] [1101 1110] [1111 10000]  lev=1
    [0001 0010 0011 0100]   [0101 0110 0111 1000]   [1001 1010 1011 1100]   [1101 1110 1111 10000]    lev=2
    [0001 0010 0011 0100 0101 0110 0111 1000]       [1001 1010 1011 1100 1101 1110 1111 10000]        lev=3
    [0001 0010 0011 0100 0101 0110 0111 1000 1001 1010 1011 1100 1101 1110 1111 10000]                lev=4

Recall the principle of the Fenwick Tree: when jumping upwards, we perform `x += lowbit(x)` each time. As long as we do not jump out of the block while moving up, it will only affect the values of elements within the block. Upward queries are similar.

To ensure we do not jump out of the block when moving up, we only need to satisfy $lowbit(x) < 2^{lev}$.

Jumping downwards is handled differently. If the index of each block is represented using 0-indexing, it is of the form $[c\times 2^k, (c+1)\times 2^k)$. Then, simply right-shifting the value of an index by $k$ tells us which block it is in. When jumping downwards, we check at each step whether we have jumped out of the block.

Note that the maximum index accessed by a Fenwick Tree implemented this way is the power of 2 closest to $n$, so the array size cannot simply be $n$.

Since we need to modify $\log n$ levels, and the time complexity of modifying at the $k$-th level is $\Theta(k)$, the final time complexity is $\Theta(n\log n + m\log^2n)$.

Code:

```cpp
#include <algorithm>
#include <cstring>
#include <iostream>
#if defined(_MSC_VER) && !defined(__clang__)
#include <immintrin.h>
#define __builtin_clz _lzcnt_u32
#endif
using namespace std;
using lld = long long;

int ti[2][17][131073];

int lowbit(int x) { return x & (-x); }

void fixup(int k, int x) {
  for (; lowbit(x) < 1 << k; x += lowbit(x)) {
    ++ti[0][k - 1][x];
  }
  ++ti[0][k - 1][x];
}

void fixdown(int k, int x) {
  for (; ((x ^ lowbit(x)) - 1) >> k == (x - 1) >> k; x ^= lowbit(x)) {
    ++ti[1][k - 1][x];
  }
  ++ti[1][k - 1][x];
}

int queryup(int k, int x) {
  int res = 0;
  for (; lowbit(x) < 1 << k; x += lowbit(x)) {
    res += ti[1][k - 1][x];
  }
  return res + ti[1][k - 1][x];
}

int querydown(int k, int x) {
  int res = 0;
  for (; ((x ^ lowbit(x)) - 1) >> k == (x - 1) >> k; x ^= lowbit(x)) {
    res += ti[0][k - 1][x];
  }
  return res + ti[0][k - 1][x];
}

int ai[100005];
int tx[100005];

lld mgx(int* npi, int* nai, int* rxi, int* lxi, int al, int ar, int bl,
        int br) {
  int rx = 1;
  int lx = ar - al;
  lld res = 0;
  for (; al != ar || bl != br; ++npi, ++nai, ++rxi, ++lxi) {
    if (al != ar && (bl == br || tx[al] < tx[bl])) {
      --lx;
      *rxi = rx;
      *nai = tx[al];
      *npi = al;
      ++al;
    } else {
      ++rx;
      *lxi = lx;
      res += ar - al;
      *nai = tx[bl];
      *npi = bl;
      ++bl;
    }
  }
  return res;
}

int npi[1700005];
int nri[1700005];
int nli[1700005];

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  int n, m;
  cin >> n >> m;
  for (int i = 1; i <= n; ++i) cin >> ai[i];

  if (n == 1) {
    for (int i = 1; i <= m; ++i) cout << "0\n";
    return 0;
  }

  const int logn = 31 - __builtin_clz(n - 1);

  lld ans = 0;
  for (int i = logn; i >= 0; --i) {
    memcpy(tx, ai, (n + 1) * sizeof(int));
    for (int j = 1; j <= n; j += 1 << (logn - i + 1)) {
      ans += mgx(npi + n * i + j, ai + j, nri + n * i + j, nli + n * i + j, j,
                 min(n + 1, j + (1 << (logn - i))),
                 min(n + 1, j + (1 << (logn - i))),
                 min(n + 1, j + (1 << (logn - i + 1))));
    }
  }
  cout << ans << '\n';

  for (int asdf = 1; asdf < m; ++asdf) {
    int x;
    cin >> x;
    for (int i = 0, p = 0; i <= logn; ++i, p += n) {
      if (nri[p + x]) {
        ans -= nri[p + x] - querydown(logn - i + 1, x) - 1;
        fixdown(logn - i + 1, x);
      } else {
        ans -= nli[p + x] - queryup(logn - i + 1, x);
        fixup(logn - i + 1, x);
      }
      x = npi[p + x];
    }
    cout << ans << '\n';
  }
}
```

## References

Reference Blog: [Portal](https://blog.csdn.net/littlewhite520/article/details/70250722)
