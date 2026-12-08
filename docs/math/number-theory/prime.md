author: Ir1d, Tiphereth-A, c-forrest, Xeonacid, Enter-tainer, StudyingFather, iamtwz, ksyx, Marcythm, MegaOwIer, 383494, Alpacabla, HeRaNO, abc1763613206, alphagocc, Backl1ght, CCXXXI, drkelo, Early0v0, Great-designer, greyqz, GuanghaoYe, H-J-Granger, HHH2309, isdanni, kenlig, lazyasn, Menci, ouuan, r-value, shawlleyw, shopee-jin, shuzhouliu, Siger Young, TrisolarisHD, untitledunrevised, void-mian, Voileexperiments, weilycoder, xtlsoft, yusancky, YuzhenQin1, sun2snow

For the definitions of prime and composite numbers, see [Number Theory Basics](./basic.md).

Prime-counting function: The number of primes less than or equal to $x$, denoted by $\pi(x)$. As $x$ increases, we have the approximation: $\pi(x) \sim \dfrac{x}{\ln(x)}$.

## Primality Test

A **primality test** is an algorithm used to determine whether a given natural number is prime.

There are two main types of primality tests:

1. Deterministic tests: Absolutely determine whether a number is prime. Common examples include trial division, the Lucas–Lehmer test, and elliptic curve primality proving.
2. Probabilistic tests: Usually much faster than deterministic tests, but carry a small probability of incorrectly identifying a [composite number](./basic.md#prime-and-composite-numbers) as prime (though the converse never happens). Therefore, numbers that pass a probabilistic primality test are called **probable primes** until their primality can be determined with certainty. Numbers that pass the test but are actually composite are called **pseudoprimes**. There are many specific types of pseudoprimes, the most common being Fermat pseudoprimes, which are composite numbers that satisfy Fermat's Little Theorem. Common examples of probabilistic tests include the Miller–Rabin test.

### Trial Division

A brute-force approach is naturally to iterate through each number from small to large to see if it divides the target number.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        bool isPrime(int a) {
          if (a < 2) return false;
          for (int i = 2; i < a; ++i)
            if (a % i == 0) return false;
          return true;
        }
        ```
    
    === "Python"
        ```python
        def isPrime(a):
            if a < 2:
                return False
            for i in range(2, a):
                if a % i == 0:
                    return False
            return True
        ```

While this is extremely safe, is it really necessary to check every single number?

It is easy to observe: if $x$ is a divisor of $a$, then $\frac{a}{x}$ is also a divisor of $a$.

This conclusion tells us that for each pair $(x, \frac{a}{x})$, it is sufficient to test only one of them. For convenience, we only consider the smaller number of each pair. It is not difficult to see that all these smaller numbers lie within the interval $[1, \sqrt{a}]$.

Since $1$ is definitely a divisor, we do not need to test it.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        bool isPrime(int a) {
          if (a < 2) return 0;
          for (int i = 2; (long long)i * i <= a; ++i)  // Prevent overflow
            if (a % i == 0) return 0;
          return 1;
        }
        ```
    
    === "Python"
        ```python
        def isPrime(a):
            if a < 2:
                return False
            for i in range(2, int(sqrt(a)) + 1):
                if a % i == 0:
                    return False
            return True
        ```

### Fermat Primality Test

The **Fermat primality test** is the simplest probabilistic primality test.

We can derive an idea for testing primality based on [Fermat's Little Theorem](./fermat.md#fermats-little-theorem):

The basic idea is to repeatedly choose a base $a$ in the range $[2, n-1]$ and check whether $a^{n-1} \equiv 1 \pmod n$ holds every time.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        bool fermat(int n) {
          if (n < 3) return n == 2;
          // test_time is the number of tests, recommended to be no less than 8
          // integer to ensure accuracy, but not too large, otherwise it will affect efficiency
          for (int i = 1; i <= test_time; ++i) {
            int a = rand() % (n - 2) + 2;
            if (quickPow(a, n - 1, n) != 1) return false;
          }
          return true;
        }
        ```
    
    === "Python"
        ```python
        def fermat(n):
            if n < 3:
                return n == 2
            # test_time is the number of tests, recommended to be no less than 8
            # integer to ensure accuracy, but not too large, otherwise it will affect efficiency
            for i in range(1, test_time + 1):
                a = random.randint(0, 32767) % (n - 2) + 2
                if quickPow(a, n - 1, n) != 1:
                    return False
            return True
        ```

If $a^{n-1} \equiv 1 \pmod n$ but $n$ is not prime, then $n$ is called a **Fermat pseudoprime** to base $a$. We observe in practice that if $a^{n-1} \equiv 1 \pmod n$, then $n$ is usually prime. However, counterexamples do exist: for $n = 341$ and $a = 2$, although $2^{340}\equiv 1 {\pmod {341}}$, $341 = 11 \cdot 31$ is composite. In fact, for any fixed base $a$, there are infinitely many such counterexamples [^inf-fermat-pp].

Since the Fermat primality test cannot guarantee correctness for a single base, a natural idea is to check multiple bases. However, even if we check all possible bases $a$ coprime to $n$, we still cannot guarantee that $n$ is prime. In other words, the converse of Fermat's Little Theorem does not hold: even if $a^{n-1}\equiv 1\pmod n$ for all $a\perp n$, $n$ is not necessarily prime. Such numbers are called [Carmichael Numbers](./primitive-root.md#carmichael-numbers). There are also infinitely many of them, which forces us to look for more rigorous primality tests.

### Miller–Rabin Primality Test

The **Miller–Rabin primality test** is a better primality testing method. It is an optimization of the Fermat primality test developed jointly by Miller and Rabin. Like other probabilistic primality tests, it can only detect probable primes. To be certain of primality, much slower deterministic algorithms must be used. However, no composite numbers have yet been found that pass advanced probabilistic tests like the Miller–Rabin test, so we can use it with confidence.

Disregarding multiplication complexity, the time complexity of performing $k$ rounds of tests on a number $n$ is $O(k \log n)$. The Miller–Rabin primality test is often used for testing large numbers (arbitrary-precision arithmetic), in which case the time complexity is $O(k \log^3n)$, which can be optimized to [$O(k \log^2n \log \log n \log \log \log n)$](https://en.wikipedia.org/wiki/Miller%E2%80%93Rabin_primality_test#Complexity) using techniques like FFT.

To address the challenge brought by Carmichael numbers, the Miller–Rabin primality test further considers the following property of prime numbers:

???+ note "Secondary Inspection Theorem (Witness Theorem)"
    If $p$ is an odd prime, the solutions to $x^2 \equiv 1 \pmod p$ are $x \equiv 1 \pmod p$ or $x \equiv p - 1 \pmod p$.
    
    ??? note "Proof"
        It is easy to verify that when $p$ is an odd prime, both $x\equiv 1\pmod p$ and $x\equiv p-1\pmod p$ satisfy the above equation. According to [Lagrange's Theorem](./congruence-equation.md#congruence-equations-modulo-primes), these are all the solutions to the equation.

Combining Fermat's Little Theorem and the Secondary Inspection Theorem gives us the Miller–Rabin primality test:

1. Factor the exponent $n-1$ in $a^{n-1} \equiv 1 \pmod n$ as $n-1 = u \times 2^t$, where $u$ is an odd number;
2. In each round of testing, first compute $v = a^{u} \bmod n$ for a randomly chosen $a$, and then perform at most $t$ squaring operations on this value;
3. During this process, if a non-trivial square root of $1$ (i.e., a root other than $\pm 1$) is found, the number can be determined not to be prime;
4. Otherwise, use the Fermat primality test to judge further.

There are also some minor implementation details:

- For a single round of test, if at some point $a^{u \times 2^s} \equiv n-1 \pmod n$, all subsequent squaring operations will yield $1$, so this round of testing is directly passed.
- If a non-trivial square root is found, i.e., $a^{u \times 2^s} \not\equiv n-1 \text{ or } 1 \pmod n$ but $a^{u \times 2^{s+1}} \equiv 1 \pmod n$, all subsequent squaring operations will yield $1$. You can choose to return `false` immediately, or wait until after the $t$ squaring operations to return `false`.

This leads to the more correct Miller–Rabin implementation (from fjzzq2002):

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        bool millerRabin(int n) {
          if (n < 3 || n % 2 == 0) return n == 2;
          if (n % 3 == 0) return n == 3;
          int u = n - 1, t = 0;
          while (u % 2 == 0) u /= 2, ++t;
          // test_time is the number of tests, recommended to be no less than 8
          // integer to ensure accuracy, but not too large, otherwise it will affect efficiency
          for (int i = 0; i < test_time; ++i) {
            // 0, 1, n-1 can pass the test directly, a range is [2, n-2]
            int a = rand() % (n - 3) + 2, v = quickPow(a, u, n);
            if (v == 1) continue;
            int s;
            for (s = 0; s < t; ++s) {
              if (v == n - 1) break;  // Got trivial square root n-1, passed this round of testing
              v = (long long)v * v % n;
            }
            // If a non-trivial square root is found, it will run to s == t due to failing to break early
            // If Fermat primality test fails, v will not equal -1 before running to s == t
            if (s == t) return 0;
          }
          return 1;
        }
        ```
    
    === "Python"
        ```python
        def millerRabin(n):
            if n < 3 or n % 2 == 0:
                return n == 2
            if n % 3 == 0:
                return n == 3
            u, t = n - 1, 0
            while u % 2 == 0:
                u = u // 2
                t = t + 1
            # test_time is the number of tests, recommended to be no less than 8
            # integer to ensure accuracy, but not too large, otherwise it will affect efficiency
            for i in range(test_time):
                # 0, 1, n-1 can pass the test directly, a range is [2, n-2]
                a = random.randint(2, n - 2)
                v = pow(a, u, n)
                if v == 1:
                    continue
                s = 0
                while s < t:
                    if v == n - 1:
                        break
                    v = v * v % n
                    s = s + 1
                # If a non-trivial square root is found, it will run to s == t due to failing to break early
                # If Fermat primality test fails, v will not equal -1 before running to s == t
                if s == t:
                    return False
            return True
        ```

It can be proven [^millerrabinproof] that for any odd composite number $n > 9$, the probability that it passes the Miller–Rabin primality test for a randomly chosen base $a$ is at most one-fourth. Therefore, after randomly choosing $k$ bases, the probability of still misjudging a composite number as a prime does not exceed $1/4^k$.

??? note "Proof"
    Let $n-1 = u2^t$, where $u$ is an odd number and $t$ is a positive integer. Then, integer $n$ can pass the Miller–Rabin primality test with base $a$ meaning
    
    $$
    a^u\equiv 1{\textstyle\pmod n},\text{ or }a^{u2^i}\equiv -1{\textstyle\pmod n}\text{ for some }0\le i < t.
    $$
    
    Let the set of such $a$ (congruence classes) be denoted as $S$. What we want to show is
    
    $$
    |S| \le \dfrac14\varphi(n).
    $$
    
    where $\varphi(n)$ is [Euler's totient function](./euler-totient.md). The proof is divided into three steps.
    
    **Step 1**: Let $\ell$ be the maximum positive integer such that $2^\ell \mid p-1$ holds for all prime factors $p$ of $n$. Then, it can be proven that
    
    $$
    S\subseteq S' = \{a\bmod n:a^{u2^{\ell-1}}\equiv\pm 1{\textstyle\pmod n}\}.
    $$
    
    An element $a$ in set $S$ can only fall into two possibilities. If $a^u \equiv 1 \pmod n$, then obviously $a^{u2^{\ell-1}} \equiv 1 \pmod n$ also holds, meaning $a \in S'$. If $a^{u2^i} \equiv -1 \pmod n$ holds for some $0 \le i < t$, then for any prime factor $p \mid n$, we have $a^{u2^i} \equiv -1 \pmod p$. Let $\delta_p(a)$ be the [order](./primitive-root.md#order) of $a$ modulo $p$. Then clearly $\delta_p(a) \mid u2^{i+1}$ but $\delta_p(a) \nmid u2^i$, which implies that the exponent of $2$ in the prime factorization of $\delta_p(a)$ is exactly $i+1$, hence $2^{i+1} \mid \delta_p(a)$. By Fermat's Little Theorem, $\delta_p(a) \mid p-1$, so $2^{i+1} \mid p-1$. This holds for all prime factors $p$ of $n$. Therefore, $i+1 \le \ell$. This implies that $a^{u2^{\ell-1}} = (a^{u2^i})^{2^{\ell-1-i}} \equiv \pm 1 \pmod n$, and thus $a \in S'$. Combining both possibilities, we get $S \subseteq S'$.
    
    **Step 2**: Calculate the size of $|S'|$.
    
    Assume $n$ has the prime factorization $n = p_1^{e_1}p_2^{e_2}\cdots p_k^{e_k}$. By the [Chinese Remainder Theorem](./crt.md), the condition $a^{u2^{\ell - 1}} \equiv 1 \pmod n$ is equivalent to $a^{u2^{\ell - 1}} \equiv 1 \pmod{p_i^{e_i}}$ holding for all $p_i^{e_i}$. Since [primitive roots](./primitive-root.md#primitive-root) modulo odd prime powers $p_i^{e_i}$ always exist, the [number of solutions](./residue.md#properties) to the congruence equation $a^{u2^{\ell - 1}} \equiv 1 \pmod{p_i^{e_i}}$ is
    
    $$
    \gcd(u2^{\ell-1},p_i^{e_i-1}(p_i-1)) = \gcd(u2^{\ell-1},p_i-1) = 2^{\ell-1}\gcd(u,p_i-1).
    $$
    
    The first equality holds because $u$ is a factor of $n-1$ and cannot be a multiple of $p_i$; the second equality holds due to the choice of $\ell$. Therefore, by the Chinese Remainder Theorem, the number of solutions to the congruence equation $a^{u2^{\ell-1}} \equiv 1 \pmod n$ is
    
    $$
    \prod_{p\mid n}2^{\ell-1}\gcd(u,p-1).
    $$
    
    Similarly, the condition $a^{u2^{\ell - 1}} \equiv -1 \pmod n$ is equivalent to $a^{u2^{\ell - 1}} \equiv -1 \pmod{p_i^{e_i}}$ holding for all $p_i^{e_i}$. For any factor $p_i^{e_i}$, the condition $a^{u2^{\ell - 1}} \equiv -1 \pmod{p_i^{e_i}}$ is equivalent to $a^{u2^{\ell - 1}} \not\equiv 1 \pmod{p_i^{e_i}}$ and $a^{u2^\ell} \equiv 1 \pmod{p_i^{e_i}}$ holding simultaneously. Similar to above, we can calculate that the number of solutions to the congruence equation $a^{u2^\ell} \equiv 1 \pmod{p_i^{e_i}}$ is $2^\ell \gcd(u, p_i-1)$, so the number of solutions to the congruence equation $a^{u2^{\ell - 1}} \equiv -1 \pmod{p_i^{e_i}}$ is also equal to
    
    $$
    2^{\ell}\gcd(u,p_i-1) - 2^{\ell-1}\gcd(u,p_i-1) = 2^{\ell-1}\gcd(u,p_i-1).
    $$
    
    Applying the Chinese Remainder Theorem again, we find that the number of solutions to the congruence equation $a^{u2^{\ell - 1}} \equiv -1 \pmod n$ is equal to
    
    $$
    \prod_{p\mid n}2^{\ell-1}\gcd(u,p-1).
    $$
    
    Therefore, combining both cases, we have
    
    $$
    |S'| = 2\prod_{p\mid n}2^{\ell-1}\gcd(u,p-1).
    $$
    
    **Step 3**: Prove that $|S'| \le \varphi(n)/4$.
    
    Combining the expression for Euler's totient function $\varphi(n) = \prod_i p_i^{e_i-1}(p_i-1)$, we know that
    
    $$
    \dfrac{\varphi(n)}{|S'|} = \dfrac{1}{2}\prod_ip_i^{e_i-1}\dfrac{p_i-1}{2^{\ell-1}\gcd(u,p_i-1)}.
    $$
    
    For each $i$, the corresponding factor $p_i^{e_i-1}\dfrac{p_i-1}{2^{\ell-1}\gcd(u,p_i-1)}$ is an even integer, so $\varphi(n)/|S'|$ is an integer. Suppose the inequality $|S'| \le \varphi(n)/4$ does not hold. Then $\varphi(n)/|S'|$ must be $1, 2$, or $3$, which means
    
    $$
    \prod_ip_i^{e_i-1}\dfrac{p_i-1}{2^{\ell-1}\gcd(u,p_i-1)} = 2,4,6.
    $$
    
    Since every factor in the product is an even number, this product must either have a single factor equal to $2, 4,$ or $6$, or have exactly two factors both equal to $2$.
    
    First consider the case with two factors. In this case, neither factor has odd prime factors, so $p_i^{e_i-1} = 1$, meaning $n$ is square-free. Without loss of generality, let $n = p_1p_2$ where $p_1 < p_2$ are primes. Since both factors equal $2$, we always have $p_i - 1 = 2^\ell \gcd(u, p_i-1)$. Thus, $p_i = 1 + 2^\ell m_i$, where $m_i$ is an odd number and $m_i \mid u$. Taking $p_1p_2 = n = 1 + u2^t$ modulo $m_1$, we get $p_1p_2 \equiv 1 \pmod{m_1}$, hence $p_2 \equiv 1 \pmod{m_1}$, which implies $m_1 \mid m_2$. The converse also holds, meaning $m_1 = m_2$, and thus $p_1 = p_2$. This contradicts $p_1 < p_2$. This case is impossible.
    
    Finally, consider the case with a single factor, i.e., the composite number $n = p^e$ with $e > 1$. In this case, we must have $p^{e-1} \mid 2, 4, 6$. Therefore, the only possible case is $p = 3, e = 2$, which means $n = 9$, contradicting the proposition's premise that $n > 9$. This case is also impossible.
    
    Combining all cases, we conclude that $|S'| \le \varphi(n)/4$ holds.
    
    Combining the above three steps, we obtain $|S| \le |S'| \le \varphi(n)/4$.

Under the Generalized Riemann Hypothesis, testing all bases $a \le 2(\ln n)^2$ is sufficient to make the Miller–Rabin test deterministic [^deterministic-proof]. In competitive programming, for $32$-bit integers ($n < 2^{32}$) it suffices to test the bases $\{2, 7, 61\}$, and for $64$-bit integers ($n < 2^{64}$) it suffices to test $\{2, 325, 9375, 28178, 450775, 9780504, 1795265022\}$ [^witnesses].

## Highly Composite Number

As the name suggests, a prime number is a number with only two divisors. An anti-prime, or highly composite number, is a number with the maximum number of divisors (and the smallest value when the number of divisors is the same). Therefore, an anti-prime is defined relative to a set.

An intuitive definition of an anti-prime is: in a set of positive integers, the number with the most divisors and the smallest value is the anti-prime.

???+ abstract "Anti-Prime"
    For a given positive integer $n$, if the number of divisors of any positive integer less than $n$ is strictly less than the number of divisors of $n$, then $n$ is called an **anti-prime** (or highly composite number).

???+ warning "Note"
    Make sure to distinguish it from [emirp](https://en.wikipedia.org/wiki/Emirp), which refers to a prime number that results in a different prime when its digits are reversed (e.g., 149 and 941 are emirps, while 101 is not).

### Algorithm

So, how do we find anti-primes?

Since we need to find the number of divisors, the first thing to do is prime factorization. We factorize $n$ into the form $n=p_{1}^{k_{1}}p_{2}^{k_{2}} \cdots p_{m}^{k_{m}}$, where $p$ are prime numbers and $k$ are their exponents. In this case, the total number of divisors is $(k_1+1) \times (k_2+1) \times \cdots \times (k_m+1)$.

However, the complexity of prime factorization is clearly quite high, and the results of previous numbers cannot be utilized when processing subsequent numbers. Therefore, we need a different approach.

Let's observe the characteristics of anti-primes:

1.  An anti-prime must be a product of powers of consecutive prime numbers starting from $2$.

2.  The exponent of a smaller prime is greater than or equal to the exponent of a larger prime. That is, in $n=p_{1}^{k_{1}}p_{2}^{k_{2}} \cdots p_{m}^{k_{m}}$, we have $k_1 \ge k_2 \ge k_3 \ge \cdots \ge k_m$.

Explanation:

1.  If they are not consecutive primes starting from $2$, keeping the exponents the same and changing the primes to smaller prime numbers would keep the number of divisors unchanged while reducing the value of $n$. The value of $n$ is minimized when shifted to consecutive primes starting from $2$.

2.  If the exponent of a smaller prime is less than the exponent of a larger prime, swapping the positions of these two prime numbers (keeping their exponents the same) keeps the number of divisors of $n$ unchanged while decreasing the value of $n$.

There are two additional questions:

1.  For a given $n$, up to which prime number do we need to enumerate?

    In the most extreme case, $n = p_{1}p_{2} \cdots p_{m}$, so we only need to multiply consecutive primes up to the point where their product is just less than or equal to $n$. If we enumerate larger primes, it implies that the exponent of some previous prime must be $0$, which means it cannot become an anti-prime.

2.  Up to how many powers do we need to enumerate?

    Consider the extreme case where a certain power of our smallest prime is already greater than the given $n$ (maximum value). When expanded into other forms, the maximum power must be less than this power. In the extreme case where $n$ is factorized into powers of $2$, we only need to enumerate up to $\lfloor\log_2 n\rfloor$.

With the details figured out, how do we implement this specifically?

We can treat visiting each prime as the root node of a tree and search it layer by layer. When should we stop?

1.  The current number has already exceeded our desired number;

2.  The current enumerated factor is no longer needed;

3.  The current number of divisors is greater than our desired number of divisors;

4.  The current number of divisors is exactly equal to our desired number of divisors (at this point, check whether the minimum $\mathit{ans}$ needs to be updated).

Then, we can continuously enumerate exponents layer by layer inside the DFS and iterate downwards.

### Example Problems

???+ example "[Codeforces 27E. A number with a given number of divisors](https://codeforces.com/problemset/problem/27/E)"
    Find the smallest natural number with a given number of divisors. The answer is guaranteed not to exceed $10^{18}$.
    
    ??? note "Solution"
        For this type of problem, we simply use the number of divisors as the return condition for the DFS, continuously updating the minimum value found.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        constexpr int p[15] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47};
        // The product of primes in p exceeds 1e18
        
        int n;
        long long ans = 2e18;
        
        // u: index of the currently considered prime in p
        // num: currently formed value
        // cnt: number of divisors of the current value
        // pre: power of the previous factor, limiting the power chosen this time
        void dfs(int u, long long num, long long cnt, int pre) {
          if (cnt > n || u >= 15) return;
          if (cnt == n) return ans = std::min(ans, num), void();
          for (int i = 1; i <= pre; ++i) {
            if (num * p[u] > ans) break;  // Pruning
            dfs(u + 1, num *= p[u], cnt * (i + 1), i);
          }
        }
        
        int main() {
          std::cin >> n;
          dfs(0, 1, 1, 59);  // floor(log2(1e18))=19
          std::cout << ans << std::endl;
          return 0;
        }
        ```

???+ example "[ZOJ 2562 More Divisors](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?problemSetProblemId=91827366061)"
    Find the number with the most divisors among all numbers not exceeding $n$.
    
    ??? note "Solution"
        The idea is the same as above, except that the return condition of the DFS needs to be adjusted. Pay attention to the data range for such problems, as 32-bit integers may overflow.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        
        int p[16] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53};
        unsigned long long n;
        unsigned long long ans,
            ans_num;  // ans is the maximum highly composite number within n (continuously updated), ans_sum is
                      // the number of divisors of ans.
        
        // depth: currently enumerating the prime number at this index
        // temp: the value when the current number of divisors is num
        // num: current number of divisors
        // up: power of the previous prime, limiting the upper bound of the current prime's power
        void dfs(int depth, unsigned long long temp, unsigned long long num, int up) {
          if (depth >= 16 || temp > n) return;
          if (num > ans_num) {  // Update answer
            ans = temp;
            ans_num = num;
          }
          if (num == ans_num && ans > temp) ans = temp;  // Update answer
          for (int i = 1; i <= up; i++) {
            if (temp * p[depth] > n)
              break;  // Pruning: if adding this multiplier results in a value larger than ans, it is definitely not the best solution
            dfs(depth + 1, temp *= p[depth], num * (i + 1),
                i);  // Take one of this multiplier and search for the next multiplier
          }
          return;
        }
        
        using std::cin;
        using std::cout;
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          while (cin >> n) {
            ans_num = 0;
            dfs(0, 1, 1, 60);
            cout << ans << '\n';
          }
          return 0;
        }
        ```

## References and Notes

1.  Rui-Juan Jing, Marc Moreno-Maza, Delaram Talaashrafi, "[Complexity Estimates for Fourier-Motzkin Elimination](https://arxiv.org/abs/1811.01510)", Journal of Functional Programming 16:2 (2006) pp 197-217.
2.  [Number Theory Part 1: Primes and Primality Testing](http://www.matrix67.com/blog/archives/234)
3.  [Miller–Rabin and Pollard–Rho Study Notes - Bill Yang's Blog](https://blog.bill.moe/miller-rabin-notes/)
4.  [Primality test - Wikipedia](https://en.wikipedia.org/wiki/Primality_test)
5.  [Fermat pseudoprime - Wikipedia](https://en.wikipedia.org/wiki/Fermat_pseudoprime)
6.  [Peach's Algorithm Notes — Detailed Explanation of Anti-Primes (ACM/OI)](https://zhuanlan.zhihu.com/p/41759808)
7.  [The Rabin-Miller Primality Test](http://home.sandiego.edu/~dhoffoss/teaching/cryptography/10-Rabin-Miller.pdf)
8.  [Highly composite number - Wikipedia](https://en.wikipedia.org/wiki/Highly_composite_number)

[^inf-fermat-pp]: Theorem 1 in Pomerance, Carl, John L. Selfridge, and Samuel S. Wagstaff. "The pseudoprimes to 25⋅ 10⁹." Mathematics of Computation 35, no. 151 (1980): 1003-1026. shows that for a fixed base $a$, there are infinitely many composite numbers that pass stronger Miller–Rabin primality tests.
[^millerrabinproof]: This conclusion and its proof refer to Section 3.5 of Crandall, Richard, and Carl Pomerance. Prime numbers: a computational perspective. New York, NY: Springer New York, 2005.
[^deterministic-proof]: Bach, Eric , "[Explicit bounds for primality testing and related problems](https://doi.org/10.2307%2F2008811)", Mathematics of Computation, 55:191 (1990) pp 355–380.
[^witnesses]: For more similar results, please refer to [Deterministic variant of the Miller–Rabin primality test](https://miller-ra-bin.appspot.com/#).
