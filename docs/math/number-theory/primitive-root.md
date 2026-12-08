Prerequisites: [Fermat's Little Theorem](./fermat.md#fermats-little-theorem), [Euler's Theorem](./fermat.md#eulers-theorem), [Lagrange's Theorem](./congruence-equation.md#congruence-equations-modulo-primes)

Order and primitive roots are important tools for understanding the multiplicative structure of the reduced residue system modulo $m$, denoted as $\mathbf Z_m^*$, [see here for more details](./basic.md#congruence-classes-and-residue-systems). Based on these concepts, definitions such as [discrete logarithms](./discrete-logarithm.md) can be formulated. For a more general discussion, please refer to related chapters in abstract algebra, such as [Group Theory](../algebra/group-theory.md#order) and [Ring Theory](../algebra/ring-theory.md#applications-multiplicative-group-of-integers-modulo-n).

## Order

In this section, we always assume that the modulus $m \in \mathbf N_+$ and the base $a \in \mathbf Z$ are coprime, meaning $(a, m) = 1$, also denoted as $a \perp m$.

For $n \in \mathbf Z$, the powers $a^n \bmod m$ exhibit a cyclic structure. The minimum length of this cycle is the order of $a$ modulo $m$. The order is defined as the exponent when the power $a^n \bmod m$ first returns to the starting point $a^0 \bmod m = 1$:

???+ abstract "Order"
    For $a \in \mathbf Z, m \in \mathbf N_+$ with $a \perp m$, the smallest positive integer $n$ satisfying the congruence $a^n \equiv 1 \pmod m$ is called the **order of $a$ modulo $m$**, denoted as $\delta_m(a)$ or $\operatorname{ord}_m(a)$.

???+ tip "Note"
    In [Abstract Algebra](../algebra/group-theory.md#order), the "order" here is precisely the order of element $a$ in the multiplicative group formed by the reduced residue system modulo $m$. Using the notation $\delta$ is only applicable to this specific group. Many of the properties below can be directly generalized to the properties of orders of elements in groups within abstract algebra.
    
    Additionally, there is the concept of a "half-order", denoted in number theory by the symbol $\delta^-$. It is the smallest positive integer satisfying the congruence $a^n \equiv -1 \pmod m$. Half-order is not a concept in group theory. An order always exists, but a half-order does not necessarily exist.

### Cyclic Structure of Powers

Using the order, we can characterize the cyclic structure of powers. For the power $a^n \bmod m$, we can perform division with remainder on the exponent $n$ by the order $\delta_m(a)$:

$$
n = \delta_m(a)q + r, ~ 0\le r < \delta_m(a). 
$$

Then, using the laws of exponents, we obtain:

$$
a^n = a^{\delta_m(a)q + r} = (a^{\delta_m(a)})^q \cdot a^r \equiv a^r \pmod m.
$$

This shows that for a power with any exponent, it can be shifted to the first non-negative cycle. Consequently, we can derive a series of properties regarding the order.

???+ note "Property 1"
    For $a \in \mathbf Z, m \in \mathbf N_+$ and $a \perp m$, the powers $a^0(=1), a, a^2, \cdots, a^{\delta_m(a)-1}$ are pairwise incongruent modulo $m$.
    
    ??? note "Proof"
        Consider proof by contradiction. Suppose there exist two distinct integers $0 \le i < j < \delta_m(a)$ such that $a^i \equiv a^j \pmod m$, which implies $a^{j - i} \equiv 1 \pmod m$. However, $0 < j - i < \delta_m(a)$. This contradicts the minimality of the order, so the original proposition holds.

???+ note "Property 2"
    For $a, n \in \mathbf Z, m \in \mathbf N_+$ and $a \perp m$, the congruence $a^n \equiv 1 \pmod m$ holds if and only if $\delta_m(a) \mid n$.
    
    ??? note "Proof"
        As stated previously, $a^n \equiv a^{n \bmod \delta_m(a)} \pmod m$. By Property 1, the unique $r$ in $0 \le r < \delta_m(a)$ such that $a^r \equiv 1 \pmod m$ is $r = 0$. Therefore, $a^n \equiv 1 \pmod m$ if and only if $n \bmod \delta_m(a) = 0$, which means $\delta_m(a) \mid n$.

In [Euler's Theorem](./fermat.md#eulers-theorem), the congruence $a^{\varphi(m)} \equiv 1 \pmod m$ holds for all $a \perp m$. Combined with Property 2, this implies that for all $a \perp m$, we have $\delta_m(a) \mid \varphi(m)$. In other words, $\varphi(m)$ is a common multiple of the orders of all $a$ coprime to $m$. For a positive integer $m$, the least common multiple of the orders $\delta_m(a)$ for all $a \perp m$ is denoted as $\lambda(m)$, which is the [Carmichael Function](#carmichael-function) of $m$. Its properties will be discussed in detail later.

Similar to other cyclic structures, the order of $a^k$ can be calculated based on the order of $a$.

???+ note "Property 3"
    For $k, a \in \mathbf Z, m \in \mathbf N_+$ and $a \perp m$, we have:
    
    $$
    \delta_m(a^k) = \dfrac{\delta_m(a)}{(\delta_m(a),k)}.
    $$
    
    ??? note "Proof"
        By Property 2, the congruence $(a^k)^n = a^{kn} \equiv 1 \pmod m$ holds if and only if $\delta_m(a) \mid kn$. This condition is equivalent to:
        
        $$
        \dfrac{\delta_m(a)}{\left(\delta_m(a),k\right)} \mid n.
        $$
        
        The smallest positive integer satisfying this condition is:
        
        $$
        \delta_m(a^k)=\dfrac{\delta_m(a)}{\left(\delta_m(a),k\right)}.
        $$

### Order of a Product

Let $a$ and $b$ be integers coprime to $m$. If the orders $\delta_m(a)$ and $\delta_m(b)$ are known, we can similarly obtain some information about the order of their product, $\delta_m(ab)$.

???+ note "Property 4"
    For $a, b \in \mathbf Z, m \in \mathbf N_+$ and $a, b \perp m$, we have:
    
    $$
    \dfrac{[\delta_m(a),\delta_m(b)]}{(\delta_m(a),\delta_m(b))} \mid \delta_m(ab) \mid [\delta_m(a),\delta_m(b)].
    $$
    
    ??? note "Proof"
        Since $[\delta_m(a), \delta_m(b)]$ is a multiple of both $\delta_m(a)$ and $\delta_m(b)$, by Property 2 we have:
        
        $$
        (ab)^{[\delta_m(a),\delta_m(b)]} = a^{[\delta_m(a),\delta_m(b)]} b^{[\delta_m(a),\delta_m(b)]} \equiv 1 \pmod m.
        $$
        
        Applying Property 2 again, we get:
        
        $$
        \delta_m(ab) \mid [\delta_m(a),\delta_m(b)].
        $$
        
        This gives

## Primitive Root

Primitive roots are special elements—their order is equal to the number of elements in the reduced residue system modulo $m$.

???+ abstract "Primitive Root"
    For $m\in\mathbf N_+$, if there exists $g\in\mathbf Z$ such that $g\perp m$ and $\delta_m(g)=|\mathbf Z_m^*|=\varphi(m)$, then $g$ is called a **primitive root modulo $m$**. Here, $\varphi(m)$ is the [Euler's Totient Function](./euler-totient.md).

Not all positive integers $m$ have primitive roots modulo $m$. From [Property 1](#cyclic-structure-of-powers) above, if a primitive root $g$ modulo $m$ exists, then the congruence classes containing $g, g^2, \cdots, g^{\varphi(m)}$ are all distinct and form a reduced residue system modulo $m$. In particular, for a prime $p$, the remainders $g^i\bmod p$ for $i=1, 2, \cdots, p-1$ are pairwise distinct.

???+ tip "Note"
    In [Abstract Algebra](../algebra/ring-theory.md#applications-multiplicative-group-of-integers-modulo-n), primitive roots are generators of cyclic groups. This term is only called a "primitive root" in the context of the multiplicative group formed by the reduced residue system modulo $m$, and is generally called a "generator" in arbitrary cyclic groups. Not every multiplicative group formed by a reduced residue system modulo $m$ is a cyclic group; the existence of a primitive root indicates that it is isomorphic to a cyclic group, while its non-existence indicates that it is not isomorphic.

When the modulus is $1$, the integer multiplication group modulo $1$ is $\{0\}$. This is clearly a cyclic group, so the primitive root is $0$.

### Primitive Root Primality Test

If all prime factors of $\varphi(m)$ are known, it is easy to determine whether a given $g$ is a primitive root modulo $m$.

???+ note "Theorem"
    For an integer $m\ge 3$ and $g\perp m$, $g$ is a primitive root modulo $m$ if and only if for every prime factor $p$ of $\varphi(m)$, we have
    
    $$
    g^{\frac{\varphi(m)}{p}}\not\equiv 1 \pmod m.
    $$
    
    ??? note "Proof"
        The necessity is obvious. To prove sufficiency, we use proof by contradiction. If $g$ is not a primitive root modulo $m$, then we must have $\delta_m(g)< \varphi(m)$. By [Property 2](#cyclic-structure-of-powers) and Euler's Theorem, $\delta_m(g)\mid\varphi(m)$. Consequently, let $p$ be a prime factor of $\dfrac{\varphi(m)}{\delta_m(g)}$, then $\delta_m(g)\mid\varphi(m)/p$. Applying Property 2 again yields
        
        $$
        g^{\frac{\varphi(m)}{p}} \equiv 1 \pmod m.
        $$
        
        However, $p$ is also a prime factor of $\varphi(m)$, which contradicts the given condition. Therefore, the sufficiency of the original proposition holds.

### Number of Primitive Roots

If a primitive root exists, it is not necessarily unique. In general, for all possible orders of elements in the reduced residue system modulo $m$ and the number of elements of a certain order, we have the following conclusion:

???+ note "Theorem"
    If a positive integer $m$ has a primitive root $g$, then elements of order $d$ modulo $m$ exist if and only if $d\mid\varphi(m)$, and there are exactly $\varphi(d)$ such elements. In particular, the number of primitive roots modulo $m$ is $\varphi(\varphi(m))$.
    
    ??? note "Proof"
        According to the definition of a primitive root, all reduced congruence classes modulo $m$ can be written in the form $g^k\bmod m$, where $k$ is one of $1, 2, \cdots, \varphi(m)$. By [Property 3](#cyclic-structure-of-powers), the orders of these elements are equal to
        
        $$
        \delta_m(g^k) = \dfrac{\varphi(m)}{(\varphi(m),k)}.
        $$
        
        Therefore, elements of order $d$ exist if and only if $d\mid\varphi(m)$. Moreover, for $d\mid\varphi(m)$, letting $d'=\varphi(m)/d$, the set of these elements is
        
        $$
        \begin{aligned}
        A &= \{g^k : (\varphi(m),k)=d',~1\le k \le\varphi(m)\} \\
        &= \{g^k : d'\mid k,~ (d, k/d') = 1,~ 1 \le k/d' \le d\}.
        \end{aligned}
        $$
        
        The corresponding $k'=k/d'$ for these elements are precisely those positive integers not exceeding $d$ and coprime to $d$. By the definition of Euler's totient function, this count is $\varphi(d)$.

### Primitive Root Existence Theorem

This section establishes the following theorem on the existence of primitive roots:

???+ note "Theorem"
    A primitive root modulo $m$ exists if and only if $m=1, 2, 4, p^e, 2p^e$, where $p$ is an odd prime and $e\in\mathbf N_+$.

To explain this conclusion, we need to discuss the following four cases separately:

1.  $m=1, 2, 4$, the primitive roots are $g=0, 1, 3$ respectively, which clearly exist.

2.  $m=p^{e}$ is a power of an odd prime, where $p$ is an odd prime and $e\in\mathbf N_+$.

    ???+ note "Lemma 1"
        For an odd prime $p$, a primitive root modulo $p$ exists.

    ??? note "Proof"
        The proof is divided into two steps.
        
        **Step 1**: For $d\mid(p-1)$, the congruence equation $x^d\equiv 1\pmod p$ has exactly $d$ pairwise incongruent solutions.
        
        Let $p-1=kd$, and consider the polynomial
        
        $$
        f(x) = x^{d(k-1)} + x^{d(k-2)} + \cdots + x^d + 1. 
        $$
        
        According to [Euler's Theorem](./fermat.md#eulers-theorem), the congruence equation $(x^d-1)f(x)=x^{p-1}-1\equiv 0\pmod{p}$ has exactly $p-1$ pairwise incongruent solutions. These solutions are the zeros of $x^d-1$ and $f(x)$. By [Lagrange's Theorem](./congruence-equation.md#congruence-equations-modulo-primes), they have at most $d$ and $d(k-1)$ pairwise incongruent zeros respectively. Since $d+d(k-1)=p-1$, the former must have exactly $d$ pairwise incongruent zeros. This shows that the congruence equation $x^d\equiv 1\pmod p$ has exactly $d$ pairwise incongruent solutions.
        
        **Step 2**: For $d\mid(p-1)$, there are exactly $\varphi(d)$ elements of order $d$.
        
        Sort all divisors of $p-1$, and then apply induction. Since the element of order $1$ can only be $1$ (there is only one), the base case holds. For $d\mid(p-1)$, by [Property 2](#cyclic-structure-of-powers) above, the solutions to the congruence equation $x^d\equiv 1\pmod p$ must satisfy $\delta_p(x)\mid d$. Therefore, the number of elements of order $d$ among them is
        
        $$
        N(d) = d - \sum_{e\mid d,~e\neq d} N(e) = d - \sum_{e\mid d,~e\neq d} \varphi(e) = \varphi(d).
        $$
        
        The second equality follows from the induction hypothesis, and the third equality is a property of Euler's totient function. By mathematical induction, we know that for all $d\mid(p-1)$, there are exactly $\varphi(d)$ elements of order $d$.
        
        In particular, for $d=p-1$, there are exactly $\varphi(p-1)$ elements of order $(p-1)$. Therefore, a primitive root modulo $p$ exists.

    ???+ note "Lemma 2"
        For an odd prime $p$ and $e \in \mathbf{N}_+$, a primitive root modulo $p^e$ exists.

    ??? note "Proof"
        The proof is divided into three steps.
        
        **Step 1**: There exists a primitive root $g$ modulo $p$ such that $g^{p-1}\not\equiv 1\pmod{p^2}$.
        
        Choose an arbitrary primitive root $g$ modulo $p$. If it does not satisfy the condition, i.e., $g^{p-1}\equiv 1\pmod{p^2}$, then we can prove that $g+p$ satisfies the condition: $g+p$ is also a primitive root modulo $p$, and
        
        $$
        \begin{aligned}
        (g+p)^{p-1} &\equiv \binom{p-1}{0}g^{p-1} + \binom{p-1}{1}g^{p-2}p \\
        &= g^{p-1} + g^{p-2}p(p-1) \\ 
        &\equiv 1 - pg^{p-2} \not\equiv 1 \pmod{p^2}.
        \end{aligned}
        $$
        
        **Step 2**: For the $g$ chosen above and any $e\ge 1$, we have $g^{\varphi(p^e)}\not\equiv 1\pmod{p^{e+1}}$.
        
        The choice of $g$ ensures that this formula holds for $e=1$. Assume the formula holds for a given $e$, and we now wish to prove it holds for $e+1$. For any $e \ge 1$, by Euler's Theorem, there exists an integer $t$ such that
        
        $$
        g^{\varphi(p^e)} = 1 + t p^e
        $$
        
        holds. By the induction hypothesis, $t\perp p$. Since $\varphi(p^{e+1})=p\varphi(p^e)$, we have
        
        $$
        g^{\varphi(p^{e+1})} = \left(g^{\varphi(p^{e})}\right)^p = (1 + t p^e)^p \equiv 1 + t p^{e+1} \pmod{p^{e+2}}.
        $$
        
        Combined with $t\perp p$, this implies $g^{\varphi(p^{e+1})}\not\equiv 1\pmod{p^{e+2}}$. By mathematical induction, the proposition holds.
        
        **Step 3**: For the $g$ chosen above and any $e\ge 1$, $g$ is a primitive root modulo $p^e$.
        
        The choice of $g$ ensures that the proposition holds for $e=1$. Assume the proposition holds for $e$, and we now wish to prove it holds for $e+1$. Let $\delta_{p^{e+1}}(g)$ be abbreviated as $\delta$. Since $g^\delta\equiv 1\pmod{p^{e+1}}$, it must also be true that $g^\delta\equiv 1\pmod{p^e}$. By the induction hypothesis, $\delta_{p^e}(g) = \varphi(p^e)$. Therefore, by [Property 2](#cyclic-structure-of-powers) of orders, we have $\varphi(p^e)\mid\delta$. Also, by Euler's Theorem, $\delta\mid\varphi(p^{e+1})$. However, $\varphi(p^{e+1})=p\varphi(p^e)$. Thus, there are only two possibilities: $\delta=\varphi(p^e)$ or $\delta=\varphi(p^{e+1})$. However, the conclusion of Step 2 shows that $g^{\varphi(p^e)}\not\equiv 1\pmod{p^{e+1}}$. Therefore, the possibility $\delta=\varphi(p^e)$ is ruled out. The only remaining possibility is $\delta=\varphi(p^{e+1})$. This shows that $g$ is a primitive root modulo $p^{e+1}$. By mathematical induction, the proposition holds for all $e\ge 1$.

3.  $m=2p^{e}$, where $p$ is an odd prime and $e\in\mathbf N_+$.

    ???+ note "Lemma 3"
        For an odd prime $p$ and $e \in \mathbf{N}_+$, a primitive root modulo $2p^e$ exists.

    ??? note "Proof"
        Let $g$ be a primitive root modulo $p^{e}$, then $g+p^e$ is also a primitive root modulo $p^{e}$. Exactly one of the two must be odd; let us assume $g$ is odd. Clearly, $(g,2p^e)=1$. Let $\delta=\delta_{2p^e}(g)$; we need to prove that $\delta=\varphi(2p^e)$. By Euler's Theorem, $\delta\mid\varphi(2p^e)$. Meanwhile, by definition $g^\delta\equiv 1\pmod{2p^e}$, which implies $g^\delta\equiv 1\pmod{p^e}$. Therefore, by [Property 2](#cyclic-structure-of-powers) of orders and the choice of $g$, we have $\delta_{p^e}(g)=\varphi(p^e)\mid \delta$. From the expression of Euler's totient function, $\varphi(2p^e) = \varphi(p^e)$. Hence, $\delta=\delta_{2p^e}(g)=\varphi(p^e)=\varphi(2p^e)$. This shows that $g$ is a primitive root modulo $2p^e$.

4.  $m\ne 1, 2, 4, p^{e}, 2p^{e}$, where $p$ is an odd prime and $e\in\mathbf N_+$.

    ???+ note "Lemma 4"
        Suppose $m\neq 1, 2, 4$ and there does not exist an odd prime $p$ and a positive integer $e$ such that $m=p^e$ or $m=2p^e$. Then a primitive root modulo $m$ does not exist.

    ??? note "Proof"
        For $m=2^e$ with $e\ge 3$, suppose a primitive root $g$ modulo $m$ exists. Since $g\perp m$, $g$ must be an odd number. Suppose $g=2k+1$ with $k\in\mathbf N$, then we have
        
        $$
        \begin{aligned}
        g^{2^{e-2}}
        &=(2k+1)^{2^{e-2}} \\
        &\equiv 1 + \binom{2^{e-2}}{1}(2k) + \binom{{2^{e-2}}}{2}(2k)^2 \\
        &= 1 + 2^{e-1}k + 2^{e-1}(2^{e-2}-1)k^2 \\
        &= 1 + 2^{e-1}(k + (2^{e-2}-1)k^2) \\
        &\equiv 1 \pmod{2^{e}}.
        \end{aligned}
        $$
        
        In the second-to-last line, since $k$ and $(2^{e-2}-1)k^2$ have the same parity, their sum is even. By the definition of order, $\delta_{2^{e}}(g)\le 2^{e-2}< \varphi(2^{e}) = 2^{e-1}$. This contradicts the assumption that $g$ is a primitive root. By proof by contradiction, such a primitive root does not exist.
        
        Suppose $m$ satisfies the given conditions and is not a power of $2$, then there must exist $2 < m_1 < m_2$ with $m_1\perp m_2$ such that $m=m_1m_2$. Suppose a primitive root $g$ modulo $m$ exists. Since $g\perp m$, we have $g\perp m_i$ for $i=1, 2$. By Euler's Theorem,
        
        $$
        g^{\varphi(m_i)} \equiv 1 \pmod{m_i}.
        $$
        
        Since $m_i > 2$, $\varphi(m_i)$ is even. Thus, for $i=1, 2$, we have
        
        $$
        g^{\frac{1}{2}\varphi(m_1)\varphi(m_2)} \equiv 1 \pmod{m_i}.
        $$
        
        By the [Chinese Remainder Theorem](./crt.md),
        
        $$
        g^{\frac{1}{2}\varphi(m_1)\varphi(m_2)} \equiv 1 \pmod{m}.
        $$
        
        Also, since $\varphi(m)=\varphi(m_1)\varphi(m_2)$, by the definition of order,
        
        $$
        \delta_m(g) \le \frac{1}{2}\varphi(m_1)\varphi(m_2) = \dfrac{1}{2}\varphi(m) < \varphi(m).
        $$
        
        This contradicts the assumption that $g$ is a primitive root modulo $m$. Therefore, by proof by contradiction, a primitive root modulo $m$ does not exist.

Combining these four cases, we have established the necessary and sufficient conditions for the existence of primitive roots for any number.

### Algorithm for Finding Primitive Roots

For any modulus $m$ that has a primitive root, finding a primitive root $g$ simply requires enumerating possible positive integers and checking whether each of them is a primitive root. There are typically two enumeration strategies: checking them sequentially from smallest to largest, or generating random positive integers. The practical efficiency of these two approaches is comparable.

When enumerating sequentially from smallest to largest, the result is the smallest primitive root $g_m$ modulo $m$. Therefore, the complexity of the enumeration part depends on the magnitude of $g_m$. Regarding this, we have the following estimates:

-   Upper bound estimates: Wang Yuan[^yuan1959note] and Burgess[^burgess1962character] proved that the smallest primitive root of a prime $p$ satisfies $g_p=O\left(p^{0.25+\epsilon}\right)$, where $\epsilon>0$. Cohen, Odoni, and Stothers[^cohen1974least], as well as Elliott and Murata[^elliott1998least], proved respectively that this estimate also holds for moduli $p^2$ and $2p^2$, where $p$ is an odd prime. Since for $e>2$, a primitive root modulo $p^2$ (or $2p^2$) is also a primitive root modulo $p^e$ (or $2p^e$), the upper bound $O\left(p^{0.25+\epsilon}\right)$ for the smallest primitive root holds in all cases.
-   Lower bound estimates: Fridlender[^fridlender1949least] and Salié[^salie1949kleinsten] proved that there exists $C>0$ such that for infinitely many primes $p$, the smallest primitive root satisfies $g_p > C\log p$.
-   Average case estimates: Burgess and Elliott[^burgess1968average] proved that on average, the smallest primitive root of a prime $p$ satisfies $g_p=O((\log p)^2(\log\log p)^4)$. Elliott and Murata[^elliott1997average] further conjectured that the average value of the smallest primitive root of a prime $p$ is a constant, and numerical verification[^more-evidence] shows it to be approximately $4.926$. Subsequently, Elliott and Murata[^elliott1998least] generalized this conjecture to the case of moduli $2p^2$.

Based on these analyses, when using brute force to find the smallest primitive root, the complexity of the enumeration part $O(g_m(\log m)^2)$ is acceptable.

In addition to sequential enumeration, primitive roots can also be found by randomly generating positive integers and verifying them. The density of primitive roots is quite high: [^density-prim-root]

$$
\dfrac{\varphi(\varphi(m))}{m} = \Omega\left(\dfrac{1}{\log\log m}\right).
$$

Therefore, when finding primitive roots using random methods, the expected complexity of the enumeration part is $O((\log m)^2\log\log m)$.

Note that determining whether a number is a primitive root requires knowing the prime factorization of $\varphi(m)$. Among competitive programming [common prime factorization algorithms](./pollard-rho.md), the Pollard Rho algorithm with the optimal time complexity also requires $O(m^{1/4+\epsilon})$ time. Therefore, as long as the prime factorization of $\varphi(m)$ is unknown, regardless of the enumeration method used, the complexity bottleneck in finding primitive roots lies in the prime factorization step rather than the enumeration and verification part.

## Carmichael Function

In contrast to the local concept of the order of an element modulo $m$, the Carmichael function is a global concept. It is the least common period of the powers of all integers coprime to $m$.

???+ abstract "Carmichael Function"
    For $m\in\mathbf N_+$$, let $\lambda(m)$ be the smallest positive integer $n$ such that the congruence $a^n\equiv 1\pmod m$ holds for all $a\perp m$. The function $\lambda:\mathbf N_+\to\mathbf N_+$ is called the **Carmichael Function**.

According to [Property 2](#cyclic-structure-of-powers), the fact that $a^n\equiv 1\pmod m$ holds for all $a\perp m$ implies that $\delta_m(a)\mid n$ for all $a\perp m$. In other words, any positive integer $n$ satisfying this condition must be a common multiple of all $\delta_m(a)$. Therefore, the smallest such $n$ is their least common multiple:

$$
\lambda(m) = \operatorname{lcm}\{\delta_m(a) : a\perp m\}.
$$

This is also commonly used as an equivalent definition of the Carmichael function.

By repeatedly applying [Property 5](#order-of-a-product), there must exist some element $a\perp m$ such that $\delta_m(a)=\lambda(m)$. Therefore, the above expression can also be written as

$$
\lambda(m) = \max\{\delta_m(a) : a\perp m\}.
$$

The element $a\perp m$ that achieves this extreme value is also called a **$\lambda$-primitive root** modulo $m$. It exists for all moduli $m$.

### Recurrence Relation

The Carmichael function is a [number theoretic function](./basic.md#number-theoretic-functions). This section discusses a recurrence relation for it, and from this gives another proof of the existence theorem of primitive roots.

Although it is not a multiplicative function, when computing the Carmichael function, coprime factors can still be processed separately.

???+ note "Lemma"
    For coprime positive integers $m_1,m_2$, we have $\lambda(m_1m_2)=[\lambda(m_1),\lambda(m_2)]$.
    
    ??? note "Proof"
        Let $a_1$ and $a_2$ be the $\lambda$-primitive roots modulo $m_1$ and modulo $m_2$ respectively. Let $m=m_1m_2$. By the [Chinese Remainder Theorem](./crt.md), there exists $a\perp m$ such that $a\equiv a_i\pmod{m_i}$ holds for $i=1,2$. Since $a^{\lambda(m)}\equiv 1\pmod m$, we have $a_i^{\lambda(m)} \equiv 1\pmod{m_i}$ for $i=1,2$. Then, by [Property 2](#cyclic-structure-of-powers) and the choice of $a_i$, we get $\lambda(m_i)=\delta_{m_i}(a_i)\mid \lambda(m)$. This shows that $[\lambda(m_1),\lambda(m_2)]\mid\lambda(m)$.
        
        Conversely, for any $a\perp m$ and $i=1,2$, we have $a^{[\lambda(m_1),\lambda(m_2)]} \equiv 1 \pmod{m_i}$. Applying the Chinese Remainder Theorem, we obtain $a^{[\lambda(m_1),\lambda(m_2)]} \equiv 1 \pmod{m}$ for all $a\perp m$. According to the definition of the Carmichael function, $\lambda(m)\mid [\lambda(m_1),\lambda(m_2)]$.
        
        Thus, the equality in the proposition holds.

Therefore, we now only need to compute the values of the Carmichael function at prime powers. First, we handle the case of powers of $2$.

???+ note "Lemma"
    For $m=2^e$ and $e\in\mathbf N_+$, we have $\lambda(2)=1$, $\lambda(4)=2$, and for $e\ge 3$, $\lambda(m)=2^{e-2}$.
    
    ??? note "Proof"
        The cases $m=2,4$ can be discussed separately. For $m=2^e$ with $e\ge 3$, first repeating the first part of the proof of [Lemma 4](#primitive-root-existence-theorem) from earlier, we get $\lambda(m)\le 2^{e-2}$. Next, we only need to prove the existence of an element of order $2^{e-2}$. To this end, we have
        
        $$
        5^{2^{e-3}} = (1 + 2^2)^{2^{e-3}} \equiv 1 + 2^2\times 2^{e-3} = 1 + 2^{e-1} \not\equiv 1 \pmod{2^e}.
        $$
        
        This shows that $\delta_m(5)\nmid 2^{e-3}$. Since $\delta_m(5) \mid 2^{e-2}$ as well, $5$ must be an element of order $2^{e-2}$. This proves that $\lambda(m)=2^{e-2}$.

In the course of proving this lemma, we actually obtain a characterization of the structure of the reduced residue system modulo $2^e$:

???+ note "Corollary"
    Let the modulus be $2^e$ where $e \ge 2$. Then every odd integer is congruent to a unique integer of the form $\pm 5^k$, where $k\in\mathbf N$ and $k < 2^{e-2}$. That is, $\pm 1,\pm 5,\cdots,\pm 5^{2^{e-2}-1}$ are mutually incongruent modulo $2^e$ and form a reduced residue system.
    
    ??? note "Proof"
        It is easy to verify that the case $e=2$ holds. For $e \ge 3$, since the preceding proof already establishes that the order of $5$ modulo $2^e$ is $2^{e-2}$, the integers $1,5,\cdots,5^{2^{e-2}-1}$ are mutually incongruent. Since these integers are all congruent to $1$ modulo $4$, and their opposites are all congruent to $3$ modulo $4$, $\pm 1,\pm 5,\cdots,\pm 5^{2^{e-2}-1}$ are mutually incongruent modulo $2^e$. Because there are $2^{e-1}$ of them, which is exactly the size of the reduced residue system modulo $2^e$, they form the reduced residue system itself.

Next, we handle the case of odd prime powers.

???+ note "Lemma"
    For $m=p^e$, where $p$ is an odd prime and $e\in\mathbf N_+$, we have $\lambda(m)=p^{e-1}(p-1)$.
    
    ??? note "Proof"
        First, we prove the proposition for $e=1$, i.e., $m=p$ is an odd prime. By definition of the Carmichael function, all integers $a$ coprime to $p$ are solutions to the congruence $x^{\lambda(p)}\equiv 1\pmod{p}$. modulo $p$, this congruence has a total of $p-1$ distinct solutions. According to [Lagrange's Theorem](./congruence-equation.md#congruence-equations-modulo-primes), $p-1\le\lambda(p)$. At the same time, Euler's theorem requires that $\lambda(p)\mid\varphi(p)=p-1$. Therefore, $\lambda(p)=p-1$.
        
        For $m=p^e$ with $e> 1$, we can start by proving that $1+p$ is an element of order $p^{e-1}$. To do this, we have
        
        $$
        (1+p)^{p^{e-1}} \equiv 1,\quad (1+p)^{p^{e-2}} \equiv 1 + p^{e-1} \not\equiv 1 \pmod{p^e}.
        $$
        
        Therefore, $\delta_m(1+p)=p^{e-1}$. Additionally, let $g$ be a primitive root modulo $p$. Since $g^{\delta_m(g)}\equiv 1 \pmod{p}$, by [Property 2](#cyclic-structure-of-powers) of orders, we have $p-1\mid\delta_m(g)$. By the definition of the Carmichael function and Euler's theorem,
        
        $$
        p^{e-1}(p-1) \mid [\delta_m(1+p),\delta_m(g)] \mid \lambda(m) \mid \varphi(m) = p^{e-1}(p-1).
        $$
        
        Thus, $\lambda(m)=p^{e-1}(p-1)$.

Simply summarizing the results of this section gives the recurrence relation for the Carmichael function:

???+ note "Theorem"
    For any positive integer $m$, we have
    
    $$
    \lambda(m) = \begin{cases}
    \varphi(m), & \text{if }m=1,2,4,p^e\text{ for odd prime }p\text{ and }e \ge 1,\\
    \frac{1}{2}\varphi(m), &\text{if }m=2^e,~e\ge 3,\\
    \operatorname{lcm}\{\lambda(p_1^{e_1}),\lambda(p_2^{e_2}),\cdots,\lambda(p_s^{e_s})\}, &\text{if }m = p_1^{e_1}p_2^{e_2}\cdots p_s^{e_s}\text{ for distinct }p_1,p_2,\cdots,p_s.
    \end{cases}
    $$

Using this recurrence relation, we can strengthen the previous results:

???+ note "Corollary"
    For positive integers $m_1,m_2$, we have $\lambda([m_1,m_2])=[\lambda(m_1),\lambda(m_2)]$.

Comparing the definitions of primitive roots and the Carmichael function, a primitive root modulo $m$ exists if and only if $\lambda(m)=\varphi(m)$. From the recurrence relation of the Carmichael function, the following result can be easily deduced by induction:

???+ note "Corollary"
    A primitive root modulo $m$ exists if and only if $m=1,2,4,p^e,2p^e$, where $p$ is an odd prime and $e\in\mathbf N_+$.

Since the proof of the recurrence relation in this section does not use the existence theorem of primitive roots, this constitutes yet another proof of that theorem.

### Carmichael Numbers

Using the Carmichael function, we can discuss the properties and distribution of Carmichael numbers (OEIS: [A002997](https://oeis.org/A002997)). These are composite numbers that the [Fermat Primality Test](./prime.md#fermat-primality-test) is guaranteed to fail to filter out correctly.

???+ abstract "Carmichael Numbers"
    For a composite number $n$, if the congruence $a^{n-1} \equiv 1 \pmod n$ holds for all integers $a \perp n$, then $n$ is called a **Carmichael number**.

The smallest Carmichael number is $561 = 3 \times 11 \times 17$.

From the definition of the Carmichael function, a composite number $n$ is a Carmichael number if and only if $\lambda(n) \mid n-1$, where $\lambda(n)$ is the Carmichael function. Furthermore, we obtain the following method for determining whether a composite number $n$ is a Carmichael number:

???+ note "Korselt's Criterion[^korselt1899probleme]"
    A composite number $n$ is a Carmichael number if and only if $n$ is square-free and $(p-1) \mid (n-1)$ for every prime factor $p$ of $n$.
    
    ??? note "Proof"
        We first prove the necessity of the condition. Assume $\lambda(n) \mid (n-1)$. Inspecting the recurrence relation of the Carmichael function, if $n$ has a squared prime factor $p^2$, then $p \mid \lambda(n)$ must hold. However, $p \nmid (n-1)$, which is a contradiction. Similarly, for any prime factor $p$ of $n$, the recurrence relation of the Carmichael function implies that $(p-1) \mid \lambda(n)$, and thus $(p-1) \mid (n-1)$ must also hold.
        
        Next, we prove the sufficiency. Since $n$ is a square-free composite number, it must have at least two distinct prime factors, among which there must be an odd prime factor $p$. Since $(p-1) \mid (n-1)$, $n-1$ is even, which implies that $n$ must be odd. For a square-free odd composite number $n$, the recurrence relation of the Carmichael function gives $\lambda(n) = \operatorname{lcm}\{p-1 : p \mid n\}$. Therefore, as long as $(p-1) \mid (n-1)$ holds for all prime factors $p$, we necessarily have $\lambda(n) \mid (n-1)$.

Based on this criterion, we can establish some simple properties of Carmichael numbers:

???+ note "Corollary"
    Carmichael numbers are odd, square-free, and have at least $3$ distinct prime factors.
    
    ??? note "Proof"
        The first two properties follow directly from Korselt's criterion and its proof. To prove the third property, we only need to show further that the product $n = p_1p_2$ of two distinct primes $p_1, p_2$ cannot be a Carmichael number. Suppose $n = p_1p_2$ is a Carmichael number. By Korselt's criterion, $(p_i-1) \mid (n-1)$. However, we have
        
        $$
        n-1=p_1p_2-1\equiv p_2-1 \pmod{p_1-1}.
        $$
        
        Therefore, $(p_1-1) \mid (p_2-1)$. Similarly, $(p_2-1) \mid (p_1-1)$. This implies $p_1 = p_2$, which contradicts our assumption. Hence, a Carmichael number $n$ must have at least $3$ distinct prime factors.

Using analytic number theory, we can also derive certain properties regarding the distribution of Carmichael numbers. Let $C(n)$ denote the number of Carmichael numbers less than or equal to $n$. Alford, Granville, and Pomerance[^alford1994infinitely] proved that for sufficiently large $n$, $C(n) > n^{2/7}$. Consequently, there are infinitely many Carmichael numbers. Prior to this, Erdős[^erdos1956pseudoprimes] had already proven that $C(n) < n\exp\left(-c\dfrac{\ln n\ln\ln\ln n}{\ln\ln n}\right)$, where $c$ is a constant. Therefore, the distribution of Carmichael numbers is very sparse (relative to primes). In fact, we know that[^pinchcarmichael] $C(10^9) = 646$ and $C(10^{18}) = 1~401~644$.

## References and Notes

-   [Primitive root modulo n - Wikipedia](https://en.wikipedia.org/wiki/Primitive_root_modulo_n)
-   [The order of a unit - Course Notes](https://crypto.stanford.edu/pbc/notes/numbertheory/order.html)
-   [The primitive root theorem - Amin Witno's notes](http://witno.com/philadelphia/notes/won5.pdf)
-   [Carmichael function - Wikipedia](https://en.wikipedia.org/wiki/Carmichael_function)
-   [Carmichael's Lambda Function - Brilliant Math & Science Wiki](https://brilliant.org/wiki/carmichaels-lambda-function/)
-   [Carmichael number - Wikipedia](https://en.wikipedia.org/wiki/Carmichael_number)
-   [Carmichael Number - Wolfram MathWorld](https://mathworld.wolfram.com/CarmichaelNumber.html)

[^yuan1959note]: Wang Y. "On the least primitive root of a prime." (in Chinese). Acta Math Sinica, 1959, 4: 432–441; English transl. in *Sci. Sinica*, 1961, 10: 1–14.

[^burgess1962character]: BURGESS, David A. "On character sums and primitive roots." Proceedings of the London Mathematical Society, 1962, 3.1: 179-192.

[^cohen1974least]: Cohen, S. D., R. W. K. Odoni, and W. W. Stothers. "On the least primitive root modulo $p^2$." Bulletin of the London Mathematical Society 6, no. 1 (1974): 42-46.

[^elliott1998least]: Elliott, P. D. T. A., and L. Murata. "The least primitive root mod $2p^2$." Mathematika 45, no. 2 (1998): 371-379.

[^fridlender1949least]: FRIDLENDER, V. R. "On the least n-th power non-residue." Dokl. Akad. Nauk SSSR. 1949. p. 351-352.

[^salie1949kleinsten]: SALIÉ, Hans. "Über den kleinsten positiven quadratischen Nichtrest nach einer Primzahl." Mathematische Nachrichten, 1949, 3.1: 7-8.

[^burgess1968average]: Burgess, D. A., and P. D. T. A. Elliott. "The average of the least primitive root." Mathematika 15, no. 1 (1968): 39-50.

[^elliott1997average]: Elliott, Peter DTA, and Leo Murata. "On the average of the least primitive root modulo p." Journal of The London Mathematical Society 56, no. 3 (1997): 435-454.

[^more-evidence]: For more results, refer to [Least prime primitive root of prime numbers](https://sweet.ua.pt/tos/p_roots.html).

[^density-prim-root]: If a primitive root modulo $m$ exists, then $\varphi(m) \ge \dfrac{1}{3}m$, with equality holding only at $m = 2 \times 3^e~(e \in \mathbf N_+)$. Furthermore, for $m > 2$, the Euler's totient function $\varphi(m)$ satisfies the estimate: $\varphi(m) > \dfrac{m}{e^{\gamma}\log\log m+\frac{3}{\log\log m}}$. Combining these two yields the expression in the text. Regarding this estimate for Euler's totient function, refer to the paper Rosser, J. Barkley, and Lowell Schoenfeld. "Approximate formulas for some functions of prime numbers." Illinois Journal of Mathematics 6, no. 1 (1962): 64-94.

[^korselt1899probleme]: Korselt, A. R. (1899). "Problème chinois." L'Intermédiaire des Mathématiciens. 6: 142–143.

[^alford1994infinitely]: W. R. Alford; Andrew Granville; Carl Pomerance (1994). "There are Infinitely Many Carmichael Numbers." Annals of Mathematics. 140 (3): 703–722.

[^erdos1956pseudoprimes]: Erdős, P. (1956). "On pseudoprimes and Carmichael numbers." Publ. Math. Debrecen. 4 (3–4): 201–206.

[^pinchcarmichael]: PINCH, Richard GE. The Carmichael numbers up to ${10}^{20}$.
