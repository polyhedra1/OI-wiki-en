This article provides an introduction to the basic concepts of number theory.

## Divisibility

???+ note "Definition"
    Let $a, b \in \mathbf{Z}$ and $a \ne 0$. If $\exists q \in \mathbf{Z}$ such that $b = aq$, then we say $b$ is **divisible** by $a$, denoted as $a \mid b$; if $b$ is not divisible by $a$, it is denoted as $a \nmid b$.

Properties of divisibility:

-   $a \mid b \iff -a \mid b \iff a \mid -b \iff |a| \mid |b|$
-   $a \mid b \land b \mid c \implies a \mid c$
-   $a \mid b \land a \mid c \iff \forall x, y \in \mathbf{Z}, a \mid (xb + yc)$
-   $a \mid b \land b \mid a \implies b = \pm a$
-   Let $m \ne 0$, then $a \mid b \iff ma \mid mb$.
-   Let $b \ne 0$, then $a \mid b \implies |a| \le |b|$.
-   Let $a \ne 0, b = qa + c$, then $a \mid b \iff a \mid c$.

### Divisors

???+ note "Definition"
    If $a \mid b$, then $b$ is called a **multiple** of $a$, and $a$ is called a **divisor** (or factor) of $b$.

$0$ is a multiple of every non-zero integer. For an integer $b \ne 0$, $b$ has only a finite number of divisors.

Trivial divisors: For an integer $b \ne 0$, $\pm 1$ and $\pm b$ are the trivial divisors of $b$. When $b = \pm 1$, $b$ has only two trivial divisors.

For an integer $b \ne 0$, other divisors of $b$ are called proper divisors (non-trivial divisors).

Properties of divisors:

-   Let $b \ne 0$ be an integer. As $d$ iterates through all divisors of $b$, $\dfrac{b}{d}$ also iterates through all divisors of $b$.
-   Let $b > 0$ be an integer. As $d$ iterates through all positive divisors of $b$, $\dfrac{b}{d}$ also iterates through all positive divisors of $b$.

In specific problems, **unless otherwise specified, "divisor" always refers to a positive divisor.**

## Division with Remainder

???+ note "Remainder"
    Let $a$ and $b$ be two given integers, $a \ne 0$. Let $d$ be a given integer. Then, there exists a unique pair of integers $q$ and $r$ such that $b = qa + r$ and $d \le r < |a| + d$.

Regardless of the value of $d$, $r$ is called the remainder. $a \mid b$ is equivalent to $a \mid r$.

In general, $d$ is taken as $0$. In this case, the equation $b = qa + r, 0 \le r < |a|$ is called division with remainder (Euclidean division). The remainder $r$ here is called the least non-negative remainder.

There are two other common ways to define the remainder:

-   Least absolute remainder: $d$ is taken as the negative of half the absolute value of $a$. That is, $b = qa + r, -\dfrac{|a|}{2} \le r < |a| - \dfrac{|a|}{2}$.
-   Least positive remainder: $d$ is taken as $1$. That is, $b = qa + r, 1 \le r < |a| + 1$.

The only remainder in standard division with remainder is the least non-negative remainder. **Unless otherwise specified, "remainder" always refers to the least non-negative remainder.**

Properties of remainders:

-   Any integer divided by a positive integer $a$ has a remainder that is one of the $a$ values from $0$ to $(a-1)$.
-   Any $a$ consecutive integers divided by a positive integer $a$ will yield exactly these $a$ remainders. In particular, exactly one of them is divisible by $a$.

## Greatest Common Divisor and Least Common Multiple

For the definitions of common divisor, common multiple, greatest common divisor (GCD), and least common multiple (LCM), see [Greatest Common Divisor](./gcd.md).

???+ warning "Warning"
    Some authors consider the GCD of $0$ and $0$ to be undefined, while others generally treat it as $0$. The C++ STL implementation adopts the latter, considering the GCD of $0$ and $0$ to be $0$[^gcdcpp].

The GCD has the following properties:

-   $(a_1, \dots, a_n) = (|a_1|, \dots, |a_n|)$;
-   $(a, b) = (b, a)$;
-   If $a \ne 0$, then $(a, 0) = (a, a) = |a|$;
-   $(bq + r, b) = (r, b)$;
-   $(a_1, \dots, a_n) = ((a_1, a_2), a_3, \dots, a_n)$. Consequently, $\forall 1 < k < n-1, (a_1, \dots, a_n) = ((a_1, \dots, a_k), (a_{k+1}, \dots, a_n))$;
-   For integers $a_1, \dots, a_n$ (not all zero) and a non-zero integer $m$, $(ma_1, \dots, ma_n) = |m|(a_1, \dots, a_n)$;
-   For integers $a_1, \dots, a_n$ (not all zero), if $(a_1, \dots, a_n) = d$, then $(a_1/d, \dots, a_n/d) = 1$;
-   $(a^n, b^n) = (a, b)^n$.

The GCD also has the following properties related to coprimality:

-   If $b \mid ac$ and $(a, b) = 1$, then $b \mid c$;
-   If $b \mid c$, $a \mid c$, and $(a, b) = 1$, then $ab \mid c$;
-   If $(a, b) = 1$, then $(a, bc) = (a, c)$;
-   If $(a_i, b_j) = 1, \forall 1 \le i \le n, 1 \le j \le m$, then $\left(\prod_i a_i, \prod_j b_j\right) = 1$. In particular, if $(a, b) = 1$, then $(a^n, b^m) = 1$;
-   For integers $a_1, \dots, a_n$, if $\exists v \in \mathbf{Z}$ such that $\prod_i a_i = v^m$ and $(a_i, a_j) = 1, \forall i \ne j$, then $\forall 1 \le i \le n, \sqrt[m]{a_i} \in \mathbf{Z}$.

The LCM has the following properties:

-   $[a_1, \dots, a_n] = [|a_1|, \dots, |a_n|]$;
-   $[a, b] = [b, a]$;
-   If $a \ne 0$, then $[a, 1] = [a, a] = |a|$;
-   If $a \mid b$, then $[a, b] = |b|$;
-   $[a_1, \dots, a_n] = [[a_1, a_2], a_3, \dots, a_n]$. Consequently, $\forall 1 < k < n-1, [a_1, \dots, a_n] = [[a_1, \dots, a_k], [a_{k+1}, \dots, a_n]]$;
-   If $a_i \mid m, \forall 1 \le i \le n$, then $[a_1, \dots, a_n] \mid m$;
-   $[ma_1, \dots, ma_n] = |m|[a_1, \dots, a_n]$;
-   $[a, b, c][ab, bc, ca] = [a, b][b, c][c, a]$;
-   $[a^n, b^n] = [a, b]^n$.

GCD and LCM can be combined into many interesting identities, such as:

-   $(a, b)[a, b] = |ab|$;
-   $(ab, bc, ca)[a, b, c] = |abc|$;
-   $\dfrac{(a, b, c)^2}{(a, b)(b, c)(a, c)} = \dfrac{[a, b, c]^2}{[a, b][b, c][a, c]}$.

These properties can be proven using the definition or the [Fundamental Theorem of Arithmetic](#fundamental-theorem-of-arithmetic), with the latter often being more intuitive.

### Coprimality

???+ note "Definition"
    If $(a_1, a_2) = 1$, then $a_1$ and $a_2$ are said to be **coprime** (or relatively prime).
    
    If $(a_1, \dots, a_k) = 1$, then $a_1, \dots, a_k$ are said to be **coprime**.

Multiple integers being coprime does not necessarily mean they are pairwise coprime. For example, $6, 10,$ and $15$ are coprime, but no two of them are coprime.

Properties of coprimality and GCD theory: Bézout's identity. See [Bézout's Identity](./bezouts.md).

### Euclidean Algorithm

The Euclidean algorithm is an algorithm for finding the GCD, also known as the Euclid algorithm. See [Greatest Common Divisor](./gcd.md).

## Prime and Composite Numbers

For algorithms related to prime numbers, see [Prime Numbers](./prime.md).

???+ note "Definition"
    Let $p \ne 0, \pm 1$ be an integer. If $p$ has no divisors other than its trivial divisors, then $p$ is called a **prime number** (or irreducible number).
    
    If an integer $a \ne 0, \pm 1$ is not a prime number, then $a$ is called a **composite number**.

$p$ and $-p$ are always both prime or both composite. **Unless otherwise specified, "prime number" always refers to a positive prime.**

If a factor of an integer is a prime number, that prime is called a prime factor of the integer.

Simple properties of prime and composite numbers:

-   An integer $a > 1$ is composite if and only if $a$ can be expressed as the product of two integers $d$ and $e$ ($1 < d, e < a$).
-   If a prime $p$ has a divisor $d > 1$, then $d = p$.
-   Any integer $a > 1$ can be expressed as a product of prime numbers.
-   For any composite number $a$, there must exist a prime $p \le \sqrt{a}$ such that $p \mid a$.
-   There are infinitely many prime numbers.
-   All prime numbers greater than $3$ can be expressed in the form $6n \pm 1$[^ref1].

[^gcdcpp]: The C++ standard library function `std::gcd(0, 0)` returns `0`.
[^ref1]: This is a property of primes, not a definition; primes of the form $6n \pm 1$ are not the only primes (e.g., $2$ and $3$).

## Fundamental Theorem of Arithmetic

???+ note "Fundamental Lemma of Arithmetic"
    Let $p$ be a prime number. If $p\mid a_1a_2$, then at least one of $p\mid a_1$ or $p\mid a_2$ must hold.

By slightly modifying the converse of the Fundamental Lemma of Arithmetic, we can obtain another definition of prime numbers.

???+ note "Alternative Definition of Prime Numbers"
    For an integer $p \neq 0, \pm 1$, if for any integers $a_1, a_2$ satisfying $p\mid a_1a_2$, we have $p\mid a_1$ or $p\mid a_2$, then $p$ is called a prime number.

??? tip "Tip"
    The motivation for this definition can be found in [Prime Ideals](../algebra/ring-theory.md#prime-ideals).

???+ note "Fundamental Theorem of Arithmetic (Unique Factorization Theorem)"
    Let $a$ be a positive integer. Then it must have the representation:
    
    $$
    a=p_1p_2\cdots p_s
    $$
    
    where $p_j (1 \le j \le s)$ are prime numbers. Furthermore, this representation is unique up to the order of factors.

???+ note "Standard Prime Factorization"
    By combining identical prime factors in the representation above, we obtain:
    
    $$
    a={p_1}^{\alpha_1}{p_2}^{\alpha_2}\cdots{p_s}^{\alpha_s},p_1<p_2<\cdots<p_s
    $$
    
    This is called the standard prime factorization of the positive integer $a$.

The Fundamental Theorem of Arithmetic and the Fundamental Lemma of Arithmetic are equivalent.

## Congruence

???+ note "Definition"
    Let $m \neq 0$ be an integer. If $m\mid(a-b)$, we call $m$ the **modulus**, $a$ is congruent to $b$ modulo $m$, and $b$ is the **residue** of $a$ modulo $m$. This is denoted as $a\equiv b\pmod m$.
    
    Otherwise, $a$ is not congruent to $b$ modulo $m$, and $b$ is not the residue of $a$ modulo $m$. This is denoted as $a\not\equiv b\pmod m$.
    
    Such an equation is called a congruence modulo $m$, or simply a **congruence**.

According to the properties of divisibility, the above congruence is also equivalent to $a\equiv b\pmod{(-m)}$.

In the following text, unless otherwise specified, the modulus is always a **positive integer**.

The $b$ in the expression is the residue of $a$ modulo $m$, a concept identical to the remainder. By restricting the range of $b$, we have the least non-negative residue, the absolute least residue, and the least positive residue of $a$ modulo $m$.

Properties of congruence:

-   Congruence is an [equivalence relation](../order-theory.md#binary-relations), meaning it possesses:
    -   Reflexivity: $a\equiv a\pmod m$.
    -   Symmetry: If $a\equiv b\pmod m$, then $b\equiv a\pmod m$.
    -   Transitivity: If $a\equiv b\pmod m$ and $b\equiv c\pmod m$, then $a\equiv c\pmod m$.
-   Linear operations: If $a, b, c, d \in \mathbf{Z}, m \in \mathbf{N}^*, a\equiv b\pmod m$, and $c\equiv d\pmod m$, then:
    -   $a\pm c\equiv b\pm d\pmod m$.
    -   $a\times c\equiv b\times d\pmod m$.
-   Let $f(x)=\sum_{i=0}^n a_ix^i$ and $g(x)=\sum_{i=0}^n b_ix^i$ be two polynomials with integer coefficients, $m \in \mathbf{N}^*$, and $a_i\equiv b_i\pmod m$ for $0 \le i \le n$. Then for any integer $x$, $f(x)\equiv g(x)\pmod m$. Furthermore, if $s\equiv t\pmod m$, then $f(s)\equiv g(t)\pmod m$.
-   If $a, b \in \mathbf{Z}, k, m \in \mathbf{N}^*$, and $a\equiv b\pmod m$, then $ak\equiv bk\pmod{mk}$.
-   If $a, b \in \mathbf{Z}, d, m \in \mathbf{N}^*, d\mid a, d\mid b$, and $d\mid m$, then if $a\equiv b\pmod m$ holds, $\dfrac{a}{d}\equiv\dfrac{b}{d}\left(\bmod\;{\dfrac{m}{d}}\right)$.
-   If $a, b \in \mathbf{Z}, d, m \in \mathbf{N}^*$, and $d\mid m$, then if $a\equiv b\pmod m$ holds, $a\equiv b\pmod d$.
-   If $a, b \in \mathbf{Z}, d, m \in \mathbf{N}^*$, then if $a\equiv b\pmod m$ holds, $(a, m) = (b, m)$. If $d$ divides $m$ and one of $a$ or $b$, then $d$ must divide the other.

Another property is the modular multiplicative inverse. See [Modular Multiplicative Inverse](./inverse.md).

## Congruence Classes and Residue Systems

For convenience, we introduce the following notation for sets $A, B$ and an element $r$:

-   $r+A:=\{r+a:a\in A\}$;
-   $rA:=\{ra:a\in A\}$;
-   $A+B:=\{a+b:a\in A,b\in B\}$;
-   $AB:=\{ab:a\in A,b\in B\}$.

???+ note "Congruence Class"
    For a non-zero integer $m$, we partition all integers into $|m|$ disjoint sets such that any two numbers in the same set are congruent modulo $m$. We call these $|m|$ sets the **congruence classes** or **residue classes** modulo $m$. We denote the congruence class containing $r$ modulo $m$ as $r\bmod m$.
    
    It is easy to prove that for any non-zero integer $m$, this partition exists and is unique.

From the definition of congruence classes, we know:

-   $r\bmod m=\{r+km:k\in\mathbf{Z}\}$;
-   $r\bmod m=s\bmod m\iff r\equiv s\pmod m$;
-   For any $r, s \in \mathbf{Z}$, either $r\bmod m=s\bmod m$ or $(r\bmod m)\cap (s\bmod m)=\varnothing$;
-   If $m_1\mid m$, then for any integer $r$, $r+m\mathbf{Z}\subseteq r+m_1\mathbf{Z}$.

Note that since congruence is an equivalence relation, congruence classes are the equivalence classes of the congruence relation.

We denote the set of all congruence classes modulo $m$ as $\mathbf{Z}_m$, i.e.,

$$
\mathbf{Z}_m:=\{r\bmod m:0\leq r<m\}
$$

It is easy to observe:

-   For any integer $a$, $a+\mathbf{Z}_m=\mathbf{Z}_m$;
-   For any integer $b$ coprime to $m$, $b\mathbf{Z}_m=\mathbf{Z}_m$.

From the definition of [Quotient Groups](../algebra/group-theory.md#quotient-groups), we know $\mathbf{Z}_m = \mathbf{Z}/m\mathbf{Z}$, so we sometimes use $\mathbf{Z}/m\mathbf{Z}$ to denote $\mathbf{Z}_m$.

From the [Pigeonhole Principle](../combinatorics/drawer-principle.md), we know:

-   Given any $m+1$ integers, at least two must be congruent modulo $m$.
-   There exist $m$ integers that are pairwise incongruent modulo $m$.

Thus, we define the complete residue system:

???+ note "(Complete) Residue System"
    For $m$ integers $a_1, a_2, \dots, a_m$, if for any integer $x$, there exists exactly one $a_i$ such that $x \equiv a_i \pmod m$, then these $m$ integers are called a **complete residue system** modulo $m$, or simply a **residue system**.

We can also define the following for modulo $m$:

-   Least non-negative (complete) residue system: $0, \dots, m-1$;
-   Least positive (complete) residue system: $1, \dots, m$;
-   Absolute least (complete) residue system: $-\lfloor m/2\rfloor, \dots, -\lfloor -m/2\rfloor-1$;
-   Greatest non-positive (complete) residue system: $-m+1, \dots, 0$;
-   Greatest negative (complete) residue system: $-m, \dots, -1$.

Unless otherwise specified, we generally use the least non-negative residue system.

We note the following proposition:

-   In any congruence class modulo $m$, for any two integers $a_1, a_2$, we have $(a_1, m) = (a_2, m)$.

Consider the congruence class $r\bmod m$. If $(r, m) = 1$, then all elements in this class are coprime to $m$. This suggests we might be able to determine the structure of the set of all integers coprime to $m$ in a similar way.

???+ note "Reduced Congruence Class"
    For a congruence class $r\bmod m$, if $(r, m) = 1$, the class is called a **reduced congruence class** or **reduced residue class**.
    
    We denote the number of reduced residue classes modulo $m$ as $\varphi(m)$, which is the [Euler's Totient Function](./euler-totient.md).

We denote the set of all reduced congruence classes modulo $m$ as $\mathbf{Z}_m^*$, i.e.,

$$
\mathbf{Z}_m^*:=\{r\bmod m:0\leq r<m,(r,m)=1\}
$$

???+ warning "Warning"
    For any integer $a$ and any integer $b$ coprime to $m$, $b\mathbf{Z}_m^*=\mathbf{Z}_m^*$, but $a+\mathbf{Z}_m^*$ is not necessarily $\mathbf{Z}_m^*$. This differs from $\mathbf{Z}_m$.

From the [Pigeonhole Principle](../combinatorics/drawer-principle.md), we know:

-   Given any $\varphi(m)+1$ integers coprime to $m$, at least two must be congruent modulo $m$.
-   There exist $\varphi(m)$ integers coprime to $m$ that are pairwise incongruent modulo $m$.

Thus, we define the reduced residue system:

???+ note "Reduced Residue System"
    For $t=\varphi(m)$ integers $a_1, a_2, \dots, a_t$, if $(a_i, m) = 1$ for all $1 \le i \le t$, and for any $x$ such that $(x, m) = 1$, there exists exactly one $a_i$ such that $x \equiv a_i \pmod m$, then these $t$ integers are called a **reduced residue system** modulo $m$.

Similarly, we can define concepts like the least non-negative reduced residue system.

Unless otherwise specified, we generally use the least non-negative reduced residue system.

### Composition of Residue Systems

For a positive integer $m$, we have the following theorem:

-   If $m=m_1m_2$ with $1\leq m_1, m_2$, let $Z_{m_1}$ and $Z_{m_2}$ be **complete** residue systems modulo $m_1$ and $m_2$ respectively. Then for any $a$ coprime to $m_1$:

    $$
    Z_m=aZ_{m_1}+m_1Z_{m_2}.
    $$

    is a **complete** residue system modulo $m$. Furthermore, if $m=\prod_{i=1}^k m_i$ with $1\leq m_1, m_2, \dots, m_k$, and $Z_{m_1}, \dots, Z_{m_k}$ are **complete** residue systems modulo $m_1, \dots, m_k$ respectively, then:

    $$
    Z_m=\sum_{i=1}^k\left(\prod_{j=1}^{i-1}m_j\right)Z_{m_i}.
    $$

    is a **complete** residue system modulo $m$.

???+ note "Proof"
    It suffices to prove that for any $x, x' \in Z_{m_1}$ and $y, y' \in Z_{m_2}$ satisfying $ax+m_1y\equiv ax'+m_1y'\pmod{m_1m_2}$, we have:
    
    $$
    ax+m_1y=ax'+m_1y'.
    $$
    
    In fact, since $m_1\mid m_1m_2$, we have $ax+m_1y\equiv ax'+m_1y'\pmod{m_1}$, which implies $ax\equiv ax'\pmod{m_1}$. Since $(a,m_1)=1$, we have $x\equiv x'\pmod{m_1}$, and thus $x=x'$.
    
    Furthermore, $m_1y\equiv m_1y'\pmod{m_1m_2}$ implies $y\equiv y'\pmod{m_2}$, so $y=y'$.
    
    Therefore,
    
    $$
    ax+m_1y=ax'+m_1y'.
    $$

-   If $m=m_1m_2$ with $1\leq m_1, m_2$ and $(m_1, m_2)=1$, let $Z_{m_1}^*$ and $Z_{m_2}^*$ be **reduced** residue systems modulo $m_1$ and $m_2$ respectively. Then:

    $$
    Z_m^*=m_2Z_{m_1}^*+m_1Z_{m_2}^*.
    $$

    is a **reduced** residue system modulo $m$.

???+ tip "Tip"
    This theorem is equivalent to proving that the Euler totient function is a [multiplicative function](#multiplicative-functions).

???+ note "Proof"
    Let $Z_{m_1}$ and $Z_{m_2}$ be complete residue systems modulo $m_1$ and $m_2$ respectively. We have already proven that
    
    $$
    Z_m=m_2Z_{m_1}+m_1Z_{m_2}
    $$
    
    is a complete residue system modulo $m$. Let $M=\{a\in Z_m:(a,m)=1\}\subseteq Z_m$. Clearly, $M$ is a reduced residue system modulo $m$, so we only need to prove $M=Z_m^*$.
    
    Obviously $Z_m^*\subseteq Z_m$.
    
    Take any $m_2x+m_1y\in M$, where $x\in Z_{m_1}$ and $y\in Z_{m_2}$. We have $(m_2x+m_1y, m_1m_2)=1$. Since $(m_1, m_2)=1$, we have
    
    $$
    1=(m_2x+m_1y,m_1)=(m_2x,m_1)=(x,m_1),
    $$
    
    $$
    1=(m_2x+m_1y,m_2)=(m_1y,m_2)=(y,m_2).
    $$
    
    Therefore, $x\in Z_{m_1}^*$ and $y\in Z_{m_2}^*$, which means $M\subseteq Z_m^*$.
    
    Take any $m_2x+m_1y\in Z_m^*$, where $x\in Z_{m_1}^*$ and $y\in Z_{m_2}^*$. We have $(x, m_1)=1$ and $(y, m_2)=1$. Since $(m_1, m_2)=1$, we have
    
    $$
    (m_2x+m_1y,m_1)=(m_2x,m_1)=(x,m_1)=1,
    $$
    
    $$
    (m_2x+m_1y,m_2)=(m_1y,m_2)=(x,m_2)=1,
    $$
    
    Therefore, $(m_2x+m_1y, m_1m_2)=1$, which means $Z_m^*\subseteq M$.
    
    In summary,
    
    $$
    Z_m^*=m_2Z_{m_1}^*+m_1Z_{m_2}^*.
    $$
    
    is a **reduced** residue system modulo $m$.

## Number Theoretic Functions

Number theoretic functions (also called arithmetic functions) are functions whose domain is the set of positive integers. Number theoretic functions can also be viewed as sequences.

### Multiplicative Functions

???+ note "Definition"
    In number theory, a function $f(n)$ is a **multiplicative function** if $f(1)=1$ and $f(xy)=f(x)f(y)$ holds for all coprime $x, y \in\mathbf{N}^*$.
    
    In number theory, a function $f(n)$ is a **completely multiplicative function** if $f(1)=1$ and $f(xy)=f(x)f(y)$ holds for all $x, y \in\mathbf{N}^*$.

#### Properties

If $f(x)$ and $g(x)$ are both multiplicative functions, then the following functions are also multiplicative:

$$
\begin{aligned}
h(x)&=f(x^p)\\
h(x)&=f^p(x)\\
h(x)&=f(x)g(x)\\
h(x)&=\sum_{d\mid x}f(d)g\left(\dfrac{x}{d}\right)
\end{aligned}
$$

For a positive integer $x$, let its unique prime factorization be $x=\prod p_i^{k_i}$, where $p_i$ are primes.

If $F(x)$ is a multiplicative function, then $F(x)=\prod F(p_i^{k_i})$.

If $F(x)$ is a completely multiplicative function, then $F(x)=\prod F(p_i^{k_i})=\prod F(p_i)^{k_i}$.

#### Examples

-   Unit function: $\varepsilon(n)=[n=1]$. (Completely multiplicative)
-   Identity function: $\operatorname{id}_k(n)=n^k$; $\operatorname{id}_{1}(n)$ is usually denoted as $\operatorname{id}(n)$. (Completely multiplicative)
-   Constant function: $1(n)=1$. (Completely multiplicative)
-   Divisor function: $\sigma_{k}(n)=\sum_{d\mid n}d^{k}$. $\sigma_{0}(n)$ is usually denoted as $d(n)$ or $\tau(n)$, and $\sigma_{1}(n)$ is usually denoted as $\sigma(n)$.
-   Euler's totient function: $\varphi(n)=\sum_{i=1}^n[(i,n)=1]$.
-   Möbius function: $\mu(n)=\begin{cases}1&n=1\\0&\exists d>1,d^{2}\mid n\\(-1)^{\omega(n)}&\text{otherwise}\end{cases}$, where $\omega(n)$ denotes the number of distinct prime factors of $n$.

### Additive Functions

???+ note "Definition"
    In number theory, a function $f(n)$ is an **additive function** if $f(1)=0$ and $f(xy)=f(x)+f(y)$ holds for all coprime $x, y \in\mathbf{N}^*$.
    
    In number theory, a function $f(n)$ is a **completely additive function** if $f(1)=0$ and $f(xy)=f(x)+f(y)$ holds for all $x, y \in\mathbf{N}^*$.

???+ warning "Additive Functions"
    The additive functions in this section refer to additive functions in number theory, which should be distinguished from additive maps in algebra.

#### Properties

For a positive integer $x$, let its unique prime factorization be $x=\prod p_i^{k_i}$, where $p_i$ are primes.

If $F(x)$ is an additive function, then $F(x)=\sum F(p_i^{k_i})$.

If $F(x)$ is a completely additive function, then $F(x)=\sum F(p_i^{k_i})=\sum F(p_i)\cdot k_i$.

#### Examples

For convenience, let $\mathbf P$ be the set of all prime numbers.

-   Multiplicity of $p$ in prime factorization: $\nu_p(n) = \max\{k\in\mathbf N: p^k\mid n\}$, where $p\in\mathbf P$. (Completely additive)
-   Total number of prime factors: $\Omega(n)=\sum_{p \in\mathbf P} \nu_p(n)$. (Completely additive)
-   Number of distinct prime factors: $\omega(n)=\sum_{p \in\mathbf P} [p \mid n]$.
-   Sum of all prime factors: $a_0(n)=\sum_{p \in\mathbf P} \nu_p(n)\cdot p$. (Completely additive)
-   Sum of distinct prime factors: $a_1(n)=\sum_{p \in\mathbf P} [p \mid n] \cdot p$.

## Rounding Functions

For a real number $x$, the **floor function** and **ceiling function** are defined as:

$$
\lfloor x\rfloor = \max\{k\in\mathbf Z:k\le x\},~\lceil x\rceil = \min\{k\in\mathbf Z:k\ge x\}.
$$

Using the floor function, a real number can be decomposed into its integer part and fractional part: $x = \lfloor x\rfloor + \{x\}$, where $\{x\}$ denotes the fractional part of $x$.

The rounding functions have the following basic properties ($x\in\mathbf R, n\in\mathbf Z$):

-   $x\in\mathbf Z \iff x = \lfloor x\rfloor = \lceil x\rceil$.
-   $\lceil x\rceil - \lfloor x\rfloor = [x\notin\mathbf Z]$.
-   $x - 1 < \lfloor x\rfloor \le x \le \lceil x\rceil < x + 1$.
-   $\lfloor -x\rfloor = -\lceil x\rceil, \lceil -x\rceil = -\lfloor x\rfloor$.
-   $\lfloor x + n\rfloor = \lfloor x\rfloor + n, \lceil x + n\rceil = \lceil x \rceil + n$.
-   $\lfloor x\rfloor$ and $\lceil x\rceil$ are monotonically non-decreasing functions of $x$.

Proving equalities involving floor (ceiling) functions often uses the following equivalent forms ($x\in\mathbf R, n\in\mathbf Z$):

-   $\lfloor x\rfloor = n \iff n \le x < n + 1 \iff x - 1 < n \le x$.
-   $\lceil x\rceil = n \iff n - 1 < x \le n \iff x \le n < x + 1$.

Proving inequalities involving floor (ceiling) functions often uses the following equivalent forms ($x\in\mathbf R, n\in\mathbf Z$):

-   $x < n \iff \lfloor x\rfloor < n$.
-   $n < x \iff n < \lceil x\rceil$.
-   $x \le n \iff \lceil x\rceil \le n$.
-   $n \le x \iff n \le \lfloor x\rfloor$.

Properties involving sums and differences are as follows ($x, y\in\mathbf R$):

-   $\lfloor x\rfloor + \lfloor y\rfloor \le \lfloor x + y\rfloor \le \lfloor x\rfloor + \lfloor y\rfloor + 1$, and exactly one equality holds.
-   $\lceil x\rceil +\lceil y\rceil -1\leq \lceil x+y\rceil \leq \lceil x\rceil +\lceil y\rceil$, and exactly one equality holds.
-   $\lfloor|x - y|\rfloor \le |\lfloor x\rfloor - \lfloor y\rfloor| \le \lceil|x - y|\rceil$.
-   $\lfloor|x - y|\rfloor \le |\lceil x\rceil - \lceil y\rceil| \le \lceil|x-y|\rceil$.

Properties involving quotients are as follows ($x\in\mathbf R, n\in\mathbf Z, m\in\mathbf Z_+$):

-   $\left\lceil\dfrac{n}{m}\right\rceil = \left\lfloor\dfrac{n+m-1}{m}\right\rfloor, \left\lfloor\dfrac{n}{m}\right\rfloor = \left\lceil\dfrac{n-m+1}{m}\right\rceil$.
-   $\left\lfloor\dfrac{x + n}{m} \right\rfloor = \left\lfloor\dfrac{\lfloor x\rfloor + n}{m} \right\rfloor, \left\lceil\dfrac{x + n}{m} \right\rceil = \left\lceil\dfrac{\lceil x\rceil + n}{m} \right\rceil$.
-   $\left\lfloor\dfrac{\lfloor x/n\rfloor}{m}\right\rfloor = \left\lfloor\dfrac{x}{nm}\right\rfloor, \left\lceil\dfrac{\lceil x/n\rceil}{m}\right\rceil = \left\lceil\dfrac{x}{nm}\right\rceil$.
-   For $x > 0$, $\displaystyle\left\lfloor\dfrac{x}{m}\right\rfloor = \sum_{k=1}^{\lfloor x\rfloor}[m\mid k]$.

The second and third properties can be seen as direct corollaries of the following conclusion:

-   Let $f$ be a continuous monotonically increasing function such that whenever $f(x)\in\mathbf Z$, $x\in\mathbf Z$. Then:

    $$
    \lfloor f(x)\rfloor = \lfloor f(\lfloor x\rfloor)\rfloor,~ \lceil f(x)\rceil = \lceil f(\lceil x\rceil)\rceil.
    $$

    ??? note "Proof"
        By symmetry, we only need to prove the first equality. If $x$ is an integer, the proposition is obvious. Otherwise, $\lfloor x\rfloor < x$. By the monotonicity of $f$ and the floor function, $\lfloor f(x)\rfloor \ge \lfloor f(\lfloor x\rfloor)\rfloor$. If the equality does not hold, let $y = \lfloor f(x)\rfloor$, which satisfies $\lfloor f(\lfloor x\rfloor)\rfloor < y \le \lfloor f(x)\rfloor$, equivalent to $f(\lfloor x\rfloor) < y \le f(x)$. By the continuity of $f$, there exists $\lfloor x\rfloor < x_0 \le x$ such that $f(x_0)=y$. Since $y\in\mathbf Z$, $x_0\in\mathbf Z$, which contradicts the definition of $\lfloor x\rfloor$. Thus, the equality holds, i.e., $\lfloor f(x)\rfloor = \lfloor f(\lfloor x\rfloor)\rfloor$.

Finally, here is a set of conclusions regarding summations involving rounding functions ($x\in\mathbf R, n\in\mathbf Z, m\in\mathbf Z_+$):

-   $n = \left\lfloor\dfrac{n}{2}\right\rfloor + \left\lceil\dfrac{n}{2}\right\rceil$.
-   $n = \left\lfloor\dfrac{n}{m} \right\rfloor + \left\lfloor\dfrac{n+1}{m} \right\rfloor + \cdots + \left\lfloor\dfrac{n+m-1}{m} \right\rfloor$.
-   $n = \left\lceil\dfrac{n}{m} \right\rceil + \left\lceil\dfrac{n-1}{m} \right\rceil + \cdots + \left\lceil\dfrac{n-m+1}{m} \right\rceil$.
-   $\lfloor mx\rfloor = \lfloor x\rfloor + \left\lfloor x+\dfrac{1}{m}\right\rfloor + \cdots + \left\lfloor x+\dfrac{m-1}{m}\right\rfloor$.
-   $\lceil mx\rceil = \lceil x\rceil + \left\lceil x - \dfrac{1}{m}\right\rceil + \cdots + \left\lceil x - \dfrac{m-1}{m}\right\rceil$.
-   When $m\perp n$, $\displaystyle\sum_{k=1}^{m-1}\left\lfloor\dfrac{kn}{m}\right\rfloor=\dfrac{1}{2}(n-1)(m-1)$.
-   When $m\perp n$, $\displaystyle\sum_{k=1}^{m-1}\left\lceil\dfrac{kn}{m}\right\rceil=\dfrac{1}{2}(n+1)(m-1)$.

For the derivation of these and more general summation forms, please refer to the [Euclidean-like Algorithm](./euclidean.md) page.

For more properties and applications of floor functions, please refer to the following pages:

-   Modulo operation: $n\bmod m = n - \left\lfloor\dfrac{n}{m}\right\rfloor m$. It can be used for [optimizing integer modulo operations](./mod-arithmetic.md#related-algorithms).
-   Using Gauss's Lemma to prove the [Law of Quadratic Reciprocity](./quad-residue.md#law-of-quadratic-reciprocity).
-   [Number Theory Block Division (Square Root Decomposition)](./sqrt-decomposition.md), especially the section on the proof of its properties.
-   [Legendre's Formula](./factorial.md#legendre-formula) for calculating the exponent of a prime factor in a factorial.
-   [Beatty Sequences](../game-theory/impartial-game.md#wythoff-game), Rayleigh's Theorem, and Wythoff's Game.

## References and Notes

-   Pan Chengdong, Pan Chengbiao. *Elementary Number Theory*. Peking University Press.
-   [Floor and ceiling functions - Wikipedia](https://en.wikipedia.org/wiki/Floor_and_ceiling_functions)
-   Graham, Ronald L., Donald E. Knuth, and Oren Patashnik. "Concrete mathematics: a foundation for computer science." (1989).

[^ref1]: [Are all primes (past 2 and 3) of the forms 6n+1 and 6n-1?](https://primes.utm.edu/notes/faq/six.html)

[^gcdcpp]: [std::gcd - cppreference.com](https://en.cppreference.com/w/cpp/numeric/gcd)
