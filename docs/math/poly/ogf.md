author: sshwy

The ordinary generating function (OGF) of a sequence $a$ is defined as the formal power series:

$$
F(x)=\sum_{n}a_n x^n
$$

$a$ can be either a finite or an infinite sequence. Common examples (assuming $a$ starts at $0$):

1.  The ordinary generating function of the sequence $a=\langle 1,2,3\rangle$ is $1+2x+3x^2$.
2.  The ordinary generating function of the sequence $a=\langle 1,1,1,\cdots\rangle$ is $\sum_{n\ge 0}x^n$.
3.  The generating function of the sequence $a=\langle 1,2,4,8,16,\cdots\rangle$ is $\sum_{n\ge 0}2^nx^n$.
4.  The generating function of the sequence $a=\langle 1,3,5,7,9,\cdots\rangle$ is $\sum_{n\ge 0}(2n+1)x^n$.

In other words, if the sequence $a$ has a general term formula, the coefficients of its ordinary generating function are given by that general term formula.

## Basic Operations

Consider the ordinary generating functions of two sequences $a$ and $b$, denoted as $F(x)$ and $G(x)$ respectively. Then we have

$$
F(x)\pm G(x)=\sum_n (a_n\pm b_n)x^n
$$

Therefore, $F(x)\pm G(x)$ is the ordinary generating function of the sequence $\langle a_n\pm b_n\rangle$.

Consider multiplication, which corresponds to convolution:

$$
F(x)G(x)=\sum_n x^n \sum_{i=0}^na_ib_{n-i}
$$

Therefore, $F(x)G(x)$ is the ordinary generating function of the sequence $\langle \sum_{i=0}^n a_ib_{n-i} \rangle$.

## Closed Form

When applying generating functions, we do not always work with formal power series directly; we often convert them into closed forms for easier simplification.

For instance, consider the ordinary generating function of $\langle 1,1,1,\cdots\rangle$, which is $F(x)=\sum_{n\ge 0}x^n$. We can observe that

$$
F(x)x+1=F(x)
$$

Solving this equation yields

$$
F(x)=\frac{1}{1-x}
$$

This is the closed form of $\sum_{n\ge 0}x^n$.

Consider the generating function of the geometric progression $\langle 1,p,p^2,p^3,p^4,\cdots\rangle$, denoted as $F(x)=\sum_{n\ge 0}p^nx^n$. We have

$$
\begin{aligned}F(x)px+1 &=F(x)\\F(x) &=\frac{1}{1-px}\end{aligned}
$$

Converting between the closed form and the expanded form of a geometric progression is a frequently used technique.

???+ note "Quick Exercise"
    Find the ordinary generating functions (both in formal power series form and closed form) for the following sequences. The difficulty increases progressively.
    
    1.  $a=\langle 0,1,1,1,1,\cdots\rangle$.
    2.  $a=\langle 1,0,1,0,1,\cdots \rangle$.
    3.  $a=\langle 1,2,3,4,\cdots \rangle$.
    4.  $a_n=\binom{m}{n}$ (where $m$ is a constant, $n\ge 0$).
    5.  $a_n=\binom{m+n}{n}$ (where $m$ is a constant, $n\ge 0$).

??? note "Answers"
    The first one:
    
    $$
    F(x)=\sum_{n\ge 1}x^n=\dfrac{x}{1-x}
    $$
    
    The second one:
    
    $$
    \begin{aligned}
    F(x)&=\sum_{n\ge 0}x^{2n}\\
    &=\sum_{n\ge 0}(x^2)^{n}\\
    &=\frac{1}{1-x^2}
    \end{aligned}
    $$
    
    The third one (differentiation):
    
    $$
    \begin{aligned}F(x)&=\sum_{n\ge 0}(n+1)x^n\\&=\sum_{n\ge 1}nx^{n-1}\\&=\sum_{n\ge 0}(x^n)'\\&=\left(\frac{1}{1-x}\right)'\\&=\frac{1}{(1-x)^2}\end{aligned}
    $$
    
    The fourth one (Binomial Theorem):
    
    $$
    F(x)=\sum_{n\ge 0}\binom{m}{n}x^n=(1+x)^m
    $$
    
    The fifth one:
    
    $$
    F(x)=\sum_{n\ge 0}\binom{m+n}{n}x^n=\frac{1}{(1-x)^{m+1}}
    $$
    
    This can be proven using mathematical induction.
    
    First, when $m=0$, we have $F(x)=\dfrac{1}{1-x}$.
    
    When $m>0$, we have
    
    $$
    \begin{aligned}
    \frac{1}{(1-x)^{m+1}}
    &=\frac{1}{(1-x)^m}\frac{1}{1-x}\\
    &=\left(\sum_{n\ge 0}\binom{m+n-1}{n}x^n \right)\left(\sum_{n\ge 0}x^n \right)\\
    &=\sum_{n\ge 0} x^n\sum_{i=0}^n \binom{m+i-1}{i}\\
    &=\sum_{n\ge 0}\binom{m+n}{n}x^n
    \end{aligned}
    $$

## Generating Function of the Fibonacci Sequence

Next, let us derive the generating function of the Fibonacci sequence.

The Fibonacci sequence is defined as $a_0=0,a_1=1,a_n=a_{n-1}+a_{n-2}\;(n>1)$. Let its ordinary generating function be $F(x)$. Based on its recurrence relation, we can similarly set up an equation for $F(x)$:

$$
F(x)=xF(x)+x^2F(x)-a_0x+a_1x+a_0
$$

Solving this gives

$$
F(x)=\frac{x}{1-x-x^2}
$$

The remaining question is: how do we find its expanded form?

### Expansion Method 1

We can treat $x+x^2$ as a single entity, yielding

$$
\begin{aligned}
F(x) &= \dfrac{x}{1-(x+x^2)} \\
&= x\sum_{k=0}^{\infty}(x+x^2)^k \\
&= x\sum_{k=0}^{\infty}\sum_{i=0}^k\binom{k}{i}x^{k-i}(x^2)^i \\
&= \sum_{k=0}^{\infty}\sum_{i=0}^k\binom{k}{i}x^{k+i+1} \\
&= \sum_{n=1}^{\infty}\sum_{i=0}^{\lfloor(n-1)/2\rfloor}\binom{n-i-1}{i}x^n.
\end{aligned}
$$

In the last step, let $n=k+i+1$ and change the order of summation. From this, we can obtain the general term formula:

$$
a_n = \sum_{i=0}^{\lfloor(n-1)/2\rfloor}\binom{n-i-1}{i}.
$$

This is not the familiar form involving the golden ratio.

### Expansion Method 2

Consider solving an equation with undetermined coefficients:

$$
\frac{A}{1-ax}+\frac{B}{1-bx}= \frac{x}{1-x-x^2}
$$

Finding a common denominator gives

$$
\frac{A-Abx+B-aBx}{(1-ax)(1-bx)} = \frac{x}{1-x-x^2}
$$

Equating the coefficients of the terms, we get

$$
\begin{cases}
A+B=0\\
-Ab-aB=1\\
a+b=1\\
ab=-1
\end{cases}
$$

Solving for the constants, we obtain

$$
\begin{cases}
A=\frac{1}{\sqrt{5}}\\
B=-\frac{1}{\sqrt{5}}\\
a=\frac{1+\sqrt{5}}{2}\\
b=\frac{1-\sqrt{5}}{2}
\end{cases}
$$

Using the expansion of geometric progressions, we can then derive the general term formula for the Fibonacci sequence:

$$
\frac{x}{1-x-x^2}=\sum_{n\ge 0}x^n
\frac{1}{\sqrt{5}}\left( \left(\frac{1+\sqrt{5}}{2}\right)^n-\left(\frac{1-\sqrt{5}}{2}\right)^n \right)
$$

This is also known as another closed form of the Fibonacci sequence (while $\frac{x}{1-x-x^2}$ is one closed form).

For any polynomials $P(x)$ and $Q(x)$, the expansion of the generating function $\dfrac{P(x)}{Q(x)}$ can be found using the method above. In practice, we usually first find the roots of $Q(x)$, express the denominator in the form $\prod (1-p_ix)^{d_i}$, and then determine the numerator.

When the denominator has multiple roots after factorization, each multiple root introduces additional fractional terms. For example, consider finding the general term of the coefficients for the generating function

$$
G(x)=\frac{1}{(1-x)(1-2x)^2}
$$

We have

$$
G(x)=\frac{c_0}{1-x}+\frac{c_1}{1-2x}+\frac{c_2}{(1-2x)^2}
$$

Solving this gives

$$
\begin{cases}
c_0&=1\\
c_1&=-2\\
c_2&=2
\end{cases}
$$

Thus

$$
[x^n]G(x)=1-2^{n+1}+(n+1)\cdot 2^{n+1}
$$

## Newton's Binomial Theorem

We redefine the binomial coefficient operation as:

$$
\binom{r}{k}=\frac{r^{\underline{k}}}{k!}\quad(r\in\mathbf{C},k\in\mathbf{N})
$$

Note that the range of $r$ is the field of complex numbers. In this case, for $\alpha\in\mathbf{C}$, we have

$$
(1+x)^{\alpha}=\sum_{n\ge 0}\binom{\alpha}{n}x^n
$$

The ordinary Binomial Theorem is actually a special case of Newton's Binomial Theorem.

## Generating Function of Catalan Numbers

Refer to [Algebraic Derivation of Catalan Number Form](../combinatorics/catalan.md#algebraic-derivation).

## Applications

Below are some example problems that introduce the specific applications of generating functions in competitive programming.

### Food

???+ note "[Food](https://hydro.ac/p/bzoj-P3027)"
    Choose $n$ items out of many different types of food, with the following restrictions for each type:
    
    1.  Chengde burgers: an even number
    2.  Cola: $0$ or $1$
    3.  Chicken legs: $0$, $1$, or $2$
    4.  Peach juice: an odd number
    5.  Chicken nuggets: a multiple of $4$
    6.  Baozi: $0$, $1$, $2$, or $3$
    7.  Stir-fried pork with potato slices: at most $1$.
    8.  Bread: a multiple of $3$
    
    Each food is measured in "units" (pieces), and any combination whose total sum of pieces is $n$ counts as a valid way. Given $n$, you need to calculate the number of ways modulo $10007$.

This is a classic generating function problem. For a specific food, we can let $a_n$ denote the number of ways to choose $n$ pieces of this food, and find its generating function. The generating function for the total number of ways to choose a total of $n$ items from two foods is the convolution of their individual generating functions. Similarly, the generating function for multiple foods is the convolution of all their respective generating functions.

Once we recognize that the number of ways can be represented via convolution, we can construct the generating functions (matching the indices to the foods in the problem description):

1.  $\displaystyle\sum_{n\ge 0}x^{2n}=\dfrac{1}{1-x^2}$
2.  $1+x$
3.  $1+x+x^2=\dfrac{1-x^3}{1-x}$
4.  $\dfrac{x}{1-x^2}$
5.  $\displaystyle \sum_{n\ge 0}x^{4n}=\dfrac{1}{1-x^4}$
6.  $1+x+x^2+x^3=\dfrac{1-x^4}{1-x}$
7.  $1+x$
8.  $\dfrac{1}{1-x^3}$

Multiplying them all together gives the generating function for the answer:

$$
F(x)=\frac{(1+x)(1-x^3)x(1-x^4)(1+x)}{(1-x^2)(1-x)(1-x^2)(1-x^4)(1-x)(1-x^3)}
=\frac{x}{(1-x)^4}
$$

We then convert it into an expanded form (using the fifth exercise from the closed form exercises):

$$
F(x)=\sum_{n\ge 1}\binom{n+2}{n-1}x^n
$$

Therefore, the answer is $\dbinom{n+2}{n-1}=\dbinom{n+2}{3}$.

### Sweet

???+ note "[\"CEOI2004\" Sweet](https://hydro.ac/p/bzoj-P3027)"
    There are $n$ piles of candies. Different piles contain different types of candies (i.e., candies within the same pile are of the same type, and candies in different piles are of different types). The $i$-th pile has $m_i$ candies. We want to eat at least $a$ candies, but no more than $b$ candies. Find the number of valid ways.
    
    Two ways are considered different if and only if the total number of eaten candies differs, or the number of candies of some specific type differs between the two ways.
    
    $n\le 10,0\le a\le b\le 10^7,m_i\le 10^6$.

The generating function for the number of ways to eat $j$ candies from the $i$-th pile (which is clearly $1$) is

$$
F_i(x)=\sum_{j=0}^{m_i}x^j=\frac{1-x^{m_i+1}}{1-x}
$$

Therefore, the generating function for the total number of ways to eat a total of $i$ candies is

$$
G(x)=\prod_{i=1}^n F_i(x)=(1-x)^{-n}\prod_{i=1}^n(1-x^{m_i+1})
$$

We are asked to find $\sum_{i=a}^b[x^i]G(x)$.

Since $n\le 10$, we can expand $\prod_{i=1}^n(1-x^{m_i+1})$ brute force (there are at most $2^n$ terms).

Then, we apply Newton's Binomial Theorem to $(1-x)^{-n}$:

$$
\begin{aligned}
(1-x)^{-n}
&=\sum_{i\ge 0}\binom{-n}{i}(-x)^i\\
&=\sum_{i\ge 0}\binom{n-1+i}{i}x^i
\end{aligned}
$$

We iterate over the coefficient of the $x^k$ term in $\prod_{i=1}^n(1-x^{m_i+1})$, let's denote it as $c_k$. After multiplying it with the expansion of $(1-x)^{-n}$, its contribution to the answer is

$$
c_k\sum_{i=a-k}^{b-k}\binom{n-1+i}{i}=c_k\left(
\binom{n+b-k}{b-k}-
\binom{n+a-k-1}{a-k-1}
\right)
$$

This allows us to find the answer in $O(b)$ time.

The time complexity is $O(2^n+b)$.
