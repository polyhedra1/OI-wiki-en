## Introduction

This page lists several common dynamic programming (DP) optimization methods. DP optimization refers to the technique of reducing the time complexity of dynamic programming problems when their naive state transition equations are easy to formulate but direct computation is too inefficient.

These methods are closely related to each other, often sharing similar ideas, and frequently need to be combined and used together. Therefore, this article only provides a rough classification, focusing on introducing some of the most fundamental concepts.

## Optimization via Common Techniques

The transitions of many dynamic programming problems can be optimized using common algorithms and data structures.

There are two common scenarios for this type of technique. In the first scenario, the DP problem has the following state transition equation:

$$
f(i) = F(a_i,\{f(j) : j < i\}).
$$

Here, the computation of the current state $f(i)$ depends on the current input $a_i$ and the states of the entire preceding sequence $\{f(j):j < i\}$. Therefore, we can maintain a data structure where each calculation of $f(i)$ is viewed as a query operation; and once the current state $f(i)$ is obtained, a modification operation can be performed to update the data structure for subsequent transitions.

In the second scenario, the DP problem has the following state transition equation:

$$
f(i,\cdot) = F(a_i,f(i-1,\cdot)).
$$

Here, each $f(i,\cdot)$ is an array or some other complex object. Thus, although $f(i,\cdot)$ depends only on a single preceding state, the complexity of a single transition is very high and requires data structures or other techniques for optimization.

### Prefix Sum Optimized DP

Related page: [Prefix Sum](../../basic/prefix-sum.md#prefix-sum)

If the computation of the current state depends on the subsegment sum of previous states, we can maintain prefix sums to accelerate the computation. A class of problems involving high-dimensional prefix sums is also known as [SOS DP](../../basic/prefix-sum.md#special-case-subset-sum-dp).

Practice Problems:

-   [Luogu P2513 [HAOI2009] Inversion Sequence](https://www.luogu.com.cn/problem/P2513)
-   [AtCoder Educational DP Contest M - Candies](https://atcoder.jp/contests/dp/tasks/dp_m)

### Monotonic Queue / Monotonic Stack Optimized DP

Main page: [Monotonic Queue / Monotonic Stack Optimized DP](./monotonic-queue-stack.md)

If the current state depends on interval extremes or other information from previous states, we can maintain monotonic queues or monotonic stacks to speed up the computation.

### Segment Tree / Fenwick Tree Optimized DP

Related pages: [Segment Tree](../../ds/seg.md), [Fenwick Tree](../../ds/fenwick.md)

If each state transition involves querying sums, extremes, or other information over a certain interval, or if a single modification operation involves interval updates, we can maintain a Segment Tree or Fenwick Tree to speed up the computation.

Practice Problems:

-   [AtCoder Educational DP Contest Q - Flowers](https://atcoder.jp/contests/dp/tasks/dp_q)
-   [AtCoder Educational DP Contest W - Intervals](https://atcoder.jp/contests/dp/tasks/dp_w)
-   [Codeforces 115 E. Linear Kingdom Races](https://codeforces.com/problemset/problem/115/E)

### CDQ Divide and Conquer Optimized DP

Main page: [CDQ Divide and Conquer Optimized DP](../../misc/cdq-divide.md#cdq-divide-and-conquer-to-optimize-1d1d-dynamic-programming-transitions)

Similar to the previous discussion, we view the entire DP process as a series of query and modification operations. For some problems where sequential computation is too slow, we can process all queries and modifications offline and use CDQ divide and conquer to accelerate the computation.

CDQ divide and conquer optimized DP is also commonly seen in the following types of problems:

-   [Slope Optimization DP Based on CDQ Divide and Conquer](./slope.md#binary-search-cdq-balanced-bst-optimized-dp)
-   [Divide and Conquer Optimized Monotonicity of Decision DP](./quadrangle.md#divide-and-conquer)

### Binary Lifting Optimized DP

Related page: [Binary Lifting](../../basic/binary-lifting.md)

In some problems, we need to define the state $f(i)$ as the result obtained after $2^i$ transitions starting from the initial state. This utilizes the idea of binary lifting to transform the original problem, and is therefore often referred to as binary lifting optimized DP.

Sometimes, DP problems with state transition equations resembling

$$
f(i,j) = f(i-1,f(i-1,j))
$$

are also called binary lifting (optimized) DP.

Practice Problems:

-   [Luogu P1081 [NOIP 2012 Improved Group] Driving Tour](https://www.luogu.com.cn/problem/P1081)
-   [Luogu P1613 Running Away](https://www.luogu.com.cn/problem/P1613)
-   [Luogu P4739 [CERC2017] Donut Drone](https://www.luogu.com.cn/problem/P4739)

## Optimization via Problem Structure

Many dynamic programming problems possess structural properties such as convexity and monotonicity, and properly utilizing these properties allows for rapid solving.

### Slope Optimization DP

Main page: [Slope Optimization DP](./slope.md)

Similar to the optimization methods introduced in the previous section, by exploiting the convexity of the problem, we can accelerate single transitions by maintaining a convex hull.

### Quadrangle Inequality Optimized DP

Main page: [Quadrangle Inequality Optimization](./quadrangle.md)

DP problems whose involved functions satisfy the quadrangle inequality often exhibit a certain decision monotonicity. Utilizing this property, there are specialized methods to reduce computational complexity. Common problem types include one-dimensional decision monotonicity problems, interval partitioning problems, interval merging problems, etc.

### Slope Trick Optimized DP

Main page: [Slope Trick](./slope-trick.md)

In some problems, the finite differences (i.e., slopes) of the state function are easier to maintain during state transitions. This optimization also often requires the problem to have convexity.

### WQS Binary Search / Convex Optimization DP

Main page: [WQS Binary Search](./wqs-binary-search.md)

For optimization DP problems with quantity constraints, if the problem becomes easier to solve when ignoring the quantity constraints, and the optimal value is a convex function with respect to this constraint, WQS binary search can be used to simplify the computation.

## Optimization via Mathematical Methods

The transitions of many dynamic programming problems can be accelerated using mathematical tools.

### Matrix Exponentiation Optimized DP

Related page: [Binary Exponentiation](../../math/binary-exponentiation.md)

If the state transition equation of a DP problem can be written in an autonomous form

$$
f(i) = F(f(i-1)),
$$

that is, the current state $f(i)$ depends only on the previous state $f(i-1)$ and does not depend on other inputs, then we can directly use binary exponentiation to accelerate the computation of

$$
f(n) = F^n(f(0))
$$

to obtain the final answer. Since a single operation $F$ can often be written in matrix form, this optimization method is commonly referred to as matrix exponentiation optimized DP. In fact, any transformation satisfying associativity (i.e., any element within a [Monoid](../../math/algebra/basic.md#groups)) can be accelerated using this method.

Practice Problems:

-   [Luogu P1397 [NOI2013] Matrix Game](https://www.luogu.com.cn/problem/P1397)
-   [Luogu P3176 [HAOI2015] Number String Splitting](https://www.luogu.com.cn/problem/P3176)
-   [Codeforces 576 D. Flights for Regular Customers](https://codeforces.com/problemset/problem/576/D)
-   [Luogu P6772 [NOI2020] Gourmet](https://www.luogu.com.cn/problem/P6772)

### FFT Optimized DP

Related page: [FFT](../../math/poly/fft.md)

If the state transition equation of a DP problem is in the form of a convolution, we can consider using FFT to accelerate the transition. Of course, depending on the specific problem, other polynomial techniques may also be used.

Practice Problems:

-   [Codeforces 553 E. Kyoya and Train](https://codeforces.com/contest/553/problem/E)
-   [Codeforces 1784 D. Wooden Spoon](https://codeforces.com/problemset/problem/1784/D)

### Lagrange Interpolation Optimized DP

Related page: [Lagrange Interpolation](../../math/numerical/interp.md#lagrange-interpolation)

In some DP problems, the state function $f(i,j)$ is a $k$-th degree polynomial function with respect to $j$. In this case, we can directly compute its values at $k+1$ points by brute force, obtain the expression for $f(i,\cdot)$ via Lagrange interpolation, and thereby optimize the transitions or even directly yield the answer.

Practice Problems:

-   [Luogu P5223 Function](https://www.luogu.com.cn/problem/P5223)
-   [Luogu P4463 [Camp Mutually Tested 2012] calc](https://www.luogu.com.cn/problem/P4463)
-   [Luogu P5469 [NOI2019] Robot](https://www.luogu.com.cn/problem/P5469)

## Optimization via State Simplification

In addition to optimizing transitions, we can also reduce computational complexity by simplifying the states.

### DP of DP and DFA Minimization

Main pages: [DP of DP](../dp-of-dp.md), [DFA Minimization](../../misc/fsm.md#dfa-minimization)

The state functions of some DP problems can be written in the form $f(i,x)$, but the transition of $x$ itself is relatively complex and may even depend on another DP problem. For such problems, we can first build an automaton for the transitions of state $x$, reduce the number of states using DFA minimization, and then perform the outer-layer DP.

### State Design Optimization DP

Main page: [State Design Optimization](./state.md)

Some special problems can significantly reduce the number of states through clever state design.

## Further Reading

-   [A Hodgepodge of DP Optimization Methods by Alex Wei](https://www.cnblogs.com/alex-wei/p/DP_Involution.html)
