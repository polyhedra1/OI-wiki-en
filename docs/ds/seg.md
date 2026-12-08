author: Ir1d, hsfzLZH1, Tiphereth-A, ksyx, Marcythm, StudyingFather, Xeonacid, ChungZH, Early0v0, chenryang, Enter-tainer, CCXXXI, cjsoft, HeRaNO, konnyakuxzy, NachtgeistW, orzAtalod, wy-luke, amlhdsan, billchenchina, c-forrest, Chrogeek, countercurrent-time, ethan-enhe, GavinZhengOI, H-J-Granger, iamtwz, luoguojie, AKindMouse, AngelKitty, chenzheAya, CJSoft, DawnMagnet, diauweb, ezoixx130, GekkaSaori, Gesrua, Haohu Shen, Henry-ZHR, hjsjhn, hly1204, jaxvanyang, Jebearssica, kenlig, Konano, kxccc, LovelyBuggies, lychees, Makkiy, megakite, Menci, mgt, minghu6, moon-dim, onelittlechildawa, ouuan, P-Y-Y, Peanut-Tang, PotassiumWings, SamZhangQingChuan, shadowice1984, shawlleyw, shuzhouliu, sshwy, SukkaW, Suyun514, weiyong1024, x2e6, Ycrpro, yifan0305, zeningc

## Introduction

A segment tree is a data structure commonly used in competitive programming to maintain **interval information**.

A segment tree can implement operations such as point updates, point queries, range updates, and range queries within $O(\log N)$ time complexity.

## Basic Structure and Operations

A segment tree is a binary tree. Each of its nodes stores information about a specific interval:

-   Leaf nodes store information about a single element $x$, which can also be viewed as information over an interval of length $1$, denoted as $[x, x]$.
-   The leaf nodes of a subtree rooted at a non-leaf node form a contiguous interval $[l, r]$. Thus, that node stores information over the interval $[l, r]$.

A non-leaf node always has two child nodes, and its corresponding interval is precisely the disjoint union of the intervals corresponding to these two child nodes. Suppose a non-leaf node stores information over the interval $[l, r]~(l < r)$. Then, its two child nodes store information over $[l, m]$ and $[m+1, r]$ respectively, where $l \le m < r$.

The root node of the segment tree stores information over the entire interval $[L, R]$. The scale of the segment tree is represented by the length of this interval, $N = R - L + 1$.

### Interval Information

Segment trees can maintain interval information. This section introduces the common properties that interval information must satisfy and their corresponding implementation methods.

Generally, **interval information** is a function $\varphi:\mathcal I\rightarrow M$ with intervals as independent variables, where $\mathcal I$ denotes all subintervals of $[L, R]$ (including the empty interval), and $M$ denotes the space of possible values for the interval information—referred to in this article as the **information space**. The interval information $\varphi$ stored in a segment tree must satisfy the following properties:

1.  If an interval is partitioned into two subintervals, the corresponding information can also be obtained by merging the information of the subintervals. That is, if $I$ is the disjoint union of $I_1$ and $I_2$, with $I_1$ located to the left of $I_2$, then $\varphi(I)=\varphi(I_1)\circ\varphi(I_2)$, where the operation $\circ$ denotes the **information merge** operation.
2.  When an interval is partitioned into the disjoint union of multiple subintervals, the result of merging these subintervals' information is independent of the manner of partitioning and association; it is always equal to the information of the original interval. That is, the operation $\circ$ satisfies associativity.
3.  The empty interval $\varnothing$ also has a well-defined piece of information $e=\varphi(\varnothing)$. Moreover, because any interval $I$ can be viewed as the disjoint union of itself and the empty interval $\varnothing$, merging any interval information with the empty interval information remains unchanged. That is, $\varphi(I)\circ e = e\circ\varphi(I) = \varphi(I)$. This indicates that $e$ is the identity element for the operation $\circ$.

These properties guarantee that when querying the information corresponding to an interval $I$, as long as we can find a series of nodes whose corresponding intervals form a partition of $I$, the information of interval $I$ can be merged from the information stored in these nodes.

Interval information can be merged, the merge operation is associative, and an identity element exists. These properties imply that the information space $M$ forms a [monoid](../math/algebra/basic.md#groups) under the information merge operation $\circ$.[^monoid]

???+ info "Convention"
    When providing reference implementations for segment tree operations, this article assumes that the elements of the information space $M$ are stored in an `Info` struct, whose default constructor yields the identity element, and which overloads the addition operator to implement the information merge operation.

???+ example "Examples"
    There are many interval information types that satisfy the monoid properties. Interval length, interval sum, interval product, and interval maximum are simple examples. Their corresponding monoids are $(\mathbf N,+),~(\mathbf R,+),~(\mathbf R,\times),~(\mathbf R\cup\{-\infty\},\max)$ respectively, and their corresponding identity elements are $0,0,1,-\infty$ respectively. These examples can be extended to other common operations that satisfy monoid properties, such as bitwise XOR, matrix multiplication, and function composition.
    
    There are also more complex examples. For instance, the maximum (non-empty) subarray sum can also be maintained via a monoid. Of course, if we only maintain a single variable for the maximum subarray sum, the merge operation cannot be performed. For a partition $I = I_1 \cup I_2$, the maximum subarray sum of interval $I$ might be achieved within a subinterval of $I_1$, within a subinterval of $I_2$, or across a subinterval spanning both $I_1$ and $I_2$. To compute the maximum for the last case, one needs to record the interval sum, the maximum (non-empty) prefix sum, and the maximum (non-empty) suffix sum respectively.
    
    === "Interval Sum"
        ```cpp
        // Sum.
        struct Info {
          long long sum;

          Info(long long x = 0) : sum(x) {}

          Info operator+(const Info& o) const { return Info(sum + o.sum); }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        ```
    
    === "Interval Maximum (Non-negative Range)"
        ```cpp
        // Range max; -1 marks the empty interval.
        struct Info {
          int ma;

          Info(int _ma = -1) : ma(_ma) {}

          Info operator+(const Info& o) const { return Info(std::max(ma, o.ma)); }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        ```
    
    === "Linear Function"
        ```cpp
        // Affine function: f(x) = ax + b.
        // Composition: (f1 + f2)(x) = f2(f1(x)).
        // Identity: e(x) = x.
        struct Info {
          int a, b;

          Info(int _a = 1, int _b = 0) : a(_a), b(_b) {}

          Info operator+(const Info& o) const {
            return Info((long long)o.a * a % M, ((long long)o.a * b + o.b) % M);
          }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        ```
    
    === "Maximum Non-Empty Subarray Sum"
        ```cpp
        // Maximum (non-empty) subarray sum
        struct Info {
          int sum;  // sum of the whole interval
          int lma;  // maximum sum of a non-empty prefix
          int rma;  // maximum sum of a non-empty suffix
          int ma;   // maximum sum of a non-empty subarray

          Info() : sum(0), lma(-1e9), rma(-1e9), ma(-1e9) {}

          Info(int x) : sum(x), lma(x), rma(x), ma(x) {}

          Info(int _s, int _l, int _r, int _m) : sum(_s), lma(_l), rma(_r), ma(_m) {}

          Info operator+(const Info& o) const {
            return Info(sum + o.sum, std::max(lma, sum + o.lma),
                        std::max(rma + o.sum, o.rma),
                        std::max(std::max(ma, o.ma), rma + o.lma));
          }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        ```

Note that the merging of interval information is not necessarily commutative. When executing the merge operation, the order of subintervals from left to right must be strictly followed.

### Recursive Tree Construction and Storage Methods

To minimize the tree height as much as possible, the current node's interval $[l, r]$ should be divided into two parts as evenly as possible. To achieve this, we commonly choose

$$
m = \left\lfloor\dfrac{l + r}{2}\right\rfloor.
$$

Thus, if the current node's interval length is $n > 1$, its two child nodes $[l, m]$ and $[m+1, r]$ correspond to intervals of lengths $\lceil n/2\rceil$ and $\lfloor n/2\rfloor$ respectively. The resulting segment tree has a height of $\lceil\log_2N\rceil$. This guarantees that the segment tree is a balanced binary tree, and the complexity of point operations is always $O(\log N)$.

![](images/seg-1.svg)

Storing information over an interval of length $N$ requires building a segment tree with $N$ leaf nodes. As a full binary tree (i.e., every node has $0$ or $2$ children), a segment tree has precisely $2N-1$ nodes storing information. In other words, the space complexity of a segment tree constructed in this manner is $\Theta(N)$; each node is visited exactly once during recursive tree construction, so the time complexity is also $\Theta(N)$.

Although the structure of a segment tree is relatively fixed, its storage method is not unique.

![](images/seg-2.svg)

The first common method is heap-style storage (as shown in the figure above), which embeds the segment tree into a complete binary tree. In this approach, the root node is indexed $1$; if the current node is indexed $i$, then its left and right child nodes are indexed $2i$ and $2i+1$ respectively. Because the tree height is $\lceil\log_2N\rceil$, storing a segment tree this way requires an array of length $2^{\lceil\log_2N\rceil + 1}$. For simplicity of calculation, an array of length $4N$ is usually allocated directly[^heap-size]; or $N$ is padded to the next power of two $N'$, after which an array of length $2N'$ is allocated. The advantage of this storage is that child node indices do not need to be stored explicitly, while the disadvantage is the presence of some unused nodes, leading to suboptimal space utilization efficiency.

![](images/seg-3.svg)

The second common method uses a memory pool to dynamically assign node indices. Because the segment tree shape is fixed, node indices only need to be allocated once during tree construction. This ensures there are no unused nodes, requiring only an array of length $2N$. In this case, node indices correspond to the pre-order traversal sequence of the segment tree. However, because the (right) child's index cannot be computed solely from the current node's index[^child-id], an additional array of total length $4N$ is usually allocated to store the left and right child indices. If the space required to store a single index is $1$, and the space required to store a single node is $K$, then as long as $2NK + 4N \le 4NK$, i.e., $K \ge 2$, the memory footprint of dynamic allocation will not be inferior to heap-style storage.

The implementations of these two storage and tree-construction methods for segment trees are as follows:

???+ example "Reference Implementation"
    === "Heap-Style Storage"
        ```cpp
        // Recursive structure, stored in heap.
        #define lc(x) ((x) << 1)
        #define rc(x) (((x) << 1) | 1)

        int rt, L, R;
        std::vector<Info> val;

        void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
          if (ll == rr) return (void)(val[cr] = vec[ll - L]);
          int mm = ll + ((rr - ll) >> 1);
          build(lc(cr), ll, mm, vec);
          build(rc(cr), mm + 1, rr, vec);
          push_up(cr);
        }

        void build(int l, int r, const std::vector<Info>& vec) {
          rt = 1, L = l, R = r;
          val.resize((R - L + 1) << 2);
          build(rt, L, R, vec);
        }
        ```
    
    === "Dynamic Node Allocation"
        ```cpp
        // Recursive structure, stored in a full binary tree.
        #define lc(x) ch[(x)][0]
        #define rc(x) ch[(x)][1]

        int rt, id, L, R;
        std::vector<std::array<int, 2>> ch;
        std::vector<Info> val;
        std::vector<Transform> lazy;

        void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
          if (ll == rr) return (void)(val[cr] = vec[ll - L]);
          int mm = ll + ((rr - ll) >> 1);
          build(lc(cr) = ++id, ll, mm, vec);
          build(rc(cr) = ++id, mm + 1, rr, vec);
          push_up(cr);
        }

        void build(int l, int r, const std::vector<Info>& vec) {
          rt = 1, id = 0, L = l, R = r;
          int n = R - L + 1;
          ch.resize(n << 1), val.resize(n << 1), lazy.resize(n << 1);
          build(rt = ++id, L, R, vec);
        }
        ```

???+ tip "Tip"
    1.  When calculating the midpoint $m = \lfloor(l+r)/2\rfloor$ of an interval $[l, r]$, using `m = l + (r - l) / 2` instead of `m = (l + r) / 2` avoids issues such as integer overflow and division truncation towards zero for negative numbers.
    2.  Typically, a `push_up` function can be implemented to merge child node information into the current node.

Except for minor differences in how child nodes are accessed, the choice of storage method does not affect the implementation of segment tree operations after the tree is built. However, in heap-style storage, a node's index is determined by its position in the complete binary tree, resulting in poor extensibility and an inability to support extensions such as dynamic node creation and persistence.

### Point Updates and Queries

Among segment tree operations, point operations are the simplest.

First, consider the point query operation. The elements stored at the leaf nodes of a segment tree are arranged in order. Therefore, when recursing to a non-leaf node, one only needs to compare the element being queried with the midpoint of the current interval to decide whether to continue visiting the left or right child node. Upon finding the leaf node, returning the information stored at that leaf node completes the point query operation.

???+ example "Reference Implementation"
    ```cpp
    // Query info at x.
    Info query(int cr, int ll, int rr, int x) {
      if (ll == rr) return val[cr];
      int mm = ll + ((rr - ll) >> 1);
      if (x <= mm)
        return query(lc(cr), ll, mm, x);
      else
        return query(rc(cr), mm + 1, rr, x);
    }

    Info query(int x) { return query(rt, L, R, x); }
    ```

The point update operation is similar: it also navigates top-down to find the target leaf node, updates that leaf node, and finally updates the information of all ancestor nodes of that leaf node during backtracking. This completes the point update operation. Since point updates can be viewed as replacing a point's value, only a reference implementation for value replacement is provided here. [Range Updates and Lazy Tags](#range-modifications-and-lazy-tags) discusses more general update operations.

???+ example "Reference Implementation"
    ```cpp
    // Modify info at x to v.
    void modify(int cr, int ll, int rr, int x, const Info& v) {
      if (ll == rr) return (void)(val[cr] = v);
      int mm = ll + ((rr - ll) >> 1);
      if (x <= mm)
        modify(lc(cr), ll, mm, x, v);
      else
        modify(rc(cr), mm + 1, rr, x, v);
      push_up(cr);
    }

    void modify(int x, const Info& v) { modify(rt, L, R, x, v); }
    ```

Since the tree height is $\Theta(\log N)$, point operations on a segment tree run in $O(\log N)$ time.

### Range Queries

Next, let us consider range query operations.

![](images/seg-5.svg)

As explained before, as long as we can split the queried range into the disjoint union of several intervals corresponding to Segment Tree nodes, we can simply merge the information from these nodes in order. Naturally, the fewer nodes we split into, the better. This requires the split nodes to correspond to **maximal intervals** contained entirely within the query range. In the diagram above, the light-shaded region marks the operation range, and the nodes with thick borders correspond to the maximal intervals. Finding the nodes corresponding to these maximal intervals is straightforward: starting from the root node, search downwards for all nodes whose corresponding intervals intersect the query range. When a node is encountered that is completely contained within the query range, we have found a node corresponding to a maximal interval, and thus there is no need to continue searching its descendants.

???+ example "Reference Implementation"
    ```cpp
    // Query info in [l, r].
    Info query(int cr, int ll, int rr, int tl, int tr) {
      if (tl <= ll && rr <= tr) return val[cr];
      int mm = ll + ((rr - ll) >> 1);
      Info res;
      if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
      if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
      return res;
    }

    Info query(int l, int r) { return query(rt, L, R, l, r); }
    ```

???+ tip "Tip"
    1.  In addition to the implementation above, one can also terminate the search when encountering a node whose interval is disjoint from the query range.
    2.  Since the result is initialized to the identity element in the information space $M$, the result returned by the left child can directly overwrite the current value without requiring an information merge operation.

It can be shown that the total number of nodes visited during a range query—all maximal interval nodes and their ancestors—is $O(\log N)$. Therefore, the time complexity of a range query is also $O(\log N)$.

??? note "Proof"
    For every non-root node visited during a range query, its parent's corresponding interval must contain either the left endpoint or the right endpoint of the query range. If this were not the case, the parent's interval would either be completely contained within the query range or completely disjoint from it, meaning we should not have continued searching its children (i.e., the current node). Furthermore, nodes at the same depth have mutually disjoint intervals, with at most $1$ containing the left endpoint and at most $1$ containing the right endpoint, and each node has at most $2$ children. Therefore, at any given depth, at most $4$ nodes are visited during a range query. Since the height of the Segment Tree is $\Theta(\log N)$, the number of nodes visited during a range query is also $O(\log N)$.

### Range Modifications and Lazy Tags

Finally, let us consider range modification operations.

Unlike range query operations, the impact of a range modification operation is not limited to the maximal interval nodes and their ancestors; it also propagates to their descendants. This is because a range modification affects the sub-intervals of those maximal intervals, which are the descendants of the corresponding nodes. If we were to modify all nodes affected by a range modification, the complexity would clearly be too high and impractical. Therefore, range modification operations utilize the idea of **lazy tags**. Specifically, each range modification operation only actually modifies the maximal interval nodes and their ancestors, while modifications to the descendants of the maximal interval nodes are postponed until necessary. To record the modification operations that need to be performed later, we leave a tag at the maximal interval nodes. This tag records the modification operations that have not yet been executed on its descendants (excluding itself). This is the lazy tag.

???+ info "Convention"
    This article assumes that the modification of the tagged node itself has already been completed. This is not a strict requirement and may vary depending on the implementation.

In a Segment Tree that supports range modification operations, the implementation of other operations needs to be adjusted accordingly. Before performing any operation and accessing the children of a node, we must check whether the current node has any uncleared lazy tags. If such a tag exists, we must push down the lazy tag before continuing to access the children or performing other operations. When pushing down a lazy tag, we apply the corresponding modification to the node's children, stamp the children with the lazy tag as well, and finally clear the tag on the current node.

???+ example "Example"
    The following diagram shows the structure of a Segment Tree built from the array $[4, 1, 3, 2, 5]$.
    
    ![](images/seg-lazy-1.svg)
    
    At each node, $s$ represents the sum of elements in the current interval, and $t$ is the lazy tag used to implement the range addition operation. Initially, all interval element sums are correct, and all lazy tags are empty. Now, add $2$ to all elements in the range $[2, 5]$. The resulting state is shown in the diagram below.
    
    ![](images/seg-lazy-2.svg)
    
    In the diagram, the light-shaded region marks the operation range, and the nodes with thick borders correspond to the maximal intervals. At these maximal interval nodes, the element sum $s$ increases by $2$ times the interval length, correctly reflecting the change brought by the range addition operation; meanwhile, the lazy tag increases by $2$, indicating that its descendants have not yet been updated. The ancestors of the maximal interval nodes obtain the updated element sums from their children. If we now query the element sum of the range $[4, 4]$, the resulting state is shown below.
    
    ![](images/seg-lazy-3.svg)
    
    During the process of accessing the range $[4, 4]$, we first visit the range $[4, 5]$ and notice that it carries a lazy tag $t = 2$. Before accessing its children, we need to push down the lazy tag: apply a range addition of $2$ to each of its children, increase the children's lazy tags by $2$ to indicate that their descendants (even though they don't exist in this diagram) have not yet been updated, and finally clear the tag at $[4, 5]$. After pushing down, we continue to access the child interval $[4, 4]$ and successfully read the correct element sum $4$.

When performing a range modification operation or pushing down lazy tags, the node to be tagged may already have an uncleared lazy tag. In this case, we cannot simply overwrite the tag; instead, we must update the tag to be the composition of the two operations. Since the composition of operations is not necessarily commutative, we must pay attention to the order of composition: the new operation is always composed after the existing tag. When pushing down tags, the parent's tag is always composed after the child's existing tag. This is because we always push down tags before visiting a child, meaning that when the child's original tag was applied, the parent definitely had no tag; any current tag on the parent can only come from subsequent operations.

To correctly record range modification operations, we need to understand the properties that such operations must satisfy. Let us still denote the interval information recorded by the Segment Tree as a function $\varphi:\mathcal I\rightarrow M$. Furthermore, let the modification operation be $\pi:M\rightarrow M$, which transforms old information into new information according to some rule. Then, the range modification operation $\pi$ must satisfy the following properties:

1.  It is well-defined. That is to say, the result of a range modification depends only on the information $m\in M$ and is independent of the interval $I\in\mathcal{I}$ it resides in. For cases where the range modification result involves the characteristics of the interval, the interval characteristics (such as interval length, left and right endpoints, etc.) can be treated as part of the interval information.
2.  The modification operation must be compatible with the merging of interval information. That is to say, if certain interval information can be obtained by merging sub-interval information, then the result obtained by applying the modification operation to this interval can still be obtained by merging the results of applying the modification operation to the sub-interval information. In other words, for $m_1, m_2 \in M$, we always have $\pi(m_1 \circ m_2) = \pi(m_1) \circ \pi(m_2)$.
3.  In particular, it is stipulated that modifying empty interval information remains empty interval information, i.e., $\pi(e) = e$. [^endo]

This shows that the modification operation is an [endomorphism mapping](../math/algebra/group-theory.md#group-homomorphism) on the monoid $M$. Moreover, considering the set $\Pi$ formed by these modification operations, as long as it is closed under mapping composition, since mapping composition is associative and the identity mapping is the identity element, $\Pi$ is also a monoid.

???+ info "Convention"
    When providing reference implementations for Segment Tree operations, this article assumes that modification operations are stored in a `Transform` structure, where the default constructor yields the identity operation, the addition operator is overloaded to implement operation composition, and the parenthesis operator is overloaded to modify interval information. To conveniently check whether a lazy tag is empty (i.e., no modification), explicit type conversion to boolean is also overloaded.

???+ example "Example"
    There are many modification operations that a Segment Tree can support; range addition, range multiplication, range assignment, and range affine transformations are all common examples. The difficulty in implementation often lies not in the operation itself, but in how to apply it to the interval information—that is, how to make it satisfy the three properties mentioned above. For example, when maintaining range sums while supporting range addition, the contribution of the increment to the range sum is the added value multiplied by the interval length, but the interval length is not contained within the interval information. In this case, following the approach of the first property, one can simply record the interval length as part of the interval information.
    
    === "Range Minimum Information & Range Addition Operation"
        ```cpp
        // Minimum.
        struct Info {
          long long mi;

          Info(long long _mi = LLONG_MAX) : mi(_mi) {}

          Info operator+(const Info& o) const { return Info(std::min(mi, o.mi)); }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        // Addition.
        struct Transform {
          long long x;

          Transform(long long _x = 0) : x(_x) {}

          explicit operator bool() const { return x != 0; }

          Transform operator+(const Transform& o) const { return Transform(x + o.x); }

          Transform& operator+=(const Transform& o) { return *this = *this + o; }

          Info operator()(const Info& v) const {
            return Info(v.mi == LLONG_MAX ? LLONG_MAX : v.mi + x);
          }
        };
        ```
    
    === "Range Sum Information & Range Addition Operation"
        ```cpp
        // Interval length and sum of elements.
        struct Info {
          long long len, sum;

          Info(long long _len = 0, long long _sum = 0) : len(_len), sum(_sum) {}

          Info operator+(const Info& o) const { return Info(len + o.len, sum + o.sum); }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        // Range add.
        struct Transform {
          long long v;

          Transform(long long _v = 0) : v(_v) {}

          explicit operator bool() const { return v != 0; }

          Transform operator+(const Transform& o) const { return Transform(v + o.v); }

          Transform& operator+=(const Transform& o) { return *this = *this + o; }

          Info operator()(const Info& x) const {
            return Info(x.len, x.sum + v * x.len);
          }
        };
        ```
    
    === "Range Maximum Information & Range Assignment Operation"
        ```cpp
        // Range max; -1 marks the empty interval.
        struct Info {
          int ma;

          Info(int _ma = -1) : ma(_ma) {}

          Info operator+(const Info& o) const { return Info(std::max(ma, o.ma)); }

          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        // Assignment; -1 marks no assignment.
        struct Transform {
          int x;

          Transform(int _x = -1) : x(_x) {}

          explicit operator bool() const { return x != -1; }

          Transform operator+(const Transform& o) const { return o ? o : *this; }

          Transform& operator+=(const Transform& o) { return *this = *this + o; }

          Info operator()(const Info& v) const {
            return *this && v.ma != -1 ? Info(x) : v;
          }
        };
        ```

After implementing the structure for storing range modification operations, the operations of lazy updating and pushing down lazy tags can be implemented as follows:

???+ example "Reference Implementation"
    ```cpp
    // Lazy update.
    void lazy_update(int cr, const Transform& f) {
      val[cr] = f(val[cr]);
      lazy[cr] += f;
    }

    // Push down lazy tag.
    void push_down(int cr) {
      if (!lazy[cr]) return;
      lazy_update(lc(cr), lazy[cr]);
      lazy_update(rc(cr), lazy[cr]);
      lazy[cr] = Transform();
    }
    ```

???+ tip "Tip"
    1.  Do not apply lazy tags to empty nodes.
    2.  If implemented carefully, one can also avoid applying lazy tags to leaf nodes.

The complexity of a single push-down operation is typically $O(1)$.

Consequently, the range modification operation can be implemented as follows:

???+ example "Reference Implementation"
    ```cpp
    // Apply transformation f to the range [l, r].
    void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
      if (tl <= ll && rr <= tr) return lazy_update(cr, f);
      push_down(cr);
      int mm = ll + ((rr - ll) >> 1);
      if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
      if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
      push_up(cr);
    }

    void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
    ```

Just like range query operations, range modification operations on a Segment Tree with lazy tags also run in $O(\log N)$ time. Other operations on a Segment Tree with lazy tags are implemented almost identically to the version without lazy tags, with the only addition being the push-down tag operation before visiting child nodes. Since a single operation pushes down at most $O(\log N)$ tags, the time complexity of these operations remains $O(\log N)$, albeit with a larger constant factor. If range modification operations are not required, it is generally preferred to implement a Segment Tree without lazy tags to reduce the algorithm's constant factor.

### Reference Implementation

Below are the complete reference implementations of the Segment Tree without lazy tags and with lazy tags.

??? example "Reference Implementation"
    === "Without Lazy Tags"
        ```cpp
        // Segment Tree Implementation. Recursive. No lazy tag.
        // Recursive structure, stored in heap.
        #define lc(x) ((x) << 1)
        #define rc(x) (((x) << 1) | 1)

        int rt, L, R;
        std::vector<Info> val;

        void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
          if (ll == rr) return (void)(val[cr] = vec[ll - L]);
          int mm = ll + ((rr - ll) >> 1);
          build(lc(cr), ll, mm, vec);
          build(rc(cr), mm + 1, rr, vec);
          push_up(cr);
        }

        void build(int l, int r, const std::vector<Info>& vec) {
          rt = 1, L = l, R = r;
          val.resize((R - L + 1) << 2);
          build(rt, L, R, vec);
        }

        // Query info at x.
        Info query(int cr, int ll, int rr, int x) {
          if (ll == rr) return val[cr];
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            return query(lc(cr), ll, mm, x);
          else
            return query(rc(cr), mm + 1, rr, x);
        }

        Info query(int x) { return query(rt, L, R, x); }

        // Modify info at x to v.
        void modify(int cr, int ll, int rr, int x, const Info& v) {
          if (ll == rr) return (void)(val[cr] = v);
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            modify(lc(cr), ll, mm, x, v);
          else
            modify(rc(cr), mm + 1, rr, x, v);
          push_up(cr);
        }

        void modify(int x, const Info& v) { modify(rt, L, R, x, v); }

        // Query info in [l, r].
        Info query(int cr, int ll, int rr, int tl, int tr) {
          if (tl <= ll && rr <= tr) return val[cr];
          int mm = ll + ((rr - ll) >> 1);
          Info res;
          if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
          if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
          return res;
        }

        Info query(int l, int r) { return query(rt, L, R, l, r); }
        ```
    
    === "With Lazy Tags"
        ```cpp
        // Segment Tree Implementation. Recursive. With lazy tag.
        // Recursive structure, stored in a full binary tree.
        #define lc(x) ch[(x)][0]
        #define rc(x) ch[(x)][1]

        int rt, id, L, R;
        std::vector<std::array<int, 2>> ch;
        std::vector<Info> val;
        std::vector<Transform> lazy;

        void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
          if (ll == rr) return (void)(val[cr] = vec[ll - L]);
          int mm = ll + ((rr - ll) >> 1);
          build(lc(cr) = ++id, ll, mm, vec);
          build(rc(cr) = ++id, mm + 1, rr, vec);
          push_up(cr);
        }

        void build(int l, int r, const std::vector<Info>& vec) {
          rt = 1, id = 0, L = l, R = r;
          int n = R - L + 1;
          ch.resize(n << 1), val.resize(n << 1), lazy.resize(n << 1);
          build(rt = ++id, L, R, vec);
        }

        // Lazy update.
        void lazy_update(int cr, const Transform& f) {
          val[cr] = f(val[cr]);
          lazy[cr] += f;
        }

        // Push down lazy tag.
        void push_down(int cr) {
          if (!lazy[cr]) return;
          lazy_update(lc(cr), lazy[cr]);
          lazy_update(rc(cr), lazy[cr]);
          lazy[cr] = Transform();
        }

        // Query info at x.
        Info query(int cr, int ll, int rr, int x) {
          if (ll == rr) return val[cr];
          push_down(cr);
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            return query(lc(cr), ll, mm, x);
          else
            return query(rc(cr), mm + 1, rr, x);
        }

        Info query(int x) { return query(rt, L, R, x); }

        // Apply transformation f to the value at x.
        void modify(int cr, int ll, int rr, int x, const Transform& f) {
          if (ll == rr) return (void)(val[cr] = f(val[cr]));
          push_down(cr);
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            modify(lc(cr), ll, mm, x, f);
          else
            modify(rc(cr), mm + 1, rr, x, f);
          push_up(cr);
        }

        void modify(int x, const Transform& f) { modify(rt, L, R, x, f); }

        // Query info in [l, r].
        Info query(int cr, int ll, int rr, int tl, int tr) {
          if (tl <= ll && rr <= tr) return val[cr];
          push_down(cr);
          int mm = ll + ((rr - ll) >> 1);
          Info res;
          if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
          if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
          return res;
        }

        Info query(int l, int r) { return query(rt, L, R, l, r); }

        // Apply transformation f to the range [l, r].
        void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
          if (tl <= ll && rr <= tr) return lazy_update(cr, f);
          push_down(cr);
          int mm = ll + ((rr - ll) >> 1);
          if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
          if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
          push_up(cr);
        }

        void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        ```

In specific applications, it may be necessary to check whether the modification and query operations are valid.

## Common Techniques

This section introduces several common techniques used when solving specific problems with Segment Trees. They either optimize the algorithm's constant factor or enrich its basic functionality.

### Non-Recursive Implementation

The recursive implementations of Segment Trees introduced previously can only be accessed top-down, incurring the corresponding recursion overhead. Another approach is to maintain the Segment Tree bottom-up. In domestic competitive programming materials, this implementation became widely popular due to the introduction by Kunwei Zhang, so it is also commonly referred to as the **zkw Segment Tree**.

![](images/seg-4.svg)

The figure above illustrates the storage method of the non-recursive implementation. It still embeds the Segment Tree within a full binary tree, but builds it bottom-up. First, all leaf nodes are stored at the same level with depth $\lceil\log_2N\rceil$, and redundant leaf nodes store the identity element $e$, which can be viewed as the information corresponding to an empty interval. Then, non-leaf nodes are traversed bottom-up, merging the information of child nodes into the current node. Since all leaf nodes are arranged on the same level, the Segment Tree built this way has a slightly different structure from the first two approaches, but it can equally maintain interval information. The space complexity is the same as heap-style storage, requiring an array of length $2^{\lceil\log_2N\rceil + 1}$.

The biggest advantage of this storage method is that the leaf nodes have consecutive indices, making them easy to locate, and the indices of parent and child nodes can be calculated directly. As shown in the figure above, if we let $n=2^{\lceil\log_2N\rceil}$, which means padding $N$ up to the nearest power of $2$, then the value at element $x\in[L,R]$ is stored at the node with index $n+x-L$. For a non-root node with index $i$, its parent node index is $\lfloor i/2\rfloor$, and more generally, the index of its $d$-th ancestor node is $\lfloor i/2^d\rfloor$. For a non-leaf node with index $i$, the indices of its left and right child nodes are $2i$ and $2i+1$ respectively.

Based on these characteristics, tree building and point operations are very easy to implement. The build operation only needs to copy the information corresponding to the elements to the corresponding leaf nodes, and then traverse the nodes in reverse order from $[1,n-1]$ to merge the child node information. Point queries can directly return the information stored in the corresponding leaf node. Point updates can similarly modify the corresponding leaf node directly, while also updating the information of its ancestor nodes.

???+ example "Reference Implementation"
    ```cpp
    // Nonrecursive structure, embedded in a perfect binary tree.
    int n, L, R;
    std::vector<Info> val;

    void push_up(int cr) { val[cr] = val[cr << 1] + val[(cr << 1) | 1]; }

    // Build the tree based on info stored in vec (0-indexed).
    void build(int l, int r, const std::vector<Info>& vec) {
      L = l, R = r;
      for (n = 1; n < r - l + 1; n <<= 1);
      val.resize(n << 1);
      std::copy(vec.begin(), vec.end(), val.begin() + n);
      for (int i = n - 1; i; --i) push_up(i);
    }
    // Query info at x.
    Info query(int x) { return val[n + x - L]; }
    // Modify info at x to v.
    void modify(int x, const Info& v) {
      x = x - L + n;
      val[x] = v;
      for (x >>= 1; x; x >>= 1) push_up(x);
    }
    ```

![](images/seg-6.svg)

The interval query operation is slightly more complicated; it needs to find all maximal interval nodes on the Segment Tree that cover the interval $[l,r]$. We can temporarily ignore the right endpoint of the query interval and first consider the maximal interval containing the left endpoint $l$. All interval nodes containing it are the leaf node corresponding to $l$ and its ancestors. Thus, starting from the leaf node corresponding to $l$, we continuously jump upward until the current node is the right child of its parent: at this point, the parent still contains the elements to the left of the current node, which do not belong to the uncounted part, so the interval corresponding to the current node is the maximal interval where $l$ resides. After accumulating its information, we move one node to the right on the same level and jump to the parent node to get the node containing the leftmost uncounted element, and repeat the above operation. The processing of the right endpoint is symmetric. In actual implementation, the left and right sides need to be processed simultaneously until they meet, at which point the query interval has been completely accumulated. Note that when accumulating information, the left and right sides must be counted separately, and then merged at the end to ensure the correct order of information merging.

???+ example "Reference Implementation"
    ```cpp
    // Query info in [l, r].
    Info query(int l, int r) {
      Info la, ra;
      for (l = l - L + n, r = r - L + n; l <= r; l >>= 1, r >>= 1) {
        if (l & 1) la += val[l++];
        if (~r & 1) ra = val[r--] + ra;
      }
      return la + ra;
    }
    ```

???+ tip "Tip"
    For interval queries, different implementations have subtle differences. The implementation here queries the closed interval $[l,r]$, the [AtCoder Library](https://github.com/atcoder/ac-library/blob/master/atcoder/segtree.hpp#L52-L65) implementation queries $[l,r)$, and Kunwei Zhang's original material implements $(l,r)$ queries. There is no fundamental difference among the three, only different ways of handling boundaries.

Finally, consider interval update operations, where the key lies in the handling of lazy tags. Node access can still proceed bottom-up, but the propagation of tags must be top-down; otherwise, all tags on the path from the root to the leaves cannot be cleared. Therefore, as long as we find all ancestor nodes of the maximal interval nodes, we can propagate the tags down sequentially from top to bottom. To do this, notice that the parent of a maximal interval node must contain one of the endpoints, and nodes containing a certain endpoint are all located on the path from the root to the leaf corresponding to that endpoint. However, not every node on this path is an ancestor of a maximal interval node: starting from the maximal interval node containing the endpoint down to the leaf, that segment should be skipped during processing. Therefore, we only need to propagate tags down from the root along the two paths corresponding to the left and right endpoints, skipping this segment. After the modification is complete, we update the ancestor node information bottom-up along the same two paths.

???+ example "Reference Implementation"
    ```cpp
    // Apply transformation f to the range [l, r].
    void modify(int l, int r, const Transform& f) {
      l = l - L + n, r = r - L + n;
      for (int i = h, m = (1 << h) - 1; i; --i, m >>= 1) {
        if (l & m) push_down(l >> i);
        if (~r & m) push_down(r >> i);
      }
      for (int ll = l, rr = r; ll <= rr; ll >>= 1, rr >>= 1) {
        if (ll & 1) lazy_update(ll++, f);
        if (~rr & 1) lazy_update(rr--, f);
      }
      for (int i = 1, m = 1; i <= h; ++i, m = (m << 1) | 1) {
        if (l & m) push_up(l >> i);
        if (~r & m) push_up(r >> i);
      }
    }
    ```

???+ tip "Tip"
    1.  The implementation here is still for closed interval $[l,r]$ updates; the half-open half-closed interval $[l,r)$ version can be referred to in [AtCoder Library](https://github.com/atcoder/ac-library/blob/master/atcoder/lazysegtree.hpp#L110-L138). Both versions apply bit operations, and the core idea is consistent: for the segment of nodes that should be skipped, the left (or right) endpoint of their corresponding interval aligns with the left (or right) endpoint of the update interval.
    2.  Whether to skip this segment of nodes during propagation only affects efficiency, but it must be skipped during backtracking: calling `push_up` on a node that has just been assigned a lazy tag will overwrite it with unupdated child node information.

In non-recursive implementations with lazy tags, other operations similarly require adding top-down propagation before access.

The complete reference implementation of the non-recursive Segment Tree is as follows, also divided into versions without lazy tags and with lazy tags:

??? example "Reference Implementation"
    === "Without Lazy Tags"
        ```cpp
        // Segment Tree Implementation. Nonrecursive. No lazy tag.
        // Nonrecursive structure, embedded in a perfect binary tree.
        int n, L, R;
        std::vector<Info> val;

        void push_up(int cr) { val[cr] = val[cr << 1] + val[(cr << 1) | 1]; }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int l, int r, const std::vector<Info>& vec) {
          L = l, R = r;
          for (n = 1; n < r - l + 1; n <<= 1);
          val.resize(n << 1);
          std::copy(vec.begin(), vec.end(), val.begin() + n);
          for (int i = n - 1; i; --i) push_up(i);
        }

        // Query info at x.
        Info query(int x) { return val[n + x - L]; }

        // Modify info at x to v.
        void modify(int x, const Info& v) {
          x = x - L + n;
          val[x] = v;
          for (x >>= 1; x; x >>= 1) push_up(x);
        }

        // Query info in [l, r].
        Info query(int l, int r) {
          Info la, ra;
          for (l = l - L + n, r = r - L + n; l <= r; l >>= 1, r >>= 1) {
            if (l & 1) la += val[l++];
            if (~r & 1) ra = val[r--] + ra;
          }
          return la + ra;
        }
        ```
    
    === "With Lazy Tags"
        ```cpp
        // Segment Tree Implementation. Nonrecursive. With lazy tag.
        // Nonrecursive structure, embedded in a perfect binary tree.
        int n, h, L, R;
        std::vector<Info> val;
        std::vector<Transform> lazy;

        void push_up(int cr) { val[cr] = val[cr << 1] + val[(cr << 1) | 1]; }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int l, int r, const std::vector<Info>& vec) {
          L = l, R = r, n = r - l + 1;
          for (h = 0; (1 << h) < n; ++h);
          n = 1 << h;
          val.resize(n << 1), lazy.resize(n);
          std::copy(vec.begin(), vec.end(), val.begin() + n);
          for (int i = n - 1; i; --i) push_up(i);
        }

        // Lazy update.
        void lazy_update(int cr, const Transform& f) {
          val[cr] = f(val[cr]);
          if (cr < n) lazy[cr] += f;
        }

        // Push down lazy tag.
        void push_down(int cr) {
          if (!lazy[cr]) return;
          lazy_update(cr << 1, lazy[cr]);
          lazy_update((cr << 1) | 1, lazy[cr]);
          lazy[cr] = Transform();
        }

        // Query info at x.
        Info query(int x) {
          x = x - L + n;
          for (int i = h; i; --i) push_down(x >> i);
          return val[x];
        }

        // Apply transformation f to the value at x.
        void modify(int x, const Transform& f) {
          x = x - L + n;
          for (int i = h; i; --i) push_down(x >> i);
          val[x] = f(val[x]);
          for (int i = 1; i <= h; ++i) push_up(x >> i);
        }

        // Query info in [l, r].
        Info query(int l, int r) {
          l = l - L + n, r = r - L + n;
          for (int i = h, m = (1 << h) - 1; i; --i, m >>= 1) {
            if (l & m) push_down(l >> i);
            if (~r & m) push_down(r >> i);
          }
          Info la, ra;
          for (; l <= r; l >>= 1, r >>= 1) {
            if (l & 1) la += val[l++];
            if (~r & 1) ra = val[r--] + ra;
          }
          return la + ra;
        }

        // Apply transformation f to the range [l, r].
        void modify(int l, int r, const Transform& f) {
          l = l - L + n, r = r - L + n;
          for (int i = h, m = (1 << h) - 1; i; --i, m >>= 1) {
            if (l & m) push_down(l >> i);
            if (~r & m) push_down(r >> i);
          }
          for (int ll = l, rr = r; ll <= rr; ll >>= 1, rr >>= 1) {
            if (ll & 1) lazy_update(ll++, f);
            if (~rr & 1) lazy_update(rr--, f);
          }
          for (int i = 1, m = 1; i <= h; ++i, m = (m << 1) | 1) {
            if (l & m) push_up(l >> i);
            if (~r & m) push_up(r >> i);
          }
        }
        ```

Except for the point query complexity of the Segment Tree without lazy tags being reduced to $O(1)$, the complexities of all other operations are the same as the recursive implementation version, but with a smaller constant factor.

In summary, the non-recursive implementation can also support various basic operations of the Segment Tree, including interval updates and lazy tags. However, like heap-style storage, node indices are determined by their positions, requiring the nodes of the entire full binary tree to be pre-allocated, making it impossible to use dynamic node creation and inconvenient for persistence.

### Dynamic Node Creation

All storage methods introduced previously require allocating $\Theta(N)$ storage space at once during tree building. This is not feasible when the interval length $N$ is large (e.g., $\sim 10^9$). To save space, instead of building the tree all at once, we can initially create only a root node representing the entire interval. When it is necessary to access a subinterval, child nodes representing this interval are created on demand. Since node indices are not fixed, dynamic node creation Segment Trees can only be implemented using memory pool dynamic allocation, requiring arrays to record child node indices.

The premise for doing this is that the information corresponding to uncreated nodes is known. The simplest case is when the information corresponding to an uncreated node is precisely the identity element $e$ in the information space $M$ (i.e., the information corresponding to an empty interval). In this case, queries encountering empty nodes can directly return $e$, and no special handling is required during merging; only modification operations that need to write information will create the nodes passed along the way. A more general case is when the information of uncreated nodes is related to their corresponding intervals. For such problems, querying empty nodes, creating new nodes, and merging child node information all require calculating the corresponding information based on the endpoints of the current interval. Regardless, a dynamic node creation Segment Tree usually cannot build a tree from an arbitrary given initial sequence. In addition, since node indices no longer imply interval information, partitioning intervals requires following the approach of recursive implementations, passing the interval corresponding to the current node as a parameter layer by layer. It is especially important to note that child nodes must also be created before propagating lazy tags.

![](images/seg-7.svg)

For reference, the implementations of dynamic node creation Segment Trees without lazy tags and with lazy tags are given here. To contrast the two cases above, the former assumes that the information of uncreated nodes is precisely the identity element $e$, while the latter assumes it is related to the interval it resides in.

??? example "Reference Implementation"
    === "Without Lazy Tags"
        ```cpp
        // Segment Tree Implementation. Dynamic node allocation.
        // Dynamic node allocation.
        #define lc(x) ch[(x)][0]
        #define rc(x) ch[(x)][1]

        int rt, id, L, R;
        std::vector<std::array<int, 2>> ch;
        std::vector<Info> val;

        void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }

        // Build an empty tree.
        void build(int l, int r, int n) {
          rt = 0, id = 0, L = l, R = r;
          ch.resize(n), val.resize(n);
        }

        // Query info at x.
        Info query(int cr, int ll, int rr, int x) {
          if (!cr) return {};
          if (ll == rr) return val[cr];
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            return query(lc(cr), ll, mm, x);
          else
            return query(rc(cr), mm + 1, rr, x);
        }

        Info query(int x) { return query(rt, L, R, x); }

        // Modify info at x to v.
        void modify(int& cr, int ll, int rr, int x, const Info& v) {
          if (!cr) cr = ++id;
          if (ll == rr) return (void)(val[cr] = v);
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            modify(lc(cr), ll, mm, x, v);
          else
            modify(rc(cr), mm + 1, rr, x, v);
          push_up(cr);
        }

        void modify(int x, const Info& v) { modify(rt, L, R, x, v); }

        // Query info in [l, r].
        Info query(int cr, int ll, int rr, int tl, int tr) {
          if (!cr) return {};
          if (tl <= ll && rr <= tr) return val[cr];
          int mm = ll + ((rr - ll) >> 1);
          Info res;
          if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
          if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
          return res;
        }

        Info query(int l, int r) { return query(rt, L, R, l, r); }
        ```
    
    === "With Lazy Tags"
        ```cpp
        // Segment Tree Implementation. Dynamic node allocation.
        // Recursive structure, stored in a full binary tree.
        #define lc(x) ch[(x)][0]
        #define rc(x) ch[(x)][1]

        int rt, id, L, R;
        std::vector<std::array<int, 2>> ch;
        std::vector<Info> val;
        std::vector<Transform> lazy;
        Info blank(int ll, int rr);  // Info of untouched node; problem-specific.

        Info info_of(int cr, int ll, int rr) { return cr ? val[cr] : blank(ll, rr); }

        void push_up(int cr, int ll, int rr) {
          int mm = ll + ((rr - ll) >> 1);
          val[cr] = info_of(lc(cr), ll, mm) + info_of(rc(cr), mm + 1, rr);
        }

        // Build an empty tree.
        void build(int l, int r, int n) {
          rt = 0, id = 0, L = l, R = r;
          ch.resize(n), val.resize(n), lazy.resize(n);
        }

        // Lazy update.
        void lazy_update(int& cr, int ll, int rr, const Transform& f) {
          if (!cr) val[cr = ++id] = blank(ll, rr);
          val[cr] = f(val[cr]);
          lazy[cr] += f;
        }

        // Push down lazy tag.
        void push_down(int cr, int ll, int rr) {
          if (!lazy[cr]) return;
          int mm = ll + ((rr - ll) >> 1);
          lazy_update(lc(cr), ll, mm, lazy[cr]);
          lazy_update(rc(cr), mm + 1, rr, lazy[cr]);
          lazy[cr] = Transform();
        }

        // Query info at x.
        Info query(int cr, int ll, int rr, int x) {
          if (!cr) return blank(ll, rr);
          if (ll == rr) return val[cr];
          push_down(cr, ll, rr);
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            return query(lc(cr), ll, mm, x);
          else
            return query(rc(cr), mm + 1, rr, x);
        }

        Info query(int x) { return query(rt, L, R, x); }

        // Apply transformation f to the value at x.
        void modify(int& cr, int ll, int rr, int x, const Transform& f) {
          if (!cr) val[cr = ++id] = blank(ll, rr);
          if (ll == rr) return (void)(val[cr] = f(val[cr]));
          push_down(cr, ll, rr);
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            modify(lc(cr), ll, mm, x, f);
          else
            modify(rc(cr), mm + 1, rr, x, f);
          push_up(cr, ll, rr);
        }

        void modify(int x, const Transform& f) { modify(rt, L, R, x, f); }

        // Query info in [l, r].
        Info query(int cr, int ll, int rr, int tl, int tr) {
          if (!cr) return blank(std::max(ll, tl), std::min(rr, tr));
          if (tl <= ll && rr <= tr) return val[cr];
          push_down(cr, ll, rr);
          int mm = ll + ((rr - ll) >> 1);
          Info res;
          if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
          if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
          return res;
        }

        Info query(int l, int r) { return query(rt, L, R, l, r); }

        // Apply transformation f to the range [l, r].
        void modify(int& cr, int ll, int rr, int tl, int tr, const Transform& f) {
          if (!cr) val[cr = ++id] = blank(ll, rr);
          if (tl <= ll && rr <= tr) return lazy_update(cr, ll, rr, f);
          push_down(cr, ll, rr);
          int mm = ll + ((rr - ll) >> 1);
          if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
          if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
          push_up(cr, ll, rr);
        }

        void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        ```

???+ tip "Tip"
    Creating child nodes before propagating tags will increase the space constant factor, so please allocate a sufficient amount of space.

Since each modification creates nodes along at most two paths from the root to the leaves, a single operation creates at most $O(\log N)$ new nodes. Therefore, the total number of nodes after $q$ operations is $O(q\log N)$, which is precisely why dynamic node creation can handle large intervals. The time complexity remains the same as before, with a single operation still taking $O(\log N)$. The $O(q\log N)$ here is a very loose upper bound. In actual use, if the operation intervals overlap heavily, significantly fewer new nodes will be created; conversely, if each operation involves disjoint intervals, it will approach this upper bound. When initializing the Segment Tree, sufficient space should be allocated based on this upper bound.

Dynamic node creation is only one way to handle such problems. If the endpoints involved in all operations are known, we can first [discretize](../misc/discrete.md) them, and then build a standard Segment Tree on the discretized intervals, which yields the same effect and simpler implementation. Only when operations cannot be known in advance (e.g., mandatory online queries) is it necessary to consider using dynamic node creation.

In addition, [Persistent Segment Trees](./persistent-seg.md) are also built upon dynamic node creation: each modification only creates new nodes along a single path from the root to a leaf, while the rest is shared with the old version, allowing each modification to require only $O(\log N)$ extra space.

### Permanent Lazy Tags

The lazy tags introduced previously all require propagation. However, each propagation requires reading and writing child nodes, and the constant factor is not small; furthermore, propagation is difficult in certain scenarios. To avoid propagating lazy tags, the method of permanent lazy tags can be adopted: once a tag is applied, it stays in place forever and is no longer propagated. During queries, the tags encountered along the path from the root to the node are composed and applied to the information stored at that node.

![](images/seg-8.svg)

Consistent with the previous convention, assume that the tag at node $x$ only takes effect for its descendants, and the information stored in $x$ itself has already factored in the effect of this tag. In other words, the information stored in $x$ is the information of the interval corresponding to $x$ without considering tags at its ancestor nodes. Taking the recursive implementation as an example, the implementations of interval operations on the Segment Tree are respectively:

-   Interval Update: Top-down recursion. When recursing to a maximal interval node, apply the tag there, update its information, and return immediately without going down further. During backtracking, merge the information of child nodes to form the current node's information, and then apply the current node's tag.
-   Interval Query: Top-down recursion. When recursing to a maximal interval node, directly return the information stored in it. During backtracking, merge the results returned by each child node, and then apply the current node's tag; going layer by layer upward, the tags of the nodes along the way are all applied to the result.

The time complexity of both operations remains $O(\log N)$, but all propagation steps are eliminated, resulting in a smaller constant factor. The non-recursive implementation is similar, just replacing recursion with iteration. Their reference implementations are as follows:

??? example "Reference Implementation"
    === "Recursive Implementation"
        ```cpp
        // Segment Tree Implementation. Recursive. With lazy tag.
        // Recursive structure, stored in a full binary tree.
        #define lc(x) ch[(x)][0]
        #define rc(x) ch[(x)][1]

        int rt, id, L, R;
        std::vector<std::array<int, 2>> ch;
        std::vector<Info> val;
        std::vector<Transform> lazy;

        void push_up(int cr) { val[cr] = lazy[cr](val[lc(cr)] + val[rc(cr)]); }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
          if (ll == rr) return (void)(val[cr] = vec[ll - L]);
          int mm = ll + ((rr - ll) >> 1);
          build(lc(cr) = ++id, ll, mm, vec);
          build(rc(cr) = ++id, mm + 1, rr, vec);
          push_up(cr);
        }

        void build(int l, int r, const std::vector<Info>& vec) {
          rt = 1, id = 0, L = l, R = r;
          int n = R - L + 1;
          ch.resize(n << 1), val.resize(n << 1), lazy.resize(n << 1);
          build(rt = ++id, L, R, vec);
        }

        // Lazy update.
        void lazy_update(int cr, const Transform& f) {
          val[cr] = f(val[cr]);
          lazy[cr] += f;
        }

        // Query info at x.
        Info query(int cr, int ll, int rr, int x) {
          if (ll == rr) return val[cr];
          int mm = ll + ((rr - ll) >> 1);
          return lazy[cr](x <= mm ? query(lc(cr), ll, mm, x)
                                  : query(rc(cr), mm + 1, rr, x));
        }

        Info query(int x) { return query(rt, L, R, x); }

        // Apply transformation f to the value at x.
        void modify(int cr, int ll, int rr, int x, const Transform& f) {
          if (ll == rr) return (void)(val[cr] = f(val[cr]));
          int mm = ll + ((rr - ll) >> 1);
          if (x <= mm)
            modify(lc(cr), ll, mm, x, f);
          else
            modify(rc(cr), mm + 1, rr, x, f);
          push_up(cr);
        }

        void modify(int x, const Transform& f) { modify(rt, L, R, x, f); }

        // Query info in [l, r].
        Info query(int cr, int ll, int rr, int tl, int tr) {
          if (tl <= ll && rr <= tr) return val[cr];
          int mm = ll + ((rr - ll) >> 1);
          Info res;
          if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
          if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
          return lazy[cr](res);
        }

        Info query(int l, int r) { return query(rt, L, R, l, r); }

        // Apply transformation f to the range [l, r].
        void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
          if (tl <= ll && rr <= tr) return lazy_update(cr, f);
          int mm = ll + ((rr - ll) >> 1);
          if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
          if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
          push_up(cr);
        }

        void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        ```
    
    === "Non-Recursive Implementation"
        ```cpp
        // Segment Tree Implementation. Nonrecursive. With lazy tag.
        // Nonrecursive structure, embedded in a perfect binary tree.
        int n, h, L, R;
        std::vector<Info> val;
        std::vector<Transform> lazy;

        void push_up(int cr) { val[cr] = lazy[cr](val[cr << 1] + val[(cr << 1) | 1]); }

        // Build the tree based on info stored in vec (0-indexed).
        void build(int l, int r, const std::vector<Info>& vec) {
          L = l, R = r, n = r - l + 1;
          for (h = 0; (1 << h) < n; ++h);
          n = 1 << h;
          val.resize(n << 1), lazy.resize(n);
          std::copy(vec.begin(), vec.end(), val.begin() + n);
          for (int i = n - 1; i; --i) push_up(i);
        }

        // Lazy update.
        void lazy_update(int cr, const Transform& f) {
          val[cr] = f(val[cr]);
          if (cr < n) lazy[cr] += f;
        }

        // Query info at x.
        Info query(int x) {
          x = x - L + n;
          auto res = val[x];
          for (int i = 1; i <= h; ++i) res = lazy[x >> i](res);
          return res;
        }

        // Apply transformation f to the value at x.
        void modify(int x, const Transform& f) {
          x = x - L + n;
          val[x] = f(val[x]);
          for (int i = 1; i <= h; ++i) push_up(x >> i);
        }

        // Query info in [l, r].
        Info query(int l, int r) {
          l = l - L + n, r = r - L + n;
          Info la, ra;
          for (int i = 0, ll = l, rr = r; i <= h; ++i) {
            if (i) la = lazy[l >> i](la), ra = lazy[r >> i](ra);
            if (ll <= rr) {
              if (ll & 1) la += val[ll++];
              if (~rr & 1) ra = val[rr--] + ra;
              ll >>= 1, rr >>= 1;
            }
          }
          return la + ra;
        }

        // Apply transformation f to the range [l, r].
        void modify(int l, int r, const Transform& f) {
          l = l - L + n, r = r - L + n;
          for (int ll = l, rr = r; ll <= rr; ll >>= 1, rr >>= 1) {
            if (ll & 1) lazy_update(ll++, f);
            if (~rr & 1) lazy_update(rr--, f);
          }
          for (int i = 1, m = 1; i <= h; ++i, m = (m << 1) | 1) {
            if (l & m) push_up(l >> i);
            if (~r & m) push_up(r >> i);
          }
        }
        ```

However, permanent lazy tags are not always feasible, as they place an additional requirement on modification operations. The composition of modification operations must satisfy **commutativity**. As explained previously, the composition of lazy tags is not necessarily commutative, and the reason propagation can guarantee the correct order is that tags are always propagated before accessing child nodes, so on any path from root to leaf, tags closer to the root always correspond to operations that occurred later. Permanent lazy tags abandon this property entirely: tags always stay where they are, and their positions are determined by the update intervals, independent of the order in which operations occur. Thus, a tag on an ancestor node could be either earlier or later than a tag on a descendant node. When querying, composing tags in a top-down order guarantees correct results only when the composition is commutative.

???+ example "Example"
    Operations such interval addition and interval multiplication are commutative and can use permanent lazy tags. Interval affine transformations (i.e., allowing both interval addition and interval multiplication simultaneously) and interval assignments [^assign] are not commutative and cannot use permanent lazy tags.

[^assign]: Translator's note: Interval assignment can sometimes be maintained with permanent tags if combined with specific priority rules, but general non-commutative assignments cannot be handled solely by commutative permanent lazy tags.

Permanent lazy tags are frequently applied in [Persistent Segment Trees](./persistent-seg.md) and various nested tree structures. In these two scenarios, the cost of propagation is high; permanent lazy tags are often the more suitable choice, even when not strictly required. In some other problems, tags cannot be propagated at all (see the "Rectangle Area Union" example later), making permanent lazy tags the only viable approach.

### Segment Tree Binary Search

Some problems require performing binary search on a sequence. For example, given $l$, find the maximum $r$ such that the information of the interval $[l, r]$ satisfies a certain condition. A direct approach is to binary search for $r$ and query the interval information using a segment tree each time, which has a time complexity of $O(\log^2 N)$. However, a segment tree itself is a binary search structure. By performing the binary search process directly on the segment tree, we can achieve $O(\log N)$.

Let the interval information stored in the segment tree be $\varphi:\mathcal I\rightarrow M$. Let the condition be a predicate $g:M\rightarrow\{\text{True},\text{False}\}$ concerning the information space $M$. For the binary search to be meaningful, $g$ must satisfy **monotonicity** (when combining to the right): if $g(m)$ is false, then for any $m'$, $g(m\circ m')$ is also false. In other words, once an interval extends to the right such that the condition no longer holds, it will never hold again. Additionally, we require $g(e)$ to be true, meaning that an empty interval always satisfies the condition. Thus, the problem becomes: given $l$, find the maximum $r$ such that $g(\varphi([l,r]))$ is true; if $g(\varphi([l,l]))$ is already false, by convention the answer is $l-1$.

![](images/seg-9.svg)

In the recursive implementation of a segment tree, the specific method for binary search is to recurse from top to bottom while maintaining an accumulated information $m$, which represents the information of the portion already determined to be included in the answer interval. When recursing to a node whose corresponding interval $I$ falls completely within $[l, R]$, we first try to incorporate the entire node: compute $m\circ\varphi(I)$, and if $g$ is still true, it means this node can be entirely included; we update $m$ and return the right endpoint of this node. Otherwise, the boundary of the answer lies inside this node, and we need to continue recursing downwards. When recursing to a leaf node, if the condition is still not met, it indicates that the boundary is right here.

The complexity of this approach remains $O(\log N)$. This is because during the recursion process, only two types of nodes will continue downwards: one type consists of nodes whose corresponding intervals exceed $[l, R]$, all of which lie on the path from the root to $l$; the other type consists of nodes whose full incorporation would cause $g$ to become false, among which only the nodes along the path containing the boundary will actually recurse downwards, at most one per layer. Both types of nodes have only $O(\log N)$ count, and all other nodes are either entirely incorporated or entirely skipped.

![](images/seg-10.svg)

The non-recursive implementation splits the above process into two stages. First, from bottom to top: starting from the leaf node corresponding to $l$, jump up as long as the current node is a left child, until it is a right child. At this point, the left endpoint of its corresponding interval precisely aligns with the unincluded portion, so we try to incorporate the entire node. If successful, move one node to the right and continue jumping up. Once the incorporation of any node causes $g$ to become false, we switch to top-down: descend inside that node, trying to incorporate the left child first at each layer; if successful, turn to the right child; if unsuccessful, enter the left child, until reaching a leaf node, which gives the boundary. Each of the two stages traverses at most once, and the complexity is similarly $O(\log N)$.

Symmetrically, we can also be given $r$ and find the minimum $l$ such that $g(\varphi([l,r]))$ is true. In this case, the accumulated information should be combined from right to left, i.e., computing $\varphi(I)\circ m$, to ensure the correct combination order. When there is no solution, the answer is conventionally set to $r+1$. Moreover, $g$ needs to satisfy the monotonicity of combining to the left: if $g(m)$ is false, then for any $m'$, $g(m'\circ m)$ is also false.

??? example "Reference Implementation"
    === "Recursive Implementation"
        ```cpp
        // Find max r in [l, R] such that g(info([l, r])) is true.
        // Return l - 1 if no such r exists.
        template <typename G>
        int max_right(int cr, int ll, int rr, int tl, const G& g, Info& acc) {
          if (tl <= ll) {
            auto nxt = acc + val[cr];
            if (g(nxt)) return acc = nxt, rr;
            if (ll == rr) return ll - 1;
          }
          push_down(cr);
          int mm = ll + ((rr - ll) >> 1);
          if (tl <= mm) {
            auto res = max_right(lc(cr), ll, mm, tl, g, acc);
            if (res < mm) return res;
          }
          return max_right(rc(cr), mm + 1, rr, tl, g, acc);
        }

        template <typename G>
        int max_right(int l, const G& g) {
          Info acc;
          return max_right(rt, L, R, l, g, acc);
        }
        // Find min l in [L, r] such that g(info([l, r])) is true.
        // Return r + 1 if no such l exists.
        template <typename G>
        int min_left(int cr, int ll, int rr, int tr, const G& g, Info& acc) {
          if (tr >= rr) {
            auto nxt = val[cr] + acc;
            if (g(nxt)) return acc = nxt, ll;
            if (ll == rr) return rr + 1;
          }
          push_down(cr);
          int mm = ll + ((rr - ll) >> 1);
          if (tr > mm) {
            auto res = min_left(rc(cr), mm + 1, rr, tr, g, acc);
            if (res > mm + 1) return res;
          }
          return min_left(lc(cr), ll, mm, tr, g, acc);
        }

        template <typename G>
        int min_left(int r, const G& g) {
          Info acc;
          return min_left(rt, L, R, r, g, acc);
        }
        ```
    
    === "Non-Recursive Implementation"
        ```cpp
        // Find max r in [l, R] such that g(info([l, r])) is true.
        // Return l - 1 if no such r exists.
        template <typename G>
        int max_right(int l, const G& g) {
          l = l - L + n;
          for (int i = h; i; --i) push_down(l >> i);
          Info acc;
          for (;;) {
            while (~l & 1) l >>= 1;
            auto nxt = acc + val[l];
            if (!g(nxt)) {
              while (l < n) {
                push_down(l);
                l <<= 1;
                nxt = acc + val[l];
                if (g(nxt)) acc = nxt, ++l;
              }
              return l - n + L - 1;
            }
            acc = nxt, ++l;
            if ((l & -l) == l) break;
          }
          return R;
        }
        // Find min l in [L, r] such that g(info([l, r])) is true.
        // Return r + 1 if no such l exists.
        template <typename G>
        int min_left(int r, const G& g) {
          r = r - L + n;
          for (int i = h; i; --i) push_down(r >> i);
          Info acc;
          for (;;) {
            while ((r & 1) && (r ^ 1)) r >>= 1;
            auto nxt = val[r] + acc;
            if (!g(nxt)) {
              while (r < n) {
                push_down(r);
                r = (r << 1) | 1;
                nxt = val[r] + acc;
                if (g(nxt)) acc = nxt, --r;
              }
              return r - n + L + 1;
            }
            if ((r & -r) == r) break;
            acc = nxt, --r;
          }
          return L;
        }
        ```

???+ tip "Tips"
    1.  When lazy tags are present, tags also need to be pushed down before visiting child nodes. In the non-recursive implementation, tags must be pushed down along the path from the root to $l$ before the upward-jumping stage begins.
    2.  If the decision depends only on the information of the current node itself (e.g., "does the interval contain an element greater than $x$"), there is no need to maintain accumulated information, making the implementation simpler.
    3.  In the non-recursive implementation, redundant leaf nodes store the identity element, and $g$ is always true on them, so the upward-jumping stage may bypass them all the way. In this case, you should directly return $R$ instead of converting positions via node indices.

### Value Segment Tree

The segment trees discussed previously are all built on sequence indices. However, a segment tree does not care about the meaning of the indices. If it is built on the value domain—that is, having the leaf node corresponding to element $v$ record the occurrence count of value $v$ in a multiset—we obtain a **Value Segment Tree**.

![](images/seg-11.svg)

Such a segment tree can be used as a set supporting common operations of a [Balanced Binary Search Tree](./bst.md), and these operations can all be directly derived from the aforementioned operations:

-   Insert element $v$: perform a point update (increment by 1) at position $v$.
-   Delete element $v$: perform a point update (decrement by 1) at position $v$; make sure to check if the element exists.
-   Query the rank of $v$: query the interval sum on the value range $[L, v-1]$ and add 1.
-   Query the $k$-th smallest element: use segment tree binary search to find the maximum $r$ such that the element count in the value range $[L, r]$ is less than $k$; then $r+1$ is the answer. Since counts can be subtracted, we only need to compare the count of the left child with $k$ when descending, without maintaining accumulated information.
-   Query predecessor and successor: can be implemented using the rank query and $k$-th smallest element query operations.

Compared to common balanced binary search trees, the implementation of a value segment tree is much simpler and has a smaller constant factor; the trade-off is that it can only handle elements in the value domain and does not support operations like interval reversal that rely on the tree structure itself.

Since the value domain is usually much larger than the number of elements, building the tree directly is often unfeasible. If all elements are known in advance, we can [coordinate compress](../misc/discrete.md) the value domain and build a standard segment tree; otherwise, we need to use dynamic node creation. In the latter case, the node information corresponding to unappeared values is precisely the identity element, which is the simplest case mentioned earlier.

??? example "Reference Implementation"
    ```cpp
    // Segment tree on values, supporting the ordered-set operations of a BST.
    int rt, id, L, R;
    std::vector<int> lc, rc;
    std::vector<int> cnt;

    void build(int l, int r, int n) {
      rt = 0, id = 0, L = l, R = r;
      lc.resize(n), rc.resize(n), cnt.resize(n);
    }

    // Insert v.
    void insert(int& cr, int ll, int rr, int v) {
      if (!cr) cr = ++id;
      ++cnt[cr];
      if (ll == rr) return;
      int mm = ll + ((rr - ll) >> 1);
      if (v <= mm)
        insert(lc[cr], ll, mm, v);
      else
        insert(rc[cr], mm + 1, rr, v);
    }

    void insert(int v) { insert(rt, L, R, v); }

    // Remove v.
    // If there are multiple, remove once.
    // Return true if there is any, return false if there is none.
    bool remove(int cr, int ll, int rr, int v) {
      if (!cnt[cr]) return false;
      if (ll == rr) return cnt[cr]--;
      int mm = ll + ((rr - ll) >> 1);
      auto succ = false;
      if (v <= mm)
        succ = remove(lc[cr], ll, mm, v);
      else
        succ = remove(rc[cr], mm + 1, rr, v);
      return succ && cnt[cr]--;
    }

    bool remove(int v) { return remove(rt, L, R, v); }

    // Count values within range [l, r].
    int count(int cr, int ll, int rr, int tl, int tr) {
      if (!cr) return 0;
      if (tl <= ll && rr <= tr) return cnt[cr];
      int mm = ll + ((rr - ll) >> 1);
      int res = 0;
      if (tl <= mm) res = count(lc[cr], ll, mm, tl, tr);
      if (mm < tr) res += count(rc[cr], mm + 1, rr, tl, tr);
      return res;
    }

    int count(int l, int r) { return count(rt, L, R, l, r); }

    // Find the rank of v, i.e., one plus the count of numbers less than v.
    int find_rank(int v) { return v > L ? count(L, v - 1) + 1 : 1; }

    // Find the k-th element.
    int find_kth(int cr, int ll, int rr, int k) {
      if (ll == rr) return ll;
      int mm = ll + ((rr - ll) >> 1);
      if (k <= cnt[lc[cr]])
        return find_kth(lc[cr], ll, mm, k);
      else
        return find_kth(rc[cr], mm + 1, rr, k - cnt[lc[cr]]);
    }

    int find_kth(int k) {
      return k > cnt[rt] || k <= 0 ? -1 : find_kth(rt, L, R, k);
    }

    // Find the predecessor of v.
    int find_prev(int x) { return find_kth(find_rank(x) - 1); }

    // Find the successor of v.
    int find_next(int x) { return find_kth(find_rank(x + 1)); }
    ```

The value segment tree is also the most common vehicle for extensions such as [Persistent Segment Trees](./persistent-seg.md) and Segment Tree Merging. The former can query the $k$-th smallest element within a certain interval of a sequence, and the latter can efficiently merge two sets.

## Extensions

Segment trees are widely applied. Common extensions and variants include:

-   [Persistent Segment Tree](./persistent-seg.md)
-   Various Nested Trees (Tree of Trees):
    -   [Segment Tree over Segment Tree](./seg-in-seg.md)
    -   [Fenwick Tree over Segment Tree](./seg-in-bit.md)
    -   [Segment Tree over Balanced Tree](./balanced-in-seg.md)
    -   [Balanced Tree over Segment Tree](./seg-in-balanced.md)
-   [Li Chao Segment Tree](./li-chao-tree.md)
-   [Cat Tree](./cat-tree.md)
-   [Segment Tree Beats](./seg-beats.md)

Please refer to the respective pages for detailed content.

## Example Problems

The previous sections introduced the basic principles of segment trees and provided several template implementations. However, segment tree implementations are quite flexible. The reference implementations in this section will not be rigidly bound to templates.

???+ example "[Library Checker - Point Add Range Sum](https://judge.yosupo.jp/problem/point_add_range_sum)"
    Given an array. You need to perform the following operations:
    
    -   Add $x$ to the $p$-th element.
    -   Find the sum of elements in the interval $[l, r)$.
    
    ??? note "Solution"
        It suffices to implement a segment tree supporting point updates and interval queries.
        
        === "Implementation 1"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <vector>
        
            // Sum.
            struct Info {
              long long sum;
        
              Info(long long x = 0) : sum(x) {}
        
              Info operator+(const Info& o) const { return Info(sum + o.sum); }
        
              Info& operator+=(const Info& o) { return *this = *this + o; }
            };
        
            // Segment tree.
            class SegmentTree {
              int rt, id, L, R;
              std::vector<int> lc, rc;
              std::vector<Info> val;
        
              void push_up(int cr) { val[cr] = val[lc[cr]] + val[rc[cr]]; }
        
              void build(int cr, int ll, int rr, const std::vector<int>& vec) {
                if (ll == rr) return (void)(val[cr] = Info(vec[ll - L]));
                int mm = ll + ((rr - ll) >> 1);
                build(lc[cr] = ++id, ll, mm, vec);
                build(rc[cr] = ++id, mm + 1, rr, vec);
                push_up(cr);
              }
        
              void modify(int cr, int ll, int rr, int x, int v) {
                if (ll == rr) return (void)(val[cr] += Info(v));
                int mm = ll + ((rr - ll) >> 1);
                if (x <= mm)
                  modify(lc[cr], ll, mm, x, v);
                else
                  modify(rc[cr], mm + 1, rr, x, v);
                push_up(cr);
              }
        
              Info query(int cr, int ll, int rr, int tl, int tr) {
                if (tl <= ll && rr <= tr) return val[cr];
                int mm = ll + ((rr - ll) >> 1);
                Info res;
                if (tl <= mm) res = query(lc[cr], ll, mm, tl, tr);
                if (mm < tr) res += query(rc[cr], mm + 1, rr, tl, tr);
                return res;
              }
        
             public:
              SegmentTree(int n, const std::vector<int>& vec)
                  : rt(0), id(0), L(0), R(n - 1), lc(n << 1), rc(n << 1), val(n << 1) {
                build(rt = ++id, L, R, vec);
              }
        
              void modify(int x, int v) { modify(rt, L, R, x, v); }
        
              Info query(int l, int r) { return query(rt, L, R, l, r); }
            };
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, q;
              std::cin >> n >> q;
              std::vector<int> vec(n);
              for (auto& x : vec) std::cin >> x;
              SegmentTree seg(n, vec);
              for (; q; --q) {
                int op;
                std::cin >> op;
                if (op == 0) {
                  int p, x;
                  std::cin >> p >> x;
                  seg.modify(p, x);
                } else if (op == 1) {
                  int l, r;
                  std::cin >> l >> r;
                  std::cout << seg.query(l, r - 1).sum << '\n';
                }
              }
              return 0;
            }
            ```
        
        === "Implementation 2"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <vector>
        
            // Segment tree.
            class SegmentTree {
              int n;
              std::vector<long long> sum;
        
             public:
              SegmentTree(int _n, const std::vector<int>& vec) {
                for (n = 1; n < _n; n <<= 1);
                sum.resize(n << 1);
                std::copy(vec.begin(), vec.end(), sum.begin() + n);
                for (int i = n - 1; i; --i) sum[i] = sum[i << 1] + sum[(i << 1) | 1];
              }
        
              void modify(int x, int v) {
                for (x += n; x; x >>= 1) sum[x] += v;
              }
        
              long long query(int l, int r) {
                l += n, r += n;
                long long res = 0;
                for (int ll = l, rr = r; ll <= rr; ll >>= 1, rr >>= 1) {
                  if (ll & 1) res += sum[ll++];
                  if (~rr & 1) res += sum[rr--];
                }
                return res;
              }
            };
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, q;
              std::cin >> n >> q;
              std::vector<int> vec(n);
              for (auto& x : vec) std::cin >> x;
              SegmentTree seg(n, vec);
              for (; q; --q) {
                int op;
                std::cin >> op;
                if (op == 0) {
                  int p, x;
                  std::cin >> p >> x;
                  seg.modify(p, x);
                } else if (op == 1) {
                  int l, r;
                  std::cin >> l >> r;
                  std::cout << seg.query(l, r - 1) << '\n';
                }
              }
              return 0;
            }
            ```

???+ example "[Luogu P3372 [Template] Segment Tree 1](https://www.luogu.com.cn/problem/P3372)"
    Given an array. You need to perform the following two operations:
    
    -   Add $k$ to every number in a certain interval.
    -   Find the sum of every number in a certain interval.
    
    ??? note "Solution"
        It suffices to implement a segment tree supporting interval updates and interval queries. Note that to implement the interval addition operation, you need to maintain the current interval length as part of the interval information, or compute it using the interval endpoints during the interval update.
        
        === "Implementation 1"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <vector>
        
            // Interval length and sum of elements.
            struct Info {
              long long len, sum;
        
              Info(long long _len = 0, long long _sum = 0) : len(_len), sum(_sum) {}
        
              Info operator+(const Info& o) const { return Info(len + o.len, sum + o.sum); }
        
              Info& operator+=(const Info& o) { return *this = *this + o; }
            };
        
            // Range add.
            struct Transform {
              long long v;
        
              Transform(long long _v = 0) : v(_v) {}
        
              explicit operator bool() const { return v != 0; }
        
              Transform operator+(const Transform& o) const { return Transform(v + o.v); }
        
              Transform& operator+=(const Transform& o) { return *this = *this + o; }
        
              Info operator()(const Info& x) const {
                return Info(x.len, x.sum + v * x.len);
              }
            };
        
            // Segment Tree.
            // Recursive structure, stored in a full binary tree.
            #define lc(x) ch[(x)][0]
            #define rc(x) ch[(x)][1]
        
            int rt, id, L, R;
            std::vector<std::array<int, 2>> ch;
            std::vector<Info> val;
            std::vector<Transform> lazy;
        
            void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }
        
            // Build the tree based on info stored in vec (0-indexed).
            void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
              if (ll == rr) return (void)(val[cr] = vec[ll - L]);
              int mm = ll + ((rr - ll) >> 1);
              build(lc(cr) = ++id, ll, mm, vec);
              build(rc(cr) = ++id, mm + 1, rr, vec);
              push_up(cr);
            }
        
            void build(int l, int r, const std::vector<Info>& vec) {
              rt = 1, id = 0, L = l, R = r;
              int n = R - L + 1;
              ch.resize(n << 1), val.resize(n << 1), lazy.resize(n << 1);
              build(rt = ++id, L, R, vec);
            }
        
            // Lazy update.
            void lazy_update(int cr, const Transform& f) {
              val[cr] = f(val[cr]);
              lazy[cr] += f;
            }
        
            // Push down lazy tag.
            void push_down(int cr) {
              if (!lazy[cr]) return;
              lazy_update(lc(cr), lazy[cr]);
              lazy_update(rc(cr), lazy[cr]);
              lazy[cr] = Transform();
            }
        
            // Query info in [l, r].
            Info query(int cr, int ll, int rr, int tl, int tr) {
              if (tl <= ll && rr <= tr) return val[cr];
              push_down(cr);
              int mm = ll + ((rr - ll) >> 1);
              Info res;
              if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
              if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
              return res;
            }
        
            Info query(int l, int r) { return query(rt, L, R, l, r); }
        
            // Apply transformation f to the range [l, r].
            void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
              if (tl <= ll && rr <= tr) return lazy_update(cr, f);
              push_down(cr);
              int mm = ll + ((rr - ll) >> 1);
              if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
              if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
              push_up(cr);
            }
        
            void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, m;
              std::cin >> n >> m;
              std::vector<Info> vec(n);
              for (auto& v : vec) {
                long long x;
                std::cin >> x;
                v = Info(1, x);
              }
              build(1, n, vec);
              for (; m; --m) {
                int op;
                std::cin >> op;
                if (op == 1) {
                  int x, y;
                  long long k;
                  std::cin >> x >> y >> k;
                  modify(x, y, Transform(k));
                } else if (op == 2) {
                  int x, y;
                  std::cin >> x >> y;
                  std::cout << query(x, y).sum << '\n';
                }
              }
              return 0;
            }
            ```
        
        === "Implementation 2"
            ```cpp
            #include <iostream>
            using LL = long long;
            LL n, a[100005], d[270000], b[270000];
        
            void build(LL l, LL r, LL p) {  // l: left endpoint of interval, r: right endpoint of interval, p: node index
              if (l == r) {
                d[p] = a[l];  // Assign value to the node
                return;
              }
              LL m = l + ((r - l) >> 1);
              build(l, m, p << 1), build(m + 1, r, (p << 1) | 1);  // Build subtrees respectively
              d[p] = d[p << 1] + d[(p << 1) | 1];
            }
        
            void update(LL l, LL r, LL c, LL s, LL t, LL p) {
              if (l <= s && t <= r) {
                d[p] += (t - s + 1) * c, b[p] += c;  // If the interval is fully contained, get the answer directly
                return;
              }
              LL m = s + ((t - s) >> 1);
              if (b[p])
                d[p << 1] += b[p] * (m - s + 1), d[(p << 1) | 1] += b[p] * (t - m),
                    b[p << 1] += b[p], b[(p << 1) | 1] += b[p];
              b[p] = 0;
              if (l <= m)
                update(l, r, c, s, m, p << 1);  // This line and the line below update nodes p*2 and p*2+1
              if (r > m) update(l, r, c, m + 1, t, (p << 1) | 1);
              d[p] = d[p << 1] + d[(p << 1) | 1];  // Calculate the interval sum of this node
            }
        
            LL getsum(LL l, LL r, LL s, LL t, LL p) {
              if (l <= s && t <= r) return d[p];
              LL m = s + ((t - s) >> 1);
              if (b[p])
                d[p << 1] += b[p] * (m - s + 1), d[(p << 1) | 1] += b[p] * (t - m),
                    b[p << 1] += b[p], b[(p << 1) | 1] += b[p];
              b[p] = 0;
              LL sum = 0;
              if (l <= m)
                sum =
                    getsum(l, r, s, m, p << 1);  // This line and the line below update the answers for p*2 and p*2+1
              if (r > m) sum += getsum(l, r, m + 1, t, (p << 1) | 1);
              return sum;
            }
        
            int main() {
              std::ios::sync_with_stdio(false);
              LL q, i1, i2, i3, i4;
              std::cin >> n >> q;
              for (LL i = 1; i <= n; i++) std::cin >> a[i];
              build(1, n, 1);
              while (q--) {
                std::cin >> i1 >> i2 >> i3;
                if (i1 == 2)
                  std::cout << getsum(i2, i3, 1, n, 1) << std::endl;  // Directly call the operation function
                else
                  std::cin >> i4, update(i2, i3, i4, 1, n, 1);
              }
              return 0;
            }
            ```

???+ example "[Luogu P3373 [Template] Segment Tree 2](https://www.luogu.com.cn/problem/P3373)"
    Given an array. You need to perform the following three operations:
    
    -   Multiply every number in a certain interval by $x$.
    -   Add $x$ to every number in a certain interval.
    -   Find the sum of every number in a certain interval.
    
    ??? note "Solution"
        It suffices to implement a segment tree supporting interval updates and interval queries. You can directly implement interval affine transformations to support both interval addition and interval multiplication simultaneously. If you use two lazy tags to record interval addition and interval multiplication separately, you need to pay attention to the order in which the two tags are pushed down.
        
        === "Implementation 1"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <vector>
        
            int M;
        
            // Interval length and sum of elements.
            struct Info {
              int len, sum;
        
              Info(int _len = 0, int _sum = 0) : len(_len), sum(_sum) {}
        
              Info operator+(const Info& o) const {
                return Info(len + o.len, (sum + o.sum) % M);
              }
        
              Info& operator+=(const Info& o) { return *this = *this + o; }
            };
        
            // Affine transformation.
            struct Transform {
              int a, b;
        
              Transform(int _a = 1, int _b = 0) : a(_a), b(_b) {}
        
              explicit operator bool() const { return a != 1 || b != 0; }
        
              Transform operator+(const Transform& o) const {
                return Transform((long long)o.a * a % M, ((long long)o.a * b + o.b) % M);
              }
        
              Transform& operator+=(const Transform& o) { return *this = *this + o; }
        
              Info operator()(const Info& x) const {
                return Info(x.len, ((long long)a * x.sum + (long long)b * x.len) % M);
              }
            };
        
            // Segment Tree.
            // Recursive structure, stored in a full binary tree.
            #define lc(x) ch[(x)][0]
            #define rc(x) ch[(x)][1]
        
            int rt, id, L, R;
            std::vector<std::array<int, 2>> ch;
            std::vector<Info> val;
            std::vector<Transform> lazy;
        
            void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }
        
            // Build the tree based on info stored in vec (0-indexed).
            void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
              if (ll == rr) return (void)(val[cr] = vec[ll - L]);
              int mm = ll + ((rr - ll) >> 1);
              build(lc(cr) = ++id, ll, mm, vec);
              build(rc(cr) = ++id, mm + 1, rr, vec);
              push_up(cr);
            }
        
            void build(int l, int r, const std::vector<Info>& vec) {
              rt = 1, id = 0, L = l, R = r;
              int n = R - L + 1;
              ch.resize(n << 1), val.resize(n << 1), lazy.resize(n << 1);
              build(rt = ++id, L, R, vec);
            }
        
            // Lazy update.
            void lazy_update(int cr, const Transform& f) {
              val[cr] = f(val[cr]);
              lazy[cr] += f;
            }
        
            // Push down lazy tag.
            void push_down(int cr) {
              if (!lazy[cr]) return;
              lazy_update(lc(cr), lazy[cr]);
              lazy_update(rc(cr), lazy[cr]);
              lazy[cr] = Transform();
            }
        
            // Query info in [l, r].
            Info query(int cr, int ll, int rr, int tl, int tr) {
              if (tl <= ll && rr <= tr) return val[cr];
              push_down(cr);
              int mm = ll + ((rr - ll) >> 1);
              Info res;
              if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
              if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
              return res;
            }
        
            Info query(int l, int r) { return query(rt, L, R, l, r); }
        
            // Apply transformation f to the range [l, r].
            void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
              if (tl <= ll && rr <= tr) return lazy_update(cr, f);
              push_down(cr);
              int mm = ll + ((rr - ll) >> 1);
              if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
              if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
              push_up(cr);
            }
        
            void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, q;
              std::cin >> n >> q >> M;
              std::vector<Info> vec(n);
              for (auto& v : vec) {
                long long x;
                std::cin >> x;
                v = Info(1, x);
              }
              build(1, n, vec);
              for (; q; --q) {
                int op;
                std::cin >> op;
                if (op == 1) {
                  int x, y, k;
                  std::cin >> x >> y >> k;
                  modify(x, y, Transform(k, 0));
                } else if (op == 2) {
                  int x, y, k;
                  std::cin >> x >> y >> k;
                  modify(x, y, Transform(1, k));
                } else if (op == 3) {
                  int x, y;
                  std::cin >> x >> y;
                  std::cout << query(x, y).sum << '\n';
                }
              }
              return 0;
            }
            ```
        
        === "Implementation 2"
            ```cpp
            #include <iostream>
            using ll = long long;
        
            int n, m;
            ll mod;
            ll a[100005], sum[400005], mul[400005], laz[400005];
        
            void up(int i) { sum[i] = (sum[(i << 1)] + sum[(i << 1) | 1]) % mod; }
        
            void pd(int i, int s, int t) {
              int l = (i << 1), r = (i << 1) | 1, mid = (s + t) >> 1;
              if (mul[i] != 1) {  // Lazy tag propagation, two lazy tags
                mul[l] *= mul[i];
                mul[l] %= mod;
                mul[r] *= mul[i];
                mul[r] %= mod;
                laz[l] *= mul[i];
                laz[l] %= mod;
                laz[r] *= mul[i];
                laz[r] %= mod;
                sum[l] *= mul[i];
                sum[l] %= mod;
                sum[r] *= mul[i];
                sum[r] %= mod;
                mul[i] = 1;
              }
              if (laz[i]) {  // Lazy tag propagation
                sum[l] += laz[i] * (mid - s + 1);
                sum[l] %= mod;
                sum[r] += laz[i] * (t - mid);
                sum[r] %= mod;
                laz[l] += laz[i];
                laz[l] %= mod;
                laz[r] += laz[i];
                laz[r] %= mod;
                laz[i] = 0;
              }
              return;
            }
        
            void build(int s, int t, int i) {
              mul[i] = 1;
              if (s == t) {
                sum[i] = a[s];
                return;
              }
              int mid = s + ((t - s) >> 1);
              build(s, mid, i << 1);
              build(mid + 1, t, (i << 1) | 1);
              up(i);
            }
        
            void chen(int l, int r, int s, int t, int i, ll z) {
              int mid = s + ((t - s) >> 1);
              if (l <= s && t <= r) {
                mul[i] *= z;
                mul[i] %= mod;
                laz[i] *= z;
                laz[i] %= mod;
                sum[i] *= z;
                sum[i] %= mod;
                return;
              }
              pd(i, s, t);
              if (mid >= l) chen(l, r, s, mid, (i << 1), z);
              if (mid + 1 <= r) chen(l, r, mid + 1, t, (i << 1) | 1, z);
              up(i);
            }
        
            void add(int l, int r, int s, int t, int i, ll z) {
              int mid = s + ((t - s) >> 1);
              if (l <= s && t <= r) {
                sum[i] += z * (t - s + 1);
                sum[i] %= mod;
                laz[i] += z;
                laz[i] %= mod;
                return;
              }
              pd(i, s, t);
              if (mid >= l) add(l, r, s, mid, (i << 1), z);
              if (mid + 1 <= r) add(l, r, mid + 1, t, (i << 1) | 1, z);
              up(i);
            }
        
            ll getans(int l, int r, int s, int t,
                      int i) {  // Get the answer, see above lazy tag for better understanding
              int mid = s + ((t - s) >> 1);
              ll tot = 0;
              if (l <= s && t <= r) return sum[i];
              pd(i, s, t);
              if (mid >= l) tot += getans(l, r, s, mid, (i << 1));
              tot %= mod;
              if (mid + 1 <= r) tot += getans(l, r, mid + 1, t, (i << 1) | 1);
              return tot % mod;
            }
        
            using std::cin;
            using std::cout;
        
            int main() {  // Read input
              cin.tie(nullptr)->sync_with_stdio(false);
              int i, j, x, y, bh;
              ll z;
              cin >> n >> m >> mod;
              for (i = 1; i <= n; i++) cin >> a[i];
              build(1, n, 1);  // Build tree
              for (i = 1; i <= m; i++) {
                cin >> bh;
                if (bh == 1) {
                  cin >> x >> y >> z;
                  chen(x, y, 1, n, 1, z);
                } else if (bh == 2) {
                  cin >> x >> y >> z;
                  add(x, y, 1, n, 1, z);
                } else if (bh == 3) {
                  cin >> x >> y;
                  cout << getans(x, y, 1, n, 1) << '\n';
                }
              }
              return 0;
            }
            ```

???+ example "[SPOJ GSS3 - Can you answer these queries III](https://www.spoj.com/problems/GSS3/)"
    Given an array. You need to perform the following operations:
    
    -   Set the $x$-th number to $y$.
    -   Find the maximum non-empty subarray sum in the interval $[x, y]$.
    
    ??? note "Solution"
        It suffices to implement a segment tree supporting point updates and interval queries. The method of maintaining the maximum non-empty subarray sum has already been analyzed [earlier](#interval-information). In this problem, information combination no longer satisfies commutativity, so care must be taken with the combination order during implementation.
        
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        
        // Maximum (non-empty) subarray sum
        struct Info {
          int sum;  // sum of the whole interval
          int lma;  // maximum sum of a non-empty prefix
          int rma;  // maximum sum of a non-empty suffix
          int ma;   // maximum sum of a non-empty subarray
        
          Info() : sum(0), lma(-1e9), rma(-1e9), ma(-1e9) {}
        
          Info(int x) : sum(x), lma(x), rma(x), ma(x) {}
        
          Info(int _s, int _l, int _r, int _m) : sum(_s), lma(_l), rma(_r), ma(_m) {}
        
          Info operator+(const Info& o) const {
            return Info(sum + o.sum, std::max(lma, sum + o.lma),
                        std::max(rma + o.sum, o.rma),
                        std::max(std::max(ma, o.ma), rma + o.lma));
          }
        
          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        
        // Segment tree.
        class SegmentTree {
          int rt, id, L, R;
          std::vector<int> lc, rc;
          std::vector<Info> val;
        
          void push_up(int cr) { val[cr] = val[lc[cr]] + val[rc[cr]]; }
        
          void build(int cr, int ll, int rr, const std::vector<int>& vec) {
            if (ll == rr) return (void)(val[cr] = Info(vec[ll - L]));
            int mm = ll + ((rr - ll) >> 1);
            build(lc[cr] = ++id, ll, mm, vec);
            build(rc[cr] = ++id, mm + 1, rr, vec);
            push_up(cr);
          }
        
          void modify(int cr, int ll, int rr, int x, int v) {
            if (ll == rr) return (void)(val[cr] = Info(v));
            int mm = ll + ((rr - ll) >> 1);
            if (x <= mm)
              modify(lc[cr], ll, mm, x, v);
            else
              modify(rc[cr], mm + 1, rr, x, v);
            push_up(cr);
          }
        
          Info query(int cr, int ll, int rr, int tl, int tr) {
            if (tl <= ll && rr <= tr) return val[cr];
            int mm = ll + ((rr - ll) >> 1);
            Info res;
            if (tl <= mm) res = query(lc[cr], ll, mm, tl, tr);
            if (mm < tr) res += query(rc[cr], mm + 1, rr, tl, tr);
            return res;
          }
        
         public:
          SegmentTree(int n, const std::vector<int>& vec)
              : rt(0), id(0), L(1), R(n), lc(n << 1), rc(n << 1), val(n << 1) {
            build(rt = ++id, L, R, vec);
          }
        
          void modify(int x, int v) { modify(rt, L, R, x, v); }
        
          Info query(int l, int r) { return query(rt, L, R, l, r); }
        };
        
        int main() {
          std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
          int n;
          std::cin >> n;
          std::vector<int> vec(n);
          for (auto& x : vec) std::cin >> x;
          SegmentTree seg(n, vec);
          int m;
          std::cin >> m;
          for (; m; --m) {
            int op;
            std::cin >> op;
            if (op == 0) {
              int x, y;
              std::cin >> x >> y;
              seg.modify(x, y);
            } else if (op == 1) {
              int l, r;
              std::cin >> l >> r;
              std::cout << seg.query(l, r).ma << '\n';
            }
          }
          return 0;
        }
        ```

???+ example "[Luogu P13825 [Template] Segment Tree 1.5](https://www.luogu.com.cn/problem/P13825)"
    Given a sequence $\{a_i\}$ of length $n\le 10^9$ initially with $a_i = i$. You need to perform the following operations:
    
    -   Add $k$ to every number in a certain interval.
    -   Find the sum of every number in a certain interval.
    
    ??? note "Solution"
        Since $n$ is too large, you cannot build the tree directly; dynamic node creation is required. Also, because the information of intervals that have not been modified yet is not the identity element, the information of empty nodes must be calculated from their interval endpoints, and new nodes must be initialized accordingly. This also means that when pushing down tags or combining child node information, the endpoints of the current interval must be passed along.
        
        For this problem, one can actually calculate the contribution of the initial values separately, and let the segment tree maintain only the increments of each element. In this case, the sum of increments for empty nodes is $0$, which is precisely the identity element; thus, creating nodes and combining information no longer require considering interval endpoints. However, when applying interval additions, the interval length is still needed, so it can only be provided by the recursive parameters and cannot be absorbed into the interval information.
        
        Since this problem is offline, you can also store all operations in advance, coordinate-compress the endpoints, and then process them using a standard segment tree. After coordinate compression, each leaf node corresponds to a continuous subsegment of the original sequence, and its information needs to be initialized according to the length and sum of elements of that segment.
        
        === "Implementation 1"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <vector>
        
            using u64 = unsigned long long;
        
            // Interval length and sum of elements.
            struct Info {
              u64 len, sum;
        
              Info(u64 _len = 0, u64 _sum = 0) : len(_len), sum(_sum) {}
        
              Info operator+(const Info& o) const { return Info(len + o.len, sum + o.sum); }
        
              Info& operator+=(const Info& o) { return *this = *this + o; }
            };
        
            // Range add.
            struct Transform {
              u64 a;
        
              Transform(u64 _a = 0) : a(_a) {}
        
              explicit operator bool() const { return a != 0; }
        
              Transform operator+(const Transform& o) const { return Transform(a + o.a); }
        
              Transform& operator+=(const Transform& o) { return *this = *this + o; }
        
              Info operator()(const Info& v) const {
                return Info(v.len, v.sum + a * v.len);
              }
            };
        
            // Segment Tree Implementation. Dynamic node allocation.
            // Recursive structure, stored in a full binary tree.
            #define lc(x) ch[(x)][0]
            #define rc(x) ch[(x)][1]
        
            int rt, id, L, R;
            std::vector<std::array<int, 2>> ch;
            std::vector<Info> val;
            std::vector<Transform> lazy;
        
            Info blank(int ll, int rr) {
              return Info(rr - ll + 1, rr * (rr + 1ULL) / 2 - ll * (ll - 1ULL) / 2);
            }
        
            Info info_of(int cr, int ll, int rr) { return cr ? val[cr] : blank(ll, rr); }
        
            void push_up(int cr, int ll, int rr) {
              int mm = ll + ((rr - ll) >> 1);
              val[cr] = info_of(lc(cr), ll, mm) + info_of(rc(cr), mm + 1, rr);
            }
        
            // Build an empty tree.
            void build(int l, int r, int n) {
              rt = 0, id = 0, L = l, R = r;
              ch.resize(n), val.resize(n), lazy.resize(n);
            }
        
            // Lazy update.
            void lazy_update(int& cr, int ll, int rr, const Transform& f) {
              if (!cr) val[cr = ++id] = blank(ll, rr);
              val[cr] = f(val[cr]);
              lazy[cr] += f;
            }
        
            // Push down lazy tag.
            void push_down(int cr, int ll, int rr) {
              if (!lazy[cr]) return;
              int mm = ll + ((rr - ll) >> 1);
              lazy_update(lc(cr), ll, mm, lazy[cr]);
              lazy_update(rc(cr), mm + 1, rr, lazy[cr]);
              lazy[cr] = Transform();
            }
        
            // Query info in [l, r].
            Info query(int cr, int ll, int rr, int tl, int tr) {
              if (!cr) return blank(std::max(ll, tl), std::min(rr, tr));
              if (tl <= ll && rr <= tr) return val[cr];
              push_down(cr, ll, rr);
              int mm = ll + ((rr - ll) >> 1);
              Info res;
              if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
              if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
              return res;
            }
        
            Info query(int l, int r) { return query(rt, L, R, l, r); }
        
            // Apply transformation f to the range [l, r].
            void modify(int& cr, int ll, int rr, int tl, int tr, const Transform& f) {
              if (!cr) val[cr = ++id] = blank(ll, rr);
              if (tl <= ll && rr <= tr) return lazy_update(cr, ll, rr, f);
              push_down(cr, ll, rr);
              int mm = ll + ((rr - ll) >> 1);
              if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
              if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
              push_up(cr, ll, rr);
            }
        
            void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, m;
              std::cin >> n >> m;
              build(1, n, 1.5e7);
              for (; m; --m) {
                int op;
                std::cin >> op;
                if (op == 1) {
                  int l, r, k;
                  std::cin >> l >> r >> k;
                  modify(l, r, Transform(k));
                } else if (op == 2) {
                  int l, r;
                  std::cin >> l >> r;
                  std::cout << query(l, r).sum << '\n';
                }
              }
              return 0;
            }
            ```
        
        === "Implementation 2"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <vector>
        
            class SegmentTree {
              static constexpr int N = 2e7;
              int rt, id, L, R;
              std::vector<int> lc, rc;
              std::vector<unsigned long long> sum;
              std::vector<unsigned long long> lz;
        
              void lazy_update(int& cr, int ll, int rr, unsigned long long v) {
                if (!cr) cr = ++id;
                sum[cr] += v * (rr - ll + 1);
                lz[cr] += v;
              }
        
              void push_down(int cr, int ll, int rr) {
                if (!lz[cr]) return;
                int mm = (ll + rr) >> 1;
                lazy_update(lc[cr], ll, mm, lz[cr]);
                lazy_update(rc[cr], mm + 1, rr, lz[cr]);
                lz[cr] = 0;
              }
        
              void add(int& cr, int ll, int rr, int tl, int tr, int k) {
                if (!cr) cr = ++id;
                if (tl <= ll && rr <= tr) return lazy_update(cr, ll, rr, k);
                push_down(cr, ll, rr);
                int mm = (ll + rr) / 2;
                if (tl <= mm) add(lc[cr], ll, mm, tl, tr, k);
                if (mm < tr) add(rc[cr], mm + 1, rr, tl, tr, k);
                sum[cr] = sum[lc[cr]] + sum[rc[cr]];
              }
        
              unsigned long long query(int cr, int ll, int rr, int tl, int tr) {
                if (!cr) return 0;
                if (tl <= ll && rr <= tr) return sum[cr];
                push_down(cr, ll, rr);
                int mm = (ll + rr) / 2;
                unsigned long long res = 0;
                if (tl <= mm) res = query(lc[cr], ll, mm, tl, tr);
                if (mm < tr) res += query(rc[cr], mm + 1, rr, tl, tr);
                return res;
              }
        
             public:
              SegmentTree(int n) : rt(0), id(0), L(1), R(n), lc(N), rc(N), sum(N), lz(N) {}
        
              void add(int l, int r, int k) { add(rt, L, R, l, r, k); }
        
              unsigned long long query(int l, int r) { return query(rt, L, R, l, r); }
            };
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, m;
              std::cin >> n >> m;
              SegmentTree seg(n);
              for (; m; --m) {
                int op;
                std::cin >> op;
                if (op == 1) {
                  int l, r, k;
                  std::cin >> l >> r >> k;
                  seg.add(l, r, k);
                } else if (op == 2) {
                  int l, r;
                  std::cin >> l >> r;
                  auto res = (r + 1ULL) * r / 2 - (l - 1ULL) * l / 2;
                  std::cout << (res + seg.query(l, r)) << '\n';
                }
              }
              return 0;
            }
            ```
        
        === "Implementation 3"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <unordered_map>
            #include <vector>
        
            using u64 = unsigned long long;
        
            // Interval length and sum of elements.
            struct Info {
              u64 len, sum;
        
              Info(u64 _len = 0, u64 _sum = 0) : len(_len), sum(_sum) {}
        
              Info operator+(const Info& o) const { return Info(len + o.len, sum + o.sum); }
        
              Info& operator+=(const Info& o) { return *this = *this + o; }
            };
        
            // Range add.
            struct Transform {
              u64 a;
        
              Transform(u64 _a = 0) : a(_a) {}
        
              explicit operator bool() const { return a != 0; }
        
              Transform operator+(const Transform& o) const { return Transform(a + o.a); }
        
              Transform& operator+=(const Transform& o) { return *this = *this + o; }
        
              Info operator()(const Info& v) const {
                return Info(v.len, v.sum + a * v.len);
              }
            };
        
            // Segment Tree.
            // Recursive structure, stored in a full binary tree.
            #define lc(x) ch[(x)][0]
            #define rc(x) ch[(x)][1]
        
            int rt, id, L, R;
            std::vector<std::array<int, 2>> ch;
            std::vector<Info> val;
            std::vector<Transform> lazy;
        
            void push_up(int cr) { val[cr] = val[lc(cr)] + val[rc(cr)]; }
        
            // Build the tree based on info stored in vec (0-indexed).
            void build(int cr, int ll, int rr, const std::vector<Info>& vec) {
              if (ll == rr) return (void)(val[cr] = vec[ll - L]);
              int mm = ll + ((rr - ll) >> 1);
              build(lc(cr) = ++id, ll, mm, vec);
              build(rc(cr) = ++id, mm + 1, rr, vec);
              push_up(cr);
            }
        
            void build(int l, int r, const std::vector<Info>& vec) {
              rt = 1, id = 0, L = l, R = r;
              int n = R - L + 1;
              ch.resize(n << 1), val.resize(n << 1), lazy.resize(n << 1);
              build(rt = ++id, L, R, vec);
            }
        
            // Lazy update.
            void lazy_update(int cr, const Transform& f) {
              val[cr] = f(val[cr]);
              lazy[cr] += f;
            }
        
            // Push down lazy tag.
            void push_down(int cr) {
              if (!lazy[cr]) return;
              lazy_update(lc(cr), lazy[cr]);
              lazy_update(rc(cr), lazy[cr]);
              lazy[cr] = Transform();
            }
        
            // Query info in [l, r].
            Info query(int cr, int ll, int rr, int tl, int tr) {
              if (tl <= ll && rr <= tr) return val[cr];
              push_down(cr);
              int mm = ll + ((rr - ll) >> 1);
              Info res;
              if (tl <= mm) res = query(lc(cr), ll, mm, tl, tr);
              if (mm < tr) res += query(rc(cr), mm + 1, rr, tl, tr);
              return res;
            }
        
            Info query(int l, int r) { return query(rt, L, R, l, r); }
        
            // Apply transformation f to the range [l, r].
            void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
              if (tl <= ll && rr <= tr) return lazy_update(cr, f);
              push_down(cr);
              int mm = ll + ((rr - ll) >> 1);
              if (tl <= mm) modify(lc(cr), ll, mm, tl, tr, f);
              if (mm < tr) modify(rc(cr), mm + 1, rr, tl, tr, f);
              push_up(cr);
            }
        
            void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n, m;
              std::cin >> n >> m;
              // Offline queries and discretization.
              std::vector<std::array<int, 4>> queries(m);
              std::vector<int> loc;
              loc.reserve((m << 1) | 1);
              loc.push_back(0);
              for (auto& q : queries) {
                std::cin >> q[0] >> q[1] >> q[2];
                if (q[0] == 1) std::cin >> q[3];
                loc.push_back(q[1] - 1);
                loc.push_back(q[2]);
              }
              std::sort(loc.begin(), loc.end());
              loc.erase(std::unique(loc.begin(), loc.end()), loc.end());
              int sz = loc.size();
              std::unordered_map<int, int> ids;
              for (int i = 0; i < sz; ++i) ids[loc[i]] = i;
              std::vector<Info> vec(sz);
              for (int i = 1; i < sz; ++i) {
                vec[i].len = loc[i] - loc[i - 1];
                vec[i].sum = vec[i].len * (loc[i] + loc[i - 1] + 1ULL) / 2;
              }
              // Ordinary seg tree operations.
              build(0, sz - 1, vec);
              for (auto q : queries) {
                if (q[0] == 1) {
                  modify(ids[q[1] - 1] + 1, ids[q[2]], Transform(q[3]));
                } else if (q[0] == 2) {
                  std::cout << query(ids[q[1] - 1] + 1, ids[q[2]]).sum << '\n';
                }
              }
              return 0;
            }
            ```

???+ example "[Luogu P5490 [Template] Sweep Line & Area of Union of Rectangles](https://www.luogu.com.cn/problem/P5490)"
    Find the area of the union of $n$ rectangles whose sides are parallel to the coordinate axes.
    
    ??? note "Solution"
        This is a template problem for [Sweep Line](../geometry/scanning.md#2d-rectangle-area-union). For details on transforming the problem using a sweep line, please refer to the linked page; here we only discuss the data structure after the transformation. What needs to be maintained after transformation is a structure supporting interval addition/subtraction of covering depth layers: each operation adds $1$ or subtracts $1$ from the covering depth of a certain interval, and each query asks for the total length of positions where the covering depth is at least $1$.
        
        Consider implementing these interval operations using a segment tree. A natural idea is to maintain the covering depth of the interval and the total length where the covering depth is at least $1$ at each node. However, once an interval is entirely covered, the individual covering situations of its sub-intervals are lost from the total length, and subsequently removing this covering layer becomes impossible to recover. The solution is to record the two types of operations separately: the covering depth is only counted for operations that exactly and entirely cover the interval, while the total length only accumulates the covering lengths recorded on descendant nodes. Thus, the actual length covered by the interval is: the interval length if the covering depth is greater than zero, otherwise the recorded total length. When combining, summing the actual lengths calculated by the two child nodes gives the total length of the current node. With this setup, the covering depth cannot be pushed down, because the addition and removal of each covering fall on the same set of nodes, and only by leaving the depth in place can they cancel each other out. This is precisely permanent lazy tags.
        
        Of course, this problem can also be implemented using the segment tree template from earlier. We only need to set the interval information to the minimum covering depth within that interval and the total length of the portion achieving this minimum. It is easy to verify that such an information space is a monoid, and adding/subtracting covering depths is an endomorphism on it, so both interval updates and interval queries can follow the template. To get the total covered length, subtract the length of the portion with a covering depth of zero from the total length of the entire segment; the latter is simply the recorded length when the minimum covering depth is zero, and zero otherwise.
        
        === "Implementation 1"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <unordered_map>
            #include <vector>
        
            struct Info {
              int len;  // Length of this interval.
              int cnt;  // Number of operations that cover this interval exactly.
              int tot;  // Length covered by operations recorded in the descendants.
            };
        
            // Segment tree.
            int rt, id, L, R;
            std::vector<int> lc, rc;
            std::vector<Info> val;
        
            // Build the tree.
            void build(int cr, int ll, int rr, const std::vector<int>& vec) {
              if (ll == rr) return (void)(val[cr].len = (ll ? vec[ll] - vec[ll - 1] : 0));
              int mm = ll + ((rr - ll) >> 1);
              build(lc[cr] = ++id, ll, mm, vec);
              build(rc[cr] = ++id, mm + 1, rr, vec);
              val[cr].len = val[lc[cr]].len + val[rc[cr]].len;
            }
        
            void build(int n, const std::vector<int>& vec) {
              rt = 0, id = 0, L = 0, R = n - 1;
              lc.resize(n << 1), rc.resize(n << 1), val.resize(n << 1);
              build(rt = ++id, 0, n - 1, vec);
            }
        
            // Query.
            int query(int cr) { return val[cr].cnt ? val[cr].len : val[cr].tot; }
        
            int query() { return query(rt); }
        
            // Cover.
            void cover(int cr, int ll, int rr, int tl, int tr, int v) {
              if (tl <= ll && rr <= tr) return (void)(val[cr].cnt += v);
              int mm = ll + ((rr - ll) >> 1);
              if (tl <= mm) cover(lc[cr], ll, mm, tl, tr, v);
              if (mm < tr) cover(rc[cr], mm + 1, rr, tl, tr, v);
              val[cr].tot = query(lc[cr]) + query(rc[cr]);
            }
        
            void cover(int l, int r, int v) { cover(rt, L, R, l, r, v); }
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n;
              std::cin >> n;
              // Scanning and discretizing.
              std::vector<std::array<int, 4>> ops;
              ops.reserve(n << 1);
              std::vector<int> locs;
              locs.reserve(n << 1);
              for (int i = 0; i < n; ++i) {
                int x1, y1, x2, y2;
                std::cin >> x1 >> y1 >> x2 >> y2;
                ops.push_back({x1, y1, y2, 1});
                ops.push_back({x2, y1, y2, -1});
                locs.push_back(y1);
                locs.push_back(y2);
              }
              std::sort(ops.begin(), ops.end());
              std::sort(locs.begin(), locs.end());
              locs.erase(std::unique(locs.begin(), locs.end()), locs.end());
              int m = locs.size();
              std::unordered_map<int, int> ids;
              for (int i = 0; i < m; ++i) ids[locs[i]] = i;
              // Segment tree operations.
              build(m, locs);
              long long res = 0;
              for (int l = 0, r; l < (n << 1); l = r) {
                for (r = l; r < (n << 1) && ops[r][0] == ops[l][0]; ++r) {
                  cover(ids[ops[r][1]] + 1, ids[ops[r][2]], ops[r][3]);
                }
                if (r < (n << 1)) res += (long long)(ops[r][0] - ops[l][0]) * query();
              }
              std::cout << res << std::endl;
              return 0;
            }
            ```
        
        === "Implementation 2"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <climits>
            #include <iostream>
            #include <unordered_map>
            #include <vector>
        
            struct Info {
              int cnt;  // Minimum cover count over this interval.
              int len;  // Total length of the parts attaining that minimum.
        
              Info(int _cnt = INT_MAX, int _len = 0) : cnt(_cnt), len(_len) {}
        
              Info operator+(const Info& o) const {
                return cnt < o.cnt ? *this : (cnt > o.cnt ? o : Info(cnt, len + o.len));
              }
        
              Info& operator+=(const Info& o) { return *this = *this + o; }
            };
        
            struct Transform {
              int v;
        
              Transform(int _v = 0) : v(_v) {}
        
              explicit operator bool() const { return v != 0; }
        
              Transform operator+(const Transform& o) const { return Transform(v + o.v); }
        
              Transform& operator+=(const Transform& o) { return *this = *this + o; }
        
              Info operator()(const Info& x) const {
                return Info(x.cnt == INT_MAX ? INT_MAX : x.cnt + v, x.len);
              }
            };
        
            class SegmentTree {
              int rt, id, L, R;
              std::vector<int> lc, rc;
              std::vector<Info> val;
              std::vector<Transform> lz;
        
              void push_up(int cr) { val[cr] = val[lc[cr]] + val[rc[cr]]; }
        
              void lazy_update(int cr, const Transform& f) {
                val[cr] = f(val[cr]);
                lz[cr] += f;
              }
        
              void push_down(int cr) {
                if (!lz[cr]) return;
                lazy_update(lc[cr], lz[cr]);
                lazy_update(rc[cr], lz[cr]);
                lz[cr] = Transform();
              }
        
              void build(int cr, int ll, int rr, const std::vector<int>& locs) {
                if (ll == rr)
                  return (void)(val[cr] = Info(0, ll ? locs[ll] - locs[ll - 1] : 0));
                int mm = ll + ((rr - ll) >> 1);
                build(lc[cr] = ++id, ll, mm, locs);
                build(rc[cr] = ++id, mm + 1, rr, locs);
                push_up(cr);
              }
        
              void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
                if (tl <= ll && rr <= tr) return lazy_update(cr, f);
                push_down(cr);
                int mm = ll + ((rr - ll) >> 1);
                if (tl <= mm) modify(lc[cr], ll, mm, tl, tr, f);
                if (mm < tr) modify(rc[cr], mm + 1, rr, tl, tr, f);
                push_up(cr);
              }
        
             public:
              SegmentTree(int n, const std::vector<int>& locs) {
                rt = 0, id = 0, L = 0, R = n - 1;
                lc.resize(n << 1), rc.resize(n << 1), val.resize(n << 1), lz.resize(n << 1);
                build(rt = ++id, L, R, locs);
              }
        
              void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        
              Info query() const { return val[rt]; }
            };
        
            int main() {
              std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
              int n;
              std::cin >> n;
              // Scanning and discretizing.
              std::vector<std::array<int, 4>> ops;
              ops.reserve(n << 1);
              std::vector<int> locs;
              locs.reserve(n << 1);
              for (int i = 0; i < n; ++i) {
                int x1, y1, x2, y2;
                std::cin >> x1 >> y1 >> x2 >> y2;
                ops.push_back({x1, y1, y2, 1});
                ops.push_back({x2, y1, y2, -1});
                locs.push_back(y1);
                locs.push_back(y2);
              }
              std::sort(ops.begin(), ops.end());
              std::sort(locs.begin(), locs.end());
              locs.erase(std::unique(locs.begin(), locs.end()), locs.end());
              int m = locs.size();
              std::unordered_map<int, int> ids;
              for (int i = 0; i < m; ++i) ids[locs[i]] = i;
              // Segment tree operations.
              long long all = locs.back() - locs[0];
              SegmentTree seg(m, locs);
              long long res = 0;
              for (int l = 0, r; l < (n << 1); l = r) {
                for (r = l; r < (n << 1) && ops[r][0] == ops[l][0]; ++r) {
                  seg.modify(ids[ops[r][1]] + 1, ids[ops[r][2]], Transform(ops[r][3]));
                }
                if (r < (n << 1)) res += (ops[r][0] - ops[l][0]) * (all - seg.query().len);
              }
              std::cout << res << std::endl;
              return 0;
            }
            ```

???+ example "[Luogu P2894 [USACO08FEB] Hotel G](https://www.luogu.com.cn/problem/P2894)"
    There are $n$ rooms, all initially vacant. You need to perform the following operations:
    
    -   Find $x$ consecutive vacant rooms of length $x$. If they exist, check them in (occupy them).
    -   Check out rooms in the interval $[x, x+y-1]$.
    
    Each time the first operation is performed, output the minimum room number among the $x$ consecutive vacant rooms; if none exist, return $0$.
    
    ??? note "Solution"
        Consider constructing a segment tree to maintain the maximum length of consecutive vacant rooms in each interval. To combine this information, we also need to maintain the longest vacant prefix, the longest vacant suffix, and the interval length: the consecutive vacant rooms spanning the midpoint are precisely the longest vacant suffix of the left child interval concatenated with the longest vacant prefix of the right child interval. The lazy tag only needs to implement interval assignment, i.e., setting the entire segment to vacant or occupied; un modified states are recorded as a special value (such as $-1$). To find the minimum available room number, it suffices to query the minimum $r$ such that the maximum length of consecutive vacant rooms in $[1, r]$ is at least $x$, and the room number is $r-x+1$. To this end, this can be implemented using segment tree binary search.
        
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        
        // Interval info.
        // lt - longest prefix run.
        // rt - longest suffix run.
        // ma - longest run.
        // len - interval length.
        struct Info {
          int lt, rt, ma, len;
        
          Info(int _lt = 0, int _rt = 0, int _ma = 0, int _len = 0)
              : lt(_lt), rt(_rt), ma(_ma), len(_len) {}
        
          Info operator+(const Info& o) const {
            auto _lt = lt == len ? len + o.lt : lt;
            auto _rt = o.rt == o.len ? rt + o.len : o.rt;
            return Info(_lt, _rt, std::max({_lt, _rt, rt + o.lt, ma, o.ma}),
                        len + o.len);
          }
        
          Info& operator+=(const Info& o) { return *this = *this + o; }
        };
        
        // Assignment.
        struct Transform {
          int v;
        
          Transform(int _v = -1) : v(_v) {}
        
          explicit operator bool() const { return v != -1; }
        
          Transform operator+(const Transform& o) const { return o ? o : *this; }
        
          Transform& operator+=(const Transform& o) { return *this = *this + o; }
        
          Info operator()(const Info& x) const {
            return v == 1 ? Info(0, 0, 0, x.len)
                          : (v == 0 ? Info(x.len, x.len, x.len, x.len) : x);
          }
        };
        
        // Segment tree.
        class SegmentTree {
          int rt, id, L, R;
          std::vector<int> lc, rc;
          std::vector<Info> val;
          std::vector<Transform> lz;
        
          void push_up(int cr) { val[cr] = val[lc[cr]] + val[rc[cr]]; }
        
          void lazy_update(int cr, const Transform& f) {
            val[cr] = f(val[cr]);
            lz[cr] += f;
          }
        
          void push_down(int cr) {
            if (!lz[cr]) return;
            lazy_update(lc[cr], lz[cr]);
            lazy_update(rc[cr], lz[cr]);
            lz[cr] = Transform();
          }
        
          void build(int cr, int ll, int rr) {
            if (ll == rr) return (void)(val[cr] = Info(1, 1, 1, 1));
            int mm = ll + ((rr - ll) >> 1);
            build(lc[cr] = ++id, ll, mm);
            build(rc[cr] = ++id, mm + 1, rr);
            push_up(cr);
          }
        
          void modify(int cr, int ll, int rr, int tl, int tr, const Transform& f) {
            if (tl <= ll && rr <= tr) return lazy_update(cr, f);
            push_down(cr);
            int mm = ll + ((rr - ll) >> 1);
            if (tl <= mm) modify(lc[cr], ll, mm, tl, tr, f);
            if (mm < tr) modify(rc[cr], mm + 1, rr, tl, tr, f);
            push_up(cr);
          }
        
          template <typename G>
          int lower_bound(int cr, int ll, int rr, const G& g, const Info& acc) {
            if (ll == rr) return ll;
            push_down(cr);
            int mm = ll + ((rr - ll) >> 1);
            return g(acc + val[lc[cr]])
                       ? lower_bound(lc[cr], ll, mm, g, acc)
                       : lower_bound(rc[cr], mm + 1, rr, g, acc + val[lc[cr]]);
          }
        
         public:
          SegmentTree(int n) : rt(0), id(0), L(1), R(n) {
            lc.resize(n << 1), rc.resize(n << 1), val.resize(n << 1), lz.resize(n << 1);
            build(rt = ++id, L, R);
          }
        
          // Apply f to [l,r].
          void modify(int l, int r, const Transform& f) { modify(rt, L, R, l, r, f); }
        
          // Find the lowest r such that g(info([1,r])) is true.
          template <typename G>
          int lower_bound(const G& g) {
            return g(val[rt]) ? lower_bound(rt, L, R, g, Info()) : R + 1;
          }
        };
        
        int main() {
          int n, m;
          std::cin >> n >> m;
          SegmentTree seg(n);
          for (; m; --m) {
            int op;
            std::cin >> op;
            if (op == 1) {
              int x;
              std::cin >> x;
              auto y =
                  seg.lower_bound([&](const Info& v) -> bool { return v.ma >= x; });
              if (y <= n) {
                std::cout << (y - x + 1) << '\n';
                seg.modify(y - x + 1, y, Transform(1));
              } else {
                std::cout << 0 << '\n';
              }
            } else if (op == 2) {
              int x, y;
              std::cin >> x >> y;
              seg.modify(x, x + y - 1, Transform(0));
            }
          }
          return 0;
        }
        ```

???+ example "[Luogu P1168 Median](https://www.luogu.com.cn/problem/P1168)"
    Given a sequence of length $n$. For each odd $i\le n$, output the median of the first $i$ numbers.
    
    ??? note "Solution"
        The median depends only on the relative sizes of the elements, not on their positions in the sequence, so it can be maintained using a value segment tree. Insert the elements one by one, and query the $(i+1)/2$-th smallest element after every odd number of insertions. We only need to implement two operations: insertion and querying the $k$-th smallest element.
        
        ```cpp
        #include <iostream>
        #include <vector>
        
        class SegmentTree {
          int rt, id, L, R;
          std::vector<int> lc, rc;
          std::vector<int> cnt;
        
          void insert(int& cr, int ll, int rr, int v) {
            if (!cr) cr = ++id;
            ++cnt[cr];
            if (ll == rr) return;
            int mm = ll + ((rr - ll) >> 1);
            if (v <= mm)
              insert(lc[cr], ll, mm, v);
            else
              insert(rc[cr], mm + 1, rr, v);
          }
        
          int find_kth(int cr, int ll, int rr, int k) {
            if (ll == rr) return ll;
            int mm = ll + ((rr - ll) >> 1);
            if (k <= cnt[lc[cr]])
              return find_kth(lc[cr], ll, mm, k);
            else
              return find_kth(rc[cr], mm + 1, rr, k - cnt[lc[cr]]);
          }
        
         public:
          SegmentTree(int l, int r, int n)
              : rt(0), id(0), L(l), R(r), lc(n), rc(n), cnt(n) {}
        
          void insert(int v) { insert(rt, L, R, v); }
        
          int find_kth(int k) { return find_kth(rt, L, R, k); }
        };
        
        int main() {
          int n;
          std::cin >> n;
          SegmentTree seg(0, 1e9, 5e6);
          for (int i = 0; i < n; ++i) {
            int v;
            std::cin >> v;
            seg.insert(v);
            if (~i & 1) std::cout << seg.find_kth((i >> 1) + 1) << '\n';
          }
          return 0;
        }
        ```

## Practice Problems

Basic Implementation and Range Information Design:

-   [Luogu P2574 XOR Art](https://www.luogu.com.cn/problem/P2574)
-   [Luogu P4588 [TJOI2018] Math Calculation](https://www.luogu.com.cn/problem/P4588)
-   [Luogu P1253 Fusu's Problem](https://www.luogu.com.cn/problem/P1253)
-   [Luogu P1471 Variance](https://www.luogu.com.cn/problem/P1471)
-   [Luogu P4513 Xiaobai's Amusement Park](https://www.luogu.com.cn/problem/P4513)
-   [Luogu P2572 [SCOI2010] Sequence Operations](https://www.luogu.com.cn/problem/P2572)

Dynamic Node Creation (Sparse Segment Tree):

-   [Codeforces 915 E. Physical Education Lessons](https://codeforces.com/problemset/problem/915/E)
-   [Library Checker - Range Affine Range Sum (Large Array)](https://judge.yosupo.jp/problem/range_affine_range_sum_large_array)
-   [Codeforces 817 F. MEX Queries](https://codeforces.com/problemset/problem/817/F)

Permanent Lazy Tags:

-   [Luogu P1502 Stars in the Window](https://www.luogu.com.cn/problem/P1502)
-   [2018 Multi-University Training Contest 5 G. Glad You Came](https://acm.hdu.edu.cn/showproblem.php?pid=6356)

Segment Tree Binary Search:

-   [AtCoder Library Practice Contest J - Segment Tree](https://atcoder.jp/contests/practice2/tasks/practice2_j)
-   [AtCoder Beginner Contest 292 Ex - Rating Estimator](https://atcoder.jp/contests/abc292/tasks/abc292_h)
-   [Luogu P4137 Rmq Problem/mex](https://www.luogu.com.cn/problem/P4137)
-   [Codeforces 773 E. Blog Post Rating](https://codeforces.com/problemset/problem/773/E)
-   [Codeforces 407 E. k-d-sequence](https://codeforces.com/problemset/problem/407/E)
-   [Codeforces 671 E. Organizing a Race](https://codeforces.com/problemset/problem/671/E)

Value Segment Tree:

-   [Luogu P1908 Inversions](https://www.luogu.com.cn/problem/P1908)
-   [Luogu P1801 Black Box](https://www.luogu.com.cn/problem/P1801)
-   [Luogu P1637 Triple Increasing Subsequences](https://www.luogu.com.cn/problem/P1637)
-   [Luogu P2286 [HNOI2004] Pet Adoption Center](https://www.luogu.com.cn/problem/P2286)

## Application: Segment Tree Optimized Graph Construction

When building a graph, we sometimes need to add directed edges from a single vertex to all vertices in a contiguous range, or from all vertices in a contiguous range to a single vertex. Adding edges individually is too slow when the number of vertices is large. We can utilize the range properties of a segment tree to optimize the graph construction.

Below is a segment tree.

![](./images/segt5.svg)

Each node represents a range. Suppose we want to add edges to the range $[2, 4]$.

![](./images/segt6.svg)

In some problems, we may encounter situations where a range of vertices connects to a single vertex. In this case, we simply reverse all directed edges in the first diagram above. The tree above is called the "in-tree" (or out-to-in tree), and the tree below is called the "out-tree" (or in-to-out tree).

![](./images/segt7.svg)

???+ note "[Legacy](https://codeforces.com/problemset/problem/786/B)"
    Problem Description: There are $n$ vertices and $q$ operations. Each operation is one of the following three types:
    
    -   Type 1: Add a directed edge $u \rightarrow v$ with weight $w$.
    -   Type 2: Add directed edges $u \rightarrow i$ with weight $w$ for all $i \in [l, r]$.
    -   Type 3: Add directed edges $i \rightarrow u$ with weight $w$ for all $i \in [l, r]$.
    
    Find the shortest paths from vertex $s$ to all other vertices.
    
    $1 \le n, q \le 10^5, 1 \le w \le 10^9$.
    
    ??? note "Reference Code"
        ```cpp
        #include <bitset>
        #include <iostream>
        #include <queue>
        #include <vector>
        using namespace std;
        using ll = long long;

        constexpr int N = 1e5 + 5;

        using pil = pair<int, ll>;
        using pli = pair<ll, int>;

        int n, q, s, tot, rt1, rt2;
        int pos[N];
        ll dis[N << 3];
        vector<pil> e[N << 3];
        bitset<(N << 3)> vis;

        struct seg {
          int l, r, lson, rson;
        } t[N << 3];

        int ls(int u) {  // Left child
          return t[u].lson;
        }

        int rs(int u) {  // Right child
          return t[u].rson;
        }

        void build(int &u, int l, int r) {  // Dynamically create node to build in-tree
          u = ++tot;
          t[u] = seg{l, r};
          if (l == r) {
            pos[l] = u;
            return;
          }
          int mid = (l + r) >> 1;
          build(t[u].lson, l, mid);
          build(t[u].rson, mid + 1, r);
          e[u].emplace_back(ls(u), 0);
          e[u].emplace_back(rs(u), 0);
        }

        void build2(int &u, int l, int r) {  // Dynamically create node to build out-tree
          if (l == r) {
            u = pos[l];
            return;
          }
          u = ++tot;
          t[u] = seg{l, r};
          int mid = (l + r) >> 1;
          build2(t[u].lson, l, mid);
          build2(t[u].rson, mid + 1, r);
          e[ls(u)].emplace_back(u, 0);
          e[rs(u)].emplace_back(u, 0);
        }

        void add1(int u, int lr, int rr, int v, ll w) {  // Connect edges from point to interval
          if (lr <= t[u].l && t[u].r <= rr) {
            e[v].emplace_back(u, w);
            return;
          }
          int mid = (t[u].l + t[u].r) >> 1;
          if (lr <= mid) {
            add1(ls(u), lr, rr, v, w);
          }
          if (rr > mid) {
            add1(rs(u), lr, rr, v, w);
          }
        }

        void add2(int u, int lr, int rr, int v, ll w) {  // Connect edges from interval to point
          if (lr <= t[u].l && t[u].r <= rr) {
            e[u].emplace_back(v, w);
            return;
          }
          int mid = (t[u].l + t[u].r) >> 1;
          if (lr <= mid) {
            add2(ls(u), lr, rr, v, w);
          }
          if (rr > mid) {
            add2(rs(u), lr, rr, v, w);
          }
        }

        void dij(int S) {
          priority_queue<pli, vector<pli>, greater<pli>> q;
          int tot = (n << 2);
          for (int i = 1; i <= tot; ++i) {
            dis[i] = 1e18;
          }
          dis[S] = 0;
          q.emplace(dis[S], S);
          while (!q.empty()) {
            pli fr = q.top();
            q.pop();
            int u = fr.second;
            if (vis[u]) continue;
            for (pil it : e[u]) {
              int v = it.first;
              ll w = it.second;
              if (dis[v] > dis[u] + w) {
                dis[v] = dis[u] + w;
                q.emplace(dis[v], v);
              }
            }
          }
        }

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> q >> s;
          build(rt1, 1, n);
          build2(rt2, 1, n);
          for (int i = 1, op, u; i <= q; ++i) {
            cin >> op >> u;
            if (op == 1) {
              int v;
              ll w;
              cin >> v >> w;
              e[pos[u]].emplace_back(pos[v], w);
            } else if (op == 2) {
              int l, r;
              ll w;
              cin >> l >> r >> w;
              add1(rt1, l, r, pos[u], w);
            } else {
              int l, r;
              ll w;
              cin >> l >> r >> w;
              add2(rt2, l, r, pos[u], w);
            }
          }
          dij(pos[s]);
          for (int i = 1; i <= n; ++i) {
            if (dis[pos[i]] == 1e18) {
              cout << "-1 ";
            } else {
              cout << dis[pos[i]] << ' ';
            }
          }
          return 0;
        }
        ```

## References and Notes

-   [The Power of Statistics - Kunwei Zhang](https://github.com/hzwer/shareOI/blob/master/%E6%95%B0%E6%8D%AE%E7%BB%93%E6%9E%84/%E7%BB%9F%E8%AE%A1%E7%9A%84%E5%8A%9B%E9%87%8F%E2%80%94%E2%80%94%E7%BA%BF%E6%AE%B5%E6%A0%91%E5%85%A8%E6%8E%A5%E8%A7%A6_%E5%BC%A0%E6%98%86%E7%8E%AE.pptx)
-   [Generalizing Segment Trees by Eklavya](https://sharmaeklavya2.github.io/blog/generalizing-segment-trees.html)
-   [Advanced Segment Tree Part 1 by Alex_Wei - Luogu](https://www.luogu.com.cn/article/r1mp3hga)

[^monoid]: Strictly speaking, the information maintained by a segment tree only needs to form a semigroup; the existence of an identity element is not strictly required. The recursive implementation uses an identity element typically because range queries use it as the initial value for accumulated information; this can be avoided by classifying cases based on intersection types. However, redundant leaf nodes in non-recursive implementations and empty nodes in dynamic node creation both necessitate an identity element. To take a step back, even if it is genuinely needed, we can always add an element $e$ to the semigroup $S$, defining its operation with any element to be the element itself, thereby obtaining a monoid $S\cup\{e\}$. For the sake of presentation, this article always assumes that the maintained information forms a monoid.
[^endo]: Similar to the discussion on range information, in many implementations the identity element is not passed as an input to modification operations. In such cases, this property is not required; the modification operations only need to be endomorphisms on the semigroup. However, in the non-recursive implementation of permanent lazy tags discussed later, the initial value of accumulated information is precisely the identity element, and tags along the path are applied layer by layer, making this property indispensable. For convenience, this article always assumes that modification operations are endomorphisms on a monoid.
[^child-id]: In fact, when numbered using a preorder traversal as shown in the figure, the right child's index can be calculated from the current node's index and the size of the left subtree, where the left subtree size can be determined from the range length. Since recursive traversals of segment tree nodes typically maintain the left and right endpoints of the range, the right child's index can also be calculated directly.
[^heap-size]: Consider the ratio between the space occupied by the binary tree, $2^{\lceil\log_2 N\rceil+1}$, and the size of the segment tree, $N$. The former depends solely on the height of the binary tree. When the height of the segment tree is $k$, the minimum size of the segment tree is $N = 2^{k-1}+1$. Correspondingly, their ratio is $(4N-4)/N = 4 - 4/N$, with a supremum of $4$. This is why storing a segment tree of size $N$ requires allocating an array of size $4N$ for the corresponding full binary tree.
[^assign]: The range assignment operation itself is not commutative. If we also record the timestamp $t$ of the assignment operation, and define the composition of tags $(v_1, t_1)$ and $(v_2, t_2)$ to take the one with the larger timestamp, we obtain commutative tags. Using this method, we can implement a segment tree with permanent lazy tags supporting range assignment and point queries: during a query, we take the tag with the largest timestamp along the path and apply it to the leaf node. However, it cannot support range queries because $(v, f)$ is not an endomorphism on the information space: we cannot deduce from the information of a range which positions within it have been overwritten by later assignments.
