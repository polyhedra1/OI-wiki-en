author: H-J-Granger, Chrogeek, countercurrent-time, Enter-tainer, Great-designer, iamtwz, Ir1d, ksyx, mao1t, Menci, NachtgeistW, Nanarikom, ShaoChenHeng, StudyingFather, SukkaW, Tiphereth-A, zyj-111

## Definition of Definite Integral

Simply speaking, the definite integral $\int_{l}^{r}f(x)\mathrm{d}x$ of a function $f(x)$ over the interval $[l,r]$ refers to the area of the region bounded by $f(x)$ and the $x$-axis in the interval $[l,r]$ (where parts above the $x$-axis are positive, and parts below the $x$-axis are negative).

In many cases, we need to efficiently and accurately compute an approximation of an integral. The **Simpson's Rule** introduced below is one such numerical integration method.

## Simpson's Rule

The idea of this method is to divide the integration interval into several small segments, and compute each segment using the integration formula for a quadratic function.

??? note "Integration Formula for Quadratic Functions (Simpson's Formula)"
    For a quadratic function $f(x)=ax^2+bx+c$, we have:
    
    $$
    \int_l^r f(x) {\mathrm d}x = \frac{(r-l)(f(l)+f(r)+4 f(\frac{l+r}{2}))}{6}
    $$
    
    Derivation process:
    For a quadratic function $f(x)=ax^2+bx+c$;
    integrating it gives $F(x)=\int f(x) {\mathrm d}x = \frac{a}{3}x^3+\frac{b}{2}x^2+cx+D$, where $D$ is a constant, then
    
    $$
    \begin{aligned}
    \int_l^r f(x) {\mathrm d}x &= F(r)-F(l) \\
    &= \frac{a}{3}(r^3-l^3)+\frac{b}{2}(r^2-l^2)+c(r-l) \\
    &=(r-l)(\frac{a}{3}(l^2+r^2+lr)+\frac{b}{2}(l+r)+c) \\
    &=\frac{r-l}{6}(2al^2+2ar^2+2alr+3bl+3br+6c)\\
    &=\frac{r-l}{6}((al^2+bl+c)+(ar^2+br+c)+4(a(\frac{l+r}{2})^2+b(\frac{l+r}{2})+c)) \\
    &=\frac{r-l}{6}(f(l)+f(r)+4f(\frac{l+r}{2}))
    \end{aligned}
    $$

Based on this Simpson's formula, we first introduce the standard Simpson's rule.

### Standard Simpson's Rule

In 1743, this method was published in a paper by Thomas Simpson.

#### Description

Given a natural number $n$, divide the interval $[l, r]$ into $2n$ equal-length subintervals.

$x_i = l + i h, ~~ i = 0 \ldots 2n,$ $h = \frac {r-l} {2n}.$

We can then compute the integral value for each subinterval $[x_ {2i-2}, x_ {2i}]$, $i = 1\ldots n$, and summing the integral values of all subintervals gives the total integral.

For a subinterval $[x_ {2i-2}, x_ {2i}]$, $i = 1\ldots n$, choosing three points $(x_ {2i-2}, x_ {2i-1}, x_ {2i})$ within it determines a unique parabola, yielding a function $P(x)$. Computing the integral of the original function over this interval is transformed into computing the integral of the new quadratic function $P(x)$ over the same segment. Thus, we can approximate it using Simpson's formula.

$\int_{x_ {2i-2}} ^ {x_ {2i}} f (x) ~dx \approx \int_{x_ {2i-2}} ^ {x_ {2i}} P (x) ~dx = \left(f(x_{2i-2}) + 4f(x_{2i-1})+f(x_{2i})\right)\frac {h} {3}$

Summing this across all segments yields the following conclusion:

$\int_l ^ r f (x) dx \approx \left(f (x_0) + 4 f (x_1) + 2 f (x_2) + 4f(x_3) + 2 f(x_4) + \ldots + 4 f(x_{2n-1}) + f(x_{2n}) \right)\frac {h} {3}$

#### Error

We state the conclusion directly: the error of the standard Simpson's rule is given by:

$$
-\tfrac{r-l}{180} h^4 f^{(4)}(\xi)
$$

where $\xi$ is some value located in the interval $[l,r]$.

#### Implementation

=== "C++"
    ```cpp
    constexpr int N = 1000 * 1000;
    
    double simpson_integration(double a, double b) {
      double h = (b - a) / N;
      double s = f(a) + f(b);
      for (int i = 1; i <= N - 1; ++i) {
        double x = a + h * i;
        s += f(x) * ((i & 1) ? 4 : 2);
      }
      s *= h / 3;
      return s;
    }
    ```

=== "Python"
    ```python
    N = 1000 * 1000
    
    
    def simpson_integration(a, b):
        h = (b - a) / N
        s = f(a) + f(b)
        for i in range(1, N):
            x = a + h * i
            if i & 1:
                s = s + f(x) * 4
            else:
                s = s + f(x) * 2
        s = s * (h / 3)
        return s
    ```

### Adaptive Simpson's Rule

To guarantee precision, the standard method is undoubtedly constrained by $n$ in terms of time efficiency, so we should look for a more suitable approach.

The only remaining issue is how to partition the intervals. If the number of segments is too small, the computational error will be large; if the number of segments is too large, the time efficiency will be low. We need to find a balance point between accuracy and efficiency.

We can think about it this way: if a segment of the graph is already very close to a quadratic function, substituting it directly into the formula to compute the integral will yield high precision, and there is no need to continue subdividing this segment.

Thus, we have the following subdivision method: each time, we evaluate the degree of similarity between the current segment and a quadratic function. If they are sufficiently similar, we substitute it directly into the formula for calculation; otherwise, we split the current segment into left and right halves and solve recursively.

Now only one question remains: how do we determine whether each segment is sufficiently similar to a quadratic function?

We directly substitute the current segment into the formula to compute the integral, then split the current segment into two parts at its midpoint, and substitute both parts directly into the formula to compute their integrals. If the difference between the integral of the current segment and the sum of the integrals of the two split parts is very small, we can consider the current segment to be very similar to a quadratic function and stop recursive subdivision.

The above is the idea of the Adaptive Simpson's Rule. During divide-and-conquer checks, in addition to checking the precision, a minimum number of iterations is usually also enforced.

The reference code is as follows:

=== "C++"
    ```cpp
    double simpson(double l, double r) {
      double mid = (l + r) / 2;
      return (r - l) * (f(l) + 4 * f(mid) + f(r)) / 6;  // Simpson's formula
    }
    
    double asr(double l, double r, double eps, double ans, int step) {
      double mid = (l + r) / 2;
      double fl = simpson(l, mid), fr = simpson(mid, r);
      if (abs(fl + fr - ans) <= 15 * eps && step < 0)
        return fl + fr + (fl + fr - ans) / 15;  // Return directly if sufficiently accurate
      return asr(l, mid, eps / 2, fl, step - 1) +
             asr(mid, r, eps / 2, fr, step - 1);  // Otherwise split into two halves and recurse
    }
    
    double calc(double l, double r, double eps) {
      return asr(l, r, eps, simpson(l, r), 12);
    }
    ```

=== "Python"
    ```python
    def simpson(l, r):
        mid = (l + r) / 2
        return (r - l) * (f(l) + 4 * f(mid) + f(r)) / 6  # Simpson's formula
    
    
    def asr(l, r, eps, ans, step):
        mid = (l + r) / 2
        fl = simpson(l, mid)
        fr = simpson(mid, r)
        if abs(fl + fr - ans) <= 15 * eps and step < 0:
            return fl + fr + (fl + fr - ans) / 15  # Return directly if sufficiently accurate
        return asr(l, mid, eps / 2, fl, step - 1) + asr(
            mid, r, eps / 2, fr, step - 1
        )  # Otherwise split into two halves and recurse
    
    
    def calc(l, r, eps):
        return asr(l, r, eps, simpson(l, r), 12)
    ```

## Practice Problems

-   [Luogu P4525 [Template] Adaptive Simpson's Rule 1](https://www.luogu.com.cn/problem/P4525)
-   [HDU 1724 Ellipse](https://acm
