author: iamtwz, billchenchina, CBW2007, CCXXXI, chinggg, Enter-tainer, eyedeng, FFjet, gaojude, Great-designer, H-J-Granger, Henry-ZHR, hsfzLZH1, Ir1d, kenlig, Konano, ksyx, luoguyuntianming, Marcythm, Menci, NachtgeistW, ouuan, Peanut-Tang, qwqAutomaton, sshwy, StudyingFather, Tiphereth-A, TrisolarisHD, TRSWNCA, Xeonacid, Yuuko10032, Zhangjiacheng2006, Zhoier, Hszzzx, shenshuaijie, kfy666

## Introduction

**Fast exponentiation** (also known as **binary exponentiation** or **exponentiation by squaring**) is a technique that allows for the calculation of $a^n$ in $\Theta(\log n)$ time, whereas a brute-force approach requires $\Theta(n)$ time.

This technique can be applied in any scenario where the multiplication of $a$ satisfies the associative property, such as modular exponentiation, matrix exponentiation, etc. See the [Applications](#applications) section below for details.

## Algorithm

Calculating $a^n$ means multiplying $n$ copies of $a$ together: $a^{n} = \underbrace{a \times a \cdots \times a}_{n \text{ copies of } a}$. However, when $n$ is very large or the cost of a single multiplication is high, this method is not efficient. Binary exponentiation breaks down the exponentiation into smaller tasks based on the **binary representation** of the exponent.

???+ example "Example"
    Suppose we want to calculate $3^{13}$. If we expand it into a product, it requires $13-1=12$ multiplications. However, because
    
    $$
    3^{13} = 3^{(1101)_2} = 3^8 \times 3^4 \times 3^1,
    $$
    
    we can calculate $3^{13}$ in just 2 multiplications if we can quickly calculate $3^{1}, 3^{2}, 3^{4}, 3^{8}$. It is easy to calculate this sequence of powers of $3$ with $2^k$ exponents, as each element (except the first) is simply the square of the previous one.
    
    Based on this analysis, the calculation process for $3^{13}$ is as follows:
    
    $$
    \begin{aligned}
    3^1 &= 3, \\
    3^2 &= \left(3^1\right)^2 = 3^2 = 9, \\
    3^4 &= \left(3^2\right)^2 = 9^2 = 81, \\
    3^8 &= \left(3^4\right)^2 = 81^2 = 6561, \\
    3^{13} &= 6561 \times 81 \times 3 = 1594323.
    \end{aligned}
    $$
    
    In this process, only 5 multiplications were performed.

This is the basic idea of fast exponentiation. There are two common versions for implementation.

### Iterative Version

Let the binary representation of $n$ be $(n_t n_{t-1} \cdots n_1 n_0)_2$, which means:

$$
n = n_t2^t + n_{t-1}2^{t-1} + \cdots + n_12^1 + n_02^0,
$$

where $n_i \in \{0, 1\}$. Then, we have:

$$
\begin{aligned}
a^n & = a^{n_t2^t + n_{t-1}2^{t-1} + \cdots + n_12^1 + n_02^0}\\
& = a^{n_0 2^0} \times a^{n_1 2^1}\times \cdots \times a^{n_{t-1}2^{t-1}} \times a^{n_t2^t}.
\end{aligned}
$$

Note that only terms where $n_i=1$ actually appear in the product calculation.

Based on this expression, we can first calculate the $\Theta(\log n)$ values of $a^{2^k}$ in $\Theta(\log n)$ time, and then spend $\Theta(\log n)$ time multiplying the powers corresponding to the binary bits that are equal to 1 into the final result. This is the iterative implementation of fast exponentiation.

The pseudocode is as follows:

$$
\begin{array}{l}
\textbf{Algorithm }\text{FastPow}(a, n): \\
\textbf{Input. }\text{Base }a\text{ and exponent }n.\\
\textbf{Output. }\text{Power }a^n.\\
\textbf{Method.}\\
\begin{array}{ll}
1 & \textit{result}\gets\mathrm{Id}\\
2 & \textbf{while }n > 0\textbf{ do}\\
3 & \qquad \textbf{if }n \bmod 2 = 1\textbf{ then}\\
4 & \qquad \qquad \textit{result} \gets \textit{result}\cdot a\\
5 & \qquad \textbf{end if}\\
6 & \qquad a \gets a \cdot a\\
7 & \qquad n \gets n / 2\\
8 & \textbf{end while}\\
9 & \textbf{return }\textit{result}
\end{array}
\end{array}
$$

Using this method to calculate fast exponentiation requires $\Theta(\log n)$ multiplications.

### Recursive Version

This process can also be implemented in a recursive form. Note that the binary expansion of the exponent $n$ can be written recursively as:

$$
(n_tn_{t-1}\cdots n_1n_0)_2 = 2 \times (n_tn_{t-1}\cdots n_1)_2 + n_0.
$$

Therefore, the power $a^n$ can be calculated recursively as:

$$
a^n = \begin{cases}
1, & n = 0,\\
(a^{\lfloor n/2\rfloor})^2, & n > 0 \text{ and }n\text{ is even},\\
(a^{\lfloor n/2\rfloor})^2\cdot a, & n > 0 \text{ and }n\text{ is odd}.\\
\end{cases}
$$

This is the recursive implementation of fast exponentiation.

The pseudocode is as follows:

$$
\begin{array}{l}
\textbf{Algorithm }\text{FastPow}(a, n): \\
\textbf{Input. }\text{Base }a\text{ and exponent }n.\\
\textbf{Output. }\text{Power }a^n.\\
\textbf{Method.}\\
\begin{array}{ll}
1 & \textbf{if }n = 0\textbf{ then}\\
2 & \qquad \textbf{return }\mathrm{Id}\\
3 & \textbf{end if}\\
4 & \textit{result} \gets \text{FastPow}(a, n / 2) \\
5 & \textbf{if }n\bmod 2 = 0\textbf{ then}\\
6 & \qquad \textbf{return }\textit{result}\cdot\textit{result}\\
7 & \textbf{else}\\
8 & \qquad \textbf{return }\textit{result}\cdot\textit{result}\cdot a\\
9 & \textbf{end if}
\end{array}
\end{array}
$$

Using this method to calculate fast exponentiation requires $\Theta(\log n)$ recursive calls and $\Theta(\log n)$ multiplications. Although the complexity is the same, the iterative version is faster in practice because recursion carries some overhead.

## Applications

### Modular Exponentiation

???+ example "[Luogu P1226 Template: Fast Exponentiation](https://www.luogu.com.cn/problem/P1226)"
    Given three integers $a, b, p$, calculate $a^b \bmod p$, where $p \ge 2$.

This is a very common application; for example, it can be used to calculate modular multiplicative inverses. Since we know that the modulo operation does not interfere with multiplication, we only need to perform the modulo operation during each step of the calculation.

First, we can implement it directly using the recursive method mentioned above:

???+ note "Reference Implementation"
    === "C++"
        ```cpp
        long long binpow(long long a, long long b, long long p) {
          if (b == 0) return 1;
          long long res = binpow(a, b / 2, p);
          if (b % 2)
            return res * res % p * a % p;
          else
            return res * res % p;
        }
        ```
    
    === "Python"
        ```python
        def binpow(a, b, p):
            if b == 0:
                return 1
            res = binpow(a, b // 2, p)
            if (b % 2) == 1:
                return res * res * a % p
            else:
                return res * res % p

        ```

The second implementation method is non-recursive. It accumulates the power corresponding to the binary bit being 1 into the answer during the loop. Although the theoretical complexity of both is the same, the second one is faster in practice because recursion incurs overhead.

???+ note "Reference Implementation"
    === "C++"
        ```cpp
        long long binpow(long long a, long long b, long long p) {
          long long res = 1;
          while (b > 0) {
            if (b & 1) res = res * a % p;
            a = a * a % p;
            b >>= 1;
          }
          return res;
        }
        ```
    
    === "Python"
        ```python
        def binpow(a, b, p):
            res = 1
            while b > 0:
                if b & 1:
                    res = res * a % p
                a = a * a % p
                b >>= 1
            return res

        ```

???+ warning "Note"
    - The modulus is usually greater than 1. In very special cases where the modulus $p$ might be 1, the case $b=0$ needs special consideration.
    - When the exponent is very large, use the [Extended Euler Theorem](./number-theory/fermat.md#extended-eulers-theorem) to reduce the exponent before calculation.

### Calculating Fibonacci Numbers

Based on the recurrence relation of the Fibonacci sequence $F_n = F_{n-1} + F_{n-2}$, we can construct a $2 \times 2$ matrix to represent the transformation from $F_i, F_{i+1}$ to $F_{i+1}, F_{i+2}$. Therefore, using fast exponentiation to calculate the $n$-th power of this matrix allows us to compute the result in $\Theta(\log n)$ time. For more details, see [Fibonacci Sequence](./combinatorics/fibonacci.md), and for the implementation of matrix fast exponentiation, see the implementation in [Matrix Acceleration of Recurrence](../math/linear-algebra/matrix.md#matrix-acceleration-of-recurrence).

### Multiple Permutations

???+ note "Problem Description"
    Given a sequence of length $n$ and a permutation, apply the permutation to the sequence $k$ times.

Simply take the $k$-th power of the permutation and apply it to the sequence. The time complexity is $O(n \log k)$. For more details, see [Composition of Permutations](./permutation.md#composition).

???+ warning "Note"
    By building a graph of the permutation and performing the $k$-th power on each cycle individually (which is equivalent to taking $k$ modulo the cycle length), this problem can be solved in $O(n)$ time complexity.

### Accelerating Operations on Point Sets in Geometry

???+ example "[HDU 4087 A Letter to Programmers](https://acm.hdu.edu.cn/showproblem.php?pid=4087)"
    Given $n$ points $p_i$ in 3D space, apply $m$ operations to these points. The operations include 3 types:
    
    1. Shift: Move the position of points along a vector.
    2. Scale: Scale the coordinates of the points proportionally.
    3. Rotate: Rotate around a line.
    
    There is also a special operation: Repeat a sequence of operations $k$ times. Repeat operations can be nested. Output the coordinates of each point after all operations are finished.

Referring to the content in [Vectors and Matrices](./linear-algebra/vector.md#vectors-and-matrices), each operation can be represented by a transformation matrix, and a series of consecutive transformations can be represented by the product of matrices. A Repeat operation is equivalent to taking the $k$-th power of a matrix. This allows the final matrix of the entire transformation sequence to be calculated in $O(m \log k)$ time. Finally, applying it to $n$ points results in a total complexity of $O(n + m \log k)$.

### Counting Paths of Fixed Length

???+ note "Problem Description"
    Given a directed graph (with edge weights of 1), find the number of paths of length $k$ between any two points $u$ and $v$.

If we take the $k$-th power of the adjacency matrix $M$ of the graph, then $M_{i,j}$ represents the number of paths of length $k$ from $i$ to $j$. The complexity of this algorithm is $O(n^3 \log k)$. For details on this algorithm, see the [Matrix](./linear-algebra/matrix.md#counting-paths-of-fixed-length) page.

### Integer Multiplication Modulo $m$

???+ note "Problem Description"
    Given non-negative integers $a, b$ and a positive integer $m$, calculate $a \times b \bmod m$, where $a, b \le m \le 10^{18}$.

Similar to the idea of binary exponentiation, we represent one of the multipliers as a sum of powers of 2. Since multiplying by 2 and taking the modulo can be converted into addition and subtraction, this prevents integer overflow. This can be solved in $O(\log m)$ time complexity. The recursive method is as follows:

$$
a \cdot b = \begin{cases}
0 &\text{if }a = 0 \\
2 \cdot \frac{a}{2} \cdot b &\text{if }a > 0 \text{ and }a \text{ even} \\
2 \cdot \frac{a-1}{2} \cdot b + b &\text{if }a > 0 \text{ and }a \text{ odd}
\end{cases}
$$

However, in practice, this method is not efficient due to the increased computational complexity. In actual programming, when the modulus is in the `long long` range, [Fast Multiplication](./number-theory/mod-arithmetic.md#fast-multiplication) is usually used to calculate the product.

### High-Precision Fast Exponentiation

Prerequisite: [Big Integer Multiplication](./bignum.md#multiplication)

???+ example "[Luogu P1045 [NOIP 2003 Popular Group] Mersenne Number](https://www.luogu.com.cn/problem/P1045)"
    Given an integer $P$ ($1000 < P < 3100000$), calculate the number of digits of $2^P-1$ and its last 500 digits (in decimal representation), padding with leading zeros if there are fewer than 500 digits.

??? note "Code Implementation"
    ```cpp
    #include <cmath>
    #include <cstring>
    #include <iostream>
    using namespace std;

    const int M = 500;

    int a[505], b[505], t[505];

    // Big integer multiplication
    void mult(int x[], int y[]) {
      memset(t, 0, sizeof(t));
      for (int i = 1; i <= x[0]; i++) {
        for (int j = 1; j <= y[0]; j++) {
          if (i + j - 1 > M) continue;
          t[i + j - 1] += x[i] * y[j];
          t[i + j] += t[i + j - 1] / 10;
          t[i + j - 1] %= 10;
          t[0] = i + j;
        }
      }
      memcpy(b, t, sizeof(b));
    }

    // Fast exponentiation
    void binpow(int p) {
      if (p == 1) {
        memcpy(b, a, sizeof(b));
        return;
      }
      binpow(p / 2);  // (2^(p/2))^2=2^p
      mult(b, b);     // Square b
      if (p % 2 == 1) mult(b, a);
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int p;
      cin >> p;
      a[0] = 1;  // Record digits of array a
      a[1] = 2;  // Square 2
      b[0] = 1;  // Record digits of array b
      b[1] = 1;  // Answer array
      binpow(p);
      cout << (int)(log10(2) * p) + 1 << '\n';
      b[1] -= 1;  // Subtract 1 from the last digit
      for (int i = M; i >= 1; i--) {
        cout << b[i];
        if ((i - 1) % 50 == 0) {
          cout << '\n';
        }
      }
    }
    ```

## Precomputed Fast Exponentiation with Fixed Base

When the base $a$ is fixed, we can use the [Square Root Decomposition](../ds/decompose.md) idea to answer power queries in $O(1)$ time after some preprocessing. This algorithm is also often called "Light-speed Power". The process is as follows:

1. Select a number $s$, precompute the values of $a^0, a^1, \dots, a^{s-1}$ and $a^0, a^s, \dots, a^{\lfloor n/s \rfloor s}$, and store them in two arrays.
2. For each query $a^b$, split $b$ into $\lfloor b/s \rfloor s + (b \bmod s)$, then $a^b = a^{\lfloor b/s \rfloor s} \cdot a^{b \bmod s}$, allowing the answer to be found in $O(1)$.

Assuming the range of the exponent $b$ is $[0, n]$, the block size $s$ is often chosen as $\sqrt{n}$ or a power of 2 close to it. Choosing $\sqrt{n}$ yields an optimal preprocessing complexity of $O(\sqrt{n})$, while choosing a power of 2 allows for bitwise operations to simplify calculations.

Specifically, for power calculations modulo $m$, a fixed base $a$ implies that the modulus $m$ must also be the same. Due to the [Extended Euler Theorem](./number-theory/fermat.md#extended-eulers-theorem), for any modulus $m$, the upper bound for the precomputed exponent range is $n = 2\varphi(m)$; for a prime modulus $p$, the upper bound is $n = p - 1$. In both cases, the preprocessing complexity is $O(\sqrt{m})$.

???+ example "Reference Code"
    ```cpp
    int a, mod, pow1[65536], pow2[65536];

    void preproc() {
      pow1[0] = pow2[0] = 1;
      for (int i = 1; i < 65536; i++) pow1[i] = 1LL * pow1[i - 1] * a % mod;
      int pow65536 = 1LL * pow1[65535] * a % mod;
      for (int i = 1; i < 65536; i++) pow2[i] = 1LL * pow2[i - 1] * pow65536 % mod;
    }

    int query(int pows) {
      return 1LL * pow1[pows & 65535] * pow2[pows >> 16] % mod;
    }
    ```

## Practice Problems

- [UVa 1230 - MODEX](http://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=3671)
- [UVa 374 - Big Mod](http://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=310)
- [UVa 11029 - Leading and Trailing](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1970)
- [Codeforces - Parking Lot](http://codeforces.com/problemset/problem/630/I)
- [SPOJ - The last digit](http://www.spoj.com/problems/LASTDIG/)
- [SPOJ - Locker](http://www.spoj.com/problems/LOCKER/)
- [SPOJ - Just add it](http://www.spoj.com/problems/ZSUM/)

**Some content on this page is translated from the blog post [Бинарное возведение в степень](http://e-maxx.ru/algo/binary_pow) and its English translation [Binary Exponentiation](https://cp-algorithms.com/algebra/binary-exp.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
