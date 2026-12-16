## Polynomial Shift

Polynomial shift is a simple case of polynomial composition. Given the coefficients of $f(x)=\sum _ {i=0}^nf_ix^i$ and a constant $c$, find the coefficients of $f(x+c)$, which is $f(x)\mapsto f(x+c)$.

### Divide and Conquer Method

Let

$$
f(x)=f_0(x)+x^{\left\lfloor n/2\right\rfloor}f_1(x)
$$

Then

$$
f(x+c)=f_0(x+c)+(x+c)^{\left\lfloor n/2\right\rfloor}f_1(x+c)
$$

The coefficients of $(x+c)^{\left\lfloor n/2\right\rfloor}$ are binomial coefficients, so

$$
T(n)=2T(n/2)+O(n\log n)=O(n\log^2 n)
$$

where $O(n\log n)$ is the time complexity of polynomial multiplication.

### Taylor's Formula Method

Applying Taylor's formula to $f(x)$ at $c$, we have

$$
f(x)=f(c)+\frac{f'(c)}{1!}(x-c)+\frac{f''(c)}{2!}(x-c)^2+\cdots +\frac{f^{(n)}(c)}{n!}(x-c)^n
$$

Then

$$
f(x+c)=f(c)+\frac{f'(c)}{1!}x+\frac{f''(c)}{2!}x^2+\cdots +\frac{f^{(n)}(c)}{n!}x^n
$$

Observing that for $t\geq 0$, we have

$$
\begin{aligned}
t!\lbrack x^t\rbrack f(x+c)&=f^{(t)}(c)\\
&=\sum _ {i=t}^nf_ii!\frac{c^{i-t}}{(i-t)!}\\
&=\sum _ {i=0}^{n-t}f _ {i+t}(i+t)!\frac{c^i}{i!}
\end{aligned}
$$

Let

$$
\begin{aligned}
A_0(x)&=\sum _ {i=0}^nf _ {n-i}(n-i)!x^i\\
B_0(x)&=\sum _ {i=0}^n\frac{c^i}{i!}x^i
\end{aligned}
$$

Then

$$
\begin{aligned}
\lbrack x^{n-t}\rbrack (A_0(x)B_0(x))&=\sum _ {i=0}^{n-t} (\lbrack x^{n-t-i}\rbrack A_0(x))(\lbrack x^i\rbrack B_0(x))\\
&=\sum _ {i=0}^{n-t}f _ {i+t}(i+t)!\frac{c^i}{i!}\\
&=t!\lbrack x^t\rbrack f(x+c)
\end{aligned}
$$

### Binomial Theorem Method

Considering the binomial theorem $\displaystyle (a+b)^n=\sum _ {i=0}^n\binom{n}{i}a^ib^{n-i}$, we have

$$
\begin{aligned}
f(x+c)&=\sum _ {i=0}^nf_i(x+c)^i\\
&=\sum _ {i=0}^nf_i\left(\sum _ {j=0}^i\binom{i}{j}x^jc^{i-j}\right)\\
&=\sum _ {i=0}^nf_ii!\left(\sum _ {j=0}^i\frac{x^j}{j!}\frac{c^{i-j}}{(i-j)!}\right)\\
&=\sum _ {i=0}^n\frac{x^i}{i!}\left(\sum _ {j=i}^{n}f_jj!\frac{c^{j-i}}{(j-i)!}\right)
\end{aligned}
$$

The result obtained is the same as the method above.

## Consecutive Point-Value Shift

???+ note "Example Problem [LOJ 166 Lagrange Interpolation 2](https://loj.ac/p/166)"
    Given the consecutive point values $f(0),f(1),\dots ,f(n)$ of a polynomial $f$ of degree at most $n$, calculate $f(c),f(c+1),\dots ,f(c+n)$ modulo $998244353$, where $1\leq n\leq 10^5,n < m\leq 10^8$.

### Lagrange Interpolation Formula Method

Consider the [Lagrange Interpolation Formula](../numerical/interp.md#lagrange-interpolation)

$$
\begin{aligned}
f(x)&=\sum _ {0\leq i\leq n}f(i)\prod _ {0\leq j\leq n\,\land \,j\neq i}\frac{x-j}{i-j}\\
&=\sum _ {0\leq i\leq n}f(i)\frac{x!}{(x-n-1)!(x-i)}\frac{(-1)^{n-i}}{i!(n-i)!}\\
&=\frac{x!}{(x-n-1)!}\sum _ {0\leq i\leq n}\frac{f(i)}{(x-i)}\frac{(-1)^{n-i}}{i!(n-i)!}
\end{aligned}
$$

Although the above expression is in the form of a convolution, it does not guarantee that $x-i\neq 0$ in the denominator. Therefore, the following only considers the case where $c > n$. Other cases (such as when coefficients are modulo a prime and we must avoid zeros in the denominators of the coefficients of $B_0(x)$) can be handled by case-by-case analysis. Let

$$
\begin{aligned}
A_0(x)&=\sum _ {0\leq i\leq n}\frac{f(i)(-1)^{n-i}}{i!(n-i)!}x^i\\
B_0(x)&=\sum _ {i\geq 0}\frac{1}{c-n+i}x^i
\end{aligned}
$$

Then for $t\geq 0$, we have

$$
\begin{aligned}
\lbrack x^{n+t}\rbrack (A_0(x)B_0(x))&=\sum _ {i=0}^{n+t}(\lbrack x^i\rbrack A_0(x))(\lbrack x^{n+t-i}\rbrack B_0(x))\\
&=\sum _ {i=0}^{n}\frac{f(i)(-1)^{n-i}}{i!(n-i)!}\frac{1}{c+t-i}\\
&=\frac{(c+t-n-1)!}{(c+t)!}f(c+t)
\end{aligned}
$$

In implementation, taking the required truncation of $B_0(x)$ can compute more point values, and cyclic convolution can be utilized.

Slightly modifying the problem, suppose for some $d$ we are given the point values $f(d),f(d+k),\dots ,f(d+nk)$, and we want to compute $f(c+d),f(c+d+k),\dots ,f(c+d+nk)$. This can be viewed as shifting the point values $g(0),g(1),\dots ,g(n)$ of $g(x)=f(d+kx)$ to $g(c/k),g(c/k+1),\dots ,g(c/k+n)$.

The Lagrange interpolation formula also provides a way to compute single point values linearly by maintaining prefix and suffix products.

## Applications

### First-Kind Unsigned Stirling Numbers of a Single Row

???+ note "Example Problem [Luogu P5408 Stirling Numbers of the First Kind - Row](https://www.luogu.com.cn/problem/P5408)"
    Find $\displaystyle {n\brack 0},{n\brack 1},\dots ,{n\brack n}$ modulo prime $167772161$, where $1\leq n< 262144$.

Consider

$$
x^{\overline{n}}=\sum _ {i=0}^n{n\brack i}x^i,\quad n\geq 0
$$

where $x^{\overline{n}}=x\cdot (x+1)\cdots (x+n-1)$ is the rising factorial. Let $f_n(x)=x^{\overline{n}}$, then

$$
f_{2n}(x)=x^{\overline{n}}\cdot (x+n)^{\overline{n}}=f_n(x)f_n(x+n)
$$

Using polynomial shift, we can find $f_n(x+n)$ in $O(n\log n)$ time. The problem size is reduced to half of the original (i.e., finding the coefficients of $f_n(x)$), so

$$
T(n)=T(n/2)+O(n\log n)=O(n\log n)
$$

### Factorials Modulo a Prime

???+ note "Example Problem [Luogu P5282 [Template] Fast Factorial Algorithm](https://www.luogu.com.cn/problem/P5282)"
    Find $n!\bmod p$, where $p$ is a prime and $1\leq n< p\leq 2^{31}-1$.

Let $v=\lfloor\sqrt{n}\rfloor$ and $g(x)=\prod _ {i=1}^v(x+i)$, then

$$
n!\equiv \left(\prod _ {i=0}^{v-1}g(iv)\right)\cdot \prod _ {i=v^2+1}^n i\pmod{p}
$$

where $\prod _ {i=v^2+1}^n i$ can be computed in $O(\sqrt{n})$ time directly, and $\prod_{i=0}^{v-1} g(iv)$ can be computed in $O(\sqrt{n}\log n)$ time via polynomial sample shift.

### Prefix Sum of Binomial Coefficients Modulo a Prime

???+ note "Example Problem [LOJ 6386 Prefix Sum of Combination Numbers](https://loj.ac/p/6386)"
    Compute $\displaystyle \sum _ {i=0}^m\binom{n}{i}\bmod 998244353$, where $0\leq m\leq n\leq 9\times 10^8$.

Consider using a matrix to describe the recurrence step $n!=n\cdot (n-1)!$. We have

$$
\begin{bmatrix}
n!
\end{bmatrix}
=\left(
\prod _ {i=0}^{n-1}
\begin{bmatrix}i+1\end{bmatrix}
\right)
\begin{bmatrix}
1
\end{bmatrix}
$$

Similarly, the recurrence for the prefix sum of binomial coefficients can be described as

$$
\begin{bmatrix}
\binom{n}{m+1}\\
\sum _ {i=0}^m\binom{n}{i}
\end{bmatrix}=
\begin{bmatrix}
(n-m)/(m+1)&0\\
1&1
\end{bmatrix}
\begin{bmatrix}
\binom{n}{m}\\
\sum _ {i=0}^{m-1}\binom{n}{i}
\end{bmatrix}
$$

Paying attention to the order of matrix multiplication, we have

$$
\begin{aligned}
\begin{bmatrix}
\binom{n}{m+1}\\
\sum _ {i=0}^m\binom{n}{i}
\end{bmatrix}
&=\left(
\prod _ {i=0}^{m}
\begin{bmatrix}
(n-i)/(i+1)&0\\1&1
\end{bmatrix}
\right)
\begin{bmatrix}
1\\0
\end{bmatrix}\\
&=
\frac{1}{(m+1)!}
\left(
\prod _ {i=0}^{m}
\begin{bmatrix}
n-i&0\\i+1&i+1
\end{bmatrix}
\right)
\begin{bmatrix}
1\\0
\end{bmatrix}
\end{aligned}
$$

Let $v=\lfloor\sqrt{m}\rfloor$, and consider maintaining the point values of the matrix

$$
\begin{aligned}
M _ d(x)&=
\prod _ {i=1}^d
\begin{bmatrix}
-x+n+1-i&0\\
x+i&x+i
\end{bmatrix}\\
&=
\begin{bmatrix}
f_d(x)&0\\
g_d(x)&h_d(x)
\end{bmatrix}
\end{aligned}
$$

Specifically, $M _ d(0),M _ d(v),\dots ,M_d(dv)$, along with $f_d(0),\dots ,f_d(dv)$, $h_d(0),\dots ,h_d(dv)$, and $g_d(0),\dots ,g_d(dv)$. Furthermore, since

$$
\begin{aligned}
M _ {2d}(x)&=
\prod _ {i=1}^{2d}
\begin{bmatrix}
-x+n+1-i&0\\
x+i&x+i
\end{bmatrix}\\
&=
\left(
\prod _ {i=1}^d
\begin{bmatrix}
-x-d+n+1-i&0\\
x+d+i&x+d+i
\end{bmatrix}
\right)
\left(
\prod _ {i=1}^d
\begin{bmatrix}
-x+n+1-i&0\\
x+i&x+i
\end{bmatrix}
\right) \\
&=
\begin{bmatrix}
f_d(x+d)&0\\
g_d(x+d)&h_d(x+d)
\end{bmatrix}
\begin{bmatrix}
f_d(x)&0\\
g_d(x)&h_d(x)
\end{bmatrix} \\
&=
\begin{bmatrix}
f_d(x+d)f_d(x)&0\\
g_d(x+d)f_d(x)+h_d(x+d)g_d(x)&h_d(x+d)h_d(x)
\end{bmatrix}
\end{aligned}
$$

and the bottom-right element of the matrix is precisely what we maintain in the factorial algorithm, we have

$$
\begin{aligned}
\prod _ {i=0}^{m}
\begin{bmatrix}
n-i&0\\i+1&i+1
\end{bmatrix}=
\left(
\prod _ {i=(k+1)v}^m
\begin{bmatrix}
n-i&0\\
i+1&i+1
\end{bmatrix}
\right)
\begin{bmatrix}
f_v(kv)&0\\
g_v(kv)&h_v(kv)
\end{bmatrix}
\cdots
\begin{bmatrix}
f_v(0)&0\\
g_v(0)&h_v(0)
\end{bmatrix}
\end{aligned}
$$

which can be computed in $O(\sqrt m\log m)$ time.

### Harmonic Numbers Modulo a Prime

???+ note "Example Problem [Luogu P5702 Sum of Harmonic Series](https://www.luogu.com.cn/problem/P5702)"
    Compute $\sum _ {i=1}^ni^{-1}\bmod p$, where $p$ is a prime and $1\leq n< p< 2^{30}$.

Let $H_n=\sum _ {k=1}^nk^{-1}$. The single-step recurrence is

$$
\begin{bmatrix}
(n+1)!\\(n+1)!H _ {n+1}
\end{bmatrix}=
\begin{bmatrix}
n+1&0\\1&n+1
\end{bmatrix}
\begin{bmatrix}
n!\\n!H_n
\end{bmatrix}
$$

Thus,

$$
\begin{bmatrix}
{n+1\brack 1}\\{n+1\brack 2}
\end{bmatrix}=
\begin{bmatrix}
n!\\n!H_n
\end{bmatrix}=
\left(
\prod _ {i=0}^{n-1}
\begin{bmatrix}
i+1&0\\1&i+1
\end{bmatrix}
\right)
\begin{bmatrix}
1\\0
\end{bmatrix}
$$

Here, $\displaystyle {n+1\brack 1}$ and $\displaystyle {n+1\brack 2}$ are unsigned Stirling numbers of the first kind. The method for maintaining the point-value matrix is the same as above.

## Holonomic Recurrence

For a more general case, similar to the fast factorial algorithm cases above, what kind of algorithm do we expect to obtain?

???+ note "Example Problem [Luogu P6115 [Template] Holonomic Recurrence](https://www.luogu.com.cn/problem/P6115)"
    Given a sequence $a$ satisfying $\forall n\ge m,\sum_{k=0}^ma_{n-k}P_k(n)=0$, where $P_k$ are polynomials of degree at most $d$.  
    Given the coefficients of all $P_k$ and $a_0,a_1,\dots,a_{m-1}$, find $a_n$.  
    Modulo $998244353$. $n\le6\times10^8$, $1\le m,d\le7$, time limit $7s$.

To describe the matrix construction process in the above example problems more systematically, we introduce the concept of [$\lambda$-matrices](../linear-algebra/jordan.md#lambda-matrices).

To implement holonomic recurrence, we should notice that during the fast factorial algorithm, the point values we maintain are not actually $n!$, but $\prod_{i=0}^{T-1}(aT+i)$, which is **the proportional relationship between a pair of point values**.

Since the order $m$ of the holonomic recurrence is greater than $1$, we **can no longer directly maintain the proportional relationship between a pair of numbers**; instead, we maintain **a linear transformation between a pair of $m$-dimensional vectors**, which is an $m\times m$ matrix where **each entry of the matrix corresponds to a point value of some polynomial**.

It is easy to see that for the general remote coefficient evaluation problem of holonomic recurrences, we can construct

$$
-{\frac{1}{P_0(n)}}\begin{bmatrix}P_1(n)&P_2(n)&P_3(n)&\cdots&P_{m-1}(n)&P_m(n)\\-P_0(n)\\&-P_0(n)\\&&-P_0(n)\\&&&\ddots\\&&&&-P_0(n)\\\end{bmatrix}
\begin{bmatrix}a_{n-1}\\a_{n-2}\\a_{n-3}\\\vdots\\a_{n-m+1}\\a_{n-m}\end{bmatrix}
=\begin{bmatrix}a_n\\a_{n-1}\\a_{n-2}\\\vdots\\a_{n-m+2}\\a_{n-m+1}\end{bmatrix}
$$

Let

$$
B(\lambda)=\begin{bmatrix}
    P_1(\lambda)&P_2(\lambda)&P_3(\lambda)&\cdots&P_{m-1}(\lambda)&P_m(\lambda)\\
    -P_0(\lambda)\\
    &-P_0(\lambda)\\
    &&-P_0(\lambda)\\
    &&&\ddots\\
    &&&&-P_0(\lambda)\\
\end{bmatrix}
$$

Setting aside the leading $-\frac1{P_0(n)}$ factor for a moment, we now need to maintain quantities of the form $\prod_{i=0}^{T-1}B(aT+m+i)$, where multiplication goes from right to left.

It is easy to see that $B_T(\lambda)=\prod_{i=0}^{T-1}B(\lambda+i)$ is a $\lambda$-matrix whose degrees in each entry are at most $dT$, and can be maintained using only $dT+1$ values.

Thus, we maintain the **point values** of these $\lambda$-matrices: $B_T(m)$, $B_T(m+T)$, $B_T(m+2T)$, $\dots$, $B_T(m+(dT-1)T)$, $B_T(m+dT^2)$. Then, mimicking the fast factorial algorithm, we brutally perform polynomial point value shifting and doubling.

Specifically, to increase $t=\log_2T$ by $1$, we do the following:

1. Obtain $B_T(m+dT^2)$, $B_T(m+(dT+1)T)$, $B_T(m+(dT+2)T)$, $\cdots$, $B_T(m+(2dT-1)T)$, $B_T(m+2dT^2)$ in $O(m^2dT\log(dT))$ time.
2. Obtain $B_T(m+2dT^2)$, $B_T(m+(2dT+1)T)$, $B_T(m+(2dT+2)T)$, $\cdots$, $B_T(m+(3dT-1)T)$, $B_T(m+3dT^2)$ in $O(m^2dT\log(dT))$ time.
3. Obtain $B_T(m+3dT^2)$, $B_T(m+(3dT+1)T)$, $B_T(m+(3dT+2)T)$, $\cdots$, $B_T(m+(4dT-1)T)$, $B_T(m+4dT^2)$, $B_T(m+(4dT+1)T)$ in $O(m^2dT\log(dT))$ time.
4. Compute $B_{2T}(v)=B_{T}(v+T)B_{T}(v)$.

In each round, we spend $O(m^2dT\log(dT))$ time for shifting; meanwhile, we only need to perform $\Theta(dT)$ matrix multiplications per round, whose complexity can be considered as $O(m^3dT)$.

Finally, we only need to go up to $T\ge\sqrt{n/d}$.

The previous $-\frac1{P_0(n)}$ factor can be handled similarly.

Thus, our preprocessing complexity is $\Theta(\sqrt{nd}(m^3+m^2\log(nd)))$.

For queries, we only need $\Theta(n/T)$ vector-matrix multiplications and $O(T)$ brute-force transitions.

It is easy to see that this part of the computation is not the complexity bottleneck.

Therefore, the total complexity of the algorithm is $\Theta(\sqrt{nd}(m^3+m^2\log(nd)))$.

When coding, cyclic convolution can be used to reduce the constant factor of the NTT.

In practical applications, we often extract remote coefficients of a known D-finite generating function, making $m$ and $d$ constants, thus achieving $\Theta(\sqrt n\log n)$ remote coefficient evaluation.

## References

-   Alin Bostan, Pierrick Gaudry, and Eric Schost. Linear recurrences with polynomial coefficients and application to integer factorization and Cartier–Manin operator.
-   Min\_25's Blog
-   [ZZQ's Blog - Factorials Modulo a Large Prime](https://www.cnblogs.com/zzqsblog/p/8408691.html)
