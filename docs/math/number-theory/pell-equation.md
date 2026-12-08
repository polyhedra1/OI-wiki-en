Prerequisite Knowledge: [Continued Fraction](./continued-fraction.md), [Quadratic Field](./quadratic.md)

## Introduction

This article discusses the solution to the (generalized) Pell's equation. The generalized Pell's equation refers to the Diophantine equation with respect to $x$ and $y$:

$$
x^2-Dy^2=N,
$$

where $D$ is a positive integer and not a perfect square [^not-square], and $N$ is a non-zero integer. The narrow sense of Pell's equation specifically refers to the special case where $N=1$ or $N=\pm 1$, and sometimes also includes the case where $N=\pm 4$. The generalized Pell's equation is closely related to finding quadratic integers of norm $N$ within the ring of real quadratic integers, and the cases often referred to as (narrow) Pell's equation can be viewed as finding units within the ring of real quadratic integers.

When this article mentions Pell's equation, it specifically refers to the case $N=1$. Correspondingly, the case $N=-1$ is called the negative Pell's equation [^neg-pell].

## Structure of Solutions

The integer solutions $(x,y)$ of the generalized Pell's equation are closely connected to the quadratic integer $x+y\sqrt{D}$, so the solutions to Pell's equation in literature are often written in the form $x+y\sqrt{D}$. Since the norm of a quadratic integer is

$$
N(x+y\sqrt{D}) = x^2-Dy^2,
$$

therefore, the generalized Pell's equation is roughly equivalent to solving for quadratic integers of norm $N$. However, there are subtle differences between the two. When both $x$ and $y$ are integers, $x+y\sqrt{D}$ is definitely a quadratic integer; conversely, quadratic integers do not necessarily require both $x$ and $y$ to be integers—in the case of $D\equiv 1\pmod 4$, $x$ and $y$ can also simultaneously be half-integers [^half-int].

This distinction is particularly important when finding fundamental units. Because units in the ring of quadratic integers refer to quadratic integers with a norm of $\pm 1$. For $D\equiv 2,3\pmod 4$, finding such units only requires solving the generalized Pell's equation for $N=\pm 1$; but for $D\equiv 1\pmod 4$, one must also consider the case $N=\pm 4$. [The section below](#general-case) will discuss methods for solving for units.

To understand the structure of solutions to the generalized Pell's equation, we need to start with [Brahmagupta's Identity](https://en.wikipedia.org/wiki/Brahmagupta%27s_identity):

$$
(x_1^2-Dy_1^2)(x_2^2-Dy_2^2)=(x_1x_2+Dy_1y_2)^2-D(x_1y_2+x_2y_1)^2.
$$

This is equivalent to the multiplicativity of the norm of quadratic integers, namely

$$
\begin{aligned}
N\left(x_1+y_1\sqrt{D}\right)N\left(x_2+y_2\sqrt{D}\right) &= N\left((x_1+y_1\sqrt{D})(x_2+y_2\sqrt{D})\right) \\
&= N\left((x_1x_2+Dy_1y_2)+(x_1y_2+x_2y_1)\sqrt{D}\right).
\end{aligned}
$$

Using this identity, integer solutions to the equation $x^2-Dy^2=N_1$ and the equation $x^2-Dy^2=N_2$ can be compounded into integer solutions of the equation $x^2-Dy^2=N_1N_2$. Of course, from the perspective of quadratic integers, the composition of solutions is just the multiplication of quadratic integers, which highlights the convenience of writing solutions to Pell's equation in the form of quadratic integers. In particular, taking $N_1=N$ and $N_2=1$ shows that if a single solution to $x^2-Dy^2=N$ and all solutions to the corresponding Pell's equation $x^2-Dy^2=1$ are known, more solutions to $x^2-Dy^2=N$ can be generated. Of course, this method may not generate all solutions. However, this at least demonstrates that understanding the structure of solutions to Pell's equation plays an important role in understanding the structure of solutions to the generalized Pell's equation.

### Pell's Equation

The geometric meaning of the equation $x^2-Dy^2=1$ is a hyperbola with the real axis on the $x$-axis and the imaginary axis on the $y$-axis. Each point on the hyperbola uniquely corresponds to a non-zero value of $x+y\sqrt{D}$: the left branch of the hyperbola corresponds to negative values of $x+y\sqrt{D}$, while the right branch corresponds to positive values. Moreover, on each branch, the values of $x+y\sqrt{D}$ corresponding to the hyperbola from bottom to top are strictly increasing. The values of quadratic integers assign a natural order to the solutions of Pell's equation.

Since the hyperbola is symmetric with respect to both the $x$-axis and the $y$-axis, discussing the solutions to Pell's equation only requires considering the segment in the first quadrant, and the remaining solutions can be obtained through symmetry. This is equivalent to only considering solutions where $x+y\sqrt{D}>1$. If the equation has non-trivial solutions other than $(\pm 1,0)$, then there must exist a solution $(x_1,y_1)$ in the first quadrant that minimizes the value of $x+y\sqrt{D}$, which is also the integer point in the first quadrant (excluding the coordinate axes) with the smallest coordinates, called the fundamental solution of Pell's equation [^fundamental-solution]. According to the previous discussion, integer pairs $(x_k,y_k)$ satisfying $x_k+y_k\sqrt{D}=(x_1+y_1\sqrt{D})^k$ are all solutions to Pell's equation, and they all lie in the first quadrant. Conversely, these are indeed all the solutions to Pell's equation in the first quadrant. Using symmetry further, we obtain the following conclusion:

???+ note "Theorem"
    Suppose the fundamental solution of Pell's equation $x^2-Dy^2=1$ is $(x_1,y_1)$. Then, all its solutions are given by
    
    $$
    \{(x,y):x+y\sqrt{D}=\pm(x_1+y_1\sqrt{D})^k,k\in\mathbf Z\}.
    $$
    
    ??? note "Proof"
        First, we prove that no other solutions exist in the first quadrant. Assume for the sake of contradiction that there exists another solution $x+y\sqrt{D}$ such that for some $k\ge 0$:
        
        $$
        x_k+y_k\sqrt{D}< x+y\sqrt{D}< x_{k+1}+y_{k+1}\sqrt{D}.
        $$
        
        Geometrically, this means that the integer point $(x,y)$ falls between $(x_k,y_k)$ and $(x_{k+1},y_{k+1})$ on the hyperbola (exclusive of endpoints). Multiplying the inequality by $x_k-y_k\sqrt{D}=(x_k+y_k\sqrt{D})^{-1}$, we get:
        
        $$
        1< (x+y\sqrt{D})(x_k-y_k\sqrt{D})=(xx_k-Dyy_k)+(x_ky-xy_k)\sqrt{D} < x_1+y_1\sqrt{D}.
        $$
        
        According to the monotonicity mentioned earlier, this inequality indicates that $(xx_k-Dyy_k,x_ky-xy_k)$ is an integer point located between $(1,0)$ and $(x_1,y_1)$. This contradicts the choice of $(x_1,y_1)$.
        
        Extending the solutions in the first quadrant to the entire plane, taking the exponent $k$ to be negative (i.e., taking the reciprocal overall) corresponds to symmetry across the $x$-axis, while taking the negation overall corresponds to symmetry across the origin. Combining these with the trivial solution at $k=0$ gives all solutions to Pell's equation.

The previous discussion merely assumed the existence of a fundamental solution. Now we will show that Pell's equation always possesses non-trivial solutions.

???+ note "Theorem"
    Pell's equation $x^2-Dy^2=1$ always has integer solutions other than $(\pm 1,0)$.
    
    ??? note "Proof"
        First, [Dirichlet's Theorem](./continued-fraction.md#approximating-real-numbers-with-convergents) shows that there exist infinitely many pairs of positive integers $(x,y)$ such that
        
        $$
        \left|\dfrac{x}{y}-\sqrt{D}\right| \le \dfrac{1}{y^2}
        $$
        
        holds, and they all satisfy the inequality
        
        $$
        |x^2-Dy^2|=y^2\left|\dfrac{x}{y}-\sqrt{D}\right|\left|\dfrac{x}{y}+\sqrt{D}\right| \le \dfrac{1}{y^2}+2\sqrt{D}<1+2\sqrt{D}.
        $$
        
        Therefore, there must exist an integer $m\in(-1-2\sqrt{D},1+2\sqrt{D})$ such that infinitely many pairs $(x,y)$ satisfy $x^2-Dy^2 = m$. Categorizing these $(x,y)$ by their residues modulo $m$, we find that for a certain pair of integers $(x_0,y_0)$, there exist infinitely many pairs $(x,y)$ such that $x\equiv x_0\pmod m$ and $y\equiv y_0\pmod m$ hold. Taking any two distinct pairs $(x_1,y_1)$ and $(x_2,y_2)$ satisfying these conditions, we have:
        
        $$
        \dfrac{x_1+y_1\sqrt{D}}{x_2+y_2\sqrt{D}}=\dfrac{x_1x_2-Dy_1y_2}{m}+\dfrac{x_2y_1-x_1y_2}{m}\sqrt{D}.
        $$
        
        Because according to the congruence relations:
        
        $$
        \begin{aligned}
        x_1x_2-Dy_1y_2 &\equiv x_0^2-Dy_0^2 = m \equiv 0 \pmod{|m|},\\
        x_2y_1-x_1y_2 &\equiv x_0y_0-x_0y_0 = 0 \pmod{|m|},
        \end{aligned}
        $$
        
        This shows that the right-hand side of the above expression yields an integer solution. Moreover, since $(x_1,y_1)\neq(x_2,y_2)$, it is non-trivial. This demonstrates that Pell's equation indeed has non-trivial solutions.

Of course, this section provides a non-constructive proof. When discussing methods to solve Pell's equation later, we will directly use the convergents of continued fractions to construct solutions to Pell's equation, thereby providing an alternative proof of the existence of non-trivial solutions. Additionally, although the structure of the solutions to Pell's equation obtained in this section is consistent with the structure of units in the ring of real quadratic integers, for the case $D\equiv 1\pmod 4$, this section does not fully resolve the structural problem of units in the corresponding ring of quadratic integers, which will be discussed further below.

### Generalized Pell's Equation

The graph of the generalized Pell's equation $x^2-Dy^2=N$ is likewise a hyperbola in the plane, also symmetric with respect to the $x$-axis and $y$-axis. As pointed out earlier, some solutions to the equation $x^2-Dy^2=N$ may differ only by a factor which is a solution to Pell's equation, meaning that the solutions to $x^2-Dy^2=N$ can be partitioned into equivalence classes. For two solutions $(x_1,y_1)$ and $(x_2,y_2)$ of the equation $x^2-Dy^2=N$, if there exists a solution $(u,v)$ to Pell's equation such that $x_2+y_2\sqrt{D}=(x_1+y_1\sqrt{D})(u+v\sqrt{D})$ holds, then the solutions $(x_1,y_1)$ and $(x_2,y_2)$ are said to be equivalent. A necessary and sufficient condition for two solutions to be equivalent is

$$
N\mid (x_1x_2-Dy_1y_2),\ N\mid (x_2y_1-x_1y_2).
$$

Since solutions to Pell's equation are relatively easy to find, a natural idea is to find one solution in each of the equivalence classes mentioned above. Once these solutions are known, all required solutions to the generalized Pell's equation can be obtained using the corresponding solutions of Pell's equation. Among the equivalence classes of solutions to the generalized Pell's equation, due to symmetry, each equivalence class contains a solution whose $y$-coordinate is non-negative and as small as possible: if such a solution is unique, it is called the fundamental solution of that equivalence class; otherwise, the equivalence class must have two solutions with non-negative and minimal $y$, and they are symmetric with respect to the $y$-axis, in which case the one with $x>0$ is chosen as the fundamental solution. Consequently, solving the generalized Pell's equation $x^2-Dy^2=N$ is equivalent to finding its set of fundamental solutions $U$. Let the fundamental solution of its corresponding Pell's equation be $(r,s)$, then the set of all solutions to the generalized Pell's equation is

$$
\{(x,y):x+y\sqrt{D}=\pm(r+s\sqrt{D})^k(u+v\sqrt{D}),k\in\mathbf Z,u+v\sqrt{D}\in U\}.
$$

The fundamental solutions of the generalized Pell's equation must be finite. This is because, from the general solution expression above, the absolute value $|u+v\sqrt{D}|$ must lie between $r-s\sqrt{D}$ and $r+s\sqrt{D}$. References listed at the end of the article provide more rigorous bounds on the coordinates of fundamental solutions. Of course, unlike Pell's equation, the generalized Pell's equation may have no solutions at all.

Besides using solution composition, we can also obtain all solutions in the same equivalence class via the following recurrence relation, using a solution $(u,v)$ of the generalized Pell equation and the fundamental solution $(r,s)$ of the Pell equation:

$$
x_{k} = 2rx_{k-1} - x_{k-2},\ y_{k} = 2ry_{k-1} - y_{k-2},
$$

where $x_k+y_k\sqrt{D}=(r+s\sqrt{D})^k(u+v\sqrt{D})$. This is because both $x_k$ and $y_k$ can be written in the form $A(r+s\sqrt{D})^k+B(r-s\sqrt{D})^k$ for some pair of real numbers $(A,B)$, and according to Vieta's formulas, $r\pm s\sqrt{D}$ are the two real roots of the equation $x^2-2rx+1=0$, and consequently both $x_k$ and $y_k$ satisfy the second-order linear recurrence relation with constant coefficients given above. Compared to the composition of solutions, this recurrence formula requires fewer multiplications.

## Solution Methods

Both Pell's equation and generalized Pell's equations can be solved using continued fractions.

### The PQa Algorithm

The algorithms discussed in this article are based on the PQa algorithm, which can be used to compute the continued fraction expansion of specific quadratic irrationals.

Let integers $P_0, Q_0, D$ satisfy $Q_0 \neq 0$, $D > 0$ and $D$ is not a perfect square, and $P_0^2 \equiv D \pmod{Q_0}$. Then, the continued fraction expansion $[a_0, a_1, \cdots]$ of the quadratic irrational

$$
\omega=\dfrac{P_0+\sqrt{D}}{Q_0}
$$

can be obtained via the following [recurrence relations](./continued-fraction.md#quadratic-irrationals):

$$
a_k = \left\lfloor\dfrac{P_k+\sqrt{D}}{Q_k}\right\rfloor,\ P_{k+1} = a_kQ_k - P_k,\ Q_{k+1} = \dfrac{D-P_{k+1}^2}{Q_k}.
$$

Furthermore, the numerator $A_k$ and denominator $B_k$ of the $k$-th convergent of $\omega$ are given by the following [recurrence relations](./continued-fraction.md#recurrence-relations):

$$
A_k = a_kA_{k-1} + A_{k-2},\ B_k = a_kB_{k-1} + B_{k-2}
$$

with $A_{-1} = 1$, $A_{-2} = 0$, $B_{-1} = 0$, $B_{-2} = 1$.

The correctness of these formulas has been proven in the Continued Fractions article. It is also shown there that since quadratic irrationals have [periodic continued fractions](./continued-fraction.md#quadratic-irrationals), the triples $(P_k, Q_k, a_k)$ will eventually enter a cycle, and the algorithm will always terminate in a finite number of steps. Let the minimum length of the period be $\ell$, and the earliest starting position of the cycle be $k_0$. Then the continued fraction expansion of the quadratic irrational can be written as

$$
\omega=[a_0,\cdots,a_{k_0-1},\overline{a_{k_0},\cdots,a_{k_0+\ell-1}}].
$$

To solve Pell's equation using the PQa algorithm, we need to establish the following conclusion:

???+ note "Theorem"
    Continuing with the notation above, let $G_k = Q_0 A_k - P_0 B_k$. Then the integer pair $(G_{k-1}, B_{k-1})$ satisfies the relation
    
    $$
    G_{k-1}^2-DB_{k-1}^2=(-1)^{k}Q_0Q_{k},
    $$
    
    and their greatest common divisor $\gcd(G_{k-1}, B_{k-1})$ divides $Q_k$.
    
    ??? note "Proof"
        In the continued fraction expansion of $\omega$, let the $k$-th remainder (complete quotient) be $\omega_k$, i.e.,
        
        $$
        \omega = [a_0,a_1,\cdots,a_{k-1},\omega_k] = \dfrac{\omega_k A_{k-1}+A_{k-2}}{\omega_k B_{k-1}+B_{k-2}}.
        $$
        
        Substituting $\omega = (P_0 + \sqrt{D})/Q_0$ and $\omega_k = (P_k + \sqrt{D})/Q_k$ into the above equation, we obtain
        
        $$
        \dfrac{P_0+\sqrt{D}}{Q_0} = \dfrac{(P_k+\sqrt{D})A_{k-1}+Q_kA_{k-2}}{(P_k+\sqrt{D})B_{k-1}+Q_kB_{k-2}}.
        $$
        
        Clearing denominators on both sides and equating the rational and irrational parts, and substituting the expression for $G_k$, we obtain the following identities:
        
        $$
        \begin{aligned}
        G_{k-1} &= P_kB_{k-1} + Q_kB_{k-2},\\
        DB_{k-1} &= P_kG_{k-1} + Q_kG_{k-2}.
        \end{aligned}
        $$
        
        Therefore, multiplying the first equation by $G_{k-1}$ and subtracting the product of the second equation and $B_{k-1}$, we get
        
        $$
        \begin{aligned}
        G_{k-1}^2-DB_{k-1}^2 &= (B_{k-2}G_{k-1}-B_{k-1}G_{k-2})Q_k \\
        &= (A_{k-1}B_{k-2}-B_{k-1}A_{k-2})Q_0Q_k \\
        &= (-1)^kQ_0Q_k.
        \end{aligned}
        $$
        
        The last step uses the [difference formula](./continued-fraction.md#error-estimation) for convergents. This proves the first conclusion.
        
        To prove the second conclusion, substituting the expression for $G_k$ into the first conclusion gives
        
        $$
        (Q_0A_{k-1}-P_0B_{k-1})^2 - DB_{k-1}^2 = (-1)^kQ_0Q_k.
        $$
        
        Thus, using $Q_0 \mid (P_0^2 - D)$, we have
        
        $$
        Q_0A_{k-1}^2 +\left(\dfrac{P_0^2-D}{Q_0}B_{k-1}- 2P_0A_{k-1}\right)B_{k-1} = (-1)^kQ_k.
        $$
        
        Therefore, $\gcd(G_{k-1}, B_{k-1}) = \gcd(Q_0 A_{k-1}, B_{k-1})$ divides $Q_k$.

This conclusion provides a method for finding solutions to the equation $x^2 - Dy^2 = N$. If $Q_0 > 0$ is chosen reasonably and $P_0$ is chosen as a solution to the congruence $P_0^2 \equiv D \pmod{Q_0}$, then by running the PQa algorithm on $(P_0 + \sqrt{D})/Q_0$ until $(-1)^k Q_0 Q_k = N$, the pair $(G_{k-1}, B_{k-1})$ becomes a solution to the original equation. Moreover, if $Q_k = \pm 1$, then the solution obtained in this manner is guaranteed to be a primitive solution, meaning that $G_{k-1}$ and $B_{k-1}$ are coprime.

This idea is core to solving Pell's equation and generalized Pell's equations. With this idea understood, we now proceed to handle some details of the algorithm and prove that all solutions can be obtained in this manner.

### Pell's Equation

To solve Pell's equation $x^2 - Dy^2 = 1$, we only need to run the PQa algorithm with $(P_0, Q_0, D) = (0, 1, D)$ until $(-1)^k Q_k = 1$ appears. At this point, $(A_{k-1}, B_{k-1})$ is a solution to Pell's equation (since $G_{k-1}$ is simply $A_{k-1}$ here). Of course, for Pell's equation, this process can be described more precisely.

First, the solution must appear at the end of the period. The process above is equivalent to finding the continued fraction expansion of $\sqrt{D}$. For this, we already have the [conclusion](./continued-fraction.md#purely-periodic-continued-fractions):

$$
\sqrt{D} = [\lfloor\sqrt{D}\rfloor,\overline{a_1,\cdots,a_{\ell-1},2\lfloor\sqrt{D}\rfloor}].
$$

Here, the period length is $\ell$, and the starting position is the $1$-st term (0-indexed). Furthermore, its $\ell$-th remainder equals $\lfloor\sqrt{D}\rfloor + \sqrt{D}$, which implies $Q_\ell = 1$. Therefore, if $\ell$ is even, $(A_{\ell-1}, B_{\ell-1})$ is a non-trivial solution to Pell's equation; if $\ell$ is odd, $(A_{2\ell-1}, B_{2\ell-1})$ is a non-trivial solution to Pell's equation.

Next, we must show that the solution just obtained is necessarily the fundamental solution. This conclusion is based on two reasons: first, the fractions $x/y$ corresponding to all positive integer solutions $(x, y)$ of Pell's equation appear among the convergents of $\sqrt{D}$, which guarantees that $(x, y)$ must be some $(A_k, B_k)$ in the PQa algorithm process; second, apart from the end of the period, $Q_k = 1$ does not appear anywhere else, because the recurrence relations for $A_k$ and $B_k$ ensure that their magnitudes increase as the index increases, so the smallest positive integer solution (i.e., the fundamental solution) must appear at the position just specified. These two reasons can be derived from the following two theorems, respectively:

???+ note "Theorem"
    Suppose the equation $x^2 - Dy^2 = N$ has a positive integer solution $(x, y)$. If $|N| < \sqrt{D}$, then $\dfrac{x}{y}$ must be a convergent of $\sqrt{D}$.
    
    ??? note "Proof"
        When $N > 0$, since $x^2 - Dy^2 > 0$, we have $x > y\sqrt{D}$. Consequently,
        
        $$
        \left|\dfrac{x}{y}-\sqrt{D}\right| = \dfrac{N}{y(x+y\sqrt{D})}<\dfrac{N}{2y^2\sqrt{D}}<\dfrac{1}{2y^2}.
        $$
        
        According to [Legendre's Theorem](./continued-fraction.md#determining-convergents), $\dfrac{x}{y}$ is a convergent of $\sqrt{D}$.
        
        When $N < 0$, $x > y\sqrt{D}$ no longer holds. Therefore, we instead consider the solutions to the equation $y^2 - \dfrac{1}{D}x^2 = -\dfrac{N}{D}$. Since $\dfrac{|N|}{D} < \sqrt{\dfrac{1}{D}}$, the above reasoning still holds. This shows that $\dfrac{y}{x}$ is a convergent of $\dfrac{1}{\sqrt{D}}$. According to the [Reciprocal Theorem](./continued-fraction.md#recurrence-relations), $\dfrac{x}{y}$ is also a convergent of $\sqrt{D}$.

???+ note "Theorem"
    In the process of running the aforementioned PQa algorithm with $(P_0, Q_0, D) = (0, 1, D)$, $Q_k = 1$ necessarily implies $\ell \mid k$.
    
    ??? note "Proof"
        In the continued fraction expansion of $\sqrt{D}$, apart from the 0-th remainder, all other remainders are [purely periodic continued fractions](./continued-fraction.md#purely-periodic-continued-fractions). Let $Q_k = 1$. By Galois's conclusion, we must have the remainder $\omega_k = P_k + \sqrt{D} > 1$, and its conjugate satisfies $-1 < P_k - \sqrt{D} < 0$, which implies $P_k = \lfloor\sqrt{D}\rfloor$. Therefore, the remainder $\omega_k$ equals $\omega_\ell$. However, the repetition of a remainder implies the periodicity of the continued fraction; if $k$ is not an integer multiple of $\ell$, it contradicts $\ell$ being the minimal period. Thus, we must have $\ell \mid k$.

Combining the discussion in this section, as long as we compute the continued fraction expansion of $\sqrt{D}$, that is, run the PQa algorithm starting with $(P_0, Q_0, D) = (0, 1, D)$, when $Q_\ell = 1$ is first obtained, we have reached the end of the first period. At this point, if $\ell$ is even, $(A_{\ell-1}, B_{\ell-1})$ is the fundamental solution of Pell's equation; otherwise, $(A_{2\ell-1}, B_{2\ell-1})$ is the fundamental solution of Pell's equation. For the case where the period length $\ell$ is odd, it is not necessary to continue the PQa algorithm to twice the period length; as we will show shortly, $A_{2\ell-1} + B_{2\ell-1}\sqrt{D} = (A_{\ell-1} + B_{\ell-1}\sqrt{D})^2$, and therefore the fundamental solution of Pell's equation can be directly computed from $(A_{\ell-1}, B_{\ell-1})$. All other solutions to Pell's equation can be computed from the fundamental solution.

??? example "Example"
    1.  Solve the equation $x^2 - 14y^2 = 1$.
    
        Running the PQa algorithm with $(P_0, Q_0, D) = (0, 1, 14)$ yields the following results: (the red-highlighted parts indicate the first period)
    
        | $k$ | $P$ | $Q$ |        $a$       |  $A$  |  $B$ |  $G$  | $G^2-DB^2$ |
        | :-: | :-: | :-: | :--------------: | :---: | :--: | :---: | :--------: |
        | $0$ | $0$ | $1$ |        $3$       |  $3$  |  $1$ |  $3$  |    $-5$    |
        | $1$ | $3$ | $5$ | $\color{red}{1}$ |  $4$  |  $1$ |  $4$  |     $2$    |
        | $2$ | $2$ | $2$ | $\color{red}{2}$ |  $11$ |  $3$ |  $11$ |    $-5$    |
        | $3$ | $2$ | $5$ | $\color{red}{1}$ |  $15$ |  $4$ |  $15$ |     $1$    |
        | $4$ | $3$ | $1$ | $\color{red}{6}$ | $101$ | $27$ | $101$ |    $-5$    |
        | $5$ | $3$ | $5$ |        $1$       | $116$ | $31$ | $116$ |     $2$    |
    
        The period length $\ell = 4$ is even. The smallest positive integer solution to the equation is $(G_3, B_3) = (15, 4)$.
    2.  Solve the equation $x^2 - 41y^2 = 1$.
    
        Running the PQa algorithm with $(P_0, Q_0, D) = (0, 1, 41)$ yields the following results: (the red-highlighted parts indicate the first period)
    
        | $k$ | $P$ | $Q$ |        $a$        |   $A$   |   $B$  |   $G$   | $G^2-DB^2$ |
        | :-: | :-: | :-: | :---------------: | :-----: | :----: | :-----: | :--------: |
        | $0$ | $0$ | $1$ |        $6$        |   $6$   |   $1$  |   $6$   |    $-5$    |
        | $1$ | $6$ | $5$ |  $\color{red}{2}$ |   $13$  |   $2$  |   $13$  |     $5$    |
        | $2$ | $4$ | $5$ |  $\color{red}{2}$ |   $32$  |   $5$  |   $32$  |    $-1$    |
        | $3$ | $6$ | $1$ | $\color{red}{12}$ |  $397$  |  $62$  |  $397$  |     $5$    |
        | $4$ | $6$ | $5$ |        $2$        |  $826$  |  $129$ |  $826$  |    $-5$    |
        | $5$ | $4$ | $5$ |        $2$        |  $2049$ |  $320$ |  $2049$ |     $1$    |
        | $6$ | $6$ | $1$ |        $12$       | $25414$ | $3969$ | $25414$ |    $-5$    |
        | $7$ | $6$ | $5$ |        $2$        | $52877$ | $8258$ | $52877$ |     $5$    |
    
        The period length $\ell = 3$ is odd. The smallest positive integer solution to the equation is $(G_5, B_5) = (2049, 320)$. It can also be computed from $(G_2, B_2) = (32, 5)$ via:
    
        $$
        (32+5\sqrt{41})^2=2049+320\sqrt{41}.
        $$

### Negative Pell Equation

As discussed in the previous section, the solutions to the negative Pell equation must also correspond to the convergents of $\sqrt{D}$, and can only occur at $(-1)^kQ_k = -1$. This can only happen at the end of a period. Therefore, the negative Pell equation is solvable if and only if the period length $\ell$ is odd. When a solution exists, $(A_{\ell-1}, B_{\ell-1})$ is the fundamental solution to the negative Pell equation. Its solving method is consistent with the previous section.

Using a line of reasoning similar to the previous proof of the structure of solutions to Pell equation, we can prove the following conclusion:

???+ note "Theorem"
    Suppose the equation $x^2 - Dy^2 = -1$ is solvable, and its fundamental solution is $(x_1, y_1)$. Then all integer solutions to $x^2 - Dy^2 = \pm 1$ belong to the set
    
    $$
    \{(x,y):x+y\sqrt{D}=\pm(x_1+y_1\sqrt{D})^k,k\in\mathbf Z\}.
    $$
    
    In particular, the integer solution $(x_2, y_2)$ satisfying $x_2 + y_2\sqrt{D} = (x_1 + y_1\sqrt{D})^2$ is precisely the fundamental solution to $x^2 - Dy^2 = 1$.
    
    ??? note "Proof"
        Due to symmetry, we only need to consider positive integer solutions, i.e., the case $x + y\sqrt{D} > 1$. However, since $x^2 - Dy^2 = \pm 1$ consists of two branches of a hyperbola, $x + y\sqrt{D}$ cannot be put into one-to-one correspondence with $(x, y)$. To handle this difficulty, we first prove that $(x_2, y_2)$ defined above is the fundamental solution to $x^2 - Dy^2 = 1$.
        
        Clearly, $(x_2, y_2)$ is a solution to $x^2 - Dy^2 = 1$. If $(z, w)$ is the fundamental solution to $x^2 - Dy^2 = 1$, then we must have $1 < z + w\sqrt{D} \le x_2 + y_2\sqrt{D}$. If the inequality on the right is strict, dividing the inequality by $x_1 + y_1\sqrt{D}$ gives $-x_1 + y_1\sqrt{D} < (z + w\sqrt{D})(-x_1 + y_1\sqrt{D}) < x_1 + y_1\sqrt{D}$. Expanding the expression in the middle of this inequality yields the form $x' + y'\sqrt{D}$, whose norm is $-1$ and $(x', y')$ is also an integer solution. Taking the reciprocal of this inequality shows that $-x' + y'\sqrt{D}$ also falls between $-x_1 + y_1\sqrt{D}$ and $x_1 + y_1\sqrt{D}$. The quadratic integers $\pm x' + y'\sqrt{D}$ are mutual reciprocals, so one of them must be greater than $1$. But there should not be any other quadratic integer with norm $-1$ between $1$ and $x_1 + y_1\sqrt{D}$, which contradicts the minimality of $x_1 + y_1\sqrt{D}$. Therefore, we must have $x_2 + y_2\sqrt{D} = z + w\sqrt{D}$, meaning $(x_2, y_2)$ is the fundamental solution to the equation $x^2 - Dy^2 = 1$.
        
        Based on this, if there exists a solution $(x, y)$ to the equation $x^2 - Dy^2 = \pm 1$ that does not correspond to some $(x_1 + y_1\sqrt{D})^k$, then there must exist a $k$ such that $(x_1 + y_1\sqrt{D})^{2k} < x + y\sqrt{D} < (x_1 + y_1\sqrt{D})^{2k+2}$. Canceling the factor $(x_1 + y_1\sqrt{D})^{2k+1}$ shows the existence of a quadratic integer $x' + y'\sqrt{D} \neq 1$ with norm $\pm 1$ located between $-x_1 + y_1\sqrt{D}$ and $x_1 + y_1\sqrt{D}$. Repeating the reciprocal argument from the previous paragraph shows that this contradicts the minimality of $x_1 + y_1\sqrt{D}$. Thus, the original proposition is proven.

Since $(A_{\ell-1}, B_{\ell-1})$ is the smallest positive integer solution to the negative Pell equation, and all positive integer solutions to $x^2 - Dy^2 = \pm 1$ appear in the set

$$
\{(x,y):x+y\sqrt{D}=(A_{\ell-1}+B_{\ell-1}\sqrt{D})^k,k\in\mathbf N_+\}
$$

and furthermore, because these positive integer solutions must correspond to the convergents of $\sqrt{D}$ at the end (the position right before) of the period, and the numerators and denominators of the convergents are strictly monotonically increasing, we always have for all $k \in \mathbf N_+$

$$
(A_{\ell-1}+B_{\ell-1}\sqrt{D})^k = A_{k\ell-1}+B_{k\ell-1}\sqrt{D}.
$$

Among all these positive integer solutions, when $k$ is odd, it is a solution to the negative Pell equation; when $k$ is even, it is a solution to the Pell equation, and the two alternate.

Determining whether the negative Pell equation has a solution requires calculating the length of the period of the continued fraction expansion of $\sqrt{D}$, which is not easily computable. Therefore, we hope to find simpler determination methods. However, currently there is no concise and easily computable condition for solvability [^solubility-neg-pell]. Here we only provide a simple conclusion.

???+ note "Theorem"
    If the equation $x^2 - Dy^2 = -1$ has a solution, then $4$ does not divide $D$ and $D$ does not contain prime

???+ note "Theorem"
    Suppose the smallest positive integer solution to the equation $x^2-Dy^2=\pm 4$ is $(x_1,y_1)$. If both $x_1$ and $y_1$ are odd, then $D\equiv 5\pmod 8$, and the integer solutions $(x,y)$ to the equation are both even if and only if
    
    $$
    \dfrac{x+y\sqrt{D}}{2} = \pm\left(\dfrac{x_1+y_1\sqrt{D}}{2}\right)^{3k},k\in\mathbf Z.
    $$
    
    ??? note "Proof"
        Taking modulo $8$ on both sides of the equation $x_1^2-Dy_1^2=\pm 4$, we obtain $D\equiv 5\pmod 8$. To prove the second conclusion, we first show that $(x_3,y_3)$ are both even. Since
        
        $$
        \dfrac{x_3+y_3\sqrt{D}}{2} = \left(\dfrac{x_1+y_1\sqrt{D}}{2}\right)^{3} = \dfrac{x_1^3+3Dx_1y_1^2}{8}+\dfrac{3x_1^2y_1+Dy_1^3}{8}\sqrt{D},
        $$
        
        Thus, we only need to show that the right-hand side is an integer. Because the square of an odd number modulo $8$ is $1$, we have
        
        $$
        \begin{aligned}
        &x_1^3+3Dx_1y_1^2 = x_1(x_1^2+3Dy_1^2) \equiv x_1(1+3\times 5\times 1) = 16x_1 = 0 \pmod 8,\\
        &3x_1^2y_1+Dy_1^3 = y_1(3x_1^2+Dy_1^2) \equiv y_1(3\times 1+5\times 1) = 8y_1 = 0 \pmod 8.
        \end{aligned}
        $$
        
        This shows that both $x_3$ and $y_3$ are even. Furthermore, for all $k\in\mathbf Z$, we have
        
        $$
        \dfrac{x+y\sqrt{D}}{2} = \pm\left(\dfrac{x_1+y_1\sqrt{D}}{2}\right)^{3k} = \pm\left(\dfrac{x_3+y_3\sqrt{D}}{2}\right)^k \in \mathbf Z[\sqrt{D}],
        $$
        
        Therefore, the corresponding $(x,y)$ are all even in this case. Conversely, for $r=1,2$, we always have
        
        $$
        \pm\left(\dfrac{x_1+y_1\sqrt{D}}{2}\right)^{3k+r} = \pm\left(\dfrac{x_3+y_3\sqrt{D}}{2}\right)^k\left(\dfrac{x_r+y_r\sqrt{D}}{2}\right).
        $$
        
        To prove that the corresponding $(x,y)$ are not integers, we only need to prove that this expression is not an integer, which means the second term in the product on the right-hand side is not an integer. For $r=1$, this is a known condition; for $r=2$, because
        
        $$
        \dfrac{x_2+y_2\sqrt{D}}{2} = \left(\dfrac{x_1+y_1\sqrt{D}}{2}\right)^2 = \dfrac{x_1^2+Dy_1^2}{4} + \dfrac{x_1y_1}{2}\sqrt{D},
        $$
        
        and $x_1^2+Dy_1^2\equiv 1+1\times 1=2\pmod 4$, $x_1y_1\equiv 1\pmod 2$, this expression is indeed not an integer either. This proves that the corresponding solutions are both even if and only if the exponent is a multiple of $3$.

That is to say, every third solution to the equation $x^2-Dy^2=\pm 4$ has both coordinates as even numbers, which corresponds to an integer solution of $x^2-Dy^2=\pm 1$. This also shows that for $D\equiv 1\pmod 4$, the equation $x^2-Dy^2=-4$ has a solution if and only if the equation $x^2-Dy^2=-1$ has a solution.

The discussions up to this point are sufficient to calculate the fundamental units of real quadratic integer rings. Let $D$ be a positive square-free integer. For the case $D\equiv 2,3\pmod 4$, we only need to find the smallest positive integer solution to $x^2-Dy^2=\pm 1$; whereas for the case $D\equiv 1\pmod 4$, we only need to find the smallest positive integer solution to $x^2-Dy^2=\pm 4$. Once the smallest positive integer solution $(x,y)$ is obtained, for $D\equiv 2,3\pmod 4$, the fundamental unit is $\pm x\pm y\sqrt{D}$; for $D\equiv 1\pmod 4$, the fundamental unit is $\dfrac{\pm x\pm y\sqrt{D}}{2}$.

??? example "Example"
    1.  Solve the equation $x^2-14y^2=\pm 4$.
    
        Using the calculations from the previous example, the smallest positive integer solution to $x^2-14y^2=4$ is $(30,8)$, and the equation $x^2-14y^2=-4$ has no solution.
    2.  Solve the equation $x^2-41y^2=\pm 4$.
    
        Running the PQa algorithm for $(P_0,Q_0,D)=(1,2,41)$ yields the following results (the red part indicates the first period):
    
        |  $k$ | $P$ | $Q$ |        $a$       |   $A$   |   $B$  |   $G$   | $G^2-DB^2$ |
        | :--: | :-: | :-: | :--------------: | :-----: | :----: | :-----: | :--------: |
        |  $0$ | $1$ | $2$ |        $3$       |   $3$   |   $1$  |   $5$   |    $-16$   |
        |  $1$ | $5$ | $8$ | $\color{red}{1}$ |   $4$   |   $1$  |   $7$   |     $8$    |
        |  $2$ | $3$ | $4$ | $\color{red}{2}$ |   $11$  |   $3$  |   $19$  |    $-8$    |
        |  $3$ | $5$ | $4$ | $\color{red}{2}$ |   $26$  |   $7$  |   $45$  |    $16$    |
        |  $4$ | $3$ | $8$ | $\color{red}{1}$ |   $37$  |  $10$  |   $64$  |    $-4$    |
        |  $5$ | $5$ | $2$ | $\color{red}{5}$ |  $211$  |  $57$  |  $365$  |    $16$    |
        |  $6$ | $5$ | $8$ |        $1$       |  $248$  |  $67$  |  $429$  |    $-8$    |
        |  $7$ | $3$ | $4$ |        $2$       |  $707$  |  $191$ |  $1223$ |     $8$    |
        |  $8$ | $5$ | $4$ |        $2$       |  $1662$ |  $449$ |  $2875$ |    $-16$   |
        |  $9$ | $3$ | $8$ |        $1$       |  $2369$ |  $640$ |  $4098$ |     $4$    |
        | $10$ | $5$ | $2$ |        $5$       | $13507$ | $3649$ | $23365$ |    $-16$   |
        | $11$ | $5$ | $8$ |        $1$       | $15876$ | $4289$ | $27463$ |     $8$    |
    
        The period length $\ell=5$ is odd. The smallest positive integer solution to $x^2-41y^2=-4$ is $(G_4,B_4)=(64,10)$, and the smallest positive integer solution to $x^2-41y^2=4$ is $(G_9,B_9)=(4098,640)$. They have the following relationship:
    
        $$
        \dfrac{4098+640\sqrt{41}}{2} = \left(\dfrac{64+10\sqrt{41}}{2}\right)^2.
        $$
    
        Of course, since $D\equiv 1\pmod 8$, according to the previous conclusion, the smallest positive integer solution to $x^2-41y^2=\pm 4$ in this case must be even, and is always twice the smallest positive integer solution to $x^2-41y^2=\pm 1$, so it can also be directly derived using the previous example.
    3.  Solve the equation $x^2-13y^2=\pm 4$.
    
        Running the PQa algorithm for $(P_0,Q_0,D)=(1,2,13)$ yields the following results (the red part indicates the first period):
    
        | $k$ | $P$ | $Q$ |        $a$       |  $A$ |  $B$ |  $G$  | $G^2-DB^2$ |
        | :-: | :-: | :-: | :--------------: | :--: | :--: | :---: | :--------: |
        | $0$ | $1$ | $2$ |        $2$       |  $2$ |  $1$ |  $3$  |    $-4$    |
        | $1$ | $3$ | $2$ | $\color{red}{3}$ |  $7$ |  $3$ |  $11$ |     $4$    |
        | $2$ | $3$ | $2$ |        $3$       | $23$ | $10$ |  $36$ |    $-4$    |
        | $3$ | $3$ | $2$ |        $3$       | $74$ | $33$ | $119$ |     $4$    |
    
        The period length $\ell=1$ is odd. The smallest positive integer solution to $x^2-13y^2=-4$ is $(G_0,B_0)=(3,1)$, and the smallest positive integer solution to $x^2-13y^2=4$ is $(G_1,B_1)=(11,3)$.
    
        Since the smallest positive integer solutions to this equation are odd, we can use the pair $(G_2,B_2)=(36,10)$ at the end of the third period to obtain the smallest positive integer solution $(18,5)$ to the corresponding (negative) Pell equation $x^2-13y^2=\pm 1$. It can also be obtained by direct calculation:
    
        $$
        \dfrac{36+10\sqrt{13}}{2}=\left(\dfrac{3+\sqrt{13}}{2}\right)^3.
        $$
    
        Moreover, this is a solution to the negative Pell equation. The smallest positive integer solution to the corresponding Pell equation is $(649,180)$.
    4.  Solve the equation $x^2-52y^2=\pm 4$.
    
        Since the smallest positive integer solutions to the equation $x^2-13y^2=\pm 1$ are $(18,5)$ and $(649,180)$ respectively, the smallest positive integer solutions to the equation $x^2-52y^2=\pm 4$ are $(36,10)$ and $(1298,360)$ respectively.

### General Case

Finally, let us discuss the solution to the generalized Pell equation.

There is a simple method for the case where $|N|<\sqrt{D}$. The previous conclusion shows that a solution $(x,y)$ to the equation $x^2-Dy^2=N$ must satisfy $\dfrac{x}{y}$ being a convergent of $\sqrt{D}$. Furthermore, according to the structure of solutions discussed previously, every fundamental solution $(x,y)$ satisfies $x+y\sqrt{D}$ being less than or equal to $x_1+y_1\sqrt{D}$, which is the fundamental solution of the corresponding Pell equation $x^2-Dy^2=1$. Using the monotonicity of the denominator sequence $B_k$ in the PQa algorithm, these fundamental solutions of the generalized Pell equation must appear before the fundamental solution of the corresponding Pell equation appears. Therefore, we only need to run the PQa algorithm for $(P_0,Q_0,D)=(0,1,D)$ until $Q_{\ell'}=1$ with $\ell'$ being even, and during the process, check for each generated $(A_k,B_k)$ whether there exists an integer $f$ such that

$$
A_k^2-DB_k^2 = (-1)^{k+1}Q_{k+1} = N/f^2
$$

holds. If so, record $(fA_{k},fB_{k})$ as a least positive integer solution. All $(fA_k,fB_k)$ recorded in this process are the complete set of least positive integer solutions to the equation $x^2-Dy^2=N$. Using $(A_{\ell'-1},B_{\ell'-1})$, which is the fundamental solution of the corresponding Pell equation, all solutions to the generalized Pell equation can be generated from these found least positive integer solutions. Note that depending on whether the cycle length $\ell$ is even or odd, the $\ell'$ mentioned above may be $\ell$ or $2\ell$.

For the more general case of $N$, the above method is no longer applicable. First, enumerate all square factors $f^2$ of $N$, let $m=N/f^2$, and enumerate all solutions $z$ to the congruence $z^2\equiv D\pmod{|m|}$ satisfying $-|m|/2<z \le |m|/2$. Then, run the PQa algorithm for $(P_0,Q_0,D)=(z,|m|,D)$ until $Q_k=\pm 1$ or a full cycle has been completed. In the second case, no solution to the equation associated with this group of $(f,z)$ exists. In the first case, we need to further determine whether $(-1)^kQ_k=N/|N|$ holds. If the signs are consistent, then $(fG_{k-1},fB_{k-1})$ is a solution to the equation $x^2-Dy^2=N$. Otherwise, it is a solution to the equation $x^2-Dy^2=-N$, and a solution to the equation $x^2-Dy^2=N$ can be obtained by compounding it with the fundamental solution of the corresponding negative Pell equation if and only if the solution to the corresponding negative Pell equation exists. After completing the traversal over all groups $(f,z)$, we obtain exactly one solution in each equivalence class of solutions to the equation $x^2-Dy^2=N$, and this solution is either the fundamental solution or the least positive integer solution within that equivalence class. Using these and the fundamental solution of the corresponding Pell equation, all integer solutions to the equation can be generated. This algorithm is called the **Lagrange–Matthews–Mollin Algorithm**.

The correctness of this algorithm is guaranteed by the following theorem:

???+ note "Theorem"
    Suppose the equation $x^2-Dy^2=N$ has an integer solution $(x,y)$ with $x\ge 0, y>0,\gcd(x,y)=1$. Let $Q_0=|N|$, then $\gcd(Q_0,y)=1$. Let $P_0$ be a solution to the congruence $x\equiv -P_0y\pmod{Q_0}$ such that $-Q_0/2<P_0\le Q_0/2$, and let the integer $X$ be such that $x=Q_0X-P_0y$ holds. Then $P_0^2\equiv D\pmod{Q_0}$, $\dfrac{X}{y}$ is a convergent $\dfrac{A_{k-1}}{B_{k-1}}$ of $\omega=\dfrac{P_0+\sqrt{D}}{Q_0}$, and $Q_k=(-1)^k\dfrac{N}{|N|}$.
    
    ??? note "Proof"
        Using $x\equiv -P_0y\pmod{Q_0}$ and $x^2-Dy^2=N\equiv 0\pmod{Q_0}$, it is clear that $P_0^2\equiv D\pmod{Q_0}$. Consequently,
        
        $$
        P_0x+Dy\equiv -P_0^2y+Dy = (D-P_0^2)y\equiv 0\pmod{Q_0}.
        $$
        
        Thus, we can consider the integer-coefficient matrix
        
        $$
        \begin{pmatrix}P & R \\ Q & S\end{pmatrix}
        =
        \begin{pmatrix}X & \dfrac{P_0x+Dy}{Q_0} \\ y & x\end{pmatrix}.
        $$
        
        Its determinant is
        
        $$
        PS-QR = \dfrac{x(x+P_0y)-y(P_0x+Dy)}{Q_0} = \dfrac{x^2-Dy^2}{Q_0} = \pm 1.
        $$
        
        Moreover, letting $\zeta =\sqrt{D} > 1$, we have
        
        $$
        \dfrac{P\zeta+R}{Q\zeta+S} = \dfrac{(x+P_0y)\sqrt{D}+(P_0x+Dy)}{(x+y\sqrt{D})Q_0} = \dfrac{P_0+\sqrt{D}}{Q_0} = \omega.
        $$
        
        Next, we will prove that $\dfrac{P}{Q}$ is a convergent of $\omega$. Without loss of generality, suppose $\dfrac{P}{Q}$ has the [continued fraction expansion](./continued-fraction.md#simple-continued-fractions)
        
        $$
        \dfrac{P}{Q} = [a_0,a_1,\cdots,a_k]
        $$
        
        and $PS-QR = (-1)^{k-1}$. If we let $\dfrac{p_k}{q_k}$ be its $k$-th convergent, then $(p_k,q_k)=(P,Q)$, and according to the [difference formula for convergents](./continued-fraction.md#error-estimation), $p_kq_{k-1}-q_kp_{k-1}=(-1)^{k-1}$. This implies
        
        $$
        p_k(S-q_{k-1}) = q_k(R-p_{k-1}).
        $$
        
        We discuss by cases:
        
        -   If $S=0$, then it is easy to verify $Q=R=1$, hence $\omega=P+\zeta^{-1}=[P,\zeta]$, so $\dfrac{P}{Q}=P$ is the $0$-th convergent of $\omega$;
        -   If $Q=S>0$, then $Q=S=1$ and $P-R=\pm 1$. At this time,
            -   If $P=R+1$, then $\omega=R+\dfrac{1}{1+\zeta^{-1}}=[R,1,\zeta]$, so $\dfrac{P}{Q}=\dfrac{R+1}{1}=[R,1]$ is the $1$-st convergent of $\omega$;
            -   If $P=R-1$, then $\omega=R-1+\dfrac{1}{1+\zeta}=[R-1,\zeta-1]$, so $\dfrac{P}{Q}=R-1$ is the $0$-th convergent of $\omega$;
        -   If $Q\neq S>0$, then since $Q=q_k\mid(S-q_{k-1})$, there always exists an integer $\kappa$ such that $S=\kappa q_k+q_{k-1}$ and $R=\kappa p_k+p_{k-1}$ hold. Since $q_k\ge q_{k-1}$ and $S>0$, we have $\kappa\ge 0$. Consequently, $\omega=\dfrac{(\kappa+\zeta)p_k+p_{k-1}}{(\kappa+\zeta)q_k+q_{k-1}}=[a_0,a_1,\cdots,a_k,\kappa+\zeta]$, so $\dfrac{P}{Q}$ is its $k$-th convergent.
        
        In summary, $\dfrac{X}{y}$ is always a convergent of $\omega=\dfrac{P_0+\sqrt{D}}{Q_0}$, denoted as $\dfrac{A_{k-1}}{B_{k-1}}$ according to the notation in the PQa algorithm. Since $A_{k-1}^2-DB_{k-1}^2=(-1)^kQ_0Q_k$, we have $Q_k=(-1)^k\dfrac{N}{|N|}$.

This theorem guarantees that all positive solutions of the equation exist among the convergents of the corresponding quadratic irrationalities. Because when calculating convergents using the PQa algorithm, once the cycle is entered, it is guaranteed that the convergents are always positive. Therefore, as long as we enumerate all quadratic irrationalities allowed by the conditions of the theorem and compute their convergents up to one cycle, we can find a solution. Since any two solutions appearing among the convergents of the same quadratic irrationality must be equivalent, we can stop the subsequent calculation as soon as we obtain the first solution satisfying $(-1)^kQ_k=N/|N|$. Unlike all previous algorithms, the $k$ satisfying the condition here may appear before entering the cycle.

??? example "Example"
    1.  Solve the equation $x^2-157y^2=12$.
    
        Since $12^2<157$, running the PQa algorithm for $(P_0,Q_0,D)=(0,1,157)$ yields the following results (the part in red is the first cycle):
    
        |  $k$ |  $P$ |  $Q$ |        $a$        |         $A$        |        $B$       |         $G$        | $G^2-DB^2$ |
        | :--: | :--: | :--: | :---------------: | :----------------: | :--------------: | :----------------: | :--------: |
        |  $0$ |  $0$ |  $1$ |        $12$       |        $12$        |        $1$       |        $12$        |    $-13$   |
        |  $1$ | $12$ | $13$ |   $\color{red}1$  |        $13$        |        $1$       |        $13$        |    $12$    |
        |  $2$ |  $1$ | $12$ |   $\color{red}1$  |        $25$        |        $2$       |        $25$        |    $-3$    |
        |  $3$ | $11$ |  $3$ |   $\color{red}7$  |        $188$       |       $15$       |        $188$       |    $19$    |
        |  $4$ | $10$ | $19$ |   $\color{red}1$  |        $213$       |       $17$       |        $213$       |    $-4$    |
        |  $5$ |  $9$ |  $4$ |   $\color{red}5$  |       $1253$       |       $100$      |       $1253$       |     $9$    |
        |  $6$ | $11$ |  $9$ |   $\color{red}2$  |       $2719$       |       $217$      |       $2719$       |    $-12$   |
        |  $7$ |  $7$ | $12$ |   $\color{red}1$  |       $3972$       |       $317$      |       $3972$       |    $11$    |
        |  $8$ |  $5$ | $11$ |   $\color{red}1$  |       $6691$       |       $534$      |       $6691$       |    $-11$   |
        |  $9$ |  $6$ | $11$ |   $\color{red}1$  |       $10663$      |       $851$      |       $10663$      |    $12$    |
        | $10$ |  $5$ | $12$ |   $\color{red}1$  |       $17354$      |      $1385$      |       $17354$      |    $-9$    |
        | $11$ |  $7$ |  $9$ |   $\color{red}2$  |       $45371$      |      $3621$      |       $45371$      |     $4$    |
        | $12$ | $11$ |  $4$ |   $\color{red}5$  |      $244209$      |      $19490$     |      $244209$      |    $-19$   |
        | $13$ |  $9$ | $19$ |   $\color{red}1$  |      $289580$      |      $23111$     |      $289580$      |     $3$    |
        | $14$ | $10$ |  $3$ |   $\color{red}7$  |      $2271269$     |     $181267$     |      $2271269$     |    $-12$   |
        | $15$ | $11$ | $12$ |   $\color{red}1$  |      $2560849$     |     $204378$     |      $2560849$     |    $13$    |
        | $16$ |  $1$ | $13$ |   $\color{red}1$  |      $4832118$     |     $385645$     |      $4832118$     |    $-1$    |
        | $17$ | $12$ |  $1$ | $\color{red}{24}$ |     $118531681$    |     $9459858$    |     $118531681$    |    $13$    |
        | $18$ | $12$ | $13$ |        $1$        |     $123363799$    |     $9845503$    |     $123363799$    |    $-12$   |
        | $19$ |  $1$ | $12$ |        $1$        |     $241895480$    |    $19305361$    |     $241895480$    |     $3$    |
        | $20$ | $11$ |  $3$ |        $7$        |    $1816632159$    |    $144983030$   |    $1816632159$    |    $-19$   |
        | $21$ | $10$ | $19$ |        $1$        |    $2058527639$    |    $164288391$   |    $2058527639$    |     $4$    |
        | $22$ |  $9$ |  $4$ |        $5$        |    $12109270354$   |    $966424985$   |    $12109270354$   |    $-9$    |
        | $23$ | $11$ |  $9$ |        $2$        |    $26277068347$   |   $2097138361$   |    $26277068347$   |    $12$    |
        | $24$ |  $7$ | $12$ |        $1$        |    $38386338701$   |   $3063563346$   |    $38386338701$   |    $-11$   |
        | $25$ |  $5$ | $11$ |        $1$        |    $64663407048$   |   $5160701707$   |    $64663407048$   |    $11$    |
        | $26$ |  $6$ | $11$ |        $1$        |   $103049745749$   |   $8224265053$   |   $103049745749$   |    $-12$   |
        | $27$ |  $5$ | $12$ |        $1$        |   $167713152797$   |   $13384966760$  |   $167713152797$   |     $9$    |
        | $28$ |  $7$ |  $9$ |        $2$        |   $438476051343$   |   $34994198573$  |   $438476051343$   |    $-4$    |
        | $29$ | $11$ |  $4$ |        $5$        |   $2360093409512$  |  $188355959625$  |   $2360093409512$  |    $19$    |
        | $30$ |  $9$ | $19$ |        $1$        |   $2798569460855$  |  $223350158198$  |   $2798569460855$  |    $-3$    |
        | $31$ | $10$ |  $3$ |        $7$        |  $21950079635497$  |  $1751807067011$ |  $21950079635497$  |    $12$    |
        | $32$ | $11$ | $12$ |        $1$        |  $24748649096352$  |  $1975157225209$ |  $24748649096352$  |    $-13$   |
        | $33$ |  $1$ | $13$ |        $1$        |  $46698728731849$  |  $3726964292220$ |  $46698728731849$  |     $1$    |
        | $34$ | $12$ |  $1$ |        $24$       | $1145518138660728$ | $91422300238489$ | $1145518138660728$ |    $-13$   |
        | $35$ | $12$ | $13$ |        $1$        | $1192216867392577$ | $95149264530709$ | $1192216867392577$ |    $12$    |
    
        The cycle length $\ell=17$ is odd, so we need to examine the cases within two cycles where $G_k^2-157B_k^2$ differs from $12$ by a square factor, i.e., $k=1,9,13,19,23,31$. Their corresponding solutions are $(fG,fB)$ in the table below:
    
        |  $k$ | $f$ |      $fG_k$      |      $fB_k$     |    $x$    |   $y$   |
        | :--: | :-: | :--------------: | :-------------: | :-------: | :-----: |
        |  $1$ | $1$ |       $13$       |       $1$       |    $13$   |   $1$   |
        |  $9$ | $1$ |      $10663$     |      $851$      |  $10663$  |  $851$  |
        | $13$ | $2$ |     $579160$     |     $46222$     |  $579160$ | $46222$ |
        | $19$ | $2$ |    $483790960$   |    $38610722$   | $-579160$ | $46222$ |
        | $23$ | $1$ |   $26277068347$  |   $2097138361$  |  $-10663$ |  $851$  |
        | $31$ | $1$ | $21950079635497$ | $1751807067011$ |   $-13$   |   $1$   |
    
        The set of all $(fG,fB)$ consists of the least positive integer solutions in all equivalence classes of solutions to the equation $x^2-157y^2=12$. To obtain all solutions from these, we can use the fundamental solution of the corresponding Pell equation $(46698728731849,3726964292220)$. For example, they can be converted into the fundamental solution $(x,y)$ within their respective equivalence classes, which are also listed in the table above.
    2.  Solve the equation $x^2-157y^2=12$.
    
        This time, solve it using the Lagrange–Matthews–Mollin algorithm. First, enumerate the square factors of $N=12$:
    
        -   When $f^2=1^2$, $m=12$, and the congruence $z^2\equiv 157\pmod{12}$ has solutions $z=\pm 1,\pm 5$;
        -   When $f^2=2^2$, $m=3$, and the congruence $z^2\equiv 157\pmod{3}$ has solutions $z=\pm 1$.
    
        Run the PQa algorithm with initial parameters $(P_0,Q_0,D)=(z,|m|,D)$ for all possible $(f,z)$ combinations, and find the first position where $(-1)^kQ_k=1$; the corresponding $(fG_{k-1},fB_{k-1})$ is a solution. The results are shown in the table below:
    
        | $f$ |  $z$ |  $m$ |  $k$ |    $fG_{k-1}$    |    $fB_{k-1}$   |
        | :-: | :--: | :--: | :--: | :--------------: | :-------------: |
        | $1$ |  $1$ | $12$ | $32$ | $21950079635497$ | $1751807067011$ |
        | $1$ | $-1$ | $12$ |  $2$ |       $13$       |       $1$       |
        | $1$ |  $5$ | $12$ | $24$ |   $26277068347$  |   $2097138361$  |
        | $1$ | $-5$ | $12$ | $10$ |      $10663$     |      $851$      |
        | $2$ |  $1$ |  $3$ | $20$ |    $483790960$   |    $38610722$   |
        | $2$ | $-1$ |  $3$ | $14$ |     $579160$     |     $46222$     |
    
        These are the least positive integer solutions in all equivalence classes listed previously, which can be converted into fundamental solutions using the fundamental solution of the Pell equation.
    3.  Solve the equation $x^2-79y^2=\pm 101$.
    
        Still use the Lagrange–Matthews–Mollin algorithm to solve. Since $N=101$ is a prime, we must have $f=1$. At this time, $m=101$, and the corresponding congruence $z^2\equiv 79\pmod{101}$ has solutions $z=\pm 33$.
    
        Running the PQa algorithm for $(P_0,Q_0,D)=(33,101,79)$ yields the following results (the part in red is the first cycle):
    
        | $k$ |  $P$  |  $Q$  |       $a$      |  $A$  |   $B$  |   $G$   | $G^2-DB^2$ |
        | :-: | :---: | :---: | :------------: | :---: | :----: | :-----: | :--------: |
        | $0$ |  $33$ | $101$ |       $0$      |  $0$  |   $1$  |  $-33$  |   $1010$   |
        | $1$ | $-33$ | $-10$ |       $2$      |  $1$  |   $2$  |   $35$  |    $909$   |
        | $2$ |  $13$ |  $9$  |       $2$      |  $2$  |   $5$  |   $37$  |   $-606$   |
        | $3$ |  $5$  |  $6$  | $\color{red}2$ |  $5$  |  $12$  |  $109$  |    $505$   |
        | $4$ |  $7$  |  $5$  | $\color{red}3$ |  $17$ |  $41$  |  $364$  |   $-303$   |
        | $5$ |  $8$  |  $3$  | $\color{red}5$ |  $90$ |  $217$ |  $1929$ |   $1010$   |
        | $6$ |  $7$ |  $10$ | $\color{red}1$ | $107$ |  $258$ |  $2293$ |   $-707$   |
        | $7$ |  $3$  |  $7$  | $\color{red}1$ | $197$ |  $475$ |  $4222$ |    $909$   |
        | $8$ |  $4$  |  $9$  | $\color{red}1$ | $304$ |  $733$ |  $6515$ |   $-606$   |
        | $9$ |  $5$  |  $6$  |       $2$      | $805$ | $1941$ | $17252$ |    $505$   |
    
        The cycle length $\ell=6$ is even. Until the end of one cycle, there is no $Q_k=\pm 1$, so this case has no solution. Similarly, running the PQa algorithm for $(P_0,Q_0,D)=(-33,101,79)$ exhibits a similar situation. Therefore, this equation has no solution.

## Practice Problems

-   [LOJ 6687. "Project Euler 66" Diophantine Equation](https://loj.ac/p/6687)
-   [SPOJ EQU2 - Yet Another Equation](https://www.spoj.com/problems/EQU2/)
-   [SPOJ PELL2 - Pell (Mid pelling)](https://www.spoj.com/problems/PELL2/)
-   [UVa 12909. Numeric Center](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=862&page=show_problem&problem=4774)
-   [UVa 10241. Semi-triangular and also Square](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=14&page=show_problem&problem=1182)

## References and Notes

-   [Pell's equation - Wikipedia](https://en.wikipedia.org/wiki/Pell%27s_equation)
-   [John P. Robertson - Solving the generalized Pell equation $x^2-Dy^2=N$](https://citeseerx.ist.psu.edu/document?repid=rep1&type=pdf&doi=5ac34a344ee346855184ff949eeaed18685b155c)
-   [Keith Matthews - The Diophantine Equation $x^2-Dy^2=N$,$D>0$](http://www.numbertheory.org/PDFS/patz5.pdf)
-   [Existence of Solution to Pell’s Equation - Suryateja Gavva's Blog](https://surya-teja.com/2011/01/11/existence-of-solution-to-pells-equation/)
-   [Calculating the simple continued fraction of a quadratic irrational - Number Theory Web](http://www.numbertheory.org/php/surd.html) (PQa Algorithm)
-   [Solving the diophantine equation x2–Dy2 = N, D > 0 and not a perfect square, N ≠ 0 - Number Theory Web](http://www.numbertheory.org/php/patz.html) (Lagrange–Matthews–Mollin Algorithm)

[^not-square]: When $D$ is a perfect square, by direct factorization, we have $(x+y\sqrt{D})(x-y\sqrt{D})=N$. Therefore, all solutions can be found by iterating over the divisors of $N$. In particular, when $N=1$, the equation only has solutions $(\pm 1,0)$; when $N=-1$ and $D\neq 1$, the equation has no solutions.

[^neg-pell]: Some Chinese literature also refers to this as the Pell equation of the second kind.

[^half-int]: That is, rational numbers of the form $n+\dfrac12$ where $n\in\mathbf Z$.

[^fundamental-solution]: Note that the definition of the fundamental solution in Pell's equation is not consistent with the definition of the fundamental unit in the ring of real quadratic integers. First, $x$ and $y$ in the fundamental unit $x+y\sqrt{D}$ of some real quadratic integer rings can be half-integers, and thus are not solutions to Pell's equation. Second, a real quadratic integer ring has four fundamental units, but there is only one fundamental solution because the fundamental solution requires both $x$ and $y$ to be positive.

[^solubility-neg-pell]: A relatively practical decision method and tool can be found [here](http://www.numbertheory.org/php/hardy_williams.html) and its references. The list of positive integers $D$ for which the equation $x^2-Dy^2=-1$ has a solution is [OEIS A031396](https://oeis.org/A031396).
