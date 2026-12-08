Bézout's identity reveals the profound connection between the greatest common divisor and linear combinations of integers, serving as one of the most fundamental and important conclusions in number theory. Based on this, this article further discusses methods for solving linear Diophantine equations.

## Bézout's Identity

**Bézout's identity**, also known as Bézout's lemma, provides the necessary and sufficient condition for an integer to be expressed as an integer linear combination of two other integers.

???+ note "Bézout's Identity"
    Let $a$ and $b$ be integers that are not both zero. Then, for any integers $x$ and $y$, $\gcd(a,b) \mid ax+by$ holds; furthermore, there exist integers $x$ and $y$ such that $ax+by = \gcd(a,b)$ holds.
    
    ??? note "Proof"
        Let $d = \gcd(a,b)$. Since $d \mid a$ and $d \mid b$, there exist integers $u$ and $v$ such that $a = du$ and $b = dv$. Therefore, we always have
        
        $$
        ax + by = d(ux+vy).
        $$
        
        This shows that $d \mid ax+by$.
        
        Conversely, we need to show that there exist $x, y$ such that the equality holds. Since $\gcd(a,b) = \gcd(-a,b) = \gcd(a,-b)$, we can assume without loss of generality that $a$ and $b$ are non-negative. If one of them is $0$, say $b=0$, then their greatest common divisor is $d=a$, and clearly $(x,y)=(1,0)$ satisfies the equation. Next, consider the case where both $a$ and $b$ are non-zero, in which case they are both positive.
        
        Consider the process of the Euclidean algorithm:
        
        $$
        \begin{aligned}
        a   &= q_1b   + r_1, && 0\le r_1 < b,\\
        b   &= q_2r_1 + r_2, && 0\le r_2 < r_1,\\
        r_1 &= q_3r_2 + r_3, && 0\le r_3 < r_2,\\
            & \cdots \\
        r_{n-3} &= q_{n-1}r_{n-2} + r_{n-1}, && 0\le r_{n-1} < r_{n-2},\\
        r_{n-2} &= q_nr_{n-1} + r_n,         && 0\le r_n     < r_{n-1},\\
        r_{n-1} &= q_{n+1}r_n.
        \end{aligned}
        $$
        
        Since the greatest common divisor is $d$, in the final step of the Euclidean algorithm, we must have $r_n = d$. Thus, the second-to-last equation can be written as
        
        $$
        d = r_n = r_{n-2} - q_nr_{n-1}.
        $$
        
        Solve for $r_{n-1}$ from the third-to-last equation:
        
        $$
        r_{n-1} = r_{n-3} - q_{n-1}r_{n-2}
        $$
        
        Substituting this into the equation above allows us to eliminate $r_{n-1}$:
        
        $$
        \begin{aligned}
        d &= r_{n-2} - q_n(r_{n-3} - q_{n-1}r_{n-2}) \\
        &= (1 + q_nq_{n-1})r_{n-2} - q_nr_{n-3}.
        \end{aligned}
        $$
        
        Similarly, we can gradually eliminate all $r_{n-2}, r_{n-3}, \dots, r_2, r_1$, eventually obtaining
        
        $$
        d = xa + yb.
        $$
        
        This proves that there exist $x, y$ such that $ax+by=d$. Based on the previous analysis, this also proves the original proposition.

Here, the proof of existence is constructive, providing a method for calculating these coefficients. This calculation method is the [Extended Euclidean Algorithm](./gcd.md#extended-euclidean-algorithm).

Considering the special case of Bézout's identity where $\gcd(a,b)=1$, we obtain the following corollary:

???+ note "Corollary"
    Integers $a$ and $b$ are coprime if and only if there exist integers $x$ and $y$ such that $ax+by=1$ holds.

### Case of Multiple Integers

Bézout's identity can be generalized to the case of multiple integers.

???+ note "Theorem"
    Let $a_1, a_2, \dots, a_n$ be integers that are not all zero. Then, for any integers $x_1, x_2, \dots, x_n$, $\gcd(a_1, a_2, \dots, a_n) \mid a_1x_1 + a_2x_2 + \dots + a_nx_n$ holds; furthermore, there exist integers $x_1, x_2, \dots, x_n$ such that $\gcd(a_1, a_2, \dots, a_n) = a_1x_1 + a_2x_2 + \dots + a_nx_n$ holds.
    
    ??? note "Proof"
        Using the fact that $\gcd(a_1, a_2, \dots, a_n) = \gcd(\gcd(a_1, a_2, \dots, a_{n-1}), a_n)$, the result follows by induction on $n$.

### Example Problem

???+ example "[Codeforces 510 D. Fox And Jumping](https://codeforces.com/problemset/problem/510/D)"
    You are given $n \le 300$ cards, each with a value $l_i$ and a cost $c_i$. On an infinitely long tape, you can choose to pay $c_i$ to purchase card $i$, which allows you to jump $l_i$ units to the left or right any number of times. What is the minimum cost to be able to reach every position on the tape? If it is impossible, output $-1$.
    
    ??? note "Solution"
        Analyzing the problem, we find that to reach every grid, the chosen numbers $l_{i_1}, \dots, l_{i_k}$ must be able to produce an absolute value of $1$ through several additions or subtractions. That is, there exist integers $x_1, \dots, x_k$ such that $l_{i_1} x_1 + \dots + l_{i_k} x_k = 1$. By the generalized Bézout's identity, this is equivalent to choosing a subset of numbers from $l_1, \dots, l_n$ such that their greatest common divisor is $1$, while minimizing the sum of their costs.
        
        **Method 1**: Treat the minimum cost sum as a shortest path problem, which can be solved using Dijkstra's algorithm. The vertices of the graph store the current greatest common divisor. The starting point is $0$, and the target is $1$. For each step, starting from the current vertex $x$, traverse an edge of length $c_i$ to reach the vertex $\gcd(x, l_i)$. The time complexity of this algorithm is $O(n^2 \log n)$.
        
        **Method 2**: Choosing a subset of numbers from $l_1, \dots, l_n$ such that their greatest common divisor is $1$ and the cost is minimized suggests a 0-1 Knapsack problem.
        
        Let $f_{i, j}$ be the minimum cost considering the first $i$ numbers with a greatest common divisor of $j$. The transition equation is:
        
        $$
        f_{i, j} = \min\left\{f_{i - 1, j},~\min_{\gcd(k, l_i) = j}\{f_{i - 1, k} + c_i\}\right\}.
        $$
        
        After DP, the total cost is $f_{n, 1}$.
        
        Like a standard 0-1 Knapsack problem, we can use a rolling array to optimize space by removing the first dimension. Since the possible greatest common divisors $j$ formed by 300 numbers are sparse, we can use a hash map for storage.
        
        In fact, the graph constructed in Method 1 is the state transition graph of the DP in Method 2. Method 2 is equivalent to finding the shortest path in a Directed Acyclic Graph (DAG) using DP. Therefore, Method 1 and Method 2 are equivalent. However, Method 2 does not need to store the entire graph, and the time complexity of the DP is $O(n + m)$ (where $m$ is the number of edges in the state transition graph), which is lower than Dijkstra's algorithm, making Method 2 superior in both time and space.

## Linear Diophantine Equations

A **linear Diophantine equation** is an equation of the form

$$
a_1x_1 + a_2x_2 + \cdots + a_nx_n = b
$$

where $a_1, a_2, \dots, a_n$ are integers. The goal of this section is to find all integer solutions.

### Case of Two Variables

First, consider the linear Diophantine equation in two variables:

$$
a_1x_1 + a_2x_2 = b.
$$

Bézout's identity states that this equation has a solution if and only if

$$
d = \gcd(a_1,a_2) \mid b.
$$

Next, assume this condition holds. Using the Extended Euclidean Algorithm, we can find a particular integer solution $(x_1^*, x_2^*)$ to the equation $a_1x_1 + a_2x_2 = d$. From this, we can obtain a particular solution to the original equation:

$$
(x_1^\circ,x_2^\circ) = \left(\frac{b}{d}x_1^*,\frac{b}{d}x_2^*\right).
$$

To obtain all solutions, consider subtracting the original equation from the identity $a_1x_1^\circ + a_2x_2^\circ = b$, which gives

$$
a_1(x_1 - x_1^\circ) + a_2(x_2 - x_2^\circ) = 0.
$$

This is a homogeneous linear Diophantine equation in $(x_1-x_1^\circ, x_2-x_2^\circ)$, which has the general solution

$$
(x_1-x_1^\circ,x_2-x_2^\circ) = \left(t\dfrac{a_2}{d},-t\dfrac{a_1}{d}\right).\quad(t\in\mathbf Z)
$$

Therefore, the general solution to the original equation is

$$
(x_1,x_2) = \left(x_1^\circ + t\dfrac{a_2}{d},x_2^\circ - t\dfrac{a_1}{d}\right).\quad(t\in\mathbf Z)
$$

These are points distributed at equal intervals on the line $a_1x_1 + a_2x_2 = b$.

### Case of Multiple Variables

Having solved the two-variable case, the multi-variable case is straightforward. For the $n$-variable linear Diophantine equation

$$
a_1x_1 + a_2x_2 + \cdots + a_nx_n = b,\quad (n>2)
$$

By Bézout's identity, the equation has a solution if and only if

$$
\gcd(a_1,a_2,\cdots,a_n) \mid b.
$$

Similar to the two-variable case, the general solution to a multi-variable linear Diophantine equation can be written in the form

$$
(x_1^\circ,x_2^\circ,\cdots,x_n^\circ) + \sum_{k=1}^{n-1} t_k(x_1^{(k)},x_2^{(k)},\cdots,x_n^{(k)})
$$

where $x^\circ$ is a particular solution and $x^{(k)}$ are $(n-1)$ linearly independent solutions to the corresponding homogeneous equation.

To find the explicit form of the general solution, we can reduce the $n$-variable equation to an $(n-1)$-variable equation. Let $d_1 = \gcd(a_1, a_2)$. According to Bézout's identity, the set of all values $a_1x_1 + a_2x_2$ is exactly the set of all multiples of $d_1$. Therefore, we can first solve the $(n-1)$-variable linear Diophantine equation:

$$
d_1y_1 + a_3x_3 + a_4x_4 + \cdots + a_nx_n = b.
$$

Let its general solution be

$$
\begin{aligned}
y_1 &= y_1^\circ + \sum_{k=2}^{n-1}t_ky_1^{(k)}, \\
x_i &= x_i^\circ + \sum_{k=2}^{n-1}t_kx_i^{(k)},\quad i=3,\cdots,n.
\end{aligned}
$$

Let $(x_1^*, x_2^*)$ be a particular solution to $a_1x_1 + a_2x_2 = d_1$. Based on the discussion in the previous section, the general solution to the two-variable equation $a_1x_1 + a_2x_2 = d_1y_1$ is

$$
x_1 = x_1^*y_1 + t_1\dfrac{a_2}{d_1},~x_2 = x_2^*y_1 - t_1\dfrac{a_1}{d_1}.
$$

Substituting the expression for $y_1$, we obtain the general solution to the original equation

$$
\begin{aligned}
x_1 &= x_1^*y_1^\circ + t_1\dfrac{a_2}{d_1} + \sum_{k=2}^{n-1}t_kx_1^*y_1^{(k)}, \\
x_2 &= x_2^*y_1^\circ - t_1\dfrac{a_1}{d_1} + \sum_{k=2}^{n-1}t_kx_2^*y_1^{(k)}, \\
x_i &= x_i^\circ + \sum_{k=2}^{n-1}t_kx_i^{(k)},\quad i=3,\cdots,n.
\end{aligned}
$$

## Frobenius Coin Problem

Bézout's identity gives the necessary and sufficient condition for an integer to be expressed as a linear combination of several integers. Closely related to this is the **Frobenius coin problem**:

-   If there are several coin denominations $a_1, a_2, \dots, a_n$ such that $\gcd(a_1, a_2, \dots, a_n) = 1$, what is the largest integer that cannot be formed by these coins?

This is also investigating when an integer $k$ can be expressed in the form $a_1x_1 + a_2x_2 + \dots + a_nx_n$. In Bézout's identity, $x_i$ can be any integer, whereas in the Frobenius coin problem, $x_i$ must be a natural number.

The case with only one coin is trivial, as we must have $a_1=1$, and all natural numbers can be represented. The case $n>2$ is quite complex, so this section only discusses the case $n=2$.

### Sylvester's Theorem

In 1882, Sylvester completely solved the Frobenius coin problem for $n=2$:

???+ note "Theorem (Sylvester)"
    For coprime positive integers $a_1, a_2$, the largest integer that cannot be written as $a_1x_1 + a_2x_2$ ($x_1, x_2 \in \mathbf N$) is $C = a_1a_2 - a_1 - a_2$. Furthermore, for any $k \in \mathbf Z$, exactly one of the integers $k$ and $C-k$ can be written in this form.

For convenience, we call an integer that can be written in the form $a_1x_1 + a_2x_2$ ($x_1, x_2 \in \mathbf N$) **representable**.

??? note "Proof 1"
    Since $a_1, a_2$ are coprime, for any integer $k$, the equation $a_1x_1 + a_2x_2 = k$ always has solutions, with the general solution
    
    $$
    (x_1,x_2) = (x_1^\circ + ta_2, x_2^\circ - ta_1).\quad(t\in\mathbf Z)
    $$
    
    Let $t$ be the quotient of $x_2^\circ$ divided by $a_1$. Then the remainder $x_2 = x_2^\circ - ta_1$ lies between $0$ and $a_1-1$. Consider the solution $(x_1, x_2)$ obtained this way. Since $x_2$ is the smallest non-negative integer it can take, $k$ is representable if and only if $x_1 \ge 0$.
    
    **Step 1**: Prove that all integers greater than $C$ are representable.
    
    When $k > C$, we have
    
    $$
    a_1x_1 = k - a_2x_2 > C - a_2(a_1-1) = -a_1.
    $$
    
    So $x_1 > -1$, which means $x_1 \ge 0$. This shows that $(x_1, x_2)$ is a solution in natural numbers. Thus, $k$ can be written in the required form.
    
    **Step 2**: Prove that $C$ is not representable. Consequently, $C$ is the largest non-representable integer, and $k$ and $C-k$ are not both representable.
    
    Proof by contradiction. Suppose $C$ is representable, i.e., there exist $x_1, x_2 \in \mathbf N$ such that $a_1x_1 + a_2x_2 = C$. Substituting the expression for $C$, we get
    
    $$
    a_1a_2 = a_1(x_1+1) + a_2(x_2+1).
    $$
    
    Therefore, $a_2 \mid (x_1+1)$ and $a_1 \mid (x_2+1)$. Since $x_1+1, x_2+1$ are positive, we have
    
    $$
    a_1a_2 \ge a_1a_2 + a_2a_1 = 2a_1a_2.
    $$
    
    This is a contradiction. Thus, $C$ is not representable. Combined with Step 1, it is the largest non-representable integer.
    
    If both $k$ and $C-k$ were representable, adding their coefficients would yield a representation for $C$, which contradicts the fact that $C$ is not representable. Thus, at most one of $k$ and $C-k$ is representable.
    
    **Step 3**: Prove that if $k$ is not representable, then $C-k$ must be representable.
    
    Let $(x_1, x_2)$ be the integer solution to $a_1x_1 + a_2x_2 = k$ as defined earlier. We have already shown that $k$ is not representable if and only if $x_1 < 0$. Therefore,
    
    $$
    C - k = a_1a_2 - a_1 - a_2 - a_1x_1 - a_2x_2 = a_1(-1-x_1) + a_2(a_1-1-x_2).
    $$
    
    where $-1-x_1$ and $a_1-1-x_2$ are non-negative integers, so $C-k$ is representable.

??? note "Proof 2"
    Here we only prove that $C = a_1a_2 - a_1 - a_2$ is the largest non-representable integer; the rest of the proof is similar to Proof 1.
    
    Consider the smallest representable natural number in each residue class modulo $a_2$. Since different natural numbers in the same residue class can be transformed into each other by adding or subtracting multiples of $a_2$, we only need to consider the possibility of adding or subtracting $a_1$ when discussing the smallest representable number. Since $a_1$ and $a_2$ are coprime, the smallest representable natural number in each residue class is exactly a multiple of $a_1$:
    
    $$
    0,~a_1,~2a_1,~\cdots,~(a_2-1)a_1.
    $$
    
    Therefore, the largest non-representable number is
    
    $$
    \max_{0\le i < a_2} ia_1 - a_2 = (a_2-1)a_1 - a_2 = C.
    $$

### Geometric Interpretation

View the equation $a_1x_1 + a_2x_2 = k$ as a line. Then $k$ is representable if and only if this line passes through at least one lattice point in the first quadrant (including the axes). When $k < a_1a_2$, this line passes through at most one lattice point in the first quadrant. Therefore, for $0 \le k < a_1a_2$, the integer $k$ is representable if and only if the line passes through exactly one lattice point in the first quadrant.

Thus, for $k < a_1a_2$, the number of representable natural numbers less than or equal to $k$ is exactly equal to the number of lattice points under the line $a_1x_1 + a_2x_2 = k$ in the first quadrant (including points on the boundary). This quantity is equal to

$$
\sum_{i=0}^{\lfloor k / a_1 \rfloor} \left(\left\lfloor\dfrac{k-ia_1}{a_2}\right\rfloor+1\right).
$$

This is the classic problem of counting lattice points under a line, which can be solved in $O(\log \min\{a_1, a_2, k\})$ time using the [Euclidean-like algorithm](./euclidean.md#euclidean-like-algorithm).

### Practice Problems

-   [Luogu P3951 NOIP2017 Senior Group: Xiao Kai's Doubt / Lanqiao Cup 2013 Provincial: Unpurchasable Amount](https://www.luogu.com.cn/problem/P3951)
