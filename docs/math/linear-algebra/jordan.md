## Jordan Decomposition

Let $T$ be a linear transformation on an $n$-dimensional space $V$. If the minimal polynomial of $T$ is:

$$
m_A(\lambda)={(\lambda-\lambda_1)}^{r_1}{(\lambda-\lambda_2)}^{r_2}\cdots{(\lambda-\lambda_k)}^{r_k}
$$

Then, by the primary decomposition theorem, the space $V$ can be decomposed into a direct sum of subspaces:

$$
V=V_1\oplus V_2\oplus\cdots\oplus V_k
$$

where $V_i=N\left({(A-\lambda_i I)}^{r_i}\right)$, $A$ is the matrix corresponding to $T$, and these subspaces are invariant under $T$.

Let $T_i$ be the projection of $V$ onto the subspace $V_i$. We construct polynomials $u_i(T)$ such that:

-   $$
    T_i=u_i(T)\frac{m_A(T)}{{(T-\lambda_i T_e)}^{r_i}}
    $$
-   $$
    T_1+T_2+\cdots+T_k=T_e
    $$

where $T_e$ denotes the identity transformation on space $V$. Thus, we have the following properties:

-   The restriction of the transformation $T_i$ to the subspace $V_i$, denoted ${T_i|}_{V_i}$, is the identity transformation on $V_i$.
-   If $i \neq j$, the restriction of the transformation $T_i$ to the subspace $V_j$, denoted ${T_i|}_{V_j}$, is the zero transformation on $V_j$.

Consequently, the transformation $T_i$ maps every vector $\xi$ in $V$ to its component $\xi_i$ in the subspace $V_i$.

Construct the transformation:

$$
T_D=\lambda_1 T_1+\lambda_2 T_2+\cdots+\lambda_k T_k
$$

Since each transformation $T_i$ is a polynomial in $T$, the transformation $T_D$ is also a polynomial in $T$. Thus, each subspace $V_i$ is invariant under $T_D$.

From the above equations, the restriction of $T_D$ to the subspace $V_i$, ${T_D|}_{V_i}$, is a homothety (scalar transformation) on $V_i$ with the scaling factor $\lambda_i$. Therefore, the transformation $T_D$ is diagonalizable.

Construct:

$$
T_N=T-T_D
$$

Thus, the transformation $T_N$ is also a polynomial in $T$, and each subspace $V_i$ is invariant under $T_N$. For any vector $\xi_i$ in the subspace $V_i$, we have:

$$
{T_N}^{r_i}(\xi_i)={(T-T_D)}^{r_i}(\xi_i)={(T-\lambda_i T_i)}^{r_i}(\xi_i)=0
$$

Let $r$ be the maximum of all $r_i$. Then for any vector $\xi$ in the space $V$, the $r$-th power of the transformation $T_N$ maps $\xi$ to the zero vector. Therefore, $T_N$ is a nilpotent transformation.

Thus, every transformation $T$ on space $V$ can be written as:

$$
T=T_D+T_N
$$

where $T_D$ is diagonalizable and $T_N$ is a nilpotent transformation. Since $T_D$ and $T_N$ are both polynomials in $T$, they commute:

$$
T_DT_N=T_NT_D
$$

Theorem: Let $T_1$ and $T_2$ be two diagonalizable transformations on space $V$ such that $T_1T_2=T_2T_1$. Then there exists a basis such that the matrices of $T_1$ and $T_2$ with respect to this same basis are both diagonal.

Theorem: Let $T$ be a linear transformation on an $n$-dimensional space $V$. Then there exists a diagonalizable transformation $T_D$ and a nilpotent transformation $T_N$ such that:

-   $$
    T=T_D+T_N
    $$
-   $$
    T_DT_N=T_NT_D
    $$

They are both polynomials in $T$ and are uniquely determined by $T$.

This theorem provides a decomposition of $T$, called the Jordan decomposition of $T$. $T_D$ is called the diagonalizable part of $T$, and $T_N$ is called the nilpotent part of $T$.

Similarly, there is a Jordan decomposition for matrices:

Theorem: Let $A$ be an $n \times n$ matrix. Then there exists a diagonalizable matrix $D$ and a nilpotent matrix $N$ such that:

-   $$
    A=D+N
    $$
-   $$
    DN=ND
    $$

They are both polynomials in $A$ and are uniquely determined by $A$.

This theorem provides a decomposition of $A$, called the Jordan decomposition of $A$. $D$ is called the diagonalizable part of $A$, and $N$ is called the nilpotent part of $A$.

## Lambda Matrices

Next, we introduce a more generalized type of matrix containing a variable parameter $\lambda$, rather than just a table of numbers. This discussion is more general than that of matrices consisting solely of numbers.

For $\lambda$-matrices, the corresponding field of the space becomes the field of rational functions in the variable $\lambda$.

A matrix whose elements are polynomials in $\lambda$ is called a $\lambda$-matrix, denoted by $A(\lambda)$.

Since the polynomial field contains the number field, numerical matrices are special cases of $\lambda$-matrices. The characteristic matrix $\lambda I - A$ of a numerical matrix $A$ is a type of $\lambda$-matrix.

### Elementary Transformations of Lambda Matrices

For $\lambda$-matrices, we can similarly define addition, subtraction, multiplication, elementary transformations, and rank. For square $\lambda$-matrices, we can also define determinants, minors, and algebraic cofactors.

For $\lambda$-matrices, elementary transformations are mostly the same as those for numerical matrices, with the exception of the row addition transformation (taking row operations as an example):

-   Multiply a row by a polynomial $\varphi(\lambda)$ and add it to another row.

Note that the row scaling transformation is not modified. This is because row addition does not change the determinant, while row scaling does. To preserve the rank properties in the polynomial field, the determinant can only be changed over the number field.

The corresponding elementary matrices are modified accordingly.

It is easy to see that the determinants of the three types of elementary matrices are non-zero constants, so they are full-rank. Therefore, multiplying by them on the left or right does not change the rank of the $\lambda$-matrix.

If $A(\lambda)$ can be transformed into $B(\lambda)$ through a finite number of elementary transformations, $A(\lambda)$ and $B(\lambda)$ are said to be equivalent.

For $\lambda$-matrices, if they are equivalent, their ranks are the same. The converse is not true, which differs from numerical matrices.

## Smith Normal Form

Theorem: Let the rank of a $\lambda$-matrix be $r$. Then $A(\lambda)$ is necessarily equivalent to:

$$
\begin{pmatrix}
D(\lambda) & 0\\
0 & 0\\
\end{pmatrix}
$$

where:

$$
D(\lambda)=\begin{pmatrix}
d_1(\lambda) &  & \\
 & \ddots & \\
 &  & d_r(\lambda)\\
\end{pmatrix}
$$

Each $d_i(\lambda)$ is a monic polynomial, and adjacent polynomials satisfy the divisibility relation $d_i(\lambda)|d_{i+1}(\lambda)$.

This normal form is called the Smith Normal Form, and $d_i(\lambda)$ are called the invariant factors.

The specific method for calculating the Smith Normal Form is to perform elimination from the top-left to the bottom-right. In each step, the top-left element is the greatest common divisor of all remaining polynomials in the bottom-right submatrix, and this element is used to eliminate all other entries in its row and column.

Theorem: $A(\lambda)$ and $B(\lambda)$ are equivalent if and only if $A(\lambda)$ and $B(\lambda)$ have the exact same invariant factors.

### Elementary Divisors

By the Fundamental Theorem of Algebra, let the invariant factors $d_1(\lambda), d_2(\lambda), \dots, d_m(\lambda)$ of $A(\lambda)$ be decomposed as:

$$
d_i(\lambda)={(\lambda-\lambda_1)}^{e_{i1}}{(\lambda-\lambda_2)}^{e_{i2}}\cdots{(\lambda-\lambda_S)}^{e_{iS}}
$$

where $\lambda_1, \dots, \lambda_S$ are distinct. Since:

$$
d_i(\lambda)|d_{i+1}(\lambda)
$$

the exponents $e_{1j}, e_{2j}, \dots, e_{mj}$ are non-decreasing, and the exponents of the last term $d_m(\lambda)$ are all non-zero.

All factors in the above expression with exponents greater than zero are collectively called the elementary divisors of $A(\lambda)$.

Note that elementary divisors are counted with multiplicity. If for some $j$, the exponent $e_{ij}$ appears multiple times, the corresponding elementary divisor ${(\lambda-\lambda_j)}^{e_{ij}}$ should appear the corresponding number of times.

The previous theorem states that $A(\lambda)$ and $B(\lambda)$ are equivalent if and only if they have identical invariant factors. Identical invariant factors imply identical elementary divisors, but the converse is not true. In fact, we have the following conclusion:

Theorem: $A(\lambda)$ and $B(\lambda)$ have identical invariant factors if and only if they have identical elementary divisors and the same rank.

Thus, "having identical elementary divisors and the same rank" also serves as a condition for the equivalence of $\lambda$-matrices.

When performing elementary transformations, one can also first transform $A(\lambda)$ into a diagonal matrix, then find the elementary divisors and rank, and finally determine the invariant factors to obtain the normal form. We have the conclusion:

Theorem: Suppose $A(\lambda)$ is equivalent to the diagonal matrix:

$$
\operatorname{diag}\{f_1(\lambda),f_2(\lambda),\cdots,f_r(\lambda),0,\cdots,0\}
$$

Then the powers of linear factors ${(\lambda-\lambda_j)}^{e_{ij}}$ from all $f_1(\lambda), f_2(\lambda), \dots, f_r(\lambda)$ constitute the elementary divisors of $A(\lambda)$.

The specific method for constructing invariant factors from elementary divisors and rank is: first classify the elementary divisors by their base factors and arrange them in a table, placing the same type of factors in the same row in descending order of power. Place the highest power of each type of factor in a column, and fill the remaining columns with $1$ up to rank $r$. Then, the product of each column constitutes an invariant factor.

### Application to Characteristic Matrices

If $A$ and $B$ are numerical matrices, their characteristic matrices are $\lambda$-matrices. We have the conclusion:

Theorem: Numerical matrices $A$ and $B$ are similar if and only if their characteristic matrices $\lambda I - A$ and $\lambda I - B$ are equivalent.

Since the characteristic matrix $\lambda I - A$ contains $n$ occurrences of $\lambda$ on the main diagonal, its rank is $n$. From the reasoning above, the ranks of characteristic matrices of numerical matrices of the same order are always equal, leading to the equivalence:

Numerical matrices $A$ and $B$ are similar if and only if the characteristic matrices $\lambda I - A$ and $\lambda I - B$ have identical elementary divisors.

For the characteristic matrix $\lambda I - A$, elementary transformations preserve equivalence, so they do not change the rank.

Observing the three types of elementary transformations, since the only modified transformation (row addition) does not change the determinant, the three types of elementary transformations only change the resulting determinant polynomial by a constant factor. Therefore, they do not change the factorization or the degree of the determinant polynomial.

Thus, the determinant of the characteristic matrix $\lambda I - A$ is a polynomial of degree $n$. After transforming it into Smith Normal Form, since the rank is $n$, the determinant is the product of all invariant factors on the main diagonal, which is also equal to the product of all elementary divisors. Therefore, the sum of the degrees of all elementary divisors of the characteristic matrix $\lambda I - A$ is equal to $n$.

## Jordan Normal Form

A matrix

$$
\begin{pmatrix}
\lambda & 1 & 0 & \cdots & 0 & 0\\
0 & \lambda & 1 & \cdots & 0 & 0\\
0 & 0 & \lambda & \cdots & 0 & 0\\
\vdots & \vdots & \vdots &  & \vdots & \vdots\\
0 & 0 & 0 & \cdots & \lambda & 1\\
0 & 0 & 0 & \cdots & 0 & \lambda\\
\end{pmatrix}
$$

where all elements on the main diagonal are $\lambda$, all elements immediately above the main diagonal are $1$, and all other positions are $0$, is called a Jordan matrix belonging to $\lambda$, or a Jordan block.

Obviously, a nilpotent Jordan matrix is a special case of a Jordan matrix, specifically the case where $\lambda = 0$.

Theorem: Let $T$ be a transformation on an $n$-dimensional space $V$, and $\lambda_1, \dots, \lambda_k$ be all distinct eigenvalues of $T$. Then there exists a basis such that the matrix of $T$ with respect to this basis has the form:

$$
\begin{pmatrix}
B_1 &  &  & 0\\
 & B_2 &  & \\
 &  & \ddots & \\
0 &  &  & B_k\\
\end{pmatrix}
$$

where

$$
B_i=\begin{pmatrix}
J_{i1} &  &  & 0\\
 & J_{i2} &  & \\
 &  & \ddots & \\
0 &  &  & J_{is_i}\\
\end{pmatrix}
$$

and $J_{i1}, \dots, J_{is_i}$ are Jordan blocks belonging to $\lambda_i$.

This is because, first, according to the minimal polynomial:

$$
m_A(\lambda)={(\lambda-\lambda_1)}^{r_1}{(\lambda-\lambda_2)}^{r_2}\cdots{(\lambda-\lambda_k)}^{r_k}
$$

there is a primary decomposition:

$$
V=V_1\oplus V_2\oplus\cdots\oplus V_k
$$

where:

$$
V_i=N\left({(A-\lambda_i I)}^{r_i}\right)
$$

with $A$ being the matrix corresponding to $T$.

Let $S_i$ be the restriction of $T$ to $V_i$, denoted ${T|}_{V_i}$. Next, we attempt to perform a Jordan decomposition on each $S_i$.

Let $T_e$ be the identity transformation on $V$. Unlike the previous Jordan decomposition, let $T_i$ be the nilpotent part in the Jordan decomposition of $S_i$:

$$
S_i=\lambda_i T_e+T_i
$$

Thus $T_i$ is a nilpotent transformation on the subspace $V_i$, which is in fact the restriction of $(T - \lambda_i T_e)$ to $V_i$, denoted ${(T - \lambda_i T_e)|}_{V_i}$.

The subspace $V_i$ can be decomposed into a direct sum of cyclic subspaces of the nilpotent transformation $T_i$:

$$
V_i=W_{i1}\oplus W_{i2}\oplus\cdots\oplus W_{is_i}
$$

In each cyclic subspace $W_{ij}$, take a cyclic basis and arrange it in reverse order to form a basis for $V_i$. Then the matrix of $T_i$ with respect to this basis has the form:

$$
N_i=\begin{pmatrix}
N_{i1} &  &  & 0\\
 & N_{i2} &  & \\
 &  & \ddots & \\
0 &  &  & N_{is_i}\\
\end{pmatrix}
$$

All $N_{ij}$ are nilpotent Jordan blocks. Thus, for the basis selected for $V_i$, the matrix corresponding to $S_i$ is:

$$
B_i=\begin{pmatrix}
\lambda_i &  &  & 0\\
 & \lambda_i &  & \\
 &  & \ddots & \\
0 &  &  & \lambda_i\\
\end{pmatrix}+\begin{pmatrix}
N_{i1} &  &  & 0\\
 & N_{i2} &  & \\
 &  & \ddots & \\
0 &  &  & N_{is_i}\\
\end{pmatrix}=\begin{pmatrix}
J_{i1} &  &  & 0\\
 & J_{i2} &  & \\
 &  & \ddots & \\
0 &  &  & J_{is_i}\\
\end{pmatrix}
$$

where $J_{i1}, J_{i2}, \dots, J_{is_i}$ are all Jordan blocks belonging to $\lambda_i$.

By selecting a basis for each subspace $V_i$ in this manner and combining them to form a basis for $V$, the matrix of $T$ with respect to this basis takes the form specified by the theorem.

An $n \times n$ matrix of the form:

$$
\begin{pmatrix}
J_1 &  &  & 0\\
 & J_2 &  & \\
 &  & \ddots & \\
0 &  &  & J_m\\
\end{pmatrix}
$$

where each $J_i$ is a Jordan block, is called a Jordan Normal Form.

Theorem: Every $n \times n$ matrix $A$ is similar to a Jordan Normal Form. Except for the order of the Jordan blocks, the Jordan Normal Form similar to $A$ is uniquely determined by $A$.

Note that in the matrix $B_i$ constructed above, the first part is a multiple of the identity matrix, which naturally commutes with the second part. Therefore, the first part is the diagonalizable part of the Jordan decomposition of $B_i$, and the second part is the nilpotent part of the Jordan decomposition of $B_i$.

In the Jordan Normal Form corresponding to a matrix, the diagonal matrix formed by the elements on the main diagonal is the diagonalizable part of the Jordan Normal Form, and replacing the elements on the main diagonal with $0$ yields the nilpotent part.

Theorem: In the Jordan Normal Form of a matrix $A$, each Jordan block:

$$
J_i=\begin{pmatrix}
\lambda_i & 1 &  &  & \\
 & \lambda_i & 1 &  & \\
 &  & \ddots & \ddots & \\
 &  &  & \ddots & 1\\
 &  &  &  & \lambda_i\\
\end{pmatrix}
$$

corresponds to an elementary divisor ${(\lambda - \lambda_i)}^{n_i}$ of the characteristic matrix $\lambda I - A$. All elementary divisors of the characteristic matrix $\lambda I - A$ correspond to all Jordan blocks in the Jordan Normal Form of matrix $A$.

This is because matrix $A$ is similar to its Jordan Normal Form, so their characteristic matrices are equivalent. This can be verified by transforming the characteristic matrix of the Jordan Normal Form into Smith Normal Form.

By this theorem, with the help of the elementary divisors of the characteristic matrix $\lambda I - A$, one can write down the Jordan Normal Form of matrix $A$.

A corollary is that a matrix $A$ is diagonalizable if and only if all elementary divisors of the characteristic matrix $\lambda I - A$ are of degree $1$.

## Frobenius Theorem

As noted above, the rank of the Smith Normal Form of an $n \times n$ characteristic matrix is $n$.

Theorem: Let the Smith Normal Form of the characteristic matrix $\lambda I - A$ of matrix $A$ be:

$$
\operatorname{diag}\{d_1(\lambda),d_2(\lambda),\cdots,d_n(\lambda)\}
$$

Then the last invariant factor $d_n(\lambda)$ is exactly the minimal polynomial $m_A(\lambda)$ of matrix $A$.

Corollary: The conditions for a matrix $A$ to be diagonalizable are equivalent to:

-   The minimal polynomial $m_A(\lambda)$ has no multiple roots.
-   The invariant factors of the characteristic matrix $\lambda I - A$ have no multiple roots.
-   All elementary divisors of the characteristic matrix $\lambda I - A$ are of degree $1$.
