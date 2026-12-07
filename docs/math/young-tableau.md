## Introduction

A **Young tableau** (plural: Young tableaux) is a combinatorial object frequently used in representation theory and Schubert calculus.

A Young tableau is a special kind of matrix. It facilitates the study of group representations and properties of the symmetric group and the general linear group. The Young tableau was first introduced in 1900 by the Cambridge mathematician Alfred Young. In 1903, the German mathematician Ferdinand Georg Frobenius applied it to the study of symmetric groups.

???+ note "Note"
    **Representation theory** is a branch of mathematics that studies abstract algebraic structures by representing their elements as linear transformations of vector spaces. **Schubert calculus** is a branch of algebraic geometry introduced in the 19th century by Hermann Schubert to solve enumerative problems in projective geometry.

## Definitions

### Young Diagram

A **Young diagram** (also known as a [Ferrers diagram](https://en.wikipedia.org/wiki/Partition_%28number_theory%29#Ferrers_diagram) when represented using dots, as introduced in the section on [Integer Partitions](./combinatorics/partition.md#ferrers-diagram)) is a finite collection of boxes, or cells, arranged in left-aligned rows with row lengths in non-increasing order. If we list the number of squares in each row of a Young diagram, we obtain an **integer partition** $\lambda$ of a non-negative integer $n$ (the total number of squares). Therefore, we can view the shape of a Young diagram as $\lambda$, since it carries the same information as its integer partition.

The inclusion relation between Young diagrams defines a [partial order](../math/order-theory.md#partially-ordered-sets) on integer partitions, which possesses the structure of a [lattice](../math/order-theory.md#directed-sets-and-lattices), known as **Young's lattice**. If we list the number of squares in each column of the Young diagram, we obtain the "conjugate partition" or "transpose partition" of the integer partition $\lambda$, whose corresponding Young diagram can be obtained by reflecting the original Young diagram along the main diagonal.

The position of each square in a Young diagram is determined by two coordinates representing its **row number** and **column number**, respectively. Columns are ordered from left to right, and rows are ordered in the direction from more squares to fewer squares. Note that there are two different conventions for drawing Young diagrams: the first places rows with fewer squares below rows with more squares, while the second draws the rows layer by layer from bottom to top, with larger rows at the bottom (or vice versa depending on convention). Since English-speaking countries primarily use the first convention and French-speaking countries usually use the latter, they are conventionally called English notation and French notation, respectively.

The table below shows the different drawing conventions for the Young diagram corresponding to the integer partition $(5,4,1)$:

-   English notation: ![](./images/young-diagram-1.svg)
-   French notation: ![](./images/young-diagram-2.svg)

### Young Tableau

#### Definition

A **Young tableau** is obtained by filling the boxes of a Young diagram with symbols drawn from some alphabet, which is typically required to be a totally ordered set. The filled elements are written as $x_{1}, x_{2}, x_{3}, \ldots$. However, for convenience, positive integers are usually filled in directly.

When Young tableaux were originally applied to the representation theory of symmetric groups, they allowed any distinct positive integers from $1$ to $n$ to be filled into the $n$ squares of the Young diagram. However, modern research mostly uses "standard" Young tableaux, in which the numbers in each row and each column of the above condition are strictly increasing. The number of distinct Young tableaux with $n$ squares forms the [involution numbers](https://en.wikipedia.org/wiki/Telephone_number_%28mathematics%29):

???+ note "Note"
    **Involution numbers** (also known as telephone numbers) form an integer sequence in mathematics used to count the number of ways to interconnect $n$ telephone lines such that each line is connected to at most one other line. They can also describe the number of matchings on $n$ vertices in a complete graph, the number of permutations of $n$ involutive elements, the sum of absolute values of Hermite polynomial coefficients, the number of standard Young tableaux containing $n$ cells, and the sum of degrees of irreducible representations of the symmetric group.

$1, 1, 2, 4, 10, 26, 76, 232, 764, 2620, 9496, \ldots$ (Sequence [A000085](https://oeis.org/A000085) in the [OEIS](https://en.wikipedia.org/wiki/On-Line_Encyclopedia_of_Integer_Sequences))

In other applications, identical numbers may also be filled into the Young diagram. If the numbers in each column are strictly increasing and the numbers in each row are weakly increasing, the Young tableau is called **semi-standard** (Semistandard Young Tableaux, sometimes called column-strict). The sequence obtained by recording the frequencies of each number appearing in the Young tableau is called the **weight** of the Young tableau. Therefore, the weight of a standard Young tableau must be $(1, 1, \ldots, 1)$, because each positive integer from $1$ to $n$ appears exactly once in a standard Young tableau.

#### Insertion Algorithm for Standard Young Tableaux

Young tableaux can intuitively reflect the properties of permutations. The **RSK insertion algorithm** provides a way to connect Young tableaux and permutations. It was introduced by Robinson, Schensted, and Knuth.

Let $S$ be a Young tableau, and define $S \leftarrow x$ as the operation of inserting $x$ into the Young tableau starting from the first row, as follows:

1.  Find the smallest number $y$ in the current row that is strictly greater than $x$.
2.  If such a $y$ is found, replace $y$ with $x$, move to the next row, set $x \leftarrow y$, and repeat step 1.
3.  If no such $y$ is found, place $x$ at the end of the current row and terminate. Suppose $x$ lands in row $s$ and column $t$; then $(s, t)$ must be a corner. A cell $(s, t)$ is a corner if and only if neither cell $(s + 1, t)$ nor cell $(s, t + 1)$ exists.

For example, the steps to insert $3$ into the Young tableau $(2, 5, 9)(6, 7)(8)$ are:

![](./images/young-tableau-insert.svg)

### Variations

There are many variations of semi-strict standard Young tableaux. For example, row-strict Young tableaux require numbers in the same row to be strictly increasing and numbers in the same column to be weakly increasing, which is the conjugate of column-strict Young tableaux. In addition, in the theory of plane partitions, it is customary to change the "increasing" conditions in the above definitions to "decreasing". Other variations, such as ribbon Young tableaux, first group certain squares together and then require that the squares in each group be filled with the same number.

### Skew Young Tableau

Given two Young diagrams $\lambda = (\lambda_{1}, \lambda_{2}, \ldots)$ and $\mu = (\mu_{1}, \mu_{2}, \ldots)$ such that $\lambda$ contains $\mu$ (i.e., $\mu_{i} \leq \lambda_{i}$ for all $i$), the "skew Young diagram" $\lambda/\mu$ is defined as the set of all squares in $\lambda$ minus all squares in $\mu$ (i.e., the set difference $\lambda \setminus \mu$). Filling elements into the squares of a skew Young diagram forms a **skew Young tableau**.

For example, the figure below shows a standard skew Young tableau of shape $(5, 4, 2, 2)/(2, 1)$:

![](./images/skew-tableau.svg)

Similarly, if the numbers in the same column are strictly increasing and the numbers in the same row are weakly increasing, the skew Young tableau is called a **semi-standard skew Young tableau**; if a semi-standard skew Young tableau has its squares filled with distinct numbers from $1$ to $n$ (where $n$ is the total number of squares), it is called a **standard skew Young tableau**. Note that different $\lambda$ and $\mu$ can yield the same $\lambda/\mu$. Although most properties of skew tableaux depend only on the set of squares in the set difference, certain operations still depend on the choice of $\lambda$ and $\mu$. Therefore, $\lambda/\mu$ must be treated as carrying information of two elements: $\lambda$ and $\mu$. When $\mu$ is the empty partition (the unique partition of $0$), the skew Young tableau $\lambda/\mu$ becomes a standard Young tableau $\lambda$.

## Applications

Young tableaux are frequently used in combinatorics, representation theory, and algebraic geometry to derive the definition of Schur functions and related identities using various methods of counting Young tableaux. In competitive programming, problems involving the hook length formula of Young tableaux often appear.

### Hook Length

Given a Young tableau $\pi_{\lambda}$ with a total of $n$ squares, we fill the $n$ numbers from $1$ to $n$ into the Young tableau such that numbers increase from left to right in every row and from top to bottom in every column. Let $dim_{\pi_{\lambda}}$ denote the number of ways to achieve such a filling.

For a cell $v$ in a Young tableau, its **hook length** $\mathrm{hook}(v)$ is defined as the number of squares to its right in the same row plus the number of squares below it in the same column, plus $1$ (for the cell itself).

### Hook Length Formula

If $dim_{\lambda}$ denotes the number of such valid fillings, the **hook length formula** states that the number of ways is equal to $n!$ divided by the product of the hook lengths of all squares.

$$
\dim \pi _{\lambda}={\frac {n!}{\prod_{{x\in Y(\lambda)}}{\mathrm {hook}}(x)}}.
$$

![](./images/young-tableau-2.svg)

Thus, for the Young tableau corresponding to the integer partition $10 = 5 + 4 + 1$ as shown in the figure above, there are

$$
\dim \pi _{\lambda }={\frac  {10!}{7\cdot 5\cdot 4\cdot 3\cdot 1\cdot 5\cdot 3\cdot 2\cdot 1\cdot 1}}=288.
$$

ways.

## Example Problems

### Subsequence Problems

For a Young tableau $P$, and a permutation $X = x_{1}, \ldots, x_{n}$ of integers from $1$ to $n$:

1.  The length of the first row in $P_{X}$ is equal to the length of the **Longest Increasing Subsequence (LIS)** of the permutation $X$. Note that the first row of $P$ is not necessarily the LIS itself, so one cannot directly use the properties of Young tableaux to solve problems like "LIS partition".

2.  For a permutation $X$ and its generated Young tableau $P_{X}$, if $X^R$ is the reversal of $X$, then the Young tableau $P_{X^R}$ generated by $X^R$ is obtained by swapping the rows and columns of $P_{X}$.

    For example, for the permutation $X = 1, 5, 7, 2, 8, 6, 3, 4$ and $X^R = 4, 3, 6, 8, 2, 7, 5, 1$, we obtain the following Young tableau $P_{X}$:

    ![](./images/young-tableau-LIS.svg)

3.  The length of the first column in the Young tableau $P_{X}$ is equal to the length of the **Longest Decreasing Subsequence (LDS)** of the permutation $X$.

We define the maximum length of $k$ disjoint increasing subsequences (or $k$-LIS) and $k$ disjoint decreasing subsequences ($k$-LDS); such problems can also be solved using Young tableaux. For $1\text{-LIS}$, it is obvious that the longest $1\text{-LIS}$ subsequence is simply the $\text{LDS}$ of the sequence, which is precisely the first column of the Young tableau. Similarly, the sum of the lengths of the first $k$ columns of the Young tableau is the length of the longest $k\text{-LIS}$ subsequence. The proof is as follows:

For a permutation $X$ and its $m$-row Young tableau $P$, let the permutation $X^*$ be $(P_{m,1}\ldots,P_{m,\lambda_{m}},P_{m-1,1}\ldots,P_{1,1}\ldots P_{1,\lambda_{1}})$ (i.e., reading the rows of the Young tableau from bottom to top). Then $X$ can always be transformed into $X^*$ through a series of operations.

Therefore, the length of the longest $k\text{-LIS}$ subsequence can be expressed as $F(k) = \sum_{i=1}^{m} \min(k, \lambda_{i})$, which is the sum of the lengths of the first $k$ columns.

???+ note "[CTSC 2017 Longest Increasing Subsequence](https://uoj.ac/problem/301)"
    Given a sequence $b$ of length $n$. For a sequence $B_{m} = (b_{1}, b_{2}, \ldots, b_{m})$, let $C$ be a subsequence of $B_{m}$ such that the length of the Longest Increasing Subsequence of $C$ does not exceed $k$. Answer queries for the maximum possible length of $C$.

??? note "Solution Idea"
    Multiple queries can be processed using a sweep line algorithm, requiring us to maintain the Young tableau for each prefix. According to the aforementioned conclusion, the problem reduces to quickly maintaining the sum of the lengths of the first $k$ columns of the Young tableau. Maintaining this directly yields an unacceptable $O(n^2 \log n)$ complexity. Consider maintaining the first $\sqrt{n}$ columns and the first $\sqrt{n}$ rows instead.
    
    It can be observed that the Young tableau will not completely cover the $W \times H$ rectangle. If $K \leq W$, the answer can be obtained directly; if $K > W$, the portion greater than $W$ must lie within $H$ rows. Therefore, we can consider how to simultaneously maintain the first $\sqrt{n}$ columns and the first $\sqrt{n}$ rows. Reversing the permutation yields the transposed Young tableau, so we only need to simultaneously maintain $-A_{i}$, giving a time complexity of $O(n \sqrt{n} \log n)$.

???+ note "[BJWC 2018 Longest Increasing Subsequence](https://www.luogu.com.cn/problem/P4484)"
    Given a random permutation of length $n$, find the expected length of its Longest Increasing Subsequence.

???+ note "[CF1268B Young Tableaux Dominoes](https://codeforces.com/problemset/problem/1268/B)"
    Given a histogram with $n$ columns of lengths $a_{1}, a_{2}, \ldots, a_{n}\,(a_{1} \geq a_{2} \geq \ldots \geq a_{n} \geq 1)$. $a = [3, 2, 2, 2, 1]$ forms a Young diagram. Find the maximum number of non-overlapping dominoes ($1 \times 2$ or $2 \times 1$ rectangles) that can be drawn within this histogram.

## References and Further Reading

1.  [Young Tableau - from Wolfram MathWorld](https://mathworld.wolfram.com/YoungTableau.html)
2.  [Young tableau - Wikipedia](https://en.wikipedia.org/wiki/Young_tableau)
3.  [Hook length formula - Wikipedia](https://en.wikipedia.org/wiki/Hook_length_formula)
4.  Fangzhou Yuan, [Applications of Young Tableaux in Informatics Competitions (IOI 2019)](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2019%E8%AE%BA%E6%96%87%E9%9B%86.pdf), China National team collection of papers, 202-229
