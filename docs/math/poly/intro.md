## Polynomials and Generating Functions

Manipulating polynomials with finite or infinite terms is an important topic in OI mathematics, especially in the context of generating functions.

Polynomial algorithms grounded in the [Fast Fourier Transform](./fft.md) empower algorithmic programming competitors to directly manipulate generating functions.

## Basic Concepts

For a summation $\sum a_nx^n$, if it consists of a finite number of terms, it is called a polynomial, denoted as $f(x)=\sum_{n=0}^m a_nx^n$.

A summation with countably infinite terms is called a series. In the summation $\sum_{n=0}^\infty a_nx^n$, where each term is a power function of a non-negative integer degree multiplied by a constant coefficient, this form of series is called a power series.

When studying polynomial arithmetic, simpler polynomials are considered first, and the concept of power series is used just for ease of understanding. In mathematical analysis, the convergence and divergence of power series are studied further.

For the general definitions of rings, fields, and their derived structures, refer to [Basic Concepts of Abstract Algebra](../algebra/basic.md).

For a general ring $R$, we define the **polynomial ring** $R[x]$ over $R$.

Each element $f$ is called a **polynomial** over $R$, which can be expressed as

$$
f=\left<f_0,f_1,f_2,\cdots,f_n\right>\quad(f_0,f_1,f_2,\cdots,f_n\in R)
$$

In other words, we define a polynomial directly as a sequence of coefficients. It can also be represented as

$$
f(x)=f_0+f_1x+f_2x^2+\cdots+f_nx^n
$$

Here we consider $x$ merely as a **formal symbol**, an identifier for the position of a coefficient.

If we also allow the existence of infinitely many terms, i.e.,

$$
f(x)=f_0+f_1x+f_2x^2+\cdots
$$

we obtain the **formal power series ring** $R[[x]]$. Each element $f$ in it is called a **formal power series**, hereinafter referred to as a power series.

### Degree of a Polynomial

For a polynomial $f(x)$, the degree of its highest-degree non-zero term is called the **degree** of the polynomial, denoted as $\operatorname{deg}{f}$.

### Polynomial Multiplication

The most core operation is the multiplication of two polynomials, i.e., given polynomials $f(x)$ and $g(x)$:

$$
\begin{alignedat}{3}
f(x)&=a_0+a_1x+\dots+a_nx^n\quad \quad &(1)\\
g(x)&=b_0+b_1x+\dots+b_mx^m\quad \quad &(2)
\end{alignedat}
$$

To compute the polynomial $Q(x)=f(x)\cdot g(x)$:

$$
\boxed {Q(x) = \sum \limits_ {i = 0} ^ n \sum \limits_ {j = 0 } ^ m a_i b_j x ^ {i + j}} = c_0 + c_1 x + \dots + c_ {n + m} x ^ {n + m}
$$

Multiplication of polynomials or power series satisfies associativity and distributes over addition. If $R$ is a commutative ring or a unital ring, multiplication correspondingly satisfies commutativity and has an identity element.

If there exists a $2^n$-th root of unity in $R$, the [Fast Fourier Transform](./fft.md) allows us to compute the product of two polynomials of degree $2^n$ in $O(n2^n)$ time instead of $O(2^{2n})$.

### Composition

Define the power of an element $f$ in $R[[x]]$ as

$$
f^1=f,f^k=f^{k-1}\times f
$$

Based on this, define the composition of elements $f, g \in R[[x]]$ as

$$
(f\circ g)(x)=f(g(x))=f_0+\sum_{k=1}^{+\infty}f_kg^k(x)
$$

We define $f\circ g$ to exist if and only if $f$ has a finite number of terms or $g_0=0$, avoiding the involvement of limits over $R$.

$\circ$ satisfies associativity (when both $(f\circ g)\circ h$ and $f\circ (g\circ h)$ exist) and does not satisfy commutativity. When $R$ is a unital ring, $\circ$ has an identity element $1\times x$.

Polynomial composition (and compositional inverse) can be solved in $\Theta(n\log^2 n)$ time, proposed by Yasunori Kinoshita and Libaitian in 2024; see [Formal Power Series Composition | Compositional Inverse](./comp-rev.md).

### Derivative

Although a general ring may not even have limits,  
we can still define the **formal derivative** of a formal power series as

$$
\left(\sum_{k=0}^{+\infty}f_kx^k\right)'=\sum_{k=1}^{+\infty}kf_kx^{k-1}
$$

where

$$
kf_k=\underbrace{f_k+f_k+\cdots+f_k}_{k \text{ copies of } f_k}
$$

The basic differentiation rules—the sum rule, product rule, and chain rule (where composition is allowed)—remain valid.

If division is permitted in $R$, the **formal indefinite integral** of a formal power series can be defined similarly.

### Multiplicative Inverse

According to the example

$$
\dfrac{1}{1-x}=1+x+x^2+\cdots
$$

we know that the reciprocal of a polynomial can be expanded into an infinite series. The reciprocal exists if and only if the constant term is non-zero, and the reciprocal will also have a non-zero constant term.

Therefore, we define: for a formal power series $f$, if $f_0\not=0$, its **multiplicative inverse** $f^{-1}$ is another formal power series satisfying

$$
f\times f^{-1}=f^{-1}\times f=1
$$

Expanding this equation using formal power series multiplication gives a recurrence relation for the coefficients of $f^{-1}$:

$$
f^{-1}_0=\dfrac{1}{f_0},f^{-1}_n=\dfrac{-1}{f_0}\sum_{k=0}^{n-1}f^{-1}_kf_{n-k}
$$

Directly computing the first $n$ terms using the recurrence relation takes $O(n^2)$ time, while [using FFT](./elementary-func.md#polynomial-multiplicative-inverse) yields an $O(n\log n)$ algorithm.

???+ note "Note"
    It is easy to find that the reciprocal of $f(x)$ is simply the infinite Maclaurin expansion (infinite Taylor expansion at $x=0$) of $\frac{1}{f(x)}$.

### Common Power Series Expansions

In mathematical analysis, a univariate function that is differentiable to a certain order at a point or on an interval can be expanded into a polynomial in the corresponding range, generally referred to as a Taylor expansion. If expanded at $0$, it is also called a Maclaurin expansion.

If it is infinitely differentiable, it can be expanded into a power series. The most common expansions are still those at $0$.

In complex analysis, some functions cannot be expanded into Taylor series at singularities, but can be expanded into Laurent series.

The following equations hold only when the power series converges, and do not hold when it diverges. Only the expansions are written here without discussing the convergence domains.

The basic expansions are the following two, for the exponential function and the power function:

$$
\mathrm{e}^x=1+x+\frac{1}{2!}x^2+\ldots+\frac{1}{n!}x^n+\ldots
$$

$$
(1+x)^a=1+ax+\frac{a(a-1)}{2!}x^2+\ldots+\frac{a(a-1)\ldots(a-n+1)}{n!}x^n+\ldots
$$

More expansions are often obtained by transforming the above two. For example, the sine and cosine functions are obtained by substituting complex numbers into the exponential function:

$$
\cos x=1-\frac{1}{2!}x^2+\frac{1}{4!}x^4+\ldots+\frac{(-1)^n}{(2n)!}x^{2n}+\ldots
$$

$$
\sin x=x-\frac{1}{3!}x^3+\frac{1}{5!}x^5+\ldots+\frac{(-1)^n}{(2n+1)!}x^{2n+1}+\ldots
$$

Logarithms, inverse tangents, and inverse sines are obtained via integration:

$$
\frac{1}{1+x}=1-x+x^2+\ldots+{(-1)}^n x^n+\ldots
$$

$$
\ln(1+x)=x-\frac{1}{2}x^2+\frac{1}{3}x^3+\ldots+\frac{{(-1)}^{n-1}}{n}x^n+\ldots
$$

$$
\frac{1}{1+x^2}=1-x^2+x^4+\ldots+{(-1)}^n x^{2n}+\ldots
$$

$$
\arctan x=x-\frac{1}{3}x^3+\frac{1}{5}x^5+\ldots+\frac{{(-1)}^{n}}{2n+1}x^{2n+1}+\ldots
$$

$$
\frac{1}{\sqrt{1+x}}=1-\frac{1}{2}x+\frac{3}{8}x^2+\ldots+{(-1)}^n\frac{(2n)!}{{(n!)}^2 4^n} x^{n}+\ldots
$$

$$
\frac{1}{\sqrt{1-x^2}}=1+\frac{1}{2}x^2+\frac{3}{8}x^4+\ldots+\frac{(2n)!}{{(n!)}^2 4^n} x^{2n}+\ldots
$$

$$
\arcsin x=x+\frac{1}{6}x^3+\frac{3}{40}x^5+\ldots+\frac{(2n)!}{{(n!)}^2(2n+1)4^n} x^{2n+1}+\ldots
$$

### Compositional Inverse

The **compositional inverse** is the generalization of the concept of an inverse function to the ring of formal power series.

For a formal power series $f$ satisfying $f_0=0$ and $f_1\not=0$, its compositional inverse is a formal power series $g$ satisfying $g(f(x))=f(g(x))=x$. By Lagrange inversion, for any integers $n, k$, we have

$$
n[x^n]f^k=k[x^{n-k}]\left(\dfrac{x}{g}\right)^n
$$

where $[x^k]f(x)$ denotes the coefficient of $x^k$ in $f(x)$.

### Polynomial Divisibility

For polynomials $f(x)$ and $g(x)$, if there exists a polynomial $h(x)$ such that:

$$
f(x)=g(x)h(x)
$$

then the polynomial $g(x)$ divides the polynomial $f(x)$.

Obviously, the polynomial $g(x)$ divides the polynomial $f(x)$ if and only if all roots of $g(x)$ are roots of $f(x)$, and their multiplicities in $g(x)$ do not exceed their corresponding multiplicities in $f(x)$.

### Remainder and Quotient of Polynomials

For polynomials $f(x)$ and $g(x)$, there exist **unique** $Q(x)$ and $R(x)$ satisfying:

$$
\begin{aligned}
    f(x) &= Q(x) g(x) + R(x) \\
    \operatorname{deg}{R} &< \operatorname{deg}{g}
\end{aligned}
$$

When $\operatorname{deg}{f} \ge \operatorname{deg}{g}$, we have $\operatorname{deg}{Q} = \operatorname{deg}{f} - \operatorname{deg}{g}$; otherwise, $Q(x) = 0$. We call $Q(x)$ the **quotient** of $f(x)$ divided by $g(x)$, and $R(x)$ the **remainder** of $f(x)$ divided by $g(x)$.

## Modular Polynomials

A modular polynomial is a quotient ring of a polynomial ring, obtained by dividing the polynomial ring by an equivalence relation of congruence.

In the division with remainder mentioned above, the polynomial $f(x)$ is congruent to its remainder $R(x)$ modulo the polynomial $g(x)$.

$$
f(x) \equiv R(x) \pmod{g(x)}
$$

This congruence also implies that for any root $x_0$ of the polynomial $g(x)$, substituting it into $f(x)$ and $R(x)$ yields the same point value. That is:

$$
f(x_0)=R(x_0)
$$

Furthermore, if the multiplicity of the root $x_0$ in the polynomial $g(x)$ is $k$ (i.e., $(x-x_0)^k$ divides $g(x)$), then for any integer $t$ such that $0 \le t < k$, we have:

$$
f^{t}(x_0)=R^{t}(x_0)
$$

The notation here represents the $t$-th derivative.

Modular polynomial congruence can be applied to power series. A power series with infinite terms can be congruent to a polynomial with finite terms modulo a specific polynomial. For example:

$$
1+x+x^2+x^3+\ldots \equiv 1+x+\ldots+x^{n-1} \pmod{x^n}
$$

Clearly, all remaining terms are divisible by $x^n$, so the operation modulo $x^n$ is equivalent to "truncation", truncating the infinite power series to its first $n$ terms and directly discarding higher-order information.

In certain cases, one can also modulo other polynomials, as explained below.

### Multi-Point Evaluation and Interpolation of Polynomials

**Polynomial multi-point evaluation** means given a polynomial $f(x)$ and $n$ points $x_{1}, x_{2}, \dots, x_{n}$, compute

$$
f(x_{1}), f(x_{2}), \dots, f(x_{n})
$$

**Polynomial interpolation** means given $n+1$ points

$$
(x_{0}, y_{0}), (x_{1}, y_{1}), \dots, (x_{n}, y_{n})
$$

find a polynomial $f(x)$ of degree at most $n$ such that all these $n+1$ points lie on $f(x)$.

The essence of these two operations is to convert a polynomial between its **coefficient representation** and **point-value representation**. Multi-point evaluation converts a polynomial's coefficient representation to its point-value representation, and interpolation converts its point-value representation to its coefficient representation.

???+ note "Note"
    From the perspective of power series, multi-point evaluation is equivalent to "compressing" the information of infinite terms into a finite number of point-value representations, thus losing some information, while interpolation is equivalent to restoring it to the coefficient representation of the corresponding degree.
    
    In programming, common evaluation and interpolation, such as the Discrete Fourier Transform (and its inverse), choose $n+1$ points each with a multiplicity of $1$ (i.e., pairwise distinct), avoiding the trouble of differentiation.
    
    This "compression" only guarantees consistency at the $n+1$ points. According to the explanation of modular polynomial congruence above, if a power series $f(x)$ is evaluated at points $x_0$ through $x_n$ and then interpolated to obtain a polynomial $R(x)$, let us construct the polynomial:
    
    $$
    g(x)=(x-x_0)\ldots(x-x_n)
    $$
    
    Then we have:
    
    $$
    f(x) \equiv R(x) \pmod{g(x)}
    $$
    
    Since the degree of $R(x)$ is strictly less than that of $g(x)$, the $R(x)$ found using evaluation and interpolation is precisely the remainder. Therefore, in this case, if the power series can be evaluated at the roots, it can be modulo the polynomial. A counterexample is:
    
    $$
    \frac{1}{1-x}=1+x+x^2+x^3+\ldots
    $$
    
    which cannot be evaluated at $x=1$, so the series $1+x+x^2+x^3+\ldots$ cannot be modulo the polynomial $x-1$.
    
    Since the value of any derivative of a power series at $0$ always exists, modulo $x^n$ can always be computed, which is consistent with the meaning of "truncation" mentioned above. The Discrete Fourier Transform (and its inverse) is equivalent to modulo the polynomial $x^n-1$.

### Factorization and Euclidean Algorithm

Many conclusions in elementary number theory can be generalized to polynomials.

Over the complex number field, by the fundamental theorem of algebra, for an $n$-degree polynomial $f$, the equation

$$
f(x)=0
$$

has exactly $n$ solutions (counting multiple roots with multiplicity).

Thus $f(x)$ can be uniquely factorized in the complex number field into the following form

$$
a(x-x_1)^{c_1}(x-x_2)^{c_2}\cdots(x-x_m)^{c_m}
$$

$$
c_1+c_2+\cdots+c_m=n,x_1,x_2,\cdots,x_m \text{ are pairwise distinct}
$$

By analogy with the greatest common divisor of positive integers, we can obtain the [**greatest common divisor**](../number-theory/gcd.md) (gcd) of polynomials. It can be solved using the Euclidean algorithm:

$$
\gcd(f,0)=f,\gcd(f,g)=\gcd(g,f\bmod g)
$$

This property can be generalized to a more general setting:

> For the polynomial ring $P[x]$ over any field $P$,  
> polynomials can be uniquely factorized, and the greatest common divisor can be computed using the Euclidean algorithm.
> Note that for polynomials over general rings, this conclusion does not necessarily hold.

When the Euclidean algorithm holds, the extended Euclidean algorithm can be used to find a particular solution $(P(x), Q(x))$ to the Diophantine equation

$$
f(x)P(x)+g(x)Q(x)=\gcd(f(x),g(x))
$$

and [Bézout's identity](../number-theory/bezouts.md) can be used to determine the solvability of the Diophantine equation

$$
f(x)P(x)+g(x)Q(x)=h(x)
$$

[HALF-GCD](https://loj.ac/p/172) allows us to compute polynomial Euclidean algorithm in $O(n\log^2 n)$ time.

### Multiplicative Inverse Modulo a Polynomial

Modulo a polynomial $h(x)$, a power series $f(x)$ sometimes has an inverse. The inverse is the remainder of the reciprocal of the power series $f(x)$ modulo the polynomial $h(x)$.

This definition is also equivalent to: for a polynomial $f(x)$, if there exists $g(x)$ satisfying

$$
\begin{aligned}
    f(x) g(x) & \equiv 1 \pmod{h(x)}
\end{aligned}
$$

then $g(x)$ is called the **inverse element** of $f(x)$ modulo $h(x)$. When polynomial Euclidean division is applicable, the inverse exists if and only if $\gcd(f,h)=1$.

The inverse modulo a polynomial $h(x)$ is always unique. If the degree of the polynomial $f(x)$ is also less than $h(x)$, then the resulting $g(x)$ and $f(x)$ are inverses of each other.

Considering the concept of "truncation", the inverse modulo $x^n$ is generally denoted as $f^{-1}(x)$, which is also the default concept of inverse used hereafter. Unless otherwise specified, the modulus of the inverse refers to $x^n$.

???+ note "Note"
    One question is whether various interpolation transforms can be used to directly solve for the "inverse", such as computing:
    
    $$
    IDFT\left(\frac{DFT(1)}{DFT(f(x))}\right)
    $$
    
    The answer is no, you cannot do this. According to the explanation above, the inverse found directly using the Discrete Fourier Transform (and its inverse) here is the inverse modulo the polynomial $x^n-1$, not the usual inverse modulo the polynomial $x^n$. Moreover, since the original polynomial may be $0$ at various point values, this computation may not be feasible.

## Generating Functions

A generating function is a formal power series whose coefficients of each term provide information about a sequence.

There are many different types of generating functions, but most can be expressed in a single form:

$$
F(x)=\sum_n a_nk_n(x)
$$

where $k_n(x)$ is called the kernel function. Different kernel functions lead to different generating functions, possessing different properties. For example:

1. Ordinary generating function: $k_n(x)=x^n$.
2. Exponential generating function: $k_n(x)=\dfrac{x^n}{n!}$.
3. [Dirichlet generating function](../number-theory/dirichlet.md#dirichlet-generating-function): $k_n(x)=\dfrac{1}{n^x}$.

## References and Further Reading

-   [**Picks's Blog**](https://picks.logdown.com)
-   [**Miskcoo's Space**](https://blog.miskcoo.com)
-   [**Polynomial ring - Wikipedia**](https://en.wikipedia.org/wiki/Polynomial_ring)
-   [**Formal power series - Wikipedia**](https://en.wikipedia.org/wiki/Formal_power_series#The_ring_of_formal_power_series)
-   *Theoretical Framework for Generating Function Computation in Informatics Olympiads*
