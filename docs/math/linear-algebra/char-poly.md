This section on eigenvalues focuses exclusively on square matrices, where the linear transformation corresponding to matrix $A$ maps $n$ vectors to $n$ vectors.

In practical problems, transformations are often repeated. Describing this simply as "the linear transformation corresponding to matrix $A$ maps the identity matrix $I$ to $A$" is too abstract. The best approach is to find "fixed points," i.e., parts of the transformation that remain unchanged.

However, the linear transformation corresponding to matrix $A$ often lacks fixed points. Thus, we settle for the next best thing: finding parts that are collinear or undergo simple deformations.

## Eigenvalues and Eigenvectors

Under the action of the linear transformation corresponding to matrix $A$, some vectors do not change their direction; they are merely scaled.

Let $V$ be a linear space over $F$, and $T$ be a linear transformation on $V$. If there exists a $\lambda \in F$ and a **non-zero vector** $\xi \in V$ such that:

$$
T\xi=\lambda\xi
$$

Then $\lambda$ is called an **eigenvalue** of $T$, and $\xi$ is called an **eigenvector of $T$ corresponding to the eigenvalue $\lambda$**.

Eigenvectors lie on the same line and maintain their direction under the linear transformation (compression to zero is also considered maintaining direction). Eigenvectors are not unique; any vector collinear with an eigenvector is also an eigenvector. However, by definition, the zero vector is not an eigenvector, as a vector with a direction must be non-zero. The eigenvalue of an eigenvector is the factor by which it is scaled.

In practical applications, for eigenvectors sharing the same eigenvalue, we typically select a basis to represent the entire set.

Let $\alpha_1, \alpha_2, \dots, \alpha_n$ be a basis of $V$, and let $A$ be the matrix of $T$ under this basis, i.e.:

$$
T(\alpha_1,\alpha_2,\cdots,\alpha_n)=(\alpha_1,\alpha_2,\cdots,\alpha_n)A
$$

Let $\lambda_0$ be an eigenvalue of $T$, and $\xi$ be an eigenvector of $T$ corresponding to $\lambda_0$. Let $X$ be a non-zero vector satisfying:

$$
\xi=(\alpha_1,\alpha_2,\cdots,\alpha_n)X
$$

Then we have:

$$
T\xi=\lambda_0\xi
$$

$$
T(\alpha_1,\alpha_2,\cdots,\alpha_n)X=\lambda_0(\alpha_1,\alpha_2,\cdots,\alpha_n)X
$$

$$
(\alpha_1,\alpha_2,\cdots,\alpha_n)AX=\lambda_0(\alpha_1,\alpha_2,\cdots,\alpha_n)X
$$

$$
AX=\lambda_0X
$$

$$
(A-\lambda_0I)X=0
$$

Thus, the corresponding determinant is also $0$.

## Characteristic Polynomial

Consider an $n \times n$ matrix $A$, where $n \geq 0$ and $n \in \mathbb{Z}$. Let $\lambda$ be a parameter; the matrix $\lambda I - A$ is called the **characteristic matrix** of $A$.

The determinant of the characteristic matrix is called the **characteristic polynomial** of $A$. When expanded, it is an $n$-th degree polynomial whose roots are the eigenvalues of $A$, denoted as $p_A(\lambda)$:

$$
p_A(\lambda)=\det(\lambda I_n-A)=\begin{vmatrix}
\lambda-a_{11} & -a_{12} &  \cdots & -a_{1n} \\
-a_{21} & \lambda-a_{22} &  \cdots & -a_{2n} \\
\vdots & \vdots &  & \vdots  \\
-a_{n1} & -a_{n2} &  \cdots & \lambda-a_{nn} \\
\end{vmatrix}
$$

where $I_n$ is an $n \times n$ identity matrix. Some sources define it as $p_A(\lambda) = \det(A - \lambda I_n)$, which differs from our definition only by a factor of $(-1)^n$. Using our definition, $p_A(\lambda)$ is always a monic polynomial, whereas the other definition is monic only when $n$ is even. Note that the determinant of a $0 \times 0$ matrix is defined as $1$.

A non-zero solution vector $X$ corresponding to $(\lambda_0 I - A)X = 0$ is called an eigenvector of $A$ corresponding to $\lambda_0$.

The linear transformation $T$ has an eigenvalue $\lambda_0$ if and only if the matrix $A$ has an eigenvalue $\lambda_0$.

The linear transformation $T$ has an eigenvector $\xi$ if and only if the matrix $A$ has an eigenvector $X$, where:

$$
\xi=(\alpha_1,\cdots,\alpha_n)X
$$

According to the Fundamental Theorem of Algebra, the characteristic polynomial can be factored as:

$$
f(\lambda)=|\lambda I-A|={(\lambda-\lambda_1)}^{d_1}\cdots{(\lambda-\lambda_m)}^{d_m}
$$

$d_i$ is called the **algebraic multiplicity** of the eigenvalue $\lambda_i$. The sum of all algebraic multiplicities equals the dimension of the space, $n$.

### Solving for All Eigenvalues and Eigenvectors of a Matrix

The process consists of the following steps:

-   Calculate the determinant $|\lambda I - A|$.
-   Find all roots of the polynomial $f(\lambda) = |\lambda I - A|$ in the field $F$; these are the eigenvalues of $A$.
-   For each eigenvalue $\lambda$ of $A$, solve the homogeneous linear system $(\lambda I - A)X = 0$ to find a fundamental solution set $X_1, \dots, X_t$. All eigenvectors of $A$ corresponding to $\lambda$ are:

$$
k_1X_1+k_2X_2+\cdots+k_tX_t
$$

where $k_i$ are not all zero.

-   The eigenvectors of the linear transformation $T$ corresponding to $\lambda$ are:

$$
\xi_i=(\alpha_1,\cdots,\alpha_n)X_i
$$

Therefore, all eigenvectors corresponding to $\lambda$ are:

$$
k_1\xi_1+k_2\xi_2+\cdots+k_t\xi_t
$$

where $k_i$ are not all zero.

The existence of eigenvalues and eigenvectors depends on the field $V$ is defined over.

## Similarity Transformations

### Introduction

If an $n \times n$ matrix $A$ is an upper triangular matrix such as

$$
A=
\begin{bmatrix}
a_{1,1}&a_{1,2}&\cdots &a_{1,n}\\
&a_{2,2}&\cdots &a_{2,n}\\
&&\ddots &\vdots \\
&&&a_{n,n}
\end{bmatrix}
$$

then

$$
\begin{aligned}
p_A(x)&=\det(xI_n-A)\\
&=
\begin{vmatrix}
x-a_{1,1}&-a_{1,2}&\cdots &-a_{1,n}\\
&x-a_{2,2}&\cdots &-a_{2,n}\\
&&\ddots &\vdots \\
&&&x-a_{n,n}
\end{vmatrix}
\\
&=\prod_{i=1}^n(x-a_{i,i})
\end{aligned}
$$

can be easily calculated. The same applies to lower triangular matrices. However, if $A$ does not belong to these two types, we must use similarity transformations to convert the matrix into a form where the characteristic polynomial is easier to compute.

### Definition

For $n \times n$ matrices $A$ and $B$, if there exists an $n \times n$ invertible matrix $P$ such that

$$
B=P^{-1}AP
$$

then matrices $A$ and $B$ are similar. The transformation $A \mapsto P^{-1}AP$ is called a similarity transformation. $A$ and $P^{-1}AP$ share the same characteristic polynomial.

Considering

$$
\begin{aligned}
\det(xI_n-P^{-1}AP)&=\det(xP^{-1}I_nP-P^{-1}AP)\\
&=\det(P^{-1}xI_nP-P^{-1}AP)\\
&=\det(P^{-1})\cdot \det(P)\cdot \det(xI_n-A)\\
&=\det(xI_n-A)\\
&=p_A(x)
\end{aligned}
$$

the proof is complete. The same holds for $A \mapsto PAP^{-1}$. Additionally, $p_A(0) = (-1)^n \cdot \det(A)$, because $p_A(0) = \det(-1 \cdot I_n A) = \det(-1 \cdot I_n) \cdot \det(A)$, thus $\det(A) = \det(P^{-1}AP)$.

Theorem: Similar matrices have the same characteristic polynomial and eigenvalues, but the converse is not true.

The theorem shows that the characteristic polynomial of the matrix of a linear transformation is independent of the choice of basis and is determined solely by the linear transformation; thus, it can be called the characteristic polynomial of the linear transformation.

The characteristic polynomial $f(\lambda) = |\lambda I - A|$ of matrix $A$ is a monic polynomial. According to Vieta's formulas, its $(n-1)$-th degree coefficient is:

$$
-(\lambda_1+\cdots+\lambda_n)=-(a_{11}+\cdots+a_{nn})=-tr A
$$

where $\text{tr } A$ is called the trace of $A$, which is the sum of the elements on the main diagonal of $A$.

According to Vieta's formulas, the constant term of the characteristic polynomial is:

$$
{(-1)}^n|A|={(-1)}^n(\lambda_1\cdots\lambda_n)
$$

Theorem: Similar matrices have the same trace.

### Commutation Formula

Theorem: Regardless of whether matrices $A$ and $B$ are square, as long as the multiplication is defined, the trace of matrix $AB$ equals the trace of matrix $BA$.

One proof involves direct expansion. Another uses the commutation formula.

Theorem: Let $A$ be an $m \times n$ matrix and $B$ be an $n \times m$ matrix. Then:

$$
\lambda^n|\lambda I_m-AB|=\lambda^m|\lambda I_n-BA|
$$

This formula shows that $AB$ and $BA$ have the same non-zero eigenvalues.

### Schur's Lemma

Any $n$-th order matrix $A$ is similar to an upper triangular matrix; that is, there exists a full-rank matrix $P$ such that $P^{-1}AP$ is an upper triangular matrix, and the elements on its main diagonal are all the eigenvalues of $A$.

Corollary: Let the $n$ eigenvalues of $A$ be $\lambda_1, \dots, \lambda_n$, and let $\phi(x)$ be any polynomial. Then the $n$ eigenvalues of the matrix polynomial $\phi(A)$ are:

$$
\phi(\lambda_1),\cdots,\phi(\lambda_n)
$$

Specifically, the eigenvalues of $kA$ are $k\lambda_1, \dots, k\lambda_n$, and the eigenvalues of $A^m$ are ${\lambda_1}^m, \dots, {\lambda_n}^m$.

### Using Gaussian Elimination for Similarity Transformations

One can perform Gaussian elimination on an $n \times n$ matrix $B$ using elementary row operations.

Performing these operations (left-multiplying by elementary matrices) and then right-multiplying by the inverse matrix constitutes a similarity transformation. Left-multiplication corresponds to row operations, and it is easy to see that right-multiplication corresponds to column operations.

If a matrix can be transformed into upper or lower triangular form via similarity transformations, its characteristic polynomial can be easily found. However, applying the transformation $A \mapsto T_{ij}(k)AT_{ij}(-k)$ to elements on the main diagonal might cause elements previously zeroed out by $A \mapsto T_{ij}(k)A$ to become non-zero again after right-multiplying by $T_{ij}(-k)$. Thus, it may not always be possible to reach triangular form.

We will show later that applying transformations to elements on the sub-diagonal still allows for the easy computation of the characteristic polynomial.

### Upper Hessenberg Matrix

For $n > 2$, a matrix of the form

$$
H=
\begin{bmatrix}
\alpha_{1}&h_{12}&\dots&\dots&h_{1n}\\
\beta_{2}&\alpha_{2}&h_{23}&\dots &\vdots \\
&\ddots &\ddots & \ddots &\vdots \\
& &\ddots &\ddots & h_{(n-1)n}\\
&&& \beta_{n}& \alpha_{n}
\end{bmatrix}
$$

is called an upper Hessenberg matrix, where $\beta$ represents the sub-diagonal.

We use similarity transformations to zero out elements below the sub-diagonal to obtain an upper Hessenberg matrix. The characteristic polynomial of an $n \times n$ upper Hessenberg matrix can be computed in $O(n^3)$ time.

Let $H_i$ be the matrix containing only the first $i$ rows and columns of $H$, and let $p_i(x) = \det(xI_i - H_i)$. Then

$$
H_0=
\begin{bmatrix}
\end{bmatrix},\quad
p_0(x)=1
$$

$$
H_1=
\begin{bmatrix}
\alpha_1
\end{bmatrix},\quad
p_1(x)=\det(x I_1-H_1)=x -\alpha_1
$$

$$
H_2=
\begin{bmatrix}
\alpha_1&h_{12}\\
\beta_2&\alpha_2
\end{bmatrix},\quad
p_2(x)=\det(xI_2-H_2)=(x-\alpha_2)p_1(x)-\beta_2h_{12}p_0(x)
$$

When calculating the determinant, we generally choose to expand along the row or column with the most zeros. The minor is the matrix obtained after deleting the row and column of the chosen element. Expanding along the last row, we have:

$$
\begin{aligned}
p_3(x)&=
\det(xI_3-H_3)\\
&=\begin{vmatrix}
x-\alpha_1&-h_{12}&-h_{13}\\
-\beta_2&x-\alpha_2&-h_{23}\\
&-\beta_3&x-\alpha_3
\end{vmatrix}\\
&=(x-\alpha_3)\cdot (-1)^{3+3}p_2(x)-\beta_3\cdot (-1)^{3+2}
\begin{vmatrix}
x-\alpha_1&-h_{13}\\
-\beta_2&-h_{23}
\end{vmatrix}\\
&=(x-\alpha_3)p_2(x)-\beta_3(h_{23}p_1(x)+\beta_2h_{13}p_0(x))
\end{aligned}
$$

By observation and induction, for $2 \leq i \leq n$:

$$
p_i(x)=(x-\alpha_i)p_{i-1}(x)-
\sum_{m=1}^{i-1}h_{i-m,i}
\left(
\prod_{j=i-m+1}^{i}\beta_j
\right)
p_{i-m-1}(x)
$$

This completes the algorithm, generally known as the Hessenberg algorithm.

## Cayley–Hamilton Theorem

For any $n$-th order matrix $A$, if the characteristic polynomial is $f(\lambda) = |\lambda I - A|$, then $f(A) = 0$.

For a linear transformation $T$, there is a parallel result: if $f(\lambda)$ is the characteristic polynomial of $T$, then $f(T)$ is the zero transformation.

This theorem implies that for any matrix $A$, there exists a polynomial that annihilates it.

## Minimal Polynomial

Let $V$ be an $n$-dimensional vector space. Since the matrix corresponding to a linear transformation has $n^2$ elements, all linear transformations form an $n^2$-dimensional linear space.

For a specific linear transformation $T$, the $n^2 + 1$ linear transformations from $T^0$ to $T^{n^2}$ must be linearly dependent. Thus, there exists a non-zero polynomial $f$ such that $f(T)$ is the zero transformation; we say $T$ satisfies the polynomial $f$. Among all polynomials $f$ that $T$ satisfies, there exists one with the lowest degree.

The monic polynomial of lowest degree that annihilates matrix $A$ is called the minimal polynomial of $A$, denoted as $m_A(\lambda)$.

According to the polynomial division algorithm, the minimal polynomial is unique and divides any annihilating polynomial of $A$. In particular, the minimal polynomial divides the characteristic polynomial.

Theorem: Ignoring multiplicities, the characteristic polynomial $f(\lambda)$ and the minimal polynomial $m_A(\lambda)$ of matrix $A$ have the same roots.

Theorem: Eigenvectors of matrix $A$ corresponding to distinct eigenvalues are linearly independent.

## Applications

In informatics, we generally consider matrices over $(\mathbb{Z}/m\mathbb{Z})^{n \times n}$. Usually, $m$ is a prime number, making the aforementioned similarity transformations straightforward. When $m$ is composite, one can consider using methods similar to the Euclidean algorithm.

??? note "Implementation"
    ```cpp
    #include <cassert>
    #include <iostream>
    #include <random>
    #include <vector>
    
    using Matrix = std::vector<std::vector<int>>;
    using i64 = int64_t;
    
    Matrix to_upper_Hessenberg(const Matrix &M, int mod) {
      Matrix H(M);
      int n = H.size();
      for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
          if ((H[i][j] %= mod) < 0) H[i][j] += mod;
        }
      }
      for (int i = 0; i < n - 1; ++i) {
        int pivot = i + 1;
        for (; pivot < n; ++pivot) {
          if (H[pivot][i] != 0) break;
        }
        if (pivot == n) continue;
        if (pivot != i + 1) {
          for (int j = i; j < n; ++j) std::swap(H[i + 1][j], H[pivot][j]);
          for (int j = 0; j < n; ++j) std::swap(H[j][i + 1], H[j][pivot]);
        }
        for (int j = i + 2; j < n; ++j) {
          for (;;) {
            if (H[j][i] == 0) break;
            if (H[i + 1][i] == 0) {
              for (int k = i; k < n; ++k) std::swap(H[i + 1][k], H[j][k]);
              for (int k = 0; k < n; ++k) std::swap(H[k][i + 1], H[k][j]);
              break;
            }
            if (H[j][i] >= H[i + 1][i]) {
              int q = H[j][i] / H[i + 1][i], mq = mod - q;
              for (int k = i; k < n; ++k)
                H[j][k] = (H[j][k] + i64(mq) * H[i + 1][k]) % mod;
              for (int k = 0; k < n; ++k)
                H[k][i + 1] = (H[k][i + 1] + i64(q) * H[k][j]) % mod;
            } else {
              int q = H[i + 1][i] / H[j][i], mq = mod - q;
              for (int k = i; k < n; ++k)
                H[i + 1][k] = (H[i + 1][k] + i64(mq) * H[j][k]) % mod;
              for (int k = 0; k < n; ++k)
                H[k][j] = (H[k][j] + i64(q) * H[k][i + 1]) % mod;
            }
          }
        }
      }
      return H;
    }
    
    std::vector<int> get_charpoly(const Matrix &M, int mod) {
      Matrix H(to_upper_Hessenberg(M, mod));
      int n = H.size();
      std::vector<std::vector<int>> p(n + 1);
      p[0] = {1 % mod};
      for (int i = 1; i <= n; ++i) {
        const std::vector<int> &pi_1 = p[i - 1];
        std::vector<int> &pi = p[i];
        pi.resize(i + 1, 0);
        int v = mod - H[i - 1][i - 1];
        if (v == mod) v -= mod;
        for (int j = 0; j < i; ++j) {
          pi[j] = (pi[j] + i64(v) * pi_1[j]) % mod;
          if ((pi[j + 1] += pi_1[j]) >= mod) pi[j + 1] -= mod;
        }
        int t = 1;
        for (int j = 1; j < i; ++j) {
          t = i64(t) * H[i - j][i - j - 1] % mod;
          int prod = i64(t) * H[i - j - 1][i - 1] % mod;
          if (prod == 0) continue;
          prod = mod - prod;
          for (int k = 0; k <= i - j - 1; ++k)
            pi[k] = (pi[k] + i64(prod) * p[i - j - 1][k]) % mod;
        }
      }
      return p[n];
    }
    
    bool verify(const Matrix &M, const std::vector<int> &charpoly, int mod) {
      if (mod == 1) return true;
      int n = M.size();
      std::vector<int> randvec(n), sum(n, 0);
      std::mt19937 gen(std::random_device{}());
      std::uniform_int_distribution<int> dis(1, mod - 1);
      for (int i = 0; i < n; ++i) randvec[i] = dis(gen);
      for (int i = 0; i <= n; ++i) {
        int v = charpoly[i];
        for (int j = 0; j < n; ++j) sum[j] = (sum[j] + i64(v) * randvec[j]) % mod;
        std::vector<int> prod(n, 0);
        for (int j = 0; j < n; ++j) {
          for (int k = 0; k < n; ++k) {
            prod[j] = (prod[j] + i64(M[j][k]) * randvec[k]) % mod;
          }
        }
        randvec.swap(prod);
      }
      for (int i = 0; i < n; ++i)
        if (sum[i] != 0) return false;
      return true;
    }
    
    int main() {
      std::ios::sync_with_stdio(false);
      std::cin.tie(nullptr);
      int n, mod;
      std::cin >> n >> mod;
      Matrix M(n, std::vector<int>(n));
      for (int i = 0; i < n; ++i)
        for (int j = 0; j < n; ++j) std::cin >> M[i][j];
      std::vector<int> charpoly(get_charpoly(M, mod));
      for (int i = 0; i <= n; ++i) std::cout << charpoly[i] << ' ';
      assert(verify(M, charpoly, mod));
      return 0;
    }
    ```

The Hessenberg algorithm described above is not numerically stable, so for matrices over $\mathbb{R}^{n \times n}$, other algorithms or adjustments are required before use.

We can relate the characteristic polynomial to constant-coefficient homogeneous linear recurrences, and combine the Cayley–Hamilton theorem and polynomial modular arithmetic to accelerate algorithms for computing matrix powers over certain fields.

The Cayley–Hamilton theorem states:

$$
\begin{aligned}
p_A(A)&=A^n+c_1A^{n-1}+\cdots +c_{n-1}A+c_nI\\
&=O
\end{aligned}
$$

where $O$ is the $n \times n$ zero matrix, $A \in \mathbb{C}^{n \times n}$, and $p_A(x) = x^n + \sum_{i=1}^n c_i x^{n-i} \in \mathbb{C}[x]$ is the characteristic polynomial of $A$.

If we need to compute $A^K$ for a large $K$, we can compute $f(x) = x^K \bmod p_A(x)$ and use $f(A) = A^K$.

Clearly, $\deg(f(x)) < n$. Let $f(x) = \sum_{i=0}^{n-1} f_i x^i$ and $n = km$. Then:

$$
\begin{aligned}
f_{km-1}x^{km-1}+\cdots +f_1x+f_0&=(\cdots (f_{km-1}x^{k-1}+\cdots +f_{k(m-1)})x^k\\
&+f_{k(m-1)-1}x^{k-1}+\cdots +f_{k(m-2)})x^k\\
&+\cdots\\
&+f_{k-1}x^{k-1}+\cdots +f_1x+f_0
\end{aligned}
$$

Setting $k = \sqrt{n}$, we find that computing $f(A)$ requires approximately $O(\sqrt{n})$ matrix-matrix multiplications.

## References

-   Rizwana Rehman, Ilse C.F. Ipsen. [La Budde’s Method for Computing Characteristic Polynomials](https://ipsen.math.ncsu.edu/ps/charpoly3.pdf).
-   Marshall Law. [Computing Characteristic Polynomials of Matrices of Structured Polynomials](http://summit.sfu.ca/system/files/iritems1/17301/etd10125_.pdf).
-   Mike Paterson. [On the Number of Nonscalar Multiplications Necessary to Evaluate Polynomials](https://epubs.siam.org/doi/10.1137/0202007).
