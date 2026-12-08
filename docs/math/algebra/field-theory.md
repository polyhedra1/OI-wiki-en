Prerequisites: [Basic Concepts of Abstract Algebra](./basic.md), [Group Theory](./group-theory.md), [Ring Theory](./ring-theory.md)

## Introduction

**Field theory** is the study of fields.

The field theory discussed in this article primarily concerns the theory of field extensions. A field is an algebraic structure closed under addition, subtraction, multiplication, and division. In competitive programming, we often perform operations modulo a prime $p$, which is equivalent to working in the finite field $\mathbf F_p$. Similar to the case of the real number field $\mathbf R$, some problems are more conveniently solved in a larger field (such as the complex number field $\mathbf C$), for example, using [Fast Fourier Transform](../poly/fft.md) to accelerate the multiplication of polynomials with real coefficients. Similar operations can be performed for finite fields. Most readers are relatively unfamiliar with extensions of finite fields; therefore, understanding the theory of extensions over general fields is beneficial. At the end of this article, some algorithmic applications requiring extensions of finite fields are provided, along with a brief discussion on extensions over integer rings, which may be needed in some applications.

Closely related to field theory is Galois theory. It relates field extensions to their automorphism groups, allowing the use of group-theoretic tools to understand the properties of field extensions. Although this theory is often a core component of relevant algebra courses, it is far removed from the content of competitive programming, so this article will not cover it in detail. Interested readers should consult relevant professional textbooks.

???+ info "Notation"
    When no ambiguity arises, this article may omit the multiplication symbols for rings and fields, and will write the ring $(R, +, \cdot)$ as ring $R$, and the field $(F, +, \cdot)$ as field $F$. The additive identity of a ring or field is called the zero element, and the multiplicative identity is called the unity (or identity element). Furthermore, $p$ in this article always denotes a prime number, and $q$ always denotes a prime power, which can be written as $p^n$, where $n$ is a positive integer.

## Field Extensions

Similar to the cases of groups and rings, one can establish the concepts of subfields and field homomorphisms.

???+ abstract "Subfield"
    For a field $F$, if its subring $E$ is also a field, then $E$ is called a **subfield** of $F$.

Among these, regardless of how the definitions of rings and subrings handle the unity, the subfield $E$ must contain the unity of the field $F$[^subfield-one].

???+ abstract "Field Homomorphism"
    A ring homomorphism $\varphi: F \rightarrow E$ from field $F$ to field $E$ is also called a **field homomorphism**.

??? info "Handling of Unity in Field Homomorphisms"
    If the definition differs from this article, where ring homomorphisms are required to map the unity to the unity, then field homomorphisms naturally also require the unity to be mapped to the unity. Otherwise, the unity might also be mapped to the zero element.

Since fields have only trivial ideals, a field homomorphism either maps the entire field to the zero element or must be an embedding. This implies that the discussion of field homomorphisms can be reduced to the discussion of subfields.

In the case of fields, smaller fields are often more familiar, so one usually takes the subfield as a base point to examine larger fields. This is the concept of field extension.

???+ abstract "Field Extension"
    For a field $F$, if $F$ is a subfield of $E$, then the field $E$ is called an **extension** of the field $F$, denoted as $E/F$.

???+ info "Notation for Field Extensions"
    Although the notation is formally identical, the concept of field extension is unrelated to quotient rings and should not be confused.

???+ example "Example"
    The complex number field $\mathbf C$ is an extension of the real number field $\mathbf R$, and the real number field $\mathbf R$ is an extension of the rational number field $\mathbf Q$.

### Degree of a Field Extension

For a field extension $E/F$, the field $E$ is always a [vector space](../linear-algebra/vector-space.md) over the field $F$. The dimension of this vector space is the degree of the field extension.

???+ abstract "Degree of a Field Extension"
    The **degree** of a field extension $E/F$ is the dimension of $E$ viewed as a vector space over the field $F$, i.e., $\dim_F(E)$, denoted as $[E:F]$. If the degree of the field extension is finite, the extension is called a **finite extension**; otherwise, it is called an **infinite extension**.

???+ example "Example"
    The degree of the field extension $\mathbf C/\mathbf R$, denoted $[\mathbf C:\mathbf R]$, is $2$, so it is a finite extension. The field extension $\mathbf R/\mathbf Q$ is an infinite extension.

The degree of field extensions satisfies the multiplicative property.

???+ note "Theorem"
    Let $F \subseteq K \subseteq E$ be fields. Then the degrees of these extensions satisfy $[E:F] = [E:K][K:F]$.
    
    ??? note "Proof"
        For the case where the degree is infinite, this is trivial; otherwise, if $\{\alpha_i\}$ is a basis for $E$ as a vector space over $K$, and $\{\beta_j\}$ is a basis for $K$ as a vector space over $F$, then one can verify that $\{\alpha_i\beta_j\}$ is a basis for $E$ as a vector space over $F$.

This article primarily discusses finite extensions of fields.

### Characteristic of a Field

A natural starting point for studying field extensions is the smallest subfield containing the unity of $F$, also known as the **prime subfield** of $F$.

The structure of the prime subfield is uniquely determined by the properties of the field's unity. The characteristic of a field summarizes these properties.

???+ abstract "Characteristic of a Field"
    The **characteristic** of a field $F$ is the smallest positive integer $n$ such that $n \cdot 1 = 0$; if no such $n$ exists, the characteristic of $F$ is said to be $0$. Here, $n \cdot 1$ refers to the sum of $n$ copies of the unity $1$. If the characteristic of $F$ is not $0$, then $F$ is said to be of **finite characteristic**.

The characteristic of a field can be understood through ring homomorphisms. The integer ring $\mathbf Z$ is a closed structure obtained by starting from $0$ and $1$ and repeatedly applying addition, subtraction, and multiplication. It can be viewed as a "prototype," and every ring containing a unity should "inherit" part of the structure of the integer ring[^initial-object-ring]. Therefore, for a field $F$, one can examine the ring homomorphism $\varphi: \mathbf Z \rightarrow F$ with the requirement $\varphi(1) = 1$. Such a ring homomorphism is uniquely determined; it maps $n \in \mathbf N_+$ to $n \cdot 1$, i.e., the sum of $n$ copies of the unity $1$. The image of this homomorphism, $\varphi(\mathbf Z)$, is embedded in $F$, and since it contains the unity, is commutative, and has no zero divisors, it is an integral domain. Thus, the kernel $\ker\varphi$ must be a prime ideal. The prime ideals of the integer ring $\mathbf Z$ are of the form $(n)$, where $n=0$ or $n$ is a prime number. The $n$ obtained this way is the characteristic of the field.

The characteristic of a field determines the structure of its prime subfield:

1.  When the characteristic is $0$, the homomorphism $\varphi$ is injective, and the integer ring $\mathbf Z$ is embedded in $F$. The rational number field $\mathbf Q$, as the smallest field containing the integer ring, must also be embedded in $F$; it is the prime subfield of $F$.
2.  When the characteristic is a prime $p$, the image of the homomorphism $\varphi$, $\mathbf Z/p\mathbf Z$, is embedded in $F$. In this case, $\mathbf Z/p\mathbf Z$ is already a field, denoted as $\mathbf F_p$, which is the prime subfield of $F$.

These discussions lead to the following conclusion:

???+ note "Theorem"
    The characteristic of a field $F$ can only be $0$ or a prime $p$. A field with characteristic $0$ has $\mathbf Q$ as its prime subfield, and a field with characteristic $p$ has $\mathbf F_p$ as its prime subfield.

The $\mathbf Q$ and $\mathbf F_p$ in the theorem are also called **prime fields**, i.e., fields whose only subfield is themselves. Finite fields must have finite characteristic, as a field of characteristic $0$ contains at least the subfield $\mathbf Q$.

Fields of finite characteristic and fields of zero characteristic often have different properties. For example, fields of finite characteristic have the following properties:

???+ note "Theorem"
    Let the characteristic of $F$ be $p$. Then:
    
    1.  In the additive group of $F$, the order of every non-zero element is $p$, i.e., $px = 0$ for all $x \in F$;
    2.  The "freshman's dream": $(x+y)^p = x^p + y^p$ for all $x, y \in F$. Furthermore, the map $x \mapsto x^p$ is an injective endomorphism on $F$, called the **Frobenius endomorphism**.
    
    ??? note "Proof"
        For the first property, simply note that $px = (p \cdot 1)x = 0 \cdot x = 0$. For the second property, note that in the binomial expansion of $(x+y)^p$, all coefficients except those of $x^p$ and $y^p$ are multiples of $p$; thus, by the first property, $(x+y)^p = x^p + y^p$. To verify that $x \mapsto x^p$ is an endomorphism, one only needs to verify $(xy)^p = x^p y^p$, which holds because field multiplication is commutative. Finally, a ring homomorphism between fields that maps unity to unity must be injective.

Of course, for finite fields, the Frobenius endomorphism must also be surjective, making it an automorphism of the field.

[^subfield-one]: In some definitions of subrings, the unity is not required to be preserved, but for subfields, the unity of the subfield must coincide with the unity of the parent field.
[^initial-object-ring]: The integer ring $\mathbf Z$ is the initial object in the category of rings with unity.

### Simple Extensions

Similar to the extension of the real field to the complex field, many extensions can be completed by adding extra elements to a field and specifying their operational properties. In the general case, to avoid the trouble caused by specifying operational properties, we might as well consider the case in a field extension $E/F$ where elements from $E\setminus F$ are adjoined to $F$. In this scenario, the rules for operations between these extra elements and elements of the field $F$ are already determined within the larger field $E$.

???+ abstract "Field Extension Generated by a Subset"
    Let $E/F$ be a field extension and $S\subseteq E$. The **extension generated by $S$ over $F$** is the smallest subfield of $E$ that contains both $F$ and $S$, denoted by $F(S)$.

The simplest case is, of course, when the set $S$ contains very few elements.

???+ abstract "Finitely Generated Extension"
    Let $E/F$ be a field extension. If there exists a finite set $S=\{\alpha_1,\cdots,\alpha_n\}\subseteq E$ such that $E=F(S)$, then $E$ is called a **finitely generated extension** of $F$, also denoted as $F(\alpha_1,\cdots,\alpha_n)$.

???+ abstract "Simple Extension"
    Let $E/F$ be a field extension. If there exists $\alpha\in E$ such that $E=F(\alpha)$, then the field $E$ is called a **simple extension** of $F$. The element $\alpha$ is called the **primitive element** of this simple extension.

???+ example "Examples"
    These examples are obtained by adding elements from $\mathbf C$ to $\mathbf Q$.
    
    1.  For a square-free integer $D\neq 0,1$, the quadratic field $\mathbf Q(\sqrt D)$ is a simple extension obtained by adding $\sqrt D\in\mathbf C\setminus\mathbf Q$ to the field $\mathbf Q$. Its extension degree is $2$, because $\{1,\sqrt D\}$ forms a basis.
    2.  The field $\mathbf Q(\sqrt 2,\sqrt 3)$ is an extension obtained by adding $\sqrt 2$ and $\sqrt 3$ to $\mathbf Q$. Naturally, $\mathbf Q(\sqrt 2,\sqrt 3)=\mathbf Q(\sqrt 2)(\sqrt 3)=\mathbf Q(\sqrt 3)(\sqrt 2)$, meaning the final extension is independent of the order and method of element addition. This is also a simple extension because $\mathbf Q(\sqrt 2,\sqrt 3)=\mathbf Q(\sqrt 2+\sqrt 3)$. Its extension degree is $4$, because $\{1,\sqrt 2,\sqrt 3,\sqrt 6\}$ forms a basis.
    3.  The field $\mathbf Q(\pi)$ is also a simple extension, where $\pi$ is the circle constant. It is an infinite extension because $\mathbf Q[\pi]\subseteq \mathbf Q(\pi)$ already has a basis $\{1,\pi,\pi^2,\cdots\}$.
    4.  Finitely generated extensions are not necessarily simple extensions. For example, let $x,y$ be two indeterminates; then the rational function field $\mathbf Q(x,y)$ is a finitely generated extension of $\mathbf Q$, but its transcendence degree is $2$, so it is not a simple extension.

These examples show that the properties of simple extensions can vary drastically, depending on the nature of the added elements.

### Algebraic Extensions

To analyze all possible situations that may arise when adding elements to a field, we can imitate the previous discussion on field characteristics and examine the ring homomorphism from the polynomial ring $F[x]$ to the extension $E/F$. Here, $F[x]$ plays the role of the integer ring $\mathbf Z$ from earlier: it is the "prototype" of a structure that is closed under addition, subtraction, and multiplication after adding an indeterminate $x$ to the field $F$ [^polynomial-universal].

Let the ring homomorphism $\varphi:F[x]\rightarrow E$ satisfy the condition that $\varphi$ restricted to $F$ is the identity map, and $\varphi(x)=\alpha$, mapping the indeterminate to some element in the extension $E$. Since the image $\varphi(F[x])=F[\alpha]$ must be an integral domain, the kernel of the homomorphism $\ker\varphi$ must be a prime ideal of the polynomial ring $F[x]$. A polynomial ring over a field is a Principal Ideal Domain (PID), so it must have the form $(f(x))$, where $f(x)=0$ or $f(x)$ is an irreducible element in $F[x]$. We discuss this as follows:

1.  When the kernel of the homomorphism $\ker\varphi=\{0\}$, the polynomial ring $F[x]$ embeds into $E$, and its image $F[\alpha]$ is an integral domain. Therefore, the smallest field in $E$ containing both $F$ and $\alpha$ is the fraction field of $F[\alpha]$, i.e., $F(\alpha)$. This notation can be interpreted either as the result of substituting $\alpha$ for the indeterminate in the rational function field $F(x)$, or as the simple extension generated by $\alpha$ over the field $F$: these two interpretations yield the same result in this context.

2.  When the kernel of the homomorphism $\ker\varphi=(f(x))$, and $f(x)$ is an irreducible element, then $\varphi(f(x))=f(\alpha)=0$ holds, meaning $\alpha\in E$ is a root of the polynomial $f(x)$ over $F$. Since $F$ is a field, we may assume $f(x)$ is a monic polynomial. In this case, the image of the homomorphism $\varphi$ is the field $F(\alpha)$, thus:

    $$
    F[x]/(f(x))\cong F(\alpha).
    $$

    This can be further divided into two cases:

    1.  If $f(x)$ is a linear polynomial, i.e., $f(x)=x-\alpha$, then $\alpha\in F$, so the extension $F(\alpha)=F$ is trivial.
    2.  In other cases, $f(x)$ is an irreducible polynomial of degree greater than one, and $\alpha\in E\setminus F$. In this case, the image $F[\alpha]$ is already a field containing $F$ and $\alpha$; therefore, it is $F(\alpha)$, the extension generated by $\alpha$ over $F$, and $F(\alpha)\supset F$ is non-trivial.

These discussions inspire the following definitions:

???+ abstract "Algebraic and Transcendental Elements"
    For an extension $E/F$, if an element $\alpha\in E$ is a root of some non-zero polynomial $f(x)$ over $F$, then $\alpha$ is called an **algebraic element** over $F$; otherwise, the element $\alpha$ is called a **transcendental element** over $F$.

???+ abstract "Minimal Polynomial"
    For an algebraic element $\alpha$ over a field $F$, the monic polynomial $f(x)$ of minimal degree that has $\alpha$ as a root is called its **minimal polynomial**.

The minimal polynomial here is the irreducible polynomial $f(x)$ from the analysis above. Of course, one can also directly prove that minimal polynomials are always irreducible. The minimality of the minimal polynomial $f(x)$ implies that any polynomial over the field $F$ that has $\alpha$ as a root must be divisible by $f(x)$.

???+ example "Examples"
    1.  $\sqrt 2$ is an algebraic element over $\mathbf Q$, and its minimal polynomial is $x^2-2$.
    2.  $\sqrt 2$ is an algebraic element over $\mathbf R$, and its minimal polynomial is $x-\sqrt 2$.
    3.  $\pi$ is a transcendental element over $\mathbf Q$.
    4.  In general, algebraic elements over $\mathbf Q$ are called **algebraic numbers**, while transcendental elements are called **transcendental numbers**. Specifically, if the minimal polynomial of an algebraic number has integer coefficients, it is called an **algebraic integer**. The set of all algebraic integers in an algebraic extension forms a ring. For example, the algebraic integers in the quadratic field $\mathbf Q(\sqrt{D})$ form the ring of quadratic integers $\mathbf Z[\omega]$. See the [Ring of Quadratic Integers](./ring-theory.md#example-quadratic-integer-rings) page for the meaning of the notation here.

???+ abstract "Algebraic and Transcendental Extensions"
    For an extension $E/F$, if every element of the field $E$ is an algebraic element over $F$, then the field $E$ is called an **algebraic extension** of $F$; otherwise, the field $E$ is called a **transcendental extension** of $F$.

The results of simple extensions can be divided into two categories based on the nature of the added element. When the added element is transcendental, the simple extension is always isomorphic to the rational function field. In this case, there is no possibility of further simplification. However, when the added element is algebraic, the simple extension is actually $F[\alpha]$, which is the result of directly replacing the indeterminate $x$ in the polynomial ring $F[x]$ with $\alpha$. From an elementary perspective, compared to the transcendental case, elements in the extension field here do not necessarily have denominators; this means that a process similar to "rationalizing the denominator" in elementary arithmetic is always feasible in simple algebraic extensions. Since the extension fields involved in competitive programming are primarily simple algebraic extensions, the next section will discuss their computation in more detail.

The importance of simple algebraic extensions is also reflected in the following theorem:

???+ note "Theorem"
    A field extension is a finite extension if and only if it is a finitely generated algebraic extension.
    
    ??? note "Proof"
        Let $F$ be a field and $E=F(\alpha_1,\cdots,\alpha_n)$ be a finitely generated algebraic extension over the field, meaning all $\alpha_i$ are algebraic elements over $F$. Let $E_i=F(\alpha_1,\cdots,\alpha_i)$, where $E_0=F$ and $E_n=E$. Note that $\alpha_i$ must be an algebraic element over $E_{i-1}$ because the minimal polynomial of $\alpha_i$ over $F$ is also a polynomial over $E_{i-1}$; furthermore, the degree of the minimal polynomial of $\alpha_i$ over $E_{i-1}$ cannot exceed the degree of the minimal polynomial of $\alpha_i$ over $F$. Thus, $[E_i:E_{i-1}]$ must be finite. According to the multiplicative property of field extension degrees, $[E:F]=\prod_{i=1}^n[E_i:E_{i-1}]$ is also finite. Conversely, starting from $E_0=F$, for an already constructed $E_i$, one can choose an element $\alpha_{i+1}$ from $E\setminus E_i$ to add to $E_i$, obtaining the extension field $E_{i+1}=E_i(\alpha_{i+1})$, until $E_n=E$. Since the degree of the extension is strictly decreasing, this process must terminate in a finite number of steps. Therefore, a finite extension must be a finitely generated algebraic extension.

This means that to understand the properties of finite extensions, one only needs to understand simple algebraic extensions, because finite extensions can always be obtained through a finite number of simple algebraic extensions.

### Structure and Calculation of Simple Algebraic Extensions

In this section, let $F$ be a field, $E$ be an extension field of $F$, and $\alpha \in E \setminus F$ be an algebraic element over $F$. Let the minimal polynomial of $\alpha$ be $f(x)$, and let $f(x)$ be a monic polynomial of degree $n$, i.e.,

$$
f(x)=x^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0,
$$

where $a_0, a_1, \dots, a_{n-1} \in F$ and $f(x)$ is irreducible over $F$.

The isomorphism $F(\alpha) \cong F[x]/(f(x))$ indicates that operations in the extension field $F(\alpha)$ are equivalent to calculations with polynomials modulo $f(x)$. According to the division algorithm for polynomials, we only need to consider the congruence classes of all polynomials with degree less than $n = \deg f(x)$. For these polynomials, a natural basis is $\{1, \alpha, \dots, \alpha^{n-1}\}$. Therefore, we have the following conclusion:

???+ note "Theorem"
    Under the assumptions of this section, the extension field $F(\alpha)$ can be written as
    
    $$
    F(\alpha)=\{\lambda(\alpha)=\lambda_0+\lambda_1\alpha+\cdots+\lambda_{n-1}\alpha^{n-1}:\lambda_0,\lambda_1,\cdots,\lambda_{n-1}\in F\}.
    $$
    
    where $\lambda(x)$ ranges over all polynomials of degree less than $n$. Thus, the degree of the extension is $[F(\alpha):F] = n$, which is the degree of the minimal polynomial of $\alpha$. In the extension field, the addition of elements $\lambda(\alpha)$ and $\mu(\alpha)$ is the addition of polynomials, i.e., adding coefficients at corresponding positions; the multiplication of elements $\lambda(\alpha)$ and $\mu(\alpha)$ results in $\rho(\alpha)$, where $\rho(x)$ is the remainder of the product $\lambda(x)\mu(x)$ divided by $f(x)$.

Of course, as a field, one can also perform division of elements in $F(\alpha)$. Based on the multiplication process described in the theorem, this is equivalent to solving [linear congruence equations](../number-theory/linear-equation.md) over the polynomial ring. Analogous to the approach for integers, to calculate the quotient $\lambda(\alpha)/\mu(\alpha)$, one can first determine the multiplicative inverse of $\mu(\alpha)$ and then multiply it by $\lambda(\alpha)$. To calculate the multiplicative inverse of $\mu(\alpha)$, one simply solves the congruence equation $\mu(x)\xi(x) \equiv 1 \pmod{f(x)}$. This can be achieved using the Extended Euclidean Algorithm.

Below, we understand the details of the calculation through several concrete examples.

???+ example "Example"
    Consider the extension field $\mathbf Q(\alpha)$, where $\alpha$ is a root of the equation $x^3-2x-2=0$. We want to calculate the value of
    
    $$
    \frac{1+\alpha}{1+\alpha+\alpha^2}
    $$
    
    The first step is to calculate the inverse of $1+\alpha+\alpha^2$, which means solving the congruence equation
    
    $$
    (x^2+x+1)\xi(x)+(x^3-2x-2)\nu(x)=1
    $$
    
    Apply the Extended Euclidean Algorithm to this. First, perform the division algorithm:
    
    $$
    \begin{aligned}
    x^3-2x-2 &= (x-1)(x^2+x+1)+(-2x-1),\\
    x^2+x+1 &= \left(-\frac12x-\frac14\right)(-2x-1)+\frac34,\\
    -2x-1 &= \left(-\frac{8}{3}x-\frac{4}{3}\right)\frac{3}{4}.
    \end{aligned}
    $$
    
    Then, calculate the coefficients in the congruence equation:
    
    $$
    \begin{aligned}
    \frac{3}{4}
    &=(x^2+x+1)+\left(\frac12x+\frac14\right)(-2x-1)\\
    &=(x^2+x+1)+\left(\frac12x+\frac14\right)\left((x^3-2x-2)-(x-1)(x^2+x+1)\right)\\
    &=\left(-\frac12x^2+\frac14x+\frac54\right)(x^2+x+1)+\left(\frac12x+\frac14\right)(x^3-2x-2).
    \end{aligned}
    $$
    
    Thus, the solution to the equation is
    
    $$
    \xi(x)=-\frac23x^2+\frac13x+\frac53,\ \nu(x)=\frac23x+\frac13.
    $$
    
    This shows that the inverse of $1+\alpha+\alpha^2$ is
    
    $$
    -\frac23\alpha^2+\frac13\alpha+\frac53.
    $$
    
    The second step is to calculate the product of the inverse and $1+\alpha$. For this, we have
    
    $$
    \begin{aligned}
    (1+\alpha)\left(-\frac23\alpha^2+\frac13\alpha+\frac53\right)
    &=-\frac23\alpha^3-\frac13\alpha^2+2\alpha+\frac53\\
    &=-\frac23(2\alpha+2)-\frac13\alpha^2+2\alpha+\frac53\\
    &=-\frac13\alpha^2+\frac23\alpha+\frac13.
    \end{aligned}
    $$
    
    This is the final answer.

In the example, we only used the condition that $\alpha$ is a root of the equation, without specifying which specific root it is. The polynomial $x^3-2x-2=0$ has one real root and a pair of conjugate complex roots in the complex field $\mathbf C$. The extension fields obtained by adjoining any one of them to the rational field $\mathbf Q$ are isomorphic. In other words, these three distinct roots are algebraically indistinguishable.

Generally, for an irreducible polynomial $f(x)$ over a field $F$, if there are distinct roots $\alpha \neq \beta$ in an extension field, these roots exhibit the same algebraic properties when performing simple extensions of $F$. These roots are called **conjugates** of each other. The usual notion of conjugation in the complex field is a special case of this concept in the field extension $\mathbf C/\mathbf R$.

???+ example "Example"
    Consider the extension field $\mathbf F_2(\alpha)$, where $\alpha$ is a root of the equation $x^2+x+1=0$. Generally, for $a+b\alpha$ and $c+d\alpha$, the operation rules are
    
    $$
    \begin{aligned}
    (a+b\alpha)+(c+d\alpha)&=(a+c)+(b+d)\alpha,\\
    (a+b\alpha)(c+d\alpha)&=ac+(ad+bc)\alpha+bd\alpha^2\\
    &=(ac+bd)+(ad+bc+bd)\alpha.
    \end{aligned}
    $$
    
    This provides operation rules similar to those in the complex field. Most readers might be unfamiliar with such a root $\alpha$, but this does not hinder calculations in such a field. In fact, $[\mathbf F_2(\alpha):\mathbf F_2]=2$, so as a linear space $|\mathbf F_2(\alpha)|=4$, meaning this constructs a finite field of size $4$. We will see later that all finite fields are constructed in this way.

For small-scale operations, the operation of taking the remainder modulo $f(x)$ for a monic polynomial can usually be performed by substituting
    
    $$
x^n=-a_{n-1}x^{n-1}-\cdots-a_1x-a_0
$$
    
    to reduce the degree of the target polynomial. Moreover, for low-degree extensions, one can often directly derive the operation rules for coefficients and use an implementation similar to a complex number class, without needing to perform modulo operations every time.

As an instance of a simple algebraic extension, one can refer to the [Reference Implementation](#reference-implementation) of finite fields below.

The algorithms described here can only handle cases with relatively low extension degrees in practice, which is sufficient for the vast majority of applications in competitive programming. For cases where the extension degree becomes a bottleneck for complexity, appropriate polynomial techniques (e.g., [Fast Fourier Transform](../poly/fft.md), [Number Theoretic Transform](../poly/ntt.md), [Fast Polynomial Remainder](../poly/elementary-func.md#polynomial-division-modulo), [Polynomial Euclidean Algorithm](../poly/intro.md#factorization-and-euclidean-algorithm)) should be used to accelerate the operations.

### Splitting Fields

The structure of simple algebraic extensions has been discussed in detail above. However, such extensions are often insufficient:

???+ example "Example"
    Consider the extension $\mathbf Q(\sqrt[3]{2})/\mathbf Q$. The minimal polynomial of the algebraic element $\sqrt[3]{2}$ over the field $\mathbf Q$ is $x^3-2$. In the complex field $\mathbf C$, the polynomial $x^3-2$ has three roots: $\sqrt[3]{2}, \sqrt[3]{2}\omega, \sqrt[3]{2}\omega^2$, where $\omega = \mathrm{e}^{2\pi\mathrm{i}/3}$ is a primitive cube root of unity. Although $\mathbf Q(\sqrt[3]{2}) \cong \mathbf Q(\sqrt[3]{2}\omega) \cong \mathbf Q(\sqrt[3]{2}\omega^2)$, the field $\mathbf Q(\sqrt[3]{2})$ does not contain the other two roots, which makes operations like $\sqrt[3]{2}+\sqrt[3]{2}\omega$ impossible. To fully examine these three roots, one needs to further extend the field $\mathbf Q(\sqrt[3]{2})$ to $\mathbf Q(\sqrt[3]{2}, \sqrt[3]{2}\omega, \sqrt[3]{2}\omega^2)$.
    
    As previously explained, to perform such an extension, one simply needs to perform simple extensions for each element one by one. It should be noted that the minimal polynomial of $\sqrt[3]{2}\omega$ over the field $\mathbf Q$ is different from that over the field $\mathbf Q(\sqrt[3]{2})$: the former is $x^3-2 \in \mathbf Q[x]$, while the latter is $x^2+\sqrt[3]{2}x+\sqrt[3]{4} \in \mathbf Q(\sqrt[3]{2})[x]$, because
    
    $$
    x^3-2 = (x-\sqrt[3]{2})(x^2+\sqrt[3]{2}x+\sqrt[3]{4}).
    $$
    
    The original minimal polynomial factors out a linear factor after the field extension, so the degree of the minimal polynomial of the remaining roots is lower than the original one. The process of continuous field extension is the process of polynomials "splitting." Therefore, each time a simple extension is performed, the minimal polynomial needs to be re-determined.

Adding all roots of a polynomial to a field results in the splitting field of the polynomial.

???+ abstract "Split"
    Let $F$ be a field. A polynomial $f(x)$ is said to **split** over a field $F$ if it can be factored into a product of linear factors in $F[x]$.

???+ abstract "Splitting Field"
    For a polynomial $f(x)$ over a field $F$, if an extension $E/F$ satisfies the condition that $f(x)$ splits in $E$ and does not split in any proper subfield of $E$, then the field $E$ is called the **splitting field** of the polynomial $f(x)$.

It can be proven that, like simple extensions, the splitting field of a given polynomial is unique up to isomorphism, independent of the specific construction method. Splitting fields are always finite extensions.

???+ abstract "Normal Extension"
    For an algebraic extension $E/F$, if for all $\alpha \in E$, the minimal polynomial of $\alpha$ splits in $E$, then the field $E$ is called a **normal extension** of the field $F$.

Normal extensions play a fundamental role in Galois theory.

### Algebraically Closed Fields

Most of the concepts regarding extensions mentioned earlier require, in principle, that they be carried out within a field larger than the extension itself. Although for simple extensions, one can construct a field extension without relying on a larger field by using polynomial rings, there is no such general method for arbitrary cases. For the field of rational numbers $\mathbf Q$ and the field of real numbers $\mathbf R$, one can always assume that algebraic extensions are contained within the field of complex numbers $\mathbf C$. For finite fields, there are no similar known fields. In fact, for every field, there exists an algebraic closure such that all algebraic extensions of the field can be assumed to take place within this closure. This completely resolves the issue.

???+ abstract "Algebraic Closure"
    For a field $F$, if a field $\overline F$ is an algebraic extension of $F$, and every $f(x)\in F[x]$ splits in $\overline F$, then the field $\overline F$ is called the **algebraic closure** of the field $F$.

An algebraic closure is a normal extension of the field. Its construction is essentially adding the roots of all possible polynomials to the field. Moreover, like splitting fields, the algebraic closure of a field is unique up to isomorphism.

???+ note "Theorem"
    Every field $F$ has an algebraic closure.
    
    ??? note "Proof"
        The difficulty of the proof lies in set theory. Here we cite a proof by Artin.
        
        The first part of the proof starts from $F$ and constructs an extension $K_1/F$ such that every polynomial over $F$ has at least one root in $K_1$. For the field $F$, consider the multivariate polynomial ring[^multi-poly-ring] $R=F[\cdots,x_f,\cdots]$, where the indices of the indeterminates $x_f$ range over all monic polynomials over $F$. Let $I$ be the ideal generated by all $f(x_f)$. First, $I\neq R$, so there exists a maximal ideal $M\supseteq I$. Otherwise, if $1\in I$, there must exist a finite number of monic polynomials $f_i$ over $F$ and corresponding elements $g_i$ in the ring $R$ such that $g_1f_1(x_{f_1})+\cdots+g_kf_k(x_{f_k})=1$. Let $F(\alpha_1,\cdots,\alpha_k)$ be the algebraic extension obtained by adding the roots $\alpha_i$ of $f_i(x)$ to $F$. By substituting $x_{f_i}$ with $\alpha_i$ in the identity obtained above, and substituting $0$ for all other indeterminates $x_f$ appearing in each $g_i$, we obtain the equality $0=1$ in $F(\alpha_1,\cdots,\alpha_k)$, which is a contradiction. Thus, $I\neq R$, and the construction of the maximal ideal $M$ is valid. The quotient ring $R/M$ is a field, denoted by $K_1$, and every monic polynomial $f(x)$ over $F$ has a root $\overline{x_f}$ in $K_1$.
        
        The second part of the proof inductively obtains an algebraically closed field $K$ (see definition below) containing $F$. Repeating the above construction, based on the field $K_i$, one can construct a field $K_{i+1}$ such that polynomials in $K_i$ have at least one root in $K_{i+1}$. Moreover, $K_i$ naturally embeds into $K_{i+1}$, so we can define their union $K=\bigcup_{i=1}^\infty K_i$. It is easy to verify that this is also a field, and the coefficients of any polynomial over $K$ must be contained in some $K_i$, so one of its roots must appear in $K_{i+1}\subseteq K$. This shows that all polynomials over $K$ have at least one root in $K$, so $K$ is an algebraically closed field.
        
        Finally, let $\overline F$ be the set of all algebraic elements over $F$ in $K$. It is clearly a field; because for any $\alpha,\beta\in\overline F$, we have $\alpha\pm\beta,\alpha\beta,\alpha/\beta\in F(\alpha,\beta)\subseteq\overline F$. It is also an algebraic extension of $F$ because its elements are all algebraic over $F$. For any polynomial $f(x)$ over $F$, all its roots are algebraic over $F$, so they are also in $\overline F$, and thus it must split into a product of linear factors. This shows that $\overline F$ is the algebraic closure of $F$.

???+ example "Examples"
    1.  The algebraic closure of the field of real numbers $\mathbf R$ is the field of complex numbers $\mathbf C$.
    2.  The algebraic closure of the field of rational numbers $\mathbf Q$ is the set of all algebraic numbers (i.e., algebraic elements in the field extension $\mathbf C/\mathbf Q$), denoted by $\overline{\mathbf Q}$.

All algebraic extensions of an algebraic closure are trivial. Such fields are called algebraically closed fields.

???+ abstract "Algebraically Closed Field"
    If every non-constant polynomial $f(x)$ over a field $F$ has at least one root $\alpha\in F$, then the field $F$ is called an **algebraically closed field**.

In fact, it has the following equivalent definitions:

???+ note "Theorem"
    For a field $F$, the following properties are equivalent:
    
    1.  The field $F$ is an algebraically closed field;
    2.  All polynomials $f(x)$ over $F$ split;
    3.  The only irreducible polynomials over $F$ are linear polynomials;
    4.  The field $F$ has no non-trivial algebraic extensions;
    5.  The field $F$ has no non-trivial finite extensions;
    6.  The field $F$ is the algebraic closure of some field.
    
    ??? note "Proof"
        The equivalence of the first five properties is obvious by examining the definitions. For the sixth, an algebraically closed field is clearly its own algebraic closure because it has no non-trivial algebraic extensions; conversely, to prove that the algebraic closure of a field $F$ must be an algebraically closed field: let $\overline F$ be the algebraic closure of $F$, and let $f(x)$ be a polynomial over $\overline F$. Let $\alpha$ be a root of $f(x)$ in the splitting field of $f(x)$, and let $S\subseteq\overline F$ be the set of non-zero coefficients of $f(x)$. Then, because $F(S)(\alpha)=F(S\cup\{\alpha\})$ is a finite extension, $\alpha$ must also be algebraic over $F$. Thus, according to the definition of algebraic closure, the minimal polynomial of $\alpha$ over $F$ splits in the field $\overline F$, so $\alpha\in\overline F$. This shows that any polynomial over $\overline F$ has at least one root.

Finally, the [Fundamental Theorem of Algebra](../poly/fundamental.md) [^fundamental-algebra] states that $\mathbf C$ is an algebraically closed field. Irreducible polynomials over the real field $\mathbf R$ are at most quadratic, or equivalently, its algebraic extensions are at most quadratic extensions, because the largest field obtainable through algebraic extensions is $\mathbf C$.

### Separable Extensions

The concept of a splitting field ensures that for any polynomial over any field, there is always an extension field that contains all its roots, and the splitting field precisely gives the smallest such extension field. The properties of a polynomial are closely related to the properties of its splitting field. However, if one wishes to study the properties of a polynomial through its splitting field, the first problem encountered is that the splitting field of a polynomial is independent of the multiplicity of the roots. Therefore, if possible, one should consider a "simplest representation" of the polynomial in some sense. Inspired by this, polynomials that do not have multiple roots even in the algebraic closure of the field are called separable polynomials.

???+ abstract "Separable Polynomial"
    For a polynomial $f(x)$ over a field $F$, if $f(x)$ has no multiple roots in the algebraic closure $\overline F$ of $F$ (i.e., it has no repeated factors when decomposed into a product of linear factors), then $f(x)$ is called **separable**.

Since one must always extend to the algebraic closure of $F$ to discuss this, the determination of a separable polynomial is actually independent of the choice of the field $F$. However, because the coefficients of the polynomial are in $F$, one should consider providing a method of determination that allows one to judge whether a polynomial is separable over $F$ without explicitly constructing its extension field.

Readers familiar with analysis know that the existence of multiple roots of a polynomial function can be determined by its derivative: a multiple root of a polynomial function is also a root of its derivative. Although polynomials and polynomial functions are not identical concepts, the method for determining the existence of multiple roots of a polynomial function can be analogously transferred to polynomials. The derivative of a polynomial can be formally defined as follows:

???+ abstract "Formal Derivative"
    The **(formal) derivative** of a polynomial
    
    $$
    f(x)=a_0+a_1x+a_2x^2+\cdots+a_{n-1}x^{n-1}+a_nx^n=\sum_{i=0}^na_ix^i
    $$
    
    over a field $F$, denoted by $Df(x)$, is defined as the polynomial
    
    $$
    Df(x)=a_1+2a_2x+\cdots+(n-1)a_{n-1}x^{n-2}+na_nx^{n-1}=\sum_{i=1}^nia_ix^{i-1}.
    $$

This definition applies to polynomials over all fields and does not depend on any topological structure; the derivative operator $D$ here simply maps one polynomial to another. Moreover, by comparing coefficients, one can verify that common derivative rules, such as $D(f(x)g(x))=(Df(x))g(x)+f(x)(Dg(x))$, still hold for formal derivatives.

Furthermore, to check whether a polynomial $f(x)$ and its derivative $Df(x)$ have common roots in the splitting field, one does not need to explicitly construct this splitting field; instead, one can judge by their greatest common divisor. This is because the roots of a polynomial always appear in its minimal polynomial, and repeated roots imply that the corresponding minimal polynomial factors are also repeated. Thus, the criterion for multiple roots is as follows:

???+ note "Theorem"
    For a polynomial $f(x)$ over a field $F$, if $f(x)$ has a multiple root $\alpha$, then the derivative $Df(x)$ also has the same root $\alpha$. Furthermore, a polynomial $f(x)$ is separable if and only if $f(x)$ and its derivative $Df(x)$ are coprime, i.e., $\gcd(f(x),Df(x))=1$.
    
    ??? note "Proof"
        First, because division with remainder is preserved in extension fields, the result of the Euclidean algorithm is independent of the choice of extension field, so we only need to discuss their common factors in the splitting field. Thus, let $\alpha$ be a root of $f(x)$ with multiplicity $k>1$. Then in the splitting field, we have the decomposition $f(x)=(x-\alpha)^kg(x)$, so its derivative $Df(x)=k(x-\alpha)^{k-1}g(x)+(x-\alpha)^kDg(x)$ must also have the root $\alpha$. Conversely, if both $f(x)$ and $Df(x)$ have a root $\alpha$, then for the decomposition $f(x)=(x-\alpha)g(x)$ in the splitting field, we have $Df(x)=(x-\alpha)Dg(x)+g(x)$, so $\alpha$ is also a root of $g(x)$, and thus $\alpha$ is a multiple root of $f(x)$. This proves the first part of the theorem. Furthermore, $f(x)$ having a multiple root $\alpha$ is equivalent to $x-\alpha$ being a factor of $\gcd(f(x),Df(x))$. Therefore, $f(x)$ is inseparable if and only if the degree of $\gcd(f(x),Df(x))$ is at least one.

Polynomials over a field can always be decomposed into a product of irreducible polynomials. Because (up to association) different irreducible polynomials always have different roots, the repetition of roots is naturally linked to the repetition of corresponding polynomial factors. So, if there are no repeated irreducible factors in the decomposition of a polynomial, can we determine that the polynomial is separable? In other words, are all irreducible polynomials separable? Unfortunately, in the general case, the answer is no. The problem arises in fields of finite characteristic.

For an irreducible polynomial $f(x)$ over a field $F$, the polynomial $\gcd(f(x),Df(x))$, as a factor of $f(x)$, can only have two cases: $1$ or $f(x)$. In the former case, $f(x)$ is naturally separable; the problem arises in the latter case. However, since the definition of the derivative already guarantees that $Df(x)=0$ or $\deg Df(x)<\deg f(x)$, $f(x)$ being a factor of $Df(x)$ can only mean that $Df(x)=0$. This is possible in fields of finite characteristic.

For a field $F$ of characteristic $p$, if $Df(x)=0$, then all non-zero coefficients of the polynomial can only appear in terms whose degrees are multiples of $p$, i.e., the polynomial $f(x)$ can be written as

$$
f(x)=a_0+a_px^p+a_{2p}x^{2p}+\cdots+a_{(k-1)p}x^{(k-1)p}+a_{kp}x^{kp}.
$$

If there really exists a polynomial $f(x)$ over $F$ that is both irreducible and inseparable, it must have this form. However, if every element in the field $F$ always has a $p$-th root, i.e., for every coefficient $a_{jp}$, there exists $b_j\in F$ such that $a_{jp}$ can be written as $b_j^p$, then according to the Frobenius endomorphism, we always have

$$
\begin{aligned}
f(x)&=a_0+a_px^p+a_{2p}x^{2p}+\cdots+a_{(k-1)p}x^{(k-1)p}+a_{kp}x^{kp}\\
&=b_0^p+b_1^px^p+b_2^px^{2p}+\cdots+b_{k-1}^px^{(k-1)p}+b_k^px^{kp}\\
&=\left(b_0+b_1x+b_2x^2+\cdots+b_{k-1}x^{k-1}+b_kx^k\right)^p.
\end{aligned}
$$

Thus, such irreducible polynomials of this form do not exist over such a field $F$. Therefore, over such fields, all irreducible polynomials are separable. Such fields are called perfect fields.

???+ abstract "Perfect Field"
    If all irreducible polynomials over a field $F$ are separable polynomials, it is called a **perfect field**.

For perfect fields, the concept of a separable polynomial is equivalent to the concept of a polynomial with no square factors in its unique factorization.

???+ note "Theorem"
    Let $F$ be a perfect field. Then a polynomial over $F$ is separable if and only if it can be written as a product of several (up to association) distinct irreducible polynomials.

The discussion in this section is actually sufficient to provide a method for removing repeated factors from polynomials, which is a key step in polynomial factorization algorithms. However, this is beyond the scope of this article; interested readers can refer to the references at the end of the article.

These discussions also provide a characterization of perfect fields:

???+ note "Theorem"
    A field $F$ is a perfect field if and only if the characteristic of $F$ is zero, or the characteristic of $F$ is $p$ and every element $x\in F$ has a $p$-th root (i.e., the Frobenius endomorphism is also an automorphism).

The field of rational numbers $\mathbf Q$ and the finite fields $\mathbf F_q$ discussed below are both perfect fields.

In cases where the field is not perfect, there indeed exist inseparable irreducible polynomials.

??? example "Example"
    Consider the polynomial $x^2-t$ over the rational function field $\mathbf F_2(t)$ of $\mathbf F_2$. Because $\mathbf F_2(t)$ is the fraction field of the unique factorization domain $\mathbf F_2[t]$, and $t$ is a prime element in $\mathbf F_2[t]$, applying Eisenstein's criterion to the prime element $t$ shows that $x^2-t$ is irreducible in $\mathbf F_2[t]$, and thus also irreducible in $\mathbf F_2(t)$. However, its derivative is $0$, so $x^2-t$ is not separable. In fact, in the extension field $\mathbf F_2(t)(\sqrt t)$, it has a double root $\sqrt t$.

Finally, let us return to the discussion of field extensions.

???+ abstract "Separable Extension"
    For an algebraic extension $E/F$, if for all $\alpha\in E$, the minimal polynomial of $\alpha$ is a separable polynomial, then the field $E$ is called a **separable extension** of the field $F$.

Algebraic extensions over perfect fields are all separable extensions. This can also serve as an equivalent definition of a perfect field.

If an algebraic extension is both a normal extension and a separable extension, it is also called a Galois extension. In a Galois extension, no irreducible polynomial has multiple roots, and the number of roots is exactly equal to the degree of the polynomial, so permutations of the roots can fully reflect the properties of the field extension and the polynomial. Such extensions provide the cornerstone for establishing Galois theory. Interested readers can refer to the references at the end of the article.

## Cyclotomic Fields

As a simple example of field extensions, this section discusses cyclotomic fields. Another simple example of field extensions is [Quadratic Fields](../number-theory/quadratic.md).

### Group of Roots of Unity

In the complex field $\mathbf C$, the roots of the polynomial $x^n-1$ are called **$n$-th roots of unity**. Let $\zeta_n=\mathrm{e}^{2\pi\mathrm{i}/n}$. Then, the set of all $n$-th roots of unity is $C_n=\{\zeta_n^k:k\in\mathbf Z\}$. Under multiplication, $C_n$ forms a cyclic group of order $n$, denoted by $\langle\zeta_n\rangle$, called the group of $n$-th roots of unity. The generators of the group $C_n$, which are the elements of order exactly $n$, are called **primitive $n$-th roots of unity**. The set of primitive $n$-th roots of unity $P_n=\{\zeta_n^k:k\in\mathbf Z,k\perp n\}$ contains exactly $\varphi(n)$ elements, where $\varphi(n)$ is the [Euler's Totient Function](../number-theory/euler-totient.md). By classifying the elements of the group $C_n$ according to their orders, we obtain the following decomposition:

$$
C_n=\bigcup_{d|n}P_d.
$$

Counting the elements on both sides yields the identity $n=\sum_{d\mid n}\varphi(d)$.

### Cyclotomic Fields

A cyclotomic field is an extension field obtained by adjoining a root of unity to the rational number field.

???+ abstract "Cyclotomic Field"
    The extension field $\mathbf Q(\zeta_n)$ obtained by adjoining the $n$-th complex root of unity $\zeta_n=\mathrm{e}^{2\pi\mathrm{i}/n}$ to the rational number field $\mathbf Q$ is called the **$n$-th cyclotomic field**.

Since the set of all $n$-th roots of unity forms a cyclic group $\langle\zeta_n\rangle$ under multiplication, the cyclotomic field $\mathbf Q(\zeta_n)$ also contains all these $n$-th roots of unity. In fact, $\mathbf Q(\zeta_n)$ is precisely the splitting field of the polynomial $x^n-1$ over the field $\mathbf Q$.

???+ note "Theorem"
    The cyclotomic field $\mathbf Q(\zeta_n)$ is the splitting field of the polynomial $x^n-1$ over the rational number field $\mathbf Q$.
    
    ??? note "Proof"
        Let $F$ be the splitting field of the polynomial $x^n-1$ over $\mathbf Q$. Since $\mathbf Q(\zeta_n)$ contains all complex roots of $x^n-1$, we have $F\subseteq\mathbf Q(\zeta_n)$. Conversely, since $\zeta_n\in F$, it must be that $\mathbf Q(\zeta_n)=F$. This shows that $F=\mathbf Q(\zeta_n)$.

This can serve as an equivalent definition of a cyclotomic field. In fact, adjoining any primitive $n$-th root of unity to the rational field also yields $\mathbf Q(\zeta_n)$.

### Cyclotomic Polynomials

The cyclotomic field $\mathbf Q(\zeta_n)$ is a simple algebraic extension of the rational field $\mathbf Q$. Based on the analysis above, such a field is always isomorphic to the quotient ring of a polynomial ring. To obtain such an isomorphism, we need to analyze the minimal polynomial $f(x)$ of $\zeta_n$. Since $\zeta_n$ is a root of $x^n-1$, $f(x)$ must be a factor of $x^n-1$. This implies that we need to examine the factorization of the polynomial $x^n-1$ in $\mathbf Q[x]$. According to Gauss's Lemma, it must factor into a product of irreducible monic polynomials in $\mathbf Z[x]$.

Since $\mathbf Q(\zeta_n)$ is a splitting field, the polynomial $x^n-1$ has the decomposition:

$$
x^n-1=\prod_{\zeta\in C_n}(x-\zeta)=\prod_{d\mid n}\prod_{\zeta\in P_d}(x-\zeta).
$$

Because roots of different orders have different algebraic properties, they cannot be roots of the same irreducible polynomial. Therefore, to examine the minimal polynomial of $\zeta_n$, we only need to consider the factor in the decomposition above:

$$
\Phi_n(x)=\prod_{\zeta\in P_n}(x-\zeta)
$$

The minimal polynomial of the root of unity $\zeta_n$ must be a factor of $\Phi_n(x)$. Furthermore, $\Phi_n(x)$ defined in this way has the following properties:

???+ note "Theorem"
    $\Phi_n(x)$ is a monic polynomial with integer coefficients and is irreducible in $\mathbf Z[x]$.
    
    ??? note "Proof"
        By definition, $\Phi_n(x)$ is clearly a monic polynomial. First, we prove $\Phi_n(x)\in\mathbf Z[x]$. According to Gauss's Lemma, the polynomial $x^n-1$ has the same factorization in $\mathbf Z[x]$ and $\mathbf Q[x]$, and each factor is a monic polynomial with integer coefficients. In this factorization, each factor $f(x)$ is irreducible over $\mathbf Q[x]$ and splits in $\mathbf Q(\zeta_n)$; all its roots are $n$-th roots of unity and must have the same order, so these roots must all belong to some $P_d$ and cannot exist in different $P_d$ sets. This means each factor $f(x)$ is a factor of some $\Phi_d(x)$. Thus, $\Phi_n(x)$ can be written as a product of monic polynomials with integer coefficients, and is therefore also a monic polynomial with integer coefficients.
        
        Next, we prove that $\Phi_n(x)$ is irreducible in $\mathbf Z[x]$. Suppose it has a factorization $f(x)g(x)$, where $f(x)$ is irreducible in $\mathbf Z[x]$. We only need to prove that $f(x)$ contains all primitive $n$-th roots of unity. That is, let $\zeta$ be a root of $f(x)$; we want to prove that for all $k\perp n$, $\zeta^k$ is also a root of $f(x)$. Since $k$ can always be decomposed into a product of primes, it suffices to prove that for all primes $p\perp n$, $\zeta^p$ is a root of $f(x)$. Suppose for the sake of contradiction that $\zeta^p$ is a root of $g(x)$. Then $\zeta$ is a common root of $f(x)$ and $g(x^p)$ in $\mathbf Z[x]$. Since $f(x)$ is the minimal polynomial of $\zeta$ over $\mathbf Q$, $f(x)$ must divide $g(x^p)$; that is, there exists $h(x)\in\mathbf Z[x]$ such that $g(x^p)=f(x)h(x)$. Reducing both sides modulo $p$, we get the equation $\overline{g}(x^p)=\overline{f}(x)\overline{h}(x)$ in $\mathbf F_p[x]$. Using the Frobenius endomorphism, we know $\overline{g}(x)^p=\overline{f}(x)\overline{h}(x)$. Since $\mathbf F_p[x]$ is a unique factorization domain, $\overline{g}(x)$ and $\overline{f}(x)$ must have a non-trivial common factor, so $x^n-\overline 1=\overline{f}(x)\overline{g}(x)$ is not separable over $\mathbf F_p$. However, since $p\perp n$, its formal derivative $nx^{n-1}$ is coprime to the polynomial itself, which contradicts the fact that it is not separable. Thus, $\zeta^p$ must be a root of $f(x)$, and $f(x)$ contains all primitive $n$-th roots of unity, meaning $f(x)=\Phi_n(x)$.

This shows that it is the minimal polynomial of $\zeta_n$, also called the **$n$-th cyclotomic polynomial**. The definition above indicates that it has $\varphi(n)$ complex roots, and these roots are precisely all the primitive $n$-th roots of unity, where $\varphi(n)$ is the [Euler's Totient Function](../number-theory/euler-totient.md). This also shows that $\mathbf Q(\zeta_n)/\mathbf Q$ is an extension of degree $\varphi(n)$.

The ring of algebraic integers in the cyclotomic field $\mathbf Q(\zeta_n)$ is $\mathbf Z[\zeta_n]$. Additionally, when $\varphi(n)=2$, the cyclotomic field is a [Quadratic Extension](../number-theory/quadratic.md). Specifically, $\mathbf Q(\zeta_4)$ is the quadratic field $\mathbf Q(\sqrt{-1})$; $\mathbf Q(\zeta_3)$ and $\mathbf Q(\zeta_6)$ are the same, both being the quadratic field $\mathbf Q(\sqrt{-3})$.

Using cyclotomic polynomials, the polynomial $x^n-1$ has a unique factorization in $\mathbf Z[x]$:

$$
x^n-1=\prod_{d\mid n}\Phi_d(x).
$$

Therefore, $(x^d-1)\mid(x^n-1)$ if and only if $d\mid n$. Furthermore, applying [Möbius Inversion](../number-theory/mobius.md) to this formula yields:

$$
\Phi_n(x)=\prod_{d\mid n}(x^d-1)^{\mu(n/d)}.
$$

Using this expression, one can recursively calculate all cyclotomic polynomials. Here are the first few cyclotomic polynomials for the reader's familiarity.

???+ example "Cyclotomic Polynomials"
    The first $10$ cyclotomic polynomials are:
    
    $$
    \begin{aligned}
    \Phi_1(x) &= x-1,\\
    \Phi_2(x) &= x+1,\\
    \Phi_3(x) &= x^2+x+1,\\
    \Phi_4(x) &= x^2+1,\\
    \Phi_5(x) &= x^4+x^3+x^2+x+1,\\
    \Phi_6(x) &= x^2-x+1,\\
    \Phi_7(x) &= x^6+x^5+x^4+x^3+x^2+x+1,\\
    \Phi_8(x) &= x^4+1,\\
    \Phi_9(x) &= x^6+x^3+1,\\
    \Phi_{10}(x) &= x^4-x^3+x^2-x+1.
    \end{aligned}
    $$
    
    An interesting fact is that although it appears the coefficients of these cyclotomic polynomials can only be $0$ or $\pm 1$, this conclusion is false for general $n$. The first counterexample appears at $\Phi_{105}(x)$, and it can be proven that as $n$ increases, its coefficients can take arbitrarily large values.

Using the Möbius inversion formula above, we can summarize the following properties to simplify the calculation of $\Phi_n(x)$:

???+ note "Properties"
    For the cyclotomic polynomial $\Phi_n(x)$, we have:
    
    1.  If a prime $p\mid n$, then $\Phi_{pn}(x)=\Phi_n(x^p)$;
    2.  If a prime $p\perp n$, then $\Phi_{pn}(x)=\dfrac{\Phi_n(x^p)}{\Phi_n(x)}$;
    3.  In particular, if $n>1$ is odd, then $\Phi_{2n}(x)=\Phi_n(-x)$;
    4.  For a prime $p$, $\Phi_{p}(x)=1+x+\cdots+x^{p-1}$;
    5.  In particular, $\Phi_{2^k}(x)=x^{2^{k-1}}+1$.

These properties indicate that the calculation of cyclotomic polynomials focuses on cases where the degree is an odd square-free number. For such cases, one can use property 2 to add prime factors one by one; each addition requires only one polynomial division.

Cyclotomic polynomials have many other properties.

???+ note "Theorem"
    Let $\Phi_n(x)$ be the $n$-th cyclotomic polynomial for $n>1$, with degree $\varphi(n)$. Then:
    
    1.  The polynomial $\Phi_n(x)$ is a palindromic polynomial; its $j$-th coefficient is equal to its $(\varphi(n)-j)$-th coefficient, i.e., $\Phi_n(x)=x^{\varphi(n)}\Phi_n(1/x)$;
    2.  The coefficient of the $x^{\varphi(n)-1}$ term is equal to the Möbius function $-\mu(n)$;
    3.  If $n$ is a prime power $p^k$, then $\Phi_n(1)=p$; otherwise, $\Phi_n(1)=1$;
    4.  Let $b>1$ and $p$ be a prime factor of $\Phi_n(b)$. Then $p\mid n$, or $n$ is the order of $b$ in the multiplicative group $(\mathbf Z/p\mathbf Z)^\times$, and these two cases cannot occur simultaneously.
    
    ??? note "Proof"
        For the first three properties, one only needs to use Möbius inversion. For 1, examine the Möbius inversion form of $\Phi_n(x)$, i.e., $\Phi_n(x)=\prod_{d\mid n}(x^d-1)^{\mu(n/d)}$. For 2, let $f(n)$ be the coefficient of the $x^{\varphi(n)-1}$ term of $\Phi_n(x)$; comparing the coefficients of the $x^{n-1}$ term on both sides of $x^n-1=\prod_{d\mid n}\Phi_d(x)$ gives $\sum_{d\mid n}f(d)=-[n=1]$, then apply Möbius inversion. For 3, divide both sides of $x^n-1=\prod_{d\mid n}\Phi_d(x)$ by $\Phi_1(x)=x-1$, then substitute $x=1$ to get $n=\prod_{d\mid n,d\neq 1}\Phi_d(1)$, then apply Möbius inversion.
        
        Now we prove the fourth property. First, if $n$ is the order of $b$ in $(\mathbf Z/p\mathbf Z)^\times$, then $n$ is the smallest positive integer such that $p\mid b^n-1$, so $p\mid\Phi_n(b)$. Conversely, if $p\mid\Phi_n(b)$, then $b^n\equiv 1\pmod p$. If $n$ is not the order of $b$ in $(\mathbf Z/p\mathbf Z)^\times$, let $k$ be the order; then $k\mid n$ and $p\mid\Phi_k(b)$. At this point, $\Phi_k(x)$ and $\Phi_n(x)$ have a common root $b$ in the field $\mathbf F_p$, which implies $x^n-1$ has a multiple root $b$. This implies $p\mid n$; otherwise, $x^n-1$ is coprime to its derivative and thus separable over $\mathbf F_p$, meaning it cannot have multiple roots. Therefore, a prime factor $p$ of $\Phi_n(b)$ can only be in one of two cases: $p\mid n$, or $n$ is the order of $b$ in $(\mathbf Z/p\mathbf Z)^\times$. These two cases are mutually exclusive because the latter implies $n\mid p-1$.

Cyclotomic polynomials can also be used to solve various number-theoretic and algebraic problems. For example, the length of the repeating period of a fraction in a certain base is closely related to cyclotomic polynomials. For these specific applications, interested readers may refer to the references at the end of the article.

## Finite Fields

A **finite field**, also known as a **Galois field**, is a field with a finite number of elements. The structure of a finite field is uniquely determined by its number of elements, which must be a power of a prime.

???+ note "Theorem"
    A field of size $q$ exists if and only if $q$ is of the form $p^n$ for some prime $p$ and positive integer $n$. Furthermore, such a field is unique up to isomorphism and is denoted by $\mathbf F_q$. The prime $p$ is the characteristic of the field $\mathbf F_q$, and the positive integer $n$ is the degree of the field extension $\mathbf F_q/\mathbf F_p$. Finally, $\mathbf F_q$ is the splitting field of the polynomial $x^q-x$ over $\mathbf F_p$, and it contains exactly the $q$ distinct roots of $x^q-x$.
    
    ??? note "Proof"
        Let $F$ be a finite field. The characteristic of $F$ must be finite, denoted by $p$; thus, $F$ has a prime subfield $\mathbf F_p$. Moreover, $F$ must be a finite extension of $\mathbf F_p$, with extension degree $n$. As an $n$-dimensional vector space over $\mathbf F_p$, $F$ has $q=p^n$ elements. The set of all non-zero elements of $F$ forms a group $F^\times$ of order $q-1$, so $x^{q-1}=1$ for all $x \in F^\times$. Therefore, all elements of $F=F^\times\cup\{0\}$ satisfy $x^q=x$, meaning they are the $q$ distinct roots of the polynomial $x^q-x$. Thus, in the field $F$, the polynomial $x^q-x$ has the factor $\prod_{\alpha\in F}(x-\alpha)$. Since this factor has degree $q$ and the leading coefficient is $1$, we have $x^q-x=\prod_{\alpha\in F}(x-\alpha)$. This shows that $x^q-x$ splits in $F$. For any field in which $x^q-x$ splits, since $x^q-x$ has $q$ distinct roots, the field must have at least $q$ elements. This implies that $F$ is the smallest field in which $x^q-x$ splits, i.e., the splitting field of $x^q-x$. In summary, a finite field of size $q$ must be the splitting field of $x^q-x$ over its prime subfield. Since splitting fields are unique up to isomorphism, a field of size $q$ is unique.
        
        Conversely, given a prime $p$ and its power $q=p^n$, to show that the splitting field of $x^q-x$ over $\mathbf F_p$ has exactly $q$ elements, we show that all fields of order $q=p^n$ exist. Since the splitting field of $x^q-x$ over $\mathbf F_p$ always exists, let $F$ be the set of all roots of $x^q-x$ in this splitting field. We must prove that $F$ is a field, which would make it the splitting field itself. By iterating the Frobenius endomorphism $n$ times, we know that $x\mapsto x^q$ is an endomorphism; thus, for any $\alpha,\beta\in F$, we have $(\alpha\pm\beta)^q=\alpha^q\pm\beta^q$, $(\alpha\beta)^q=\alpha^q\beta^q$, and $(\alpha^{-1})^q=(\alpha^q)^{-1}$. Therefore, the set $F$ is closed under addition, subtraction, multiplication, and division, making it a field. This confirms that $F$ is the splitting field of $x^q-x$ over $\mathbf F_p$.

???+ note "Corollary"
    In a finite field $\mathbf F_q$ ($q>2$), the sum of all non-zero elements is $0$, and their product is $-1$.
    
    ??? note "Proof"
        The non-zero elements of a finite field are exactly the $q-1$ roots of the polynomial $x^{q-1}-1$. Applying Vieta's formulas yields the result.

In the prime field $\mathbf F_p$, the conclusion regarding the product is exactly (a part of) [Wilson's Theorem](../number-theory/factorial.md#wilsons-theorem) in number theory.

### Multiplicative Structure

The multiplicative group of a finite field $\mathbf F_q^\times=\mathbf F_q\setminus\{0\}$ is always a cyclic group.

???+ note "Theorem"
    Any finite subgroup of the multiplicative group of a field $F$ is cyclic.
    
    ??? note "Proof"
        Let $G$ be a subgroup of the multiplicative group of a field $F$ with $|G|=n$. Thus, $G$ is a finite Abelian group. By the Fundamental Theorem of Finite Abelian Groups, $G$ has an invariant factor decomposition $C_{n_1}\times\cdots\times C_{n_s}$ where $n_1\mid\cdots\mid n_s$. Therefore, for all $x \in G$, $x^{n_s}=1$. This means all elements of $G$ are roots of the polynomial $x^{n_s}-1$ over $F$. However, the polynomial $x^{n_s}-1$ has at most $n_s$ distinct roots, so $n\le n_s$. Since $n_s\le n$ is always true, we must have $n_s=n$. This implies $G\cong C_{n_s}$, meaning $G$ is cyclic.

???+ note "Corollary"
    The multiplicative group of a finite field $\mathbf F_q$ is $\mathbf F_q^\times\cong C_{q-1}$.

The cyclic group $\mathbf F_q^\times$ has $\varphi(q-1)$ generators, which are called the primitive elements of the finite field; here, $\varphi(n)$ is the [Euler's totient function](../number-theory/euler-totient.md).

???+ abstract "Primitive Element"
    A generator of the multiplicative group of a finite field $\mathbf F_q$ is called a **primitive element** of $\mathbf F_q$.

??? warning "Primitive elements in simple extensions vs. finite fields"
    Although the term "primitive element" is used in both simple extensions and finite fields, they are not the same. A primitive element in a simple extension is a generator of that extension, while a primitive element in a finite field is a generator of the multiplicative group (as a cyclic group). A primitive element of a finite field viewed as a simple extension of its prime subfield is not necessarily a primitive element of the finite field itself. For example, in $\mathbf F_{25}\cong\mathbf F_5[x]/(x^2+x+1)$, $\overline x$ is a primitive element of the field extension, but it is not a primitive element of the field $\mathbf F_{25}$ because its order is $3$.

??? warning "Primitive elements in $\mathbf F_q$ vs. primitive roots modulo $q$"
    For a finite field $\mathbf F_q$ of odd characteristic, there always exists a [primitive root](./ring-theory.md#applications-multiplicative-group-of-integers-modulo-n) modulo $q$. However, this should not be confused with a primitive element of the finite field $\mathbf F_q$. Although both are generators of their respective multiplicative structures as cyclic groups, $(\mathbf Z/q\mathbf Z)^\times$ and $\mathbf F_q$ are not the same when $q$ is not prime. For instance, the order of the former is $\varphi(q)$ while the order of the latter is $q-1$; the sizes of the two multiplicative groups are different.

Let $\alpha$ be a primitive element of the finite field $\mathbf F_q$. Then, for every non-zero element $x\in\mathbf F_q^\times$, there exists a unique natural number $k<q-1$ such that $x=\alpha^k$; this $k$ is called the **discrete logarithm** of $x$ to the base $\alpha$ in $\mathbf F_q$. Consistent with the case in $\mathbf F_p$, the complexity of [algorithms for discrete logarithms](../number-theory/discrete-logarithm.md) is relatively high.

Through multiplication, a primitive element can generate all non-zero elements of the field. This shows that a finite field, as an extension of its subfield, must be a simple extension.

???+ note "Theorem"
    For a finite field $\mathbf F_q$, let $F$ be a subfield of $\mathbf F_q$. Then $\mathbf F_q$ is a simple algebraic extension of $F$; furthermore, if $\alpha$ is a primitive element of $\mathbf F_q$, then $\mathbf F_q=F(\alpha)$.

The minimal polynomial of a primitive element is an irreducible polynomial over the subfield of the finite field.

### Inclusion Relations

Subfields of finite fields are also finite fields. The inclusion relations between finite fields are determined entirely by their orders.

???+ note "Theorem"
    Let $\mathbf F_q$ and $\mathbf F_r$ be finite fields. Then $\mathbf F_r$ is a subfield of $\mathbf F_q$ if and only if there exists a $k$ such that $q=r^k$. In other words, $\mathbf F_{p^d}$ is a subfield of $\mathbf F_{p^n}$ if and only if $d\mid n$.
    
    ??? note "Proof"
        If $\mathbf F_r$ is a subfield of $\mathbf F_q$, they must have the same characteristic $p$. The field extensions $\mathbf F_q/\mathbf F_r$, $\mathbf F_r/\mathbf F_p$, and $\mathbf F_q/\mathbf F_p$ are all simple algebraic extensions. Let their degrees be $k, d, n$ respectively; then the degrees must satisfy $n=kd$. Furthermore, $r=p^d$ and $q=p^n$, and $q=p^n=p^{kd}=(p^d)^k=r^k$ holds.
        
        Conversely, to show that for all $d\mid n$, $\mathbf F_{p^d}$ is a subfield of $\mathbf F_{p^n}$, let $r=p^d$ and $q=p^n$. Let $F$ be the set of all roots of the equation $x^r-x=0$ in the finite field $\mathbf F_q$. Using the Frobenius endomorphism, it can be shown that the set $F$ forms a field; the key is to prove that there are exactly $r$ such roots, so $F\cong\mathbf F_r$. Since $d\mid n$, $(p^d-1)\mid(p^n-1)$, so $(x^{p^d-1}-1)\mid(x^{p^n-1}-1)$, which implies $(x^r-x)\mid (x^q-x)$. Thus, $x^r-x$ splits in $\mathbf F_q$, and there are $r$ distinct roots in $\mathbf F_q$. This shows $F\cong\mathbf F_r$ is a subfield of $\mathbf F_q$.

This theorem shows that the inclusion relations of finite fields $\mathbf F_{p^n}$ correspond to the divisibility relations of the exponents $n$ in the order $p^n$. The lattice formed by all finite fields $\mathbf F_{p^n}$ of characteristic $p$ is isomorphic to the lattice of integers $n$ under the divisibility relation. Of course, to make operations like intersections of finite fields $\mathbf F_{p^n}$ meaningful, all fields of characteristic $p$ must be embedded into the algebraic closure of $\mathbf F_p$.

???+ note "Theorem"
    Let $F$ be the algebraic closure of $\mathbf F_p$. The set of roots of the polynomial $x^{p^n}-x$ in $F$ forms the finite field $\mathbf F_{p^n}$. Then:
    
    1.  $F=\bigcup_{n=1}^\infty\mathbf F_{p^n}$, i.e., the algebraic closure of $\mathbf F_p$ is the union of all finite fields of characteristic $p$;
    2.  The lattice formed by all finite fields $\mathbf F_{p^n}$ of characteristic $p$ under inclusion is isomorphic to the lattice of integers $n$ under divisibility. Specifically, the intersection $\mathbf F_{p^n}\cap\mathbf F_{p^m}=\mathbf F_{p^{\gcd(n,m)}}$, and the smallest field containing both $\mathbf F_{p^n}$ and $\mathbf F_{p^m}$ is $\mathbf F_{p^n}\mathbf F_{p^m}=\mathbf F_{p^{\operatorname{lcm}(n,m)}}$.
    
    ??? note "Proof"
        The key is to prove the first part, that $\bigcup_{n=1}^\infty\mathbf F_{p^n}$ is the algebraic closure of $\mathbf F_p$. The second part is a simple corollary of the previous theorem regarding subfields of finite fields.
        
        Note that for any $\alpha\in\bigcup_{n=1}^\infty\mathbf F_{p^n}$, there exists $n\in\mathbf N_+$ such that $\alpha\in\mathbf F_{p^n}$, so $\alpha$ is algebraic over $\mathbf F_p$; thus, $\bigcup_{n=1}^\infty\mathbf F_{p^n}$ is an algebraic extension of $\mathbf F_p$. For any polynomial $f(x)$ of degree $m$ over $\mathbf F_p$, it has at most $m$ distinct roots $\{\alpha_i\}_{i=1}^m$ in the algebraic closure $F$. Let $n_i$ be the degree of the minimal polynomial of root $\alpha_i$; then $\alpha_i$ must be contained in the field $\mathbf F_{p^{n_i}}$. Thus, all roots of $f(x)$ are in $\bigcup_{n=1}^\infty\mathbf F_{p^n}$, meaning $f(x)$ splits over $\bigcup_{n=1}^\infty\mathbf F_{p^n}$. By the definition of an algebraic closure, $\bigcup_{n=1}^\infty\mathbf F_{p^n}$ is the algebraic closure of $\mathbf F_p$.

### Automorphism Group

Subfields of a finite field $\mathbf F_q$ are sets of roots of polynomials of the form $x^r-x$. In other words, they are sets of fixed points for the mapping $x\mapsto x^r$. This reveals a profound correspondence between the subfields of a finite field and the subgroups of its automorphism group.

Every field of characteristic $p$ possesses the Frobenius endomorphism $\sigma_p: x\mapsto x^p$. In the case of a finite field $\mathbf F_q$, this is also an automorphism; this demonstrates that finite fields $\mathbf F_q$ are perfect fields. The automorphism group of the field $\mathbf F_q$ is the cyclic group of order $n$, $\langle \sigma_p \rangle$, generated by the Frobenius endomorphism $\sigma_p$.

???+ note "Theorem"
    The automorphism group of a finite field $\mathbf F_q$ is $\operatorname{Aut}(\mathbf F_q)=\langle\sigma_p\rangle$, a cyclic group of order $n$, where the generator $\sigma_p$ is the Frobenius endomorphism $x\mapsto x^p$.
    
    ??? note "Proof"
        First, the Frobenius endomorphism $\sigma_p$ is an automorphism on the finite field $\mathbf F_q$ because an injective map on a finite set is necessarily surjective. Thus, $\sigma_p\in\operatorname{Aut}(\mathbf F_q)$.
        
        Next, the order of $\sigma_p$ is $n$. This is because for all $x\in\mathbf F_q$, $\sigma_p^n(x)=x^{p^n}=x$, so $\sigma_p^n$ is the identity map; furthermore, for any $k<n$, $\sigma_p^k$ is not the identity map, otherwise all elements of $\mathbf F_q$ would be roots of $x^{p^k}-x$, which is impossible.
        
        Finally, $\operatorname{Aut}(\mathbf F_q)$ has at most $n$ elements. Let $\alpha$ be a primitive element of $\mathbf F_q$; then an automorphism $\sigma\in \operatorname{Aut}(\mathbf F_q)$ is uniquely determined by its value $\sigma(\alpha)$ at $\alpha$. However, $\sigma$ must map $\alpha$ to one of its conjugates; otherwise, $\alpha$ and $\sigma(\alpha)$ would no longer be roots of the same minimal polynomial. There are only $n$ such conjugates, which implies that $\operatorname{Aut}(\mathbf F_q)$ has at most $n$ elements.
        
        Therefore, the $n$ elements in $\operatorname{Aut}(\mathbf F_q)$ are exactly those in $\langle\sigma_p\rangle$. The theorem is proven.

There is a one-to-one correspondence between the subgroups of the automorphism group $\operatorname{Aut}(\mathbf F_q)$ and the subfields of the finite field $\mathbf F_q$.

???+ note "Theorem"
    Let $\mathbf F_q$ be a finite field, $\mathcal F$ be the set of all its subfields, and $\mathcal G$ be the set of all subgroups of its automorphism group $\operatorname{Aut}(\mathbf F_q)$. Then:
    
    1.  For $F\in\mathcal F$, let $\operatorname{Aut}(\mathbf F_q/F)$ be the set of automorphisms in $\operatorname{Aut}(\mathbf F_q)$ that fix $F$, i.e., $\operatorname{Aut}(\mathbf F_q/F)=\{\sigma\in\operatorname{Aut}(\mathbf F_q):\forall x\in F(\sigma(x)=x)\}$, then $\operatorname{Aut}(\mathbf F_q/F)\le\operatorname{Aut}(\mathbf F_q)$;
    2.  For $G\in\mathcal G$, let $F^G$ be the set of fixed points of all automorphisms in $G$, i.e., $F^G=\{x\in\mathbf F_q:\forall\sigma\in G(\sigma(x)=x)\}$, then $F^G$ is a subfield of $\mathbf F_q$;
    3.  The mapping $F\rightarrow\operatorname{Aut}(\mathbf F_q/F)$ and the mapping $G\rightarrow F^G$ are inverses of each other, providing a one-to-one correspondence between $\mathcal F$ and $\mathcal G$;
    4.  This correspondence maps the extension relationship between subfields to the inclusion relationship between subgroups, i.e., for any $F_1\subseteq F_2$, we have $\operatorname{Aut}(\mathbf F_q/F_2)\le\operatorname{Aut}(\mathbf F_q/F_1)$.

This conclusion is a special case of the Fundamental Theorem of Galois Theory, which links field extensions with group theory, allowing field extension problems to be solved using group-theoretic methods.

### Irreducible Polynomials

Irreducible polynomials over a finite field $\mathbf F_q$ are easy to determine. Since every irreducible polynomial of degree $n$ over $\mathbf F_q$ corresponds to an algebraic extension of degree $n$, and such an extension is unique, the roots of all irreducible polynomials of degree $n$ can be found in $\mathbf F_{q^n}$. This implies that an irreducible polynomial of degree $n$ over $\mathbf F_q$ must be a factor of $x^{q^n}-x$. To determine all irreducible polynomials of degree $n$ over $\mathbf F_q$, one must examine the factorization of $x^{q^n}-x$ over $\mathbf F_q$. This is very similar to the case of cyclotomic polynomials.

Algebraic elements over a finite field $\mathbf F_q$ can be classified by the degree of their minimal polynomials. Let $P_n$ be the set of algebraic elements whose minimal polynomial has degree exactly $n$. Then

$$
\mathbf F_{q^n} = \bigcup_{d\mid n}P_d.
$$

This corresponds to the factorization

$$
x^{q^n}-x = \prod_{d|n}\prod_{\zeta\in P_d}(x-\zeta).
$$

Since an irreducible polynomial of degree $n$ has $n$ roots, and the minimal polynomials of these roots all have degree $n$, an irreducible polynomial of degree $n$ must be a factor of the polynomial

$$
\prod_{\zeta\in P_n}(x-\zeta) = \prod_{d\mid n}\left(x^{q^d}-x\right)^{\mu(n/d)}
$$

This expression is obtained by applying [Möbius Inversion](../number-theory/mobius.md) to the previous factorization. Since the degree of this polynomial is

$$
\sum_{d\mid n}\mu(d)q^{n/d},
$$

the total number of monic irreducible polynomials of degree $n$ over $\mathbf F_q$ is

$$
\frac1n\sum_{d\mid n}\mu(d)q^{n/d}
$$

This is exactly the number of non-periodic necklaces of length $n$ that can be formed with $q$ colors (without considering rotations) ([Proof](../combinatorics/polya.md#cyclic-groups)), and is therefore also called the necklace polynomial.

???+ note "Theorem"
    Irreducible polynomials of any degree exist over a finite field $\mathbf F_q$.

Because irreducible polynomials over finite fields have a simple structure, factorization of polynomials over finite fields is quite easy. For example, to determine all irreducible factors of degree $n$ for a given polynomial, one only needs to compute the greatest common divisor of the given polynomial and $x^{q^n}-x$ [^ddf]. Similarly, if a polynomial of degree $n$ is coprime to $x^{q^k}-x$ for all $k < n$, it can be concluded that the polynomial is irreducible over $\mathbf F_q$.

As mentioned earlier, the roots of an irreducible polynomial over a finite field are not necessarily primitive elements of the corresponding extension field. The minimal polynomial of a primitive element of the finite field $\mathbf F_q$ over its prime subfield $\mathbf F_p$ is also called a **primitive polynomial** [^prim-poly] over $\mathbf F_p$. Using such a polynomial to construct an extension field ensures that $\overline x$ is necessarily a primitive element of the extension field. Primitive polynomials of degree $n$ over $\mathbf F_p$ can be obtained by factoring the cyclotomic polynomial $\Phi_{p^n-1}(x)$ over $\mathbf F_p$.

???+ note "Theorem"
    Let $p$ be a prime, $n$ be a positive integer, and $p\perp n$. Let $d$ be the order of the element $p$ in the multiplicative group $(\mathbf Z/n\mathbf Z)^\times$. Then, the cyclotomic polynomial $\Phi_n(x)$ can be factored over the field $\mathbf F_p$ into $\dfrac{\varphi(n)}{d}$ irreducible polynomials of degree $d$ over $\mathbf F_p$; furthermore, these factors are primitive polynomials if and only if $n=p^d-1$. In particular, the cyclotomic polynomial $\Phi_n(x)$ is irreducible over $\mathbf F_p$ if and only if $p$ is a primitive root modulo $n$.
    
    ??? note "Proof"
        If we note that the roots of the $n$-th cyclotomic polynomial are all primitive $n$-th roots of unity in $\mathbf F_p$, and the degree $d$ of the minimal polynomial of a primitive $n$-th root of unity is the number of its conjugates (including itself), which is equal to the length of its orbit under the automorphism group $\langle\sigma_p\rangle$, then we know $d$ is the orbit length of the mapping $\zeta^i\mapsto\zeta^{ip}$ in $\{\zeta^i:i\perp n\}$, which is the order of the element $p$ in the multiplicative group $(\mathbf Z/n\mathbf Z)^\times$. If one does not wish to rely on Galois theory, this can also be proven by showing that $d$ is the smallest positive integer such that $(x^n-1)\mid(x^{p^d-1}-1)$. The remaining conclusions are obvious.

Although irreducible polynomials are important for the implementation of finite fields, there is no efficient deterministic method to find an irreducible polynomial of degree $n$ over a finite field $\mathbf F_q$. Generally, one can generate such irreducible polynomials randomly. Since irreducible polynomials account for a proportion of $\Theta(1/n)$ among all monic polynomials of degree $n$, one can randomly generate a monic polynomial of degree $n$ and check if it is irreducible. This approach expects to find an irreducible polynomial after generating $\Theta(n)$ monic polynomials. Of course, irreducible polynomials generated this way are not necessarily primitive, and their coefficients may not be simple. In practice, if the size of the finite field is predetermined, one can often look up a table [^list-prim-poly] to find primitive polynomials with simple coefficients, which facilitates subsequent calculations.

### Reference Implementation

This section provides a naive implementation of a finite field for reference. The code includes a method for randomly generating an irreducible polynomial.

??? example "Reference Implementation"
    ```cpp
    #include <iostream>
    #include <random>
    #include <vector>

    class FiniteField {
      int p, k;
      std::vector<int> mod;  // Monic.

      // Remove leadings zeros of a polynomial.
      static void trim(std::vector<int>& poly) {
        int m = poly.size();
        for (; m && !poly[m - 1]; --m);
        poly.resize(m);
      }

      // Binary exponentiation mod p.
      int pow(int a, int b) const {
        int res = 1, po = a;
        while (b) {
          if (b & 1) res = (long long)res * po % p;
          po = (long long)po * po % p;
          b >>= 1;
        }
        return res;
      }

      // Multiplicative inverse mod p.
      int inv(int a) const { return pow(a, p - 2); }

      // Polynomial GCD. Inputs are supposed to have no leading zeros.
      std::vector<int> poly_gcd(const std::vector<int>& lhs,
                                const std::vector<int>& rhs) const {
        if (lhs.size() < rhs.size()) {
          return poly_gcd(rhs, lhs);
        } else if (rhs.size()) {
          auto rem = lhs;  // remainder.
          long long v = inv(rhs.back());
          for (int i = rem.size() - rhs.size(); i >= 0; --i) {
            auto d = v * (p - rem[i + rhs.size() - 1]) % p;
            for (int j = 0; j < rhs.size(); ++j) {
              rem[i + j] = (rem[i + j] + d * rhs[j]) % p;
            }
          }
          trim(rem);  // Remove leading zeros.
          return poly_gcd(rhs, rem);
        } else {
          return lhs;
        }
      }

      // Polynomials Ex-GCD. Inputs are supposed to have no leading zeros.
      void poly_ex_gcd(const std::vector<int>& lhs, const std::vector<int>& rhs,
                       std::vector<int>& x, std::vector<int>& y) const {
        if (lhs.size() < rhs.size()) {
          poly_ex_gcd(rhs, lhs, y, x);
        } else if (rhs.size()) {
          std::vector<int> quo(lhs.size() - rhs.size() + 1);  // quotient.
          auto rem = lhs;                                     // remainder.
          long long v = inv(rhs.back());
          for (int i = rem.size() - rhs.size(); i >= 0; --i) {
            quo[i] = v * rem[i + rhs.size() - 1] % p;
            long long d = p - quo[i];  // d = -quo[i].
            for (int j = 0; j < rhs.size(); ++j) {
              rem[i + j] = (rem[i + j] + d * rhs[j]) % p;
            }
          }
          trim(rem);  // Remove leading zeros.
          // Recursively ex_gcd.
          poly_ex_gcd(rhs, rem, y, x);
          // y -= a/b*x.
          if (y.size() < quo.size() + x.size() - 1) {
            y.resize(quo.size() + x.size() - 1, 0);
          }
          for (int i = 0; i < quo.size(); ++i) {
            for (int j = 0; j < x.size(); ++j) {
              y[i + j] = (y[i + j] - (long long)quo[i] * x[j]) % p;
              if (y[i + j] < 0) y[i + j] += p;
            }
          }
          trim(y);  // Remove leading zeros.
        } else {
          // x = 1, y = 0.
          x.assign(1, inv(lhs.back()));
          y.clear();
        }
      }

     public:
      // Class for Finite Field Elements.
      struct Element {
        const FiniteField* gf;
        std::vector<int> a;

        // Element initialization as zero.
        Element(const FiniteField* gf) : gf(gf), a(gf->k) {}

        // Element initialization from the numeric representation.
        Element(const FiniteField* gf, int id) : gf(gf), a(gf->k) {
          for (int i = 0; i < gf->k; ++i) {
            a[i] = id % gf->p;
            id /= gf->p;
          }
        }

        // Generate the numeric representation from an element.
        int idx() const {
          int id = 0;
          for (int i = gf->k - 1; i >= 0; --i) {
            id = id * gf->p + a[i];
          }
          return id;
        }

        // Access the i-th coefficient.
        int& operator[](int i) { return a[i]; }

        // Addition.
        Element& operator+=(const Element& rhs) {
          for (int i = 0; i < gf->k; ++i) {
            a[i] += rhs.a[i];
            if (a[i] >= gf->p) a[i] -= gf->p;
          }
          return *this;
        }

        // Addition.
        Element operator+(const Element& rhs) const {
          Element res(*this);
          res += rhs;
          return res;
        }

        // Subtraction.
        Element& operator-=(const Element& rhs) {
          for (int i = 0; i < gf->k; ++i) {
            a[i] -= rhs.a[i];
            if (a[i] < 0) a[i] += gf->p;
          }
          return *this;
        }

        // Subtraction.
        Element operator-(const Element& rhs) const {
          Element res(*this);
          res -= rhs;
          return res;
        }

        // Multiplication by a scalar.
        Element& operator*=(int x) {
          for (int i = 0; i < gf->k; ++i) {
            a[i] = (long long)a[i] * x % gf->p;
          }
          return *this;
        }

        // Multiplication by a scalar.
        Element operator*(int x) const {
          Element res(*this);
          res *= x;
          return res;
        }

        // Multiplication by x.
        Element& shift() {
          long long d = gf->p - a.back();  // d = -a[k-1].
          for (int i = gf->k - 1; i >= 0; --i) {
            a[i] = ((i ? a[i - 1] : 0) + d * gf->mod[i]) % gf->p;
          }
          return *this;
        }

        // Multiplication.
        Element& operator*=(const Element& rhs) {
          Element prod(*this);
          *this *= rhs.a[0];
          for (int j = 1; j < gf->k; ++j) {
            prod.shift();
            *this += prod * rhs.a[j];
          }
          return *this;
        }

        // Multiplication.
        Element operator*(const Element& rhs) const {
          Element res(*this);
          res *= rhs;
          return res;
        }

        // Binary exponentiation.
        Element pow(int b) const {
          Element res(gf, 1);
          Element po(*this);
          while (b) {
            if (b & 1) res *= po;
            po = po * po;
            b >>= 1;
          }
          return res;
        }

        // Multiplicative inverse.
        Element inv() const {
          Element res(gf);
          auto& x = res.a;
          std::vector<int> y;
          auto lhs = a;
          trim(lhs);
          auto rhs = gf->mod;
          gf->poly_ex_gcd(lhs, rhs, x, y);
          x.resize(gf->k);
          return res;
        }

        // Division.
        Element& operator/=(const Element& rhs) {
          *this *= rhs.inv();
          return *this;
        }

        // Division.
        Element operator/(const Element& rhs) const {
          Element res(*this);
          res /= rhs;
          return res;
        }
      };

     private:
      // Check whether the current MOD is irreducible.
      bool checkIrreducible() const {
        Element f(this, p);
        for (int j = 1; j < k; ++j) {
          // F = X^{p^j} mod MOD.
          f = f.pow(p);
          // G = X^{p^j}-X mod MOD.
          auto g = f.a;
          g[1] = g[1] ? g[1] - 1 : p - 1;
          trim(g);
          // H = MOD.
          auto h = mod;
          // Reducible if deg(GCD(G,H))>0.
          if (poly_gcd(h, g).size() > 1) return false;
        }
        return true;
      }

     public:
      FiniteField(int p, int k) : p(p), k(k), mod(k + 1, 1) {
        do {  // Randomly generate a polynomial.
          for (int i = 0; i < k; ++i) {
            mod[i] = rand() % p;
          }
        } while (!checkIrreducible());
      }
    };

    int main() {
      int p = 13331, k = 50;
      FiniteField gf(p, k);
      FiniteField::Element e1(&gf, rand() + 1);
      FiniteField::Element e2(&gf, rand() + 1);
      FiniteField::Element e3(&gf, rand() + 1);
      // Test Frobenius endomorphism.
      std::cout
          << ((e1 * e2 + e3).pow(p) - e1.pow(p) * e2.pow(p) - e3.pow(p)).idx();
      // Test inverse.
      std::cout << ((e1 * e2).inv() - e1.inv() / e2).idx();
      return 0;
    }
    ```

In cryptography, finite fields with characteristic $2$ are the most commonly used. For such fields, elements can be stored as bit strings, and field operations can be implemented using bitwise operations.

## Applications

This section lists some applications of field extensions in competitive programming. The most common scenario is when calculating arithmetic expressions over a field, where it becomes necessary to introduce elements not present in the original field to make direct calculation possible. Readers should be familiar with using complex numbers to solve problems involving real numbers; this is an example of an extension over the real field. What might be less familiar is the extension over finite fields. Therefore, we focus here on extensions over finite fields, especially extensions over the prime field $\mathbf F_p$.

In some cases, field extensions can reduce computational complexity and are thus necessary, such as the [Fast Fourier Transform](../poly/fft.md) over the real field. In other cases, field extensions are just one of many ways to solve a problem, and there is usually a similar method with comparable complexity that avoids using field extensions, such as the calculation of the Fibonacci sequence mentioned immediately below. While understanding these applications, readers should compare the pros and cons of different methods to choose the appropriate one when solving problems.

### Fibonacci Sequence

For the calculation of the [Fibonacci sequence](../combinatorics/fibonacci.md), common methods include $O(n)$ linear recurrence and $O(\log n)$ matrix exponentiation. In fact, it can also be solved using field extensions, with the same $O(\log n)$ time complexity. The Fibonacci sequence has a closed-form expression:

$$
f(n) = \frac{1}{\sqrt{5}}\left(\left(\frac{1+\sqrt{5}}{2}\right)^n-\left(\frac{1-\sqrt{5}}{2}\right)^n\right).
$$

Now, consider calculating $f(n)$ modulo a prime $p\neq 5$[^fib-p5]. To transform this into a calculation over the finite field $\mathbf F_p$, the first step is to resolve the meaning of $\sqrt 5$ in $\mathbf F_p$. From an algebraic perspective, it is the square root of the element $5$. Therefore, if the square root of $5$ exists in $\mathbf F_p$ (i.e., $5$ is a quadratic residue modulo $p$), one can directly calculate the quadratic residue and substitute it into the formula. Otherwise, one must perform calculations in the extension field $\mathbf F_p(\sqrt 5)\cong\mathbf F_p[x]/(x^2-5)$.

Of course, when calculating in an extension field, it is not strictly necessary to add $\sqrt 5$. For instance, for the Fibonacci sequence, one could let $\phi$ be a root of the polynomial $x^2-x-1$, so that $f(n)$ can be written as:

$$
f(n)=\frac{\phi^n-(-\phi)^{-n}}{2\phi-1}=\frac{\phi^n-(1-\phi)^n}{2\phi-1}.
$$

If $5$ is not a quadratic residue modulo $p$, the polynomial $x^2-x-1$ is irreducible. In this case, one can perform calculations in the extension field $\mathbf F_p(\phi)\cong\mathbf F_p[x]/(x^2-x-1)$ to obtain the same result as above.

The method for calculating the Fibonacci sequence can certainly be generalized to other cases. However, one point should be noted: the irreducibility of polynomials over finite fields is not the same as over the field of rational numbers. For example, $x^4-10x^2+1$ is irreducible over $\mathbf Q$, and its corresponding splitting field is $\mathbf Q(\sqrt 2+\sqrt 3)=\mathbf Q(\sqrt 2,\sqrt 3)$. However, in $\mathbf F_p$, if both $2$ and $3$ are not quadratic residues modulo $p$, it is the product of two irreducible polynomials; that is, the square root $\sqrt 3$ already exists in the extension field $\mathbf F_p(\sqrt 2)$ without further extension.

### "Extensions" over Rings

As shown in the previous section, field extensions have various limitations. For the calculation of the Fibonacci sequence, the extension field method only solves the case where the modulus $p$ is prime and $5$ is not a quadratic residue modulo $p$. However, it should be noted that the discussion in the [Algebraic Extension](#algebraic-extensions) section indicates that if division is not required in the expanded structure, one can extend rings[^ring-extension]. This section briefly discusses this method using the calculation of the Fibonacci sequence under an arbitrary modulus $m$ as an example. Other common scenarios that do not involve excessive division, such as determinant calculation and Fast Fourier Transform, can also be approached this way when necessary.

Let $m$ be an arbitrary positive integer, and $f(n)$ be the $n$-th term of the Fibonacci sequence. The problem is to calculate $f(n)\bmod m$. In principle, one needs to perform calculations over $\mathbf Z/m\mathbf Z$. However, as shown in the previous section, the irreducibility of the polynomial $x^2-x-1$ and the existence of multiple roots vary with different moduli, so the closed-form expressions for the Fibonacci sequence can differ significantly. Furthermore, if $\mathbf Z/m\mathbf Z$ is not a field, the elements in the extension often lack valid inverses (for example, modulo $5$, the denominator $\sqrt 5$ is simply zero). Despite these issues, under the condition that coefficients are taken modulo $m$, calculating the remainder:

$$
(1-x)^n-x^n\mod{x^2-x-1}
$$

of the constant term is sufficient. Comparing this to the closed-form formula above, the rationality of this approach is clear: it is equivalent to calculating the value of:

$$
f(n)=\frac{(1-\phi)^n-\phi^n}{1-2\phi}
$$

in the "extension" $(\mathbf Z/m\mathbf Z)[x]/(x^2-x-1)$, where $\phi$ is a root of $x^2-x-1$.

Although not immediately obvious, this approach is valid. Note that in the extension of the rational field $\mathbf Q(\phi)\cong\mathbf Q[x]/(x^2-x-1)$, the closed-form formula holds. This implies that in $\mathbf Q[x]$:

$$
(1-x)^n-x^n \equiv f(n)(1-2x) \pmod{x^2-x-1}
$$

holds. This only involves polynomials with integer coefficients, so it also holds in $\mathbf Z[x]$. Writing this as division with remainder and taking the coefficients modulo $m$ on both sides yields an identity in $(\mathbf Z/m\mathbf Z)[x]$. This conclusion holds for any $m$.

In general, if an expression can be calculated in an extension field of the rational field $\mathbf Q$, one can always clear the denominators to obtain a conclusion in $\mathbf Z[x]$, and then take the result modulo $m$ to obtain a conclusion in $(\mathbf Z/m\mathbf Z)[x]$. The key to this approach working is that the step of clearing denominators should not cause "irreparable" consequences. For example, in the Fibonacci sequence calculation, if one uses the coefficient of the linear term instead of the constant term, the coefficient contains a factor of $2$. If $2$ has no inverse modulo $m$ (i.e., $m$ is even), one cannot recover the value of $f(n)$. Similarly, if one uses a closed-form formula containing $(-\phi)^{-n}$ terms, the step of clearing denominators introduces factors that are difficult to handle, making it impossible to derive the conclusion from the result after taking the remainder. Therefore, choosing the appropriate calculation process is the key to applying this technique.

### Cipolla's Algorithm

This is a classic example of using an extension of a finite field for calculation. For a quadratic residue $a$ modulo $p \neq 2$, finding its square root means finding $x$ such that $x^2 \equiv a \pmod p$. Although this is a problem over $\mathbf F_p$, [Cipolla's Algorithm](../number-theory/quad-residue.md#cipollas-algorithm) performs calculations over the finite field $\mathbf F_{p^2}$. This section explains the algorithm using field theory language. For the elementary number theory proof, refer to the provided link.

Specifically, Cipolla's algorithm first chooses $r$ such that $r^2-a$ is a quadratic non-residue modulo $p$, which means $x^2-(r^2-a)$ is an irreducible polynomial. Thus, letting $u=r^2-a$, we can consider the extension field $\mathbf F_p(\sqrt u)$. Because the Frobenius endomorphism can only map an element to its conjugate, and such a conjugate is unique in a quadratic extension, we have $(r-\sqrt u)^p=r+\sqrt u$. Therefore, $(r-\sqrt u)^{p+1}=(r+\sqrt u)(r-\sqrt u)=r^2-u=a$. Thus, to determine the square root, one only needs to calculate $(r-\sqrt u)^{(p+1)/2}$. This value must lie in $\mathbf F_p$ because the splitting field of $x^2-a$ is $\mathbf F_p$ itself.

## Practice Problems

Finally, here are some problems that directly apply the content of this article to deepen understanding. Note, however, that much of this material is not a standard topic in competitive programming.

-   Cyclotomic Polynomials:
    -   [Luogu P1520 Factorization](https://www.luogu.com.cn/problem/P1520)
    -   [Gym102114C Call It What You Want](https://codeforces.com/gym/102114/problem/C)
-   Finite Fields:
    -   [Luogu P3923 University Math Problem](https://www.luogu.com.cn/problem/P3923)
    -   [\[COTS 2021\] Vegetable Jelo](https://www.luogu.com.cn/problem/P11192)
    -   [CF1310F. Bad Cryptography](https://codeforces.com/problemset/problem/1310/F)
    -   [LOJ 178. Polynomial Root Finding](https://loj.ac/p/178)
-   Field Extensions:
    -   [\[Oleksandr Kulkov Contest 2\] Problem A. Square Root Partitioning](https://codeforces.com/gym/102354/problem/A)
    -   [CF1103E. Radix Sum](https://codeforces.com/problemset/problem/1103/E)

[^fib-p5]: If $p=5$, the polynomial $x^2-x-1$ has a double root $3$ in $\mathbf F_5$, and the closed-form formula involves division by $5$, which is not allowed.
[^ring-extension]: Strictly speaking, this is an extension of the ring $\mathbf Z/m\mathbf Z$ by a polynomial, not a field extension.

## References and Notes

-   Dummit, D.S. and Foote, R.M. (2004) Abstract Algebra. 3rd Edition, John Wiley & Sons, Inc.
-   [Milne, J.S. Fields and Galois Theory.](https://www.jmilne.org/math/CourseNotes/FT.pdf)
-   [Factorization of polynomials - Wikipedia](https://en.wikipedia.org/wiki/Factorization_of_polynomials)
-   [Factorization of polynomials over finite fields - Wikipedia](https://en.wikipedia.org/wiki/Factorization_of_polynomials_over_finite_fields)
-   [Cyclotomic Polynomial - Wikipedia](https://en.wikipedia.org/wiki/Cyclotomic_polynomial)
-   [Brett Porter's Notes on Cyclotomic Polynomials](https://www.whitman.edu/documents/academics/majors/mathematics/2015/Final%20Project%20-%20Porter%2C%20Brett.pdf)
-   [Jordan Bell's Notes on Cyclotomic Polynomials](https://jordanbell.info/LaTeX/mathematics/cyclotomic/cyclotomic.pdf)
-   [Michel Waldschmidt. An introduction to the theory of finite fields](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/FiniteFields.pdf)
-   [Finite Field Arithmetic - Wikipedia](https://en.wikipedia.org/wiki/Finite_field_arithmetic)

[^subfield-one]: This is because the identity element $1_E$ of the field $E$ must satisfy the relation $x^2-x=0$ over $F$, and the latter has only two roots, $0_F$ and $1_F$, in the field $F$. Since the definition of a field requires $1_E\neq 0_E$, it must be that $1_E=1_F$ and $0_E=0_F$.

[^initial-object-ring]: In the language of category theory, this means that $\mathbf Z$ is the [initial object](https://en.wikipedia.org/wiki/Initial_and_terminal_objects) in the category of unital rings.

[^polynomial-universal]: Strictly speaking, this refers to the [universal property](https://en.wikipedia.org/wiki/Polynomial_ring#Polynomial_evaluation) of the polynomial ring $R[x]$.

[^multi-poly-ring]: The polynomial ring here has an infinite number of indeterminates. To define such a polynomial ring, one must first define monomials. Let $X$ be the set of indeterminates; then a monomial over $X$ is a function $\alpha:X\rightarrow\mathbf N$ that is non-zero for only finitely many indeterminates, which can be denoted as $x_{i_1}^{\alpha(i_1)}\cdots x_{i_k}^{\alpha(i_k)}$, where $i_1,\cdots,i_k$ are the indices of the indeterminates for which $\alpha$ is non-zero. A polynomial is a linear combination of a finite number of such monomials. They form a ring under the correspondingly defined addition and multiplication operations. For the case of a finite number of indeterminates, it can be proven that this definition is consistent with the recursive definition given in the [Multivariate Polynomial Ring](./ring-theory.md#multivariate-polynomial-rings) section.

[^fundamental-algebra]: Although it is called the Fundamental Theorem of Algebra, this conclusion is not purely algebraic, because the construction of the real number field requires topological structures.

[^ddf]: This statement is slightly imprecise because one would also obtain irreducible factors of degree $d\mid n$. However, since the algorithm typically separates factors starting from smaller degrees, by the time one separates irreducible factors of degree $n$, the smaller factors should have already been separated, so this statement is acceptable.

[^prim-poly]: Do not confuse this name with the "primitive polynomial" in polynomial theory (i.e., a polynomial whose coefficients have a greatest common divisor of one).

[^list-prim-poly]: For example, the appendix of [Hansen, T., & Mullen, G. L. (1992). Primitive polynomials over finite fields. Mathematics of computation, 59(200), 639-643](https://www.ams.org/journals/mcom/1992-59-200/S0025-5718-1992-1134730-7/S0025-5718-1992-1134730-7.pdf) provides such a list.

[^fib-p5]: When $p=5$, the characteristic equation of the Fibonacci sequence, $x^2-x-1=0$, has a repeated root $x=3$. Thus, in $\mathbf F_5$, the general term formula for the Fibonacci sequence is $f(n)=n3^{n-1}$.

[^ring-extension]: The term "extension of rings" generally has two meanings: one is a [generalization of group extensions](https://en.wikipedia.org/wiki/Algebra_extension), and the other is a [generalization of field extensions](https://en.wikipedia.org/wiki/Subring#Ring_extensions). This article refers to the second meaning. More specifically, the extensions involved in this section are [integral extensions](https://en.wikipedia.org/wiki/Integral_element#Integral_extensions) over commutative unital rings, which are generalizations of the concept of algebraic extensions over fields to commutative unital rings.
