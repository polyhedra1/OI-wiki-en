The symbolic method is a technique that quickly translates combinatorial objects into generating functions. We will consider specific operations defined on sets and then derive the corresponding generating function operations.

We call a combinatorial class (or simply a class) $(\mathcal{A}, \lvert \cdot \rvert)$, where $\mathcal{A}$ is a set of combinatorial objects, and the function $\lvert \cdot \rvert$ maps each combinatorial object to a non-negative integer, generally called the size function. Note that this non-negative integer must be finite. For example, for strings over the alphabet $\lbrace 0, 1\rbrace$, the length of the string can be set as its size function; for trees or graphs, the number of nodes can be set as their size function. Note that this is not absolute; the size function of certain specific nodes may also be set to $0$, etc.

This article is based on a simplification of Chapter 1 of *Analytic Combinatorics*.

## Unlabeled Systems

In unlabeled systems, Ordinary Generating Functions (OGFs) are used. For a set $\mathcal{A}$, its corresponding OGF is denoted as

$$
A(z)=\sum_{\alpha\in\mathcal{A}}z^{\lvert \alpha \rvert}=\sum_{n\geq 0}a_nz^n
$$

We adopt the convention of using the same set of letters to represent generating functions corresponding to the same class. For example, we use $a_n$ to denote $\lbrack z^n\rbrack A(z)$ (the coefficient of $z^n$ in $A(z)$), and $\mathcal{A}_n$ to denote the subset of $\mathcal{A}$ containing objects of size $n$ (so $a_n=\operatorname{card}(\mathcal{A}_n)$, where $\operatorname{card}$ denotes cardinality).

Admissibility will not be discussed in this article; readers may refer to literature for details.

Next, two special combinatorial classes and combinatorial objects will be introduced:

-   Let $\epsilon$ be the neutral object and $\mathcal{E}=\lbrace \epsilon \rbrace$ be the neutral class. The size of the neutral object is $0$, and the OGF of the neutral class is $E(z)=1$.
-   Let $\circ$ or $\bullet$ be the atom object and $\mathcal{Z}_{\circ}=\lbrace \circ\rbrace$ or $\mathcal{Z}_{\bullet}=\lbrace \bullet\rbrace$ (or simply abbreviated as $\mathcal{Z}$) be the atom class. The size of the atom object is $1$, and the OGF of the atom class is $Z(z)=z$.

For two combinatorial classes $\mathcal{A}$ and $\mathcal{B}$, if they are isomorphic in a combinatorial sense, we write $\mathcal{A}=\mathcal{B}$ or $\mathcal{A}\cong\mathcal{B}$, but use the latter notation only when the isomorphism is non-trivial.

We have

$$
\mathcal{A}\cong\mathcal{E}\times \mathcal{A}\cong\mathcal{A}\times\mathcal{E}
$$

where $\times$ is a binary operation representing the Cartesian product of sets.

### (Disjoint) Union Construction of Sets

The union of classes $\mathcal{A}$ and $\mathcal{B}$ is denoted as

$$
\mathcal{A}+\mathcal{B}=(\mathcal{E}_{1}\times\mathcal{A})+(\mathcal{E}_2\times\mathcal{B})
$$

This definition does not violate the requirement in set theory that sets must be disjoint. We can imagine coloring the objects in $\mathcal{A}$ red and the objects in $\mathcal{B}$ blue.

The corresponding OGF is

$$
A(z)+B(z)
$$

Considering

$$
A(z)+B(z)=\sum _ {\alpha\in\mathcal{A}}z^{\lvert \alpha\rvert} + \sum _ {\beta\in\mathcal{B}}z^{\lvert \beta\rvert}=\sum_{n\geq 0}(a_n+b_n)z^n
$$

which corresponds to the addition of formal power series.

### Cartesian Product Construction of Sets

The Cartesian product of classes $\mathcal{A}$ and $\mathcal{B}$ is denoted as

$$
\mathcal{A}\times \mathcal{B}=\left\lbrace (\alpha, \beta)\mid \alpha \in \mathcal{A},\beta\in\mathcal{B}\right\rbrace
$$

The corresponding OGF is

$$
A(z)\cdot B(z)
$$

We define the size of $(\alpha, \beta)$ to be the sum of the sizes of its constituent parts, so it is obvious that

$$
\gamma =(\alpha_1,\alpha_2,\dots ,\alpha_n)\implies \lvert \gamma\rvert =\lvert \alpha_1\rvert +\lvert \alpha_2\rvert +\cdots +\lvert \alpha_n\rvert
$$

Therefore,

$$
A(z)\cdot B(z)=\left(\sum _ {\alpha\in\mathcal{A}}z^{\lvert \alpha\rvert}\right)\left(\sum _ {\beta\in\mathcal{B}}z^{\lvert \beta\rvert}\right)=\sum _ {(\alpha, \beta)\in(\mathcal{A}\times \mathcal{B})}z^{\lvert \alpha\rvert +\lvert \beta\rvert}=\sum_{n\geq 0}\sum_{i+j=n}a_ib_jz^n
$$

which corresponds to the multiplication of formal power series.

### Sequence Construction of Sets

The Sequence construction generates all possible combinations.

???+ note "Example"
    $$
    \begin{aligned}
    \operatorname{SEQ}(\lbrace a\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a\rbrace +\lbrace (a,a)\rbrace +\lbrace (a,a,a)\rbrace +\cdots\\
    \operatorname{SEQ}(\lbrace a,b\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a,b\rbrace +\lbrace (a,b)\rbrace + \lbrace(b,a)\rbrace +\lbrace (a,a)\rbrace +\lbrace (b,b)\rbrace\\
    &+\lbrace (a,b,a)\rbrace +\lbrace (a,b,b)\rbrace +\lbrace (a,a,b)\rbrace\\
    &+\lbrace (b,b,a)\rbrace +\lbrace (b,a,b)\rbrace +\lbrace (b,b,b)\rbrace +\lbrace (a,a,a)\rbrace +\lbrace (b,a,a)\rbrace\\
    &+\cdots
    \end{aligned}
    $$
    
    As can be seen, the above construction generates elements like $\lbrace (a,b)\rbrace, \lbrace (b,a)\rbrace$ whose constituent parts have different orders. It can be considered that the Sequence construction generates ordered combinations.

We define

$$
\operatorname{SEQ}(\mathcal{A})=\mathcal{E}+\mathcal{A}+(\mathcal{A}\times \mathcal{A})+(\mathcal{A}\times \mathcal{A}\times \mathcal{A})+\cdots
$$

with the requirement $\mathcal{A}_0=\varnothing$, which means there are no objects of size $0$ in $\mathcal{A}$.

The corresponding OGF is

$$
Q(A(z))=1+A(z)+A(z)^2+A(z)^3+\cdots =\frac{1}{1-A(z)}
$$

where $Q$ is the Pólya quasi-inversion.

???+ note "Example: Ordered Rooted Tree"
    Ordered rooted trees can be defined using the Sequence construction, i.e., rooted trees where the order among children is meaningful. Let this combinatorial class be $\mathcal{T}$. A tree consists of a root node and a Sequence of trees, namely
    
    $$
    \mathcal{T}=\lbrace \bullet\rbrace\times\operatorname{SEQ}(\mathcal{T})
    $$
    
    The corresponding OGF is
    
    $$
    T(z)=\frac{z}{1-T(z)}
    $$
    
    The first few coefficients are `0 1 1 2 5 14 42 132 429 1430 4862 16796`. Ignoring the constant term, this gives OEIS [A000108](http://oeis.org/A000108).

### Multiset Construction of Sets

The Multiset construction generates all possible combinations without distinguishing the order among constituent elements.

???+ note "Example"
    $$
    \begin{aligned}
    \operatorname{MSET}(\lbrace a\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a\rbrace +\lbrace (a,a)\rbrace +\lbrace (a,a,a)\rbrace +\cdots\\
    \operatorname{MSET}(\lbrace a,b\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a\rbrace +\lbrace (a,a)\rbrace +\lbrace (a,a,a)\rbrace +\cdots\\
    &+\lbrace b\rbrace +\lbrace (a,b)\rbrace +\lbrace (a,a,b)\rbrace +\cdots \\
    &+\lbrace (b,b)\rbrace + \lbrace (a,b,b)\rbrace +\lbrace (a,a,b,b)\rbrace + \cdots\\
    &+\cdots
    \end{aligned}
    $$
    
    Notice that $\lbrace (b,a)\rbrace, \lbrace (a,b,a)\rbrace$ appear in $\operatorname{SEQ}(\lbrace a,b\rbrace)$, but do not appear in $\operatorname{MSET}(\lbrace a,b\rbrace)$. It can be considered that Multiset generates unordered combinations.

We define its recurrence relation as

$$
\operatorname{MSET}(\lbrace \alpha_0,\alpha_1,\dots, \alpha_n\rbrace)=\operatorname{MSET}(\lbrace \alpha_0,\alpha_1,\dots, \alpha_{n-1}\rbrace)\times \operatorname{SEQ}(\lbrace \alpha_n\rbrace)
$$

that is,

$$
\operatorname{MSET}(\mathcal{A})=\prod _ {\alpha\in\mathcal{A}}\operatorname{SEQ}(\lbrace \alpha\rbrace)
$$

with the requirement $\mathcal{A}_0=\varnothing$. Alternatively, an equivalent definition can be given as

$$
\operatorname{MSET}(\mathcal{A})=\operatorname{SEQ}(\mathcal{A})/\mathbf{R}
$$

where $\mathbf{R}$ is an equivalence relation, and we say $(\alpha_1,\dots,\alpha_n)\mathbf{R}(\beta_1,\dots,\beta_n)$ if and only if there exists some permutation $\sigma$ such that $\beta_{j}=\alpha_{\sigma(j)}$ for all $j$.

The corresponding OGF is

$$
\operatorname{Exp}(A(z))=\prod _ {\alpha \in\mathcal{A}}\left(1-z^{\lvert \alpha \rvert}\right)^{-1}=\prod _ {n\geq 1}\left(1-z^n\right)^{-a_n}
$$

Notice that

$$
\ln(1+z)=\frac{z}{1}-\frac{z^2}{2}+\frac{z^3}{3}-\cdots =\sum_{n\geq 1}\frac{(-1)^{n-1}z^n}{n}
$$

And since $A(z)=\exp(\ln(A(z)))$, we have

$$
\begin{aligned}
\operatorname{Exp}(A(z))&=\exp\left(\sum _ {n\geq 1}-a_n\cdot \ln\left(1-z^n\right)\right)\\
&=\exp\left(\sum _ {n\geq 1}-a_n\cdot \sum _ {m\geq 1}\frac{-z^{nm}}{m}\right)\\
&=\exp\left(\frac{A(z)}{1}+\frac{A(z^2)}{2}+\frac{A(z^3)}{3}+\cdots \right)
\end{aligned}
$$

where $\operatorname{Exp}$ is the Pólya exponential, also known as the Euler transform.

???+ note "Example Problem [LOJ 6268. Integer Partition](https://loj.ac/p/6268)"
    **Task**: Let $f(n)$ denote the number of ways to partition $n$. Find the values of $f(1), f(2), \dots, f(10^5)$ modulo $998244353$.
    
    **Solution**: Let the class of all positive integers be $\mathcal{I}$, then $\mathcal{I}=\operatorname{SEQ}_{\geq 1}(\mathcal{Z})=\mathcal{Z}\times \operatorname{SEQ}(\mathcal{Z})$ (subscript $\geq 1$ represents a restricted construction, see below). The target is
    
    $$
    \operatorname{MSET}(\mathcal{I})
    $$
    
    The first few coefficients of the corresponding OGF are `1 2 3 5 7 11 15 22 30 42` (ignoring the constant term), which is OEIS [A000041](https://oeis.org/A000041).

???+ note "Example Problem [Luogu P4389 Princess Fu's Knapsack](https://www.luogu.com.cn/problem/P4389)"
    **Task**: Given $n$ types of items with volumes $v_1, \dots, v_n$ respectively and a positive integer $m$, find the number of ways to fill knapsacks of volumes $1, 2, \dots, m$ modulo $998244353$ (unlimited quantity of items, and there are different types of items with the same volume). Given $1\leq n,m\leq 10^5$ and $1\leq v_i\leq m$.
    
    **Solution**: Let the combinatorial class of items be $\mathcal{A}$. The required answer is given by the coefficients of the OGF corresponding to $\operatorname{MSET}(\mathcal{A})$.

???+ note "Example Problem [Luogu P5900 Unlabeled Unrooted Tree Counting](https://www.luogu.com.cn/problem/P5900)"
    **Task**: Find the number of unlabeled unrooted trees with $n$ nodes modulo $998244353$. Given $1\leq n\leq 2\times 10^5$.
    
    **Solution**: Let the combinatorial class of unlabeled rooted trees be $\mathcal{T}$, then
    
    $$
    \mathcal{T}=\lbrace \bullet\rbrace\times\operatorname{MSET}(\mathcal{T})
    $$
    
    According to the description in Richard Otter's paper [The Number of Trees](https://users.math.msu.edu/users/magyarp/Math482/Otter-Trees.pdf), the OGF corresponding to unrooted trees is
    
    $$
    T(z)-\frac{1}{2}T^2(z)+\frac{1}{2}T(z^2)
    $$
    
    The first few coefficients are `1 1 1 2 3 6 11 23 47 106` (ignoring the constant term), which is OEIS [A000055](https://oeis.org/A000055).

### Powerset Construction of Sets

The powerset construction generates all subsets.

???+ note "Example"
    $$
    \begin{aligned}
    \operatorname{PSET}(\lbrace a\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a\rbrace \\
    \operatorname{PSET}(\lbrace a,b\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a\rbrace +\lbrace b\rbrace +\lbrace (a,b)\rbrace \\
    \operatorname{PSET}(\lbrace a,b,c\rbrace)&=\lbrace \epsilon\rbrace +\lbrace a\rbrace +\lbrace b\rbrace +\lbrace (a,b)\rbrace +\lbrace c\rbrace +\lbrace (a,c)\rbrace +\lbrace (b,c)\rbrace +\lbrace (a,b,c)\rbrace\\
    \end{aligned}
    $$

We define its recurrence relation as

$$
\operatorname{PSET}(\lbrace \alpha_0,\alpha_1,\dots, \alpha_n\rbrace)=\operatorname{PSET}(\lbrace \alpha_0,\alpha_1,\dots, \alpha_{n-1}\rbrace)\times (\lbrace \epsilon\rbrace +\lbrace \alpha_n\rbrace)
$$

That is,

$$
\operatorname{PSET}(\mathcal{A})\cong \prod _ {\alpha\in\mathcal{A}}\left(\lbrace \epsilon \rbrace +\lbrace \alpha\rbrace\right)
$$

with the requirement that $\mathcal{A}_0=\varnothing$.

The corresponding OGF is

$$
\begin{aligned}
\overline{\operatorname{Exp}}(A(z))&=\prod _ {\alpha\in\mathcal{A}}\left(1+z^{\lvert \alpha \rvert}\right)=\prod _ {n\geq 1}\left(1+z^n\right)^{a_n}\\
&=\exp\left(\sum _ {n\geq 1}a_n\cdot \ln\left(1+z^n\right)\right)\\
&=\exp\left(\sum _ {n\geq 1}a_n\cdot \sum _ {m\geq 1}\frac{(-1)^{m-1}z^{nm}}{m}\right)\\
&=\exp\left(\frac{A(z)}{1}-\frac{A(z^2)}{2}+\frac{A(z^3)}{3}-\cdots \right)
\end{aligned}
$$

where $\overline{\operatorname{Exp}}$ is the modified Pólya exponential.

It is easy to see that $\operatorname{PSET}(\mathcal{A})\subset \operatorname{MSET}(\mathcal{A})$.

### Cycle Construction of Sets

The cycle construction generates all possible combinations, but does not distinguish between combinations that differ only by a cyclic shift.

We define it as

$$
\operatorname{CYC}(\mathcal{A})=\left(\operatorname{SEQ}(\mathcal{A})\setminus\lbrace \epsilon\rbrace\right)/\mathbf{S}
$$

where $\mathbf{S}$ is an equivalence relation, and we say $(\alpha_1,\dots,\alpha_n)\mathbf{S}(\beta_1,\dots,\beta_n)$ if and only if there exists some cyclic shift $\tau$ such that $\beta_2=\alpha_{\tau(j)}$ holds for all $j$.

???+ note "Example"
    For simplicity, let $\texttt{a}$ and $\texttt{b}$ be characters of size $1$. Here we only list strings of size $3$ and $4$:
    
    $$
    \operatorname{CYC}(\lbrace \texttt{a},\texttt{b}\rbrace)_3=\lbrace \texttt{aaa}\rbrace +\lbrace \texttt{aab}\rbrace+\lbrace \texttt{abb}\rbrace+\lbrace \texttt{bbb}\rbrace
    $$
    
    Among them, only one representative from $\texttt{aab}\mathbf{S}\texttt{baa}\mathbf{S}\texttt{aba}$ is kept, and similarly, only one representative from $\texttt{abb}\mathbf{S}\texttt{bab}\mathbf{S}\texttt{bba}$ is kept.
    
    $$
    \operatorname{CYC}(\lbrace \texttt{a},\texttt{b}\rbrace)_4=\lbrace \texttt{aaaa}\rbrace +\lbrace \texttt{aaab}\rbrace+\lbrace \texttt{aabb}\rbrace+\lbrace \texttt{abbb}\rbrace+\lbrace \texttt{bbbb}\rbrace +\lbrace \texttt{abab}\rbrace
    $$
    
    Among them, $\texttt{aaab}\mathbf{S}\texttt{baaa}\mathbf{S}\texttt{abaa}\mathbf{S}\texttt{aaba}$, $\texttt{aabb}\mathbf{S}\texttt{baab}\mathbf{S}\texttt{bbaa}\mathbf{S}\texttt{abba}$, $\texttt{abbb}\mathbf{S}\texttt{babb}\mathbf{S}\texttt{bbab}\mathbf{S}\texttt{bbba}$, and $\texttt{abab}\mathbf{S}\texttt{baba}$.

The corresponding OGF is

$$
\operatorname{Log}(A(z))=\sum _ {n\geq 1}\frac{\varphi(n)}{n}\ln\frac{1}{1-A(z^n)}
$$

where $\varphi$ is Euler's totient function, and $\operatorname{Log}$ is the Pólya logarithm.

Since the proof is quite complex, readers can refer to Flajolet's paper [The Cycle Construction](https://epubs.siam.org/doi/10.1137/0404006) or the appendix of Analytic Combinatorics.

### Restricted Constructions

In all the constructions mentioned above, we did not restrict the number of their "components". If we give a predicate acting on integers in the subscript of $\operatorname{SEQ}$ to constrain its components, such as

$$
\operatorname{SEQ}_{=k}(\mathcal{B}),\quad \operatorname{SEQ}_{\geq k}(\mathcal{B}),\quad \operatorname{SEQ}_{1..k}(\mathcal{B})
$$

where $\operatorname{SEQ}_{=k}(\mathcal{B})$ is also often abbreviated as $\operatorname{SEQ}_k(\mathcal{B})$, and $\operatorname{SEQ}_{1..k}(\mathcal{B})$ denotes the interval $\lbrack 1..k\rbrack$.

Let $\mathfrak{K}$ be any of the aforementioned $\operatorname{SEQ},\operatorname{PSET},\operatorname{MSET},\operatorname{CYC}$, and

$$
\mathcal{A}=\mathfrak{K}_k(\mathcal{B})
$$

that is, we need to have for $\alpha\in\mathcal{A}$ that

$$
\alpha =\lbrace (\beta_1,\beta_2,\dots ,\beta_k)\mid \beta\in\mathcal{B}\rbrace
$$

Let the function $\chi$ acting on a combinatorial object be the number of its components, which means we need $\chi(\alpha)=k$. It is natural to add a variable to "track" the number of components.

Let

$$
A _ {n,k}=\operatorname{card}\left\lbrace \alpha\in\mathcal{A}\mid \lvert \alpha\rvert =n,\chi(\alpha)=k\right\rbrace
$$

Then

$$
A(z,u)=\sum _ {n,k}A _ {n,k}u^kz^n=\sum _ {\alpha\in\mathcal{A}}z^{\lvert \alpha\rvert}u^{\chi(\alpha)}
$$

Then we only need to extract the coefficient of $u^k$ to obtain the corresponding expression. For example, $\mathcal{A}=\operatorname{SEQ}_k(\mathcal{B})$ directly leads to

$$
\begin{aligned}
&{}A(z,u)=\sum _ {k\geq 0}u^kB(z)^k=\frac{1}{1-uB(z)}\\
\implies &{}A(z)=B(z)^k
\end{aligned}
$$

Obviously, we also have

$$
\mathcal{A}=\operatorname{SEQ}_{\geq k}(\mathcal{B})\implies A(z)=\frac{B(z)^k}{1-B(z)}
$$

And for $\operatorname{MSET} _ k(\mathcal{B})$ and $\operatorname{PSET} _ k(\mathcal{B})$, we already have

$$
\begin{aligned}
&{}A(z,u)=\prod_n\left(1-uz^n\right)^{-b_n}\\
\implies &{}A(z)=\lbrack u^k\rbrack \exp\left(\frac{u}{1}B(z)+\frac{u^2}{2}B(z^2)+\frac{u^3}{3}B(z^3)+\cdots\right)
\end{aligned}
$$

and

$$
\begin{aligned}
&{}A(z,u)=\prod_n\left(1+uz^n\right)^{b_n}\\
\implies &{}A(z)=\lbrack u^k\rbrack \exp\left(\frac{u}{1}B(z)-\frac{u^2}{2}B(z^2)+\frac{u^3}{3}B(z^3)-\cdots\right)
\end{aligned}
$$

The same applies to $\operatorname{CYC}_k(\mathcal{B})$.

??? note "Using the above formula to calculate the OGFs corresponding to $\operatorname{MSET}_3(\mathcal{B})$ and $\operatorname{MSET}_4(\mathcal{B})$"
    Trying to compute $\mathcal{A}=\operatorname{MSET}_3(\mathcal{B})$ gives
    
    $$
    \begin{aligned}
    \lbrack u^3\rbrack A(z,u)&= \frac{1}{0!}\left(\lbrack u^3\rbrack 1\right)+\frac{1}{1!}\left(\lbrack u^3\rbrack \left(\frac{u}{1}B(z)+\frac{u^2}{2}B(z^2)+\frac{u^3}{3}B(z^3)+\cdots \right)\right)\\
    &+\frac{1}{2!}\left(\lbrack u^3\rbrack \left(\frac{u}{1}B(z)+\frac{u^2}{2}B(z^2)+\cdots \right)^2\right)\\
    &+\frac{1}{3!}\left(\lbrack u^3\rbrack \left(\frac{u}{1}B(z)+\cdots \right)^3\right)\\
    &=\frac{B(z)^3}{6}+\frac{B(z)B(z^2)}{2}+\frac{B(z^3)}{3}
    \end{aligned}
    $$
    
    Trying to compute $\mathcal{A}=\operatorname{MSET}_4(\mathcal{B})$ gives
    
    $$
    \begin{aligned}
    \lbrack u^4\rbrack A(z,u)&= \frac{1}{0!}\left(\lbrack u^4\rbrack 1\right)+\frac{1}{1!}\left(\lbrack u^4\rbrack \left(\frac{u}{1}B(z)+\frac{u^2}{2}B(z^2)+\frac{u^3}{3}B(z^3)+\frac{u^4}{4}B(z^4)+\cdots \right)\right)\\
    &+\frac{1}{2!}\left(\lbrack u^4\rbrack \left(\frac{u}{1}B(z)+\frac{u^2}{2}B(z^2)+\frac{u^3}{3}B(z^3)+\cdots \right)^2\right)\\
    &+\frac{1}{3!}\left(\lbrack u^4\rbrack \left(\frac{u}{1}B(z)+\frac{u^2}{2}B(z^2)+\cdots \right)^3\right)\\
    &+\frac{1}{4!}\left(\lbrack u^4\rbrack \left(\frac{u}{1}B(z)+\cdots \right)^4\right)\\
    &=\frac{B(z^4)}{4}+\frac{1}{2!}\left(\frac{B(z^2)^2}{4}+\frac{2B(z)B(z^3)}{3}\right)+\frac{1}{3!}\left(\frac{3B(z)^2B(z^2)}{2}\right)+\frac{B(z)^4}{4!}\\
    &=\frac{B(z)^4}{24}+\frac{B(z)^2B(z^2)}{4}+\frac{B(z)B(z^3)}{3}+\frac{B(z^2)^2}{8}+\frac{B(z^4)}{4}
    \end{aligned}
    $$

We find that in $\mathcal{A}=\mathfrak{K}_k(\mathcal{B})$, $A(z)$ is an expression in terms of $B(z),B(z^2),\dots ,B(z^k)$.

Note that the restricted construction $\mathfrak{K}_k(\mathcal{B})$ does not require $\mathcal{B}_0=\varnothing$.

???+ note "Common Restricted Constructions"
    $$
    \begin{aligned}
    \operatorname{PSET} _ {2}(\mathcal{A})&:\quad \frac{A(z)^2}{2}-\frac{A(z^2)}{2}\\
    \operatorname{MSET} _ {2}(\mathcal{A})&:\quad \frac{A(z)^2}{2}+\frac{A(z^2)}{2}\\
    \operatorname{CYC} _ {2}(\mathcal{A})&:\quad \frac{A(z)^2}{2}+\frac{A(z^2)}{2}
    \end{aligned}
    $$
    
    $$
    \begin{aligned}
    \operatorname{PSET} _ {3}(\mathcal{A})&:\quad \frac{A(z)^3}{6}-\frac{A(z)A(z^2)}{2}+\frac{A(z^3)}{3}\\
    \operatorname{MSET} _ {3}(\mathcal{A})&:\quad \frac{A(z)^3}{6}+\frac{A(z)A(z^2)}{2}+\frac{A(z^3)}{3}\\
    \operatorname{CYC} _ {3}(\mathcal{A})&:\quad \frac{A(z)^3}{3}+\frac{2A(z^3)}{3}\\
    \end{aligned}
    $$
    
    $$
    \begin{aligned}
    \operatorname{PSET} _ {4}(\mathcal{A})&:\quad \frac{A(z)^4}{24}-\frac{A(z)^2A(z^2)}{4}+\frac{A(z)A(z^3)}{3}+\frac{A(z^2)^2}{8}-\frac{A(z^4)}{4}\\
    \operatorname{MSET} _ {4}(\mathcal{A})&:\quad \frac{A(z)^4}{24}+\frac{A(z)^2A(z^2)}{4}+\frac{A(z)A(z^3)}{3}+\frac{A(z^2)^2}{8}+\frac{A(z^4)}{4}\\
    \operatorname{CYC} _ {4}(\mathcal{A})&:\quad \frac{A(z)^4}{4}+\frac{A(z^2)^2}{4}+\frac{A(z^4)}{2}\\
    \end{aligned}
    $$

Although the above calculation method is effective, it is somewhat cumbersome. Readers can read related resources on WolframMathWorld such as [Pólya Enumeration Theorem](https://mathworld.wolfram.com/PolyaEnumerationTheorem.html) and [Cycle Index](https://mathworld.wolfram.com/CycleIndex.html). The latter, Cycle Index, also frequently appears in generating function expressions in the OEIS.

???+ note "Example Problem [LOJ 6538. Alkanes Counting Enhanced Enhanced Version](https://loj.ac/p/6538)"
    **Problem Statement**: Find the number of unlabelled rooted trees with $n$ nodes where the root has a degree of at most $3$, and all other nodes have a degree of at most $4$, modulo $998244353$. Given $1\leq n\leq 10^5$.
    
    **Solution**: Let the combinatorial class be $\mathcal{T}$, then
    
    $$
    \mathcal{T}=\lbrace \bullet\rbrace\times\operatorname{MSET}_{0,1,2,3}(\mathcal{T})
    $$
    
    Or let the combinatorial class be $\hat{\mathcal{T}}=\mathcal{T}+\lbrace \epsilon\rbrace$, then
    
    $$
    \hat{\mathcal{T}}=\lbrace \epsilon\rbrace +\lbrace \bullet\rbrace\times\operatorname{MSET}_{3}(\hat{\mathcal{T}})
    $$
    
    The same result can be obtained.

## References

-   Philippe Flajolet and Robert Sedgewick. [Analytic Combinatorics](http://algo.inria.fr/flajolet/Publications/books.html).
