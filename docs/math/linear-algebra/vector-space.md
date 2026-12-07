author: codewasp942, Tiphereth-A

A linear space is a generalization of $d$-dimensional Euclidean space ($0\leq d\leq 3$), etc. For the relationship between related concepts, refer to [Relationship between Euclidean Space and Linear Space](#relationship-between-euclidean-space-and-linear-space).

Prerequisites: Abelian groups, fields.

In layman's terms, a set forms a group if it is closed under an operation and satisfies associativity, the existence of an identity element, and the existence of inverse elements. If it also satisfies commutativity, it forms an Abelian group.

If a set is closed under the four arithmetic operations, it forms a field. For detailed definitions, see [Basic Concepts of Abstract Algebra](../algebra/basic.md#field).

## Definition

A linear space (vector space) is a fundamental concept and an important object of study in linear algebra. A linear space is an algebraic structure of the module type consisting of a set of vectors $V$, a field $\Bbb{P}$, an addition operation $+$, and scalar multiplication.

Specifically, let $(V,+)$ be an Abelian group and $\Bbb{P}$ be a field.

Define an algebraic operation between numbers in $\Bbb{P}$ and elements in $V$, called **scalar multiplication**: $\cdot:\Bbb{P}\times V\mapsto V$, denoted as $p\cdot v$ or $pv$, where $p \in \Bbb{P}$ and $v \in V$. This scalar multiplication operation is required to be closed, meaning the result is always well-defined and remains within the group $V$.

It must satisfy the following conditions:

1.  **Distributivity of scalar multiplication over vector addition**: For $\mathbf u,\mathbf v\in V,a\in \Bbb{P}$, $a(\mathbf u+\mathbf v)=a\mathbf u+a\mathbf v$
2.  **Distributivity of scalar multiplication over scalar addition**: For $a,b\in \Bbb{P},\mathbf u\in V$, $(a+b)\mathbf u=a\mathbf u+b\mathbf u$
3.  **Associativity of scalar multiplication (consistent with field multiplication)**: For $a,b\in \Bbb{P},\mathbf u\in V$, $a(b\mathbf u)=(ab)\mathbf u$
4.  **Identity element of scalar multiplication**: Let $1\in \Bbb{P}$ be the multiplicative identity of $\Bbb{P}$, then for $u\in V$, $1\mathbf u=\mathbf u$

The algebraic system $(V,+,\cdot,\mathbb{P})$ is then called a **linear space** over $\Bbb{P}$ with respect to $+,\cdot$, where $\Bbb{P}$ is the **base field** of the linear space, elements in $V$ are called **vectors**, and elements in $\Bbb{P}$ are called **scalars**. When the field $\Bbb{P}$ is the field of real numbers, it is called a real linear space. When the field $\Bbb{P}$ is the field of complex numbers, it is called a complex linear space.

Whether it is a column of numbers, an arrow, or anything else, as long as it satisfies the axioms above, it can be considered a vector and studied using the theory of linear algebra.

The zero element in the additive group is called the zero vector, denoted as $\mathbf 0$ or $\mathbf\theta$.

The addition and subtraction of vectors in the original Abelian group, along with the newly defined scalar multiplication in the linear space, are collectively called **linear operations**.

???+ note "Note"
    For convenience in writing:
    
    1.  Elements in $V$ are not bolded.
    2.  The algebraic system $(V,+,\cdot,\mathbb{P})$ satisfying the definition of a linear space is also referred to as a linear space.
    
    Please distinguish between these contexts.

### Intuitive Understanding

Loosely speaking, scalar multiplication corresponds to "scaling," where elements in the base field $\Bbb{P}$ represent the "ratio" of scaling, and vector addition corresponds to "superposition." At the same time, elements in $\Bbb{P}$ represent the range of values for the "coordinates" of the vector.

Conditions 1-4 describe the relationship between "scaling" and "superposition." This can be understood by visualizing arrows in a two-dimensional plane.

### Simple Properties

???+ note "Note"
    The following properties can be found in group theory and related fields.

For a linear space $(V,+,\cdot,\Bbb{P})$:

1.  $\theta$ is unique.
2.  $\forall\alpha\in V$, $-\alpha$ is unique.
3.  $\exists 0\in\mathbb{P}$, $\forall\alpha\in V$, $0\alpha=\theta$.
4.  $\forall k\in\mathbb{P}$, $k\theta=\theta$.
5.  $(-1)\alpha=-\alpha,~\forall\alpha\in V$.
6.  No zero divisors: $\forall\alpha\in V,k\in\mathbb{P}$, $k\alpha=\theta\implies k=0\lor\alpha=\theta$.
7.  Cancellation law for addition: $\forall\alpha,\beta,\gamma\in V$, $\alpha+\beta=\alpha+\gamma\implies\beta=\gamma$.

    > In fact, the cancellation law for addition is a property of Abelian groups.

### Examples

1.  $\Bbb{P}^n$ forms a linear space over $\Bbb{P}$ with respect to addition and multiplication over the number field $\Bbb{P}$. For example, $\Bbb{P}$ can be $\Bbb{R}$, $\Bbb{C}$, or $\Bbb{Z}_p$ ($p$ is a prime).
2.  The set of $n\times m$ matrices $\Bbb{P}^{n\times m}$ over a number field $\Bbb{P}$ forms a linear space over $\Bbb{P}$ with respect to matrix addition and scalar multiplication.
3.  The polynomial ring $\Bbb{P}[x]$ in one variable over a number field $\Bbb{P}$ forms a linear space over $\Bbb{P}$ with respect to polynomial addition and scalar multiplication.
4.  The set of all continuous functions on the interval $[a,b]$ (denoted as $C[a,b]$) forms a linear space over the value field with respect to "function addition" and "scalar multiplication of values with continuous functions."

## Related Concepts

### Linear Dependence and Linear Independence

For a linear space $(V,+,\cdot,\Bbb{P})$:

1.  $a_1,a_2,\dots,a_n\in V$ is called a **vector set** of $V$.
2.  For $k_1,k_2,\dots,k_n\in\Bbb{P}$, $\sum_{i=1}^nk_ia_i$ is called a **linear combination** of the vector set $a_1,a_2,\dots,a_n$.
3.  If a vector $\beta\in V$ can be expressed as a linear combination of the vector set $a_1,a_2,\dots,a_n$, then $\beta$ is said to be **linearly expressible** by the vector set $a_1,a_2,\dots,a_n$.
4.  For $k_1,k_2,\dots,k_n\in\Bbb{P}$, if the vector set $a_1,a_2,\dots,a_n$ satisfies $\sum_{i=1}^nk_ia_i=\theta\iff k_i=0, i=1,2,\dots,n$, then the vector set $a_1,a_2,\dots,a_n$ is called **linearly independent**; otherwise, it is called **linearly dependent**.

By definition, the zero vector is linearly dependent with any vector set.

Linear expressions or linear dependence relations can be written in the form of matrix multiplication:

$$
\beta=k_1a_1+k_2a_2+\cdots+k_ra_r=(a_1,a_2,\cdots,a_r)\begin{pmatrix} k_1 \\ k_2 \\ \vdots \\ k_r \end{pmatrix}
$$

By convention, vectors $a$ are written side-by-side on the left, and scalars $k$ are written vertically on the right to form a "column vector."

Note: The "column vector" formed by scalars here is merely a convenient formal notation; it is not in the space $V$ and is fundamentally different from the vectors on the left. If the vectors on the left happen to be column vectors, placing them side-by-side formally constitutes a "matrix," and the product above is exactly the common form of "matrix left-multiplied by a column vector."

As noted below, this linear expression is also equivalent to the vector $\beta$ lying in the image space of the matrix $(a_1,a_2\cdots,a_r)$.

According to the definition below, the zero vector must lie in the image space. From the perspective of linear transformations, linear dependence is equivalent to multiple vectors being transformed to the zero vector, while linear independence is equivalent to only the zero vector itself being transformed to the zero vector.

#### Properties

For a linear space $(V,+,\cdot,\Bbb{P})$:

1.  If a part of a vector set is linearly dependent, the whole vector set is linearly dependent. If a vector set is linearly independent, any non-empty subset is linearly independent. Briefly: **"Large independent, small independent"; "Small dependent, large dependent."**
2.  A vector set containing $\theta$ is linearly dependent.
3.  A vector set is linearly dependent if and only if at least one vector in the set can be linearly expressed by the others.
4.  If a vector $\beta$ can be linearly expressed by the vector set $a_1,a_2,\dots,a_n$, the expression is unique if and only if the vector set $a_1,a_2,\dots,a_n$ is linearly independent.
5.  If the vector set $a_1,a_2,\dots,a_n$ is linearly independent, then the vector $\beta$ can be linearly expressed by the vector set $a_1,a_2,\dots,a_n$ if and only if the vector set $a_1,a_2,\dots,a_n,\beta$ is linearly dependent.

### Maximal Linearly Independent Set, Rank

Linear dependence can be understood as "redundancy," meaning some vectors in the set can be expressed by others and can be removed. After removing redundant vectors, what remains is a maximal linearly independent set.

For a linear space $(V,+,\cdot,\Bbb{P})$:

1.  For a vector set $b_1,b_2,\dots,b_m$, let $\{a_1,a_2,\dots,a_n\}\subseteq\{b_1,b_2,\dots,b_m\}$. If:

    -   The vector set $a_1,a_2,\dots,a_n$ is linearly independent.
    -   $\forall\beta\in\{b_1,b_2,\dots,b_m\}\setminus\{a_1,a_2,\dots,a_n\}$, the vector set $a_1,a_2,\dots,a_n,\beta$ is linearly dependent.

    Then the vector set $a_1,a_2,\dots,a_n$ is called a **maximal linearly independent set** of the vector set $b_1,b_2,\dots,b_m$. Similarly, one can define a maximal linearly independent set for a linear space $V$.

    By definition, the maximal linearly independent set of the vector set $\theta,\theta,\dots,\theta$ is the empty set; thus, the maximal linearly independent set corresponding to a zero matrix is the empty set.

    The method of removing vectors from a set is not unique, so the maximal linearly independent set is not unique. By convention, vectors are removed in order from left to right.

    Coincidentally, the vectors remaining after removing them in order are exactly the columns containing the element $1$ in the row-reduced echelon form matrix obtained via Gaussian elimination.

    The size of a maximal linearly independent set of the vector set $b_1,b_2,\dots,b_m$ is called the **rank** of the vector set, denoted as $\operatorname{rank}\{b_1,b_2,\dots,b_m\}$. By definition, $\operatorname{rank}\{\theta,\theta,\dots,\theta\}=0$.

    Thus, the definition of the rank of a vector set is completely consistent with the definition of the rank of a matrix.

2.  If the vector set $a_1,a_2,\dots,a_n$ can linearly express all vectors in the vector set $b_1,b_2,\dots,b_m$, we say the vector set $b_1,b_2,\dots,b_m$ can be linearly expressed by the vector set $a_1,a_2,\dots,a_n$.

3.  If the vector set $a_1,a_2,\dots,a_n$ can be linearly expressed by the vector set $b_1,b_2,\dots,b_m$, and the vector set $b_1,b_2,\dots,b_m$ can be linearly expressed by the vector set $a_1,a_2,\dots,a_n$, then the two vector sets are **equivalent**, denoted as $\{a_1,a_2,\dots,a_n\}\cong\{b_1,b_2,\dots,b_m\}$.

    The **equivalence** of vector sets means that the spaces spanned by the vector sets are the same. Vector sets that span the same space are equivalent, while those that span different spaces are not.

    Vector set equivalence is a stronger condition than matrix equivalence; it requires not only the same rank but also that the spaces are identical. Therefore, if two matrices are concatenated **horizontally**, the rank cannot change.

    Matrix equivalence only requires the same rank, meaning one matrix or space can reach the other through an invertible transformation.

#### Properties

For a linear space $(V,+,\cdot,\Bbb{P})$:

1.  Suppose the vector set $a_1,a_2,\dots,a_n$ can be linearly expressed by the vector set $b_1,b_2,\dots,b_m$.
    -   If $n>m$, then the vector set $a_1,a_2,\dots,a_n$ is linearly dependent.
    -   If the vector set $a_1,a_2,\dots,a_n$ is linearly independent, then $n\leq m$.

2.  Equivalent linearly independent vector sets have the same size.

    Any maximal linearly independent set of a vector set has the same size.

3.  A vector set is linearly independent if and only if its rank equals its size.

4.  If the vector set $a_1,a_2,\dots,a_n$ can be linearly expressed by the vector set $b_1,b_2,\dots,b_m$, then $\operatorname{rank}\{a_1,a_2,\dots,a_n\}\leq\operatorname{rank}\{b_1,b_2,\dots,b_m\}$.

5.  Equivalent vector sets have the same rank.

### Linear Span

For a set of vectors $a_1, a_2, \dots, a_n$ in a linear space $(V, +, \cdot, \mathbb{P})$, the set $\{v=\sum_{i=1}^n k_i a_i : k_i \in \mathbb{P},\, i=1,2,\dots,n\}$ also forms a linear space, which is called the linear space **spanned** by the vectors $a_1, a_2, \dots, a_n$ (or the **linear span**), denoted as $\operatorname{span}\{a_1, a_2, \dots, a_n\}$.

The $n$ vectors $a$ here do not necessarily have to be linearly independent.

### Linear Subspace

For a linear space $(V, +, \cdot, \mathbb{P})$, if an algebraic system $(V_1, +, \cdot, \mathbb{P})$ satisfies:

1.  $\varnothing\ne V_1$
2.  $V_1\subseteq V$
3.  $V_1$ forms a linear space over $\mathbb{P}$ with respect to $+$ and $\cdot$

Then $V_1$ is called a linear subspace of $V$, or simply a subspace, denoted as $V_1\leq V$.

Every space $V$ has two **trivial subspaces**: itself ($V$) and the zero subspace. The zero subspace contains only the zero vector and does not contain any linearly independent vectors.

If the $\subseteq$ in condition 2 is replaced by $\subset$, then $V_1$ is called a linear proper subspace of $V$, denoted as $V_1<V$.

It is easy to prove that a non-empty subset $V_1$ of a linear space $V$ is a linear subspace if and only if the linear operations are closed in $V_1$, i.e.:

1.  $\forall u,v\in V_1, u+v\in V_1$
2.  $\forall v\in V_1, \forall k\in \mathbb{P}, kv\in V_1$

### Intersection, Sum, Direct Sum, and Direct Product

For linear spaces $(V_1, +, \cdot, \mathbb{P})$ and $(V_2, +, \cdot, \mathbb{P})$:

1.  It is easy to verify that addition and scalar multiplication are closed in $V_1\cap V_2$, so $V_1\cap V_2$ is called the **intersection** of the linear spaces $V_1$ and $V_2$.

    Similarly, the intersection of multiple linear spaces $\bigcap_{i=1}^m V_i$ can be defined.

2.  If a linear space $V$ satisfies $V=\{u+v|u\in V_1, v\in V_2\}$, then $V$ is called the **sum** of the linear spaces $V_1$ and $V_2$, denoted as $V=V_1+V_2$.

    It can be verified that $V_1+V_2$ is the smallest subspace containing $V_1\cup V_2$.

    Similarly, the sum of multiple linear spaces $\sum_{i=1}^m V_i$ can be defined.

3.  Let $V=V_1+V_2$. If for any element $v$ in the linear space $V$, there exists a unique pair of vectors $v_1, v_2$ such that $v=v_1+v_2$, then $V$ is called the **direct sum** of the linear spaces $V_1$ and $V_2$, denoted as $V_1\oplus V_2$.

    Similarly, the direct sum of multiple linear spaces $\bigoplus_{i=1}^m V_i$ can be defined.

4.  The **direct product** $V_1\times V_2$ of $V_1$ and $V_2$ is defined as the Cartesian product of the two, forming a linear space over $\mathbb{P}$ with the following addition and scalar multiplication:

    1.  $+:(V_1\times V_2)\times(V_1\times V_2)\mapsto V_1\times V_2; ((u_1,v_1),(u_2,v_2))\to (u_1+u_2,v_1+v_2)$
    2.  $\cdot:\mathbb{P}\times(V_1\times V_2)\mapsto V_1\times V_2; (k,(u,v))\to (ku,kv)$

    Similarly, the direct product of multiple linear spaces $\prod_{i=1}^m V_i$ can be defined.

#### Example

For the linear space $V=\mathbb{R}^3$, let the linear spaces be:

-   $V_1:=\{(x,0,0)|x\in\mathbb{R}\}$
-   $V_2:=\{(x,y,0)|x,y\in\mathbb{R}\}$
-   $V_3:=\{(0,y,z)|y,z\in\mathbb{R}\}$
-   $V_4:=\{(x,0,z)|x,z\in\mathbb{R}\}$

Then:

1.  $V_1<V_2<V, V_3<V$
2.  $V_2=V_1+V_2$
3.  $V=V_1\oplus V_3=V_2+V_3$
4.  $V_2+V_3\leq V$

#### Properties

1.  Let $V_1, V_2, V_3$ be linear spaces over $\mathbb{P}$. Like the intersection of sets, the intersection of linear spaces follows these laws:
    1.  Commutative law: $V_1\cap V_2=V_2\cap V_1$
    2.  Associative law: $V_1\cap(V_2\cap V_3)=(V_1\cap V_2)\cap V_3$
2.  Let $V_1, V_2, V_3$ be linear spaces over $\mathbb{P}$. Similar to the union of sets, the sum of linear spaces follows these laws:
    1.  Commutative law: $V_1+V_2=V_2+V_1$
    2.  Associative law: $V_1+(V_2+V_3)=(V_1+V_2)+V_3$
3.  Let $V_1, V_2, V_3$ be linear spaces over $\mathbb{P}$. The intersection and sum of linear spaces have the following relationships:
    1.  $V_1\cap (V_2+V_3)\supseteq (V_1\cap V_2)+(V_1\cap V_3)$
    2.  $V_1+(V_2\cap V_3)\subseteq (V_1+V_2)\cap (V_1+V_3)$
4.  $\operatorname{span}\{a_1,a_2,\dots,a_n\}+\operatorname{span}\{b_1,b_2,\dots,b_m\}=\operatorname{span}\{a_1,a_2,\dots,a_n,b_1,b_2,\dots,b_m\}$
5.  Let $V_1, V_2$ be linear spaces over $\mathbb{P}$. Then the following statements are equivalent:

    1.  $V_1+V_2=V_1\oplus V_2$

    2.  $\exists \beta\in V_1+V_2$ such that the decomposition into a sum of vectors in $V_1$ and $V_2$ is unique (any $\to$ exists)

    3.  The decomposition of $\theta$ into a sum of vectors in $V_1$ and $V_2$ is unique

    4.  $V_1\cap V_2=\{\theta\}$

    ???+ note "Proof"
        $1\implies 2$: Follows directly from the definition.
        
        $2 \implies 3$:
        
        Let $\beta=\beta_1+\beta_2$, where $\beta_1\in V_1, \beta_2\in V_2$. If $\theta=\alpha_1+\alpha_2$ with $\theta\ne\alpha_1\in V_1, \alpha_2\in V_2$, then $\beta=\beta+\theta=(\beta_1+\alpha_1)+(\beta_2+\alpha_2)$.
        
        Since $\beta_1\ne\beta_1+\alpha_1$, this contradicts the condition.
        
        $3 \implies 4$:
        
        Take a non-zero vector $\alpha$ in $V_1\cap V_2$. Then $\theta=\alpha+(-\alpha)=(-\alpha)+\alpha$, which contradicts the condition.
        
        $4 \implies 1$:
        
        If $V_1+V_2$ is not a direct sum, there exists $\beta\in V_1+V_2$ such that $\beta=\beta_1+\beta_2=\gamma_1+\gamma_2$, where $\beta_1,\gamma_1\in V_1, \beta_2,\gamma_2\in V_2$ and $\beta_1\ne\gamma_1$.
        
        Then $\theta\ne\beta_1-\gamma_1=\gamma_2-\beta_2\in V_1\cap V_2$, which contradicts the condition.

### Isomorphism

Let $V$ and $V'$ be linear spaces over a field $\mathbb{P}$. If there exists a bijection $\sigma:V\mapsto V'$ that preserves addition and scalar multiplication, i.e., $\forall u,v\in V, \forall k\in\mathbb{P}$ satisfying:

1.  $\sigma(u+v)=\sigma(u)+\sigma(v)$
2.  $\sigma(ku)=k\sigma(u)$

Then $\sigma$ is called an **isomorphism** from $V$ to $V'$, and $V$ and $V'$ are said to be **isomorphic**, denoted as $V\cong V'$.

???+ note "Note"
    If $\sigma$ is an injection, it is called a **monomorphism**; if $\sigma$ is a surjection, it is called an **epimorphism**.

#### Properties

1.  Two linear spaces over a field $\mathbb{P}$ are isomorphic if and only if they have the same dimension. (For the definition of dimension, see [Linear Basis](./basis.md).)
2.  (Corollary of 1) An $n$-dimensional linear space over a field $\mathbb{P}$ is isomorphic to the linear space $\mathbb{P}^n$.

    ???+ note "Note"
        This property implies that we can essentially treat coordinates and vectors as equivalent.

## Relationship Between Euclidean Space and Linear Space

Taking the three-dimensional Euclidean space we are most familiar with as an example, the correspondence between some of its related concepts and those in linear space is shown in the table below:

| Three-Dimensional Euclidean Space | Linear Space |
| :--- | :--- |
| Vector | Vector |
| Perpendicular | Orthogonal (i.e., inner product is $0$) |
| Three vectors collinear/coplanar | $k$ vectors are linearly dependent |
| Three vectors not coplanar | $k$ vectors are linearly independent |
| Basis vectors | [Linear Basis](./basis.md) |
| Dimension of space | Dimension of space |

## Applications

Starting from this section, we mainly discuss the "column-wise" perspective on systems of linear equations.

A matrix $A$ itself is composed of column vectors. If we view $A$ as a set of column vectors and $x$ as the coefficients of the unknowns, we can consider whether this set of column vectors in $A$ can be combined with the unknowns to form the column vector $b$. In this case, the column vector $x$ is completely unknown.

The equation $Ax=b$ under study can be organized as:

$$
\alpha_1 x_1 +\alpha_2 x_2 +\cdots+\alpha_n x_n=b 
$$

At this point, in matrix multiplication, the matrix $A$ on the left can be viewed as a set of vectors, i.e., a set of column vectors. This set of column vectors acts as a basis that spans a space, and we investigate whether the column vector $b$ lies within this space.

### Viewing Systems of Linear Equations Column-wise

The rank is the number of vectors in a maximal linearly independent set, representing "constraints." The remaining vectors provide degrees of freedom for the solution, meaning we are allowed to assign redundant vectors in other directions.

If we let $n$ be the number of columns in matrix $A$ (the number of column vectors it contains) and $r(A)$ be the rank of matrix $A$, then the degree of freedom $S$ is:

$$
S=n-r(A)
$$

The set of all solutions to the system of equations also forms a vector space, and the degree of freedom $S$ is the rank of the solution vector set for $Ax=0$, which is the dimension of the kernel space described below.

### Equivalent Systems of Equations

The common solutions of two systems of equations are defined as the intersection of the two solution sets.

**Equivalent systems of equations** are systems whose solution sets are identical. Systems with identical solution sets are equivalent, while those with different solution sets are not.

Equivalent systems of equations have a stronger condition than matrix equivalence; they not only require equal ranks but also that the rank remains unchanged when the two matrices are concatenated **vertically**.

This contrasts with the equivalence of vector sets, where vector set equivalence requires the rank to remain unchanged when matrices are concatenated horizontally. Therefore, we have the following relationship:

Matrix equivalence does not necessarily imply corresponding vector set equivalence or equivalent systems of equations; however, if vector sets are equivalent or systems of equations are equivalent, the corresponding matrices must be equivalent (have the same rank).

If the vector sets corresponding to matrices are equivalent, then the corresponding systems of equations after transposing the matrices are equivalent, and vice versa.

### Kernel Space and Image Space of a Matrix

The kernel space and image space discussed here are presented from the perspective of linear spaces.

For a matrix $A$, let $W$ be the set of all solutions $x$ to the equation $Ax=0$. Then $W$ is a linear space, and the scalar field of $W$ is the same as the field containing the elements of $A$.

We call this $W$ the **kernel space** of matrix $A$, denoted as $N(A)$.

The kernel space $N(A)$ of matrix $A$ is the **solution space** of the equation $Ax=0$. According to the definition of a basis provided later, the **fundamental solution set** of this equation is the basis of the kernel space.

If matrix $A$ is an invertible matrix, then the kernel space $N(A)$ of $A$ contains only the zero vector.

For a matrix $A$, let its $n$ columns be vectors $\alpha$. We call the space spanned by the $n$ column vectors $\alpha$ the **image space** of $A$, or the **column space**, denoted as:

$$
R(A)=\operatorname{span}\{\alpha_1,\alpha_2,\cdots,\alpha_n\}
$$

According to the definition of dimension provided later, the dimension of the image space is equal to the rank of matrix $A$.

By definition, for every element $y$ in the image space $R(A)$, there exists a corresponding representation:

$$
y=k_1\alpha_1+k_2\alpha_2+\cdots+k_n\alpha_n=(\alpha_1,\alpha_2,\cdots,\alpha_n)\begin{pmatrix}k_1\\k_2\\\vdots\\k_n\end{pmatrix}=A\begin{pmatrix}k_1\\k_2\\\vdots\\k_n\end{pmatrix}
$$

Therefore, the image space $R(A)$ is the **range** of $Ax$ for any vector $x$.

Similarly, we can define the **row space** of $A$, which is the range of the transpose of $A$, denoted as $R(A^T)$.

Since the row rank of a matrix is equal to its column rank, the dimension of the row space is also the rank of the matrix. Therefore, transposition changes the image space but does not change the dimension of the image space.

Here, we can establish a correspondence with the previous concepts:

Vector set equivalence is equivalent to the corresponding matrices having the same image space $R(A)$.

Equivalent systems of equations are equivalent to the corresponding matrices having the same row space $R(A^T)$.

## References and Notes

1.  Qiu Weisheng, *Advanced Algebra (Volume II)*. Tsinghua University Press.
2.  [Vector space](https://en.wikipedia.org/w/index.php?title=Vector_space&oldid=1108546097).*Wikipedia, The Free Encyclopedia*.
