## Definition

The Greatest Common Divisor is commonly abbreviated as gcd.

A common divisor of a set of integers is an integer that divides each number in the set. $\pm 1$ are common divisors for any set of integers.

The greatest common divisor of a set of integers is the largest among all common divisors.

For integers $a, b$ not both zero, their greatest common divisor is denoted as $\gcd(a, b)$, or simply $(a, b)$ when no ambiguity arises.

For integers $a_1, \dots, a_n$ not all zero, their greatest common divisor is denoted as $\gcd(a_1, \dots, a_n)$, or simply $(a_1, \dots, a_n)$ when no ambiguity arises.

For the properties of the greatest common divisor and the least common multiple, see [Number Theory Basics](./basic.md#greatest-common-divisor-and-least-common-multiple).

So, how do we calculate the greatest common divisor? Let us first consider the case of two numbers.

### Euclidean Algorithm

#### Process

If we know two numbers $a$ and $b$, how do we find their greatest common divisor?

Without loss of generality, assume $a > b$.

We observe that if $b$ is a divisor of $a$, then $b$ is the greatest common divisor of the two.
Now consider the case where it does not divide evenly, i.e., $a = b \times q + r$, where $r < b$.

Through proof, we can obtain $\gcd(a, b) = \gcd(b, a \bmod b)$. The process is as follows:

???+ note "Proof"
    Let $a = bk + c$, where clearly $c = a \bmod b$. Let $d \mid a$ and $d \mid b$. Then $c = a - bk$, so $\frac{c}{d} = \frac{a}{d} - \frac{b}{d}k$.
    
    From the equation on the right, we can see that $\frac{c}{d}$ is an integer, meaning $d \mid c$. Therefore, any common divisor of $a$ and $b$ is also a common divisor of $b$ and $a \bmod b$.
    
    Conversely, we must also prove:
    
    Let $d \mid b$ and $d \mid (a \bmod b)$. We can similarly obtain the following equations: $\frac{a \bmod b}{d} = \frac{a}{d} - \frac{b}{d}k$, and $\frac{a \bmod b}{d} + \frac{b}{d}k = \frac{a}{d}$.
    
    Since the left side is clearly an integer, $\frac{a}{d}$ must also be an integer, meaning $d \mid a$. Therefore, any common divisor of $b$ and $a \bmod b$ is also a common divisor of $a$ and $b$.
    
    Since the sets of common divisors are identical, their greatest common divisors must also be the same.
    
    Thus, we obtain the formula $\gcd(a, b) = \gcd(b, a \bmod b)$.

Since we have $\gcd(a, b) = \gcd(b, r)$, where the size of the two numbers does not increase, we have obtained a recursive method for calculating the greatest common divisor of two numbers.

#### Implementation

=== "C++"
    ```cpp
    // Version 1
    int gcd(int a, int b) {
      if (b == 0) return a;
      return gcd(b, a % b);
    }
    
    // Version 2
    int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }
    ```

=== "Java"
    ```java
    // Version 1
    public int gcd(int a, int b) {
        if (b == 0) return a;
        return gcd(b, a % b);
    }
    
    // Version 2
    public int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }
    ```

=== "Python"
    ```python
    def gcd(a, b):
        if b == 0:
            return a
        return gcd(b, a % b)
    ```

Return the value when the recursion reaches `b == 0` (i.e., the previous step's `a % b == 0`).

Based on the recursive method above, we can also write an iterative version:

=== "C++"
    ```cpp
    int gcd(int a, int b) {
      while (b != 0) {
        int tmp = a;
        a = b;
        b = tmp % b;
      }
      return a;
    }
    ```

=== "Java"
    ```java
    public int gcd(int a, int b) {
        while(b != 0) {
            int tmp = a;
            a = b;
            b = tmp % b;
        }
        return a;
    }
    ```

=== "Python"
    ```python
    def gcd(a, b):
        while b != 0:
            a, b = b, a % b
        return a
    ```

The algorithms above are both called the Euclidean algorithm.

Additionally, for C++17, we can use [`std::gcd`](https://en.cppreference.com/w/cpp/numeric/gcd) and [`std::lcm`](https://en.cppreference.com/w/cpp/numeric/lcm) from the [`<numeric>`](https://en.cppreference.com/w/cpp/header/numeric) header to calculate the greatest common divisor and least common multiple.

???+ warning "Note"
    In some compilers, the `std::__gcd(a, b)` function can be used in C++14 to calculate the greatest common divisor, but it is intended only as a private helper function for `std::rotate`.[^1] Using this function may lead to unexpected issues, so it is generally not recommended.

If two numbers $a$ and $b$ satisfy $\gcd(a, b) = 1$, we say that $a$ and $b$ are coprime (or relatively prime).

#### Properties

What is the time efficiency of the Euclidean algorithm? We will prove that for two binary integers of length $n$, the time complexity of the Euclidean algorithm is $O(n)$. (In other words, assuming $a$ and $b$ are of the same order of magnitude, the time complexity is $O(\log \max(a, b))$.)

???+ note "Proof"
    When calculating $\gcd(a, b)$, we encounter two cases:
    
    -   $a < b$: In this case, $\gcd(a, b) = \gcd(b, a)$;
    -   $a \geq b$: In this case, $\gcd(a, b) = \gcd(b, a \bmod b)$. Taking the modulus of $a$ reduces $a$ by at least half. This means this process occurs at most $O(\log a) = O(n)$ times.
    
    The first case is always followed by the second case, so the number of times the first case occurs is **no more than** the number of times the second case occurs.
    
    Thus, we can obtain the result in at most $O(n)$ recursive steps.

In fact, if we try to use the Euclidean algorithm to find the greatest common divisor of two adjacent terms of the [Fibonacci sequence](../combinatorics/fibonacci.md), the algorithm reaches its worst-case complexity.

### Binary GCD (Stein's Algorithm)

The time complexity of modulo operations for large integers is relatively high, while addition and subtraction are more efficient. For large integers, we can use addition and subtraction instead of multiplication and division to find the greatest common divisor.

#### Process

Given two numbers $a$ and $b$, find $\gcd(a, b)$.

Assume $a \ge b$. If $a = b$, then $\gcd(a, b) = a = b$.
Otherwise, for all $d \mid a$ and $d \mid b$, it can be proven that $d \mid a - b$.

Therefore, **all** common divisors of $a$ and $b$ are also common divisors of $a - b$ and $b$, so $\gcd(a, b) = \gcd(a - b, b)$.

#### Optimization of Stein's Algorithm

If $a \gg b$, the $O(n)$ complexity of the subtraction-based method reaches its worst case.

Consider an optimization: if $2 \mid a$ and $2 \mid b$, then $\gcd(a, b) = 2\gcd\left(\dfrac a2, \dfrac b2\right)$.

Otherwise, if $2 \mid a$ (the case for $2 \mid b$ is symmetric), since the case where $2 \mid b$ has already been discussed, we have $2 \nmid b$. Therefore, $\gcd(a, b) = \gcd\left(\dfrac a2, b\right)$.

The optimized algorithm (known as Stein's algorithm) has a time complexity of $O(\log n)$.

???+ note "Proof"
    If $2 \mid a$ or $2 \mid b$, each recursion reduces at least one of $a$ or $b$ by half.
    
    Otherwise, $2 \mid a - b$, which returns to the previous case.
    
    The algorithm recurses at most $O(\log n)$ times.

#### Implementation

For high-precision templates, see [Arbitrary-Precision Arithmetic](../bignum.md).

High-precision operations require implementing: subtraction, comparison, left shift, right shift (can be replaced by low-precision multiplication/division), and counting trailing zeros (can be done by checking parity).

??? note "C++"
    ```cpp
    Big gcd(Big a, Big b) {
      if (a == 0) return b;
      if (b == 0) return a;
      // Record the count of common factor 2 for a and b; countr_zero represents the number of trailing zeros in binary
      int atimes = countr_zero(a);
      int btimes = countr_zero(b);
      int mintimes = min(atimes, btimes);
      a >>= atimes;
      for (;;) {
        // Common factor 2 of a and b has been accounted for; a will not be even hereafter
        b >>= btimes;
        // Ensure a <= b
        if (a > b) swap(a, b);
        b -= a;
        if (b == 0) break;
        btimes = countr_zero(b);
      }
      return a << mintimes;
    }
    ```

The code above is based on the implementations of C++17 `std::gcd` in [libstdc++](https://github.com/gcc-mirror/gcc/blob/1667962ae755db27965778b8c8c684c6c0c4da21/libstdc%2B%2B-v3/include/std/numeric#L173) and [MSVC](https://github.com/microsoft/STL/blob/9aca22477df4eed3222b4974746ee79129eb44e7/stl/inc/numeric#L591). Within the data range of `unsigned int` and `unsigned long long`, if `countr_zero` can be calculated extremely quickly, Stein's algorithm is faster than the Euclidean algorithm; otherwise, it may be slower.

???+ note "About countr_zero"
    1.  GCC has [built-in functions](../bit.md#gcc-built-in-functions) `__builtin_ctz` (32-bit) or `__builtin_ctzll` (64-bit) that can replace `countr_zero` in the code above;
    2.  Starting from C++20, the `<bit>` header includes [`std::countr_zero`](https://en.cppreference.com/w/cpp/numeric/countr_zero);
    3.  If you cannot use non-standard library functions and cannot use the C++20 standard, the following code is an $O(1)$ implementation using precomputation in the Word-RAM with multiplication model:
    
    ```cpp
    constexpr int loghash[64] = {0,  32, 48, 56, 60, 62, 63, 31, 47, 55, 59, 61, 30,
                                 15, 39, 51, 57, 28, 46, 23, 43, 53, 58, 29, 14, 7,
                                 35, 49, 24, 44, 54, 27, 45, 22, 11, 37, 50, 25, 12,
                                 38, 19, 41, 52, 26, 13, 6,  3,  33, 16, 40, 20, 42,
                                 21, 10, 5,  34, 17, 8,  36, 18, 9,  4,  2,  1};
    
    int countr_zero(unsigned long long x) {
      return loghash[(x & -x) * 0x9150D32D8EB9EFC0Ui64 >> 58];
    }
    ```
    
    For high-precision arithmetic, if the implementation is similar to `bitset`, it can be completed in $O(n / w)$ time complexity by combining it with the `countr_zero` implementation above. However, if it is not convenient to split by binary bits, one can only check for the largest power of 2 factor by brute force, and the time complexity will depend on the implementation. For example:
    
    ```cpp
    // Little-endian binary Big implementation, supporting enumeration of each element
    int countr_zero(Big a) {
      int ans = 0;
      for (auto x : a) {
        if (x != 0) {
          ans += 32;  // Bit length of each data type
        } else {
          return ans + countr_zero(x);
        }
      }
      return ans;
    }
    
    // Brute-force calculation; if needed, integrate directly into gcd to improve constant factor
    int countr_zero(Big a) {
      int ans = 0;
      while ((a & 1) == 0) {
        a >>= 1;
        ++ans;
      }
      return ans;
    }
    ```

For more discussion on the speed of `gcd` implementations, you can read [Fastest way to compute the greatest common divisor](https://lemire.me/blog/2013/12/26/fastest-way-to-compute-the-greatest-common-divisor/).

### Greatest Common Divisor of Multiple Numbers

How do we find the greatest common divisor (GCD) of multiple numbers? Clearly, the answer must be a divisor of every number, and therefore it must also be a divisor of every pair of adjacent numbers. By induction, it can be proven that taking two numbers, finding their GCD, and putting the result back into the set does not affect the final answer.

## Least Common Multiple

Next, we introduce how to calculate the Least Common Multiple (LCM).

### Definition

A common multiple of a set of integers is a number that is a multiple of every number in that set. 0 is a common multiple of any set of integers.

The least common multiple of a set of integers is the smallest positive number among all their common multiples.

For integers $a, b$, their least common multiple is denoted as $\operatorname{lcm}(a, b)$, or abbreviated as $[a, b]$ when there is no ambiguity.

For integers $a_1, \dots, a_n$, their least common multiple is denoted as $\operatorname{lcm}(a_1, \dots, a_n)$, or abbreviated as $[a_1, \dots, a_n]$ when there is no ambiguity.

### Two Numbers

Let $a = p_1^{k_{a_1}}p_2^{k_{a_2}} \cdots p_s^{k_{a_s}}$ and $b = p_1^{k_{b_1}}p_2^{k_{b_2}} \cdots p_s^{k_{b_s}}$.

We find that for $a$ and $b$, their greatest common divisor is equal to:

$p_1^{\min(k_{a_1}, k_{b_1})}p_2^{\min(k_{a_2}, k_{b_2})} \cdots p_s^{\min(k_{a_s}, k_{b_s})}$

Their least common multiple is equal to:

$p_1^{\max(k_{a_1}, k_{b_1})}p_2^{\max(k_{a_2}, k_{b_2})} \cdots p_s^{\max(k_{a_s}, k_{b_s})}$

Since $k_a + k_b = \max(k_a, k_b) + \min(k_a, k_b)$,

we arrive at the conclusion that $\gcd(a, b) \times \operatorname{lcm}(a, b) = a \times b$.

To find the least common multiple of two numbers, simply calculate their greatest common divisor first.

### Multiple Numbers

We can see that once we have calculated the $\gcd$ of two numbers, finding the LCM is an $O(1)$ operation. For multiple numbers, we do not need to find a common GCD first. The most direct method is that when we calculate the $\gcd$ of two numbers, we can treat the LCM similarly: as we calculate the $\gcd$ of a sequence, we can simply replace the numbers with their LCM and continue the process for the remaining numbers.

## Extended Euclidean Algorithm

The Extended Euclidean Algorithm (EXGCD) is commonly used to find a feasible solution to $ax+by=\gcd(a,b)$.

### Algorithm

Let

$ax_1+by_1=\gcd(a,b)$

$bx_2+(a\bmod b)y_2=\gcd(b,a\bmod b)$

From the Euclidean theorem, we know: $\gcd(a,b)=\gcd(b,a\bmod b)$

Therefore, $ax_1+by_1=bx_2+(a\bmod b)y_2$

Since $a\bmod b=a-(\lfloor\frac{a}{b}\rfloor\times b)$

Then $ax_1+by_1=bx_2+(a-(\lfloor\frac{a}{b}\rfloor\times b))y_2$

$ax_1+by_1=ay_2+bx_2-\lfloor\frac{a}{b}\rfloor\times by_2=ay_2+b(x_2-\lfloor\frac{a}{b}\rfloor y_2)$

Because $a=a$ and $b=b$, we have $x_1=y_2$ and $y_1=x_2-\lfloor\frac{a}{b}\rfloor y_2$.

We recursively substitute $x_2, y_2$ until $b$ becomes $0$, at which point we return $x=1, y=0$ and propagate the results back up.

### Implementation

=== "C++"
    ```cpp
    int Exgcd(int a, int b, int &x, int &y) {
      if (!b) {
        x = 1;
        y = 0;
        return a;
      }
      int d = Exgcd(b, a % b, x, y);
      int t = x;
      x = y;
      y = t - (a / b) * y;
      return d;
    }
    ```

=== "Python"
    ```python
    def Exgcd(a, b):
        if b == 0:
            return a, 1, 0
        d, x, y = Exgcd(b, a % b)
        return d, y, x - (a // b) * y
    ```

The function returns the $\gcd$, and we calculate $x, y$ during this process.

### Range Analysis

There are infinitely many solutions to $ax+by=\gcd(a,b)$. Clearly, some solutions may exceed the range of `long long`.
Fortunately, if $b \neq 0$, the feasible solution found by the Extended Euclidean Algorithm satisfies $|x|\le b$ and $|y|\le a$.
The proof for this property is provided below.

??? note "Proof"
    -   When $\gcd(a,b)=b$, then $a\bmod b=0$, and the recursion terminates at the next level.
        We get $x_1=0, y_1=1$. Clearly, $a, b \ge 1 \ge |x_1|, |y_1|$.
    -   When $\gcd(a,b) \neq b$, assume $|x_2|\le (a\bmod b)$ and $|y_2|\le b$.
        Since $x_1=y_2$ and $y_1=x_2-{\left\lfloor\dfrac{a}{b}\right\rfloor}y_2$,
        then $|x_1|=|y_2|\le b$, and $|y_1|\le|x_2|+|{\left\lfloor\dfrac{a}{b}\right\rfloor}y_2|\le (a\bmod b)+{\left\lfloor\dfrac{a}{b}\right\rfloor}|y_2|$
        $\le a-{\left\lfloor\dfrac{a}{b}\right\rfloor}b+{\left\lfloor\dfrac{a}{b}\right\rfloor}|y_2|\le a-{\left\lfloor\dfrac{a}{b}\right\rfloor}(b-|y_2|)$
        $a\bmod b=a-{\left\lfloor\dfrac{a}{b}\right\rfloor}b\le a-{\left\lfloor\dfrac{a}{b}\right\rfloor}(b-|y_2|)\le a$
        Therefore, $|x_1|\le b$ and $|y_1|\le a$ hold.

### Iterative Implementation of the Extended Euclidean Algorithm

First, when $x = 1, y = 0, x_1 = 0, y_1 = 1$, it is clear that:

$$
\begin{cases}
    ax + by     & = a \\
    ax_1 + by_1 & = b
\end{cases}
$$

holds.

Given $a\bmod b = a - (\lfloor \frac{a}{b} \rfloor \times b)$, let $q = \lfloor \frac{a}{b} \rfloor$. Referring to the iterative GCD algorithm, each iteration can be represented as:

$$
(a, b) \rightarrow (b, a - qb)
$$

Replacing $a$ with $ax + by = a$ and $b$ with $ax_1 + by_1 = b$ in the iteration, we get:

$$
\begin{aligned}
                & \begin{cases}
                      ax + by     & = a \\
                      ax_1 + by_1 & = b
                  \end{cases}                    \\
    \rightarrow & \begin{cases}
                      ax_1 + by_1               & = b      \\
                      a(x - qx_1) + b(y - qy_1) & = a - qb
                  \end{cases}
\end{aligned}
$$

Based on this, we can derive an iterative algorithm for EXGCD.

Since the iterative method avoids recursion, the code runs slightly faster than the recursive version.

```cpp
int gcd(int a, int b, int& x, int& y) {
  x = 1, y = 0;
  int x1 = 0, y1 = 1, a1 = a, b1 = b;
  while (b1) {
    int q = a1 / b1;
    tie(x, x1) = make_tuple(x1, x - q * x1);
    tie(y, y1) = make_tuple(y1, y - q * y1);
    tie(a1, b1) = make_tuple(b1, a1 - q * b1);
  }
  return a1;
}
```

If you observe $a_1$ and $b_1$ carefully, you will find that they take the exact same values as in the iterative version of the Euclidean algorithm, and the following formulas hold at all times (before the `while` loop and after each iteration): $x \cdot a + y \cdot b = a_1$ and $x_1 \cdot a + y_1 \cdot b = b_1$. Therefore, the algorithm is guaranteed to correctly calculate the $\gcd$.

Finally, we know $a_1$ is the required $\gcd$, so $x \cdot a + y \cdot b = g$.

#### Matrix Interpretation

One step of the Euclidean algorithm for positive integers $a$ and $b$, i.e., $\gcd(a,b)=\gcd(b,a\bmod b)$, can be represented using matrices as:

$$
\begin{bmatrix}
b\\a\bmod b
\end{bmatrix}
=
\begin{bmatrix}
0&1\\1&-\lfloor a/b\rfloor
\end{bmatrix}
\begin{bmatrix}
a\\b
\end{bmatrix}
$$

where the floor symbol $\lfloor c \rfloor$ denotes the largest integer not greater than $c$. We define the transformation $\begin{bmatrix}a\\b\end{bmatrix}\mapsto \begin{bmatrix}0&1\\1&-\lfloor a/b\rfloor\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}$.

It is easy to see that the Euclidean algorithm repeatedly applies this transformation:

$$
\begin{bmatrix}
\gcd(a,b)\\0
\end{bmatrix}
=
\left(
\cdots 
\begin{bmatrix}
0&1\\1&-\lfloor a/b\rfloor
\end{bmatrix}
\begin{bmatrix}
1&0\\0&1
\end{bmatrix}
\right)
\begin{bmatrix}
a\\b
\end{bmatrix}
$$

Let

$$
\begin{bmatrix}
x_1&x_2\\x_3&x_4
\end{bmatrix}
=
\cdots 
\begin{bmatrix}
0&1\\1&-\lfloor a/b\rfloor
\end{bmatrix}
\begin{bmatrix}
1&0\\0&1
\end{bmatrix}
$$

Then

$$
\begin{bmatrix}
\gcd(a,b)\\0
\end{bmatrix}
=
\begin{bmatrix}
x_1&x_2\\x_3&x_4
\end{bmatrix}
\begin{bmatrix}
a\\b
\end{bmatrix}
$$

This satisfies $a\cdot x_1+b\cdot x_2=\gcd(a,b)$, which is the Extended Euclidean Algorithm. Note that multiplying by an identity matrix at the end does not affect the result, suggesting that we can maintain a $2\times 2$ identity matrix from the start to write a more concise iterative method, such as:

```cpp
int exgcd(int a, int b, int &x, int &y) {
  int x1 = 1, x2 = 0, x3 = 0, x4 = 1;
  while (b != 0) {
    int c = a / b;
    std::tie(x1, x2, x3, x4, a, b) =
        std::make_tuple(x3, x4, x1 - x3 * c, x2 - x4 * c, b, a - b * c);
  }
  x = x1, y = x2;
  return a;
}
```

This representation is simpler than the recursive one.

## Applications

-   [10104 - Euclid Problem](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=1045)
-   [GYM - (J) once upon a time](http://codeforces.com/gym/100963)
-   [UVa - 12775 - Gift Dilemma](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=4628)

## References and Notes

[^1]: [libstdc++: std Namespace Reference](https://gcc.gnu.org/onlinedocs/libstdc++/libstdc++-html-USERS-4.4/a00978.html#a2686a128df5a576cb53a1ed5f674607)
