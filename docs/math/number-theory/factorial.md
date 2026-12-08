author: aofall, c-forrest, CoelacanthusHex, Early0v0, Enter-tainer, Great-designer, iamtwz, Marcythm, Persdre, shuzhouliu, Tiphereth-A, wsyhb, Xeonacid

## Introduction

This article discusses conclusions related to factorial calculation under a certain modulus and provides a method with a time complexity linear to the size of the modulus. Therefore, this method is primarily suitable for cases where the modulus is not too large ($\sim 10^6$). In addition to the method introduced here, depending on the scenario, [Polynomial Techniques](../poly/shift.md#factorials-modulo-a-prime) can also be applied for fast calculation.

According to the [Chinese Remainder Theorem](./crt.md), the problem of factorial modulo $m$ can be transformed into the case where the modulus is a prime power $p^\alpha$. When dealing with such problems, it is often necessary to extract all factors $p$ from the factorial $n!$ for a prime $p$ and a positive integer $n$, leading to the decomposition:

$$
n! = p^{\nu_p(n!)}(n!)_p.
$$

where $\nu_p(n!)$ denotes the exponent of $p$ in the prime factorization of $n!$, and $(n!)_p$ denotes the integer obtained by removing all powers of $p$ from the result of $n!$. This article will discuss the remainder of $(n!)_p$ under prime (power) moduli and the specific calculation method for the exponent $\nu_p(n!)$.

This decomposition is particularly useful when factorials appear in both the numerator and denominator of an expression, such as [calculating binomial coefficients under a certain modulus](./lucas.md). For such problems, the exponents of $p$ in the numerator and denominator can be subtracted directly, while the part coprime to $p$, $(n!)_p$, can be calculated using [Modular Multiplicative Inverse](./inverse.md).

This article also introduces Wilson's Theorem and its generalizations, Legendre's Formula, and Kummer's Theorem, which are related to the aforementioned problems.

## Wilson's Theorem

Wilson's Theorem provides a necessary and sufficient condition for determining whether a natural number is prime.

???+ note "Wilson's Theorem"
    For a natural number $n > 1$, $n$ is prime if and only if $(n-1)! \equiv -1 \pmod n$.
    
    ??? note "Proof"
        First, we prove that for a prime $p$, $(p-1)! \equiv -1 \pmod p$. This can be proven concisely using [Congruence Equations](./congruence-equation.md#congruence-equations-modulo-primes) or [Primitive Roots](./primitive-root.md), which we omit here. Below is a proof requiring fewer prerequisites:
        
        When $p=2$, the proposition is clearly true. Now assume $p \geq 3$, and we want to prove that the product of all non-zero elements (i.e., congruence classes) in $\mathbf{Z}_p$ is $\overline{-1}$. Since every non-zero element $\overline{a}$ in $\mathbf{Z}_p$ has an inverse $\overline{a}^{-1}$, the product of mutually inverse elements in $\mathbf{Z}_p$ is $\overline{1}$. However, note that $\overline{a}$ and $\overline{a}^{-1}$ may be equal: $\overline{a} = \overline{a}^{-1}$ if and only if $a^2 \equiv 1 \pmod p$, i.e.,
        
        $$
        0\equiv a^2-1\equiv (a+1)(a-1)\pmod p,
        $$
        
        Thus, $a \equiv 1 \pmod p$ or $a \equiv -1 \pmod p$. This shows that the product of all elements in $\mathbf{Z}_p \setminus \{\overline{0}, \overline{1}, \overline{-1}\}$ is $\overline{1}$, and consequently, the product of all non-zero elements in $\mathbf{Z}_p$ is $\overline{-1}$.
        
        Conversely, for the case of a composite number $n$, we want to prove $(n-1)! \not\equiv -1 \pmod n$. Using proof by contradiction, assume $(n-1)! \equiv -1 \pmod n$, which means there exists an integer $k$ such that $(n-1)! = kn - 1$. Since $n$ is composite, there must exist a prime $p < n$ such that $n = pm$, so $(n-1)! = kpm - 1 \equiv -1 \pmod p$. However, the product $(n-1)!$ must already contain $p$, so we must have $(n-1)! \equiv 0 \pmod p$. This contradiction shows that $(n-1)! \not\equiv -1 \pmod n$.

Using the notation in this article, Wilson's Theorem can be written as $(p!)_p \equiv -1 \pmod p$.

### Generalization

Wilson's Theorem can be generalized to the case of general moduli.

???+ note "Theorem (Gauss)"
    For a natural number $m > 1$, we have
    
    $$
    \prod_{1\le k<m,\ k\perp m} k \equiv \pm 1 \pmod{m}.
    $$
    
    Moreover, the $\pm 1$ in the remainder is $-1$ if and only if a [primitive root exists](./primitive-root.md#primitive-root-existence-theorem) modulo $m$, i.e., $m = 2, 4, p^\alpha, 2p^\alpha$, where $p$ is an odd prime and $\alpha$ is a positive integer.
    
    ??? note "Proof"
        This theorem can be easily proven using the structure of the [multiplicative group of integers modulo $m$](../algebra/ring-theory.md#applications-multiplicative-group-of-integers-modulo-n). Here, we provide a proof that is similar in logic but more elementary.
        
        For the case $m=2$, $1! = 1 \equiv -1 \pmod 2$. For other cases where a primitive root exists, let the primitive root be $g$. Then all positive integers $k < m$ that are coprime to $m$ can be uniquely represented as $g^i \bmod m$, where $0 \le i < \varphi(m)$ and $\varphi(m)$ is the [Euler's Totient Function](./euler-totient.md). It can be verified directly that $\varphi(m)$ is always even. Since $g^i$ and $g^{\varphi(m)-i}$ are multiplicative inverses of each other, pairing them up in the product gives:
        
        $$
        \prod_{1\le k<m,\ k\perp m} k \equiv \prod_{i=0}^{\varphi(m)-1}g^i = g^{\varphi(m)/2}\prod_{i=1}^{\varphi(m)/2-1}g^{i}g^{\varphi(m)-i} \equiv g^{\varphi(m)/2} \pmod{m}.
        $$
        
        Since $g^{\varphi(m)/2} \bmod m$ is the unique element that is not $1 \bmod m$ and is its own multiplicative inverse, it equals $-1 \bmod m$. This shows that the remainder is $-1$ in these cases.
        
        For cases where a primitive root modulo $m$ does not exist, we want to prove the remainder is $1$. To this end, first perform prime factorization $m = p_1^{e_1} p_2^{e_2} \cdots p_s^{e_s}$, and then apply the [Chinese Remainder Theorem](./crt.md) to see that we only need to prove
        
        $$
        \prod_{1\le k<m,\ k\perp m} k\equiv 1\pmod{p_j^{e_j}}
        $$
        
        holds for all factors $p_j^{e_j}$. The Chinese Remainder Theorem states that every possible combination of remainders $(r_1, r_2, \cdots, r_s)$, where $1 \le r_j < p_j^{e_j}$ and $p_j \perp r_j$, corresponds uniquely to a $1 \le k < m$ with $k \perp m$ such that $k \equiv r_j \pmod{p_j^{e_j}}$. Therefore, for each remainder $r_j$, there are exactly $\varphi(m)/\varphi(p_j^{e_j})$ values of $k$ such that $k \equiv r_j \pmod{p_j^{e_j}}$. Using this, we can group the product:
        
        $$
        \prod_{1\le k<m,\ k\perp m} k\equiv\left(\prod_{1\le r_j<p_j^{e_j},\ r_j\perp p_j} r_j\right)^{{\varphi(m)}/{\varphi(p_j^{e_j})}}\pmod{p_j^{e_j}}.
        $$
        
        For the exponent $\varphi(m)/\varphi(p_j^{e_j}) = \varphi(m/p_j^{e_j})$ to be odd, it is necessary that $m/p_j^{e_j} = 1, 2$, because the Euler totient function $\varphi(n)$ is even for $n \ge 3$. If $p_j$ is an odd prime, since no primitive root exists modulo $m$, we must have $m/p_j^{e_j} \neq 1, 2$; if $p_j^{e_j} = 2, 4$, since no primitive root exists modulo $m$, $m/p_j^{e_j}$ must contain an odd prime factor, thus being greater than $2$: in both cases, the exponent $\varphi(m)/\varphi(p_j^{e_j})$ is even. Since the term in the parentheses has been proven to be $-1 \pmod{p_j^{e_j}}$, this power modulo $p_j^{e_j}$ must be $1$. The only remaining case is $p_j = 2$ and $e_j > 2$. For this case, we can directly prove:
        
        $$
        \prod_{1\le r_j<2^{e_j},\ r_j\perp 2}r_j \equiv 1\pmod{2^{e_j}}.
        $$
        
        Following the previous proof logic, all odd $r_j$ with $1 \le r_j < 2^{e_j}$ can be paired and cancelled out, except for those that are solutions to $x^2 \equiv 1 \pmod{2^{e_j}}$. This equation implies $2^{e_j} \mid (x-1)(x+1)$. Letting $x=2y+1$, we must have $2^{e_j-2} \mid y(y+1)$. Since $y$ and $y+1$ have opposite parity, $y = t2^{e_j-2}$ or $y = t2^{e_j-2}-1$. Thus, $x = t2^{e_j-1} \pm 1$ for some integer $t$. Among the remainders modulo $2^{e_j}$, only $\pm 1$ and $2^{e_j-1} \pm 1$ satisfy this. Therefore:
        
        $$
        \prod_{1\le r_j<2^{e_j},\ r_j\perp 2}r_j \equiv (-1)(2^{e_j-1}-1)(2^{e_j-1}+1) \equiv 1\pmod{2^{e_j}}.
        $$
        
        This completes the proof for all cases.

In calculations, the case where the modulus is a prime power is particularly important:

???+ note "Corollary"
    For a prime $p$ and a positive integer $\alpha$, we have
    
    $$
    \prod_{1\le k<p^\alpha,\ k\perp p}k \equiv 
    \begin{cases}
    1, & p=2\text{ and }\alpha\ge3,\\
    -1, &\text{otherwise}
    \end{cases}
    \pmod{p^\alpha}.
    $$

Note that the left side is not $(p^\alpha!)_p$, as the latter also requires accounting for the contribution of multiples of $p$.

## Calculation of Factorial Residues

This section discusses the calculation of the residue $(n!)_p \bmod p^{\alpha}$.

### Case of Prime Modulus

The expression $(n!)_p$ has an obvious recursive structure. To see this, let us first examine a concrete example:

???+ example "Example"
    To calculate $(32!)_5 \bmod 5$, we can perform the following recursive calculation:
    
    $$
    \begin{aligned}
    (32!)_5 &= 1\times 2\times 3 \times 4\times \underbrace{1}_{5}\times 6 \times 7 \times 8\times 9 \times \underbrace{2}_{10} \\
    &\quad\times 11 \times 12 \times 13 \times 14\times \underbrace{3}_{15}\times 16 \times 17\times 18\times 19\times \underbrace{4}_{20} \\
    &\quad\times 21 \times 22 \times 23 \times 24\times \underbrace{1}_{25}\times 26 \times 27\times 28\times 29\times \underbrace{6}_{30} \times 31 \times 32 \\
    &\equiv 1\times 2\times 3 \times 4\times \underbrace{1}_{5}\times 1 \times 2 \times 3\times 4 \times \underbrace{2}_{10} \\
    &\quad\times 1 \times 2 \times 3 \times 4\times \underbrace{3}_{15}\times 1 \times 2\times 3\times 4\times \underbrace{4}_{20} \\
    &\quad\times 1 \times 2 \times 3 \times 4\times \underbrace{1}_{25}\times 1 \times 2\times 3\times 4\times \underbrace{1}_{30}\times 1\times 2\\
    &= (1\times 2\times 3\times 4)^{6}\times(1\times 2)\times(\underbrace{1}_{5}\times \underbrace{2}_{10}\times \underbrace{3}_{15} \times \underbrace{4}_{20}\times \underbrace{1}_{25}\times \underbrace{1}_{30}) \pmod{5}
    \end{aligned}
    $$
    
    It can be seen that by utilizing the periodicity of residues modulo $5$, the product can be divided into several blocks of length $5$, where the only difference in each block is the residue of the last element. Since $32$ divided by $5$ gives a quotient of $6$ and a remainder of $2$, the product can be divided into $6$ complete blocks and a final incomplete block of length $2$. Therefore, we can extract the parts of the first $6$ blocks excluding the last element (this part is exactly what Wilson's Theorem can solve), multiply by the product of the last incomplete block, and finally multiply by the product of the last elements of the first $6$ blocks. Each last element of a block is a multiple of $5$; after removing the powers of $5$, their product is exactly $(6!)_5 \bmod 5$. This transforms the original problem into a smaller one.

Generalizing the recursive structure from this example, we obtain the following recurrence relation:

???+ note "Recurrence Relation"
    For a prime $p$ and a positive integer $n$, we have:
    
    $$
    (n!)_p \equiv (-1)^{\left\lfloor n/p\right\rfloor}\cdot (n\bmod p)!\cdot\left(\left\lfloor n/p\right\rfloor!\right)_p\pmod{p}.
    $$
    
    ??? note "Proof"
        Let $(n)_p$ denote the result of removing all powers of $p$ from the prime factorization of $n$. Then, we have:
        
        $$
        \begin{aligned}
        (n!)_p &= \prod_{k=1}^n(k)_p = \left(\prod_{1\le k\le n,\ k\perp p}(k)_p\right)\left(\prod_{1\le k\le\lfloor n/p\rfloor}(pk)_p\right) \\
        &= \left(\prod_{i=0}^{\lfloor n/p\rfloor-1}\prod_{j=1}^{p-1}(ip+j)\right)\left(\prod_{j=1}^{n\bmod p}(\lfloor n/p\rfloor p+j)\right)\left(\prod_{1\le k\le\lfloor n/p\rfloor}(k)_p\right) \\
        &\equiv\left(\prod_{j=1}^{p-1}j\right)^{\lfloor n/p\rfloor}\left(\prod_{j=1}^{n\bmod p}j\right)(\lfloor n/p\rfloor!)_p \\
        &\equiv (-1)^{\lfloor n/p\rfloor}\cdot(n\bmod p)!\cdot(\lfloor n/p\rfloor!)_p \pmod p.
        \end{aligned}
        $$
        
        This completes the proof. Below is a specific explanation for this form.
        
        To calculate the value of $(n!)_p \bmod p$, following the example above, we have:
        
        $$
        \begin{aligned}
        (n!)_p &= 1 \cdot 2 \cdot 3 \cdot \ldots \cdot (p-2) \cdot (p-1) \cdot \underbrace{1}_{p} \cdot (p+1) \cdot (p+2) \cdot \ldots \cdot (2p-1) \cdot \underbrace{2}_{2p} \\
        &\quad \cdot (2p+1) \cdot \ldots \cdot (p^2-1) \cdot \underbrace{1}_{p^2} \cdot (p^2 +1) \cdot \ldots \cdot n \\
        &\equiv 1 \cdot 2 \cdot 3 \cdot \ldots \cdot (p-2) \cdot (p-1) \cdot \underbrace{1}_{p} \cdot 1 \cdot 2 \cdot \ldots \cdot (p-1) \cdot \underbrace{2}_{2p} \cdot 1 \cdot 2 \\
        &\quad \cdot \ldots \cdot (p-1) \cdot \underbrace{1}_{p^2} \cdot 1 \cdot 2 \cdot \ldots \cdot (n \bmod p) \pmod{p}.
        \end{aligned}
        $$
        
        It can be clearly seen that, except for the last block, the factorial is divided into several complete blocks of the same length.
        
        $$
        \begin{aligned}
        (n!)_p&\equiv \underbrace{1 \cdot 2 \cdot 3 \cdot \ldots \cdot (p-2) \cdot (p-1) \cdot 1}_{1\text{st}} \cdot \underbrace{1 \cdot 2 \cdot 3 \cdot \ldots \cdot (p-2) \cdot (p-1) \cdot 2}_{2\text{nd}} \cdot \ldots \\
        &\quad \cdot \underbrace{1 \cdot 2 \cdot 3 \cdot \ldots \cdot (p-2) \cdot (p-1) \cdot 1}_{p\text{th}} \cdot \ldots \cdot \quad \underbrace{1 \cdot 2 \cdot \ldots \cdot (n \bmod p)}_{\text{tail}} \pmod{p}.
        \end{aligned}
        $$
        
        Except for the last element of the blocks, the main part of the complete blocks $(p-1)! \bmod p$ is easy to calculate by applying Wilson's Theorem:
        
        $$
        (p-1)!\equiv -1\pmod p.
        $$
        
        There are a total of $\left\lfloor \dfrac{n}{p} \right\rfloor$ complete blocks, so $\left\lfloor \dfrac{n}{p} \right\rfloor$ needs to be written as the exponent of $-1$.
        
        The value of the final partial block is $(n \bmod p)! \bmod p$, which can be calculated separately.
        
        What remains is the last element of each block. If we hide the already processed elements, we can see the following pattern:
        
        $$
        (n!)_p = \underbrace{ \ldots \cdot 1 } \cdot \underbrace{ \ldots \cdot 2} \cdot \ldots \cdot \underbrace{ \ldots \cdot (p-1)} \cdot \underbrace{ \ldots \cdot 1 } \cdot \underbrace{ \ldots \cdot 1} \cdot \underbrace{ \ldots \cdot 2} \cdots
        $$
        
        This is also a modified factorial, just much shorter in length. It is:
        
        $$
        \left(\left\lfloor \frac{n}{p} \right\rfloor !\right)_p.
        $$
        
        Multiplying these parts together yields the recurrence relation above.

Using this recurrence for calculation, the recursion depth is $O(\log_p n)$. If the middle term is recomputed each time, the complexity per layer is $O(p)$, and the total time complexity is $O(p \log_p n)$. If $n! \bmod p$ is precomputed for all $n=1, 2, \dots, p-1$, the preprocessing complexity is $O(p)$, the complexity per layer is $O(1)$, and the total time complexity is $O(p + \log_p n)$.

Since this is tail recursion, it can be implemented iteratively. The implementation below precomputes the first $p-1$ factorials; if multiple calls are needed, this can be done outside the function.

??? example "Reference Implementation"
    ```cpp
    // Calculate (n!)_p mod p.
    int factmod(int n, int p) {
      // Pretreatment.
      std::vector<int> f(p);
      f[0] = 1;
      for (int i = 1; i < p; ++i) {
        f[i] = (long long)f[i - 1] * i % p;
      }
      // Recursion.
      int res = 1;
      while (n > 1) {
        if ((n / p) & 1) res = p - res;
        res = (long long)res * f[n % p] % p;
        n /= p;
      }
      return res;
    }
    ```

If space is limited and it is impossible to store all factorials, one can first calculate all $n$ corresponding to the factorials $n! \bmod p$ actually used in the function calls, sort them, calculate these factorial values at once, and aggregate them into the final result, thereby avoiding storing all factorial values.

### Case of Prime Power Modulus

For the case of prime power modulus, the problem can be solved similarly to the prime modulus case by replacing Wilson's Theorem with its generalized form. In the two conclusions of this section, $\pm 1$ specifically refers to the following definition: it takes the value $1$ when $p=2$ and $\alpha \ge 3$, and $-1$ otherwise.

???+ note "Recurrence Relation"
    For a prime $p$ and positive integers $\alpha, n$, we have:
    
    $$
    (n!)_{p} \equiv (\pm 1)^{\lfloor n/p^\alpha\rfloor}\cdot\left(\prod_{1\le j\le (n\bmod p^\alpha),\ j\perp p}j\right)\cdot(\lfloor n/p\rfloor!)_p\pmod{p^\alpha}.
    $$
    
    where the value of $\pm 1$ is as defined in the [Generalization of Wilson's Theorem](#generalization).
    
    ??? note "Proof"
        The proof idea is exactly the same as in the prime modulus case. Let $(k)_p$ denote the result of removing all powers of $p$ from the prime factorization of $k$. Then:
        
        $$
        \begin{aligned}
        (n!)_p
        &= \prod_{1\le k\le n}(k)_p = \left(\prod_{1\le k\le n,\ k\perp p}(k)_p\right)\left(\prod_{1\le k\le\lfloor n/p\rfloor}(pk)_p\right) \\
        &= \left(\prod_{i=0}^{\lfloor n/p^\alpha\rfloor-1}\prod_{1\le j\le p^\alpha,\ j\perp p}(ip^\alpha+j)_p\right)\left(\prod_{1\le j\le (n\bmod p^\alpha),\ j\perp p}(\lfloor n/p^\alpha\rfloor p^\alpha+j)_p\right)\left(\prod_{1\le k\le\lfloor n/p\rfloor}(k)_p\right)\\
        &\equiv \left(\prod_{1\le j\le p^\alpha,\ j\perp p}j\right)^{\lfloor n/p^\alpha\rfloor}\cdot\left(\prod_{1\le j\le (n\bmod p^\alpha),\ j\perp p}j\right)\cdot(\lfloor n/p\rfloor!)_p\\
        &\equiv (\pm 1)^{\lfloor n/p^\alpha\rfloor}\cdot\left(\prod_{1\le j\le (n\bmod p^\alpha),\ j\perp p}j\right)\cdot(\lfloor n/p\rfloor!)_p \pmod{p^\alpha}.
        \end{aligned}
        $$

The difference from the prime modulus case, besides the potential replacement of $-1$ with $\pm 1$, is the need to be aware of different precomputed data. For the prime power modulus case, one needs to precompute the product of all positive integers up to $n$ that are not multiples of $p$ for all $n$ up to $p^\alpha$, i.e.,

$$
\prod_{1\le k\le n,\ k\perp p} k\bmod{p^\alpha}.
$$

In the prime modulus case, when $n < p$, this degenerates to $n! \bmod p$, but this expression no longer applies in the general prime power case.

Below is an example of calculating factorial residues in the prime power modulus case to help understand the method above:

???+ example "Example"
    To calculate $(32!)_3 \bmod 9$, we can perform the following recursive calculation:
    
    $$
    \begin{aligned}
    (32!)_3 
    &= 1\times 2\times \underbrace{1}_{3} \times 4\times 5\times \underbrace{2}_{6}\times 7\times 8\times\underbrace{1}_{9}\\
    &\quad\times 10\times 11\times\underbrace{4}_{12}\times 13\times 14\times\underbrace{5}_{15}\times 16\times 17\times\underbrace{2}_{18}\\
    &\quad\times 19\times 20\times\underbrace{7}_{21}\times 22\times 23\times\underbrace{8}_{24}\times 25\times 26\times\underbrace{1}_{27}\\
    &\quad\times 28\times 29\times\underbrace{10}_{30}\times 31\times 32\\
    &\equiv 1\times 2\times \underbrace{1}_{3} \times 4\times 5\times \underbrace{2}_{6}\times 7\times 8\times\underbrace{1}_{9}\\
    &\quad\times 1\times 2\times\underbrace{4}_{12}\times 4\times 5\times\underbrace{5}_{15}\times 7\times 8\times\underbrace{2}_{18}\\
    &\quad\times 1\times 2\times\underbrace{7}_{21}\times 4\times 5\times\underbrace{8}_{24}\times 7\times 8\times\underbrace{1}_{27}\\
    &\quad\times 1\times 2\times\underbrace{1}_{30}\times 4\times 5\\
    &=(1\times 2\times 4\times 5\times 7\times 8)^{3}\times (1\times 2\times 4\times 5)\\
    &\quad\times\begin{pmatrix}\underbrace{1}_{3}\times\underbrace{2}_{6}\times\underbrace{1}_{9}\times\underbrace{4}_{12}\times\underbrace{5}_{15}\times\underbrace{2}_{18}\\\times\underbrace{7}_{21}\times\underbrace{8}_{24}\times\underbrace{1}_{27}\times\underbrace{1}_{30}\end{pmatrix}\pmod{9}.
    \end{aligned}
    $$
    
    The result of decomposing the expression for $(32!)_3 \bmod 9$ can also be divided into three parts:
    
    -   Complete blocks: The product of all integers between $1$ and $9$ that are not divisible by $3$, totaling $\lfloor 32/9 \rfloor = 3$ blocks.
    -   Trailing incomplete block: The product of all integers not divisible by $3$ from $1$ up to $32 \bmod 9$.
    -   The product of all integers divisible by $3$: Comparing this to the result of the second-to-last equality, this is its first $\lfloor 32/3 \rfloor = 10$ terms, i.e., $(\lfloor 32/3 \rfloor!)_3 \bmod 9$.
    
    The part in the last parenthesis can be solved recursively, thus transforming the original problem into a smaller one.

From this, we obtain the following recurrence result:

???+ note "Recurrence Result"
    For a prime $p$ and positive integers $\alpha, n$, we have:
    
    $$
    (n!)_p \equiv (\pm 1)^{\sum_{j\ge\alpha}\lfloor{n}/{p^j}\rfloor}\prod_{j\ge 0}F(\lfloor n/p^j\rfloor\bmod p^\alpha)\pmod{p^\alpha},
    $$
    
    where $F(m) = \prod_{1\le k\le m,\ k\perp p} k \bmod p^\alpha$ and the value of $\pm 1$ is as described above.

The implementation for the prime power modulus case is similar to the prime modulus case, with only a few differences in details. Similar to the above, precomputation can be performed outside the function.

??? example "Reference Implementation"
    ```cpp
    // Calculate (n!)_p mod pa.
    int factmod(int n, int p, int pa) {
      // Pretreatment.
      std::vector<int> f(pa);
      f[0] = 1;
      for (int i = 1; i < pa; ++i) {
        f[i] = i % p ? (long long)f[i - 1] * i % pa : f[i - 1];
      }
      // Recursion.
      bool neg = p != 2 || pa <= 4;
      int res = 1;
      while (n > 1) {
        if ((n / pa) & neg) res = pa - res;
        res = (long long)res * f[n % pa] % pa;
        n /= p;
      }
      return res;
    }
    ```

The time complexity of preprocessing is $O(p^\alpha)$, and the time complexity per query is $O(\log_p n)$.

## Calculation of Exponents

This section discusses the calculation of the exponent $\nu_p(n!)$ of $p$ in the factorial $n!$, which can be used to calculate the residue of binomial coefficients. Because factorials appear in both the numerator and denominator of binomial coefficients, whether the prime $p$ can cancel out between the numerator and denominator becomes a crucial factor in determining the final residue.

### Legendre's Formula

The exponent of a prime $p$ in the factorial $n!$ can be calculated via Legendre's Formula, which is related to the representation of $n$ in base $p$.

???+ note "Legendre's Formula"
    For a positive integer $n$, the exponent $\nu_p(n!)$ of a prime $p$ contained in the factorial $n!$ is:
    
    $$
    \nu_p(n!) = \sum_{i=1}^{\infty} \left\lfloor \dfrac{n}{p^i} \right\rfloor = \dfrac{n-S_p(n)}{p-1},
    $$
    
    where $S_p(n)$ is the sum of the digits of $n$ in base $p$. Specifically, the exponent of $2$ in a factorial is $\nu_2(n!) = n - S_2(n)$.
    
    ??? note "Proof"
        Because
        
        $$
        n! = 1\times 2\times \cdots \times p\times \cdots \times 2p\times \cdots \times \lfloor n/p\rfloor p\times \cdots \times n.
        $$
        
        where the product of multiples of $p$ is $p \times 2p \times \dots \times \lfloor n/p \rfloor p = p^{\lfloor n/p \rfloor} \lfloor n/p \rfloor!$, and $\lfloor n/p \rfloor!$ may continue to contain multiples of $p$. Therefore, for the exponent, we have the recurrence relation:
        
        $$
        \nu_p(n!) = \lfloor n/p\rfloor + \nu_p(\lfloor n/p\rfloor!).
        $$
        
        Expanding this yields Legendre's Formula.
        
        To prove the second equality, first expand $n$ in base $p$, which is equivalent to writing it as the following sum:
        
        $$
        n = n_\ell p^{\ell} + \cdots + n_1 p + n_0 = \sum_{k=0}^\ell n_kp^k.
        $$
        
        Therefore, we have:
        
        $$
        \begin{aligned}
        \nu_p(n!)
        &= \sum_{i=1}^{\ell}\left\lfloor\dfrac{n}{p^i}\right\rfloor 
        = \sum_{i=1}^\ell\sum_{k=i}^{\ell}n_kp^{k-i}
        = \sum_{k=1}^\ell n_k\sum_{i=1}^kp^{k-i} \\
        &= \sum_{k=1}^\ell n_k\dfrac{p^k-1}{p-1} 
        = \dfrac{\sum_{k=0}^\ell n_kp^k - \sum_{k=0}^\ell n_k}{p-1} 
        = \dfrac{n - S_p(n)}{p-1}.
        \end{aligned}
        $$

The reference implementation for calculating the exponent of a prime in a factorial is as follows:

??? example "Reference Implementation"
    ```cpp
    // Obtain multiplicity of p in n!.
    int multiplicity_factorial(int n, int p) {
      int count = 0;
      do {
        n /= p;
        count += n;
      } while (n);
      return count;
    }
    ```

Its time complexity is $O(\log n)$.

### Kummer's Theorem

The results of binomial coefficients modulo a number often form fractal structures; for example, the Sierpinski triangle can be generated by binomial coefficients modulo $2$.

If we analyze it carefully, whether a prime $p$ divides a binomial coefficient is related to whether borrowing is required when subtracting the lower index from the upper index in base $p$. This leads to **Kummer's Theorem**.

???+ note "Kummer's Theorem"
    The exponent of the highest power of a prime $p$ dividing the binomial coefficient $\dbinom{m}{n}$ is exactly the number of carries when adding $n$ and $m-n$ in base $p$, which is equivalent to the number of borrows when subtracting $n$ from $m$ in base $p$:
    
    $$
    \nu_p\left(\dbinom{m}{n}\right)=\frac{S_p(n)+S_p(m-n)-S_p(m)}{p-1}.
    $$
    
    In particular, the exponent of $2$ in a binomial coefficient is $\nu_2\left(\dbinom{m}{n}\right)=S_2(n)+S_2(m-n)-S_2(m)$.
    
    ??? note "Proof"
        First, we prove the expression above. To do this, we use Legendre's formula:
        
        $$
        \begin{aligned}
        \nu_p\left(\dbinom{m}{n}\right)
        &=\nu_p(m!)-\nu_p(n!)-\nu_p((m-n)!)\\
        &=\sum_{i=1}^\infty\left(\left\lfloor\dfrac{m}{p^i}\right\rfloor-\left\lfloor\dfrac{n}{p^i}\right\rfloor-\left\lfloor\dfrac{m-n}{p^i}\right\rfloor\right)\\
        &=\frac{S_p(n)+S_p(m-n)-S_p(m)}{p-1}.
        \end{aligned}
        $$
        
        This expression can be interpreted as the number of borrows when subtracting $n$ from $m$ in base $p$. If a borrow occurs when calculating the $i$-th digit (where the lowest digit index is $1$), then the value $\left\lfloor\dfrac{m-n}{p^i}\right\rfloor$ is equal to the value of the digits of $m$ before the $i$-th position, $\left\lfloor\dfrac{m}{p^i}\right\rfloor$, minus one (the borrowed value), and then minus the digits of $n$ before the $i$-th position, $\left\lfloor\dfrac{n}{p^i}\right\rfloor$. Therefore, the difference
        
        $$
        \left\lfloor\dfrac{m}{p^i}\right\rfloor-\left\lfloor\dfrac{n}{p^i}\right\rfloor-\left\lfloor\dfrac{m-n}{p^i}\right\rfloor = 1
        $$
        
        is $1$ if and only if a borrow occurred; otherwise, the difference is $0$. Thus, the summation in the expression above can be interpreted as the number of borrows that occurred. This completes the proof of the verbal statement of Kummer's Theorem.

## Example Problem

???+ example "Example Problem [HDU 2973 - YAPTCHA](https://acm.hdu.edu.cn/showproblem.php?pid=2973)"
    Given $n$, calculate
    
    $$
    \sum_{k=1}^n\left\lfloor\frac{(3k+6)!+1}{3k+7}-\left\lfloor\frac{(3k+6)!}{3k+7}\right\rfloor\right\rfloor
    $$
    
    ??? note "Solution"
        If $3k+7$ is a prime number, then by Wilson's Theorem:
        
        $$
        (3k+6)!\equiv-1\pmod{3k+7}
        $$
        
        Let $(3k+6)!+1=m(3k+7)$.
        
        Then
        
        $$
        \left\lfloor\frac{(3k+6)!+1}{3k+7}-\left\lfloor\frac{(3k+6)!}{3k+7}\right\rfloor\right\rfloor=\left\lfloor m-\left\lfloor m-\frac{1}{3k+7}\right\rfloor\right\rfloor=1
        $$
        
        If $3k+7$ is not a prime number, then it is a composite number greater than $4$, so $(3k+7)\mid(3k+6)!$, which means
        
        $$
        (3k+6)!\equiv 0\pmod{3k+7}
        $$
        
        Let $(3k+6)!=m(3k+7)$. Then
        
        $$
        \left\lfloor\frac{(3k+6)!+1}{3k+7}-\left\lfloor\frac{(3k+6)!}{3k+7}\right\rfloor\right\rfloor=\left\lfloor m+\frac{1}{3k+7}-m\right\rfloor=0
        $$
        
        Therefore
        
        $$
        \sum_{k=1}^n\left\lfloor\frac{(3k+6)!+1}{3k+7}-\left\lfloor\frac{(3k+6)!}{3k+7}\right\rfloor\right\rfloor=\sum_{k=1}^n[3k+7\text{ is prime}]
        $$
    
    ??? example "Reference Code"
        ```cpp
        #include <iostream>
        
        constexpr int M = 1e6 + 5, N = 3 * M + 7;
        
        bool not_prime[N];
        int sum[M];
        
        int main() {
          for (int i = 2; i < N; ++i)
            if (!not_prime[i])
              for (int j = 2; j * i < N; ++j) not_prime[j * i] = true;
          for (int i = 1; i < M; ++i) sum[i] = sum[i - 1] + !not_prime[3 * i + 7];
        
          int t;
          std::cin >> t;
          while (t--) {
            int n;
            std::cin >> n;
            std::cout << sum[n] << std::endl;
          }
        }
        ```

## References

-   Feng Keqin. *Elementary Number Theory and Its Applications*.
-   [Wilson's theorem - Wikipedia](https://en.wikipedia.org/wiki/Wilson%27s_theorem)
-   [Legendre's formula - Wikipedia](https://en.wikipedia.org/wiki/Legendre%27s_formula)

**This page is primarily translated from the blog post [Вычисление факториала по модулю](http://e-maxx.ru/algo/modular_factorial) and its English translation [Factorial modulo p](https://cp-algorithms.com/algebra/factorial-modulo.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0. The content has been modified.**
