author: Ir1d, TianyiQ, GWBailang553

## Introduction

Randomized Incremental Algorithm is an important algorithm in computational geometry. It does not require extensive theoretical knowledge, has low time complexity, and has a wide range of applications.

The idea of the Incremental Algorithm is similar to the Principle of Mathematical Induction. Its essence is to reduce a problem to a subproblem that is exactly one scale smaller. After solving the subproblem, the current object is added. Written as a recurrence relation:

$$
T(n)=T(n-1)+g(n)
$$

The incremental method is concise in form and can be used for many geometric problems.

The incremental method is often combined with randomization, resulting in the Randomized Incremental Algorithm.

The idea of the Randomized Incremental Algorithm is: every time a new object is added, if it changes the answer, the local solution is recomputed. Therefore, the randomized incremental method usually requires the ability to quickly determine whether adding an element changes the answer, and the expected number of times the answer changes under a random order should be small.

The Randomized Incremental Algorithm is often used to solve the [Smallest Enclosing Circle](smallest-enclosing-circle.md) problem, and can also be used to solve problems such as half-plane intersection, high-dimensional convex hulls, and randomized Delaunay triangulation.

## Practice Problems

[Smallest Enclosing Circle](https://www.luogu.com.cn/problem/P1742)

["HNOI2012" Archery](https://www.luogu.com.cn/problem/P3222)

[CodeForces 442E](https://codeforces.com/problemset/problem/442/E)

## References and Further Reading

[Randomized Incremental Algorithm - Xie Yilun](https://github.com/hzwer/shareOI/blob/master/%E8%AE%A1%E7%AE%97%E5%87%A0%E4%BD%95/%E9%9A%8F%E6%9C%BA%E5%A2%9E%E9%87%8F%E7%AE%97%E6%B3%95_%E8%A7%A3%E8%BD%B6%E4%BC%A6.pdf)

<https://www.cnblogs.com/aininot260/p/9635757.html>

<https://blog.csdn.net/u014609452/article/details/62039612>

[Randomized Delaunay Triangulation](https://zhuanlan.zhihu.com/p/364390356)
