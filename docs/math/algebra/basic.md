author: jifbt, billchenchina, Enter-tainer, Great-designer, iamtwz, ImpleLee, isdanni, Menci, ouuan, Tiphereth-A, warzone-oier, Xeonacid, c-forrest

This chapter provides a brief introduction to abstract algebra. While the core content of competitive programming does not directly examine abstract algebra, its basic concepts frequently appear in algorithm descriptions or editorials. Mastering these concepts helps in understanding certain algorithms more quickly. Therefore, this content is not mandatory for every contestant but is provided for those who are interested or may benefit from it. Furthermore, this chapter avoids an overly comprehensive or deep introduction to abstract algebra[^oi-wiki-not-wikipedia], focusing instead on fundamental concepts and parts most closely related to other areas of OI. Readers who wish to study abstract algebra systematically should refer to professional textbooks.

To help readers understand the potential benefits of reading this section, here are some examples of how abstract algebra knowledge might be involved in competitive programming:

- Many theorems in number theory and polynomials are special cases of conclusions in abstract algebra;
- In data structures, structures like [Segment Trees](../../ds/seg.md) can maintain information for a monoid, and many recurrence relations in DP problems can be abstracted into such monoid structures;
- In combinatorics, the rigorous formulation and proof of [Pólya Enumeration Theorem](../combinatorics/polya.md) require concepts from group theory.

Based on this, this chapter will focus on essential knowledge that cannot be skipped and parts directly related to these applications. To begin, this article introduces the basic concepts of groups, rings, and fields.

## Groups

The definition of a group is as follows.

???+ abstract "Group"
    Let $G$ be a non-empty set with a binary operation $\cdot:G\times G\rightarrow G$. If they satisfy the following properties, $(G,\cdot)$ is called a **group**:
    
    1. Associative property: For all $a,b,c\in G$, $a\cdot(b\cdot c)=(a\cdot b)\cdot c$ holds;
    2. Identity element: There exists $e\in G$ such that for any $a\in G$, $a\cdot e = e\cdot a = a$ holds. Here, $e$ is called the **identity element** of $G$;
    3. Inverse element: For all $a\in G$, there exists a corresponding $b\in G$ such that $a\cdot b=b\cdot a=e$. Here, $b$ is called the **inverse element** of $a$.

??? info "Regarding the closure condition in the definition"
    The binary operation here implicitly includes the so-called closure condition, i.e., for any $a,b\in G$, $a\cdot b\in G$. Some texts list this separately.

???+ note "Basic properties of groups"
    For a group $(G,\cdot)$, the following properties always hold:
    
    1. For any finite sequence $\{g_i\}_{i=1}^k\subseteq G$, the result of the product $g_1\cdot g_2\cdot\cdots\cdot g_k$ is independent of the placement of parentheses;
    2. The identity element $e$ is always unique;
    3. For any element $a\in G$, its inverse $a^{-1}$ is also unique;
    4. Cancellation law: For $a,b,c\in G$, if $a\cdot c=b\cdot c$ or $c\cdot a=c\cdot b$, then $a=b$.

Groups are quite common. Colloquially, all transformations that do not lose structure automatically form a group. Here are some common types of groups.

???+ example "Examples of groups"
    - **Symmetric group**: All [permutations](../permutation.md) on a set $M$, i.e., bijections from $M$ to itself, form a group $S_M$ under function composition. The identity element is the identity transformation, and the inverse is the inverse mapping (bijections necessarily have inverse mappings). If the set $M$ is finite with size $n$, it is often denoted as $S_n$, called the symmetric group of degree $n$.
    - Symmetry group: For a geometric figure, the set of all transformations that map the figure onto itself forms a group under function composition. This describes the spatial symmetry of the geometric figure. For specific examples, refer to [Common Spatial Symmetry Groups](../combinatorics/polya.md#common-spatial-symmetry-groups).
    - Additive group of integers: The set of integers $\mathbf Z$ under the addition $+$ operation forms a group $(\mathbf Z,+)$. The identity element is $0$, and the inverse is the additive inverse.
    - Multiplicative group of integers modulo $n$: For a modulus $n$, all [congruence classes](../number-theory/basic.md#congruence-classes-and-residue-systems) coprime to $n$ form a group $((\mathbf Z/n\mathbf Z)^\times,\times)$ under multiplication. The identity element is $\bar 1$, and the inverse is the [modular multiplicative inverse](../number-theory/inverse.md) (the corresponding congruence class), whose existence is guaranteed by [Bézout's Identity](../number-theory/bezouts.md). For structural analysis, refer to [Multiplicative Group of Integers Modulo $n$](./ring-theory.md#applications-multiplicative-group-of-integers-modulo-n).
    - General linear group: All invertible $n \times n$ matrices over a field $F$ form a group $GL_n(F)$ under matrix multiplication. The identity element is the identity matrix, and the inverse is the inverse matrix.

To better understand the definition of a group, it is helpful to compare it with examples that are not groups.

???+ example "Examples that are not groups"
    - All mappings from $M$ to itself (not necessarily bijections) do not form a group, because mappings that are not bijections do not have inverse elements.
    - Integers under multiplication do not form a group because $2$ does not have a multiplicative inverse within the integers.
    - Positive integers under addition do not form a group because they lack an additive identity.
    - All non-zero congruence classes modulo $n$ under multiplication often do not form a group. For example, in $(\mathbf Z/6\mathbf Z)\setminus\{\overline 0\}$, $\overline 2\times\overline 3=\overline 0$, which is not in the set, meaning multiplication is not a well-defined binary operation on this set (or, it does not satisfy closure).

Sometimes, it is necessary to discuss the properties of these less perfect structures. Therefore, we can define the following concepts, which are more general than groups.

???+ abstract "Semigroup"
    For a non-empty set $G$ and a binary operation $\cdot$ on it, if the operation satisfies the associative property, $(G,\cdot)$ is called a **semigroup**.

???+ abstract "Monoid"
    For a semigroup $(G,\cdot)$, if it also has an identity element, $(G,\cdot)$ is called a **monoid**.

???+ example "Examples of monoids and semigroups"
    In the examples above, $(\mathbf N_+,+)$ is a semigroup, while $(\mathbf Z,\times)$ is a monoid.

Finally, many familiar operations on groups satisfy the commutative property in addition to the associative property. These groups have relatively simple structures and are called Abelian groups, also known as commutative groups.

???+ abstract "Abelian group"
    For a group $(G,\cdot)$, if the operation $\cdot$ also satisfies the commutative property, i.e., for all $a,b\in G$, $a\cdot b=b\cdot a$ holds, then $(G,\cdot)$ is called an **Abelian group** or **commutative group**.

???+ example "Examples of Abelian and non-Abelian groups"
    - The additive group of integers $(\mathbf Z,+)$ is an Abelian group.
    - When $n\ge3$, the symmetric group $S_n$ is not an Abelian group.

These are the basic definitions related to group theory. For more on group theory, refer to [Group Theory](./group-theory.md) or related books.

## Rings

The definition of a ring is as follows.

???+ abstract "Ring"
    For a non-empty set $R$ and two binary operations $+:R\times R\rightarrow R$ and $\cdot:R\times R\rightarrow R$, if they satisfy the following properties, $(R,+,\cdot)$ is called a **ring**:
    
    1. $(R,+)$ forms an Abelian group, with the identity element denoted as $0$, and the inverse of $a\in R$ under $+$ denoted as $-a$.
    2. $(R,\cdot)$ forms a semigroup, i.e., $\cdot$ satisfies the associative property.
    3. Distributive property: For all $a,b,c\in R$, $a\cdot(b+c)=a\cdot b+a\cdot c$ and $(a+b)\cdot c=a\cdot c+b\cdot c$ hold.

For convenience, these two binary operations $+$ and $\cdot$ are often called addition and multiplication of the ring. Correspondingly, the additive identity is called the **zero element**, and the multiplicative identity (if it exists) is called the **identity element**. One should avoid confusion with addition and multiplication in specific number sets, or the natural numbers zero and one.

??? info "Regarding whether a multiplicative identity is required in the definition"
    In some definitions, a ring must have a multiplicative identity; conversely, those without one are called **rngs** or **pseudo-rings**. One must judge based on context. Wikipedia uses this definition[^ring-wiki].

The additive structure of a ring is quite simple, but the multiplicative structure is very primitive. Therefore, if we impose more requirements on multiplication by analogy with groups, we get the following definitions.

???+ abstract "Ring with identity"
    For a ring $(R,+,\cdot)$, if it contains an identity, i.e., there exists a multiplicative identity denoted as $1$, then $(R,+,\cdot)$ is called a **ring with identity**.

???+ abstract "Division ring"
    For a non-zero ring with identity $(R,+,\cdot)$, if for all non-zero elements $a\in R$, there exists a multiplicative inverse (denoted as $a^{-1}$), then $(R,+,\cdot)$ is called a **division ring**.

???+ abstract "Commutative ring"
    For a ring $(R,+,\cdot)$, if its multiplication satisfies the commutative property, then $(R,+,\cdot)$ is called a **commutative ring**.

An interesting point in the definition of a division ring is that it treats $0$ as a special element in the multiplicative structure. This is because $0 = 0\cdot a = a\cdot 0$[^zero-multiplication]. That is, the additive identity of a ring multiplied by any element results in itself. Thus, it naturally cannot have a multiplicative inverse unless it is the multiplicative identity itself. Such a ring is only the zero ring (see the example below).

The implication here is that to understand the multiplicative structure of a general ring, one should remove the influence of the additive identity and examine $R\setminus\{0\}$. Based on this idea, we have the following definitions.

???+ abstract "Zero divisor"
    For a ring $(R,+,\cdot)$, if there exists $b\in R$ such that $b\ne 0$ and $a\cdot b=0$ or $b\cdot a=0$, then the non-zero element $a$ is called a **zero divisor**.

???+ abstract "Invertible element (Unit)"
    For a ring $(R,+,\cdot)$, if an element $a$ has a multiplicative inverse, i.e., there exists $b\in R$ such that $a\cdot b=b\cdot a=1$, then the element $a\in R$ is called an **invertible element** or a **unit**.

???+ warning "Unit vs. Identity"
    Please do not confuse these two concepts. To avoid confusion, the abstract algebra section will use the term "invertible element" instead of "unit".

Zero divisors cannot be invertible elements, and invertible elements cannot be zero divisors. However, a non-zero element can be neither a zero divisor nor an invertible element.

If a ring has no zero divisors, it means the set of all non-zero elements is closed under multiplication, i.e., $(R\setminus\{0\},\cdot)$ forms a semigroup. Furthermore, if we require it to be a commutative monoid, we get the definition of an integral domain.

???+ abstract "Integral domain"
    For a non-zero ring $(R,+,\cdot)$, if it is a commutative ring, has a multiplicative identity, and has no zero divisors, it is called an **integral domain**.

Although elements in an integral domain do not necessarily have inverses, the property of having no zero divisors is sufficient to establish the cancellation law in an integral domain.

???+ note "Cancellation law for integral domains"
    Let $R$ be an integral domain with elements $a,b,c\in R$ and $a\neq 0$. If $ab=ac$, then $b=c$ must hold.

For a general ring with identity, if we only consider the set of all its invertible elements, we can also obtain a group structure. This is called the multiplicative group or unit group of the ring.

???+ abstract "Multiplicative group (Unit group)"
    For a ring with identity $(R,+,\cdot)$, let $R^\times$ be the set of all invertible elements in $R$. Then $(R^\times,\cdot)$ forms a group, called the **multiplicative group** or **unit group** of the ring $R$.

Some of the simplest examples of rings are as follows.

???+ example "Examples of rings"
    - Zero ring: The set $\{0\}$ under standard addition $+$ and multiplication $\times$ forms a ring, called the zero ring. It is the unique ring with only one element, and the only ring where the additive identity and multiplicative identity are equal.
    - Ring of integers: The set of integers $\mathbf Z$ with standard addition $+$ and multiplication $\times$ forms a ring $(\mathbf Z,+,\times)$. In fact, this is an integral domain, but it is not a division ring.
    - Polynomial ring: For a ring $R$, one can define a [polynomial ring](./ring-theory.md#polynomial-rings) $R[x]$ over it. If $R$ is an integral domain, the polynomial ring is necessarily an integral domain.
    - Quaternion: By analogy with complex numbers, consider the set $\mathbf H=\{a+b\mathrm{i}+c\mathrm{j}+d\mathrm{k}:a,b,c,d\in\mathbf R\}$ and define addition and multiplication on it. Here, the multiplication of $\mathrm{i},\mathrm{j},\mathrm{k}$ satisfies:
    
    $$
    \mathrm{i}^2=\mathrm{j}^2=\mathrm{k}^2=-1,\ \mathrm{i}\mathrm{j}=-\mathrm{j}\mathrm{i}=\mathrm{k},\ \mathrm{j}\mathrm{k}=-\mathrm{k}\mathrm{j}=\mathrm{i},\ \mathrm{k}\mathrm{i}=-\mathrm{i}\mathrm{k}=\mathrm{j}.
    $$
    
    It can be verified that $\mathbf H$ forms a ring, and it is a non-commutative division ring.
    - The subset $2\mathbf Z$ of integers forms a ring under standard addition and multiplication. It is a commutative ring with no zero divisors, but it does not contain an identity.
    - The congruence classes of integers modulo $n$, $\mathbf Z/n\mathbf Z$, form a ring under addition and multiplication of congruence classes. It is a commutative ring with identity (i.e., $\bar 1$). Such a ring contains zero divisors if and only if $n$ is composite. Thus, when $n$ is prime, the ring $(\mathbf Z/n\mathbf Z, +,\times)$ is an integral domain; moreover, it is also a division ring, so it actually forms a field. Its multiplicative group $((\mathbf Z/n\mathbf Z)^\times,\times)$ is the multiplicative group of integers modulo $n$.
    - Matrix ring: All $n \times n$ matrices over a ring $R$ form a ring $M_n(R)$ under matrix addition and multiplication. Generally, this ring has zero divisors and is not commutative.
    - For the power set $\mathcal P(A)$ of a set $A$, if we define the symmetric difference $\triangle$ and intersection $\cap$ as addition and multiplication respectively, $(\mathcal P(A),\triangle,\cap)$ forms a ring. Generally, this ring has an identity, has zero divisors, and is a commutative ring.

The discussion of ring structures goes far beyond this. To learn more, refer to [Ring Theory](./ring-theory.md) or related books.

[^oi-wiki-not-wikipedia]: This article is not intended to be a substitute for a comprehensive encyclopedia like Wikipedia.
[^ring-wiki]: Wikipedia defines a ring as having a multiplicative identity.
[^zero-multiplication]: This follows from the distributive property: $a\cdot 0 = a\cdot(0+0) = a\cdot 0 + a\cdot 0$, implying $a\cdot 0 = 0$.

## Field

A field is an algebraic structure with stronger properties than a ring. Specifically, a field is a commutative division ring. Naturally, we can write out its complete definition.

???+ abstract "Field"
    For a non-empty set $F$ and two binary operations $+:F\times F\rightarrow F$ and $\cdot:F\times F\rightarrow F$ defined on it, $(F,+,\cdot)$ is called a **field** if it satisfies the following properties:
    
    1. $(F,+)$ forms an Abelian group, with the identity element denoted as $0$, and the inverse of an element $a\in F$ under $+$ denoted as $-a$.
    2. $(F\setminus\{0\},\cdot)$ forms an Abelian group, with the identity element denoted as $1$, and the inverse of an element $a\in F\setminus\{0\}$ under $\cdot$ denoted as $a^{-1}$.
    3. Distributive law: For all $a,b,c\in F$, $a\cdot(b+c)=a\cdot b+a\cdot c$ holds.

In other words, a field is an algebraic structure that is closed under the four arithmetic operations: addition, subtraction, multiplication, and division.

Common examples of fields are as follows.

???+ example "Examples of Fields"
    - Number fields: The set of rational numbers $\mathbf Q$, the set of real numbers $\mathbf R$, and the set of complex numbers $\mathbf C$ all form fields under standard addition and multiplication.
    - Finite field: The set of integer congruence classes modulo a prime $p$, denoted $\mathbf Z/p\mathbf Z$, forms a field under the addition and multiplication of congruence classes. Of course, there are other finite fields; their structures are uniquely determined by their size, which must be a power of a prime.
    - **Fraction field**: Let $(R,+,\cdot)$ be an integral domain. We can consider the set $Q$ of elements of the form $ab^{-1}$. Strictly speaking, we define an equivalence relation on the set $R\times(R\setminus\{0\})$: $(a_1,b_1)\sim(a_2,b_2)$ if and only if $a_1b_2=a_2b_1$. Then, the set $Q$ is the set of equivalence classes under this relation, $R\times(R\setminus\{0\})/\sim$, where the equivalence class containing $(a,b)$ is denoted as $ab^{-1}$. If we define the operations on it as
    
    $$
    \begin{aligned}
    a_1b_1^{-1}+a_2b_2^{-1} &= (a_1\cdot b_2+a_2\cdot b_1)(b_1\cdot b_2)^{-1},\\
    (a_1b_1^{-1})\cdot(a_2b_2^{-1}) &= (a_1\cdot a_2)(b_1\cdot b_2)^{-1}
    \end{aligned}
    $$
    
    then $(Q,+,\cdot)$ forms a field, called the fraction field of $R$. For example, the rational number field $(\mathbf Q,+,\times)$ is the fraction field of the ring of integers $(\mathbf Z,+,\times)$.
    - Quadratic field: This is an extension formed by adding $\sqrt d$ to the rational number field $\mathbf Q$, where $d\neq 0,1$ and $d$ is square-free. For related content, please refer to [Quadratic Fields](../number-theory/quadratic.md).

Compared to rings, the additive and multiplicative structures of a field are very simple. Therefore, the structure of a field itself is often quite simple. This makes the study of fields very different from the study of rings; one usually turns to studying field extensions and the corresponding Galois theory. In competitive programming, it is sometimes necessary to perform calculations in the field of rational numbers or in extension fields of finite fields. For content related to field theory, please refer to [Field Theory](./field-theory.md) or relevant textbooks.

## Applications

Finally, we use the following problem to illustrate how abstract algebraic objects can assist in analyzing specific problems.

???+ note "[[Template] "Dynamic DP" & Dynamic Tree Divide and Conquer (Enhanced Version)](https://www.luogu.com.cn/problem/P4751)"
    Given a tree of size $n$ with weights on its nodes, perform $m$ point weight updates. After each update, output the sum of weights of the maximum weight independent set on the tree. The problem is required to be solved online.

???+ note "Analysis"
    This problem is a Dynamic DP template. A correct implementation in terms of complexity requires using [Global Balanced Binary Search Tree](../../ds/global-bst.md), and the specific sample code is also provided on the corresponding page. Here, we only analyze the modeling process in the context of this problem.
    
    To highlight the key points, we temporarily ignore the handling of the tree structure by the Global Balanced Binary Search Tree and instead consider the DP problem for the maximum weight independent set on a chain. Considering each node $i$ on the chain $[1,n]$ in order, node $i$ can either be selected ($1$) or not selected ($0$). Let $f_{i,1}$ and $f_{i,0}$ be the optimal solutions for the subproblem on $[1,i]$ in these two cases, respectively. Thus, we can write the DP equations as
    
    $$
    \begin{aligned}
    f_{i,1}&=w_{i}+f_{i-1,0},\\
    f_{i,0}&=\max\{f_{i-1,1},f_{i-1,0}\}.
    \end{aligned}
    $$
    
    The initial values are $(f_{0,1},f_{0,0})=(0,0)$, and the final answer is $\max\{f_{n,1},f_{n,0}\}$. To represent the impact of node $i$ on the final result, we only need to note that this recursive relation can be written as
    
    $$
    (f_{i,1},f_{i,0})=g(f_{i-1,1},f_{i-1,0};w_i).
    $$
    
    This is a sequence of mappings from $\mathbf R^2$ to $\mathbf R^2$, mapping $(f_{i-1,1},f_{i-1,0})$ to $(f_{i,1},f_{i,0})$. In the language of groups, these transformations under composition form a monoid. This is exactly what a Segment Tree can maintain.
    
    However, if such a parametric transformation $g(\cdot;w_i)$ lacks special structure, a general mapping from $\mathbf R^2$ to $\mathbf R^2$ cannot be described using finite-dimensional data. Here, another observation is needed: if we define $\max$ as addition and $+$ as multiplication on $\mathbf R\cup\{-\infty\}$, then $\mathbf R\cup\{-\infty\}$ forms a structure similar to a ring, where $-\infty$ is the additive identity and $0$ is the multiplicative identity. However, it is not a ring because not all elements have additive inverses. Such a structure is called a semiring[^semiring]. The semiring formed by $(\mathbf R\cup\{-\infty\},\max,+)$ is called the **tropical semiring**.
    
    Based on the tropical semiring $(R,\oplus,\otimes)$, we can define matrix multiplication over it. That is, for an $m\times n$ matrix $A=(a_{ij})$ and an $n\times p$ matrix $B=(b_{jk})$, we can define their product $AB$ as $(c_{ik})$, where each element is equal to
    
    $$
    c_{ik} = \bigoplus_{j=1}^n(a_{ij}\otimes b_{jk}) = \max_{1\le j\le n}\;(a_{ij}+b_{jk}).
    $$
    
    With these notations, we can view the aforementioned recurrence relation as a linear transformation over the tropical semiring and write it in matrix language as
    
    $$
    \left(\begin{matrix}f_{i,1}\\f_{i,0}\end{matrix}\right)
    =\left(\begin{matrix}-\infty&w_i\\0&0\end{matrix}\right)\left(\begin{matrix}f_{i-1,1}\\f_{i-1,0}\end{matrix}\right).
    $$
    
    Thus, by using a Segment Tree to maintain the matrix product over this tropical semiring, the Dynamic DP problem with multiple updates on a chain can be solved.
    
    Now, returning to the tree version of the problem. For a node $i$ in the tree, let $S(i)$ be the set of its children; then the DP equation at this node is
    
    $$
    \begin{aligned}
    f_{i,1}&=w_i+\sum_{j\in S(i)}f_{j,0},\\
    f_{i,0}&=\sum_{j\in S(i)}\max\{f_{j,1},f_{j,0}\}.
    \end{aligned}
    $$
    
    First, convert the problem into the chain version using Heavy-Light Decomposition (HLD). Let $h$ be the heavy child of $i$; then the above recurrence equation can be written as
    
    $$
    \begin{aligned}
    f_{i,1}&=w_i+f_{h,0}+g_{i,1},\\
    f_{i,0}&=\max\{f_{h,0},f_{h,1}\}+g_{i,0},
    \end{aligned}
    $$
    
    Here,
    
    $$
    \begin{aligned}
    g_{i,1}&=\sum_{j\in S(i),\ j\neq h}f_{j,0},\\
    g_{i,0}&=\sum_{j\in S(i),\ j\neq h}\max\{f_{j,1},f_{j,0}\}
    \end{aligned}
    $$
    
    summarizes the contributions of the light children. According to the description above, these transformations can all be written in matrix form over the tropical semiring. Therefore, the entire problem can be maintained on a Segment Tree after HLD. However, a single update using HLD plus a Segment Tree takes $O(\log^2n)$, so the Global Balanced Binary Search Tree mentioned above is needed to optimize it to $O(\log n)$; alternatively, it can be maintained using LCT.
    
    The tropical semiring and the matrix operations mentioned here are actually not rare. If the $\max$ in the above text is replaced by $\min$, the corresponding tropical semiring is often used in shortest path problems. If an $n\times n$ matrix $A$ gives the (shortest) edge weights between two points in a graph with $n$ vertices, then the element at $(i,j)$ of $A^k$ is the shortest distance from point $i$ to point $j$ using at most $k$ edges; in particular, $A^n$ is the distance matrix of the graph. In actual implementation, one would not compute the power of this matrix by brute force, but rather use the Floyd algorithm with a complexity of $O(n^3)$.

## References and Notes

- Dummit, D.S. and Foote, R.M. (2004) Abstract Algebra. 3rd Edition, John Wiley & Sons, Inc.
- [Tropical semiring - Wikipedia](https://en.wikipedia.org/wiki/Tropical_semiring)

[^oi-wiki-not-wikipedia]: Because [OI Wiki is not an encyclopedia](../../intro/what-oi-wiki-is-not.md#oi-wiki-is-not-an-encyclopedia).

[^ring-wiki]: [Ring (mathematics) - Wikipedia](https://en.wikipedia.org/wiki/Ring_%28mathematics%29)

[^zero-multiplication]: The derivation of this formula is $0\cdot a+0 = 0\cdot a = (0+0)\cdot a = 0\cdot a + 0\cdot a$. Here, the first and second equality signs are the definition of the additive identity, the third equality sign is the distributive law, and the final implication is the additive cancellation law. Multiplication on the other side is similar.

[^semiring]: A semiring is an algebraic structure that relaxes the requirement in the definition of a unital ring that the additive operation must have inverses; that is, the additive structure is a commutative monoid and the multiplicative structure is a monoid. For more information, see [Wikipedia](https://en.wikipedia.org/wiki/Semiring).
