author: ChungZH, billchenchina, Chrogeek, Early0v0, ethan-enhe, HeRaNO, hsfzLZH1, iamtwz, Ir1d, konnyakuxzy, luoguojie, Marcythm, orzAtalod, StudyingFather, wy-luke, Xeonacid, CCXXXI, chenryang, chenzheAya, CJSoft, cjsoft, countercurrent-time, DawnMagnet, Enter-tainer, GavinZhengOI, Haohu Shen, Henry-ZHR, hjsjhn, hly1204, jaxvanyang, Jebearssica, kenlig, ksyx, megakite, Menci, moon-dim, NachtgeistW, onelittlechildawa, ouuan, shadowice1984, shawlleyw, shuzhouliu, SukkaW, Tiphereth-A, x2e6, Ycrpro, yifan0305, zeningc, hcx2012Git, karsl-program

## Introduction

It is well known that a Segment Tree can support fast queries for range information sums, such as the maximum subarray sum, range sum, range matrix product, etc.

However, the problem is that range queries in a standard Segment Tree might still be a bit too slow for some malicious problems.

Building a Segment Tree takes $O(n)$ merges, and each range query requires $O(\log n)$ merges. While this is acceptable for range sums, a single merge for range matrix multiplication (i.e., a matrix multiplication) has a high complexity of $O(k^3)$. Even with only $O(\log n)$ merges, the time taken can sometimes be unacceptable.

The so-called "Cat Tree" is a static Segment Tree that does not support updates, only fast range queries. This approach is only significantly valuable when the number of queries is large ($m = \Omega(n)$).

Constructing such a static Segment Tree requires $O(n \log n)$ merge operations, but each query then requires only $O(1)$ merge operations.

When processing information with high merge costs like matrix multiplication, using a Cat Tree can reduce the per-query complexity from $O(k^3 \log n)$ to $O(k^3)$.

Note that when dealing with static range linear basis queries, although a Cat Tree can optimize the complexity of range linear bases implemented via a standard Segment Tree, there is an approach with better time and space complexities: [Prefix Linear Basis](../math/linear-algebra/basis.md#extension-prefix-linear-basis). Furthermore, while a standard Segment Tree can handle dynamic range linear basis problems, for static range linear basis queries, a Cat Tree is not only more complex to implement and not the optimal solution, but it also offers no functional advantages.

## Principle

When querying the information sum of a range $[l, r]$, we find the LCA of the nodes representing $[l, l]$ and $[r, r]$ on the Segment Tree. Let the range represented by this node $p$ be $[L, R]$. We will discover some very interesting properties:

1.  The range $[L, R]$ must completely contain $[l, r]$. Obviously, because $p$ is an ancestor of both $l$ and $r$.

2.  The range $[l, r]$ must cross the midpoint of $[L, R]$. Since $p$ is the LCA of $l$ and $r$, it means that the left child of $p$ is an ancestor of $l$ but not $r$, and the right child of $p$ is an ancestor of $r$ but not $l$. Therefore, $l$ must be within the range $[L, \mathit{mid}]$, and $r$ must be within the range $(\mathit{mid}, R]$.

By utilizing these two properties, the query complexity can be reduced to $O(1)$.

## Implementation

Specifically, during tree construction, for a node on the Segment Tree, let its represented range be $(l, r]$.

Unlike a traditional Segment Tree which only stores the sum of $(l, r]$ in this node, we additionally store the suffix sum array of $(l, \mathit{mid}]$ and the prefix sum array of $(\mathit{mid}, r]$ inside this node.

Thus, the building complexity is $T(n) = 2T(n/2) + O(n) = O(n \log n)$. Similarly, the space complexity increases from the original $O(n)$ to $O(n \log n)$.

Next is the most crucial part: the query.

If the query range is $[l, r]$, we find the LCA of the node representing $[l, l]$ and the node representing $[r, r]$, and denote it as $p$.

According to the two properties just discussed, $l$ and $r$ lie within the range contained by $p$ and must cross the midpoint of $p$.

This means we can use the prefix sum array and suffix sum array inside $p$ to split $[l, r]$ into $[l, \mathit{mid}] + (\mathit{mid}, r]$, thereby piecing together the range $[l, r]$.

And this process requires only $O(1)$ merge operations!

However, it seems we have missed something?

The complexity of finding the LCA does not yet seem to be $O(1)$. A naive approach takes $O(\log n)$, the binary lifting method takes $O(\log \log n)$, and converting it to a Sparse Table has too high of a cost...

## Heap-Style Tree Construction

Specifically, we pad the sequence to the nearest power of $2$, and then build the Segment Tree.

At this point, we find that the LCA index of two nodes on the Segment Tree is simply the Longest Common Prefix (LCP) of the binary representations of the two nodes' indices.

With a little thought, it can be found that under the binary representations of $x$ and $y$, `lcp(x,y)=x>>digits[x^y]` (where `digits[x]` denotes the number of bits of $x$ in binary, i.e., $\lfloor \log_2 x \rfloor + 1$).

Therefore, by precomputing a `digits` array, we can easily accomplish the task of finding the LCA.

Thus, we have constructed a Cat Tree.

Since prefix sums and suffix sums need to be computed during tree construction, for information like matrix multiplication where the merge complexity is $O(k^3)$, the construction complexity is $O(n \log n \cdot k^3)$. On this basis, the Cat Tree reduces the single-query complexity of static range matrix multiplication queries from $O(k^3 \log n)$ to $O(k^3)$. Consequently, when the number of queries is large ($m = \Omega(n)$), it optimizes the total complexity of processing $m$ queries from $O(n \cdot k^3 + m \cdot k^3 \log n)$ to $O(n \log n \cdot k^3 + m \cdot k^3)$.

### References

-   [immortalCO's Blog](https://immortalco.blog.uoj.ac/blog/2102)
-   [\[Kle77\]](http://ieeexplore.ieee.org/document/1675628/) V. Klee, "Can the Measure of be Computed in Less than O (n log n) Steps?," Am. Math. Mon., vol. 84, no. 4, pp. 284–285, Apr. 1977.
-   [\[BeW80\]](https://www.tandfonline.com/doi/full/10.1080/00029890.1977.11994336) Bentley and Wood, "An Optimal Worst Case Algorithm for Reporting Intersections of Rectangles," IEEE Trans. Comput., vol. C–29, no. 7, pp. 571–577, Jul. 1980.
