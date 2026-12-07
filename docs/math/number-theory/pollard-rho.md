## Introduction

Given a positive integer $N \in \mathbf{N}_{+}$, we want to quickly find one of its [non-trivial factors](./basic.md).

Considering the naive algorithm, factors are distributed in pairs; all factors of $N$ can be divided into two blocks: $[2, \sqrt N]$ and $[\sqrt N+1, N)$. We only need to iterate through the numbers in $[2, \sqrt N]$, and then use division to find at least two factors. The time complexity of this method is $O(\sqrt N)$.

When $N \ge 10^{18}$, the running time of this algorithm is unacceptable, and we hope to find a more efficient algorithm. One idea is to use a randomized method to guess whether a number is a factor of $N$. If we are lucky, we can solve the answer in $O(1)$ time complexity. However, for data where $N \ge 10^{18}$, the probability of a successful guess is $\frac{1}{10^{18}}$, and the expected number of guesses is $10^{18}$. If we make guesses within $[2, \sqrt N]$, the success rate will be slightly higher. We hope to have a method to optimize this guessing process.

## Naive Algorithm

The simplest algorithm is to iterate through $[2, \sqrt N]$.

=== "C++"
    ```cpp
    vector<int> breakdown(int N) {
      vector<int> result;
      for (int i = 2; i * i <= N; i++) {
        if (N % i == 0) {  // If i divides N, then i is a prime factor of N.
          while (N % i == 0) N /= i;
          result.push_back(i);
        }
      }
      if (N != 1) {  // Indicates that N leaves a prime number after the operation
        result.push_back(N);
      }
      return result;
    }
    ```

=== "Python"
    ```python
    def breakdown(N):
        result = []
        for i in range(2, int(sqrt(N)) + 1):
            if N % i == 0:  # If i divides N, then i is a prime factor of N.
                while N % i == 0:
                    N //= i
                result.append(i)
        if N != 1:  # Indicates that N leaves a prime number after the operation
            result.append(N)
        return result
    ```

We can prove that all elements in `result` are prime factors of `N`.

??? note "Proof that elements in `result` are all prime factors of $N$"
    First, examine the change in `N`. When the loop finishes processing `i`, because the `while(N % i == 0) N /= i` part has just finished executing, `i` no longer divides `N`. Moreover, dividing out a factor each time ensures that the remaining `N` still divides $N$. These two points guarantee that when the loop begins processing `i`, `N` is a factor of $N$ and is not divisible by any integer smaller than `i`.
    
    Next, we prove that the elements in `result` are all factors of $N$. When the loop is at `i`, the condition for inserting `i` into `result` is `N % i == 0`, which means `i` divides `N`, and it has already been established that `N` is a factor of $N$, hence `i` is a factor of $N$. When the loop over `i` terminates, if `N` is not equal to one, it is also inserted into `result`. By the previous reasoning, it must also be a factor of $N$ at this point.
    
    Next, we prove that all elements in `result` are prime numbers. Suppose there exists a composite number $K$ in `result`. Then there must exist an `i` greater than 1 and no greater than $\sqrt K$ such that `i` is a factor of $K$. Such a $K$ could not have been inserted into `result` as some `i` during the loop, because the first part showed that when the loop reaches $K$, `N` is not divisible by any `i` smaller than $K$. Nor could such a $K$ be added after the loop terminates, because the termination condition of the loop is `i * i > N`, which means all `i` no greater than $\sqrt K$ have already been traversed, and as stated above, these `i` cannot divide the current `N`, which is $K$.
    
    Finally, we prove that all prime factors of $N$ must appear in `result`. Suppose $p$ is a prime factor of $N$ but does not appear in `result`. According to the previous discussion, $p$ cannot be any `i` that appeared in the loop. Let `i` be the last `i` before the loop terminates. Then `i` is strictly less than $p$, and `N` after the loop terminates is not divisible by any previous `i`, so $p$ divides `N`. Therefore, the final `N` is greater than one, and according to the foregoing, it must be prime, which means `N` equals $p$ and will be added to `result` at the end, contradicting the assumption.

It is worth noting that if a prime table has been precomputed beforehand, the time complexity will drop from $O(\sqrt N)$ to $O(\frac {\sqrt{N}} {\ln N})$. Check out [Sieves](./sieve.md) for more information on precomputing tables.

Example Problem: [CF 1445C](https://codeforces.com/problemset/problem/1445/C)

## Pollard Rho Algorithm

### Introduction

The complexity of finding a non-trivial factor using a brute-force algorithm is $O(p) = O(\sqrt N)$, where $p$ is the smallest prime factor of $N$. The Pollard Rho algorithm introduced below is a randomized algorithm that can find a non-trivial factor with an expected complexity of $O(\sqrt p) = O(N^{1/4})$ (**Note!** A non-trivial factor is not necessarily a prime factor).

Its core idea is that for a random self-mapping $f: \mathbf Z_p \rightarrow \mathbf Z_p$, starting from any point $x_1$ and iteratively computing $x_n = f(x_{n-1})$, it will enter a cycle in an expected time of $O(\sqrt{p})$. If we can find $x_i \equiv x_j \pmod p$, then $p$ divides $\gcd(|x_i - x_j|, N)$, and this greatest common divisor is a non-trivial factor of $N$.

To understand why the expected time to enter a cycle is $O(\sqrt p)$, we can draw inspiration from the birthday paradox.

### Birthday Paradox

Ignoring the birth year (assuming 365 days a year), the question is: At least how many people must be in a room so that the probability of at least two people sharing the same birthday reaches $50\%$?

Solution: Suppose there are $n$ days in a year and $k$ people in the room. Number these people with integers $1, 2, \dots, k$. Assume each person's birthday is uniformly distributed across the $n$ days, and each person's birthday is independent of the others.

Let $A$ be the event that all $k$ people have different birthdays. Then the probability of event $A$ is

$$
P(A)=\prod_{i=0}^{k-1}\frac{n-i}{n}
$$

The probability that at least two people share a birthday is $P(\overline A) = 1 - P(A)$. According to the problem statement, $P(\overline A) \ge \frac{1}{2}$, so we have

$$
P(A)=\prod_{i=0}^{k-1}\frac{n-i}{n} \le \frac{1}{2}
$$

From the inequality $1+x \le \mathrm{e}^x$, we get

$$
P(A) \le \prod_{i=1}^{k-1}\exp\left({-\frac{i}{n}}\right)=\exp \left({-\frac{k(k-1)}{2n}}\right)
$$

Therefore

$$
\exp\left({-\dfrac{k(k-1)}{2n}}\right) \le \frac{1}{2}\implies P(A) \le \frac{1}{2}
$$

Substituting $n = 365$, we solve for $k \ge 23$. Therefore, there must be at least $23$ people in a room for the probability of two people sharing a birthday to reach $50\%$. Since this mathematical fact is quite counterintuitive, it is called a paradox.

When $k > 56$ and $n = 365$, the probability of two people having the same birthday exceeds $99\%$[^ref1]. Thus, when there are $n$ days in a year and $\frac{1}{2}(\sqrt{8n\ln 2+1}+1)\approx \sqrt{2n\ln 2}$ people in the room, the probability that at least two people share a birthday is approximately $50\%$.

Similarly, we can calculate that if we randomly and uniformly select a sequence of birthdays, the expected number of people needed to obtain the first duplicate birthday is also $O(\sqrt n)$. Let this number be $X$, then

$$
E(X) = \sum_{x=0}^{n}P(X\ge x+1) = \sum_{x=0}^n\frac{n!}{(n-x)!n^x} = \sqrt{\frac{\pi n}{2}}+\frac23+o(1).
$$

This inspires us that if we can randomly select a sequence of numbers, the expected sample size required for duplicate numbers to appear is also $O(\sqrt n)$.

### Finding a Divisor Using Greatest Common Divisor

Constructing a real random sequence modulo $p$ is impractical because $p$ is precisely what we need to find. Therefore, we generate a pseudo-random sequence $\{x_i\}$ using $f(x) = (x^2 + c) \bmod N$: randomly choose an $x_1$, let $x_2 = f(x_1), \ x_3 = f(x_2), \ \dots, \ x_i = f(x_{i-1})$, where $c \in [1, N)$ is a randomly chosen constant.

The function chosen here is easy to compute and can often generate a fairly random sequence. However, it is not completely random. For example, let $N = 50, c = 6, x_1 = 1$, the data generated by $f(x)$ is

$$
1, 7, 5, 31, 17, 45, 31, 17, 45, 31,\dots
$$

We can find that the data after $x_4$ cycles between $31, 17, 45$. If these numbers are arranged as shown in the figure below, you will find that this image resembles a $\rho$, which is why the algorithm is named rho.

![pollard-rho](./images/pollard-rho.svg)

More importantly, such a function truly provides a self-mapping on $\mathbf Z_p$. That is, it satisfies the property: if $x \equiv y \pmod p$, then $f(x) \equiv f(y) \pmod p$.

???+ note "Proof"
    If $x \equiv y \pmod p$, then $x^2 + c \equiv y^2 + c \pmod p$. Notice that $f(x) = x^2 + c - k_x N$, where $k_x$ is an integer depending on $x$, and $p \mid N$, so $f(x) \equiv x^2 + c \pmod p$, and thus $f(x) \equiv f(y) \pmod p$.

As a sequence obtained by repeatedly iterating a pseudo-random self-mapping on $\mathbf Z_p$, $\{x_n \bmod p\}$ will exhibit repetitions within an expected time of $O(\sqrt p)$. As long as we observe such a repetition $x_i \equiv x_j \pmod p$, we can find a non-trivial factor of $N$ based on $\gcd(|x_i - x_j|, N)$. Notice that since $p$ is unknown, we have no direct way to determine when a repetition occurs. A simple determination method is precisely when $\gcd(|x_i - x_j|, N)$ is strictly greater than 1.

This algorithm is not always successful because $\gcd(|x_i - x_j|, N)$ might equal $N$. That is, $x_i \equiv x_j \pmod N$. At this point, when $\{x_n \bmod p\}$ first repeats, $\{x_n\}$ has also repeated. We fail to obtain a non-trivial factor. Moreover, once $\{x_n\}$ starts cycling, continuing to iterate is meaningless because it will only repeat this cycle. The algorithm should output a factorization failure and require changing the constant $c$ chosen in $f(x)$ to restart the factorization.

Based on the analysis above, theoretically, any function $f(x)$ that satisfies $\forall x \equiv y \pmod p, f(x) \equiv f(y) \pmod p$ and guarantees a certain degree of pseudo-randomness (such as certain polynomial functions) can be used here. In practice, $f(x) = x^2 + c \ (c \neq 0, -2)$ is mainly used[^pseudo].

### Implementation

The algorithm we need to implement must quickly determine whether $\{x_n \bmod p\}$ has already started repeating during the iteration process. Viewing $f$ as directed edges on a graph with vertices in $\mathbf Z_p$, what we actually need to implement is a cycle-finding algorithm, replacing equality checks with checking whether $\gcd(|x_i - x_j|, N)$ is greater than 1.

#### Floyd's Cycle-Finding Algorithm

Suppose two people are running a race, where A runs fast and B runs slow. After a certain amount of time, A will definitely meet B, and the total distance run by A minus the total distance run by B upon meeting will be a multiple of the cycle length.

Let $a = f(0), b = f(f(0))$, and update $a = f(a), b = f(f(b))$ at each step. As long as we check whether $a$ and $b$ are equal during the update process, if they are equal, a cycle has appeared.

At each step, we set $d = \gcd(|x_i - x_j|, N)$ and check whether $d$ satisfies $1 < d < N$. If it does, we can directly return $d$. If $d = N$, it indicates that $\{x_i\}$ has formed a cycle, and we cannot continue operations once a cycle is formed. We directly return $N$ itself, adjust the random constant $c$ in subsequent operations, and re-factor.

??? note "Pollard Rho Algorithm Based on Floyd's Cycle-Finding"
    === "C++"
        ```cpp
        ll Pollard_Rho(ll N) {
          if (N == 4) return 2;  // Since we took two steps at the beginning, a special check for 4 is needed
          ll c = rand() % (N - 1) + 1;
          ll t = f(0, c, N);
          ll r = f(f(0, c, N), c, N);
          while (t != r) {
            ll d = gcd(abs(t - r), N);
            if (d > 1) return d;
            t = f(t, c, N);
            r = f(f(r, c, N), c, N);
          }
          return N;
        }
        ```
    
    === "Python"
        ```python
        import random
        
        
        def Pollard_Rho(N):
            if N == 4:
                return 2  # Since we took two steps at the beginning, a special check for 4 is needed
            c = random.randint(1, N - 1)
            t = f(0, c, N)
            r = f(f(0, c, N), c, N)
            while t != r:
                d = gcd(abs(t - r), N)
                if d > 1:
                    return d
                t = f(t, c, N)
                r = f(f(r, c, N), c, N)
            return N
        ```

#### Brent's Cycle-Finding Algorithm

In fact, Floyd's cycle-finding algorithm can be improved in terms of constant factors. Brent's cycle-finding starts with $k = 1$ and increments $k$. In the $k$-th round, A waits in place while B moves forward by $2^k$ steps. If B encounters A during this process, a cycle has been found. Otherwise, A is teleported to B's position, and the next round continues.

It can be proven[^brent] that the number of calls to $f$ required before finding a cycle this way is never greater than that of Floyd's cycle-finding algorithm. Tests in the original paper show that the average time required by Brent's cycle-finding is $24\%$ less than that of Floyd's cycle-finding.

#### Multiplication Accumulation Optimization

Whether using Floyd's or Brent's cycle-finding, the number of iterations is $O(\sqrt p)$. However, performing a $\gcd$ check at every iteration slows down the algorithm. We can use multiplication accumulation to reduce the number of $\gcd$ computations.

Simply put, if $\gcd(a, N) > 1$, then $\gcd(ab \bmod N, N) = \gcd(ab, N) > 1$ holds for any $b \in \mathbf{N}_+$. That is, if we compute $\gcd(\prod |x_i - x_j| \bmod N, N) > 1$, then there must be some pair $(x_i, x_j)$ satisfying $\gcd(|x_i - x_j|, N) > 1$. If this product evaluates to zero at any point, the factorization fails, and we exit returning $N$ itself.

If we compute a $\gcd$ every $k$ pairs, the algorithm complexity drops to $O(\sqrt p + k^{-1}\sqrt p \log N)$, where $\log N$ is the cost of a single $\gcd$ computation. Notice that when $k$ and $\log N$ are of the same order, we get an expected complexity of $O(\sqrt p)$. In practical implementations, $k = 127$ is mostly chosen.

Here is an implementation of the Pollard Rho algorithm using Brent's cycle-finding with multiplication accumulation optimization.

??? note "Implementation"
    === "C++"
        ```cpp
        ll Pollard_Rho(ll x) {
          ll t = 0;
          ll c = rand() % (x - 1) + 1;
          ll s = t;
          int step = 0, goal = 1;
          ll val = 1;
          for (goal = 1;; goal <<= 1, s = t, val = 1) {
            for (step = 1; step <= goal; ++step) {
              t = f(t, c, x);
              val = val * abs(t - s) % x;
              // If val is 0, exit and re-factor
              if (!val) return x;
              if (step % 127 == 0) {
                ll d = gcd(val, x);
                if (d > 1) return d;
              }
            }
            ll d = gcd(val, x);
            if (d > 1) return d;
          }
        }
        ```
    
    === "Python"
        ```python
        from random import randint
        from math import gcd
        
        
        def Pollard_Rho(x):
            c = randint(1, x - 1)
            s = t = f(0, c, x)
            goal = val = 1
            while True:
                for step in range(1, goal + 1):
                    t = f(t, c, x)
                    val = val * abs(t - s) % x
                    if val == 0:
                        return x  # If val is 0, exit and re-factor
                    if step % 127 == 0:
                        d = gcd(val, x)
                        if d > 1:
                            return d
                d = gcd(val, x)
                if d > 1:
                    return d
                s = t
                goal <<= 1
                val = 1
        ```

#### Complexity

The expected number of iterations in the Pollard Rho algorithm is $O(\sqrt p)$, where $p$ is the smallest prime factor of $N$. Regardless of whether Floyd's or Brent's cycle-finding is used, if multiplication accumulation optimization is not applied, the expected complexity is $O(\sqrt p \log N)$; after applying the optimization, we can approximately achieve an expected complexity of $O(\sqrt p)$.

It is worth mentioning that the previous analysis is based on a completely random self-mapping function, but the Pollard Rho algorithm actually uses a pseudo-random function. Therefore, this algorithm does not have a strict complexity analysis, but in practice, it usually runs very fast.

#### Example Problem: Finding the Largest Prime Factor of a Number

Example Problem: [Luogu P4718 [Template] Pollard-Rho Algorithm](https://www.luogu.com.cn/problem/P4718)

For a number $n$, use the [Miller–Rabin Algorithm](./prime.md#millerrabin-primality-test) to check if it is prime. If it is, return it directly; otherwise, use the Pollard Rho algorithm to find a factor $p$, and divide $n$ by the factor $p$. Then recursively factor $n$ and $p$, use Miller–Rabin to check if prime factors appear, and update using `max_factor` to find the largest prime factor. Since the data scale for this problem is too large, the Floyd cycle-finding method is not sufficient, so the multiplication accumulation optimized method is used here.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdlib>
    #include <ctime>
    #include <iostream>

    using namespace std;
    using ll = long long;
    using ull = unsigned long long;

    int t;
    ll max_factor, n;

    ll gcd(ll a, ll b) {
      if (b == 0) return a;
      return gcd(b, a % b);
    }

    ll bmul(ll a, ll b, ll m) {  // Fast multiplication
      ull c = (ull)a * (ull)b - (ull)((long double)a / m * b + 0.5L) * (ull)m;
      if (c < (ull)m) return c;
      return c + m;
    }

    ll qpow(ll x, ll p, ll mod) {  // Fast exponentiation
      ll ans = 1;
      while (p) {
        if (p & 1) ans = bmul(ans, x, mod);
        x = bmul(x, x, mod);
        p >>= 1;
      }
      return ans;
    }

    bool Miller_Rabin(ll p) {  // Primality test
      if (p < 2) return false;
      if (p == 2) return true;
      if (p == 3) return true;
      ll d = p - 1, r = 0;
      while (!(d & 1)) ++r, d >>= 1;  // Process d into an odd number
      for (ll k = 0; k < 10; ++k) {
        ll a = rand() % (p - 2) + 2;
        ll x = qpow(a, d, p);
        if (x == 1 || x == p - 1) continue;
        for (int i = 0; i < r - 1; ++i) {
          x = bmul(x, x, p);
          if (x == p - 1) break;
        }
        if (x != p - 1) return false;
      }
      return true;
    }

    ll Pollard_Rho(ll x) {
      ll s = 0, t = 0;
      ll c = (ll)rand() % (x - 1) + 1;
      int step = 0, goal = 1;
      ll val = 1;
      for (goal = 1;; goal *= 2, s = t, val = 1) {  // Binary lifting optimization
        for (step = 1; step <= goal; ++step) {
          t = (bmul(t, t, x) + c) % x;
          val = bmul(val, abs(t - s), x);
          if ((step % 127) == 0) {
            ll d = gcd(val, x);
            if (d > 1) return d;
          }
        }
        ll d = gcd(val, x);
        if (d > 1) return d;
      }
    }

    void fac(ll x) {
      if (x <= max_factor || x < 2) return;
      if (Miller_Rabin(x)) {              // If x is a prime number
        max_factor = max(max_factor, x);  // Update the answer
        return;
      }
      ll p = x;
      while (p >= x) p = Pollard_Rho(x);  // Use this algorithm
      while ((x % p) == 0) x /= p;
      fac(x), fac(p);  // Continue to factorize x and p downwards
    }

    int main() {
      cin >> t;
      while (t--) {
        srand((unsigned)time(NULL));
        max_factor = 0;
        cin >> n;
        fac(n);
        if (max_factor == n)  // The largest prime factor is itself
          cout << "Prime\n";
        else
          cout << max_factor << '\n';
      }
      return 0;
    }
    ```

## References and Links

[^ref1]: <https://en.wikipedia.org/wiki/Birthday_problem#Reverse_problem>

[^pseudo]: Menezes, Alfred J.; van Oorschot, Paul C.; Vanstone, Scott A. (2001). Handbook of Applied Cryptography. Section 3.11 and 3.12.

[^brent]: Brent, R. P. (1980), An improved Monte Carlo factorization algorithm, BIT Numerical Mathematics, 20(2): 176–184, doi:10.1007/BF01933190
