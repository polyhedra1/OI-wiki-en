## Introduction

Catalan numbers frequently appear in various counting problems. The Belgian mathematician Eugène Charles Catalan discovered this sequence in 1958 while studying the counting of bracket sequences, and it is named after him. The Qing Dynasty mathematician Mingantu had already discovered this sequence as early as the 1730s.

Catalan numbers satisfy the following recurrence relation:

$$
C_n = \begin{cases}
1, & n = 0, \\
\sum_{i=0}^{n-1} C_{i}C_{n-1-i}, & n > 0.
\end{cases}\tag{1}
$$

The first few terms of the sequence are: ([OEIS: A000108](https://oeis.org/A000108), indices starting from $0$)

$$
1,1,2,5,14,42,132,429,1430,\ldots
$$

## Applications

The recurrence relation of the Catalan number $C_n$ has a natural recursive structure: a counting problem $C_n$ of size $n$ can be split into two subproblems of sizes $i$ and $(n-1-i)$ by enumerating the split point. This recurrence relation makes Catalan numbers appear widely in various problems with similar recursive structures.

-   **Path Counting Problem**: There is a grid of size $n \times n$, with the bottom-left corner at $(0, 0)$ and the top-right corner at $(n, n)$. Starting from the bottom-left corner, you can only move one unit to the right or one unit up at each step. The total number of paths to the top-right corner that do not go above the diagonal $y=x$ (but can touch it) is $C_n$.

    ??? note "Proof"
        Let the number of solutions be $T_n$. Consider the case $n \ge 2$. Let the **first** point where the path touches the diagonal $y=x$ be $(k,k)~(k \in [1,n])$. Consider the paths from $(0,0)$ to $(k,k)$ that **do not touch the diagonal** except at the start and end points.
        
        ![catalan2](./images/catalan-2.svg)
        
        As shown in the figure, the first step of these paths must be to the right, from $(0,0)$ to $(1,0)$; the last step must be upward, from $(k,k-1)$ to $(k,k)$. Therefore, these paths are paths from $(1,0)$ to $(k,k-1)$ that do not cross the line $y=x-1$, and the number of such paths is $T_{k-1}$. Meanwhile, the number of valid paths from $(k,k)$ to $(n,n)$ is $T_{n-k}$. According to the multiplication principle, the number of paths that first touch the diagonal at $(k,k)$ is $T_{k-1} T_{n-k}$. Enumerating all possibilities for $k$, the total number of valid paths is
        
        $$
        T_n = \sum_{k=1}^n T_{k-1}T_{n-k}.
        $$
        
        By substituting $k=i+1$, we can see that this is the recurrence relation for Catalan numbers. Since $T_0=1$, we have $T_n = C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

-   **Non-intersecting Chords in a Circle**: Given $2n$ points on a circle, the number of ways to connect these points in pairs such that the resulting $n$ chords do not intersect is $C_n$.

    ??? note "Proof"
        Let $T_n$ be the number of solutions for $2n$ points. Label the $2n$ points clockwise as $1, 2, \ldots, 2n$. Since the chords do not intersect, point $1$ can only be connected to an even-numbered point; otherwise, the odd number of points between them cannot be paired up without crossing the line connecting the two points. If $1$ is connected to $2k~(k\in[1,n])$, there are $2k-2$ points on the left and $2n-2k$ points on the right. By the multiplication principle, the number of such solutions is $T_{k-1}T_{n-k}$. Therefore, enumerating $k$, we have $T_n = \sum_{k=1}^n T_{k-1} T_{n-k}$. Letting $k=i+1$, we obtain the recurrence relation for Catalan numbers. Since $T_0=1$, we have $T_n=C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

-   **Triangulation Counting Problem**: The number of ways to divide a convex $(n+2)$-sided polygon into triangular regions such that the diagonals do not intersect is $C_n$.

    ??? note "Proof"
        Let $T_n$ be the number of ways to triangulate an $(n+2)$-sided polygon. First, select an edge $(1, n+2)$ as the base edge. It must belong to a triangle; let the third vertex of this triangle be $k~(k\in[2,n+1])$. Thus, the original convex polygon is divided into three parts:
        
        -   Triangle $(1, k, n+2)$.
        -   A $k$-sided polygon with vertices $1 \sim k$.
        -   An $(n+3-k)$-sided polygon with vertices $k \sim (n+2)$.
        
        The latter two parts are subproblems, so we have the recurrence relation
        
        $$
        T_n = \sum_{k=2}^{n+1} T_{k-2}T_{n+1-k}.
        $$
        
        Letting $k=i+2$, we obtain the Catalan recurrence relation. Since $T_0=T_1=1$, we have $T_n=C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

-   **Binary Tree Counting Problem**: The number of distinct binary trees with $n$ nodes is $C_n$. Equivalently, the number of distinct full binary trees with $n$ non-leaf nodes is $C_n$.

    ??? note "Proof"
        Let $T_n$ be the number of binary trees with $n$ nodes. Pick a root node and enumerate the sizes of the left and right subtrees. If the left subtree has size $i\in[0,n-1]$, the right subtree has size $(n-1-i)$. Both subtrees are subproblems, so we have the recurrence relation
        
        $$
        T_n = \sum_{i=0}^{n-1}T_iT_{n-1-i}.
        $$
        
        This is the Catalan recurrence relation. Since $T_0=T_1=1$, we have $T_n=C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

-   **Bracket Sequence Counting Problem**: The number of valid bracket sequences formed by $n$ pairs of brackets is $C_n$.

    ??? note "Proof"
        Relate this to the path counting problem. Treat an opening bracket as an upward step and a closing bracket as a rightward step. A valid bracket sequence means that at any position, the number of opening brackets is not less than the number of closing brackets. This is equivalent to the path counting problem where, at any moment, the number of upward steps is not less than the number of rightward steps. Therefore, there is a bijection between valid bracket sequences and valid paths. The number of valid bracket sequences is also $C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

-   **Stack Permutation Counting Problem**: Given an input sequence $1, 2, 3, \ldots, n$ for a stack (of infinite capacity), the number of valid output sequences is $C_n$.

    ??? note "Proof"
        Relate this to the bracket sequence counting problem. Treat pushing onto the stack as an opening bracket and popping from the stack as a closing bracket. At any moment, the number of pushes is not less than the number of pops. Therefore, there is a bijection between valid output sequences and valid bracket sequences. The number of valid output sequences is also $C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

-   **Sequence Counting Problem**: In a sequence $a_1, a_2, \ldots, a_{2n}$ consisting of $n$ $+1$s and $n$ $-1$s, the number of sequences where the partial sums satisfy $a_1+a_2+ \ldots +a_k \geq 0~(k=1,2,3, \ldots ,2n)$ is $C_n$.

    ??? note "Proof"
        Relate this to the bracket sequence counting problem. Treat $+1$ as an opening bracket and $-1$ as a closing bracket. At any moment, the number of $+1$s is not less than the number of $-1$s. Therefore, there is a bijection between valid sequences and valid bracket sequences. The number of valid sequences is also $C_n$.

    <!-- To make bot happy. Do NOT delete this line. -->

Although this recurrence relation is widely applicable, direct calculation has high complexity, so we need to find simpler formulas.

## Common Forms

Catalan numbers have the following common expressions:

$$
C_n = \frac{1}{n+1}\binom{2n}{n} = \dfrac{(2n)!}{n!(n+1)!},~ n\ge 0. \tag{2}
$$

$$
C_n = \binom{2n}{n} - \binom{2n}{n+1},~n \ge 0. \tag{3}
$$

$$
C_n = \frac{(4n-2)}{n+1}C_{n-1},~ n > 0,~ C_0 = 1. \tag{4}
$$

These forms of Catalan numbers can be calculated efficiently: the first two convert the problem into calculations of factorials and combinations, while the third provides a recurrence formula for sequential calculation.

For these three common forms, this article provides two methods of proof.

### Algebraic Derivation

There are two steps to deriving the above expressions for Catalan numbers using algebraic methods. First, verify that the three forms are equivalent.

??? note "Proof that expressions $(2)\sim(4)$ are equivalent"
    We only need to prove that expression $(3)$ can be converted into the factorial form in expression $(2)$:
    
    $$
    \begin{aligned}
    C_n &= \binom{2n}{n} - \binom{2n}{n+1} \\
    &= \frac{(2n)!}{n!n!} - \frac{(2n)!}{(n-1)!(n+1)!} \\
    &= \frac{(2n)!}{n!n!}\left(1 - \frac{n!}{(n-1)!(n+1)}\right) \\
    &= \frac{(2n)!}{n!n!}\left(1- \frac{n}{n+1}\right) \\
    &= \dfrac{(2n)!}{n!(n+1)!}.
    \end{aligned}
    $$
    
    And that expression $(4)$ can also be converted into the factorial form in expression $(2)$:
    
    $$
    C_n = \prod_{i=1}^n\frac{(4i-2)}{i+1} = \prod_{i=1}^n\frac{2i(2i-1)}{i(i+1)} = \dfrac{(2n)!}{n!(n+1)!}.
    $$
    
    Therefore, the three expressions are equivalent.

Next, verify that these forms are indeed solutions to the Catalan recurrence formula. To do this, consider using the generating function method to directly solve for the solution to recurrence formula $(1)$.

??? note "Solving recurrence formula $(1)$ using generating functions"
    Consider the ordinary generating function for Catalan numbers $C(x)=\sum_{n=0}^{\infty}C_nx^n$. Since the recurrence relation of Catalan numbers is similar to a convolution, consider constructing an equation for $C(x)$ using convolution:
    
    $$
    \begin{aligned}
    C(x)&=\sum_{n=0}^{\infty}C_nx^n\\
    &=1+\sum_{n=1}^{\infty}\left(\sum_{i=0}^{n-1}C_iC_{n-i-1}\right)x^{n}\\
    &=1+x\sum_{n=1}^{\infty}\sum_{i=0}^{n-1}C_ix^iC_{n-i-1}x^{n-i-1}\\
    &=1+x\sum_{i=0}^{\infty}C_ix^i\sum_{j=0}^{\infty}C_jx^j\\
    &=1+xC^2(x).
    \end{aligned}
    $$
    
    where the second-to-last equality swaps the order of summation and lets $j=n-1-i$. Thus, we solve:
    
    $$
    C(x)=\dfrac{1\pm \sqrt{1-4x}}{2x} = \frac{2}{1\mp \sqrt{1-4x}}.
    $$
    
    From the initial condition $C_0=1$, we know $C(0)=1$. Substituting and checking, we find the only feasible solution is
    
    $$
    C(x) = \dfrac{1- \sqrt{1-4x}}{2x}.
    $$
    
    Next, we need to expand this into a power series. Using the [power series expansion](../poly/intro.md#common-power-series-expansions) of $(1+x)^a$, we know:
    
    $$
    \sqrt{1-4x} = \sum_{n=0}^{\infty} \dfrac{\left(\frac{1}{2}\right)_{-n}}{n!}(-4x)^n,
    $$
    
    where $\left(\dfrac{1}{2}\right)_{-n}$ is the falling factorial power:
    
    $$
    \begin{aligned}
    \left(\frac{1}{2}\right)_{-n} &= \prod_{k=0}^{n-1}\left(\dfrac{1}{2}-k\right) = \dfrac{1}{2^n}\prod_{k=1}^{n-1}(1-2k) = \dfrac{(-1)^{n-1}}{2^n}\prod_{k=1}^{n-1}(2k-1)\\
    &= \dfrac{(-1)^{n-1}}{2^{2n-1}}\prod_{k=1}^{n-1}\dfrac{(2k-1)2k}{k} = \dfrac{(-1)^{n-1}}{2^{2n-1}}\dfrac{(2n-2)!}{(n-1)!}.
    \end{aligned}
    $$
    
    Substituting into the expression for $C(x)$, we have
    
    $$
    \begin{aligned}
    C(x) &= \dfrac{1}{2x}\left(1-\sum_{n=0}^{\infty} \dfrac{\left(\frac{1}{2}\right)_{-n}}{n!}(-4x)^n\right)\\
    &= -\dfrac{1}{2x}\sum_{n=1}^\infty \dfrac{(-4x)^n}{n!}\left(\frac{1}{2}\right)_{-n} \\
    &= -\dfrac{1}{2x}\sum_{n=1}^\infty \dfrac{(-4x)^n}{n!}\dfrac{(-1)^{n-1}}{2^{2n-1}}\dfrac{(2n-2)!}{(n-1)!} \\
    &= \sum_{n=1}^{\infty}\dfrac{(2n-2)!}{(n-1)!n!}x^{n-1}\\
    &= \sum_{n=0}^{\infty}\dfrac{(2n)!}{n!(n+1)!}x^n.
    \end{aligned}
    $$
    
    Thus, we obtain expression $(2)$ for $C_n$.

### Combinatorial Interpretation

Since Catalan numbers have clear combinatorial interpretations, these forms can also be proven using combinatorial counting methods. This section provides a combinatorial proof for each of the three expressions.

??? note "Proof of Expression (2)"
    Consider the problem of counting sequences. For any sequence $\{a_i\}_{i=1}^{2n}$ consisting of $\pm 1$, define its partial sums as $S_i = \sum_{j=1}^{i}a_j$, and define its **exceedance** as the number of indices where $S_i < 0$ and $a_i = -1$. An exceedance of $0$ is equivalent to the sequence being valid; the possible values for the exceedance range from $[0, n]$, totaling $(n+1)$ possible values. We need to prove that the number of sequences for each exceedance value is the same.
    
    To this end, we can construct a mapping $f$ from a sequence with exceedance $e > 0$ to a sequence with exceedance $(e-1)$. For a sequence $\{a_i\}$ with exceedance $e > 0$, let $k$ be the smallest index such that $S_i = 0$ and $a_i = +1$. By swapping the parts of the sequence to the left and right of $a_k$, we obtain the following sequence $\{a'_i\}$:
    
    $$
    a_{k+1},a_{k+2},\cdots,a_{2n},a_k,a_{1},a_{2},\cdots,a_{k-1}.
    $$
    
    Since the partial sum sequence for the part to the right of $a_k$ in the original sequence remains unchanged after the swap, their contribution to the exceedance remains the same. For the part to the left of $a_k$ in the original sequence, their corresponding partial sums all increase by $1$ after the swap; therefore, their contribution to the exceedance decreases, and the amount of decrease is exactly equal to the number of indices in the left part where $S_i = -1$ and $a_i = -1$. Because the selection of $a_k$ guarantees that there is exactly one such index, the exceedance of the sequence $\{a'_i\}$ is equal to $(e-1)$. In other words, the mapping $f$ reduces the exceedance of the sequence by exactly $1$.
    
    The mapping $f$ is reversible. Note that in the sequence $\{a'_i\}$, the position corresponding to $a_k$ is exactly the largest index such that $S'_i = +1$ and $a'_i = +1$. This is because after the swap, these partial sums are exactly $1$ greater than the corresponding partial sums before the swap, so a current partial sum of $+1$ corresponds to a partial sum of $0$ before the swap. However, according to the selection of $k$, this part (i.e., the part to the left of $a_k$ in the original sequence) contained no indices where $S_i = 0$ and $a_i = +1$ before the swap.
    
    Thus, the mapping $f$ constitutes a bijection between sequences with exceedance $e > 0$ and sequences with exceedance $(e-1)$. This implies that the number of sequences for each exceedance value is the same. Since the total number of sequences is $\dbinom{2n}{n}$, the number of valid sequences (i.e., sequences with exceedance $0$) is equal to
    
    $$
    C_n = \dfrac{1}{n+1}\dbinom{2n}{n}.
    $$
    
    This proves expression (2) for Catalan numbers.

??? note "Proof of Expression (3)"
    Consider the problem of path counting. This is a classic grid path counting problem, which can be solved using the reflection principle. Specifically, we consider subtracting the number of invalid paths from the total number of paths. The total number of paths consists of $2n$ steps, with $n$ steps to the right, so the number of ways is $\dbinom{2n}{n}$. A path is invalid if and only if it touches the line $y = x+1$. For any invalid path, we can find the first point where it touches the line $y = x+1$ and reflect the portion of the path after this point across the line $y = x+1$. At this point, we can see that an invalid path from $(0,0)$ to $(n,n)$ is transformed into a path from $(0,0)$ to $(n-1, n+1)$.
    
    ![catalan1](./images/catalan-1.svg)
    
    Since any path from $(0,0)$ to $(n-1, n+1)$ must cross the line $y = x+1$, each such path corresponds to exactly one invalid path from $(0,0)$ to $(n,n)$. Similar to the calculation of the total number of paths, the total number of invalid paths is $\dbinom{2n}{n+1}$. Therefore, the total number of valid paths is
    
    $$
    C_n = \binom{2n}{n} - \binom{2n}{n+1}.
    $$
    
    This is expression (3) for Catalan numbers.

??? note "Proof of Expression (4)"
    Consider the problem of counting triangulations. Let $P$ be a convex $(n+2)$-gon, and fix one of its sides as the base side. For every triangulation of $P$, we can choose one non-base side (including newly added edges during triangulation) to mark and orient. There are $(4n+2)C_n$ such ways to triangulate and mark. Let $Q$ be a convex $(n+3)$-gon, and again fix one of its sides as the base side. For the polygon $Q$, we can choose one of its non-base sides to mark, and then perform a triangulation. There are $(n+2)C_{n+1}$ such ways to mark and triangulate.
    
    ![](./images/catalan-triangulation.svg)
    
    As shown in the figure, there is a clear bijection between the results of these two sets of operations. For a result of triangulating and marking $P$, we can extend its marked edge into a triangle, extend the endpoint pointed to by the orientation into a new edge, and mark this new edge, which yields a result of marking and triangulating $Q$. For a result of marking and triangulating $Q$, we can compress its marked edge into a point, mark the diagonal resulting from the compression, and point it toward the compressed vertex, which yields a result of triangulating and marking $P$. Therefore,
    
    $$
    (4n+2)C_n = (n+2)C_{n+1}.
    $$
    
    Rearranging slightly and combining with $C_0=1$, we obtain expression (4) for Catalan numbers.

## Example Problems

???+ example "[Luogu P1044 Stack](https://www.luogu.com.cn/problem/P1044)"
    The input order is $1, 2, \ldots, n$. Find the total number of possible output sequences.
    
    ??? note "Reference Code"
        === "C++"
            ```cpp
            #include <iostream>
            using namespace std;
        
            int n;
            long long f[25];
        
            int main() {
              f[0] = 1;
              cin >> n;
              for (int i = 1; i <= n; i++) f[i] = f[i - 1] * (4 * i - 2) / (i + 1);
              // Using common form 4
              cout << f[n] << endl;
              return 0;
            }
            ```
        
        === "Python"
            ```python
            f = [0] * 25
            f[0] = 1
            n = int(input())
            for i in range(1, n + 1):
                f[i] = f[i - 1] * (4 * i - 2) // (i + 1)
                # Using common form 4
            print(f[n])
            ```

## Practice Problems

-   [Luogu P2532 [AHOI2012] Treehouse Stairs](https://www.luogu.com.cn/problem/P2532)
-   [Luogu P1641 [SCOI2010] Generating Strings](https://www.luogu.com.cn/problem/P1641)
-   [Luogu P3200 [HNOI2009] Interesting Sequence](https://www.luogu.com.cn/problem/P3200)
-   [AtCoder Beginner Contest 205 E - White and Black Balls](https://atcoder.jp/contests/abc205/tasks/abc205_e)
-   [AtCoder Regular Contest 145 C - Split and Maximize](https://www.luogu.com.cn/problem/AT_arc145_c)
-   [Luogu P5014 Water's Triangle (Modified Version)](https://www.luogu.com.cn/problem/P5014)
-   [Luogu P3978 [TJOI2015] Probability Theory](https://www.luogu.com.cn/problem/P3978)

## References

-   [Catalan number - Wikipedia](https://en.wikipedia.org/wiki/Catalan_number)
