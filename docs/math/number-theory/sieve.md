author: inkydragon, TravorLZH, YOYO-UIAT, wood3, shuzhouliu, Mr-Python-in-China, HeRaNO, weilycoder

## Prime Sieve

### Introduction

If we want to know how many prime numbers are less than or equal to $n$, what should we do?

A natural idea is to check whether each number less than or equal to $n$ is prime one by one. Such a brute-force approach clearly cannot achieve the optimal time complexity.

### Sieve of Eratosthenes

#### Algorithm

For any positive integer $n$ greater than $1$, all of its multiples $x$ times itself are composite numbers ($x > 1$). Using this conclusion, many unnecessary checks can be avoided.

If we consider each number from smallest to largest, and simultaneously mark all (larger) multiples of the current number as composite, then at the end of the execution, the unmarked numbers are prime numbers.

#### Implementation

=== "C++"
    ```cpp
    vector<int> prime;
    bool is_prime[N];
    
    void Eratosthenes(int n) {
      is_prime[0] = is_prime[1] = false;
      for (int i = 2; i <= n; ++i) is_prime[i] = true;
      for (int i = 2; i <= n; ++i) {
        if (is_prime[i]) {
          prime.push_back(i);
          if ((long long)i * i > n) continue;
          for (int j = i * i; j <= n; j += i)
            // Since multiples from 2 to i - 1 were already filtered out, we start directly from i
            // starting from its multiples improves execution speed
            is_prime[j] = false;  // Multiples of i are not primes
        }
      }
    }
    ```

=== "Python"
    ```python
    prime = []
    is_prime = [False] * N
    
    
    def Eratosthenes(n):
        is_prime[0] = is_prime[1] = False
        for i in range(2, n + 1):
            is_prime[i] = True
        for i in range(2, n + 1):
            if is_prime[i]:
                prime.append(i)
                if i * i > n:
                    continue
                for j in range(i * i, n + 1, i):
                    is_prime[j] = False
    ```

The above is the **Sieve of Eratosthenes** (often simply called the Eratosthenes sieve), with a time complexity of $O(n\log\log n)$.

???+ note "Proof"
    Now let's look at the derivation process:
    
    If each operation on the array takes 1 unit of time, the time complexity is:
    
    $$
    O\left(\sum_{k=1}^{\pi(n)}{\frac{n}{p_k}}\right)=O\left(n\sum_{k=1}^{\pi(n)}{\frac{1}{p_k}}\right)
    $$
    
    Where $p_k$ represents the $k$-th smallest prime number, and $\pi(n)$ represents the number of primes $\le n$. $\sum_{k=1}^{\pi(n)}$ represents the first for-loop, where the upper limit $\pi(n)$ is the number of times `if (prime[i])` enters the true branch; $\frac{n}{p_k}$ represents the number of times the second for-loop executes.
    
    According to Mertens' second theorem, there exists a constant $B_1$ such that:
    
    $$
    \sum_{k=1}^{\pi(n)}{\frac{1}{p_k}}=\log\log n+B_1+O\left(\frac{1}{\log n}\right)
    $$
    
    Therefore, the time complexity of the **Sieve of Eratosthenes** is $O(n\log\log n)$. Next, we prove the weaker version of Mertens' second theorem, $\sum_{k\le\pi(n)}1/p_k=O(\log\log n)$:
    
    According to $\pi(n)=\Theta(n/\log n)$, we know that the size of the $n$-th prime number is $\Theta(n\log n)$. Thus, we have
    
    $$
    \begin{aligned}
    \sum_{k=1}^{\pi(n)}{\frac{1}{p_k}}
    &=O\left(\sum_{k=2}^{\pi(n)}{\frac{1}{k\log k}}\right) \\
    &=O\left(\int_2^{\pi(n)}{\frac{\mathrm dx}{x\log x}}\right) \\
    &=O(\log\log\pi(n))=O(\log\log n)
    \end{aligned}
    $$
    
    Of course, the above approach is still not efficient enough. Applying the following methods can slightly improve the execution efficiency of the algorithm.

#### Sieve Up to the Square Root

Clearly, to find all prime numbers up to $n$, it is sufficient to sieve only using prime numbers not exceeding $\sqrt n$.

=== "C++"
    ```cpp
    vector<int> prime;
    bool is_prime[N];
    
    void Eratosthenes(int n) {
      is_prime[0] = is_prime[1] = false;
      for (int i = 2; i <= n; ++i) is_prime[i] = true;
      // i * i <= n implies i <= sqrt(n)
      for (int i = 2; i * i <= n; ++i) {
        if (is_prime[i])
          for (int j = i * i; j <= n; j += i) is_prime[j] = false;
      }
      for (int i = 2; i <= n; ++i)
        if (is_prime[i]) prime.push_back(i);
    }
    ```

=== "Python"
    ```python
    prime = []
    is_prime = [False] * N
    
    
    def Eratosthenes(n):
        is_prime[0] = is_prime[1] = False
        for i in range(2, n + 1):
            is_prime[i] = True
        # Let i loop up to <= sqrt(n)
        for i in range(2, isqrt(n) + 1):  # `isqrt` is a new function added in Python 3.8
            if is_prime[i]:
                for j in range(i * i, n + 1, i):
                    is_prime[j] = False
        for i in range(2, n + 1):
            if is_prime[i]:
                prime.append(i)
    ```

This optimization does not affect the asymptotic time complexity. In fact, repeating the above proof, we get $n \ln \ln \sqrt n + o(n)$. According to the properties of logarithms, they are asymptotically identical, but the number of operations will be significantly reduced.

#### Sieve Only Odd Numbers

Since all even numbers except $2$ are composite, we can directly skip them and consider only odd numbers.

First, this cuts our memory requirement in half; second, the required operations are also reduced by about half.

#### Reducing Memory Footprint

We notice that only a `bool` type array is needed during screening. An element of a `bool` array typically occupies $1$ byte (i.e., $8$ bits), but storing a boolean value only requires $1$ bit.

We can use the knowledge of [Bit Operations](../bit.md) to pack each boolean value into a single bit, so that we only need $n$ bits (i.e., $\dfrac n 8$ bytes) instead of $n$ bytes, which can significantly reduce memory usage. This approach is called "bit-level compression".

It is worth mentioning that there are data structures that automatically perform bit-level compression, such as `vector<bool>` and `bitset<>` in C++.

In addition, `vector<bool>` and `bitset<>` provide constant factor optimizations for the program. The Eratosthenes sieve with a time complexity of $O(n \log \log n)$, when optimized using `bitset<>` or `vector<bool>`, can even outperform the linear sieve (Euler's sieve) which has a time complexity of $O(n)$.

See [bitset: Combining with the Sieve of Eratosthenes](../../lang/csl/bitset.md#combining-with-the-sieve-of-eratosthenes).

#### Block Screening (Segmented Sieve)

From the optimization of "Sieving Up to the Square Root", we know that it is not necessary to keep the entire `is_prime[1...n]` array in memory all the time. For screening, it is sufficient to keep only the primes up to $\sqrt n$, i.e., `prime[1...sqrt(n)]`. We can divide the entire range into blocks and screen each block separately. This way, we do not need to keep multiple blocks in memory simultaneously, and the CPU can handle the cache much better.

Let $s$ be a constant that determines the block size. Then we have $\lfloor {\frac n s} \rfloor + 1$ blocks, and block $k$ ($k = 0 \dots \lfloor {\frac n s} \rfloor$) contains the numbers in the interval $[ks, ks + s - 1]$. We can process the blocks sequentially; that is, for each block $k$, we iterate through all prime numbers (from $1$ to $\sqrt n$) and use them to sieve.

It is worth noting that we need to modify the strategy slightly when processing the first block: first, all prime numbers in $[1, \sqrt n]$ should be kept; second, the numbers $0$ and $1$ should be marked as non-prime. When processing the last block, we must not forget that the last number $n$ is not necessarily located at the end of the block.

The following implementation uses block screening to calculate the number of primes less than or equal to $n$.

???+ note "Implementation"
    ```cpp
    int count_primes(int n) {
      constexpr static int S = 10000;
      vector<int> primes;
      int nsqrt = sqrt(n);
      vector<char> is_prime(nsqrt + 1, true);
      for (int i = 2; i <= nsqrt; i++) {
        if (is_prime[i]) {
          primes.push_back(i);
          for (int j = i * i; j <= nsqrt; j += i) is_prime[j] = false;
        }
      }
      int result = 0;
      vector<char> block(S);
      for (int k = 0; k * S <= n; k++) {
        fill(block.begin(), block.end(), true);
        int start = k * S;
        for (int p : primes) {
          int start_idx = (start + p - 1) / p;
          int j = max(start_idx, p) * p - start;
          for (; j < S; j += p) block[j] = false;
        }
        if (k == 0) block[0] = block[1] = false;
        for (int i = 0; i < S && start + i <= n; i++) {
          if (block[i]) result++;
        }
      }
      return result;
    }
    ```

The asymptotic time complexity of the segmented sieve is the same as that of the Eratosthenes sieve (unless the blocks are very small), but the required memory is reduced to $O(\sqrt{n} + S)$, and it has better cache locality.
On the other hand, division must be performed for each pair of a block and a prime in the interval $[1, \sqrt{n}]$, which is much worse for smaller blocks.
Therefore, a balance must be maintained when choosing the constant $S$.

Choosing a block size $S$ between $10^4$ and $10^5$ yields the best speed.

### Linear Sieve

The Sieve of Eratosthenes still has room for optimization; it marks some composite numbers multiple times. Is there any way to eliminate meaningless steps? The answer is yes.

If every composite number is marked only once, the time complexity can be reduced to $O(n)$.

???+ note "Implementation"
    === "C++"
        ```cpp
        vector<int> pri;
        bool not_prime[N];
        
        void pre(int n) {
          for (int i = 2; i <= n; ++i) {
            if (!not_prime[i]) {
              pri.push_back(i);
            }
            for (int pri_j : pri) {
              if (i * pri_j > n) break;
              not_prime[i * pri_j] = true;
              if (i % pri_j == 0) {
                // i % pri_j == 0
                // In other words, i was already filtered out by pri_j previously
                // Since primes in pri are in ascending order, the result of i multiplied by other primes will definitely be
                // filtered out by a multiple of pri_j, so we don't need to filter it here first, hence we break directly
                // and that's it
                break;
              }
            }
          }
        }
        ```
    
    === "Python"
        ```python
        pri = []
        not_prime = [False] * N
        
        
        def pre(n):
            for i in range(2, n + 1):
                if not not_prime[i]:
                    pri.append(i)
                for pri_j in pri:
                    if i * pri_j > n:
                        break
                    not_prime[i * pri_j] = True
                    if i % pri_j == 0:
                        """
                        i % pri_j == 0
                        In other words, i was already sieved by pri_j
                        Since primes in pri are ordered increasingly, i times any larger prime will
                        be sieved by a multiple of pri_j later, so no need to sieve it here; break
                        immediately.
                        """
                        break
        ```

The above **Linear Sieve** is also known as **Euler's Sieve**.

???+ note "Note"
    Notice that while finding prime numbers, the sieve also obtains the minimum prime factor of each number.

## Sieving Euler's Totient Function

Notice that in the linear sieve, each composite number is sieved out by its smallest prime factor. For example, let $p_1$ be the smallest prime factor of $n$, and $n' = \frac{n}{p_1}$. Then during the linear sieve process, $n$ is sieved out via $n' \times p_1$.

Observing the process of the linear sieve, we also need to handle two parts. We discuss cases based on $n' \bmod p_1$.

If $n' \bmod p_1 = 0$, then $n'$ already contains all prime factors of $n$.

$$
\begin{aligned}
\varphi(n) & = n \times \prod_{i = 1}^s{\frac{p_i - 1}{p_i}} \\\\
& = p_1 \times n' \times \prod_{i = 1}^s{\frac{p_i - 1}{p_i}} \\\\
& = p_1 \times \varphi(n')
\end{aligned}
$$

What if $n' \bmod p_1 \neq 0$? In this case, $n'$ and $p_1$ are coprime. According to the properties of Euler's totient function, we have:

$$
\begin{aligned}
\varphi(n) & = \varphi(p_1) \times \varphi(n') \\\\
& = (p_1 - 1) \times \varphi(n')
\end{aligned}
$$

### Implementation

=== "C++"
    ```cpp
    vector<int> pri;
    bool not_prime[N];
    int phi[N];
    
    void pre(int n) {
      phi[1] = 1;
      for (int i = 2; i <= n; i++) {
        if (!not_prime[i]) {
          pri.push_back(i);
          phi[i] = i - 1;
        }
        for (int pri_j : pri) {
          if (i * pri_j > n) break;
          not_prime[i * pri_j] = true;
          if (i % pri_j == 0) {
            phi[i * pri_j] = phi[i] * pri_j;
            break;
          }
          phi[i * pri_j] = phi[i] * phi[pri_j];
        }
      }
    }
    ```

=== "Python"
    ```python
    pri = []
    not_prime = [False] * N
    phi = [0] * N
    
    
    def pre(n):
        phi[1] = 1
        for i in range(2, n + 1):
            if not not_prime[i]:
                pri.append(i)
                phi[i] = i - 1
            for pri_j in pri:
                if i * pri_j > n:
                    break
                not_prime[i * pri_j] = True
                if i % pri_j == 0:
                    phi[i * pri_j] = phi[i] * pri_j
                    break
                phi[i * pri_j] = phi[i] * phi[pri_j]
    ```

## Sieving Möbius Function

### Definition

According to the definition of the Möbius function, let $n$ be a composite number, $p_1$ be the smallest prime factor of $n$, and $n'=\frac{n}{p_1}$. We have:

$$
\mu(n)=
\begin{cases}
    0 & n' \bmod p_1 = 0\\\\
    -\mu(n') & \text{otherwise}
\end{cases}
$$

If $n$ is a prime number, $\mu(n)=-1$.

### Implementation

=== "C++"
    ```cpp
    vector<int> pri;
    bool not_prime[N];
    int mu[N];
    
    void pre(int n) {
      mu[1] = 1;
      for (int i = 2; i <= n; ++i) {
        if (!not_prime[i]) {
          mu[i] = -1;
          pri.push_back(i);
        }
        for (int pri_j : pri) {
          if (i * pri_j > n) break;
          not_prime[i * pri_j] = true;
          if (i % pri_j == 0) {
            mu[i * pri_j] = 0;
            break;
          }
          mu[i * pri_j] = -mu[i];
        }
      }
    }
    ```

=== "Python"
    ```python
    pri = []
    not_prime = [False] * N
    mu = [0] * N
    
    
    def pre(n):
        mu[1] = 1
        for i in range(2, n + 1):
            if not not_prime[i]:
                pri.append(i)
                mu[i] = -1
            for pri_j in pri:
                if i * pri_j > n:
                    break
                not_prime[i * pri_j] = True
                if i % pri_j == 0:
                    mu[i * pri_j] = 0
                    break
                mu[i * pri_j] = -mu[i]
    ```

## Sieving Number of Divisors

Let $d_i$ denote the number of divisors of $i$, and $num_i$ denote the multiplicity of the smallest prime factor of $i$.

### Divisor Count Theorem

Theorem: If $n=\prod_{i=1}^m p_i^{c_i}$, then $d_i=\prod_{i=1}^m (c_i+1)$.

Proof: We know that the divisors of $p_i^{c_i}$ are $p_i^0, p_i^1, \dots, p_i^{c_i}$, totaling $c_i+1$ divisors. According to the multiplication principle, the number of divisors of $n$ is $\prod_{i=1}^m (c_i+1)$.

### Implementation

Since $d_i$ is a multiplicative function, it can be computed using the linear sieve.

Here is a brief introduction to the implementation principle of the linear sieve:

1. When $i$ is a prime number, $\textit{num}_i \gets 1, \textit{d}_i \gets 2$, and set $q = \left\lfloor \dfrac {i}{p} \right\rfloor$, where $p$ is the smallest prime factor of $i$.
2. When $p$ is a prime factor of $q$, $\textit{num}_i \gets \textit{num}_q + 1, \textit{d}_i \gets \dfrac{\textit{d}_q}{\textit{num}_i} \times (\textit{num}_i + 1)$.
3. When $p$ and $q$ are coprime, $\textit{num}_i \gets 1, \textit{d}_i \gets \textit{d}_q \times (\textit{num}_i+1)$.

=== "C++"
    ```cpp
    vector<int> pri;
    bool not_prime[N];
    int d[N], num[N];
    
    void pre(int n) {
      d[1] = 1;
      for (int i = 2; i <= n; ++i) {
        if (!not_prime[i]) {
          pri.push_back(i);
          d[i] = 2;
          num[i] = 1;
        }
        for (int pri_j : pri) {
          if (i * pri_j > n) break;
          not_prime[i * pri_j] = true;
          if (i % pri_j == 0) {
            num[i * pri_j] = num[i] + 1;
            d[i * pri_j] = d[i] / num[i * pri_j] * (num[i * pri_j] + 1);
            break;
          }
          num[i * pri_j] = 1;
          d[i * pri_j] = d[i] * 2;
        }
      }
    }
    ```

=== "Python"
    ```python
    pri = []
    not_prime = [False] * N
    d = [0] * N
    num = [0] * N
    
    
    def pre(n):
        d[1] = 1
        for i in range(2, n + 1):
            if not not_prime[i]:
                pri.append(i)
                d[i] = 2
                num[i] = 1
            for pri_j in pri:
                if i * pri_j > n:
                    break
                not_prime[i * pri_j] = True
                if i % pri_j == 0:
                    num[i * pri_j] = num[i] + 1
                    d[i * pri_j] = d[i] // num[i * pri_j] * (num[i * pri_j] + 1)
                    break
                num[i * pri_j] = 1
                d[i * pri_j] = d[i] * 2
    ```

## Sieving Sum of Divisors

Let $f_i$ denote the sum of divisors of $i$, and $g_i$ denote $p^0+p^1+p^2+\dots+p^k$ where $p$ is the smallest prime factor of $i$ and $k$ is its multiplicity.

### Implementation

=== "C++"
    ```cpp
    vector<int> pri;
    bool not_prime[N];
    int g[N], f[N];
    
    void pre(int n) {
      g[1] = f[1] = 1;
      for (int i = 2; i <= n; ++i) {
        if (!not_prime[i]) {
          pri.push_back(i);
          g[i] = i + 1;
          f[i] = i + 1;
        }
        for (int pri_j : pri) {
          if (i * pri_j > n) break;
          not_prime[i * pri_j] = true;
          if (i % pri_j == 0) {
            g[i * pri_j] = g[i] * pri_j + 1;
            f[i * pri_j] = f[i] / g[i] * g[i * pri_j];
            break;
          }
          f[i * pri_j] = f[i] * f[pri_j];
          g[i * pri_j] = 1 + pri_j;
        }
      }
    }
    ```

=== "Python"
    ```python
    pri = []
    not_prime = [False] * N
    f = [0] * N
    g = [0] * N
    
    
    def pre(n):
        g[1] = f[1] = 1
        for i in range(2, n + 1):
            if not not_prime[i]:
                pri.append(i)
                g[i] = i + 1
                f[i] = i + 1
            for pri_j in pri:
                if i * pri_j > n:
                    break
                not_prime[i * pri_j] = True
                if i % pri_j == 0:
                    g[i * pri_j] = g[i] * pri_j + 1
                    f[i * pri_j] = f[i] // g[i] * g[i * pri_j]
                    break
                f[i * pri_j] = f[i] * f[pri_j]
                g[i * pri_j] = 1 + pri_j
    ```

## General Multiplicative Functions

Suppose a [multiplicative function](./basic.md#multiplicative-functions) $f$ satisfies: for any prime $p$ and positive integer $k$, $f(p^k)$ can be computed in time polynomial in $k$ with a low degree, then the values of $f(1), f(2), \dots, f(n)$ can be sieved in $O(n)$ time.

Suppose the prime factorization of a composite number $n$ is $\prod_{i=1}^k p_i^{\alpha_i}$, where $p_1 < p_2 < \dots < p_k$ are primes. We record $g_n = p_1^{\alpha_1}$ in the linear sieve. If $n$ is sieved out by $x \cdot p$ ($p$ is a prime), then $g$ satisfies the following recurrence relation:

$$
g_n=
\begin{cases}
    g_x\cdot p & x\bmod p=0\\\\
    p & \text{otherwise}
\end{cases}
$$

If $n = g_n$, it means $n$ is a prime power, and $f(n)$ can be computed in $O(1)$ time; otherwise, $f(n) = f(\frac{n}{g_n}) \cdot f(g_n)$.

**Some parts of this section are translated from the blog post [Решето Эратосфена](http://e-maxx.ru/algo/eratosthenes_sieve) and its English translation version [Sieve of Eratosthenes](https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
