The Fibonacci sequence ([OEIS A000045](http://oeis.org/A000045)) is defined as follows:

$$
F_0 = 0, F_1 = 1, F_n = F_{n-1} + F_{n-2}
$$

The first few terms of the sequence are:

$$
0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, \dots
$$

## Lucas Sequence

The Lucas sequence ([OEIS A000032](http://oeis.org/A000032)) is defined as follows:

$$
L_0 = 2, L_1 = 1, L_n = L_{n-1} + L_{n-2}
$$

The first few terms of the sequence are:

$$
2, 1, 3, 4, 7, 11, 18, 29, 47, 76, 123, 199, \dots
$$

Studying the Fibonacci sequence often requires the Lucas sequence as a tool.

## General Term Formula for the Fibonacci Sequence

The $n$-th Fibonacci number can be calculated in $\Theta(n)$ time using the recurrence relation. However, there are faster methods.

### Analytical Solution

The analytical solution is the formulaic solution. We have the general term formula for the Fibonacci sequence (Binet's Formula):

$$
F_n = \frac{\left(\frac{1 + \sqrt{5}}{2}\right)^n - \left(\frac{1 - \sqrt{5}}{2}\right)^n}{\sqrt{5}}
$$

This formula can be easily proven by induction, derived via generating functions, or obtained by solving the characteristic equation.

You may notice that the second term in the numerator is always less than 1 and decreases exponentially. Therefore, we can write this formula as:

$$
F_n = \left[\frac{\left(\frac{1 + \sqrt{5}}{2}\right)^n}{\sqrt{5}}\right]
$$

Here, the square brackets denote rounding to the nearest integer.

Calculating these formulas requires extremely high precision, so they are rarely used in practice. However, do not overlook them! Combined with the concepts of quadratic residues and modular inverses, this formula remains useful in competitive programming.

### General Term Formula for the Lucas Sequence

We have the general term formula for the Lucas sequence:

$$
L_n = \left(\frac{1 + \sqrt{5}}{2}\right)^n + \left(\frac{1 - \sqrt{5}}{2}\right)^n
$$

It is very similar to the Fibonacci sequence. In fact:

$$
\frac{L_n + F_n\sqrt{5}}{2} = \left(\frac{1 + \sqrt{5}}{2}\right)^n
$$

That is, $L_n$ and $F_n$ are exactly the coefficients of the numerator after expanding $\left(\frac{1 + \sqrt{5}}{2}\right)^n$ binomially and combining like terms. Specifically, all non-negative integer solutions to the Pell equation:

$$
x^2-5y^2=\pm 4
$$

are exactly:

$$
\frac{x_n + y_n\sqrt{5}}{2} = \frac{L_n + F_n\sqrt{5}}{2}
$$

which are the Lucas and Fibonacci sequences, where the right side is $-4$ when $n$ is odd and $4$ when $n$ is even. Therefore:

$$
{L_n}^2-5{F_n}^2=4{\left(-1\right)}^n
$$

### Matrix Form

The recurrence of the Fibonacci sequence can be expressed using matrix multiplication:

$$
\begin{bmatrix}F_{n-1} & F_{n} \cr\end{bmatrix} = \begin{bmatrix}F_{n-2} & F_{n-1} \cr\end{bmatrix} \begin{bmatrix}0 & 1 \cr 1 & 1 \cr\end{bmatrix}
$$

Let $P = \begin{bmatrix}0 & 1 \cr 1 & 1 \cr\end{bmatrix}$, we get:

$$
\begin{bmatrix}F_n & F_{n+1} \cr\end{bmatrix} = \begin{bmatrix}F_0 & F_1 \cr\end{bmatrix} P^n
$$

Thus, we can calculate Fibonacci numbers in $\Theta(\log n)$ time using matrix exponentiation. Additionally, the formula from the previous section can also be derived via matrix diagonalization.

### Fast Doubling Method

Using the methods above, we can derive the following identities:

$$
\begin{aligned}
F_{2k} &= F_k (2 F_{k+1} - F_{k}) \\
F_{2k+1} &= F_{k+1}^2 + F_{k}^2
\end{aligned}
$$

Thus, we can quickly calculate two adjacent Fibonacci numbers using this method (the constant factor is smaller than matrix multiplication). The code is as follows, where the return value is a tuple $(F_n, F_{n+1})$:

```cpp
pair<int, int> fib(int n) {
  if (n == 0) return {0, 1};
  auto p = fib(n >> 1);
  int c = p.first * (2 * p.second - p.first);
  int d = p.first * p.first + p.second * p.second;
  if (n & 1)
    return {d, c + d};
  else
    return {c, d};
}
```

## Properties

The Fibonacci sequence has many interesting properties. Here are some simple ones:

1.  Cassini's identity: $F_{n-1} F_{n+1} - F_n^2 = (-1)^n$.
2.  Addition property: $F_{n+k} = F_k F_{n+1} + F_{k-1} F_n$.
3.  Taking $k = n$ in the previous property, we get $F_{2n} = F_n (F_{n+1} + F_{n-1})$.
4.  From the previous property, it can be proven by induction that $\forall k\in \mathbb{N}, F_n|F_{nk}$.
5.  When $a\neq 2$, the above property is reversible, i.e., $F_a|F_b \Rightarrow a|b$. This does not hold for $a=2$ because $F_2=1$ divides any $F_b$, for example, $F_2|F_3$ but $2\nmid 3$.
6.  GCD property: $(F_m, F_n) = F_{(m, n)}$.
7.  Using two adjacent Fibonacci numbers as input causes the Euclidean algorithm to reach its worst-case complexity (see [Wikipedia - Gabriel Lamé](https://en.wikipedia.org/wiki/Gabriel_Lam%C3%A9)).

### Relationship Between Fibonacci and Lucas Sequences

It is not difficult to see that the identities involving Lucas and Fibonacci sequences are highly similar to trigonometric identities. For example:

$$
\frac{L_n + F_n\sqrt{5}}{2} = \left(\frac{1 + \sqrt{5}}{2}\right)^n
$$

is very similar to:

$$
\cos nx + i\sin nx = \left(\cos x + i\sin x\right)^n
$$

And:

$$
{L_n}^2-5{F_n}^2=4{\left(-1\right)}^n
$$

is very similar to:

$$
\cos^2 x + \sin^2 x = 1
$$

Therefore, the Lucas sequence behaves like the cosine function, while the Fibonacci sequence behaves like the sine function. For instance, based on:

$$
\left(\frac{1 + \sqrt{5}}{2}\right)^m\left(\frac{1 + \sqrt{5}}{2}\right)^n = \left(\frac{1 + \sqrt{5}}{2}\right)^{m+n}
$$

we can obtain identities for the sum of two indices:

$$
2L_{m+n}=5F_mF_n+L_mL_n
$$

$$
2F_{m+n}=F_mL_n+L_mF_n
$$

From this, we can derive identities for double indices:

$$
L_{2n}={L_n}^2-2{\left(-1\right)}^n
$$

$$
F_{2n}=F_nL_n
$$

This is also a way to perform fast index doubling. Similarly, one can derive more identities for Lucas and Fibonacci sequences by mimicking trigonometric formulas, such as parity, sum-to-product, product-to-sum, half-angle, and Weierstrass substitution.

## Fibonacci Coding

We can use the Fibonacci sequence to encode positive integers. According to [Zeckendorf's Theorem](https://en.wikipedia.org/wiki/Zeckendorf%27s_theorem), any natural number $n$ can be uniquely represented as a sum of non-consecutive Fibonacci numbers:

$$
N = F_{k_1} + F_{k_2} + \ldots + F_{k_r}
$$

where $k_1 \ge k_2 + 2,\ k_2 \ge k_3 + 2,\ \ldots,\ k_r \ge 2$.

We can represent a positive integer using the code $d_0 d_1 d_2 \dots d_s 1$, where $d_i=1$ indicates that $F_{i+2}$ is used. We force a 1 at the end of the code (which creates two consecutive 1s) to signify the end of the sequence. Examples:

$$
\begin{aligned}
1 &=& 1 &=& F_2 &=& (11)_F \\
2 &=& 2 &=& F_3 &=& (011)_F \\
6 &=& 5 + 1 &=& F_5 + F_2 &=& (10011)_F \\
8 &=& 8 &=& F_6 &=& (000011)_F \\
9 &=& 8 + 1 &=& F_6 + F_2 &=& (100011)_F \\
19 &=& 13 + 5 + 1 &=& F_7 + F_5 + F_2 &=& (1001011)_F
\end{aligned}
$$

The process of encoding $n$ can be solved using a greedy algorithm:

1.  Iterate through Fibonacci numbers $F_i$ from largest to smallest until $F_i \le n$.
2.  Subtract $F_i$ from $n$ and place a 1 at position $i-2$ in the code (indexing from 0, left to right).
3.  If $n > 0$, return to step 1.
4.  Finally, append a 1 to the end of the code to signify the end.

The decoding process is similar: remove the trailing 1, and for every position $i$ where the code is 1, add $F_{i+2}$ to the result. The final result is the original number.

## Periodicity Modulo $m$

For the Fibonacci sequence modulo $m$, it is easy to prove using the Pigeonhole Principle that the sequence is periodic. Since each term depends on the two preceding terms, we describe the state of the sequence using pairs of adjacent Fibonacci numbers. Consider the first $m^2+1$ pairs modulo $m$:

$$
(F_0,\ F_1),\ (F_1,\ F_2),\ \ldots,\ (F_{m^2},\ F_{m^2 + 1})
$$

The size of the residue system modulo $m$ is $m$, meaning there are at most $m^2$ distinct pairs. Therefore, among the first $m^2+1$ pairs, there must be two identical pairs, and the sequence will repeat from those points onward. Thus, the Fibonacci sequence is periodic, and the (minimal) period does not exceed $m^2$.

### Pisano Period

The minimal positive period of the Fibonacci sequence modulo $m$ is called the **Pisano period** ([OEIS A001175](http://oeis.org/A001175)). In this article, we denote the Pisano period modulo $m$ as $\pi(m)$.

This observation can be used to calculate the $n$-th Fibonacci number modulo $m$. If $n$ is very large, we need to calculate the period of the Fibonacci sequence modulo $m$. Note that we only need to calculate *a* period, not necessarily the minimal one.

To this end, we have the following conclusions:

1.  For coprime moduli $m_1, m_2$, $\pi(m_1m_2) = \operatorname{lcm}(\pi(m_1), \pi(m_2))$.
2.  For a prime $p$ and positive integer $e$, $\pi(p^{e}) \mid p^{e-1}\pi(p)$.
3.  For $m=2^e~(e\in\mathbf N_+)$, $\pi(m)=3\cdot 2^{e-1}$.
4.  For $m=5^e~(e\in\mathbf N_+)$, $\pi(m)=4\cdot 5^e$.
5.  Finally, for a prime $p\equiv\pm1\pmod{10}$, $\pi(p) \mid (p-1)$; for a prime $p\equiv\pm3\pmod{10}$, $\pi(p) \mid 2(p+1)$.

Combining these cases, it can be shown that the Pisano period modulo $m$ does not exceed $6m$, with equality holding if and only if $m = 2\times 5^e~(e\in\mathbf N_+)$.

Using the above conclusions, we can obtain a fast method to calculate the Pisano period based on prime factorization:

??? example "Reference Code"
    ```cpp
    // Get a period of Fibonacci sequence mod m.
    // Not necessarily be the exact Pisano period.
    uint32_t calc_cycle_from_mod(uint32_t m) {
      uint32_t res = 1;
      for (auto pe : factorize(m)) {
        auto p = pe.first;
        auto e = pe.second;
        uint64_t cur = pow(p, e - 1);
        if (p == 2) {
          cur *= 3;
        } else if (p == 5) {
          cur *= 20;
        } else if (p % 5 == 1 || p % 5 == 4) {
          cur *= p - 1;
        } else {
          cur *= 2 * (p + 1);
        }
        res = lcm(res, cur);
      }
      return res;
    }
    ```

The period obtained this way might only be a multiple of the Pisano period. To obtain the exact Pisano period, one can further examine the factors of this period; alternatively, it can be calculated directly using the [BSGS algorithm](../number-theory/discrete-logarithm.md#baby-step-giant-step-algorithm) in $O(\sqrt{m})$ time complexity.

### Proof

Finally, this article provides a brief proof of the aforementioned conclusions regarding the Pisano period. It is worth noting that by using the methods described below, similar conclusions can be generalized to arbitrary second-order linear homogeneous recurrence sequences with constant coefficients. Although the specific constants may differ, the Pisano period of these sequences modulo $m$ is always $O(m)$.

The first observation is: using the [Chinese Remainder Theorem](../number-theory/crt.md), the discussion can be restricted to the case of prime power moduli. Let $m_1, m_2$ be two coprime moduli. The period of the Fibonacci sequence modulo $m_1$ is $\pi(m_1)$ and its multiples, and the period modulo $m_2$ is $\pi(m_2)$ and its multiples; therefore, its least positive period modulo $m_1m_2$ is exactly the least common multiple of $\pi(m_1)$ and $\pi(m_2)$. This is Conclusion 1 mentioned earlier.

Another observation is: the Pisano period modulo $m$ is actually the smallest positive integer $k$ such that

$$
A^k = \begin{pmatrix} 1&1\\1&0 \end{pmatrix}^k \equiv I \pmod{m}.
$$

That is, it is actually the [order](../algebra/group-theory.md#order) of the matrix $A$ modulo $m$[^mod-m].

For the case of prime power moduli $m=p^e$, one can relate it to the corresponding prime modulus case through a classic lifting argument. Let $k=\pi(p^e)$; then there exists a $2 \times 2$ matrix $\Lambda$ such that

$$
A^k = p^e\Lambda + I 
$$

holds. Thus, by the [Binomial Theorem](./combination.md#binomial-theorem), we have

$$
A^{kp} = (p^e\Lambda + I)^p = I + \sum_{i=1}^p\binom{p}{i}(p^e\Lambda)^i \equiv I\pmod{p^{e+1}}. 
$$

Therefore, by the [properties of order](../number-theory/primitive-root.md#cyclic-structure-of-powers), we have $\pi(p^{e+1})\mid kp = p\pi(p^e)$. By induction on $e$, it follows that $\pi(p^e)\mid p^{e-1}\pi(p)$ always holds.

For the case of prime modulus $p$, this article discusses two methods of proof.

=== "Using the Closed-Form Formula"
    One method is to use the closed-form formula for the Fibonacci sequence:
    
    $$
    F_n = \dfrac{1}{\sqrt{5}}\left(\dfrac{1+\sqrt{5}}{2}\right)^n - \dfrac{1}{\sqrt{5}}\left(\dfrac{1-\sqrt{5}}{2}\right)^n.
    $$
    
    Expand it using the Binomial Theorem and eliminate the radical terms:
    
    $$
    F_n = \dfrac{1}{2^{n-1}}\sum_{i=0}^{\lfloor(n-1)/2\rfloor}\binom{n}{2i+1}5^i.
    $$
    
    For $p=2$, this expression cannot be taken modulo directly, but one can verify that the corresponding Pisano period is $\pi(2)=3$. For $p=5$, we have $F_n\equiv n\cdot 3^{n-1}\pmod{p}$, and one can directly verify that the corresponding Pisano period is $\pi(5)=20$. For the remaining odd prime moduli, we can divide them into two cases:
    
    -   If $p\equiv 1,4\pmod{5}$, then
    
        $$
        \begin{aligned}
        F_{p} &\equiv \dfrac{1}{2^{p-1}}\binom{p}{p}5^{(p-1)/2} \equiv 1 \pmod{p},\\
        F_{p+1} &\equiv \dfrac{1}{2^p}\left(\binom{p+1}{1} + \binom{p+1}{p}5^{(p-1)/2}\right) \equiv 1 \pmod{p}.
        \end{aligned}
        $$
    
        In the simplification process, we use the following conclusions: by [Lucas's Theorem](../number-theory/lucas.md), for $0 < k < p$, $\dbinom{p}{k}\equiv 0\pmod{p}$, and for $1 < k < p$, $\dbinom{p+1}{k}\equiv 0\pmod{p}$; by [Fermat's Little Theorem](../number-theory/fermat.md#fermats-little-theorem), $2^{p-1}\equiv 5^{p-1}\equiv 1\pmod{p}$; for $p\equiv 1,4\pmod{5}$, $p$ is a quadratic residue modulo $5$, and using the [Law of Quadratic Reciprocity](../number-theory/quad-residue.md#quadratic-reciprocity-law), $5$ is a quadratic residue modulo $p$, so $5^{(p-1)/2} \equiv 1\pmod{p}$. Thus, $(F_p,F_{p+1}) \equiv (F_1,F_2) \pmod{p}$, so $(p-1)$ is a period modulo $p$. Therefore, $\pi(p)\mid(p-1)$.
    -   If $p\equiv 2,3\pmod{5}$, then
    
        $$
        \begin{aligned}
        F_{2p} &\equiv \dfrac{1}{2^{2p-1}}\binom{2p}{p}5^{(p-1)/2} \equiv -1 \pmod{p},\\
        F_{2p+1} &\equiv \dfrac{1}{2^{2p}}\left(\binom{2p+1}{1} + \binom{2p+1}{p}5^{(p-1)/2} + \binom{2p+1}{2p+1}5^p\right) \equiv -1\pmod{p}.
        \end{aligned}
        $$
    
        In the simplification process, we use the following conclusions: by Lucas's Theorem, for $0 < k < p$ and $p < k < 2p$, $\dbinom{p}{k}\equiv 0\pmod{p}$, and $\dbinom{2p}{p}\equiv 2\pmod{p}$, while for $1 < k < p$ and $p + 1 < k < 2p$, $\dbinom{p}{k}\equiv 0\pmod{p}$, and $\dbinom{2p+1}{p}\equiv 2\pmod{p}$; by Fermat's Little Theorem, $2^{p-1}\equiv 5^{p-1}\equiv 1\pmod{p}$; for $p\equiv 2,3\pmod{5}$, $p$ is a quadratic non-residue modulo $5$, and using the Law of Quadratic Reciprocity, $5$ is a quadratic non-residue modulo $p$, so $5^{(p-1)/2} \equiv -1\pmod{p}$. Thus, $(F_{2p},F_{2p+1}) \equiv (F_{-2},F_{-1}) \pmod{p}$, so $2(p+1)$ is a period modulo $p$. Therefore, $\pi(p)\mid 2(p+1)$.
    
    This completes the proof. The limitation of this method is that it relies heavily on the closed-form formula of the Fibonacci sequence, making it difficult to generalize directly to the general case.

=== "Using Field Extensions"
    Another proof method is to attempt to calculate the order of the matrix $A=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ directly. Its [characteristic polynomial](../linear-algebra/char-poly.md) is $f(x) = x^2-x-1$, with discriminant $\Delta = 5$. For the modulus $p=5$, $\Delta\equiv 0\pmod{5}$, the matrix $A$ has two identical eigenvalues $\lambda=3$ and is not diagonalizable, requiring separate calculation. For moduli $p\equiv 1,4\pmod{5}$, by the Law of Quadratic Reciprocity, the discriminant $\Delta=5$ is a quadratic residue modulo $p$, so the matrix $A$ has two distinct eigenvalues $\lambda_1\neq\lambda_2$ in the field $\mathbf F_p$. The order of matrix $A$ is $\operatorname{lcm}(\operatorname{ord}(\lambda_1),\operatorname{ord}(\lambda_2))$, which must divide $|\mathbf F_p^\times|=p-1$. For moduli $p\equiv 2,3\pmod{5}$, by the Law of Quadratic Reciprocity, the discriminant $\Delta=5$ is a quadratic non-residue modulo $p$, so the matrix $A$ has no eigenvalues in $\mathbf F_p$, but has two distinct eigenvalues $\lambda_1\neq\lambda_2$ in the [extension field](../algebra/field-theory.md#field-extensions) $\mathbf F_p[\sqrt{5}]$. Since the Frobenius endomorphism $x\mapsto x^p$ swaps the two roots, we have $\lambda_2=\lambda_1^p$, so $\lambda_1^{p+1}=\lambda_2^{p+1}=\lambda_1\lambda_2=-1$, which implies $\lambda_1^{2(p+1)}=\lambda_2^{2(p+1)}=1$. Thus, the order of matrix $A$ is $\operatorname{lcm}(\operatorname{ord}(\lambda_1),\operatorname{ord}(\lambda_2))$, which must divide $2(p+1)$. This yields the same conclusion as the previous method.

In summary, for different cases, we have:

-   $\pi(2^e)=\dfrac{3}{2}\cdot 2^e,~\dfrac{1}{4}\pi(5^e)=5^e$.
-   When $p\equiv\pm1\pmod{10}$, $\pi(p^e) \mid (p-1)p^{e-1}$, so $\pi(p^e)\le p^e$.
-   When $p\equiv\pm3\pmod{10}$, $\dfrac{1}{4}\pi(p^e) \mid \dfrac{p+1}{2}p^{e-1}$, so $\dfrac{1}{4}\pi(p^e)\le p^e$.

Therefore, using Conclusion 1, for a general modulus $m=\prod_i p_i^{e_i}$, we have

$$
\begin{aligned}
\pi(m)&=\operatorname{lcm}\{\pi(p_i^{e_i}):p_i\in\mathbf P\} \\
&\le \operatorname{lcm}\{\pi(p_i^{e_i}):p_i=2\text{ or }p_i\equiv\pm1~(\operatorname{mod}{10})\}\\
&\quad \cdot 4\cdot\operatorname{lcm}\{\pi(p_i^{e_i})/4:p_i=5\text{ or }p_i\equiv\pm3~(\operatorname{mod}{10})\}\\
&\le \prod\{\pi(p_i^{e_i}):p_i=2\text{ or }p_i\equiv\pm1~(\operatorname{mod}{10})\}\\
&\quad \cdot 4\cdot\prod\{\pi(p_i^{e_i})/4:p_i=5\text{ or }p_i\equiv\pm3~(\operatorname{mod}{10})\}\\
&\le \dfrac{3}{2}\cdot\prod\{p_i^{e_i}:p_i=2\text{ or }p_i\equiv\pm1~(\operatorname{mod}{10})\}\\
&\quad \cdot 4\cdot\prod\{p_i^{e_i}:p_i=5\text{ or }p_i\equiv\pm3~(\operatorname{mod}{10})\}\\
&= 6m.
\end{aligned}
$$

This shows that the Pisano period of the Fibonacci sequence modulo $m$ never exceeds $6m$, and the equality holds if and only if $m=2\cdot 5^e$.

## Practice Problems

-   [SPOJ - Euclid Algorithm Revisited](http://www.spoj.com/problems/MAIN74/)
-   [SPOJ - Fibonacci Sum](http://www.spoj.com/problems/FIBOSUM/)
-   [HackerRank - Is Fibo](https://www.hackerrank.com/challenges/is-fibo/problem)
-   [Project Euler - Even Fibonacci numbers](https://www.hackerrank.com/contests/projecteuler/challenges/euler002/problem)
-   [Luogu P4000 Fibonacci Sequence](https://www.luogu.com.cn/problem/P4000)

[^mod-m]: The matrix $A$ is considered in the ring of $2 \times 2$ matrices over $\mathbb{Z}/m\mathbb{Z}$.

## References and Notes

-   [Fibonacci sequence - Wikipedia](https://en.wikipedia.org/wiki/Fibonacci_sequence)
-   [Zeckendorf's theorem - Wikipedia](https://en.wikipedia.org/wiki/Zeckendorf%27s_theorem)
-   [Pisano period - Wikipedia](https://en.wikipedia.org/wiki/Pisano_period)

**This page is primarily translated from the blog post [Числа Фибоначчи](http://e-maxx.ru/algo/fibonacci_numbers) and its English translation [Fibonacci Numbers](https://cp-algorithms.com/algebra/fibonacci-numbers.html). The Russian version is licensed under Public Domain + Leave a Link, and the English version is licensed under CC-BY-SA 4.0. The content has been modified.**

[^mod-m]: Strictly speaking, it is the order of matrix $A$ in the general linear group $GL_2(\mathbf Z_m)$.
