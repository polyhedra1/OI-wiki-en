author: PeterlitsZo, Tiphereth-A

This article discusses Fermat's Little Theorem, Euler's Theorem, and their extensions. These theorems solve the problem of calculating powers with arbitrarily large exponents under any modulus.

## Fermat's Little Theorem

**Fermat's Little Theorem** is one of the most fundamental theorems in number theory. It also serves as the theoretical basis for the [Fermat Primality Test](./prime.md#fermat-primality-test).

???+ note "Fermat's Little Theorem"
    Let $p$ be a prime number. For any integer $a$ such that $p\nmid a$, the congruence $a^{p-1}\equiv 1\pmod p$ holds.

???+ note "Theorem"
    Let $p$ be a prime number. For any integer $a$, the congruence $a^{p}\equiv a\pmod p$ holds.

These two congruences are equivalent when $p\nmid a$; when $p\mid a$, $a^p\equiv 0\equiv a\pmod p$ holds trivially. Therefore, these two statements are equivalent. Both are often referred to as Fermat's Little Theorem.

??? note "Proof 1"
    Let $p$ be a prime number and $p\nmid a$. First, we prove that for $i=1,2,\cdots,p-1$, the remainders $ia \bmod p$ are all distinct. By contradiction, if there exist $1\le i < j < p$ such that
    
    $$
    ia \bmod p = ja \bmod p \iff (j-i)a\equiv 0.\pmod p
    $$
    
    However, $(j-i)$ and $a$ are not multiples of $p$, which is a clear contradiction.
    
    In other words, these remainders are a permutation of $\{1,2,\cdots,p-1\}$. Therefore, we have
    
    $$
    \prod_{i=1}^{p-1}i = \prod_{i=1}^{p-1}(ia\bmod p) \equiv \prod_{i=1}^{p-1}ia = a^{p-1}\prod_{i=1}^{p-1}i.\pmod p
    $$
    
    This implies
    
    $$
    (a^{p-1}-1)\prod_{i=1}^{p-1}i \equiv 0. \pmod{p}
    $$
    
    That is, the left side of the equation is a multiple of $p$, but since $i=1,2,\cdots, p-1$ are not multiples of $p$, it must be that $p\mid (a^{p-1}-1)$, which means Fermat's Little Theorem holds.

??? note "Proof 2"
    Note that the second formulation of Fermat's Little Theorem holds for all $a\in\mathbf N$, so we can consider using mathematical induction. The case for negative integers is easily converted to the non-negative case.
    
    The base case is $0^p\equiv 0\pmod p$, which clearly holds. Assume it holds for $a\in\mathbf N$; we need to prove it holds for $a+1$. By the Binomial Theorem:
    
    $$
    (a+1)^p=a^p+\binom{p}{1}a^{p-1}+\binom{p}{2}a^{p-2}+\cdots +\binom{p}{p-1}a+1.
    $$
    
    Except for the first and last terms, in the expression for the binomial coefficient $\dbinom{p}{k} = \dfrac{p!}{k!(p-k)!}$, $p$ divides the numerator but not the denominator. Therefore, these coefficients are multiples of $p$ for $k\neq 0,p$. Thus, we have
    
    $$
    (a+1)^p \equiv a^p + 1\equiv a + 1. \pmod{p}
    $$
    
    where the second step applies the inductive hypothesis. Therefore, by mathematical induction, Fermat's Little Theorem holds.

The converse of Fermat's Little Theorem is not true. Even if $a^{n-1}\equiv 1\pmod n$ holds for all $a$ coprime to $n$, $n$ is not necessarily a prime number. For further discussion, see the [Fermat Primality Test](./prime.md#fermat-primality-test) section.

## Euler's Theorem

**Euler's Theorem** generalizes Fermat's Little Theorem to general moduli, though it still requires the base and the modulus to be coprime.

???+ note "Euler's Theorem"
    For an integer $m>0$ and an integer $a$ such that $\gcd(a,m)=1$, we have $a^{\varphi(m)}\equiv 1\pmod{m}$, where $\varphi(\cdot)$ is the [Euler's Totient Function](./euler-totient.md).
    
    ??? note "Proof"
        Similar to the first proof of Fermat's Little Theorem, we take a sequence coprime to $m$ and perform operations. Consider the set
        
        $$
        R = \{r\in\mathbf N : 0 < r < m,~\gcd(r,m)=1\}.
        $$
        
        This is a [Reduced Residue System](./basic.md#congruence-classes-and-residue-systems) modulo $m$. According to the definition of Euler's totient function, $|R|=\varphi(m)$. Similar to the above, multiplying them by $a$ is equivalent to permuting the set:
        
        $$
        R = \{ar\bmod m: r\in R\}.
        $$
        
        This is because it is easy to verify that $\gcd(ar,m)=1$ and that for distinct $r_1,r_2\in R$, $ar_1\bmod m$ and $ar_2\bmod m$ must also be distinct. Therefore, we have
        
        $$
        \prod_{r\in R}r \equiv \prod_{r\in R}ar = a^{\varphi(m)}\prod_{r\in R}r. \pmod{m}
        $$
        
        Repeating the previous argument and canceling $\prod_{r\in R}r$, we obtain $a^{\varphi(m)}\equiv 1\pmod m$.

For a prime $p$, $\varphi(p)=p-1$, so Fermat's Little Theorem is a special case of Euler's Theorem. Additionally, the exponent $\varphi(m)$ in Euler's Theorem is not necessarily the smallest exponent that satisfies the equation in general. It can be improved to $\lambda(m)$, where $\lambda(\cdot)$ is the [Carmichael Function](./primitive-root.md#carmichael-function). For the algebraic background of related conclusions, refer to the [Multiplicative Group of Integer Congruence Classes](../algebra/ring-theory.md#applications-multiplicative-group-of-integers-modulo-n) section.

## Extended Euler's Theorem

The Extended Euler's Theorem[^ex-euler] further generalizes the conclusion to cases where the base and the modulus are not coprime. Consequently, it completely solves the problem of calculating powers with arbitrary bases under any modulus, reducing them to cases where the exponent is less than $2\varphi(m)$, which can be calculated in $O(\log\varphi(m))$ time using [Binary Exponentiation](../binary-exponentiation.md).

???+ note "Extended Euler's Theorem"
    For any positive integer $m$, integer $a$, and non-negative integer $k$, we have
    
    $$
    a^k \equiv \begin{cases}
    a^{k \bmod \varphi(m)},                &\gcd(a,m) =  1,                   \\
    a^k,                                   &\gcd(a,m)\ne 1, k <   \varphi(m), \\
    a^{(k \bmod \varphi(m)) + \varphi(m)}, &\gcd(a,m)\ne 1, k \ge \varphi(m).
    \end{cases} \pmod m
    $$

The second case states that if $k < \varphi(m)$, there is no need to reduce the exponent; one can apply binary exponentiation directly. The main difference between the third case and the first case is whether $\varphi(m)$ needs to be added after reducing the exponent modulo $\varphi(m)$. Of course, merging the first case into the second and third cases is also correct.

### Intuitive Understanding

Before strictly proving the theorem, we can first intuitively understand its meaning.

![fermat1](./images/fermat.svg)

Consider how the remainder $a^k\bmod m$ changes as $k$ increases. Since the remainder must lie in the interval $[0,m)$ and there are infinitely many $k$, we can view $a^k\bmod m \mapsto a^{k+1}\bmod m$ as directed edges between these remainder nodes. Thus, a cycle must be formed as shown in the figure.

The Extended Euler's Theorem shows that these cycles can be pure cycles (the first case) or mixed cycles (the second and third cases). In a pure cycle, no node has two predecessors, while in a mixed cycle, such a situation occurs. Therefore, for the general case, as long as we can find the length of the cycle and the length of the path before entering the cycle, we can use this property to reduce the exponent.

### Strict Proof

This section provides a strict proof of the Extended Euler's Theorem.

??? note "Proof"
    First, note that there exists $k_0\in\mathbf N$ such that the integer $a$ and $m':=\dfrac{m}{\gcd(a^{k_0},m)}$ are coprime. To this end, let $\nu_p(n)$ be the exponent of prime $p$ in the prime factorization of $n$. We can take
    
    $$
    k_0 = \max\left\{\left\lceil\dfrac{\nu_p(m)}{\nu_p(a)}\right\rceil : \nu_p(a)>0\right\}.
    $$
    
    Since all powers of common prime factors between $m$ and $a$ are contained in $a^{k_0}$, $a$ is coprime to the remaining factor $m'=\dfrac{m}{\gcd(a^{k_0},m)}$ of $m$.
    
    Furthermore, for $k\ge k_0$, consider the congruence
    
    $$
    b\equiv a^k. \pmod m
    $$
    
    Since $\gcd(a^{k_0},m)=\gcd(a^k,m)\mid b$, dividing both sides (including the modulus) by $\gcd(a^{k_0},m)$ gives
    
    $$
    \dfrac{b}{\gcd(a^{k_0},m)} \equiv \dfrac{a^{k_0}}{\gcd(a^{k_0},m)}\cdot a^{k-k_0}. \pmod{m'}
    $$
    
    At this point, since $a$ is coprime to the modulus $m'$, we can directly apply Euler's Theorem to obtain
    
    $$
    \dfrac{b}{\gcd(a^{k_0},m)} \equiv \dfrac{a^{k_0}}{\gcd(a^{k_0},m)}\cdot a^{(k-k_0)\bmod\varphi(m')}. \pmod{m'}
    $$
    
    Therefore, multiplying the factor $\gcd(a^{k_0},m)$ back, we get
    
    $$
    b \equiv a^{k_0}\cdot a^{(k-k_0)\bmod\varphi(m')} = a^{k_0 + (k-k_0)\bmod\varphi(m')}. \pmod{m}
    $$
    
    This yields the form of the Extended Euler's Theorem. The formula shows that the length of the cycle is $\varphi(m')$, and the length before entering the cycle is $k_0$.
    
    The parameters obtained here are tighter than those in the Extended Euler's Theorem, but relatively speaking, these parameters are not easy to calculate. It can be shown that these parameters can be relaxed to the cases in the Extended Euler's Theorem. First, using the [expression for Euler's totient function](./euler-totient.md), since $m'\mid m$, we have $\varphi(m')\mid\varphi(m)$. That is, $\varphi(m)$ is also a cycle length. Second, $k_0$ can also be relaxed to $\varphi(m)$. This is because for all $m\in\mathbf N_+$ and any $p\mid m$, we have
    
    $$
    \begin{aligned}
    \varphi(m) &\ge \varphi(p^{\nu_p(m)}) = (p-1)p^{\nu_p(m)-1} \ge p^{\nu_p(m)-1} \\
    &= (1+(p-1))^{\nu_p(m)-1} \ge 1 + (p-1)(\nu_p(m)-1) \\
    &\ge 1 + (\nu_p(m)-1) = \nu_p(m).
    \end{aligned}
    $$
    
    where the inequality in the second line uses the binomial expansion, keeping only the constant and linear terms. Therefore, we have
    
    $$
    k_0 \le \max\{\nu_p(m):p\in\mathbf P\}\le \varphi(m).
    $$
    
    This completely proves the stated conclusion.

[^ex-euler]: Also known as the "Power Reduction Formula."

## Example Problem

This section uses an example problem to demonstrate a classic application of the Extended Euler Theorem: calculating a power tower under an arbitrary modulus. A **power tower** refers to an expression of the form $A\uparrow(B\uparrow(C\uparrow(D\uparrow\cdots)))$, where $\uparrow$ is the Knuth arrow notation, and $A, B, C, D, \cdots$ are a sequence of non-negative integers.

???+ example "[Library Checker - Tetration Mod](https://judge.yosupo.jp/problem/tetration_mod)"
    There are $T$ test cases. For each test case, given $A, B, M$, calculate $(A\uparrow\uparrow B)\bmod M$. Here, $A\uparrow\uparrow B$ denotes a power tower consisting of $B$ copies of $A$. Formally, define
    
    $$
    A \uparrow\uparrow B =
    \begin{cases}
    1 , & B = 0,\\
    A\uparrow(A\uparrow\uparrow(B-1)), & B > 0.
    \end{cases}
    $$
    
    Define $0^0=1$.
    
    ??? note "Solution"
        Calculate recursively using the definition of $A\uparrow\uparrow B$. To calculate $(A\uparrow\uparrow B)\bmod M$, simply apply the Extended Euler Theorem to calculate $(A\uparrow\uparrow(B-1))\bmod\varphi(M)$. Since $\varphi(\varphi(n)) \le n/2$ holds for all $n\ge 2$, the recursion is guaranteed to terminate within $O(\log M)$ steps. When applying the Extended Euler Theorem, it is necessary to distinguish whether the current calculation result is strictly less than the current modulus. To do this, simply add an extra check during the modulo operation. Additionally, be careful with boundary conditions.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        
        // Calculate Euler's totient for n.
        int phi(int n) {
          int res = n;
          for (int i = 2; i * i <= n; ++i) {
            if (n % i == 0) {
              res = res / i * (i - 1);
              while (n % i == 0) n /= i;
            }
          }
          if (n > 1) res = res / n * (n - 1);
          return res;
        }
        
        // Find remainder as in the exponent of extended Euler theorem.
        int mod(long long v, int m) { return v >= m ? v % m + m : v; }
        
        // Modular power.
        int pow(int a, int b, int m) {
          long long res = 1, po = a;
          for (; b; b >>= 1) {
            if (b & 1) res = mod(res * po, m);
            po = mod(po * po, m);
          }
          return res;
        }
        
        // Modular tetration.
        int tetra(int a, int b, int m) {
          if (a == 0) return !(b & 1);
          if (b == 0 || m == 1) return 1;
          if (b == 1) return mod(a, m);
          return pow(a, tetra(a, b - 1, phi(m)), m);
        }
        
        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            int a, b, m;
            std::cin >> a >> b >> m;
            std::cout << (tetra(a, b, m) % m) << std::endl;
          }
        }
        ```

??? warning "Correctness Proof of the Modulo Trick"
    This implementation uses
    
    $$
    r_m(v) = \begin{cases} v\bmod m, &\text{if }v < m, \\ v \bmod m + m, &\text{if }v \ge m\end{cases}
    $$
    
    instead of a standard modulo operation. This effectively records both the remainder information $v\bmod m$ and the overflow information $v \ge m$. The Extended Euler Theorem only guarantees that when the remainder and overflow information of the exponent are correct, exponentiation yields the correct remainder information; however, the correctness of the overflow information is not guaranteed. For example, when calculating $r_6(2^4)$, the exponent needs to be taken modulo $\varphi(6)=2$. Since $r_2(4)=2$ (i.e., remainder is $0$ and it overflowed), exponentiation yields $r_6(2^2) = 4$. Compared to the correct answer $r_6(2^4) = 10$, the remainder modulo $6$ is correct, but the overflow information is lost. However, it can be proven that even if the overflow information is lost, the remainder information is always correct. Therefore, the exponentiation algorithm based on this modulo trick is always correct.
    
    Consider the iterative process of the algorithm. Suppose we backtrack from the innermost layer to the outer layers, and the first error in overflow information occurs when calculating $r_m(a^k)$. When $k<\varphi(m)$, the exponent is exact and no error occurs, so assume $k\ge\varphi(m)$. At this point $k\ge k\bmod\varphi(m)+\varphi(m)$, meaning the modulo operation only underestimates the exponent, so overflow information cannot be generated out of thin air. The only possibility for an error is that it should have recorded an overflow but did not, i.e.,
    
    $$
    a^{k\bmod\varphi(m)+\varphi(m)} < m \le a^{k}.
    $$
    
    This inequality only holds when $a \ge 2$, so the left expression is at least $2^{\varphi(m)}$. However, $2^{\varphi(m)} < m$ only occurs when $m = 6$.[^phi-ineq] Substituting into the above, we get $a^{k\bmod 2 + 2} < 6 \le a^{k}$. In the left expression, if $k$ is even, the exponent is $2$, implying $a = 2$ and $k \ge 4$; if $k$ is odd, the exponent is $3$, which has no solution. In summary, the loss of overflow information only occurs when $m=6, a=2$, and $k\ge 4$ is even.
    
    Next, we show that in this scenario, the loss of overflow information does not affect subsequent calculations. Consider only the non-trivial case where $a_i\ge 2$ (if $a_i\le 1$, the power value does not exceed $1$ and will not overflow). The inner modulus is $6$, so the modulus $m_1$ after backtracking one layer must be one of $7, 9, 14, 18$ (since $\varphi(m_1)=6$). When backtracking to this layer, we need to calculate $r_{m_1}(a_1^{k_1})$, where $k_1$ should have been $10$ but is actually $4$. However, for all $a_1$ and these $m_1$, $a_1^{4}\equiv a_1^{10}\pmod {m_1}$. To see this, note that in the [proof](#strict-proof) of the Extended Euler Theorem, we established that for any $a$ and $m$, the length $k_0$ before the remainder $a^k\bmod m$ enters the cycle does not exceed $\nu_+(m):=\max\{\nu_p(m) : p\mid m\}$, and the cycle length divides $\varphi(m)$. Since $\nu_+(m_1)\le 2$, $k_1=4$ has already entered the cycle, and it differs from $10$ by $\varphi(m_1)=6$, meaning the congruence always holds. Thus, the remainder information is correct. Now consider the overflow information. Since the true inner value is $2^k\ge 16>10$, $a_1^{2^k}\ge a_1^{10}\ge m_1$, so this layer should always be marked as overflow. However, this layer only returns whether $a_1^4$ overflows; the only possible error is $a_1^4 < m_1$, which only happens if $a_1=2, m_1=18$. In all other cases, the overflow information is correctly marked, and backtracking continues correctly. When $a_1=2, m_1=18$, it returns $16$ instead of $34$, requiring one more layer of backtracking, where $m_2$ must be one of $19, 27, 38, 54$. Here, $\nu_+(m_2)\le 3 < 16$ and $34-16=\varphi(m_2)$, so the remainder information is correct; furthermore, $a_2^{16}\ge m_2$ always holds, so the overflow information is also correct. Thus, the result is correct, and subsequent backtracking is guaranteed to be correct.
    
    Since the modulus at each layer strictly decreases, $m=6$ can appear at most once. In summary, when using this modulo trick to calculate multi-layer powers, the remainder information at each layer is correct, and at most two layers of overflow information are incorrect. Note that the proof does not assume the base is the same at each layer, so the conclusion holds for different bases as well.

## Practice Problems

-   [Luogu P5091 [Template] Extended Euler Theorem](https://www.luogu.com.cn/problem/P5091)
-   [Codeforces 906 D. Power Tower](https://codeforces.com/problemset/problem/906/D)
-   [Luogu P3747 [Six-Province Joint Exam 2017] Meeting is Greeting](https://www.luogu.com.cn/problem/P3747)
-   [Luogu P4139 God's Correct Usage of Sets](https://www.luogu.com.cn/problem/P4139)
-   [Luogu P3934 [Ynoi Easy Round 2016] Zhabolong I](https://www.luogu.com.cn/problem/P3934)
-   [Luogu P6736 "Wdsr-2" Baize Education](https://www.luogu.com.cn/problem/P6736)

## References

-   [Fermat's little theorem - Wikipedia](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem)
-   [Euler's theorem - Wikipedia](https://en.wikipedia.org/wiki/Euler%27s_theorem)
-   Hardy, Godfrey Harold, and Edward Maitland Wright. An introduction to the theory of numbers. Oxford university press, 1979.

[^ex-euler]: This name is primarily used in the competitive programming community and is not a standard name for this result.

[^phi-ineq]: According to Kendall, R. and Osborn, R. (1965) "Two Simple Lower Bounds for the Euler ϕ-Function," *Texas Journal of Science*, 17, 324-326, for $m > 6$, $\varphi(m)\ge\sqrt{m}$ always holds. Direct calculation shows that for $m\ge 16$, $\sqrt{m}\ge\log_2m$ always holds. Therefore, the inequality $\varphi(m)\ge\log_2m$ holds for all $m\ge 16$. Other cases can be verified individually.
