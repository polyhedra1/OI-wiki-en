author: iamtwz, aofall, CCXXXI, CoelacanthusHex, Great-designer, Marcythm, Persdre, shuzhouliu, Tiphereth-A, Xeonacid

## Definition

???+ abstract "Congruence Equation"
    For a positive integer $m$ and a univariate polynomial with integer coefficients $f(x)=\sum_{i=0}^n a_ix^i$, where the unknown $x\in\mathbf{Z}_m$, an equation of the form
    
    $$
    f(x)\equiv 0\pmod m\tag{1}
    $$
    
    is called a univariate **Congruence Equation** modulo $m$ for the unknown $x$.
    
    If $a_n\not\equiv 0\pmod m$, it is called an $n$-th degree congruence equation.
    
    Systems of congruence equations can be defined similarly.

For content regarding linear congruence equations and systems of equations, please refer to [Linear Congruence Equations](./linear-equation.md) and the [Chinese Remainder Theorem](./crt.md).

This article first investigates the solvability and the structure of the solution set of congruence equations, followed by a brief introduction to methods for solving higher-degree congruence equations.

From the [Chinese Remainder Theorem](./crt.md), we know that solving a congruence equation modulo a composite number $m$ can be reduced to solving it modulo prime powers. Therefore, the following sections only introduce the relevant theory for congruence equations modulo prime powers and modulo primes.

## Congruence Equations Modulo Prime Powers

Assume the modulus is $m=p^e~(p\in\mathbf{P},~e\in\mathbf{Z}_{>1})$.

Note that if $x_0$ is a solution to the equation

$$
f(x)\equiv 0\pmod{p^e}
$$

then $x_0$ is also a solution to the equation

$$
f(x)\equiv 0\pmod{p^{e-1}}
$$

This inspires us to attempt to construct solutions for higher power moduli using solutions from lower power moduli. We have the following theorem:

???+ note "Theorem 1 (Hensel's Lemma)"
    For a prime $p$ and an integer $e>1$, take a polynomial with integer coefficients $f(x)=\sum_{i=0}^na_ix^i~(p^e\nmid a_n)$, and let $f'(x)=\sum_{i=1}^nia_ix^{i-1}$ be its derivative. Let $x_0$ be a solution to the equation
    
    $$
    f(x)\equiv 0\pmod{p^{e-1}}\tag{2}
    $$
    
    Then:
    
    1.  If $f'(x_0)\not\equiv 0\pmod p$, there exists an integer $t$ such that
    
        $$
        x=x_0+p^{e-1}t \tag{3}
        $$
    
        is a solution to the equation
    
        $$
        f(x)\equiv 0\pmod{p^e} \tag{4}
        $$
    
    2.  If $f'(x_0)\equiv 0\pmod p$ and $f(x_0)\equiv 0\pmod{p^e}$, then for $t=0,1,\dots,p-1$, the $x$ determined by equation $(3)$ are all solutions to equation $(4)$.
    3.  If $f'(x_0)\equiv 0\pmod p$ and $f(x_0)\not\equiv 0\pmod{p^e}$, then no solution to equation $(4)$ can be constructed from equation $(3)$.

???+ note "Proof"
    Assume equation $(3)$ is a solution to equation $(4)$, i.e.,
    
    $$
    f(x_0+p^{e-1}t)\equiv 0\pmod{p^e}
    $$
    
    After rearranging, we get
    
    $$
    f(x_0)+p^{e-1}tf'(x_0)\equiv 0\pmod{p^e}
    $$
    
    Thus
    
    $$
    tf'(x_0)\equiv -\frac{f(x_0)}{p^{e-1}}\pmod p\tag{5}
    $$
    
    1.  If $f'(x_0)\not\equiv 0\pmod p$, the equation $(5)$ in $t$ has a unique solution $t_0$. Substituting this into equation $(3)$ verifies it as a solution to equation $(4)$.
    2.  If $f'(x_0)\equiv 0\pmod p$ and $f(x_0)\equiv 0\pmod{p^e}$, then any $t$ satisfies equation $(5)$. Substituting these into equation $(3)$ verifies they are all solutions to equation $(4)$.
    3.  If $f'(x_0)\equiv 0\pmod p$ and $f(x_0)\not\equiv 0\pmod{p^e}$, then equation $(5)$ has no solution, and thus no solution to equation $(4)$ can be constructed from equation $(3)$.

Consequently, we have the corollary:

???+ note "Corollary 1"
    For $p, e, f(x), x_0$ in Theorem 1:
    
    1.  If $s$ is a solution to $f(x)\equiv 0\pmod p$ and $f'(s)\not\equiv 0\pmod p$, then there exists $x_s\in\mathbf{Z}_{p^e}$ with $x_s\equiv s\pmod p$ such that $x_s$ is a solution to equation $(4)$.
    2.  If the equations $f(x)\equiv 0\pmod p$ and $f'(x)\equiv 0\pmod p$ have no common solutions, then equation $(4)$ and the equation $f(x)\equiv 0\pmod p$ have the same number of solutions.

Thus, we can reduce congruence equations modulo prime powers to the case of congruence equations modulo primes.

## Congruence Equations Modulo Primes

Let $p\in\mathbf{P}$, and $f(x)=\sum_{i=0}^na_ix^i$ be a polynomial with integer coefficients, where $p\nmid a_n$ and $x\in\mathbf{Z}_p$.

???+ note "Theorem 2"
    If the equation
    
    $$
    f(x)\equiv 0\pmod p\tag{6}
    $$
    
    has $k$ distinct solutions $x_1,x_2,\dots,x_k~(k\leq n)$, then
    
    $$
    f(x)\equiv g(x)\prod_{i=1}^k(x-x_i)\pmod p,
    $$
    
    where $\deg g=n-k$ and $[x^{n-k}]g(x)=a_n$.

???+ note "Proof"
    Apply mathematical induction on $k$.
    
    -   When $k=1$, perform polynomial division with remainder to get $f(x)=(x-x_1)g(x)+r$, where $r\in\mathbf{Z}$.
    
        From $f(x_1)\equiv 0\pmod p$, we know $r\equiv 0\pmod p$, thus $f(x)\equiv(x-x_1)g(x)\pmod p$.
    -   Assume the proposition holds for $k-1$ ($k>1$). Now suppose $f(x)$ has $k$ distinct solutions $x_1,x_2,\dots,x_k$. Then $f(x)\equiv(x-x_1)h(x)\pmod p$, and further
    
        $$
        (\forall i=2,3,\dots,k),~~0\equiv f(x_i)\equiv (x_i-x_1)h(x_i)\pmod p
        $$
    
        Thus $h(x)$ has $k-1$ distinct solutions $x_2,x_3,\dots,x_k$. By the inductive hypothesis,
    
        $$
        h(x)\equiv g(x)\prod_{i=2}^k(x-x_i)\pmod p
        $$
    
        where $\deg g=n-k$ and $[x^{n-k}]g(x)=a_n$.
    
        The proposition is thus proven.

???+ note "Corollary 2"
    For a prime $p$:
    
    -   $(\forall x\in\mathbf{Z}),~~x^{p-1}-1 \equiv \prod_{i=1}^{p-1}(x-i)\pmod p$.
    -   ([Wilson's Theorem](./factorial.md#wilsons-theorem)) $(p-1)! \equiv -1 \pmod p$.

???+ note "Theorem 3 (Lagrange's Theorem)"
    Equation $(6)$ has at most $n$ distinct solutions.

???+ note "Proof"
    Suppose $f(x)$ has $n+1$ distinct solutions $x_1,x_2,\dots,x_{n+1}$. By Theorem 2, for $x_1,x_2,\dots,x_n$:
    
    $$
    f(x)\equiv a_n\prod_{i=1}^n(x-x_i)\pmod p
    $$
    
    Let $x=x_{n+1}$, then
    
    $$
    0\equiv f(x_{n+1})\equiv a_n\prod_{i=1}^n(x_{n+1}-x_i)\pmod p
    $$
    
    The right side is clearly not a multiple of $p$, so the assumption is contradictory.

???+ note "Corollary 3"
    If the number of solutions to the congruence equation $\sum_{i=0}^nb_ix^i\equiv 0\pmod p$ is greater than $n$, then
    
    $$
    (\forall i=0,1,\dots,n),~~p\mid b_i.
    $$

???+ note "Theorem 4"
    If the number of solutions to equation $(6)$ is not $p$, there must exist a polynomial $r(x)$ with integer coefficients such that $\deg r < p$, and the solution sets of $f(x)\equiv 0\pmod p$ and $r(x)\equiv 0\pmod p$ are identical.

???+ note "Proof"
    Assume $n\geq p$. Perform polynomial division with remainder on $f(x)$:
    
    $$
    f(x)=g(x)\left(x^p-x\right)+r(x)
    $$
    
    where $\deg r < p$.
    
    By [Fermat's Little Theorem](./fermat.md), for any integer $x$, $x^p\equiv x\pmod p$, thus:
    
    -   If $r(x)\equiv 0\pmod p$, then by Corollary 2, $f(x)$ has $p$ distinct solutions.
    -   If $r(x)\not\equiv 0\pmod p$, then since $f(x)\equiv r(x)\pmod p$, $f(x)$ and $r(x)$ have the same solution set.

This theorem can be used to reduce the degree of congruence equations.

???+ note "Theorem 5"
    Let $n\leq p$. The equation
    
    $$
    x^n+\sum_{i=0}^{n-1}a_ix^i\equiv 0\pmod p\tag{7}
    $$
    
    has $n$ solutions if and only if there exist polynomials with integer coefficients $q(x)$ and $r(x)~(\deg r < n)$ such that
    
    $$
    x^p-x=f(x)q(x)+pr(x). \tag{8}
    $$

???+ note "Proof"
    -   Necessity: By polynomial division, there exist polynomials with integer coefficients $q(x)$ and $r_1(x)~(\deg r_1 < n)$ such that
    
        $$
        x^p-x=f(x)q(x)+r_1(x).
        $$
    
        If equation $(7)$ has $n$ solutions, then $r_1\equiv 0\pmod p$ also has $n$ identical solutions. By Corollary 3, there exists a polynomial $r(x)$ such that $r_1(x)=pr(x)$, proving the proposition.
    -   Sufficiency: If equation $(8)$ holds, then by [Fermat's Little Theorem](./fermat.md), for any integer $x$,
    
        $$
        0\equiv x^p-x\equiv f(x)q(x)\pmod p.
        $$
    
        That is, the equation $f(x)q(x)\equiv 0\pmod p$ has $p$ solutions.
    
        Let the number of solutions to equation $(7)$ be $s$. By Lagrange's Theorem, $s\leq n$.
    
        Since $\deg q=p-n$, by Lagrange's Theorem, the number of solutions to $q(x)\equiv 0\pmod p$ is at most $p-n$. The solution set of $f(x)q(x)\equiv 0\pmod p$ is the union of the solution sets of $f(x)\equiv 0\pmod p$ and $q(x)\equiv 0\pmod p$, so $s+(p-n)\geq p$, which implies $s\geq n$.
    
        Therefore, $s=n$.

For non-monic polynomials, since $\mathbf{Z}_p$ is a field, they can be converted into monic polynomials, making this theorem applicable.

???+ note "Theorem 6"
    Let $n\mid p-1$ and $p\nmid a$. The equation
    
    $$
    x^n\equiv a\pmod p\tag{9}
    $$
    
    has solutions if and only if
    
    $$
    a^{\frac{p-1}{n}}\equiv 1\pmod p.
    $$
    
    Furthermore, if $(9)$ has solutions, the number of solutions is $n$.

???+ note "Note"
    For the specific structure of the solution set of equation $(9)$, see [k-th Residue](./residue.md).

???+ note "Proof"
    -   Necessity: If equation $(9)$ has a solution $x_0$, then
    
        $$
        a^{\frac{p-1}{n}}\equiv {\left(x_0^n\right)}^{\frac{p-1}{n}}\equiv 1\pmod p
        $$
    -   Sufficiency: If $a^{\frac{p-1}{n}}\equiv 1\pmod p$, then
    
        $$
        \begin{aligned}
            x^p-x&=x\left(x^{p-1}-1\right)\\
            &=x\left(\left(x^n\right)^{\frac{p-1}{n}}-a^{\frac{p-1}{n}}+a^{\frac{p-1}{n}}-1\right)\\
            &=\left(x^n-a\right)P(x)+x\left(a^{\frac{p-1}{n}}-1\right)\\
        \end{aligned}
        $$
    
        where $P(x)$ is some polynomial with integer coefficients. Thus, by Theorem 5, equation $(9)$ has $n$ solutions.

## Methods for Solving Higher-Degree Congruence Equations (Systems)

First, we can use the [Chinese Remainder Theorem](./crt.md) to convert the solution of **systems of congruence equations** into the solution of **congruence equations**, and to convert the solution of congruence equations modulo a **composite number** $m$ into the solution of congruence equations modulo **prime powers**. Then, we use [Theorem 1](#congruence-equations-modulo-prime-powers) to convert the solution of congruence equations modulo **prime powers** into the solution of congruence equations modulo **primes**.

Combined with the theorems for congruence equations modulo primes, we only need to consider the method for solving:

$$
x^n+\sum_{i=0}^{n-1}a_ix^i\equiv 0\pmod p
$$

where $p$ is a prime and $n<p$.

By substituting $x$ with $x-\dfrac{a_{n-1}}{n}$, we can eliminate the $x^{n-1}$ term, so we only need to consider the method for solving:

$$
x^n+\sum_{i=0}^{n-2}a_ix^i\equiv 0\pmod p\tag{10}
$$

where $p$ is a prime and $n<p$.

-   If $n=1$, see [Linear Congruence Equations](./linear-equation.md).
-   If $n=2$, see [Quadratic Residue](./quad-residue.md).
-   If equation $(10)$ can be transformed into

    $$
    x^n\equiv a\pmod p,
    $$

    then see [k-th Residue](./residue.md).

## References

1.  [Congruence Equation -- from Wolfram MathWorld](https://mathworld.wolfram.com/CongruenceEquation.html)
2.  [Lagrange's theorem (number theory) - Wikipedia](https://en.wikipedia.org/wiki/Lagrange%27s_theorem_%28number_theory%29)
3.  Pan Chengdong, Pan Chengbiao. Elementary Number Theory.
4.  Feng Keqin. Elementary Number Theory and Its Applications.
5.  Min Sihe, Yan Shijian. Elementary Number Theory.
