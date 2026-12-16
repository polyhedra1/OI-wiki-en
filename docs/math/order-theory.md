## Introduction

Order theory is a branch of mathematics that formalizes the concept of "order" using binary relations. Below are the basic definitions of this branch.

## Definitions

### Binary Relations

???+ note "Definition"
    A **binary relation** $R$ on a set $X$ and a set $Y$ is defined as a tuple $(X,Y,G(R))$, where $X$ is called the domain, $Y$ is called the codomain, and $G(R)\subseteq X\times Y=\{(x,y):x\in X,y\in Y\}$ is called the graph of the binary relation $R$. The statement $xRy$ holds if and only if $(x,y)\in G(R)$.
    
    If $X=Y$, the binary relation is called a homogeneous relation or an endorelation.
    
    Unless otherwise specified, all binary relations in the following text are homogeneous relations.

For example, divisibility $\mid$ and less-than-or-equal-to $\leq$ on $\mathbf{N}_+$ are both binary relations.

When studying binary relations, we often focus on whether they possess certain special properties. For a binary relation $R$ on a set $S$, we define the following special properties:

1.  Reflexive: $(\forall~a \in S)~~aRa$,
2.  Irreflexive (anti-reflexive): $(\forall~a \in S)~~\lnot(aRa)$,
3.  Symmetric: $(\forall~a,b \in S)~~aRb \iff bRa$,
4.  Antisymmetric: $(\forall~a,b \in S)~~(aRb \land bRa) \implies a=b$,
5.  Asymmetric: $(\forall~a,b \in S)~~aRb \implies \lnot(bRa)$,
6.  Transitive: $(\forall~a,b,c \in S)~~(aRb \land bRc) \implies aRc$,
7.  Connected: $(\forall~a,b \in S)~~a \neq b \implies (aRb \lor bRa)$,
8.  Well-founded: $(\forall~X \subseteq S)~~X \neq \varnothing \implies(\exists~m \in X)~~(\forall~a \in X\setminus\{m\})~~\lnot(aRm)$ (i.e., every non-empty subset $X$ has a minimal element $m$),
9.  Transitivity of incomparability: $(\forall~a,b,c \in S)~~(\lnot(aRb \lor bRa) \land \lnot(bRc \lor cRb)) \implies \lnot(aRc \lor cRa)$ (if $\lnot(aRb \lor bRa)$, then $n$ and $b$ are said to be incomparable).

Meanwhile, we define some special binary relations:

| Binary Relation | Reflexive | Irreflexive | Symmetric | Antisymmetric | Asymmetric | Transitive | Connected | Well-founded | Transitivity of Incomparability |
| --------------- | --------- | ----------- | --------- | ------------- | ---------- | ---------- | --------- | ------------ | ------------------------------- |
| Equivalence relation | Yes | | Yes | | | Yes | | | |
| Preorder (quasi-order) | Yes | | | | | Yes | | | |
| Partial order | Yes | | | Yes | | Yes | | | |
| Total order | Yes | | | Yes | | Yes | Yes | | |
| Well-quasi-order | Yes | | | | | Yes | | Yes | |
| Well-order | Yes | | | Yes | | Yes | Yes | Yes | |
| Strict preorder | | Yes | | | | Yes | | | |
| Strict partial order | | Yes | | | Yes | Yes | | | |
| Strict weak order | | Yes | | | Yes | Yes | | | Yes |
| Strict total order | | Yes | | | Yes | Yes | Yes | | |

### Operations on Relations

For binary relations $R$ and $S$ on sets $X$ and $Y$, we can define the following operations:

1.  The union of $R$ and $S$, denoted as $R\cup S$, satisfies $G(R\cup S):=\{(x,y):xRy \lor xSy\}$ (e.g., $\leq$ is the union of $<$ and $=$);
2.  The intersection of $R$ and $S$, denoted as $R\cap S$, satisfies $G(R\cap S):=\{(x,y):xRy \land xSy\}$;
3.  The complement of $R$, denoted as $\bar{R}$, satisfies $G(\bar{R}):=\{(x,y):\lnot(xRy)\}$;
4.  The converse (transpose) of $R$, denoted as $R^T$, satisfies $G(R^T):=\{(y,x):xRy\}$.

For a binary relation $R$ on sets $X$ and $Y$, and a binary relation $S$ on sets $Y$ and $Z$, we can define their composition $S\circ R$ satisfying $G(S\circ R):=\{(x,z):(\exists~y\in Y)~~xRy\land ySz\}$.

### Posets

???+ note "Definition"
    If a binary relation $\preceq$ on a set $S$ is **reflexive**, **antisymmetric**, and **transitive**, then $S$ is called a **partially ordered set** (poset), and $\preceq$ is called a **partial order** on it.
    
    If the partial order $\preceq$ is also **connex** (total), it is called a **total order**, and the corresponding set is called a **totally ordered set**, **linearly ordered set** (loset), or **simply ordered set**.

It is not hard to find that $\mathbf{N}$, $\mathbf{Z}$, $\mathbf{Q}$, and $\mathbf{R}$ all form totally ordered sets with respect to $\leq$.

### Visual Representation of Posets: Hasse Diagrams

For finite posets, we can use Hasse diagrams to intuitively represent the partial order relation on them.

???+ note "Definition"
    For a finite poset $S$ and a partial order $\preceq$ on it, define $x\prec y\iff (x\preceq y\land x\neq y)$. Its corresponding **Hasse diagram** is a graph $G=\langle V,E\rangle$ satisfying the following conditions:
    
    -   $V=S$,
    -   $E=\{(x,y)\in S\times S \mid x\prec y \text{ and there is no } z\in S \text{ such that } x\prec z\prec y\}$.

### Directed Sets and Lattices

We know that if the subsets of a partially ordered set possess a supremum (or infimum), it is necessarily unique. However, this does not hold for maximal (or minimal) elements. For example, consider the partially ordered set $S=\{\{0\},\{1\},\{2\},\{0,1\},\{0,2\},\{1,2\}\}$ and the partial order $\subseteq$ on it; it is not difficult to see that it has $3$ maximal elements and $3$ minimal elements.

We wish to add conditions to partially ordered sets such that once a maximal (or smallest) element exists, it is necessarily unique, thereby allowing us to define the greatest (or least) element.

???+ note "Directed Set"
    For a preordered set $S$ and a preorder $\preceq$ on it, if $(\forall~a,b\in S)~~(\exists~c\in S)~~a\preceq c\land b\preceq c$, then $\preceq$ is called a **direction** on $S$, and $S$ is called a **directed set** or **filtered set**.
    
    Sometimes a set $S$ satisfying the above definition is also called an **upward directed set**, and similarly a **downward directed set** can be defined.

A directed set can also be defined in the following way:

???+ note "Equivalent Definition of a Directed Set"
    For a preordered set $S$ and a preorder $\preceq$ on it, if every finite subset $T$ of $S$ has an upper bound, then $\preceq$ is called a direction on $S$, and $S$ is called a directed set.

It is not difficult to find that:

-   If an upward directed set has a maximal element, it is necessarily unique. We call the maximal element of an upward directed set the **greatest element**.
-   If a downward directed set has a minimal element, it is necessarily unique. We call the minimal element of a downward directed set the **least element**.

In a directed partially ordered set, for any elements $a,b$, $\{a,b\}$ has an upper bound. If the upper bound is modified to a supremum, we obtain the definition of a join-semilattice.

For a partially ordered set $S$ and a partial order $\preceq$ on it:

???+ note "Join-Semilattice"
    If for any elements $a,b\in S$, $\{a,b\}$ has a supremum $c$, then $S$ is called a **join-semilattice** (upper semilattice), and we call $c$ the **join** of $a$ and $b$, denoted as $a\lor b$.

???+ note "Meet-Semilattice"
    If for any elements $a,b\in S$, $\{a,b\}$ has an infimum $c$, then $S$ is called a **meet-semilattice** (lower semilattice), and we call $c$ the **meet** of $a$ and $b$, denoted as $a\land b$.

???+ note "Lattice"
    If $S$ is both a join-semilattice and a meet-semilattice, then $S$ is called a **lattice**.

For example, the set $S=\{1,2,3,4,5,6,10,12,15,20,30,60\}$ formed by the positive divisors of $60$ forms a partially ordered set under divisibility. For any positive integers $a,b$ in it, $\operatorname{lcm}(a,b)$ is the join of $a$ and $b$, and $\gcd(a,b)$ is the meet of $a$ and $b$, thus $S$ is a lattice.

### Duality

In order theory, duality is a very common concept, such as the duality between maximal and minimal elements, upper and lower bounds, and suprema and infima mentioned above.

For a partially ordered set $P$ and a partial order $\preceq$ on it, we define its **dual** (opposite) partially ordered set $P^d$ such that: $x \preceq y$ holds in $P$ if and only if $y \preceq x$ holds in $P^d$. The Hasse diagram of $P^d$ can be obtained by reversing the edges of the Hasse diagram of $P$.

## Dilworth's Theorem and Mirsky's Theorem

For a finite partially ordered set $S$ and a partial order $\preceq$ on it, we have the following pair of dual theorems:

???+ note "Dilworth's Theorem"
    The width (length of the longest antichain) of $S$ is equal to the minimum chain cover number.
    
    ??? note "Proof"
        Consider mathematical induction. When $|S|\leq 3$, the proposition obviously holds.
        
        Assume the proposition holds for all partially ordered sets with fewer elements than $|S|$, and let the width of $S$ be $d$. If all elements in $S$ are incomparable, the proposition obviously holds; otherwise, take a chain of length greater than $1$ in $S$, and let its minimum element be $m$ and maximum element be $M$.
        
        Without loss of generality, assume this chain is a maximal chain, so $m$ is a minimal element of $S$, and $M$ is a maximal element of $S$. Let $T=S\setminus\{m,M\}$. If the width in $T$ does not exceed $d-1$, then by the induction hypothesis, $T$ can be covered by at most $d-1$ chains, and thus $S$ can be covered by these chains plus the chain $\{m,M\}$, so the proposition holds. Otherwise, it implies that the width in $T$ is also $d$; let $A$ be the longest antichain in $T$.
        
        We consider the following two sets:
        
        $$
        S^+:=\{x\in S:(\exists~a\in A)~~a\preceq x\}
        $$
        
        $$
        S^-:=\{x\in S:(\exists~a\in A)~~x\preceq a\}
        $$
        
        It is not difficult to find the following properties:
        
        -   $S^+\cup S^-=S$,
        -   $S^+\cap S^-=A$,
        -   $|S^+|<|S|$, $|S^-|<|S|$ (because $m\notin S^+$ and $M\notin S^-$).
        
        Applying the induction hypothesis to both $S^+$ and $S^-$, the minimum chain cover number for both sets is $d$, and these chains each contain exactly one element $a$ from $A$. Let these chains be $C_a^+$ and $C_a^-$ respectively, then $\{C_a^-\cup\{a\}\cup C_a^+\}_{a\in A}$ is a minimum chain cover of $S$, and the proposition is proven.

???+ note "Mirsky's Theorem"
    The length of the longest chain in $S$ is equal to the minimum antichain cover number.
    
    ??? note "Proof"
        Let the length of the longest chain in $S$ be $d$. By definition, the minimum antichain cover number is at least $d$.
        
        Let $f(s)$ be the length of the longest chain with $s$ as its minimum element. Notice that if $f(s)=f(t)$, then $s$ and $t$ are incomparable, and furthermore $(\forall~n\in\mathbf{N})~~f^{-1}(\{n\})$ are all antichains, where $f^{-1}(\{n\}):=\{a\in S:f(a)=n\}$ is called a [level set](https://en.wikipedia.org/wiki/Level_set).
        
        Therefore, it is easy to deduce that $\{f^{-1}(\{i\}):1\leq i\leq d\}$ is an antichain cover, and thus the minimum antichain cover number is at most $d$.

Dilworth's Theorem is equivalent to [Hall's Marriage Theorem](../graph/graph-matching/graph-match.md#halls-theorem).

We can use Dilworth's Theorem to prove the following theorem:

???+ note "Erdős–Szekeres Theorem"
    A sequence of real numbers $\{a_i\}$ containing at least $rs+1$ elements either has a non-decreasing subsequence of length $r+1$, or a non-increasing subsequence of length $s+1$.
    
    ??? note "Proof"
        Suppose the sequence length is $n\geq rs+1$, and define the partially ordered set $\{(i,a_i)\}_{i=1}^{n}$ with the partial order $\preceq$ defined as:
        
        $$
        (i,a_i)\preceq (j,a_j)\iff (i\leq j\land a_i\leq a_j)
        $$
        
        Assume that the width of this partially ordered set does not exceed $s$. Then by Dilworth's Theorem, the partially ordered set can be covered by at most $s$ chains. If none of these chains exceed length $r$, then the sequence contains at most $rs$ elements, which contradicts the condition.

### Example Problems

???+ note "[Luogu P1020 [NOIP1999 Division 1] Missile Interception](https://www.luogu.com.cn/problem/P1020)"
    To defend against enemy missile attacks, a country developed a missile interception system. However, this missile interception system has a flaw: although its first shell can reach any height, each subsequent shell cannot be higher than the height of the previous one. One day, radar detected incoming enemy missiles. Since the system is still in the trial phase and there is only one set of systems, it may not be able to intercept all missiles.
    
    Given the heights of the incoming missiles in sequence, calculate the maximum number of missiles this system can intercept, and the minimum number of such missile interception systems required to intercept all missiles.
    
    For all test data, the missile heights are positive integers not exceeding $5\times 10^4$.
    
    ??? note "Solution"
        Let there be $n$ missiles in total, and the height of the $i$-th missile be $h_i$. Then the set $\{(i,h_i)\mid 1\le i\le n\}$ forms a partially ordered set under $(i,h_i)\preceq(j,h_j)\iff (i\le j \land h_i\ge h_j)$. The maximum number of missiles a single system can intercept is the length of the longest non-increasing subsequence, and by Dilworth's theorem the minimum number of systems required equals the length of the longest strictly increasing subsequence.
