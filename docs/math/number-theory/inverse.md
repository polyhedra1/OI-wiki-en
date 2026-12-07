This article introduces the modular multiplicative inverse and discusses its common calculation methods.

## Basic Concepts

The multiplicative inverse of a non-zero real number $a\in\mathbf R$ is its reciprocal $a^{-1}$. Similarly, number theory defines the modular inverse $a^{-1}\pmod m$ of an integer $a$ modulo $m$, or simply denoted as $a^{-1}$. This is the **modular multiplicative inverse**, also referred to as the **reciprocal modulo $m$**.

???+ abstract "Inverse"
    For an integer $a$ and a positive integer $m$, if there exists an integer $b$ such that $ab\equiv 1\pmod m$, then $b$ is called the **inverse** of $a$ modulo $m$.

This is equivalent to saying that $b$ is a solution to the linear congruence equation $ax\equiv 1\pmod m$. According to the properties of [linear congruence equations](./linear-equation.md), the modular inverse $a^{-1}\bmod m$ exists if and only if $\gcd(a,m)=1$ (i.e., $a$ and $m$ are coprime), and it is unique modulo $m$.

## Finding a Single Inverse

Using the Extended Euclidean Algorithm or Binary Exponentiation, the inverse of a single integer can be found in $O(\log m)$ time.

### Extended Euclidean Algorithm

Finding an inverse is equivalent to solving a linear congruence equation. Therefore, you can use the [Extended Euclidean Algorithm](./gcd.md#extended-euclidean-algorithm) to find the inverse in $O(\log\min\{a,m\})$ time. Moreover, because the linear equation corresponding to the inverse is relatively special, the corresponding steps can be appropriately simplified.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        // Extended Euclidean algorithm.
        void ex_gcd(int a, int b, int& x, int& y) {
          if (!b) {
            x = 1;
            y = 0;
          } else {
            ex_gcd(b, a % b, y, x);
            y -= a / b * x;
          }
        }

        // Returns the modular inverse of a modulo m.
        // Assumes that gcd(a, m) = 1, so the inverse exists.
        int inverse(int a, int m) {
          int x, y;
          ex_gcd(a, m, x, y);
          return (x % m + m) % m;
        }
        ```
    
    === "Python"
        ```python
        # Extended Euclidean algorithm.
        def ex_gcd(a, b):
            if b == 0:
                return 1, 0
            else:
                x1, y1 = ex_gcd(b, a % b)
                x = y1
                y = x1 - (a // b) * y1
                return x, y


        # Returns the modular inverse of a modulo m.
        # Assumes that gcd(a, m) = 1, so the inverse exists.
        def inverse(a, m):
            x, y = ex_gcd(a, m)
            return (x % m + m) % m

        ```

This algorithm is applicable to all cases where the inverse exists.

### Binary Exponentiation

This method is mainly applicable when the modulus is a prime number $p$. In this case, by [Fermat's Little Theorem](./fermat.md#fermat-s-little-theorem), for any $a$ coprime to $p$ ($a\perp p$), we have

$$
a\cdot a^{p-2} = a^{p-1} \equiv 1 \pmod p.
$$

According to the uniqueness of the inverse, the inverse $a^{-1}\bmod p$ is equal to $a^{p-2}\bmod p$. Therefore, it can be computed directly using [Binary Exponentiation](../binary-exponentiation.md) in $O(\log p)$ time:

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        // Binary exponentiation.
        int pow(int a, int b, int m) {
          long long res = 1, po = a;
          for (; b; b >>= 1) {
            if (b & 1) res = res * po % m;
            po = po * po % m;
          }
          return res;
        }

        // Returns the modular inverse of a prime modulo p.
        int inverse(int a, int p) { return pow(a, p - 2, p); }
        ```
    
    === "Python"
        ```python
        # Returns the modular inverse of a prime modulo p.
        # Use built-in pow function.
        def inverse(a, p):
            return pow(a, p - 2, p)

        ```

Of course, theoretically, this method can be generalized to an arbitrary modulus $m$ using [Euler's Theorem](./fermat.md#euler-s-theorem), which computes the inverse as $a^{\varphi(m)-1}\bmod m$. However, computing [Euler's totient function](./euler-totient.md) $\varphi(m)$ for a single query is not trivial, so this algorithm is generally inefficient in the general case.

## Finding Multiple Inverses

In some scenarios, you need to quickly compute the inverses of multiple integers $a_1,a_2,\cdots,a_n$ modulo $m$. In this case, solving them one by one would take a total of $O(n\log m)$ time. In fact, if processed together, the inverses of all integers can be found in $O(n+\log m)$ time.

Consider the prefix products of the sequence $\{a_i\}$:

$$
S_0 = 1,~ S_i = a_iS_{i-1},~ i=1,2,\cdots,n.
$$

As long as each $a_i$ is coprime to $m$, their product $S_n$ is also coprime to $m$. Therefore, the value of $S_n^{-1}\bmod m$ can be found using the algorithm described previously. Because the inverse of a product is the product of the inverses, starting from $S_n^{-1}$ and traversing the sequence in reverse order allows us to find the inverse of each $S_i$:

$$
S_{i-1}^{-1} = a_iS_i^{-1} \bmod m,~ i = n,n-1,\cdots,1.
$$

Thus, the inverse of a single $a_i$ can be computed by the following formula:

$$
a_i^{-1} = S_{i-1}S_i^{-1} \bmod m,~ i = 1,2,\cdots,n.
$$

The reference implementation is as follows:

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        // Returns the modular inverses for each x in a modulo m.
        // Assume x mod m exists for each x in a.
        std::vector<int> batch_inverse(const std::vector<int>& a, int m) {
          int n = a.size();
          std::vector<int> prod(n);
          long long s = 1;
          for (int i = 0; i < n; ++i) {
            // prod[i] = product of a[0...i-1]; prod[0] = 1.
            prod[i] = s;
            s = s * a[i] % m;
          }
          // s = product of all elements in a.
          s = inverse(s, m);
          std::vector<int> res(n);
          for (int i = n - 1; i >= 0; --i) {
            res[i] = s * prod[i] % m;
            s = s * a[i] % m;
          }
          return res;
        }
        ```
    
    === "Python"
        ```python
        # Returns the modular inverses for each x in a modulo m.
        # Assume x mod m exists for each x in a.
        def batch_inverse(a, m):
            n = len(a)
            prod = [0] * n
            s = 1
            for i in range(n):
                # prod[i] = product of a[0...i-1]; prod[0] = 1.
                prod[i] = s
                s = s * a[i] % m
            # s = product of all elements in a.
            s = inverse(s, m)
            res = [0] * n
            for i in reversed(range(n)):
                res[i] = s * prod[i] % m
                s = s * a[i] % m
            return res

        ```

In this algorithm, the inverse of a single element is only computed once, so the total time complexity is $O(n+\log m)$.

## Linear Time Preprocessing of Inverses

If you need to preprocess the inverses of the first $n$ positive integers modulo a prime $p$, you can also compute them in $O(n)$ time using the recurrence relation discussed in this section. This method is often used in combination calculations to preprocess the inverse factorials of the first $n$ positive integers.

For a positive integer $i$ such that $1< i < p$, consider division with remainder:

$$
p = \left\lfloor \dfrac{p}{i} \right\rfloor i + (p\bmod i).
$$

Taking modulo $p$ on both sides of this equation gives:

$$
0 \equiv \left\lfloor \dfrac{p}{i} \right\rfloor i + (p\bmod i) \pmod p.
$$

Multiplying both sides of the equation by $i^{-1}(p\bmod i)^{-1}$ yields:

$$
i^{-1} \equiv - \left\lfloor \dfrac{p}{i} \right\rfloor (p\bmod i)^{-1} \pmod p.
$$

This is the formula used for linear-time recursive computation of inverses. Since $p\bmod i < i$, this formula transforms the problem of finding $i^{-1}\bmod p$ into a smaller subproblem $(p\bmod i)^{-1}\bmod p$. Therefore, starting from $1^{-1}\bmod p=1$ and applying the formula sequentially for each $i$, the inverses of the first $n$ integers can be obtained in $O(n)$ time.

The reference implementation is as follows:

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        // Precomputes modular inverses of all integers from 1 to n modulo prime p.
        std::vector<int> precompute_inverses(int n, int p) {
          std::vector<int> res(n + 1);
          res[1] = 1;
          for (int i = 2; i <= n; ++i) {
            res[i] = (long long)(p - p / i) * res[p % i] % p;
          }
          return res;
        }
        ```
    
    === "Python"
        ```python
        # Precomputes modular inverses of all integers from 1 to n modulo prime p.
        def precompute_inverses(n, p):
            res = [0] * (n + 1)
            res[1] = 1
            for i in range(2, n + 1):
                res[i] = (p - p // i) * res[p % i] % p
            return res

        ```

This algorithm is only applicable when the modulus is a prime number. For a composite modulus $m$, there is no guarantee that $m\bmod i$ remains coprime to $m$, so the required inverse $(m\bmod i)^{-1}$ in the recurrence may not exist. One such example is $m=8, i=3$. Here, $m\bmod i = 2$, which has no modular inverse modulo $m$.

Additionally, after obtaining this recurrence formula, a natural idea is to recursively solve for the inverse of any arbitrary number $a$. In each recursion step, the recurrence formula transforms it into the inverse of a smaller remainder $p\bmod a$, stopping when the remainder becomes $1$. The exact complexity of doing this remains unclear [^linear-recursion]; therefore, it is recommended to use the conventional methods described previously.

## Practice Problems

-   [LOJ 110 Modular Multiplicative Inverse](https://loj.ac/problem/110)
-   [LOJ 161 Modular Multiplicative Inverse 2](https://loj.ac/problem/161)
-   [LOJ 2605 "NOIP2012" Congruence Equation](https://loj.ac/problem/2605)
-   [Luogu P2054 "AHOI2005" Shuffling](https://www.luogu.com.cn/problem/P2054)
-   [LOJ 2034 "SDOI2016" Permutation Counting](https://loj.ac/problem/2034)

## References and Notes

-   [Modular multiplicative inverse - Wikipedia](https://en.wikipedia.org/wiki/Modular_multiplicative_inverse)

[^linear-recursion]: [riteme's answer on Zhihu](https://www.zhihu.com/question/59033693/answer/323292359) points out that the theoretically known upper bound for the complexity of this approach is $O(p^{1/3+\varepsilon})$, while its performance on actual random data is close to $O(\log p)$.
