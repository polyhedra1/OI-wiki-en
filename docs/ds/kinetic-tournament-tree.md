author: Jerry3128

Prerequisite Knowledge: [Segment Tree](./seg.md)

## Problem Introduction

Given a sequence of single-variable linear functions $F=\{f_1,\dots,f_n\}$: $f_i: \mathbf{R} \rightarrow \mathbf{R}$, where $f_i(x)=k_ix+b_i$ and $k_i,b_i \in \mathbf{R}$. We need to support the following operations:

-   $\operatorname{QueryMax}(l,r)$: Given $l$ and $r$, return $\max_{i=l}^r{f_i(0)}$.
-   $\operatorname{TranslateLeft}(l,r,\delta)$: Given $l$, $r$, and $\delta$, for all $i\in[l,r]$, perform the operation $f_i(x) \leftarrow f_i(x+\delta)$, which is equivalent to performing $b_i\leftarrow b_i+k_i\delta$. Here, $\delta > 0$.

For convenience, we assume that all functions are distinct.

The essence of shifting a range of linear functions to the left is $b_i \leftarrow b_i+k_i\cdot \delta$, which means for the constant term $b_i$, we add the slope $k_i$ multiplied by the coordinate translation amount $\delta$. This operation is equivalent to "range addition weighted by positional coefficients" often encountered in many data structure problems: that is, for each index $i$ in the range $[l, r]$, we add a fixed value $\delta$ multiplied by the position-specific coefficient $k_i$ to its value. Therefore, in essence, translating a range of linear functions is what we call range addition weighted by positional coefficients.

To demonstrate the unique binary tree-like divide-and-conquer structure of KTT, we will start directly with range translation.

## Kinetic Data Structures

Kinetic Data Structures are referred to as KDS. KDS are used to maintain properties of a system of geometric objects undergoing continuous motion.

### Event Queue

We assume that each point has a known motion plan, which provides its complete or partial motion information. For example, the curve or line formed by the function $f_i(x)$ can well describe the motion trajectory of the moving point $i$. Motion plans may change at any time due to collisions or environmental interactions; we call the reason for changing a motion plan an event. The event queue provides events in chronological order.

A key aspect of KDS is the need to have easily maintainable events, meaning that the event types in the event queue correspond to possible combinatorial changes involving a constant and typically small number of objects. For example, in the maintenance of this problem, one type of event we use is "the relative order of function $f_i(0)$ and function $f_j(0)$ changes".

The event queue can be maintained implicitly.

### Certificates

These events should be equivalent to being guaranteed by the intersection of a series of low-order algebraic conditions, with each algebraic condition involving a finite number of objects. We call these conditions KDS certificates. For example, $[f_i(0) > f_j(0)]$.

## Kinetic Tournament Tree

### Overview

Kinetic Tournament Tree (abbreviated as KTT) belongs to Kinetic Data Structures and first appeared in the 1999 paper [Data Structures for Mobile Data](https://www.sciencedirect.com/science/article/pii/S0196677498909889) for maintaining continuously changing data. More generally, any structure that adopts the following kinetization strategy can be called a Kinetic Tournament:

-   Generate correctness certificates for key operations in static algorithms (such as comparisons), and associate each certificate with a global event queue recording the time point when the certificate may become invalid.
-   When a certificate becomes invalid, we can efficiently update the algorithm's output and maintain the set of certificates.

In the competitive programming community, it gained prominence in the 2020 National Training Team paper "[A Brief Discussion on the Dynamic Maintenance of Function Extrema](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/IOI2020%E4%B8%AD%E5%9B%BD%E5%9B%BD%E5%AE%B6%E5%80%99%E9%80%89%E9%98%9F%E8%AE%BA%E6%96%87%E9%9B%86%20%E9%9D%9E%E6%AD%A3%E5%BC%8F%E7%89%88.pdf)". Academic KTT and competitive programming KTT differ in application domains and implementations, so we will introduce the KTT optimized for competitive programming.

### Basic Structure

First, consider using a segment tree-like structure to maintain static maximum values. During tree construction, the weight of each non-leaf node takes the larger of the weights of its two children. After performing $O(n)$ comparisons, the weight of the root node is the global maximum. Now, the weights begin to change. As long as KTT can detect every change in the source of the maximum value of the nodes in the tree, we can maintain the global maximum.

To enable KTT to detect every change in the source of the maximum value in the tree, for a node $x$ in the tree and the functions $f_L$ and $f_R$ provided by its left and right children, we define the certificate as "the relative magnitude relationship between $f_L$ and $f_R$ remains unchanged". When a certificate becomes invalid, we need to find the node where the certificate becomes invalid along the path in the tree and update its information. To maintain the invalidation time of each certificate, we find that the moment a certificate becomes invalid is precisely the moment when the two functions have equal values. Thus, the problem reduces to finding the abscissa of the intersection point of two linear functions, which can be solved in $O(1)$ time.

By maintaining for each node in the tree the function that achieves the maximum at $0$, the current certificate invalidation time, and the earliest certificate invalidation time within the entire subtree, we can find the corresponding node when a certificate becomes invalid and update its information. The above records information about the functions themselves. Next, consider the range translation operation: since translation amounts can be accumulated, they can be maintained using lazy tags.

We define the lazy tag $\Delta_v$ to mean that functions on all other nodes in the subtree of $v$ should be shifted to the left by $\Delta_v$ units. At this point, for a node $v$ in the tree, a new operation shifts all functions within its subtree to the left by $\delta$, i.e., $f(x)\leftarrow f(x+\delta)$. We need to update the lazy tag: $\Delta_v\leftarrow \Delta_v + \delta$, which accumulates the offsets of all other nodes in the subtree. Shifting to the left also implies a change in the function value at point $0$. We can find that if the invalidation abscissa of a certificate is $t$, the invalidation abscissa after translation should be $t-\delta$; at this point, if $t-\delta$ crosses the $0$ point, it indicates that the certificate has become invalid, and we need to recursively descend to find the node where the certificate resides, update that node, and propagate the new information upward to the root. This process can be done along with the modification.

Thus, we obtain a simple implementation.

???+ example "Reference Implementation"
    ```cpp
    struct node {
      int l, r;
      int tag;   // the lazy propagation tag
      int k, b;  // the linear function
      int swc;   // the time of certificate violation
    };

    vector<node> v;

    int IntegerPart(double x) {
      if (x >= 0 && x <= inf) return int(ceil(x));
      return inf;
    }

    void push_up(int rt) {
      int mx = v[rt << 1].b > v[rt << 1 | 1].b ? rt << 1 : rt << 1 | 1, mi = mx ^ 1;
      v[rt].k = v[mx].k, v[rt].b = v[mx].b;
      v[rt].swc = v[mx].k < v[mi].k
                      ? IntegerPart(1.0 * (v[mx].b - v[mi].b) / (v[mi].k - v[mx].k))
                      : inf;
      v[rt].swc = min({v[rt].swc, v[mx].swc, v[mi].swc});
    }

    void push_tag(int rt, int val) {
      v[rt].tag += val, v[rt].swc -= val, v[rt].b += v[rt].k * val;
    }

    void push_down(int rt) {
      if (v[rt].tag)
        push_tag(rt << 1, v[rt].tag), push_tag(rt << 1 | 1, v[rt].tag),
            v[rt].tag = 0;
    }

    void checkswitch(int rt) {
      if (v[rt].l == v[rt].r) return;
      push_down(rt);
      if (v[rt].swc <= 0) checkswitch(rt << 1), checkswitch(rt << 1 | 1);
      push_up(rt);
    }

    void build(int rt, int l, int r) {
      v[rt].l = l, v[rt].r = r;
      if (l == r) {
        v[rt].k = k[l];
        v[rt].b = b[l];
        v[rt].swc = inf;
        return;
      }
      int mid = (l + r) >> 1;
      build(rt << 1, l, mid);
      build(rt << 1 | 1, mid + 1, r);
      push_up(rt);
    }

    void TranslateLeft(int rt, int l, int r, int val) {
      if (l <= v[rt].l && v[rt].r <= r) return push_tag(rt, val), checkswitch(rt);
      int mid = v[rt << 1].r;
      push_down(rt);
      if (l <= mid) TranslateLeft(rt << 1, l, r, val);
      if (mid < r) TranslateLeft(rt << 1 | 1, l, r, val);
      push_up(rt);
    }

    int QueryMax(int rt, int l, int r) {
      if (l <= v[rt].l && v[rt].r <= r) return v[rt].b;
      int mid = v[rt << 1].r, res = 0;
      push_down(rt);
      if (l <= mid) res = max(res, QueryMax(rt << 1, l, r));
      if (mid < r) res = max(res, QueryMax(rt << 1 | 1, l, r));
      return res;
    }
    ```

### Complexity Analysis

Proving the time complexity of KTT requires potential function analysis.

Let $d(x)$ be the depth of node $x$ in the segment tree, with the root node having a depth of $1$. Define the potential of node $x$ in the segment tree as:

$$
\alpha(x) = \begin{cases}
d(x) & \text{if the lower slope function has larger value}  \\
0    & \text{otherwise}\\
\end{cases}
$$

That is, for the two functions compared at $x$, if the function with the smaller slope has a larger value at the $0$ point, then the current node's potential is $d(x)$, otherwise $0$.

Define the potential of the entire KTT as the sum of the potentials of all nodes:

$$
\Phi = \sum_x \alpha(x)
$$

Consider the actual update cost $c=1$ for a certain node $x$ and its parent $p$, with the potentials before and after the update being $\Phi$ and $\Phi'$ respectively. We calculate the amortized update cost for updating node $x$. Since the current node $x$ is updated, its potential must drop from $d(x)$ to $0$ at that moment. Meanwhile, for $p$, its potential in the worst case might rise from $0$ to $d(p)$:

$$
\begin{aligned}
\hat{c} &= 1 + \Phi' - \Phi\\
    &= 1 + (\alpha'(p) + \alpha'(x)) - (\alpha(p) + \alpha(x))\\
    &= 1 + (\alpha'(p) - \alpha(p)) + (\alpha'(x) - \alpha(x))\\
    &\leq 1 + d(p) - d(x)\\
    &= 0
\end{aligned}
$$

Summing the actual costs, define the initial potential $\Phi_s$ and the final potential $\Phi_t$:

$$
\begin{aligned}
\sum c  &= \sum \hat{c} + \Phi_{s} - \Phi_{t}\\
    &\leq \Phi_{s} - \Phi_{t}\\
    &=O(n\log n)
\end{aligned}
$$

This part represents the number of times KTT updates all certificate invalidations when there are only global modifications.

Additionally, consider the impact of range translation on potential. For a certain range translation, the nodes we need to consider are those present in the subtree but not all of whose tree nodes are subjected to the range translation operation. These nodes are precisely the nodes passed through on the tree during modification, and their number does not exceed $O(\log n)$. In the worst case, each node's potential increases by $d(x)\le \log n$, so each operation increases the potential by $O(\log^2 n)$.

To maintain range translation, the certificate update operations will be executed $O(n\log n + m\log^2 n)$ times. Each time we update a certificate, we need to walk along the path from the tree to the node where the certificate becomes invalid, which takes $O(\log n)$. Therefore, the total time complexity is $O(n\log^2 n+ m\log^3 n)$.

The brilliance of this method is that it touches the lower bound of the problem's time complexity, $O(\lambda_{s}(n)\log^2 n)$. Here, $\lambda_{s}(n)$ denotes the longest $(n, s)$ Davenport-Schinzel sequence. Linear functions correspond to $s=1$, where $\lambda_1(n)=n$. This belongs to computational geometry, which will not be elaborated further here.

### Higher-Degree Cases

If we maintain polynomial functions instead of linear functions, or even more complex functions, how do we handle them? Two complex functions may intersect at multiple points. Given a sequence of continuous, fully defined single-variable functions $F=\{f_1,\dots,f_n\}$: $f_i: \mathbf{R} \rightarrow \mathbf{R}$, where the graphs of each pair of functions intersect at most $s$ points. Typically, the set of degree-$s$ polynomial functions satisfies this requirement.

For the same problem, we use potential function analysis.

Let $d(x)$ be the depth of node $x$ in the segment tree, with the root node at depth $1$. Define $I(x)$ as the number of intersection points after the $0$ point between the two functions compared at node $x$. Define the potential of node $x$ in the segment tree as:

$$
\alpha(x)=d(x)^{\log_2(s+1)}I(x)
$$

Define the potential of the entire KTT as the sum of potentials of all nodes:

$$
\Phi = \sum_x \alpha(x)
$$

Consider the actual update cost $c=1$ for a certain node $x$ and its parent $p$, with potentials before and after the update being $\Phi$ and $\Phi'$. We calculate the amortized update cost for updating node $x$. Since node $x$ is updated, its potential at that moment must drop from $d(x)^{\log_2(s+1)}I(x)$ to $d(x)^{\log_2(s+1)}(I(x)-1)$. Meanwhile, for $p$, its potential in the worst case might rise from $0$ to $sd(p)^{\log_2(s+1)}$:

$$
\begin{aligned}
        \hat{c} &= 1 + \Phi' - \Phi\\
                &= 1 + (\alpha'(x) - \alpha(x)) + (\alpha'(p) - \alpha(p))\\
                &\leq 1 - d(x)^{\log_2{(s+1)}} + s(d(x)-1)^{\log_2{(s+1)}}\\
                &\leq 0
    \end{aligned}
$$

From the third line to the fourth line, we used the restriction that $d(x)$ is a positive integer.

Summing the actual costs, define the initial potential $\Phi_s$ and the final potential $\Phi_t$:

$$
\begin{aligned}
    \sum c  &= \sum \hat{c} - \Phi_t + \Phi_s\\
            &\leq \Phi_s - \Phi_t\\
            &= O(ns (\log n)^{\log_2{(s+1)}})
\end{aligned}
$$

We obtain the upper bound of the complexity: $O(ns (\log n)^{1+\log_2{(s+1)}} + ms (\log n)^{2+\log_2{(s+1)}})$.[^ref1]

### Approximate Cases

Given a sequence of continuous, fully defined single-variable functions $F=\{f_1,\dots,f_n\}$, define $\mathfrak U_F(x)$, $\mathfrak L_F(x)$, and $\mathfrak E_F(x)$ as the upper envelope, lower envelope, and amplitude respectively.

$$
\begin{aligned}
    \mathfrak U_F(x) & = \max\{f_i(x) \mid f_i \in F\} \\
    \mathfrak L_F(x) & = \min\{f_i(x) \mid f_i \in F\} \\
    \mathfrak E_F(x) & = \mathfrak U_F(x) - \mathfrak L_F(x)
\end{aligned}
$$

We only require the program to return $\tilde{\mathfrak U}_F(x)$ satisfying:

$$
\mathfrak U_F(x) \geq \tilde{\mathfrak U}_F(x) \geq \mathfrak U_F(x) - \epsilon \mathfrak E_F(x)
$$

Then in complex cases, we can achieve $O((1/\epsilon^2)n\log^3 n)$, independent of the polynomial degree, and we allow functions to be shifted to the left or right simultaneously.

## References and Notes

[^ref1]: Note that this only gives an upper bound; the lower bound of the complexity should be $O(\lambda_{s}(n)\log n)$. The author suspects that the potential function construction here should refer to the general term formula of $\lambda_{s}(n)$ corresponding to Davenport-Schinzel sequences to obtain a tighter upper bound.

-   P. K. Agarwal, S. Har-Peled, and K. R. Varadarajan. Approximating extent measures of points. J. ACM, 51(4):606–635, July 2004.
-   J. Basch, L. J. Guibas, and J. Hershberger. Data structures for mobile data. Journal of Algorithms, 31(1):1–28, 1999.
-   G. Alexandron, H. Kaplan, and M. Sharir. Kinetic and dynamic data structures for convex hulls and upper envelopes. Computational Geometry, 36(2):144–158, 2007.
