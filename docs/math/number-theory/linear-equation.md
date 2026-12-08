This article discusses solving linear congruence equations.

## Basic Concepts

Let $a,b,n$ be integers and $x$ be an unknown. Then, an equation of the form

$$
ax\equiv b\pmod n
$$

is called a **linear congruence equation**.

Solving a linear congruence equation requires finding all solutions for $x$ in the interval $[0,n-1]$. Of course, adding or subtracting any multiple of $n$ to them still yields solutions to the equation. Modulo $n$, these constitute all solutions to the equation.

Next, this article introduces two approaches to solving linear congruence equations, using modular inverses and Diophantine equations respectively. In the general case, finding both modular inverses and solutions to Diophantine equations requires the [Extended Euclidean Algorithm](./gcd.md#extended-euclidean-algorithm); therefore, these two approaches are essentially equivalent.

## Solving Using the Modular Inverse

First, consider the case where $a$ and $n$ are coprime, i.e., $\gcd(a,n)=1$. In this case, we can compute the [modular multiplicative inverse](./inverse.md) $a^{-1}$ of $a$ and multiply both sides of the equation by $a^{-1}$, which yields the unique solution:

$$
x \equiv ba^{-1} \pmod n.
$$

Next, consider the case where $a$ and $n$ are not coprime, i.e., $\gcd(a,n)=d>1$. In this case, the original equation does not necessarily have a solution. For example, $2x\equiv 1\pmod 4$ has no solutions. Thus, we need to consider two cases:

-   When $d$ does not divide $b$, the equation has no solution. For any $x$, the left-hand side $ax$ is a multiple of $d$, whereas the right-hand side $b$ is not a multiple of $d$. Therefore, their difference cannot be a multiple of $n$, because any multiple of $n$ is also a multiple of $d$. Hence, the equation has no solution.

-   When $d$ divides $b$, we can divide the parameters $a,b,n$ of the equation by $d$ to obtain a new equation:

    $$
    a'x \equiv b'\pmod{n'}.
    $$

    where $\gcd(a',n')=1$, meaning $a'$ and $n'$ are coprime. This case has already been solved above, so we can obtain the smallest non-negative integer solution $x'$ to this equation by finding the modular inverse.

    Clearly, $x'$ is also a solution to the original equation. However, this is not the only solution to the original equation. Since all solutions to the transformed equation are given by

    $$
    \{x' + kn' : k\in\mathbf Z\}.
    $$

    those solutions that fall within the interval $[0,n-1]$ are all the solutions to the original equation in $[0,n-1]$:

    $$
    x \equiv (x' + kn')\pmod{n},\quad k = 0, 1, \cdots, d-1.
    $$

Summarizing these two cases, the **number of solutions** to a linear congruence equation is either $d=\gcd(a,n)$ or $0$.

## Solving Using Diophantine Equations

A linear congruence equation is equivalent to a [linear Diophantine equation in two variables](./bezouts.md#case-of-two-variables) $x$ and $y$:

$$
ax + ny = b.
$$

Using the discussion in the linked page, the equation has a solution if and only if $\gcd(a,n)\mid b$, and the general solution to this equation is

$$
\begin{aligned}
x &= x_0 + t\dfrac{n}{d},\\
y &= y_0 - t\dfrac{a}{d},
\end{aligned}
$$

where $d=\gcd(a,n)$ is their greatest common divisor, and $t$ is an arbitrary integer.

Consequently, the general solution to the linear congruence equation is

$$
x \equiv \left(x_0+t\dfrac{n}{d}\right)\pmod{n},\quad t\in\mathbf Z.
$$

Taking $x_0$ modulo $n/d$ gives the smallest (non-negative) integer solution to the congruence equation, which is $x'$ from above.

## Reference Implementation

The reference implementation provided in this section finds the smallest non-negative integer solution to the congruence equation. If no solution exists, it outputs $-1$.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        // Extended Euclidean Algorithm.
        // Finds integers x, y such that a*x + b*y = gcd(a, b),
        // and returns gcd(a, b).
        int ex_gcd(int a, int b, int& x, int& y) {
          if (!b) {
            x = 1;
            y = 0;
            return a;
          } else {
            int d = ex_gcd(b, a % b, y, x);
            y -= a / b * x;
            return d;
          }
        }

        // Solves the linear congruence equation:
        //     a * x ≡ b (mod n), where n > 0.
        // Returns the smallest non-negative solution x,
        // or -1 if there is no solution.
        int solve_linear_congruence_equation(int a, int b, int n) {
          int x, y;
          int d = ex_gcd(a, n, x, y);
          if (b % d) return -1;
          n /= d;
          return ((long long)x * (b / d) % n + n) % n;
        }
        ```
    
    === "Python"
        ```python
        def ex_gcd(a, b):
            """
            Extended Euclidean Algorithm.
            Finds integers x, y such that a*x + b*y = gcd(a, b),
            and returns (gcd, x, y).
            """
            if b == 0:
                return a, 1, 0
            d, x1, y1 = ex_gcd(b, a % b)
            x = y1
            y = x1 - (a // b) * y1
            return d, x, y


        def solve_linear_congruence_equation(a, b, n):
            """
            Solves the linear congruence equation:
                a * x ≡ b (mod n), where n > 0.
            Returns the smallest non-negative solution x,
            or -1 if there is no solution.
            """
            d, x, y = ex_gcd(a, n)
            if b % d != 0:
                return -1
            n //= d
            return (x * (b // d) % n + n) % n

        ```

## Practice Problems

-   [NOIP2012 Congruence Equation](https://loj.ac/problem/2605)

**This page is mainly translated from the blog post [Модульное линейное уравнение первого порядка](http://e-maxx.ru/algo/diofant_1_equation) and its English translation [Linear Congruence Equation](https://cp-algorithms.com/algebra/linear_congruence_equation.html). The Russian version is licensed under Public Domain + Leave a Link, and the English version is licensed under CC-BY-SA 4.0. The content has been modified.**
