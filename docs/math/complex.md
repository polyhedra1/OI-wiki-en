If you have already learned about complex numbers, please skip this page.

Learning about complex numbers requires some background in vectors. If you have not learned about vectors, please proceed to the [Vector page](../math/linear-algebra/vector.md).

## Complex Numbers

### Introduction

???+ note "Note"
    The following introduction is derived from the People's Education Press High School Mathematics A-Edition, Compulsory Book 2.

From the perspective of equations, whether a negative real number can have a square root is equivalent to asking whether the equation $x^2+a=0 (a>0)$ has a solution, which can further be reduced to whether the equation $x^2+1=0$ has a solution.

Reviewing the history of number set expansion, we can see that each expansion is closely related to practical needs. For example, to measure the diagonal of a square and to solve equations like $x^2-2=0$ which have no solutions in the set of rational numbers, humans expanded the set of rational numbers to the set of real numbers. After the expansion, the addition and multiplication operations defined in the set of real numbers were consistent with those in the set of rational numbers, and both addition and multiplication satisfied the commutative and associative laws, while multiplication satisfied the distributive law over addition.

Following this line of thought, to solve the problem that $x^2+1=0$ has no solution in the real number system, we imagine introducing a new number $\mathrm{i}$ such that $x=\mathrm{i}$ is a solution to $x^2+1=0$, meaning $\mathrm{i}^2=-1$.

Think: If we add the newly introduced number $\mathrm{i}$ to the set of real numbers, we hope that $\mathrm{i}$ and real numbers can still be added and multiplied just like real numbers, and that addition and multiplication satisfy the commutative and associative laws, and multiplication satisfies the distributive law over addition. What numbers would the new number system consist of after this expansion?

Following this idea, we multiply the real number $b$ by $\mathrm{i}$ to get $b\mathrm{i}$, and add the real number $a$ to $b\mathrm{i}$ to get $a+b\mathrm{i}$. Note that all real numbers and $\mathrm{i}$ can be written in the form $a+b\mathrm{i}(a,b\in \mathbf{R})$, so these numbers are all in the expanded set.

### Definition

We define a number of the form $a+b\mathrm{i}$, where $a,b\in \mathbf{R}$, as a **complex number**, where $\mathrm{i}$ is called the **imaginary unit**. The set of all complex numbers is called the **set of complex numbers**, denoted by $\mathbf{C}$.

A complex number is usually represented by $z$, i.e., $z=a+b\mathrm{i}$. This form is called the **algebraic form of a complex number**. Here, $a$ is called the **real part** of $z$, denoted by $\operatorname{Re}(z)$, and $b$ is called the **imaginary part** of $z$, denoted by $\operatorname{Im}(z)$. Unless otherwise specified, $a,b\in \mathbf{R}$.

For a complex number $z$, it is a real number if and only if $b=0$; it is an imaginary number if $b\not = 0$; and it is a pure imaginary number if $a=0$ and $b\not = 0$.

The relationship between pure imaginary numbers, imaginary numbers, real numbers, and complex numbers is shown in the figure below.

![](./images/complex-relation.svg)

## Properties and Operations

### Geometric Interpretation

We now know that numbers of the form $a+b\mathrm{i}$ are called complex numbers, and we have provided their definitions and classifications. We can further explore their deeper properties.

We placed all real numbers on a number line and found that points on the number line correspond one-to-one with real numbers. We consider treating complex numbers in the same way.

First, we define **equality of complex numbers**: two complex numbers $z_1=a+b\mathrm{i}$ and $z_2=c+d\mathrm{i}$ are equal if and only if $a=c$ and $b=d$.

This definition is very natural and requires no further explanation.

In other words, we can represent a complex number $z=a+b\mathrm{i}$ with a unique ordered pair of real numbers $(a,b)$. Relating this to the Cartesian coordinate system, we see that **the set of complex numbers corresponds one-to-one with the set of points in the Cartesian plane**. We have found a geometric interpretation for complex numbers.

This Cartesian plane is no longer ordinary because the points in it have a special meaning—representing a complex number. Therefore, we call this plane the **complex plane**, the $x$-axis the **real axis**, and the $y$-axis the **imaginary axis**. We further state: **The set of complex numbers corresponds one-to-one with the set of all points in the complex plane.**

Considering our knowledge of plane vectors, we find that the coordinate representation of a vector is also an ordered pair of real numbers $(a,b)$. Clearly, the complex number $z=a+b\mathrm{i}$ corresponds to the point $Z(a,b)$ in the complex plane, and it also corresponds to the plane vector $\overrightarrow{OZ}=(a,b)$. Thus, we have found another geometric interpretation: **The set of complex numbers corresponds one-to-one with the set of vectors in the complex plane (the real number $0$ corresponds to the zero vector).**

Following this, we transfer our knowledge of vectors to complex numbers and define the **modulus of a complex number** as the modulus of the vector corresponding to the complex number. The modulus of $z=a+b\mathrm{i}$ is $|z|=\sqrt{a^2+b^2}$.

For convenience, we often refer to the complex number $z=a+b\mathrm{i}$ as point $Z$ or vector $\overrightarrow {OZ}$, and stipulate that equal vectors represent the same complex number.

Also, from vector knowledge, we find that imaginary numbers cannot be compared in terms of magnitude (whereas real numbers can).

### Addition and Subtraction

For complex numbers $z_1=a+b\mathrm{i}$ and $z_2=c+d\mathrm{i}$, the addition rule is defined as follows:

$$
z_1+z_2=(a+c)+(b+d)\mathrm{i}
$$

Clearly, the sum of two complex numbers is still a complex number.

Considering vector addition, we find that complex addition follows the same rules as vector addition, which further proves the validity of the geometric interpretation of complex numbers.

It can also be verified that complex addition satisfies the **commutative law** and **associative law**. That is:

$$
\begin{aligned}
z_1+z_2&=z_2+z_1\\
(z_1+z_2)+z_3&=z_1+(z_2+z_3)
\end{aligned}
$$

Subtraction is the inverse operation of addition, so the subtraction rule can be derived from the addition rule and the definition of equality:

$$
z_1-z_2=(a-c)+(b-d)\mathrm{i}
$$

This also conforms to vector subtraction.

### Multiplication, Division, and Conjugation

For complex numbers $z_1=a+b\mathrm{i}$ and $z_2=c+d\mathrm{i}$, the multiplication rule is defined as follows:

$$
\begin{aligned}
z_1z_2&=(a+b\mathrm{i})(c+d\mathrm{i})\\
&=ac+bc\mathrm{i}+ad\mathrm{i}+bd\mathrm{i}^2\\
&=(ac-bd)+(bc+ad)\mathrm{i}
\end{aligned}
$$

It can be seen that multiplying two complex numbers is similar to multiplying two polynomials; one simply replaces $\mathrm{i}^2$ with $-1$ and combines the real and imaginary parts separately.

Complex multiplication is similar to the form of the vector product.

It is easy to see that complex multiplication satisfies the **commutative law**, **associative law**, and **distributive law over addition**:

-   $z_1z_2=z_2z_1$
-   $(z_1z_2)z_3=z_1(z_2z_3)$
-   $z_1(z_2+z_3)=z_1z_2+z_1z_3$

Since complex numbers satisfy these operational laws, **multiplication formulas in the real field are also applicable in the complex field**.

Division is the inverse operation of multiplication. We can derive it as follows:

$$
\begin{aligned}
\frac{a+b\mathrm{i}}{c+d\mathrm{i}}&=\frac{(a+b\mathrm{i})(c-d\mathrm{i})}{(c+d\mathrm{i})(c-d\mathrm{i})}\\
&=\frac{ac+bd}{c^2+d^2}+\frac{bc-ad}{c^2+d^2}\mathrm{i} &(c+d\mathrm{i}\not =0)
\end{aligned}
$$

Since vectors do not have division, we do not discuss the relationship with vectors here.

To rationalize the denominator, we multiplied by $c-d\mathrm{i}$. This expression is significant.

For a complex number $z=a+b\mathrm{i}$, $a-b\mathrm{i}$ is called the **conjugate complex number** of $z$, usually denoted as $\bar z$. If two complex numbers are conjugates of each other, they are **symmetric with respect to the real axis**.

For complex numbers $z$ and $w$, complex conjugation has the following properties:

-   $z\cdot\bar{z}=|z|^2$
-   $\overline{\overline{z}}=z$
-   $\operatorname{Re}(z)=\dfrac{z+\bar{z}}{2}$, $\operatorname{Im}(z)=\dfrac{z-\bar{z}}{2\mathrm{i}}$
-   $\overline{z\pm w}=\bar{z}\pm\bar{w}$
-   $\overline{zw}=\bar{z}\bar{w}$
-   $\overline{z/w}=\bar{z}/\bar{w}$

### Argument and Principal Argument

If we set the real unit $1$ as the positive horizontal direction and the imaginary unit $\mathrm{i}$ as the positive vertical direction, we obtain the complex plane from a Cartesian coordinate perspective.

The position of a complex number $z$ can also be determined using polar coordinates $(r, \theta)$. We have already mentioned that $r$ is the modulus of the complex number $z$.

The angle $\theta$ from the positive real axis to the vector corresponding to a **non-zero** complex number $z=x+\mathrm{i}y$ satisfies the relationship:

$$
\tan \theta=\frac{y}{x}
$$

This is called the **argument** of the complex number $z$, denoted as:

$$
\theta= \arg z
$$

Any **non-zero** complex number $z$ has infinitely many arguments, so $\arg z$ is actually a set. We use the capitalized $\operatorname{Arg} z$ to represent **one specific value** that satisfies the condition:

$$
-\pi<\operatorname{Arg} z \le \pi
$$

$\operatorname{Arg} z$ is called the **principal argument**. The general argument is the principal argument plus any integer multiple (which can be zero or a negative integer) of $2k\pi$, i.e., $\arg z = \{\operatorname{Arg} z + 2k\pi \mid k\in \mathbf Z\}$.

Note that the sum of two principal arguments is not necessarily a principal argument, whereas the sum of two arguments is always a valid argument.

The set of complex numbers with a modulus less than $1$ forms a shape in the complex plane called the **unit disk**. Complex numbers with a modulus equal to $1$ are called **unit complex numbers**, and the set of all unit complex numbers forms a shape in the complex plane called the **unit circle**. When no confusion arises, the unit circle is sometimes referred to as the unit disk.

From the perspective of polar coordinates, complex multiplication and division become very simple. For complex multiplication, multiply the moduli and add the arguments. For complex division, divide the moduli and subtract the arguments.

### Euler's Formula

???+ note "Euler's Formula[^ref1]"
    For any real number $x$, we have
    
    $$
    \mathrm{e}^{\mathrm{i}x}=\cos x+\mathrm{i}\sin x
    $$
    
    After supplementing the definition of [complex exponential and trigonometric functions](#exponential-and-trigonometric-functions), this formula can be extended to all complex numbers.

### Exponential and Trigonometric Functions

For a complex number $z=x+\mathrm{i}y$, the function $f(z)=\mathrm{e}^x(\cos y+\mathrm{i}\sin y)$ satisfies $f(z_1+z_2)=f(z_1)f(z_2)$. Based on this, we define the **complex exponential function**:

$$
\exp z=\mathrm{e}^x(\cos y+\mathrm{i}\sin y)
$$

The complex exponential function is consistent with the definition of the real exponential function on the set of real numbers. It possesses the following properties in the complex plane:

-   Constant positive modulus: $|\exp z|=\exp x>0$.
-   Argument: $\arg(\exp z)=\{y + 2k\pi \mid k\in\mathbf Z\}$.
-   Addition theorem: $\exp (z_1+z_2)=\exp (z_1)\exp (z_2)$.
-   Periodicity: $\exp z$ is a periodic function with a fundamental period of $2\pi \mathrm{i}$. If the period of a function $f(z)$ is an integer multiple of a certain period, that period is called a **fundamental period**.

The **complex trigonometric functions** (also referred to as **trigonometric functions**) are defined as follows:

$$
\cos z=\frac{\exp (\mathrm{i}z)+\exp (-\mathrm{i}z)}{2}
$$

$$
\sin z=\frac{\exp (\mathrm{i}z)-\exp (-\mathrm{i}z)}{2\mathrm{i}}
$$

If we take $z\in\mathbf{R}$, then by [Euler's Formula](#eulers-formula), we have:

$$
\cos z=\operatorname{Re}\left(\mathrm{e}^{\mathrm{i}z}\right)
$$

$$
\sin z=\operatorname{Im}\left(\mathrm{e}^{\mathrm{i}z}\right)
$$

Complex trigonometric functions are consistent with the definitions of real trigonometric functions on the set of real numbers. They possess the following properties in the complex plane:

-   Parity: The sine function is an odd function, and the cosine function is an even function.
-   Trigonometric identities: Standard trigonometric identities hold, such as the sum of squares being $1$, or angle sum and difference formulas.
-   Periodicity: Sine and cosine functions have a fundamental period of $2\pi$.
-   Zeros: The set of all zeros of real sine and cosine functions constitutes the set of all zeros of complex sine and cosine functions. This extension does not introduce new zeros.
-   Unboundedness of modulus: The modulus of complex sine and cosine functions can be greater than any given positive number, unlike real sine and cosine functions which are restricted to the range $[-1, 1]$.

## Three Forms of Complex Numbers

By viewing complex numbers from the perspectives of the Cartesian coordinate system and the polar coordinate system, we can write them in three forms.

The **algebraic form** of a complex number is used to represent any complex number.

$$
z=x+y\mathrm{i}
$$

The algebraic form is convenient for the four basic arithmetic operations: addition, subtraction, multiplication, and division.

The **trigonometric form** and **exponential form** of a complex number are used to represent non-zero complex numbers.

$$
z=r(\cos \theta +\mathrm{i}\sin \theta)=r \exp (\mathrm{i}\theta)
$$

These two forms are more convenient for multiplication, division, and subsequent operations. If you only use functions encountered in high school, you can use the trigonometric form. If the complex exponential function is introduced, writing it in the equivalent exponential form is more convenient.

## Roots of Unity

Consider the solutions to the equation $x^n=1$ in the complex domain. Clearly, there are $n$ such solutions, which are called the **$n$-th roots of unity**. Based on the geometry of the complex plane, the $n$-th roots of unity divide the unit circle into $n$ equal parts.

Let $\omega_n=\exp\dfrac{2\pi \mathrm{i}}{n}$ (the unit complex number with an argument of $2\pi/n$). Then the solution set of $x^n=1$ is represented as $\{\omega_n^k\mid k=0,1\cdots,n-1\}$, where

$$
w_n^k = \exp\dfrac{2\pi k \mathrm{i}}{n} = \cos\dfrac{2\pi k}{n} + \mathrm{i}\sin\dfrac{2\pi k}{n}.
$$

Unless otherwise specified, the "$n$-th root of unity" in general discourse refers to the first solution counter-clockwise starting from $1$, i.e., the $\omega_n$ mentioned above; other solutions can be expressed as powers of $\omega_n$.

???+ tip "Why does mentioning the $n$-th root of unity usually refer specifically to the first one?"
    This is primarily for convenience in applications. All $n$-th roots of unity can be expressed as powers of the first $n$-th root of unity $\omega_n$; furthermore, for any $k < n$, the complex number $\omega_n$ is not a $k$-th root of unity.

### Primitive Roots of Unity

In fact, there is more than one $n$-th root of unity that satisfies similar properties. We call the elements in the set

$$
\{\omega_n^k\mid 0\le k<n,~\gcd(n,k)=1\}
$$

**$n$-th primitive roots of unity**. According to the expression above, there are a total of $\varphi(n)$ $n$-th primitive roots of unity, where $\varphi(n)$ is the [Euler's Totient Function](./number-theory/euler-totient.md).

Any primitive root of unity $\omega$ shares the same properties as the aforementioned $\omega_n$: for any $0<k<n$, the $k$-th power of $\omega$ is not $1$; that is, $\omega$ is not a $k$-th root of unity. Therefore, using any primitive root of unity, one can generate all roots of unity.

To understand the structure of $n$-th primitive roots of unity, we need to consider the following property of roots of unity:

???+ note "Property"
    For integers $n$ and $k$, let $d=\gcd(n,k)$. Then $\omega_n^k = \omega_{n/d}^{k/d}$.
    
    ??? note "Proof"
        By direct calculation:
        
        $$
        w_n^k = \exp\dfrac{2\pi k\mathrm{i}}{n} = \exp\dfrac{2\pi (k/d)\mathrm{i}}{n/d} = \omega_{n/d}^{k/d}.
        $$

This shows that as long as $\gcd(n,k)\neq 1$, then $\omega_n^k$ must be a $\dfrac{n}{\gcd(n,k)}$-th (primitive) root of unity. Therefore, a root of unity $\omega_n^k$ that satisfies the aforementioned property must satisfy $\gcd(n,k)=1$. This is precisely why primitive roots of unity are defined as they are.

Additionally, as a simple corollary of these analyses, we have:

???+ note "Theorem"
    As $k$ traverses the divisors of $n$, all $k$-th primitive roots of unity form a partition of the $n$-th roots of unity. Furthermore, for $\ell\perp n$, the mapping $x\mapsto x^\ell$ provides a bijection between $n$-th roots of unity and preserves the aforementioned partition: it maps $k$-th primitive roots of unity to $k$-th primitive roots of unity.

Although there are many choices for primitive roots of unity, $\omega_n$ is the most commonly used in competitive programming because its form is the simplest. In some scenarios, to improve computational efficiency, one might consider using a [primitive root of unity](./number-theory/residue.md#roots-of-unity) under a specific modulus instead of $\omega_n$ in the complex field.

## Complex Numbers in Programming Languages

### Complex Numbers in C

The C99 standard introduced the `<complex.h>` header file.

The `<complex.h>` header provides three types: `double complex`, `float complex`, and `long double complex`.

Arithmetic operators '+', '-', '*', and '/' can be used with any mixture of floating-point numbers and complex numbers. When one side of an expression is a complex number, the result is a complex number.

The `<complex.h>` header provides the imaginary unit `I`. When this header is included, the uppercase letter `I` cannot be used as a variable name.

For individual complex numbers, `<complex.h>` provides several operations: the `creal` function extracts the real part, `cimag` extracts the imaginary part, `cabs` calculates the modulus, and `carg` calculates the principal value of the argument.

All functions have three variants based on the type. For example, the `creal` function has `creal`, `crealf`, and `creall` to handle `double`, `float`, and `long double` types, respectively. The version without a suffix defaults to the `double` type. All subsequent functions follow this rule and will not be explained separately.

These functions return standard floating-point numbers. You can assign a standard floating-point number directly to a complex number, but you cannot assign a complex number directly to a floating-point number; you must use the extraction operations mentioned above.

The `conj` function calculates the complex conjugate and returns a complex number.

The `cexp` function calculates the complex exponential, `clog` calculates the principal value of the logarithm, `csin` calculates the sine, `ccos` calculates the cosine, and `ctan` calculates the tangent.

The `cpow` function calculates the power function, `csqrt` calculates the square root, `casin` calculates the arcsine, `cacos` calculates the arccosine, and `catan` calculates the arctangent. These functions all compute the principal values of multi-valued functions.

### Complex Numbers in C++

In C, headers like `<ctype.h>` become `<cctype>` in C++, and almost all headers follow this naming convention.

However, `<complex.h>` does not follow this; C++ does not have a `<ccomplex>` header. Complex numbers in C++ are provided by `<complex>`, and their contents are completely different from those in C.

This is interesting because the first version of C++, C++98, already included `<complex>`, whereas the C language only added it in C99.

In C++, complex types are defined using `complex<float>`, `complex<double>`, and `complex<long double>`. Due to object-oriented polymorphism, the names of the functions below are unique, without the need for 'f' or 'l' suffixes.

A complex object has member functions `real` and `imag` to access the real and imaginary parts.

A complex object has non-member functions `real`, `imag`, `abs`, and `arg`, which return the real part, imaginary part, modulus, and argument, respectively.

A complex object also has non-member functions: `norm` for the square of the modulus, and `conj` for the complex conjugate.

A complex object also has non-member functions `exp`, `log` (principal value of the logarithm with base $\mathrm{e}$), `log10` (principal value of the logarithm with base 10, which does not exist in C), `pow`, `sqrt`, `sin`, `cos`, and `tan`, with meanings identical to those in C.

In C++14 and later versions, [literal operators `std::literals::complex_literals::""if, ""i, ""il`](https://zh.cppreference.com/w/cpp/numeric/complex/operator%2522%2522i.html) are defined. For example, inputting `100if`, `100i`, and `100il` will return `std::complex<float>{0.0f, 100.0f}`, `std::complex<double>{0.0, 100.0}`, and `std::complex<long double>{0.0l, 100.0l}`, respectively. This allows for convenient declaration of complex numbers such as `auto z = 4.0 + 3i`.

## References and Links

-   [Complex number - Wikipedia](https://en.wikipedia.org/wiki/Complex_number)
-   [Euler's formula - Wikipedia](https://en.wikipedia.org/wiki/Euler's_formula)
-   [Complex number arithmetic - cppreference.com](https://en.cppreference.com/w/c/numeric/complex)
-   [std::complex - cppreference.com](https://en.cppreference.com/w/cpp/numeric/complex)

[^ref1]: For more introductions to Euler's formula, you can refer to these two videos: [Euler's Formula and Elementary Group Theory](https://www.bilibili.com/video/BV1fx41187tZ), [Introduction to Differential Equations - Chapter 5: Understanding $\mathrm{e}^{\mathrm{i}\pi}$ in 3.14 minutes](https://www.bilibili.com/video/BV1G4411D7kZ).
