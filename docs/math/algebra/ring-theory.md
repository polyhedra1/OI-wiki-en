Prerequisites: [Basic Concepts of Abstract Algebra](./basic.md), [Group Theory](./group-theory.md)

## Introduction

**Ring theory** studies various types of rings.

The content of ring theory covered in this article is inextricably linked to the theory of divisibility in number theory. First, similar to normal subgroups in group theory, this article introduces the kernel of a ring homomorphism, which is called a ring ideal; in fact, this is a generalization of the concept of numbers in number theory to general rings. Then, by considering the generalization of concepts such as primes, the Euclidean algorithm, and prime factorization from the ring of integers to general rings, we arrive at the concepts of different types of integral domains.

Many conclusions in number theory still hold in other common rings. Part of the work in ring theory is to discuss whether these number-theoretic conclusions hold in general rings; if they do not, what restrictions must be imposed on the ring to make them hold.

???+ info "Notation"
    When no ambiguity arises, this article may omit the multiplication symbol for rings and write the ring $(R, +, \cdot)$ simply as ring $R$. In ring $R$, the additive identity is also called the zero element, denoted by $0$; the multiplicative identity is called the unity, denoted by $1$.

??? warning "The definition of a ring in this article does not require a unity"
    Note that the definition of a ring in this article does not require the existence of a unity. Some articles require rings to have a unity, in which case some of the statements in this article would need slight adjustments. For example, in this article, ideals can be defined based on subrings, whereas in other articles, they might need to be defined based on additive subgroups.

## Ideals

Similar to the case of groups, we can establish the concepts of subrings and ring homomorphisms.

???+ abstract "Subring"
    For a ring $(R, +, \cdot)$ and its subset $S$, if $(S, +, \cdot)$ is also a ring, then $S$ is called a **subring** of $R$.

???+ example "Example: The Ring of Integers $\mathbf Z$"
    For any integer $n$, $n\mathbf Z = \{nk : k \in \mathbf Z\}$ is a subring of $\mathbf Z$.

???+ abstract "Ring Homomorphism"
    For rings $(R, +, \cdot)$ and $(S, \oplus, \odot)$, if $\pi$ preserves the addition and multiplication of the ring, i.e., for all $r_1, r_2 \in R$, $\pi(r_1 + r_2) = \pi(r_1) \oplus \pi(r_2)$ and $\pi(r_1 \cdot r_2) = \pi(r_1) \odot \pi(r_2)$ hold, then the mapping $\pi: R \rightarrow S$ is called a **homomorphism** from ring $R$ to ring $S$.

??? info "Case where the ring definition requires a unity"
    If the definition of a ring requires a unity, then the definition of a ring homomorphism often requires that the unity be mapped to the unity. For homomorphisms between non-zero rings with unity, this additional requirement merely ensures that the homomorphism does not map the entire ring to the zero element.

???+ example "Example: The Ring of Integers $\mathbf Z$ (continued)"
    The mapping of taking modulo any non-zero integer $n$, i.e., $\pi: \mathbf Z \rightarrow \mathbf Z/n\mathbf Z$, where $\pi(a) = \bar{a}$, is a ring homomorphism.

The [discussion on kernels and images of group homomorphisms](./group-theory.md#group-homomorphism) can be applied almost verbatim here. The (relative) size of the image of a homomorphism determines whether the homomorphism is surjective, while the triviality of the kernel determines whether it is injective. The kernel of a ring homomorphism is defined as follows:

???+ abstract "Kernel of a Homomorphism"
    The **kernel** of a homomorphism $\pi: R \rightarrow S$ from ring $R$ to ring $S$ is $\{r \in R : \pi(r) = 0\}$, denoted by $\ker \pi$, where $0$ is the additive identity of $S$.

Clearly, both the kernel and the image of a ring homomorphism are subrings. Conversely, not every subring can be the kernel of a ring homomorphism. A subring that can be the kernel of a ring homomorphism is called an ideal of the ring.

???+ abstract "Ideal"
    For a ring $R$ and its subring $I$, $I$ is called a:
    
    -   **Left ideal**, if for all $r \in R$, $rI \subseteq I$, where $rI = \{ra : a \in I\}$;
    -   **Right ideal**, if for all $r \in R$, $Ir \subseteq I$, where $Ir = \{ar : a \in I\}$;
    -   **Ideal**, if $I$ is both a left ideal and a right ideal of $R$.

Here, the ideal $I$ is required to be closed under left and right multiplication by elements of the ring $R$. This condition is natural because elements in an ideal are mapped to the zero element under a ring homomorphism, and any number multiplied by zero on the left or right should equal zero; this is the required closure. Furthermore, because the additive structure of a ring is an Abelian group, every subgroup is a normal subgroup; and the multiplicative structure of a ring is quite primitive and does not impose additional restrictions on substructures. This shows that the condition of being closed under left and right multiplication is also sufficient.

???+ example "Example: The Ring of Integers $\mathbf Z$ (continued)"
    As an example, the subring $n\mathbf Z$ mentioned earlier is actually an ideal of $\mathbf Z$. It is the set of all multiples of $n$. A multiple of $n$ multiplied by any integer results in a multiple of $n$. In fact, all ideals of $\mathbf Z$ are of this form; such rings are called [Principal Ideal Domains](#principal-ideal-domain). For general rings, some ideals are not sets of multiples of a single element; the existence of such general rings is the original motivation for studying ideals (rather than simply studying multiples) [^ideal-history].

### Quotient Rings

Similar to groups, based on the ideals of a ring, one can define a **quotient ring** on the set of all cosets (in the sense of additive groups). Consider the set

$$
R/I=\{a+I:a\in R\},
$$

where the coset $a + I = \{a + b : b \in I\}$. It can be proven that the operations

$$
\begin{aligned}
(a+I)+(b+I)&=(a+b)+I,\\
(a+I)(b+I)&=(ab)+I
\end{aligned}
$$

are well-defined if and only if $I$ is an ideal, meaning the results of these operations are independent of the choice of representatives in the cosets. Under these operations, $R/I$ forms a ring. Consistent with the case of groups, the **First Isomorphism Theorem** for rings can be established, and there exists a natural homomorphism from a ring to its quotient ring. These proofs show that ring ideals and group normal subgroups play the same role in the homomorphisms of their respective structures.

???+ note "First Isomorphism Theorem"
    Let $\pi: R \rightarrow S$ be a homomorphism from ring $R$ to ring $S$. Then $\ker \pi$ is an ideal of $R$, and $R/\ker \pi \cong \pi(R)$ is a subring of $S$.

???+ abstract "Natural Homomorphism"
    For a ring $R$ and its ideal $I$, the mapping $\pi: R \rightarrow R/I$ given by $\pi(r) = r + I$ is a surjective homomorphism from $R$ to $R/I$, called the **natural homomorphism** from ring $R$ to the quotient ring $R/I$.

???+ example "Example: The Ring of Integers $\mathbf Z$ (continued)"
    As an example, the ring $\mathbf Z/n\mathbf Z$ formed by congruence classes of integers modulo $n$ is the quotient ring of $\mathbf Z$ modulo its ideal $n\mathbf Z$. This also explains the meaning of the notation $\mathbf Z/n\mathbf Z$. The mapping $\pi: \mathbf Z \rightarrow \mathbf Z/n\mathbf Z$ modulo $n$ mentioned above is the natural mapping mentioned here, and the corresponding kernel is exactly the ideal $n\mathbf Z$.

In the case of rings, other isomorphism theorems also hold.

???+ note "Second Isomorphism Theorem"
    Let ring $R$ have a subring $A$ and an ideal $B$. Then $A + B = \{a + b : a \in A, b \in B\}$ is also a subring of $R$, $A \cap B$ is an ideal of $A$, $B$ is an ideal of $A + B$, and $(A + B)/B \cong A/(A \cap B)$.

???+ note "Third Isomorphism Theorem"
    Let ring $R$ have ideals $I$ and $J$ such that $I \subseteq J$. Then $J/I$ is an ideal of $R/I$, and $(R/I)/(J/I) \cong R/J$.

???+ note "Correspondence Theorem"
    Let ring $R$ have an ideal $I$. Then there exists a bijection $\varphi: \mathcal S \rightarrow \mathcal T$ between the set of all subrings $\mathcal S = \{S : I \subseteq S \subseteq R\}$ of $R$ containing $I$ and the set of all subrings $\mathcal T = \{T : T \text{ is a subring of } R/I\}$ of the quotient ring $R/I$, which maps $S \in \mathcal S$ to $S/I \in \mathcal T$. This bijection preserves the inclusion relation of subrings, and ideals of ring $R$ always map to ideals of $R/I$.

These theorems will serve as the foundation for discussing the structure of rings and ideals in the following sections.

### Operations on Ideals

Various operations can be defined on the ideals of a ring. This is analogous to how concepts such as the greatest common divisor and least common multiple can be defined on the divisibility structure of integers.

???+ abstract "Operations on Ideals"
    Let $I$ and $J$ be ideals of a ring $R$. We can define the following operations:
    
    -   **Sum** of ideals: $I+J=\{a+b:a\in I,b\in J\}$;
    -   **Product** of ideals: $IJ=\{\sum_{i=1}^na_ib_i:a_i\in I,b_i\in J\}$, which is the set of all finite sums of products of the form $ab$;
    -   **Intersection** of ideals: $I\cap J$.

It is easy to verify that the results of these operations are still ideals of the ring.

???+ example "Example: The Ring of Integers $\mathbf Z$ (Continued)"
    Consider the case of the ring of integers $\mathbf Z$. For ideals $n\mathbf Z$ and $m\mathbf Z$, we have:
    
    $$
    \begin{aligned}
    n\mathbf Z+m\mathbf Z&=\gcd(m,n)\mathbf Z,\\
    (n\mathbf Z)(m\mathbf Z)&=(mn)\mathbf Z,\\
    (n\mathbf Z)\cap(m\mathbf Z)&=\mathrm{lcm}(m,n)\mathbf Z.
    \end{aligned}
    $$

In general, for a ring $R$ and its ideals $I$ and $J$, we always have:

$$
IJ\subseteq I\cap J\subseteq I,J\subseteq I+J.
$$

Using these definitions, the Chinese Remainder Theorem for integers can be generalized to arbitrary rings. However, before doing so, we must further generalize concepts such as prime numbers and coprime elements to general rings.

### Maximal Ideals

The structure of a ring's ideals allows us to understand the properties of the ring.

A non-zero ring $R$ always has two trivial ideals, namely $\{0\}$ and $R$. If $R$ is a commutative non-zero ring with identity, then a ring with only these two ideals is necessarily a field[^simple-ring].

???+ note "Theorem"
    Let $R$ be a commutative non-zero ring with identity. Then $R$ is a field if and only if $R$ has only the trivial ideals $\{0\}$ and $R$.
    
    ??? note "Proof"
        If $R$ is a field, for any non-zero ideal $I$, we can choose a non-zero element $a\in I$. Then, for any element $r\in R$, we have $r=(ra^{-1})a\in (ra^{-1})I\subseteq I$, hence $I=R$. Conversely, for any $a\in R$ with $a\neq 0$, one can verify that $aR=\{ar:r\in R\}$ is an ideal, which must equal $R$. Thus, there exists $b\in R$ such that $ab=1$, which implies that $a$ has an inverse, so $R$ is a field.

The condition that the ring is commutative is necessary here; otherwise, one must restrict both left and right ideals to be trivial to ensure the ring is a division ring.

This conclusion can be extended to cases where the ring itself is not a field. In such cases, we consider quotient rings and discuss the conditions under which the quotient ring of a commutative non-zero ring with identity is a field. If the quotient ring $R/I$ is a field, it means $R/I$ has only trivial ideals. According to the Correspondence Theorem, there are no ideals in the original ring $R$ strictly between the ideal $I$ and the ring $R$. Such an ideal $I$ is called a maximal ideal.

???+ abstract "Maximal Ideal"
    For a ring $R$ and an ideal $M$, if $M\neq R$, and the only ideals of $R$ containing $M$ are $M$ and $R$, then $M$ is called a **maximal ideal**.

???+ note "Theorem"
    Let $R$ be a commutative non-zero ring with identity and $M$ be an ideal of $R$. Then the quotient ring $R/M$ is a field if and only if $M$ is a maximal ideal.

???+ example "Example: The Ring of Integers $\mathbf Z$ (Continued)"
    For instance, the ideal $n\mathbf Z$ in the ring of integers $\mathbf Z$ is a maximal ideal if and only if $n$ is a prime number. For a prime $p$, the quotient ring $\mathbf Z/p\mathbf Z$ is a field, also denoted as $\mathbf F_p$.

Not all rings have maximal ideals, but every non-zero ring with identity always contains at least one maximal ideal.

???+ note "Theorem (Krull)"
    For any ideal $I\neq R$ in a non-zero ring with identity $R$, there exists a maximal ideal $M$ of $R$ such that $I\subseteq M$.
    
    ??? note "Proof"
        The idea is to use Zorn's Lemma. Consider the set $\mathcal S$ of all proper ideals of $R$ (ideals not equal to $R$) that contain $I$. Since $I\in\mathcal S$, it is non-empty and forms a partially ordered set under inclusion. For any chain $J_0\subseteq J_1\subseteq\cdots\subseteq J_n\subseteq\cdots$ in $\mathcal S$, let $J$ be their union; it is easy to verify that $J$ is also an ideal. Furthermore, $J\neq R$, because if $1\in J$, then $1\in J_n$ for some $n$, which contradicts the fact that $J_n$ is a proper ideal. Thus, by Zorn's Lemma, there exists a maximal ideal $M\supseteq I$.

Maximal ideals are analogous to irreducible elements in divisibility theory. This is because the inclusion relation of ideals corresponds to the divisibility relation of integers; having no ideal as a proper superset is equivalent to having no factors that can divide it. However, the concept of a maximal ideal is broader than that of an irreducible element because not all ideals are principal ideals.

### Prime Ideals

The conditions for a field are more stringent than those for an integral domain. An ideal that ensures the quotient ring is an integral domain is called a prime ideal, which is analogous to the concept of a prime number in divisibility theory.

???+ abstract "Prime Ideal"
    For a commutative ring $R$ and an ideal $P$, if $P\neq R$, and for any elements $a,b\in R$, whenever $ab\in P$ implies $a\in P$ or $b\in P$, then $P$ is called a **prime ideal**.

This definition may seem slightly abrupt, but compared to the [definition of prime numbers](../number-theory/basic.md#fundamental-theorem-of-arithmetic), this definition of a prime ideal is natural.

???+ note "Theorem"
    Let $R$ be a commutative non-zero ring with identity and $P$ be an ideal of $R$. Then the quotient ring $R/P$ is an integral domain if and only if $P$ is a prime ideal.
    
    ??? note "Proof"
        For a commutative non-zero ring with identity $R$, the quotient ring $R/P$ is an integral domain if and only if $R/P$ has no zero divisors. Let the coset $a+P$ be denoted by $\bar a$. The quotient ring $R/P$ has no zero divisors if and only if $\bar a\bar b=\bar 0$ implies $\bar a=\bar 0$ or $\bar b=\bar 0$. According to the definition of a quotient ring, this is equivalent to $ab\in P$ implying $a\in P$ or $b\in P$.

In the ring of integers $\mathbf Z$, $n\mathbf Z$ is a maximal ideal if and only if $n$ is a prime number; $n\mathbf Z$ is a prime ideal if and only if $n$ is a prime number or $n=0$. In general commutative rings, a maximal ideal is always a prime ideal, but the converse is not necessarily true; this can be seen from the properties of their corresponding quotient rings.

???+ note "Theorem"
    For a commutative non-zero ring with identity $R$, every maximal ideal is a prime ideal.

As we will see later, the converse holds only in rings that possess good properties and are sufficiently similar to the ring of integers.

### Principal Ideals

Similar to the concept of subgroups, in the study of rings, it is often necessary to consider the ideal generated by a subset.

???+ abstract "Ideal Generated by a Subset"
    For a non-zero ring with identity $R$ and a non-empty subset $A\subseteq R$, if $I$ is the smallest ideal of $R$ (under inclusion) containing $A$, then $I$ is called the **ideal generated by the subset $A$**, denoted by $(A)$. In this case, $A$ is called the **generating set** of $(A)$.

???+ abstract "Principal Ideal"
    An ideal generated by a single element $a\in R$ is called a **principal ideal**, denoted by $(a)$. In this case, $a$ is called the **generator** of $(a)$.

For a set $A$, we can construct the ideal it generates. First, we have the following definition:

$$
\begin{aligned}
RA&=\{r_1a_1+\cdots+r_na_n:r_i\in R,a_i\in A,n\in\mathbf N_+\},\\
AR&=\{a_1r_1+\cdots+a_nr_n:r_i\in R,a_i\in A,n\in\mathbf N_+\}.
\end{aligned}
$$

In fact, these are the left ideal and right ideal generated by $A$, respectively. The ideal generated by the subset $A$ is $RAR$. For commutative rings, these structures are identical.

All ideals $n\mathbf Z$ in the ring of integers are principal ideals, often denoted as $(n)$.

## Integral Domains

An integral domain is a commutative, non-zero ring with identity and no zero divisors. This concept is a generalization of the ring of integers. However, the properties of such rings are not necessarily good enough to allow every conclusion from integer divisibility theory to be applied directly. To generalize results from number theory, further restrictions can be placed on integral domains. The three most common types of integral domains are Euclidean domains, Principal Ideal Domains (PIDs), and Unique Factorization Domains (UFDs); the former concepts are strictly contained within the latter.

### Divisibility Relation

First, we generalize the relevant concepts from integer divisibility theory to general commutative rings.

???+ abstract "Divisibility"
    Let $R$ be a commutative ring and $a,b\in R$. If there exists $x\in R$ such that $a=bx$, then we say $b$ **divides** $a$, denoted by $b\mid a$. In this case, $b$ is called a **divisor** of $a$.

???+ abstract "Associate"
    Let $R$ be a commutative ring and $a,b\in R$. If they differ only by an invertible element, i.e., there exists an invertible element $u\in R$ such that $a=bu$, then $a$ and $b$ are said to be **associates**.

The divisibility relation is a [partial order](../order-theory.md#binary-relations) on a ring, while the associate relation is an equivalence relation. From the perspective of ideals, $a\mid b$ is equivalent to $(b)\subseteq (a)$, and $a$ and $b$ being associates is equivalent to $(a)=(b)$. Therefore, when discussing elements in a ring, we usually do not distinguish between associate elements. Similar to the case of integers, the greatest common divisor of $a$ and $b$ in a commutative ring is defined as the infimum of $\{a, b\}$.

???+ abstract "Greatest Common Divisor"
    For a commutative ring $R$ and elements $a,b\in R$, if there exists a non-zero element $d\in R$ such that $d\mid a$ and $d\mid b$, and for any $d'$ such that $d'\mid a$ and $d'\mid b$, we have $d'\mid d$, then $d$ is called the **greatest common divisor** of $a$ and $b$, denoted by $\gcd(a,b)$.

In an integral domain, the greatest common divisor is uniquely determined up to associates. The following discussion is restricted to integral domains.

We can also establish concepts similar to prime numbers in integral domains. In integer theory, there are two equivalent definitions of prime numbers, but in general integral domains, these two definitions correspond to different concepts:

???+ abstract "Prime Element"
    Let $R$ be an integral domain and $p\in R$ be a non-zero element. If $(p)$ is a prime ideal—that is, $p$ is not an invertible element, and $p\mid ab$ always implies $p\mid a$ or $p\mid b$—then $p$ is called a **prime element**.

???+ abstract "Irreducible Element"
    Let $R$ be an integral domain and $r\in R$ be a non-zero element. If $r$ is not an invertible element, and for any $a,b\in R$ such that $r=ab$, either $a$ or $b$ is an invertible element, then $r$ is called an **irreducible element**, or we say $r$ is irreducible. Conversely, if $r=ab$ and neither $a$ nor $b$ is an invertible element, then $r$ is called reducible.

It can be shown that the principal ideal $(r)$ generated by an irreducible element $r$ is maximal among all proper principal ideals of the ring; however, in general integral domains, not all ideals are principal, so the concepts of irreducible elements and maximal ideals are not equivalent.

Similar to proving that prime ideals are maximal in a Principal Ideal Domain, we can generally prove the following conclusion:

???+ note "Theorem"
    Let $R$ be an integral domain. If $a\in R$ is a prime element, then $a$ is also an irreducible element.
    
    ??? note "Proof"
        Let $r\in R$ be a prime element, and $a,b\in R$ satisfy $r=ab$. Since $r$ is a prime element, assume without loss of generality that $r\mid a$. Then $a=cr=cba$. Because the cancellation law holds in an integral domain, we have $1=bc$, so $b$ has an inverse $c$. This shows that $r$ is an irreducible element.

Conversely, this conclusion does not hold.

??? example "Counterexample"
    In the ring of quadratic integers $\mathbf Z[\sqrt{-5}]$, $3$ is an irreducible element, but $9=3\cdot 3=(2+\sqrt{-5})(2-\sqrt{-5})$, so it is not a prime element.
    
    Here is the proof for this counterexample; readers unfamiliar with quadratic integer rings should first read the [Quadratic Integer Rings](#example-quadratic-integer-rings) section. Let $N(\cdot)$ be the norm on the quadratic integer ring. For any decomposition $3=ab$, we have $N(a)N(b)=N(3)=9$. If neither $a$ nor $b$ is an invertible element, then $N(a)$ and $N(b)$ must both be greater than $1$, so we must have $N(a)=N(b)=3$. However, there are no such elements in $\mathbf Z[\sqrt{-5}]$, i.e., $x^2+5y^2=3$ has no integer solutions. This shows that $3$ is an irreducible element. As for $3$ not being a prime element, we need to show that $3$ does not divide $2\pm\sqrt{-5}$, which is obvious.

### Euclidean Domain

Related reading: [(Extended) Euclidean Algorithm](../number-theory/gcd.md), [Bézout's Identity](../number-theory/bezouts.md)

A Euclidean domain is an integral domain that allows for the division algorithm (i.e., the Euclidean algorithm).

???+ abstract "Euclidean Domain"
    For an integral domain $R$, if there exists a mapping $N:R\setminus\{0\}\rightarrow\mathbf N$ such that for any $a,b\in R$ with $b\neq 0$, there exist $q,r\in R$ satisfying $a=qb+r$ where either $r=0$ or $N(r)<N(b)$, then the integral domain $R$ is called a **Euclidean domain** (ED). The mapping $N$ is called the norm of the elements in the Euclidean domain.

??? info "Other Equivalent Definitions"
    The definition used here only defines the norm for non-zero elements. Different texts may handle the definition of a Euclidean domain differently. For example, some texts might define $N(0)=0$; however, the subsequent division algorithm does not use the value of $N(0)$, so this is inconsequential. As another example, the definition on [Wikipedia](https://en.wikipedia.org/wiki/Euclidean_domain) also requires the norm $N$ to satisfy the property: $N(a)\le N(ab)$ for any non-zero $a,b\in R$. However, it is easy to verify that if a Euclidean domain $R$ has a norm $N(\cdot)$ satisfying the properties required by our definition, one can define a norm $N'(a)=\min_{b\in R\setminus\{0\}} N(ab)$ such that it satisfies the additional property $N'(a)\le N'(ab)$. Therefore, these different definitions are equivalent.

This definition is essentially a generalization of the division algorithm in integers. The norm measures the relative size of the remainder and the divisor. During the Euclidean algorithm, the norm of the remainder strictly decreases; since the norm takes values in natural numbers, this process must terminate when $r=0$. This leads to the Euclidean algorithm on Euclidean domains.

The ability to perform the Euclidean algorithm means that the greatest common divisor can be computed efficiently in a Euclidean domain. By complete analogy with the divisibility theory of integers, it can be proven that the result of the Euclidean algorithm is indeed the greatest common divisor, Bézout's identity holds, and the coefficients can be determined via the Extended Euclidean Algorithm.

???+ note "Theorem"
    For a Euclidean domain $R$ and its elements $a,b\in R$, the result $d$ obtained by applying the Euclidean algorithm to $a$ and $b$ is the greatest common divisor of $a$ and $b$, and there exist $x,y\in R$ such that $d=ax+by$ holds; conversely, any element of the form $ax+by$ is a multiple of $d$.

Note that in the language of ring theory, all elements of the form $ax+by$ are precisely the elements in the ideal $(a,b)$, and this theorem demonstrates that $(a,b)$ is indeed the principal ideal $(d)$.

In fact, every ideal in a Euclidean domain is a principal ideal.

???+ note "Theorem"
    Every ideal in a Euclidean domain is a principal ideal.
    
    ??? note "Proof"
        Let $R$ be a Euclidean domain and $I$ be an ideal of $R$. If $I=\{0\}$, it is clearly a principal ideal. Let $I$ be a non-zero ideal. By definition, there is a norm $N(\cdot)$ on $R$, so we can choose a non-zero element $d\in I$ with the minimal norm. For any $a\in I$, there exist $q,r\in R$ such that $a=qb+r$ with $r=0$ or $N(r)<N(d)$. Since $r=a-qd\in I$, by the choice of $d$, we must have $r=0$, which means $a=qd\in (d)$. This shows that $I$ must be a principal ideal.

### Principal Ideal Domain

An integral domain in which every ideal is a principal ideal is called a Principal Ideal Domain. This is a class of integral domains with very favorable properties and is quite common. In these domains, the concept of an ideal in the ring is equivalent to the concept of a multiple in the integers.

???+ abstract "Principal Ideal Domain"
    For an integral domain $R$, if every ideal of $R$ is a principal ideal, it is called a **Principal Ideal Domain** (PID).

Consequently, the last theorem of the previous section can be restated as follows:

???+ note "Theorem"
    Every Euclidean domain is a Principal Ideal Domain.

In a Principal Ideal Domain, maximal ideals are equivalent to ideals generated by irreducible elements. Similar to how prime numbers and irreducible elements are equivalent in integers, these two concepts are also equivalent in a Principal Ideal Domain; thus, maximal ideals and prime ideals are also completely equivalent.

???+ note "Theorem"
    Let $R$ be a Principal Ideal Domain and $I$ be a non-zero ideal of $R$. Then $I$ is a prime ideal if and only if $I$ is a maximal ideal.
    
    ??? note "Proof"
        We only need to prove that prime ideals are maximal ideals. Let $(p)$ be a non-zero prime ideal in a PID $R$, and suppose there exists an ideal $(a)$ such that $(p)\subseteq(a)\subseteq R$. This implies $a\mid p$, so there exists $b\in R$ such that $p=ab$. Since $(p)$ is a prime ideal, $ab\in(p)$ implies $a\in(p)$ or $b\in(p)$. If $a\in(p)$, then $(a)\subseteq (p)$, so $(a)=(p)$; if $b\in(p)$, then $b=cp$, so $p=acp$. Since $p\neq 0$, we have $1=ac$, meaning $a$ has an inverse $c$, so $(a)=R$. This shows that $(p)$ is a maximal ideal.

???+ note "Corollary"
    Let $R$ be a Principal Ideal Domain and $r$ be a non-zero element of $R$. Then $r$ is a prime element if and only if $r$ is an irreducible element.

The analysis of Bézout's identity in the previous section can be extended to Principal Ideal Domains.

???+ note "Theorem"
    Let $R$ be a Principal Ideal Domain and $a,b\in R$ be non-zero elements. Let $d\in R$ be a generator of the ideal $(a,b)$. Then $d$ is the greatest common divisor of $a$ and $b$, unique up to associates; furthermore, there exist $x,y\in R$ such that $ax+by=d$ holds.

In other words, [Bézout's Identity](../number-theory/bezouts.md) still holds in a Principal Ideal Domain. While the greatest common divisor exists in both, the main difference between a Euclidean domain and a Principal Ideal Domain is that in the former, the greatest common divisor can be computed efficiently via the Euclidean algorithm, whereas there is generally no such efficient algorithm in a Principal Ideal Domain.

### Unique Factorization Domain

A more general concept than a Principal Ideal Domain is the Unique Factorization Domain. The unique factorization theorem for integers is known as the [Fundamental Theorem of Arithmetic](../number-theory/basic.md#fundamental-theorem-of-arithmetic). Similar unique factorization theorems actually hold in some integral domains that are not Principal Ideal Domains. Such integral domains are called Unique Factorization Domains.

???+ abstract "Unique Factorization Domain"
    For an integral domain $R$, if any non-zero and non-invertible element $r$ can be written in the form $r=p_1\cdots p_n$, where $p_1,\cdots,p_n$ are (possibly repeating) irreducible elements, and this factorization is unique up to associates and reordering, then the integral domain $R$ is called a **Unique Factorization Domain** (UFD).

The Fundamental Theorem of Arithmetic states that the ring of integers $\mathbf Z$ is a Unique Factorization Domain.

We previously provided a counterexample where an irreducible element is not a prime element, involving the integral domain $\mathbf Z[\sqrt{-5}]$, where the unique factorization theorem does not hold. However, in all Unique Factorization Domains, irreducible elements and prime elements are equivalent.

???+ note "Theorem"
    For a Unique Factorization Domain $R$ and its non-zero element $a\in R$, $a$ is a prime element if and only if $a$ is an irreducible element.
    
    ??? note "Proof"
        We only need to prove that irreducible elements are prime elements. For an irreducible element $r$, if $r\mid ab$, there exists $c\in R$ such that $ab=rc$. Since $R$ is a UFD, we can factor $a, b,$ and $c$ into products of irreducible elements. Comparing both sides, by the uniqueness of factorization, $r$ must be associated with some irreducible factor of $a$ or $b$, so $r$ divides either $a$ or $b$. This shows that $r$ is also a prime element.

Every Principal Ideal Domain is a Unique Factorization Domain.

???+ note "Theorem"
    Every Principal Ideal Domain is a Unique Factorization Domain.
    
    ??? note "Proof"
        Let $R$ be a PID, and $r\in R$ be neither zero nor invertible. To show that $r$ can be uniquely factored into a product of irreducible elements, we proceed in two steps: first, prove the existence of the factorization, then prove its uniqueness.
        
        The existence of the factorization is natural. If $r$ is already irreducible, no further factorization is needed; otherwise, there exist $r_1,r_2$ such that $r=r_1r_2$ where neither $r_1$ nor $r_2$ is invertible. Furthermore, if $r_1$ and $r_2$ are both irreducible, no further factorization is needed; otherwise, we can continue to factor the non-irreducible components. Thus, as long as the product does not consist entirely of irreducible elements, the factorization process can continue. The factorization must terminate in a finite number of steps. Otherwise, the Axiom of Choice guarantees the existence of an infinitely long chain of elements $\{r_{(i)}\}_{i=0}^\infty$ such that $r_{(0)}=r$ and $r_{(i+1)}\mid r_{(i)}$ for all $i\in\mathbf N$, where these divisibility relations are strict (i.e., no two elements in the chain are associates). In the language of ideals, this corresponds to a strictly ascending chain of ideals: $I_{0}\subset I_{1}\subset \cdots\subset I_{i}\subset\cdots\subset R$, where $I_i=(r_{(i)})$. It is easy to verify that the union of these ideals $I=\bigcup_{i=0}^\infty I_i$ is also an ideal, and thus must be a principal ideal. Let $a$ be the generator of $I$. Then there exists $n\in\mathbf N$ such that $a\in I_n$. Therefore, $I=(a)\subseteq I_n$. This shows that such a strictly ascending chain of ideals cannot exist, so the factorization process must terminate in a finite number of steps.
        
        Next, we prove the uniqueness of the factorization. We can use induction on the number of factors. The key step is to verify that if $r=p_1p_2\cdots p_n=q_1q_2\cdots q_m$ with $n\le m$, then $p_1$ must be associated with some $q_j$. We use the previous result: in a PID, irreducible elements are prime. Since $p_1$ is irreducible, it is prime, so by induction on the product on the right, there must exist some $q_j$ such that $p_1\mid q_j$. Thus, there exists $c\in R$ such that $q_j=p_1c$. Since $q_j$ and $p_1$ are irreducible, $c$ must be invertible, so $p_1$ and $q_j$ are associates. We can then use the cancellation law to remove $p_1$ and $q_j$ from both sides, absorbing the associate factor into one of the remaining elements. By the inductive hypothesis, the number of irreducible factors in $p_2\cdots p_n$ and $q_1\cdots q_{j-1}q_{j+1}\cdots q_m$ must be equal, and they are the same up to associates. The theorem is proved.

Finally, the existence of the greatest common divisor still holds in a Unique Factorization Domain.

???+ note "Theorem"
    Let $R$ be a Unique Factorization Domain and $a,b\in R$ be non-zero elements, which can be factored as $a=up_1^{r_1}\cdots p_n^{r_n}$ and $b=vp_1^{s_1}\cdots p_n^{s_n}$, where $u,v$ are invertible elements, $p_1,\cdots,p_n$ are distinct irreducible elements, and $r_i,s_i$ are natural numbers. Then, a greatest common divisor is $d=p_1^{\min\{r_1,s_1\}}\cdots p_n^{\min\{r_n,s_n\}}$.

This actually shows that the property of the existence of a greatest common divisor is weaker than the Unique Factorization Theorem itself[^gcd-domain].

[^gcd-domain]: An integral domain where every pair of elements has a greatest common divisor is called a GCD domain. Every UFD is a GCD domain, but the converse is not necessarily true.

### Example: Quadratic Integer Rings

Further reading: [Quadratic Fields](../number-theory/quadratic.md)

The understanding of abstract algebra cannot be separated from examples. It was precisely because the study of Fermat's Last Theorem required investigating the properties of a certain class of algebraic integers that ring theory gradually developed [^ring-theory-history]. Here, we discuss the simplest algebraic integers, namely, quadratic integers. The proofs of many conclusions in this section require complex knowledge of algebraic number theory and are therefore omitted.

A **quadratic integer** is a complex root of a monic quadratic equation with integer coefficients, $\alpha^2 + b\alpha + c = 0$. All quadratic integers can be expressed in the form

$$
\alpha=a+b\omega,~(a,b\in\mathbf Z)
$$

where

$$
\omega=\begin{cases}
\dfrac{1+\sqrt{D}}{2},& D\equiv 1\pmod 4,\\
\sqrt D,& D\equiv 2,3\pmod 4,
\end{cases}
$$

and $D$ is square-free.

??? note "Analysis"
    According to the quadratic formula, the roots of this equation can be written as
    
    $$
    \alpha=\frac{-b\pm\sqrt{b^2-4c}}{2}.
    $$
    
    When $b = 2k + 1$ is odd, this root can be written as
    
    $$
    \alpha=-k-\frac{1\pm\sqrt{4(k^2+k-c)+1}}{2}.
    $$
    
    Otherwise, when $b = 2k$ is even, this root can be written as
    
    $$
    \alpha=-k\pm\sqrt{k^2-c}.
    $$
    
    Thus, we can conclude that quadratic integers must have the form stated above.

It is easy to verify that for such an $\omega$, the set $\mathbf Z[\omega] = \{a + b\omega : a, b \in \mathbf Z\}$ forms a ring. This is called a **quadratic integer ring**, and its field of fractions is the quadratic field $\mathbf Q(\sqrt D)$. When $D > 0$, all quadratic integers are real numbers, so it is also called a **real quadratic integer ring**; when $D < 0$, quadratic integers other than integers are complex numbers, so it is also called an **imaginary quadratic integer ring**.

All quadratic integer rings $\mathbf Z[\omega]$ are integral domains. Among them, when $D = -1$, $\mathbf Z[\sqrt{-1}]$ (or denoted as $\mathbf Z[\mathrm{i}]$) is also called the Gaussian integer ring; when $D = -3$, $\mathbf Z\left[\dfrac{1+\sqrt{-3}}{2}\right]$ is called the Eisenstein integer ring.

For a quadratic integer $a + b\omega$, we define its **conjugate** as $a + b\bar\omega$, where

$$
\bar\omega=\begin{cases}
\dfrac{1-\sqrt{D}}{2},& D\equiv 1\pmod 4,\\
-\sqrt D,& D\equiv 2,3\pmod 4,
\end{cases}
$$

Note that since quadratic integers are real when $D > 0$, the concept of conjugate here is not exactly the same as the conjugate of a complex number, but both are special cases of the conjugate of algebraic elements in field theory. Conjugate quadratic integers are roots of the same quadratic equation with integer coefficients.

On a quadratic integer ring, we can define the **norm**

$$
\begin{aligned}
N(a+b\omega)&=(a+b\omega)(a+b\bar\omega)\\
&=\begin{cases}
a^2+ab+\dfrac{1-D}{4}b^2,& D\equiv 1\pmod 4,\\
a^2-Db^2,& D\equiv 2,3\pmod 4.
\end{cases}
\end{aligned}
$$

The norm of a quadratic integer is always an integer. In particular, when $D < 0$, the norm is always a natural number. The norm preserves the multiplicative structure, i.e., $N(ab) = N(a)N(b)$.

The invertible elements (units) in a quadratic integer ring are exactly those elements whose norm is $\pm 1$. For the case $D > 0$, this is equivalent to considering the solutions to the [Pell equation](../number-theory/pell-equation.md) $x^2 - Dy^2 = \pm 1$ or $x^2 - Dy^2 = \pm 4$. For the case $D < 0$, it is easy to verify that, except for the two special cases where the invertible elements in the Gaussian integer ring $\mathbf Z[\mathrm{i}]$ are $\{\pm 1, \pm \mathrm{i}\}$ and in the Eisenstein integer ring $\mathbf Z[\omega]$ are $\{\pm 1, \pm \omega, \pm \omega^2\}$, all other invertible elements are just $\{\pm 1\}$.

The norm $N(\alpha)$ defined on a quadratic integer ring can be used to prove that it is a Euclidean domain. For the case $D > 0$, one needs to use its absolute value $|N(\alpha)|$ as the norm in the definition of a Euclidean domain. Using the norm obtained in this way, it can be proven that when $D < 0$,

$$
D=-1,-2,-3,-7,-11
$$

or when $D > 0$,

$$
D=2, 3, 5, 6, 7, 11, 13, 17, 19, 21, 29, 33, 37, 41, 57, 73
$$

The quadratic integer rings corresponding to these integers are Euclidean domains under the norm $|N(\cdot)|$. However, the norm in the definition of a Euclidean domain is not necessarily the norm defined above. For example, when $D = 14, 69$, the corresponding quadratic integer rings are also Euclidean domains, but they require the use of other norms. For the case $D < 0$, it can be proven that the cases given above are all the Euclidean domains among quadratic integer rings.

Using more complex methods, one can also determine whether a certain quadratic integer ring is a Principal Ideal Domain (PID). It can be proven that when $D < 0$, only

$$
D=-1,-2,-3,-7,-11,-19,-43,-67,-163
$$

correspond to quadratic integer rings that are PIDs. Comparing this with the results above, we can see that cases such as $D = -19$ provide examples of PIDs that are not Euclidean domains. When $D > 0$, there is currently no complete result.

However, it can be proven that in quadratic integer rings, being a Unique Factorization Domain (UFD) is equivalent to being a PID. The results above show that, for example, $\mathbf Z[\sqrt{-5}]$ is not a PID, and therefore not a UFD. We have already practically demonstrated through an example that it does not have unique factorization, namely

$$
9=3\times3=(2+\sqrt{-5})\times(2-\sqrt{-5}).
$$

Using the same example, we can show that the ideal $(3, 2+\sqrt{-5})$ is also not a principal ideal. We will see later that a simple example of a UFD that is not a PID is the polynomial ring $\mathbf Z[x]$.

Although many quadratic integer rings are not UFDs, they are all [Dedekind domains](https://en.wikipedia.org/wiki/Dedekind_domain). This means that every non-trivial ideal in a quadratic integer ring can be uniquely factored into a product of prime ideals. However, if the quadratic integer ring itself is not a PID, these prime ideal factors do not necessarily correspond to prime elements, so the Fundamental Theorem of Arithmetic (i.e., numbers decomposing into a product of primes) no longer holds: this was the original motivation for studying ideals rather than numbers.

## Polynomial Rings

Further reading: [Introduction to Polynomial Techniques](../poly/intro.md)

In competitive programming, one often encounters various operations on polynomials. Operations such as polynomial multiplication, inversion, and remainder can be viewed as generalizations of arithmetic operations on rings. Using the language of abstract algebra, one can understand the properties of related operations on polynomial rings more quickly.

???+ abstract "Polynomial"
    For a non-zero commutative unital ring $R$, a **polynomial** over $R$ is a formal sum
    
    $$
    \sum_{k=0}^{n}a_kx^k = a_0+a_1x+\cdots+a_{n-1}x^{n-1}+a_nx^n,
    $$
    
    where $n \in \mathbf N$, and for each $k$, $a_k \in R$. These $a_k$ are called the **coefficients** of the polynomial, and the corresponding $a_kx^k$ are called the **terms** of the polynomial. The $k$ in the term $a_kx^k$ is called the **degree** of that term.
    
    A polynomial where all coefficients are zero (the zero element) is called the **zero polynomial**, denoted as $0$. For other polynomials, let $a_n \neq 0$ be the coefficient of the term with the highest degree among those with non-zero coefficients. In this case, the natural number $n$ is called the **degree** of the polynomial, the term $a_nx^n$ is called the **leading term**, and $a_n$ is called the **leading coefficient**. A polynomial whose leading coefficient is one (the identity element) is called a **monic** polynomial. The degree of the zero polynomial is not specified, or is defined as $-\infty$.

The $x$ appearing in the polynomial notation is called the **indeterminate**. It has no inherent meaning and no range of values. Its existence serves only to mark the position of the coefficients via its exponent. Therefore, a polynomial can also be written as a sequence over $R$

$$
(a_0,a_1,...,a_{n-1},a_n,0,0,\cdots).
$$

However, such a sequence can only have a finite number of non-zero terms. If two polynomials have the same coefficient sequence, they are said to be equal. This is equivalent to saying that after padding with zero coefficients, their formal sums are identical. In the following, we will no longer distinguish between the notation of formal sums for equal polynomials: if necessary, readers can fill in the missing zero coefficients themselves.

Sometimes it is necessary to substitute elements from the ring into the indeterminate of a polynomial. For example, if $f(x)$ is a polynomial over $R$ and $a \in R$, the result of substituting $a$ into $f(x)$ is $f(a)$. Its meaning is: in the formal sum of the polynomial, replace $x$ with $a$ to obtain an arithmetic expression in $R$, and $f(a)$ is the result of evaluating this expression in $R$.

??? info "Polynomials vs. Polynomial Functions"
    Readers should not confuse these two concepts. A polynomial is just a finite sequence of coefficients; it does not automatically become a function. Although the operation of substituting elements of the ring into the indeterminate does map a polynomial to a polynomial function, this mapping is not necessarily injective. For example, $f(x) = x^p - x$ as a polynomial over the field $\mathbf F_p$ is clearly not the zero polynomial; however, as a polynomial function $\mathbf F_p \rightarrow \mathbf F_p$, it is identically zero (by Fermat's Little Theorem). Although the concepts are different, many concepts of polynomial functions can be extended to polynomials, such as defining (formal) [derivatives](../poly/intro.md#derivative), [indefinite integrals](../poly/intro.md#derivative), and [composition](../poly/intro.md#composition) of polynomials by imitating those of polynomial functions. These formal operations do not depend on any topological structure, yet many operational rules still hold.

For polynomials

$$
\begin{aligned}
f(x)&=a_0+a_1x+\cdots+a_{n-1}x^{n-1}+a_nx^n,\\
g(x)&=b_0+b_1x+\cdots+b_{n-1}x^{n-1}+b_nx^n,
\end{aligned}
$$

polynomial addition is defined as

$$
f(x)+g(x) = (a_0+b_0)+(a_1+b_1)x+\cdots+(a_{n-1}+b_{n-1})x^{n-1}+(a_n+b_n)x^n,
$$

and polynomial multiplication is defined as

$$
f(x)g(x) = a_0b_0+(a_1b_0+a_0b_1)x+(a_2b_0+a_1b_1+a_0b_2)x^2+\cdots,
$$

where the coefficient of the $x^k$ term is $\sum_{i=0}^k a_{k-i}b_i$. Under these defined addition and multiplication operations, it can be proven that the set of all polynomials over $R$ forms a ring, denoted as $R[x]$.

The degree of a polynomial $f(x)$ is denoted as $\deg f(x)$. Polynomials of degree zero are constant polynomials, and they, along with the zero polynomial, correspond to the embedding of $R$ into $R[x]$. Clearly, $R$ has zero divisors if and only if $R[x]$ has zero divisors.

???+ note "Theorem"
    The polynomial ring $R[x]$ is an integral domain if and only if $R$ is an integral domain.

In a polynomial ring $R[x]$ over an integral domain $R$, the results of addition and multiplication satisfy

$$
\begin{aligned}
\deg(f(x)+g(x)) &\le \max\{\deg f(x),\deg g(x)\},\\
\deg(f(x)g(x)) &= \deg f(x) + \deg g(x).
\end{aligned}
$$

where we set $\deg 0 = -\infty$. Therefore, the invertible elements in a polynomial ring must be the invertible elements among its constant polynomials. Any polynomial of degree one or higher is not invertible.

The following discussion will be limited to polynomials over integral domains.

???+ info "Convention"
    In the following, we will use the terms "polynomial over ring $R$" and "polynomial in the polynomial ring $R[x]$" interchangeably. For example, a polynomial being irreducible over ring $R$ means it is irreducible in the ring $R[x]$. Furthermore, if $R$ is a subring of $S$, then a polynomial over $R$ automatically becomes a polynomial over $S$; this will not be explicitly stated further.

### Polynomial Rings over Fields

Among polynomial rings over integral domains, the simplest are those over fields. In the polynomial ring $F[x]$ over a field $F$, division with remainder can be defined because coefficients can be divided. Let the norm of a non-zero polynomial $f(x)$ be $N(f(x)) = \deg f(x)$. For any polynomial $f(x)$ and non-zero polynomial $g(x)$ in $F[x]$, division with remainder is clearly possible:

$$
f(x)=g(x)q(x)+r(x),
$$

where $q(x), r(x) \in F[x]$, and either $r(x) = 0$ or $\deg r(x) < \deg g(x)$. This shows that polynomial rings over fields are Euclidean domains.

???+ note "Theorem"
    The polynomial ring $F[x]$ over a field $F$ is a Euclidean domain, a Principal Ideal Domain (PID), and a Unique Factorization Domain (UFD).

In competitive programming, due to computational precision issues, we often consider the polynomial ring $\mathbf F_p[x] = (\mathbf Z/p\mathbf Z)[x]$, where the modulus $p$ is required to be a prime number. Such rings allow operations like the Euclidean algorithm. However, the polynomial ring $(\mathbf Z/n\mathbf Z)[x]$ for an arbitrary modulus $n$ is not even an integral domain.

The existence of division with remainder implies that the roots of a polynomial correspond to its linear factors.

???+ abstract "Root"
    A **root** of a polynomial $f(x)$ is an element $\xi \in F$ such that $f(\xi) = 0$.

???+ note "Theorem"
    For a polynomial $f(x)$ over a field $F$ and an element $\xi \in F$, $\xi$ is a root of $f(x)$ if and only if $f(x)$ has a linear factor $(x - \xi)$.
    
    ??? note "Proof"
        Division with remainder implies the existence of $q(x), r(x)$ such that $f(x) = q(x)(x - \xi) + r(x)$ with $\deg r(x) < \deg(x - \xi) = 1$. Thus, $r(x)$ is a constant polynomial or the zero polynomial. Let $r(x) = c$; then $f(x) = q(x)(x - \xi) + c$. Substituting $x = \xi$, we get $0 = f(\xi) = c$, which means $f(x) = q(x)(x - \xi)$.

The concept of a root can be extended to multiple roots.

???+ abstract "Multiple Root"
    If a polynomial $f(x)$ has a factor $(x - \xi)^k$ but $(x - \xi)^{k+1}$ does not divide $f(x)$, then $\xi$ is called a **root of multiplicity $k$** of $f(x)$. If $k > 1$, the root $\xi$ is called a **multiple root**; if $k = 1$, the root $\xi$ is called a **simple root**.

???+ note "Theorem"
    If a polynomial $f(x)$ over a field $F$ has roots $\xi_1, \dots, \xi_k$ (possibly with repetitions), then it must have the factor $(x - \xi_1)\cdots(x - \xi_k)$. Furthermore, if $f(x)$ is a polynomial of degree $n$ over a field $F$, it has at most $n$ roots (counting multiplicity).
    
    ??? note "Proof"
        Note that $F[x]$ is a Unique Factorization Domain.

Although polynomials over fields satisfy the unique factorization theorem, there is no general method to determine whether a given polynomial is irreducible. Cases with small degrees are relatively easy. For example, all linear polynomials are irreducible. In specific fields, all irreducible polynomials are linear. Such fields are called [Algebraically Closed Fields](./field-theory.md#algebraically-closed-fields). In such fields, every polynomial of degree greater than zero has a root, so any polynomial of degree greater than one can be further decomposed. An example is the complex field $\mathbf C$. In the real field $\mathbf R$, there exist irreducible quadratic polynomials; in the rational field $\mathbf Q$, the structure of irreducible polynomials is even more complex. The [Field Theory](./field-theory.md) page provides further discussion on polynomials over rational and finite fields.

The above conclusions concern polynomials over fields. Polynomials over more general integral domains can often be reduced to these cases.

Now consider the polynomial ring $R[x]$ over a Unique Factorization Domain $R$. Performing operations directly in $R[x]$ is restricted because coefficients often cannot be divided. We can extend $R$ to its field of fractions $F$ and consider the factorization of $f(x) \in R[x]$ in $F[x]$. Since $F[x]$ is a UFD, we can deduce the factorization in $R[x]$ from the factorization in $F[x]$. Fortunately, this approach is always feasible.

???+ note "Gauss's Lemma"
    For a UFD $R$ and its field of fractions $F$, if $f(x) \in R[x]$ and $f(x) = A(x)B(x)$ in $F[x]$, then there exist $s, t \in F$ such that $a(x) = sA(x) \in R[x]$, $b(x) = tB(x) \in R[x]$, and $f(x) = a(x)b(x)$. Therefore, if a polynomial $f(x)$ of degree greater than zero is irreducible in $R[x]$, it is also irreducible in $F[x]$.
    
    ??? note "Proof"
        Suppose $f(x) \in R[x]$ is reducible in $F[x]$, with $f(x) = A(x)B(x)$. Let $r_a$ and $r_b$ be the least common multiples of the denominators of all coefficients in $A(x)$ and $B(x)$, respectively. Then $\tilde a(x) = r_aA(x)$ and $\tilde b(x) = r_bB(x)$ are polynomials over $R$. Let $r = r_ar_b$; then $rf(x) = \tilde a(x)\tilde b(x)$. If $r$ is an invertible element in $R$, we can take the factorization $f(x) = (r^{-1}\tilde a(x))\tilde b(x)$, which satisfies the lemma.
        
        Otherwise, if $r$ contains an irreducible factor $p$, we must show that this factor can be canceled from both sides while keeping all coefficients in the integral domain $R$. Note that $p$ must be a prime element, so $(p)$ is a prime ideal. Modulo $p$ on both sides, we get $0 = \bar a(x)\bar b(x)$ in $(R/(p))[x]$, where $\bar a$ and $\bar b$ are the polynomials after reduction. Since $R/(p)$ is an integral domain, $(R/(p))[x]$ is also an integral domain, so we can set $\bar a(x) = 0$. This means $p$ divides all coefficients of $\tilde a(x)$. Thus, the factor $p$ can be canceled from both sides.
        
        By the definition of a UFD, $r$ has only finitely many such irreducible factors, so after finitely many cancellations, it reduces to the case where $r$ is an invertible element in $R$. The lemma is proved.

???+ note "Corollary"
    For a UFD $R$ and its field of fractions $F$, if $f(x) \in R[x]$ and all coefficients of $f(x)$ are coprime (i.e., their greatest common divisor is the identity element of $R$), then $f(x)$ is irreducible in $R[x]$ if and only if it is irreducible in $F[x]$.

In other words, irreducible elements in the ring of polynomials with integer coefficients $\mathbf Z[x]$ are also irreducible in $\mathbf Q[x]$. An effective method for determining the irreducibility of polynomials with integer coefficients is Eisenstein's Criterion. By Gauss's Lemma, it also provides a method for polynomials with rational coefficients.

???+ note "Eisenstein's Criterion"
    Let $f(x) = a_0 + a_1x + \cdots + a_{n-1}x^{n-1} + a_nx^n$ be a polynomial of degree $n$ with integer coefficients. If there exists a prime $p$ such that $p \mid a_i$ for all $i = 0, 1, \dots, n-1$, $p \nmid a_n$, and $p^2 \nmid a_0$, then $f(x)$ is irreducible over the rational field $\mathbf Q$. If $\gcd(a_0, a_1, \dots, a_n) = 1$, then $f(x)$ is also irreducible over the ring of integers $\mathbf Z$.
    
    ??? note "Proof"
        Using Gauss's Lemma, if $f(x)$ is reducible over $\mathbf Q$, it is also reducible over $\mathbf Z$. Let $f(x) = b(x)c(x)$ be its factorization in $\mathbf Z[x]$. Reducing both sides modulo $p$ gives a factorization $\overline{f}(x) = \overline{b}(x)\overline{c}(x)$ in $\mathbf F_p[x]$. However, the conditions of the theorem imply $\overline{f}(x) = x^n$, so there must exist an integer $m$ such that $\overline{b}(x) = x^m$ and $\overline{c}(x) = x^{n-m}$, where $0 < m < n$. Thus, the constant terms $b_0$ and $c_0$ of $b(x)$ and $c(x)$ are multiples of $p$. Consequently, the constant term $a_0 = b_0c_0$ of $f(x)$ must be a multiple of $p^2$, which contradicts the given condition.

??? example "Example"
    1. The polynomial $x^3 - 2$ is irreducible in $\mathbf Q[x]$. Apply Eisenstein's Criterion with $p = 2$.
    2. The polynomial $x^4 + 1$ is irreducible in $\mathbf Q[x]$. Otherwise, $(x+1)^4 + 1 = x^4 + 4x^3 + 6x^2 + 4x + 2$ would also be reducible. However, applying Eisenstein's Criterion with $p = 2$ shows that the latter is irreducible.

For a UFD $R$, since the polynomial ring over its field of fractions $F$ is a UFD, and Gauss's Lemma shows that factorizations in $F[x]$ and $R[x]$ correspond, $R[x]$ is also a UFD. Thus, we have the following theorem:

???+ note "Theorem"
    The polynomial ring $R[x]$ is a UFD if and only if $R$ is a UFD.

$\mathbf Z[x]$ provides an example of a UFD that is not a PID. For instance, in $\mathbf Z[x]$, the ideal $(2, x)$ is not a principal ideal.

There are many ways to extend polynomial rings to larger sets. For example, for a polynomial ring $R[x]$ over an integral domain, one can extend it to its field of fractions, denoted $R(x)$. This field is often called the **field of rational fractions**, where elements are of the form $\dfrac{f(x)}{g(x)}$, with $f(x)$ and $g(x)$ being polynomials.

### Multivariate Polynomial Rings

Polynomial rings can be generalized to cases involving multiple indeterminates. For a commutative ring with identity $R$, one can define the polynomial ring over $R$, which is the univariate polynomial ring $R[x]$. Furthermore, one can define the polynomial ring over $R[x]$ as $R[x][y]$, which can be viewed as the bivariate polynomial ring $R[x, y]$ over $R$. By induction, one can define the $k$-variate polynomial ring $R[x_1, \dots, x_k]$ over $R$. When $R$ is an integral domain, any multivariate polynomial ring over it is also an integral domain; similarly, the property of being a unique factorization domain (UFD) can also be extended to any multivariate polynomial ring.

### Formal Power Series Rings

One can also consider cases where the formal sum has an arbitrary number of non-zero coefficients. A **formal power series** over a commutative ring with identity $R$ is defined as

$$
\sum_{k=0}^\infty a_kx^k=a_0+a_1x+a_2x^2+\cdots.
$$

Analogous to the polynomial ring $R[x]$, one can define addition and multiplication between power series. Furthermore, these formal power series form a ring, denoted by $R[[x]]$. Here, formal power series do not require consideration of convergence, as each formal power series is essentially just its sequence of coefficients, without being endowed with any additional topological structure.

The structure of the formal power series ring is quite interesting. In a polynomial ring over an integral domain, the only invertible elements are constants. However, in a formal power series ring, we can have

$$
(1-x)^{-1}=\sum_{k=0}^\infty x^k=1+x+x^2+\cdots.
$$

This phenomenon is universal. As long as the constant term $a_0$ of a formal power series is an invertible element in $R$, then $\sum_{k=0}^\infty a_kx^k$ is also invertible. This is because if we set

$$
\left(\sum_{k=0}^\infty a_kx^k\right)\left(\sum_{k=0}^\infty b_kx^k\right)=1,
$$

then, by listing the equations that the coefficients must satisfy, we can recursively obtain the expression for $b_k$, which involves only the inverse of $a_0$.

Various operations can be defined on the formal power series ring, such as inversion, division, composition inversion, formal derivatives, and elementary functions; see [Introduction to Polynomial Techniques](../poly/intro.md) for details.

### Formal Laurent Series Rings

The formal power series ring can be further extended to allow terms with negative exponents. A **formal Laurent series** over a commutative ring with identity $R$ is defined as

$$
\sum_{k=N}^\infty a_kx^k,
$$

Here, $N \in \mathbf Z$. Therefore, a formal Laurent series can have a finite number of terms with negative exponents. Extending the previous addition and multiplication to formal Laurent series yields the formal Laurent series ring, denoted by $R((x))$. If $F$ is a field, then $F((x))$ is also a field.

The formal Laurent series ring has applications in [Lagrange Inversion](../poly/lagrange-inversion.md).

## Chinese Remainder Theorem

Related reading: [Chinese Remainder Theorem](../number-theory/crt.md)

In number theory, the Chinese Remainder Theorem is often used to solve systems of number-theoretic equations. For general commutative rings with identity, the Chinese Remainder Theorem can be established similarly. Each congruence equation is equivalent to specifying the image of an unknown in a certain quotient ring; thus, the Chinese Remainder Theorem in a commutative ring with identity is equivalent to determining an element in the ring through its images in these quotient rings.

This discussion can be translated into formal language. For a non-zero commutative ring with identity $R$ and its ideals $I_1, \dots, I_n$, consider the ring homomorphism $\varphi: R \rightarrow R/I_1 \times \dots \times R/I_n$, which maps $r$ to $(r+I_1, \dots, r+I_n)$. Here, $r+I_i$ is a coset, and $\times$ denotes the direct product of rings:

???+ abstract "Direct Product"
    For rings $R_1$ and $R_2$, one can define multiplication on the direct product of their additive groups $R_1 \times R_2$ component-wise. Then $R_1 \times R_2$ becomes a ring, called the **direct product** of rings $R_1$ and $R_2$, still denoted as $R_1 \times R_2$.

The kernel of the homomorphism $\varphi$ is $\ker\varphi = I_1 \cap \dots \cap I_n$. The question the Chinese Remainder Theorem seeks to answer is under what conditions such a mapping is surjective.

In the case of number theory, the theorem requires the moduli to be coprime. This condition can be generalized to the context of ring theory.

???+ abstract "Comaximal"
    Let $R$ be a ring with ideals $I$ and $J$. If $I+J=R$, then $I$ and $J$ are said to be **comaximal**.

In the case of a ring with identity, if we consider principal ideals $(a)$ and $(b)$, this condition is equivalent to the existence of $x, y \in R$ such that $ax+by=1$, which is analogous to Bézout's identity when integers are coprime. Using this definition, one can establish the **Chinese Remainder Theorem** for commutative rings with identity, completely mimicking the case of the ring of integers.

???+ note "Chinese Remainder Theorem"
    Let $R$ be a non-zero commutative ring with identity and $I_1, \dots, I_n$ be its ideals. If they are pairwise comaximal, then the ring homomorphism $\varphi$ defined above is surjective, and its kernel is equal to the product of these ideals, $\ker\varphi = I_1 \cap \dots \cap I_n = I_1 \cdots I_n$. Therefore,
    
    $$
    R/(I_1\cdots I_n)=R/(I_1\cap\cdots\cap I_n)\cong R/I_1\times\cdots\times R/I_n.
    $$
    
    ??? note "Proof"
        The theorem is rich in content, but there are only two conclusions that need to be proven: that $\varphi$ is surjective and that $I_1 \cap \dots \cap I_n = I_1 \cdots I_n$. The key lies in utilizing the comaximal condition effectively.
        
        First, prove the case for $n=2$. Because ideals $I_1$ and $I_2$ are comaximal, i.e., $I_1+I_2=R$, the identity element $1$ in $R$ can be written as $a_1+a_2$, where $a_i \in I_i$. Since $a_1 \in I_1$ and $a_1 = 1-a_2 \in 1+I_2$, we have $\varphi(a_1) = (I_1, 1+I_2)$; similarly, $\varphi(a_2) = (1+I_1, I_2)$. Thus, $(\varphi(a_2), \varphi(a_1))$ acts like a "basis" in a vector space. Therefore, for any image $(r_1+I_1, r_2+I_2)$, we can find a preimage $r_1a_2+r_2a_1$ under the homomorphism $\varphi$. This shows that $\varphi$ is surjective.
        
        It remains to prove $I_1 \cap I_2 = I_1I_2$. For general rings, $I_1I_2 \subseteq I_1 \cap I_2$ always holds; the key is the reverse inclusion. For any $r \in I_1 \cap I_2$, we have $r = r(a_1+a_2) = ra_1+ra_2 \in I_1I_2$. Thus, $I_1 \cap I_2 \subseteq I_1I_2$ also holds. Therefore, the claim is proven.
        
        For the case $n>2$, mathematical induction is required. The key step in the induction is to prove that for pairwise comaximal ideals $I_1, \dots, I_n$, the ideal $I_1$ and the ideal $I_2 \cdots I_n$ are comaximal. Since $I_1$ is comaximal with $I_2, \dots, I_n$, for each $i=2, \dots, n$, there exist $a_i \in I_1$ and $b_i \in I_i$ such that $1 = a_i+b_i$ holds. Consequently, $1 = (a_2+b_2) \cdots (a_n+b_n)$ holds. Therefore, $1 \in (b_2 \cdots b_n) + I_1 \subseteq I_1 + (I_2 \cdots I_n)$. This shows that the ideals $I_1$ and $I_2 \cdots I_n$ are comaximal.

### Application: Lagrange Interpolation Formula

Related reading: [Lagrange Interpolation](../numerical/interp.md#lagrange-interpolation), [Fast Polynomial Interpolation](../poly/multipoint-eval-interpolation.md#fast-polynomial-interpolation)

The interpolation problem refers to finding a polynomial $f(x)$ over a field $F$ such that $f(x_i) = y_i$ for all $i=1, \dots, n$, given a series of points $\{(x_i, y_i)\}_{i=1}^n$. We assume all $x_i$ are distinct. The Lagrange interpolation formula provides a general solution to this problem.

For a polynomial $f(x)$ over a field $F$, the condition $f(x_i) = y_i$ is equivalent to $x_i$ being a root of the polynomial $f(x) - y_i$, which is equivalent to $(x-x_i) \mid (f(x) - y_i)$, or $f(x) \equiv y_i \pmod{x-x_i}$. Thus, the interpolation problem is equivalent to solving the system of congruences

$$
\begin{cases}
f(x)\equiv y_1&\pmod{x-x_1},\\
f(x)\equiv y_2&\pmod{x-x_2},\\
\cdots\\
f(x)\equiv y_n&\pmod{x-x_n}.
\end{cases}
$$

These linear polynomials $\{x-x_i\}_{i=1}^n$ are pairwise coprime. According to the Chinese Remainder Theorem, the solution to the problem must have the form

$$
f(x)=\sum_{i=1}^ny_iM_i(x),
$$

Here, $M_i(x) = m_i(x) \prod_{j \neq i} (x-x_j)$ and $M_i(x) \equiv 1 \pmod{x-x_i}$. Based on the equivalence derived earlier, this is equivalent to $M_i(x_i) = 1$, which means

$$
m_i(x_i)\prod_{j\neq i}(x_i-x_j) = 1.
$$

We can take $m_i(x)$ to be a constant polynomial, i.e.,

$$
m_i(x) = \frac{1}{\prod_{j\neq i}(x_i-x_j)}.
$$

Thus, we obtain the Lagrange interpolation formula

$$
f(x)=\sum_{i=1}^ny_i\frac{\prod_{j\neq i}(x-x_j)}{\prod_{j\neq i}(x_i-x_j)}.
$$

In general, this method can be extended to derive the [Hermite Interpolation Formula](https://en.wikipedia.org/wiki/Hermite_interpolation), which allows for constraints on several derivative values of the polynomial at each point.

### Applications: Multiplicative Group of Integers Modulo $n$

Related reading: [Primitive Root](../number-theory/primitive-root.md), [Fundamental Theorem of Finitely Generated Abelian Groups](./group-theory.md#classification-theorem)

As an application of the Chinese Remainder Theorem and group theory, we discuss the structure of the multiplicative group of integers modulo $n$. In this section, we omit the overline notation for congruence classes.

The **multiplicative group of integers modulo $n$** refers to $(\mathbf Z/n\mathbf Z)^\times$, which is the multiplicative group of invertible elements (also called the unit group) in the quotient ring $\mathbf Z/n\mathbf Z$. The order of the group $(\mathbf Z/n\mathbf Z)^\times$ is $\varphi(n)$, because the necessary and sufficient condition for an element to have an inverse is that it is coprime to $n$. Here, $\varphi(n)$ is the [Euler's totient function](../number-theory/euler-totient.md). Furthermore, the group $(\mathbf Z/n\mathbf Z)^\times$ is always an Abelian group.

According to the Fundamental Theorem of Arithmetic, the modulus $n$ can be decomposed into a product of powers of distinct primes:

$$
n=p_1^{\alpha_1}\cdots p_s^{\alpha_s}.
$$

It is easy to verify that for ideals in the ring of integers, the condition of coprime ideals is equivalent to the condition that their generators are coprime. Therefore, applying the Chinese Remainder Theorem, we obtain

$$
\mathbf Z/n\mathbf Z\cong\mathbf Z/p_1^{\alpha_1}\mathbf Z\times\cdots\times\mathbf Z/p_s^{\alpha_s}\mathbf Z.
$$

Ring isomorphism implies that the corresponding multiplicative structures are also isomorphic, so

$$
(\mathbf Z/n\mathbf Z)^\times\cong(\mathbf Z/p_1^{\alpha_1}\mathbf Z)^\times\times\cdots\times(\mathbf Z/p_s^{\alpha_s}\mathbf Z)^\times.
$$

This shows that $\varphi(n)=\varphi(p_1^{\alpha_1})\cdots\varphi(p_s^{\alpha_s})$, meaning the Euler's totient function is a multiplicative function.

Therefore, to study the general case of a modulus, we only need to consider the case where the modulus is a prime power $p^k$. For the prime power case, we need to consider $p=2$ and $p$ as an odd prime separately:

-   For the case $p=2$, direct verification shows that $(\mathbf Z/2\mathbf Z)^\times\cong C_1$ and $(\mathbf Z/4\mathbf Z)^\times\cong C_2$. For the case $k\ge3$, we have $(\mathbf Z/2^k\mathbf Z)^\times\cong C_2\times C_{2^{k-2}}$.

    ??? note "Proof"
        Using the binomial theorem to calculate directly, we know that
        
        $$
        \begin{aligned}
        5^{2^{k-2}}=(1+2^2)^{2^{k-2}}&\equiv 1\pmod {2^k},\\
        5^{2^{k-3}}=(1+2^2)^{2^{k-3}}&\equiv 1+2^{k-1}\pmod {2^k}.
        \end{aligned}
        $$
        
        Thus, $5$ is an element of order $2^{k-2}$ in $(\mathbf Z/2^k\mathbf Z)^\times$. Meanwhile, $-1$ and $5^{2^{k-3}}$ are two distinct elements of order $2$, so $-1\notin\langle 5\rangle$. Therefore, the intersection of $\langle-1\rangle$ and $\langle 5\rangle$ is trivial. According to the characterization of the direct product of groups, we have
        
        $$
        (\mathbf Z/2^k\mathbf Z)^\times\cong\langle-1\rangle\times\langle 5\rangle\cong C_2\times C_{2^{k-2}}.
        $$
-   For the case where $p$ is an odd prime, it can be proven that $(\mathbf Z/p^k\mathbf Z)^\times$ is isomorphic to the cyclic group $C_{\varphi(p^k)}$.

    ??? note "Proof"
        To prove that $(\mathbf Z/p^k\mathbf Z)^\times$ is a cyclic group, using the Fundamental Theorem of Finite Abelian Groups, we only need to show that each of its Sylow $q$-subgroups is cyclic. First, for the Sylow $p$-subgroup, direct calculation shows that
        
        $$
        \begin{aligned}
        (1+p)^{p^{k-1}} &\equiv 1\pmod{p^k},\\
        (1+p)^{p^{k-2}} &\equiv 1+p^{k-1}\pmod{p^k}.
        \end{aligned}
        $$
        
        Thus, $(1+p)$ is an element of order $p^{k-1}$. In other words, the unique Sylow $p$-subgroup of $(\mathbf Z/p^k\mathbf Z)^\times$ is the cyclic group $\langle 1+p\rangle$.
        
        For other Sylow $q$-subgroups ($q\neq p$), we can transform them into the $k=1$ case via a group homomorphism. Consider the group homomorphism $\varphi:(\mathbf Z/p^k\mathbf Z)^\times\rightarrow(\mathbf Z/p\mathbf Z)^\times$, which maps the coset $r+p^k\mathbf Z$ to the coset $r+p\mathbf Z$. The size of the kernel of this map is $p^{k-1}$. Therefore, restricting the map $\varphi$ to the Sylow $q$-subgroup ($q\neq p$) of $(\mathbf Z/p^k\mathbf Z)^\times$, the kernel of the restricted map is trivial. Thus, this Sylow $q$-subgroup is isomorphic to the image of the map, which is the Sylow $q$-subgroup of $(\mathbf Z/p\mathbf Z)^\times$. Therefore, it suffices to prove that the Sylow $q$-subgroups of $(\mathbf Z/p\mathbf Z)^\times$ are all cyclic.
        
        Finally, we prove that the Sylow $q$-subgroups of $(\mathbf Z/p\mathbf Z)^\times$ are cyclic. Since $(\mathbf Z/p\mathbf Z)^\times$ is a finite Abelian group, we can decompose it according to its invariant factors as
        
        $$
        C_{n_1}\times\cdots\times C_{n_r}.
        $$
        
        where $n_1\mid n_2\mid \cdots \mid n_r$. Thus, in each direct product factor, there are $n_1$ elements whose orders divide $n_1$. If $r>1$, there must be strictly more than $n_1$ elements satisfying the equation $x^{n_1}=1$. However, $\mathbf Z/p\mathbf Z$ is a field, and a polynomial of degree $n_1$ over a field has at most $n_1$ roots, so $r=1$. That is, $(\mathbf Z/p\mathbf Z)^\times\cong C_{p-1}$.
        
        This proves that $(\mathbf Z/p^k\mathbf Z)^\times\cong C_{p^{k-1}}\times C_{p-1}\cong C_{\varphi(p^{k})}$.

The structure of the multiplicative group for a general modulus is thus determined. From the existing results, we know that the multiplicative group of integers modulo $n$ is cyclic if and only if the modulus $n$ takes the form

$$
1,2,4,p^k,2p^k
$$

where $p$ is an odd prime; otherwise, the multiplicative group of integers modulo $n$ must contain a subgroup $C_2\times C_2$ and cannot be cyclic. When the multiplicative group is cyclic, its generators are called **primitive roots** of the modulus. Therefore, the theorem here gives the necessary and sufficient conditions for the existence of primitive roots.

Of course, the analysis of the multiplicative group structure contains more information than just the conditions for the existence of primitive roots. It clearly reflects the orders of different elements in the multiplicative group. In the group $(\mathbf Z/n\mathbf Z)^\times$, an element $x$ satisfying $x^k=1$, which is a solution to the congruence equation $x^k\equiv 1\pmod n$, is called a **$k$-th root of unity modulo $n$**; an element whose order is exactly $k$ is called a **primitive $k$-th root of unity modulo $n$**. Using the structure of the multiplicative group, the existence and number of these roots of unity can be calculated precisely. Finally, the least common multiple of the orders of all elements in the group $(\mathbf Z/n\mathbf Z)^\times$, i.e., the smallest positive integer $k$ such that $x^k=1$ for all $x\in (\mathbf Z/n\mathbf Z)^\times$, expressed as a function of $n$, is the [Carmichael function](../number-theory/primitive-root.md#carmichael-function). A series of its properties can be derived from the structure of the multiplicative group.

## References

-   Dummit, D.S. and Foote, R.M. (2004) Abstract Algebra. 3rd Edition, John Wiley & Sons, Inc.
-   [Quadratic integer - Wikipedia](https://en.wikipedia.org/wiki/Quadratic_integer)
-   [Formal power series - Wikipedia](https://en.wikipedia.org/wiki/Formal_power_series)
-   [Multiplicative group of integers modulo $n$- Wikipedia](https://en.wikipedia.org/wiki/Multiplicative_group_of_integers_modulo_n)

[^ideal-history]: <https://en.wikipedia.org/wiki/Ideal_(ring_theory)#History>

[^simple-ring]: Consistent with the case of groups, such a ring is called a **simple ring**. A commutative simple ring can only be a field, while the case for non-commutative simple rings is much more complex.

[^gcd-domain]: An integral domain in which the greatest common divisor exists is called a [GCD domain](https://en.wikipedia.org/wiki/GCD_domain).

[^ring-theory-history]: A brief history of ring theory can be found [here](https://mathshistory.st-andrews.ac.uk/HistTopics/Ring_theory/).
