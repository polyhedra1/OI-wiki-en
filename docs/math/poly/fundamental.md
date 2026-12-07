## Definition

Any univariate polynomial equation of degree $n$ (where $n \ge 1$) with complex coefficients has at least one root in the complex number field.

From this, it follows that an $n$-th degree polynomial equation with complex coefficients has exactly $n$ roots in the complex number field, counting multiple roots according to their multiplicity.

Sometimes this theorem is also stated as:

Any non-zero univariate $n$-th degree polynomial with complex coefficients has precisely $n$ complex roots.

The proof of the Fundamental Theorem of Algebra generally relies on complex analysis or modern algebra, and thus it is often applied directly as a well-known conclusion.

According to the Fundamental Theorem of Algebra, a complex coefficient polynomial $f(x)=a_nx^n+a_{n-1}x^{n-1}+\ldots+a_0$ can always be uniquely factored as:

$$
f(x)=a_n{(x-x_1)}^{k_1}{(x-x_2)}^{k_2}\ldots{(x-x_t)}^{k_t}
$$

where all roots are complex numbers, and $k_1+k_2+\ldots+k_t=n$.

## Complex Conjugate Root Theorem

The object of study in the Fundamental Theorem of Algebra is complex coefficient polynomials. When studying polynomials with real coefficients, although complex roots can still be factored out, it requires expanding the scope of study, which is less convenient.

Imaginary root: A non-real root.

Theorem: The complex conjugate of a root of a polynomial with real coefficients is also a root of that polynomial.

Proof: Simply take the conjugate on both sides of the equation given by the Fundamental Theorem of Algebra, and the proof is complete.

If the root itself is a real number, taking its conjugate yields the number itself, remaining unaffected.

If the root is an imaginary root, the complex conjugate of the imaginary root is also a root of the original polynomial. Then, the two imaginary roots can be paired up.

Theorem: The conjugate imaginary roots of a real coefficient equation always appear in pairs, and the multiplicities of the conjugate imaginary roots are equal.

Proof: Assume one root is $a+b\mathrm{i}$, then the other root is $a-b\mathrm{i}$. This means that two terms exist in the factorization:

$$
(x-a-b\mathrm{i})(x-a+b\mathrm{i})=x^2-2ax+a^2+b^2
$$

It can be seen that when the two terms are multiplied together, all their coefficients become real numbers. The quadratic real-coefficient polynomial on the right-hand side of this equation divides the original polynomial.

Thus, in the equation of the Fundamental Theorem of Algebra, dividing both sides simultaneously by this quadratic trinomial still yields an equation of real-coefficient polynomials. Repeating this operation for the new equation, as the degree decreases, no imaginary roots will remain after a finite number of steps.

Therefore, the multiplicities of each pair of conjugate imaginary roots are equal. Q.E.D.

The following are corollaries of the Complex Conjugate Root Theorem:

-   An odd-degree polynomial with real coefficients has at least one real root, and has an odd number of real roots in total.
-   An even-degree polynomial with real coefficients may have no real roots, and has an even number of real roots in total.

We call the aforementioned quadratic trinomial $x^2-2ax+a^2+b^2=x^2+px+q$ an irreducible quadratic real-coefficient factor. "Irreducible" means it is irreducible within the domain of real numbers.

Theorem: A polynomial with real coefficients can always be factored into a product of linear or irreducible quadratic real-coefficient factors.

Proof:

As long as a polynomial with real coefficients has a real root $c$, there corresponds a real-coefficient factor $x-c$; if it has a pair of imaginary roots $a\pm b\mathrm{i}$, there corresponds a real-coefficient factor $x^2-2ax+a^2+b^2$.

Therefore, by simply using the Complex Conjugate Root Theorem to pair them up in the original factorization from the Fundamental Theorem of Algebra, the proof is complete.

According to the Complex Conjugate Root Theorem, a polynomial with real coefficients $f(x)=a_nx^n+a_{n-1}x^{n-1}+\ldots+a_0$ can always be uniquely factored as:

$$
f(x)=a_n{(x-x_1)}^{k_1}{(x-x_2)}^{k_2}\ldots{(x-x_t)}^{k_t}{(x^2+p_1x+q_1)}^{l_1}{(x^2+p_2x+q_2)}^{l_2}\ldots{(x^2+p_sx+q_s)}^{l_s}
$$

where all coefficients are real numbers, and $k_1+k_2+\ldots+k_t+2(l_1+l_2+\ldots+l_s)=n$.

## Lin's Method

### Overview

How should we factor a polynomial with real coefficients according to the Fundamental Theorem of Algebra? Expanding the number field to complex numbers would be very complicated.

If we only perform factorization within the real number range, we can only guarantee that when the degree is greater than $2$, a real-coefficient quadratic trinomial factor must exist.

This is because if the polynomial has imaginary roots, we can directly combine them into a pair of conjugate imaginary roots. If the polynomial only has real roots, taking any two real roots and multiplying their corresponding linear factors together will also yield a real-coefficient quadratic trinomial factor.

Once a quadratic trinomial factor is found, solving for real or complex roots from the quadratic expression becomes extremely easy. Thus, there is a computational method of **successively finding a quadratic factor** to obtain the complex roots of the equation, which avoids complex number arithmetic.

In August 1940, August 1943, and July 1947, Shen-Lin successively published three formal papers in the MIT-published journal *Journal of Mathematics and Physics* on methods for solving complex roots of high-order equations[^note1], with improvements made each time.

Modern computers still use this method for rapid calculation, and the polynomial root-finding routines in computer program packages (such as MATLAB) are also based on the principles of this algorithm.

### Algorithm

To find a quadratic trinomial factor, we need to factor the polynomial as:

$$
f(x)=(x^2+p_1x+q_1)g(x)
$$

Since we cannot find the quadratic trinomial factor all at once, following the iterative solution approach, for the initial values we have:

$$
f(x)=(x^2+px+q)g(x)+rx+s
$$

This will produce a linear expression as the remainder. As long as the remainder is sufficiently small, the desired factor can be approximately found.

We hope the final solution is the initial value plus an offset correction:

$$
p_1=p+dp
$$

$$
q_1=q+dq
$$

The two numbers $(r, s)$ in the remainder are determined by the given coefficients $(p, q)$ of the divisor. There is the partial derivative relationship:

$$
dr=\frac{\partial r}{\partial p}dp+\frac{\partial r}{\partial q}dq
$$

$$
ds=\frac{\partial s}{\partial p}dp+\frac{\partial s}{\partial q}dq
$$

In the initial equation, the dividend $f(x)$ is given, and the quotient $g(x)$ and remainder $rx+s$ vary with the divisor $x^2+px+q$. Therefore, there are partial derivative relationships:

$$
0=xg(x)+\frac{\partial g(x)}{\partial p}(x^2+px+q)+\frac{\partial r}{\partial p}x+\frac{\partial s}{\partial p}
$$

$$
0=g(x)+\frac{\partial g(x)}{\partial q}(x^2+px+q)+\frac{\partial r}{\partial q}x+\frac{\partial s}{\partial q}
$$

Notice that the partial derivatives are merely numerical values, independent of the variable $x$. Therefore, there is a divisibility relationship:

$$
xg(x)=-\frac{\partial g(x)}{\partial p}(x^2+px+q)-\frac{\partial r}{\partial p}x-\frac{\partial s}{\partial p}
$$

$$
g(x)=-\frac{\partial g(x)}{\partial q}(x^2+px+q)-\frac{\partial r}{\partial q}x-\frac{\partial s}{\partial q}
$$

The conclusion here is that the desired partial derivatives are precisely the negatives of the remainder coefficients obtained by continuing to divide the quotient. Division of a polynomial by a given quadratic trinomial can be computed directly. Thus, the four partial derivatives are obtained here.

We want $s$ and $r$ plus offsets $ds$ and $dr$ to equal $0$, meaning $ds$ and $dr$ are the opposites of $s$ and $r$. Therefore, we must solve the equations:

$$
-\frac{\partial r}{\partial p}dp-\frac{\partial r}{\partial q}dq=r
$$

$$
-\frac{\partial s}{\partial p}dp-\frac{\partial s}{\partial q}dq=s
$$

Solving the above system of equations for the corresponding offsets $dp$ and $dq$ of $p$ and $q$ can be done directly using second-order determinants.

### Implementation

```C
// a is the original polynomial, n is the polynomial degree, p is the linear term to be solved, q is the constant term to be solved
void Shie(double a[], int n, double *p, double *q) {
  // Array b is the quotient of polynomial a divided by the current iterative quadratic trinomial
  memset(b, 0, sizeof(b));
  // Array c is the quotient of polynomial b multiplied by x squared and then divided by the current iterative quadratic trinomial
  memset(c, 0, sizeof(c));
  *p = 0;
  *q = 0;
  double dp = 1;
  double dq = 1;
  while (dp > eps || dp < -eps || dq > eps || dq < -eps)  // eps is set by yourself
  {
    double p0 = *p;
    double q0 = *q;
    b[n - 2] = a[n];
    c[n - 2] = b[n - 2];
    b[n - 3] = a[n - 1] - p0 * b[n - 2];
    c[n - 3] = b[n - 3] - p0 * b[n - 2];
    int j;
    for (j = n - 4; j >= 0; j--) {
      b[j] = a[j + 2] - p0 * b[j + 1] - q0 * b[j + 2];
      c[j] = b[j] - p0 * c[j + 1] - q0 * c[j + 2];
    }
    double r = a[1] - p0 * b[0] - q0 * b[1];
    double s = a[0] - q0 * b[0];
    double rp = c[1];
    double sp = b[0] - q0 * c[2];
    double rq = c[0];
    double sq = -q0 * c[1];
    dp = (rp * s - r * sp) / (rp * sq - rq * sp);
    dq = (r * sq - rq * s) / (rp * sq - rq * sp);
    *p += dp;
    *q += dq;
  }
}
```

## References and Notes

[^note1]: [Shen Lin. On the Application of the Graeffe-Lin Method to the Numerical Solution of Higher-Degree Characteristic Equations. Advances in Mathematics, 1963(03):207-217.](https://cnki.net/kcms/detail/detail.aspx?filename=SXJZ196303000&dbcode=CJFD&dbname=CJFD1979)
