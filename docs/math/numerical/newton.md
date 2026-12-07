author: Marcythm, iamtwz, nutshellfool, sshwy, allenanswerzq, countercurrent-time, Enter-tainer, H-J-Granger, hly1204, Ir1d, Menci, NachtgeistW, SukkaW, Tiphereth-A, Xeonacid

## Introduction

This article introduces Newton's method for finding roots of equations, an approximation method proposed by Newton in the 17th century.

Specifically, given a continuous and monotonic function $f(x)$ on the interval $[a,b]$, the task is to find an approximate solution to the equation $f(x)=0$.

## Explanation

Initially, we start from a given function $f(x)$ and an initial approximation $x_0$ (the problem of choosing initial values is related to the Newton fractal; refer to 3Blue1Brown's video [Newton Fractal](https://www.bilibili.com/video/BV1HQ4y1q78v)).

Suppose our current approximation is $x_i$. We draw the tangent line $l$ to $f(x)$ at the point $(x_i, f(x_i))$, and let $x_{i+1}$ denote the $x$-coordinate of the intersection point of $l$ with the $x$-axis. Then $x_{i+1}$ is a better approximation. We repeat this iterative process.
According to the geometric interpretation of the derivative, we can obtain the following relationship:

$$
 f'(x_i) = \frac{f(x_i)}{x_{i} - x_{i+1}}
$$

Rearranging terms yields the following recurrence relation:

$$
 x_{i+1} = x_i - \frac{f(x_i)}{f'(x_i)}
$$

Intuitively, if $f(x)$ is relatively smooth, as the number of iterations increases, $x_i$ will converge closer and closer to the solution of the equation.

The convergence rate of Newton's method is quadratic, which means that the number of accurate digits of the approximation roughly doubles with each iteration.
For a proof of the convergence of Newton's method, refer to [Citizendium - Newton's Method Convergence Analysis](http://en.citizendium.org/wiki/Newton%27s_method#Convergence_analysis).

Of course, Newton's method also has its flaws. For details, refer to [Xiaolin Wu - Roots of Equations, pages 18–20](https://www.ece.mcmaster.ca/~xwu/part2.pdf).

## Finding Square Roots

Let us try to use Newton's method to find square roots. Setting $f(x)=x^2-n$, an approximate solution to this equation is an approximation of $\sqrt{n}$. Thus, we obtain

$$
x_{i+1}=x_i-\frac{x_i^2-n}{2x_i}=\frac{x_i+\frac{n}{x_i}}{2}
$$

Be sure to set appropriate precision when implementing it. The code is as follows:

### Implementation

=== "C++"
    ```cpp
    double sqrt_newton(double n) {
      constexpr static double eps = 1E-15;
      double x = 1;
      while (true) {
        double nx = (x + n / x) / 2;
        if (abs(x - nx) < eps) break;
        x = nx;
      }
      return x;
    }
    ```

=== "Python"
    ```python
    def sqrt_newton(n):
        eps = 1e-15
        x = 1
        while True:
            nx = (x + n / x) / 2
            if abs(x - nx) < eps:
                break
            x = nx
        return x
    ```

## Finding Integer Square Roots

Although one can call the `sqrt()` function to obtain the square root, we discuss here a variant of Newton's method used to find the largest integer solution to the inequality $x^2 \le n$. We still consider a process similar to Newton's iteration, but we need to slightly modify the boundary conditions. If $x$ decreased in the previous iteration and would increase in the current iteration, we skip this iteration and exit the loop.

A special case $n=0$ must be handled during implementation; otherwise, the first iteration would yield $x=0$, leading to a division by zero in the next iteration. Additionally, in the C++ implementation, when $n=2^{31}-1$, the sum $x+\lfloor n/x\rfloor$ in the first iteration exceeds the range of `int`, so `long long` is used to compute this sum.

### Implementation

=== "C++"
    ```cpp
    int isqrt_newton(int n) {
      if (n == 0) return 0;
      int x = 1;
      bool decreased = false;
      for (;;) {
        int nx = ((long long)x + n / x) >> 1;
        if (x == nx || (nx > x && decreased)) break;
        decreased = nx < x;
        x = nx;
      }
      return x;
    }
    ```

=== "Python"
    ```python
    def isqrt_newton(n):
        if n == 0:
            return 0
        x = 1
        decreased = False
        while True:
            nx = (x + n // x) // 2
            if x == nx or (nx > x and decreased):
                break
            decreased = nx < x
            x = nx
        return x
    ```

## High-Precision Square Roots

Finally, let us consider high-precision Newton's method. The iterative method remains the same, but this time we need to pay attention to the setting of the initial approximation, namely the value of $x_0$. Since numbers requiring high-precision arithmetic are usually very large, different initial values have a significant impact on the algorithm's efficiency. A natural idea is to consider $x_0 = 2^{\left\lfloor\frac{1}{2}\log_2 n\right\rfloor}$. This allows us to quickly compute $x_0$ while also providing an approximation reasonably close to the square root.

### Implementation

Here is the Java implementation:

```java
public static BigInteger isqrtNewton(BigInteger n) {
  if (n.signum() == 0)
    return BigInteger.ZERO;
  BigInteger a = BigInteger.ONE.shiftLeft(n.bitLength() / 2);
  boolean p_dec = false;
  for (;;) {
    BigInteger b = n.divide(a).add(a).shiftRight(1);
    if (a.compareTo(b) == 0 || a.compareTo(b) < 0 && p_dec)
      break;
    p_dec = a.compareTo(b) > 0;
    a = b;
  }
  return a;
}
```

Practical performance: when $n=10^{1000}$, the running time of this algorithm is 60 ms. If we do not optimize the value of $x_0$ and instead start iterating directly from $x_0=1$, the running time increases to 120 ms.

## Practice Problems

-   [UVa 10428 - The Roots](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=16&page=show_problem&problem=1369)
-   [LeetCode 69. Sqrt(x)](https://leetcode-cn.com/problems/sqrtx/)

    **This page is primarily translated from the blog post [Метод Ньютона (касательных) для поиска корней](http://e-maxx.ru/algo/roots_newton) and its English translation [Newton's method for finding roots](https://cp-algorithms.com/num_methods/roots_newton.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
