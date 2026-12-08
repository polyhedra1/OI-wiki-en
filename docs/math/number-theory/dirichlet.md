author: billchenchina, c-forrest, CCXXXI, danielqfmai, Enter-tainer, Great-designer, HeRaNO, lychees, Menci, Nanarikom, ouuan, shuzhouliu, sshwy, Tiphereth-A

This article introduces Dirichlet convolution and Dirichlet generating functions.

## Dirichlet Convolution

The **Dirichlet convolution** of two number-theoretic functions $f(n)$ and $g(n)$, denoted as $f \ast g$, is defined as the number-theoretic function:

$$
(f \ast g)(n) = \sum_{k\mid n}f(k)g\left(\dfrac{n}{k}\right) = \sum_{k\ell=n}f(k)g(\ell).
$$

Dirichlet convolution is an important operation for number-theoretic functions. Many properties of number-theoretic functions are uncovered through this operation.

???+ example "Examples"
    1.  The unit function $\varepsilon$ is the Dirichlet convolution of the Möbius function $\mu$ and the constant function $1$:
    
        $$
        \varepsilon=\mu \ast 1 \iff\varepsilon(n)=\sum_{d\mid n}\mu(d).
        $$
    
    2.  The divisor counting function $\tau$ is the Dirichlet convolution of the constant function $1$ with itself:
    
        $$
        \tau=1 \ast 1 \iff \tau(n)=\sum_{d\mid n}1.
        $$
    
    3.  The divisor sum function $\sigma$ is the Dirichlet convolution of the identity function $\mathrm{id}$ and the constant function $1$:
    
        $$
        \sigma=\mathrm{id} \ast 1 \iff\sigma(n)=\sum_{d\mid n}d.
        $$
    
    4.  The Euler's totient function $\varphi$ is the Dirichlet convolution of the identity function $\mathrm{id}$ and the Möbius function $\mu$:
    
        $$
        \varphi=\mathrm{id}\ast \mu \iff\varphi(n)=\sum_{d\mid n}d\cdot\mu\left(\frac{n}{d}\right).
        $$

[Möbius Inversion](./mobius.md) utilizes the identity $\varepsilon=\mu \ast 1$ to transform identities involving number-theoretic functions.

### Properties

Dirichlet convolution possesses a series of algebraic properties.

???+ note "Theorem"
    Let $f, g, h$ be number-theoretic functions. Then:
    
    1.  **Commutativity**: $f\ast g=g\ast f$.
    2.  **Associativity**: $(f\ast g)\ast h=f\ast(g\ast h)$.
    3.  **Distributivity**: $(f+g)\ast h = f\ast h + g\ast h$.
    4.  **Identity Element**: $f\ast\varepsilon = \varepsilon \ast f = f$, where $\varepsilon(n) = [n=1]$ is the convolution identity element, and $[\cdot]$ is the Iverson bracket.
    5.  **Inverse Element**: $f$ has a Dirichlet inverse $g$ such that $f\ast g=g\ast f=\varepsilon$ if and only if $f(1)\neq 0$. The inverse $g$ is denoted as $f^{-1}$ and satisfies the recurrence relation:
    
        $$
        g(n) = \dfrac{\varepsilon(n) - \sum_{k\ell = n,~k\neq 1}f(k)g(\ell)}{f(1)}.
        $$
    
    ??? note "Proof"
        To verify commutativity, direct calculation shows:
        
        $$
        (f\ast g)(n) = \sum_{k\ell=n}f(k)g(\ell) = (g\ast f)(n).
        $$
        
        To verify associativity, direct calculation shows:
        
        $$
        ((f\ast g)\ast h)(n) = \sum_{k\ell m = n}f(k)g(\ell)h(m) = (f\ast (g\ast h))(n).
        $$
        
        To verify distributivity, direct calculation shows:
        
        $$
        \begin{aligned}
        ((f+g)\ast h)(n) &= \sum_{k\ell = n}(f(k) + g(k))h(\ell) \\
        &= \sum_{k\ell=n}f(k)h(\ell) + \sum_{k\ell=n}g(k)h(\ell) = (f\ast h+g\ast h)(n).
        \end{aligned}
        $$
        
        To verify that $\varepsilon(n)$ is the identity element, direct calculation shows:
        
        $$
        (f\ast\varepsilon)(n) = \sum_{k\ell = n}f(k)\varepsilon(\ell) = f(n).
        $$
        
        The second equality holds because $\varepsilon(\ell)$ is non-zero only when $\ell=1$, i.e., $k=n$.
        
        Finally, we prove that $f^{-1}$ exists if and only if $f(1)\neq 0$. For any $f$, assume there exists $g$ such that $f\ast g=\varepsilon$. This implies:
        
        $$
        (f\ast g)(n) = \sum_{k\ell = n}f(k)g(\ell) = \varepsilon(n).
        $$
        
        This effectively provides a system of equations for the values of $g(n)$, from which $g(n)$ can be directly solved. Specifically, when $n=1$, the equation becomes $f(1)g(1)=1$, so the existence of $g$ requires $f(1)\neq 0$. As long as $f(1)\neq 0$, we can directly solve for:
        
        $$
        g(n) = \dfrac{\varepsilon(n) - \sum_{k\ell = n,~k\neq 1}f(k)g(\ell)}{f(1)}.
        $$
        
        This can be used to compute $g(n)$ recursively. Thus, the inverse $g$ exists if and only if $f(1)\neq 0$.

In the language of abstract algebra, these properties imply that the set of all number-theoretic functions forms a [commutative ring](../algebra/basic.md#rings) under (pointwise) addition and Dirichlet convolution, and the set of all invertible elements consists of those functions that are non-zero at $n=1$. This ring is called the **Dirichlet ring**.

Multiplicative functions are a special class of number-theoretic functions. They are closed under Dirichlet convolution and Dirichlet inversion.

???+ note "Theorem"
    Let $f, g$ be multiplicative functions. Then $f\ast g$ is also a multiplicative function. Furthermore, the inverse $f^{-1}$ always exists and is also a multiplicative function.
    
    ??? note "Proof"
        For the first part, let $h=f\ast g$. By direct verification, for $n_1\perp n_2$:
        
        $$
        \begin{aligned}
        h(n_1)h(n_2) &= \left(\sum_{k_1\ell_1=n_1}f(k_1)g(\ell_1)\right)\left(\sum_{k_2\ell_2=n_2}f(k_2)g(\ell_2)\right)\\
        &= \sum_{k_1\ell_1=n_1,~k_2\ell_2=n_2}f(k_1)f(k_2)g(\ell_1)g(\ell_2)\\
        &= \sum_{k\ell = n_1n_2}f(k)g(\ell) \\
        &= h(n_1n_2).
        \end{aligned}
        $$
        
        The third equality uses the multiplicativity of $f$ and $g$. The logic for changing the order of summation is: as $k$ iterates over the divisors of $n_1n_2$, the prime factors of $k$ can be partitioned into two sets based on whether they are prime factors of $n_1$ or $n_2$. Multiplying the prime factors (with multiplicity) in each set yields $k_1$ and $k_2$, which iterate over the divisors of $n_1$ and $n_2$ respectively; conversely, given divisors $k_1$ of $n_1$ and $k_2$ of $n_2$, one always obtains a divisor $k=k_1k_2$ of $n_1n_2$.
        
        For the second part, let $g=f^{-1}$ and apply mathematical induction. First, $g(1)=1/f(1)=1$. The recurrence relation for the inverse can be written as:
        
        $$
        g(n) = \varepsilon(n) - \sum_{k\ell = n,~k\neq 1} f(k)g(\ell).
        $$
        
        Thus, for $n_1\perp n_2$ and $n_1n_2 > 1$:
        
        $$
        \begin{aligned}
        g(n_1n_2) &= -\sum_{k\ell=n_1n_2,~k\neq 1}f(k)g(\ell) \\
        &= -\sum_{k_1\ell_1=n_1,~k_2\ell_2=n_2,~k_1k_2\neq 1}f(k_1)f(k_2)g(\ell_1)g(\ell_2)\\
        &= f(1)f(1)g(n_1)g(n_2) - \sum_{k_1\ell_1=n_1,~k_2\ell_2=n_2}f(k_1)f(k_2)g(\ell_1)g(\ell_2)\\
        &= g(n_1)g(n_2) - \left(\sum_{k_1\ell_1=n_1}f(k_1)g(\ell_1)\right)\left(\sum_{k_2\ell_2=n_2}f(k_2)g(\ell_2)\right) \\
        &= g(n_1)g(n_2) - \varepsilon(n_1)\varepsilon(n_2)\\
        &= g(n_1)g(n_2).
        \end{aligned}
        $$
        
        The second equality uses the inductive hypothesis that for $\ell_1\ell_2 < n_1n_2$ and $\ell_1\perp\ell_2$, the condition $g(\ell_1\ell_2)=g(\ell_1)g(\ell_2)$ holds.

In the language of abstract algebra, the set of all multiplicative functions forms a [subgroup](../algebra/group-theory.md#subgroups) of the multiplicative group of the Dirichlet ring.

Even more special are completely multiplicative functions.

???+ note "Theorem"
    Let $\alpha$ be a completely multiplicative function, and $f, g$ be number-theoretic functions. Then:
    
    1.  Distributivity: $(\alpha f)\ast(\alpha g) = \alpha\cdot(f\ast g)$.
    2.  Inverse: $(\alpha f)^{-1}=\alpha f^{-1}$, provided $f^{-1}$ exists.
    3.  A multiplicative function $f$ is completely multiplicative if and only if $f^{-1}=\mu f$, where $\mu$ is the [Möbius function](./mobius.md#mobius-function).
    
    ??? note "Proof"
        For the first part, direct verification shows:
        
        $$
        \begin{aligned}
        ((\alpha f)\ast(\alpha g))(n) &= \sum_{k\ell = n}(\alpha f)(k)(\alpha g)(\ell) \\
        &= \sum_{k\ell = n}\alpha(k)f(k)\alpha(\ell)g(\ell) \\
        &= \sum_{k\ell = n}\alpha(n)f(k)g(\ell) \\
        &= \alpha(n)(f\ast g)(n).
        \end{aligned}
        $$
        
        The third equality uses the property of completely multiplicative functions: $\alpha(n)=\alpha(k)\alpha(\ell)$ holds for all $n=k\ell$.
        
        For the second part, using the first part:
        
        $$
        (\alpha f)\ast(\alpha f^{-1}) = \alpha(f\ast f^{-1}) = \alpha\varepsilon = \varepsilon.
        $$
        
        The last equality uses $\alpha(1)=1$. By the definition of the inverse, $(\alpha f)^{-1}=\alpha f^{-1}$.
        
        For the third part, using the second part and $1^{-1}=\mu$, if $f$ is completely multiplicative, then:
        
        $$
        f^{-1} = (1f)^{-1} = 1^{-1}\cdot f = \mu f.
        $$
        
        where $1$ is the constant function. Conversely, if $f$ is multiplicative and $f^{-1}=\mu f$, we only need to prove $f(p^e)=f(p)^e$ for all primes $p$ and $e\in\mathbf N_+$ to show $f$ is completely multiplicative. We apply mathematical induction on $e\in\mathbf N_+$. The base case $e=1$ is trivial. For any $e > 1$, applying the inverse recurrence relation:
        
        $$
        \begin{aligned}
        f^{-1}(p^e) &= -\sum_{i=1}^{e}f(p^i)f^{-1}(p^{e-i}) \\
        &= -\sum_{i=1}^{e}f(p^i)\mu(p^{e-i})f(p^{e-i})\\
        &= -f(p^e)f(1)\mu(1) - f(p^{e-1})\mu(p)f(p)\\
        &= -f(p^e) + f(p)^e.
        \end{aligned}
        $$
        
        The last equality uses the inductive hypothesis $f(p^{e-1})=f(p)^{e-1}$. Applying $f^{-1}=\mu f$:
        
        $$
        f^{-1}(p^e) = \mu(p^e)f(p^e) = 0.
        $$
        
        Substituting this into the previous expression yields:
        
        $$
        f(p^e) = f(p)^e.
        $$
        
        Thus, the inductive step holds. The original proposition is proven.

In the language of abstract algebra, if $\alpha$ is a completely multiplicative function, the mapping $f\mapsto \alpha f$ is an [endomorphism](../algebra/ring-theory.md#ideals) of the Dirichlet ring.

## Dirichlet Generating Functions

Closely related to the Dirichlet convolution is the Dirichlet generating function.

The **Dirichlet generating function** (DGF) of a number-theoretic function $f(n)$—that is, the sequence $\{f(n)\}$—is defined as the formal Dirichlet series:

$$
F(s) = \sum_{n=1}^{\infty}\dfrac{f(n)}{n^s}.
$$

In this series, $s$ is a formal variable. In many common Dirichlet generating functions, $s$ can be treated as a complex variable to discuss the analytic properties of the Dirichlet series, but this is beyond the scope of competitive programming.

The product of Dirichlet generating functions corresponds to the Dirichlet convolution of the respective number-theoretic functions:

???+ note "Theorem"
    For number-theoretic functions $f$ and $g$ with Dirichlet generating functions $F$ and $G$, the generating function of their Dirichlet convolution $f\ast g$ is equal to $F\cdot G$.
    
    ??? note "Proof"
        Verify directly:
        
        $$
        \begin{aligned}
        F(s)G(s) &= \left(\sum_{k=1}^\infty\dfrac{f(k)}{k^s}\right)\left(\sum_{\ell=1}^\infty\dfrac{g(\ell)}{\ell^s}\right)= \sum_{k=1}^\infty\sum_{\ell=1}^\infty\dfrac{f(k)g(\ell)}{(k\ell)^s}\\
        &= \sum_{n=1}^{\infty}\dfrac{\sum_{k\ell = n}f(k)g(\ell)}{n^s} = \sum_{n=1}^\infty\dfrac{(f\ast g)(n)}{n^s}.
        \end{aligned}
        $$

By utilizing the correspondence between Dirichlet convolution and the product of Dirichlet generating functions, one can understand the properties of Dirichlet convolution from the perspective of Dirichlet generating functions. Since the multiplication of formal Dirichlet series satisfies the commutative, associative, and distributive laws over addition, the Dirichlet convolution of number-theoretic functions satisfies the same algebraic properties.

### Euler Product

The special nature of multiplicative functions is also reflected in their Dirichlet generating functions. Due to the [Fundamental Theorem of Arithmetic](./basic.md#fundamental-theorem-of-arithmetic), the generating function $F(s)$ of a multiplicative function $f(n)$ can be written in the following form:

$$
\begin{aligned}
F(s) &= \sum_{n=1}^{\infty}\dfrac{f(n)}{n^s} = \sum_{n=1}^{\infty}\prod_{p\in\mathbf P}\dfrac{f(p^{\nu_p(n)})}{p^{\nu_p(n)s}} = \prod_{p\in\mathbf P}\sum_{e=0}^{\infty}\dfrac{f(p^e)}{p^{es}}\\
&= \prod_{p\in\mathbf P}\left(1 + \dfrac{f(p)}{p^s} + \dfrac{f(p^2)}{p^{2s}} + \dfrac{f(p^3)}{p^{3s}} + \cdots\right).
\end{aligned}
$$

where $\nu_p(n)$ denotes the exponent of the prime $p$ in the prime factorization of $n$. This means that $F(s)$ can be decomposed into a product of $F_p(s)=\sum_{e=0}^{\infty}f(p^e)p^{-es}$, where each $F_p(s)$ corresponds to a number-theoretic function that takes non-zero values only at powers of $p$. This infinite product is also called the **Euler product**. If $F(s)$ and $G(s)$ can both be decomposed in this form, their product can be as well; translating this observation to number-theoretic functions, the Dirichlet convolution of multiplicative functions is still a multiplicative function.

Furthermore, if $f(n)$ is a completely multiplicative function, then $f(p^e)=f(p)^e$, and the above expression can be simplified:

$$
F(s) = \prod_{p\in\mathbf P}\sum_{e=0}^{\infty}\dfrac{f(p)^e}{p^{es}} = \prod_{p\in\mathbf P}\left(1-\dfrac{f(p)}{p^s}\right)^{-1}.
$$

Unlike multiplicative functions, the form of the Dirichlet generating function for completely multiplicative functions is not closed under multiplication. Therefore, the Dirichlet convolution and Dirichlet inverse of completely multiplicative functions are not necessarily completely multiplicative, though they are guaranteed to be multiplicative.

???+ example "Examples"
    1.  The unit function $\varepsilon(n)$ is completely multiplicative. Its Dirichlet generating function is a constant function with respect to the indeterminate $s$:
    
        $$
        E(s) = \sum_{n=1}^{\infty}\dfrac{\varepsilon(n)}{n^s} = 1.
        $$
    
    2.  The constant function $1(n)$ is completely multiplicative. Its Dirichlet generating function is the Riemann zeta function:
    
        $$
        I(s) = \sum_{n=1}^{\infty}\dfrac{1}{n^s} = \prod_{p\in\mathbf P}\dfrac{1}{1-p^{-s}} = \zeta(s).
        $$
    
    3.  The Möbius function $\mu(n)$ is the Dirichlet inverse of the constant function. Its Dirichlet generating function is the reciprocal of $\zeta(s)$:
    
        $$
        M(s) = \sum_{n=1}^{\infty}\dfrac{\mu(n)}{n^s} = \prod_{p\in\mathbf P}(1-p^{-s}) = \dfrac{1}{\zeta(s)}.
        $$
    
    4.  The power function $\operatorname{id}_k(n)=n^k$ is completely multiplicative. Specifically, when $k=0$, it is the constant function; when $k=1$, it is the identity function. Its Dirichlet generating function is:
    
        $$
        I_k(s) = \sum_{n=1}^{\infty}\dfrac{n^k}{n^s} = \prod_{p\in\mathbf P}\dfrac{1}{1-p^{k-s}} = \zeta(s-k).
        $$
    
    5.  The Euler totient function $\varphi(n)$ is a multiplicative function. Its Dirichlet generating function is:
    
        $$
        \begin{aligned}
        \Phi(s) &= \prod_{p\in\mathbf P}\left(1+\dfrac{p-1}{p^s} + \dfrac{p(p-1)}{p^{2s}} + \dfrac{p^2(p-1)}{p^{3s}}+\cdots\right)\\
        &= \prod_{p\in\mathbf P}\left(\dfrac{1}{1-p^{1-s}}-\dfrac{1}{p^s}\dfrac{1}{1-p^{1-s}}\right) = \prod_{p\in\mathbf P}\dfrac{1-p^{-s}}{1-p^{1-s}} = \dfrac{\zeta(s-1)}{\zeta(s)}.
        \end{aligned}
        $$
    
        Combining this with the expression for the power function's Dirichlet generating function, we obtain $\mathrm{id} = \varphi\ast 1$.
    
    6.  The divisor function $\sigma_k(n)=\sum_{d\mid n}d^k$ is a multiplicative function. Its Dirichlet generating function is:
    
        $$
        \begin{aligned}
        \Sigma_k(s) &= \prod_{p\in\mathbf P}\left(1+\dfrac{1+p^k}{p^s}+\dfrac{1+p^k+p^{2k}}{p^{2s}}+\dfrac{1+p^k+p^{2k}+p^{3k}}{p^{3s}}+\cdots\right) \\
        &= \prod_{p\in\mathbf P}\dfrac{1}{1-p^k}\left((1-p^k)+\dfrac{1-p^{2k}}{p^s}+\dfrac{1-p^{3k}}{p^{2s}}+\dfrac{1-p^{4k}}{p^{3s}}+\cdots\right)\\
        &= \prod_{p\in\mathbf P}\dfrac{1}{1-p^k}\left(\dfrac{1}{1-p^{-s}} - \dfrac{p^k}{1-p^{k-s}}\right)\\
        &= \prod_{p\in\mathbf P}\dfrac{1}{(1-p^{-s})(1-p^{k-s})} = \zeta(s-k)\zeta(s).
        \end{aligned}
        $$
    
        Combining this with the expression for the power function's Dirichlet generating function, we obtain $\sigma_k = \mathrm{id}_k\ast 1$. This is exactly the definition of $\sigma_k$.
    
    7.  The indicator function for square-free integers $u(n)=|\mu(n)|=\mu^2(n)$ is a multiplicative function. Its Dirichlet generating function is:
    
        $$
        U(s) = \prod_{p\in\mathbf P}(1+p^{-s}) = \prod_{p\in\mathbf P}\dfrac{1-p^{-2s}}{1-p^{-s}} = \dfrac{\zeta(s)}{\zeta(2s)}.
        $$

### Bell Series

The Euler product shows that the Dirichlet generating function of a multiplicative function can be decomposed into a product of local factors $F_p(s)$. If we only care about information at a single prime $p$, we can treat $p^{-s}$ as a formal variable, which leads to the Bell series.

For a multiplicative function $f$ and a prime $p$, the **Bell series** of $f$ with respect to $p$ is defined as the formal power series:

$$
f_p(x) = \sum_{e=0}^{\infty} f(p^e)x^e = 1 + f(p)x + f(p^2)x^2 + \cdots.
$$

Comparing this to the expression for the Euler product, $f_p(x)$ is the result of replacing $p^{-s}$ in $F_p(s)$ with $x$, i.e., $F_p(s) = f_p(p^{-s})$, thus:

$$
F(s) = \prod_{p\in\mathbf P}f_p(p^{-s}).
$$

After introducing this notation, it can be seen that Dirichlet convolution, when localized, becomes ordinary power series multiplication.

Translating the results of Dirichlet generating functions to Bell series yields the following properties:

1.  For multiplicative functions $f, g$ and any prime $p$, $(f\ast g)_p(x) = f_p(x)g_p(x)$.
2.  A multiplicative function $f$ is completely multiplicative if and only if $f_p(x) = \dfrac{1}{1-f(p)x}$ for every prime $p$.
3.  The Dirichlet inverse of a multiplicative function always exists, and $(f^{-1})_p(x) = \dfrac{1}{f_p(x)}$.

Since a multiplicative function is uniquely determined by its values at prime powers, there is a one-to-one correspondence between a multiplicative function and its set of Bell series $\{f_p\}_{p\in\mathbf P}$. Thus, many problems concerning the Dirichlet convolution of multiplicative functions can be converted into problems about formal power series, handled prime by prime. This is more concise in form than using Dirichlet generating functions directly. For example, the third property shows that finding a Dirichlet inverse only requires finding the inverse of formal power series prime by prime; in actual computation, since we only need parts where $p^e\le n$, each prime is truncated to at most the $x^{\lfloor\log_p n\rfloor}$ term.

???+ example "Examples"
    The Bell series corresponding to the multiplicative functions in the previous examples are as follows:
    
    |    $f$   | $\varepsilon$ |        $1$       | $\mu$ | $\operatorname{id}_k$ |      $\varphi$      |         $\sigma_k$         | $\lvert\mu\rvert=\mu^2$ |
    | :------: | :-----------: | :--------------: | :---: | :-------------------: | :-----------------: | :------------------------: | :---------------------: |
    | $f_p(x)$ |      $1$      | $\dfrac{1}{1-x}$ | $1-x$ |  $\dfrac{1}{1-p^kx}$  | $\dfrac{1-x}{1-px}$ | $\dfrac{1}{(1-x)(1-p^kx)}$ |          $1+x$          |
    
    Using the table above, common Dirichlet convolution relations can be verified directly. For example, $\mu\ast 1=\varepsilon$ corresponds to:
    
    $$
    (1-x)\cdot\dfrac{1}{1-x} = 1,
    $$
    
    And $\varphi\ast 1=\operatorname{id}$ corresponds to:
    
    $$
    \dfrac{1-x}{1-px}\cdot\dfrac{1}{1-x} = \dfrac{1}{1-px}.
    $$

### Applications

Dirichlet generating functions can be used to represent number-theoretic functions as Dirichlet convolutions.

For example, in the process of Du's Sieve, to calculate the prefix sum of a number-theoretic function $f$, one needs to find another number-theoretic function $g$ such that the prefix sums of both $f \ast g$ and $g$ can be computed efficiently. This process can be derived using Dirichlet generating functions.

Taking the example problem [Luogu P3768 Simple Math Problem](../number-theory/hyperbola.md#example-problems) from the Du's Sieve section, we need to construct a number-theoretic function $g(n)$ for $f(n)=n^2\varphi(n)$ that satisfies the aforementioned conditions. Since $f$ is a multiplicative function, its Dirichlet generating function is

$$
F(s) = \prod_{p\in\mathbf P}\left(1 + \sum_{k=1}^{\infty}\dfrac{p^{3k-1}(p-1)}{p^{ks}}\right) = \prod_{p\in\mathbf P}\dfrac{1-p^{2-s}}{1-p^{3-s}} = \dfrac{\zeta(s-3)}{\zeta(s-2)}.
$$

Comparing this with the Dirichlet generating function of power functions, we can see that by choosing $g = \mathrm{id}_2$, we get $f \ast g = \mathrm{id}_3$. Both of these have prefix sums that can be computed efficiently.

Since the number-theoretic functions in common problems are multiplicative, it is often more convenient in practice to use Bell series. For example, in the case above, the Bell series of $f(n)$ can be derived directly from $f(p^e)=p^{3e-1}(p-1)$ as

$$
f_p(x) = 1 + \dfrac{p-1}{p}\sum_{e=1}^{\infty}(p^3x)^e = 1 + \dfrac{(p-1)p^2x}{1-p^3x} = \dfrac{1-p^2x}{1-p^3x}.
$$

Comparing this with the Bell series of power functions, we immediately obtain $f \ast \mathrm{id}_2 = \mathrm{id}_3$.

## Computation of Dirichlet Convolutions

This section discusses the computation of Dirichlet convolutions, i.e., given sequences $\{f(k)\}_{k=1}^n$ and $\{g(k)\}_{k=1}^n$, we want to solve for the first few terms of the Dirichlet convolution $h=f\ast g$, denoted as $\{h(k)\}_{k=1}^n$. The complexity of the algorithm varies slightly depending on the properties of the functions involved.

### General Case

If $f, g, h$ have no special properties, the Dirichlet convolution can only be computed using its definition:

$$
h(n) = \sum_{k\ell = n}f(k)g(\ell).
$$

By iterating over $k$ and $\ell$, we can accumulate the contribution $f(k)g(\ell)$ into $h(k\ell)$. The complexity of this iteration is

$$
O\left(\sum_{k=1}^{n}\dfrac{n}{k}\right) = O(n\log n).
$$

The reference implementation is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Compute the Dirichlet convolution h = f * g.
    auto dirichlet_convolute(const std::vector<int>& f, const std::vector<int>& g) {
      int n = f.size() - 1;
      std::vector<int> h(n + 1);
      for (int k = 1; k <= n; ++k) {
        for (int d = 1; k * d <= n; ++d) {
          h[k * d] += f[k] * g[d];
        }
      }
      return h;
    }
    ```

### Convolution with a Multiplicative Function

If $g$ is a multiplicative function, we can use the Euler product to accelerate the computation of the Dirichlet convolution. Calculating $h$ is equivalent to calculating the coefficients of its Dirichlet generating function $H$. Since

$$
H(s) = F(s)G(s) = F(s)\prod_{p\in\mathbf P}G_p(s).
$$

where $G_p(s)$ is the factor in the Euler product decomposition of $G(s)$, which only contains coefficients at powers of $p$:

$$
G_p(s) = \sum_{p^k\le n}\dfrac{g(p^k)}{p^{ks}} = 1 + \dfrac{g(p)}{p^s} + \dfrac{g(p^2)}{p^{2s}} + \cdots.
$$

Then, starting from $F(s)$, we iterate over all primes $p$ not exceeding $n$ and multiply by $G_p(s)$ one by one to obtain the final result $H(s)$. When multiplying by $G_p(s)$, we can apply the brute-force iteration algorithm used in the general case. The total number of iterations is

$$
\sum_{p\in\mathbf P,~p\le n}\sum_{k=1}^{\infty}\left\lfloor\dfrac{n}{p^k}\right\rfloor \le \sum_{p\in\mathbf P,~p\le n}\dfrac{n}{p-1} \le \sum_{p\in\mathbf P,~p\le n}\dfrac{2n}{p} \in O(n\log\log n).
$$

The estimation of the complexity of the final step is consistent with the proof of the complexity of the [Sieve of Eratosthenes](./sieve.md#sieve-of-eratosthenes). Therefore, the time complexity of this algorithm is $O(n\log\log n)$.

The reference implementation is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Compute the Dirichlet convolution h = f * g.
    // Assume that g is multiplicative.
    auto dirichlet_convolute(const std::vector<int>& f, const std::vector<int>& g) {
      int n = f.size() - 1;
      std::vector<int> h(f);
      std::vector<bool> vis(n + 1);
      for (int i = 2; i <= n; ++i) {
        if (vis[i]) continue;
        // Reverse the order for in-place computation.
        for (int k = n / i * i; k; k -= i) {
          vis[k] = true;
          int d = k;
          while (true) {
            d /= i;
            h[k] += h[d] * g[k / d];
            if (d % i) break;
          }
        }
      }
      return h;
    }
    ```

In particular, when the multiplicative function $g$ is a completely multiplicative function or its Dirichlet inverse, such as when $g = 1$ or $g = \mu$, the algorithm can be further simplified. In these cases, the computation of the Dirichlet convolution $h = f\ast g$ can be performed using the [Dirichlet Prefix Sum/Difference](./mobius.md#dirichlet-prefix-sum) algorithm, which has a smaller constant factor, though the time complexity remains $O(n\log\log n)$.

### Case Where the Result is a Multiplicative Function

Finally, consider the case where $h$ is a multiplicative function. Specifically, when both $f$ and $g$ are multiplicative functions, $h=f \ast g$ is also a multiplicative function. To compute $h$, we only need to determine its values at prime powers, which can be done in $O(n)$ time using a [Linear Sieve](./sieve.md#linear-sieve). For values at prime powers $p^e$, we can compute $h(p^e)$ directly by brute force:

$$
h(p^e) = \sum_{i=0}^e f(p^i)g(p^{e-i}).
$$

The number of iterations required for these brute-force calculations is

$$
\begin{aligned}
\sum_{p\in\mathbf P,~p\le n}\sum_{e=1}^{\lfloor\log_p n\rfloor}(e+1) &\le \sum_{p\in\mathbf P,~p\le\sqrt{n}}2\lfloor\log_p n\rfloor^2 + \sum_{p\in\mathbf P,~\sqrt{n} < p\le n}2 \\
&\le 2\sqrt{n}(\log_2 n)^2 + 2n \in O(n).
\end{aligned}
$$

Therefore, the total time complexity of this algorithm is $O(n)$.

The reference implementation is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Compute the Dirichlet convolution h = f * g.
    // Assume that h is multiplicative.
    auto dirichlet_convolute(const std::vector<int>& f, const std::vector<int>& g) {
      int n = f.size() - 1;
      std::vector<int> h(n + 1), primes, rem(n + 1), lpf(n + 1);
      std::vector<bool> vis(n + 1);
      h[1] = 1;
      for (int x = 2; x <= n; ++x) {
        if (!vis[x]) {
          primes.push_back(x);
          rem[x] = 1;
          lpf[x] = x;
        }
        for (int p : primes) {
          if (x * p > n) break;
          vis[x * p] = true;
          rem[x * p] = x % p ? x : rem[x];
          lpf[x * p] = p;
          if (x % p == 0) break;
        }
        if (rem[x] == 1) {  // prime powers.
          for (int k = x; k; k /= lpf[x]) {
            h[x] += f[k] * g[x / k];
          }
        } else {  // other cases.
          h[x] = h[rem[x]] * h[x / rem[x]];
        }
      }
      return h;
    }
    ```

## References and Notes

-   [Dirichlet convolution - Wikipedia](https://en.wikipedia.org/wiki/Dirichlet_convolution)
-   [Dirichlet series - Wikipedia](https://en.wikipedia.org/wiki/Dirichlet_series)
-   [Euler product - Wikipedia](https://en.wikipedia.org/wiki/Euler_product)
-   [Bell series - Wikipedia](https://en.wikipedia.org/wiki/Bell_series)
-   [Dirichlet Convolution and Prefix Sums of Number-Theoretic Functions by maspy](https://maspypy.com/dirichlet-%e7%a9%8d%e3%81%a8%e3%80%81%e6%95%b0%e8%ab%96%e9%96%a2%e6%95%b0%e3%81%ae%e7%b4%af%e7%a9%8d%e5%92%8c)
-   [Du's Sieve (+ Bell Series + Powerful Numbers) by command\_block - Luogu](https://www.luogu.com.cn/article/ygfzawod)
