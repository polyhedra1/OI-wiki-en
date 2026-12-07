This page introduces random walk problems on graphs. We will discuss solution methods primarily from three perspectives: grid graphs, sparse graphs, and general graphs, while comparing the advantages and disadvantages of each method.

## Definition

Given a directed simple graph $G=(V, E)(V=\{v_1, v_2, \cdots, v_{|V|}\})$, a starting vertex $s \in V$, and a target vertex $t \in V$. Each edge $e=\left(x, y\right)$ has a positive weight $w_e$ such that $\forall x \in V \backslash\left\{t\right\}$, $\sum_{\left(x, y\right) \in E} w_{\left(x, y\right)}=1$, and for any vertex $x$, there exists at least one path from $x$ to $t$. A token starts at the starting vertex. Every second, from its current vertex $x$, it chooses an outgoing edge $\left(x, y\right)$ with probability $w_{(x, y)}$ and moves to $y$, stopping upon reaching the target vertex. We want to find the expected time (number of steps) taken.

In fact, this problem can also be formulated in matrix form. Define matrix $P$:

$$
P_{x, y}=
\begin{cases}
w_{(x, y)} & \text{if } (x, y) \in E \text{ and } x \neq t \\
0 & \text{if } (x, y) \notin E \text{ or } x=t \\
\end{cases}
$$

The required answer is:

$$
\sum_{k \geq 0} k \times\left(P^k\right)_{s, t}
$$

where $\left(P^k\right)_{s, t}$ denotes the probability of reaching the target vertex for the first time at step $k$. When the graph is finite and all vertices can reach the target vertex, it can be proven from the definition of $P$ that the moduli of all its eigenvalues are strictly less than $1$, so the answer must converge.

For convenience, unless otherwise specified, $n$ denotes $|V|$ and $m$ denotes $|E|$ throughout this page.

Additionally, in this page, sparse graphs refer to graphs where the number of edges is of the same order of magnitude as the number of vertices.

## Grid Graphs

???+ note "Example Problem 1 [Circles of Waiting](https://codeforces.com/problemset/problem/963/E)"
    A token is initially placed at $(0,0)$ in a Cartesian coordinate system. Every second, the token moves randomly. Suppose it is currently at $(x, y)$. In the next second, it moves to $(x-1, y)$ with probability $p_1$, to $(x, y-1)$ with probability $p_2$, to $(x+1, y)$ with probability $p_3$, and to $(x, y+1)$ with probability $p_4$. It is guaranteed that $p_1+p_2+p_3+p_4=1$.
    Find the expected time until the token moves to a position whose Euclidean distance from the origin is strictly greater than $R$. $0 \leq R \leq 50$, $p_1, p_2, p_3, p_4>0$, and the answer should be modulo $10^9+7$.

### Naive Approach

Let $f(i, j)$ denote the expected time for a token at $(i, j)$ to move to a position whose Euclidean distance from the origin is strictly greater than $R$. The transition equation is:

$$
f(i, j)=
\begin{cases}
p_1 f(i-1, j) + p_2 f(i, j-1) + p_3 f(i+1, j) + p_4 f(i, j+1) + 1 & i^2 + j^2 \leq R^2 \\
0 & i^2 + j^2 > R^2
\end{cases}
$$

Since the transitions do not possess a topological order, Gaussian elimination must be used to solve the system. The time complexity is $O\left(R^6\right)$, which is too slow to pass the problem.

### Direct Elimination Method

Notice that most coefficients of the equations to be eliminated are $0$. By only computing positions with non-zero values during elimination, the complexity can be reduced.

Consider the elimination process: order the equations from top to bottom in the coordinate system, and from left to right within the same row. Color already-eliminated equations yellow, points adjacent to yellow points green, and all remaining points black, as shown below:

![graph-random-walk-1](images/graph-random-walk-1.svg)

Next, eliminate the equation corresponding to the next green grid cell. In this equation, only the variables corresponding to the green grid cell and the first black grid cell below it can have non-zero coefficients; and among the equations, only those corresponding to the green grid cell and the first black grid cell below it can have a non-zero coefficient for the current grid cell's variable.

Notice that there are only $O(R)$ green grid cells, so the time complexity for eliminating a single equation is $O\left(R^2\right)$. Since there are only $O\left(R^2\right)$ equations in total, the time complexity is reduced to $O\left(R^4\right)$, which can pass this problem.

### Pivot Method (Principal Variable Method)

There are $O\left(R^2\right)$ equations and variables. If we can reduce the scale to $O(R)$, naive Gaussian elimination will be able to pass.

Designate the first grid cell's variable in each row from left to right as a pivot variable, yielding a total of $2R+1$ pivot variables. Express the variables corresponding to all other grid cells as linear functions of these pivots. Consider column by column from left to right. For each grid cell $(i, j)$ in the current column, note that $f(i, j)$, $f(i-1, j)$, $f(i, j-1)$, and $f(i, j+1)$ are already known as linear functions of the pivots. Rearranging the transition equation gives:

$$
f(i+1, j)=\frac{f(i, j)-p_1 f(i-1, j)-p_2 f(i, j-1)-p_4 f(i, j+1)-1}{p_3}
$$

Thus, we can obtain $f(i+1, j)$ expressed as a linear function of the pivots. If the Euclidean distance of $(i+1, j)$ from the origin already exceeds $R$, we obtain an equation: $f(i+1, j)=0$. Eventually, we will obtain $2R+1$ equations, and Gaussian elimination can be performed on them.

In the stage of propagating the linear functions of the pivots, there are $O\left(R^2\right)$ variables, and propagating a single variable takes $O(R)$ time. Afterward, the problem scale is reduced to $O(R)$. The time complexity for both parts is $O\left(R^3\right)$, so the total time complexity is also $O\left(R^3\right)$, which can pass this problem.

### Comparison of the Two Approaches

Below is a comparison of the two approaches from various aspects:

Regarding time complexity, the worst-case time complexity of the pivot method on grid graphs is $O(n \sqrt{n})$ (which is highest when both the length and width of the grid graph are of order $O(\sqrt{n})$), while the direct elimination method has a worst-case time complexity of $O\left(n^2\right)$. The pivot method is more efficient.

Regarding precision, for problems requiring real-number computations rather than modular arithmetic, the precision of the direct elimination method is superior to that of the pivot method.

Regarding applicability, the two methods are suited for different scenarios.

When there are obstacles in the grid graph or the probability of taking certain edges is $0$, the pivot method requires adding a new pivot for each obstacle or zero-probability edge. When the number of obstacles or zero-probability edges exceeds $O(R)$, the time complexity of the pivot method increases, whereas the time complexity of the direct elimination method remains unchanged.

However, the pivot method can also handle elimination for transition equations similar to grid graphs, such as $f(i, j)=p_1 f(i+1, j)+p_2 f(i, j+1)+p_3 f(\operatorname{pre}(i, j))+1$, where $\operatorname{pre}(i, j)=(x, y)(x \leq i, y \leq j)$ are values given by the problem, whereas the complexity analysis of the direct elimination method does not apply to such models.

In addition, the computation of the determinant of a grid graph's adjacency matrix cannot use the pivot method; it can only be optimized using the direct elimination method.

In summary, both methods have their own strengths and weaknesses, and the choice depends on the specific problem analysis.

## Sparse Graphs

???+ note "Example Problem 2 Expected Value"
    Given a simple undirected connected sparse graph $G=(V, E)$, a token is initially placed at $v_1$. Every second, the token randomly chooses one of the edges connected to the current vertex with equal probability and walks to the endpoint of that edge. Find the expected time to reach $v_n$. $n \leq 2000$, and the answer is modulo $p$, where $p$ is a randomly generated prime number in the range $\left[10^9, 1.01 \times 10^9\right]$.

### Basic Knowledge

**Definition 4.1.** All polynomials $p(\lambda)$ satisfying $p(A) = 0$ are called annihilating polynomials of matrix $A$.

**Definition 4.2.** Let $I_n$ denote the identity matrix of order $n$. The characteristic polynomial of an $n \times n$ matrix $A$ is defined as $p(\lambda) = \det(\lambda I_n - A)$, where $\det$ denotes the determinant of a matrix.
It is easy to find that the degree of the characteristic polynomial of an $n$-th order matrix $A$ is at most $n$.

**Theorem 4.2.** (Cayley–Hamilton Theorem) The characteristic polynomial of any matrix is its annihilating polynomial.

Therefore, the degree of the minimal annihilating polynomial of an $n$-th order matrix is also at most $n$.

### Solving the Original Problem

Notice that the expected walking time $E(t)=\sum_{i\geq0}\Pr[t>i]$. If we can compute the probability of not having finished after $i$ steps, summing over all $i \geq 0$ gives the answer.

Let $f(i, j)$ denote the probability of having taken $i$ steps, currently staying at $j$, and never having visited $n$ along the way. Then we have:

$$
f(i,j)=\sum_{(k,j)\in E}\frac{f(i-1,k)}{\deg_k}(j\neq n)
$$

where $\deg_k$ denotes the degree of $k$.

Notice that the transition of $f$ is independent of $i$; a single transition can be viewed as multiplying by a matrix, i.e., $f_{i+1}=f_iM$. Since the degree of the minimal annihilating polynomial of $M$ is at most $n$, the length of the shortest linear recurrence for $f$ is also at most $n$. Thus, the length of the shortest linear recurrence for $\Pr[t>i]=\sum_{j=1}^{n-1}f(i,j)$ is also at most $n$. We can compute $\Pr[t>0], \Pr[t>1], \cdots, \Pr[t>3n]$ in $O(nm)$ time, and then use the *Berlekamp–Massey* algorithm to find the shortest linear recurrence for $\Pr[t > i]$ in $O(n^2)$ time.

Consider finding the generating function of an $k$-th order linear recurrence sequence $a$. Suppose that for $i \ge i_0$, $a_i=\sum_{j=1}^kc_ja_{i-j}$. Let the generating functions of $a$ and $c$ be $A(x)$ and $C(x)$ respectively. Then $A(x)=A(x)C(x)+A_0(x)$, where $A_0(x)$ is determined by terms with $i < i_0$.

Returning to the original problem, after finding the shortest linear recurrence for $\Pr[t > i]$, we can determine $C(x)$ and $A_0(x)$ (with definitions analogous to the previous paragraph). Rearranging terms gives $A(x)=\frac{A_0(x)}{1-C(x)}$. What we need is $\sum_{i\geq0}[x^i]A(x)$. It is easy to see that this value is equal to $A(1)$. Substituting $x = 1$ solves the original problem. Since the modulus is a random prime, we can assume the denominator is not $0$.

Thus, we have solved this problem in $O(nm+n^2)$ time complexity. If the number of vertices and edges of graph $G$ are of the same order of magnitude, the time complexity in this problem can be considered as $O(n^2)$.

## General Graphs

???+ note "Example Problem 3 Frank"
    Given a simple strongly connected directed graph $G = (V, E)$, for all $1 ≤ s ≤ n$, $1 ≤ t ≤ n$, and $s ≠ t$, answer the following question:
    A token is initially placed at $v_s$. Every second, the token randomly chooses one of the outgoing edges of the current vertex with equal probability and walks to the endpoint of that edge. Find the expected time to reach $v_t$. $3 ≤ n ≤ 400$.

### Analysis and Transformation

Let $p_{i, j}$ denote the probability that a token at $i$ chooses the outgoing edge $(i, j)$ and walks to $j$. Specifically, when the outgoing edge does not exist, the probability is $0$. Let $f_{i,j}$ denote the expected time of a random walk from $i$ to $j$. Specifically, $f_{i,i} = 0$. When $i ≠ j$, the transition equation is:

$$
f_{i,j}=1+\sum_{1\leq k\leq n}p_{i,k}f_{k,j}
$$

When $i = j$, let $g_i$ denote the expected time of a random walk starting from $i$ and returning to $i$ for the first time. Then:

$$
f_{i,i}=1-g_i+\sum_{1\le k\le n}p_{i,k}f_{k,i}
$$

For ease of observation, we write the transition equations in matrix form. Let $P$ denote the transition matrix of the graph, $F$ denote the answer matrix, $I$ denote the identity matrix of order $n$, $J$ denote the all-ones matrix of order $n$, and $G$ be a diagonal matrix of order $n$ such that $G_{i,i} = g_i$ and all other entries are $0$. Then:

$$
F=J-G+PF
$$

If we can compute $G$, we only need to solve the equation:

$$
(I − P)F = J − G
$$

### Computing $G$

**Definition 5.1.** The stationary distribution of an $n$-th order transition matrix $P$ is defined as an $n$-dimensional vector $\pi$ satisfying $\sum_{i=1}^{n}\pi_{i}=1$ and $\pi P = \pi$, where each entry of $\pi$ lies in the interval $[0,1]$.

It is easy to find the practical meaning of the stationary distribution. If at some moment the token has probability $\pi_i$ of staying at $v_i$, then at any subsequent moment, the token will still satisfy this probability distribution. We can solve for $\pi$ using Gaussian elimination in $O(n^3)$ time. What is the relationship between $\pi$ and $G$?

**Theorem 5.1.** For any $1 ≤ i ≤ n$, $\pi_ig_i = 1$.

???+ note "Proof"
    From $F = J - G + PF$, rearranging terms gives:
    
    $$
    G = PF + J − F
    $$
    
    Multiplying both sides on the left by $\pi$:
    
    $$
    πG = πPF + πJ − πF
    $$
    
    By the definition of $\pi$, $\pi P = \pi$, so:
    
    $$
    πG = πJ
    $$
    
    Therefore:
    
    $$
    \pi_ig_i=\sum_{j=1}^n\pi_j=1  
    $$

The original proposition is proved.

Therefore, by introducing the stationary distribution, we can compute $G$ in $O(n^3)$ time.

### Solving the Original Problem

There is an issue when solving the equations: $(I - P)$ is rank-deficient, so we cannot multiply by its inverse matrix.

**Definition 5.2.** A directed spanning tree rooted at $r \in V$ for a directed graph $G = (V,E)$ is a subgraph $T = (V,A)$ of $G$ satisfying:

1. For any $i ≠ r$, the out-degree of $i$ in $T$ is $1$.
2. The out-degree of $r$ in $T$ is $0$.
3. There are no cycles in $T$.

**Lemma 5.1.** (Matrix-Tree Theorem on Directed Graphs) For a directed graph $G$, let $D$ denote its out-degree matrix, i.e., $D_{i,i} = d_i$ and $D_{i,j} = 0(i ≠ j)$, where $d_i$ is the out-degree of $i$. Let $A$ denote its adjacency matrix. Then the number of directed spanning trees rooted at $r$ is given by the determinant of the matrix obtained by deleting the $r$-th row and $r$-th column from $D - A$.

**Theorem 5.2.** For the transition matrix $P$ of a strongly connected graph $G = (V,E)$, the rank of $(I - P)$ is $n - 1$.

???+ note "Proof"
    Since multiplying a row of a matrix by a non-zero constant does not change its rank, we multiply the $i$-th row of $(I - P)$ by the out-degree of $v_i$, yielding a new matrix $L$. We only need to prove that the rank of $L$ is $n - 1$.  
    Since the sum of each row in $L$ is $0$, summing all column vectors of $L$ yields the zero vector, meaning these vectors are linearly dependent. Thus, the rank of $L$ is not $n$.  
    It is easy to see that $L$ equals the out-degree matrix of graph $G$ minus its adjacency matrix. By Lemma 5.1, the determinant of $L$ after deleting the $i$-th row and $i$-th column represents the number of directed spanning trees rooted at $v_i$.  
    Since $G$ is strongly connected, the number of directed spanning trees rooted at any vertex is non-zero, meaning $L$ remains full rank after deleting the $i$-th row and $i$-th column.  
    Since adding a column does not decrease the rank, all row vectors of $L$ after deleting the $i$-th row are linearly independent. Therefore, the rank of $L$ is $n - 1$.  
    Returning to the original problem, consider solving the equations in the problem. For convenience, we write the equation in the form $AX = B$, where $A$ and $B$ are known, and we need to solve for $X$. Since $A$ is rank-deficient, there are infinitely many solutions, and we first find a particular solution.  
    Perform Gaussian elimination on $A$ and $B$ together. Eliminate the first $n - 1$ rows of $A$ into a form where only the main diagonal and the $n$-th column have non-zero values, and eliminate the last row into all zeros, taking the following form:
    
    $$
    \begin{bmatrix}
    1 & 0 & 0 & \cdots & 0 & a_1 \\0&1&0&\cdots&0&a_2\\0&0&1&\cdots&0&a_3\\
    \vdots&\vdots&\vdots&\ddots&\vdots&\vdots
    \\0&0&0&\cdots&1&a_{n-1}\\0&0&0&\cdots&0&0
    \end{bmatrix}
    X=
    \begin{bmatrix}
    b_{1,1}&b_{1,2}&b_{1,3}&\cdots&b_{1,n-1}&b_{1,n}
    \\b_{2,1}&b_{2,2}&b_{2,3}&\cdots&b_{2,n-1}&b_{2,n}
    \\b_{3,1}&b_{3,2}&b_{3,3}&\cdots&b_{3,n-1}&b_{3,n}
    \\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots
    \\b_{n-1,1}&b_{n-1,2}&b_{n-1,3}&\cdots&b_{n-1,n-1}&b_{n-1,n}
    \\0&0&0&\cdots&0&0
    \end{bmatrix}
    $$
    
    Setting $X_{n,i} = 0$, we can solve for a particular solution, denoted as $Y$. Next, we adjust the particular solution to the true solution.  
    Noting that $X_{n,i} = 0$, considering the combinatorial interpretation, we have $Y_{i,j} = 1 + Y_{j,j} + P_{i,k}X_{k,j}$. It is straightforward to solve for $X_{i,j} = Y_{i,j} - Y_{j,j}$.  
    Finally, this problem is solved in $O(n^3)$ time complexity.

## References

1. An Introduction to Random Walk Problems on Graph Models. Proceedings of the 2019 Chinese National Candidates Training Team (pp. 17-26).
