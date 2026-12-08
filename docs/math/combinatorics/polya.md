author: Wajov, Early0v0, Enter-tainer, Great-designer, iamtwz, Ir1d, MegaOwIer, mgt, StudyingFather, Tiphereth-A, warzone-oier, Xeonacid, c-forrest

Prerequisites: [Permutations and Arrangements](../permutation.md)

## Introduction

Pólya Enumeration Theorem is typically used to solve counting problems involving "essentially distinct" objects.

???+ info "This article may involve concepts from group theory"
    This article may involve concepts from group theory. We will provide brief explanations of the group theory concepts involved so that readers unfamiliar with the subject can understand and apply the Pólya Enumeration Theorem. For rigorous definitions and discussions regarding group theory, please refer to chapters such as [Basic Concepts of Abstract Algebra](../algebra/basic.md) and [Group Theory](../algebra/group-theory.md).

??? info "Symmetry Groups, Symmetric Groups, and Permutation Groups"
    In this article, we will inevitably use the names of these three types of groups. Although they are easily confused, they refer to different concepts. Given a geometric structure, the symmetry operations on it are the geometric transformations that map the structure onto itself, and the symmetry group is the set of these operations. The symmetric group is the set of all permutations on a given set. A permutation group is a subgroup of the symmetric group, consisting of some (not necessarily all) permutations. Later, we will explain how to represent the symmetry group of a given geometric structure as a permutation group for use in counting problems.

## Burnside's Lemma

Related reading: [Burnside's Lemma](../algebra/group-theory.md#burnsides-lemma)

The Pólya Enumeration Theorem is an application and generalization of Burnside's Lemma. Before introducing the Pólya Enumeration Theorem, we must briefly review the content of Burnside's Lemma.

To derive a general rule, let us first consider a simple example.

???+ example "Necklace Coloring"
    Suppose there is a necklace with four beads, and each bead can be colored either red or blue. Calculate the number of essentially distinct necklaces. (Two coloring schemes are considered the same if one can be transformed into the other by rotating the necklace.)

??? example "Solution and Analysis"
    This problem is simple enough to be solved by enumeration. There are $4$ beads, and each can be colored in $2$ ways, so there are $2^4=16$ possible coloring schemes in total. Grouping those that can be obtained from each other by rotation, we get $6$ groups, as shown in the figure below. (The code for a single coloring scheme represents the colors starting from the bottom-left bead in clockwise order; $B$ stands for blue, $R$ for red; coloring schemes in the same group share the same background color.)
    
    ![Necklace Coloring](../images/necklaces.svg)
    
    From this example, we can see that to calculate the number of essentially distinct colorings, the key is to know how many different coloring schemes correspond to each essentially identical coloring. In other words, we need to determine the size of each group in the figure above.
    
    Coloring schemes belong to the same group if and only if they can be transformed into each other through rotation. There are $4$ rotation operations:
    
    $$
    G=\{r_0,r_1,r_2,r_3\},
    $$
    
    representing rotations of $0, 1, 2, 3$ positions, respectively. A rotation of $0$ means the necklace remains stationary.
    
    First, consider the group containing the coloring scheme $RRBB$. Applying these four operations to it yields:
    
    $$
    RRBB, RBBR, BBRR, BRRB.
    $$
    
    The four coloring schemes are all distinct, so this group has $4$ elements.
    
    Next, consider the group containing the coloring scheme $BRBR$. Applying the same operations yields:
    
    $$
    BRBR, RBRB, BRBR, RBRB.
    $$
    
    Here, the result of rotating twice is identical to the result of not rotating, and the result of rotating three times is identical to the result of rotating once. Therefore, this group has $2$ elements.
    
    Finally, consider the groups containing $BBBB$ and $RRRR$. Applying the four operations to these results in themselves. Thus, each of these groups has only $1$ element.
    
    If we let $x$ denote a coloring scheme and $Gx$ denote the set of color encodings obtainable by applying operations in $G$ to $x$, we can summarize a rule from the example: the operations of $G$ exhibit a certain "periodicity" in their effect on $x$.
    
    Let $|G|$ be the total number of operations. This "periodicity" means that if there are $m$ distinct operations in $G$ that transform coloring scheme $x$ into itself, then the result of $x$ under these operations will repeat $m$ times. Consequently, coloring scheme $x$ has $|G|/m$ distinct results under these operations, which is the size of the group containing $x$.
    
    In this example, since only the zero-rotation $r_0$ can transform $RRBB$ into itself, the size of its group is $4/1=4$; since both $r_0$ and $r_2$ can transform $BRBR$ into itself, the size of its group is $4/2=2$; since any rotation transforms $BBBB$ into itself, the size of its group is $4/4=1$.
    
    In the following discussion, let $G_x$ denote the set of operations that transform $x$ into itself, so $|G_x|$ is the $m$ mentioned above. The size of the group containing $x$ is $|G|/|G_x|$. To calculate the number of groups of coloring schemes, we simply iterate over all possible coloring schemes $x \in X$, assign a weight of $1/|Gx|$ to each scheme $x$ whose group size is $|Gx|$, and express the number of groups as:
    
    $$
    |X/G|=\sum_{x\in X}\frac{1}{|Gx|}=\sum_{x\in X}\frac{|G_x|}{|G|}.
    $$
    
    This form is not convenient for application. Let $gx$ be the result of applying operation $g \in G$ to coloring scheme $x \in X$. Then the set $G_x$ described above is $\{g \in G : gx = x\}$. Swapping the order of summation, we get:
    
    $$
    \begin{aligned}
    \sum_{x\in X}|G_x| 
    &=\sum_{x\in X}|\{g\in G:gx=x\}|\\
    &=\sum_{x\in X}\sum_{g\in G}[gx=x]\\
    &=\sum_{g\in G}\sum_{x\in X}[gx=x]\\
    &=\sum_{g\in G}|\{x\in X:gx=x\}|\\
    &=\sum_{g\in G}|X^g|.
    \end{aligned}
    $$
    
    where $[\cdot]$ is the Iverson bracket. In the result of swapping the summation signs, $X^g = \{x \in X : gx = x\}$ is the set of coloring schemes $x$ that remain unchanged under operation $g$. In short, it is the set of fixed points of operation $g$.
    
    After these discussions, we can now write the number of groups as:
    
    $$
    |X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|.
    $$
    
    That is, the number of groups is the average number of fixed points of the various rotation operations.
    
    As an application of this result, we recalculate the number of necklace colorings. The fixed points of these rotation operations are listed below:
    
    | Operation | Fixed Points |
    | :---: | :---: |
    | $r_0$ | $X$ |
    | $r_1$ | $\{BBBB, RRRR\}$ |
    | $r_2$ | $\{BBBB, BRBR, RBRB, RRRR\}$ |
    | $r_3$ | $\{BBBB, RRRR\}$ |
    
    Therefore, the number of groups is:
    
    $$
    \frac{16+2+4+2}{4} = 6.
    $$
    
    This yields the same result as before.

From this example, we can generalize the result to solve such counting problems. For convenience, this article considers coloring problems, though it can be applied to other scenarios, for which examples will be provided later.

A coloring problem involves coloring each colorable object (e.g., elements, vertices, edges) of a given structure to obtain different coloring schemes. The structure possesses a certain symmetry, such that seemingly different coloring schemes can be transformed into each other through a series of symmetry operations. These mutually transformable coloring schemes are called "essentially identical." The problem is to find the number of essentially distinct colorings.

Based on the analysis in the example, to solve such problems, we must first identify all symmetry operations of the given structure. The set $G$ of these symmetry operations is called the symmetry group of the structure. In practical applications, one often does not need to know the formal definition of a group; one only needs to be able to discuss all symmetry operations without omission or repetition. Later in this article, we analyze the structure of several common symmetry groups, where the definition of a group is explained.

Let $X$ be the set of all coloring schemes, and $x$ be an individual coloring scheme. The result of applying operation $g \in G$ to coloring scheme $x \in X$ is $gx$. The set of all results obtainable by applying operations in $G$ to $x$ is $Gx = \{gx : g \in G\}$, which is called the orbit of $x$ under the action of group $G$. Different coloring schemes in the same orbit are what we call "essentially identical." Thus, the number of essentially distinct colorings is equivalent to the number of distinct orbits.

The analysis in the example can be generalized to the following:

???+ note "Burnside's Lemma"
    Given the action of a group $G$ on a set $X$, the number of distinct orbits is:
    
    $$
    |X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|.
    $$
    
    where $X^g = \{x \in X : gx = x\}$ is the set of fixed points under the action of $g \in G$.

Its proof is almost identical to the analysis in the example above. However, the example relied on the observation that the result of the action of group $G$ on a single element $x$ has a certain "periodicity," and thus the number of times this result repeats is equal to the number of operations that transform $x$ into itself. This observation is correct in the general case, but because the structure of group $G$ can be complex, its "periodicity" may not be as direct as in the example. A rigorous statement of this observation requires the [orbit-stabilizer theorem](../algebra/group-theory.md#stabilizer).

In application, one only needs to list all symmetry operations and provide the number of fixed points for each operation to solve the corresponding counting problem. Below is a slightly more complex application.

???+ example "Cube Coloring"
    Color a cube with three colors and find the number of essentially distinct schemes (two schemes are considered the same if they are identical after a spatial rotation).
    
    ??? example "Solution"
        Since a cube has $6$ faces and each face has $3$ coloring methods, there are $3^6$ total coloring schemes, i.e., $|X| = 3^6$. Let $G$ be the symmetry group of the cube.
        
        ![](../images/cube.svg)
        
        Next, we analyze all operations in $G$, which can be divided into the following categories (for convenience, we refer to the six faces of the cube as front, back, top, bottom, left, and right):
        
        -   Identity: The identity transformation. Since all coloring schemes remain unchanged under the identity transformation, it corresponds to $|X^g| = 3^6$.
        -   $90^\circ$ rotation about an axis connecting the centers of two opposite faces: There are $3$ choices for the opposite faces and $2$ choices for the direction of rotation, so there are $6$ such permutations. If we choose the axis connecting the centers of the front and back faces, the top, bottom, left, and right faces must have the same color to remain unchanged. There are $3$ independently colorable regions, so it corresponds to $|X^g| = 3^3$.
        -   $180^\circ$ rotation about an axis connecting the centers of two opposite faces: There are $3$ choices for the opposite faces, and the direction of rotation has no effect, so there are $3$ such permutations. If we choose the axis connecting the front and back faces, the top and bottom faces must have the same color, and the left and right faces must have the same color. There are $4$ independently colorable regions, so it corresponds to $|X^g| = 3^4$.
        -   $180^\circ$ rotation about an axis connecting the midpoints of two opposite edges: There are $6$ choices for the opposite edges, and the direction of rotation has no effect, so there are $6$ such permutations. If we choose the axis connecting the boundary of the front and top faces to the boundary of the bottom and back faces, the front and top faces must have the same color, the bottom and back faces must have the same color, and the left and right faces must have the same color. There are $3$ independently colorable regions, so it corresponds to $|X^g| = 3^3$.
        -   $120^\circ$ rotation about an axis connecting two opposite vertices: There are $4$ choices for the opposite vertices and $2$ choices for the direction of rotation, so there are $8$ such permutations. If we choose the axis connecting the top-right corner of the front face to the bottom-left corner of the back face, the front, top, and right faces must have the same color, and the back, bottom, and left faces must have the same color. There are $2$ independently colorable regions, so it corresponds to $|X^g| = 3^2$.
        
        Therefore, the number of essentially distinct coloring schemes is:
        
        $$
        \frac{1\times3^6+6\times3^3+3\times3^4+6\times3^3+8\times3^2}{1+6+3+6+8}=57.
        $$

## Pólya Enumeration Theorem

In the statement of Burnside's Lemma, the property that set $X$ represents the set of all possible colorings of a structure is not strictly required. In fact, the application of Burnside's Lemma is not limited to coloring problems. For coloring problems, however, the Pólya Enumeration Theorem provides a more specific method of calculation. It can be viewed as an application of the general Burnside's Lemma to coloring problems.

Compared to Burnside's Lemma, the improvement offered by the Pólya Enumeration Theorem is that it provides a specific method for calculating the size of the set of fixed points $|X^g|$ in the context of coloring problems.

This can be seen intuitively from the cube coloring example above. For various symmetry operations of a cube, the size of its fixed-point set is of the form $m^{c(g)}$, where $m$ is the number of colors and $c(g)$ is the number of regions that can be colored independently under operation $g$. This observation holds in the general case, though it requires further clarification on how to calculate $c(g)$ for a given $g$.

Choosing a coloring scheme for a structure can be expressed mathematically as choosing a mapping $f: X \rightarrow C$ from the set $X$ of objects that can be colored (e.g., beads in a necklace, faces of a cube) to the set of colors $C$. Therefore, the set of coloring schemes is $C^X$. The spatial symmetry group $G$ of the structure acts on the structure, which naturally induces an action on the set $X$. Such symmetry operations always correspond to bijections on the set $X$, i.e., **permutations**.[^perm-group]

Now, let us analyze the structure of the fixed-point set $(C^X)^g$. Given $g$ as a permutation on $X$, comparing it to the analysis in the example, we can see that if a position $x$ in $X$ can be moved to position $y$ after a finite number of repetitions of operation $g$, then for a fixed point $f \in (C^X)^g$, it must satisfy $f(x) = f(y)$. In the language of orbits from the previous section, because position $x$ and position $y$ are in the same orbit under the action of $g$[^g-act], they must be colored with the same color. In the language of permutations, in the [cycle decomposition](../permutation.md#cycle-notation) of permutation $g$, position $x$ and position $y$ are in the same cycle, and thus must be colored with the same color. Different cycles in the cycle decomposition do not need to be colored the same and can be colored independently; therefore, the number of regions that can be colored independently is $c(g)$, which is the number of cycles in the cycle decomposition of $g$.

Thus, the number of fixed points of operation $g$ is $|C|^{c(g)}$. Substituting this result into Burnside's Lemma, we obtain the unweighted version of the **Pólya Enumeration Theorem**.

???+ note "Pólya Enumeration Theorem (Unweighted Version)"
    Given a group $G$ acting on a set $X$ and a set of colors $C$, the number of distinct coloring schemes is
    
    $$
    |C^X/G|=\frac{1}{|G|}\sum_{g\in G}m^{c(g)},
    $$
    
    where $m$ is the number of colors and $c(g)$ is the number of cycles in the cycle decomposition of the permutation representation of element $g \in G$.

??? info "Regarding the meaning of group $G$"
    There is a slight abuse of notation here. If group $G$ acts on $X$, the group action on the set of coloring schemes $C^X$ needs to be redefined; this distinction is not explicitly made here.

As a simple application of the Pólya Enumeration Theorem, we re-calculate the previous example using this theorem.

??? example "Alternative Solution to the Necklace Coloring Problem"
    Label the four beads $1 \sim 4$. The elements of group $G$ in the example have the following permutation representations (all written in cycle decomposition form):
    
    -   Rotate zero times $r_0=(1)(2)(3)(4)$, total $4$ cycles (note the inclusion of $1$-cycles);
    -   Rotate once $r_1=(1234)$, total $1$ cycle;
    -   Rotate twice $r_2=(13)(24)$, total $2$ cycles;
    -   Rotate three times $r_3=(1432)$, total $1$ cycle.
    
    Therefore, the number of essentially distinct colorings is
    
    $$
    \frac{2^4+2^1+2^2+2^1}{4}=6.
    $$

??? example "Alternative Solution to the Cube Coloring Problem"
    Since the previous analysis essentially provided the cycle representations for various types of permutations, even without explicitly writing them out with numerical symbols, we will not repeat that analysis here. Consider only the $180^\circ$ rotation about the axis connecting the midpoints of opposite edges. Labeling the front, back, top, bottom, left, and right faces as $1 \sim 6$, the corresponding permutation is $(13)(24)(56)$, so $c(g)=3$. Other types of permutations can be analyzed similarly, and the final counting expression is identical to the one above.

## Extension to Weighted Forms

The unweighted version of the Pólya Enumeration Theorem can only provide the count of all essentially distinct colorings, but it is insufficient for more refined problems. For instance, if the number of each color available is fixed in the aforementioned coloring problem, the Pólya counting formula above cannot be applied directly. In practice, one must derive the result using Burnside's Lemma again; summarizing these results in the form of generating functions leads to the weighted version of the Pólya Enumeration Theorem.

???+ example "Necklace Coloring (with constraints)"
    Suppose there is a necklace with four beads, each of which can be red or blue. Exactly two red beads and two blue beads must be used. Calculate the number of essentially distinct necklaces. (Two colorings are considered the same if one can be transformed into the other by rotating the necklace.)

??? example "Solution and Analysis"
    Consider using Burnside's Lemma. With two red and two blue beads, there are $\dbinom{4}{2}=6$ total coloring schemes. The spatial symmetry group $G=\{r_0, r_1, r_2, r_3\}$ corresponds to rotating $0 \sim 3$ times. The fixed-point sets are analyzed as follows:
    
    -   Rotate zero times $r_0=(1)(2)(3)(4)$: All $6$ coloring schemes are fixed points.
    -   Rotate once $r_1=(1234)$: Fixed points require all beads to be the same color; there are no fixed points.
    -   Rotate twice $r_2=(13)(24)$: There are two independently colorable regions, each of size $2$. They must be colored red and blue respectively; thus, the size of the fixed-point set is $2$.
    -   Rotate three times $r_3=(1432)$: Same as rotating once, there are no fixed points.
    
    Therefore, according to Burnside's Lemma, the number of essentially distinct colorings is
    
    $$
    \frac{6+0+2+0}{4}=2.
    $$

From this example, we can summarize the following calculation method. For problems with constraints on the number of each color, we must still color the cycles of each permutation in the spatial symmetry group, but we must ensure that the number of times each color is used equals the given count. Such combinatorial problems usually do not have an explicit solution, and except for special cases solvable by [combinatorial methods](../combinatorics/combination.md), they often need to be solved as [knapsack problems](../../dp/knapsack/basic.md).

The answer to such counting problems can be given via generating functions. Given a permutation $g$, if its [type](../permutation.md#cycle-type-of-a-permutation) is $1^{\alpha_1}2^{\alpha_2}\cdots n^{\alpha_n}$ (i.e., it has $\alpha_k$ cycles of length $k$), and each cycle can be colored with one of $m$ colors, then the generating function

$$
\prod_{k=1}^n\left(\sum_{i=1}^mx_i^k\right)^{\alpha_k}
$$

has the coefficient of the monomial $x_1^{\beta_1}x_2^{\beta_2}\cdots x_m^{\beta_m}$ as the count of coloring schemes where color $i$ is used $\beta_i$ times ($1 \le i \le m$). Here, the combinatorial meaning of the expression in parentheses $\sum_{i=1}^m x_i^k$ is that for a cycle of length $k$, the count of coloring methods using color $i$ $k$ times is $1$, and $0$ otherwise; this correctly describes the requirement that all positions in the same cycle must be colored identically.

Given the generating function for colorings under permutation $g$, applying Burnside's Lemma to each monomial yields the count of essentially distinct colorings for various color combinations. Because the set of coloring schemes counted by the coefficient of each monomial is closed under the action of $G$, and the averaging operation is linear with respect to the coefficients, the generating function for the count of essentially distinct coloring schemes is

$$
\frac1{|G|}\sum_{g\in G}\prod_{k=1}^n\left(\sum_{i=1}^mx_i^k\right)^{\alpha_k}.
$$

Expanding this expression, the coefficient of each monomial gives the count of essentially distinct colorings for a given color combination.

In the process above, the generating function $\sum_{i=1}^m x_i^k$ for coloring each cycle is not unique and can be replaced by other generating functions. Thus, we have the general version of the Pólya Enumeration Theorem.

???+ note "Cycle Index of a Permutation Group"
    Given a permutation group $G$, the **cycle index** of $G$, often denoted $Z_G$ or $Z(G)$, is defined as
    
    $$
    Z_G(t_1,t_2,\cdots,t_n)=\frac{1}{|G|}\sum_{g\in G}t_1^{c_1(g)}t_2^{c_2(g)}\cdots t_n^{c_n(g)},
    $$
    
    where $c_k(g)$ is the number of cycles of length $k$ in the cycle decomposition of permutation $g$, i.e., $1^{c_1(g)}2^{c_2(g)}\cdots n^{c_n(g)}$ is the type of permutation $g$.

???+ note "Pólya Enumeration Theorem (Weighted Version)"
    Given an action of group $G$ on set $X$, if the count of coloring schemes for a single point is given by the generating function $f(x_1, x_2, \dots, x_m)$, then the generating function for the count of essentially distinct coloring schemes of set $X$ is
    
    $$
    Z_G(f(x_1^1,x_2^1,\cdots,x_m^1),f(x_1^2,x_2^2,\cdots,x_m^2),\cdots,f(x_1^n,x_2^n,\cdots,x_m^n)),
    $$
    
    where $Z_G(t_1, t_2, \dots, t_n)$ is the cycle index of group $G$.

Here, if the generating function for coloring a single position is $f(x_1, x_2, \dots, x_m)$, then the generating function for coloring a cycle of length $k$ is $f(x_1^k, x_2^k, \dots, x_m^k)$. This reflects the fact that if a coloring scheme is a fixed point of a given permutation, all positions within the same cycle must be colored with the same color. If the generating function is evaluated at $x_i=1$, we obtain the unweighted version of the Pólya Enumeration Theorem mentioned above.

The statement of the theorem uses the concept of the cycle index of a permutation group. It is independent of the specific coloring problem and describes the structure of the permutation group itself.

??? example "Alternative Solution to the Constrained Necklace Coloring Problem"
    The cycle index of the rotational symmetry group is $\dfrac14\left(t_1^4+t_2^2+2t_4\right)$, and the generating function for a single-point coloring is $r+b$. Thus, the generating function for all coloring schemes is
    
    $$
    \begin{aligned}
    F(r,b)&=\frac14\left((r+b)^4+(r^2+b^2)^2+2(r^4+b^4)\right)\\
    &=r^4+r^3b+2r^2b^2+rb^3+b^4.
    \end{aligned}
    $$
    
    The required count is the coefficient of $r^2b^2$, which is $2$ essentially distinct colorings. Incidentally, this expression also provides counts for other constraints.

### Applications

The weighted version of Pólya Enumeration Theorem plays an important role in combinatorial counting problems. We briefly discuss its applications here, while more general discussions can be found in [Symbolic Methods for Combinatorial Problems](../poly/symbolic-method.md#restricted-constructions).

???+ example "Diamond Necklaces"
    Suppose there is a necklace with four identical beads, and each bead can be inlaid with a certain number of diamonds. If there are four diamonds in total, how many essentially different ways are there to inlay the diamonds? (Two inlaying results are considered the same if they can be made to coincide by rotating the necklace.)

??? example "Solution and Analysis"
    The spatial symmetry group of the necklace remains the same as described previously. Without considering the restriction on the total number of diamonds, the generating function for the inlaying scheme of a single position is
    
    $$
    f(x)=1+x+x^2+\cdots=\sum_{i=0}^\infty x^i=\frac{1}{1-x}.
    $$
    
    Applying the weighted version of the Pólya Enumeration Theorem, the generating function for all inlaying schemes is
    
    $$
    \begin{aligned}
    F(x)&=\frac14\left(f(x)^4+f(x^2)^2+2f(x^4)\right)\\
    &=1+x+3x^2+5x^3+10x^4+\cdots.
    \end{aligned}
    $$
    
    Therefore, the number of inlaying schemes is the coefficient of $x^4$, which is $10$ schemes in total. As a verification, by enumeration, they are
    
    $$
    4000,3100,3010,3001,2200,2020,2110,2101,2011,1111.
    $$
    
    Here, each group of four numbers represents the number of diamonds inlaid on each bead.

This example illustrates that the weighted version of the Pólya Enumeration Theorem can solve problems far broader than simple coloring counting. It provides a method to extend counting from a single point to the entire structure. Coloring problems are merely a special case of this type of problem.

## Common Spatial Symmetry Groups

One of the difficulties in Pólya Enumeration problems lies in analyzing the structure of the permutation group. Here, we briefly discuss the structures of common spatial symmetry groups and describe them using their cycle indices. It should be noted that for the same structure, if the set of objects being acted upon is different, the corresponding [Group Action](../algebra/group-theory.md#group-action) is different, and thus their permutation representations are also different. For example, the spatial symmetry group of a cube acts on its vertices, edges, and faces, corresponding to the vertex permutation group, edge permutation group, and face permutation group of the cube, respectively. Since the numbers of vertices, edges, and faces are different, these permutation groups and their corresponding cycle indices are naturally different. Therefore, in solving specific problems, one must not ignore the specification of the objects of the group action.

??? info "Relationship between Spatial Symmetry Groups and Permutation Groups"
    Although the two concepts are very similar, they are by no means the same object. In the language of group theory, given a spatial symmetry group $G$ and its group action on a set $X$, the permutation representation of the group action actually provides a homomorphism $\varphi$ from $G$ to the symmetric group $S_X$. In the context of combinatorial counting, this permutation representation is often faithful, i.e., $\ker\varphi=\{e\}$, so the homomorphism $\varphi$ is actually an embedding of $G$ into $S_X$. The permutation group in the text is the image of this embedding, i.e., $\varphi(G)$, which is isomorphic to the spatial symmetry group $G$ itself. Therefore, for the same spatial symmetry group $G$ on a structure, if the choice of group action is inconsistent, it will be isomorphic to different permutation groups $\varphi(G)$, which in turn have different cycle indices (the cycle indices of isomorphic permutation groups are not necessarily the same).

Given a structure, its spatial symmetry group is the set of all operations that can transform it into itself. It must satisfy the following conditions:

-   Applying two symmetry operations to a given structure in succession can be viewed as applying another symmetry operation, i.e., the set of symmetry operations is closed under composition;
-   The composition of symmetry operations satisfies the associative law;
-   There exists an identity symmetry operation, i.e., keeping the given structure unchanged is also considered an operation;
-   Every operation has its inverse operation, which can cancel the effect of the given operation.

A [Group](../algebra/basic.md#groups) is an abstraction of all concepts that satisfy these conditions. The discussion of group structure is the main subject of [Group Theory](../algebra/group-theory.md). The analysis here focuses on spatial symmetry groups, and the discussion of their structures mainly applies geometric viewpoints. Common examples are given here, from which the reader should gain common approaches to analyzing such problems.

### Cyclic Groups

Given a regular $n$-gon, the spatial symmetry group consisting of all its rotation operations is called a cyclic group, denoted by $C_n$. Let $r$ denote the operation of rotating counterclockwise by $(360/n)^\circ$. Then the elements of the group $C_n$ can be written as

$$
C_n=\{e,r,r^2,\cdots,r^{n-1}\}.
$$

Here, $r^k$ refers to the result of repeating operation $r$ $k$ times, i.e., rotating counterclockwise by $(360k/n)^\circ$, and $e=r^0$ refers to the identity transformation.

Whether considering the action of the cyclic group on the set of all vertices or all edges of a regular $n$-gon, its permutation representation is the same. Taking the set of all vertices as an example to analyze the permutation representation of the group action, its cycle index is

$$
Z(C_n)=\frac1n\sum_{d\mid n}\varphi(d)t_{d}^{n/d}.
$$

Here, $\varphi(\cdot)$ is the [Euler's Totient Function](../number-theory/euler-totient.md) in number theory.

Counting only rotation operations, the spatial symmetry group of a necklace of length $n$ is $C_n$.

??? note "Analysis"
    Let the set of vertices be denoted as $\{0,1,\cdots,n-1\}$ in counterclockwise order. Then $r^k(i)=(i+k)\bmod n$. The set of vertices in the cycle containing vertex $i$ is
    
    $$
    \{(i+\ell k)\bmod n:\ell\in\mathbf Z\}.
    $$
    
    Clearly, $i\equiv i+\ell k\pmod n$ if and only if
    
    $$
    \frac{n}{\gcd(k,n)}\mid\ell.
    $$
    
    This means that the length of the cycle containing any vertex $i$ is $\dfrac{n}{\gcd(k,n)}$. Therefore, the permutation $r^k$ has $\gcd(k,n)$ cycles of equal length. Considering combining like terms in the expression of the cycle index, given $d\mid n$, there are a total of $\varphi(d)$ values of $k$ such that $\gcd(k,n)=n/d$, and their corresponding monomials are all of the form $t_d^{n/d}$. Thus, we obtain the cycle index expression above.

### Dihedral Groups

Given a regular $n$-gon, the spatial symmetry group consisting of all its rotation and reflection operations about symmetry axes is called a dihedral group, denoted by $D_{2n}$. Let $r$ denote the operation of rotating counterclockwise by $(360/n)^\circ$, and let $s$ denote the operation of reflecting along a given symmetry axis (e.g., the line connecting the center and a vertex). Then the operations of the group $D_{2n}$ can be written as

$$
D_{2n}=\{e,r,\cdots,r^{n-1},s,sr,\cdots,sr^{n-1}\}.
$$

Here, $r^k$ is still a rotation operation, while $sr^k$, although it rotates $k$ times and then reflects along a given axis, is equivalent to reflecting along another symmetry axis. Therefore, the group $D_{2n}$ contains a total of $1$ identity transformation, $(n-1)$ rotation operations, and $n$ reflection operations. Its group action on the set of vertices and the set of edges also has the same cycle index[^dihedral-edge], which is

$$
Z(D_{2n})=\frac12Z(C_n)+
\begin{cases}
\dfrac12t_1t_2^k,&n=2k+1,\\
\dfrac14\left(t_1^2t_2^{k-1}+t_2^k\right),&n=2k.
\end{cases}
$$

[^dihedral-edge]: Note: This is true for the vertices and edges of a regular $n$-gon.

??? note "Analysis"
    The analysis of the set of rotation operations $r^k$ (including the identity transformation) in the group $D_{2n}$ is identical to that of the cyclic group $C_n$. The key lies in the analysis of the remaining reflection operations. At this point, it is necessary to classify the number of vertices $n$ by parity.
    
    When $n=2k+1$, all symmetry axes of the reflection operations connect a vertex to the midpoint of the opposite edge, totaling $n$ such axes. After each reflection operation, the vertex on the symmetry axis remains stationary, while the other vertices are swapped in pairs. Therefore, there is $1$ fixed point ($1$-cycle) and $k$ $2$-cycles.
    
    When $n=2k$, there are two types of symmetry axes. Half of the symmetry axes connect opposite vertices; reflecting along such an axis keeps the two vertices on the axis stationary, while swapping the remaining vertices in pairs. Therefore, there are $2$ fixed points ($1$-cycles) and $(k-1)$ $2$-cycles. The other half of the symmetry axes connect the midpoints of opposite edges; reflecting along such an axis swaps all vertices in pairs, resulting in $k$ $2$-cycles.
    
    Based on this analysis, the cycle index expression above can be written.

### Symmetric Groups

Given $n$ elements, the set of all permutations on them forms a group called the $n$-th symmetric group, denoted by $S_n$. It describes all the symmetry that these $n$ elements can possess. It is also the permutation representation of the action of these symmetry operations on the set of elements.

According to the analysis in [Permutations and Arrangements](../permutation.md#cycle-type-of-a-permutation), its cycle index is

$$
Z(S_n)=\sum_{\alpha_1+2\alpha_2+\cdots+n\alpha_n=n}\frac{t_1^{\alpha_1}t_2^{\alpha_2}\cdots t_n^{\alpha_n}}{1^{\alpha_1}2^{\alpha_2}\cdots n^{\alpha_n}\alpha_1!\alpha_2!\cdots\alpha_n!}.
$$

Here, the count of permutations of type $1^{\alpha_1}2^{\alpha_2}\cdots n^{\alpha_n}$ is used, which is

$$
\frac{n!}{1^{\alpha_1}2^{\alpha_2}\cdots n^{\alpha_n}\alpha_1!\alpha_2!\cdots\alpha_n!}.
$$

It satisfies the recurrence relation

$$
Z(S_n)=\frac1n\sum_{k=1}^nt_kZ(S_{n-k}),
$$

The starting point of the recurrence is $Z(S_0)=1$. The combinatorial meaning of this recurrence relation is that to construct an $n$-element permutation, one can first choose the length $k$ of the cycle containing point $n$, and then construct the permutation for the remaining $(n-k)$ elements.

Given a complete graph with $n$ vertices, its spatial symmetry group is exactly $S_n$. The cycle index of its action on the set of all vertices is given by $Z(S_n)$ above. However, its permutation representation on the set of all edges is different. For example, the size of the set is different; the total number of edges is $n(n-1)/2$. For the case of edges, additional analysis is required. A simple example is given here; for the general case, please refer to the exercises.

???+ example "Counting Unlabeled Simple Graphs"
    Calculate the number of unlabeled simple graphs with $4$ vertices.
    
    ??? example "Solution"
        This is equivalent to coloring the edges of a complete graph with $4$ vertices using two colors, requiring the number of essentially different colorings. The spatial symmetry group is $S_4$. Now we analyze the cycle index of its edge permutation group $S_4^{(2)}$. Let the four vertices be $a,b,c,d$, and number the six edges as $1=ab, 2=bc, 3=cd, 4=da, 5=ac, 6=bd$.
        
        -   Identity transformation ($1$ type): Edges also remain unchanged, so the corresponding monomial is $1\cdot t_1^6$;
        -   Swap two vertices ($6$ types): Suppose $a$ and $b$ are swapped. Then edges $1$ and $3$ remain unchanged, while edge $2$ and edge $5$ are swapped, and edge $4$ and edge $6$ are swapped. Thus, the corresponding monomial is $6t_1^2t_2^2$;
        -   Cycle three vertices ($8$ types): Suppose the cycle is $(abc)$. Then the edges $1, 2, 5$ between them cycle accordingly, and the edges $4, 6, 3$ connecting them to the fourth point $d$ also cycle accordingly. Thus, the corresponding monomial is $8t_3^2$;
        -   Swap two pairs of vertices ($3$ types): Suppose point $a$ and point $b$ are swapped, and point $c$ and point $d$ are swapped. Then edge $1$ and edge $3$ remain unchanged, while edge $2$ and edge $4$ are swapped, and edge $5$ and edge $6$ are swapped. Thus, the corresponding monomial is $3t_1^2t_2^2$;
        -   Cycle four vertices ($6$ types): Suppose the cycle is $(abcd)$. Then the edges $1, 2, 3, 4$ between adjacent vertices cycle accordingly, and the edges $5, 6$ between opposite vertices are swapped simultaneously. Thus, the corresponding monomial is $6t_2t_4$.
        
        Therefore, the cycle index of the edge permutation group is
        
        $$
        Z(S_4^{(2)})=\frac{1}{24}(t_1^6+9t_1^2t_2^2+8t_3^2+6t_2t_4).
        $$
        
        According to the Pólya Enumeration Theorem, the number of unlabeled simple graphs with $4$ vertices is
        
        $$
        \frac{2^6+9\times 2^4+8\times 2^2+6\times 2^2}{24} = 11.
        $$

### Polyhedral Group

A polyhedral group is the spatial symmetry group of a regular polyhedron. There are only five regular polyhedra: the tetrahedron, the cube, the octahedron, the dodecahedron, and the icosahedron. If we maintain the adjacency relations between vertices, edges, and faces and swap vertices with faces, we obtain the dual regular polyhedron. Among these, the tetrahedron is self-dual, the cube and octahedron are dual to each other, and the dodecahedron and icosahedron are dual to each other. Using this duality, we can simplify the discussion of their spatial symmetry groups.

Considering only the rotational operations possible in three-dimensional space, there are only three such spatial symmetry groups.

-   **Tetrahedral group**: The spatial symmetry group of a regular tetrahedron.

    -   Identity transformation;
    -   Rotations by $120^\circ$ and $240^\circ$ about the axis connecting a vertex and the center of the opposite face;
    -   Rotation by $180^\circ$ about the axis connecting the midpoints of opposite edges.

    There are a total of $1+2\times4+1\times3=12$ symmetry operations.

    The cycle indices of its corresponding permutation groups are as follows:

    -   Vertex and face permutation groups: $\dfrac1{12}\left(t_1^4+8t_1t_3+3t_2^2\right)$;
    -   Edge permutation group: $\dfrac1{12}\left(t_1^6+8t_3^2+3t_1^2t_2^2\right)$.

-   **Octahedral group**: The spatial symmetry group of a cube (and an octahedron).

    -   Identity transformation;
    -   Rotations by $120^\circ$ and $240^\circ$ about the axis connecting opposite vertices;
    -   Rotation by $180^\circ$ about the axis connecting the midpoints of opposite edges;
    -   Rotations by $90^\circ$, $180^\circ$, and $270^\circ$ about the axis connecting the centers of opposite faces.

    There are a total of $1+2\times 4+1\times 6+3\times 3=24$ symmetry operations.

    The cycle indices of its corresponding cube permutation groups are as follows:

    -   Vertex permutation group: $\dfrac{1}{24}\left(t_1^8+8t_1^2t_3^2+9t_2^4+6t_4^2\right)$;
    -   Edge permutation group: $\dfrac{1}{24}\left(t_1^{12}+8t_3^4+6t_1^2t_2^5+6t_4^3+3t_2^6\right)$;
    -   Face permutation group: $\dfrac{1}{24}\left(t_1^6+8t_3^2+6t_2^3+6t_1^2t_4+3t_1^2t_2^2\right)$.

    The permutation group for the regular octahedron is similar, except that the roles of vertices and faces are swapped.

-   **Icosahedral group**: The spatial symmetry group of a regular dodecahedron (and a regular icosahedron).

    -   Identity transformation;
    -   Rotations by $120^\circ$ and $240^\circ$ about the axis connecting opposite vertices;
    -   Rotation by $180^\circ$ about the axis connecting the midpoints of opposite edges;
    -   Rotations by $72^\circ$, $144^\circ$, $216^\circ$, and $288^\circ$ about the axis connecting the centers of opposite faces.

    There are a total of $1+2\times 10+1\times 15+4\times 6=60$ symmetry operations.

    The cycle indices of its corresponding dodecahedron permutation groups are as follows:

    -   Vertex permutation group: $\dfrac{1}{60}\left(t_1^{20}+20t_1^2t_3^6+15t_2^{10}+24t_5^4\right)$;
    -   Edge permutation group: $\dfrac{1}{60}\left(t_1^{30}+20t_3^{10}+15t_1^2t_2^{14}+24t_5^6\right)$;
    -   Face permutation group: $\dfrac{1}{60}\left(t_1^{12}+20t_3^4+15t_2^6+24t_1^2t_5^2\right)$.

    The permutation group for the regular icosahedron is similar, except that the roles of vertices and faces are swapped.

The cycle indices provided here are for permutation groups acting on individual objects such as vertices, edges, or faces. If you need to color different objects simultaneously, you must construct a joint cycle index.

## Practice Problems

### Coloring Problems

These problems only require analyzing the structure of the permutation group and applying the Pólya Enumeration Theorem.

-   [Luogu P4980 [Template] Polya Theorem](https://www.luogu.com.cn/problem/P4980)
-   [Luogu P2561 [AHOI2002] Black and White Tiles](https://www.luogu.com.cn/problem/P2561)
-   [TRANSP - Transposing is Fun](https://www.spoj.com/problems/TRANSP/)
-   [TRANSP2 - Transposing is Even More Fun](https://www.spoj.com/problems/TRANSP2/)
-   [Luogu P3307 [SDOI2013] Necklace](https://www.luogu.com.cn/problem/P3307)

When the available color combinations are restricted, you need to solve for the number of ways to color the rotations using knapsack DP or combinatorial methods.

-   [Luogu P1446 [HNOI2008] Cards](https://www.luogu.com.cn/problem/P1446)
-   [UVA10601 Cubes](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=1542)
-   [Luogu P4916 [MtOI2018] Magic Ring](https://www.luogu.com.cn/problem/P4916)

### Graph Enumeration

The Pólya Enumeration Theorem can be applied to [Graph Enumeration](../combinatorics/graph-enumeration.md) problems. The difficulty in these problems lies in enumerating the edge permutation group of the graph.

-   [SGU 282. Isomorphism](https://codeforces.com/problemsets/acmsguru/problem/99999/282)
-   [Luogu P4727 [HNOI2009] Graph Isomorphism Counting](https://www.luogu.com.cn/problem/P4727)
-   [Luogu P4128 [SHOI2006] Colored Graphs](https://www.luogu.com.cn/problem/P4128)

Another class of graph enumeration problems that can be solved using the Pólya Enumeration Theorem requires direct manipulation of generating functions.

-   [LOJ 6538 Alkane Counting (Enhanced Version)](https://loj.ac/p/6538)
-   [LOJ 6512 [Yali Training 2018] Alkane Counting](https://loj.ac/p/6512)
-   [Luogu P6597 Alkene Counting](https://www.luogu.com.cn/problem/P6597)
-   [Luogu P5818 [JSOI2011] Isomer Counting](https://www.luogu.com.cn/problem/P5818)

## References and Notes

-   [Pólya enumeration theorem - Wikipedia](https://en.wikipedia.org/wiki/P%C3%B3lya_enumeration_theorem)
-   [Notes on Pólya's Enumeration Theorem](https://www.diva-portal.org/smash/get/diva2:324594/FULLTEXT01.pdf)
-   [Cycle index - Wikipedia](https://en.wikipedia.org/wiki/Cycle_index)

[^perm-group]: Therefore, the spatial symmetry group $G$ can be represented as a permutation group on the set $X$, i.e., a subgroup of the symmetric group $S_X$.

[^g-act]: Strictly speaking, it is the action of the subgroup $\langle g\rangle\le G$.

[^dihedral-edge]: Unlike the case of cyclic groups, when $n$ is even, the permutation representations of these two groups are not the same: the flip operation about the axis passing through opposite vertices has a cycle type of $1^22^{k-1}$ on the vertex set, but $2^k$ on the edge set; the flip operation about the axis passing through the midpoints of opposite edges is exactly the opposite. However, the number of these two types of symmetry axes is the same, so the cycle index remains unchanged after summation.
