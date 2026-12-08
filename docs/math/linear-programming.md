author: Ir1d, YZircon, huhaoo, QAQAutoMaton, Enter-tainer, Marcythm, sshwy, partychicken, Konano, H-J-Granger, baker221, isdanni, ksyx

## Introduction

Linear Programming (LP) is a general term for methods used to study the optimization of linear objective functions under linear constraints. It is a branch of operations research with applications in many fields. Certain special cases of linear programming, such as network flow and multi-commodity flow problems, may appear in competitive programming problems. It is rare for competitive programming problems to require linear programming algorithms exclusively; most such problems can be solved more efficiently using methods like network flow modeling.

### A Simple Example

A problem can be formulated as a linear program if it has a set of linear constraints and a linear objective function.

Consider the following example:

???+ example "Example"
    A breakfast shop owner can produce a certain number of steamed buns and fried dough sticks every day. These two breakfast items are popular with customers. To maximize profit, the owner wants to produce as much as possible, but in practice, they are limited by resources such as ingredients and time. The owner has compiled the following table regarding the ingredients, time, and profit for each item:
    
    | Item | Vegetable Oil | Flour | Time | Profit |
    | :--: | :----: | :--: | :--: | :--: |
    | Steamed Bun |   $4$  |  $7$ |  $8$ |  $5$ |
    | Fried Dough Stick |   $7$  |  $3$ |  $6$ |  $6$ |
    
    Suppose the owner can purchase at most $66$ units of vegetable oil and $60$ units of flour per day, and can invest at most $96$ units of time. How should the owner arrange the production quantities of steamed buns and fried dough sticks to maximize daily profit?

In mathematical terms, let $x_1$ and $x_2$ be the quantities of steamed buns and fried dough sticks produced, respectively. Then, "the total vegetable oil required does not exceed $66$ units" can be expressed as:

$$
4x_1 + 7x_2 \le 66.
$$

Similarly, "the total flour required does not exceed $60$ units" and "the total time required does not exceed $96$ units" can be expressed as:

$$
\begin{aligned}
7x_1 + 3x_2 &\le 60,\\
8x_1 + 6x_2 &\le 96.
\end{aligned}
$$

Additionally, the owner cannot produce a negative quantity of breakfast items, so there is the condition:

$$
x_1,x_2\ge 0.
$$

The owner wants to maximize profit under these constraints:

$$
z = 5x_1 + 6x_2.
$$

This is a typical linear programming problem. Its objective function is a linear function of the decision variables, and the constraints consist of linear equations or inequalities formed by the decision variables.

### Graphical Method

When there are only two decision variables, the graphical method can be used to solve linear programming problems intuitively.

Consider the problem in this section:

$$
\begin{aligned}
\max_{x_1,x_2}\;& z = 5x_1 + 6x_2 \\
\text{subject to } & 4x_1 + 7x_2 \le 66,\\
& 7x_1 + 3x_2 \le 60,\\
& 8x_1 + 6x_2 \le 96,\\
& x_1,x_2\ge 0
\end{aligned}
$$

The corresponding geometric image: The last line of constraints indicates that the selectable points $(x_1, x_2)$ all appear in the first quadrant. The other three constraints indicate that the selectable points must lie below the lines $4x_1 + 7x_2 = 66$, $7x_1 + 3x_2 = 60$, and $8x_1 + 6x_2 = 96$. The intersection of these regions (the green area in the figure below) is the set of all selectable points:

![](images/linear-programming.svg)

Next, we want to maximize the value of $z = 5x_1 + 6x_2$. If we treat this equation as the line $5x_1 + 6x_2 = z$, then as $z$ changes, we get a family of parallel lines. The larger $z$ is, the further the line is toward the upper right. Therefore, we only need to move the line until it reaches a critical position where moving it any further to the upper right would cause it to no longer intersect the region shown in the figure. The $z$ corresponding to the line at this position is the maximum value sought.

As shown in the figure, this occurs at the position indicated by the red dot. It is the intersection of the line $4x_1 + 7x_2 = 66$ and the line $7x_1 + 3x_2 = 60$. Solving the system of two linear equations, we find the coordinates are $(6, 6)$. This is the unique optimal solution for this problem. The breakfast shop owner's maximum profit is $z = 66$.

When a problem involves more than two decision variables, the graphical method is no longer applicable. However, some observations from the example in this section remain valid. Each inequality constraint in a linear programming problem describes a "half-plane," and the set of all feasible solutions is the intersection of these "half-planes," which is always a "convex polygon." The optimal solution to a programming problem is always achieved at one of the "vertices" of this "convex polygon." The coordinates of these "vertices" can be found by solving the systems of equations formed by the "boundaries" of these "half-planes." Extending these observations to higher-dimensional spaces leads to an efficient method for solving linear programming problems—the Simplex Method. This is also the most commonly applied method in competitive programming.

Another issue worth noting is that, in principle, the steamed buns and fried dough sticks produced by the owner are not infinitely divisible and should be integers. Although this was not explicitly restricted during the solution process, the final optimal solution happens to be integers, so even with the integer constraint, the answer remains valid. However, for many programming problems, the optimal solution may not be achieved at integer points. These problems are actually a class of integer programming problems, rather than simple linear programming problems. We will briefly discuss this class of problems at the end of this article.

## Basic Concepts

This section introduces the basic concepts of linear programming problems.

### Linear Programming Problem

A linear programming problem $P$ usually consists of the following two parts:

-   A linear objective function, i.e., a function of the form:

    $$
    f(x_1,x_2,\cdots,x_n)=c_1x_1+c_2x_2+\cdots+c_nx_n
    $$

    where $c_i \in \mathbf R$ are constants;

-   Linear constraints, i.e., inequality or equality constraints of the form:

    $$
    g_j(x_1,x_2,\cdots,x_n)=a_{j1}x_1+a_{j2}x_2+\cdots+a_{jn}x_n \le (=,\ge) b_j
    $$

    where $a_{ji}, b_j \in \mathbf R$ are constants.

A linear programming problem is to maximize or minimize the objective function while satisfying the given constraints. A solution $(x_1, x_2, \cdots, x_n) \in \mathbf R^n$ that satisfies the given constraints is called a **feasible solution**; among all feasible solutions, the solution that makes the objective function reach its extremum is called an **optimal solution**.

### Standard Form

For the convenience of description and further processing, it is usually necessary to specify a standard form for a linear programming problem. Different literature may have different conventions; this article defines the standard form of linear programming as follows:

$$
\begin{aligned}
\min_{\{x_i\}}\;& \sum_{i=1}^n c_ix_i \\
\text{subject to }& \sum_{i=1}^n a_{ji}x_i = b_j \ge 0,~j=1,\cdots,m,\\
& x_i \ge 0,~i = 1,\cdots,n.
\end{aligned}
$$

That is, a linear programming problem is a minimization problem where all decision variables have non-negative constraints, and besides that, it only contains equality constraints with non-negative constants on the right side. Using [matrices](./linear-algebra/matrix.md), this problem can be expressed more concisely:

$$
\min\{c^Tx : Ax = b \ge 0,~ x\ge 0\}.
$$

where $x = (x_i) \in \mathbf R^n$ are the decision variables, $b = (b_j) \in \mathbf R^m$, and $A = (a_{ji}) \in \mathbf R^{m \times n}$ are constants involved in the constraints. The scale of a linear programming problem refers to the number of its decision variables and the number of its constraints.

???+ tip "Vector Inequality"
    Vector inequalities like $b \ge 0$ will appear multiple times in this article. Generally, for vectors $x, y \in \mathbf R^n$, the inequality $x \le y$ means $\forall i(x_i \le y_i)$, i.e., comparing real numbers dimension by dimension. This relationship is a [partial order relation](./order-theory.md#binary-relations) on a vector space, meaning there exist cases where two vectors cannot be compared.

The choice of standard form is only for the convenience of writing and has no special significance, as any linear programming problem can be equivalently written in the following six forms:

$$
\begin{aligned}
&\min\{c^Tx : Ax = b,~ x\ge 0\},\\
&\min\{c^Tx : Ax \ge b\},\\
&\min\{c^Tx : Ax \ge b,~ x\ge 0\},\\
&\max\{c^Tx : Ax = b,~ x\ge 0\}, \\
&\max\{c^Tx : Ax \le b\},\\
&\max\{c^Tx : Ax \le b,~ x\ge 0\}.\\
\end{aligned}
$$

The following operations can equivalently transform all linear programming problems into one of these six forms:

1.  By adding a negative sign, i.e., changing $c$ to $-c$, maximization and minimization problems can be converted into each other.
2.  By adding a negative sign, i.e., replacing $a_j^Tx \lesseqqgtr b_j$ with $-a_j^Tx \gtreqqless -b_j$, the two directions of inequality constraints can be converted into each other, or the right-hand constant of an equality constraint can be made non-negative.
3.  All equality constraints $a_j^Tx = b_j$ can be replaced by two opposite inequality constraints $a_j^Tx \ge b_j$ and $a_j^Tx \le b_j$.
4.  All inequality constraints $a_j^Tx \le(\ge) b_j$ can be converted into equality constraints $a_j^Tx +(-) s_j = b_j$ by adding a non-negative slack variable $s_j$, along with the corresponding non-negative constraint $s_j \ge 0$.
5.  If a decision variable $x_i$ does not have a non-negative constraint, it can be replaced by the difference of two non-negative variables, i.e., $x_i = x^+_i - x^-_i$ where $x^+_i, x^-_i \ge 0$.

The scale of the linear programming problem obtained through these operations does not exceed twice the scale of the original problem, and the feasible and optimal solutions of these problems are easily convertible. Therefore, for a general linear programming problem, it can always be first converted into standard form (or one of the six forms above) before being solved.

??? example "Example"
    Consider the linear programming problem:
    
    $$
    \begin{aligned}
    \max\;& 3x_1 - 2x_2 + x_3 \\
    \text{subject to }& 2x_1 + 3x_2 + 4x_3 \ge 1,\\
    & 3x_1 + 4x_2 \le 5,\\
    & 5x_2 - x_3 = -1, \\
    & x_1, x_2 \ge 0.
    \end{aligned}
    $$
    
    Through operations 1, 2, and 3, it can be converted into the form $\min\{c^Tx : Ax \ge b\}$, i.e.,
    
    $$
    \begin{aligned}
    \min\;& -3x_1 + 2x_2 - x_3 \\
    \text{subject to }& 2x_1 + 3x_2 + 4x_3 \ge 1,\\
    & -3x_1 - 4x_2 \ge -5,\\
    & 5x_2 - x_3 \ge -1, \\
    & -5x_2 + x_3 \ge 1, \\
    & x_1 \ge 0,\\
    & x_2 \ge 0.
    \end{aligned}
    $$
    
    Through operations 4 and 5, it can be converted into the form $\max\{c^Tx : Ax = b,~ x\ge 0\}$, i.e.,
    
    $$
    \begin{aligned}
    \max\;& 3x_1 - 2x_2 + x^+_3 - x^-_3 \\
    \text{subject to }& 2x_1 + 3x_2 + 4x^+_3 - 4x^-_3 - x_4 = 1,\\
    & 3x_1 + 4x_2 + x_5 = 5,\\
    & 5x_2 - x^+_3 + x^-_3 = -1, \\
    & x_1, x_2, x^+_3, x^-_3, x_4, x_5 \ge 0.
    \end{aligned}
    $$

### Feasible Region and Solutions to the Problem

The set of all feasible solutions $\mathcal D\subseteq\mathbf R^n$ is called the **feasible region** of the linear programming problem $P$. Geometrically, each inequality constraint $a_j^T x \le b_j$ describes a half-space $\{x\in\mathbf R^n:a_j^T x \le b_j\}$, and each equality constraint $a^T_jx = b_j$ describes a hyperplane $\{x\in\mathbf R^n:a_j^Tx=b_j\}$. Therefore, the feasible region is necessarily the intersection of a finite number of half-spaces and hyperplanes. In the field of optimization[^poly-names], such a geometric object is usually called a **polyhedron** in $\mathbf R^n$. A polyhedron is always a closed convex set, but it is not necessarily bounded. A bounded polyhedron is also called a **polytope**. A polytope can be viewed as a generalization of a polygon in the plane to higher-dimensional space, while a polyhedron further generalizes this to potentially unbounded cases.

???+ example "Examples of Polyhedra"
    Here are some common polyhedra:
    
    1.  The empty set $\varnothing$, also called a **nullitope**, with a defined dimension of $-1$.
    2.  An **affine subspace**, which is the intersection of several hyperplanes $\{x\in\mathbf R^n:Ax = b\}$. It corresponds to the solution set of the system of linear equations $Ax = b$: if the system has no solution, it is the empty set; otherwise, it can always be written in the form $x_0+V$, where $x_0\in\mathbf R^n$ and $V\subseteq\mathbf R^n$ is an $(n-\operatorname{rank}A)$-dimensional linear subspace. In particular, a hyperplane is also an affine subspace.
    3.  A **polyhedral cone**, which is the set of all non-negative linear combinations of a finite number of points $\{x_i\}$ in space, $\{\sum_i\alpha_ix_i:\alpha_i\ge 0\}$. It is a convex cone with its vertex at the origin. Equivalently, it can be viewed as a polyhedron formed by several hyperplanes passing through the origin, i.e., $\{x\in\mathbf R^n : Ax\le 0\}$. In particular, a half-space is also a polyhedral cone.
    4.  A polytope, which is a bounded polyhedron. In particular, $-1, 0, 1, 2, 3$-dimensional polytopes are the common empty set, point, line segment, polygon, and (in the usual sense) polyhedron. A set is a polytope if and only if it is the convex hull of a finite number of points $\{x_i\}$, $\{\sum_i\alpha_ix_i:\alpha_i\ge 0,~\sum_i\alpha_i=1\}$. A $k$-dimensional polytope is at least the convex hull generated by $k+1$ points.
    5.  A **simplex**, which is a $k$-dimensional polytope generated by exactly $k+1$ points. It is the simplest $k$-dimensional polytope. In particular, $-1, 0, 1, 2, 3$-dimensional simplices are the empty set, point, line segment, triangle, and tetrahedron, respectively. The simplest example of a $k$-dimensional simplex is $\{x\in\mathbf R^{k+1}:x_i\ge 0,~\sum_ix_i=1\}$. In fact, any $k$-dimensional simplex can be transformed into this special case via an affine transformation (i.e., translation and scaling). It is worth noting that the simplex method does not actually operate on a simplex.
    
    Any polyhedron can be viewed as the [Minkowski sum](../geometry/convex-hull.md#minkowski-sum) of a polyhedral cone and a polytope: the former describes the unbounded part of the polyhedron, and the latter describes the shape of the bounded part. This polyhedral cone is unique: the polyhedral cone obtained from the decomposition of the polyhedron $\{x\in\mathbf R^n:Ax\le b\}$ is necessarily $\{x\in\mathbf R^n:Ax\le 0\}$.

The solutions to linear programming are closely related to the structure of the polyhedron. For a polyhedron $\mathcal D\subseteq\mathbf R^n$ and a vector $c\in\mathbf R^n\setminus\{0\}$, consider the following linear programming problem $P$: (the case for minimization can be discussed similarly)

$$
\max\{c^Tx:x\in\mathcal D\}.
$$

Geometrically, this is equivalent to moving the hyperplane $H:c^Tx = z$ along the direction of vector $c$ such that $z$ is as large as possible, provided that $H$ and the feasible region $\mathcal{D}$ have at least one intersection point. There are three possibilities:

-   The feasible region $\mathcal D$ is the empty set. This indicates that problem $P$ has no feasible solution, and some of its constraints are contradictory. In this case, problem $P$ is called **infeasible**, and its optimal value is defined as $-\infty$.

-   The feasible region $\mathcal D$ is non-empty, but it contains a ray with direction vector $d$ such that $c^Td>0$, i.e., there exists $x_0\in\mathbf R^n$ such that $x_0+td\in\mathcal D$ holds for all $t\ge 0$. Since the hyperplane $H$ can be moved indefinitely along the direction of vector $c$, and during the movement, the set $H\cap\mathcal D$ contains at least one point from this ray and is therefore non-empty, the objective function $c^Tx = c^Tx_0 + tc^Td$ can take on arbitrarily large values. In this case, problem $P$ is called **unbounded**, and its optimal value is defined as $+\infty$.

-   The feasible region $\mathcal D$ is non-empty and does not contain any such ray. In this case, problem $P$ is called **bounded**. Let $z^*\in\mathbf R$ be the optimal value of problem $P$. The hyperplane $H^*:c^Tx = z^*$ is in a critical position: it intersects the polyhedron $\mathcal D$, and $\mathcal D$ is contained within the half-space $\{x:c^Tx\le z^*\}$. Such a hyperplane is called a **supporting hyperplane** of the polyhedron $\mathcal D$. The optimal solution set of problem $P$ is $H^*\cap\mathcal D$. As the intersection of a supporting hyperplane and a polyhedron, the set $H^*\cap\mathcal D$ is necessarily a polyhedron and is contained in the boundary of $\mathcal D$. It is called a **face** of the polyhedron $\mathcal D$. Figuratively, a polyhedron is enclosed by these faces. In addition to these faces formed by the intersection of a supporting hyperplane and the polyhedron, generally, a polyhedron has two other faces: the empty set and the polyhedron itself. All faces of a polyhedron form the structure of a [lattice](../math/order-theory.md#directed-sets-and-lattices) under the set inclusion relation.

    The dimension of a face of a $d$-dimensional polyhedron is an integer between $-1$ and $d$. A face of dimension $0$ (i.e., a point) is called a **vertex** or **corner point** of the polyhedron $\mathcal D$, a face of dimension $1$ is called an **edge**, and a face of dimension $d-1$ is called a **facet**. However, not all polyhedra have vertices. Because a face of a face of a polyhedron is still a face of the polyhedron, and only affine subspaces have no strictly smaller non-empty faces, all minimal faces of a polyhedron $\mathcal D$ are affine subspaces. Moreover, the minimal faces of the same polyhedron have the same dimension; in particular, the dimension of the minimal faces of the polyhedron $\mathcal D=\{x\in\mathbf R^n:Ax\le b\}$ is $n-\operatorname{rank}A$.

    Since the faces of a polyhedron are the solution sets of bounded linear programming problems, it is necessary to understand how to determine the equations of the faces of a polyhedron. Suppose the polyhedron $\mathcal D$ is described by a set of constraints $a_j^Tx \lesseqqgtr b_j$, and $F$ is a face of $\mathcal D$. If a constraint holds with equality for all $x\in F$, that constraint is said to be **tight** on face $F$. Points on face $F$ obviously satisfy the system of equations obtained by setting these tight constraints to equality, and the intersection of the affine subspace determined by this system of equations and the polyhedron $\mathcal D$ is the face $F$. Conversely, by selecting any subset of the constraints of the polyhedron $\mathcal D$, setting them to equality, and solving the resulting system, the intersection of the resulting affine subspace and the polyhedron is a face of $\mathcal D$. Moreover, the more tight constraints selected, the smaller the resulting face (in terms of inclusion).

    In particular, for the feasible region $\mathcal D=\{x\in\mathbf R^n:Ax=b,~x\ge 0\}$ of a linear programming problem in standard form, the rank of the coefficient matrix $\begin{pmatrix}A\\ I\end{pmatrix}$ is $n$; therefore, its minimal faces are its vertices. That is to say, if the problem is bounded, its optimal solution can always be chosen as a vertex. Moreover, this vertex can be obtained by selecting $n$ linearly independent tight constraints and solving them simultaneously. This is exactly the convenience of the standard form of linear programming.

???+ example "Example"
    In the figure below, $\mathcal D$ is the feasible region. When the coefficients in the objective function are $c_1, c_2, c_3$, they correspond to the cases of a unique optimal solution, multiple optimal solutions, and an unbounded case, respectively. For the first two cases, the corresponding red thick solid line is (one of) the supporting hyperplanes corresponding to the solution set, and the optimal solution sets are the vertex $B$ and the edge $\overline{CD}$ of the polyhedron $\mathcal D$, respectively. For the third case, because the feasible region $\mathcal D$ contains a ray in the direction of $c_3$, the hyperplane with $c_3$ as its normal vector can move indefinitely along the $c_3$ direction, and thus the problem is unbounded.
    
    ![](./images/lp-feasible.svg)

These discussions ignore the case where $c=0$. In this case, the linear programming problem obviously cannot be unbounded, so either the problem itself is infeasible, or the optimal value is $0$, and the optimal solution set is $\mathcal D$ itself. This type of special linear programming is also called **feasibility linear programming**.

It is worth noting that determining whether a linear programming problem is feasible, whether it is bounded, and finding a feasible solution to a system of inequalities are all as difficult as solving the linear programming problem itself[^reducible]. For example, the proof of the strong duality theorem below shows that solving a bounded linear programming problem is equivalent to finding a feasible solution to a set of inequalities. Therefore, for tasks such as determining whether a system of inequalities has a solution or whether a system of equations has a non-negative solution, the most effective way is to solve the corresponding feasibility linear programming[^other-methods].

Additionally, if a constraint of a linear programming problem is not tight on any face of the feasible region, then this constraint is **redundant**. In the example of the master at the beginning of this article, the working time constraint is a redundant constraint. The problem of determining whether a given inequality $a_j^Tx\le b_j$ is redundant in a given system of inequalities can be solved by solving the linear programming problem $\max\{a_j^Tx:x\in\mathcal D\}$ and comparing it with $b_j$.

## Common Algorithms

In competitive programming, few problems can only be solved using linear programming algorithms. Most problems that can be solved via linear programming can also be solved using more specialized and efficient algorithms, such as network flow.

Common algorithms for solving linear programming problems include:

-   [Simplex Method](./simplex.md)
-   Ellipsoid Method
-   Interior Point Method

Although the worst-case complexity of the simplex method is exponential and the complexity of the interior point method is polynomial, both types of algorithms perform exceptionally well on most practical problems. In contrast, while the theoretical complexity of the ellipsoid method is polynomial, it is usually slow and not practical.

It is currently unknown whether there exists a strongly polynomial-time algorithm for linear programming problems.

## Duality

Every linear programming problem corresponds to a dual problem. The solutions to the primal and dual problems are closely related. Through the dual problem, one can not only gain a deeper understanding of the problem structure but often improve the efficiency of solving the primal problem.

For a linear programming problem $P$ (where all lowercase variables are vectors):

$$
\begin{aligned}
\min_{x_1,x_2,x_3}\;& c_1^Tx_1 + c_2^Tx_2 + c_3^Tx_3 \\
\text{subject to }& A_{11}x_1 + A_{12}x_2 + A_{13}x_3 \ge b_1,\\
& A_{21}x_1 + A_{22}x_2 + A_{23}x_3 = b_2,\\
& A_{31}x_1 + A_{32}x_2 + A_{33}x_3 \le b_3,\\
& x_1\ge 0,~ x_3\le 0,
\end{aligned}
$$

Its dual problem $D$ is the linear programming problem:

$$
\begin{aligned}
\max_{y_1,y_2,y_3}\;&b_1^Ty_1+b_2^Ty_2+b_3^Ty_3 \\
\text{subject to }&A_{11}^Ty_1 + A_{21}^Ty_2 + A_{31}^Ty_3\le c_1,\\
&A_{12}^Ty_1 + A_{22}^Ty_2 + A_{32}^Ty_3 = c_2,\\
&A_{13}^Ty_1 + A_{23}^Ty_2 + A_{33}^Ty_3 \ge c_3,\\
&y_1\ge 0,~ y_3\le 0.
\end{aligned}
$$

Here, the decision variables $y_1, y_2, y_3$ of the dual problem are the Lagrange multipliers for the three types of constraints in the primal problem; conversely, the decision variables $x_1, x_2, x_3$ of the primal problem are the Lagrange multipliers for the three types of constraints in the dual problem. It is easy to verify that the dual of the dual problem is the primal problem.

The correspondence between the primal problem $P$ and the dual problem $D$ is as follows:

| Minimization Problem | Maximization Problem |
| :---: | :---: |
| Greater-than-or-equal-to constraint | Non-negative variable |
| Less-than-or-equal-to constraint | Non-positive variable |
| Equality constraint | Unconstrained variable |
| Non-negative variable | Less-than-or-equal-to constraint |
| Non-positive variable | Greater-than-or-equal-to constraint |
| Unconstrained variable | Equality constraint |
| Objective function coefficient | Constraint right-hand side constant |
| Constraint right-hand side constant | Objective function coefficient |

Specifically, the dual of the standard form linear programming problem:

$$
\min\{c^Tx:Ax=b,~x\ge 0\}
$$

is:

$$
\max\{b^Ty:A^Ty\le c\}.
$$

### Duality Principle

The primal and dual problems are not only mirror images of each other in form, but their solutions are also closely related. This is called the **duality principle**. For convenience, this section uses the standard form of the primal problem when stating and proving theorems.

First, the **weak duality theorem** states that the maximum value of the dual problem does not exceed the minimum value of the primal problem.

???+ note "Weak Duality Theorem"
    For all $A\in\mathbf R^{m\times n}$, $b\in\mathbf R^m$, and $c\in\mathbf R^n$, we always have:
    
    $$
    \max\{b^Ty:A^Ty\le c\} \le \min\{c^Tx:Ax=b,~x\ge 0\}.
    $$
    
    ??? note "Proof"
        If either the primal or dual problem is infeasible, the inequality is trivial. Assume both problems are feasible. Then, for all feasible $x$ and $y$, we have:
        
        $$
        b^Ty = x^TA^Ty \le x^Tc.
        $$
        
        Therefore, taking the extrema on both sides yields the weak duality theorem.

To further discuss the relationship between the solutions of the primal and dual problems, we need Farkas' Lemma (and its various variants). It provides the necessary and sufficient conditions for the existence of non-negative solutions to a system of linear equations.

???+ note "Farkas' Lemma"
    For $A\in\mathbf R^{m\times n}$ and $b\in\mathbf R^m$, exactly one of the following cases holds:
    
    1.  There exists $x\in\mathbf R^n$ such that $Ax=b$ and $x\ge 0$;
    2.  There exists $y\in\mathbf R^m$ such that $A^T y\ge 0$ and $b^Ty<0$.
    
    ??? note "Proof"
        If both cases were to hold simultaneously, then $0\le (A^Ty)^Tx = y^T(Ax) = b^Ty<0$, which is a contradiction. Thus, at most one case holds. Next, we show that at least one case holds. Let $C=\{Ax:x\ge 0\}$ be the polyhedral cone generated by the column vectors of $A$. If $b\in C$, then case 1 holds; otherwise, we show case 2 holds. Since the polyhedral cone $C$ can also be written as the intersection of finitely many half-spaces passing through the origin, it is a closed convex set. Since $b\notin C$, by the hyperplane separation theorem, there exist $y\in\mathbf R^m$ and $\alpha\in\mathbf R$ such that $b^Ty<\alpha$ and $z^Ty>\alpha$ for all $z\in C$. Since $0\in C$, we have $\alpha<0$, which implies $b^Ty<0$. Also, since $t(A^Ty)^Tx>\alpha$ for all $x\ge 0$ and $t>0$, letting $t\to+\infty$ implies $(A^Ty)^Tx\ge 0$ for all $x\ge 0$, i.e., $A^Ty\ge 0$. This is case 2.

Geometrically, case 1 states that point $b$ lies within the polyhedral cone $C$ generated by the columns of $A$; case 2 states that there exists a hyperplane $H:y^Tx = 0$ passing through the origin with normal vector $y$ that strictly separates point $b$ from the polyhedral cone $C$. Therefore, Farkas' Lemma is equivalent to a [Hyperplane Separation Theorem](https://en.wikipedia.org/wiki/Hyperplane_separation_theorem).

Using Farkas' Lemma, we can derive a method to determine if a primal problem is unbounded based on the feasibility of the primal and dual problems.

???+ note "Corollary"
    A linear programming problem is unbounded if and only if it is feasible and its dual problem is infeasible.
    
    ??? note "Proof"
        Again, take the standard form of the primal problem as an example. For general linear programming problems, one can simply convert them to standard form, as the conversion described [previously](#standard-form) does not change the feasibility or boundedness of the problem or its dual.
        
        On one hand, if the primal problem is unbounded, it is clearly feasible, and its optimal value is $-\infty$. In this case, the dual problem must be infeasible; otherwise, its optimal value would not be less than some real number, contradicting the weak duality theorem.
        
        On the other hand, suppose the primal problem is feasible and the dual problem is infeasible. Write the free variables in the constraint $A^Ty\le c$ as the difference of two non-negative variables $y=y^+-y^-$, and add non-negative slack variables $s$. This is equivalent to the constraint $Mz=c$ and $z\ge 0$, where $M=(A^T,-A^T,I)$ and $z=(y^+,y^-,s)$. Since $M^Td=(Ad,-Ad,d)$, applying Farkas' Lemma to $M$ and $c$ shows that either there exists $y$ such that $A^Ty\le c$, or there exists $d\ge 0$ such that $Ad=0$ and $c^Td<0$, one of which must hold. By assumption, the latter holds. At this point, taking any feasible solution $x_0$ of the primal problem, we have $A(x_0+td)=b$ and $x_0+td\ge 0$ for all $t\ge 0$, while $c^T(x_0+td)=c^Tx_0+tc^Td\to-\infty~(t\to+\infty)$. This shows the primal problem is unbounded.

Combining the weak duality theorem and this corollary, the solutions to the primal and dual problems can only fall into the following four cases:

1.  Both primal and dual problems are infeasible, i.e., $-\infty\le+\infty$;
2.  Primal problem is infeasible, dual problem is unbounded, i.e., $+\infty\le+\infty$;
3.  Primal problem is unbounded, dual problem is infeasible, i.e., $-\infty\le-\infty$;
4.  Both primal and dual problems are bounded.

For the fourth case, a stronger conclusion holds: the optimal values of the primal and dual problems are equal. Combining the last three cases, we obtain the **strong duality theorem**: as long as either the primal or the dual problem is feasible, their optimal values are necessarily equal.

???+ note "Strong Duality Theorem"
    For all $A\in\mathbf R^{m\times n}$, $b\in\mathbf R^m$, and $c\in\mathbf R^n$, we have:
    
    $$
    \max\{b^Ty:A^Ty\le c\} = \min\{c^Tx:Ax=b,~x\ge 0\}.
    $$
    
    provided that at least one of the two sets is non-empty.
    
    ??? note "Proof"
        In the previous discussion, the only case where the optimal value was not determined was when both the primal and dual problems are feasible. In this case, consider the following feasibility linear programming problem $Q$:
        
        $$
        \max\{0:c^Tx \le b^Ty,~Ax=b,~x\ge 0,~A^Ty\le c\}.
        $$
        
        If problem $Q$ has a feasible solution $(x^*,y^*)\in\mathbf R^n\times\mathbf R^m$, then by the weak duality theorem and optimality, we have:
        
        $$
        b^Ty^* \le \max\{b^Ty:A^Ty\le c\} \le \min\{c^Tx:Ax=b,~x\ge 0\} \le c^Tx^*,
        $$
        
        But $c^Tx^*\le b^Ty^*$, so all these inequalities must be equalities. That is, not only does strong duality hold, but $x^*$ and $y^*$ are the optimal solutions to the primal and dual problems, respectively.
        
        Therefore, we only need to prove that problem $Q$ is feasible. Suppose not. Following the proof of the corollary above, consider the dual problem $DQ$ of problem $Q$:
        
        $$
        \min\{c^T\mu - b^T\lambda : ct - A^T\lambda \ge 0,~ -bt + A\mu = 0,~t\ge 0,~\mu\ge 0\}.
        $$
        
        Since $(t,\lambda,\mu)=(0,0,0)$ is a feasible solution to the dual problem $DQ$, by the corollary above, problem $Q$ being infeasible implies that the dual problem $DQ$ is unbounded, i.e., there exists a set $(t^*,\lambda^*,\mu^*)$ such that:
        
        $$
        c^T\mu^* - b^T\lambda^* <0,~ ct^* - A^T\lambda^* \ge 0,~ -bt^* + A\mu^* = 0,~t^*\ge 0,~\mu^*\ge 0.
        $$
        
        At this point, if $t^*>0$, these inequalities actually show that $(x,y)=(\mu^*/t^*,\lambda^*/t^*)$ is a feasible solution to the aforementioned problem, contradicting the assumption. Thus, we must have $t^*=0$. This implies:
        
        $$
        c^T\mu^* < b^T\lambda^*,~ A^T\lambda^*\le 0,~ A\mu^*=0,~\mu^*\ge 0.
        $$
        
        However, since we have assumed that the primal and dual problems in the theorem are both feasible, i.e., there exists $(x_0,y_0)$ such that:
        
        $$
        Ax_0 = b,~ x_0\ge 0,~ A^Ty_0\le c
        $$
        
        holds, we have:
        
        $$
        0 = (A\mu^*)^Ty_0 = (A^Ty_0)^T\mu^* \le c^T\mu^* < b^T\lambda^* = x_0^TA^T\lambda^* \le 0.
        $$
        
        This is clearly a contradiction. This contradiction shows that problem $Q$ is feasible, which in turn shows that strong duality holds.

From the proof of the strong duality theorem, we can also derive the following corollary:

???+ note "Corollary"
    Let $x^*$ and $y^*$ be feasible solutions to the primal and dual problems satisfying strong duality, i.e., $c^Tx^* = b^Ty^*$. Then they are the optimal solutions to the primal and dual problems, respectively.

The strong duality theorem shows that for a feasible linear programming problem, one only needs to solve its dual problem to obtain the optimal value of the primal problem.

### Complementary Slackness Conditions

As with other optimization problems, complementary slackness conditions are part of the optimality conditions for linear programming problems. Furthermore, because the objective function is linear, for linear programming problems, the complementary slackness conditions are both necessary and sufficient for a feasible solution to be an optimal solution.

The so-called **complementary slackness** condition states that a variable in the dual (primal) problem can take a non-zero value only if the corresponding constraint in the primal (dual) problem is satisfied with equality (i.e., the constraint is tight). If we treat taking a non-zero variable value as a "slack" constraint, this is equivalent to saying that the corresponding variables and constraints in the primal and dual problems cannot both be slack. Hence, this condition is called the complementary slackness condition.

Taking the standard form of a linear programming problem as an example, the following conclusion holds:

???+ note "Theorem"
    Suppose $x^*$ and $y^*$ are feasible solutions to the primal problem $\min\{c^Tx:Ax=b,~x\ge 0\}$ and the dual problem $\max\{b^Ty:A^Ty\le c\}$, respectively. Then $x^*$ and $y^*$ are optimal solutions to the primal and dual problems, respectively, if and only if the complementary slackness conditions hold, i.e.,
    
    $$
    (x^*)^T(A^Ty^*-c) = 0
    $$
    
    holds.
    
    ??? note "Proof"
        Since $x^*$ and $y^*$ are both feasible solutions, we have
        
        $$
        b^Ty^* - c^Tx^* = (x^*)^T(A^T y^* - c).
        $$
        
        Therefore, the complementary slackness condition holds if and only if $b^Ty^* = c^Tx^*$. According to the corollary of the Strong Duality Theorem, this condition holds if and only if $x^*$ and $y^*$ are optimal solutions to the primal and dual problems, respectively.

The standard form may be too specific. A slightly more general form of this theorem is as follows:

???+ note "Theorem"
    Suppose $x^*$ and $y^*$ are feasible solutions to the primal problem $\min\{c^Tx:Ax\ge b,~x\ge 0\}$ and the dual problem $\max\{b^Ty:A^Ty\le c,~y\ge 0\}$, respectively. Then $x^*$ and $y^*$ are optimal solutions to the primal and dual problems, respectively, if and only if the complementary slackness conditions hold, i.e.,
    
    $$
    (x^*)^T(A^Ty^*-c) = (y^*)^T(Ax^*-b) = 0
    $$
    
    holds.
    
    ??? note "Proof"
        The proof is essentially the same as above, except that this time the difference is written as
        
        $$
        b^Ty^* - c^Tx^* = (x^*)^T(A^T y^* - c) - (y^*)^T(Ax^*-b).
        $$

The complementary slackness conditions provide a simple criterion for judging the optimality of a feasible solution to a linear programming problem.

### Primal-Dual Method

The dual problem can assist in solving the primal problem. A method often used in solving linear programming problems is the **primal-dual method**. It gradually improves the solution to the dual problem by solving a series of relatively simple auxiliary problems, thereby obtaining the optimal solution to the primal problem.

For the primal problem in standard form:

$$
(P)\qquad\min\{c^Tx : Ax=b\ge 0,~ x\ge 0\}
$$

and its dual problem:

$$
(D)\qquad\max\{b^Ty : A^Ty\le c\},
$$

As explained in the previous section, to find their optimal solutions, we only need to find a set of feasible solutions for problems $(P)$ and $(D)$ that satisfy the complementary slackness condition $x^T(A^Ty-c)=0$. We can consider the following process:

1.  Starting from a feasible solution $y$ of the dual problem $(D)$, calculate the set of tight constraints for the dual problem:

    $$
    I = \{i : (A^Ty - c)_i = 0\}.
    $$

2.  According to the complementary slackness condition, if there exists a feasible solution $x$ to problem $(P)$ such that $x_i>0$ only when $i\in I$, it means an optimal solution has been found. Therefore, consider the linear programming problem:

    $$
    (RP)\qquad
    \begin{aligned}
    \min_{x,s}\;& 1^Ts \\
    \text{subject to } & Ax + s = b, \\
    & x_i \ge 0,~\forall i \in I,\\
    & x_i = 0,~\forall i \notin I,\\
    & s \ge 0.
    \end{aligned}
    $$

3.  If the minimum value of problem $(RP)$ is $0$, then $x^*$ in the optimal solution $(x^*,0)$ is the optimal solution to the primal problem $(P)$. Otherwise, we can find the solution $\bar y$ to its dual problem $(DRP)$:

    $$
    (DRP)\qquad
    \begin{aligned}
    \max_{y}\;& b^Ty \\
    \text{subject to }& \sum_{j}a_{ji}y_j \le 0,~\forall i\in I,\\
    & y \le 1.
    \end{aligned}
    $$

    According to the Strong Duality Theorem, $b^T\bar y = 1^Ts^*>0$.

4.  Improve the feasible solution of the dual problem $(D)$ using the solution to problem $(DRP)$. Let $y' = y + \varepsilon \bar y$, where $\varepsilon>0$. Then we must have $b^Ty' = b^Ty + \varepsilon b^T\bar y > b^Ty$. Therefore, as long as $y'$ remains a feasible solution to the dual problem $(D)$, we should choose the value of $\varepsilon$ as large as possible.

    For $i\in I$, we have

    $$
    \sum_ja_{ji}y'_j = \sum_ja_{ji}y_j + \varepsilon \sum_ja_{ji}\bar y_j \le c_i,
    $$

    So, these constraints of problem $(D)$ are always satisfied.

    For the remaining constraints, i.e., when $i\notin I$, we only need to take

    $$
    \varepsilon = \min\left\{\dfrac{c_i - \sum_{j}a_{ji}y_j}{\sum_{j}a_{ji}\bar y_j}:i\notin I,~\textstyle\sum_{j}a_{ji}\bar y_j>0\right\}
    $$

    to improve the dual solution as much as possible while maintaining feasibility, then return to step 1 to continue iterating. Specifically, if the set in the above expression is empty, i.e., $\varepsilon=+\infty$, then the dual problem $(D)$ is unbounded, and the primal problem $(P)$ is infeasible.

In this process, only problem $(DRP)$ actually needs to be solved; it is linked to problem $(RP)$ via the Strong Duality Theorem. Problem $(DRP)$ provides a direction to improve the dual solution, and compared to the dual problem $(D)$ itself, the form of problem $(DRP)$ is simpler. Problem $(DRP)$ is always feasible ($y=0$ is a feasible solution), and the constraint $y\le 1$ is just a normalization condition to ensure that problem $(DRP)$ is bounded.

In competitive programming, the primal-dual method is widely applied to various combinatorial optimization problems. For example, the [Hungarian Algorithm](../graph/graph-matching/bigraph-weight-match.md#hungarian-algorithm-kuhnmunkres-algorithm) for maximum weight bipartite matching, the [Cycle-Canceling Algorithm](../graph/flow/min-cost.md) and [SSP Algorithm (Primal-Dual Algorithm)](../graph/flow/min-cost.md#ssp-algorithm) for minimum cost flow, [Dijkstra's Algorithm](../graph/shortest-path.md#dijkstras-algorithm) for shortest paths, and the [Ford–Fulkerson Augmenting Algorithm](../graph/flow/max-flow.md#fordfulkerson-augmentation) for maximum flow can all be viewed as direct applications of the primal-dual method.

## Integer Programming

**Integer programming** usually refers to **integer linear programming (ILP)**. The standard form of integer linear programming is as follows:

$$
\begin{aligned}
\min_{x}\; & c^Tx \\
\text{subject to } & Ax = b \ge 0,\\
& x \ge 0,\\
& x \in \mathbf Z^n,
\end{aligned}
$$

where $A\in\mathbf R^{m\times n}$, $b\in\mathbf R^m$, and $c\in\mathbf R^n$. That is, integer linear programming is the problem obtained by adding the constraint that decision variables must be integers to a linear programming problem.

Integer constraints significantly increase the complexity of integer programming problems. Many combinatorial optimization problems, such as the knapsack problem, the satisfiability problem, and numerous optimization problems in graph theory, can be expressed as integer programming models, and most of these have been proven to be NP-hard.

### Totally Unimodular Matrices

Precisely for this reason, for many large-scale integer optimization problems, one sometimes considers relaxing the integer constraints and solving a linear programming problem instead. Generally, the optimal value of the relaxed linear programming problem is only a lower bound estimate of the original integer programming problem (assuming the problem is a minimization problem). However, if the optimal solution to the relaxed linear programming problem happens to be an integer solution, then it is also the optimal solution to the original integer programming problem.

A natural question is whether there exist conditions that guarantee that the optimal solutions to linear programming problems are always integers. The concept of a totally unimodular matrix provides such a condition.

???+ abstract "Totally Unimodular Matrix"
    If the determinant of every square submatrix of a matrix $A\in\mathbf R^{m\times n}$ is $0$ or $\pm 1$, then the matrix $A$ is called a **totally unimodular matrix**.

In particular, all elements of a totally unimodular matrix are $0$ or $\pm 1$. Using the concept of a totally unimodular matrix, the following conclusion can be stated:

???+ note "Theorem"
    For a totally unimodular matrix $A\in\mathbf Z^{m\times n}$, $b\in\mathbf Z^{m}$, and $c\in\mathbf Z^n$, the linear programming problem and its dual problem
    
    $$
    \min\{c^Tx : Ax=b,x\ge 0\} = \max\{b^Ty: A^Ty\le c\}
    $$
    
    both have integer optimal solutions, provided they are bounded.
    
    ??? note "Proof"
        As stated earlier, the set of optimal solutions to a linear programming problem can be taken as one of its minimal faces, which is the solution to a system of equations formed by a set of linearly independent tight constraints:
        
        $$
        \{x\in\mathbf R^n : a_j^Tx = b_j,~\forall j\in J\}.
        $$
        
        Let this system be $A_Jx=b_J$, where $A_J=(A_1,A_2)$, and $A_1$ is a full-rank square matrix with determinant $\pm 1$. Then, by Cramer's rule, the solution
        
        $$
        x = \begin{pmatrix}A_1^{-1}b_J \\ 0\end{pmatrix}
        $$
        
        is an integer solution on the minimal face.

In common graph theory models, the coefficient matrices of linear programming problems corresponding to network flow, shortest paths, bipartite matching, etc., are totally unimodular. Therefore, as long as these problems only involve integer parameters, their optimal solutions can be taken as integers without worrying about the linear programming solution corresponding to fractional flows or fractional matchings. Thus, [Maximum Flow](../graph/flow/max-flow.md), [Minimum Cut](../graph/flow/min-cut.md), [Minimum Cost Flow](../graph/flow/min-cost.md), [Shortest Path](../graph/shortest-path.md), [Difference Constraints](../graph/diff-constraints.md), and [Bipartite Maximum (Weight) Matching and Minimum Vertex Cover](../graph/graph-matching/bigraph-match.md#linear-programming-form) can all be solved by converting them into linear programming problems. Furthermore, maximum flow and minimum cut, shortest path and difference constraints, and bipartite maximum matching and minimum vertex cover are duals of each other.

In addition, there are some common graph theory models where all feasible solutions happen to be the set of all vertices of a polytope whose vertices are all integers. Therefore, by cleverly selecting constraints, the solution to the corresponding combinatorial optimization problem can be exactly the optimal solution to a linear programming problem. For example, graph theory models such as general graph matching and spanning trees fall into this category; therefore, [General Graph Maximum (Weight) Matching](../graph/graph-matching/general-weight-match.md) and [Minimum Spanning Tree](../graph/mst.md) can also be converted into linear programming problems.

## References and Notes

-   Schrijver, Alexander. Theory of linear and integer programming. John Wiley & Sons, 1998.
-   Papadimitriou, Christos H., and Kenneth Steiglitz. Combinatorial optimization: algorithms and complexity. Courier Corporation, 1998.
-   [Duality in linear programming. Part 1—definition and construction. by adamant - Codeforces blog](https://codeforces.com/blog/entry/105049)
-   [Duality in linear programming. Part 2—in competitive programming. by adamant - Codeforces blog](https://codeforces.com/blog/entry/105789)

[^poly-names]: Different literature may define these two terms differently: some literature refers to the bounded case as a "polyhedron" and the unbounded case as a "polytope"; some literature does not assume they must be convex sets; some literature uses "polyhedron" to refer to polytopes in three-dimensional space. This article adopts the definitions consistent with literature such as Schrijver (1998) and Boyd and Vandenberghe (2004).

[^reducible]: A more rigorous statement is that they can be reduced to each other in polynomial time.

[^other-methods]: Other methods for solving systems of inequalities include the Fourier–Motzkin elimination method and the Agmon–Motzkin–Schoenberg relaxation method, etc. They are more direct, but their efficiency is often not high.
