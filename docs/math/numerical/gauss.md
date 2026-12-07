author: StudyingFather, CCXXXI, Chrogeek, ChungZH, countercurrent-time, Early0v0, Enter-tainer, GavinZhengOI, Great-designer, H-J-Granger, henrytbtrue, HeRaNO, huayucaiji, iamtwz, Ir1d, ksyx, MegaOwIer, NachtgeistW, P-Y-Y, qwqAutomaton, shuzhouliu, shuzhouliu-bot, Siger Young, sshwy, SukkaW, Tiphereth-A, tsentau, WhenMelancholy, Xeonacid, Yukimaikoriya, Zhoier, zyj-111, qute-firefly-26710-zjyjoe-lg-592080

## Introduction

Gaussian elimination is a classical algorithm for solving systems of linear equations. It holds an important position and value in contemporary mathematics and is a crucial component of linear algebra curricula.

Gaussian elimination transforms the augmented matrix into row echelon form using elementary row operations, and then solves the system via back-substitution. Gauss–Jordan elimination goes a step further by turning the pivots into $1$ and eliminating all other non-zero elements in the pivot columns, thereby reducing the augmented matrix into reduced row echelon form. The two methods are closely related, but their elimination processes and resulting matrix forms differ.

Beyond solving systems of linear equations, Gaussian elimination can also be used for determinant calculation, matrix inversion, and various other computer and engineering applications.

## Elimination Method and the Concept of Gaussian Elimination

### Definition

The elimination method expresses the unknown in one equation of a system in terms of an algebraic expression containing another unknown and substitutes it into another equation, thereby eliminating one unknown and obtaining a solution; or it multiplies an equation by a certain constant and adds it to another equation to achieve the elimination of an unknown. The elimination method is mainly used for solving systems of two linear equations with two variables.

### Explanation

Example 1: Use the elimination method to solve a system of two linear equations with two variables:

$$
\begin{cases}
4x+y&=100 \\
x-y&=100
\end{cases}
$$

Solution: Adding the two equations of the system to eliminate $y$, we get:

$$
5x = 200
$$

Solving for $x$:

$$
x = 40
$$

Substituting $x = 40$ into the second equation of the system gives:

$$
y = -60
$$

### Core Principles of the Elimination Method

The core principles of the elimination method are as follows:

-   Swapping two equations does not change the solution set;

-   Multiplying an equation by a non-zero number $k$ does not change the solution set;

-   Adding a multiple $k$ of one equation to another equation does not change the solution set.

### Conceptual Ideation of Gaussian Elimination

The German mathematician Gauss analyzed the elimination method and drew the following conclusions:

-   In the elimination method, what participates in calculations and changes are the coefficients of the variables in the equations;

-   The variables themselves do not participate in calculations and do not change;

-   The positions of the coefficients can be used to represent the variables, thereby omitting the variables;

-   By simplifying and omitting the variables during calculation, the solutions of the equations remain unchanged.

Building on these ideas, Gaussian elimination transforms the augmented matrix of a system of equations into row echelon form through elementary row operations. If a row with all zero coefficients and a non-zero constant term appears, the system has no solution; otherwise, free variables can be chosen, and the remaining variables can be found via back-substitution to obtain the general solution of the system. If we further eliminate the non-zero elements above the pivots and scale the pivots to $1$ to obtain the reduced row echelon form, we are using Gauss–Jordan elimination.

## The Five-Step Method for Gauss–Jordan Elimination

## Explanation

Below, the process of solving a solvable system of linear equations using Gauss–Jordan elimination is divided into five steps:

1.  Transform the augmented matrix into reduced row echelon form using elementary row operations;

2.  Restore the system of linear equations;

3.  Solve for the leading variables;

4.  Supplement the free variables;

5.  Express the general solution of the system in column form.

We illustrate the operation of the algorithm further using an example.

## Algorithm

Example 2: Use the five steps of Gauss–Jordan elimination to solve the system of linear equations:

$$
\begin{cases}
2x_1+5x_3+6x_4&=9 \\
x_3+x_4&=-4 \\
2x_3+2x_4&=-8
\end{cases}
$$

### Transform Augmented Matrix via Elementary (Row) Operations to Reduced Row Echelon Form

The augmented matrix is a new matrix formed by combining the coefficient matrix $A$ of the system of equations with the column of constants $b$, denoted as $(A \mid b)$. Using an augmented matrix allows us to omit the variables and represent them by the positions of their coefficients. Below, we use Gauss–Jordan elimination to convert the augmented matrix into reduced row echelon form. The vertical bar in the augmented matrix separates the coefficient matrix from the constant column, representing the equals sign.

$$
\left(\begin{matrix}
2 & 0 & 5 & 6 \\
0 & 0 & 1 & 1 \\
0 & 0 & 2 & 2
\end{matrix} \middle|
\begin{matrix}
9 \\
-4 \\
-8
\end{matrix} \right)
$$

$$
\xrightarrow{r_3-2r_2}
\left(\begin{matrix}
2 & 0 & 5 & 6 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0
\end{matrix} \middle|
\begin{matrix}
9 \\
-4 \\
0
\end{matrix} \right)
$$

Converted to row echelon form

$$
\xrightarrow{\frac{r_1}{2}}
\left(\begin{matrix}
1 & 0 & 2.5 & 3 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0
\end{matrix} \middle|
\begin{matrix}
4.5 \\
-4 \\
0
\end{matrix} \right)
$$

$$
\xrightarrow{r_1-r_2 \times 2.5}
\left(\begin{matrix}
1 & 0 & 0 & 0.5 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 0
\end{matrix} \middle|
\begin{matrix}
14.5 \\
-4 \\
0
\end{matrix} \right)
$$

Converted to reduced row echelon form

### Restore the System of Linear Equations

$$
\begin{cases}
x_1+0.5x_4 &= 14.5\\
x_3+x_4 &= -4 \\
\end{cases}
$$

???+ note "Explanation"
    Restoring the system of linear equations means rewriting the reduced row echelon form back into a system of linear equations: supplying the corresponding variables to the coefficients at each position and restoring the middle vertical bar to an equals sign.

### Solve for the Leading Variables

$$
\begin{cases}
x_1 = -0.5x_4+14.5\notag \\
x_3 = -x_4-4\notag
\end{cases}
$$

???+ note "Explanation"
    This step expresses the first variable of each equation in the restored linear system in terms of other quantities, such as the first variables $x_1$ and $x_3$ in the two equations of the system.

### Supplement the Free Variables

$$
\begin{cases}
x_1 = -0.5x_4+14.5 \\
x_2 = x_2 \\
x_3 = -x_4-4 \\
x_4 = x_4
\end{cases}
$$

???+ note "Explanation"
    Step 3 solves for $x_1$ and $x_3$, which indicates that the remaining variables $x_2$ and $x_4$ are not constrained by the system of equations and are free variables that can take any value. Therefore, we append $x_2 = x_2, x_4 = x_4$ to the solution from Step 3: free variables are unconstrained and simply equal themselves.

### Express the General Solution of the System in Column Form

$$
\begin{aligned}
\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix} &=
\begin{pmatrix} 0 \\ 1 \\ 0 \\ 0 \end{pmatrix} x_2+
\begin{pmatrix} -0.5 \\ 0 \\ -1 \\ 1 \end{pmatrix} x_4 +
\begin{pmatrix} 14.5 \\ 0 \\ -4 \\ 0 \end{pmatrix} \\
&= \begin{pmatrix} 0 \\ 1 \\ 0 \\ 0 \end{pmatrix} C_1+
\begin{pmatrix} -0.5 \\ 0 \\ -1 \\ 1 \end{pmatrix} C_2 +
\begin{pmatrix} 14.5 \\ 0 \\ -4 \\ 0 \end{pmatrix}
\end{aligned}
$$

where $C_1$ and $C_2$ are arbitrary constants.

???+ note "Explanation"
    Building upon Step 4, we write the solution as a combination of column vectors. Since $x_2$ and $x_4$ are free variables and can take arbitrary values, we denote them respectively as arbitrary constants $C_1$ and $C_2$ on the right-hand side of the solution, thereby obtaining the general solution of the system.

## Determinant Calculation

### Explanation

The determinant of an $N \times N$ square matrix can be understood as the oriented volume of the geometric body spanned by all its column vectors.

For example:

$$
\begin{vmatrix}
1 & 0 \\
0 & 1 \end{vmatrix} = 1
$$

$$
\begin{vmatrix}
1 & 2 \\
2 & 1 \end{vmatrix} = -3
$$

Determinants have the formula:

$$
\operatorname{det}(A)=\sum_{\sigma \in S_{n}} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} a_{i, \sigma(i)}
$$

where $S_n$ refers to the set of all permutations of length $n$, and $\sigma$ is a permutation. If the number of inversions of $\sigma$ is even, then $\operatorname{sgn}(\sigma) = 1$; otherwise, $\operatorname{sgn}(\sigma) = -1$.

Understanding determinant invariance via the concept of volume is a very straightforward approach:

-   Matrix transposition leaves the determinant unchanged;

-   Swapping matrix rows (or columns) negates the determinant;

-   Adding or subtracting matrix rows (or columns) leaves the determinant unchanged;

-   Multiplying all elements of a matrix row (or column) by a number $k$ scales the determinant proportionally by $k$.

Thus, by applying Gaussian elimination to a matrix using only row swaps and adding multiples of one row to another, we can reduce it to an upper triangular matrix whose determinant is given by the product of its diagonal elements. Its sign can be determined by the number of row swaps performed (if odd, the sign of the determinant should be inverted). Therefore, we can compute the determinant using Gaussian elimination with a time complexity of $O(n^3)$.

Note that if at some point we cannot find a non-zero pivot element in the current column, the algorithm should terminate and return 0.

??? note "Reference Implementation"
    ```cpp
    constexpr double EPS = 1E-9;

    double determinant(std::vector<std::vector<double>> a) {
      int n = a.size();
      double det = 1;
      for (int i = 0; i < n; ++i) {
        int k = i;
        for (int j = i + 1; j < n; ++j)
          if (std::abs(a[j][i]) > std::abs(a[k][i])) k = j;
        if (std::abs(a[k][i]) < EPS) {
          det = 0;
          break;
        }
        std::swap(a[i], a[k]);
        if (i != k) det = -det;
        det *= a[i][i];
        for (int j = i + 1; j < n; ++j) {
          double factor = a[j][i] / a[i][i];
          a[j][i] = 0;
          for (int k = i + 1; k < n; ++k) a[j][k] -= factor * a[i][k];
        }
      }
      return det;
    }
    ```

## Matrix Inversion

For a square matrix $A$, if there exists a square matrix $A^{-1}$ such that $A \times A^{-1} = A^{-1} \times A = I$, then matrix $A$ is said to be invertible, and $A^{-1}$ is called its inverse matrix.

Given an $n$-th order square matrix $A$, the method to find its inverse matrix is as follows:

1.  Construct an $n \times 2n$ matrix $(A, I_n)$;
2.  Use Gauss–Jordan elimination to reduce it to the reduced row echelon form $(I_n, A^{-1})$, from which the inverse matrix $A^{-1}$ of $A$ can be obtained. If the left half of the final reduced row echelon form is not the identity matrix $I_n$, then matrix $A$ is not invertible.

The proof of correctness for this method requires considerable background in linear algebra and is omitted here due to space limitations. Interested readers may consult relevant literature.

## Extended Gaussian Elimination

Let $A$ be an $m \times n$ matrix over a field $\mathbb{F}$. Similar to the approach for matrix inversion, construct an $m \times (m+n)$ matrix $(A \mid I_m)$. Let the result of Gaussian elimination on $A$ be $B$, then:

$$
(A \mid I_m) \longrightarrow (B \mid X), \qquad B = XA.
$$

Here, the $m$-th order invertible square matrix $X$ records the row operations performed during the elimination process. Some literature [^shoup] refers to this as **extended Gaussian elimination**. When $A$ is an invertible square matrix and $B = I_n$, we have $X = A^{-1}$.

Let $r = \operatorname{rank}(A)$. At this point, the first $r$ rows of $B$ are non-zero, and the remaining $m-r$ rows are all $0$. Using $B$ and $X$, we can simultaneously find a basis for both the right null space and the left null space of $A$.

The **right null space** of $A$ is the solution space of the homogeneous system $Av = 0$, where $v \in \mathbb{F}^n$ is a column vector. Since $X$ is invertible, $Av = 0$ is equivalent to $Bv = 0$, so a basis for the right null space can be obtained directly.

Let the pivot columns of $B$ be $p_1, p_2, \ldots, p_r$, and the non-pivot columns (corresponding to free variables) be $q_1, q_2, \ldots, q_{n-r}$. For each $1 \le j \le n-r$, set the $q_j$-th variable to $1$ and all other free variables to $0$, yielding a solution vector $v^{(j)}$:

$$
v^{(j)}_{q_k} = \begin{cases}
1, & k = j, \\
0, & k \ne j,
\end{cases}
\qquad
v^{(j)}_{p_i} = -B_{i,q_j} \quad (1 \le i \le r).
$$

These vectors are linearly independent and span the entire right null space; hence $v^{(1)}, \ldots, v^{(n-r)}$ form a basis for the right null space, and the dimension of the right null space is $n-r$. [^mit-nullspace]

The **left null space** of $A$ is the space of column vectors $u \in \mathbb{F}^m$ satisfying $u^TA = 0$, which is also the right null space of $A^T$. Denote the $i$-th row of $X$ as $X_{i,*}$. From $B = XA$, it follows that for $r < i \le m$:

$$
X_{i,*} A = B_{i,*} = 0.
$$

Therefore, the transposes of the last $m-r$ rows of $X$ all belong to the left null space of $A$. Moreover, since the rows of $X$ are linearly independent and the dimension of the left null space is $m-r$, these transposed rows form precisely a basis for the left null space [^shoup] [^mit-left-nullspace].

Additionally, if only the left null space is needed, it suffices to reduce $A$ merely to row echelon form.

## Solving XOR Equations via Gauss–Jordan Elimination

XOR equations refer to systems of the form:

$$
\begin{cases}
a_{1,1}x_1 \oplus a_{1,2}x_2 \oplus \cdots \oplus a_{1,n}x_n &= b_1\\
a_{2,1}x_1 \oplus a_{2,2}x_2 \oplus \cdots \oplus a_{2,n}x_n &= b_2\\
\cdots &\cdots \\ a_{m,1}x_1 \oplus a_{m,2}x_2 \oplus \cdots \oplus a_{m,n}x_n &= b_m
\end{cases}
$$

where $\oplus$ denotes "bitwise exclusive OR" (i.e., `xor` or `^` in C++), and all coefficients/constants in the equations (i.e., $a_{i,j}$ and $b_i$) are either $0$ or $1$.

Since "exclusive OR" satisfies associativity and commutativity, we can solve the system step by step using Gaussian elimination. It is worth noting that "XOR elimination" rather than "addition/subtraction elimination" should be used during elimination, and there is no need to change coefficients through multiplication or division (since all coefficients are already $0$ and $1$).

Notice that the augmented matrix of an XOR system of equations is a binary matrix ($01$ matrix, containing only $0$ and $1$), so it can be optimized using C++'s `std::bitset`, reducing the time complexity to $O(\frac{n^2m}{\omega})$, where $n$ is the number of variables, $m$ is the number of equations, and $\omega$ is typically $32$ (depending on the machine architecture).

??? note "Reference Implementation"
    ```cpp
    std::bitset<1010> matrix[2010];  // Augmented matrix, position 0 is the constant

    // n is the number of variables, m is the number of equations, returns the solution
    // Multiple/no solutions return an empty vector
    std::vector<bool> GaussJordanElimination(int n, int m) {
      for (int i = 1; i <= n; i++) {
        int cur = i;
        while (cur <= m && !matrix[cur].test(i)) cur++;
        if (cur > m) return std::vector<bool>(0);
        if (cur != i) swap(matrix[cur], matrix[i]);
        for (int j = 1; j <= m; j++)
          if (i != j && matrix[j].test(i)) matrix[j] ^= matrix[i];
      }
      // No solution if remaining row coefficients are 0 and constant is non-zero
      for (int i = n + 1; i <= m; i++)
        if (matrix[i].test(0)) return std::vector<bool>(0);
      std::vector<bool> ans(n + 1);
      for (int i = 1; i <= n; i++) ans[i] = matrix[i].test(0);
      return ans;
    }
    ```

## Practice Problems

-   [Codeforces - Wizards and Numbers](http://codeforces.com/contest/167/problem/E)
-   [Luogu - SDOI2010 Alien Millipedes](https://www.luogu.com.cn/problem/P2447)

## References and Notes

[^shoup]: Victor Shoup. [A Computational Introduction to Number Theory and Algebra](https://www.shoup.net/ntb/ntb-v1.pdf). Cambridge University Press, 2005.

[^mit-nullspace]: MIT OpenCourseWare. [Solving Ax = 0: Pivot Variables, Special Solutions](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/dddb31dfe72d2e2e2fd09e74713b7775_MIT18_06SCF11_Ses1.7sum.pdf#page=2). 18.06SC Linear Algebra, Fall 2011.

[^mit-left-nullspace]: MIT OpenCourseWare. [The Four Fundamental Subspaces](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/62a9db9eeab190694d40afe4734068ca_MIT18_06SCF11_Ses1.10sum.pdf#page=2). 18.06SC Linear Algebra, Fall 2011.
