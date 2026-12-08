A determinant is an operation on a square matrix. For a square matrix $A$, $\det A$ denotes the determinant of $A$.

This article introduces three definitions of the determinant. It can be proven that the definitions provided here are equivalent.

## Definition via Permutations

Prerequisites: [Permutations](../permutation.md), [Inversion Number](../permutation.md#inversions).

This method can be used to manually calculate determinants of lower orders; its time complexity is factorial.

Using the notation $\pi(j_1j_2\cdots j_n)$ to represent the inversion number of the permutation $j_1j_2\cdots j_n$, and $S_n$ as the set of all permutations of length $n$, the notation:

$$
\begin{aligned}
\det A &= \begin{vmatrix}
a_{11} & a_{12} & \cdots & a_{1n}\\
a_{21} & a_{22} & \cdots & a_{2n}\\
\vdots & \vdots &  & \vdots\\
a_{n1} & a_{n2} & \cdots & a_{nn}\\
\end{vmatrix} \\
&= \sum_{(j_1j_2\cdots j_n) \in S_n} (-1)^{\pi(j_1j_2\cdots j_n)} a_{1 j_1} a_{2 j_2}\dots a_{n j_n}
\end{aligned}
$$

defines the $n$-th order determinant as the algebraic sum of $n!$ terms, where each term is the product $a_{1j_1}a_{2j_2}\cdots a_{nj_n}$ of $n$ elements taken from different rows and different columns of the square matrix $A$.

The sign preceding the term $a_{1j_1}a_{2j_2}\cdots a_{nj_n}$ is ${(-1)}^{\pi(j_1j_2\cdots j_n)}$. In other words, the sign is positive if $j_1j_2\cdots j_n$ is an even permutation, and negative if $j_1j_2\cdots j_n$ is an odd permutation.

The diagonal rule for second and third-order determinants is, in fact, an application of the permutation definition. For the same reason, the diagonal rule is not applicable to determinants of order four or higher. Specifically, a first-order determinant is simply the element itself.

Theorem: If we take elements from the $i_1, i_2, \cdots, i_n$-th rows and $j_1, j_2, \cdots, j_n$-th columns of an $n$-th order determinant to form a product:

$$
a_{i_1j_1}a_{i_2j_2}\cdots a_{i_nj_n}
$$

where $i_1, i_2, \cdots, i_n$ and $j_1, j_2, \cdots, j_n$ are both permutations of the $n$ numbers $1, 2, \cdots, n$, then the sign of this term in the determinant is ${(-1)}^{s+t}$, where:

$$
s=\pi(i_1i_2\cdots i_n)
$$

$$
t=\pi(j_1j_2\cdots j_n)
$$

Theorem: A determinant is equal to its transpose.

Theorem: Suppose all elements in the $i$-th row of a determinant $\det A$ can be expressed as the sum of two terms:

$$
\begin{vmatrix}
a_{11} & a_{12} & \cdots & a_{1n}\\
\vdots & \vdots &  & \vdots\\
b_{i1}+c_{i1} & b_{i2}+c_{i2} & \cdots & b_{in}+c_{in}\\
\vdots & \vdots &  & \vdots\\
a_{n1} & a_{n2} & \cdots & a_{nn}\\
\end{vmatrix}
$$

Then the determinant is equal to the sum of two determinants $\det A_1$ and $\det A_2$, where the $i$-th row of $A_1$ is $b_{i1}, b_{i2}, \cdots, b_{in}$, the $i$-th row of $A_2$ is $c_{i1}, c_{i2}, \cdots, c_{in}$, and all other rows of $A_1$ and $A_2$ are identical to those of $A$. The same property holds for columns.

## Definition via Induction

This method describes an algebraic property of the determinant; its time complexity is also factorial, making it unsuitable for computation.

### Algebraic Cofactors

In an $n$-th order determinant $\det A$, choose any $k$ rows and $k$ columns of matrix $A$. The $k$-th order matrix formed by the elements at the intersection of these rows and columns is called a $k$-th order submatrix, and its determinant is called a $k$-th order minor.

For an $n$-th order determinant $\det A$, the minor matrix $M_{ij}$ of an element $a_{ij}$ refers to the $(n-1)$-th order submatrix remaining after deleting the row and column containing $a_{ij}$; its determinant $\det M_{ij}$ is called the minor.

For an $n$-th order determinant $\det A$, the minor $\det M_{ij}$ of element $a_{ij}$, when multiplied by the sign ${(-1)}^{i+j}$, is called the algebraic cofactor of element $a_{ij}$, denoted by $A_{ij}$.

From the definition via permutations in the previous section, we can derive the following conclusion:

Theorem: If, in an $n$-th order determinant $\det A$, all elements in the $i$-th row or $j$-th column except $a_{ij}$ are $0$, then the determinant is equal to the product of $a_{ij}$ and its algebraic cofactor $A_{ij}$.

### Laplace Expansion

Since the determinant remains unchanged under matrix transposition, we only need to describe expansion by rows or by columns.

The determinant $\det A$ is defined as the sum of the products of all elements in any row (or column) and their corresponding algebraic cofactors.

In other words, the determinant can be defined recursively using expansion by rows (or columns):

$$
\begin{aligned}
\det A &= a_{i1}A_{i1}+a_{i2}A_{i2}+\cdots+a_{in}A_{in} \\
&= \sum_{j = 1}^{n} a_{ij}A_{ij} \\
&= \sum_{j = 1}^{n} (-1)^{i + j} a_{ij} \det M_{ij}
\end{aligned}
$$

$$
\begin{aligned}
\det A &= a_{1j}A_{1j}+a_{2j}A_{2j}+\cdots+a_{nj}A_{nj} \\
&= \sum_{i = 1}^{n} a_{ij}A_{ij} \\
&= \sum_{i = 1}^{n} (-1)^{i + j} a_{ij} \det M_{ij}
\end{aligned}
$$

The recursion terminates at a first-order matrix, whose determinant is the single element it contains.

Thus, we have the following conclusion:

Theorem: The sum of the products of elements in one row (or column) of a determinant $\det A$ with the algebraic cofactors of the corresponding elements in another row (or column) is equal to $0$.

In other words, when $i \neq j$:

$$
a_{i1}A_{j1}+a_{i2}A_{j2}+\cdots+a_{in}A_{jn}=0
$$

$$
a_{1i}A_{1j}+a_{2i}A_{2j}+\cdots+a_{ni}A_{nj}=0
$$

## Axiomatic Definition

The axiomatic definition states that any operation satisfying certain properties must be a determinant.

Prerequisites: [Elementary Operations](./elementary-operations.md).

Let $D_i(k)$ be a [Scaling Matrix](./elementary-operations.md#scaling-matrices), $P_{ij}$ be a [Permutation Matrix](./elementary-operations.md#permutation-matrices-swapping-matrices), and $T_{ij}(k)$ be an [Addition Matrix](./elementary-operations.md#addition-matrices-shear-matrices).

An operation $\det$ on an $n$-th order matrix $A$ is called a determinant if it satisfies the following four properties:

-   Multiplying all elements of a row or column of a determinant by a number $k$ is equivalent to multiplying the determinant by $k$.

    $$
    \det(D_i(k)A) = \det(AD_i(k)) = k \det A
    $$

-   Swapping two rows or two columns of a determinant changes the sign of the determinant.

    $$
    \det(P_{ij}A) = \det(AP_{ij}) = -\det A
    $$

-   Adding a multiple of one row or column to another row or column does not change the value of the determinant.

    $$
    \det(T_{ij}(k)A) = \det(AT_{ij}(k))= \det A
    $$

-   The determinant of the identity matrix is $1$.

    $$
    \det I = 1
    $$

Using the properties of determinants related to elementary operations, one can conveniently calculate higher-order determinants manually. The [Gaussian Elimination method for calculating determinants](../numerical/gauss.md#determinant-calculation) also utilizes these properties, with a time complexity of $O(n^3)$.

The above properties also have several corollaries:

-   A common factor in any row or column of a determinant can be factored out of the determinant.
-   If all elements in any row or column of a determinant are $0$, then the determinant is $0$.
-   If two rows or two columns of a determinant are proportional, then the determinant is $0$.
-   If two rows or two columns of a determinant are identical, then the determinant is $0$.

These corollaries are very useful when calculating determinants by hand.
