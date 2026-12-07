## Elementary Matrices

The following three types of square matrices are called elementary matrices.

### Scaling Matrices

A scaling matrix is a special type of diagonal matrix.

$$
D_i(k)=\operatorname{diag}\{1,\cdots,1,k,1,\cdots,1\}
$$

This represents a diagonal matrix where the $i$-th element on the main diagonal is $k$ (with the constraint that $k \neq 0$), and all other diagonal elements are $1$.

Specifically, when $k=1$, $D_i(1)$ is the identity matrix $I$.

### Permutation Matrices (Swapping Matrices)

A permutation matrix (specifically, an elementary swapping matrix) is a special type of symmetric matrix.

$$
P_{ij}=\begin{pmatrix}
I_{i-1} &  &  &  & \\
 & 0 &  & 1 & \\
 &  & I_{j-i-1} &  & \\
 & 1 &  & 0 & \\
 &  &  &  & I_{n-j}\\
\end{pmatrix}
$$

The elements of this matrix are all $0$ or $1$. The elements on the main diagonal are all $1$, except for the $i$-th and $j$-th elements, which are $0$. The elements at row $i$, column $j$ and row $j$, column $i$ are $1$.

For a swapping matrix, it is required that $i \neq j$.

### Addition Matrices (Shear Matrices)

An addition matrix is formed by taking the identity matrix $I$ and setting the element at row $i$, column $j$ to $k$.

$$
T_{ij}(k)=\begin{pmatrix}
1 &  &  &  &  &  & \\
 & \ddots &  &  &  &  & \\
 &  & 1 & \cdots & k &  & \\
 &  &  & \ddots & \vdots &  & \\
 &  &  &  & 1 &  & \\
 &  &  &  &  & \ddots & \\
 &  &  &  &  &  & 1\\
\end{pmatrix}
$$

For an addition matrix, it is required that $i \neq j$. If $k=0$, $T_{ij}(0)$ degenerates into the identity matrix $I$.

An addition matrix is either an upper triangular matrix or a lower triangular matrix.

### Determinants of Elementary Matrices

The determinants of the three types of elementary matrices are:

$$
|D_i(k)|=k
$$

$$
|P_{ij}|=-1
$$

$$
|T_{ij}(k)|=1
$$

Since the determinant of a product of square matrices equals the product of their determinants, and given the equivalence between elementary transformations and matrix multiplication (discussed below), this property of elementary matrices can be used to calculate determinants.

## Elementary Transformations

Not limited to square matrices, for any general matrix $A$, one can perform elementary row transformations and elementary column transformations, collectively known as elementary transformations.

Similar to elementary row transformations, there are 3 types of elementary column transformations: scaling (multiplication), swapping (switching), and addition. Here, we first introduce elementary row transformations:

-   Multiply the $i$-th row by a non-zero scalar $k$: $B\mapsto D_i(k)B$.
-   Swap the $i$-th and $j$-th rows: $B\mapsto P_{ij}B$.
-   Add $k$ times the $j$-th row to the $i$-th row: $B\mapsto T_{ij}(k)B$.

Replacing "row" with "column" in the operations above yields elementary column transformations.

Among elementary transformations, swapping can be achieved through scaling and addition. Clearly, addition cannot be achieved through scaling and swapping. With the knowledge of determinants and the equivalence between elementary transformations and matrix multiplication discussed below, it can also be shown that scaling cannot be achieved through addition and swapping.

Therefore, compared to swapping, scaling and addition are more fundamental operations. The swapping operation is an auxiliary operation introduced in elimination methods to ensure the orderliness of the elimination process.

## Elementary Transformations and Matrix Multiplication

It can be observed that the three types of elementary matrices are the results of performing the corresponding transformation on the identity matrix $I$. As noted in the discussion of linear transformations later, there is a correspondence between linear transformations and matrices, similar to the relationship here.

Regardless of whether matrix $A$ is a square matrix, performing an elementary row transformation on $A$ is equivalent to left-multiplying $A$ by an elementary matrix. Performing an elementary column transformation on $A$ is equivalent to right-multiplying $A$ by an elementary matrix.

### Scaling Operation

Left-multiplying by a scaling matrix $D_i(k)$ is equivalent to multiplying the $i$-th row by $k$. Right-multiplying by a scaling matrix $D_i(k)$ is equivalent to multiplying the $i$-th column by $k$.

The product of two diagonal matrices is still a diagonal matrix; for diagonal matrix multiplication, one multiplies the corresponding elements on the main diagonal. Since the identity matrix is a special scaling matrix, and scaling matrices require $k \neq 0$, it can be seen that as long as all elements on the main diagonal of a diagonal matrix are non-zero, it can be decomposed into a product of scaling matrices.

For general diagonal matrices, the same conclusion holds regardless of whether the elements are zero. Left-multiplying by a diagonal matrix is equivalent to multiplying the corresponding rows by the respective elements on the main diagonal of the diagonal matrix. Right-multiplying by a diagonal matrix performs the same operation on the corresponding columns.

Since the determinant of a scaling matrix $D_i(k)$ is $k$, performing a scaling operation on the rows or columns of a square matrix multiplies its determinant by $k$. The determinant of a diagonal matrix is the product of the elements on its main diagonal.

Multiplication of scaling matrices is commutative, and multiplication of diagonal matrices is also commutative; when only diagonal matrices are involved in multiplication, the order can be rearranged arbitrarily.

The scaling operation corresponding to the identity matrix keeps matrix $A$ unchanged and is not performed in practical applications.

### Swapping Operation

Left-multiplying by a swapping matrix $P_{ij}$ is equivalent to swapping the $i$-th row and the $j$-th row. Right-multiplying by a swapping matrix $P_{ij}$ is equivalent to swapping the $i$-th column and the $j$-th column.

Similar to the relationship between scaling matrices and diagonal matrices, we introduce the concept of a permutation matrix. A permutation matrix is a square matrix where each row and each column contains exactly one $1$, and all other positions are $0$. The identity matrix $I$ is also a special permutation matrix.

A permutation matrix can be obtained by permuting the rows of the identity matrix $I$, or by permuting the columns of the identity matrix $I$. The identity matrix $I$ itself corresponds to the identity transformation.

Left-multiplying by a permutation matrix is equivalent to permuting the rows of the original matrix, and right-multiplying is equivalent to permuting the columns, with the permutation pattern matching the one applied to the rows or columns of the identity matrix $I$.

Permutation matrices correspond exactly to permutations; the multiplicative group formed by permutation matrices is isomorphic to the permutation group. Since any permutation can be decomposed into a product of swaps (where the identity transformation is considered a product of zero swaps), any permutation matrix can also be decomposed into a product of swapping matrices.

Since the determinant of a swapping matrix is $-1$, performing a swap on the rows or columns of a square matrix multiplies its determinant by $-1$.

Multiplication of swapping matrices is not commutative, and multiplication of permutation matrices is not commutative.

The determinant of a permutation matrix is ${(-1)}^p$, where $p$ is the number of inversions of the permutation corresponding to the permutation matrix, which is the number of swaps in its decomposition.

### Addition Operation

Left-multiplying by an addition matrix $T_{ij}(k)$ is equivalent to adding $k$ times the $j$-th row to the $i$-th row. Right-multiplying by an addition matrix $T_{ij}(k)$ is equivalent to adding $k$ times the $i$-th column to the $j$-th column.

If it is difficult to remember, observe the operation performed on the identity matrix $I$ to obtain $T_{ij}(k)$; they correspond directly. Left-multiplication acts on rows, and right-multiplication acts on columns, following the mnemonic "left-row, right-column."

Since the determinant of an addition matrix is $1$, performing an addition operation on a square matrix does not change its determinant.

Multiplication of addition matrices is not commutative.

The addition operation corresponding to the identity matrix keeps matrix $A$ unchanged and is not performed in practical applications.

#### Upper Triangular Matrices

An addition matrix is either an upper triangular matrix or a lower triangular matrix. Since these two types of matrices are symmetric with respect to the main diagonal, we discuss upper triangular matrices here. In fact, in this example, only elementary row transformations are needed, and column transformations are not required.

If the main diagonal of an upper triangular matrix consists entirely of $1$s, it can be decomposed into a product of a sequence of addition matrices. The order of decomposition is to first perform an addition operation on the first row of the identity matrix $I$, then on the second row, and so on, until every row has been processed.

Because multiplication of addition matrices is not commutative, the order of the operations above cannot be changed.

If the main diagonal of an upper triangular matrix consists of non-zero elements, it can be decomposed into a product of a sequence of addition matrices and scaling matrices. When processing each row of the identity matrix $I$, one can first scale the row so that the main diagonal element becomes the specified non-zero value.

If the main diagonal of an upper triangular matrix contains a $0$, it cannot be decomposed into a product of a sequence of elementary matrices.

Regardless of whether the main diagonal of an upper triangular matrix contains $0$s, the determinant of an upper triangular matrix equals the product of the elements on the main diagonal, consistent with diagonal matrices.

#### Transforming a Square Matrix into a Diagonal Matrix via Addition Operations

Using only addition operations, any square matrix can be transformed into a diagonal matrix; this example requires both elementary row and column transformations.

If there are non-zero elements in the first row and first column of the square matrix, one can use addition operations to make the top-left element non-zero, and then use elementary row and column transformations to make all other elements in the first row and first column zero.

If the first row and first column of the square matrix are already all $0$, one simply proceeds to the second row and second column.

Using this method, one can even specify that the non-zero elements of the diagonal matrix are all in the top-left corner.

If the first row and first column are already all $0$, check if there are any non-zero elements in the remaining rows and columns. As long as there is a non-zero element, one can use addition operations to make an element in the first row and first column non-zero, reducing it to the initial case where the top-left element is non-zero.

Only when there are no non-zero elements in the remaining rows and columns can the top-left element not be made non-zero; at this point, the remaining square matrix is already a zero matrix.

#### Canonical Form Matrix

Using elementary transformations, any matrix, regardless of its shape, can be reduced to a canonical form matrix.

A canonical form matrix has an identity matrix $I$ as a submatrix in the top-left corner, with all other parts being $0$. The reduction method is similar to transforming a square matrix into a diagonal matrix, requiring the use of scaling operations to make the top-left non-zero element $1$.

After a matrix is converted to its canonical form, the number of $1$s is exactly the rank of the matrix.

## Invertible Matrices

Let $A$ be an $n \times n$ matrix. If there exists an $n \times n$ matrix $B$ such that $AB=BA=I$, then $A$ is called an invertible matrix or a non-singular matrix, and $B$ is called the inverse matrix of $A$, denoted as $A^{-1}$.

If matrix $A$ is invertible, its inverse matrix is uniquely determined.

The inverse $A^{-1}$ of an invertible matrix $A$ is also invertible, and the inverse of $A^{-1}$ is $A$.

The product $AB$ of two invertible matrices $A$ and $B$ is also invertible, and its inverse is $B^{-1}A^{-1}$.

The transpose $A^T$ of an invertible matrix $A$ is also invertible, and the inverse of the transpose is the transpose of the inverse.

### Inverses of Elementary Matrices

Elementary matrices are all invertible, and their inverses are elementary matrices of the same type:

$$
{D_i(k)}^{-1}=D_i\left(\frac{1}{k}\right)
$$

$$
P_{ij}^{-1}=P_{ij}
$$

$$
T_{ij}(k)^{-1}=T_{ij}(-k)
$$

Clearly, the identity matrix $I$ is invertible, and its inverse is $I$.

Elementary transformations preserve the invertibility of a matrix; a matrix is either invertible both before and after the transformation, or non-invertible in both cases.

A matrix $A$ is invertible if and only if $A$ can be written as a product of elementary matrices, which means it can be transformed into the identity matrix $I$ via elementary transformations.

Once determinants are introduced, it is known that:

A matrix $A$ is invertible if and only if the rank of $A$ is $n$, which is equivalent to saying the determinant of $A$ is non-zero.

A simple notation is: let $E_{ij}$ be an $n \times n$ matrix with $1$ at row $i$, column $j$ and $0$ elsewhere, then:

-   $D_i(k)=I_n+(k-1)E_{ii}$
-   $P_{ij}=I_n-E_{ii}-E_{jj}+E_{ij}+E_{ji}$
-   $T_{ij}(k)=I_n+kE_{ij}$

This notation can also be applied to their inverse matrices.

## Applications

### Solving Systems of Linear Equations

For a system of linear equations, the coefficients of the unknowns form a coefficient matrix. If the constant terms of the system are appended to the right of the coefficient matrix, it forms an augmented matrix.

By applying elementary row transformations, the augmented matrix corresponding to the system of linear equations can be transformed into a row echelon form, and then into a reduced row echelon form, from which the system can be solved. This method is called the elimination method for solving systems of linear equations; the Gauss–Jordan elimination discussed later is an elimination algorithm performed in a specific order.

### Determinant Calculation

Since the determinant of a product of square matrices equals the product of their determinants, and because the determinants of elementary matrices are easy to calculate, and elementary transformations are equivalent to multiplication by elementary matrices, elementary transformations are also used in determinant calculations.

Since performing elementary transformations in a specific order is more convenient for programming, determinant calculation can also use the Gauss–Jordan elimination algorithm discussed later.
