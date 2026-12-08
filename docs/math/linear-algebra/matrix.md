This article introduces a very important topic in linear algebra: matrices. We will primarily cover the properties and operations of matrices, as well as some applications of matrix multiplication.

## Vectors and Matrices

In linear algebra, vectors are divided into column vectors and row vectors.

???+ warning "Warning"
    The translation of "column" and "row" in Taiwan is exactly the opposite of that in mainland China. **OI Wiki** follows the convention of mainland China, using "column" and "row" as translated.

The primary objects of study in linear algebra are column vectors, which are conventionally represented by bold lowercase letters. In linear algebra, vectors and matrices are used extensively; when writing by hand, the vector notation above the letter can be omitted if it does not cause confusion.

A vector is also a special type of matrix. To represent a row vector, one must write the transpose symbol to the upper right of the bold lowercase letter. Row vectors are generally used to represent equations in linear algebra.

## Introduction

The introduction of matrices stems from systems of linear equations. Similar to vectors, matrices embody the idea of "packaging" data for processing.

For example, consider the system of linear equations:

$$
\begin{equation}
    \begin{cases}
        7x_1+8x_2+9x_3=13 \\
        4x_1+5x_2+6x_3=12 \\
        x_1+2x_2+3x_3=11
    \end{cases}
\end{equation}
$$

Matrices are generally represented using parentheses or square brackets. Extracting the coefficients above, we can write it in the form of matrix multiplication:

$$
\begin{equation}
    \begin{pmatrix}
        7 & 8 & 9 \\
        4 & 5 & 6 \\
        1 & 2 & 3
    \end{pmatrix}\begin{pmatrix}
        x_1 \\ x_2 \\ x_3
    \end{pmatrix}=\begin{pmatrix}
      13 \\ 12 \\ 11
    \end{pmatrix}
\end{equation}
$$

Abbreviated as:

$$
Ax=b
$$

That is, the column vector of unknowns $x$, left-multiplied by a matrix $A$, yields the column vector $b$. This expression can be considered the fundamental form of linear algebra.

The computational model primarily studied in linear algebra is the inner product. The inner product is the process of multiplying and then adding, where a row vector is left-multiplied by a column vector to obtain a scalar.

Matrix multiplication is an extension of the inner product. By taking a row from the left matrix and a column from the right matrix and calculating their inner product, one obtains the corresponding element of the product matrix. The mnemonic is "left row, right column."

When the object of study is the column vector on the right, matrix multiplication is equivalent to left-multiplying the column vector. From the perspective of left multiplication, a matrix is a transformation applied to a column vector; it transforms each column vector of the right-hand matrix to correspondingly obtain each column vector of the result matrix.

A matrix can transform a single column vector, a "package" of column vectors, or even an entire space—that is, the set of all column vectors. When we view a matrix as a transformation of the entire space, the matrix transcends the space and becomes a pure transformation.

## Definition

For a matrix $A$, the main diagonal refers to the elements $A_{i,i}$.

The identity matrix is generally denoted by $I$, which has 1s on the main diagonal and 0s elsewhere.

### Same-Type Matrices

Two matrices are called same-type matrices if they have the same number of rows and columns.

### Square Matrices

A matrix with an equal number of rows and columns is called a square matrix. A square matrix is a special type of matrix. The common term "$n$-order matrix" actually refers to an $n$-order square matrix. Square matrices of the same order are same-type matrices.

General matrices are used when studying systems of equations, vector sets, and matrix rank. Square matrices are used when studying eigenvalues, eigenvectors, and quadratic forms.

#### Main Diagonal

The elements where the row index equals the column index in a square matrix form the main diagonal.

#### Symmetric Matrix

If the elements of a square matrix are symmetric with respect to the main diagonal—that is, for any $i$ and $j$, the element in row $i$ and column $j$ is equal to the element in row $j$ and column $i$—then the square matrix is called a symmetric matrix.

#### Diagonal Matrix

A square matrix where all elements outside the main diagonal are $0$ is called a diagonal matrix, generally denoted as:

$$
\operatorname{diag}\{\lambda_1,\cdots,\lambda_n\}
$$

where $\lambda_1, \cdots, \lambda_n$ are the elements on the main diagonal.

A diagonal matrix is a symmetric matrix.

If all elements of a diagonal matrix are $1$, it is called an identity matrix, denoted as $I$. As long as the multiplication is valid, any matrix multiplied by the identity matrix remains unchanged, regardless of shape.

#### Triangular Matrix

If all elements below the main diagonal of a square matrix are $0$, it is called an upper triangular matrix. If all elements above the main diagonal are $0$, it is called a lower triangular matrix.

The product of two upper (lower) triangular matrices is still an upper (lower) triangular matrix. If all diagonal elements are non-zero, the upper (lower) triangular matrix is invertible, and its inverse is also an upper (lower) triangular matrix.

#### Unit Triangular Matrix

If the diagonal of an upper triangular matrix $A$ consists entirely of $1$s, then $A$ is called a unit upper triangular matrix. If the diagonal of a lower triangular matrix $A$ consists entirely of $1$s, then $A$ is called a unit lower triangular matrix.

The product of two unit upper (lower) triangular matrices is still a unit upper (lower) triangular matrix, and the inverse of a unit upper (lower) triangular matrix is also a unit upper (lower) triangular matrix.

## Operations

### Linear Operations on Matrices

Linear operations on matrices include addition, subtraction, and scalar multiplication, all of which are calculated element-wise. Only same-type matrices can be added or subtracted.

### Matrix Transpose

The transpose of a matrix is denoted by writing the transpose "T" symbol in the upper right corner, which means swapping the rows and columns of the matrix.

A symmetric matrix remains unchanged after transposition.

### Matrix Multiplication

Matrix multiplication is a generalization of the vector inner product.

Matrix multiplication is only defined when the number of columns in the first matrix equals the number of rows in the second matrix.

Let $A$ be a $P \times M$ matrix and $B$ be an $M \times Q$ matrix. Let matrix $C$ be the product of matrices $A$ and $B$.

The element in the $i$-th row and $j$-th column of matrix $C$ can be expressed as:

$$
C_{i,j} = \sum_{k=1}^MA_{i,k}B_{k,j}
$$

In matrix multiplication, the value in the $i$-th row and $j$-th column of the result matrix $C$ is obtained by **multiplying and then adding** the $M$ elements of the $i$-th row of matrix $A$ and the $M$ elements of the $j$-th column of matrix $B$ respectively. This "multiplying and then adding" is the inner product of vectors. The element in the $i$-th row and $j$-th column of the product matrix is exactly the inner product of the $i$-th row vector of matrix $A$ and the $j$-th column vector of matrix $B$. The mnemonic is **left row, right column**.

Most vectors studied in linear algebra are column vectors. Based on this definition of matrix multiplication, we often study the left-multiplication operation of left-multiplying a column vector by a matrix. At the same time, one can see the "packaging" idea here, as it processes many vector inner products simultaneously.

Matrix multiplication satisfies the associative law but does not generally satisfy the commutative law.

Using the associative law, matrix multiplication can be optimized using the idea of [Binary Exponentiation](../binary-exponentiation.md).

In competitions, since linear recurrence relations can be expressed in the form of matrix multiplication, matrix exponentiation is often used to find a specific term of a linear recurrence sequence.

#### Optimization

For relatively small matrices, one can consider manually unrolling loops to reduce overhead.

One can reorder loops to improve spatial locality. Such optimizations do not change the time complexity of matrix multiplication, but they provide constant-factor improvements.

```cpp
// Refer to the following code as an example
mat operator*(const mat& T) const {
  mat res;
  for (int i = 0; i < sz; ++i)
    for (int j = 0; j < sz; ++j)
      for (int k = 0; k < sz; ++k) {
        res.a[i][j] += mul(a[i][k], T.a[k][j]);
        res.a[i][j] %= MOD;
      }
  return res;
}

// Not as good as
mat operator*(const mat& T) const {
  mat res;
  int r;
  for (int i = 0; i < sz; ++i)
    for (int k = 0; k < sz; ++k) {
      r = a[i][k];
      for (int j = 0; j < sz; ++j)
        res.a[i][j] += T.a[k][j] * r, res.a[i][j] %= MOD;
    }
  return res;
}
```

### Inverse of a Square Matrix

The inverse matrix $P$ of a square matrix $A$ is a matrix such that $A \times P = I$.

An inverse matrix does not always exist. If it exists, it can be solved using [Gaussian Elimination](../numerical/gauss.md).

### Determinant of a Square Matrix

The determinant is an operation on square matrices.

## Reference Code

Generally, a two-dimensional array can be used to simulate a matrix.

```cpp
struct mat {
  LL a[sz][sz];

  mat() { memset(a, 0, sizeof a); }

  mat operator-(const mat& T) const {
    mat res;
    for (int i = 0; i < sz; ++i)
      for (int j = 0; j < sz; ++j) {
        res.a[i][j] = (a[i][j] - T.a[i][j]) % MOD;
      }
    return res;
  }

  mat operator+(const mat& T) const {
    mat res;
    for (int i = 0; i < sz; ++i)
      for (int j = 0; j < sz; ++j) {
        res.a[i][j] = (a[i][j] + T.a[i][j]) % MOD;
      }
    return res;
  }

  mat operator*(const mat& T) const {
    mat res;
    int r;
    for (int i = 0; i < sz; ++i)
      for (int k = 0; k < sz; ++k) {
        r = a[i][k];
        for (int j = 0; j < sz; ++j)
          res.a[i][j] += T.a[k][j] * r, res.a[i][j] %= MOD;
      }
    return res;
  }

  mat operator^(LL x) const {
    mat res, bas;
    for (int i = 0; i < sz; ++i) res.a[i][i] = 1;
    for (int i = 0; i < sz; ++i)
      for (int j = 0; j < sz; ++j) bas.a[i][j] = a[i][j] % MOD;
    while (x) {
      if (x & 1) res = res * bas;
      bas = bas * bas;
      x >>= 1;
    }
    return res;
  }
};
```

## Two Perspectives on Systems of Linear Equations

There are two perspectives for viewing a matrix $A$ or a transformation $A$.

The first perspective: View by row, observing each row of $A$. This treats $A$ as a system of equations, leading to the process of solving equations via elimination.

The second perspective: View by column, observing each column of $A$. $A$ itself is composed of column vectors. This treats the transformation $A$ as a set of column vectors, and $x$ as the coefficients of the unknowns, considering whether this set of column vectors in $A$ can be combined with the unknowns to form the column vector $b$.

For example, the example at the beginning of the article becomes:

$$
\begin{equation}
    \begin{pmatrix}
        7 \\ 4 \\ 1
    \end{pmatrix}x_1+\begin{pmatrix}
        8 \\ 5 \\ 2
    \end{pmatrix}x_2+\begin{pmatrix}
        9 \\ 6 \\ 3
    \end{pmatrix}x_3=\begin{pmatrix}
      13 \\ 12 \\ 11
    \end{pmatrix}
\end{equation}
$$

Solving the equation becomes a determination: can the three coefficients $x$ be adjusted so that the given three basis vectors form the result vector?

Viewing by column is more novel than viewing by row. From the perspective of viewing by column, one can study linear independence and linear dependence.

## Applications of Matrix Multiplication

### Matrix Acceleration of Recurrence

Take the [Fibonacci Sequence](../combinatorics/fibonacci.md) as an example. In the Fibonacci sequence, $F_1 = F_2 = 1$, and $F_i = F_{i - 1} + F_{i - 2} (i \geq 3)$.

If a problem asks for the $n$-th term of the Fibonacci sequence, the simplest method is direct iteration. However, if $n$ reaches the $10^{18}$ level, iteration is not feasible. In this case, we can consider matrix acceleration.

According to the [matrix form of the Fibonacci recurrence formula](../combinatorics/fibonacci.md#matrix-form):

$$
\begin{bmatrix}
  F_{n-1} & F_{n-2}
\end{bmatrix} \begin{bmatrix}
  1 & 1 \\
  1 & 0
\end{bmatrix} = \begin{bmatrix}
  F_n & F_{n-1}
\end{bmatrix}
$$

Define the initial matrix $\text{ans} = \begin{bmatrix}F_2 & F_1\end{bmatrix} = \begin{bmatrix}1 & 1\end{bmatrix}$, and $\text{base} = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}$. Then, $F_n$ is equal to the element in the first row and first column of the matrix $\text{ans} \cdot \text{base}^{n-2}$, which is the element in the first row and first column of $\begin{bmatrix}1 & 1\end{bmatrix} \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}^{n-2}$.

???+ warning "Note"
    Matrix multiplication does not satisfy the commutative law, so it must not be written as the first row and first column element of $\begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}^{n-2} \begin{bmatrix}1 & 1\end{bmatrix}$. Additionally, for $n \leq 2$, simply output $1$; there is no need to perform matrix exponentiation.

Why multiply by the $(n-2)$-th power of the $\text{base}$ matrix instead of the $n$-th power? Because $F_1$ and $F_2$ can be obtained without matrix multiplication; that is, $F_3$ is obtained after just one multiplication. If you do not fully understand why the power is $n-2$, it is recommended to calculate it by hand.

The following is sample code (core part) for finding the $n$-th term of the Fibonacci sequence modulo $10^9+7$.

```cpp
constexpr int mod = 1000000007;

struct Matrix {
  int a[3][3];

  Matrix() { memset(a, 0, sizeof a); }

  Matrix operator*(const Matrix &b) const {
    Matrix res;
    for (int i = 1; i <= 2; ++i)
      for (int j = 1; j <= 2; ++j)
        for (int k = 1; k <= 2; ++k)
          res.a[i][j] = (res.a[i][j] + a[i][k] * b.a[k][j]) % mod;
    return res;
  }
} ans, base;

void init() {
  base.a[1][1] = base.a[1][2] = base.a[2][1] = 1;
  ans.a[1][1] = ans.a[1][2] = 1;
}

void qpow(int b) {
  while (b) {
    if (b & 1) ans = ans * base;
    base = base * base;
    b >>= 1;
  }
}

int main() {
  int n = read();
  if (n <= 2) return puts("1"), 0;
  init();
  qpow(n - 2);
  println(ans.a[1][1] % mod);
}
```

This is a slightly more complex example.

$$
\begin{gathered}
f_{1} = f_{2} = 0\\
f_{n} = 7f_{n-1}+6f_{n-2}+5n+4\times 3^n
\end{gathered}
$$

We observe that $f_n$ is related to $f_{n-1}, f_{n-2},$ and $n$, so we consider constructing a matrix to describe the state.

However, we find that if the matrix only contains these three elements $\begin{bmatrix}f_n& f_{n-1}& n\end{bmatrix}$, it is difficult to construct a transition equation because exponentiation and $+1$ cannot be described by matrices.

Therefore, we consider constructing a larger matrix.

$$
\begin{bmatrix}f_n& f_{n-1}& n& 3^n & 1\end{bmatrix}
$$

We hope to construct a recurrence matrix that can transition to

$$
\begin{bmatrix}
f_{n+1}& f_{n}& n+1& 3^{n+1} & 1
\end{bmatrix}
$$

The transition matrix is

$$
\begin{bmatrix}
7 & 1 & 0 & 0 & 0\\
6 & 0 & 0 & 0 & 0\\
5 & 0 & 1 & 0 & 0\\
12 & 0 & 0 & 3 & 0\\
5 & 0 & 1 & 0 & 1
\end{bmatrix}
$$

### Matrix Representation Modifications

???+ note "[THUSCH 2017] The Great Magician](https://loj.ac/p/2980)"
    The great magician Little L has created $n$ magic crystal balls, each with energy values for three attributes: water, fire, and earth. Little L arranges these $n$ crystal balls in a row from front to back and begins today's magic performance.
    
    We use $A_i, B_i, C_i$ to represent the water, fire, and earth energy values of the $i$-th crystal ball (1-indexed) from front to back.
    
    Little L plans to perform $m$ magic spells. Each time, he chooses an interval $[l, r]$ and performs one of 7 types of magic across 3 categories:
    
    1.  Magic Excitation: Causes the energy of a **specific attribute** in each crystal ball within the interval to burst, thereby enhancing the energy of another **specific attribute**. Specifically, there are three possible forms:
    
        -   Fire element excites water element: $A_i = A_i + B_i$.
        -   Earth element excites fire element: $B_i = B_i + C_i$.
        -   Water element excites earth element: $C_i = C_i + A_i$.
    
            **Note that enhancing the energy of one attribute does not change the energy of another; for example, $A_i = A_i + B_i$ does not increase or decrease $B_i$.**
    2.  Magic Enhancement: Little L waves his staff, consuming $v$ points of his own mana to change the energy of a **specific attribute** in each crystal ball within the interval. Specifically, there are three possible forms:
    
        -   Fire element constant enhancement: $A_i = A_i + v$.
        -   Water element doubling enhancement: $B_i = B_i \cdot v$.
        -   Earth element absorption fusion: $C_i = v$.
    3.  Magic Release: Little L gathers the energy of all crystal balls in the interval, fuses them into a new crystal ball, and gives it to the audience. The energy value of each attribute in the generated crystal ball is equal to the algebraic sum of the corresponding energy values of all crystal balls in the interval. **Note that the process of magic release does not actually change the energy of the crystal balls in the interval.**
    
    It is worth mentioning that the raw materials for the crystal balls Little L creates and fuses are custom-made OI factory crystals, so these crystal balls have an energy threshold of $998244353$. When the energy value of an attribute in a crystal ball is greater than or equal to this threshold, the energy value is automatically taken modulo the threshold to prevent the crystal ball from exploding.
    
    Little W, as the (only) audience member, watched the entire performance and received every crystal ball Little L fused during the show. Little W wants to know the energy values of the three attributes contained in these crystal balls.

Since matrix multiplication is associative and distributive, point modifications can be naturally extended to intervals. That is, after deriving the matrices, one can directly use a Segment Tree to maintain the product of matrices over the interval.

Below are a few examples.

The transition for $A_i = A_i + v$:

$$
\begin{bmatrix}
A & B & C & 1
\end{bmatrix}
\begin{bmatrix}
1 & 0 & 0 & 0\\
0 & 1 & 0 & 0\\
0 & 0 & 1 & 0\\
v & 0 & 0 & 1\\
\end{bmatrix}=
\begin{bmatrix}
A+v & B & C & 1\\
\end{bmatrix}
$$

The transition for $B_i = B_i \cdot v$:

$$
\begin{bmatrix}
A & B & C & 1
\end{bmatrix}
\begin{bmatrix}
1 & 0 & 0 & 0\\
0 & v & 0 & 0\\
0 & 0 & 1 & 0\\
0 & 0 & 0 & 1\\
\end{bmatrix}=
\begin{bmatrix}
A & B \cdot v & C & 1\\
\end{bmatrix}
$$

???+ note "[LibreOJ 6208] Queries on a Tree](https://loj.ac/p/6208)"
    There is a tree with $n$ nodes, rooted at node 1. Each node has two weights $k_i$ and $t_i$, both initially 0.
    
    There are three operations:
    
    1.  $\operatorname{Add}(x, d)$ operation: For all nodes on the path from $x$ to the root, $k_i \leftarrow k_i + d$.
    2.  $\operatorname{Mul}(x, d)$ operation: For all nodes on the path from $x$ to the root, $t_i \leftarrow t_i + d \times k_i$.
    3.  $\operatorname{Query}(x)$ operation: Query the weight $t_x$ of node $x$.
    
        $n, m \leq 100000, -10 \leq d \leq 10$.

If you think about it directly, pushing down operations and maintaining information is not easy. However, matrices can express this easily.

$$
\begin{aligned}
\begin{bmatrix}k & t & 1 \end{bmatrix}
\begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
d & 0 & 1
\end{bmatrix}
&=
\begin{bmatrix}k+d & t & 1 \end{bmatrix}\\
\begin{bmatrix}k & t & 1 \end{bmatrix}
\begin{bmatrix}
1 & d & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{bmatrix}
&=
\begin{bmatrix}k & t+d \times k & 1 \end{bmatrix}
\end{aligned}
$$

### Counting Paths of Fixed Length

???+ note "Problem Description"
    Given a directed graph with $n$ vertices where each edge has a weight of 1, and an integer $k$, your task is to find the number of paths of length $k$ from $u$ to $v$ for all pairs $(u, v)$ (not necessarily simple paths; vertices or edges may be visited multiple times).

We use the adjacency matrix $G$ (for an edge $(u \to v)$, let $G[u, v] = 1$, otherwise $0$; if there are multiple edges, $G[u, v]$ is the number of edges) to represent this directed graph. The following algorithm also applies if the graph has self-loops.

Clearly, this adjacency matrix corresponds to the answer for $k=1$.

Suppose we know the matrix $C_k$ representing the number of paths of length $k$, and we want to find $C_{k+1}$. Clearly, there is a DP transition equation:

$$
C_{k+1}[i,j] = \sum_{p = 1}^{n} C_k[i,p] \cdot G[p,j]
$$

We can view this as matrix multiplication, so the transition above can be described as:

$$
C_{k+1} = C_k \cdot G
$$

Expanding this recurrence relation, we get:

$$
C_k = \underbrace{G \cdot G \cdots G}_{k \text{times}} = G^k
$$

To calculate this matrix power, we can use the idea of binary exponentiation, calculating the result in $O(n^3 \log k)$ time complexity.

### Shortest Paths of Fixed Length

???+ note "Problem Description"
    Given a weighted directed graph with $n$ vertices and an integer $k$, for each pair $(u, v)$, find the length of the shortest path from $u$ to $v$ that contains exactly $k$ edges (not necessarily simple paths).

We still construct the adjacency matrix $G$ for this graph, where $G[i, j]$ represents the weight of the edge from $i$ to $j$. If there is no edge between $i$ and $j$, $G[i, j] = \infty$ (if there are multiple edges, take the minimum weight).

Clearly, this matrix corresponds to the answer for $k=1$. We assume we know the answer for $k$, denoted as matrix $L_k$. Now we want to find the answer for $k+1$. Clearly, there is a transition equation:

$$
L_{k+1}[i,j] = \min_{1\le p \le n} \left\{L_k[i,p] + G[p,j]\right\}
$$

In fact, we can draw an analogy to matrix multiplication. You will notice that the transition above simply replaces the sum of products in matrix multiplication with the minimum of sums. Thus, we define this operation as $\odot$:

$$
A \odot B = C~~\Longleftrightarrow~~C[i,j]=\min_{1\le p \le n}\left\{A[i,p] + B[p,j]\right\}
$$

Thus, we get:

$$
L_{k+1} = L_k \odot G
$$

Expanding the recurrence relation, we get:

$$
L_k = \underbrace{G \odot \ldots \odot G}_{k\text{times}} = G^{\odot k}
$$

We can still use the matrix exponentiation method to calculate the above expression because it is clearly associative. The time complexity is $O(n^3 \log k)$.

### Counting Paths / Shortest Paths of Limited Length

The algorithms above only apply to cases with a fixed number of edges. With modifications, they can also handle cases where the number of edges is less than or equal to $k$. Specifically, consider the following problem:

???+ note "Problem Description"
    Given a directed graph with $n$ vertices, edge weights of 1, and an integer $k$, your task is to find the number of paths from $u$ to $v$ with length less than or equal to $k$ for each pair $(u, v)$ (not necessarily simple paths).

For each vertex $v$, we create a virtual vertex $v'$ to record the answer, and add edges $(v, v')$ and $(v', v')$ to the graph. Then, for a pair $(u, v)$, the number of paths from $u$ to $v$ with length $\leq k$ is equal to the number of paths from $u$ to $v'$ with length exactly $k+1$. This is because for any path of length $m (m \leq k)$ denoted by $(p_0=u) \to p_1 \to p_2 \to \dots \to p_{m-1} \to (p_m=v)$, there exists a corresponding path of length $k+1$ denoted by $(p_0=u) \to p_1 \to p_2 \to \dots \to p_{m-1} \to (p_m=v) \to v' \to \dots \to v'$.

To find the shortest path with length $\leq k$, simply add a self-loop with weight 0 to each vertex.

## Practice Problems

-   [Luogu P1962 Fibonacci Sequence](https://www.luogu.com.cn/problem/P1962), which is the example problem above, same as POJ3070.
-   [Luogu P1349 Generalized Fibonacci Sequence](https://www.luogu.com.cn/problem/P1349), the base matrix needs to be changed.
-   [Luogu P1939 [Template] Matrix Acceleration (Sequence)](https://www.luogu.com.cn/problem/P1939), the base matrix becomes a $3 \times 3$ matrix; the derivation process is similar to the above.

**Some content on this page is translated from the blog post [Кратчайшие пути фиксированной длины, количества путей фиксированной длины](http://e-maxx.ru/algo/fixed_length_paths) and its English translation [Number of paths of fixed length/Shortest paths of fixed length](https://cp-algorithms.com/graph/fixed_length_paths.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
