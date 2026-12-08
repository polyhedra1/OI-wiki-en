author: 383494, CCXXXI, chunibyo-wly, Enter-tainer, Great-designer, megakite, Menci, shawlleyw, shuzhouliu, StudyingFather, Tiphereth-A, untitledunrevised, c-forrest, Resorie

## Introduction

Continued fractions can represent a real number as the limit of a sequence of convergent rational numbers. The rational numbers in this sequence are easy to compute and provide the best approximations for the real number, making continued fractions frequently useful in competitive programming. Furthermore, continued fractions are closely related to the Euclidean algorithm, allowing them to be applied to a range of number theory problems.

???+ info "Regarding Continued Fraction Algorithm Implementations"
    This article provides a series of algorithm implementations for continued fractions. Some of these algorithms may not guarantee that the integers involved in the intermediate steps remain within the range of 32-bit or 64-bit integer variables. For such cases, please refer to the corresponding Python implementations, or replace the integer variables in the C++ implementations with a [Big Integer class](../bignum.md). To highlight the core concepts, some code snippets in this article may call functions implemented previously without repeating their implementations.

## Continued Fractions

A **continued fraction** is essentially a formal notation.

???+ abstract "Finite Continued Fractions"
    For a sequence $\{a_k\}_{k=0}^n$, the continued fraction $[a_0,a_1,\ldots,a_n]$ represents the expansion
    
    $$
    x = a_0+\dfrac{1}{a_1+\dfrac{1}{a_2+\dfrac{1}{\cdots+\dfrac{1}{a_n}}}}.
    $$
    
    A continued fraction is well-defined if and only if the corresponding expansion is well-defined. These $a_k$ are called the **terms** or **coefficients** of the continued fraction.

???+ info "Notation"
    More general continued fractions allow the numerators in the expansion to be values other than $1$, which requires modifying the continued fraction notation; this is beyond the scope of this article. Additionally, some literature uses a semicolon「$;$」instead of the first comma「$,$」, which carries the same meaning as the notation used here.

Naturally, continued fractions can be extended to infinite sequences.

???+ abstract "Infinite Continued Fractions"
    For an infinite sequence $\{a_k\}_{k=0}^\infty$, the continued fraction $[a_0,a_1,\ldots]$ represents the limit
    
    $$
    x = \lim_{k\rightarrow\infty} x_k = \lim_{k\rightarrow\infty} [a_0,a_1,\ldots,a_k].
    $$
    
    A continued fraction is well-defined if and only if the corresponding limit exists. Here, $x_k=[a_0,a_1,\ldots,a_k]$ is called the $k$-th **convergent** of $x$, and $r_k=[a_k,a_{k+1},\ldots]$ is called the $k$-th **remainder** or **complete quotient** of $x$. Correspondingly, the term $a_k$ is sometimes called the $k$-th **partial quotient**.

### Simple Continued Fractions

In number theory, we primarily consider the case where the terms of the continued fraction are integers.

???+ abstract "Simple Continued Fractions"
    For a continued fraction $[a_0,a_1,\ldots]$, if $a_0$ is an integer and $a_1, a_2, \ldots$ are all positive integers, it is called a **simple continued fraction**, or simply a **continued fraction**. If the sequence $\{a_i\}$ is finite, it is called a **finite (simple) continued fraction**; otherwise, it is an **infinite (simple) continued fraction**. Furthermore, $a_0$ is called its **integer part**.

Unless otherwise specified, the continued fractions mentioned in this article refer to simple continued fractions. It can be proven that an infinite simple continued fraction must converge, and the remainders of a simple continued fraction must also be positive.

Continued fractions have the following basic properties:

???+ note "Properties"
    Let a real number $x=[a_0,a_1,a_2,\ldots]$. Then the following properties hold:
    
    1. For any $k\in\mathbf Z$, $x+k=[a_0+k,a_1,a_2,\ldots]$;
    2. For a real number $x>1$, $a_0>0$, and its reciprocal $x^{-1}=[0,a_0,a_1,a_2,\ldots]$.

Finite continued fractions correspond to rational numbers. Every rational number has exactly two ways to be represented as a continued fraction, with lengths that are necessarily one odd and one even. The only difference between these two ways is whether the last term is $1$, i.e.,

$$
x = [a_0,a_1,\ldots,a_n] = [a_0,a_1,\ldots,a_n-1,1].
$$

These two continued fractions are called the **continued fraction representation** of the rational number $x$. The one where the last term is not $1$ is called the standard representation, and the one where the last term is $1$ is called the non-standard representation.[^one-representation]

??? example "Example"
    The continued fraction representation of the rational number $x=\dfrac{5}{3}$ is
    
    $$
    \begin{aligned}
    x = [1,1,1,1] &= 1+\dfrac{1}{1+\dfrac{1}{1+\dfrac{1}{1}}},\\
    x = [1,1,2] &= 1+\dfrac{1}{1+\dfrac{1}{2}}.
    \end{aligned}
    $$

Infinite continued fractions correspond to irrational numbers. Moreover, every irrational number can be uniquely represented as a continued fraction, which is called the continued fraction representation of that irrational number.

### Computing Continued Fraction Representations

To find the continued fraction representation of a real number $x$, one only needs to note that if its remainder $r_k$ is not an integer, it must satisfy

$$
r_k = [a_k,a_{k+1},\ldots] = [a_k,r_{k+1}] = a_k + \dfrac{1}{r_{k+1}}.
$$

Moreover, $r_{k+1}>1$. Therefore, one can recursively compute starting from $r_0=x$:

$$
a_k = \lfloor r_k\rfloor,\ r_{k+1} = \dfrac{1}{r_k-a_k}.
$$

This process generates a sequence $\{a_k\}$ that is always uniquely determined, unless a remainder $r_k$ becomes an integer. If $r_k$ is an integer, the process should terminate, and one can choose to output the corresponding standard or non-standard representation.

In competitive programming, we often deal with the case of rational numbers $x=\dfrac{p}{q}$. In this case, each remainder $r_k$ is a rational number $\dfrac{p_k}{q_k}$, and for $k>0$, since $r_k>1$, we always have $p_k>q_k$. By examining the recurrence relation above, we find

$$
a_k = \left\lfloor\frac{p_k}{q_k}\right\rfloor,\ r_{k+1} = \dfrac{1}{r_k-a_k} = \dfrac{q_k}{p_k-a_kq_k} = \dfrac{q_k}{p_k\bmod q_k}.
$$

The calculation process here is essentially performing the [Euclidean algorithm](./gcd.md#euclidean-algorithm) on $p$ and $q$. This also shows that for a rational number $x=\dfrac{p}{q}$, the length of the continued fraction representation is $O(\log\min\{p, q\})$. The complexity of calculating the continued fraction for $\dfrac{p}{q}$ is also $O(\log\min\{p, q\})$.

???+ example "Reference Implementation"
    Given the numerator $p$ and denominator $q$ of a fraction, output the sequence of coefficients $[a_0,a_1,\ldots,a_n]$ of the continued fraction.
    
    === "C++"
        ```cpp
        // Find the continued fraction representation of P/Q.
        auto fraction(int p, int q) {
          std::vector<int> a;
          while (q) {
            a.push_back(p / q);
            std::tie(p, q) = std::make_pair(q, p % q);
          }
          return a;
        }
        ```
    
    === "Python"
        ```py
        # Find the continued fraction representation of P/Q.
        def fraction(p, q):
            a = []
            while q:
                a.append(p // q)
                p, q = q, p % q
            return a
        
        ```

## Convergents

The concept of convergents was introduced in the definition of continued fractions. The convergents of a real number are the convergents of its continued fraction representation: in the continued fraction representation of a real number $x$, keeping only the first $k$ terms results in a continued fraction $x_k$, which is called the $k$-th convergent of the real number $x$. The convergents $x_k$ of a real number $x$ are all rational numbers, and the sequence $\{x_k\}$ converges to the real number $x$.

??? example "Example: Convergents of the Golden Ratio"
    The first few convergents of the continued fraction $x=[1,1,1,1,\ldots]$ are
    
    $$
    \begin{aligned}
    x_0 &= [1]=1,\\
    x_1 &= [1,1]=2,\\
    x_2 &= [1,1,1]=\dfrac{3}{2},\\
    x_3 &= [1,1,1,1]=\dfrac{5}{3},\\
    x_4 &= [1,1,1,1,1]=\dfrac{8}{5}.
    \end{aligned}
    $$
    
    It can be proven by induction that
    
    $$
    x_k = \frac{F_{k+2}}{F_{k+1}},
    $$
    
    where $\{F_k\}$ is the [Fibonacci sequence](../combinatorics/fibonacci.md). According to its closed-form expression,
    
    $$
    x_k = \frac{\phi^{k+2}-(-\phi)^{-(k+2)}}{\phi^{k+1}-(-\phi)^{-(k+1)}},
    $$
    
    where $\phi=\dfrac{1+\sqrt{5}}{2}$ is the golden ratio. As $k$ approaches infinity,
    
    $$
    x=\lim_{k\rightarrow\infty}x_k=\phi.
    $$
    
    Thus, the continued fraction $x=[1,1,1,1,\ldots]$ represents the golden ratio $\phi$.

These convergents approach the corresponding real number, so they can be used to approximate it. Therefore, it is necessary to understand the properties of convergents.

### Recurrence Relations

First, we address the problem of calculating these convergents. Although a convergent is always formed by adding a term to the end of a continued fraction, we do not need to recompute its value from scratch each time. In fact, convergents follow the following recurrence relation:

???+ note "Recurrence Formula"
    For a continued fraction $x=[a_0,a_1,a_2,\ldots]$, let its $k$-th convergent $x_k=[a_0,a_1,\ldots,a_k]$ be uniquely written as an irreducible fraction $\dfrac{p_k}{q_k}$. Then, we have
    
    $$
    \begin{aligned}
    p_k &= a_kp_{k-1}+p_{k-2},\\
    q_k &= a_kq_{k-1}+q_{k-2}.
    \end{aligned}
    $$
    
    The starting points of the recurrence are the (formal) fractions
    
    $$
    x_{-1}=\frac{p_{-1}}{q_{-1}}=\frac{1}{0},\ x_{-2}=\frac{p_{-2}}{q_{-2}}=\frac{0}{1}.
    $$
    
    ??? note "Proof"
        Each convergent is a finite continued fraction. As mentioned earlier, finding a finite continued fraction is equivalent to performing the Euclidean algorithm. However, the Euclidean algorithm actually yields a suffix of the continued fraction, while a convergent requires a prefix. To obtain this prefix, we must examine how the continued fraction changes when adding a step. To this end, we can use matrix multiplication to represent one step of the Euclidean algorithm:
        
        $$
        M(a)=\begin{pmatrix} a & 1 \\ 1 & 0 \end{pmatrix},\qquad
        M(a)\begin{pmatrix} u\\ v \end{pmatrix}=\begin{pmatrix} au+v\\u \end{pmatrix},\qquad
        \frac{au+v}{u}=a+\frac{1}{u/v}.
        $$
        
        The vector $(a_k,1)^{\mathrm{T}}$ represents the finite continued fraction $[a_k]$; left-multiplying by matrices sequentially corresponds to appending the coefficients of the continued fraction from the left. The process of completing the continued fraction into a convergent $x_k=\dfrac{p_k}{q_k}=[a_0,a_1,\ldots,a_k]$ yields the following equality:
        
        $$
        M(a_0)M(a_1)M(a_2)\cdots M(a_{k-1})\begin{pmatrix}a_k\\1\end{pmatrix}=\begin{pmatrix}p_k\\q_k\end{pmatrix}.
        $$
        
        Since $\det(M(a_0)M(a_1)\cdots M(a_{k-1}))=(-1)^{k}$, this matrix transformation maps the primitive vector $(a_k,1)^{\mathrm{T}}$ to $(p_k,q_k)^{\mathrm{T}}$, so $p_k$ and $q_k$ must be coprime. The second column of $M(a_k)$ is $(1,0)^{\mathrm{T}}$, and $M(a_{k-1})(1,0)^{\mathrm{T}}=(a_{k-1},1)^{\mathrm{T}}$; the product of this column can be derived recursively. Appending this column yields
        
        $$
        M(a_0)M(a_1)M(a_2)\cdots M(a_k)=\begin{pmatrix}p_k & p_{k-1}\\q_k & q_{k-1}\end{pmatrix}.
        $$
        
        Now, by substituting the first $k$ terms of the matrix multiplication, the recurrence formula for convergents is easily obtained:
        
        $$
        \begin{aligned}
        \begin{pmatrix}p_{k-1} & p_{k-2}\\q_{k-1} & q_{k-2}\end{pmatrix}M(a_k)
        &=\begin{pmatrix}p_k & p_{k-1}\\q_k & q_{k-1}\end{pmatrix}\\
        \Rightarrow\quad p_k&=a_k p_{k-1}+p_{k-2},\qquad q_k=a_k q_{k-1}+q_{k-2}.
        \end{aligned}
        $$

???+ info "Notation"
    When denoting the convergent $x_k$ as $\dfrac{p_k}{q_k}$, we always assume that the numerator $p_k$ and denominator $q_k$ are given by the recurrence relation above. The proof above shows that this always yields the irreducible representation of the convergent.

This recurrence relation implies that

$$
x_k=\dfrac{a_kp_{k-1}+p_{k-2}}{a_kq_{k-1}+q_{k-2}}
$$

lies between $x_{k-1}$ and $x_{k-2}$.

Using the recurrence relation obtained in this section, we can derive the following algorithm for calculating convergents:

???+ example "Reference Implementation"
    Given the coefficients $a_0,a_1,\ldots,a_n$ of a continued fraction, find the sequences of numerators and denominators $(p_0,q_0),(p_1,q_1),\ldots,(p_n,q_n)$ of the convergents.
    
    === "C++"
        ```cpp
        // Find the convergents of a continued fraction A.
        // Numerators and denominators stored separately in P and Q.
        auto convergents(std::vector<int> a) {
          std::vector<int> p = {0, 1};
          std::vector<int> q = {1, 0};
          for (auto it : a) {
            p.push_back(p.back() * it + p.end()[-2]);
            q.push_back(q.back() * it + q.end()[-2]);
          }
          return std::make_pair(p, q);
        }
        ```
    
    === "Python"
        ```py
        # Find the convergents of a continued fraction A.
        # Numerators and denominators stored separately in P and Q.
        def convergents(a):
            p = [0, 1]
            q = [1, 0]
            for it in a:
                p.append(p[-1] * it + p[-2])
                q.append(q[-1] * it + q[-2])
            return p, q
        
        ```

### Continuants

The **continuant** is an intermediate quantity derived from the recurrence relations of convergents.[^continuant]

???+ abstract "Continuant"
    For any finite sequence, the continuant is defined recursively as follows:
    
    - $K(\varnothing)=1,\, K(a)=a$; 
    - For $n\ge 1$, $K(a_0,\ldots,a_n)=a_n K(a_0,\ldots,a_{n-1})+K(a_0,\ldots,a_{n-2})$. 

Based on the recurrence of convergents, it is easy to see that for $x=[a_0,a_1,a_2,\ldots]$, its $k$-th convergent $\dfrac{p_k}{q_k}=[a_0,a_1,\ldots,a_k]$ can be expressed in terms of continuants:

$$
p_k=K(a_0,a_1,\ldots,a_k),\quad q_k=K(a_1,\ldots,a_k).
$$

In other words, the continuant can be used to represent a finite continued fraction:

$$
\frac{K(a_0,a_1,\ldots,a_k)}{K(a_1,\ldots,a_k)}=[a_0,a_1,\ldots,a_k].
$$

The previous matrix representation can also be easily rewritten using continuants. When $k\ge 1$, we have

$$
M(a_0)\cdots M(a_k)=
\begin{pmatrix}
K(a_0,\ldots,a_k)&K(a_0,\ldots,a_{k-1})\\
K(a_1,\ldots,a_k)&K(a_1,\ldots,a_{k-1})
\end{pmatrix}.
$$

The most important property of the continuant is its symmetry.

???+ note "Symmetry of the Continuant"
    For any finite sequence $(a_0,\ldots,a_n)$, we have
    
    $$
    K(a_0,\ldots,a_n)=K(a_n,\ldots,a_0).
    $$
    
    ??? note "Proof"
        Since any matrix $M(a)$ is a symmetric matrix, transposing the product of these matrices yields
        
        $$
        (M(a_0)\cdots M(a_n))^{\mathrm{T}}=M(a_n)^{\mathrm{T}}\cdots M(a_0)^{\mathrm{T}}=M(a_n)\cdots M(a_0).
        $$
        
        Comparing the top-left entries of the two product matrices immediately yields the conclusion.

Due to symmetry, the recurrence relation of the continuant can also be written in reverse:

$$
K(a_0,\ldots,a_n)=a_0 K(a_1,\ldots,a_n)+K(a_2,\ldots,a_n).
$$

??? info "Determinant Representation of the Continuant"
    The continuant can be written in the form of a determinant:
    
    $$
    K(a_0,\ldots,a_k)=\det
    \begin{pmatrix}
    a_0 & 1 & 0 & \cdots & 0 \\
    -1 & a_1 & 1 & \ddots & \vdots \\
    0 & -1 & a_2 & \ddots & 0 \\
    \vdots & \ddots & \ddots & \ddots & 1 \\
    0 & \cdots & 0 & -1 & a_k
    \end{pmatrix}.
    $$
    
    This is the determinant of a [tridiagonal matrix](https://en.wikipedia.org/wiki/Tridiagonal_matrix). Expanding from the top-left corner yields the reverse recurrence, while expanding from the bottom-right corner yields the recurrence relation in the definition.

Another interesting property of the continuant is its concatenation property.

???+ note "Concatenation of Continuants"
    For two non-empty sequences $(a_1,\ldots,a_m)$ and $(b_1,\ldots,b_n)$, we have
    
    $$
    K(a_1,\ldots,a_m,b_1,\ldots,b_n)=K(a_1,\ldots,a_m)K(b_1,\ldots,b_n)+K(a_1,\ldots,a_{m-1})K(b_2,\ldots,b_n).
    $$
    
    ??? note "Proof"
        It suffices to use the associativity of matrix multiplication to split the product of the two sequences. Let
        
        $$
        P=M(a_1)\cdots M(a_m),\quad Q=M(b_1)\cdots M(b_n),
        $$
        
        Then we have
        
        $$
        (PQ)_{1,1}=P_{1,1}Q_{1,1}+P_{1,2}Q_{2,1}.
        $$
        
        This corresponds exactly to the identity for the concatenation property.

This property can be used to examine intermediate values in the Euclidean algorithm. For example, Heilbronn used it to estimate the average number of steps in the Euclidean algorithm.[^heilbronn] Below is a competitive programming example that uses this property to handle a related summation problem.

???+ example "[Luogu P17229 \[Math×Girl²\] Hero Variations](https://www.luogu.com.cn/problem/P17229)"
    Given a positive integer $N$, and the point values of two integer-valued functions $g,h:\{1,2,\ldots,N\}\to\mathbf{Z}$.
    
    For integers $x,y$ satisfying $1\le y<x\le N$, let $z=x\bmod y$, and define recursively
    
    $$
    f(x,y)=
    \begin{cases}
    0, & z=0,\\
    g\!\left(\left\lfloor\dfrac{x}{y}\right\rfloor\right)
    h\!\left(\left\lfloor\dfrac{y}{z}\right\rfloor\right)
    +f(y,z), & z>0.
    \end{cases}
    $$
    
    Calculate
    
    $$
    S(N)=
    \sum_{\substack{1\le b<a\le N\\\gcd(a,b)=1}}f(a,b).
    $$
    
    ??? note "Solution"
        The definition of $f(x,y)$ in the problem corresponds to the process of the Euclidean algorithm. Representing the Euclidean algorithm using continued fractions, let $\dfrac{x}{y}=[a_0,a_1,\ldots,a_k]$ be the standard representation of a finite continued fraction. Then we have
        
        $$
        f(x,y)=\sum_{i=0}^{k-1}g(a_i)h(a_{i+1}).
        $$
        
        Using the concatenation property of continuants, by splitting the continuant at $a_i$, we have
        
        $$
        K(a_0,a_1,\ldots,a_k)=K(a_0,\ldots,a_i)K(a_{i+1},\ldots,a_k)+K(a_0,\ldots,a_{i-1})K(a_{i+2},\ldots,a_k).
        $$
        
        Let
        
        $$
        \begin{aligned}
        X&=K(a_0,\ldots,a_i),\quad Y=K(a_0,\ldots,a_{i-1}),\\
        Z&=K(a_{i+1},\ldots,a_k),\quad W=K(a_{i+2},\ldots,a_k).
        \end{aligned}
        $$
        
        From the property of representing finite continued fractions with continuants, we obtain
        
        $$
        \frac{X}{Y}=[a_i,a_{i-1},\ldots,a_0],\quad \frac{Z}{W}=[a_{i+1},a_{i+2},\ldots,a_k].
        $$
        
        The conditions to satisfy are $\gcd(X,Y)=\gcd(Z,W)=1$, $1\le Y\le X$, $1\le W\le Z$, $XZ+YW=x\le N$. It appears we have established a bijection between $(x,y,i)$ and $(X,Y,Z,W)$. However, note that because $a_0$ might be $1$, the continued fraction corresponding to $\dfrac{X}{Y}$ might be a non-standard representation; whereas the continued fraction corresponding to $\dfrac{Z}{W}$ must be a standard representation (and thus it is impossible to have $Z=W=1$).
        
        Now, let's calculate the contribution of the quadruple $(X,Y,Z,W)$ to the original summation after this transformation. Taking the floor of the fraction gives the first term of the continued fraction, which gives us the arguments for the functions. Next, we discuss cases for $(X,Y)$:
        
        1. $Y>1$: Both the standard and non-standard representations of $\dfrac{X}{Y}$ correspond to a set $(x,y,i)$, with a contribution of $2g\left(\left\lfloor\dfrac{X}{Y}\right\rfloor\right)h\left(\left\lfloor\dfrac{Z}{W}\right\rfloor\right)$;
        2. $Y=1,X\ge2$: $\dfrac{X}{Y}=X$, corresponding to $[X]$ and $[X-1,1]$. Note that the latter has a different contribution, so the total contribution is $(g(X)+g(X-1))h\left(\left\lfloor\dfrac{Z}{W}\right\rfloor\right)$;
        3. $X=Y=1$: The contribution is $g(1)h\left(\left\lfloor\dfrac{Z}{W}\right\rfloor\right)$.
        
        Thus, we have transformed the difficult $S(N)$ into the following summation over $X,Y,Z,W$ (with the supplementary definition $g(0)=2g(1)$):
        
        $$
        \begin{aligned}
        S(N)={}&2\sum_{\substack{XZ+YW\le N\\X>Y\ge 1,\, Z>W\ge 1\\ \gcd(X,Y)=\gcd(Z,W)=1}}g(\lfloor X/Y\rfloor)h(\lfloor Z/W\rfloor) \\
        &+\sum_{\substack{XZ+W\le N\\X\ge 1,\, Z>W\ge 1\\\gcd(Z,W)=1}}(g(X-1)-g(X))h(\lfloor Z/W\rfloor).
        \end{aligned}
        $$
        
        This summation is relatively easier to handle with standard tools, so we will not elaborate further.

As corollaries of the recurrence relations of convergents and the properties of continuants, the following reversal and reciprocal theorems hold:

???+ note "Reversal Theorem"
    Let $x=[a_0,a_1,a_2,\ldots]>0$ be a real number with $k$-th convergent $\dfrac{p_k}{q_k}$. The ratios of the numerators and denominators of adjacent convergents are
    
    $$
    \begin{aligned}
    \frac{p_k}{p_{k-1}}&=[a_k,a_{k-1},\ldots,a_1,a_0],\\
    \frac{q_k}{q_{k-1}}&=[a_k,a_{k-1},\ldots,a_1].
    \end{aligned}
    $$
    
    If $a_0=0$ and $k\ge 2$, the first continued fraction should be understood as truncated at the second-to-last term, i.e., $[a_k,a_{k-1},\ldots,a_2]$.
    
    ??? note "Proof"
        According to the continuant representation, we know
        
        $$
        \frac{q_k}{q_{k-1}}=\frac{K(a_1,\ldots,a_{k-1},a_k)}{K(a_1,\ldots,a_{k-1})}=\frac{K(a_k,a_{k-1},\ldots,a_1)}{K(a_{k-1},\ldots,a_1)}=[a_k,a_{k-1},\ldots,a_1].
        $$
        
        If $a_0\neq 0$, then
        
        $$
        \frac{p_k}{p_{k-1}}=\frac{K(a_0,\ldots,a_{k-1},a_k)}{K(a_0,\ldots,a_{k-1})}=\frac{K(a_k,a_{k-1},\ldots,a_0)}{K(a_{k-1},\ldots,a_0)}=[a_k,a_{k-1},\ldots,a_0].
        $$
        
        If $a_0=0$, by the recurrence relation of the continuant, $K(0,a_1,a_2,\ldots,a_k)=K(a_2,\ldots,a_k)$, thus
        
        $$
        \frac{p_k}{p_{k-1}}=\frac{K(a_2,\ldots,a_{k-1},a_k)}{K(a_2,\ldots,a_{k-1})}=\frac{K(a_k,a_{k-1},\ldots,a_2)}{K(a_{k-1},\ldots,a_2)}=[a_k,a_{k-1},\ldots,a_2].
        $$

???+ note "Reciprocal Theorem"
    The reciprocals of the convergents of a real number $x>0$ are the convergents of $x^{-1}$.
    
    ??? note "Proof"
        Without loss of generality, assume $x>1$ with continued fraction representation $[a_0,a_1,a_2,\ldots]$. Then the continued fraction representation of $x^{-1}$ is $[0,a_0,a_1,a_2,\ldots]$. Their convergents can be obtained from the recurrence relations. Furthermore, for $x$, we have initial conditions $x_{-2}=\dfrac{0}{1}$ and $x_{-1}=\dfrac{1}{0}$; for $y=x^{-1}$, we have initial conditions $y_{-1}=\dfrac{1}{0}$ and $y_{0}=\dfrac{0}{1}$. Therefore, $x_{-2}=(y_{-1})^{-1}$ and $x_{-1}=(y_0)^{-1}$. According to the recurrence relation, we can obtain $x_k=y_{k+1}^{-1}$. This shows that the reciprocals of the convergents of $x$ are the convergents of $y=x^{-1}$. The case $0<x\le 1$ can be discussed similarly.

### Error Estimation

Using the recurrence formula for convergents, we can estimate the error produced by approximating a real number with its convergents.

First, we can calculate the difference between adjacent convergents:

???+ note "Difference of Convergents"
    Let $x_k=\dfrac{p_k}{q_k}$ be the $k$-th convergent of a real number $x$. Then, we have
    
    $$
    p_{k+1}q_k - p_kq_{k+1} = (-1)^k.
    $$
    
    Therefore, the difference between adjacent convergents is
    
    $$
    x_{k+1} - x_k = \dfrac{(-1)^k}{q_{k+1}q_k}.
    $$
    
    ??? note "Proof"
        According to the recurrence relation, we have
        
        $$
        \begin{aligned}
        \det\begin{pmatrix}
        p_{k+1} & p_k \\
        q_{k+1} & q_k 
        \end{pmatrix}
        &=
        \det\begin{pmatrix}
        a_{k+1}p_{k}+p_{k-1} & p_k \\
        a_{k+1}q_{k}+q_{k-1} & q_k 
        \end{pmatrix}
        =
        \det\begin{pmatrix}
        p_{k-1} & p_k\\
        q_{k-1} & q_k
        \end{pmatrix}
        \\
        &=
        -
        \det\begin{pmatrix}
        p_k & p_{k-1}\\
        q_k & q_{k-1}
        \end{pmatrix}
        =
        (-1)^{k+2}
        \det\begin{pmatrix}
        1 & 0\\
        0 & 1
        \end{pmatrix}
        =(-1)^k.
        \end{aligned}
        $$
        
        This is $p_{k+1}q_k - p_kq_{k+1} = (-1)^k$. Dividing both sides by $q_{k+1}q_k$ yields the conclusion regarding $x_{k+1}-x_k$.

Thus, odd-indexed convergents are always greater than adjacent terms, and even-indexed convergents are always less than adjacent terms: convergents oscillate.

If we only consider even-indexed (or odd-indexed) convergents, the sequence is also monotonically increasing (or decreasing). This is because

$$
x_{k+2}-x_k = \dfrac{(-1)^{k+1}}{q_{k+2}q_{k+1}}+\dfrac{(-1)^{k}}{q_{k+1}q_{k}} = \dfrac{(-1)^k(q_{k+2}-q_k)}{q_{k+2}q_{k+1}q_k} = \dfrac{(-1)^ka_{k+2}}{q_{k+2}q_k}
$$

which is positive (or negative) when $k$ is even (or odd). At the same time, because the recurrence relation $q_{k}=a_kq_{k-1}+q_{k-2}$ holds, the growth rate of the denominator $q_k$ is no slower than that of the Fibonacci sequence. Therefore, the difference between adjacent terms must approach zero. This shows that even-indexed and odd-indexed convergents approach the same limit from below and above, respectively. This proves that an infinite simple continued fraction must converge. The dynamics of convergents approaching the corresponding real number can be seen in the figure below:

![](./images/golden-ratio-convergents.svg)

???+ abstract "Upper (Lower) Convergent"
    For a real number $x$ and its convergents $x_k$, if $x_k>x$ ($x_k<x$), then $x_k$ is called an **upper (lower) convergent** of $x$.

As explained earlier, upper convergents are odd-indexed convergents, and lower convergents are even-indexed convergents.

Using the difference formula, a real number $x$ can be written as an alternating series:

$$
x = a_0+\sum_{k=0}^{\infty}\dfrac{(-1)^k}{q_{k+1}q_k}.
$$

The convergents and remainders in the definition of a continued fraction are the partial sums and remainders of this series.

Using the difference formula, we can also directly estimate the error produced by approximating a real number with its convergents:

???+ note "Error"
    Let $x_k=\dfrac{p_k}{q_k}\neq x$ be the $k$-th convergent of a real number $x$. Then, we have
    
    $$
    x_k - x = \dfrac{(-1)^k}{q_k\left(r_{k+1}q_k+q_{k-1}\right)},
    $$
    
    where $r_{k+1}$ is the $(k+1)$-th remainder of the real number $x$. Furthermore, we have
    
    $$
    \dfrac{1}{2q_{k+1}^2} \le \dfrac{1}{q_k(q_k+q_{k+1})} \le \left|x-\frac{p_k}{q_k}\right| \le \dfrac{1}{q_kq_{k+1}} \le \dfrac{1}{q_k^2}.
    $$
    
    ??? note "Proof"
        Because $x=[a_0,a_1,\ldots,a_k,r_{k+1}]$, and the difference formula for convergents also holds for formal continued fractions, we have
        
        $$
        x-x_k = \dfrac{(-1)^k}{q_k\left(r_{k+1}q_k+q_{k-1}\right)},
        $$
        
        where $r_{k+1}q_k+q_{k-1}$ is the denominator of the $(k+1)$-th convergent of this formal continued fraction obtained by the recurrence formula.
        
        To complete the subsequent inequality estimation, we only need to note that when $x_k\neq x$, it always holds that
        
        $$
        1\le a_{k+1}\le r_{k+1} \le a_{k+1}+1,
        $$
        
        So we have
        
        $$
        q_{k+1}=a_{k+1}q_k+q_{k-1}\le r_{k+1}q_k+q_{k-1} \le q_k+(a_{k+1}q_k+q_{k-1}) = q_k+q_{k+1}.
        $$
        
        Therefore, we have the inequality
        
        $$
        \dfrac{1}{q_k(q_k+q_{k+1})} \le \left|x-\frac{p_k}{q_k}\right| = \dfrac{1}{q_k\left(r_{k+1}q_k+q_{k-1}\right)} \le \dfrac{1}{q_kq_{k+1}}.
        $$
        
        To obtain the outer bound, just note that $q_k\le q_{k+1}$.

A simple corollary of the difference formula in this section is that all convergents $\dfrac{p_k}{q_k}$ are irreducible.

???+ note "Corollary"
    For any real number $x$, if the numerator and denominator of the convergent $x_k=\dfrac{p_k}{q_k}$ are given by the recurrence formula, then $\dfrac{p_k}{q_k}$ is an irreducible fraction, i.e., $\gcd(p_k,q_k)=1$.
    
    ??? note "Proof"
        Apply [Bézout's Identity](./bezouts.md) to the difference formula.

In fact, linear Diophantine equations can be solved using continued fractions.

???+ example "Solving Linear Diophantine Equations"
    Given $A, B, C \in \mathbf Z$. Find $x, y \in \mathbf Z$ such that $Ax + By = C$ holds.
    
    ??? note "Solution"
        Although this problem is usually solved using the [Extended Euclidean Algorithm](./bezouts.md#case-of-two-variables), it can also be solved via continued fractions.
        
        Let $\dfrac{A}{B}=[a_0, a_1, \ldots, a_k]$. We proved above that $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$. Replacing $p_k$ and $q_k$ with $A$ and $B$, we get
        
        $$
        Aq_{k-1} - Bp_{k-1} = (-1)^{k-1} g,
        $$
        
        where $g = \gcd(A, B)$. If $g$ divides $C$, then one solution is $x = (-1)^{k-1}\dfrac{C}{g} q_{k-1}$ and $y = (-1)^{k}\dfrac{C}{g} p_{k-1}$; otherwise, there is no solution.
        
        === "C++"
            ```cpp
            // Return (x,y) such that Ax+By=C.
            // Assume that such (x,y) exists.
            auto dio(int A, int B, int C) {
              std::vector<int> p, q;
              std::tie(p, q) = convergents(fraction(A, B));
              C /= A / p.back();
              int t = p.size() % 2 ? -1 : 1;
              return std::make_pair(t * C * q.end()[-2], -t * C * p.end()[-2]);
            }
            ```
        
        === "Python"
            ```py
            # Return (x, y) such that Ax+By=C.
            # Assume that such (x, y) exists.
            def dio(A, B, C):
                p, q = convergents(fraction(A, B))
                C //= A // p[-1]  # divide by gcd(A, B)
                t = (-1) if len(p) % 2 else 1
                return t * C * q[-2], -t * C * p[-2]
        
            ```

## Diophantine Approximation

An important application of continued fraction theory is the theory of Diophantine approximation. Diophantine approximation refers to the approximation of real numbers by rational numbers. Naturally, due to the density of rational numbers, one can obtain approximations with arbitrarily small errors if no restrictions are imposed. Therefore, it is necessary to place constraints on the rational numbers that can be used, such as requiring the denominator to be less than a certain value. This section discusses the relationship between best approximations under such constraints and continued fractions.

### Approximating Real Numbers with Convergents

First, using the error estimate for convergents, we immediately obtain the following result:

???+ note "Theorem (Dirichlet)"
    For any irrational number $x$, there exist infinitely many irreducible fractions $\dfrac{p}{q}$ such that
    
    $$
    \left|x-\dfrac{p}{q}\right| < \dfrac{1}{q^2} 
    $$
    
    holds.
    
    ??? note "Proof"
        According to the error estimate for convergents, for the $k$-th convergent $x_k=\dfrac{p_k}{q_k}$ of an irrational number $x$, we have
        
        $$
        \left|x-\dfrac{p_k}{q_k}\right|\le\frac{1}{q_k^2}.
        $$
        
        By examining the proof of the error formula, it is clear that for any irrational number $x$, the equality condition never holds. Therefore, the numerators and denominators of all its convergents satisfy the requirement.

This theorem can also be viewed as a corollary of [Dirichlet's approximation theorem](https://en.wikipedia.org/wiki/Dirichlet%27s_approximation_theorem). This is almost the best possible result. The exponent $2$ in the denominator on the right side of the inequality cannot be improved, but the constant can be improved. Hurwitz's theorem states that the right side of the inequality can be reduced to $\dfrac{1}{\sqrt{5}q^2}$, and this is the best possible bound.

???+ note "Hurwitz's Theorem"
    For any irrational number $x$, there exist infinitely many irreducible fractions $\dfrac{p}{q}$ such that
    
    $$
    \left|x-\dfrac{p}{q}\right| < \dfrac{1}{\sqrt{5}q^2} 
    $$
    
    holds, and the $\sqrt{5}$ on the right side of the inequality cannot be replaced by a larger real number.
    
    ??? note "Proof (Borel)"
        Borel actually proved that among any three consecutive convergents of an irrational number $x$, at least one must satisfy the above condition. Since there are infinitely many convergents, and they are all irreducible fractions, the first part of Hurwitz's theorem must hold.
        
        Proof by contradiction. Suppose there exists an irrational number $x$ and its convergents $x_{k-1}, x_k, x_{k+1}$ such that
        
        $$
        \left|x-\dfrac{p_{k-1}}{q_{k-1}}\right|\ge\dfrac{1}{\sqrt{5}q_{k-1}^2},\ 
        \left|x-\dfrac{p_{k}}{q_{k}}\right|\ge\dfrac{1}{\sqrt{5}q_{k}^2},\ 
        \left|x-\dfrac{p_{k+1}}{q_{k+1}}\right|\ge\dfrac{1}{\sqrt{5}q_{k+1}^2}
        $$
        
        holds. Since adjacent convergents must lie on opposite sides of $x$, from the difference formula we know
        
        $$
        \dfrac{1}{q_{k-1}q_{k}}=\left|\dfrac{p_{k-1}}{q_{k-1}}-\dfrac{p_{k}}{q_{k}}\right|=\left|x-\dfrac{p_{k-1}}{q_{k-1}}\right|+\left|x-\dfrac{p_{k}}{q_{k}}\right|\ge\dfrac{1}{\sqrt{5}q_{k-1}^2}+\dfrac{1}{\sqrt{5}q_{k}^2}.
        $$
        
        This can be written as an inequality regarding the quotient $\dfrac{q_{k}}{q_{k-1}}$:
        
        $$
        \dfrac{q_k}{q_{k-1}}+\dfrac{q_{k-1}}{q_k}\le\sqrt 5.
        $$
        
        Since the left side is a rational number and the right side is an irrational number, the equality cannot be achieved. Also, because $q_k \ge q_{k-1}$, we can solve for
        
        $$
        1\le \dfrac{q_{k}}{q_{k-1}} < \dfrac{\sqrt{5}+1}{2}.
        $$
        
        Similarly, it can be proven that
        
        $$
        1\le \dfrac{q_{k+1}}{q_{k}} < \dfrac{\sqrt{5}+1}{2}.
        $$
        
        However, according to the recurrence formula and combining both equations, we have
        
        $$
        a_{k+1} = \frac{q_{k+1}}{q_k}-\frac{q_{k-1}}{q_k} < \dfrac{\sqrt{5}+1}{2}-\dfrac{\sqrt{5}-1}{2} = 1
        $$
        
        This contradicts the definition of a simple continued fraction. Therefore, Borel's conclusion holds.
        
        To show that this bound is the best possible, we only need to find an $x$ such that for any $C > \sqrt{5}$, there exist only finitely many irreducible fractions $\dfrac{p}{q}$ such that the inequality
        
        $$
        \left|x-\dfrac{p}{q}\right| < \dfrac{1}{Cq^2} 
        $$
        
        holds. Below we prove that $\phi = \dfrac{\sqrt{5}+1}{2}$ is such an $x$.[^sqrt5]
        
        Let $\phi' = \dfrac{-\sqrt{5}+1}{2}$ be the conjugate root of $\phi$. Both are roots of the equation $x^2 - x - 1 = 0$. Thus, for any real number $x$, we have
        
        $$
        x^2-x-1 = (x-\phi)(x-\phi').
        $$
        
        Substituting the irreducible fraction $\dfrac{p}{q}$, we get
        
        $$
        \dfrac{1}{q^2}\le\frac{|p^2-pq-q^2|}{q^2}=\left|\dfrac{p}{q}-\phi\right|\left|\dfrac{p}{q}-\phi'\right|\le\left|\dfrac{p}{q}-\phi\right|\left(\left|\dfrac{p}{q}-\phi\right|+|\phi-\phi'|\right)<\dfrac{1}{Cq^2}\left(\dfrac{1}{Cq^2}+\sqrt{5}\right).
        $$
        
        For $C > \sqrt{5}$, we can directly solve for $q < \dfrac{1}{\sqrt{C(C-\sqrt{5})}}$, so it is impossible for infinitely many solutions to satisfy the above inequality.

The proofs of these theorems show that convergents provide quite good Diophantine approximations. However, these are not necessarily the best approximations. To discuss best approximations, we need to define the measure of the degree of approximation. There are often two choices.

???+ warning "Cases where best approximation conclusions may not hold"
    The next two sections will describe some results regarding best approximations. These results may not hold for certain trivial cases. For example, both definitions of best approximation require strict inequalities, but for a half-integer $x = n + \dfrac{1}{2}$ where $n \in \mathbf{Z}$, its continued fraction can be represented as $[n, 1, 1]$. In this case, the denominators of its first two convergents $x_0 = n$ and $x_1 = n+1$ are both $1$, and their distances to $x$ are the same. This implies that neither is a best approximation. For the statements in this section, the reader should assume such cases have been excluded. If the reader is not concerned with the last few convergents, or only cares about the approximation of irrational numbers, then these additional complex cases can be ignored.

### Best Approximation of the First Kind: Intermediate Fractions

The first kind of best approximation uses

$$
\left|x-\dfrac{p}{q}\right|
$$

to measure the degree of approximation.

???+ abstract "Best Approximation of the First Kind"
    For a real number $x$ and a rational number $\dfrac{p}{q}$, if for any $\dfrac{p'}{q'} \neq \dfrac{p}{q}$ with $0 < q' \le q$, we have
    
    $$
    \left|x-\dfrac{p}{q}\right|<\left|x-\dfrac{p'}{q'}\right|,
    $$
    
    then the rational number $\dfrac{p}{q}$ is called a **best approximation of the first kind** for the real number $x$.

Best approximations of the first kind are not necessarily convergents; they form a broader class of fractions.

???+ abstract "Intermediate Fractions"
    Let a real number $x$ have convergents $x_{k+1} = [a_0, a_1, \ldots, a_k, a_{k+1}]$, and let an integer $t$ satisfy $0 \le t \le a_{k+1}$[^semi-range]. Then the fraction $x_{k,t} = [a_0, a_1, \ldots, a_{k}, t]$ is called an **intermediate fraction**, **semiconvergent**, or **secondary convergent** of $x$.[^semiconvergent]
    
    Similar to the case of convergents, intermediate fractions greater (less) than $x$ are called **upper (lower) semiconvergents**.

According to the recurrence formula, an intermediate fraction can be written as

$$
x_{k,t} = \frac{tp_{k}+p_{k-1}}{tq_{k}+q_{k-1}}.
$$

It is necessarily an irreducible fraction and lies between the convergents $x_{k-1}$ and $x_{k+1}$. As $t$ increases, it gradually approaches $x_{k+1}$ (taking the case where $k$ is even as an example):

$$
x_{k-1} = x_{k,0} < x_{k,1} < x_{k,2} < \cdots < x_{k,a_{k+1}} = x_{k+1}.
$$

Because the numerators and denominators of convergents are increasing, the numerator and denominator of the intermediate fraction $x_{k,t}$ ($t \neq 0$) fall between those of $x_k$ and $x_{k+1}$. If these fractions are arranged by the size of their denominators, the intermediate fractions are those that lie between adjacent convergents.

All best approximations of the first kind are intermediate fractions, but not all intermediate fractions are best approximations of the first kind.

???+ note "Theorem"
    All best approximations of the first kind are intermediate fractions.
    
    ??? note "Proof"
        Since $a_0 \le x \le a_0+1$, any best approximation of the first kind must lie between $x_{1,0} = a_0$ and $x_{0,1} = a_0+1$. All intermediate fractions can be arranged in increasing order as
        
        $$
        x_{1,0}<x_{1,1}< \cdots < x_{1,a_2}=x_{3,0}<\cdots<x<\cdots<x_{2,0}=x_{0,a_1}<\cdots<x_{0,1}.
        $$
        
        Intermediate fractions of the same order appear consecutively, and there are no gaps between intermediate fractions of different orders. This means that any rational number $\dfrac{p}{q}$ lying between $x_{1,0} = a_0$ and $x_{0,1} = a_0+1$ must fall between two intermediate fractions of the same order, $x_{k,t}$ and $x_{k,t+1}$. Suppose it is not an intermediate fraction and is less than $x$; then we have
        
        $$
        x_{k,t}<\dfrac{p}{q}<x_{k,t+1}<x.
        $$
        
        At this point, on one hand, we have
        
        $$
        \left|x_{k,t}-\dfrac{p}{q}\right| < \left|x_{k,t}-x_{k,t+1}\right| = \dfrac{1}{((t+1)q_k+q_{k-1})(tq_k+q_{k-1})}.
        $$
        
        On the other hand, we have
        
        $$
        \left|x_{k,t}-\dfrac{p}{q}\right| = \dfrac{|q(tp_k+p_{k-1})-p(tq_k+q_{k-1})|}{q(tq_k+q_{k-1})}\ge\dfrac{1}{q(tq_k+q_{k-1})}.
        $$
        
        Therefore, we must have
        
        $$
        q>(t+1)q_k+q_{k-1}.
        $$
        
        That is to say, the denominator of the rational number $\dfrac{p}{q}$ must be greater than the denominator of $x_{k,t+1}$, but it is not a better approximation:
        
        $$
        \left|x-\dfrac{p}{q}\right|>\left|x-x_{k,t+1}\right|
        $$
        
        Therefore, it cannot be a best approximation of the first kind. This shows that if it is not an intermediate fraction, it is not a best approximation of the first kind; that is, all best approximations of the first kind are intermediate fractions.

Conversely, it cannot be asserted that all intermediate fractions are best approximations of the first kind. However, it is possible to provide the conditions under which an intermediate fraction becomes a best approximation of the first kind.

???+ note "Theorem"
    All convergents are best approximations of the first kind. Furthermore, let $0 < t < a_{k+1}$; then the intermediate fraction $x_{k,t}$ is a best approximation of the first kind if and only if $t > \dfrac{a_{k+1}}{2}$ or $t = \dfrac{a_{k+1}}{2}$ and $r_{k+2} > \dfrac{q_k}{q_{k-1}}$.
    
    ??? note "Proof"
        It will be proven below that all convergents are best approximations of the second kind, and therefore must be best approximations of the first kind. The key lies in those intermediate fractions that are not convergents.
        
        As mentioned earlier, the denominator of the intermediate fraction $x_{k,t}$ lies between those of $x_k$ and $x_{k+1}$ and increases as $t$ increases, but $x_{k,t}$ gradually approaches $x_{k+1}$, thus becoming closer to $x$. Taking $x_{k,t} < x$ as an example, its relative position to adjacent intermediate fractions satisfies:
        
        $$
        x_{k-1} < x_{k,t} < x_{k+1} < x < x_{k}.
        $$
        
        Since the denominator of $x_k$ is smaller than that of $x_{k,t}$, a necessary condition for $x_{k,t}$ to be a best approximation of the first kind is that it is closer to $x$ than $x_k$ is. This is also a sufficient condition, because as a convergent, there is no fraction with a smaller denominator than $x_k$ that is closer to $x$, and those intermediate fractions with denominators larger than $x_k$ must be of the same order as $x_{k,t}$ but have smaller denominators, meaning they must be further from $x$. Calculating the errors of convergents and intermediate fractions, we find
        
        $$
        \begin{aligned}
        \left|x_k-x\right| &= \dfrac{1}{q_k(r_{k+1}q_k+q_{k-1})},\\
        \left|x_{k,t}-x\right| &= \left|\dfrac{tp_{k}+p_{k-1}}{tq_{k}+q_{k-1}}-\dfrac{r_{k+1}p_{k}+p_{k-1}}{r_{k+1}q_{k}+q_{k-1}}\right| \\
        &=\dfrac{r_{k+1}-t}{(tq_{k}+q_{k-1})(r_{k+1}q_{k}+q_{k-1})}.
        \end{aligned}
        $$
        
        where $r_{k+1} \ge a_{k+1} > t$ is used. Therefore, $x_{k,t}$ is closer to $x$ than $x_k$ is, making it a best approximation of the first kind if and only if
        
        $$
        \dfrac{r_{k+1}-t}{tq_{k}+q_{k-1}}<\dfrac{1}{q_k} \iff r_{k+1}<2t+\dfrac{q_{k-1}}{q_k}.
        $$
        
        At this point, there are three possible cases:
        
        1. If $t < \dfrac{a_{k+1}}{2}$, then $2t < a_{k+1}$. Since both sides are integers, $2t \le a_{k+1}-1$, so $2t + \dfrac{q_{k-1}}{q_k} \le 2t+1 \le a_{k+1} \le r_{k+1}$. In this case, $x_{k,t}$ is not a best approximation of the first kind.
        2. If $t > \dfrac{a_{k+1}}{2}$, then $2t > a_{k+1}$. Since both sides are integers, $2t \ge a_{k+1}+1 > r_{k+1}$. In this case, $x_{k,t}$ is a best approximation of the first kind.
        3. If $a_{k+1}$ is even, there is a third case, namely $t = \dfrac{a_{k+1}}{2}$. The above condition is equivalent to $\dfrac{1}{r_{k+2}} = r_{k+1} - a_{k+1} < \dfrac{q_{k-1}}{q_k}$, which means $r_{k+2} > \dfrac{q_k}{q_{k-1}}$.

Therefore, if all best approximations of the first kind for a real number $x$ are arranged in increasing order of their denominators, they are divided into several segments based on their size relative to $x$. Each segment always consists of a number of (possibly zero) consecutive intermediate fractions of the same order and always ends with a convergent. Within a segment, they remain on one side of the real number $x$, while segments alternate on opposite sides of $x$.

??? example "Example: Best approximations of the first kind for $\pi$"
    The circle constant $\pi = [3, 7, 15, 1, 292, \ldots]$, so its first 15 best approximations of the first kind with the smallest denominators are:
    
    $$
    \begin{aligned}
    &x_0 = \dfrac{3}{1},\
    x_{0,4} = \dfrac{13}{4},\
    x_{0,5} = \dfrac{16}{5},\
    x_{0,6} = \dfrac{19}{6},\
    x_1 = \dfrac{22}{7},\\
    &x_{1,8} = \dfrac{179}{57},\
    x_{1,9} = \dfrac{201}{64},\
    x_{1,10} = \dfrac{223}{71},\
    x_{1,11} = \dfrac{245}{78},\
    x_{1,12} = \dfrac{267}{85},\\
    &x_{1,13} = \dfrac{289}{92},\ 
    x_{1,14} = \dfrac{311}{99},\
    x_2 = \dfrac{333}{106},\
    x_3 = \dfrac{355}{113},\
    x_{3,146} = \dfrac{52163}{16604}.
    \end{aligned}
    $$

### Best Approximation of the Second Kind

Best approximation of the second kind uses $|qx-p|$ to measure the degree of approximation.

???+ abstract "Best Approximation of the Second Kind"
    For a real number $x$ and a rational number $\dfrac{p}{q}$, if for any $\dfrac{p'}{q'} \neq \dfrac{p}{q}$ with $0 < q' \le q$, we have
    
    $$
    \left|qx-p\right|<\left|q'x-p'\right|,
    $$
    
    then the rational number $\dfrac{p}{q}$ is called a **best approximation of the second kind** of the real number $x$.

The condition for the best approximation of the second kind is equivalent to

$$
\left|x-\dfrac{p}{q}\right|<\dfrac{q'}{q}\left|x-\dfrac{p'}{q'}\right|.
$$

Since $q' \le q$, the condition for the best approximation of the second kind is more stringent than that of the first kind.

Best approximations of the second kind are exactly the convergents.

???+ note "Theorem"
    All best approximations of the second kind are convergents, and all convergents are also best approximations of the second kind.
    
    ??? note "Proof"
        To prove the first part: since a best approximation of the second kind is also a best approximation of the first kind, we only need to show that intermediate fractions that are not convergents cannot be best approximations of the second kind. To this end, let $x_{k,t} = \dfrac{p}{q}$ be an intermediate fraction that is not a convergent. Suppose $x_{k,t} < x$, then
        
        $$
        x_{k-1} < x_{k,t} < x_{k+1} < x < x_{k}.
        $$
        
        Because the error between $x_{k,t}$ and $x$ is
        
        $$
        |x_{k,t}-x|\ge |x_{k,t}-x_{k+1}|=\left|\dfrac{p}{q}-\dfrac{p_{k+1}}{q_{k+1}}\right|=\dfrac{|pq_{k+1}-p_{k+1}q|}{qq_{k+1}}\ge\dfrac{1}{qq_{k+1}},
        $$
        
        and using the error estimate for convergents, we always have
        
        $$
        |qx_{k,t}-p| \ge \dfrac{1}{q_{k+1}} \ge |q_kx_k-p_k|,
        $$
        
        That is, the approximation degree of $x_{k,t}$ is not better than that of $x_k$, which has a smaller denominator, so it cannot be a best approximation of the second kind.
        
        Conversely, to prove the second part, i.e., that every convergent $x_k = \dfrac{p_k}{q_k}$ is a best approximation of the second kind: we need to show that for all fractions $\dfrac{p}{q}$ with $q \le q_k$, we have $|q_kx - p_k| < |qx - p|$. Ignoring the case of semi-integers, we can assume $k > 0$. First, according to the error estimate of convergents approximating a real number, we have
        
        $$
        |q_{k-1} x-p_{k-1}| \ge \frac{1}{q_{k-1}+q_{k}} \ge \dfrac{1}{q_{k+1}}\ge |q_kx-p_k|.
        $$
        
        The inequality holds with equality if and only if $a_{k+1} = 1$ and it is the last term of the continued fraction. Ignoring such cases, $x_{k-1} = \dfrac{p_{k-1}}{q_{k-1}}$ is strictly inferior to $x_k = \dfrac{p_k}{q_k}$.
        
        For any fraction $\dfrac{p}{q} \neq x_k$ with $0 < q \le q_k$, because of the determinant formula $p_{k}q_{k-1} - p_{k-1}q_{k} = (-1)^{k-1}$, by Cramer's rule, the system of linear equations
        
        $$
        \begin{cases}
        \lambda p_k+\mu p_{k-1} = p,\\
        \lambda q_k+\mu q_{k-1} = q
        \end{cases}
        $$
        
        must have a unique integer solution $(\lambda, \mu)$. If $\lambda\mu > 0$, then $q > |\lambda|q_k \ge q_k$, a contradiction. Otherwise, $\lambda\mu \le 0$, meaning $\lambda$ and $\mu$ have opposite signs. Since $q_{k-1}x - p_{k-1}$ and $q_kx - p_k$ also have opposite signs, $\lambda(q_{k-1}x - p_{k-1})$ and $\mu(q_kx - p_k)$ have the same sign, hence
        
        $$
        |qx-p|=|\lambda||q_kx-p_k|+|\mu||q_{k-1}x-p_{k-1}|>|q_{k}x-p_{k}|.
        $$
        
        The final inequality is strict because $x_{k-1}$ is strictly inferior to $x_k$, and $\dfrac{p}{q} \neq x_k$. This shows that $x_k$ is a best approximation of the second kind.

This property shows that convergents are indeed excellent Diophantine approximations.

### Determining Convergents

The best approximation of the second kind provides a necessary and sufficient condition for determining whether a fraction is a convergent. This implies that one can determine if a fraction is a convergent by checking its relative degree of approximation. Legendre's criterion provides a method to determine convergents based on the absolute degree of approximation. The original statement of Legendre's criterion provides a necessary and sufficient condition, but its form is not practical. This section provides a simplified version of Legendre's criterion and explains that it does not miss many convergents.

???+ note "Theorem (Legendre)"
    For a real number $x$ and a fraction $\dfrac{p}{q}$, if
    
    $$
    \left|x-\dfrac{p}{q}\right|<\dfrac{1}{2q^2}
    $$
    
    then $\dfrac{p}{q}$ must be a convergent of $x$.
    
    ??? note "Proof"
        Let $\epsilon \in \{-1, 1\}$ and $\theta \in (0, 1/2)$ be constants such that
        
        $$
        x-\dfrac{p}{q} = \dfrac{\epsilon\theta}{q^2}
        $$
        
        holds. Expand the rational number $\dfrac{p}{q}$ into a continued fraction $[a_0, a_1, \ldots, a_n]$. Here, a rational number has two continued fraction representations, where the $n$ values differ by exactly one, so we can choose the representation such that $(-1)^n = \epsilon$, and denote the convergent of this representation as $\dfrac{p_k}{q_k}$. Let the real number $\omega$ satisfy
        
        $$
        x = \dfrac{\omega p_n+p_{n-1}}{\omega q_n+q_{n-1}}.
        $$
        
        Then, it must be that
        
        $$
        \dfrac{\epsilon\theta}{q^2} = x-\dfrac{p}{q} = x-\dfrac{p_n}{q_n} = \dfrac{p_{n-1}q_n-p_nq_{n-1}}{(\omega q_n+q_{n-1})q_n} = \dfrac{(-1)^n}{(\omega q_n+q_{n-1})q_n}.
        $$
        
        Therefore,
        
        $$
        \theta = \dfrac{q_n}{\omega q_n+q_{n-1}}.
        $$
        
        This implies
        
        $$
        \omega=\dfrac{1}{\theta}-\dfrac{q_{n-1}}{q_n}>1.
        $$
        
        Expanding $\omega$ into a continued fraction $[b_0, b_1, \ldots]$, we get
        
        $$
        x = \dfrac{\omega p_n+p_{n-1}}{\omega q_n+q_{n-1}} = [a_0,a_1,\ldots,a_n,\omega] = [a_0,a_1,\ldots,a_n,b_0,b_1,\ldots].
        $$
        
        This is a valid simple continued fraction, so $\dfrac{p}{q}$ is a convergent of $x$.
        
        This proof actually shows that the necessary and sufficient condition for $\dfrac{p}{q}$ to be a convergent is $\omega > 1$ in the proof above, which is the original form of Legendre's criterion.

This criterion shows that as long as the degree of approximation is good enough, it must be a convergent. The next theorem shows that there are enough such good convergents: at least half of the convergents satisfy this condition.

???+ note "Theorem (Vahlen)"
    At least one of any two adjacent convergents of a real number $x$ satisfies
    
    $$
    \left|x-\dfrac{p}{q}\right|<\dfrac{1}{2q^2}.
    $$
    
    ??? note "Proof"
        Assume the contrary. Suppose there exists a real number $x$ with two adjacent convergents $x_k$ and $x_{k+1}$ satisfying
        
        $$
        \left|x-\dfrac{p_k}{q_k}\right|\ge \dfrac{1}{2q_{k}^2},\ \left|x-\dfrac{p_{k+1}}{q_{k+1}}\right|\ge \dfrac{1}{2q_{k+1}^2}.
        $$
        
        Since $x$ lies between $x_k$ and $x_{k+1}$,
        
        $$
        \dfrac{1}{2q_{k}^2} + \dfrac{1}{2q_{k+1}^2} \le \left|x-\dfrac{p_k}{q_k}\right| + \left|x-\dfrac{p_{k+1}}{q_{k+1}}\right| = \left|\dfrac{p_k}{q_k}-\dfrac{p_{k+1}}{q_{k+1}}\right| = \dfrac{1}{q_kq_{k+1}}.
        $$
        
        This implies $q_k = q_{k+1}$. Thus, it must be that $k=0$ and $a_1=1$. In this case, the first two convergents are $x_0 = a_0$ and $x_1 = a_0 + 1$. Therefore, the only counterexample to the proposition is a semi-integer, and as stated earlier, this case is not considered here.

## Geometric Interpretation

Continued fraction theory has a beautiful geometric interpretation.

![](./images/continued-convergents-geometry.svg)

As shown in the figure, for a real number $\xi > 0$, the line $y = \xi x$ divides the lattice points in the first quadrant (including points on the $x$ and $y$ axes but excluding the origin) into two parts. For the case of a rational number $\xi$, points on the line $y = \xi x$ are considered to be in both the upper and lower parts. Consider the convex hulls of these two sets of points. The odd-indexed convergents are the vertices of the upper convex hull, and the even-indexed convergents are the vertices of the lower convex hull. The lattice points on the line segments between two adjacent vertices of the convex hull are the intermediate fractions. The figure shows the convergents and intermediate fractions (gray dots) for $\xi = \dfrac{9}{7}$.

Most of the previous conclusions about continued fractions have corresponding geometric interpretations:

??? note "Geometric Interpretation"
    - Each fraction $\nu = \dfrac{p}{q}$ corresponds to a lattice point $\vec\nu = (q, p)$ in the first quadrant, and the magnitude of the fraction corresponds to the slope of the line connecting it to the origin.
    - The direction vector of the line $y = \xi x$ is $\vec\xi = (1, \xi)$. Using the concept of the [cross product](../linear-algebra/product.md#the-case-of-two-dimensional-vectors) $(x_1, y_1) \times (x_2, y_2) = x_1y_2 - x_2y_1$, we can determine whether a point is above or below the line by the sign of $\vec\xi \times \vec\nu = p - q\xi$. Thus, points above the line correspond to fractions greater than or equal to $\xi$, and points below the line correspond to fractions less than or equal to $\xi$. The absolute value of the cross product $|\vec\xi \times \vec\nu|$ is proportional to the distance from point $\vec\nu$ to the line $y = \xi x$
    
    $$
    \dfrac{|p-q\xi|}{\sqrt{1+\xi^2}},
    $$
    
    which corresponds to the degree of approximation of the real number $\xi$ by the fraction $\nu$.
    - Let $\vec\xi_k = (q_k, p_k)$ be the point corresponding to the convergent $\xi_k = \dfrac{p_k}{q_k}$, then the recurrence formula can be written as
    
    $$
    \vec\xi_k = a_k\vec\xi_{k-1} + \vec\xi_{k-2}.
    $$
    
    The starting points of the recursion are $\vec\xi_{-2} = (1, 0)$ and $\vec\xi_{-1} = (0, 1)$.
    - For an integer $t$, if $0 \le t \le a_k$, then the point
    
    $$
    \vec\xi_{k-1,t} = t\vec\xi_{k-1} + \vec\xi_{k-2}
    $$
    
    lies on the segment connecting $\vec\xi_{k-2}$ and $\vec\xi_k$. They correspond to the intermediate fractions $\xi_{k-1,t}$.
    - Geometric methods can be used to construct all convergents and intermediate fractions. Starting from $\vec\xi_{-2} = (1, 0)$ and $\vec\xi_{-1} = (0, 1)$, the two points lie on opposite sides of the line $y = \xi x$, which means $\vec\xi \times \vec\xi_{-2}$ and $\vec\xi \times \vec\xi_{-1}$ have opposite signs. Add $\vec\xi_{-1}$ to $\vec\xi_{-2}$ using vector addition until it can no longer be added without crossing the line $y = \xi x$; denote the result as $\vec\xi_0$, which is still on the opposite side of $\vec\xi_{-1}$. Then add $\vec\xi_0$ to $\vec\xi_{-1}$ until it can no longer be added without crossing the line $y = \xi x$; denote the result as $\vec\xi_1$, which is still on the opposite side of $\vec\xi_0$. This process can continue indefinitely, unless some $\vec\xi_n$ falls exactly on the line $y = \xi x$ in a finite number of steps. The latter means the vector $\vec\xi$ is collinear with $\vec\xi_n$, i.e., $\xi = \dfrac{p_n}{q_n}$ is a rational point. This process yields the figure shown above. Boris Delaunay vividly called this process the nose-stretching algorithm [^nose-stretching].
    - To quickly calculate the number of times $\vec\xi_{k-1}$ needs to be added to $\vec\xi_{k-2}$ at each step, one can use the cross product. Since $\vec\xi \times \vec\xi_{k-1}$ and $\vec\xi \times \vec\xi_{k-2}$ have opposite signs, if we denote $\vec\xi_{k-1,t} = t\vec\xi_{k-1} + \vec\xi_{k-2}$ as the result of adding $\vec\xi_{k-1}$ to $\vec\xi_{k-2}$ $t$ times, then $\vec\xi \times \vec\xi_{k-1,t} = t(\vec\xi \times \vec\xi_{k-1}) + (\vec\xi \times \vec\xi_{k-2})$ does not change sign, meaning it does not cross the line. Before the sign changes, the absolute value of $\vec\xi \times \vec\xi_{k-1,t}$ gradually decreases. Let
    
    $$
    r_{k} = \left|\dfrac{\vec\xi\times\vec\xi_{k-2}}{\vec\xi\times\vec\xi_{k-1}}\right| = -\dfrac{\vec\xi\times\vec\xi_{k-2}}{\vec\xi\times\vec\xi_{k-1}}.
    $$
    
    Then the maximum number of times it can decrease is
    
    $$
    a_{k} = \lfloor r_{k}\rfloor = \left\lfloor\left|\dfrac{q_{k-1}\xi-p_{k-1}}{q_{k-2}\xi-p_{k-2}}\right|\right\rfloor.
    $$
    
    This is the $k$-th term of the continued fraction expansion. Moreover, $r_k$ is the remainder of the continued fraction expansion, satisfying the relation:
    
    $$
    r_k = -\dfrac{q_{k-1}\xi-p_{k-1}}{q_{k-2}\xi-p_{k-2}} \iff \xi = \dfrac{p_{k-1}r_k + p_{k-2}}{q_{k-1}r_k+q_{k-2}}.
    $$
    
    This is the continued fraction relation $\xi = [a_0, a_1, \ldots, a_{k-1}, r_k]$.
    - Because the step size of the change in $\vec\xi \times \vec\xi_{k-1,t}$ caused by each vector addition is $|\vec\xi \times \vec\xi_{k-1}|$, the final remaining distance $|\vec\xi \times \vec\xi_k|$ must be strictly less than $|\vec\xi \times \vec\xi_{k-1}|$. This shows that the degree of approximation of convergents (measured by $|qx - p|$) strictly improves as $k$ increases.
    - Using the properties of the cross product, we have
    
    $$
    \vec\xi_{k}\times\vec\xi_{k+1} = \vec\xi_{k}\times(a_{k+1}\vec\xi_k+\vec\xi_{k-1}) = \vec\xi_{k}\times\vec\xi_{k-1} = -\vec\xi_{k-1}\times\vec\xi_{k}.
    $$
    
    By induction,
    
    $$
    \vec\xi_{k}\times\vec\xi_{k+1} = (-1)^{k+2}\vec\xi_{k-2}\times\vec\xi_{k-1} = (-1)^{k}.
    $$
    
    This is the determinant formula for convergents $p_{k+1}q_k - p_kq_{k+1} = (-1)^k$.
    - The area between the upper and lower convex hulls can be partitioned into several (possibly infinitely many) triangles, where the vertices of each triangle are $\vec\xi_{k-2}$, $\vec\xi_k$, and $\vec 0$. The area of such a triangle is
    
    $$
    \dfrac12|\vec\xi_{k-2}\times\vec\xi_k| = \dfrac12|\vec\xi_{k-2}\times(a_k\vec\xi_{k-1}+\vec\xi_{k-2})| = \dfrac{a_k}{2}|\vec\xi_{k-2}\times\vec\xi_{k-1}| = \dfrac{a_k}{2}.
    $$
    
    According to [Pick's Theorem](../../geometry/pick.md), if $I$ and $B$ are the number of lattice points inside and on the boundary of the triangle respectively, then
    
    $$
    I + \dfrac{B}{2} - 1 = \dfrac{a_k}{2}.
    $$
    
    It is known that there are $a_k + 2$ lattice points on the boundary of the triangle: $\{\vec 0\} \cup \{\vec\xi_{k-1,t}: 0 \le t \le a_k\}$. This implies $I = 0$ and $B = a_k + 2$. Thus, there are no more lattice points on the edges of the triangle, and no lattice points inside the triangle. In other words, $q_k$ and $p_k$ are coprime, the intermediate fractions are all the lattice points on the edge connecting $\vec\xi_{k-2}$ and $\vec\xi_k$, and all lattice points in the first quadrant lie within the upper and lower convex hulls.

The upper and lower convex hulls obtained in this way are called Klein polygons. Similar definitions can be made in higher-dimensional spaces to obtain [Klein polyhedra](https://en.wikipedia.org/wiki/Klein_polyhedron), which can generalize the concept of continued fractions to higher dimensions.

[^nose-stretching]: Boris Delaunay, "Sur le vide de la théorie de la réduction des formes quadratiques binaires définies positives," *Izvestiya Akademii Nauk SSSR*, 1934.

## Trees of Continued Fractions

Main article: [Stern–Brocot Tree and Farey Sequence](./stern-brocot.md)

The Stern–Brocot tree is a [Binary Search Tree](../../ds/bst.md) that stores all fractions in the interval $[0, \infty]$. Finite continued fractions actually encode the path from the root to the position of a specific fraction in the Stern–Brocot tree. That is, the continued fraction representation $[a_0, a_1, \ldots, a_{n-1}, 1]$ of a rational number $x$ means that starting from the root $\dfrac{1}{1}$, one must move to the right child $a_0$ times, then to the left child $a_1$ times, alternating directions until moving $a_{n-1}$ times in a certain direction. Note that only continued fractions ending in $1$ can be used here.

By interpreting the continued fraction representation as a path on the Stern–Brocot tree, we can derive an algorithm for comparing continued fractions.

???+ example "Comparing Continued Fractions"
    Given continued fractions $\alpha = [\alpha_0, \alpha_1, \ldots, \alpha_n]$ and $\beta = [\beta_0, \beta_1, \ldots, \beta_m]$, compare their values.
    
    ??? note "Solution"
        First, convert both continued fraction representations into the form ending in $1$. Assume the given continued fractions are already in this form, i.e., $\alpha_n = \beta_m = 1$. Since even-indexed positions (0-indexed) represent the number of steps to the right, and odd-indexed positions represent the number of steps to the left, $\alpha < \beta$ if and only if, when compared using [lexicographical order](../../string/basic.md#lexicographical-order), we have:
        
        $$
        (\alpha_0,-\alpha_1,\alpha_2,\ldots,(-1)^{n-1}\alpha_{n-1},0,\ldots)<(\beta_0,-\beta_1,\beta_2,\ldots,(-1)^{m-1}\beta_{m-1},0,\ldots).
        $$
        
        Compared to the continued fraction representation, we alternately add positive and negative signs, remove the trailing $1$, and pad positions with insufficient length with $0$.
        
        === "C++"
            ```cpp
            // Expand [..., n] to [..., n-1, 1] if needed.
            void expand(std::vector<int>& a) {
              if (a.size() == 1 || a.back() > 1) {
                --a.back();
                a.push_back(1);
              }
            }
        
            // Check if a is smaller than b.
            bool less_than(std::vector<int> a, std::vector<int> b) {
              expand(a);
              expand(b);
              for (int i = 0; i < a.size() - 1 || i < b.size() - 1; ++i) {
                int d = (i < a.size() - 1 ? a[i] : 0) - (i < b.size() - 1 ? b[i] : 0);
                if (i & 1) d = -d;
                if (d < 0) {
                  return true;
                } else if (d > 0) {
                  return false;
                }
              }
              return false;
            }
            ```
        
        === "Python"
            ```py
            # Expand [..., n] to [..., n-1, 1] if needed.
            def expand(a):
                if a[-1] != 1 or len(a) == 1:
                    a[-1] -= 1
                    a.append(1)
                return a
        
        
            # Check if a is smaller than b.
            def less_than(a, b):
                a = expand(a)
                b = expand(b)
                a = [(-1) ** i * a[i] for i in range(len(a))]
                b = [(-1) ** i * b[i] for i in range(len(b))]
                return a < b
        
            ```

???+ example "Best Inner Point"
    For $\dfrac{0}{1} \le \dfrac{p_0}{q_0} < \dfrac{p_1}{q_1} \le \dfrac{1}{0}$, find the rational number $\dfrac{p}{q}$ such that $\dfrac{p_0}{q_0} < \dfrac{p}{q} < \dfrac{p_1}{q_1}$ holds and $(q, p)$ is minimized.
    
    ??? note "Solution"
        Since the Stern–Brocot tree is both a binary search tree for fractions in $[0, \infty]$ and a [Cartesian Tree](../../ds/cartesian-tree.md) for pairs $(q, p)$, the problem is almost equivalent to finding the LCA (Lowest Common Ancestor) of two nodes in the Stern–Brocot tree. However, LCA only handles cases within a closed interval, and the LCA might be an endpoint itself. To avoid extra discussion, we can first construct $\dfrac{p_0}{q_0} + \varepsilon$ and $\dfrac{p_1}{q_1} - \varepsilon$, then calculate the LCA. Given that the path from the root to the nodes is already calculated via continued fractions, the LCA is simply the longest common path.
        
        To construct $x \pm \varepsilon$, one only needs to move right (or left) once at node $x$, then move left (or right) $\infty$ times. In the language of continued fractions, for a fraction $x = [a_0, a_1, \ldots, a_{n-1}, 1]$, we know $x \pm \varepsilon$ must be $[a_0, a_1, \ldots, a_{n-1} + 1, \infty]$ and $[a_0, a_1, \ldots, a_{n-1}, 1, \infty]$. Thus, we only need to compare these two continued fractions and define the larger (or smaller) one as $x \pm \varepsilon$.
        
        === "C++"
            ```cpp
            // Get X +- EPSILON.
            auto pm_eps(std::vector<int> a) {
              constexpr int inf = 0x3f3f3f3f;
              // Deal with empty continued fraction for 1/0.
              if (a.empty()) {
                a.emplace_back(inf);
              }
              auto b = a;
              expand(b);
              a.emplace_back(inf);
              b.emplace_back(inf);
              return less_than(a, b) ? std::make_pair(a, b) : std::make_pair(b, a);
            }
        
            // Find the lexicographically smallest (q, p)
            //   such that p0/q0 < p/q < p1/q1.
            auto middle(int p0, int q0, int p1, int q1) {
              auto a0 = pm_eps(fraction(p0, q0)).second;
              auto a1 = pm_eps(fraction(p1, q1)).first;
              std::vector<int> a;
              for (int i = 0; i < a0.size() || i < a1.size(); ++i) {
                if (a0[i] == a1[i]) {
                  a.emplace_back(a0[i]);
                } else {
                  a.emplace_back(std::min(a0[i], a1[i]) + 1);
                  break;
                }
              }
              auto pq = convergents(a);
              return std::make_pair(pq.first.back(), pq.second.back());
            }
            ```
        
        === "Python"
            ```py
            # Get X +- EPSILON.
            def pm_eps(a):
                # Deal with empty continued fraction for 1/0.
                if not a:
                    a.append(float("inf"))
                b = expand(a.copy())
                a.append(float("inf"))
                b.append(float("inf"))
                return (a, b) if less_than(a, b) else (b, a)
        
        
            # Find the lexicographically smallest (q, p)
            #   such that p0/q0 < p/q < p1/q1.
            def middle(p0, q0, p1, q1):
                a0 = pm_eps(fraction(p0, q0))[1]
                a1 = pm_eps(fraction(p1, q1))[0]
                a = []
                for i in range(min(len(a0), len(a1))):
                    if a0[i] == a1[i]:
                        a.append(a0[i])
                    else:
                        a.append(int(min(a0[i], a1[i])) + 1)
                        break
                p, q = convergents(a)
                return p[-1], q[-1]
        
            ```

???+ example "[GCJ 2019, Round 2 - New Elements: Part 2](https://github.com/google/coding-competitions-archive/blob/main/codejam/2019/round_2/new_elements_part_2/statement.pdf)"
    Given $N$ pairs of positive integers $(C_i, J_i)$, find a pair of positive integers $(x, y)$ such that $\{C_ix + J_iy\}$ is strictly increasing. Among all valid pairs, output the one that is lexicographically smallest.
    
    ??? note "Solution"
        Let $A_i = C_i - C_{i-1}$ and $B_i = J_i - J_{i-1}$. The problem reduces to finding $(x, y)$ such that all $A_ix + B_iy$ are positive. These pairs can be divided into four cases:
        
        1. Cases where $A_i, B_i > 0$ can be ignored, as we already assume $(x, y) > 0$;
        2. Cases where $A_i, B_i \le 0$ result in "IMPOSSIBLE";
        3. Cases where $A_i > 0, B_i \le 0$ are equivalent to the constraint $\dfrac{y}{x} < \dfrac{A_i}{-B_i}$;
        4. Cases where $A_i \le 0, B_i > 0$ are equivalent to the constraint $\dfrac{y}{x} > \dfrac{-A_i}{B_i}$.
        
        Therefore, take $\dfrac{p_0}{q_0}$ as the maximum $\dfrac{-A_i}{B_i}$ from the fourth case, and $\dfrac{p_1}{q_1}$ as the minimum $\dfrac{A_i}{-B_i}$ from the third case. The original problem becomes finding the lexicographically smallest $(q, p)$ such that $\dfrac{p_0}{q_0} < \dfrac{p}{q} < \dfrac{p_1}{q_1}$ holds.
        
        === "C++"
            ```cpp
            void solve() {
              int n;
              std::cin >> n;
              std::vector<int> C(n), J(n);
              // p0/q0 < y/x < p1/q1
              int p0 = 0, q0 = 1, p1 = 1, q1 = 0;
              bool fail = false;
              for (int i = 0; i < n; ++i) {
                std::cin >> C[i] >> J[i];
                if (i) {
                  int A = C[i] - C[i - 1];
                  int B = J[i] - J[i - 1];
                  if (A <= 0 && B <= 0) {
                    fail = true;
                    break;
                  } else if (B > 0 && A < 0) {  // y/x > (-A)/B if B > 0
                    if ((-A) * q0 > p0 * B) {
                      p0 = -A;
                      q0 = B;
                    }
                  } else if (B < 0 && A > 0) {  // y/x < A/(-B) if B < 0
                    if (A * q1 < p1 * (-B)) {
                      p1 = A;
                      q1 = -B;
                    }
                  }
                }
              }
              if (fail || p0 * q1 >= p1 * q0) {
                printf("IMPOSSIBLE\n");
              } else {
                auto pq = middle(p0, q0, p1, q1);
                printf("%d %d\n", pq.first, pq.second);
              }
            }
            ```
        
        === "Python"
            ```py
            def solve():
                n = int(input())
                C = [0] * n
                J = [0] * n
                # p0/q0 < y/x < p1/q1
                p0, q0 = 0, 1
                p1, q1 = 1, 0
                fail = False
                for i in range(n):
                    C[i], J[i] = map(int, input().split())
                    if i > 0:
                        A = C[i] - C[i - 1]
                        B = J[i] - J[i - 1]
                        if A <= 0 and B <= 0:
                            fail = True
                            break
                        elif B > 0 and A < 0:  # y/x > (-A)/B if B > 0
                            if (-A) * q0 > p0 * B:
                                p0, q0 = -A, B
                        elif B < 0 and A > 0:  # y/x < A/(-B) if B < 0
                            if A * q1 < p1 * (-B):
                                p1, q1 = A, -B
                if fail or p0 * q1 >= p1 * q0:
                    return "IMPOSSIBLE"
                p, q = middle(p0, q0, p1, q1)
                return str(p) + " " + str(q)
        
            ```

To learn more about the properties and applications of the Stern–Brocot tree, please refer to its main article page.

## Fractional Linear Transformations

Another important concept related to continued fractions is the so-called fractional linear transformation.

???+ abstract "Fractional Linear Transformation"
    A **fractional linear transformation** is a function $L: \mathbf R \rightarrow \mathbf R$ such that:
    
    $$
    L(x) = \dfrac{ax+b}{cx+d},
    $$
    
    where $a, b, c, d \in \mathbf R$ and $ad - bc \neq 0$.

???+ info "Regarding the condition $ad - bc \neq 0$"
    It is easy to verify that when $ad - bc = 0$, the function may be undefined or a constant function.

Fractional linear transformations have the following properties:

???+ note "Properties of Fractional Linear Transformations"
    Let $L_1, L_2, L_3$ be fractional linear transformations, and denote the matrix formed by the coefficients of $L_i$ as:
    
    $$
    M_i=\begin{pmatrix}a_i & b_i \\ c_i & d_i\end{pmatrix}
    $$
    
    Then they have the following properties: [^pgl2]
    
    1. The composition $L_1 \circ L_2$ and the inverse $L_1^{-1}$ of fractional linear transformations are still fractional linear transformations; that is, the set of all fractional linear transformations forms a [group](../algebra/basic.md#groups).
    2. A fractional linear transformation remains unchanged if its coefficients are multiplied by a non-zero constant; i.e., for any $\lambda \neq 0$, if $M_2 = \lambda M_1$, then $L_2 = L_1$.
    3. The coefficient matrix of the composition of fractional linear transformations corresponds to the product of the coefficient matrices; i.e., if $M_1M_2 = M_3$, then $L_1 \circ L_2 = L_3$.
    4. The coefficient matrix of the inverse of a fractional linear transformation corresponds to the inverse of the coefficient matrix; i.e., if $M_1^{-1} = M_2$, then $L_1^{-1} = L_2$.
    
    ??? note "Proof"
        Here we only provide the forms for the composition and inverse of fractional linear transformations. Once these forms are obtained, all properties are easy to verify.
        
        Composition of fractional linear transformations $L_1$ and $L_2$:
        
        $$
        \begin{aligned}
        L_1\circ L_2 &= \dfrac{a_1\dfrac{a_2x+b_2}{c_2x+d_2}+b_1}{c_1\dfrac{a_2x+b_2}{c_2x+d_2}+d_1} = \dfrac{(a_1a_2+b_1c_2)x+(a_1b_2+b_1d_2)}{(c_1a_2+d_1c_2)x+(c_1b_2+d_1d_2)}.
        \end{aligned}
        $$
        
        Inverse of a fractional linear transformation $L_1(x)$:
        
        $$
        y = L_1(x) = \dfrac{a_1x+b_1}{c_1x+d_1} \iff x = L_1^{-1}(y) = \dfrac{d_1y - b_1}{-c_1y + a_1}.
        $$

A finite continued fraction $[a_0, a_1, \ldots, a_n]$ can be viewed as the result of a composition of a series of fractional linear transformations. Let:

$$
L_i(x) = \dfrac{a_ix+1}{x} = [a_i,x]. 
$$

Then, the finite continued fraction is:

$$
[a_0,a_1,\ldots,a_n] = L_0\circ L_1\circ\cdots\circ L_n(\infty).
$$

where the fractional linear transformation $L(x) = \dfrac{ax+b}{cx+d}$ evaluated at $x = \infty$ is $\dfrac{a}{c}$, which is the limit of the function as $x \rightarrow \pm \infty$.

For a general continued fraction, let the remainder of the real number $x$ be $r_{k+1}$, i.e., $x = [a_0, \ldots, a_k, r_{k+1}]$, then we have:

$$
x = L_0\circ L_1\circ\cdots\circ L_k(r_{k+1}) = \dfrac{p_kr_{k+1}+p_{k-1}}{q_kr_{k+1}+q_{k-1}}.
$$

This also gives the form of the fractional linear transformation $L_0 \circ L_1 \circ \cdots \circ L_k$.

Of course, one can also verify this expression directly. Initially, we have:

$$
x=\dfrac{x+0}{0x+1}=\dfrac{p_{-1}x+p_{-2}}{q_{-1}x+q_{-2}}.
$$

Subsequently, if $L_0 \circ L_1 \circ \cdots \circ L_{k-1}$ has the form:

$$
\dfrac{p_{k-1}x+p_{k-2}}{q_{k-1}x+q_{k-2}}
$$

then according to the composition formula for fractional linear transformations, we have:

$$
L_0\circ L_1\circ\cdots\circ L_{k-1}\circ L_k = \dfrac{(p_{k-1}a_k+p_{k-2})x+p_{k-1}}{(q_{k-1}a_k+q_{k-2})x+q_{k-1}} = \dfrac{p_kx+p_{k-1}}{q_kx+q_{k-1}}.
$$

This allows us to obtain the above form by induction. Fractional linear transformations also provide another perspective for understanding recurrence formulas and initial conditions.

???+ example "[DMOPC '19 Contest 7 P4 - Bob and Continued Fractions](https://dmoj.ca/problem/dmopc19c7p4)"
    Given an array of positive integers $a_1, \ldots, a_n$ and $m$ queries, each query provides $l \le r$ and asks to calculate the value of $[a_l, \ldots, a_r]$.
    
    ??? note "Solution"
        By interpreting the continued fraction as the result of a composition of a sequence of fractional linear transformations evaluated at $x = \infty$, we only need to be able to query the composition of a segment of fractional linear transformations multiple times. Since each fractional linear transformation can be inverted, we can precompute prefix products and use the difference method to query, with a complexity of $O(n + m)$; if updates are required, structures like a Segment Tree can be used.
        
        === "C++"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <tuple>
            #include <vector>
        
            constexpr int M = 1e9 + 7;
        
            // FLTs. Essentially 2x2 matrix.
            struct FracLinearTrans {
              int mat[4];
        
              FracLinearTrans() : mat{} {}
        
              FracLinearTrans(int x) : mat{x, 1, 1, 0} {}
        
              FracLinearTrans(int a, int b, int c, int d) : mat{a, b, c, d} {}
        
              FracLinearTrans operator*(const FracLinearTrans& rhs) const {
                return FracLinearTrans(
                    ((long long)mat[0] * rhs.mat[0] + (long long)mat[1] * rhs.mat[2]) % M,
                    ((long long)mat[0] * rhs.mat[1] + (long long)mat[1] * rhs.mat[3]) % M,
                    ((long long)mat[2] * rhs.mat[0] + (long long)mat[3] * rhs.mat[2]) % M,
                    ((long long)mat[2] * rhs.mat[1] + (long long)mat[3] * rhs.mat[3]) % M);
              }
        
              FracLinearTrans inv() const {
                return FracLinearTrans(mat[3], M - mat[1], M - mat[2], mat[0]);
              }
            };
        
            int main() {
              int n, q;
              std::cin >> n >> q;
              // Get prefix sum of FLTs.
              std::vector<FracLinearTrans> ps(1, {1, 0, 0, 1});
              ps.reserve(n + 1);
              for (int i = 1; i <= n; ++i) {
                int a;
                std::cin >> a;
                ps.push_back(ps.back() * FracLinearTrans(a));
              }
              // Query.
              for (; q; --q) {
                int l, r;
                std::cin >> l >> r;
                // Difference.
                auto res = ps[l - 1].inv() * ps[r];
                int u = res.mat[0], d = res.mat[2];
                // Correct signs.
                if (!(l & 1)) {
                  if (u) u = M - u;
                  if (d) d = M - d;
                }
                printf("%d %d\n", u, d);
              }
              return 0;
            }
            ```
        
        === "Python"
            ```py
            # PYTHON IS TOO SLOW TO PASS THIS PROBLEM.
            # JUST FOR REFERENCE.
            M = 10**9 + 7
        
        
            def mul(a, b):
                return (
                    (a[0] * b[0] + a[1] * b[2]) % M,
                    (a[0] * b[1] + a[1] * b[3]) % M,
                    (a[2] * b[0] + a[3] * b[2]) % M,
                    (a[2] * b[1] + a[3] * b[3]) % M,
                )
        
        
            def inv(a):
                return (a[3], M - a[1], M - a[2], a[0])
        
        
            n, q = map(int, input().split())
            ps = [(1, 0, 0, 1)]
            # Get presum.
            for a in map(int, input().split()):
                ps.append(mul(ps[-1], (a, 1, 1, 0)))
            for _ in range(q):
                l, r = map(int, input().split())
                res = mul(inv(ps[l - 1]), ps[r])
                u, d = res[0], res[2]
                if l % 2 == 0:
                    if u:
                        u = M - u
                    if d:
                        d = M - d
                print(u, d)
            ```

[^pgl2]: This group is isomorphic to the Projective General Linear Group $PGL_2(\mathbf R)$.

### Arithmetic Operations with Continued Fractions

Using fractional linear transformations, one can perform arithmetic operations on continued fractions. This algorithm was first proposed by Gosper.

The cornerstone of the algorithm is the computation of fractional linear transformations of continued fractions. This section focuses on finite continued fractions; however, since the algorithm only requires reading a finite number of terms of the continued fraction to output one digit, it is also applicable to infinite continued fractions and can be computed to arbitrary precision. Combined with the aforementioned continued fraction comparison algorithm, one can precisely compare real numbers of arbitrary precision.

???+ example "Fractional Linear Transformation of Continued Fractions"
    Given a fractional linear transformation $L(x)=\dfrac{ax+b}{cx+d}$ and a continued fraction $\alpha=[\alpha_0,\alpha_1,\ldots,\alpha_n]$, find the continued fraction representation $\beta=[\beta_0,\beta_1,\ldots,\beta_m]$ of $\beta=L(\alpha)$.
    
    ??? note "Solution"
        The basic idea of the algorithm is to determine the values of $\beta_i$ one by one. Let
        
        $$
        L_\gamma(x) = \gamma+\dfrac{1}{x} = \dfrac{\gamma x+1}{x}.
        $$
        
        Since the continued fraction is
        
        $$
        L(\alpha) = L\circ L_{\alpha_0}\circ L_{\alpha_1}\circ\cdots\circ L_{\alpha_n}(\infty),
        $$
        
        we can compose $L$ with $L_{\alpha_k}$ step by step to calculate the value of $L(\alpha)$. However, if we wish to obtain the continued fraction representation of $L(\alpha)$, we do not need to fully compute the value of $L(\alpha)$ and then find its continued fraction. We can determine the values of $\beta_0, \beta_1, \ldots$ while composing $L_{\alpha_i}$.
        
        For example, suppose we have computed up to
        
        $$
        L\circ L_{\alpha_0}\circ L_{\alpha_1}\circ\cdots\circ L_{\alpha_k}(x) = \dfrac{a_kx+b_k}{c_kx+d_k}
        $$
        
        and $c_k, d_k$ have the same sign. Then $L\circ L_{\alpha_0}\circ L_{\alpha_1}\circ\cdots\circ L_{\alpha_k}(x)$ is monotonic on $[0,\infty]$ and must take values between $\dfrac{a_k}{c_k}$ and $\dfrac{b_k}{d_k}$. Therefore, if
        
        $$
        \left\lfloor\dfrac{a_k}{c_k}\right\rfloor = \left\lfloor\dfrac{b_k}{d_k}\right\rfloor,
        $$
        
        we can determine that this is the integer part $\beta_0$ of $L\circ L_{\alpha_0}\circ L_{\alpha_1}\circ\cdots\circ L_{\alpha_k}(x)$. At this point, composing $L_{\beta_0}^{-1}$ on the left yields
        
        $$
        L_{\beta_0}^{-1}\circ L\circ L_{\alpha_0}\circ L_{\alpha_1}\circ\cdots\circ L_{\alpha_k}.
        $$
        
        Now, continue adding $L_{\alpha_{k+1}}, L_{\alpha_{k+2}}, \ldots$ to determine the next integer part, $\beta_1$. Continue this process until all values of $\beta_j$ are determined.
        
        The algorithm requires $c$ and $d$ to have the same sign to ensure that the discontinuity of the function does not fall within the range $[0,\infty]$. This is always possible because the definition of a simple continued fraction requires (except for $\alpha_0$) all coefficients to be positive integers. It can be proven that $c$ and $d$ will necessarily have the same sign within a finite number of steps and will maintain this sign thereafter.
        
        In the actual implementation, one only needs to maintain the coefficient matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ of the current fractional linear transformation and check whether $c$ and $d$ have the same sign and whether $\dfrac{a}{c}$ and $\dfrac{b}{d}$ have the same integer part. When right-composing $L_{\alpha_i}$, we obtain $\begin{pmatrix}a\alpha_i+b&a\\ c\alpha_i+d&c\end{pmatrix}$. If both have the same integer part $\beta_j$, add $\beta_j$ to the resulting continued fraction and left-compose $L_{\beta_j}^{-1}$, which is equivalent to calculating $\begin{pmatrix}c&d\\ a\bmod c & b \bmod d \end{pmatrix}$.

Fractional linear transformations of continued fractions can already be used to solve arithmetic problems involving fractions and continued fractions:

$$
\dfrac{p}{q}\pm x = \dfrac{\pm qx+p}{0x+q},\ \dfrac{p}{q}x = \dfrac{px+0}{0x+q},\ \frac{p}{q}/x = \dfrac{0x+p}{qx+0}.
$$

For arithmetic operations between general continued fractions, a bilinear fractional transformation is required:

$$
x+y = \dfrac{0xy+x+y+0}{0xy+0x+0y+1},\ xy = \dfrac{1xy+0x+0y+0}{0xy+0x+0y+1},\ \dfrac{x}{y} = \dfrac{0xy+x+0y+0}{0xy+0x+y+0}.
$$

???+ example "Bilinear Fractional Transformation of Continued Fractions"
    Given a bilinear fractional transformation $L(x,y)=\dfrac{axy+bx+cy+d}{exy+fx+gy+h}$ and continued fractions $\alpha=[\alpha_0,\alpha_1,\ldots,\alpha_n]$ and $\beta=[\beta_0,\beta_1,\ldots,\beta_m]$, find the continued fraction representation $\gamma=[\gamma_0,\gamma_1,\ldots,\gamma_\ell]$ of $\gamma=L(\alpha,\beta)$.
    
    ??? note "Solution"
        Similar to the single-variable fractional linear transformation case, to determine the integer part, we only need to ensure that the integer part of the current transformation remains constant for $(x,y)\in[0,\infty]\times[0,\infty]$, i.e., $e, f, g, h$ all have the same sign, and
        
        $$
        \left\lfloor\dfrac{a}{e}\right\rfloor = \left\lfloor\dfrac{b}{f}\right\rfloor = \left\lfloor\dfrac{c}{g}\right\rfloor = \left\lfloor\dfrac{d}{h}\right\rfloor.
        $$
        
        Right composition should be replaced by calculating $L(x,y)\mapsto L(L_{\alpha_i}(x),y)$ and $L(x,y)\mapsto L(x,L_{\beta_j}(y))$, which can also be represented as a linear transformation of the coefficients. Left composition is identical to the single-variable case; one only needs to perform the modulo operation.
        
        Compared to the single-variable case, the two-variable case requires deciding whether to compose $L_{\alpha_i}$ or $L_{\beta_j}$ first. Since the order of composition does not affect the final result, one can choose freely, for example, by alternating between $L_{\alpha_i}$ and $L_{\beta_j}$. Alternatively, use a heuristic: prioritize the dimension with the larger ratio difference: if $\left|\dfrac{b}{f}-\dfrac{d}{h}\right|>\left|\dfrac{c}{g}-\dfrac{d}{h}\right|$, compose $L_{\alpha_i}$ first; otherwise, compose $L_{\beta_j}$ first.

## Periodic Continued Fractions

Similar to the concept of repeating decimals, if the coefficients of a continued fraction form a cycle, it is called a periodic continued fraction.

???+ abstract "Periodic Continued Fraction"
    Let a continued fraction be $x=[a_0,a_1,a_2,\ldots]$. If there exist a natural number $K$ and a positive integer $L$ such that for all $k\ge K$, $a_k=a_{k+L}$, then $x$ is called a **periodic continued fraction**. The smallest $L$ satisfying this condition is called its smallest positive period, and the sequence $a_{k},\ldots,a_{k+L-1}$ that repeats in the continued fraction is called its period. Using the period, a periodic continued fraction can be written as $x=[a_0,\ldots,a_{k-1},\overline{a_k,\ldots,a_{k+L-1}}]$. If $K$ can be taken as $0$, i.e., $x=[\overline{a_0,\ldots,a_{L-1}}]$, it is called a **purely periodic continued fraction**; otherwise, it is called an **eventually periodic continued fraction**.

### Quadratic Irrationals

A concept closely related to periodic continued fractions is the [real] quadratic irrational, which is an irrational solution to a quadratic equation with integer coefficients. All quadratic irrationals can be expressed in the form

$$
a+b\sqrt D
$$

where $a, b$ are rational numbers and $D$ is a square-free positive integer. The quadratic irrationals mentioned in this article are assumed to be real. Furthermore, the conjugate of $a+b\sqrt D$ is $a-b\sqrt{D}$.

Euler's result states that all periodic continued fractions are quadratic irrationals.

???+ note "Theorem (Euler)"
    Periodic continued fractions represent quadratic irrationals.
    
    ??? note "Proof"
        For a general periodic continued fraction $x=[a_0,\ldots,a_{k-1},\overline{a_k,\ldots,a_{k+L-1}}]$, let $y=[\overline{a_k,\ldots,a_{k+L-1}}]$. Then
        
        $$
        \begin{aligned}
        x&=[a_0,\ldots,a_{k-1},y] = L_0(y),\\
        y&=[a_k,\ldots,a_{k+L-1},y] = L_1(y),
        \end{aligned}
        $$
        
        where $L_0(\cdot)$ and $L_1(\cdot)$ are fractional linear transformations. Thus, we obtain the equation satisfied by $x$:
        
        $$
        x = L_0\circ L_1\circ L_0^{-1}(x). 
        $$
        
        Let $L_0\circ L_1\circ L_0^{-1}(x) = \dfrac{ax+b}{cx+d}$. Then we get the equation satisfied by $x$:
        
        $$
        cx^2+(d-a)x-b=0.
        $$
        
        Therefore, periodic continued fractions are solutions to quadratic equations with integer coefficients. Since infinite continued fractions are irrational, periodic continued fractions represent quadratic irrationals.

Lagrange's result states that the converse is also true; thus, quadratic irrationals and periodic continued fractions are equivalent.

???+ note "Theorem (Lagrange)"
    Quadratic irrationals can be represented as periodic continued fractions.
    
    ??? note "Proof"
        The idea is to prove that the remainders will repeat. Let a quadratic irrational $x$ be written in the form
        
        $$
        x = \dfrac{P_0+\sqrt{D}}{Q_0}
        $$
        
        where $P_0, Q_0, D$ are integers and $Q_0\mid D-P_0^2$. This is always possible; for instance, a quadratic irrational $x$ can always be written as
        
        $$
        a+b\sqrt{D'} = \dfrac{p_a}{q_a}+\dfrac{p_b}{q_b}\sqrt{D'} = \dfrac{p_aq_b+\sqrt{p_b^2q_a^2D'}}{q_aq_b} = \dfrac{p_aq_aq_b^2+\sqrt{(q_aq_b)^2p_b^2q_a^2D'}}{(q_aq_b)^2}
        $$
        
        Then let $P=p_aq_aq_b^2$, $Q=(q_aq_b)^2$, and $D=Qp_b^2q_a^2D'$ (assuming $b>0$; if $b<0$, simply negate $P$ and $Q$).
        
        The advantage of writing it in this form is that one can prove all its remainders have a similar form:
        
        $$
        r_k=\dfrac{P_k+\sqrt D}{Q_k},
        $$
        
        where $P_k, Q_k$ are integers and $Q_k\mid D-P_k^2$. The condition $Q_k\mid D-P_k^2$ ensures that in the numerator of all remainders, the coefficient of $\sqrt{D}$ is $1$.
        
        To obtain the form of the remainders, use mathematical induction. For $k=0$, it is obvious. Assume the form of $r_k$ is obtained, and let $a_k=\lfloor r_k\rfloor$. Then
        
        $$
        r_k = a_k+\dfrac{1}{r_{k+1}}.
        $$
        
        Assume $r_{k+1}$ also has a similar form, and substituting it along with $r_k$ into the above equation, we have
        
        $$
        \dfrac{P_k+\sqrt D}{Q_k} = a_k + \dfrac{Q_{k+1}}{P_{k+1}+\sqrt{D}} = a_k + \dfrac{Q_{k+1}P_{k+1}-Q_{k+1}\sqrt{D}}{P_{k+1}^2-D}.
        $$
        
        Since the representation of a quadratic irrational as $a+b\sqrt{D}$ is unique, comparing coefficients on both sides yields
        
        $$
        \dfrac{P_k}{Q_k} = a_k+\dfrac{Q_{k+1}P_{k+1}}{P_{k+1}^2-D},\ \dfrac{1}{Q_k}=-\dfrac{Q_{k+1}}{P_{k+1}^2-D}.
        $$
        
        Substituting the second equation into the first allows us to solve for $P_{k+1}$:
        
        $$
        \dfrac{P_k}{Q_k} = a_k-\dfrac{P_{k+1}}{Q_k} \iff P_{k+1} = a_kQ_k-P_k.
        $$
        
        Substituting back into the second equation allows us to solve for $Q_{k+1}$:
        
        $$
        Q_{k+1} = \dfrac{D-P_{k+1}^2}{Q_k} = \dfrac{D-(a_kQ_k-P_k)^2}{Q_k} = -a_k^2Q_k+2a_kP_k+\dfrac{D-P_k^2}{Q_k}.
        $$
        
        According to the inductive hypothesis, $Q_k\mid D-P_k^2$, so $P_{k+1}$ and $Q_{k+1}$ are indeed integers, meaning $r_{k+1}$ also has the required form.
        
        Finally, prove that the remainders can only take a finite number of values and must therefore repeat. We have already found the remainder
        
        $$
        \dfrac{P_k+\sqrt{D}}{Q_k} = r_k = -\dfrac{q_{k-2}x-p_{k-2}}{q_{k-1}x-p_{k-1}}
        $$
        
        And for irrational numbers, $r_k>1$ always holds. Meanwhile, its conjugate
        
        $$
        \dfrac{P_k-\sqrt{D}}{Q_k} = r_k^* = -\dfrac{q_{k-2}x^*-p_{k-2}}{q_{k-1}x^*-p_{k-1}} = -\dfrac{q_{k-2}}{q_{k-1}}\dfrac{x^*-\dfrac{p_{k-2}}{q_{k-2}}}{x^*-\dfrac{p_{k-1}}{q_{k-1}}}
        $$
        
        must be less than $0$ for sufficiently large $k$, because
        
        $$
        \dfrac{q_{k-2}}{q_{k-1}}>0,\ \lim_{k\rightarrow\infty}\dfrac{x^*-\dfrac{p_{k-2}}{q_{k-2}}}{x^*-\dfrac{p_{k-1}}{q_{k-1}}}=\dfrac{x^*-x}{x^*-x}=1.
        $$
        
        This implies
        
        $$
        \dfrac{2\sqrt{D}}{Q_k} = r_k-r_k^*>1 \iff 0<Q_k\le 2\sqrt{D}.
        $$
        
        Therefore, $Q_k$ can only take a finite number of values. Consequently,
        
        $$
        D-P_{k}^2=Q_kQ_{k-1}>0 \iff |P_k|<\sqrt{D},
        $$
        
        So $P_k$ can also only take a finite number of values. Thus, the remainder $r_k$ has only a finite number of possible values and must repeat within infinite terms.

The proof of the theorem also provides a recurrence formula for calculating the remainders of a quadratic irrational:

???+ note "Recurrence Formula for Remainders of Quadratic Irrationals"
    A quadratic irrational can always be represented in the form
    
    $$
    x=\dfrac{P_0+\sqrt{D}}{Q_0}
    $$
    
    with $Q_0\mid D-P^2_0$. Its remainders
    
    $$
    r_{k}=\dfrac{P_k+\sqrt{D}}{Q_k}
    $$
    
    have $P_k, Q_k$ as integers, satisfying the recurrence relation
    
    $$
    \begin{aligned}
    P_{k+1} &= a_kQ_k-P_k,\\
    Q_{k+1} &= \dfrac{D-P_{k+1}^2}{Q_k}.
    \end{aligned}
    $$

This recurrence formula can be directly used to calculate the continued fraction of a quadratic irrational. According to the proof of the theorem, $|P_k|<\sqrt{D}$ and $Q_k\le 2\sqrt{D}$. The complexity of this algorithm depends on the length of the period, which can be proven to be $O(\sqrt{D}\log D)$[^period-surd].

???+ example "Quadratic Irrational"
    Given a quadratic irrational $\alpha=\dfrac{x+y\sqrt{n}}{z}$, find its continued fraction representation, where $x,y,z,n\in\mathbf Z$ and $n>0$ is not a perfect square.
    
    ??? note "Solution"
        First, express the quadratic irrational in the form above, then use the recurrence formula to calculate it. The terms of the continued fraction are given by $a_k=\lfloor r_k\rfloor$. To find the period, store the index of the first occurrence of $(P_k, Q_k)$.
        
        === "C++"
            ```cpp
            // Return the continued fraction and minimal positive period
            //   of a quadratic irrational (x + y * sqrt(n)) / z.
            auto quadratic_irrational(int x, int y, int z, int n) {
              int p = x * z;
              int d = n * y * y * z * z;
              int q = z * z;
              int dd = (int)sqrt(n) * y * z;
              int i = 0;
              std::vector<int> a;
              std::unordered_map<size_t, int> used;
              while (!used.count(((1LL << 32) * p) | q)) {
                a.emplace_back((p + dd) / q);
                used[((1LL << 32) * p) | q] = i++;
                p = a.back() * q - p;
                q = (d - p * p) / q;
              }
              return std::make_pair(a, i - used[((1LL << 32) * p) | q]);
            }
            ```
        
        === "Python"
            ```py
            # Return the continued fraction and minimal positive period
            #   of a quadratic irrational (x + y * sqrt(n)) / z.
            def quadratic_irrational(x, y, z, n):
                p = x * z
                d = n * y * y * z * z
                q = z * z
                dd = floor(sqrt(n)) * y * z
                i = 0
                a = []
                used = dict()
                while (p, q) not in used:
                    a.append((p + dd) // q)
                    used[p, q] = i
                    p = a[-1] * q - p
                    q = (d - p * p) // q
                    i += 1
                return a, i - used[p, q]
        
            ```

???+ example "[Tavrida NU Akai Contest - Continued Fraction](https://timus.online/problem.aspx?space=1&num=1814)"
    Given $x$ and $k$, where $x$ is not a perfect square and $0\le k\le 10^9$, find the $k$-th convergent $x_k$ of $\sqrt{x}$.
    
    ??? note "Solution"
        First, use the algorithm above to solve for the period of $\sqrt{x}$, represent the period as a fractional linear transformation, and then use [Binary Exponentiation](../binary-exponentiation.md) to obtain the value of $x_k$. Of course, parts that have not entered the period or are less than one period need to be handled separately.
        
        === "C++"
            ```cpp
            #include <algorithm>
            #include <cmath>
            #include <iostream>
            #include <tuple>
            #include <unordered_map>
            #include <vector>
        
            // Return the continued fraction and minimal positive period
            //   of a quadratic irrational (x + y * sqrt(n)) / z.
            auto quadratic_irrational(int x, int y, int z, int n) {
              int p = x * z;
              int d = n * y * y * z * z;
              int q = z * z;
              int dd = (int)sqrt(n) * y * z;
              int i = 0;
              std::vector<int> a;
              std::unordered_map<size_t, int> used;
              while (!used.count(((1LL << 32) * p) | q)) {
                a.emplace_back((p + dd) / q);
                used[((1LL << 32) * p) | q] = i++;
                p = a.back() * q - p;
                q = (d - p * p) / q;
              }
              return std::make_pair(a, i - used[((1LL << 32) * p) | q]);
            }
        
            // Fractional Linear Transformation.
            struct FracLinearTrans {
              static constexpr int M = 1e9 + 7;
              int mat[4];
        
              FracLinearTrans(int a, int b, int c, int d) : mat{a, b, c, d} {}
        
              FracLinearTrans operator*(const FracLinearTrans& rhs) const {
                return FracLinearTrans(
                    ((long long)mat[0] * rhs.mat[0] + (long long)mat[1] * rhs.mat[2]) % M,
                    ((long long)mat[0] * rhs.mat[1] + (long long)mat[1] * rhs.mat[3]) % M,
                    ((long long)mat[2] * rhs.mat[0] + (long long)mat[3] * rhs.mat[2]) % M,
                    ((long long)mat[2] * rhs.mat[1] + (long long)mat[3] * rhs.mat[3]) % M);
              }
            };
        
            int main() {
              int x, k, L;
              std::cin >> x >> k;
              std::vector<int> a;
              std::tie(a, L) =
                  quadratic_irrational(0, 1, 1, x);  // L==a.size()-1 for sqrt(x)
              FracLinearTrans cyc(1, 0, 0, 1);
              for (int i = a.size() - 1; i; --i) {
                cyc = FracLinearTrans(a[i], 1, 1, 0) * cyc;
              }
              // 1/0=Inf.
              FracLinearTrans res(0, 1, 0, 0);
              // Tail terms.
              for (int i = k % L; i; --i) {
                res = FracLinearTrans(a[i], 1, 1, 0) * res;
              }
              // Binary exponentiation.
              for (int b = k / L; b; b >>= 1) {
                if (b & 1) res = cyc * res;
                cyc = cyc * cyc;
              }
              // First term.
              res = FracLinearTrans(a[0], 1, 1, 0) * res;
              printf("%d/%d", res.mat[1], res.mat[3]);
              return 0;
            }
            ```
        
        === "Python"
            ```py
            from math import sqrt, floor
        
        
            # Return the continued fraction and minimal positive period
            #   of a quadratic irrational (x + y * sqrt(n)) / z.
            def quadratic_irrational(x, y, z, n):
                p = x * z
                d = n * y * y * z * z
                q = z * z
                dd = floor(sqrt(n)) * y * z
                i = 0
                a = []
                used = dict()
                while (p, q) not in used:
                    a.append((p + dd) // q)
                    used[p, q] = i
                    p = a[-1] * q - p
                    q = (d - p * p) // q
                    i += 1
                return a, i - used[p, q]
        
        
            # Compose (A[0]*x + A[1]) / (A[2]*x + A[3]) and (B[0]*x + B[1]) / (B[2]*x + B[3])
            def combine(A, B):
                return [
                    t % mod
                    for t in [
                        A[0] * B[0] + A[1] * B[2],
                        A[0] * B[1] + A[1] * B[3],
                        A[2] * B[0] + A[3] * B[2],
                        A[2] * B[1] + A[3] * B[3],
                    ]
                ]
        
        
            # Binary exponentiation.
            def bpow(A, n):
                return (
                    [1, 0, 0, 1]
                    if not n
                    else combine(A, bpow(A, n - 1))
                    if n % 2
                    else bpow(combine(A, A), n // 2)
                )
        
        
            mod = 10**9 + 7
            x, k = map(int, input().split())
            a, T = quadratic_irrational(0, 1, 1, x)
        
            A = (1, 0, 0, 1)  # (x + 0) / (0*x + 1) = x
        
            # apply ak + 1/x = (ak*x+1)/(1x+0) to (Ax + B) / (Cx + D)
            for i in reversed(range(1, len(a))):
                A = combine([a[i], 1, 1, 0], A)
        
            C = (0, 1, 0, 0)  # = 1 / 0
            while k % T:
                i = k % T
                C = combine([a[i], 1, 1, 0], C)
                k -= 1
        
            C = combine(bpow(A, k // T), C)
            C = combine((a[0], 1, 1, 0), C)
            print(str(C[1]) + "/" + str(C[3]))
            ```

[^period-surd]: The length of the period of the continued fraction of $\sqrt{D}$ is $O(\sqrt{D}\log D)$.

### Purely Periodic Continued Fractions

The necessary and sufficient condition for a quadratic irrational to have a periodic continued fraction representation is well-known. This section discusses the necessary and sufficient condition for a real number to have a *purely* periodic continued fraction representation.

First, because a purely periodic continued fraction has a form similar to a finite continued fraction, we can perform a "reversal" operation. Similar to the reversal theorem, there is a definite relationship between the continued fraction representation obtained this way and the original one.

???+ note "Theorem (Galois)"
    For a purely periodic continued fraction
    
    $$
    x = \left[\overline{a_0,a_1,\ldots,a_{\ell}}\right],
    $$
    
    Let
    
    $$
    x' = \left[\overline{a_{\ell},\ldots,a_1,a_0}\right].
    $$
    
    Then $x$ and $x'$ are "reciprocal negative conjugates," meaning the negative of the reciprocal of the conjugate of $x$ is $x'$.
    
    ??? note "Proof"
        Since we do not require $\ell+1$ to be the minimal positive period, we may assume $\ell>0$. Using the reversal theorem, we know that
        
        $$
        \begin{aligned}
        \dfrac{p_\ell}{p_{\ell-1}} &= [a_\ell,\ldots,a_1,a_0] = \dfrac{p'_\ell}{q'_\ell},\\
        \dfrac{q_\ell}{q_{\ell-1}} &= [a_\ell,\ldots,a_1] = \dfrac{p'_{\ell-1}}{q'_{\ell-1}}.
        \end{aligned}
        $$
        
        Since both sides of the equation are irreducible fractions, we have
        
        $$
        p'_\ell = p_\ell,\ q'_\ell = p_{\ell-1},\ p'_{\ell-1}=q_\ell,\ q'_{\ell-1} = q_{\ell-1}.
        $$
        
        For a purely periodic continued fraction $x$, its $(\ell+1)$-th remainder is $x$ itself; therefore, we have
        
        $$
        x = \dfrac{xp_\ell+p_{\ell-1}}{xq_\ell+q_{\ell-1}}.
        $$
        
        Thus, it satisfies the quadratic equation
        
        $$
        q_\ell x^2+(q_{\ell-1}-p_\ell)x-p_{\ell-1} = 0.
        $$
        
        Similarly, $x'$ satisfies the quadratic equation
        
        $$
        q'_\ell(x')^2+(q'_{\ell-1}-p'_\ell)x'-p'_{\ell-1} = 0.
        $$
        
        Using the relationship between coefficients, this equation can be written as
        
        $$
        p_{\ell-1}(x')^2+(q_{\ell-1}-p_\ell)x'-q_\ell = 0.
        $$
        
        Let $y=-\dfrac{1}{x'}$. Then $x$ and $y$ satisfy the same equation. However, $x>0>y$, so they are not the same root but are conjugates of each other, which proves the proposition.

Galois used this observation to further provide the necessary and sufficient condition for a quadratic irrational to have a purely periodic continued fraction representation.

???+ note "Theorem (Galois)"
    A quadratic irrational $x$ can be represented as a purely periodic continued fraction if and only if $x>1$ and its conjugate satisfies $-1<x^*<0$.
    
    ??? note "Proof"
        If $x$ is a purely periodic continued fraction, then using the notation above, $a_0=a_{\ell+1}\ge 1$, so $x>1$. Also, because its reciprocal negative conjugate is also a periodic continued fraction, its conjugate $x^*$ satisfies $-\dfrac{1}{x^*}>1$, which implies $-1<x^*<0$. This proves that all purely periodic continued fractions satisfy this condition.
        
        Conversely, let $x$ be a quadratic irrational such that $x>1$ and $-1<x^*<0$. For the remainder $r_k$ of $x$, we have the recurrence relation
        
        $$
        r_k = a_k+\dfrac{1}{r_{k+1}}.
        $$
        
        Both sides of the equation are quadratic irrationals. Taking the conjugate, we get
        
        $$
        r_{k}^* = a_k+\dfrac{1}{r_{k+1}^*}.
        $$
        
        Using this recurrence, we can prove that $-1<r_{k}^*<0$ holds for all $k\ge 0$.
        
        First, for $k=0$, $-1<r_0^*=x^*<0$, which is obvious. For $k\ge 0$, from the definition of simple continued fractions and $x>1$, we know $a_k\ge 1$. Thus, assuming $-1<r_k^*<0$, we have
        
        $$
        -1<-\dfrac{1}{a_k}< r_{k+1}^* = \dfrac{1}{r_k^*-a_k} < -\dfrac{1}{1+a_k} < 0.
        $$
        
        This inductively proves that $-1<r_{k}^*<0$ holds for all $k\ge 0$. Therefore,
        
        $$
        a_k = -\dfrac{1}{r_{k+1}^*}+r_k^* = \left\lfloor-\dfrac{1}{r_{k+1}^*}\right\rfloor.
        $$
        
        Since a quadratic irrational must have a periodic continued fraction, there exists a positive integer $L$ and some sufficiently large $k$ such that $r_{k}=r_{k+L}$. However, at this point, we must also have
        
        $$
        a_{k-1} = \left\lfloor-\dfrac{1}{r_{k}^*}\right\rfloor = \left\lfloor-\dfrac{1}{r_{k+L}^*}\right\rfloor = a_{k+L-1}.
        $$
        
        Therefore,
        
        $$
        r_{k-1} = a_{k-1}+\dfrac{1}{r_k} = a_{k+L-1}+\dfrac{1}{r_{k+L}} = r_{k+L-1}.
        $$
        
        This implies that the smallest $k$ for which $r_{k}=r_{k+L}$ holds must be $0$. That is, $x$ can be represented as a purely periodic continued fraction.

Galois's theorem reveals the pattern of the continued fraction representation of pure quadratic surds—that is, quadratic irrationals of the form $\sqrt{r}$.

???+ note "Corollary"
    For a rational number $r>1$, if $\sqrt{r}$ is irrational, then
    
    $$
    \sqrt{r} = [\lfloor\sqrt{r}\rfloor,\overline{a_1,\ldots,a_{\ell},2\lfloor\sqrt{r}\rfloor}]
    $$
    
    and for any $1\le k\le\ell$, $a_k = a_{\ell+1-k}$.
    
    ??? note "Proof"
        For the quadratic irrational $\sqrt{r}$, since $\lfloor\sqrt{r}\rfloor+\sqrt{r}>1$ and $-1<\lfloor\sqrt{r}\rfloor-\sqrt{r}<0$, $\lfloor\sqrt{r}\rfloor+\sqrt{r}$ is a purely periodic continued fraction:
        
        $$
        \lfloor\sqrt{r}\rfloor+\sqrt{r} = [\overline{2\lfloor\sqrt{r}\rfloor,a_1,\ldots,a_\ell}].
        $$
        
        According to the theorem above, its reciprocal negative conjugate has the form
        
        $$
        \dfrac{1}{\sqrt{r}-\lfloor\sqrt{r}\rfloor} = [\overline{a_\ell,\ldots,a_1,2\lfloor\sqrt{r}\rfloor}].
        $$
        
        Using the basic properties of continued fractions, we know
        
        $$
        \sqrt{r}=\lfloor\sqrt{r}\rfloor+\dfrac{1}{\dfrac{1}{\sqrt{r}-\lfloor\sqrt{r}\rfloor}}=[\lfloor\sqrt{r}\rfloor,\overline{a_\ell,\ldots,a_1,2\lfloor\sqrt{r}\rfloor}].
        $$
        
        However, from the continued fraction representation of $\lfloor\sqrt{r}\rfloor+\sqrt{r}$, we have
        
        $$
        \sqrt{r} = -\lfloor\sqrt{r}\rfloor+\left(\lfloor\sqrt{r}\rfloor+\sqrt{r}\right) = [\lfloor\sqrt{r}\rfloor,\overline{a_1,\ldots,a_\ell,2\lfloor\sqrt{r}\rfloor}].
        $$
        
        Since the continued fraction representation of an irrational number is unique, comparing the intermediate coefficients shows that $a_k=a_{\ell+1-k}$ holds for all $1\le k\le\ell$.

??? example "Example: Continued fraction expansion of $\sqrt{74}$"
    The continued fraction of $\sqrt{74}$ can be calculated as follows: (This is for illustration; programmatic calculation should use the recursive algorithm mentioned earlier)
    
    $$
    \begin{aligned}
    \sqrt{74}&=8+(-8)+\sqrt{74}=\left[8,\frac{8+\sqrt{74}}{10}\right]\\
    &=\left[8,1+\frac{-2+\sqrt{74}}{10}\right]=\left[8,1,\frac{2+\sqrt{74}}{7}\right]\\
    &=\left[8,1,1+\frac{-5+\sqrt{74}}{7}\right]=\left[8,1,1,\frac{5+\sqrt{74}}{7}\right]\\
    &=\left[8,1,1,1+\frac{-2+\sqrt{74}}{7}\right]=\left[8,1,1,1,\frac{2+\sqrt{74}}{10}\right]\\
    &=\left[8,1,1,1,1+\frac{-8+\sqrt{74}}{10}\right]=\left[8,1,1,1,1,8+\sqrt{74}\right]\\
    &=\left[8,1,1,1,1,16+(-8)+\sqrt{74}\right]=\left[8,\overline{1,1,1,1,16}\right]
    \end{aligned}
    $$
    
    The remainders are:
    
    $$
    \begin{alignedat}{3}
    r_1&=\frac{8+\sqrt{74}}{10}&&=\left[\overline{1,1,1,1,16}\right]\\
    r_2&=\frac{2+\sqrt{74}}{7}&&=\left[\overline{1,1,1,16,1}\right]\\
    r_3&=\frac{5+\sqrt{74}}{7}&&=\left[\overline{1,1,16,1,1}\right]\\
    r_4&=\frac{2+\sqrt{74}}{10}&&=\left[\overline{1,16,1,1,1}\right]\\
    r_5&=8+\sqrt{74}&&=\left[\overline{16,1,1,1,1}\right]
    \end{alignedat}
    $$
    
    According to Galois's conclusion, the remainders $r_k$ and $r_{L+1-k}$ in the periodic part are reversed, thus they are reciprocal negative conjugates of each other. If the period length $L$ of $\sqrt{D}$ is odd, the middle term is its own reciprocal negative conjugate; if the period length $L$ is even, no such term exists. The discussion in the Pell Equation section will show that the parity of the period length determines whether the equation $x^2-Dy^2=-1$ has a solution.

The continued fraction expansion of the quadratic irrational $\sqrt{D}$ is mainly applied in solving [Pell Equations](./pell-equation.md).

## Example Problems

After mastering the basic concepts, it is necessary to study specific examples to understand how to apply continued fraction methods in competitive programming.

???+ example "Offline Convex Hull"
    Given $r=[a_0,a_1,\ldots,a_n]$, find the convex hull of the set of integer points $(x,y)$ satisfying $0\le x\le N$ and $0\le y\le rx$.
    
    ??? note "Solution"
        For the unbounded set $x\ge 0$, the upper convex hull is the line $y=rx$ itself. However, as shown in the figure below, if we also require $x\le N$, the upper convex hull will eventually deviate from the line.
        
        ![](./images/lattice-hull.svg)
        
        Starting from $(0,0)$, we can find all integer points of the upper convex hull from left to right. Suppose the last integer point found on the upper convex hull is $(x,y)$. We now need to find the next integer point $(x',y')$. The vertex $(x',y')$ is to the upper right of $(x,y)$. Let $(\Delta x,\Delta y)=(x'-x,y'-y)$ be the difference. Then, we must have
        
        $$
        0<\Delta x\le N-x,\ 0\le \Delta y\le r\Delta x.
        $$
        
        The second inequality holds because the condition $\Delta y>r\Delta x$ contradicts the fact that $(x,y)$ is already on the upper convex hull. Observing the conditions that $(\Delta x,\Delta y)$ must satisfy, for different points $(x,y)$, only the upper bound of $\Delta x$ changes. Therefore, as long as this subproblem can be solved, all integer points of the original problem can be found recursively.
        
        Furthermore, consider the solution to the subproblem. Compared to the original problem, the subproblem is equivalent to changing the upper bound of $x$ to $N'$ and finding the first integer point adjacent to the origin on the upper convex hull. Let the solution to the subproblem be $(q,p)$. Then $p$ and $q$ must be coprime (otherwise it is not the first point), and the slope $\dfrac{p}{q}$ of the line connecting it to the origin is the largest among all integer points below the line $y=rx$ with an abscissa not exceeding $N'$ (otherwise it would not be on the convex hull). Combining this with the [Geometric Interpretation](#geometric-interpretation) mentioned earlier, such a point $(x,y)$ must correspond to a lower intermediate fraction of $r$. Since lower intermediate fractions with larger denominators are closer to $r$, the solution $(q,p)$ to the subproblem corresponds to the lower intermediate fraction with the largest denominator not exceeding $N'$.
        
        In practice, there is no need to recompute such lower intermediate fractions for every subproblem. One should first compute all convergents, which provides a way to traverse all lower intermediate fractions. Then, traverse the lower intermediate fractions from largest denominator to smallest, attempting to add each to the previous integer point $(x,y)$ until it can no longer be added, before moving to the next lower intermediate fraction.
        
        There are some obvious optimizations here. First, for a lower intermediate fraction $(q,p)$, there must exist an odd $k$ and $0\le t<a_{k+1}$ such that $(q,p)=(q_{k-1},p_{k-1})+t(q_k,p_k)$. It suffices to find the largest $t$ such that $q_{k-1}+tq_k+x\le N$, i.e., $t=\left\lfloor\dfrac{N-q_{k-1}-x}{q_k}\right\rfloor$. There is no need to worry about $t$ going out of bounds, as the larger lower convergent $(q_{k+1},p_{k+1})$ has already been added. When determining the number of additions, simply calculate $\left\lfloor\dfrac{N-x}{q}\right\rfloor$ directly without trying them one by one.
        
        The complexity of the optimized algorithm is $O(n)$. Although there may be many integer points corresponding to lower intermediate fractions, very few actually become increments. It can be shown that in all lower intermediate fractions $(q,p)=(q_{k-1},p_{k-1})+t(q_k,p_k)$ with $0\le t<a_{k+1}$, at most two increments will appear. Suppose an increment does appear; then we must have $q_{k-1}\le N-x<q_{k+1}$. Let $t=\left\lfloor\dfrac{N-q_{k-1}-x}{q_k}\right\rfloor$. If $t=0$, then the increment is $\Delta x=q_{k-1}$, so after adding the increment, $N-x'<q_{k-1}$, and no new increments will appear in these lower intermediate fractions; if $t>0$, then after adding the increment, $N-x'=(N-q_{k-1}-x)\bmod q_k<q_k$, so even if new increments appear in the same segment of lower intermediate fractions, the next $t'$ must be $0$. Thus, at most two increments can appear in such a segment. This shows the total time complexity is $O(n)$.
        
        === "C++"
            ```cpp
            // Find [ah, ph, qh] such that points r[i]=(ph[i], qh[i]) constitute
            // upper convex hull of lattice points on 0 <= x <= N and 0 <= y <= r * x,
            // where r = [a0, a1, a2, ...] and there are ah[i]-1 integer points on the
            // segment between r[i] and r[i+1].
            auto hull(std::vector<int> a, int N) {
              std::vector<int> p, q;
              std::tie(p, q) = convergents(a);
              int t = N / q.back();
              std::vector<int> ah = {t};
              std::vector<int> ph = {0, t * p.back()};
              std::vector<int> qh = {0, t * q.back()};
        
              for (int i = q.size() - 1; i; --i) {
                if (i % 2) {
                  while (qh.back() + q[i - 1] <= N) {
                    t = (N - qh.back() - q[i - 1]) / q[i];
                    int dp = p[i - 1] + t * p[i];
                    int dq = q[i - 1] + t * q[i];
                    int k = (N - qh.back()) / dq;
                    ah.push_back(k);
                    ph.push_back(ph.back() + k * dp);
                    qh.push_back(qh.back() + k * dq);
                  }
                }
              }
              return make_tuple(ah, ph, qh);
            }
            ```
        
        === "Python"
            ```py
            # Find [ah, ph, qh] such that points r[i]=(ph[i], qh[i]) constitute
            # upper convex hull of lattice points on 0 <= x <= N and 0 <= y <= r * x,
            # where r = [a0, a1, a2, ...] and there are ah[i]-1 integer points on the
            # segment between r[i] and r[i+1].
            def hull(a, N):
                p, q = convergents(a)
                t = N // q[-1]
                ah = [t]
                ph = [0, t * p[-1]]
                qh = [0, t * q[-1]]
                for i in reversed(range(len(q))):
                    if i % 2 == 1:
                        while qh[-1] + q[i - 1] <= N:
                            t = (N - qh[-1] - q[i - 1]) // q[i]
                            dp = p[i - 1] + t * p[i]
                            dq = q[i - 1] + t * q[i]
                            k = (N - qh[-1]) // dq
                            ah.append(k)
                            ph.append(ph[-1] + k * dp)
                            qh.append(qh[-1] + k * dq)
                return ah, ph, qh
        
            ```

???+ example "[Timus - Crime and Punishment](https://timus.online/problem.aspx?space=1&num=1430)"
    Given positive integers $A,B,N \le 2\times 10^9$, find $x,y\ge 0$ such that $Ax+By\le N$ and $Ax+By$ is as large as possible.
    
    ??? note "Solution"
        This problem has an $O(\sqrt N)$ solution: assume $A\ge B$; since $A(B+x)+By=Ax+B(A+y)$, we only need to search for the answer in $x\le\min\{N/A, B\}$. This is sufficient to pass the problem. However, if the continued fraction method is applied, the time complexity can be reduced to $O(\log N)$.
        
        For convenience, first change the sign of $x$ via the substitution $x\mapsto\left\lfloor N/A\right\rfloor-x$. Let $C=N\bmod A$ and $M=\left\lfloor N/A\right\rfloor$. The original problem is transformed into finding the optimal $(x,y)$ such that $By-Ax$ is maximized under $0\le x\le M$ and $By-Ax\le C$. For each fixed $x$, the optimal $y$ is $\left\lfloor\dfrac{Ax+C}{B}\right\rfloor$.
        
        This problem has a similar solution to the previous one. However, instead of using lower intermediate fractions to deviate from a line, this problem requires using upper intermediate fractions to approach a line. Specifically, the value $C-(By-Ax)$ is proportional to the distance of the point $(x,y)$ from the line $By-Ax=C$. Maximizing $By-Ax$ is equivalent to minimizing this distance. The algorithm aims to find the feasible integer point closest to the line $By-Ax=C$ from below. The strategy is to start from the leftmost point and search along the upper convex hull of these integer points, gradually reducing the distance to the line until the optimal solution is obtained.
        
        In the $(x,y)$ coordinate system, the algorithm starts from $(0,\lfloor C/B\rfloor)$ and recursively finds and adds the optimal increment $(\Delta x,\Delta y)$, ensuring that the added point is closer to the line $By-Ax=C$ than before, without crossing to the other side of the line or making the abscissa greater than $M$. Let the current point be $(x,y)$; the increment $(\Delta x,\Delta y)$ satisfies:
        
        $$
        0<B\Delta y-A\Delta x\le C-(By-Ax),\ 0<\Delta x\le M-x.
        $$
        
        Following the strategy of searching along the lower convex hull, we only need to find the point with the smallest $\Delta x$ among those satisfying these conditions. Rewriting the first inequality:
        
        $$
        \Delta y \le \dfrac{A}{B}\Delta x+\dfrac{C-(By-Ax)}{B}.
        $$
        
        Combining this with the [Geometric Interpretation](#geometric-interpretation), as long as the constant term on the right is less than $1$, the point $(\Delta x,\Delta y)$ with the smallest abscissa satisfying this inequality must correspond to an upper intermediate fraction. This is because it is the best approximation from above to a real number among all fractions with denominators not exceeding its own. After each increment, the upper bound for $\Delta y$ becomes tighter, requiring the consideration of upper intermediate fractions with larger denominators.
        
        Following the logic of the previous example, consider all upper intermediate fractions with increasing denominators. If an upper intermediate fraction is found that does not violate the bounds for $x$ or $y$, add it and update the bounds. When all feasible upper intermediate fractions have been added, the optimal solution is obtained. Similar to the previous example, the complexity of this algorithm is $O(\log\min\{A,B\})$.
        
        === "C++"
            ```cpp
            // Find (x, y) such that y = (A*x+B)/C,
            // such that Cy - Ax is max and 0 <= x <= N.
            auto closest(int A, int B, int C, int N) {
              // y <= (A*x + B)/C <=> diff(x, y) <= B
              auto diff = [&](int x, int y) -> int { return C * y - A * x; };
              std::vector<int> p, q;
              std::tie(p, q) = convergents(fraction(A, C));
              int qh = 0, ph = B / C;
              for (int i = 2; i < q.size() - 1; ++i) {
                if (i % 2 == 0) {
                  while (diff(qh + q[i + 1], ph + p[i + 1]) <= B) {
                    int t = 1 + (diff(qh + q[i - 1], ph + p[i - 1]) - B - 1) /
                                    (-diff(q[i], p[i]));
                    int dp = p[i - 1] + t * p[i];
                    int dq = q[i - 1] + t * q[i];
                    int k = (N - qh) / dq;
                    if (k == 0) {
                      return std::make_pair(qh, ph);
                    }
                    if (diff(dq, dp) != 0) {
                      k = std::min(k, (B - diff(qh, ph)) / diff(dq, dp));
                    }
                    qh += k * dq;
                    ph += k * dp;
                  }
                }
              }
              return std::make_pair(qh, ph);
            }
        
            auto solve(int A, int B, int N) {
              int x, y;
              std::tie(x, y) = closest(A, N % A, B, N / A);
              return std::make_pair(N / A - x, y);
            }
            ```
        
        === "Python"
            ```py
            # Find (x, y) such that y = (A*x+B) // C,
            # such that Cy - Ax is max and 0 <= x <= N.
            def closest(A, B, C, N):
                # y <= (A*x + B)/C <=> diff(x, y) <= B
                def diff(x, y):
                    return C * y - A * x
        
                p, q = convergents(fraction(A, C))
                qh, ph = 0, B // C
                for i in range(2, len(q) - 1):
                    if i % 2 == 0:
                        while diff(qh + q[i + 1], ph + p[i + 1]) <= B:
                            t = 1 + (diff(qh + q[i - 1], ph + p[i - 1]) - B - 1) // (
                                -diff(q[i], p[i])
                            )
                            dp = p[i - 1] + t * p[i]
                            dq = q[i - 1] + t * q[i]
                            k = (N - qh) // dq
                            if k == 0:
                                return qh, ph
                            if diff(dq, dp) != 0:
                                k = min(k, (B - diff(qh, ph)) // diff(dq, dp))
                            qh, ph = qh + k * dq, ph + k * dp
                return qh, ph
        
        
            def solve(A, B, N):
                x, y = closest(A, N % A, B, N // A)
                return N // A - x, y
        
            ```

???+ example "[June Challenge 2017 - Euler Sum](https://www.codechef.com/problems/ES)"
    Calculate $\sum\limits_{x=1}^N \lfloor \mathrm{e}x \rfloor$, where $\mathrm{e}$ is the base of the natural logarithm.
    
    Hint: $\mathrm{e} = [2,1,2,1,1,4,1,1,6,1,\ldots,1,2n,1, \ldots]$.[^continued-fraction-of-e]
    
    ??? note "Solution"
        This sum is equal to the number of integer points in the set $\{(x,y):1\le x\le N,1\le y\le\mathrm{e}x\}$. After constructing the convex hull of integer points under the line $y=\mathrm{e}x$, one can use [Pick's Theorem](../../geometry/pick.md) to calculate the number of integer points. The time complexity is $O(\log N)$.
        
        The original problem requires $N \le 10^{4000}$. The C++ code here is for illustration only and does not implement a high-precision arithmetic class.
        
        === "C++"
            ```cpp
            // Find sum of floor(k * x) for k in [1, N] and x = [a0; a1, a2, ...]
            int sum_floor(std::vector<int> a, int N) {
              N++;
              std::vector<int> ah, ph, qh;
              std::tie(ah, ph, qh) = hull(a, N);
        
              // The number of lattice points within a vertical right trapezoid
              // on points (0; 0) - (0; y1) - (dx; y2) - (dx; 0) that has
              // a+1 integer points on the segment (0; y1) - (dx; y2).
              auto picks = [](int y1, int y2, int dx, int a) -> int {
                int b = y1 + y2 + a + dx;
                int A = (y1 + y2) * dx;
                return (A + b) / 2 - y2;  // = (A - b + 2) // 2 + b - (y2 + 1)
              };
        
              int ans = 0;
              for (size_t i = 1; i < qh.size(); i++) {
                ans += picks(ph[i - 1], ph[i], qh[i] - qh[i - 1], ah[i - 1]);
              }
              return ans - N;
            }
            ```
        
        === "Python"
            ```py
            # Find sum of floor(k * x) for k in [1, N] and x = [a0; a1, a2, ...].
            def sum_floor(a, N):
                N += 1
                ah, ph, qh = hull(a, N)
        
                # The number of lattice points within a vertical right trapezoid
                # on points (0; 0) - (0; y1) - (dx; y2) - (dx; 0) that has
                # a+1 integer points on the segment (0; y1) - (dx; y2) but with
                # the number of points on the vertical right line excluded.
                def picks(y1, y2, dx, a):
                    b = y1 + y2 + a + dx
                    A = (y1 + y2) * dx
                    return (A + b) // 2 - y2  # = (A - b + 2) // 2 + b - (y2 + 1)
        
                ans = 0
                for i in range(1, len(qh)):
                    ans += picks(ph[i - 1], ph[i], qh[i] - qh[i - 1], ah[i - 1])
                return ans - N
        
            ```

???+ example "[NAIPC 2019 - It's a Mod, Mod, Mod, Mod World](https://open.kattis.com/problems/itsamodmodmodmodworld)"
    Given positive integers $p,q,n$, calculate $\sum\limits_{i=1}^n [pi \bmod q]$.
    
    ??? note "Solution"
        Since the sum can be transformed into
        
        $$
        \sum_{i=1}^n [pi \bmod q] 
        =\sum_{i=1}^n\left(pi - q\left\lfloor\dfrac{pi}{q}\right\rfloor\right) = \dfrac{pn(n+1)}{2} - q\sum_{i=1}^n\left\lfloor\dfrac{p}{q}i\right\rfloor,
        $$
        
        This problem can be converted to the previous one by replacing $\mathrm{e}$ with $\dfrac{p}{q}$. The time complexity for a single query is $O(\log\min\{p,q\})$.
        
        === "C++"
            ```cpp
            int solve(int p, int q, int n) {
              return p * n * (n + 1) / 2 - q * sum_floor(fraction(p, q), n);
            }
            ```
        
        === "Python"
            ```py
            def solve(p, q, N):
                return p * N * (N + 1) // 2 - q * sum_floor(fraction(p, q), N)
        
            ```

???+ example "[Library Checker - Sum of Floor of Linear](https://judge.yosupo.jp/problem/sum_of_floor_of_linear)"
    Given positive integers $N, M, A, B$, calculate the value of $\displaystyle\sum_{i=0}^{N-1} \left\lfloor \dfrac{A \cdot i + B}{M} \right\rfloor$.
    
    ??? note "Solution"
        This is the most complex problem encountered so far. It can be solved using the [Euclidean-like algorithm](./euclidean.md). Here, we provide an algorithm based on continued fractions, which has a time complexity of $O(\log\min\{A, M\})$.
        
        We can construct the convex hull of all integer points $(x, y)$ such that $0 \le x < N$ and $y < \dfrac{Ax+B}{M}$, and then use Pick's Theorem to count the number of integer points. The case where $B=0$ has already been solved. For the general case, it can be divided into two steps. First, we gradually approach the line by adding intermediate fractions (the second example), until we find the point closest to the line, and then we gradually move away from the line by adding lower intermediate fractions (the first example).
        
        === "C++"
            ```cpp
            // Find convex hull of lattice (x, y) such that C*y <= A*x+B.
            auto hull(int A, int B, int C, int N) {
              auto diff = [&](int x, int y) -> int { return C * y - A * x; };
              auto a = fraction(A, C);
              std::vector<int> p, q;
              std::tie(p, q) = convergents(a);
              std::vector<int> ah(0), ph(1, B / C), qh(1, 0);
              auto insert = [&](int dq, int dp) -> void {
                int k = (N - qh.back()) / dq;
                if (diff(dq, dp) > 0) {
                  k = std::min((int)k, (B - diff(qh.back(), ph.back())) / diff(dq, dp));
                }
                ah.emplace_back(k);
                qh.emplace_back(qh.back() + k * dq);
                ph.emplace_back(ph.back() + k * dp);
              };
              for (int i = 1; i < q.size() - 1; ++i) {
                if (i % 2 == 0) {
                  while (diff(qh.back() + q[i + 1], ph.back() + p[i + 1]) <= B) {
                    int t = (B - diff(qh.back() + q[i + 1], ph.back() + p[i + 1])) /
                            (-diff(q[i], p[i]));
                    int dp = p[i + 1] - t * p[i];
                    int dq = q[i + 1] - t * q[i];
                    if (dq < 0 || qh.back() + dq > N) break;
                    insert(dq, dp);
                  }
                }
              }
              insert(q.back(), p.back());
              for (int i = q.size() - 1; i; --i) {
                if (i % 2 == 1) {
                  while (qh.back() + q[i - 1] <= N) {
                    int t = (N - qh.back() - q[i - 1]) / q[i];
                    int dp = p[i - 1] + t * p[i];
                    int dq = q[i - 1] + t * q[i];
                    insert(dq, dp);
                  }
                }
              }
              return std::make_tuple(ah, ph, qh);
            }
        
            // Sum of floor (Ax+B)/M from 0 to N-1.
            auto solve(int N, int M, int A, int B) {
              std::vector<int> ah, ph, qh;
              std::tie(ah, ph, qh) = hull(A, B, M, N);
              // The number of lattice points within a vertical right trapezoid
              // on points (0; 0) - (0; y1) - (dx; y2) - (dx; 0) that has
              // a+1 integer points on the segment (0; y1) - (dx; y2) but with
              // the number of points on the vertical right line excluded.
              auto picks = [&](int y1, int y2, int dx, int a) -> int {
                int b = y1 + y2 + a + dx;
                int A = (y1 + y2) * dx;
                return (A + b) / 2 - y2;  // = (A - b + 2) // 2 + b - (y2 + 1)
              };
              int ans = 0;
              for (int i = 1; i < qh.size(); ++i) {
                ans += picks(ph[i - 1], ph[i], qh[i] - qh[i - 1], ah[i - 1]);
              }
              return ans - N;
            }
            ```
        
        === "Python"
            ```py
            # Find convex hull of lattice (x, y) such that C*y <= A*x+B.
            def hull(A, B, C, N):
                def diff(x, y):
                    return C * y - A * x
        
                a = fraction(A, C)
                p, q = convergents(a)
                ah = []
                ph = [B // C]
                qh = [0]
        
                def insert(dq, dp):
                    k = (N - qh[-1]) // dq
                    if diff(dq, dp) > 0:
                        k = min(k, (B - diff(qh[-1], ph[-1])) // diff(dq, dp))
                    ah.append(k)
                    qh.append(qh[-1] + k * dq)
                    ph.append(ph[-1] + k * dp)
        
                for i in range(1, len(q) - 1):
                    if i % 2 == 0:
                        while diff(qh[-1] + q[i + 1], ph[-1] + p[i + 1]) <= B:
                            t = (B - diff(qh[-1] + q[i + 1], ph[-1] + p[i + 1])) // (
                                -diff(q[i], p[i])
                            )
                            dp = p[i + 1] - t * p[i]
                            dq = q[i + 1] - t * q[i]
                            if dq < 0 or qh[-1] + dq > N:
                                break
                            insert(dq, dp)
        
                insert(q[-1], p[-1])
        
                for i in reversed(range(len(q))):
                    if i % 2 == 1:
                        while qh[-1] + q[i - 1] <= N:
                            t = (N - qh[-1] - q[i - 1]) // q[i]
                            dp = p[i - 1] + t * p[i]
                            dq = q[i - 1] + t * q[i]
                            insert(dq, dp)
                return ah, ph, qh
        
        
            def solve(N, M, A, B):
                ah, ph, qh = hull(A, B, M, N)
        
                # The number of lattice points within a vertical right trapezoid
                # on points (0; 0) - (0; y1) - (dx; y2) - (dx; 0) that has
                # a+1 integer points on the segment (0; y1) - (dx; y2) but with
                # the number of points on the vertical right line excluded.
                def picks(y1, y2, dx, a):
                    b = y1 + y2 + a + dx
                    A = (y1 + y2) * dx
                    return (A + b) // 2 - y2  # = (A - b + 2) // 2 + b - (y2 + 1)
        
                ans = 0
                for i in range(1, len(qh)):
                    ans += picks(ph[i - 1], ph[i], qh[i] - qh[i - 1], ah[i - 1])
                return ans - N
        
            ```

???+ example "[OKC 2 - From Modular to Rational](https://codeforces.com/gym/102354/problem/I)"
    There is an unknown rational number $\dfrac{p}{q}$ with $1\le p, q\le 10^9$. You can query the value of $pq^{-1}$ modulo some prime $m \in [10^9, 10^{12}]$. Determine the values of $p$ and $q$ in no more than ten queries.
    
    This problem is equivalent to finding $x \in [1, n]$ that minimizes $rx \bmod m$, where $r$ is the result of $pq^{-1} \bmod m$ and $n=10^9$.
    
    ??? note "Solution"
        According to the [Chinese Remainder Theorem](./crt.md), querying the result modulo multiple primes is equivalent to querying the result modulo the product of these primes. Therefore, this problem can be viewed as querying a fraction modulo a sufficiently large modulus $m$, and we are required to determine the numerator and denominator of the fraction.
        
        For a given modulus $m$, the pair $(p, q)$ satisfying $qr \equiv p \pmod m$ may not be unique. Suppose $(p_1, q_1)$ and $(p_2, q_2)$ both satisfy this equation; then we must have $(p_1q_2 - p_2q_1)r \equiv 0 \pmod m$. From the construction of $r$, we know that $r$ is coprime to $m$, so $p_1q_2 - p_2q_1 \equiv 0 \pmod m$, which means $m \mid (p_1q_2 - p_2q_1)$. If $p_1q_2 - p_2q_1$ is non-zero, its absolute value is at least $m$. The problem restricts $p, q \in [1, 10^9]$, which implies this difference should not exceed $10^{18}$. Therefore, choosing $m > 10^{18}$ guarantees that the $(p, q)$ found is unique.
        
        The problem now reduces to: given modulus $m$ and remainder $r$, find a pair of positive integers $(p, q)$ with $q \le n$ such that $qr \equiv p \pmod m$. Given that the solution is unique, we simply need to find the $q \in [1, n]$ that minimizes $qr \bmod m$, because there is exactly one $q$ such that the remainder is at most $n$. This is exactly the equivalent formulation mentioned earlier.
        
        In the $(q, k)$ coordinate plane, this is equivalent to finding the integer point closest to and below the line $qr - km = 0$ for $q \in [1, n]$, because the remainder $qr \bmod m$ is proportional to the distance between the integer point and the line. Combining this with the [Geometric Interpretation](#geometric-interpretation) mentioned earlier, such an integer point must correspond to some lower intermediate fraction of the rational number $\dfrac{r}{m}$. The algorithm complexity is $O(\log\min\{r, m\})$.
        
        === "C++"
            ```cpp
            // Find Q that minimizes Q*r mod m for 1 <= k <= n < m.
            int mod_min(int r, int n, int m) {
              auto a = fraction(r, m);
              std::vector<int> p, q;
              std::tie(p, q) = convergents(a);
              for (int i = 2; i < q.size(); ++i) {
                if (i % 2 == 1 && (i + 1 == q.size() || q[i + 1] > n)) {
                  int t = (n - q[i - 1]) / q[i];
                  return q[i - 1] + t * q[i];
                }
              }
              return 0;
            }
            ```
        
        === "Python"
            ```py
            # Find Q that minimizes Q*r mod m for 1 <= k <= n < m.
            def mod_min(r, n, m):
                a = fraction(r, m)
                p, q = convergents(a)
                for i in range(2, len(q)):
                    if i % 2 == 1 and (i + 1 == len(q) or q[i + 1] > n):
                        t = (n - q[i - 1]) // q[i]
                        return q[i - 1] + t * q[i]
                return 0
        
            ```

## Practice Problems

- [UVa OJ - Continued Fractions](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=775)
- [ProjectEuler+ #64: Odd period square roots](https://www.hackerrank.com/contests/projecteuler/challenges/euler064/problem)
- [LibreOJ NOI Round #2 - Lone Ranger](https://loj.ac/p/573)
- [Codeforces Round #184 (Div. 2) - Continued Fractions](https://codeforces.com/contest/305/problem/B)
- [Codeforces Round #201 (Div. 1) - Doodle Jump](https://codeforces.com/contest/346/problem/E)
- [Codeforces Round #325 (Div. 1) - Alice, Bob, Oranges and Apples](https://codeforces.com/contest/585/problem/C)
- [POJ Founder Monthly Contest 2008.03.16 - A Modular Arithmetic Challenge](http://poj.org/problem?id=3530)
- [2019 Multi-University Training Contest 5 - fraction](http://acm.hdu.edu.cn/showproblem.php?pid=6624)
- [SnackDown 2019 Elimination Round - Election Bait](https://www.codechef.com/SNCKEL19/problems/EBAIT)
- [Luogu P5179. Fraction](https://www.luogu.com.cn/problem/P5179)
- [Luogu P7739. [NOI2021] Password Box](https://www.luogu.com.cn/problem/P7739)

## References and Further Reading

- Hardy, G. H., Wright, E. M., Heath-Brown, R., & Silverman, J. (2008). An Introduction to the Theory of Numbers. Oxford Mathematics.
- Zhu Yaochen, Wang Lianxiang, "Introduction to Diophantine Approximation"
- [FatFish's Blog - Introduction to Continued Fractions](https://chaoli.club/index.php/2756)
- [Simple continued fraction - Wikipedia](https://en.wikipedia.org/wiki/Simple_continued_fraction)
- [Periodic continued fraction - Wikipedia](https://en.wikipedia.org/wiki/Periodic_continued_fraction)
- [Gosper's original notes on continued fraction arithmetic algorithms](https://perl.plover.com/yak/cftalk/INFO/gosper.txt)
- [Understanding Bill Gosper's continued fraction arithmetic (implemented in Python)](https://hsinhaoyu.github.io/cont_frac/)

**The main content of this page is translated from the blog post [Continued fractions](https://cp-algorithms.com/algebra/continued-fractions.html), licensed under CC-BY-SA 4.0, with modifications.**

[^one-representation]: The natural number $1$ only has non-standard representations: $1=[1]=[0, 1]$.

[^continuant]: The translation is from "Concrete Mathematics", Section 6.7, translated by Zhang Mingyao and Zhang Fan.

[^heilbronn]: [H. Heilbronn, On the Average Length of a Class of Finite Continued Fractions, 1969.](https://link.springer.com/chapter/10.1007/978-1-4615-4819-5_7)

[^sqrt5]: In this case, one cannot assume that the irreducible fraction $\dfrac{p}{q}$ must be a convergent, although Legendre's Theorem shows that $\dfrac{p}{q}$ must indeed be some convergent. For the case of convergents, one can prove it by starting from the error of the convergent approximating the real number.

[^semi-range]: Different literature may handle whether the range of $t$ here includes the endpoints differently.

[^semiconvergent]: When $t=0$, it should be understood as a formal continued fraction, equivalent to truncating to the second-to-last term of the continued fraction.

[^nose-stretching]: This term is not a professional term. It may be translated from the Russian literature [ЦЕПНЫЕ ДРОБИ](https://old.mccme.ru/free-books/mmmf-lectures/book.14-full.pdf), in the section "Алгоритм «вытягивания носов»".

[^pgl2]: These properties show that the group of all fractional linear transformations is isomorphic to the [Projective Linear Group](https://en.wikipedia.org/wiki/Projective_linear_group) $PGL_2(\mathbf R)$.

[^period-surd]: For the proof, see the references on the [Wikipedia page](https://en.wikipedia.org/wiki/Periodic_continued_fraction#Length_of_the_repeating_block).

[^continued-fraction-of-e]: For the proof of the continued fraction expansion of the base of the natural logarithm $\mathrm{e}$, refer to [here](https://proofwiki.org/wiki/Continued_Fraction_Expansion_of_Euler%27s_Number).
