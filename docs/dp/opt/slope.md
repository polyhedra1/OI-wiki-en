author: Marcythm, hsfzLZH1, abc1763613206, greyqz, Ir1d, billchenchina, Chrogeek, Enter-tainer, StudyingFather, MrFoodinChina, luoguyuntianming, sshwy, wood3

## Example Problem Introduction

???+ note "[HNOI2008] Toy Packing](https://loj.ac/problem/10188)"
    There are $n$ toys arranged in a row, with the $i$-th toy having a value of $c_i$. We need to partition these $n$ toys into several contiguous segments. For a segment $[l, r]$, its cost is defined as $(r - l + \sum_{i=l}^r c_i - L)^2$, where $L$ is a constant. Find the minimum total cost of the partition.
    
    $1 \le n \le 5 \times 10^4, 1 \le L, c_i \le 10^7$.

### Naive DP Approach

Let $f_i$ denote the minimum cost of partitioning the first $i$ items into several segments.

State transition equation: $f_i = \min_{j < i} \{ f_j + (i - (j + 1) + pre_i - pre_j - L)^2 \} = \min_{j < i} \{ f_j + (pre_i - pre_j + i - j - 1 - L)^2 \}$.

Here $pre_i$ denotes the prefix sum of the first $i$ numbers, i.e., $\sum_{j=1}^i c_j$.

The time complexity of this approach is $O(n^2)$, which is too slow to solve this problem.

### Optimization

Consider simplifying the state transition equation above: let $s_i = pre_i + i, L' = L + 1$, then $f_i = \min_{j < i} \{ f_j + (s_i - s_j - L')^2 \}$.

Moving terms independent of $j$ outside the minimization, we get

$$
f_i - (s_i-L')^2=\min_{j<i}\{f_j+s_j^2 + 2s_j(L'-s_i) \} 
$$

Consider the slope-intercept form of a linear equation $y = kx + b$, which can be rearranged as $b = y - kx$. We represent the information depending only on $j$ as $y$, the information depending on both $i$ and $j$ as $kx$, and the information to be minimized (depending on $i$) as $b$, which is the intercept. Specifically, let

$$
\begin{aligned}
x_j&=s_j\\
y_j&=f_j+s_j^2\\
k_i&=-2(L'-s_i)\\
b_i&=f_i-(s_i-L')^2\\
\end{aligned}
$$

Then the transition equation can be written as $b_i = \min_{j < i} \{ y_j - k_i x_j \}$. Viewing $(x_j, y_j)$ as points on a 2D plane, $k_i$ represents the slope of a line, and $b_i$ represents the intercept of a line passing through $(x_j, y_j)$ with slope $k_i$. The problem is transformed into: choose a suitable $j$ ($1 \le j < i$) to minimize the intercept of the line.

![slope\_optimization](../images/optimization.svg)

As shown in the figure, we translate this line of slope $k_i$ upwards from below until it touches a point $(x_p, y_p)$, giving $b_i = y_p - k_i x_p$, at which point $b_i$ achieves its minimum. After computing $f_i$, we add the point $(x_i, y_i)$ to the point set to serve as a new DP decision. So, how should we maintain this set of points?

It is easy to see that the points capable of minimizing $b_i$ must lie on the lower convex hull. Therefore, when searching for $p$, we do not need to enumerate all $i-1$ points; we only need to consider the points on the convex hull. In this problem, $k_i$ increases monotonically as $i$ increases, so we can use a monotonic queue to maintain the convex hull.

Specifically, let $K(a, b)$ denote the slope of the line passing through $(x_a, y_a)$ and $(x_b, y_b)$. Consider the queue $q_l, q_{l+1}, \ldots, q_r$, which maintains the points on the lower convex hull. That is, for $l < i < r$, the inequality $K(q_{i-1}, q_i) < K(q_i, q_{i+1})$ always holds.

We maintain a pointer $e$ to compute the minimum value of $b_i$. We need to find an $e$ such that $K(q_{e-1}, q_e) \le k_i < K(q_e, q_{e+1})$ (in particular, special handling is needed when $e = l$ or $e = r$). Then $p = q_e$, meaning $q_e$ is the optimal decision point for $i$. Since $k_i$ is monotonically increasing, the number of movements of $e$ is $O(1)$ amortized.

When inserting a point $(x_i, y_i)$, we must check whether $K(q_{r-1}, q_r) < K(q_r, i)$. If the inequality does not hold, we pop $q_r$ from the queue until the inequality is satisfied. Then we push $i$ to the tail of the queue $q$.

Thus, we optimize the DP time complexity to $O(n)$.

To summarize the algorithm for the slope optimization template problem:

1. Push the initial state into the queue.
2. Each time, use a line $f(i)$ related to $i$ to "cut" the maintained convex hull, find the optimal decision, and update $dp_i$.
3. Insert the state $dp_i$. If a state (i.e., a point on the convex hull) is no longer on the convex hull after $dp_i$ is added, it must be removed before $dp_i$ is inserted.

Next, we introduce advanced applications of slope optimization, combining slope optimization with binary search, divide and conquer, or data structures to handle DP equations with less favorable properties (lacking certain monotonicity).

## Binary Search / CDQ / Balanced BST Optimized DP

When searching for the optimal decision at point $i$, we use a line $f(i)$ related to $i$ to cut the convex hull we maintain. The point it touches is the optimal decision.

In the example problem above, the slope of the line varies monotonically with $i$. However, in some problems, the slope is not monotonic. In such cases, we need to maintain every node on the convex hull and use the current line to cut the convex hull each time. This process can be solved using binary search because the slopes between adjacent points on the convex hull are monotonic.

???+ note "[Toy Packing Revised](https://loj.ac/problem/10188)"
    There are $n$ toys arranged in a row, with the $i$-th toy having a value of $c_i$. We need to partition these $n$ toys into several contiguous segments. For a segment $[l, r]$, its cost is defined as $(r - l + \sum_{i=l}^r c_i - L)^2$, where $L$ is a constant. Find the minimum total cost of the partition.
    
    $1 \le n \le 5 \times 10^4, 1 \le L \le 10^7, -10^7 \le c_i \le 10^7$.

The only difference between this problem and the "Toy Packing" problem is that the values of the toys can be negative. Following the previous line of reasoning, let $f_i$ denote the minimum cost of partitioning the first $i$ items into several segments.

State transition equation: $f_i = \min_{j < i} \{ f_j + (pre_i - pre_j + i - j - 1 - L)^2 \}$.

Where $pre_i = \sum_{j=1}^i c_j$.

Applying the same transformation to the equation:

$$
f_i - (s_i-L')^2=\min_{j<i}\{f_j+s_j^2 + 2s_j(L'-s_i) \} 
$$

However, two conditions no longer hold:

1. The slope of the line is no longer monotonic;
2. The abscissas (x-coordinates) of the decision points added each time are no longer monotonic.

We still consider the maintenance of the convex hull.

To find the optimal decision point (i.e., cutting the convex hull with a line), we replace the queue-front search with a binary search on the convex hull. We binary search for the convex hull edge whose slope is closest to the line's slope, thereby finding the optimal decision.

To insert a decision point (i.e., adding a point to the convex hull), we have two methods of maintenance.

The first method is to directly maintain the convex hull using a balanced binary search tree (BST). Then the binary search operation for finding decision points translates to a binary search on the BST, and inserting a decision point translates to inserting a node into the BST and deleting several points evicted from the convex hull. This method has a concise concept but tedious implementation.

Below we introduce an approach based on [CDQ Divide and Conquer](../../misc/cdq-divide.md).

Let $\text{CDQ}(l, r)$ represent computing $f_i$ for $i \in [l, r]$. Consider $\text{CDQ}(1, n)$:

- We first call $\text{CDQ}(1, mid)$ to compute $f_i$ for $i \in [1, mid]$. Then we build a convex hull for the decision points in the interval $[1, mid]$, and use this convex hull to update $f_i$ for $i \in [mid + 1, n]$. At this point, our set of decision points is fixed, unlike before where we computed DP values and added decision points simultaneously. Thus, we can first sort $f_i$ for $i \in [mid + 1, n]$ by the line slope $k_i$, and then use a monotonic queue to compute the DP values. Alternatively, we can use binary search on the static convex hull to compute the DP values.

- For each point in $[mid + 1, n]$, if its optimal decision position lies within the interval $[1, mid]$, it will be updated to its optimal answer during this step. Once this step is executed, we find that all points in $[1, mid]$ have served their full purpose, and their presence or absence in the convex hull no longer affects subsequent answer updates. Therefore, we can directly discard the decision points in this interval and use $\text{CDQ}(mid + 1, n)$ to solve the remaining problems in the right interval.

The time complexity is $O(n \log^2 n)$.

Comparing "Toy Packing" and "Toy Packing Revised", we can summarize the following two points:

- Binary search / CDQ / balanced BST and other techniques can optimize the computation of DP equations, reducing complexity to a certain extent, but they cannot change the equation itself.
- The properties of a DP equation depend on the characteristics of the data, but the DP equation itself depends on the mathematical model of the problem.

## Summary

Slope optimization DP requires flexible application; its core principle is transforming optimization problems into intercept extremum problems related to convex hulls on a 2D plane. When encountering equations with less favorable properties, data structures sometimes need to be used as auxiliary tools, which should be analyzed on a case-by-case basis.

## Practice Problems

-   [SDOI2016 Journey](https://loj.ac/problem/2035)
-   [ZJOI2007 Warehouse Construction](https://loj.ac/problem/10189)
-   [APIO2010 Special Task Force](https://loj.ac/problem/10190)
-   [JSOI2011 Lemonade](https://www.luogu.com.cn/problem/P5504)
-   [Codeforces 311B Cats Transport](http://codeforces.com/problemset/problem/311/B)
-   [NOI2007 Currency Exchange](https://loj.ac/problem/2353)
-   [NOI2019 Return Journey](https://loj.ac/problem/3156)
-   [NOI2016 King's Drinking Water](https://uoj.ac/problem/223)
-   [NOI2014 Ticket Buying](https://uoj.ac/problem/7)
