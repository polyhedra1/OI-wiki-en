author: cesonic, Enter-tainer, Great-designer, Ir1d, ksyx, lychees, MegaOwIer, RUIN-RISE, wjy-yy, rsdbkhusky, ouuan, Menci, Tiphereth-A

Recall the concept of basis vectors from high school solid geometry: in three-dimensional Euclidean space, we can find a set of basis vectors $\boldsymbol{i}$, $\boldsymbol{j}$, and $\boldsymbol{k}$, such that any vector in the space can be represented by this set. In other words, we can **describe an infinite three-dimensional space using a finite number of basis vectors**, which highlights the importance of basis vectors.

Three-dimensional Euclidean space is a special type of [vector space](./vector-space.md). By generalizing the basis vectors of three-dimensional Euclidean space to general vector spaces, we obtain the concept of a linear basis.

In OI, applications of linear bases generally involve two types of vector spaces: the $n$-dimensional real vector space $\mathbf{R}^n$ and the $n$-dimensional [Boolean domain](https://en.wikipedia.org/wiki/Boolean_domain) vector space $\mathbf{Z}_2^n$. We will introduce these in detail in the [Applications](#applications) section. If you are not familiar with linear algebra, it is recommended to start reading from the applications section.

The following will introduce linear bases starting from general vector spaces and provide their common properties.

Prerequisites: [Vector Space](./vector-space.md).

A linear basis is a set of bases for a vector space and is an important tool for studying vector spaces.

## Definition

A maximal linearly independent set of a vector space $V$ is called a **Hamel basis** or **linear basis** of $V$, referred to simply as a **basis**.

By convention, the basis of the vector space $\{\theta\}$ is the empty set.

It can be proven that every vector space has a linear basis[^existence_basis]. We define the **dimension** of a vector space $V$ as the number of elements (or cardinality) of its linear basis, denoted as $\dim V$.

## Properties

1.  For a finite-dimensional vector space $V$ with dimension $n$:

    1.  Any $n+1$ vectors in $V$ are linearly dependent.

    2.  Any $n$ linearly independent vectors in $V$ form a basis for $V$.

    3.  If any vector in $V$ can be linearly expressed by the vector set $a_1,a_2,\dots,a_n$, then it is a basis for $V$.

        ???+ note "Proof"
            Take an arbitrary basis $b_1,b_2,\dots,b_n$ of $V$. By the given condition, the vector set $b_1,b_2,\dots,b_n$ can be linearly expressed by $a_1,a_2,\dots,a_n$. Thus,
            
            $$
            n=\operatorname{rank}\{b_1,b_2,\dots,b_n\}\leq\operatorname{rank}\{a_1,a_2,\dots,a_n\}\leq n
            $$
            
            Therefore, $\operatorname{rank}\{a_1,a_2,\dots,a_n\}=n$.

    4.  Any linearly independent vector set $a_1,a_2,\dots,a_m$ in $V$ can be transformed into a basis for $V$ by inserting some vectors.

2.  (Dimension Formula for Subspaces) Let $V_1, V_2$ be finite-dimensional vector spaces over $\Bbb{P}$, and assume $V_1+V_2$ and $V_1\cap V_2$ are also finite-dimensional. Then $\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)$.

    ???+ note "Proof"
        Let $\dim V_1=n_1$, $\dim V_2=n_2$, and $\dim(V_1\cap V_2)=m$.
        
        Take a basis $a_1,a_2,\dots,a_m$ for $V_1\cap V_2$, and extend it to bases for $V_1$ and $V_2$ respectively: $a_1,a_2,\dots,a_m,b_1,b_2,\dots,b_{n_1-m}$ and $a_1,a_2,\dots,a_m,c_1,c_2,\dots,c_{n_2-m}$.
        
        Next, we only need to prove that the vector set $a_1,a_2,\dots,a_m,b_1,b_2,\dots,b_{n_1-m},c_1,c_2,\dots,c_{n_2-m}$ is linearly independent.
        
        Suppose $\sum_{i=1}^m r_ia_i+\sum_{i=1}^{n_1-m} s_ib_i+\sum_{i=1}^{n_2-m} t_ic_i=\theta$.
        
        Then $\sum_{i=1}^{n_2-m} t_ic_i=-\sum_{i=1}^m r_ia_i-\sum_{i=1}^{n_1-m} s_ib_i$.
        
        Note that the left side of the equation is in $V_2$ and the right side is in $V_1$, so both sides are in $V_1\cap V_2$. Therefore, $\sum_{i=1}^{n_2-m} t_ic_i=\sum_{i=1}^m k_ia_i$.
        
        Thus $t_1=t_2=\dots=t_{n_2-m}=k_1=k_2=\dots=k_m=0$, which further implies $r_1=r_2=\dots=r_m=s_1=s_2=\dots=s_{n_1-m}=t_1=t_2=\dots=t_{n_2-m}=0$.

3.  Let $V_1, V_2$ be finite-dimensional vector spaces over $\Bbb{P}$, and assume $V_1+V_2$ and $V_1\cap V_2$ are also finite-dimensional. Then the following are equivalent:

    1.  $V_1+V_2=V_1\oplus V_2$.

    2.  $\dim V_1+\dim V_2=\dim(V_1+V_2)$.

    3.  If $a_1,a_2,\dots,a_n$ is a basis for $V_1$ and $b_1,b_2,\dots,b_m$ is a basis for $V_2$, then $a_1,a_2,\dots,a_n,b_1,b_2,\dots,b_m$ is a basis for $V_1+V_2$.

    ???+ note "Note"
        Properties 1 and 3 can be generalized to infinite-dimensional vector spaces.

## Examples

Consider bases for $\Bbb{R}^2$.

1.  As shown in the figure:

    ![](./images/basis-1.svg)

    $u,v$ form a basis.

2.  As shown in the figure:

    ![](./images/basis-2.svg)

    $u,v$ form a basis.

3.  As shown in the figure:

    ![](./images/basis-3.svg)

    $u,v$ do not form a basis because $u=-v$.

4.  As shown in the figure:

    ![](./images/basis-4.svg)

    $u,v,w$ do not form a basis because $u+4v+6w=\theta$.

## Orthogonal and Orthonormal Bases

If a basis $B$ of a vector space $V$ satisfies $\forall b,b'\in B,~(b,b')\ne 0\iff b=b'$ (i.e., they are pairwise orthogonal), then this basis is called an **orthogonal basis**.

If an orthogonal basis $B$ of a vector space $V$ also satisfies $\forall b\in B,~|b|=\sqrt{(b,b)}=1$, then this basis is called an **orthonormal basis**.

The basis of any finite-dimensional vector space $V$ can be transformed into an orthogonal basis via the [Gram–Schmidt process](https://en.wikipedia.org/wiki/Gram%E2%80%93Schmidt_process).

## Applications

Based on the content above, we can use linear bases to:

1.  Find the rank of a given set of vectors;
2.  Find a maximal linearly independent subset (or a basis for the space spanned by them) for a given set of vectors;
3.  Insert vectors into a given set and find a maximal linearly independent subset (or a basis for the spanned space) after the insertion;
4.  Determine if a vector can be linearly expressed by a found maximal linearly independent subset (or basis);
5.  Find special elements (such as the maximum or minimum element) in the space spanned by a found maximal linearly independent subset (or basis).

In OI, we generally refer to the linear basis in the $n$-dimensional real vector space $\mathbf{R}^n$ as the **real number linear basis**, and the linear basis in the $n$-dimensional Boolean domain vector space $\mathbf{Z}_2^n$ as the **XOR linear basis**.

???+ tip "Tip"
    Addition in $\mathbf{Z}_2$ is XOR, and multiplication is AND. It can be proven that $\mathbf{Z}_2$ is a field.
    
    It can be proven that the algebraic system $(\mathbf{Z}_2^n,+,\cdot,\mathbf{Z}_2)$ is a vector space, where:
    
    $$
    (a_1,\dots,a_n)+(b_1,\dots,b_n):=(a_1+b_1,\dots,a_n+b_n),
    $$
    
    $$
    k\cdot(a_1,\dots,a_n):=(ka_1,\dots,ka_n).
    $$
    
    That is, addition is XOR and scalar multiplication is AND.

Taking the XOR linear basis as an example, given a set of Boolean sequences $X=\{x_1,\dots,x_m\}$, we can construct an XOR linear basis $B=\{b_1,\dots,b_n\}$ with the following properties:

1.  The XOR sum of any non-empty subset of $B$ is non-zero;
2.  For any element $x$ in $X$, it can be represented as the XOR sum of some elements in $B$;
3.  For any set $B'$ satisfying the above two properties, the number of elements in $B'$ is no less than the number of elements in $B$.

We can use the XOR linear basis to:

1.  Determine if a number can be represented as the XOR sum of a subset of a given set;
2.  Find the number of ways to represent a number as the XOR sum of a subset of a given set;
3.  Find the maximum/minimum/$k$-th largest/$k$-th smallest XOR sum of a subset of a given set;
4.  Find the rank of a number among all possible XOR sums of subsets of a given set.

[^existence_basis]: The existence of a basis for any vector space is guaranteed by Zorn's Lemma.

### Construction Methods

Since an XOR linear basis is not fundamentally different from a real-number linear basis, we will use the XOR linear basis as an example. The code for a real-number linear basis requires only minor modifications.

#### Greedy Method

For each number $p$ in the original set, convert it to binary and scan from the highest bit to the lowest. For the $x$-th bit, if it is $1$: if $a_x$ does not exist, set $a_x \leftarrow p$ and terminate the scan; if it exists, set $p \leftarrow p~\text{xor}~a_x$.

To query the maximum XOR sum of any subset of the original set, scan the linear basis from the highest bit to the lowest. If XORing the current $a_x$ increases the answer, XOR the answer with $a_x$.

Why does this work? Because scanning from the highest bit to the lowest ensures that if we are at the $i$-th bit, we can guarantee the $i$-th bit of the answer is $1$, and there will be no further opportunities to change this bit.

To query the minimum XOR sum of any subset of the original set: if any number was reduced to $0$ during insertion, the minimum is $0$; otherwise, it is the smallest element in the linear basis.

To query whether a number can be represented as an XOR sum, perform a process similar to insertion. If the final number $p$ is reduced to $0$, it can be represented.

??? example "Code (Luogu P3812 [Template] Linear Basis)"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using ull = unsigned long long;

    ull p[64];

    void insert(ull x) {
      for (int i = 63; ~i; --i) {
        if (!(x >> i))  // The i-th bit of x is 0
          continue;
        if (!p[i]) {
          p[i] = x;
          break;
        }
        x ^= p[i];
      }
    }

    using std::cin;
    using std::cout;

    int main() {
      int n;
      cin >> n;
      ull a;
      for (int i = 1; i <= n; ++i) {
        cin >> a;
        insert(a);
      }
      ull ans = 0;
      for (int i = 63; ~i; --i) {
        ans = std::max(ans, ans ^ p[i]);
      }
      cout << ans << '\n';
      return 0;
    }
    ```

#### Gaussian Elimination Method

Gaussian elimination constructs the linear basis from the perspective of a system of linear equations; its correctness is self-evident.

??? example "Code (Luogu P3812 [Template] Linear Basis)"
    ```cpp
    #include <iostream>
    using ull = unsigned long long;
    constexpr int MAXN = 1e5 + 5;

    ull deg(ull num, int deg) { return num & (1ull << deg); }

    ull a[MAXN];
    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int n;
      cin >> n;
      for (int i = 1; i <= n; ++i) cin >> a[i];
      int row = 1;
      for (int col = 63; ~col && row <= n; --col) {
        for (int i = row; i <= n; ++i) {
          if (deg(a[i], col)) {
            std::swap(a[row], a[i]);
            break;
          }
        }
        if (!deg(a[row], col)) continue;
        for (int i = 1; i <= n; ++i) {
          if (i == row) continue;
          if (deg(a[i], col)) {
            a[i] ^= a[row];
          }
        }
        ++row;
      }
      ull ans = 0;
      for (int i = 1; i < row; ++i) {
        ans ^= a[i];
      }
      cout << ans << '\n';
      return 0;
    }
    ```

### Properties

The linear basis constructed by the greedy method has the following properties:

-   The linear basis contains no non-empty subset whose XOR sum is $0$.
-   The highest set bit of each number in the linear basis is unique.

The linear basis constructed by Gaussian elimination satisfies the following property:

-   The matrix after Gaussian elimination is in row-reduced echelon form.

    > This property encompasses the two properties satisfied by the greedy method.

    If you do not understand why this property holds, you can refer to [Gaussian Elimination](../numerical/gauss.md).

A sample is provided below:

```text
5
633 211 169 841 1008
```

Binary representation:

```text
1001111001
0011010011
0010101001
1101001001
1111110000
```

Linear basis generated by the greedy method:

```text
1001111001
0100110000
0011010011
0001111010
0000000000
0000010000
0000000000
0000000000
0000000000
0000000000
```

Linear basis generated by Gaussian elimination:

```text
1000000011
0100100000
0010101001
0001101010
0000010000
0000000000
0000000000
0000000000
0000000000
0000000000
```

This is a very useful property that helps us solve many problems more conveniently. For example: given a set of numbers, select some to XOR to maximize the result. If using the greedy method, you need to perform another greedy pass (if the current bit of `ans` is $0$, XORing will definitely improve it; otherwise, it will not). With Gaussian elimination, you can simply XOR all elements in the linear basis together.

For other classic problems (querying if a number can be represented, querying the $k$-th largest XOR sum, etc.), the linear basis obtained via Gaussian elimination is also more convenient.

### Time Complexity

Let the vector length be $n$ and the total number of vectors be $m$. The time complexity is $O(nm)$. The constant factor for Gaussian elimination is slightly larger.

For a real-number linear basis, the time complexity is $O(n^2m)$.

### Linear Basis Merging

Merging linear bases can be done by brute force: simply insert all elements of one linear basis into the other. The time complexity for a single merge is $O(n^2)$ (for XOR linear basis) or $O(n^3)$ (for real-number linear basis).

### Linear Basis Intersection

Strictly speaking, finding the intersection of linear bases means finding a basis for the intersection of the two linear spaces they span. This section introduces two algorithms. For both, the time complexity of a single intersection is $O(n^2)$ (for XOR linear basis) or $O(n^3)$ (for real-number linear basis).

#### Naive Algorithm

Let the linear bases to be intersected be $\alpha$ and $\beta$. The algorithm for intersection is a modification of the brute-force merge (using the XOR linear basis as an example):

-   Attempt to insert vectors $\beta_j$ from linear basis $\beta$ into $\alpha$ using the [Greedy Method](#greedy-method), and initialize the intersection basis $\gamma$ as an empty set.
-   During insertion, record the contribution of elements from $\beta$ to the vector being inserted. Specifically, maintain a new vector $b$, initialized to $\beta_j$. If the vector being inserted is XORed with the vector $a_x$ at the $x$-th position, the contribution $b$ must also be XORed with the contribution $b_x$ recorded at the $x$-th position.
-   If insertion is successful, and vector $\beta_j'$ is inserted at position $x$, update the recorded contribution $b_x$ at position $x$ to the contribution $b$ obtained during the process of forming $\beta_j'$.
-   If insertion is unsuccessful, insert the recorded contribution $b$ into $\gamma$.

The resulting linear basis $\gamma$ is the intersection; this algorithm simultaneously computes the union.

??? note "Explanation of the Algorithm"
    Let the merged linear basis be $\{\alpha_1,\cdots,\alpha_m,\beta'_{j_1},\cdots,\beta'_{j_\ell}\}$, where $\beta'_{j_k}$ is the final vector obtained when inserting $\beta_{j_k}$. Then, $\{\alpha_1,\cdots,\alpha_m,\beta_{j_1},\cdots,\beta_{j_\ell}\}$ is also a valid merged basis. Let $\beta^+$ be the set $\{\beta_{j_1},\cdots,\beta_{j_\ell}\}$. Every vector $c$ in the combined space can be uniquely represented as:
    
    $$
    c = a\oplus b
    $$
    
    where $a\in\operatorname{span}\alpha$ and $b\in\operatorname{span}\beta^+$. The $b$ in this decomposition is the "contribution of elements from $\beta$" that the algorithm **attempts** to record. Strictly speaking, it is the contribution of only those vectors in $\beta$ that were successfully inserted.
    
    For successful insertions, the final recorded $b$ is the $b$ term in the decomposition. Let $\beta_j\in\beta^+$. Initially, $\beta_j=0\oplus\beta_j$, which is already the correct decomposition of $\beta_j$ in the basis $\alpha\cup\beta^+$. When updating $\beta'_j=a\oplus b$ to $\beta'_j\oplus c_x$, since $\beta_j'\oplus c_x=(a\oplus a_x)\oplus(b\oplus b_x)$, updating $b$ to $b\oplus b_x$ preserves the correctness of the decomposition. By induction, when $\beta'_j$ is finally inserted into the merged basis, the recorded contribution $b$ is indeed the $b$ term.
    
    For unsuccessful insertions, the vector being inserted eventually becomes $0$, and the contribution $b$ is inserted into $\gamma$. Following the same logic, one finds that $\beta_j'=a\oplus b$ holds throughout, with $a\in\operatorname{span}\alpha$, though $b$ no longer belongs to $\operatorname{span}\beta^+$. This is because initially, in $\beta_j=0\oplus\beta_j$, the $\beta_j$ term does not belong to $\beta^+$. Aside from this, all XORed terms belong to $\operatorname{span}\beta^+$. Thus, $b\oplus\beta_j\in\operatorname{span}\beta^+$.
    
    Why does inserting these $b$ values into $\gamma$ yield the intersection basis? First, if inserting $\beta_j$ fails, we eventually get $0=a\oplus b$, where $a\in\operatorname{span}\alpha$ and $b\in\operatorname{span}(\beta^+\cup\{\beta_j\})\subseteq\operatorname{span}\beta$. Thus, $b=a$ must lie in the intersection space $\operatorname{span}\alpha\cap\operatorname{span}\beta$. Conversely, let $c$ be any element in the intersection. Since $c\in\operatorname{span}\beta$, it can be expressed as a linear combination of elements in $\beta$:
    
    $$
    c = \bigoplus_{\beta_j\in\beta}\lambda_j\beta_j,
    $$
    
    where $\lambda_j\in\{0,1\}$. For each $\beta_j\notin\beta^+$, let the corresponding contribution inserted into $\gamma$ be $b_j$. Then:
    
    $$
    c\oplus\bigoplus_{\beta_j\notin\beta^+}\lambda_jb_j = \bigoplus_{\beta_j\in\beta^+}\lambda_j\beta_j+\bigoplus_{\beta_j\notin\beta^+}\lambda_j(\beta_j\oplus b_j),
    $$
    
    Note that both $b_j$ and $c$ lie in the intersection space, so the left side must also lie in the intersection space and can be written as a linear combination of elements in $\alpha$. Meanwhile, all terms on the right are either in $\beta^+$ or are of the form $\beta_j\oplus b_j\in\beta^+$. Since $\alpha\cup\beta^+$ is linearly independent, all coefficients must be $0$, meaning $c=\bigoplus_{\beta_j\notin\beta^+}\lambda_jb_j\in\operatorname{span}\{b_1,\cdots,b_j\}$. This shows that the contributions $b$ of the vectors that could not be inserted span the intersection space.

The template code is as follows:

??? example "Code (Library Checker [Intersection of $\mathbf F_2$ vector spaces](https://judge.yosupo.jp/problem/intersection_of_f2_vector_spaces))"
    ```cpp
    #include <array>
    #include <iostream>

    class LinearBasis {
      static constexpr int K = 30;
      std::array<int, K> a;

      // Size of basis.
      int size() const {
        int res = 0;
        for (auto x : a) {
          if (x) {
            ++res;
          }
        }
        return res;
      }

     public:
      LinearBasis() : a{} {}

      // Insert vector x.
      void insert(int x) {
        for (int k = K - 1; ~k && x; --k) {
          if ((x >> k) & 1) {
            if (!a[k]) {
              a[k] = x;
            }
            x ^= a[k];
          }
        }
      }

      // Return a basis for *THIS intersecting RHS.
      LinearBasis intersect(const LinearBasis& rhs) const {
        LinearBasis res;
        std::array<int, K> c = a, b_parts = {};
        for (int i = K - 1; ~i; --i) {
          int x = rhs.a[i], b_part = x;
          for (int k = i; ~k && x; --k) {
            if ((x >> k) & 1) {
              if (!c[k]) {
                c[k] = x;
                b_parts[k] = b_part;
              }
              x ^= c[k];
              b_part ^= b_parts[k];
            }
          }
          res.insert(b_part);
        }
        return res;
      }

      // Output.
      void print() const {
        std::cout << size();
        for (auto x : a) {
          if (x) {
            std::cout << ' ' << x;
          }
        }
        std::cout << '\n';
      }
    };

    int main() {
      int t;
      std::cin >> t;
      for (; t; --t) {
        LinearBasis a, b;
        int n;
        std::cin >> n;
        for (; n; --n) {
          int x;
          std::cin >> x;
          a.insert(x);
        }
        int m;
        std::cin >> m;
        for (; m; --m) {
          int x;
          std::cin >> x;
          b.insert(x);
        }
        a.intersect(b).print();
      }
      return 0;
    }
    ```

#### Zassenhaus Algorithm

Another equivalent approach is the Zassenhaus algorithm, which also computes the union and intersection of two linear bases simultaneously. The complexity is identical.

The steps are as follows:

-   Initialize a linear basis $\gamma$ of vector length $2n$ as empty, where vectors are written in the form $(a,b)$ with both $a$ and $b$ of length $n$.
-   Insert elements $\alpha_i$ from $\alpha$ into $\gamma$ as $(\alpha_i, \alpha_i)$.
-   Insert elements $\beta_j$ from $\beta$ into $\gamma$ as $(\beta_j, 0)$.
-   In the final linear basis $\gamma$, for all non-zero elements $(c_k, d_k)$, the set of $c_k$ for which $c_k \neq 0$ forms a basis for the union of $\alpha$ and $\beta$, and the set of $d_k$ for which $c_k = 0$ forms a basis for the intersection of $\alpha$ and $\beta$.

The construction method for $\gamma$ can be the [Greedy Method](#greedy-method) or [Gaussian Elimination](#gaussian-elimination-method), provided that $\gamma$ is in row-echelon form.

Comparing the elimination steps of the Zassenhaus algorithm with the naive algorithm, it is clear that the Zassenhaus algorithm based on the greedy method is equivalent to the naive algorithm maintaining the contribution of elements in $\alpha$.

??? note "Proof of Correctness"
    Let $V$ be a linear space with subspaces $U=\operatorname{span}\alpha$ and $W=\operatorname{span}\beta$. The algorithm computes a basis $\gamma$ for the subspace:
    
    $$
    H = \operatorname{span}(\{(\alpha_i,\alpha_i):\alpha_i\in\alpha\}\cup\{(\beta_j,0):\beta_j\in\beta\})
    $$
    
    Consider the projection mapping $\pi:H\rightarrow V$ where $\pi(a,b)=a$. Then $\pi(H)=U+W$, and it is easy to verify:
    
    $$
    \begin{aligned}
    \ker\pi &= H\cap(\{0\}\times V) = \{0\}\times(U\cap W).
    \end{aligned}
    $$
    
    According to the [theorems on linear mappings](./linear-mapping.md#kernel-and-image-spaces-of-linear-mappings), $\dim H = \dim\pi(H)+\dim\ker\pi = \dim(U+W)+\dim(U\cap W)$.
    
    The row-echelon form ensures that the number of rows where $c_k \neq 0$ equals the row rank of $\alpha\cup\beta$, which is $\dim(U+W)$. The remaining non-zero rows have $c_k=0$ and are $\dim(U\cap W)$ in number. For these rows, $(0, d_k) \in \ker\pi$, so $d_k \in U\cap W$. Since these rows are linearly independent, the $d_k$ are linearly independent and form a basis for the intersection.

The template code is as follows:

??? example "Code (Library Checker [Intersection of $\mathbf F_2$ vector spaces](https://judge.yosupo.jp/problem/intersection_of_f2_vector_spaces))"
    ```cpp
    #include <iostream>
    #include <vector>

    class LinearBasis {
      int K;
      std::vector<long long> a;

     public:
      LinearBasis(int K) : K(K), a(K) {}

      // Insert vector x.
      void insert(long long x) {
        for (int k = K - 1; ~k && x; --k) {
          if ((x >> k) & 1) {
            if (!a[k]) {
              a[k] = x;
            }
            x ^= a[k];
          }
        }
      }

      // Output those not exceeding 2^k.
      void print(int k) const {
        int sz = 0;
        for (int i = 0; i < k; ++i) {
          if (a[i]) {
            ++sz;
          }
        }
        std::cout << sz;
        for (int i = 0; i < k; ++i) {
          if (a[i]) {
            std::cout << ' ' << a[i];
          }
        }
        std::cout << '\n';
      }
    };

    int main() {
      constexpr int K = 30;
      int t;
      std::cin >> t;
      for (; t; --t) {
        LinearBasis c(K << 1);
        int n;
        std::cin >> n;
        for (; n; --n) {
          int x;
          std::cin >> x;
          c.insert(((long long)x << K) | x);
        }
        int m;
        std::cin >> m;
        for (; m; --m) {
          int x;
          std::cin >> x;
          c.insert((long long)x << K);
        }
        c.print(K);
      }
      return 0;
    }
    ```

Note that when outputting, you only need to consider vectors where the first $n$ bits are all zero.

### Extension: Prefix Linear Basis

This section discusses only the XOR linear basis case, assuming that a single vector can be stored in $O(1)$ space and that a single operation always has $O(1)$ complexity.

For scenarios requiring multiple queries for the maximum XOR sum of a range, a common approach is to use a [Cat Tree](../../ds/cat-tree.md) combined with a linear basis, which has a time complexity of $O(nm\log m + n^2q)$, where $n$ is the vector length, $m$ is the sequence length, and $q$ is the number of queries. Another feasible approach is to use a prefix linear basis (also known as a timestamp linear basis), which can reduce the complexity to $O(n(m+q))$.

A prefix linear basis maintains the linear basis of all suffixes for each prefix of the sequence, thereby supporting queries for the linear basis of any arbitrary range. Note that the linear bases of suffixes $[j, i]$ for a given prefix $[1, i]$ are nested; that is, the linear basis of $[j, i]$ always contains the linear basis of $[j+1, i]$. Therefore, there are at most $n$ distinct linear bases among these suffixes, and they can always be obtained by gradually adding new vectors to an empty set from $[i, i]$ down to $[1, i]$. Thus, by utilizing this monotonicity, we only need to tag each added vector $v$ with the maximum index $t$ at which it appears, allowing us to store all suffix linear bases in $O(n)$ space. Furthermore, when querying the linear basis corresponding to range $[j, i]$, we simply retain those vectors in the prefix linear basis at $i$ that have a tag $t \ge j$.

We can refer to the tag $t$ of each vector $v$ as its timestamp. A vector $v$ in the linear basis can always be represented as an XOR sum of certain elements from the original sequence, such as $v_{i_1} \oplus v_{i_2} \oplus \cdots \oplus v_{i_k}$. Among all such possible representations, the maximum of the minimum indices is $t$, i.e.,

$$
t(v) = \max\{j:\exists i_1,\cdots,i_k\in[j,i]\text{ s.t. }v=v_{i_1}\oplus v_{i_2}\oplus\cdots\oplus v_{i_k}\}.
$$

This expression is merely a formalization of the description in the previous paragraph. It suggests that to maintain the timestamp of each vector $v$ in the linear basis, we only need to greedily select the newest possible vectors to replace older ones.

Based on the [Greedy Method](#greedy-method) for constructing a linear basis mentioned above, the prefix linear basis construction is adjusted as follows:

-   For each vector $a_x$ retained in the linear basis, store a timestamp $t_x$, initially set to $0$.
-   When adding the $i$-th vector $v$ from the sequence, scan from the highest bit to the lowest bit while recording the current time $i$.
-   If the $x$-th bit of $v$ is one, compare the timestamp $t_x$ of the existing vector $a_x$ in the linear basis with the current time $i$:
    -   If $i > t_x$, meaning the vector to be added is more recent, set $a_x$ to $v$, update the timestamp to $i$, and continue the addition process with the old $a_x \oplus v$ using the previously recorded time $t_x$.
    -   If $i < t_x$, meaning the vector to be added is older, do not update $a_x$ or $t_x$; instead, XOR $v$ with $a_x$ and continue the addition process.

In other words, if the current bit can be represented by a newer vector, use the newer vector directly; otherwise, keep the original vector. When updating the vector at position $x$, we cannot store the result of the XOR $a_x \oplus v$ at position $x$ because the timestamp of the result $a_x \oplus v$ is $\min\{t(a_x), t(v)\} = t(a_x)$, which is less than the timestamp $t(v)$ of the vector $v$ being added. For the same reason, the [Gaussian Elimination](#gaussian-elimination-method) method for constructing a linear basis is no longer suitable for constructing a prefix linear basis, as upward updates during construction may violate the timestamp property.

The template code is as follows:

??? example "Code (Codeforces [1100F Ivan and Burgers](https://codeforces.com/problemset/problem/1100/F))"
    ```cpp
    #include <algorithm>
    #include <array>
    #include <iostream>
    #include <numeric>
    #include <vector>

    class LinearBasis {
      static constexpr int K = 20;
      std::array<int, K> a, t;

     public:
      LinearBasis() : a{}, t{} {}

      // Insert vector x at time i.
      void insert(int x, int i) {
        for (int k = K - 1; ~k && x; --k) {
          if (((x >> k) & 1)) {
            if (i > t[k]) {
              std::swap(a[k], x);
              std::swap(t[k], i);
            }
            x ^= a[k];
          }
        }
      }

      // Find max xor of subsets of elements from time i till now.
      int query(int i) const {
        int res = 0;
        for (int k = K - 1; ~k; --k) {
          if (t[k] >= i && (res ^ a[k]) > res) {
            res ^= a[k];
          }
        }
        return res;
      }
    };

    int main() {
      int n;
      std::cin >> n;
      std::vector<int> c(n + 1);
      for (int i = 1; i <= n; ++i) std::cin >> c[i];
      int q;
      std::cin >> q;
      std::vector<std::array<int, 2>> qu(q);
      for (auto& v : qu) std::cin >> v[0] >> v[1];
      std::vector<int> ids(q);
      std::iota(ids.begin(), ids.end(), 0);
      std::sort(ids.begin(), ids.end(),
                [&](int l, int r) -> bool { return qu[l][1] < qu[r][1]; });
      LinearBasis lb;
      std::vector<int> res(q);
      for (int i = 1, j = 0; i <= n; ++i) {
        lb.insert(c[i], i);
        for (; j < q && qu[ids[j]][1] == i; ++j) {
          res[ids[j]] = lb.query(qu[ids[j]][0]);
        }
      }
      for (int x : res) std::cout << x << '\n';
      return 0;
    }
    ```

If online queries are required, one can also store the prefix linear basis at every prefix using $O(mn)$ space and query it, which can be viewed as a form of "persistent" linear basis. If the properties of a linear basis obtained via Gaussian elimination are needed, they can be handled separately during the query.

### Practice Problems

-   [Luogu P3812 [Template] Linear Basis](https://www.luogu.com.cn/problem/P3812)
-   [Acwing 3164. Linear Basis](https://www.acwing.com/problem/content/description/3167)
-   [SGU 275 to xor or not xor](https://codeforces.com/problemsets/acmsguru/problem/99999/275)
-   [HDU 3949 XOR](https://acm.hdu.edu.cn/showproblem.php?pid=3949)
-   [HDU 6579 Operation](https://acm.hdu.edu.cn/showproblem.php?pid=6579)
-   [Luogu P4151 [WC2011] Maximum XOR Path](https://www.luogu.com.cn/problem/P4151)
-   [Library Checker - Intersection of $\mathbf F_2$ vector spaces](https://judge.yosupo.jp/problem/intersection_of_f2_vector_spaces)
-   [AtCoder Grand Contest 045 A - Xor Battle](https://atcoder.jp/contests/agc045/tasks/agc045_a)
-   [Codeforces 1100F Ivan and Burgers](https://codeforces.com/problemset/problem/1100/F)
-   [Luogu P3292 [SCOI2016] Lucky Numbers](https://www.luogu.com.cn/problem/P3292)

## References and Notes

1.  Qiu Weisheng, *Higher Algebra (Vol. 2)*. Tsinghua University Press.
2.  [Basis (linear algebra) - Wikipedia](https://en.wikipedia.org/wiki/Basis_%28linear_algebra%29)
3.  [Vector Basis -- from Wolfram MathWorld](https://mathworld.wolfram.com/VectorBasis.html)
4.  [Zassenhaus algorithm - Wikipedia](https://en.wikipedia.org/wiki/Zassenhaus_algorithm)

[^existence_basis]: [Proof that every vector space has a basis](https://en.wikipedia.org/wiki/Basis_%28linear_algebra%29#Proof_that_every_vector_space_has_a_basis)
