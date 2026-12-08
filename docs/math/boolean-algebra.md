In mathematical logic, Boolean algebra is a branch of algebra. In elementary algebra, the values of variables are numbers, and the primary operators studied are addition, multiplication, exponentiation, and their inverse operations. In Boolean algebra, however, the values of variables are restricted to only **true** and **false** (usually denoted as $1$ and $0$), and the primary operators studied are conjunction (AND, $\land$), disjunction (OR, $\lor$), and negation (NOT, $\lnot$). Just as elementary algebra is a form of describing numerical operations, Boolean algebra is a form of describing logical operations.

## Boolean Functions

???+ abstract "Definition"
    A **Boolean function** is a function of the form $f:\mathbf{B}^k\to \mathbf{B}$, where $\mathbf{B}=\{0,1\}$ is the **Boolean domain**, and the non-negative integer $k$ is the **arity** of the Boolean function. A Boolean function with $k=1$ is a unary function, and so on. When $k=0$, we consider the function to degenerate into a constant in $\mathbf{B}$.

We generally only study unary and binary Boolean functions. Unless otherwise specified, the Boolean functions discussed below are limited to these two types.

In addition to the general functional representation, we can also represent Boolean functions using **truth tables**, **logic gates**, and [Venn diagrams](https://en.wikipedia.org/wiki/Venn_diagram).

???+ abstract "Truth Table"
    For a Boolean function, we enumerate all possible inputs and list the inputs and their corresponding outputs in a table; this table is called a truth table.

An $n$-ary Boolean function can also be represented by a **propositional formula** containing $n$ variables. Propositional formulas $p$ and $q$ are **logically equivalent** if and only if they describe the same Boolean function, denoted as $p\iff q$.

Below are some common Boolean functions, which we also collectively refer to as **logical connectives** or **logical operators**:

| Name (Mathematical Logic) | Other Names | Notation |
|:--- |:--- |:--- |
| Truth (tautology) | | $\top$ |
| Falsity (contradiction) | | $\bot$ |
| Proposition | Self | $A$ |
| Negation | NOT | $\lnot A$ |
| Conjunction | AND | $A \land B$ |
| Disjunction | OR | $A \lor B$ |
| Non-conjunction | NAND, Sheffer stroke | $A \bar{\land} B$, $A\uparrow B$ |
| Non-disjunction | NOR | $A \bar{\lor} B$, $A\downarrow B$ |
| | Exclusive-OR (XOR) | $A \oplus B$ |
| | Exclusive-NOR | $A \odot B$ |
| Material implication[^note1] | | $A \to B$ |
| Material nonimplication[^note1] | | $A \nrightarrow B$ |
| Converse implication[^note1] | | $A \gets B$ |
| Converse nonimplication[^note1] | | $A \nleftarrow B$ |
| Biconditional, equivalence[^note1][^note2] | | $A \leftrightarrow B$ |
| Non-equivalence[^note1][^note3] | | $A \nleftrightarrow B$ |

Corresponding truth table (From [Wikipedia](https://commons.wikimedia.org/wiki/File:Logical_connectives_table.svg), slightly modified):

![](./images/logical-connectives-table.svg)

Corresponding Venn diagrams and [Hasse diagrams](./order-theory.md#visual-representation-of-posets-hasse-diagrams) (using set inclusion $\subseteq$ as the partial order, From [Wikipedia](https://en.wikipedia.org/wiki/File:Logical_connectives_Hasse_diagram.svg), slightly modified):

![](./images/logical-connectives-hasse-diagram.svg)

Since an $n$-ary Boolean function has $2^n$ possible inputs, there are $2\uparrow (2\uparrow n)$ possible $n$-ary Boolean functions, where $\uparrow$ denotes Knuth's up-arrow notation.

We call combinations of logical operators **logical expressions**.

If we view $\mathbf{B}$ as a [residue class](./number-theory/basic.md#congruence-classes-and-residue-systems) modulo $2$, then XOR is equivalent to addition modulo $2$, and AND is equivalent to multiplication modulo $2$; therefore, we sometimes use $\mathbf{Z}_2$ to represent the Boolean domain.

### Precedence

Unary logical operators have higher precedence than binary logical operators; that is, $\lnot$ has higher precedence than $\land$, $\lor$, $\oplus$, etc.

There are various conventions regarding the precedence among binary logical operators. Some sources consider $\land$, $\lor$, and $\oplus$ to have higher precedence than $\to$, $\gets$, and $\leftrightarrow$, while others hold the opposite view. Therefore, it is recommended to use parentheses liberally to clarify the order of operations.

For the conventions in C++, refer to the [C++ Operator Precedence Table](../lang/op.md#c-operator-precedence-table).

### Sole Sufficient Operators and Functionally Complete Sets

In practice, we can express all other logical operators using only NAND or NOR, which is the foundation upon which CPUs are built. However, because the four logical operators **AND, OR, NOT, and XOR** have more convenient properties, we generally only use these four functions when studying Boolean algebra.

??? example "How to express other logical operators using NAND and NOR respectively"
    We have:
    
    - $\lnot p=p\bar{\land} p=p\bar{\lor} p$,
    - $p\land q=(p\bar{\land}q)\bar{\land}(p\bar{\land}q)=(p\bar{\lor}p)\bar{\lor}(q\bar{\lor}q)$,
    - $p\lor q=(p\bar{\land}p)\bar{\land}(q\bar{\land}q)=(p\bar{\lor}q)\bar{\lor}(p\bar{\lor}q)$,
    - $p\to q=p\bar{\land} (q\bar{\land} q)=((p\bar{\lor}p)\bar{\lor}q)\bar{\lor}((p\bar{\lor}p)\bar{\lor}q)$.
    
    Additionally:
    
    - $p=\lnot\lnot p$,
    - $p\nleftrightarrow q=p\oplus q=(p\lor q)\land\lnot (p\land q)$,
    - $p\leftrightarrow q=p\odot q=\lnot(p\oplus q)$,
    - $p\nrightarrow q=\lnot(p\to q)$,
    - $p\gets q=q\to p$,
    - $p\nleftarrow q=\lnot(p\gets q)$.

Can we describe all logical operators using a specified set of logical operators? This leads to the definition of a functionally complete set.

???+ abstract "Definition"
    For a given set of logical operators, if all logical operators can be described using only the functions in this set, the set is called a **functionally complete operator set**. Specifically, if all logical operators can be described using only a single logical operator, that operator is called a **sole sufficient operator** or a **Sheffer function**.
    
    If removing any element from a functionally complete set results in a set that can no longer describe all logical operators, the set is called a **minimal functionally complete operator set**.

It can be proven that among logical operators, only $\bar{\land}$ and $\bar{\lor}$ are sole sufficient operators.

The following are common minimal functionally complete operator sets[^vaughan1942complete]:

- $\{\bar{\land}\}$, $\{\bar{\lor}\}$,
- $\{\land,\lnot\}$, $\{\lor,\lnot\}$, $\{\gets,\lnot\}$, $\{\to,\lnot\}$, $\{\nleftarrow,\lnot\}$, $\{\nrightarrow,\lnot\}$,
- $\{\gets,\bot\}$, $\{\to,\bot\}$, $\{\nleftarrow,\top\}$, $\{\nrightarrow,\top\}$,
- $\{\gets,\nleftarrow\}$, $\{\to,\nleftarrow\}$, $\{\gets,\nrightarrow\}$, $\{\to,\nrightarrow\}$,
- $\{\gets,\nleftrightarrow\}$, $\{\to,\nleftrightarrow\}$, $\{\nleftarrow,\leftrightarrow\}$, $\{\nrightarrow,\leftrightarrow\}$,
- $\{\lor,\leftrightarrow,\bot\}$, $\{\lor,\leftrightarrow,\nleftrightarrow\}$, $\{\lor,\nleftrightarrow,\top\}$,
- $\{\land,\leftrightarrow,\bot\}$, $\{\land,\leftrightarrow,\nleftrightarrow\}$, $\{\land,\nleftrightarrow,\top\}$.

### Properties

First, properties related to algebraic structures:

- AND and OR form [commutative monoids](./algebra/basic.md#groups) over $\mathbf{B}$. That is, both AND and OR operations satisfy commutativity, associativity, and have an identity element ($x\land 1=x\lor 0=x$).
- XOR and XNOR form [groups](./algebra/basic.md#groups) over $\mathbf{B}$. That is, both XOR and XNOR operations satisfy commutativity, associativity, have an identity element ($x\oplus 0=x\odot 1=x$), and have an inverse element ($x\oplus x=0$, $x\odot x=1$).
- NAND and NOR do not satisfy associativity, so they do not form semigroups.

For $\land$ and $\lor$, we have:

- Distributive laws:
 - $a\land(b\diamond c)=(a\land b)\diamond (a\land c)$, where $\diamond$ can be $\land$, $\lor$, or $\oplus$,
 - $a\lor(b\diamond c)=(a\lor b)\diamond (a\lor c)$, where $\diamond$ can be $\land$, $\lor$, or $\odot$.
- **Idempotence** laws: $x\land x=x$, $x\lor x=x$.
- Monotonicity: $a\to b\implies(a\land c)\to(b\land c)$, $a\to b\implies(a\lor c)\to(b\lor c)$.
- **Absorption** laws: $x\land(x\lor y)=x\lor(x\land y)=x$.
- Relationship with "$\to$":
 - $a \lor b \iff (\lnot a \to b) \land (\lnot b \to a)$,
 - $a \land b \iff \lnot((a \to \lnot b) \lor (b \to \lnot a))$.

???+ abstract "Monotonicity of Boolean Functions"
    For a Boolean function $f(x_1,\dots,x_n)$ and two elements $(a_1,\dots,a_n), (b_1,\dots,b_n)$ in $\mathbf{B}^n$, if $f(a_1,\dots,a_n)\leq f(b_1,\dots,b_n)$ always holds whenever $a_i\leq b_i$ for all $i=1,\dots,n$, then the Boolean function is said to be monotonic.

We also have the following properties:

- **Law of excluded middle**: $p\lor\lnot p$ is always true.
- $\lnot p\iff p\to\bot$.
- Double negation / **Involution** law of $\lnot$: $\lnot\lnot x=x$.
- Involution laws of $\oplus$ and $\odot$: $x\oplus y\oplus y=x$, $x\odot y\odot y=x$.
- De Morgan's laws: $\lnot(p\land q)=\lnot p\lor \lnot q$, $\lnot(p\lor q)=\lnot p\land \lnot q$.

## Standardization of Logical Expressions

Based on the properties above, logical expressions can be transformed into equivalent forms that conform to specific normal forms, which can be used for automated theorem proving. Common standardized normal forms include **Conjunctive Normal Form (CNF)**, **Disjunctive Normal Form (DNF)**, and **Algebraic Normal Form (ANF)**.

???+ abstract "Conjunctive and Disjunctive Normal Forms"
    We define these recursively as follows:
    
    1. **Literal**: For a variable $x$, $x$ and $\lnot x$ are literals.
    2. Clause (for DNF/CNF):
    - A literal is a clause.
    - If $A$ is a literal and $B$ is a clause, then $A\lor B$ is a clause (for DNF).
    3. Conjunctive Normal Form:
    - If $A$ is a clause, then $(A)$ is a CNF.
    - If $A$ is a clause and $B$ is a CNF, then $(A)\land B$ is a CNF.
    
    Similarly, swapping $\land$ and $\lor$ in the definition above yields the definition of Disjunctive Normal Form.

For example, the following logical expressions are all in DNF:

- $(A\land\lnot B)\lor(C\land D\land\lnot E)$,
- $(A\land B)\lor (C)$,
- $(A\land B)$,
- $(A)$.

The following logical expressions are all in CNF:

- $(\lnot A\lor\lnot B\lor C)\land(D\lor\lnot E)$,
- $(A\lor B)\land (C)$,
- $(A\lor B)$,
- $(A)$.

The following logical expressions are neither CNF nor DNF:

- $\lnot(A\land B)$,
- $A\land (B\lor (C\land D))$.

By following the steps below, any logical expression containing only $\lnot$, $\land$, and $\lor$ operations can be transformed into DNF:

$$
\begin{array}{rcccl}
 \lnot\lnot x &&\mapsto&& x,\\
 \lnot(x\lor y) &&\mapsto&& \lnot x\land \lnot y,\\
 \lnot(x\land y) &&\mapsto&& \lnot x\lor \lnot y,\\
 x\land(y\lor z) &&\mapsto&& (x\land y)\lor (x\land z),\\
 (x\lor y)\land z &&\mapsto&& (x\land z)\lor (y\land z).
\end{array}
$$

To obtain the CNF of an expression $X$, simply obtain the DNF of $\lnot X$, negate it, and apply De Morgan's laws.

???+ abstract "Algebraic Normal Form"
    First, we define a term recursively:
    
    - A variable $x$ is a term.
    - If $A$ is a term and $x$ is a variable, then $x\land A$ is a term.
    
    A logical expression is in Algebraic Normal Form if it satisfies one of the following three forms:
    
    1. $1$, $0$,
    2. The XOR sum of several non-equivalent terms, such as $a\oplus b\oplus(a\land b)\oplus(a\land b\land c)$,
    3. The XOR sum of several non-equivalent terms with a unique $1$, such as $1\oplus a\oplus b\oplus(a\land b)\oplus(a\land b\land c)$.

Note that Algebraic Normal Form corresponds one-to-one with polynomials over $\mathbf{Z}_2$, so ANF is also called **Zhegalkin polynomial**.

By following the steps below, any logical expression containing only $\lnot$, $\land$, $\lor$, and $\oplus$ operations can be transformed into ANF:

1. $\oplus$: Expand directly, e.g., $(1\oplus x)\oplus(1\oplus x\oplus y)=1\oplus x\oplus 1\oplus x\oplus y=y$,
2. $\land$: Expand using the distributive law, e.g., $x\land(1\oplus x\oplus y)=(x\land 1)\oplus (x\land x)\oplus (x\land y)=x\oplus x\oplus (x\land y)=x\land y$,
3. $\lnot$: Replace $\lnot x$ with $1\oplus x$, e.g., $\lnot(1\oplus x\oplus y)=1\oplus 1\oplus x\oplus y=x\oplus y$,
4. $\lor$: Replace $x\lor y$ with $1\oplus((1\oplus x)\land(1\oplus y))$ or $x\oplus y\oplus (x\land y)$, e.g., $(1\oplus x)\lor(1\oplus x\oplus y)=1\oplus((1\oplus 1\oplus x)\land(1\oplus 1\oplus x\oplus y))=1\oplus x\oplus(x\land y)$.

## References and Notes

1. [Boolean algebra - Wikipedia](https://en.wikipedia.org/wiki/Boolean_algebra)
2. [Boolean function - Wikipedia](https://en.wikipedia.org/wiki/Boolean_function)
3. [Logical connective - Wikipedia](https://en.wikipedia.org/wiki/Logical_connective)
4. [Disjunctive normal form - Wikipedia](https://en.wikipedia.org/wiki/Disjunctive_normal_form)
5. [Zhegalkin polynomial - Wikipedia](https://en.wikipedia.org/wiki/Zhegalkin_polynomial)

[^note1]: When used for propositional deduction, double-line long arrows should be used, such as $A\implies B$, $A\impliedby B$, $A\iff B$, etc.

[^note2]: Equivalent to XNOR.

[^note3]: Equivalent to XOR.

[^vaughan1942complete]: Vaughan, H. E. (1942). Complete sets of logical functions. *Transactions of the American Mathematical Society 51*: 117–32.
