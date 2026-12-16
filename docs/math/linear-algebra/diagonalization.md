## Eigenspace

The set of all eigenvectors of a matrix $A$ corresponding to $\lambda_0$, together with the zero vector, forms a linear space called an eigenspace of matrix $A$, denoted by $E(\lambda_0)$. It is the solution space of the homogeneous linear system:

$$
(\lambda_0 I-A)X=0
$$

For the eigenspace $E(\lambda_i)=N(\lambda_i I-A)$, by the Rank-Nullity Theorem, we have:

$$
r(\lambda_i I-A)+\operatorname{dim} N(\lambda_i I-A)=n
$$

Therefore, the dimension of the eigenspace $E(\lambda_i)$ is:

$$
\operatorname{dim} E(\lambda_i)=n-r(\lambda_i I-A)
$$

which is also called the **geometric multiplicity** of $\lambda_i$.

## Invariant Subspace

When studying a linear transformation $T$, it is often desirable to choose a basis for space $V$ such that the matrix of $T$ under this basis is as simple as possible.

Let $V$ be a linear space over a field $F$, $W$ be a subspace of $V$, and $T$ be a linear transformation on $V$. If for any vector $x$ in $W$, $T(x)$ is also in $W$ (also called the space being invariant or stable under the transformation), then $W$ is called an invariant subspace of $T$.

A space being invariant under a transformation does not mean the coordinates are literally "unchanged"; it may undergo deformations like stretching, provided that the result still lies within the space.

-   Any subspace of a linear space $V$ is an invariant subspace of the scalar multiplication transformation.
-   For any linear transformation $T$ on $V$, the space $V$ itself and the zero subspace are invariant subspaces of $T$, called trivial invariant subspaces.
-   The intersection and sum of invariant subspaces are also invariant subspaces.

Let $W$ be an invariant subspace of a linear transformation $T$. Considering only the action of $T$ on the invariant subspace $W$ yields a linear transformation on $W$ itself, called the restriction of $T$ to $W$, denoted by ${T|}_W$.

For any linear transformation $T$ on $V$, the image space $R(T)$ and the kernel space $N(T)$ are invariant subspaces of $T$. These cases imply that the space $V$ is either compressed into itself (image space) or compressed to $0$ (kernel space) after the transformation.

For any linear transformation $T$ on $V$, the eigenspaces of $T$ are invariant subspaces of $T$.

## Primary Decomposition

According to the Fundamental Theorem of Algebra, the minimal polynomial can be factored as:

$$
m_A(\lambda)={(\lambda-\lambda_1)}^{r_1}\cdots{(\lambda-\lambda_S)}^{r_S}
$$

Considering the kernel spaces of each factor after substituting the variable $\lambda$ with matrix $A$, we obtain a series of invariant subspaces of matrix $A$:

$$
W_i=N({(\lambda_i I-A)}^{r_i})
$$

Theorem: The dimension of this invariant subspace $W_i$ is exactly the algebraic multiplicity of the eigenvalue $\lambda_i$.

Recall that algebraic multiplicity refers to the degree of each factor in the characteristic polynomial, while geometric multiplicity refers to the dimension of the eigenspace $E(\lambda_i)=N(\lambda_i I-A)$. Both this invariant subspace $W_i$ and the eigenspace $E(\lambda_i)$ are kernel spaces of the matrix, related by the $r_i$-th power of the minimal polynomial factor. In other words, the dimension of the eigenspace is the geometric multiplicity, and the "eigenspace" reaches an "invariant subspace" after being raised to the $r_i$-th power of the minimal polynomial factor, where the dimension of the invariant subspace reaches the algebraic multiplicity of the characteristic polynomial.

This theorem is actually a corollary of the Primary Decomposition Theorem below.

Let $T$ be the linear transformation corresponding to matrix $A$, and $T_i={T|}_{W_i}$ be the restriction of $T$ to each subspace $W_i$. Then the minimal polynomial of $T_i$ is $(x-\lambda_i)^{r_i}$.

Theorem: Let $V$ be a linear space over a field $F$, and $T$ be a linear transformation on $V$. Then space $V$ can be decomposed into a direct sum of several invariant subspaces $W_i$ via primary decomposition with respect to $T$:

$$
V=W_1\oplus W_2\oplus\cdots\oplus W_S
$$

This means that the matrix of $T$ under a certain basis is a block diagonal matrix:

$$
\operatorname{diag}\{A_1,A_2,\cdots,A_S\}
$$

where $A_i$ is the matrix of $T_i$ under the corresponding basis.

This theorem shows that invariant subspaces can be used to simplify the matrix of a linear transformation.

## Diagonalizable Matrix

For an $n$-th order square matrix $A$, if it is similar to a diagonal matrix, $A$ is called a diagonalizable matrix, or a simple matrix.

-   The sum, product, and inverse of diagonal matrices, if they exist, are still diagonal matrices, and the elements on their diagonals are their eigenvalues.
-   The matrix of a linear transformation $T$ being diagonalizable is equivalent to the matrix of $T$ under some basis being a diagonal matrix.

Theorem: Let $\lambda_1, \cdots, \lambda_m$ be all distinct eigenvalues of matrix $A$. Then the following statements are equivalent:

-   Matrix $A$ is diagonalizable.
-   Matrix $A$ has $n$ linearly independent eigenvectors.
-   The following formula holds:

$$
\operatorname{dim} E(\lambda_1)+\cdots+\operatorname{dim} E(\lambda_m)=n
$$

As mentioned earlier, the multiplicity of an eigenvalue in the factorization of the characteristic polynomial is called the algebraic multiplicity, and the dimension of the eigenspace is called the geometric multiplicity. This theorem also shows that matrix $A$ is diagonalizable if and only if the algebraic multiplicity of each eigenvalue $\lambda$ of $A$ equals its geometric multiplicity.

Corollary: If an $n$-th order square matrix $A$ has exactly $n$ distinct eigenvalues, it must be diagonalizable. The converse is not necessarily true.

Theorem: Matrix $A$ is diagonalizable if and only if the minimal polynomial of $A$ has no multiple roots.

Matrix similarity also preserves the linear dependence relations between eigenvectors.

Eigenvectors may not be real numbers, and it is entirely possible that $n$ linearly independent eigenvectors cannot be found.

For multiple eigenvalues, eigenvectors span a space. To describe this space, one needs to choose representatives from it. Usually, linearly independent representatives are chosen, and the number of representatives is the dimension of the space.

When selecting representatives, they are often orthogonalized and normalized. The result is a set of orthonormal representatives.

Eigenvectors are not necessarily orthogonal, and eigenvectors of different eigenvalues may not be orthogonal. Therefore, one can only orthogonalize eigenvectors of multiple eigenvalues, but one can normalize any eigenvector.

## Nilpotent Matrix

Let $T$ be a linear transformation on space $V$. If there exists a positive integer $r$ such that $T^r$ is the zero transformation, $T$ is called a nilpotent transformation on $V$.

A matrix $N$ satisfying $N^r=0$ for some positive integer $r$ is called a nilpotent matrix.

Generally, one can further assume $r$ is the smallest positive integer such that $T^r$ is the zero transformation, so the minimal polynomial of $T$ is $x^r$. Thus, there exists a vector $\xi_0$ such that:

-   $$
    T^r(\xi_0)=0
    $$
-   $$
    T^{r-1}(\xi_0)\neq 0
    $$

### Cyclic Subspace

Theorem: Let $T$ be a linear transformation on space $V$, and $\xi$ be a vector in $V$. If there exists a positive integer $s$ such that:

-   $$
    T^s(\xi)=0
    $$
-   $$
    T^{s-1}(\xi)\neq 0
    $$

Then the vectors $\xi, T(\xi), \cdots, T^{s-1}(\xi)$ are linearly independent.

From this theorem, we can provide a definition:

Let $T$ be a linear transformation on space $V$, and $W$ be a subspace of $V$. If there exists a vector $\xi_0$ and a positive integer $r$ such that:

-   The vectors $\xi_0, T(\xi_0), \cdots, T^{r-1}(\xi_0)$ form a basis for $W$.
-   The following equality holds:

    $$
    T^r(\xi_0)=0
    $$

Then the subspace $W$ is called a cyclic subspace with respect to $T$, or a $T$-cyclic subspace for short. In this case, $\xi_0$ is called a generating vector of the cyclic subspace $W$, and the vectors $\xi_0, T(\xi_0), \cdots, T^{r-1}(\xi_0)$ are called a cyclic basis of $W$.

Clearly, a $T$-cyclic subspace $W$ is invariant under $T$, and for any vector $\xi$ in the cyclic subspace $W$, $T^r(\xi)=0$, where $r$ is the dimension of the cyclic subspace.

### Nilpotent Jordan Block

If space $W$ is a cyclic subspace of transformation $T$, then the restriction ${T|}_W$ of $T$ to $W$ is a nilpotent transformation on $W$, and the matrix of ${T|}_W$ with respect to the cyclic basis of $W$ in reverse order $T^{r-1}(\xi_0), T^{r-2}(\xi_0), \cdots, \xi_0$ is an $r$-th order upper triangular matrix of the following form:

$$
N_r=\begin{pmatrix}
0 & 1 & 0 & \cdots & 0 & 0\\
0 & 0 & 1 & \cdots & 0 & 0\\
0 & 0 & 0 & \cdots & 0 & 0\\
\vdots & \vdots & \vdots &   & \vdots& \vdots\\
0 & 0 & 0 & \cdots & 0 & 1\\
0 & 0 & 0 & \cdots & 0 & 0\\
\end{pmatrix}
$$

The matrix $N_r$ is called an $r$-th order nilpotent Jordan matrix, or an $r$-th order nilpotent Jordan block.

Let $T$ be a nilpotent transformation on an $n$-dimensional space $V$. The unique set of positive integers $r_1 \geq \cdots \geq r_S$ that appears in the decomposition of $V$ into $T$-cyclic subspaces is called the invariant factors of $T$.

For an $n$-th order nilpotent matrix $A$, $A$ is similar to a matrix $N$ of the above form, which also uniquely determines a sequence of positive integers $r_1 \geq \cdots \geq r_S$, called the invariant factors of matrix $A$.

Although a nilpotent matrix cannot be similar to a diagonal matrix, it can be similar to such a standard form. In the Jordan Normal Form, combining similarity diagonalization with the standard form of nilpotent matrices provides the standard form that general matrices can reach through similarity transformations.

### Some Theorems

1.  Let $T$ be a nilpotent transformation on space $V$, and

    $$
    h(x)=a_0+a_1x+\cdots+a_mx^m
    $$

    be a polynomial. Then the linear transformation $h(T)$ has an inverse if and only if $a_0 \neq 0$. When $h(T)$ is invertible, the inverse of $h(T)$ is also a polynomial in $T$.

2.  Let $T$ be a nilpotent transformation on space $V$, $W$ be an $r$-dimensional $T$-cyclic subspace, and $\xi$ be a vector in $W$. If there exists an integer $k$ such that

    $$
    T^{r-k}(\xi)=0
    $$

    then there exists a vector $\eta$ in $W$ such that

    $$
    \xi=T^k(\eta)
    $$

3.  Let $T$ be a nilpotent transformation on an $n$-dimensional space $V$, and $x^r$ be the minimal polynomial of $T$. Let $W_1$ be an $r$-dimensional $T$-cyclic subspace. Then there exists a complementary subspace $W_2$ of $W_1$ such that:

    $$
    V=W_1\oplus W_2
    $$

    and $W_2$ is also invariant under $T$.

4.  Let $T$ be a nilpotent transformation on an $n$-dimensional space $V$. Then $V$ can be decomposed into a direct sum of $T$-cyclic subspaces:

    $$
    V=W_1\oplus W_2\oplus\cdots\oplus W_S
    $$

5.  Every $n$-th order nilpotent matrix is similar to a matrix of the form:

    $$
    N=\begin{pmatrix}
    N_{r_1} &   &   & 0\\
      & N_{r_2} &   &  \\
      &   & \cdots &  \\
    0 &   &   & N_{r_S}\\
    \end{pmatrix}
    $$

    where each $N_{r_i}$ is an $r_i$-th order nilpotent Jordan block.

6.  If the $T$-cyclic subspaces $W_i$ are ordered by dimension $r_i$ in descending order $r_1 \geq \cdots \geq r_S$, then the method of decomposing $V$ into $T$-cyclic subspaces is uniquely determined by $T$.
