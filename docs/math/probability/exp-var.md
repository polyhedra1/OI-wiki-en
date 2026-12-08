This article will introduce numerical characteristics such as expectation and variance of random variables.

## Expectation

### Definition

#### Discrete Random Variables

Let the probability distribution of a discrete random variable $X$ be $p_i = P\{ X = x_i \}$. If the series

$$
\sum x_i p_i
$$

converges absolutely, then its value is called the **expectation** of $X$, denoted as $EX$.

#### Continuous Random Variables

Let the probability density function of a continuous random variable $X$ be $f(x)$. If the integral

$$
\int_{\mathbb{R}} xf(x) \text{d} x
$$

converges absolutely, then its value is called the **expectation** of $X$, denoted as $EX$.

#### Unified Definition

Let the distribution function of a random variable $X$ be $F(x)$. If the [Stieltjes integral](https://en.wikipedia.org/wiki/Riemann%E2%80%93Stieltjes_integral)

$$
\int_{\mathbb{R}} x \text{d} F(x)
$$

converges absolutely, then its value is called the **expectation** of $X$, denoted as $EX$.

??? example "Example of Non-existent Expectation"
    Consider a discrete random variable $X$ with the following distribution:
    
    $$
    P\left\{ X = (-1)^k \frac{2^k}{k} \right\} = \frac{1}{2^k}, \quad k = 1, 2, \cdots
    $$
    
    Although the series $\sum x_i p_i$ converges to $- \ln 2$, it does not converge absolutely, so the expectation of $X$ does not exist.
    
    Now consider a continuous random variable $Y$ with the following probability density function:
    
    $$
    f(y) = \frac{1}{\pi} \cdot \frac{1}{1 + y^2}, \quad y \in (-\infty, +\infty)
    $$
    
    It is easy to verify that the expectation of $Y$ does not exist either.

### Properties of Expectation

#### Linearity

If the expectations of random variables $X$ and $Y$ exist, then:

-   For any real numbers $a$ and $b$, $E(aX + b) = a \cdot EX + b$.
-   $E(X + Y) = EX + EY$.

#### Expectation of the Product of Random Variables

If the expectations of random variables $X$ and $Y$ exist and $X$ and $Y$ are independent, then:

$$
E(XY) = EX \cdot EY
$$

Note: The independence in the above property is **not** a necessary condition.

??? example "Counterexample"
    Consider random variables $X$ and $Y$, where $X$ follows a uniform distribution on $[-1, 1]$ and $Y = X^2$.

### Conversion Between Expectation and Probability

For a random event $A$, consider its indicator function $I_A$:

$$
I_A(\omega) = \begin{cases}
    1, & \omega \in A \\
    0, & \omega \notin A
\end{cases}
$$

By definition, its expectation can be derived as $EI_A = P(A)$. This conversion is very common in practical applications.

??? example "Example"
    Suppose we have a sequence $\{ a_i \}$ of length $n$, where $a_k$ takes the value $k$ with probability $p_k$ and $0$ with probability $1 - p_k$. Consider how to find the expectation of $S = \sum_{i=1}^{n} a_i$.
    
    If we use the definition directly, we need to find the probability of $S$ at each possible value. This calculation process is relatively tedious and will not be elaborated here.
    
    On the other hand, let $I_k$ denote the indicator function of the random event $a_k = k$, then:
    
    $$
    S = \sum_{k=1}^{n} k \cdot I_k
    $$
    
    Furthermore, it is not difficult to obtain:
    
    $$
    ES = E \left( \sum_{k=1}^{n} k \cdot I_k \right) = \sum_{k=1}^{n} k \cdot E[I_k] = \sum_{k=1}^{n} k \cdot p_k
    $$

## Conditional Distribution and Conditional Expectation

We have previously studied conditional probability. Similarly, we can introduce the concept of conditional expectation.

### Definition

For two random variables $X$ and $Y$, the probability distribution (density function) of $X$ given that $Y = y$ is called the **conditional probability distribution (conditional probability density)**, denoted respectively as:

$$
P( X = x_i | Y = y ) \qquad f_{X|Y}(x|y)
$$

Under this condition, the expectation of $X$ is called the **conditional expectation**, denoted as $E[X|Y=y]$.

### Properties of Conditional Expectation

Many properties of conditional expectation can be deduced from conditional probability and will not be repeated here.

It is worth mentioning that $E[X | Y]$ is generally a function of the random variable $Y$, and this function is usually not linear. However, we actually have:

$$
E[E[X|Y]] = EX
$$

The above formula is called the **Law of Total Expectation**.

### Applications

???+ example "[HDU 5984 Pocky](https://acm.hdu.edu.cn/showproblem.php?pid=5984)"
    There is a Pocky of length $L$. Every time, it is randomly broken into two segments. If the length of the right segment is no greater than $d$, it stops; otherwise, the above process is repeated for the right segment. Find the expected number of repetitions.
    
    ??? note "Solution"
        Let $f(x)$ denote the expected number of times for a length of $x$. The case where $x \leq d$ is trivial.
        
        When $x > d$, let $k$ be the distance from the break point to the right end. Obviously, $k \sim U[0, x]$. The expected number of repetitions at this point is:
        
        $$
        g(k) = \begin{cases}
            1, & k \leq d \\
            1 + f(k), & k > d
        \end{cases}
        $$
        
        From the law of total expectation, we know that:
        
        $$
        f(x) = Eg(k) = 1 + \frac{1}{x} \cdot \int_{d}^{x} f(t) \text{d} t
        $$
        
        Solving the above integral equation and substituting the initial conditions, we get:
        
        $$
        f(x) = 1 + \ln \frac{x}{d}
        $$

## Variance

### Definition

Let the expectation $EX$ of a random variable $X$ exist. If the expectation

$$
E(X - EX)^2
$$

also exists, then the value of the above expression is called the **variance** of the random variable $X$, denoted as $DX$ or $Var(X)$. The arithmetic square root of the variance is called the **standard deviation**, denoted as $\sigma(X) = \sqrt{DX}$.

### Properties of Variance

If the variance of a random variable $X$ exists, then:

-   For any constants $a$ and $b$, $D(aX + b) = a^2 \cdot DX$.
-   $DX = E(X^2) - (EX)^2$.

## Covariance and Correlation Coefficient

In general, the equality $D(X + Y) = DX + DY$ does not hold. Naturally, we raise two questions:

-   What is the difference between $D(X + Y)$ and $DX + DY$?
-   Under what circumstances are $D(X + Y)$ and $DX + DY$ equal?

For the first question, we introduce covariance as the answer.

### Definition of Covariance

For random variables $X$ and $Y$, the quantity

$$
E((X - EX)(Y - EY))
$$

is called the **covariance** between $X$ and $Y$, denoted as $\operatorname{Cov}(X, Y)$.

### Properties of Covariance

For random variables $X, Y, Z$:

-   $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$
-   For any constants $a$ and $b$, $\operatorname{Cov}(aX + bY, Z) = a \cdot \operatorname{Cov}(X, Z) + b \cdot \operatorname{Cov}(Y, Z)$

At the same time, covariance and variance are connected by the following relations:

-   $DX = \operatorname{Cov}(X, X)$
-   $D(X + Y) = DX + 2 \operatorname{Cov}(X, Y) + DY$

??? note "About Covariance"
    You may find that the properties of covariance are highly consistent in form with the operation properties of vector inner products.
    
    From the perspective of functional analysis, for a given probability space, all random variables on it form a linear space, covariance is an inner product on this space, and the standard deviation is the norm induced by this inner product.

For the second question raised at the beginning of this subsection, it is not hard to see that $D(X + Y) = DX + DY$ if and only if $\operatorname{Cov}(X, Y) = 0$. An intuitive sufficient condition is that $X$ and $Y$ are independent, because in this case:

$$
\operatorname{Cov}(X, Y) = E((X - EX)(Y - EY)) = E(X - EX) E(Y - EY) = 0
$$

However, this condition is not necessary. To describe the relationship between random variables $X$ and $Y$ that satisfy $\operatorname{Cov}(X, Y) = 0$, we introduce the correlation coefficient.

### Correlation Coefficient

For random variables $X$ and $Y$, the quantity

$$
\frac{ \operatorname{Cov}(X, Y)}{ \sigma(X)\sigma(Y) }
$$

is called the **Pearson correlation coefficient** of $X$ and $Y$, denoted as $\rho_{X,Y}$.

The Pearson correlation coefficient describes the closeness of the linear association between two random variables. The larger $|\rho_{X,Y}|$ is, the stronger the linear association between $X$ and $Y$. It is easy to prove that $|\rho_{X,Y}| \leq 1$, and $|\rho_{X,Y}| = 1$ can only occur in the following two cases:

-   When there exist a real number $a$ and a positive real number $b$ such that $P(X = a + bY) = 1$, $\rho_{X,Y} = 1$;
-   When there exist a real number $a$ and a negative real number $b$ such that $P(X = a + bY) = 1$, $\rho_{X,Y} = -1$.

When $\rho_{X,Y} = 0$, we say that the random variables $X$ and $Y$ are **uncorrelated**, meaning there is no linear relationship between $X$ and $Y$.

??? note "\"Uncorrelated\" vs. \"Independent\""
    The fact that two random variables are uncorrelated only indicates that there is no linear association between them, which does not imply the absence of other forms of relationships.
    
    Therefore, that two random variables $X$ and $Y$ are uncorrelated is a **necessary but not sufficient** condition for them to be mutually independent.

For the second question mentioned at the beginning of this subsection, we conclude: The necessary and sufficient condition for $\operatorname{Cov}(X, Y) = 0$ is that either one of $X$ and $Y$ takes a constant value with probability $1$, or $X$ and $Y$ are uncorrelated.
