author: Xeonacid, nocriz, ZnPdCo

## Overview

The Walsh Transform [^note1] is an alternative method to the Discrete Fourier Transform used in spectral analysis and is widely applied in signal processing. While the FFT uses `double` precision floating-point numbers, the Walsh transform decomposes signals against square waves of different oscillation frequencies. Consequently, all coefficients are integers of the same absolute value, eliminating the need for floating-point multiplications and thereby improving computational speed.

Therefore, the core ideas of FWT and FFT are essentially the same: both are transformations applied to arrays. Let us denote the result of applying the Fast Walsh Transform to an array $A$ as $FWT[A]$.

The core idea of FWT is as follows:

We need a new sequence $C$, obtained from sequence $A$ and sequence $B$ through a specific operation rule, i.e., $C = A \cdot B$;

We first transform forward to obtain the sequences $FWT[A]$ and $FWT[B]$, then compute $FWT[C]$ in $O(n)$ time complexity based on $FWT[C] = FWT[A] \cdot FWT[B]$, where $\cdot$ denotes pointwise multiplication of the sequences;

Then, we apply the inverse operation to obtain the original sequence $C$. The time complexity is $O(n \log{n})$.

In competitive programming, FWT is used to solve bitwise convolution problems on indices.

Formula: $C_{i} = \sum_{i=j \oplus k}A_{j} B_{k}$

(where $\oplus$ is some binary bitwise operation)

Below, we take $\cup$ (bitwise OR), $\cap$ (bitwise AND), and $\oplus$ (bitwise XOR) as examples.

## FWT Operations

### OR Operation

If $k = i \cup j$, then the positions where $i$ has binary digits of $1$ and the positions where $j$ has binary digits of $1$ must form a subset of the positions where $k$ has binary digits of $1$.

To obtain $FWT[C] = FWT[A] \cdot FWT[B]$, we need to construct the rules for this FWT.

According to the definition, we can naturally construct $FWT[A]_i = A'_i = \sum_{i=i\cup j}A_{j}$, which indicates that $j$ satisfies the condition that its binary $1$s are a subset of $i$.

Then we have:

$$
\begin{aligned}
FWT[A]_i\cdot FWT[B]_i&=\left(\sum_{i\cup j=i} A_j\right)\left(\sum_{i\cup k=i} B_k\right) \\
&=\sum_{i\cup j=i}\sum_{i\cup k=i}A_jB_k \\
&=\sum_{i\cup(j\cup k)=i}A_jB_k \\
&= FWT[C]_i
\end{aligned}
$$

Next, let's look at how to compute $FWT[A]$.

First of all, we certainly cannot just iterate over everything, as that would take $O(n^2)$ complexity. Since a global enumeration is infeasible, we consider divide and conquer.

We split the entire interval in half. In fact, after splitting the interval, writing the indices in binary form reveals a clear pattern.

Let $A_0$ denote the first half of $A$, and $A_1$ denote the second half of the interval. Then for $A_0$, the highest bit of the maximum index is $0$, and its subsets are simply its own subsets (since the highest bit is already $0$). However, for $A_1$, the highest bit is $1$, so the valid subsets satisfying the condition include not only its own subsets but also those with the highest bit being $0$, namely:

$$
FWT[A] = merge(FWT[A_0], FWT[A_0] + FWT[A_1])
$$

Here, `merge` means concatenating two arrays like string concatenation, and $+$ represents standard addition, meaning element-wise addition of corresponding binary positions.

In this way, we can complete the concatenation within $O(\log{n})$ time complexity via divide and conquer. Since each concatenation requires a single operation, we obtain $FWT[A]$ in $O(n\log{n})$ time complexity.

Next is the inversion. Inversion is actually very simple. Since we know that the subsets of $A_0$ itself are just itself ($A_0 = FWT[A_0]$), and the subsets corresponding to $A_1$ are $FWT[A_0] + FWT[A_1]$, we can easily derive the recurrence relation for inversion:

$$
UFWT[A'] = merge(UFWT[A_0'], UFWT[A_1'] - UFWT[A_0'])
$$

Below we provide the code implementation. It is easy to see that the forward and inverse transforms can be combined into a single function, where $\text{type}=1$ for the forward transform and $\text{type}=-1$ for the inverse transform.

???+ note "Implementation"
    ```cpp
    void Or(ll *a, ll type) {  // Iterative implementation, smaller constant
      for (ll x = 2; x <= n; x <<= 1) {
        ll k = x >> 1;
        for (ll i = 0; i < n; i += x) {
          for (ll j = 0; j < k; j++) {
            (a[i + j + k] += a[i + j] * type) %= P;
          }
        }
      }
    }
    ```

### AND Operation

By analogy with the OR operation, we can obtain similar conclusions for the AND operation:

$$
FWT[A] = merge(FWT[A_0] + FWT[A_1], FWT[A_1])
$$

$$
UFWT[A'] = merge(UFWT[A_0'] - UFWT[A_1'], UFWT[A_1'])
$$

Below we provide the code implementation. $\text{type}=1$ for the forward transform and $\text{type}=-1$ for the inverse transform.

???+ note "Implementation"
    ```cpp
    void And(ll *a, ll type) {
      for (ll x = 2; x <= n; x <<= 1) {
        ll k = x >> 1;
        for (ll i = 0; i < n; i += x) {
          for (ll j = 0; j < k; j++) {
            (a[i + j] += a[i + j + k] * type) %= P;
          }
        }
      }
    }
    ```

### XOR Operation

The XOR convolution is based on the following principle:

If we let $x \circ y$ denote the parity of the number of $1$s in $x \cap y$, i.e., $x \circ y = \text{popcnt}(x \cap y) \bmod 2$, then it is easy to see that $(x \circ y) \oplus (x \circ z) = x \circ (y \oplus z)$.

The operation for $FWT[A]$ is also quite straightforward to derive.

Let $FWT[A]_i = \sum_{i\circ j=0}A_j - \sum_{i\circ j=1}A_j$. Let us prove the correctness of $FWT[C] = FWT[A] \cdot FWT[B]$:

$$
\begin{aligned}
FWT[A]_iFWT[B]_i&=\left(\sum_{i\circ j=0}A_j-\sum_{i\circ j=1}A_j\right)\left(\sum_{i\circ k=0}B_k-\sum_{i\circ k=1}B_k\right) \\
&=\left(\sum_{i\circ j=0}A_j\sum_{i\circ k=0}B_k+\sum_{i\circ j=1}A_j\sum_{i\circ k=1}B_k\right)-\left(\sum_{i\circ j=0}A_j\sum_{i\circ k=1}B_k+\sum_{i\circ j=1}A_j\sum_{i\circ k=0}B_k\right) \\
&=\sum_{(j\oplus k)\circ i=0}A_jB_k-\sum_{(j\oplus k)\circ i=1}A_jB_k \\
&=FWT[C]_i
\end{aligned}
$$

Let's see how to quickly compute the values of $A$ and $B$, again using divide and conquer:

For the sub-sequence $FWT[A_0]$ where the current bit of $i$ is $0$, performing the $\circ$ operation reveals that calculating with $0$ or $1$ yields the same result because $0 \cap 0 = 0, 0 \cap 1 = 0$. Therefore, in $FWT[A] = \sum_{i\circ j=0}A_j - \sum_{i\circ j=1}A_j$, the term $\sum_{i\circ j=1}A_j = 0$.

For the sub-sequence $A_1$ where the current bit of $i$ is $1$, performing the $\circ$ operation reveals that calculating with $0$ yields $0$, and calculating with $1$ yields $1$ (since $1 \cap 0 = 0, 1 \cap 1 = 1$).

Combining these, we have:

$$
FWT[A]=merge((FWT[A_0]+FWT[A_1])-0, FWT[A_0]-FWT[A_1])
$$

Which is:

$$
FWT[A] = merge(FWT[A_0] + FWT[A_1], FWT[A_0] - FWT[A_1])
$$

The inverse transform can be easily obtained as:

$$
UFWT[A'] = merge(\frac{UFWT[A_0'] + UFWT[A_1']}{2}, \frac{UFWT[A_0'] - UFWT[A_1']}{2})
$$

Here is the code, where $\text{type}=1$ for the forward transform and $\text{type}=\frac{1}{2}$ for the inverse transform.

???+ note "Implementation"
    ```cpp
    void Xor(ll *a, ll type) {
      for (ll x = 2; x <= n; x <<= 1) {
        ll k = x >> 1;
        for (ll i = 0; i < n; i += x) {
          for (ll j = 0; j < k; j++) {
            (a[i + j] += a[i + j + k]) %= P;
            (a[i + j + k] = a[i + j] - a[i + j + k] * 2) %= P;
            (a[i + j] *= type) %= P;
            (a[i + j + k] *= type) %= P;
          }
        }
      }
    }
    ```

### XNOR Operation

By analogy with the XOR operation, we can give the formula:

$FWT[A]_{i} = \sum_{C_1}A_{j} - \sum_{C_2}A_{j}$ (where $C_1$ represents cases where the number of positions that are simultaneously $0$ in the binary representations of $i$ and $j$ is even, and $C_2$ represents odd counts)

$$
FWT[A] = merge(FWT[A_1] - FWT[A_0], FWT[A_1] + FWT[A_0])
$$

$$
UFWT[A'] = merge(\frac{UFWT[A_1'] - UFWT[A_0']}{2}, \frac{UFWT[A_1'] + UFWT[A_0']}{2})
$$

## Another Perspective on FWT

Let $c(i,j)$ be the contribution coefficient of $A_j$ to $FWT[A]_i$. We can re-describe the FWT transformation process as:

$$
FWT[A]_i = \sum_{j=0}^{n-1} c(i,j) A_j
$$

Since we have:

$$
FWT[A]_i\cdot FWT[B]_i=FWT[C]_i
$$

We can easily prove that: $c(i,j)c(i,k)=c(i,j\odot k)$, where $\odot$ is any bitwise operation.

At the same time, the function $c$ has an important property: it can be processed bit by bit.

For example, when we perform the transformation:

$$
FWT[A]_i = \sum_{j=0}^{n-1} c(i,j) A_j
$$

Doing it this way is relatively inefficient. Let's break it down:

$$
FWT[A]_i = \sum_{j=0}^{n/2-1} c(i,j) A_j+\sum_{j=n/2}^{n-1} c(i,j) A_j
$$

Considering the difference between $i$ and $j$ in the preceding and succeeding expressions, we find that only their highest bits differ.

Therefore, let $i', j'$ be the values of $i$ and $j$ with their highest bits removed, and denote $i_0$ as the highest bit of $i$. We have:

$$
FWT[A]_i = c(i_0,0)\sum_{j=0}^{n/2-1} c(i',j') A_j+c(i_0,1)\sum_{j=n/2}^{n-1} c(i',j') A_j
$$

If $i_0=0$, then we have:

$$
FWT[A]_i = c(0,0)\sum_{j=0}^{n/2-1} c(i',j') A_j+c(0,1)\sum_{j=n/2}^{n-1} c(i',j') A_j
$$

If $i_0=1$, then we have:

$$
FWT[A]_i = c(1,0)\sum_{j=0}^{n/2-1} c(i',j') A_j+c(1,1)\sum_{j=n/2}^{n-1} c(i',j') A_j
$$

In other words, we only need:

$$
\begin{bmatrix}
c(0,0) & c(0,1) \\
c(1,0) & c(1,1)
\end{bmatrix}
$$

four numbers to complete the transformation. We call this matrix a bit matrix.

To perform the inverse transformation, we need the inverse of the above bit matrix.

If the inverse matrix is $c^{-1}$, we can recover the original numbers through a similar operation:

$$
A_i = \sum_{j=0}^n c^{-1}(i,j) FWT[A]_j
$$

The inverse matrix does not necessarily exist; for instance, if there is a row of zeros or a column of zeros, the matrix has no inverse, and we must be extremely careful when constructing it.

### Bitwise OR

We can construct:

$$
\begin{bmatrix}
1 & 0 \\
1 & 1
\end{bmatrix}
$$

This satisfies $c(i,j)c(i,k)=c(i,j\cup k)$. We find that this is identical to what we derived earlier: $FWT[A]=\text{merge}(FWT[A_0], FWT[A_0]+FWT[A_1])$! Similarly, the matrix below also satisfies this condition, but we generally use the one above:

$$
\begin{bmatrix}
1 & 1 \\
1 & 0
\end{bmatrix}
$$

Although the matrix below also satisfies $c(i,j)c(i,k)=c(i,j\cup k)$, it contains a row of zeros and has no inverse, making it invalid:

$$
\begin{bmatrix}
0 & 0 \\
1 & 1
\end{bmatrix}
$$

To perform the inverse transform, we need to invert the matrix. Taking the **uppermost** matrix as an example, we get:

$$
\begin{bmatrix}
1 & 0 \\
-1 & 1
\end{bmatrix}
$$

Then, following the forward transform method, substitute the inverse transform matrix in.

### Bitwise AND

We can construct:

$$
\begin{bmatrix}
1 & 1 \\
0 & 1
\end{bmatrix}
$$

This satisfies $c(i,j)c(i,k)=c(i,j\cap k)$.

Inverse matrix:

$$
\begin{bmatrix}
1 & -1 \\
0 & 1
\end{bmatrix}
$$

### Bitwise XOR

We can construct:

$$
\begin{bmatrix}
1 & 1 \\
1 & -1
\end{bmatrix}
$$

This satisfies $c(i,j)c(i,k)=c(i,j\oplus k)$.

Inverse matrix:

$$
\begin{bmatrix}
0.5 & 0.5 \\
0.5 & -0.5
\end{bmatrix}
$$

## FWT is a Linear Transformation

FWT is a linear transformation. That is, it satisfies:

$$
FWT[A+B]=FWT[A]+FWT[B]
$$

and:

$$
FWT[c\cdot A]=c\cdot FWT[A]
$$

## $K$-Dimensional FWT

In fact, the essence of bitwise operations is operations on an $n$-dimensional $\{0,1\}$ vector. The OR operation corresponds to taking the $\max$ in each dimension, the AND operation corresponds to taking the $\min$ in each dimension, and the XOR operation corresponds to component-wise addition modulo $2$.

Bitwise operations have a property: each dimension of the vector is independent.

What happens if we extend $\{0,1\}$ to $[0,K)\cap \mathbf{Z}$, that is, extending it to base-$K$?

### max Operation

Extending the $\cup$ operation to base-$K$, we define $i\cup j$ as taking the component-wise $\max$, and we have:

$$
c(i,j)c(i,k)=c(i,j\cup k)
$$

If $j=k$, then the above expression becomes:

$$
c(i,j)c(i,j)=c(i,j)
$$

This means that the $1$s in each row can only appear before $0$s, otherwise it is invalid. By manually working it out, we can find a valid construction:

$$
\begin{bmatrix}
1 & 0 & 0 & 0 \\
1 & 1 & 0 & 0 \\
1 & 1 & 1 & 0 \\
1 & 1 & 1 & 1
\end{bmatrix}
$$

Inverting it gives:

$$
\begin{bmatrix}
1 & 0 & 0 & 0 \\
-1 & 1 & 0 & 0 \\
0 & -1 & 1 & 0 \\
0 & 0 & -1 & 1
\end{bmatrix}
$$

### min Operation

Extending the $\cap$ operation to base-$K$, we define $i\cap j$ as taking the component-wise $\min$, and we have:

$$
c(i,j)c(i,k)=c(i,j\cap k)
$$

If $j=k$, then the above expression becomes:

$$
c(i,j)c(i,j)=c(i,j)
$$

This means that the $1$s in each row can only appear after $0$s, otherwise it is invalid. By manually working it out, we can find a valid construction:

$$
\begin{bmatrix}
1 & 1 & 1 & 1 \\
0 & 1 & 1 & 1 \\
0 & 0 & 1 & 1 \\
0 & 0 & 0 & 1
\end{bmatrix}
$$

Inverting it gives:

$$
\begin{bmatrix}
1 & -1 & 0 & 0 \\
0 & 1 & -1 & 0 \\
0 & 0 & 1 & -1 \\
0 & 0 & 0 & 1
\end{bmatrix}
$$

The first two are rarely used; the more commonly used one is:

### Addition without Carry

Extending the $\oplus$ operation to base-$K$, we define $i\oplus j$ as component-wise addition followed by $\pmod K$, and we have:

$$
c(i,j)c(i,k)=c(i,j\oplus k)
$$

If we construct $c(i,j)=\omega_{K}^j$, we can satisfy the requirements:

$$
\omega_{K}^j\omega_{K}^k=\omega_{K}^{j\oplus k}
$$

However, if every row is identical, the matrix has no inverse. Thus, we can instead construct $c(i,j)=\omega_{K}^{(i-1)j}$.

We get the following matrix:

$$
\begin{bmatrix}
1 & 1 & 1 & \cdots & 1 \\
1 & \omega_{K}^1 & \omega_{K}^2 & \cdots & \omega_{K}^{K-1} \\
1 & \omega_{K}^2 & \omega_{K}^4 & \cdots & \omega_{K}^{2(K-1)} \\
1 & \omega_{K}^3 & \omega_{K}^6 & \cdots & \omega_{K}^{3(K-1)} \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
1 & \omega_{K}^{K-1} & \omega_{K}^{2(K-1)} & \cdots & \omega_{K}^{(K-1)(K-1)}
\end{bmatrix}
$$

This is the [Vandermonde Matrix](https://en.wikipedia.org/wiki/Vandermonde_matrix). Inverting it yields:

$$
\frac{1}{K}\begin{bmatrix}
1 & 1 & 1 & \cdots & 1 \\
1 & \omega_{K}^{-1} & \omega_{K}^{-2} & \cdots & \omega_{K}^{-(K-1)} \\
1 & \omega_{K}^{-2} & \omega_{K}^{-4} & \cdots & \omega_{K}^{-2(K-1)} \\
1 & \omega_{K}^{-3} & \omega_{K}^{-6} & \cdots & \omega_{K}^{-3(K-1)} \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
1 & \omega_{K}^{-(K-1)} & \omega_{K}^{-2(K-1)} & \cdots & \omega_{K}^{-(K-1)(K-1)}
\end{bmatrix}
$$

If the modulus given in our problem contains roots of unity, we can implement this easily.

However, **roots of unity may not exist modulo $m$**, so we consider field extension—artificially defining an element $x$ such that $x^K=1$, and then directly substituting $x$ into calculations so that each number becomes a polynomial of degree at most $K-1$ in $x$. We only need to compute modulo $x^K-1$. The matrix can then be represented as:

$$
\begin{bmatrix}
1 & 1 & 1 & \cdots & 1 \\
1 & x^1 & x^2 & \cdots & x^{K-1} \\
1 & x^2 & x^4 & \cdots & x^{2(K-1)} \\
1 & x^3 & x^6 & \cdots & x^{3(K-1)} \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
1 & x^{K-1} & x^{2(K-1)} & \cdots & x^{(K-1)(K-1)}
\end{bmatrix}
$$

However, doing this may introduce zero divisors, meaning **a single number could have multiple representations**, making it impossible to determine the true value of a number.

Instead of $\bmod {x^K-1}$, we consider taking modulo the cyclotomic polynomial $\Phi_{K}(x)$, which satisfies the condition that the order of $x$ is $K$ and it is irreducible over $\mathbb{Q}$. Therefore, we define the above calculations to be performed modulo $\Phi_{K}(x)$.

Another issue is that $\bmod \Phi_{K}(x)$ has a large constant factor (because $\Phi$ itself is a polynomial). But since $\Phi_{K}(x)\mid x^K-1$, we only need to compute modulo $x^K-1$ during the process and take modulo $\Phi_{K}(x)$ at the very end.

## Example Problems

???+ note "[CF 1103E Radix sum](https://www.luogu.com.cn/problem/CF1103E)"
    Given a sequence $a_1, a_2, \dots, a_n$ of length $n$, for each $p \in [0, n-1]$, find the number of integer sequences $i_1, i_2, \dots, i_n$ satisfying the following conditions, modulo $2^{58}$:
    
    -   $\forall j \in [1, n], i_j \in [1, n]$;
    -   $\sum_{j=1}^n a_{i_j} = p$, where addition is defined as decimal addition without carry.
    
    $n \le 10^5, a_i \le 10^5$
    
    ??? note "Solution"
        We can think of this as a DP: define the state $f_{i,s}$ as considering the first $i$ numbers, with the current addition state being $s$. Since the FWT transformation is linear, we can first transform it into FWT point-value representation, raise it to the $n$-th power, and then transform it back.
        
        This is straightforward, but the problem specifies a modulus of $2^{58}$. Notice that there are no roots of unity, so we consider field extension.
        
        Here, the cyclotomic polynomial is $\Phi_{10}(x) = x^4 - x^3 + x^2 - x + 1$.
        
        During UFWT, we need to divide by the base $10$, but $10$ has no modular inverse modulo $2^{58}$. In fact, $5$ has an inverse modulo $2^{58}$: $57646075230342349$, and we just need to additionally divide by $2$. Let the answer after dividing by $5$ be $x$, and the true answer be $y$, meaning $2^5y \equiv x \pmod{2^{64}}$. Clearly, we have $y \equiv \frac{x}{2^5} \pmod{2^{64-5}}$, which is $y \equiv \frac{x}{2^5} \pmod{2^{59}}$. Thus, we can simply divide the final answer by $2^5$. Although the author may not know why modulo $2^{58}$ was chosen, taking the modulus again suffices.

???+ note "[XXII Opencup, Grand Prix of XiAn F - The Struggle](https://codeforces.com/gym/103329/problem/F)"
    Given an ellipse $E$ where the coordinates of all integer points lie within $[1, 4 \cdot 10^6]$. Compute the value of $\sum_{(x,y) \in E} (x \oplus y)^{33}x^{-2}y^{-1} \pmod{10^9+7}$.
    
    ??? note "Solution"
        This is a less standard problem. The problemsetter provided a detailed English editorial, which can be found at [this link](https://codeforces.com/blog/entry/96518).

## References

-   [Peach Sauce's Algorithm Notes](https://zhuanlan.zhihu.com/p/41867199)
-   [ZnPdCo's Blog](https://znpdco.github.io/%E7%AE%97%E6%B3%95/2024/05/07/FWT.html)

[^note1]: [Wikipedia](https://zh.wikipedia.org/zh-cn/%E6%B2%83%E7%88%BE%E4%BB%80%E8%BD%89%E6%8F%9B)
