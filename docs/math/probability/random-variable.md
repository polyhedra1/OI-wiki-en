## Related Concepts

### Random Variable

Given a probability space $(\Omega, \mathcal{F}, P)$, a function $X : \Omega \to \mathbb{R}$ defined on the sample space $\Omega$ is called a **random variable** if for any $t \in \mathbb{R}$:

$$
\{ \omega \in \Omega : X(\omega) \le t \} \in \mathcal{F}
$$

### Indicator Function

For an event $A$ in the sample space $\Omega$, define the random variable:

$$
I_A(\omega) = \begin{cases}
    1, & \omega \in A \\
    0, & \omega \notin A
\end{cases}
$$

$I_A$ is called the **indicator function** of event $A$.

### Distribution Function

For a random variable $X$, the function:

$$
F(x) = P( X \leq x )
$$

is called the **distribution function** of the random variable $X$, denoted as $X \sim F(x)$.

The distribution function has the following properties:

-   **Right-continuity**: $F(x) = F(x + 0)$
-   **Monotonicity**: Non-strictly monotonically increasing on $\mathbb{R}$
-   $F(-\infty) = 0$, $F(+\infty) = 1$

At the same time, we can prove that any function satisfying the above requirements is the distribution function of some random variable. Therefore, there is a one-to-one correspondence between distribution functions and the distributions of random variables.

## Classification of Random Variables

Random variables are classified into **discrete** and **continuous** types based on whether their range (which, by definition, is a function) is countable.

### Discrete Random Variables

Let $X$ be a discrete random variable whose all possible values are $x_1, x_2, \cdots$. Then $X$ can be described by a series of equations of the form $P\{ X = x_i \} = p_i$. This is the **probability mass function** (or distribution column) we learned about in high school textbooks.

### Continuous Random Variables

Let $X$ be a continuous random variable. Examining $P\{ X = x \}$ is often meaningless (because this probability is very likely $0$).

??? note "Why the probability is 'very likely' $0$"
    Consider the following random variable $X$: it takes the value $0$ with probability $\frac{1}{2}$, and follows a uniform distribution on the open interval $(0, 1)$ with probability $\frac{1}{2}$. Obviously, $X$ satisfies the definition of a continuous random variable.
    
    For any real number $r \in (0, 1)$, it is not difficult to obtain $P\{ X = r \} = 0$, but at the same time $P\{ X = 0 \} = \frac{1}{2}$.

On the other hand, let $X \sim F(x)$, then:

$$
P( l < X \leq l + \Delta x ) = F(l + \Delta x) - F(l)
$$

A natural idea is to use the limit $\lim\limits_{\Delta x \to 0^+} \frac{F(l + \Delta x) - F(l)}{\Delta x}$ to describe the likelihood of $X$ taking the value $l$.

This expression is our familiar derivative, so the problem translates to finding a non-negative function $f(x)$ such that:

$$
F(x) = \int_{-\infty}^{x} f(x) \text{d} x
$$

If such a function $f(x)$ exists, it is called the **probability density function** of $X$.

## Independence of Random Variables

We previously discussed the independence of random events. Since random variables and random events are closely related, we can similarly define the independence of random variables.

### Definition

If random variables $X$ and $Y$ satisfy that for any $x, y \in \mathbb{R}$:

$$
P( X \leq x, Y \leq y ) = P( X \leq x ) P( Y \leq y )
$$

then the random variables $X$ and $Y$ are said to be **independent**.

??? note "Note"
    Some readers may notice that the definition of independence for random variables in middle school textbooks is defined using probabilities of the form $P(X = \alpha)$. However, since the probability of a continuous random variable taking a specific value is typically $0$, defining it via distribution functions in the more general case is a much wiser choice.

### Properties

If random variables $X$ and $Y$ are mutually independent, then for any functions $f$ and $g$, the random variables $f(X)$ and $g(Y)$ are mutually independent.

??? warning "Warning"
    Sometimes we study the distribution of a certain function $f(X, Y)$ (such as $XY^2$) of mutually independent random variables $X$ and $Y$.
    
    Although $X$ and $Y$ are independent, one cannot assume naively that for a given value $y$ of $Y$, $f(X, y)$ and $f(X, Y)$ follow the same distribution.
