author: Marcythm, zyf0726, hsfzLZH1, MingqiHuang, Ir1d, greyqz, billchenchina, Chrogeek, StudyingFather, NFLSCode, c-forrest

The Quadrangle Inequality optimization leverages the **decision monotonicity** in state transition equations, often referred to as **Decision Monotonicity DP Optimization**.

## Basic Knowledge

Consider the simplest case where we want to solve a series of optimization problems:

$$
f(i) = \min_{1 \leq j \leq i} w(j,i) \qquad \left(1 \leq i \leq n\right) \tag{1}
$$

Here, we assume the cost function $w(j, i)$ can be computed in $O(1)$ time.

???+ info "Convention"
    Dynamic programming state transition equations can often be written as a series of optimization problems. Taking equation (1) as an example, these problems contain a parameter $i$, and both the objective function and the feasible region depend on $i$. Each problem involves selecting a feasible solution $j$ to minimize the objective function for a given parameter $i$. For convenience, we refer to the optimization problem with parameter $i$ as "Problem $i$", the feasible solution $j$ as "Decision $j$", and the value of the objective function at the optimal solution as "State $f(i)$". Additionally, we denote the smallest optimal decision point for Problem $i$ as $\operatorname{opt}(i)$.

In the general case, the total time complexity for these problems is $O(n^2)$, because for each Problem $i$, we must consider all possible decisions $j$. However, when decision monotonicity holds, we can effectively shrink the decision space and optimize the total complexity.

-   **Decision Monotonicity**: For any $i_1 < i_2$, it must hold that $\operatorname{opt}(i_1) \leq \operatorname{opt}(i_2)$.

??? note "Note"
    The set of optimal decisions for Problem $i$ is not necessarily an interval. Decision monotonicity can actually be defined on the set of optimal decisions. For sets $A$ and $B$, we define $A \leq B$ if and only if for any $a \in A$ and $b \in B$, $\min\{a, b\} \in A$ and $\max\{a, b\} \in B$. This implies the monotonicity of the minimum (or maximum) optimal decision point, which is the definition used here. The conclusions regarding the minimum optimal decision point in this article also apply to the maximum optimal decision point. However, there are cases where the minimum optimal decision of a larger problem is strictly less than the maximum optimal decision of a smaller problem; that is, for some $i_1 < i_2$, it is possible that $\mathop{\mathrm{optmax}}(i_1) > \mathop{\mathrm{optmin}}(i_2)$. Therefore, when writing code, one should ensure that either the minimum or the maximum optimal decision point is consistently calculated.
    
    On the other hand, problems sharing the same minimum optimal decision form an interval. This interval, as a function of the minimum optimal decision, should be strictly increasing. That is, given $j_1 = \operatorname{opt}(i_1)$ and $j_2 = \operatorname{opt}(i_2)$, if $j_1 < j_2$, then $i_1 < i_2$ must hold. In other words, if the problem intervals where decision $j_1 < j_2$ can be the minimum optimal decision are $[l_{j_1}, r_{j_1}]$ and $[l_{j_2}, r_{j_2}]$ respectively, then $r_{j_1} < l_{j_2}$ must hold.

The most common method to determine decision monotonicity is through the **quadrangle inequality**. In different contexts, this property is also often called the Monge property (used to describe matrix $A_{j,i}$) or submodularity (used to describe a function $f([j, i])$ with an interval as the independent variable).

-   **Quadrangle Inequality**: If for any $a \leq b \leq c \leq d$, the following holds:

    $$
    w(a,c)+w(b,d) \leq w(a,d)+w(b,c),
    $$

    then the function $w$ is said to satisfy the quadrangle inequality (abbreviated as "cross is less than inclusion"). If the equality always holds, the function $w$ is said to satisfy the **quadrangle identity**.

Unless otherwise specified, we assume $a \leq b \leq c \leq d$ below. The quadrangle inequality provides a sufficient (but not necessary) condition for decision monotonicity.

???+ note "Theorem 1"
    If $w$ satisfies the quadrangle inequality, then Problem (1) satisfies decision monotonicity.
    
    ??? note "Proof"
        To prove this, we use proof by contradiction. Suppose for some $c < d$, we have $a = \operatorname{opt}(d) < \operatorname{opt}(c) = b$. At this point, $a < b \leq c < d$. According to the optimization condition, $w(a, d) \leq w(b, d)$ and $w(b, c) < w(a, c)$. Thus, $w(a, d) - w(b, d) \leq 0 < w(a, c) - w(b, c)$, which contradicts the quadrangle inequality.

The quadrangle inequality can be understood as the second-order mixed difference $\Delta_i\Delta_jw(j, i)$ of $w$ being non-positive within a reasonable domain.

Using decision monotonicity, many common algorithms can optimize the complexity to $O(n \log n)$. These algorithms vary in applicability, implementation difficulty, and efficiency, and one must choose the appropriate algorithm based on the actual scenario. This mainly depends on the properties of $w(j, i)$. Unless otherwise stated, this article assumes $w(j, i)$ allows **random access**, meaning $w(j, i)$ can be queried or computed in $O(1)$ time. However, $w(j, i)$ is not always that easy to compute. Therefore, in addition to the basic case, this article also discusses methods to optimize DP using decision monotonicity when $w(j, i)$ only has the following properties:

-   **Moving Access**: $w(j, i)$ can be transitioned from $w(j \pm 1, i)$ or $w(j, i \pm 1)$ in $O(1)$ time. (Similar to the case in [Mo's Algorithm](../../misc/mo-algo.md))
-   **Dynamic Calculation**: The calculation of $w(j, i)$ depends on $\{f(j') : j' < j\}$. This means $f$ and $w$ can only be calculated sequentially. The interval partitioning problem without a limit on the number of intervals, discussed below, falls into this category.

These two properties are not mutually exclusive; there may be cases where $w(j, i)$ requires dynamic calculation and only supports moving access.

### Divide and Conquer

To solve all states, we only need to solve for all optimal decision points. To solve $\operatorname{opt}(i)$ for all $1 \leq i \leq n$, we first calculate $\operatorname{opt}(n/2)$, then calculate $\operatorname{opt}(i)$ for $1 \leq i < n/2$ and $n/2 < i \leq n$ respectively. Note that at this point, the $\operatorname{opt}(i)$ for the first half must lie between $1$ and $\operatorname{opt}(n/2)$ (inclusive), and the $\operatorname{opt}(i)$ for the second half must lie between $\operatorname{opt}(n/2)$ and $n$ (inclusive). We handle the two sub-intervals similarly until the optimal decision for each problem is calculated. By recording the search boundaries during the divide and conquer process, the algorithm complexity is controlled at $O(n \log n)$. The recursion tree has $O(\log n)$ levels, and at each level, each decision point is calculated at most twice, so the total number of calculations is $O(n \log n)$.

???+ example "Reference Implementation"
    ```cpp
    val_t w(int j, int i);  // Cost function
    val_t f[N];             // Optimal value
    int opt[N];             // Minimum optimal decision

    // Recursively solve problem in [l, r]
    // Optimal decision point lies in [opt_l, opt_r]
    void calc(int l, int r, int opt_l, int opt_r) {
      int mid = (l + r) / 2;
      // Find optimal decision for mid
      for (int j = opt_l; j <= std::min(opt_r, mid); ++j) {
        if (w(j, mid) < f[mid]) {
          f[mid] = w(j, mid);
          opt[mid] = j;
        }
      }
      // Divide and conquer based on decision monotonicity
      if (l < mid) calc(l, mid - 1, opt_l, opt[mid]);
      if (r > mid) calc(mid + 1, r, opt[mid], opt_r);
    }

    // Solve problem for [1, n]
    void solve(int n) {
      // Clear array f before recursion
      std::fill(f + 1, f + n + 1, inf);
      // Initially, decision points for [1, n] are in [1, n]
      calc(1, n, 1, n);
    }
    ```

In addition to the basic case of random access, the divide and conquer algorithm can also be applied to cases where $w(j, i)$ only supports moving access. One simply needs to maintain a cursor $(j, i)$ and the corresponding function value $w(j, i)$ during the calculation, moving the cursor brute-force to the current position and updating the function value when a new value is needed. The time complexity remains $O(n \log n)$. For a more detailed discussion on this, please refer to the [Simplified LARSCH Algorithm](#simplified-larsch-algorithm) section below. However, the divide and conquer algorithm cannot solve cases where $w(j, i)$ requires dynamic calculation, because it has no way to calculate the minimum optimal decision $\operatorname{opt}(n/2)$ at the midpoint of the interval before the problems in the left half-interval are solved.

### Binary Search Queue

Note that for each decision point $j$, the problems $i$ for which it is the minimum optimal decision point must form an interval. We can use a monotonic queue to record the interval of problems that each decision point can solve so far; thus, the optimal solution for a problem can naturally be calculated via the decision points recorded in the queue.

Specifically, the algorithm needs to traverse decision points sequentially. When traversing decision point $k$, the queue needs to record a **triple** for each feasible decision point $j$ encountered so far, consisting of $j$ and the left and right endpoints $l_j$ and $r_j$ of the problem interval it can solve. For problems in the given interval $[l_j, r_j]$, $j$ should be the minimum optimal decision among all decision points considered so far (i.e., decision points in $[1, k]$). At any moment, the decisions stored in the queue are not necessarily contiguous, but the unsolved problems $[k, n]$ should be a disjoint union of the problem intervals stored in the queue.

To explain why the problems $i$ for which decision point $j$ is the minimum optimal decision always form a continuous interval during the queue update process, we need to strengthen the previous conclusion:

???+ note "Corollary 1"
    Let $\operatorname{opt}_k(i)$ be the minimum optimal decision for Problem $i$ when considering only decisions in $[1, k]$. If $w$ satisfies the quadrangle inequality, then for any $i_1 < i_2$, $\operatorname{opt}_k(i_1) \leq \operatorname{opt}_k(i_2)$ must hold.
    
    ??? note "Proof"
        Let $M$ be a sufficiently large positive real number. The function $w'(j, i) = w(j, i) + M[j > k]$ still satisfies the quadrangle inequality, where $[\cdot]$ is the Iverson bracket. Consider an auxiliary DP with $w'$ as the cost function. In the auxiliary DP, for any Problem $i$, a decision $j > k$ cannot be the minimum optimal one, i.e., $\operatorname{opt}'(i) = \operatorname{opt}'_k(i) = \operatorname{opt}_k(i)$. Applying Theorem 1 to the auxiliary DP yields this corollary.

The algorithm process is as follows: [^cmp-min-opt]

-   Initially, the queue is empty. Similar to a monotonic queue, each time we consider the next decision $j$, we need to perform dequeue and enqueue operations.
-   **Dequeue**: First, remove the previous problem $j-1$ from the queue. If the right endpoint of the problem interval that the decision at the front of the queue can solve is exactly $j-1$, pop the front; otherwise, update the left endpoint of the problem interval that the front decision can solve to $j$.
-   **Enqueue**: To enqueue decision $j$, first compare it with the decision $j'$ at the back of the queue.
    -   If decision $j$ is strictly better than the existing decision $j'$ for problem $l_{j'}$, i.e., $w(j, l_{j'}) < w(j', l_{j'})$, pop the decision $j'$ from the back. Repeat this until the queue is empty or the decision $j'$ at the back is better than or equal to $j$ for problem $l_{j'}$.
    -   If the queue is empty, enqueue $(j, j, n)$, meaning decision $j$ is the optimal solution for all unsolved problems.
    -   If the back decision $j'$ is no worse than the incoming decision $j$ for problem $r_{j'}$, then if $r_{j'} < n$, enqueue $(j, r_{j'} + 1, n)$, indicating $j$ is the minimum optimal decision for problems $[r_{j'} + 1, n]$; otherwise, there is no need to enqueue $j$ because it is not better than existing decisions.
    -   The final case is when the back decision $j'$ is strictly better than the incoming decision $j$ for problem $l_{j'}$, but strictly worse for problem $r_{j'}$. This implies there exists a problem $i \in (l_{j'}, r_{j'}]$ such that the minimum optimal decision for problems $[l_{j'}, i-1]$ is $j'$ and for problems $[i, r_{j'}]$ is $j$. Therefore, we need to use **binary search** to find the smallest $i \in [l_{j'}, r_{j'}]$ such that $w(j, i) < w(j', i)$, then modify the right endpoint $r_{j'}$ of the back interval to $i-1$, and enqueue $(j, i, n)$.
-   After processing decision $j$, all decisions up to $j$ have been processed. At this point, the front decision is the minimum optimal decision for Problem $j$, and the corresponding optimal solution can be recorded.

???+ example "Reference Implementation"
    ```cpp
    val_t w(int j, int i);  // Cost function
    val_t f[N];             // Optimal value
    int opt[N];             // Minimum optimal decision
    int lt[N], rt[N];       // Range [l_j, r_j] covered by decision j

    // Solve problem for [1, n]
    void solve(int n) {
      std::deque<int> dq;  // Monotonic queue for feasible decisions

      // Process problems and decisions from index 1
      for (int j = 1; j <= n; ++j) {
        // Dequeue
        if (!dq.empty() && rt[dq.front()] < j) dq.pop_front();
        if (!dq.empty()) lt[dq.front()] = j;
        // Enqueue
        while (!dq.empty() && w(j, lt[dq.back()]) < w(dq.back(), lt[dq.back()])) {
          dq.pop_back();
        }
        if (dq.empty()) {
          lt[j] = j;
          rt[j] = n;
          dq.emplace_back(j);
        } else if (w(j, rt[dq.back()]) >= w(dq.back(), rt[dq.back()])) {
          if (rt[dq.back()] < n) {
            lt[j] = rt[dq.back()] + 1;
            rt[j] = n;
            dq.emplace_back(j);
          }
        } else {
          int ll = lt[dq.back()], rr = rt[dq.back()], i = rr;
          // Binary search
          while (ll <= rr) {
            int mm = (ll + rr) / 2;
            if (w(j, mm) < w(dq.back(), mm)) {
              i = mm;
              rr = mm - 1;
            } else {
              ll = mm + 1;
            }
          }
          rt[dq.back()] = i - 1;
          lt[j] = i;
          rt[j] = n;
          dq.emplace_back(j);
        }
        // Calculate
        f[j] = w(dq.front(), j);
        opt[j] = dq.front();
      }
    }
    ```

Similar to a monotonic queue, each decision point is enqueued at most once and dequeued at most once. Dequeue is $O(1)$, and enqueue is $O(\log n)$ (due to potential binary search), so the total time complexity is $O(n \log n)$.

Since the binary search queue algorithm considers all problems and decision points sequentially, it can be applied to cases where $w(j, i)$ requires dynamic calculation. This is its advantage over the divide and conquer algorithm. However, because the binary search step in the algorithm relies on random access to $w(j, i)$, it cannot be applied to cases where $w(j, i)$ only supports moving access.

???+ example "Example Problem 1: [\"POI2011\" Lightning Conductor](https://loj.ac/problem/2157)"
    Given a sequence $a_1, a_2, \dots, a_n$ of length $n$, for each $1 \leq i \leq n$, find the smallest non-negative integer $f_i$ satisfying
    
    $$
    \forall j\in\left[1,n\right]:a_j \leq a_i + f_i - \sqrt{|i-j|}.
    $$

??? note "Approach"
    Clearly, after rearranging the inequality, we can obtain the integer to be solved as $f_i = \max_{j}\{a_j + \sqrt{|i-j|} - a_i\}$. Let's consider the case $j \leq i$ (the other case is similar), where we obtain the state transition equation:
    
    $$
    f_i = -\min_{j\le i}\{-a_j-\sqrt{i-j}+a_i\}.
    $$
    
    Based on the convexity of $-\sqrt{x}$, it is easy to show (as will be described in detail later) that the function $w(j, i) = -a_j - \sqrt{i-j} + a_i$ satisfies the quadrangle inequality. Therefore, applying the algorithm above allows us to solve this problem in $O(n \log n)$ time.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <deque>
    #include <iostream>
    #define all \
      for (auto i : {&q, &l, &r}) (*i)
    using namespace std;
    int n, a[500009], ans[500009];
    deque<int> q, l, r;

    double f(int i, int j) { return a[i] + sqrtl(j - i); }

    void work() {
      all.clear();
      for (int i = 0; i < n; ++i) {
        if (q.size() && r.front() < i) all.pop_front();  // Pop from front
        if (q.size()) l.front() = i;
        for (; q.size() && f(q.back(), l.back()) <= f(i, l.back());)  // Pop from back
          all.pop_back();
        if (q.empty())  // Push to queue
          q.emplace_back(i), l.emplace_back(i), r.emplace_back(n);
        else if (f(q.back(), n) < f(i, n)) {
          int ll = l.back(), rr = n, mid;
          for (; ll <= rr;) {
            mid = (ll + rr) >> 1;
            if (f(q.back(), mid) < f(i, mid))
              rr = mid - 1;
            else
              ll = mid + 1;
          }
          r.back() = rr;
          q.emplace_back(i), l.emplace_back(ll), r.emplace_back(n);
        }
        ans[i] = max(ans[i], (int)(ceil(f(q.front(), i))) - a[i]);
      }
    }

    int main() {
      cin >> n;
      for (int i = 0; i < n; cin >> a[i++]);
      work();
      reverse(a, a + n);
      reverse(ans, ans + n);
      work();
      reverse(ans, ans + n);
      for (int i = 0; i < n; cout << ans[i++] << '\n');
    }
    ```

### Simplified LARSCH Algorithm

The first two algorithms cannot handle cases where $w(j,i)$ requires dynamic calculation and only supports sequential access. This section introduces an algorithm that overcomes both difficulties simultaneously. It is a simplified version of the LARSCH algorithm proposed by Larmore and Schieber in 1991[^larsch], hence called the **Simplified LARSCH Algorithm**. The original version of this algorithm can solve decision monotonicity DP problems in $O(n)$ time, but its implementation is complex, so it is not covered here.

We still consider solving via divide and conquer. When solving the problem for the interval $(l,r]$, assume the following information is known:

-   The minimum optimal decision $\operatorname{opt}(i)$ and the optimal value for problem $i$ in the interval $[1,l]$, and
-   The minimum optimal decision $\operatorname{opt}_l(r)$ and the optimal value for problem $r$, considering only decisions in the interval $[1,l]$.

When the problem for the interval $(l,r]$ is finished, we need to obtain the minimum optimal decision and optimal value for problems in $(l,r]$.

Let $\textit{mid}$ be the midpoint of the interval $(l,r]$. The solving process is as follows:

1.  Iterate through decisions $j\in[\operatorname{opt}(l),\operatorname{opt}_l(r)]$ to update the minimum optimal decision and optimal value for problem $\textit{mid}$.
2.  Recursively solve the problem for the interval $(l,\textit{mid}]$.
3.  Iterate through decisions $j\in(l,\textit{mid}]$ to update the minimum optimal decision and optimal value for problem $r$.
4.  Recursively solve the problem for the interval $(\textit{mid},r]$.

Before executing the recursion for the entire interval $[1,n]$, we must first update problem $i\in\{1,n\}$ using decision $j=1$. The algorithm terminates when the recursion reaches $l=r$.

???+ example "Reference Implementation"
    ```cpp
    val_t w(int j, int i);  // Cost function
    val_t f[N];             // Optimal value
    int opt[N];             // Minimum optimal decision

    // Update problem i with decision j
    void check(int j, int i) {
      if (w(j, i) < f[i]) {
        f[i] = w(j, i);
        opt[i] = j;
      }
    }

    // Recursively solve problem in (l, r]
    void calc(int l, int r) {
      int mid = (l + r + 1) / 2;
      for (int j = opt[l]; j <= opt[r]; ++j) check(j, mid);
      if (mid < r) calc(l, mid);
      for (int j = l + 1; j <= mid; ++j) check(j, r);
      if (mid > l) calc(mid, r);
    }

    // Solve problem for [1, n]
    void solve(int n) {
      // Clear array f
      std::fill(f + 1, f + n + 1, inf);
      // Initialize
      check(1, 1);
      check(1, n);
      // Recursively solve problem in (1, n]
      calc(1, n);
    }
    ```

First, we can explain the correctness of this algorithm. To do so, we only need to check that the preconditions given above are satisfied before each recursive step (i.e., steps 2 and 4). From Corollary 1 in the previous section, we have $\operatorname{opt}(l)=\operatorname{opt}_l(l)\le\operatorname{opt}_l(\textit{mid})\le\operatorname{opt}_l(r)$, so after step 1, $\operatorname{opt}_l(\textit{mid})$ is known, and thus the precondition for recursively solving the interval $(l,\textit{mid}]$ before step 2 is satisfied. Since $\{\operatorname{opt}(i):i\in[1,l]\}$ was previously known, and step 2 obtains the values for $\{\operatorname{opt}(i):i\in(l,\textit{mid}]\}$, $\{\operatorname{opt}(i):i\in[1,\textit{mid}]\}$ are all known thereafter; meanwhile, since $\operatorname{opt}_l(r)$ was previously known, after step 3, $\operatorname{opt}_\textit{mid}(r)$ is also known. Therefore, the precondition for recursively solving the interval $(\textit{mid},r]$ before step 4 is also satisfied.

Next, we need to show that the complexity of this algorithm is still $O(n\log n)$. The depth of the recursion tree is $O(\log n)$. For each node at the same level of the recursion tree, we iterate through decisions in the intervals $[\operatorname{opt}(l),\operatorname{opt}_l(r)]$ and $(l,\textit{mid}]$ respectively. Because $\operatorname{opt}(l)\le\operatorname{opt}_l(r)\le\operatorname{opt}(r)$, each decision point is visited $O(1)$ times at the same level. Thus, the total number of iterations at each level of the recursion tree is $O(n)$. Assuming the complexity of a single access or calculation of $w(j,i)$ is $O(1)$, the time complexity of the algorithm is $O(n\log n)$.

For some cases where $w(j,i)$ only supports sequential access, the complexity of this algorithm remains $O(n\log n)$. In this case, we need to maintain the current values of the cursors $(j,i)$ and $w(j,i)$ for steps 1 and 3 in the algorithm flow. Every time a new value is accessed, the cursor $(j,i)$ is updated from the previous position to the current position by brute force, and the function value $w(j,i)$ is transitioned. It is easy to verify that when traversing the recursion tree, the total number of these brute-force updates is $O(n\log n)$. Therefore, the time complexity of the algorithm remains $O(n\log n)$.

??? note "Proof of Complexity for Non-Random Access"
    We only need to prove that the total number of cursor movements is $O(n\log n)$. Let $A$ and $B$ be the cursors corresponding to steps 1 and 3, respectively. In fact, it can be guaranteed that: before solving the problem for interval $(l,r]$, cursor $A$ is at position $(\operatorname{opt}(l),l)$ and cursor $B$ is at position $(l,l)$; after that, cursor $A$ is at position $(\operatorname{opt}(r),r)$ and cursor $B$ is at position $(r,r)$.
    
    Consider constructing the following cursor movement rule. In step 1, we can let cursor $A$ move along the path
    
    $$
    (\operatorname{opt}(l),l)\to(\operatorname{opt}(l),\textit{mid})\to(\operatorname{opt}_l(r),\textit{mid})\to(\operatorname{opt}(l),\textit{mid})\to(\operatorname{opt}(l),l)
    $$
    
    At this point, both cursors $A$ and $B$ are at the prescribed positions before solving the problem for interval $(l,\textit{mid}]$. In step 2, according to the rules, cursor $A$ will move to $(\operatorname{opt}(\textit{mid}),\textit{mid})$ and cursor $B$ will move to $(\textit{mid},\textit{mid})$. In step 3, we can let cursor $B$ move along the path
    
    $$
    (\textit{mid},\textit{mid}) \to (l,\textit{mid}) \to (l, r) \to (\textit{mid},r) \to (\textit{mid},\textit{mid})
    $$
    
    At this point, both cursors $A$ and $B$ are at the prescribed positions before solving the problem for interval $(\textit{mid},r]$. In step 4, according to the rules, cursor $A$ will move to $(\operatorname{opt}(r),r)$ and cursor $B$ will move to $(r,r)$. Both cursors are at the prescribed positions after finishing the problem for interval $(l,r]$. Therefore, this movement rule complies with the above requirements. Moreover, this movement rule is sufficient to complete all calculations in steps 1 and 3. Calculating the number of cursor movements in this rule directly shows that step 1 requires
    
    $$
    2(\operatorname{opt}_l(r) - \operatorname{opt}(l)) + 2(\textit{mid} - l)
    $$
    
    movements, and step 3 requires
    
    $$
    2(\textit{mid}-l)+2(r-\textit{mid}) = 2(r-l)
    $$
    
    movements. Summing these movement counts over all nodes in the recursion tree, and using the property that all $[l,r]$ and $[\operatorname{opt}(l),\operatorname{opt}_l(r)]$ at the same level overlap at most at the endpoints, we can show that the total number of movements is $O(n\log n)$.
    
    Since the above movement rule sets more waypoints than the actual cursor movements during calculation, the actual number of cursor movements will not exceed the estimate under this rule. Therefore, the actual number of cursor movements is also $O(n\log n)$.

Since this algorithm has already calculated the optimal solution $f(i)$ for the interval $[1,l]$ before solving the problem for the interval $(l,r]$, this algorithm can also be applied to cases where $w(j,i)$ needs to be calculated dynamically.

## Interval Partitioning Problem

Consider the problem of partitioning an interval into several sub-intervals. Formally, partition a given interval $[1,n]$ into $[a_1,b_1],\dots,[a_k,b_k]$, where $a_1=1$, $b_k=n$, and $b_{i}+1=a_{i+1}$ holds for any $i < k$. For a given partition, the cost is $\sum_{i=1}^kw(a_i,b_i)$. The problem requires minimizing this cost. The following 1D1D state transition equation can be listed.

$$
f(i) = \min_{1\leq j\leq i} f(j-1)+w(j,i) \qquad (1\leq i\leq n)
$$

Here, $f(0)=0$. Note that as long as $w(j,i)$ satisfies the quadrangle inequality, $f(j-1)+w(j,i)$ must satisfy the quadrangle inequality, because the first term does not include cross terms of $j$ and $i$, which cancel out during mixed differencing. However, because the cost function depends on previous subproblems, this transition can only be calculated sequentially, so the first divide-and-conquer algorithm described above cannot be applied; it is usually only suitable for the binary queue algorithm or the simplified LARSCH algorithm. The algorithm complexity is $O(n\log n)$.

### Case with Limited Number of Intervals

The above problem can be strengthened to the case where the number of intervals is limited, i.e., the problem specifies partitioning the interval into $m$ sub-intervals. In this case, the number of partitioned intervals needs to be used as a dimension of the transition state. Accordingly, we have the following 2D1D state transition equation:

$$
f(k,i) = \min_{1\leq j\leq i} f(k-1,j-1)+w(j,i) \qquad (1\leq k\leq m,\ 1\leq i\leq n) \tag{2}
$$

Here, $f(0,0)=0$, and $f(0,i)=f(k,0)=\infty$ holds for any $1\leq k\leq m$ and $1\leq i\leq n$. For the same reason as above, $f(k-1,j-1)+w(j,i)$ must satisfy the quadrangle inequality. In this case, the calculation for the $k$-th layer no longer depends on the results of that layer, so each layer can be calculated using any of the algorithms described in the previous section. The algorithm complexity is $O(mn\log n)$.

For this problem, utilizing decision monotonicity, there are actually other optimization algorithms. The second optimization idea relies on the following result. This optimization algorithm is very similar to the Knuth optimization algorithm described in detail below.

???+ note "Theorem 2"
    If $w$ satisfies the quadrangle inequality, then for problem (2), $\operatorname{opt}(k-1,i) \leq \operatorname{opt}(k,i) \leq \operatorname{opt}(k,i+1)$ holds.
    
    ??? note "Proof"
        The second inequality is just the decision monotonicity of the $k$-th layer. The key lies in the first inequality.
        
        We prove $\operatorname{opt}(k,i) \leq \operatorname{opt}(k+1,i)$. Assume there are two partitions of the interval $[1,i]$ (labeled in reverse order): $[a_{k},d_{k}],\dots,[a_1,d_1]$ and $[b_{k+1},c_{k+1}],\dots,[b_1,c_1]$. Among them, the left endpoint of each interval is the minimum optimal decision for the problem at its right endpoint; similarly, considering all possible partitions from right to left, the right endpoint is the minimum optimal decision for the problem at its left endpoint. For example, $d_j$ and $c_j$ are the minimum optimal decisions for the right endpoint of the first interval starting from the left when partitioning $[a_j,i]$ and $[b_j,i]$ into $j$ segments, respectively. According to decision monotonicity, if $a_{j-1} > b_{j-1}$, i.e., $d_j > c_j$, then $a_j > b_j$ must hold. Thus, if the statement to be proved does not hold, then $a_1 > b_1$. It can then be proven by induction that $a_{k} > b_{k}$. This clearly contradicts the assumption. Thus, it is proven.
        
        The first inequality can also be proven as follows. Similarly, consider the two partitions in the proof above. If the proposition to be proved does not hold, then $a_1 > b_1$, but since $a_{k} < b_{k}$, we can find the smallest $j>1$ such that $a_j \leq b_j$. Consequently, at this point, $a_{j-1} > b_{j-1}$, so $d_j>c_j$. We have found a set of intervals satisfying $a_j \leq b_j \leq c_j < d_j$. Consider the result of recombining these two partitions. Consider the partition $[b_{k+1},c_{k+1}],\dots,[b_{j+1},c_{j+1}],[b_j,d_j],[a_{j-1},d_{j-1}],\dots,[a_1,d_1]$, totaling $(k+1)$ segments. From the optimality assumption, we can infer:
        
        $$
        \begin{aligned}
        &w(b_{k+1},c_{k+1})+\cdots+w(b_{j+1},c_{j+1})+w(b_j,c_j)+w(b_{j-1},c_{j-1})+\cdots+w(b_1,c_1) \\
        &\qquad \leq w(b_{k+1},c_{k+1})+\cdots+w(b_{j+1},c_{j+1})+w(b_j,d_j)+w(a_{j-1},d_{j-1})+\cdots+w(a_1,d_1).
        \end{aligned}
        $$
        
        Similarly, consider the partition $[a_{k},d_{k}],\dots,[a_{j+1},d_{j+1}],[a_j,c_j],[b_{j-1},c_{j-1}],\dots,[b_1,c_1]$, totaling $k$ segments, then we have:
        
        $$
        \begin{aligned}
        &w(a_{k},d_{k})+\cdots+w(a_{j+1},d_{j+1})+w(a_j,d_j)+w(a_{j-1},d_{j-1})+\cdots+w(a_1,d_1) \\
        &\qquad < w(a_{k},d_{k})+\cdots+w(a_{j+1},d_{j+1})+w(a_j,c_j)+w(b_{j-1},c_{j-1})+\cdots+w(b_1,c_1).
        \end{aligned}
        $$
        
        At this point, the inequality is strict because $a_1 > b_1$, but by assumption, $a_1$ is the minimum optimal left endpoint of the last segment of all $k$-segment partitions. Adding the two inequality conditions gives $w(b_j,c_j) + w(a_j,d_j) < w(b_j,d_j) + w(a_j,c_j)$, which contradicts the quadrangle inequality. Thus, the original conclusion is proven.

Using this result, we can limit the search range of decision $j$. When implementing the algorithm, iterate forward for $k$ and backward for $i$, and perform a brute-force search for $j$ within the previously determined upper and lower bounds to ensure an algorithm complexity of $O(n(n+m))$.

??? warning "Note"
    The algorithm complexity here is not $O(nm)$. The correct complexity calculation needs to consider the $n\times m$ dimensional state matrix. Because for problem $(k,i)$ we only need to consider decisions in $\operatorname{opt}(k-1,i) \leq j \leq \operatorname{opt}(k,i+1)$, the total number of decisions to be traversed for problems on each sub-diagonal (i.e., where $i-k$ is a constant) is $O(n)$. There are a total of $(n+m)$ such diagonals, so the total time complexity is $O(n(n+m))$.

The last optimization method comes from the following observation.

???+ note "Theorem 3"
    If $w$ satisfies the quadrangle inequality, then the optimal solution $g(k):=f(k,n)$ of problem (2) is a convex function with respect to $k$.
    
    ??? note "Proof"
        We prove $g(k-1) + g(k+1) \ge 2g(k)$. To do this, consider the optimal partitions into $(k-1)$ segments and $(k+1)$ segments, which are $[a_1,d_1],\dots,[a_{k-1},d_{k-1}]$ and $[b_1,c_1],\dots,[b_{k+1},c_{k+1}]$. Take the smallest $1 \leq j \leq k-1$ such that $c_{j+1} \leq d_j$, whose existence can be inferred from $c_{k} < n = d_{k-1}$. From its minimality, we know $b_{j+1} > a_j$. Therefore, $a_j < b_{j+1} \leq c_{j+1} \leq d_j$. Similar to the above, by swapping the latter halves of the two existing partitions, we can obtain the following two interval partitions:
        
        $$
        \begin{aligned}
        & [a_1,d_1],\cdots,[a_{j-1},d_{j-1}],[a_j,c_{j+1}],[b_{j+2},c_{j+2}],\cdots,[b_{k+1},c_{k+1}], \\
        & [b_1,c_1],\cdots,[b_j,c_j],[b_{j+1},d_j],[a_{j+1},d_{j+1}],\cdots,[a_{k-1},d_{k-1}].
        \end{aligned}
        $$
        
        Both resulting partitions have $k$ segments, so from the optimality condition, we know:
        
        $$
        \begin{aligned}
        2g(k) &\le w(a_1,d_1) + \cdots + w(a_{j-1},d_{j-1}) + w(a_j,c_{j+1}) + w(b_{j+2},c_{j+2}) + \cdots + w(b_{k+1},c_{k+1}) \\
        &\quad + w(b_1,c_1) + \cdots + w(b_j,c_j) + w(b_{j+1},d_j) + w(a_{j+1},d_{j+1}) + \cdots + w(a_{k-1},d_{k-1}) \\
        &\le w(a_1,d_1) + \cdots + w(a_{j-1},d_{j-1}) + w(a_j,d_j) + w(a_{j+1},d_{j+1}) + \cdots + w(a_{k-1},d_{k-1}) \\
        &\quad + w(b_1,c_1) + \cdots + w(b_j,c_j) + w(b_{j+1},c_{j+1}) + w(b_{j+2},c_{j+2}) + \cdots + w(b_{k+1},c_{k+1}) \\
        &= g(k-1) + g(k+1).
        \end{aligned}
        $$
        
        Here, the second inequality is exactly the quadrangle inequality. The required convexity is thus proven.

This conclusion guarantees that WQS binary search (known internationally as the Aliens Trick) can be used to solve this problem. Specifically, consider the parametric cost function $w_c(j,i):=w(j,i)+c$, solve the problem without limiting the number of intervals, and obtain its optimal solution $f_c(n)$. As the real number $c$ increases, the number of corresponding optimal intervals monotonically decreases, so we can binary search to find the parameter $c$ such that the number of optimal intervals is exactly $m$. Then the optimal solution to the original problem is $f(m,n) = f_c(n)-cm$. The real number $c$ here can be viewed as the Lagrange multiplier for the constraint on the number of intervals. There are many details in the implementation of this algorithm; you can refer to the [WQS Binary Search](./wqs-binary-search.md) page. The time complexity of this algorithm is $O(n\log n\log C)$, where $C$ is the size of the range of values for parameter $c$.

For the three algorithms for the interval partitioning problem with a limited number of intervals, each has its own advantages and disadvantages in different data ranges, and it is necessary to choose the appropriate algorithm in combination with specific problems.

???+ example "Example Problem 3: [P4767 [IOI2000] Post Office Enhanced Version](https://www.luogu.com.cn/problem/P4767) [P6246 [IOI2000] Post Office Enhanced Version Enhanced Version](https://www.luogu.com.cn/problem/P6246)"
    There are some villages along a highway. The highway is represented as an integer axis, and the position of each village is identified by a single integer coordinate. No two villages are in the same place. The distance between two positions is the absolute value of the difference of their integer coordinates.
    
    Post offices will be built in some, but not necessarily all, villages. To build post offices, their locations should be chosen such that the sum of distances between each village and its nearest post office is minimized.
    
    You need to write a program that, given the positions of the villages and the number of post offices, calculates the minimum possible total sum of all distances between each village and its nearest post office.

??? note "Approach"
    Each village has its nearest post office, and each post office has its governed villages; it is easy to see that this is an interval.
    
    Consider dividing these $n$ villages into $m$ intervals, and then deciding on a post office in each interval.
    
    According to mathematical knowledge, for an interval $[i,j]$, the post office should be built at the $\left\lfloor\dfrac{i+j}2\right\rfloor$-th village. Using prefix sums, it is easy to calculate $w(i,j)$.
    
    The problem is transformed into an interval partitioning problem with a limited number of intervals. It can be proven that the $w$ function satisfies the quadrangle inequality. Simply apply the optimization methods described above.

??? note "Implementation 1, the second optimization mentioned above, complexity $O(n(n+m))$"
    ```cpp
    #include <iostream>
    constexpr int N = 3009;
    constexpr int M = 309;
    using namespace std;
    int n, m, a[N], s[N], g[M][N], p[M][N];

    int f(int i, int j) {
      int k = (i + j) >> 1;
      return a[k] * (k - i + 1) - (s[k] - s[i - 1]) + (s[j] - s[k]) -
             a[k] * (j - k);
    }

    int main() {
      cin >> n >> m;
      for (int i = 1; i <= n; cin >> a[i], s[i] = s[i - 1] + a[i], ++i);
      for (int i = 1; i <= n; ++i) g[0][i] = 1 << 30, p[m + 1][i] = i;
      for (int i = 1; i <= m; ++i) p[i][0] = 1;
      for (int i = 1; i <= n; ++i)
        for (int j = m; j; --j) {
          g[j][i] = 1 << 30;
          for (int k = p[j][i - 1]; k <= p[j + 1][i]; ++k) {
            int tmp = g[j - 1][k - 1] + f(k, i);
            if (tmp < g[j][i]) g[j][i] = tmp, p[j][i] = k;
          }
        }
      cout << g[m][n];
    }
    ```

??? note "Implementation 2, WQS binary search, complexity $O(n\log n\log C)$"
    ```cpp
    #include <deque>
    #include <iostream>
    #define all \
      for (auto i : {&q, &l, &r}) (*i)
    using namespace std;
    long long n, m, a[500009], s[500009], u, v, w, sum[500009], cnt[500009];
    deque<int> q, l, r;

    long long f(int i, int j) {
      int k = (i + j) >> 1;
      return sum[i - 1] + v + a[k] * (k - i + 1) - (s[k] - s[i - 1]) +
             (s[j] - s[k]) - a[k] * (j - k);
    }

    void work() {
      all.clear();
      for (int i = 1; i <= n; ++i) {
        if (q.size() && r.front() < i) all.pop_front();  // Pop from front
        if (q.size()) l.front() = i;
        for (; q.size() && f(q.back(), l.back()) >= f(i, l.back());)  // Pop from back
          all.pop_back();
        if (q.empty())  // Push to queue
          q.emplace_back(i), l.emplace_back(i), r.emplace_back((int)n);
        else if (f(q.back(), n) >= f(i, n)) {
          int ll = l.back(), rr = n, mid;
          for (; ll <= rr;) {
            mid = (ll + rr) >> 1;
            if (f(q.back(), mid) >= f(i, mid))
              rr = mid - 1;
            else
              ll = mid + 1;
          }
          r.back() = rr;
          q.emplace_back(i), l.emplace_back(ll), r.emplace_back((int)n);
        }
        sum[i] = f(q.front(), i);
        cnt[i] = cnt[q.front() - 1] + 1;
      }
    }

    int main() {
      cin >> n >> m;
      for (int i = 1; i <= n; cin >> a[i], s[i] = s[i - 1] + a[i], ++i);
      for (w = 2e12; u <= w;) {  // WQS binary search
        v = (u + w) >> 1;
        work();
        if (cnt[n] < m)
          w = v - 1;
        else
          u = v + 1;
      }
      v = w;
      work();
      cout << sum[n] - m * v;
    }
    ```

## Interval Merging Problems

Another class of dynamic programming problems that can be optimized using the Quadrangle Inequality is the interval merging problem, which involves merging $n$ intervals of length one, $[i, i]$, until the interval $[1, n]$ is obtained. Each time $[j, k]$ and $[k+1, i]$ are merged, a cost $w(j, i)$ is incurred. The problem asks for the merging strategy with the minimum total cost. For such problems, we have the following 2D1D state transition equation:

$$
f(j,i) = \min_{j \leq k < i} f(j,k) + f(k+1,i) + w(j,i) \qquad (1\le j< i\le n) \tag{3}
$$

where the initial cost $f(i, i) = 0$. The brute-force algorithm has a total complexity of $O(n^3)$, but when decision monotonicity exists, it can be optimized to $O(n^2)$. This algorithm was first proposed by Knuth when solving the Optimal Binary Search Tree problem and was further studied and summarized by Yao Chufeng; it is known internationally as Knuth's optimization or the Knuth-Yao speedup.

In addition to the Quadrangle Inequality, the decision monotonicity of interval merging problems also requires the cost function to satisfy the interval inclusion monotonicity.

-   **Interval Inclusion Monotonicity**: If for any $a \leq b \leq c \leq d$, the following holds:

    $$
    w(b,c) \leq w(a,d),
    $$

    then the function $w$ is said to have monotonicity with respect to interval inclusion.

This is essentially the first-order condition of the cost function, meaning $w(j, i)$ is non-increasing with respect to $j$ and non-decreasing with respect to $i$.

???+ note "Lemma 1"
    If $w$ satisfies interval inclusion monotonicity and the Quadrangle Inequality, then the state $f(j, i)$ satisfies the Quadrangle Inequality.
    
    ??? note "Proof"
        Assume $a \leq b \leq c \leq d$. We want to prove $f(a, d) + f(b, c) \geq f(a, c) + f(b, d)$. We proceed by induction on $d-a$. When $a=b$ or $c=d$, the expression becomes an equality. For the general case, we classify based on the position of $d' = \operatorname{opt}(a, d)$.
        
        Case 1: $c \leq d'$ or $d' < b$, i.e., $[b, c]$ is contained within $[a, d']$ or $[d'+1, d]$.
        
        Assume $c \leq d'$, the other case is symmetric. Then:
        
        $$
        \begin{aligned}
        f(a,d) + f(b,c)
        & = f(a,d') + f(d'+1,d) + w(a,d) + f(b,c) \\
        & \geq f(a,c) + f(b,d') + f(d'+1,d) + w(a,d) \\
        & \geq f(a,c) + f(b,d') + f(d'+1,d) + w(b,d) \\
        & \geq f(a,c) + f(b,d).
        \end{aligned}
        $$
        
        Here, the first inequality comes from the inductive hypothesis $f(a, c) + f(b, d') \leq f(a, d') + f(b, c)$, the second inequality comes from the interval inclusion monotonicity $w(b, d) \leq w(a, d)$, and the third inequality comes from the optimality condition $f(b, d) \leq f(b, d') + f(d'+1, d) + w(b, d)$.
        
        Case 2: $b \leq d' < c$, i.e., $d'$ lies within $[b, c]$. In this case, consider the position of $c' = \operatorname{opt}(b, c)$.
        
        Assume $c' \leq d'$, i.e., $[b, c']$ is contained within $[a, d']$, the other case is symmetric. Then:
        
        $$
        \begin{aligned}
        f(a,d) + f(b,c)
        & = f(a,d') + f(d'+1,d) + w(a,d) + f(b,c') + f(c'+1,c) + w(b,c) \\
        & \geq f(a,c') + f(c'+1,c) + w(b,c) + f(b,d') + f(d'+1,d) + w(a,d) \\
        & \geq f(a,c') + f(c'+1,c) + w(a,c) + f(b,d') + f(d'+1,d) + w(b,d) \\
        & \geq f(a,c) + f(b,d).
        \end{aligned}
        $$
        
        Here, the first inequality comes from the inductive hypothesis $f(a, c') + f(b, d') \leq f(a, d') + f(b, c')$, the second inequality comes from the Quadrangle Inequality $w(a, c) + w(b, d) \leq w(a, d) + w(b, c)$, and the third inequality comes from the optimality conditions for $f(a, c)$ and $f(b, d)$.

???+ note "Theorem 4"
    If $w$ satisfies interval inclusion monotonicity and the Quadrangle Inequality, then the minimum optimal decision $\operatorname{opt}(j, i)$ in problem (3) satisfies:
    
    $$
    \operatorname{opt}(j,i-1) \leq \operatorname{opt}(j,i) \leq \operatorname{opt}(j+1,i). \qquad (j + 1 < i)
    $$
    
    ??? note "Proof"
        Lemma 1 has already proven that $f(j, i)$ satisfies the Quadrangle Inequality, so the objective function $f(j, k) + f(k+1, i) + w(j, i)$ satisfies the Quadrangle Inequality as a function of $(k, i)$ for a fixed $j$. Thus, by Theorem 1, $\operatorname{opt}(j, i-1) \leq \operatorname{opt}(j, i)$. Note that terms not containing $(k, i)$ do not affect the validity of the Quadrangle Inequality. Similarly, it also satisfies the Quadrangle Inequality as a function of $(j, k)$ for a fixed $i$, so $\operatorname{opt}(j, i) \leq \operatorname{opt}(j+1, i)$. This completes the proof.

Using this conclusion, we can restrict the search range for the decision point $k$. By iterating through the interval length $i-j+1$ in increasing order, then iterating through all intervals $[j, i]$ of the same length, we can brute-force search for $k$ between $\operatorname{opt}(j, i-1)$ and $\operatorname{opt}(j+1, i)$ to find the optimal $f(j, i)$ and record the minimum optimal decision $\operatorname{opt}(j, i)$. For all intervals of the same length, the total length of the decision space in this algorithm is $O(n)$, and the number of possible interval lengths is also $O(n)$, resulting in a total algorithm complexity of $O(n^2)$.

???+ example "Reference Implementation"
    ```cpp
    val_t w(int j, int i);  // Cost function
    val_t f[N][N];          // Optimal value
    int opt[N][N];          // Minimum optimal decision

    // Solve problem for [1, n]
    void solve(int n) {
      // Initialize
      for (int i = 1; i <= n; ++i) {
        f[i][i] = 0;
        opt[i][i] = i;
      }
      // Enumerate interval length
      for (int len = 2; len <= n; ++len) {
        // Enumerate all intervals of length len
        for (int j = 1, i = len; i <= n; ++j, ++i) {
          f[j][i] = inf;
          for (int k = opt[j][i - 1]; k <= opt[j + 1][i]; ++k)
            if (f[j][i] > f[j][k] + f[k + 1][i] + w(j, i)) {
              f[j][i] = f[j][k] + f[k + 1][i] + w(j, i);  // Update state value
              opt[j][i] = k;  // Update (minimum) optimal decision point
            }
        }
      }
    }
    ```

## Function Classes Satisfying the Quadrangle Inequality

To make it easier to prove that a function satisfies the Quadrangle Inequality, we have the following properties:

**Property 1**: If functions $w_1(j, i)$ and $w_2(j, i)$ both satisfy the Quadrangle Inequality (or interval inclusion monotonicity), then for any $c_1, c_2 \geq 0$, the function $c_1w_1 + c_2w_2$ also satisfies the Quadrangle Inequality (or interval inclusion monotonicity).

**Property 2**: If there exist functions $f(x)$ and $g(x)$ such that $w(j, i) = f(j) - g(i)$, then the function $w$ satisfies the Quadrangle Identity. When $f$ and $g$ are monotonically decreasing, the function $w$ also satisfies interval inclusion monotonicity.

**Property 3**: Let $h(x)$ be a monotonically increasing convex function. If the function $w(j, i)$ satisfies the Quadrangle Inequality and has monotonicity with respect to interval inclusion, then the composite function $h(w(j, i))$ also satisfies the Quadrangle Inequality and interval inclusion monotonicity.

**Property 4**: Let $h(x)$ be a convex function. If the function $w(j, i)$ satisfies the Quadrangle Identity and has monotonicity with respect to interval inclusion, then the composite function $h(w(j, i))$ also satisfies the Quadrangle Inequality.

First, a clarification: the definition of a "convex function" varies in textbooks; here, it refers to a lower-convex function, i.e., a function whose first derivative (when differentiable) is monotonically increasing.

??? note "Proof"
    The first two properties are easy to prove by definition. Below is the proof for the third property; the proof for Property 4 is similar. Since $h(x)$ is monotonic, $h(w(j, i))$ naturally maintains monotonicity with respect to interval inclusion. The key is the proof of the Quadrangle Inequality.
    
    To this end, consider the second-order mixed difference on $a \leq j \leq b \leq c \leq i \leq d$:
    
    $$
    \begin{aligned}
    \Delta_i\Delta_j h\left(w(j,i)\right)
    &= h\left(w(b,d)\right) - h\left(w(a,c) + \Delta_jw(j,c) + \Delta_iw(a,i)\right) \\
    &\quad + h\left(w(a,c) + \Delta_jw(j,c) + \Delta_iw(a,i)\right) - h\left(w(a,c) + \Delta_jw(j,c)\right) \\
    &\quad - h\left(w(a,c) + \Delta_iw(a,i)\right) + h\left(w(a,c)\right).
    \end{aligned}
    $$
    
    Here, according to interval monotonicity, $\Delta_iw(a, i) := w(a, d) - w(a, c) \geq 0$ and $\Delta_jw(j, c) := w(b, c) - w(a, c) \leq 0$. Since $h(x)$ is convex, for $t_1, t_2 \geq 0$, $h(x + t_1 - t_2) - h(x + t_1) \leq h(x - t_2) - h(x)$ holds, so the sum of the last two lines must be non-positive. Meanwhile, due to the Quadrangle Inequality, $w(b, d) \leq w(a, c) + \Delta_jw(j, c) + \Delta_iw(a, i) = w(b, c) + w(a, d) - w(a, c)$, so the difference in the first line must also be non-positive given that $h(x)$ is monotonically increasing. Therefore, the total second-order mixed difference is non-positive, which is the Quadrangle Inequality.
    
    This proof is essentially a discrete version of the following derivative-based proof:
    
    $$
    \frac{\partial^2}{\partial x\partial y}h(w(x,y)) = h''(w(x,y))\frac{\partial }{\partial x}w(x,y)\frac{\partial}{\partial y}w(x,y) + h'(w(x,y))\frac{\partial^2}{\partial x\partial y}w(x,y) \leq 0.
    $$
    
    This clearly holds under the conditions $h' \geq 0$, $h'' \geq 0$, $w_x \leq 0$, $w_y \geq 0$, and $w_{xy} \leq 0$. Here, interval inclusion monotonicity provides the first-order condition for $w$, while the Quadrangle Inequality provides its second-order condition.

## Practice Problems

-   [Codeforces - Ciel and Gondolas](https://codeforces.com/contest/321/problem/E) (Be careful with I/O!)
-   [SPOJ - LARMY](https://www.spoj.com/problems/LARMY/)
-   [Codechef - CHEFAOR](https://www.codechef.com/problems/CHEFAOR)
-   [Hackerrank - Guardians of the Lunatics](https://www.hackerrank.com/contests/ioi-2014-practice-contest-2/challenges/guardians-lunatics-ioi14)
-   [ACM ICPC World Finals 2017 - Money](https://open.kattis.com/problems/money)

## References and Notes

-   [Quora Answer by Michael Levin](https://www.quora.com/What-is-divide-and-conquer-optimization-in-dynamic-programming)
-   [Video Tutorial by "Sothe" the Algorithm Wolf](https://www.youtube.com/watch?v=wLXEWuDWnzI)
-   [Divide and Conquer DP](https://cp-algorithms.com/dynamic_programming/divide-and-conquer-dp.html)
-   [Knuth's Optimization](https://cp-algorithms.com/dynamic_programming/knuth-optimization.html)
-   [Quadrangle Inequality Properties](https://codeforces.com/blog/entry/86306)
-   [Wang Qinshi, "A Brief Analysis of a Class of Binary Search Methods"](https://github.com/hzwer/shareOI/blob/master/%E5%9F%BA%E7%A1%80%E7%AE%97%E6%B3%95/%E6%B5%85%E6%9E%90%E4%B8%80%E7%B1%BB%E4%BA%8C%E5%88%86%E6%96%B9%E6%B3%95_%E7%8E%8B%E9%92%A6%E7%9F%B3.pdf)
-   [Simplified LARSCH Algorithm by noshi91](https://noshi91.hatenablog.com/entry/2023/02/18/005856)
-   [Quadrangle Inequality and Decision Monotonicity by b6e0_ - Luogu Column](https://www.luogu.com.cn/article/h81hh5lk)
-   [A "Beggar's Version" of the LARSCH Algorithm for Online Decision Monotonicity by Register_int - Luogu Column](https://www.luogu.com.cn/article/vqf42hah)

[^cmp-min-opt]: The terms "worse" and "better" mentioned in the algorithm description should be interpreted as a lexicographical comparison: first comparing function values, then comparing decision points. Under this lexicographical order, "better" means either a smaller function value, or the same function value with a smaller decision point.

[^larsch]: Larmore, Lawrence L., and Baruch Schieber. "On-line dynamic programming with applications to the prediction of RNA secondary structure." Journal of Algorithms 12, no. 3 (1991): 490-515.
