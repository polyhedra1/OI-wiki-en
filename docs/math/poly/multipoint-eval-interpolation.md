## Polynomial Multi-Point Evaluation

### Description

Given a polynomial $f\left(x\right)$ and $n$ points $x_{1},x_{2},\dots,x_{n}$, find

$$
f\left(x_{1}\right),f\left(x_{2}\right),\dots,f\left(x_{n}\right)
$$

### Solution

Consider using divide and conquer to cut the problem size in half.

Divide the given points into two parts:

$$
\begin{aligned}
    X_{0}&=\left\{x_{1},x_{2},\dots,x_{\left\lfloor\frac{n}{2}\right\rfloor}\right\}\\
    X_{1}&=\left\{x_{\left\lfloor\frac{n}{2}\right\rfloor+1},x_{\left\lfloor\frac{n}{2}\right\rfloor+2},\dots,x_{n}\right\}
\end{aligned}
$$

Construct the polynomial

$$
g_{0}\left(x\right)=\prod_{x_{i}\in X_{0}}\left(x-x_{i}\right)
$$

Then we have $\forall x\in X_{0}:g_{0}\left(x\right)=0$.

Consider expressing $f\left(x\right)$ in the form $g_{0}\left(x\right)Q\left(x\right)+f_{0}\left(x\right)$, which is:

$$
f_{0}\left(x\right)\equiv f\left(x\right)\pmod{g_{0}\left(x\right)}
$$

Then $\forall x\in X_{0}:f\left(x\right)=g_{0}\left(x\right)Q\left(x\right)+f_{0}\left(x\right)=f_{0}\left(x\right)$, and similarly for $X_{1}$.

At this point, the problem size is halved, which can be solved using divide and conquer + polynomial modulo.

Time complexity

$$
T\left(n\right)=2T\left(\frac{n}{2}\right)+O\left(n\log{n}\right)=O\left(n\log^{2}{n}\right)
$$

## Fast Polynomial Interpolation

### Description

Given a set of $n$ points

$$
X=\left\{\left(x_{1},y_{1}\right),\dots,\left(x_{n},y_{n}\right)\right\}
$$

Find a polynomial $f\left(x\right)$ of degree at most $n-1$ such that $\forall\left(x,y\right)\in X:f\left(x\right)=y$ is satisfied.

### Solution

Consider the Lagrange interpolation formula

$$
f(x) = \sum_{i=1}^{n} \prod_{j\neq i }\frac{x-x_j}{x_i-x_j} y_i
$$

Let the polynomial $M(x) = \prod_{i=1}^n (x - x_i)$. By L'Hôpital's rule, we know that

$$
\prod_{j\neq i} (x_i - x_j) = \lim_{x\rightarrow x_i} \frac{\prod_{j=1}^n (x - x_j)}{x - x_i} = M'(x_i)
$$

Therefore, the polynomial can be expressed as

$$
f(x) = \sum_{i = 1}^n \frac{y_i}{M'(x_i)}\prod_{j \neq i}(x - x_j)
$$

We first compute the coefficient representation of $M(x)$ via divide and conquer, and then compute all $M'(x_i)$ in $O(n\log^2 n)$ time using multi-point evaluation.

Let $v_i = \frac{y_i}{M'(x_i)}$, and then compute $f(x)$. When $n = 1$, we have $f(x) = v_1, M(x) = x - x_1$. Otherwise, let

$$
\begin{aligned}
f_0(x) & = \sum_{i = 1}^{\left\lfloor \frac n2 \right \rfloor} v_i\prod_{j \neq i \wedge j \le \left\lfloor \frac n2 \right \rfloor}(x - x_j)\\
M_0(x) & = \prod_{i = 1}^{\left\lfloor \frac n2 \right \rfloor} (x - x_i)\\
f_1(x) & = \sum_{i = \left\lfloor \frac n2 \right \rfloor+1}^n v_i\prod_{j \neq i \wedge \left\lfloor \frac n2 \right \rfloor < j \le n}(x - x_j) \\
M_1(x) & = \prod_{i = \left\lfloor \frac n2 \right \rfloor+1}^n (x - x_i)
\end{aligned}
$$

We can obtain $f(x) = f_0(x)M_1(x) + f_1(x)M_0(x), M(x) = M_0(x)M_1(x)$. Therefore, we can compute it using divide and conquer, and the complexity of this part is also $O(n\log^2 n)$.
