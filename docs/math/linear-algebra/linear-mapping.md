Studying linear mappings is equivalent to studying mappings between linear spaces.

Linear mappings can be represented in the form of matrices; therefore, many concepts in linear mappings have corresponding relationships within matrix theory.

## Linear Mappings and Linear Transformations

Let $V$ and $W$ be two linear spaces over a field $F$, and let $T$ be a mapping from $V$ to $W$.

If for any vectors $x$ and $y$ in $V$, and any scalars $k$ and $l$ in the field $F$, we have:

$$
T(kx+ly)=kTx+lTy
$$

Then $T$ is called a linear mapping from $V$ to $W$. If $W=V$, then $T$ is called a linear transformation on $V$.

For example, the identity transformation $T_e$ keeps the space unchanged, and the zero transformation $T_0$ maps the space to the zero space.

We denote $L(V, W)$ as the set of all linear mappings from $V$ to $W$. The set of all linear transformations $L(V, V)$ is also denoted as $L(V)$.

### Properties

-   A linear mapping maps the zero vector to the zero vector.
-   A linear mapping preserves the form of linear operations; that is, the linear mapping of a linear combination is equal to the linear combination of the linear mappings.
-   A linear mapping preserves linear dependence; if vectors are linearly dependent before the mapping, they remain linearly dependent after the mapping.

However, a linear mapping does not necessarily preserve linear independence. Vectors that are linearly independent before the mapping are not necessarily linearly independent after the mapping.

## Matrix Representation of Linear Mappings

Let the dimension of $V$ be $n$, with a basis $\alpha_1, \cdots, \alpha_n$. Let the dimension of $W$ be $m$, with a basis $\beta_1, \cdots, \beta_m$. Let $T$ be a linear mapping from $V$ to $W$.

Represent each vector resulting from the mapping of $\alpha$ by $T$ using the basis $\beta$:

$$
T\alpha_j=a_{1j}\beta_1+\cdots+a_{mj}\beta_m
$$

Using matrix notation:

$$
T(\alpha_1,\cdots,\alpha_n)=(T\alpha_1,\cdots,T\alpha_n)=(\beta_1,\cdots,\beta_m)A
$$

The matrix $A$ is called the matrix representation of the linear mapping $T$ under these two bases.

## Kernel and Image Spaces of Linear Mappings

The kernel and image spaces here are described from the perspective of linear mappings. With the help of matrix representation, it can be seen that the kernel and image spaces of a linear mapping are consistent with those of a matrix.

Let $T$ be a linear mapping from space $V$ to space $W$. Let:

$$
N(T)=\{x\in V|Tx=0\}
$$

$$
R(T)=Im(T)=\{y\in W|y=Tx,x\in V\}
$$

It is easy to verify that $N(T)$ is a subspace of $V$ and $R(T)$ is a subspace of $W$. $N(T)$ and $R(T)$ are called the kernel space and image space of $T$, respectively. The dimension of $N(T)$ is called the **nullity** of $T$, and the dimension of $R(T)$ is called the **rank** of $T$.

Theorem: Let $T$ be a linear mapping from space $V$ to space $W$, where $V$ is finite-dimensional. Then $N(T)$ and $R(T)$ are both finite-dimensional, and:

$$
\operatorname{dim} N(T)+\operatorname{dim} R(T)=\operatorname{dim} V
$$

That is, the nullity plus the rank of $T$ equals the dimension of its domain $V$.

## Matrix Representation of Linear Transformations

Let the dimension of $V$ be $n$, with a basis $\alpha_1, \cdots, \alpha_n$. Let $T$ be a linear transformation on $V$. Then:

$$
T\alpha_j=a_{1j}\alpha_1+\cdots+a_{nj}\alpha_n
$$

Using matrix notation:

$$
T(\alpha_1,\cdots,\alpha_n)=(T\alpha_1,\cdots,T\alpha_n)=(\alpha_1,\cdots,\alpha_n)A
$$

The matrix $A$ is called the matrix representation of the linear transformation $T$ under this basis.

Due to the space structure and the linearity of $T$, $T$ is completely determined by $T\alpha_1, \cdots, T\alpha_n$. Thus, $T$ uniquely determines a matrix $A$.

Theorem: Let the dimension of $V$ be $n$, and $\alpha_1, \cdots, \alpha_n$ be a basis of $V$. For any $n \times n$ square matrix $A$, there exists one and only one linear transformation $T$ from $V$ to $V$ such that the matrix of $T$ is exactly $A$.

Corollary: There is a one-to-one correspondence between $L(V, V)$ and the set of all $n \times n$ square matrices.

For example: The zero transformation corresponds to the zero matrix, and the identity transformation corresponds to the identity matrix.

## The Space of Linear Transformations

Theorem: $L(V)$ can also form a linear space. Introducing operations in $L(V)$: for any $T_1$ and $T_2$ in $L(V)$, any $x$ in $V$, and any $k$ in the field $F$:

$$
(T_1+T_2)x=T_1x+T_2x
$$

$$
(kT_1)x=k(T_1x)
$$

It is easy to verify that $L(V)$ is a linear space over $F$, i.e., the space of linear transformations.

For linear transformations $T_1$ and $T_2$ in $L(V)$, define the product $T_1T_2$ as:

$$
(T_1T_2)x=T_1(T_2x)
$$

It can be verified that $(T_1T_2)$ is also a linear transformation in $L(V)$, and the product of linear transformations satisfies the associative law but not the commutative law, similar to matrix multiplication.

For a linear transformation $T_1$ in $L(V)$, if there exists a linear transformation $T_2$ in $L(V)$ such that for any vector $x$ in $V$:

$$
(T_1T_2)x=T_1(T_2x)=x
$$

Then $T_2$ is called the inverse transformation of $T_1$, denoted as:

$$
T_2=T_1^{-1}
$$

And we have:

$$
T_1T_2=T_2T_1=T_e
$$

Theorem: Let the dimension of $V$ be $n$, and $\alpha_1, \cdots, \alpha_n$ be a basis of $V$. If the matrix of $T_1$ under this basis is $A$ and the matrix of $T_2$ is $B$, then:

-   The matrix of the linear transformation $T_1+T_2$ is $A+B$.
-   The matrix of the scalar multiplication $kT_1$ is $kA$.
-   The matrix of the product $T_1T_2$ is $AB$.
-   If the inverse transformation of $T_1$ exists, its matrix is $A^{-1}$.

## Coordinates

Let $n$ vectors $x$ be a basis of an $n$-dimensional space $V$. For any vector $y$ in $V$, let $y$ be:

$$
y=a_1x_1+a_2x_2+\cdots+a_nx_n=(x_1,x_2,\cdots,x_n)\begin{pmatrix}a_1\\a_2\\\vdots\\a_n\end{pmatrix}
$$

The column vector:

$$
\begin{pmatrix}a_1\\a_2\\\vdots\\a_n\end{pmatrix}
$$

is called the **coordinate** of vector $y$ under the basis $x_1, x_2, \cdots, x_n$.

It can be seen that coordinates are column vectors composed of scalars from the field and should be distinguished from vectors in an Abelian group.

## Coordinate Transformation Formula

Let the dimension of $V$ be $n$, and let $T$ be a transformation in $L(V)$. Let the matrix of $T$ under the basis $\alpha_1, \cdots, \alpha_n$ be $A$. Let:

$$
\xi=(\alpha_1,\cdots,\alpha_n)\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}
$$

And:

$$
T\xi=(\alpha_1,\cdots,\alpha_n)\begin{pmatrix}y_1\\y_2\\\vdots\\y_n\end{pmatrix}
$$

Then:

$$
T\xi=(\alpha_1,\cdots,\alpha_n)\begin{pmatrix}y_1\\y_2\\\vdots\\y_n\end{pmatrix}=(\alpha_1,\cdots,\alpha_n)A\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}
$$

Column vectors in space $V$ are essentially in the form of "basis multiplied by coordinates." A column vector $x$ in space $V$ uses the identity matrix $I$ as its basis, i.e., $x=Ix$.

When the basis remains the same, a simple linear transformation $T$ is equivalent to left-multiplying the coordinates by a standard matrix.

Consider the linear transformation $T$ as an observation filter for space $V$. The object of the linear transformation $T$ is space $V$, which distorts space $V$. After adding the filter, the position of the point itself does not change.

This theorem also shows that for a linear transformation $T$ of column vector bases, it is equivalent to right-multiplying the basis by a transition matrix.

Thus, between different bases, the coordinate relationship is left-multiplication by the inverse of the transition matrix.

## Transition Matrix

Let $n$ vectors $x$ and $n$ vectors $y$ be two bases of space $V$. For $1 \leq i \leq n$, let the coordinates of each vector $y_i$ under the basis $x_1, x_2, \cdots, x_n$ be:

$$
y_i=(x_1,x_2,\cdots,x_n)\begin{pmatrix}a_{1i}\\a_{2i}\\\vdots\\a_{ni}\end{pmatrix}
$$

Then, arranging the $n$ vectors $y$ into a matrix on the left side of the equation and the $n$ coordinates into a matrix $A$ on the right:

$$
(y_1,y_2,\cdots,y_n)=(x_1,x_2,\cdots,x_n)A
$$

The matrix $A$ is called the **transition matrix** from basis $x_1, x_2, \cdots, x_n$ to basis $y_1, y_2, \cdots, y_n$, also known as the transformation matrix.

Obviously, the transition matrix is invertible. For the equation above, the transition matrix from basis $y_1, y_2, \cdots, y_n$ to basis $x_1, x_2, \cdots, x_n$ is $A^{-1}$.

It can be seen that the transition matrix is a matrix composed of scalars from the field, not a matrix composed of vectors from an Abelian group, and should be distinguished accordingly.

Let $n$ vectors $x$ and $n$ vectors $y$ be two bases of space $V$. For the same vector $z$ in space $V$:

$$
z=(x_1,x_2,\cdots,x_n)\begin{pmatrix}\xi_1\\\xi_2\\\vdots\\\xi_n\end{pmatrix}=(y_1,y_2\cdots,y_n)\begin{pmatrix}\eta_1\\\eta_2\\\vdots\\\eta_n\end{pmatrix}
$$

Substituting the previous:

$$
(y_1,y_2\cdots,y_n)=(x_1,x_2\cdots,x_n)A
$$

By uniqueness, we obtain:

$$
\begin{pmatrix}\xi_1\\\xi_2\\\vdots\\\xi_n\end{pmatrix}=A\begin{pmatrix}\eta_1\\\eta_2\\\vdots\\\eta_n\end{pmatrix}
$$

Or:

$$
\begin{pmatrix}\eta_1\\\eta_2\\\vdots\\\eta_n\end{pmatrix}=A^{-1}\begin{pmatrix}\xi_1\\\xi_2\\\vdots\\\xi_n\end{pmatrix}
$$

This is a transformation purely between coordinates; the coordinate transformation formulas all exist within the scalar field. Since we made a distinction earlier, vectors in linear spaces and Abelian groups are "abstract vectors," while coordinates and elements of transition matrices are in the scalar field and are considered "concrete vectors." These two types of vectors should be viewed as "different things."

A matrix can transform the entire space, i.e., all coordinates; the column vector $x$ as a coordinate spans the entire space.

The identity matrix $I$ is composed of unit vectors. A matrix $A$ will transform the identity matrix $I$ into each column vector of matrix $A$, i.e., transforming unit vectors into each column vector of matrix $A$. Therefore, left-multiplying by matrix $A$ can also be viewed as performing such a transformation on the space.

Left-multiplying a vector by a matrix can also be viewed as left-multiplying a set of vectors by coordinates. From the perspective of coordinates:

$$
Iy=Xa
$$

For the same column vector $y$, in the "normal" space represented by the identity matrix $I$, the coordinate is $y$. In the new space after the transformation, the coordinate will be denoted as $a$. In this way, matrix $X$ is not only a basis in the normal space but also the transition matrix from the vector set $I$ to the vector set $X$.

A linear transformation $T$ maps one basis to another, so the coordinates are also mapped to other coordinates.

If the transition matrix of the linear transformation $T$ that maps basis $\alpha$ to $\beta$ is $A$, then the corresponding basis matrix satisfies $\beta=\alpha A$.

Thus, the relationship of coordinates is exactly the opposite. Suppose the coordinates after the linear transformation $T$ are $b$, i.e., after adding the filter, the observed coordinate is $b$, so the representation of the point in $V$ is $\beta b$. The way to restore it is to use the transition matrix, writing the representation of the point in $V$ as $\alpha Ab$. Thus, the view that coordinate transformation is left-multiplication by the inverse of the transition matrix becomes clear.

## Linear Transformations and Matrix Similarity

The relationship of a linear transformation $T$ in space $V$ to a basis $\alpha$ of space $V$:

The linear transformation $T$ acts on the basis $\alpha$, mapping the basis $\alpha$ to $T(\alpha)$, which is equivalent to right-multiplying the basis $\alpha$ by $A$, i.e., $T(\alpha)=\alpha A$.

The problem considered by matrix similarity is: the same linear transformation $T$ is described as matrix $B$ in space $V$ with basis $\beta$, and as matrix $A$ in space $V$ with basis $\alpha$.

If the transition matrix is $C$, i.e., $\beta=\alpha C$, what is the relationship between the two descriptions $B$ and $A$?

Since it is the same transformation $T$, we can find a fact: the relationship of the transition matrix before and after the transformation always holds, i.e.:

$$
T(\beta)=T(\alpha)C=\alpha AC
$$

The linear transformation $T$ remains right-multiplication from the perspective of basis $\beta$, transforming basis $\beta$ to basis $\alpha$ and then right-multiplying by $C$, maintaining the relationship of the transition matrix $C$ before and after the transformation:

$$
T(\beta)=\beta B=\alpha CB
$$

Thus the problem is solved:

$$
B=C^{-1}AC
$$

Theorem: Let $T$ be a transformation in $L(V)$. Then the matrices of $T$ under different bases are **similar**.

For square matrices $A$ and $B$, if there exists an invertible matrix $C$ such that $B=C^{-1}AC$, then $A$ and $B$ are similar.

Matrix similarity preserves rank; therefore, matrix similarity implies matrix equivalence. However, two equivalent matrices are not necessarily similar.

Since matrix similarity is closely related to shape, there is no relationship between matrix similarity and the equivalence of vector sets or the common solutions of systems of equations.

Returning to the point, the interpretation of matrix similarity is the 4 equations: $\beta=\alpha C$, $T(\alpha)=\alpha A$, $T(\beta)=\beta B$, and $T(\beta)=T(\alpha)C$.

## References

-   [Essence of Linear Algebra - Series Collection P13 09 - Change of Basis](https://www.bilibili.com/video/BV1Ls411b7r2)
