## Introduction

This article introduces data structures for storing simplest fractions and other related concepts. They are closely related to [Continued Fractions](./continued-fraction.md), can be used to solve a series of number-theoretic problems in competitive programming, and may appear as the implicit background of certain problems.

## Stern–Brocot Tree

The Stern–Brocot tree is an elegant structure for maintaining fractions that contains all distinct positive rational numbers. This structure was discovered independently by Moritz Stern in 1858 and Achille Brocot in 1861.

### Construction

#### Layer-by-Layer Construction

The Stern–Brocot tree can be obtained through the iterative construction of the $k$-th order Stern–Brocot sequence. The $0$-th order Stern–Brocot sequence consists of two simple fractions:

$$
\frac{0}{1},\ \frac{1}{0}.
$$

Strictly speaking, $\dfrac{1}{0}$ is not a rational fraction in the traditional sense, but can be understood as representing the simplest fraction for $\infty$.

In the $k$-th order Stern–Brocot sequence, inserting the mediant[^mediant] $\dfrac{a+c}{b+d}$ between any two adjacent fractions $\dfrac{a}{b}$ and $\dfrac{c}{d}$ yields the $(k+1)$-th order Stern–Brocot sequence. Although the definition of the mediant itself allows for fraction reduction, in the construction of the Stern–Brocot tree, one simply adds the numerators and denominators directly without worrying about reduction. Thus, Stern–Brocot sequences of all orders can be constructed iteratively. The results of the first few iterations are as follows:

$$
\begin{array}{ccccccccc}
&&&\dfrac{0}{1}, & \dfrac{1}{1}, & \dfrac{1}{0} &&&\\\\
&&\dfrac{0}{1}, & \dfrac{1}{2}, & \dfrac{1}{1}, & \dfrac{2}{1}, & \dfrac{1}{0} &&\\\\
\dfrac{0}{1}, & \dfrac{1}{3}, & \dfrac{1}{2}, & \dfrac{2}{3}, & \dfrac{1}{1}, & \dfrac{3}{2}, & \dfrac{2}{1}, & \dfrac{3}{1}, & \dfrac{1}{0}
\end{array}
$$

Connecting the newly added fractions from each iteration into a tree structure yields the Stern–Brocot tree, as shown in the figure below:

![](./images/stern-brocot-tree.svg)

The $k$-th order Stern–Brocot sequence, excluding its left and right endpoints, is the in-order traversal of the Stern–Brocot tree of depth $k-1$.

#### Triple Construction

Another equivalent construction method uses a triple

$$
\left(\dfrac{0}{1},\dfrac{1}{1},\dfrac{1}{0}\right)
$$

as the root node, and after each node

$$
\left(\dfrac{a}{b},\dfrac{p}{q},\dfrac{c}{d}\right)
$$

one respectively adds

$$
\left(\dfrac{a}{b},\dfrac{a+p}{b+q},\dfrac{p}{q}\right),\ \left(\dfrac{p}{q},\dfrac{p+c}{q+d},\dfrac{c}{d}\right)
$$

as its left and right child nodes to construct the entire Stern–Brocot tree. In the triple recorded by each node of the Stern–Brocot tree, the actual fraction stored is the middle fraction $\dfrac{p}{q}$ of the triple, while the two outer fractions $\dfrac{a}{b}$ and $\dfrac{c}{d}$ are fractions that appeared earlier. Moreover, considering the previous construction, one can see that the fraction $\dfrac{p}{q}$ is obtained precisely by inserting the mediant of $\dfrac{a}{b}$ and $\dfrac{c}{d}$.

#### Matrix Representation and the Stern–Brocot Number System

The triple construction implies that every node on the Stern–Brocot tree corresponds to a matrix

$$
S = \begin{pmatrix}
b & d\\
a & c
\end{pmatrix}.
$$

The root node of the Stern–Brocot tree is the identity matrix $I$, and moving to the left child or the right child corresponds to right-multiplying the current node matrix by the matrices

$$
L=\begin{pmatrix}
1 & 1 \\
0 & 1
\end{pmatrix},~
R=\begin{pmatrix}
1 & 0 \\
1 & 1
\end{pmatrix}.
$$

respectively. The actual fraction corresponding to each node is $f(S)=\dfrac{a+c}{b+d}$. The matrix $S$ of each node can be written as a product of a series of matrices $L$ and $R$, which can also be interpreted as a string formed by $L$ and $R$, representing the path from the root node to it. Uniquely representing all positive rational numbers as such strings can be seen as a representation of positive rational numbers, hence it is also called the **Stern–Brocot number system**.

#### Tree Construction Implementation

The tree construction algorithm simply needs to simulate the above process. Below is the code for performing an in-order traversal of the first $n$ levels of the Stern–Brocot tree.

???+ example "Tree Construction"
    === "C++"
        ```cpp
        // In-Order Transversal of Stern-Brocot Tree till Layer N.
        void build(int n, int a = 0, int b = 1, int c = 1, int d = 0, int level = 1) {
          if (level > n) return;  // Only first n layers.
          int x = a + c, y = b + d;
          build(n, a, b, x, y, level + 1);
          std::cout << x << '/' << y << ' ';  // Output the current fraction.
          build(n, x, y, c, d, level + 1);
        }
        ```
    
    === "Python"
        ```py
        # In-Order Transversal of Stern-Brocot Tree till Layer N.
        def build(n, a=0, b=1, c=1, d=0, level=1):
            if level > n:
                return
            x, y = a + c, b + d
            build(n, a, b, x, y, level + 1)
            print(f"{x}/{y}", end=" ")
            build(n, x, y, c, d, level + 1)

        ```

The time complexity of the tree construction algorithm is $O(2^n)$.

### Properties

Next, we discuss the properties of the Stern–Brocot tree. In short, the Stern–Brocot tree is a [Binary Search Tree](../../ds/bst.md) containing all positive simplest rational fractions. It is also a [Heap](../../ds/binary-heap.md) of numerators and denominators, and a [Cartesian Tree](../../ds/cartesian-tree.md) formed by pairs of denominators and numerators. If we consider the intervals formed by the left and right endpoints in the triple construction mentioned earlier, the Stern–Brocot tree can also be viewed as a [Segment Tree](../../ds/seg.md) over $[0,\infty]$. These statements can be derived from the following three fundamental properties:

#### Monotonicity

In the construction above, the fractions at each level are monotonically increasing. This can be proven by induction. Because if $\dfrac{a}{b} < \dfrac{c}{d}$, then it must hold that

$$
\dfrac{a}{b} < \dfrac{a+c}{b+d} < \dfrac{c}{d}.
$$

This can be derived by clearing the denominators of the inequality. The base case of the induction is $\dfrac{0}{1} < \dfrac{1}{0}$, for which monotonicity is also clearly true.

#### Irreducibility (Simplicity)

In the construction above, every fraction is in simplest form (reduced). This similarly requires an inductive proof that in the above construction, adjacent fractions $\dfrac{a}{b}$ and $\dfrac{c}{d}$ at every level satisfy the equation

$$
bc-ad = \det\begin{pmatrix}
b & d\\
a & c
\end{pmatrix} = 1.
$$

This holds trivially at the root node where it is the identity matrix. When moving downward, the matrices $L$ and $R$ multiplied have a determinant of $1$. According to the properties of [Determinants](../linear-algebra/determinant.md), it holds in the next level as well:

$$
\det\begin{pmatrix}b & b+d \\ a & a+c \end{pmatrix} = \det\begin{pmatrix}b+d & d \\ a+c & c\end{pmatrix} = 1.
$$

This is also obvious for the base cases $\dfrac{0}{1}$ and $\dfrac{1}{0}$. Thus, according to [Bézout's Identity](./bezouts.md), the numerator and denominator of every fraction must be coprime, meaning all fractions are in simplest form.

#### Completeness

Finally, we need to show that the Stern–Brocot tree includes all positive simplest fractions. Since the first two properties already show that the Stern–Brocot tree is a binary search tree, and any positive simplest fraction $\dfrac{p}{q}$ must lie between $\dfrac{0}{1}$ and $\dfrac{1}{0}$, the only possibility for the fraction $\dfrac{p}{q}$ not to exist in the binary search tree, according to the search method on BSTs, is that the search process is infinite. Below we will prove that for any positive rational number $\dfrac{p}{q}$, an infinite search process is impossible.

Let the lower bound of $\dfrac{p}{q}$ obtained during the search process be $\dfrac{a}{b}$, and the upper bound be $\dfrac{c}{d}$. The initial lower bound is $\dfrac{0}{1}$ and the initial upper bound is $\dfrac{1}{0}$, and subsequently the bounds are adjusted based on the comparison result between $\dfrac{a+c}{b+d}$ and $\dfrac{p}{q}$. If the search process were infinite, then in every step we would have

$$
\dfrac{a}{b} < \dfrac{p}{q} < \dfrac{c}{d},
$$

Then it must hold for all infinite steps that

$$
bp-aq \ge 1,\ cq-dp \ge 1.
$$

Multiplying the two inequalities by $(c+d)$ and $(a+b)$ respectively, we can obtain

$$
(c+d)(bp-aq) + (a+b)(cq-dp) \ge a+b+c+d.
$$

Using the previously established equation $bc-ad=1$, the above expression can be simplified to

$$
p+q \ge a+b+c+d.
$$

However, each time the search goes one level deeper, the right-hand side of the inequality strictly increases while the left-hand side remains constant, so the above condition cannot hold for an infinite number of steps. Therefore, the search process must terminate in a finite number of steps.

### Finding Fractions

In practical applications of the Stern–Brocot tree, it is often necessary to query the position of a given fraction in the tree.

#### Naive Algorithm

Because the Stern–Brocot tree is a binary search tree, the path from the root node to a given fraction can be determined simply by comparing the size relationship between the current fraction and the target fraction. Denoting moves to the left child and right child along the path as $L$ and $R$ respectively, each path corresponds to a string formed by $L$ and $R$, which is the representation of the rational number in the Stern–Brocot number system mentioned above. The process of finding the path to a certain rational number is equivalent to finding the representation of that rational number in the Stern–Brocot number system.

The implementation of the naive fraction-finding algorithm is as follows:

???+ example "Naive Fraction Finding"
    === "C++"
        ```cpp
        // Locate a given fraction in the Stern-Brocot tree.
        std::string find(int x, int y, int a = 0, int b = 1, int c = 1, int d = 0) {
          int m = a + c, n = b + d;
          if (x == m && y == n) return "";
          if (x * n < y * m) {
            return 'L' + find(x, y, a, b, m, n);
          } else {
            return 'R' + find(x, y, m, n, c, d);
          }
        }
        ```
    
    === "Python"
        ```python
        # Locate a given fraction in the Stern-Brocot tree.
        def find(x, y, a=0, b=1, c=1, d=0):
            m = a + c
            n = b + d
            if x == m and y == n:
                return ""
            if x * n < y * m:
                return "L" + find(x, y, a, b, m, n)
            else:
                return "R" + find(x, y, m, n, c, d)

        ```

The complexity of the algorithm is $O(p+q)$, making it impractical in competitive programming.

In the Stern–Brocot number system, every positive irrational number corresponds to a unique infinite string. This string can be constructed using the same algorithm. Each prefix of this infinite string corresponds to a rational simplest fraction. Arranging these simplest fractions in a sequence, the denominators of the fractions in the sequence are strictly increasing, and the limit of the sequence is that irrational number. Therefore, the Stern–Brocot tree can be used to find rational approximations of any precision for a given irrational number. However, it should be noted that the gap between this rational number sequence and the irrational number is not strictly decreasing. For the rigorous theory of rational approximation, one should refer to the [Diophantine Approximation](./continued-fraction.md#diophantine-approximation) section of the continued fraction page. When practically applying the Stern–Brocot tree to find the best approximation of a real number within a certain denominator range, one should finally pay attention to comparing the distances from the left and right interval endpoints to the real number.

#### Fast Algorithm

The naive fraction-finding algorithm is not efficient, but with simple optimization, an $O(\log(p+q))$ fast search algorithm can be obtained. The key to the optimization is to process consecutive $L$'s and $R$'s in batches.

If the target fraction $\dfrac{p}{q}$ falls between $\dfrac{a}{b}$ and $\dfrac{c}{d}$, then moving to the right for $t$ consecutive times keeps the right boundary unchanged while moving the left boundary to $\dfrac{a+tc}{b+td}$; conversely, moving to the left for $t$ consecutive times keeps the left boundary unchanged while moving the right boundary to $\dfrac{ta+c}{tb+d}$. Therefore, the number of right and left moves can be determined directly by $\dfrac{a+tc}{b+td}<\dfrac{p}{q}$ or $\dfrac{p}{q}<\dfrac{ta+c}{tb+d}$. Strict inequalities are used here because the algorithm moves the left and right endpoints, and the target fraction appears as the mediant of the final endpoints obtained.

???+ example "Fast Fraction Finding"
    === "C++"
        ```cpp
        // Locate a given fraction in the Stern-Brocot tree.
        auto find(int x, int y) {
          std::vector<std::pair<int, char>> res;
          int a = 0, b = 1, c = 1, d = 0;
          bool right = true;
          while (x != a + c || y != b + d) {
            if (right) {
              auto t = (b * x - a * y - 1) / (y * c - x * d);
              res.emplace_back(t, 'R');
              a += t * c;
              b += t * d;
            } else {
              auto t = (y * c - x * d - 1) / (b * x - a * y);
              res.emplace_back(t, 'L');
              c += t * a;
              d += t * b;
            }
            right ^= 1;
          }
          return res;
        }
        ```
    
    === "Python"
        ```python
        # Locate a given fraction in the Stern-Brocot tree.
        def find(x, y):
            res = []
            a, b, c, d = 0, 1, 1, 0
            right = True
            while x != a + c or y != b + d:
                if right:
                    t = (b * x - a * y - 1) // (y * c - x * d)
                    res.append((t, "R"))
                    a += t * c
                    b += t * d
                else:
                    t = (y * c - x * d - 1) // (b * x - a * y)
                    res.append((t, "L"))
                    c += t * a
                    d += t * b
                right ^= 1
            return res

        ```

The current search algorithm requires the fraction $\dfrac{p}{q}$ to be known. If the target fraction is unknown, it is often necessary to use exponential search or binary search for the number of moves each time we move right or left. In this case, the complexity of the fraction-finding algorithm is $O(\log^2(p+q))$.

#### Continued Fraction-Based Algorithm

For the case where the fraction is known, a simpler algorithm can be given using continued fractions. We may assume the first group of moves is to the right; if not, let the number of initial right moves be zero. Alternating right and left endpoint moves, we arrange the endpoint positions after each group of moves as follows:

$$
\dfrac{p_0}{q_0},~\dfrac{p_1}{q_1},~\dfrac{p_2}{q_2},~\cdots,~\dfrac{p_{n-2}}{q_{n-2}},~\dfrac{p_{n-1}}{q_{n-1}},~\dfrac{p_n}{q_n}.
$$

Here, even-indexed groups of moves are to the right, so they record the position of the left endpoint; odd-indexed groups of moves are to the left, so they record the position of the right endpoint. Prepending two endpoints to this sequence:

$$
\dfrac{p_{-2}}{q_{-2}}=\dfrac{0}{1},~\dfrac{p_{-1}}{q_{-1}}=\dfrac{1}{0}.
$$

Let the number of moves in the $k$-th group be $t_k$. According to the relationship between the number of moves and the endpoint positions obtained above, we know that

$$
\dfrac{p_k}{q_k} = \dfrac{t_kp_{k-1}+p_{k-2}}{t_kq_{k-1}+q_{k-2}}.
$$

According to the [recurrence relation](./continued-fraction.md#recurrence-relations) of continued fractions, we know that the endpoint

$$
\dfrac{p_k}{q_k} = [t_0,t_1,\cdots,t_k].
$$

The resulting continued fraction is

$$
\dfrac{p}{q} = \dfrac{p_n+p_{n-1}}{q_n+q_{n-1}} = [t_0,t_1,\cdots,t_{n-1},t_n,1].
$$

Therefore, in the [continued fraction representation](./continued-fraction.md#simple-continued-fractions) of the target fraction ending with a one, excluding the final one, the preceding terms encode the path from the root node to the current node on the Stern–Brocot tree. Among them, even-indexed terms (with indices starting from $0$) are edges to the right child, and odd-indexed terms are edges to the left child.

The continued fraction representation of a rational number can be obtained via the Euclidean algorithm, so the complexity of the fraction-finding algorithm based on continued fraction representation is $O(\log\min\{p,q\})$.

???+ example "Continued Fraction-Based Fraction Finding"
    === "C++"
        ```cpp
        // Locate a given fraction in the Stern-Brocot tree.
        auto find(int x, int y) {
          std::vector<std::pair<int, char>> res;
          bool right = true;
          while (y) {
            res.emplace_back(x / y, right ? 'R' : 'L');
            x %= y;
            std::swap(x, y);
            right ^= 1;
          }
          --res.back().first;
          return res;
        }
        ```
    
    === "Python"
        ```python
        # Locate a given fraction in the Stern-Brocot tree.
        def find(x, y):
            res = []
            right = True
            while y:
                res.append([x // y, ("R" if right else "L")])
                x, y = y, x % y
                right ^= 1
            res[-1][0] -= 1
            return res

        ```

Using the continued fraction representation, the parent and child nodes of a given node can be expressed simply. For a node $[t_0,t_1,\cdots,t_n,1]$, its parent node is the node that takes one fewer step along the final movement direction: when $t_n>1$, the parent node is $[t_0,t_1,\cdots,t_n - 1,1]$; otherwise, the parent node is $[t_0,t_1,\cdots,t_{n-1},1]$. Its two child nodes are $[t_0,t_1,\cdots,t_n+1,1]$ and $[t_0,t_1,\cdots,t_n,1,1]$ respectively; which of the two nodes is the left child and which is the right child needs to be determined based on the parity of $n$.

## Calkin–Wilf Tree

Another simpler structure for storing positive rational fractions is the Calkin–Wilf tree. It typically looks as follows:

![pic](./images/calkin-wilf-tree.svg)

The root node of the tree is $\dfrac{1}{1}$. Then, for a node containing the fraction $\dfrac{p}{q}$, its left and right children are $\dfrac{p}{p+q}$ and $\dfrac{p+q}{q}$ respectively. Similar to the Stern–Brocot tree, every fraction in it is in lowest terms, and all positive fractions in lowest terms are included exactly once each.

### Relationship with Continued Fractions

Unlike the Stern–Brocot tree, the Calkin–Wilf tree is not a binary search tree, and therefore cannot be used for binary search on rational numbers.

In the Calkin–Wilf tree, when $p>q$, the parent of the fraction $\dfrac{p}{q}$ is $\dfrac{p-q}{q}$; when $p<q$, the parent is $\dfrac{p}{q-p}$. For the first case, starting from $\dfrac{p}{q}$, it is the right child of its parent, and one can continuously move upward along the right side of parents until the numerator is no longer greater than the denominator. At this point, the fraction stored at the node is $\dfrac{p\bmod q}{q}$, and the number of moves in this group is $\left\lfloor\dfrac{p}{q}\right\rfloor$. For the second case, it is the left child of its parent, and one can continuously move upward along the left side of parents until the denominator is no longer greater than the numerator. At this point, the fraction stored at the node is $\dfrac{p}{q\bmod p}$, and the number of moves in this group is $\left\lfloor\dfrac{q}{p}\right\rfloor$.

Using the language of continued fractions, suppose the current node stores a remainder $s_k$ of some continued fraction. Moving upward along the right side of parents for $\lfloor s_k\rfloor$ times leads to the fraction $\dfrac{1}{s_{k+1}}$, and subsequently moving along the left side of parents for $\lfloor s_{k+1}\rfloor$ times leads to $s_{k+2}$. Therefore, the path starting from the node $s_0=\dfrac{p}{q}$ upward to the root node $\dfrac{1}{1}$ is encoded by the continued fraction $[t_0,t_1,\cdots,t_n,1]$: excluding the final $1$, even-indexed terms (with indices starting from $0$) represent the number of moves along the right side of parents, and odd-indexed terms represent the number of moves along the left side of parents.

For the node containing the fraction $\dfrac{p}{q}=[t_0,t_1,\cdots,t_n,1]$, its parent has the following representations:

1.  When $t_0>0$, its parent is $\dfrac{p-q}{q}=[t_0 - 1, t_1, \cdots, t_n,1]$;
2.  When $t_0=0$ and $t_1>1$, its parent is $\dfrac{p}{q-p} = [0, t_1 - 1, t_2, \cdots, t_n,1]$;
3.  When $t_0=0$ and $t_1=1$, its parent is $\dfrac{p}{q-p} = [t_2, t_3, \cdots, t_n,1]$.

Conversely, its children are $\dfrac{p+q}{q}=[t_0+1,t_1,\cdots,t_n,1]$ and $\dfrac{p}{p+q}=[0,1,t_0,t_1,\cdots,t_n,1]$ respectively. For the continued fraction representation of the second child, when $t_0=0$, it should be understood as $[0,1+t_1,t_2,\cdots,t_n,1]$.

### Relationship with the Stern–Brocot Tree

Similarly establishing a connection with continued fractions, the nodes along a path in the Stern–Brocot tree exhibit a recursive relation of convergents, whereas the nodes along a path in the Calkin–Wilf tree exhibit a recursive relation of remainders. The continued fraction representation of a given fraction is unique; hence, the encoding of its path to the root node in the Calkin–Wilf tree is identical to the encoding of the path from the root node to it in the Stern–Brocot tree. However, because the directions of the paths are opposite, although the fractions stored at the same level of the Stern–Brocot tree and the Calkin–Wilf tree are the same, their positions are different.

If we perform a [Breadth-First Search](../../graph/bfs.md) on both trees respectively and number the nodes sequentially starting from the root node as $1$, then the left and right children of a node with number $v$ are $2v$ and $2v+1$ respectively. Viewed from the binary representation of the number, excluding the leading $1$, each $1$ from most significant to least significant bit indicates moving to the right child, and each $0$ indicates moving to the left child. In the Calkin–Wilf tree, the node number of the rational number represented by the continued fraction $[t_0,t_1,\cdots,t_n,1]$ is

$$
1\cdots \underbrace{0\cdots 0}_{t_3}\underbrace{1\cdots 1}_{t_2}\underbrace{0\cdots 0}_{t_1}\underbrace{1\cdots 1}_{t_0}.
$$

Correspondingly, in the Stern–Brocot tree, the node number of the rational number represented by the continued fraction $[t_0,t_1,\cdots,t_n,1]$ is

$$
1\underbrace{1\cdots 1}_{t_0}\underbrace{0\cdots 0}_{t_1}\underbrace{1\cdots 1}_{t_2}\underbrace{0\cdots 0}_{t_3}\cdots.
$$

Dropping the initial $1$, the remaining binary bits forming the number are precisely the numbers of the vertices at the same level from left to right (starting from $0$). The derivation here shows that the arrangement of fractions at the same level in the Stern–Brocot tree and the Calkin–Wilf tree are bit-reversal permutations of each other, which is the permutation on $0\sim (2^k-1)$ obtained by reversing the binary bits of the index (padded with a leading $0$).

Because of this, nodes on the Stern–Brocot tree are sometimes numbered according to their corresponding node numbers on the Calkin–Wilf tree. The resulting numbering is shown in the figure below:

![pic](./images/stern-brocot-index.svg)

This numbering can be constructed recursively: the root node is numbered $1$, and each time we move to the left child, the leading $1$ of the number is replaced by $10$, while moving to the right child replaces the leading $1$ of the number with $11$. Reading this number from right to left yields the path from the root node to that node.

### Stern Diatomic Sequence

Listing all fractions in the Calkin–Wilf tree ordered by their breadth-first search numbering, or listing all fractions in the Stern–Brocot tree ordered by the numbering shown in the figure above, yields the following sequence:

$$
\dfrac{1}{1},~\dfrac{1}{2},~\dfrac{2}{1},~\dfrac{1}{3},~\dfrac{3}{2},~\dfrac{2}{3},~\dfrac{3}{1},~\dfrac{1}{4},~\dfrac{4}{3},~\dfrac{3}{5},~\dfrac{5}{2},\cdots.
$$

Using the construction process of the Calkin–Wilf tree, it can be proven that for any two adjacent fractions in this sequence, the denominator of the first is necessarily equal to the numerator of the second. Listing the numerators alone yields the Stern diatomic sequence ([OEIS A002487](https://oeis.org/A002487)), also known as the Stern–Brocot sequence. The numbering of the above sequence starts from $1$, with the $0$-th number additionally defined as $0$.

Let $a_n$ be the $n$-th number in the Stern diatomic sequence; then it satisfies the following recurrence relation:

$$
\begin{aligned}
a_{2n} &= a_n,\\
a_{2n+1} &= a_n + a_{n+1}. 
\end{aligned}
$$

The base cases of the recursion are $a_0=0$ and $a_1=1$. To find the value of $a_n$ in the Stern diatomic sequence, directly using the recurrence relation has a time complexity of $O(\log^2n)$, which is not optimal. A better approach is to treat it as the numerator of the fraction with number $n$ in the Calkin–Wilf tree and solve it using the continued-fraction-based recurrence relation described above, which reduces the time complexity to $O(\log n)$.

## Farey Sequence

The Farey sequence shares extremely similar characteristics with the Stern–Brocot tree. Denote the **Farey sequence of order $n$** as $F_n$. It represents the sequence formed by all fractions in lowest terms between $[0,1]$ whose denominators are less than or equal to $n$, arranged in ascending order of their values:

$$
\begin{array}{lllllllllllll}
F_1=\bigg\{&\dfrac{0}{1},&&&&&&&&&&\dfrac{1}{1}&\bigg\}\\\\
F_2=\bigg\{&\dfrac{0}{1},&&&&&\dfrac{1}{2},&&&&&\dfrac{1}{1}&\bigg\}\\\\
F_3=\bigg\{&\dfrac{0}{1},&&&\dfrac{1}{3},&&\dfrac{1}{2},&&\dfrac{2}{3},&&&\dfrac{1}{1}&\bigg\}\\\\
F_4=\bigg\{&\dfrac{0}{1},&&\dfrac{1}{4},&\dfrac{1}{3},&&\dfrac{1}{2},&&\dfrac{2}{3},&\dfrac{3}{4},&&\dfrac{1}{1}&\bigg\}\\\\
F_5=\bigg\{&\dfrac{0}{1},&\dfrac{1}{5},&\dfrac{1}{4},&\dfrac{1}{3},&\dfrac{2}{5},&\dfrac{1}{2},&\dfrac{3}{5},&\dfrac{2}{3},&\dfrac{3}{4},&\dfrac{4}{5},&\dfrac{1}{1}&\bigg\}
\end{array}
$$

According to the definition of the Farey sequence, it naturally satisfies monotonicity, irreducibility (being in lowest terms), and completeness. As shown above, the newly added fractions in $F_k$ compared to $F_{k-1}$ are always the mediants of adjacent fractions in $F_{k-1}$.

The algorithm for constructing the Stern–Brocot tree mentioned above is equally applicable to constructing the Farey sequence. Since the Stern–Brocot tree includes all fractions in lowest terms, modifying the boundary conditions to restrict the denominator yields the code for constructing the Farey sequence. The $n$-th order Farey sequence $F_n$ can be viewed as a subsequence of the $n$-th order Stern–Brocot sequence.

???+ example "Constructing the Farey Sequence"
    === "C++"
        ```cpp
        // Farey Sequence of Order N.
        void build(int n, int a = 0, int b = 1, int c = 1, int d = 1,
                   bool init = true) {
          int x = a + c, y = b + d;
          if (y > n) return;              // Only first n layers.
          if (init) std::cout << "0/1 ";  // Output 0/1;
          build(n, a, b, x, y, false);
          std::cout << x << '/' << y << ' ';  // Output the current fraction.
          build(n, x, y, c, d, false);
          if (init) std::cout << "1/1 ";  // Output 1/1;
        }
        ```
    
    === "Python"
        ```python
        # Farey Sequence of Order N.
        def build(n, a=0, b=1, c=1, d=1, init=True):
            x, y = a + c, b + d
            if y > n:
                return
            if init:
                print("0/1", end=" ")
            build(n, a, b, x, y, False)
            print(f"{x}/{y}", end=" ")
            build(n, x, y, c, d, False)
            if init:
                print("1/1", end=" ")

        ```

The time complexity of directly constructing the Farey sequence is $O(|F_n|)=O(n^2)$.

### Sequence Length and Fraction Lookup

The length of the Farey sequence can be computed recursively. Compared to $F_{n-1}$, the additional fractions in the sequence $F_n$ all have a denominator of $n$, and their numerators are no greater than $n$ and coprime to $n$. Therefore, we have:

$$
\begin{aligned}
|F_n| &= |F_{n-1}| + \varphi(n) = 1 + \sum_{k=1}^n\varphi(k).
\end{aligned}
$$

Here, $\varphi(n)$ is [Euler's totient function](./euler-totient.md). Using a [linear sieve](./sieve.md#sieving-eulers-totient-function), this formula can be computed in $O(n)$ time, while using [Jejiao Sieve (Du's Sieve)](./hyperbola.md#dus-sieve) can reduce the time complexity to $O(n^{2/3})$.

More commonly than directly finding the length of the sequence, one needs to find the rank (index) of a specific fraction $r=\dfrac{p}{q}$ in the sequence $F_n$. This is equivalent to evaluating

$$
1 + \sum_{k = 1}^n\sum_{i=1}^{\lfloor rk\rfloor}[i\perp k] = 1 + \sum_{d=1}^n\mu(d)\sum_{j=1}^{\lfloor n/d\rfloor}\lfloor rj\rfloor.
$$

To obtain the right-hand side, [Möbius inversion](./mobius.md) is applied. Combining a linear sieve and enumerating divisors achieves $O(n)$ preprocessing and $O(n\log n)$ per query; combining Du's Sieve and the [binary GCD / Euclidean-like algorithm](./euclidean.md) achieves $O(n^{2/3})$ preprocessing and $O(\sqrt n\log n)$ per query.

Conversely, given the rank to find the fraction, one needs to perform a binary search on real numbers in $[0,1]$, or perform a [binary search on the Stern–Brocot tree](#fast-algorithm). The former may be subject to floating-point precision limits, with $O(\log V)$ queries for the fraction rank, where $V$ is the precision range; the latter is not limited by floating-point precision, but requires $O(\log^2n)$ queries for the fraction rank.

### Farey Neighbors

If the fractions $\dfrac{a}{b}$ and $\dfrac{c}{d}$ are adjacent in some Farey sequence, they are called **Farey neighbors**, or a **Farey pair**.

Let $\dfrac{a}{b}<\dfrac{c}{d}$. From the construction process of Farey sequences, the later-added fraction between two adjacent fractions must be the mediant of the other fraction and its previous neighbor. Therefore, Farey neighbors are also adjacent in some order of the Stern–Brocot sequence. According to the conclusion proved in [Simplicity](#irreducibility-simplicity), we must also have

$$
bc-ad=1.
$$

Conversely, this is also a sufficient condition for two reduced proper fractions to become Farey neighbors. We now explain this. Without loss of generality, assume $\dfrac{a}{b}$ is the fraction with the larger denominator between the two, so both fractions will appear in $F_b$. Let $\dfrac{e}{f}$ be the item immediately to the right of $\dfrac{a}{b}$ in the sequence $F_b$. Following the necessity already established, we have $be-af=1$. However, the [Linear Congruence Equation](./linear-equation.md) $bx-ay=1$ has only one set of positive integer solutions with $y\le b$, hence we must have $(e,f)=(c,d)$.

In fact, because the next reduced fraction that will appear between the two must be $\dfrac{a+c}{b+d}$, $\dfrac{a}{b}$ and $\dfrac{c}{d}$ remain adjacent in all Farey sequences from order $\max\{b,d\}$ up to order $(b+d-1)$.

The Farey neighbor relationships for denominators not exceeding $9$ are illustrated in the figure below:

![](./images/farey-diagram-ford-circle.svg)

The circles in the figure are called [Ford Circles](https://en.wikipedia.org/wiki/Ford_circle): for each reduced fraction $\dfrac{p}{q}$ in $[0,1]$, a circle is drawn with center $\left(\dfrac{p}{q},\dfrac{1}{2q^2}\right)$ and radius $\dfrac{1}{2q^2}$. The figure illustrates that the Ford circles corresponding to any two fractions can only be tangent or disjoint, and two circles are tangent if and only if the two fractions are Farey neighbors. Moreover, for any two tangent circles in the figure, there always exists a unique third circle that is tangent to both. The fraction corresponding to this third circle is the mediant of the fractions corresponding to the two circles.

To verify that tangent circles always correspond to Farey neighbors, we can directly compute the distance between the two centers:

$$
\left(\dfrac{a}{b}-\dfrac{c}{d}\right)^2 + \left(\dfrac{1}{2b^2}-\dfrac{1}{2d^2}\right)^2 = \left(\dfrac{1}{2b^2}+\dfrac{1}{2d^2}\right)^2+\frac{(bc-ad)^2-1}{b^2d^2}.
$$

Since the two reduced fractions are not equal, $|bc-ad|\ge 1$, so the two circles can only be tangent or disjoint. Moreover, the two circles are tangent if and only if $|bc-ad|=1$, which is equivalent to the two fractions being Farey neighbors.

Finally, we want to count the number of Farey neighbors. Except for $\left(\dfrac{0}{1},\dfrac{1}{1}\right)$, all other Farey neighbors have distinct denominators. Without loss of generality, let $\dfrac{p}{q}$ be the one with the larger denominator, then the other fraction can be solved from the linear Diophantine equation

$$
qx-py=\pm 1
$$

Each of the two equations has a unique set of positive integer solutions satisfying $y<q$, corresponding to the neighbors on the left and right sides of $\dfrac{p}{q}$ respectively. Thus, every proper fraction in $(0,1)$ has two Farey neighbors with denominators smaller than its own denominator. Together with $\dfrac{0}{1}$ and $\dfrac{1}{1}$, this shows that there are a total of $(2|F_n|-3)$ pairs of Farey neighbors in the sequence $F_n$.

Of course, the fraction $\dfrac{a}{b}<\dfrac{c}{d}$ found in this process are precisely its left and right neighbors when $\dfrac{p}{q}$ is inserted into the sequence. Therefore, they are inherently Farey neighbors and $\dfrac{p}{q}$ is their mediant. Let $\dfrac{p}{q}=[t_0,t_1,\cdots,t_n,1]$, then these two Farey neighbors with smaller denominators are $[t_0,t_1,\cdots,t_n]$ and $[t_0,t_1,\cdots,t_{n-1}]$ respectively.

To compute other Farey neighbors of the current fraction $\dfrac{p}{q}$, we only need to use the [Extended Euclidean Algorithm](./bezouts.md#case-of-two-variables) to find all solutions meeting the conditions.

### Recurrence Relation

The Farey sequence has a concise recurrence relation, which allows us to sequentially find all fractions of the $n$-th Farey sequence from left to right.

First, the preceding analysis points out that in $F_n$, the newly added item $\dfrac{p}{n}$ is always the mediant of its left and right neighboring fractions. In fact, this relation holds for all fractions in $F_n$ (except the endpoints). Let $\dfrac{a}{b}<\dfrac{p}{q}<\dfrac{c}{d}$. According to the necessary and sufficient condition for Farey neighbors, we always have

$$
bp-aq = 1 = cq-dp \iff \frac{p}{q} = \dfrac{a+c}{b+d}.
$$

However, for the general case, the fraction $\dfrac{a+c}{b+d}$ might need to be reduced.

Using this observation, we can construct the following recurrence relation. Suppose $\dfrac{a}{b}$ and $\dfrac{p}{q}$ are known, and we want to find the value of the third fraction $\dfrac{c}{d}$. At this point, there exists a $k$ such that

$$
a+c = kp,\ b+d=kq
$$

holds. Since the difference

$$
\frac{kp-a}{kq-b} - \dfrac{p}{q} = \dfrac{bp-aq}{q(kq-b)} = \dfrac{1}{q(kq-b)}
$$

decreases as $k$ increases, and the fraction closest to $\dfrac{p}{q}$ should be the one among all fractions satisfying $kq-b\le n$ that minimizes this difference, we must have

$$
k = \left\lfloor\dfrac{n+b}{q}\right\rfloor.
$$

It can be verified that the fraction obtained this way is guaranteed to be in $F_n$. Therefore, the numerators and denominators of the fractions in $F_n$ satisfy the recurrence relation:

$$
\begin{aligned}
p_k &= \left\lfloor\frac{n + q_{k-2}}{q_{k-1}}\right\rfloor p_{k-1} - p_{k-2},\\
q_k &= \left\lfloor\frac{n + q_{k-2}}{q_{k-1}}\right\rfloor q_{k-1} - q_{k-2}.
\end{aligned}
$$

The base cases for the recurrence are $(p_0,q_0)=(0,1)$ and $(p_1,q_1)=(1,n)$.

## Practice Problems

Problems themed around the background of this article:

-   [LOJ 6685. Maze](https://loj.ac/p/6685)
-   [UVa 10077. The Stern-Brocot Number System](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=33&page=show_problem&problem=1018)
-   [Luogu P8058. \[BalkanOI2003\] Farey Sequence](https://www.luogu.com.cn/problem/P8058)
-   [UVa 12995. Farey Sequence](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=862&page=show_problem&problem=4878)
-   [UVa 10408. Farey Sequences](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=16&page=show_problem&problem=1349)
-   [UVa 12438. Farey Polygon](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=279&page=show_problem&problem=3869)
-   [AtCoder ARC123F. Insert Addition](https://atcoder.jp/contests/arc123/tasks/arc123_f)

Problems requiring binary search on the Stern–Brocot Tree:

-   [AtCoder ABC333G. Nearest Fraction](https://atcoder.jp/contests/abc333/tasks/abc333_g)
-   [SPOJ DIVCNT1 - Counting Divisors](https://www.spoj.com/problems/DIVCNT1/)
-   [SPOJ AFS3 - Amazing Factor Sequence (hard)](https://www.spoj.com/problems/AFS3/)

## References and Notes

-   [Stern–Brocot tree - Wikipedia](https://en.wikipedia.org/wiki/Stern%E2%80%93Brocot_tree)
-   [Calkin–Wilf tree - Wikipedia](https://en.wikipedia.org/wiki/Calkin%E2%80%93Wilf_tree)
-   [Farey sequence - Wikipedia](https://en.wikipedia.org/wiki/Farey_sequence)

**Some parts of this page are translated from the blog posts [The Stern-Brocot Tree. Farey Series](http://e-maxx.ru/algo/stern_brocot_farey) and its English translation [The Stern-Brocot Tree and Farey Sequences](https://cp-algorithms.com/others/stern_brocot_tree_farey_sequences.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0. Other parts of this page are translated from the blog post [Continued fractions](https://cp-algorithms.com/algebra/continued-fractions.html) under the CC-BY-SA 4.0 license. Modifications have been made.**

[^mediant]: The translation of the term is taken from Section 4.5 of *Concrete Mathematics* translated by Zhang Mingyao and Zhang Fan.
