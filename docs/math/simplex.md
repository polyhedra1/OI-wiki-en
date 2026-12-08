Prerequisite Knowledge: [Linear Programming Basics](./linear-programming.md)

## Introduction

In competitive programming, the simplex method is frequently used to solve linear programming problems. However, because most linear programming problems encountered in competitive programming have more specialized structures that can often be transformed into network flow problems, the simplex method is not commonly used, nor is its efficiency comparable to algorithms specifically designed for network flow problems.

## Basic Concepts

Suppose we want to solve a [standard form](./linear-programming.md#standard-form) linear programming problem with $n$ decision variables and $m+n$ constraints:

$$
\begin{aligned}
\min_{x}\; & z = c^Tx \\
\text{subject to }& Ax = b, \\
& x \ge 0.
\end{aligned}
$$

Without loss of generality, assume that the system of linear equations determined by these $m$ equality constraints has a solution, and $A$ has full rank, so $\operatorname{rank}A = m \le n$.

### An Example

Before formally describing the steps of the simplex method, this section first examines a concrete example for easier understanding.

???+ example "Example"
    Consider the linear programming problem
    
    $$
    \begin{aligned}
    \max\; & 10 x_1 + 12 x_2 + 12 x_3 \\
    \text{subject to } & x_1 + 2 x_2 + 2x_3 \le 20, \\
    & 2x_1 + x_2 + 2x_3 \le 20, \\
    & 2x_1 + 2x_2 + x_3 \le 20,\\
    & x_1,x_2,x_3 \ge 0.
    \end{aligned}
    $$
    
    By adding slack variables, we obtain its standard form:
    
    $$
    \begin{aligned}
    \min\; & -10 x_1 - 12 x_2 - 12 x_3 \\
    \text{subject to } & x_1 + 2 x_2 + 2x_3 + x_4 = 20, \\
    & 2x_1 + x_2 + 2x_3 + x_5 = 20, \\
    & 2x_1 + 2x_2 + x_3 + x_6 = 20,\\
    & x_1,x_2,x_3,x_4,x_5,x_6 \ge 0.
    \end{aligned}
    $$
    
    Observing the equality constraints of this problem, they essentially express the variables $x_4, x_5, x_6$ in terms of the variables $x_1, x_2, x_3$. Slightly rearranging the original problem, we get
    
    $$
    \begin{array}{rrrrrr}
    \min_{x_i\ge 0}  &  z  = &  0 &  -10x_1 &  -12x_2 &  -12x_3\;\\
    \text{subject to}& x_4 = & 20 &    -x_1 &   -2x_2 &   -2x_3, \\
                & x_5 = & 20 &   -2x_1 &    -x_2 &   -2x_3, \\
                & x_6 = & 20 &   -2x_1 &   -2x_2 &    -x_3. \\
    \end{array}
    $$
    
    From this form, it can be clearly seen that by setting $x_1=x_2=x_3=0$, we can obtain a feasible solution to the original problem:
    
    $$
    x = (0,0,0,20,20,20)^T.
    $$
    
    and its corresponding objective value is $z=0$. For convenience of description, the variables set to zero ($x_1, x_2, x_3$) are called **non-basic variables**, and the remaining variables ($x_4, x_5, x_6$) are called **basic variables**.
    
    This feasible solution is obviously not optimal. By appropriately increasing the values of $x_1, x_2, x_3$ such that $x_4, x_5, x_6$ remain non-negative, the solution remains feasible. Moreover, because the coefficients of $x_1, x_2, x_3$ in the objective function are strictly negative, increasing their values will definitely decrease the objective value. For instance, we can choose to increase the value of $x_1$. To decrease the objective value as much as possible, we need to increase $x_1$ as much as possible. However, to ensure that the solution remains feasible, we must guarantee that $x_4, x_5, x_6 \ge 0$. Therefore, $x_1$ can be increased at most to
    
    $$
    \min\left\{\dfrac{20}{1},\dfrac{20}{2},\dfrac{20}{2}\right\} = 10.
    $$
    
    At this point, the feasible solution becomes
    
    $$
    x = (10,0,0,10,0,0)^T.
    $$
    
    Since $x_1$ has become a basic variable, in order to return to the initial situation (where three basic variables are expressed by three non-basic variables), we need to choose a new non-basic variable. Because $x_5$ and $x_6$ are both zero, we can choose either of them as a non-basic variable and set it to zero. Let us choose $x_5$ as the non-basic variable. Furthermore, substituting
    
    $$
    x_1 = 10 - 0.5x_5 - 0.5x_2 - x_3
    $$
    
    into the original problem, we can rewrite the original problem as
    
    $$
    \begin{array}{rrrrrr}
    \min_{x_i\ge 0}  &   z = &-100&   +5x_5 &   -7x_2 &   -2x_3\;\\
    \text{subject to}& x_4 = & 10 & +0.5x_5 & -1.5x_2 &    -x_3, \\
                & x_1 = & 10 & -0.5x_5 & -0.5x_2 &    -x_3, \\
                & x_6 = &  0 &    +x_5 &    -x_2 &    +x_3. \\
    \end{array}
    $$
    
    This brings us back to the initial form.
    
    Let us continue to observe the current objective function. The coefficient of the non-basic variable $x_3$ is still negative. We can consider increasing the value of $x_3$. To ensure $x_4, x_1, x_6 \ge 0$, the variable $x_3$ can only be increased at most to
    
    $$
    \min\left\{\dfrac{10}{1},\dfrac{10}{1}\right\} = 10.
    $$
    
    Notice that because the coefficient of $x_3$ in the expression for $x_6$ is positive, no matter how much $x_3$ is increased, $x_6$ will never become negative. This is why there are only two terms in the curly braces this time. Because $x_4$ and $x_1$ both become zero when $x_3$ increases to $10$, we can arbitrarily choose either of them as the new non-basic variable. Let us choose $x_4$. We can then substitute
    
    $$
    x_3 = 10 + 0.5x_5 - 1.5x_2 - x_4
    $$
    
    into the above problem, transforming it into
    
    $$
    \begin{array}{rrrrrr}
    \min_{x_i\ge 0}  &   z = &-120&   +4x_5 &   -4x_2 &   +2x_4\;\\
    \text{subject to}& x_3 = & 10 & +0.5x_5 & -1.5x_2 &    -x_4, \\
                & x_1 = &  0 &    -x_5 &    +x_2 &    +x_4, \\
                & x_6 = & 10 & +1.5x_5 & -2.5x_2 &    -x_4. \\
    \end{array}
    $$
    
    By simply substituting $x_5=x_2=x_4=0$, we can read off the current feasible solution from this form as
    
    $$
    x = (0,0,10,0,0,10)^T,
    $$
    
    and its corresponding objective value is $z=-120$.
    
    Repeating the previous operation. Since the coefficient of $x_2$ is negative, we can increase its value; but to keep $x_3$ and $x_6$ non-negative, it can only be increased to
    
    $$
    \min\left\{\dfrac{10}{1.5},\dfrac{10}{2.5}\right\} = 4.
    $$
    
    Because the minimum in the curly braces occurs in the expression for variable $x_6$, it will become zero when $x_2=4$. Substituting the expression
    
    $$
    x_2 = 4 + 0.6x_5 - 0.4x_6 - 0.4x_4
    $$
    
    into the above problem, we can rewrite the original problem as
    
    $$
    \begin{array}{rrrrrr}
    \min_{x_i\ge 0}  &   z = &-136& +1.6x_5 & +1.6x_6 & +3.6x_4\;\\
    \text{subject to}& x_3 = &  4 & -0.4x_5 & +0.6x_6 & -0.4x_4, \\
                & x_1 = &  4 & -0.4x_5 & -0.4x_6 & +0.6x_4, \\
                & x_2 = &  4 & +0.6x_5 & -0.4x_6 & -0.4x_4. \\
    \end{array}
    $$
    
    Still setting the non-basic variables $x_5, x_6, x_4$ to zero, we obtain the current feasible solution:
    
    $$
    x = (4,4,4,0,0,0)^T.
    $$
    
    with the corresponding objective value $z=-136$.
    
    Since the coefficients of all non-basic variables in the objective function are positive, we cannot continue the aforementioned process to improve the objective function. Therefore, the current feasible solution is the optimal solution. The algorithm terminates.

In this example, the algorithm starts from an initial feasible solution and continuously improves the objective function until no further improvement is possible. This is the basic idea of the simplex method.

### Basic Feasible Solutions

Since $A$ has full rank, we can always choose a subset $B \subseteq \{1, 2, \cdots, n\}$ of size $m$ such that $A_B$ is an invertible square matrix. Consequently, $x_B$ can be expressed in terms of the remaining variables $x_N$:

$$
x_B = A_B^{-1}b - A_B^{-1}A_Nx_N.
$$

where $N = \{1, 2, \cdots, n\} \setminus B$, matrices $A_B, A_N$ are the submatrices of $A$ formed by columns with indices in $B$ and $N$ respectively, and vectors $x_B, x_N$ are the subvectors of $x$ formed by components with indices in $B$ and $N$ respectively. If $i \in B$, $x_i$ is called a **basic variable**; otherwise, $x_i$ is called a **non-basic variable**. The set of all basic variables is called a **basis**, and in this article, it is represented by the corresponding index set $B$.

???+ tip "Basis"
    The term "basis" can be understood from the perspective of linear algebra. Let $V$ be the linear space spanned by all column vectors of $A$. Then the column vectors corresponding to the basis $B$ form a basis of the space $V$.

In the expression for the basic variables $x_B$, setting $x_N = 0$ gives a solution to the entire system of equality constraints [^notation]:

$$
x = (x_B,x_N) = (A_B^{-1}b,0).
$$

A solution obtained in this manner is called a **basic solution** of the linear programming problem. If it also satisfies all non-negativity constraints, i.e., $x \ge 0$, then it is also a feasible solution of the original problem, called a **basic feasible solution (BFS)**. During the iterations of the simplex method, the current solution must always be maintained as a basic feasible solution.

### Pivoting

Each iteration of the simplex method is called a **pivoting** step. Result-wise, each pivot always removes an old basic variable and adds a new basic variable, thereby improving the objective value.

???+ tip "Pivoting"
    The term "pivoting" can also be understood from linear algebra. As mentioned above, the column vectors corresponding to the basis $B$ form a basis of space $V$, which also correspond to a set of coordinate axes of space $V$ under the representation of that basis. Therefore, the pivoting process is the process of rotating a certain coordinate axis to a new position.

To determine which basic variable needs to be added, the objective function can be expressed in terms of non-basic variables as:

$$
\begin{aligned}
c^Tx &= c^T_Bx_B + c^T_Nx_N \\
&= c_B^TA_B^{-1}b + (c_N^T - c_B^TA_B^{-1}A_N)x_N.
\end{aligned}
$$

Setting $x_N = 0$, we get the objective value $z = c_B^T A_B^{-1} b$ at the current basic feasible solution. The coefficients of the second term in the expression represent the change in the objective function when $x_N$ changes:

$$
\tilde c_N = \dfrac{\partial z}{\partial x_N} = c_N - A_N^T(A_B^{-1})^Tc_B.
$$

Noting that $c_B - A_B^T (A_B^{-1})^T c_B = 0$, we can denote the vector

$$
\tilde c = (\tilde c_B^T,\tilde c_N^T)^T = c - A^T(A_B^{-1})^Tc_B
$$

as the **reduced cost** of the linear programming problem at the basic feasible solution $x$. A component $\tilde{c}_i < 0$ indicates that increasing the value of variable $x_i$ can improve the objective function of the original problem. Such a variable must be a non-basic variable, and it is called the **entering variable** for the current pivot, because after the pivot, $x_i$ will become a basic variable and is no longer constantly set to zero (though it may still equal zero).

After selecting the entering variable, we also need to choose the old basic variable to be removed. To this end, we only need to determine which existing basic variable becomes zero first while increasing $x_i$. Substituting $x_N = (x_i, x_{N \setminus \{i\}}) = (x_i, 0)$ into the expression for $x_B$, we obtain:

$$
x_B = A_B^{-1}b - A_B^{-1}A_ix_i.
$$

Therefore, the maximum amount by which $x_i$ can be increased is equal to

$$
\theta = \min\left\{\dfrac{(A_B^{-1}b)_j}{(A_B^{-1}A_i)_j}:(A_B^{-1}A_i)_j>0\right\}.
$$

The variable that becomes zero first is the basic variable $x_{B_j}$ corresponding to the index $j$ that minimizes this expression. It is also the "bottleneck" in the process of increasing $x_i$ — continuing to increase $x_i$ would make $x_{B_j}$ negative. This variable is the **leaving variable** of the current pivot. The method for determining the leaving variable is called the **minimum ratio test**.

Let the entering variable be $x_i$ and the leaving variable be $x_{i'}$. After the pivot, the basic variables are $x_{B \setminus \{i'\} \cup \{i\}}$, and the non-basic variables are $x_{N \setminus \{i\} \cup \{i'\}}$ .

### Termination Conditions

The simplex method starts from an initial basic feasible solution and continuously performs pivot operations. The discussion of pivot operations in the previous section was incomplete as it ignored some special cases. Some special cases correspond to the termination of the algorithm, while others require additional handling.

First, an entering variable may not exist, which means $\tilde c\ge 0$. At this point, there is no way to further improve the optimal value, indicating that the current basic feasible solution is already the optimal solution, and the algorithm terminates. To rigorously prove this, one needs to use [Complementary Slackness Conditions](./linear-programming.md#complementary-slackness-conditions). Let $y=(A_B^{-1})^Tc_B$. Notice that throughout the entire algorithm, $x$ is always maintained as a feasible solution, and the complementary slackness conditions hold, i.e.,

$$
x^T(c-A^Ty) = \tilde c^Tx = \tilde c_B^Tx_B + \tilde c_N^Tx_N = 0.
$$

Therefore, we only need $y$ to be a feasible solution to the dual problem, i.e., $A^Ty\le c$, to conclude that $x$ and $y$ are the optimal solutions to the primal and dual problems, respectively. This condition is precisely $\tilde c\ge 0$, meaning no entering variable exists.

???+ tip "Shadow Prices"
    The vector $y=(A_B^{-1})^Tc_B$ is often called the **dual vector**. When the basic feasible solution corresponding to $B$ is the optimal solution of the primal problem, the vector $y$ is the optimal solution of the dual problem. Therefore, when solving for the optimal solution of the primal problem using the simplex method, the optimal solution of the dual problem is also obtained. Because the vector $y$ represents the partial derivatives of the current value with respect to the constraint constants, i.e.,
    
    $$
    \dfrac{\partial(c^Tx)}{\partial b} = (A_B^{-1})^Tc_B = y,
    $$
    
    it is also called the **shadow price**.

Second, a leaving variable may not exist, which means $A_B^{-1}A_i\le 0$. At this point, the pivot process has no "bottleneck" whatsoever. In other words, the objective function can be continuously improved by increasing the value of $x_i$, driving it towards $-\infty$. This indicates that the given linear programming problem is unbounded, and the algorithm terminates.

Finally, the selection of the entering and leaving variables may not be unique. Inappropriate selection methods can lead to excessive pivoting, or even cause the algorithm to fall into an infinite loop and fail to terminate properly. Handling this type of situation is slightly more complex and requires the application of certain [Pivot Rules](#pivot-rules) to prevent cycling and reduce the number of pivots.

### Simplex Tableau

In the actual implementation of the pivot process, one only needs to maintain the coefficient matrix of the linear programming problem after each pivot:

$$
\tilde T_B = 
\begin{pmatrix}
-z_B & \tilde c^T_N \\
x_B & A_B^{-1}A_N
\end{pmatrix}
=
\begin{pmatrix}
-c_B^TA_B^{-1}b & c_N^T - c_B^TA_B^{-1}A_N \\
A_B^{-1}b & A_B^{-1}A_N 
\end{pmatrix}.
$$

This corresponds to the linear programming problem:

$$
\begin{array}{rrrr}
\min_{x\ge 0}    &       & c_B^TA_B^{-1}b & + \tilde c_N^Tx_N\; \\
\text{subject to}& x_B = & A_B^{-1}b      & - A_B^{-1}A_Nx_N.
\end{array}
$$

The matrix $\tilde T_B$ is called the **condensed simplex tableau** of the linear programming problem relative to the basis $B$. The top-left corner $(\tilde T_B)_{00}$ of the tableau is the (negated) value of the current solution, the quantities $(\tilde T_B)_{0i}$ in row $0$ and column $i$ are the reduced costs of the $i$-th nonbasic variable $x_{N_i}$, the quantities $(\tilde T_B)_{j0}$ in row $j$ and column $0$ are the values of the $j$-th basic variable $x_{B_j}$, and $A_B^{-1}A_N$ consists of the coefficients in the expression of the basic variables $x_B$ in terms of the nonbasic variables $x_N$.

It is easy to see that all information required for pivoting can be directly obtained from the condensed simplex tableau. Specifically, using the condensed simplex tableau, a single pivot consists of the following operations:

1.  Select a column $i=1,\cdots,n-m$ such that $(\tilde T_B)_{0i}<0$. If no such $i$ exists, the current solution is optimal, and the quantity $-(\tilde T_B)_{00}$ is the optimal value.
2.  Select a row $j=1,\cdots,m$ such that $(\tilde T_B)_{ji}>0$ and $(\tilde T_B)_{j0}/(\tilde T_B)_{ji}$ is minimized. If no such $j$ exists, the original problem is unbounded.
3.  Let the variable $x_{N_i}$ enter the basis and the variable $x_{B_j}$ leave the basis, and update the simplex tableau.

Now, let us discuss how to update the simplex tableau concretely. Before updating the simplex tableau, row $j$ represents the equation:

$$
x_{N_i} = \dfrac{(\tilde T_B)_{j0}}{(\tilde T_B)_{ji}} - \dfrac{1}{(\tilde T_B)_{ji}}x_{B_j} - \sum_{i'\neq i}\dfrac{(\tilde T_B)_{ji'}}{(\tilde T_B)_{ji}}x_{N_{i'}}.
$$

To update the simplex tableau, we need to express $x_{N_i}$ in terms of $x_{N\setminus\{N_i\}\cup\{B_j\}}$, which is:

$$
x_{N_i} = \dfrac{(\tilde T_B)_{j0}}{(\tilde T_B)_{ji}} - \dfrac{1}{(\tilde T_B)_{ji}}x_{B_j} - \sum_{i'\neq i}\dfrac{(\tilde T_B)_{ji'}}{(\tilde T_B)_{ji}}x_{N_{i'}}.
$$

Substituting this into the remaining equations, we obtain:

$$
x_{B_{j'}} = \left((\tilde T_B)_{j'0} - (\tilde T_B)_{j'i}\dfrac{(\tilde T_B)_{j0}}{(\tilde T_B)_{ji}}\right) + \dfrac{(\tilde T_B)_{j'i}}{(\tilde T_B)_{ji}}x_{B_j} - \sum_{i'\neq i}\left((\tilde T_B)_{j'i'}-(\tilde T_B)_{j'i}\dfrac{(\tilde T_B)_{ji'}}{(\tilde T_B)_{ji}}\right)x_{N_{i'}}.
$$

Row $0$ is similar, except that the left-hand side of the equation becomes $-z_B$. Although the formulas look complicated, in implementation, it only takes two steps:

1.  Update row $j$: let $\alpha=(\tilde T_B)_{ji}$, set the entry in column $i$ to $1$, and then divide all numbers in the entire row by $\alpha$;
2.  Update rows $j'\neq j$: let $\beta=(\tilde T_B)_{j'i}$, set the entry in column $i$ to $0$, and then subtract $\beta$ times row $j$ from all numbers in the entire row simultaneously.

???+ tip "Simplex Tableau"
    A **simplex tableau** refers to the matrix:
    
    $$
    T_B = 
    \begin{pmatrix}
    -z_B & \tilde c^T \\
    x_B & A_B^{-1}A 
    \end{pmatrix}
    =
    \begin{pmatrix}
    -c_B^TA_B^{-1}b & c^T - c_B^TA_B^{-1}A \\
    A_B^{-1}b & A_B^{-1}A 
    \end{pmatrix}.
    $$
    
    Compared to the condensed simplex tableau, it has $m$ additional columns, corresponding to the $m$ basic variables. Furthermore, the column corresponding to the $j$-th basic variable is always $e_j$, meaning this vector has a value of $1$ only at the $j$-th row and $0$ everywhere else. Because these columns do not provide extra information, they are often omitted when implementing the simplex method, resulting in the condensed simplex tableau.
    
    The steps for updating the simplex tableau can be understood more easily using the full simplex tableau. Since all simplex tableaux $T_B$ can be obtained by left-multiplying the same matrix $T_0$ by a basis-dependent invertible matrix $L_B$, i.e.,
    
    $$
    T_B=
    \begin{pmatrix}
    -c_B^TA_B^{-1}b & c^T - c_B^TA_B^{-1}A \\
    A_B^{-1}b & A_B^{-1}A 
    \end{pmatrix}
    =
    \begin{pmatrix}
    1 & -c_B^TA_B^{-1} \\
    O & A_B^{-1}
    \end{pmatrix}
    \begin{pmatrix}
    0 & c^T \\
    b & A 
    \end{pmatrix}=L_BT_0,
    $$
    
    these simplex tableaux and $T_0$ can be transformed into each other via a sequence of [elementary row operations](./linear-algebra/elementary-operations.md). Therefore, when updating the simplex tableau, one only needs to perform elementary row operations to transform the column corresponding to the entering variable into $e_j$. Consequently, the required operations translate to the condensed simplex tableau as the steps given above.

The reference implementation for updating the condensed simplex tableau is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Pivot on (N[x], B[y]).
    void pivot(int x, int y) {
      std::swap(N[x], B[y]);
      long double v = -1 / tab[x][y];
      for (int j = 0; j <= m + 1; ++j) {
        tab[x][j] = j == y ? -v : v * tab[x][j];
      }
      for (int i = 0; i <= n; ++i) {
        if (i == x) continue;
        v = tab[i][y];
        tab[i][y] = 0;
        for (int j = 0; j <= m + 1; ++j) {
          tab[i][j] += v * tab[x][j];
        }
      }
    }
    ```

From this implementation, it can be seen that the time complexity of a single simplex tableau update is $O(mn)$. As will be discussed later in [Pivot Rules](#pivot-rules), the complexity of determining the leaving and entering variables also does not exceed $O(mn)$. Therefore, the time complexity of a single pivot is $O(mn)$.

For ease of understanding, the detailed steps calculated using the condensed simplex tableau in the previous example are listed here.

???+ example "Example (Continued)"
    Initially, the condensed simplex tableau is as follows:
    
    $$
    \begin{array}{|l|c|ccc|}
    \hline
        &    & x_1 & x_2 & x_3 \\
    \hline
        & 0  & -10 & -12 & -12 \\
    \hline
    x_4= & 20 &   1 & 2   &   2 \\
    x_5= & 20 &   2 & 1   &   2 \\
    x_6= & 20 &   2 & 2   &   1 \\
    \hline
    \end{array}
    $$
    
    Based on the reduced costs in row $0$, we can choose $x_1, x_2, x_3$ to enter the basis. Let $x_1$ enter the basis. Then, according to the minimum ratio test, we can choose $x_5, x_6$ to leave the basis. Let $x_5$ leave the basis. Accordingly, the condensed simplex tableau is updated as follows:
    
    $$
    \begin{array}{|l|c|ccc|}
    \hline
        &    & x_5 & x_2 & x_3 \\
    \hline
        &100 & 5   & -7  & -2  \\
    \hline
    x_4= & 10 &-0.5 & 1.5 &   1 \\
    x_1= & 10 & 0.5 & 0.5 &   1 \\
    x_6= &  0 & -1  & 1   &  -1 \\
    \hline
    \end{array}
    $$
    
    Based on the reduced costs in row $0$, we can choose $x_2, x_3$ to enter the basis. Let $x_3$ enter the basis. Then, according to the minimum ratio test, we can choose $x_4, x_1$ to leave the basis. Let $x_4$ leave the basis. Accordingly, the condensed simplex tableau is updated as follows:
    
    $$
    \begin{array}{|l|c|ccc|}
    \hline
        &    & x_5 & x_2 & x_4 \\
    \hline
        &120 & 4   & -4  & 2   \\
    \hline
    x_3= & 10 &-0.5 & 1.5 &  1  \\
    x_1= &  0 &  1  & -1  & -1  \\
    x_6= & 10 & -1.5& 2.5 &  1  \\
    \hline
    \end{array}
    $$
    
    Based on the reduced costs in row $0$, we can only choose $x_2$ to enter the basis. Let $x_2$ enter the basis. Then, according to the minimum ratio test, we can only choose $x_6$ to leave the basis. Let $x_6$ leave the basis. Using the aforementioned elementary row operations, the simplex tableau is updated as follows:
    
    $$
    \begin{array}{|l|c|ccc|}
    \hline
        &    & x_5 & x_6  & x_4 \\
    \hline
        &136 & 1.6 & 1.6 & 3.6 \\
    \hline
    x_3= & 4  & 0.4 &-0.6 & 0.4 \\
    x_1= &  4 & 0.4 & 0.4 &-0.6 \\
    x_2= &  4 & -0.6& 0.4 & 0.4 \\
    \hline
    \end{array}
    $$
    
    Based on the reduced costs in row $0$, no entering variable exists. Therefore, the current solution:
    
    $$
    x=(4,4,4,0,0,0)^T
    $$
    
    is the optimal solution, and the optimal value (for the minimization problem) is $-136$.

In addition to implementing the simplex method using the simplex tableau, one can also use the revised simplex method, which improves the time and space complexity of the algorithm, reducing the complexity of a single update to $O(m^2)$. It is particularly efficient when $m\ll n$ or when $A$ is a sparse matrix.

## Geometric Background

This section introduces the geometric background of the simplex method.

The [analysis](./linear-programming.md#feasible-region-and-solutions-to-the-problem) of the feasible region of a linear programming problem:

$$
\mathcal D = \{x\in\mathbf R^n : Ax = b,~ x\ge 0\}
$$

indicates that:

-   The optimal solution (if it exists) to a linear programming problem can always be chosen as a vertex of the feasible region $\mathcal D$. Solving a linear programming problem translates to finding the vertex solution that optimizes the value function.
-   The coordinates of each vertex can be obtained by solving a system of equations formed by $n$ tight constraints. For constraints in standard form, all $m$ equality constraints must be tight, and the remaining $n-m$ constraints can only be chosen from the non-negativity constraints. Choosing these non-negativity constraints as tight constraints is equivalent to setting the corresponding decision variables $x_N$ to $0$. Accordingly, the system of equations $Ax = b$ degenerates into a system of linear equations $A_Bx_B = b$ regarding the remaining $m$ decision variables $x_B$. As long as $A_B$ is invertible, we can solve for $x_B = A_B^{-1}b$. This yields a solution $(x_B,x_N)=(A_B^{-1}b,0)$. If $x_B\ge 0$, this is a vertex coordinate of $\mathcal D$.

It is easy to see that the concept of a vertex solution is consistent with the previously defined basic feasible solution. Therefore, as long as we find the optimal one among all basic feasible solutions, we can obtain the optimal solution to the original problem. Although this greatly simplifies the problem, the number of vertices in the feasible region can be exponential, making enumeration impractical.

To overcome this difficulty, we can consider moving along the [edges](./linear-programming.md#feasible-region-and-solutions-to-the-problem) of the feasible region, moving from one vertex to an adjacent vertex. Because adjacent vertices must lie on the same edge, they satisfy at least $n-1$ identical tight constraints. In other words, the tight constraints corresponding to adjacent vertices can and do differ by at most one. Therefore, for a basic feasible solution $x$, as long as we swap one of its basic variables with a nonbasic variable, we can obtain an **adjacent** basic feasible solution $x'$. This is precisely the pivot operation.

Therefore, starting from a basic feasible solution and continuously pivoting to improve the objective function in the simplex method is equivalent to starting from the corresponding vertex on the feasible region, continuously moving to adjacent vertices, and improving the objective function.

???+ example "Example (Continued)"
    In the example discussed in this article, the feasible region is a three-dimensional polyhedron with five vertices, as shown in the figure below:
    
    ![](./images/simplex-geo.svg)
    
    From a geometric intuition perspective, the aforementioned solution process corresponds to the following path between the vertices of the polyhedron:
    
    $$
    (0,0,0) \rightarrow (10,0,0) \rightarrow (0,0,10) \rightarrow (4,4,4).
    $$

## Implementation Details

Using the simplex tableau, we are already able to solve many linear programming problems. However, for the most general cases, there are still many details in the simplex method worth exploring in depth.

### Slack Form

The [methods](./linear-programming.md#standard-form) for converting a general linear programming problem into standard form have already been discussed. However, to facilitate solving via the simplex method, we also need to ensure that the coefficient matrix $A$ has full rank. Although it is feasible to first convert it into standard form and then eliminate linearly dependent constraints, for simplicity of solution, the following strategy is commonly adopted:

1.  Transform the linear programming problem into **inequality form**, i.e., $\min\{c^Tx : Ax \le b,~ x \ge 0\}$;
2.  Convert the problem into standard form by introducing slack variables $s$: $\min\{c^Tx : Ax + s = b,~ x\ge 0,~ s \ge 0\}$.

The advantage of doing this is that the coefficient matrix $(A, I)$ of the resulting standard form always has full rank, and a (not necessarily feasible) basic solution $(x, s) = (0, b)$ always exists. This special standard form is also called the **slack form**.

### Initial Basic Feasible Solution

The simplex method described previously always assumes that an initial basic feasible solution is known. Sometimes, it is easy to find an initial basic feasible solution. For example, if $b \ge 0$ in the slack form above, then $(x, s) = (0, b)$ is a basic feasible solution. This is the case encountered in the numerical example earlier.

For the general case, the **two-phase method** can be used. In the two-phase method, the simplex method is performed twice. The first phase solves a feasibility linear programming problem to obtain an initial basic feasible solution for the original problem. The second phase starts from this basic feasible solution and applies the simplex method to solve the original problem.

Suppose we have a problem in standard form $\min\{c^Tx : Ax = b \ge 0,~ x\ge 0\}$. In the first phase, we need to solve the problem

$$
\min\{1^Tx_a : Ax + x_a = b,~ x\ge 0,~ x_a\ge 0\}.
$$

This is essentially a feasibility linear programming problem, where the newly added variables $x_a$ are also called **artificial variables**. It surely has a basic feasible solution $(x, x_a) = (0, b)$, so it can be solved directly using the simplex method. If the optimal value of this problem is strictly greater than $0$, then there exists no $x \ge 0$ such that $Ax = b$, which means the original problem is infeasible. If the optimal value of this problem is $0$, then the artificial variables in its optimal solution must be zero. If there are still some artificial variables that are basic variables, they can be pivoted out through several pivot operations. Finally, when all artificial variables are non-basic variables, the basic solution obtained in the first phase can be used as the initial basic feasible solution for the second phase.

???+ note "First-Phase Implementation without Explicit Artificial Variables"
    When implementing the first phase, it is unnecessary to introduce artificial variables explicitly. For any arbitrarily chosen initial basis $B$, we have
    
    $$
    x_B + A_B^{-1}A_Nx_N = A_B^{-1}b.
    $$
    
    If $(A_B^{-1}b)_j \ge 0$, then there is no need to introduce artificial variables; otherwise, an additional artificial variable $x^{-}_{B_j}$ needs to be introduced, i.e.,
    
    $$
    x_{B_j} - x^-_{B_j} + (A_B^{-1}A_N)_{(j)}x_N = (A_B^{-1}b)_j.
    $$
    
    Let the index set be $L := \{j : (A_B^{-1}b)_j < 0\}$. Then the simplex tableaus in the first phase are all obtained by performing several elementary row operations on the following simplex tableau:
    
    $$
    \begin{array}{|r|c|cccc|}
    \hline
                    &                       & x_N                      & x_{B_{\sim L}} & x_{B_L}  &x_{B_{L}}^- \\  
    \hline
                    & 0                     & 0^T                      & 0^T            & 0^T      & 1^T        \\
    \hline
    x_{B_{\sim L}}=  & (A_B^{-1}b)_{\sim L}  & (A_B^{-1}A_N)_{(\sim L)} & I              &  O       &  O         \\
    x_{B_{L}}^-=     & (A_B^{-1}b)_L         & (A_B^{-1}A_N)_{(L)}      & O              &  I       & -I         \\
    \hline
    \end{array}
    $$
    
    Similar to simplifying a simplex tableau into a compressed simplex tableau, it can be appropriately simplified: (Multiply the $x_{B_{L}}^-$ row by $1^T$ on the left, add it to row $0$, and then omit the last three columns)
    
    $$
    \begin{array}{|r|c|cccc|}
    \hline
                    &                      & x_N                      \\  
    \hline
                    & 1^T(A_B^{-1}b)_L     & 1^T(A_B^{-1}A_N)_{(L)}   \\
    \hline
    x_{B_{\sim L}}= & (A_B^{-1}b)_{\sim L} & (A_B^{-1}A_N)_{(\sim L)} \\
    -x_{B_{L}}=     & (A_B^{-1}b)_L        & (A_B^{-1}A_N)_{(L)}      \\
    \hline
    \end{array}
    $$
    
    This is largely consistent with a normal compressed simplex tableau, except that the variables in the last row are marked with a minus sign, indicating that the row still contains artificial variables, meaning the original slack variables are still infeasible. Using this tableau, the pivoting process is as follows:
    
    1.  If $L = \varnothing$, the algorithm terminates.
    2.  Otherwise, select the entering variable $x_{N_i}$ based on the condition that the reduced cost in row $0$ is negative. If none exists, the original problem is infeasible, and the algorithm terminates.
    3.  Then, select the leaving variable $x_{B_j}$ based on column $i$. Still using the minimum ratio test, but requiring that both the currently feasible variables remain feasible and the currently infeasible variables remain infeasible, i.e., choose
    
        $$
        \arg\min_{j}\left\{\dfrac{(\tilde T_B)_{j0}}{(\tilde T_B)_{ji}}:(j\notin L\land(\tilde T_B)_{ji}>0)\lor(j\in L\land(\tilde T_B)_{ji}<0)\right\}
        $$
    
        as the row of the leaving variable. If there are multiple such leaving variables, prioritize selecting the infeasible leaving variable.
    4.  Let $x_{N_i}$ enter the basis and $x_{B_j}$ leave the basis, and update the simplex tableau.
    5.  If $j \in L$, remove $j$ from $L$ (i.e., remove the negative sign mark of that row), and add $1$ to $(\tilde T_B)_{0i}$.
    
    The reason why columns corresponding to artificial variables can be omitted is that if they are still basic variables, their corresponding columns are $e_j$, which do not need to be recorded; and if they are no longer basic variables, they will never enter the basis again and also do not need to be recorded. When an artificial variable leaves the basis, it needs to be replaced by the corresponding non-artificial variable, which is precisely the purpose of the last step in the above process.
    
    The reference implementation is as follows:
    
    ??? example "Reference Implementation"
        ```cpp
        // First phase: find an initial BFS.
        // Return false if no feasible solution.
        bool initialize() {
          int neg_count = 0;
          for (int j = 0; j < m; ++j) {
            if (tab[n][j] < -eps) {
              for (int i = 0; i <= n; ++i) {
                tab[i][m + 1] += tab[i][j];
              }
              B[j] = ~B[j];
              ++neg_count;
            }
          }
          while (neg_count) {
            int x = -1;
            long double mi = -eps;
            for (int i = 0; i < n; ++i) {
              if (tab[i][m + 1] < mi) {
                x = i;
                mi = tab[i][m + 1];
              }
            }
            if (x == -1) return false;
            int y = -1;
            mi = INFINITY;
            for (int j = 0; j < m; ++j) {
              if ((B[j] < 0 && tab[x][j] < -eps) || (B[j] >= 0 && tab[x][j] > eps)) {
                auto tmp = tab[n][j] / tab[x][j] + (B[j] < 0 ? -eps : eps);
                if (tmp < mi) {
                  y = j;
                  mi = tmp;
                }
              }
            }
            if (B[y] < 0) {
              --neg_count;
              B[y] = ~B[y];
              pivot(x, y);
              tab[x][m + 1] += 1;
            } else {
              pivot(x, y);
            }
          }
          return true;
        }
        ```
    
    Before the start of phase one, an extra row is added to record the objective function of phase one. During pivoting, the entire tableau is pivoted, including the objective function of the second phase. Thus, when the first phase completes, the objective function of the second phase is updated accordingly as well, allowing the second phase of the simplex method to begin directly.

The two-phase method can also be implemented via a single simplex method. By simply choosing a sufficiently large positive number $M$, the optimal solution to the original problem can be obtained by directly solving the problem

$$
\min\{c^Tx + M1^Tx_a : Ax + x_a = b,~ x\ge 0,~ x_a\ge 0\}
$$

During implementation, $M$ is not assigned a specific numerical value, but is instead treated as an unknown, sufficiently large positive number during calculations. This method is called the **Big $M$ method**.

???+ warning "Actual Efficiency of the Naive Algorithm is Exponential"
    Because a slack form always possesses an initial basic solution, though not necessarily feasible, a simple idea for finding an initial basic feasible solution is: starting from an infeasible basic solution, repeatedly apply pivot operations to pivot out infeasible basic variables, and choose non-basic variables corresponding to columns in the same row with negative numbers to enter the basis, until all basic variables are non-negative. The reference implementation is as follows:
    
    ??? example "Reference Implementation"
        ```cpp
        // First phase: find an initial BFS.
        // Return false if no feasible solution.
        bool initialize() {
          while (true) {
            int y = -1;
            long double mi = -eps;
            for (int j = 0; j < m; ++j) {
              if (tab[n][j] <= mi) {
                y = j;
                mi = tab[n][j];
              }
            }
            // No row with a negative basic variable => Feasible.
            if (y == -1) break;
            int x = -1;
            for (int i = 0; i < n; ++i) {
              if (tab[i][y] < -eps && (x == -1 || N[i] > N[x])) {
                x = i;
              }
            }
            // No column with a negative entry => Infeasible.
            if (x == -1) return false;
            pivot(x, y);
          }
          return true;
        }
        ```
    
    Although simple, compared to the two-phase method, this approach lacks an objective function describing the degree of infeasibility of the current basis, thus lacking a clear direction for improvement. Practical tests show that compared to the two-phase method or the Big $M$ method, which typically require $O(m)$ pivots, this naive algorithm generally requires $O(2^m)$ pivots, and easily falls into cycles when $n$ and $m$ are large. Although the constant factor in the number of pivots for the naive algorithm is very small, it is only suitable for cases where $n, m < 50$.

### Pivot Rules

During pivoting, if multiple entering or leaving variables are available, a **pivot rule** is needed to decide which variable enters or leaves the basis. Using the simplex tableau, all rules discussed in this section can find the entering and leaving variables in $O(mn)$ time, so the time complexity of a single pivot remains $O(mn)$.

The choice of the entering variable often determines the number of pivots before the algorithm terminates. Common rules include:

-   Choose the first entering variable found;
-   Choose the entering variable with the smallest index (part of Bland's rule);
-   Choose the entering variable with the largest absolute value of the reduced cost (i.e., $|\tilde c_i|$) (Dantzig's rule);
-   Choose the entering variable that yields the largest objective function improvement in a single pivot (i.e., $|\tilde c_i|\theta_i$);
-   Choose the entering variable corresponding to the steepest edge, i.e., the one that maximizes the objective function improvement caused by moving a unit length along the edge (i.e., $|\tilde c_i|/\sqrt{1+\|A_B^{-1}A_i\|^2}$);
-   Choose an entering variable uniformly at random.

In practice, the steepest-edge rule is the most efficient[^steepest-edge]. It is generally believed that an appropriate pivot rule can yield the optimal solution for most problems within roughly $2m$ pivots. However, for common deterministic pivot rules such as Dantzig's rule, Bland's rule, and the steepest-edge rule, specially constructed examples exist[^klee-minty] that can push the number of pivots to the exponential level. Certain randomized pivot rules perform better: the random facet rule proposed by Kalai, Matoušek, Sharir, and Welzl has a sub-exponential expected number of pivots[^random-facet]; meanwhile, there also exists a sub-exponential lower bound for the expected number of pivots of such rules in the worst case[^random-facet-lb]. It remains unknown whether a rule requiring only a polynomial number of pivots exists. This is precisely why the simplex method runs exceptionally well in practice, yet its theoretical worst-case complexity still lacks a polynomial upper bound.

The choice of the leaving variable often determines whether the algorithm will fall into a cycle. If multiple bases correspond to the same basic feasible solution (i.e., the degenerate case), the algorithm might loop indefinitely among these bases. These situations are uncommon, so many implementations of the simplex method do not specify a selection rule for leaving variables. Two common rules to avoid cycling are:

-   Bland's rule: Always choose the entering and leaving variables with the smallest indices.
-   Lexicographic rule: Always choose the leaving variable $x_{B_j}$ corresponding to the row index $j$ that satisfies $(A_B^{-1}A_i)_j > 0$ and is lexicographically smallest among

    $$
    \left(\dfrac{(A_B^{-1}b)_j}{(A_B^{-1}A_i)_j},\dfrac{(A_B^{-1})_{j1}}{(A_B^{-1}A_i)_j},\cdots,\dfrac{(A_B^{-1})_{jm}}{(A_B^{-1}A_i)_j}\right)
    $$

    The choice of the entering variable does not matter.

    Note that if the linear programming problem is in slack form, these quantities can be found directly from the simplex tableau $T_B$ described previously; otherwise, after finding an initial basic solution (not necessarily feasible), the coefficients of the columns corresponding to the basic variables in these initial bases (keeping the order fixed) can be used as the coefficients of $A_B^{-1}$.

Bland's rule is very inefficient because the rule itself uses the same selection method for both entering and leaving variables, which easily causes the same variable to repeatedly enter and leave the basis. Relatively speaking, the lexicographic rule is more practical. The lexicographic rule is equivalent to perturbing the parameters in the linear programming problem[^lexico], ensuring that degenerate basic feasible solutions do not exist, and thus eliminating the possibility of cycling.

[^steepest-edge]: Goldfarb, D., & Forrest, J. J. (1978). Steepest edge simplex algorithms for linear programming. *Mathematical Programming*, 14(1), 224-248.
[^klee-minty]: Klee, V., & Minty, G. J. (1972). How good is the simplex algorithm?. *Inequalities*, 3, 159-175.
[^random-facet]: Kalai, G. (1992). A subexponential randomized simplex algorithm. *Proceedings of the 24th Annual ACM Symposium on Theory of Computing (STOC)*, 475-482.
[^random-facet-lb]: Friedmann, O., Hansen, T., & Zwick, U. (2011). Subexponential lower bounds for randomized pivoting rules for the simplex algorithm. *Proceedings of the 43rd ACM Symposium on Theory of Computing (STOC)*, 283-292.
[^lexico]: Charnes, A. (1952). Optimality and degeneracy in linear programming. *Econometrica*, 20(2), 160-170.

## Reference Implementation

This section provides a reference implementation of the two-phase simplex method based on a revised simplex tableau.

??? example "[Luogu P13337 [Template] Linear Programming](https://www.luogu.com.cn/problem/P13337)"
    ```cpp
    #include <algorithm>
    #include <climits>
    #include <cmath>
    #include <iomanip>
    #include <iostream>
    #include <numeric>
    #include <vector>

    int m, n;  // Number of constraints and variables.
    std::vector<std::vector<long double>>
        tab;                             // Compressed tableau (transposed) with
                                         // first-phase objective attached.
    std::vector<int> B, N;               // Basic and nonbasic variables.
    constexpr long double eps = 1e-12l;  // Precision.

    // Pivot on (N[x], B[y]).
    void pivot(int x, int y) {
      std::swap(N[x], B[y]);
      long double v = -1 / tab[x][y];
      for (int j = 0; j <= m + 1; ++j) {
        tab[x][j] = j == y ? -v : v * tab[x][j];
      }
      for (int i = 0; i <= n; ++i) {
        if (i == x) continue;
        v = tab[i][y];
        tab[i][y] = 0;
        for (int j = 0; j <= m + 1; ++j) {
          tab[i][j] += v * tab[x][j];
        }
      }
    }

    // First phase: find an initial BFS.
    // Return false if no feasible solution.
    bool initialize() {
      int neg_count = 0;
      for (int j = 0; j < m; ++j) {
        if (tab[n][j] < -eps) {
          for (int i = 0; i <= n; ++i) {
            tab[i][m + 1] += tab[i][j];
          }
          B[j] = ~B[j];
          ++neg_count;
        }
      }
      while (neg_count) {
        int x = -1;
        long double mi = -eps;
        for (int i = 0; i < n; ++i) {
          if (tab[i][m + 1] < mi) {
            x = i;
            mi = tab[i][m + 1];
          }
        }
        if (x == -1) return false;
        int y = -1;
        mi = INFINITY;
        for (int j = 0; j < m; ++j) {
          if ((B[j] < 0 && tab[x][j] < -eps) || (B[j] >= 0 && tab[x][j] > eps)) {
            auto tmp = tab[n][j] / tab[x][j] + (B[j] < 0 ? -eps : eps);
            if (tmp < mi) {
              y = j;
              mi = tmp;
            }
          }
        }
        if (B[y] < 0) {
          --neg_count;
          B[y] = ~B[y];
          pivot(x, y);
          tab[x][m + 1] += 1;
        } else {
          pivot(x, y);
        }
      }
      return true;
    }

    // Second phase: find an optimal BFS.
    // Return false if the problem is unbounded.
    bool simplex() {
      while (true) {
        int x = -1;
        long double mi = -eps;
        for (int i = 0; i < n; ++i) {
          if (tab[i][m] < mi) {
            x = i;
            mi = tab[i][m];
          }
        }
        // No column with a negative reduced cost => Optimal.
        if (x == -1) break;
        int y = -1;
        mi = INFINITY;
        for (int j = 0; j < m; ++j) {
          if (tab[x][j] <= eps) continue;
          if (tab[n][j] / tab[x][j] < mi) {
            y = j;
            mi = tab[n][j] / tab[x][j];
          }
        }
        // No row with a positive ratio => Unbounded.
        if (y == -1) return false;
        pivot(x, y);
      }
      return true;
    }

    int solve() {
      B.resize(m);
      N.resize(n);
      std::iota(B.begin(), B.end(), n);
      std::iota(N.begin(), N.end(), 0);
      return initialize() ? (simplex() ? 0 : 1) : -1;
    }

    int main() {
      std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
      std::cout << std::fixed << std::setprecision(8);
      std::cin >> n >> m;
      tab.assign(n + 1, std::vector<long double>(m + 2));
      for (int i = 0; i < n; ++i) {
        std::cin >> tab[i][m];
        tab[i][m] = -tab[i][m];
      }
      for (int j = 0; j < m; ++j) {
        for (int i = 0; i <= n; ++i) {
          std::cin >> tab[i][j];
        }
      }
      switch (solve()) {
        case -1:
          std::cout << "Infeasible" << std::endl;
          break;
        case 1:
          std::cout << "Unbounded" << std::endl;
          break;
        case 0: {
          std::cout << tab[n][m] << std::endl;
          std::vector<long double> x(n);
          for (int j = 0; j < m; ++j) {
            if (B[j] < n) x[B[j]] = tab[n][j];
          }
          for (int i = 0; i < n; ++i) {
            std::cout << x[i] << ' ';
          }
          std::cout << std::endl;
          break;
        }
      }
      return 0;
    }
    ```

## Example Problems

???+ example "[NOI 2008] Volunteer Recruitment"
    A total of $n$ days of activities require volunteer recruitment. Specifically, at least $b_i$ volunteers are needed on the $i$-th day. There are $m$ types of volunteers; the $j$-th type of volunteer can work for a consecutive interval of days $[l_j, r_j]$, with a unit recruitment cost of $c_j$. Find an optimal recruitment plan that minimizes the total cost of recruiting volunteers.
    
    ??? note "Solution"
        Let $x_j$ be the number of volunteers recruited of the $j$-th type. Then, the linear programming problem can be formulated as
        
        $$
        \begin{align*}
        \min_{x}\; & \sum_{j=1}^mc_jx_j \\
        \text{subject to }& \sum_{j=1}^m a_{ij}x_j \ge b_i,~i=1,\cdots,n,\\
        & x_j\ge 0,~j=1,\cdots,m.
        \end{align*}
        $$
        
        where the coefficients are
        
        $$
        a_{ij} = 
        \begin{cases}
        1,& l_j\le i\le r_j,\\
        0,& \text{otherwise.}
        \end{cases}
        $$
        
        The original problem does not have an obvious initial feasible solution. Therefore, we can consider its [Dual Problem](./linear-programming.md#duality):
        
        $$
        \begin{align*}
        \max_{y}\; & \sum_{i=1}^n b_iy_i \\
        \text{subject to } & \sum_{i=1}^na_{ij}y_i \le c_j,~j=1,\cdots,m,\\
        & y_i\ge 0,~i=1,\cdots,n.
        \end{align*}
        $$
        
        By adding slack variables, we can easily obtain a set of initial feasible solutions, allowing us to skip Phase I and solve it directly using the simplex method. According to the duality principle, the solution obtained is the solution to the original problem.
        
        ```cpp
        #include <cmath>
        #include <cstring>
        #include <iostream>
        using namespace std;
        constexpr int M = 10005, N = 1005, INF = 1e9;
        
        int n, m;
        double a[M][N], b[M], c[N], v;
        
        void pivot(int l, int e) {  // Pivot operation function
          b[l] /= a[l][e];
          for (int j = 1; j <= n; j++)
            if (j != e) a[l][j] /= a[l][e];
          a[l][e] = 1 / a[l][e];
        
          for (int i = 1; i <= m; i++)
            if (i != l && fabs(a[i][e]) > 0) {
              b[i] -= a[i][e] * b[l];
              for (int j = 1; j <= n; j++)
                if (j != e) a[i][j] -= a[i][e] * a[l][j];
              a[i][e] = -a[i][e] * a[l][e];
            }
        
          v += c[e] * b[l];
          for (int j = 1; j <= n; j++)
            if (j != e) c[j] -= c[e] * a[l][j];
          c[e] = -c[e] * a[l][e];
        
          // swap(B[l],N[e])
        }
        
        double simplex() {
          while (true) {
            int e = 0, l = 0;
            for (e = 1; e <= n; e++)
              if (c[e] > (double)0) break;
            if (e == n + 1) return v;  // At this point v is the optimal solution
            double mn = INF;
            for (int i = 1; i <= m; i++) {
              if (a[i][e] > (double)0 && mn > b[i] / a[i][e]) {
                mn = b[i] / a[i][e];  // Find the l most constrained by this e
                l = i;
              }
            }
            if (mn == INF) return INF;  // unbounded
            pivot(l, e);                // Pivot l, e
          }
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m;
          for (int i = 1; i <= n; i++) cin >> c[i];
          for (int i = 1; i <= m; i++) {
            int s, t;
            cin >> s >> t;
            for (int j = s; j <= t; j++) a[i][j] = 1;  // Indicates that the i-th volunteer can serve at time j
            cin >> b[i];
          }
          cout << (int)(simplex() + 0.5);
        }
        ```

## Practice Problems

-   [Luogu P13337 [Template] Linear Programming](https://www.luogu.com.cn/problem/P13337)
-   [UOJ #179. Linear Programming](https://uoj.ac/problem/179)
-   [Luogu P4232 Hide-and-Seek Beyond Consciousness](https://www.luogu.com.cn/problem/P4232)
-   [Codeforces 1430 G. Yet Another DAG Problem](https://codeforces.com/problemset/problem/1430/G)
-   [AtCoder Beginner Contest 231 H - Minimum Coloring](https://atcoder.jp/contests/abc231/tasks/abc231_h)

## References

-   [Linear Programming and the Simplex Method [Super Detailed + Diagrams]](https://www.cnblogs.com/ECJTUACM-873284962/p/7097864.html)
-   [2016 National Training Team Papers](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2016%E8%AE%BA%E6%96%87%E9%9B%86.pdf)
-   Introduction to Algorithms
-   Matoušek, Jiří, and Bernd Gärtner. Understanding and using linear programming. Vol. 1. Berlin: Springer, 2007.
-   Inayatullah, Syed, Nasir Touheed, and Muhammad Imtiaz. "A streamlined artificial variable free version of simplex method." PloS one 10, no. 3 (2015): e0116156.
-   Floudas, Christodoulos A., and Panos M. Pardalos, eds. Encyclopedia of optimization. Springer Science & Business Media, 2008.

[^notation]: In principle, since all vectors are default column vectors, $(x_B, x_N)$ should be written as $(x_B^T, x_N^T)^T$. However, to simplify notation, all similar cases in this article are directly written as $(x_B, x_N)$ with the transposition symbols omitted.

[^steepest-edge]: For test results, see Forrest, John J., and Donald Goldfarb. "Steepest-edge simplex algorithms for linear programming." Mathematical programming 57, no. 1 (1992): 341-374.

[^klee-minty]: A classic counterexample can be found in Klee, Victor, and George J. Minty. "How good is the simplex algorithm." Inequalities 3, no. 3 (1972): 159-175.

[^random-facet]: Kalai, Gil. "A subexponential randomized simplex algorithm." In Proceedings of the twenty-fourth annual ACM symposium on Theory of computing, pp. 475-482. 1992; Matoušek, Jiří, Micha Sharir, and Emo Welzl. "A subexponential bound for linear programming." Algorithmica 16, no. 4 (1996): 498-516.

[^random-facet-lb]: Friedmann, Oliver, Thomas Dueholm Hansen, and Uri Zwick. "Subexponential lower bounds for randomized pivoting rules for the simplex algorithm." In Proceedings of the forty-third annual ACM symposium on Theory of computing, pp. 283-292. 2011.

[^lexico]: For a detailed explanation, refer to [this lecture note](https://misha.fish/archive/docs/3272-fall-2022/lecture8.pdf).
