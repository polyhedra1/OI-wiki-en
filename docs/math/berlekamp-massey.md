author: AntiLeaf

The Berlekamp–Massey algorithm is an algorithm used to find the shortest linear recurrence for a given sequence. Given a sequence of length $n$, if the order of its shortest linear recurrence is $m$, the Berlekamp–Massey algorithm can find the shortest linear recurrence for every prefix of the sequence in $O(nm)$ time. In the worst case, $m = O(n)$, so the worst-case time complexity of the algorithm is $O(n^2)$.

### Definition

The linear recurrence for a sequence $\{a_0 \dots a_{n - 1} \}$ is defined as a sequence $\{r_0\dots r_m\}$ satisfying the following equation:

$\sum_{j = 0} ^ m r_j a_{i - j} = 0, \forall i \ge m$

where $r_0 = 1$. $m$ is called the **order** of the recurrence.

The shortest linear recurrence of the sequence $\{a_i\}$ is the recurrence with the minimum order.

### Algorithm

Slightly different from the definition above, we define a new set of recurrence coefficients $\{f_0 \dots f_{m - 1}\}$ satisfying:

$a_i = \sum_{j = 0} ^ {m - 1} f_j a_{i - j - 1}, \forall i \ge m$

It is easy to see that $f_i = -r_{i + 1}$, and the order $m$ is the same as defined previously.

We can find the recurrence relation incrementally, considering each element of $\{a_i\}$ in order and adjusting the recurrence coefficients $\{f_i\}$ whenever the recurrence fails. For convenience, let $F_i = \{f_{i, j}\}$ denote the shortest linear recurrence for the first $i$ elements.

Initially, $F_0 = \{\}$. Suppose the recurrence coefficients $F_{i - 1}$ hold for the first $i - 1$ terms of the sequence $\{a_i\}$. For the $i$-th term, there are two cases:

1.  The recurrence coefficients also hold for $a_i$. In this case, no adjustment is needed; simply set $F_i = F_{i - 1}$.
2.  The recurrence coefficients do not hold for $a_i$. In this case, we need to adjust $F_{i - 1}$ to obtain $F_i$.

Let $\Delta_i = a_i - \sum_{j = 0} ^ m f_{i - 1, j} a_{i - j - 1}$, which is the difference between $a_i$ and the value predicted by $F_{i - 1}$.

If this is the first time we are modifying the recurrence coefficients, it means $a_i$ is the first non-zero term in the sequence. In this case, simply set $F_i$ to a sequence of $i$ zeros; this is clearly a valid shortest linear recurrence.

Otherwise, let $k$ be the number of terms considered when the recurrence coefficients were last modified. If there exists a sequence $G = \{g_0 \dots g_{m' - 1}\}$ such that:

$\sum_{j = 0} ^ {m' - 1} g_j a_{i' - j - 1} = 0, \forall i' \in [m', i)$

and $\sum_{j = 0} ^ {m' - 1} g_j a_{i - j - 1} = \Delta_i$, then it is not difficult to see that adding $F_k$ and $G$ element-wise yields a valid recurrence coefficient set $F_i$.

Consider how to construct $G$. A feasible construction is:

$G = \{0, 0, \dots, 0, \frac{\Delta_i}{\Delta_k}, -\frac{\Delta_i}{\Delta_k}F_{k-1}\}$

where there are $i - k - 1$ zeros at the beginning, and $-\frac{\Delta_i}{\Delta_k} F_{k-1}$ denotes the sequence $F_{k-1}$ with each term multiplied by $-\frac{\Delta_i}{\Delta_k}$.

It is easy to verify that $\sum_{j = 0} ^ {m' - 1} g_j a_{i - j - 1} = \Delta_k \frac{\Delta_i}{\Delta_k} = \Delta_i$, so this constructs a valid $G$. Assign $F_i$ to be the result of adding $F_k$ and $G$ element-wise.

If the recurrence $\{r_i\}$ as defined initially is required, simply negate all $\{f_j\}$ and prepend $r_0 = 1$.

As seen from the algorithm flow, if the order of the shortest linear recurrence is $m$, the complexity is $O(nm)$. In the worst case, $m = O(n)$, so the worst-case complexity is $O(n^2)$.

When implementing the algorithm, since we only need the recurrence coefficients $F_k$ from the last adjustment, we only need to store the current recurrence coefficients and the coefficients from the last adjustment if we only need the shortest linear recurrence for the entire sequence. The space complexity is $O(n)$.

??? note "Reference Implementation"
    ```cpp
    vector<int> berlekamp_massey(const vector<int> &a) {
      vector<int> v, last;  // v is the answer, 0-based, p is the modulus
      int k = -1, delta = 0;
    
      for (int i = 0; i < (int)a.size(); i++) {
        int tmp = 0;
        for (int j = 0; j < (int)v.size(); j++)
          tmp = (tmp + (long long)a[i - j - 1] * v[j]) % p;
    
        if (a[i] == tmp) continue;
    
        if (k < 0) {
          k = i;
          delta = (a[i] - tmp + p) % p;
          v = vector<int>(i + 1);
    
          continue;
        }
    
        vector<int> u = v;
        int val = (long long)(a[i] - tmp + p) * power(delta, p - 2) % p;
    
        if (v.size() < last.size() + i - k) v.resize(last.size() + i - k);
    
        (v[i - k - 1] += val) %= p;
    
        for (int j = 0; j < (int)last.size(); j++) {
          v[i - k + j] = (v[i - k + j] - (long long)val * last[j]) % p;
          if (v[i - k + j] < 0) v[i - k + j] += p;
        }
    
        if ((int)u.size() - i < (int)last.size() - k) {
          last = u;
          k = i;
          delta = a[i] - tmp;
          if (delta < 0) delta += p;
        }
      }
    
      for (auto &x : v) x = (p - x) % p;
      v.insert(v.begin(), 1);
    
      return v;  // $\forall i, \sum_{j = 0} ^ m a_{i - j} v_j = 0$
    }
    ```

The naive Berlekamp–Massey algorithm solves for the shortest linear recurrence of a finite sequence. If the sequence is infinite but an upper bound on the order of the shortest linear recurrence is known, one only needs to take the first $2m$ terms of the sequence to find the shortest linear recurrence for the entire sequence. (Proof omitted)

### Applications

Because the Berlekamp–Massey algorithm has poor numerical stability, it is rarely used for problems involving real numbers. For the sake of discussion, we assume all operations are performed in the residue system of a prime $p$.

#### Finding the Shortest Linear Recurrence of a Vector or Matrix Sequence

To find the shortest linear recurrence of a vector sequence $\boldsymbol{v}_i$ where the vectors have dimension $n$, we can pick a random $n$-dimensional row vector $\mathbf u^T$ and calculate the shortest linear recurrence of the scalar sequence $\{\boldsymbol{u}^T\boldsymbol{v}_i\}$. By the Schwartz–Zippel Lemma, the shortest linear recurrence of the two is the same with probability at least $1 - \frac n p$.

Finding the shortest linear recurrence of a matrix sequence $\{A_i\}$ is similar. If the matrices are of size $n \times m$, simply pick a random $1 \times n$ row vector $\mathbf u^T$ and an $m \times 1$ column vector $\boldsymbol{v}$, and calculate the shortest linear recurrence of the scalar sequence $\{\boldsymbol{u}^T A_i \boldsymbol{v}\}$. By the Schwartz–Zippel Lemma, the probability that they are the same is at least $1 - \frac{n + m} p$.

#### Optimizing Matrix Exponentiation

Let $\boldsymbol{f}_i$ be an $n$-dimensional column vector, and the transition satisfy $\boldsymbol{f}_i = A \boldsymbol{f}_{i - 1}$. It can be observed that $\{\boldsymbol{f}_i\}$ is a linear recurrence vector sequence of order at most $n$. (Proof omitted)

We can brute-force calculate $\boldsymbol{f}_0 \dots \boldsymbol{f}_{2n - 1}$, then use the method mentioned above to find the shortest linear recurrence of $\{\boldsymbol{f}_i\}$, and finally invoke [Linear Recurrence with Constant Coefficients](./poly/linear-recurrence.md).

If we need to find the vector $\boldsymbol{f}_m$, the complexity is $O(n^3 + n\log n \log m)$. If $A$ is a sparse matrix with only $k$ non-zero entries, the complexity can be reduced to $O(nk + n\log n \log m)$. However, since the algorithm requires at least $O(nk)$ for preprocessing, one can also use the $O(n^2 \log m)$ linear recurrence algorithm if the constraints are not tight, which is also acceptable.

#### Finding the Minimal Polynomial of a Matrix

The minimal polynomial of a square matrix $A$ is the polynomial $f$ of minimum degree such that $f(A) = 0$.

In fact, the minimal polynomial is the shortest linear recurrence of $\{A^i\}$, so one can directly call the Berlekamp–Massey algorithm. If $A$ is an $n \times n$ square matrix, the degree of the minimal polynomial is clearly at most $n$.

The bottleneck is calculating $A^i$, as direct matrix multiplication would lead to $O(n^4)$. However, considering that finding the shortest linear recurrence of a matrix sequence actually involves finding the shortest linear recurrence of $\{\boldsymbol{u}^T A^i \boldsymbol{v}\}$, we only need to compute $A^i \boldsymbol{v}$.

Assuming $A$ has $k$ non-zero entries, the complexity is $O(kn + n^2)$.

#### Finding the Determinant of a Sparse Matrix

If the characteristic polynomial of a square matrix $A$ can be found, the determinant is the constant term multiplied by $(-1)^n$. However, the minimal polynomial is not necessarily the characteristic polynomial.

In fact, if $A$ is multiplied by a random diagonal matrix $B$, the minimal polynomial of $AB$ is the characteristic polynomial with probability at least $1 - \frac {2n^2 - n} p$. Finally, divide by $\text{det}\;B$.

Let $A$ be an $n \times n$ square matrix with $k$ non-zero entries; the complexity is $O(kn + n ^ 2)$.

#### Finding the Rank of a Sparse Matrix

Let $A$ be an $n \times m$ matrix. First, pick a random $n \times n$ diagonal matrix $P$ and an $m \times m$ diagonal matrix $Q$, then calculate the minimal polynomial of $P A Q A^T P$.

Actually, there is no need to perform matrix multiplication; since calculating the minimal polynomial requires multiplying $P A Q A^T P$ by a vector, we can multiply these matrices into the vector one by one. The answer is the degree of the minimal polynomial after removing all factors of $x$.

Let $A$ have $k$ non-zero entries, and $n \le m$; the complexity is $O(kn + n ^ 2)$.

#### Solving Sparse Systems of Linear Equations

**Problem**: Given $A \mathbf x = \mathbf b$, where $A$ is an $n \times n$ **full-rank** sparse matrix, and $\mathbf b$ and $\mathbf x$ are $n \times 1$ column vectors. $A$ and $\mathbf b$ are known; we need to solve for $\mathbf x$ in complexity lower than $n^\omega$.

**Approach**: Clearly $\mathbf x = A^{-1} \mathbf b$. If we can find the minimal recurrence $\{r_0 \dots r_{m - 1}\}$ ($m \le n$) for $\{A^i \mathbf b\}$ ($i \ge 0$), then we have the conclusion:

$A^{-1} \mathbf b = -\frac 1 {r_{m - 1}} \sum_{i = 0} ^ {m - 2} A^i \mathbf b r_{m - 2 - i}$

(Proof omitted)

Since $A$ is a sparse matrix, we can directly compute $\mathbf b \dots A^{2n - 1} \mathbf b$ by definition.

Similarly, assuming $A$ has $k$ non-zero entries, the complexity is $O(kn + n^2)$.

??? note "Reference Implementation"
    ```cpp
    vector<int> solve_sparse_equations(const vector<tuple<int, int, int>> &A,
                                       const vector<int> &b) {
      int n = (int)b.size();  // 0-based
    
      vector<vector<int>> f({b});
    
      for (int i = 1; i < 2 * n; i++) {
        vector<int> v(n);
        auto &u = f.back();
    
        for (auto [x, y, z] : A)  // [x, y, value]
          v[x] = (v[x] + (long long)u[y] * z) % p;
    
        f.push_back(v);
      }
    
      vector<int> w(n);
      mt19937 gen;
      for (auto &x : w) x = uniform_int_distribution<int>(1, p - 1)(gen);
    
      vector<int> a(2 * n);
      for (int i = 0; i < 2 * n; i++)
        for (int j = 0; j < n; j++) a[i] = (a[i] + (long long)f[i][j] * w[j]) % p;
    
      auto c = berlekamp_massey(a);
      int m = (int)c.size();
    
      vector<int> ans(n);
    
      for (int i = 0; i < m - 1; i++)
        for (int j = 0; j < n; j++)
          ans[j] = (ans[j] + (long long)c[m - 2 - i] * f[i][j]) % p;
    
      int inv = power(p - c[m - 1], p - 2);
    
      for (int i = 0; i < n; i++) ans[i] = (long long)ans[i] * inv % p;
    
      return ans;
    }
    ```

### Practice Problems

1.  [LibreOJ #163. Gaussian Elimination 2](https://loj.ac/p/163)
2.  [ICPC2021 Taipei Gym103443E. Composition with Large Red Plane, Yellow, Black, Gray, and Blue](https://codeforces.com/gym/103443/problem/E)
