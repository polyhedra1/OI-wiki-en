This article specifies the recommended notation for mathematical symbols in **OI Wiki** and provides some application examples.

This article references [GB/T 3102.11-1993](https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=3DE79450D562E62D41CB6E79FF411054), [ISO 80000-2:2019](https://www.iso.org/standard/64973.html), and the symbol table revisions in *Concrete Mathematics*. Therefore, it is generally compatible with the symbol systems used in domestic textbooks and the conventional symbol systems in OI scenarios.

For the LaTeX syntax of these symbols, please refer to [the source code of this article](https://github.com/OI-wiki/OI-wiki/blob/master/docs/intro/symbol.md?plain=1).

## Mathematical Logic

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n1.1">n1.1</span> | $p \land q$ | Conjunction of $p$ and $q$ | $p$ and $q$. |
| <span id="n1.2">n1.2</span> | $p \lor q$ | Disjunction of $p$ and $q$ | $p$ or $q$;<br>The "or" here is inclusive, meaning if either $p$ or $q$ is a true statement, then $p \lor q$ is true. |
| <span id="n1.3">n1.3</span> | $\lnot p$ | Negation of $p$ | Not $p$. |
| <span id="n1.4">n1.4</span> | $p \implies q$ | $p$ implies $q$;<br>If $p$ is true, then $q$ is true | $q \impliedby p$ and $p \implies q$ are synonymous. |
| <span id="n1.5">n1.5</span> | $p \iff q$ | $p$ is equivalent to $q$ | $(p \implies q) \land (q \implies p)$ and $p \iff q$ are synonymous. |
| <span id="n1.6">n1.6</span> | $(\forall~x \in A)~~p(x)$ | For all $x$ in $A$, the proposition $p(x)$ is true | If the set $A$ under consideration is clear from context, the notation $(\forall~x)~~p(x)$ can be used.<br>$\forall$ is called the universal quantifier.<br>See [n2.1](#n2.1) for the meaning of $x \in A$. |
| <span id="n1.7">n1.7</span> | $(\exists~x \in A)~~p(x)$ | There exists an $x$ belonging to $A$ such that $p(x)$ is true | If the set $A$ under consideration is clear from context, the notation $(\exists~x)~~p(x)$ can be used.<br>$\exists$ is called the existential quantifier.<br>See [n2.1](#n2.1) for the meaning of $x \in A$.<br>$(\exists!~x)~~p(x)$ (uniqueness quantifier) is used to denote that there is exactly one $x$ such that $p(x)$ is true.<br>$\exists!$ can also be written as $\exists^1$. |

## Set Theory

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n2.1">n2.1</span> | $x \in A$ | $x$ belongs to $A$, $x$ is an element of set $A$ | $A \ni x$ and $x \in A$ are synonymous. |
| <span id="n2.2">n2.2</span> | $y \notin A$ | $y$ does not belong to $A$, $y$ is not an element of set $A$ | |
| <span id="n2.3">n2.3</span> | $\{x_1, x_2, \dots, x_n\}$ | Set containing elements $x_1, x_2, \dots, x_n$ | Can also be written as $\{x_i ~\vert~ i \in I\}$, where $I$ denotes the index set. |
| <span id="n2.4">n2.4</span> | $\{x \in A ~\vert~ p(x)\}$ | Set of all elements in $A$ for which the proposition $p(x)$ is true | E.g., $\{x \in \textbf{R} ~\vert~ x \geq 5\}$;<br>If the set $A$ under consideration is clear from context, the notation $\{x ~\vert~ p(x)\}$ can be used (e.g., $\{x ~\vert~ x \geq 5\}$ when only considering the set of real numbers).<br>$\vert$ can also be replaced by a colon, e.g., $\{x \in A: p(x)\}$. |
| <span id="n2.5">n2.5</span> | $\operatorname{card} A$;<br>$\vert A\vert$;<br>$\# A$ | Number of elements in $A$, cardinality of $A$ | |
| <span id="n2.6">n2.6</span> | $\varnothing$ | Empty set | $\emptyset$ should not be used. |
| <span id="n2.7">n2.7</span> | $B \subseteq A$ | $B$ is contained in $A$, $B$ is a subset of $A$ | Every element of $B$ belongs to $A$.<br>$\subset$ can also be used for this meaning, but please refer to the note in [n2.8](#n2.8).<br>$A \supseteq B$ and $B \subseteq A$ are synonymous. |
| <span id="n2.8">n2.8</span> | $B \subset A$ | $B$ is strictly contained in $A$, $B$ is a proper subset of $A$ | Every element of $B$ belongs to $A$, and there is at least one element in $A$ that does not belong to $B$.<br>If the meaning of $\subset$ is taken as [n2.7](#n2.7), then the symbol corresponding to [n2.8](#n2.8) should be $\subsetneq$.<br>$A \supset B$ and $B \subset A$ are synonymous. |
| <span id="n2.9">n2.9</span> | $A \cup B$ | Union of $A$ and $B$ | $A \cup B:= \{x ~\vert~ x \in A \lor x \in B\}$;<br>See [n4.3](#n4.3) for the definition of $:=$ |
| <span id="n2.10">n2.10</span> | $A \cap B$ | Intersection of $A$ and $B$ | $A \cap B:= \{x ~\vert~ x \in A \land x \in B\}$;<br>See [n4.3](#n4.3) for the definition of $:=$ |
| <span id="n2.11">n2.11</span> | $\displaystyle \bigcup\limits_{i=1}^n A_i$ | Union of sets $A_1, A_2, \dots, A_n$ | $\displaystyle \bigcup\limits_{i=1}^n A_i=A_1\cup A_2\cup \dots \cup A_n$;<br>One may also use $\displaystyle \bigcup\nolimits_{i=1}^n$, $\displaystyle \bigcup\limits_{i\in I}$, $\displaystyle \bigcup\nolimits_{i\in I}$, where $I$ denotes the index set;<br>Furthermore, let $P(i)$ be a proposition related to $i$; one can use $\displaystyle \bigcup_{P(i)} A_i$ to denote the union of $A_i$ for all $i$ that make $P(i)$ true. |
| <span id="n2.12">n2.12</span> | $\displaystyle \bigcap\limits_{i=1}^n A_i$ | Intersection of sets $A_1, A_2, \dots, A_n$ | $\displaystyle \bigcap\limits_{i=1}^n A_i=A_1\cap A_2\cap \dots \cap A_n$;<br>One may also use $\displaystyle \bigcap\nolimits_{i=1}^n$, $\displaystyle \bigcap\limits_{i\in I}$, $\displaystyle \bigcap\nolimits_{i\in I}$, where $I$ denotes the index set;<br>Furthermore, let $P(i)$ be a proposition related to $i$; one can use $\displaystyle \bigcap_{P(i)} A_i$ to denote the intersection of $A_i$ for all $i$ that make $P(i)$ true. |
| <span id="n2.13">n2.13</span> | $A \setminus B$ | Set difference of $A$ and $B$ | $A \setminus B = \{x ~\vert~ x \in A \land x \notin B\}$;<br>$A - B$ should not be used;<br>When $B$ is a subset of $A$, $\complement_A B$ can also be used; if the set $A$ under consideration is clear from context, $A$ can be omitted.<br>Without ambiguity, $\overline{B}$ can also be used to denote the complement of set $B$. |
| <span id="n2.14">n2.14</span> | $(a, b)$ | Ordered pair $a, b$ | $(a, b) = (c, d)$ if and only if $a = c$ and $b = d$. |
| <span id="n2.15">n2.15</span> | $(a_1, a_2, \dots, a_n)$ | Ordered $n$-tuple | See [n2.14](#n2.14). |
| <span id="n2.16">n2.16</span> | $A \times B$ | Cartesian product of sets $A$ and $B$ | $A \times B = \{(x, y) ~\vert~ x \in A \land y \in B\}$. |
| <span id="n2.17">n2.17</span> | $\displaystyle \prod\limits_{i=1}^{n} A_i$ | Cartesian product of sets $A_1, A_2, \dots, A_n$ | $\displaystyle \prod\limits_{i=1}^{n} A_i=\{(x_1, x_2, \dots, x_n) ~\vert~ x_1 \in A_1, x_2 \in A_2, \dots, x_n \in A_n\}$;<br>$A \times A \times \dots \times A$ is denoted as $A^n$, where $n$ is the number of factors in the product;<br>See [n6.8](#n6.8) for another usage of this symbol. |
| <span id="n2.18">n2.18</span> | $\mathrm{id}_A$ | Diagonal set of $A\times A$ | $\mathrm{id}_A=\{(x, x)~\vert~x\in A\}$;<br>If the set $A$ under consideration is clear from context, $A$ can be omitted. |
| <span id="n2.19">n2.19</span> | $\mathbf{1}_A$ | Indicator function | $\mathbf{1}_A(a)=[a\in A]$, see [n6.24](#n6.24) for the definition of $[\cdot]$. |
| <span id="n2.20">n2.20</span> | $\mathcal{P}(A)$;<br>$2^A$ | Power set | $\mathcal{P}(A)=\{S:S\subseteq A\}$ |

## Standard Number Sets and Intervals

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n3.1">n3.1</span> | $\mathbf{N}$ | Set of natural numbers | $\mathbf{N} = \{0, 1, 2, 3, \dots\}$;<br>$\mathbf{N}^* = \mathbf{N}_+ = \{1, 2, 3, \dots\}$;<br>Other restrictions can be added as follows: $\mathbf{N}_{> 5} = \{n \in \mathbf{N} ~\vert~ n > 5\}$;<br>$\mathbb{N}$ can also be used. |
| <span id="n3.2">n3.2</span> | $\mathbf{Z}$ | Set of integers | $\mathbf{Z}^* = \mathbf{Z}_+ = \{n \in \mathbf{Z} ~\vert~ n \ne 0\}$;<br>Other restrictions can be added as follows: $\mathbf{Z}_{> -3} = \{n \in \mathbf{Z} ~\vert~ n > -3\}$;<br>$\mathbb{Z}$ can also be used. |
| <span id="n3.3">n3.3</span> | $\mathbf{Q}$ | Set of rational numbers | $\mathbf{Q}^* = \mathbf{Q}_+ = \{r \in \mathbf{Q} ~\vert~ r \ne 0\}$;<br>Other restrictions can be added as follows: $\mathbf{Q}_{< 0} = \{r \in \mathbf{Q} ~\vert~ r < 0\}$;<br>$\mathbb{Q}$ can also be used. |
| <span id="n3.4">n3.4</span> | $\mathbf{R}$ | Set of real numbers | $\mathbf{R}^* = \mathbf{R}_+ = \{x \in \mathbf{R} ~\vert~ x \ne 0\}$;<br>Other restrictions can be added as follows: $\mathbf{R}_{> 0} = \{x \in \mathbf{R} ~\vert~ x > 0\}$;<br>$\mathbb{R}$ can also be used. |
| <span id="n3.5">n3.5</span> | $\mathbf{C}$ | Set of complex numbers | $\mathbf{C}^* = \mathbf{C}_+ = \{z \in \mathbf{C} ~\vert~ z \ne 0\}$;<br>$\mathbb{C}$ can also be used. |
| <span id="n3.6">n3.6</span> | $\mathbf{P}$ | Set of (positive) prime numbers | $\mathbf{P} = \{2, 3, 5, 7, 11, 13, 17, \dots\}$;<br>$\mathbb{P}$ can also be used. |
| <span id="n3.7">n3.7</span> | $[a, b]$ | Closed interval from $a$ to $b$ | $[a, b] = \{x \in \mathbf{R} ~\vert~ a \leq x \leq b\}$. |
| <span id="n3.8">n3.8</span> | $(a, b]$ | Left-open, right-closed interval from $a$ to $b$ | $(a, b] = \{x \in \mathbf{R} ~\vert~ a < x \leq b\}$;<br>$(-\infty, b] = \{x \in \mathbf{R} ~\vert~ x \leq b\}$. |
| <span id="n3.9">n3.9</span> | $[a, b)$ | Left-closed, right-open interval from $a$ to $b$ | $[a, b) = \{x \in \mathbf{R} ~\vert~ a \leq x < b\}$;<br>$[a, +\infty) = \{x \in \mathbf{R} ~\vert~ a \leq x\}$. |
| <span id="n3.10">n3.10</span> | $(a, b)$ | Open interval from $a$ to $b$ | $(a, b) = \{x \in \mathbf{R} ~\vert~ a < x < b\}$;<br>$(-\infty, b) = \{x \in \mathbf{R} ~\vert~ x < b\}$;<br>$(a, +\infty) = \{x \in \mathbf{R} ~\vert~ a < x\}$. |

## Relations

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n4.1">n4.1</span> | $a = b$ | $a$ equals $b$ | $\equiv$ is used to emphasize that an equation is an identity.<br>For another meaning of this symbol, see [n4.18](#n4.18). |
| <span id="n4.2">n4.2</span> | $a \ne b$ | $a$ does not equal $b$ | |
| <span id="n4.3">n4.3</span> | $a:= b$ | $a$ is defined as $b$ | See [n2.9](#n2.9), [n2.10](#n2.10). |
| <span id="n4.4">n4.4</span> | $a \approx b$ | $a$ is approximately equal to $b$ | Equality is not excluded. |
| <span id="n4.5">n4.5</span> | $a \simeq b$ | $a$ is asymptotically equal to $b$ | For example:<br>As $x\to a$, $\dfrac{1}{\sin(x-a)} \simeq \dfrac{1}{x-a}$;<br>For the meaning of $x \to a$, see [n4.15](#n4.15). |
| <span id="n4.6">n4.6</span> | $a \propto b$ | $a$ is proportional to $b$ | $a \sim b$ can also be used.<br>$\sim$ is also used to denote an equivalence relation. |
| <span id="n4.7">n4.7</span> | $M \cong N$ | $M$ is congruent to $N$ | When $M$ and $N$ are sets of points (geometric figures).<br>This symbol is also used to denote isomorphism of algebraic structures. |
| <span id="n4.8">n4.8</span> | $a < b$ | $a$ is less than $b$ | |
| <span id="n4.9">n4.9</span> | $b > a$ | $b$ is greater than $a$ | |
| <span id="n4.10">n4.10</span> | $a \leq b$ | $a$ is less than or equal to $b$ | |
| <span id="n4.11">n4.11</span> | $b \geq a$ | $b$ is greater than or equal to $a$ | |
| <span id="n4.12">n4.12</span> | $a \ll b$ | $a$ is much less than $b$ | |
| <span id="n4.13">n4.13</span> | $b \gg a$ | $b$ is much greater than $a$ | |
| <span id="n4.14">n4.14</span> | $\infty$ | Infinity | This symbol is **not** a number.<br>$+\infty$ and $-\infty$ can also be used. |
| <span id="n4.15">n4.15</span> | $x \to a$ | $x$ approaches $a$ | Generally appears in limit expressions.<br>$a$ can also be $\infty$, $+\infty$, or $-\infty$. |
| <span id="n4.16">n4.16</span> | $m \mid n$ | $m$ divides $n$ | For integers $m, n$:<br>$(\exists~k \in \mathbf{Z})~~m\cdot k = n$. |
| <span id="n4.17">n4.17</span> | $m \perp n$ | $m$ and $n$ are coprime | For integers $m, n$:<br>$(\nexists~k \in \mathbf{Z}_{>1})~~(k \mid m) \land (k \mid n)$;<br>For another usage of this symbol, see [n5.2](#n5.2). |
| <span id="n4.18">n4.18</span> | $n \equiv k \pmod m$ | $n$ is congruent to $k$ modulo $m$ | For integers $n, k, m$:<br>$m \mid (n - k)$;<br>Do not confuse with the usage mentioned in [n4.1](#n4.1). |

## Elementary Geometry

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n5.1">n5.1</span> | $\parallel$ | Parallel | |
| <span id="n5.2">n5.2</span> | $\perp$ | Perpendicular | For another usage of this symbol, see [n4.17](#n4.17) |
| <span id="n5.3">n5.3</span> | $\angle$ | (Plane) Angle | |
| <span id="n5.4">n5.4</span> | $\overline{\mathrm{AB}}$ | Line segment $\mathrm{AB}$ | |
| <span id="n5.5">n5.5</span> | $\overrightarrow{\mathrm{AB}}$ | Directed line segment $\mathrm{AB}$ | |
| <span id="n5.6">n5.6</span> | $d(\mathrm{A}, \mathrm{B})$ | Distance between points $\mathrm{A}$ and $\mathrm{B}$ | That is, the length of $\overline{\mathrm{AB}}$. |

## Operators

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n6.1">n6.1</span> | $a + b$ | $a$ plus $b$ | |
| <span id="n6.2">n6.2</span> | $a - b$ | $a$ minus $b$ | |
| <span id="n6.3">n6.3</span> | $a \pm b$ | $a$ plus or minus $b$ | |
| <span id="n6.4">n6.4</span> | $a \mp b$ | $a$ minus or plus $b$ | $-(a \pm b) = -a \mp b$. |
| <span id="n6.5">n6.5</span> | $a \cdot b$;<br>$a \times b$;<br>$ab$ | $a$ times $b$ | If a decimal point appears, only $\times$ should be used;<br>For some use cases, see [n2.16](#n2.16), [n2.17](#n2.17), [n14.11](#n14.11), [n14.12](#n14.12) |
| <span id="n6.6">n6.6</span> | $\dfrac{a}{b}$;<br>$a/b$;<br>$a:b$ | $a$ divided by $b$ | $\dfrac{a}{b}=a\cdot b^{-1}$;<br>The colon $:$ can be used to represent the ratio of values of the same dimension.<br>$÷$ should not be used. |
| <span id="n6.7">n6.7</span> | $\displaystyle \sum\limits_{i=1}^n a_i$ | $a_1 + a_2 + \dots + a_n$ | $\displaystyle \sum\nolimits_{i=1}^n a_i$, $\displaystyle \sum\limits_i a_i$, $\displaystyle \sum\nolimits_i a_i$, and $\displaystyle \sum a_i$ can also be used;<br>Let $P(i)$ be a proposition related to $i$; $\displaystyle \sum_{P(i)} a_i$ can be used to denote the sum of $a_i$ for all $i$ such that $P(i)$ is true. |
| <span id="n6.8">n6.8</span> | $\displaystyle \prod\limits_{i=1}^n a_i$ | $a_1 \cdot a_2 \cdot \dots \cdot a_n$ | $\displaystyle \prod\nolimits_{i=1}^n a_i$, $\displaystyle \prod\limits_i a_i$, $\displaystyle \prod\nolimits_i a_i$, and $\displaystyle \prod a_i$ can also be used;<br>Let $P(i)$ be a proposition related to $i$; $\displaystyle \prod_{P(i)} a_i$ can be used to denote the product of $a_i$ for all $i$ such that $P(i)$ is true;<br>For another usage of this symbol, see [n2.17](#n2.17) |
| <span id="n6.9">n6.9</span> | $a^p$ | $a$ to the power of $p$ | |
| <span id="n6.10">n6.10</span> | $a^{1/2}$;<br>$\sqrt{a}$ | $a$ to the power of $1/2$, square root of $a$ | $\sqrt{}a$ should be avoided. |
| <span id="n6.11">n6.11</span> | $a^{1/n}$;<br>$\sqrt[n]{a}$ | $a$ to the power of $1/n$, $n$-th root of $a$ | $\sqrt[n]{}a$ should be avoided. |
| <span id="n6.12">n6.12</span> | $\bar{x}$;<br>$\bar{x}_a$ | Arithmetic mean of $x$ | Other means include:<br>Harmonic mean $\bar{x}_h$;<br>Geometric mean $\bar{x}_g$;<br>Quadratic mean/root mean square $\bar{x}_q$ or $\bar{x}_{rms}$.<br>$\bar{x}$ is also used to denote the complex conjugate of $x$, see [n11.6](#n11.6). |
| <span id="n6.13">n6.13</span> | $\operatorname{sgn} a$ | Sign function of $a$ | For real number $a$:<br>$\operatorname{sgn} a=1\quad (a>0)$;<br>$\operatorname{sgn} a=-1\quad (a<0)$;<br>$\operatorname{sgn} 0=0$;<br>See [n11.7](#n11.7). |
| <span id="n6.14">n6.14</span> | $\inf M$ | Infimum of $M$ | The greatest lower bound of a non-empty set $M$. |
| <span id="n6.15">n6.15</span> | $\sup M$ | Supremum of $M$ | The least upper bound of a non-empty set $M$. |
| <span id="n6.16">n6.16</span> | $\lvert a\rvert$ | Absolute value of $a$ | $\operatorname{abs} a$ can also be used. |
| <span id="n6.17">n6.17</span> | $\lfloor a\rfloor$ | Floor function<br>The largest integer less than or equal to real number $a$ | Examples:<br>$\lfloor 2.4\rfloor = 2$;<br>$\lfloor -2.4\rfloor = -3$. |
| <span id="n6.18">n6.18</span> | $\lceil a\rceil$ | Ceiling function<br>The smallest integer greater than or equal to real number $a$ | Examples:<br>$\lceil 2.4\rceil = 3$;<br>$\lceil -2.4\rceil = -2$. |
| <span id="n6.19">n6.19</span> | $\min(a, b)$;<br>$\min\{a, b\}$ | Minimum of $a$ and $b$ | Can be generalized to finite sets.<br>To denote the minimum of an infinite set, $\inf$ is recommended, see [n6.14](#n6.14) |
| <span id="n6.20">n6.20</span> | $\max(a, b)$;<br>$\max\{a, b\}$ | Maximum of $a$ and $b$ | Can be generalized to finite sets.<br>To denote the maximum of an infinite set, $\sup$ is recommended, see [n6.15](#n6.15) |
| <span id="n6.21">n6.21</span> | $n \bmod m$ | Remainder of $n$ modulo $m$ | For positive integers $n, m$:<br>$(\exists~q\in\mathbf{N}, r\in[0, m))~~n=qm+r$;<br>where $r=n \bmod m$. |
| <span id="n6.22">n6.22</span> | $\gcd(a, b)$;<br>$\gcd\{a, b\}$ | Greatest Common Divisor of integers $a$ and $b$ | Can be generalized to finite sets. Can be written as $(a, b)$ if no ambiguity arises. |
| <span id="n6.23">n6.23</span> | $\operatorname{lcm}(a, b)$;<br>$\operatorname{lcm}\{a, b\}$ | Least Common Multiple of integers $a$ and $b$ | Can be generalized to finite sets. Can be written as $[a, b]$ if no ambiguity arises;<br>$(a, b)[a, b]=\lvert ab\rvert$. |
| <span id="n6.24">n6.24</span> | $[P]$ | Iverson bracket | If proposition $P$ is true, $[P]=1$, otherwise $[P]=0$. |
| <span id="n6.25">n6.25</span> | $a\uparrow b$; <br>$a\uparrow^{n} b$ | Knuth's up-arrow notation | For non-negative integers $a, b, n$:<br>$a\uparrow^{n} b=a~\underbrace{\uparrow\dots\uparrow}_{n \text{ times}}~b$; <br>$a\uparrow^{0} b=ab$; <br>$a\uparrow^{1} b=a\uparrow b=a^b$; <br>$a\uparrow^{n} 0=1\quad(n>0)$; <br>$a\uparrow^{n}b=a\uparrow^{n-1}(a\uparrow^{n}(b-1))$. |
| <span id="n6.26">n6.26</span> | $[x^n]f(x)$ | Coefficient of $x^n$ in polynomial/formal power series/formal Laurent series $f(x)$ | If $\displaystyle f(x)=\sum_{i} a_ix^i$, then $[x^n]f(x)=a_n$;<br>Can be generalized to multivariate cases, e.g., if $\displaystyle f(x,y)=\sum_{i,j}a_{i,j}x^iy^j$, then $[x^ny^m]f(x,y)=a_{n,m}$. |

## Combinatorics

In this section, $n$ and $k$ are natural numbers, $a$ is a complex number, and $k \leq n$.

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n7.1">n7.1</span> | $n!$ | Factorial | $n!=\prod_{k=1}^n k=1\cdot 2\cdot 3\cdot \dots \cdot n\quad (n>0)$;<br>$0!=1$. |
| <span id="n7.2">n7.2</span> | $a^{\underline{k}}$;<br>$(a)_{-k}$ | Falling Factorial | $a^{\underline{k}}=a\cdot(a-1)\cdot \dots \cdot(a-k+1)\quad (k>0)$;<br>$a^{\underline{0}}=1$;<br>$n^{\underline{k}}=\dfrac{n!}{(n-k)!}$. |
| <span id="n7.3">n7.3</span> | $a^{\overline{k}}$;<br>$(a)_{+k}$ | Rising Factorial | $a^{\overline{k}}=a\cdot(a+1)\cdot \dots \cdot(a+k-1)\quad (k>0)$;<br>$a^{\overline{0}}=1$;<br>$n^{\overline{k}}=\dfrac{(n+k-1)!}{(n-1)!}$. |
| <span id="n7.4">n7.4</span> | $\dbinom{n}{k}$ | Binomial Coefficient | $\dbinom{n}{k}=\dfrac{n!}{k!(n-k)!}$. |
| <span id="n7.5">n7.5</span> | $\displaystyle{n\brack k}$ | Stirling Numbers of the First Kind | $\displaystyle{n+1\brack k}=n{n\brack k}+{n\brack k-1}$;<br>$\displaystyle x^{\overline{n}}=\sum_{k=0}^n{n\brack k}x^k$. |
| <span id="n7.6">n7.6</span> | $\displaystyle{n\brace k}$ | Stirling Numbers of the Second Kind | $\displaystyle{n\brace k}=\frac{1}{k!}\sum_{i=0}^k(-1)^i\binom{k}{i}(k-i)^n$;<br>$\displaystyle\sum_{k=0}^n{n\brace k}x^{\underline{k}}=x^n$. |

## Functions

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n8.1">n8.1</span> | $f$ | Function | |
| <span id="n8.2">n8.2</span> | $f(x)$, $f(x_1, \dots, x_n)$ | Value of function $f$ at $x$<br>Value of function $f$ at $(x_1, \dots, x_n)$ | |
| <span id="n8.3">n8.3</span> | $\operatorname{dom} f$ | Domain of $f$ | $\mathrm{D}(f)$ can also be used. |
| <span id="n8.4">n8.4</span> | $\operatorname{ran} f$ | Range of $f$ | $\mathrm{R}(f)$ can also be used. |
| <span id="n8.5">n8.5</span> | $f:A\to B$ | $f$ is a mapping from $A$ to $B$ | $\operatorname{dom} f=A$ and $(\forall~x \in\operatorname{dom} f)~~ f(x) \in B$. |
| <span id="n8.6">n8.6</span> | $x\mapsto T(x), x\in A$ | Function mapping all $x\in A$ to $T(x)$ | $T(x)$ is used only for definition, representing a function value for a parameter $x\in A$. If this function is $f$, then for all $x\in A$, $f(x)=T(x)$. Thus, $T(x)$ is typically used to define function $f$.<br>Example:<br>$x\mapsto 3x^2y, x\in[0, 2]$;<br>This is a quadratic function in $x$ defined by $3x^2y$. If no function symbol is introduced, $3x^2y$ represents the function itself. |
| <span id="n8.7">n8.7</span> | $f^{-1}$ | Inverse function of $f$ | The inverse function $f^{-1}$ of $f$ is defined if and only if $f$ is injective.<br>If $f$ is injective, then $\operatorname{dom}\left(f^{-1}\right) = \operatorname{ran} f$, $\operatorname{ran}\left(f^{-1}\right) = \operatorname{dom} f$, and $(\forall~x\in\operatorname{dom} f)~~f^{-1}(f(x)) = x$.<br>Do not confuse this with the reciprocal of a function $f(x)^{-1}$. |
| <span id="n8.8">n8.8</span> | $g\circ f$ | Composite function of $f$ and $g$ | $(g\circ f)(x)=g(f(x))$. |
| <span id="n8.9">n8.9</span> | $f:x\mapsto y$ | $f(x)=y$, $f$ maps $x$ to $y$ | |
| <span id="n8.10">n8.10</span> | $f\vert_a^b$;<br>$f(\dots, u, \dots)\vert_{u=a}^{u=b}$ | $f(b)-f(a)$;<br>$f(\dots, b, \dots)-f(\dots, a, \dots)$ | Primarily used in the calculation of definite integrals. |
| <span id="n8.11">n8.11</span> | $\displaystyle \lim\limits_{x\to a}f(x)$;<br>$\lim\nolimits_{x\to a}f(x)$ | Limit of $f(x)$ as $x$ approaches $a$ | $\lim\nolimits_{x\to a}f(x)=b$ can be written as $f(x)\to b\quad (x \to a)$.<br>The symbols for right-hand and left-hand limits are $\lim\nolimits_{x\to a+}f(x)$ and $\lim\nolimits_{x\to a-}f(x)$, respectively. |
| <span id="n8.12">n8.12</span> | $f(x) = O(g(x))$ | $\lvert f(x)/g(x)\rvert$ is bounded within the context's implicit constraints; the order of $f(x)$ is no higher than $g(x)$ | $f$ and $g$ are said to be of the same order if both $f/g$ and $g/f$ are bounded.<br>The use of the "=" symbol is historical; it does not denote equivalence here as it lacks symmetry.<br>Example:<br>$\sin x=O(x)\quad (x\to 0)$. |
| <span id="n8.13">n8.13</span> | $f(x) = o(g(x))$ | $f(x)/g(x)\to 0$ within the context's implicit constraints; the order of $f(x)$ is higher than $g(x)$ | The use of the "=" symbol is historical; it does not denote equivalence here as it lacks symmetry.<br>Example:<br>$\cos x=1+o(x)\quad (x\to 0)$. |
| <span id="n8.14">n8.14</span> | $\Delta f$ | Finite increment of $f$ | The difference between two function values implied by the context. Example:<br>$\Delta x=x_2-x_1$;<br>$\Delta f(x)=f(x_2)-f(x_1)$. |
| <span id="n8.15">n8.15</span> | $\dfrac{\mathrm{d}f}{\mathrm{d}x}$;<br>$f'$ | Derivative (function) of $f$ with respect to $x$ | Used only for single-variable functions.<br>The independent variable can be explicitly specified, e.g., $\dfrac{\mathrm{d}f(x)}{\mathrm{d}x}$, $f'(x)$. |
| <span id="n8.16">n8.16</span> | $\left(\dfrac{\mathrm{d}f}{\mathrm{d}x}\right)_{x=a}$;<br>$f'(a)$ | Value of the derivative of $f$ at $a$ | See [n8.15](#n8.15). |
| <span id="n8.17">n8.17</span> | $\dfrac{\mathrm{d}^n f}{\mathrm{d}x^n}$;<br>$f^{(n)}$ | $n$-th order derivative (function) of $f$ with respect to $x$ | Used only for single-variable functions.<br>The independent variable can be explicitly specified, e.g., $\dfrac{\mathrm{d}^n f(x)}{\mathrm{d}x^n}$, $f^{(n)}(x)$.<br>$f''$ and $f'''$ can be used to denote $f^{(2)}$ and $f^{(3)}$, respectively. |
| <span id="n8.18">n8.18</span> | $\dfrac{\partial f}{\partial x}$;<br>$f_x$ | Partial derivative of $f$ with respect to $x$ | Used only for multi-variable functions.<br>The independent variable can be explicitly specified, e.g., $\dfrac{\partial f(x, y, \dots)}{\partial x}$, $f_x(x, y, \dots)$.<br>Can be extended to higher orders, e.g., $f_{xx}=\dfrac{\partial^2 f}{\partial x^2}=\dfrac{\partial}{\partial x}\left(\dfrac{\partial f}{\partial x}\right)$;<br>$f_{xy}=\dfrac{\partial^2 f}{\partial y\partial x}=\dfrac{\partial}{\partial y}\left(\dfrac{\partial f}{\partial x}\right)$. |
| <span id="n8.19">n8.19</span> | $\dfrac{\partial(f_1, \dots, f_m)}{\partial(x_1, \dots, x_n)}$ | Jacobian matrix | *See*[^n8.19-ref1] |
| <span id="n8.20">n8.20</span> | $\mathrm{d}f$ | Total differential of $f$ | $\mathrm{d}f(x, y, \dots)=\dfrac{\partial f}{\partial x}\mathrm{d}x+\dfrac{\partial f}{\partial y}\mathrm{d}y+\dots$. |
| <span id="n8.21">n8.21</span> | $\delta f$ | (Infinitesimal) variation of $f$ | |
| <span id="n8.22">n8.22</span> | $\displaystyle \int f(x)\mathrm{d}x$ | Indefinite integral of $f$ | |
| <span id="n8.23">n8.23</span> | $\displaystyle \int\limits_a^b f(x)\mathrm{d}x$ | Definite integral of $f$ from $a$ to $b$ | $\displaystyle \int\nolimits_a^b f(x)\mathrm{d}x$ can also be used;<br>Definite integrals can be defined on more general domains, such as $\displaystyle\int\limits_C$, $\displaystyle\int\limits_S$, $\displaystyle\int\limits_V$, $\displaystyle\oint$, representing definite integrals over a curve $C$, surface $S$, three-dimensional region $V$, and closed curves or surfaces, respectively.<br>Multiple integrals can be written as $\displaystyle\iint$, $\displaystyle\iiint$, etc. |
| <span id="n8.24">n8.24</span> | $f*g$ | Convolution of functions $f$ and $g$ | $\displaystyle (f*g)(x)=\int\limits_{-\infty}^{\infty}f(y)g(x-y)\mathrm{d}y$. |

[^n8.19-ref1]: $\dfrac{\partial(f_1, \dots, f_m)}{\partial(x_1, \dots, x_n)}=\begin{pmatrix}\dfrac{\partial f_1}{\partial x_1}&\cdots&\dfrac{\partial f_1}{\partial x_n}\\\vdots&\ddots&\vdots\\\dfrac{\partial f_m}{\partial x_1}&\cdots&\dfrac{\partial f_m}{\partial x_n}\end{pmatrix}$; for the definition of a matrix, see [n12.1](#n12.1)

## Exponential and Logarithmic Functions

$x$ can be a complex number.

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n9.1">n9.1</span> | $\mathrm{e}$ | Base of natural logarithms | $\displaystyle \mathrm{e}=\lim\limits_{n\to\infty}\left(1+\frac{1}{n}\right)^n=2.718~281~8\dots$;<br>Do not write as $e$. |
| <span id="n9.2">n9.2</span> | $a^x$ | Exponential function of $x$ (base $a$) | See [n6.9](#n6.9). |
| <span id="n9.3">n9.3</span> | $\mathrm{e}^x$;<br>$\exp x$ | Exponential function of $x$ (base $\mathrm{e}$) | |
| <span id="n9.4">n9.4</span> | $\log_a x$ | Logarithm of $x$ to base $a$ | $\log x$ can be used when the base does not need to be specified.<br>Do not replace any of $\ln x$, $\lg x$, or $\operatorname{lb} x$ with $\log x$. |
| <span id="n9.5">n9.5</span> | $\ln x$ | Natural logarithm of $x$ | $\ln x = \log_{\mathrm{e}} x$;<br>See [n9.4](#n9.4). |
| <span id="n9.6">n9.6</span> | $\lg x$ | Common logarithm of $x$ | $\lg x = \log_{10} x$;<br>See [n9.4](#n9.4). |
| <span id="n9.7">n9.7</span> | $\operatorname{lb} x$ | Binary logarithm of $x$ | $\operatorname{lb} x = \log_2 x$;<br>See [n9.4](#n9.4). |

## Trigonometric and Hyperbolic Functions

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n10.1">n10.1</span> | $\pi$ | Archimedes' constant (Pi) | $\pi = 3.141~592~6\dots$. |
| <span id="n10.2">n10.2</span> | $\sin x$ | Sine of $x$ | $\sin x=\dfrac{\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x}}{2\mathrm{i}}$;<br>$(\sin x)^n$, $(\cos x)^n$ ($n\geq 2$) are usually written as $\sin^n x$, $\cos^n x$, etc. |
| <span id="n10.3">n10.3</span> | $\cos x$ | Cosine of $x$ | $\cos x = \sin(x + \pi/2)$. |
| <span id="n10.4">n10.4</span> | $\tan x$ | Tangent of $x$ | $\tan x = \sin x/\cos x$;<br>Do not use $\operatorname{tg} x$. |
| <span id="n10.5">n10.5</span> | $\cot x$ | Cotangent of $x$ | $\cot x = 1/\tan x$;<br>Do not use $\operatorname{ctg} x$. |
| <span id="n10.6">n10.6</span> | $\sec x$ | Secant of $x$ | $\sec x = 1/\cos x$. |
| <span id="n10.7">n10.7</span> | $\csc x$ | Cosecant of $x$ | $\csc x = 1/\sin x$;<br>Do not use $\operatorname{cosec} x$. |
| <span id="n10.8">n10.8</span> | $\arcsin x$ | Arcsine of $x$ | $y = \arcsin x \iff x = \sin y\quad (-\pi/2 \leq y \leq \pi/2)$. |
| <span id="n10.9">n10.9</span> | $\arccos x$ | Arccosine of $x$ | $y = \arccos x \iff x = \cos y\quad (0 \leq y \leq \pi)$. |
| <span id="n10.10">n10.10</span> | $\arctan x$ | Arctangent of $x$ | $y = \arctan x \iff x = \tan y\quad (-\pi/2 < y < \pi/2)$;<br>Do not use $\operatorname{arctg} x$. |
| <span id="n10.11">n10.11</span> | $\operatorname{arccot} x$ | Arccotangent of $x$ | $y = \operatorname{arccot} x \iff x = \cot y\quad (0 < y < \pi)$;<br>Do not use $\operatorname{arcctg} x$. |
| <span id="n10.12">n10.12</span> | $\operatorname{arcsec} x$ | Arcsecant of $x$ | $y = \operatorname{arcsec} x \iff x = \sec y\quad (0\leq y \leq \pi, y\ne \pi/2)$. |
| <span id="n10.13">n10.13</span> | $\operatorname{arccsc} x$ | Arccosecant of $x$ | $y = \operatorname{arccsc} x \iff x = \csc y\quad (-\pi/2 \leq y \leq \pi/2, y\ne 0)$;<br>Do not use $\operatorname{arccosec} x$. |
| <span id="n10.14">n10.14</span> | $\sinh x$ | Hyperbolic sine of $x$ | $\sinh x=\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$;<br>Do not use $\operatorname{sh} x$. |
| <span id="n10.15">n10.15</span> | $\cosh x$ | Hyperbolic cosine of $x$ | $\cosh^2 x = \sinh^2 x + 1$;<br>Do not use $\operatorname{ch} x$. |
| <span id="n10.16">n10.16</span> | $\tanh x$ | Hyperbolic tangent of $x$ | $\tanh x = \sinh x/\cosh x$;<br>Do not use $\operatorname{th} x$. |
| <span id="n10.17">n10.17</span> | $\coth x$ | Hyperbolic cotangent of $x$ | $\coth x = 1/\tanh x$. |
| <span id="n10.18">n10.18</span> | $\operatorname{sech} x$ | Hyperbolic secant of $x$ | $\operatorname{sech} x = 1/\cosh x$. |
| <span id="n10.19">n10.19</span> | $\operatorname{csch} x$ | Hyperbolic cosecant of $x$ | $\operatorname{csch} x = 1/\sinh x$;<br>Do not use $\operatorname{cosech} x$. |
| <span id="n10.20">n10.20</span> | $\operatorname{arsinh} x$ | Inverse hyperbolic sine of $x$ | $y = \operatorname{arsinh} x \iff x = \sinh y$;<br>Do not use $\operatorname{arsh} x$. |
| <span id="n10.21">n10.21</span> | $\operatorname{arcosh} x$ | Inverse hyperbolic cosine of $x$ | $y = \operatorname{arcosh} x \iff x = \cosh y\quad (y \geq 0)$;<br>Do not use $\operatorname{arch} x$. |
| <span id="n10.22">n10.22</span> | $\operatorname{artanh} x$ | Inverse hyperbolic tangent of $x$ | $y = \operatorname{artanh} x \iff x = \tanh y$;<br>Do not use $\operatorname{arth} x$. |
| <span id="n10.23">n10.23</span> | $\operatorname{arcoth} x$ | Inverse hyperbolic cotangent of $x$ | $y = \operatorname{arcoth} x \iff x = \coth y\quad (y \ne 0)$. |
| <span id="n10.24">n10.24</span> | $\operatorname{arsech} x$ | Inverse hyperbolic secant of $x$ | $y = \operatorname{arsech} x \iff x = \operatorname{sech} y\quad (y \geq 0)$. |
| <span id="n10.25">n10.25</span> | $\operatorname{arcsch} x$ | Inverse hyperbolic cosecant of $x$ | $y = \operatorname{arcsch} x \iff x = \operatorname{csch} y\quad (y \ne 0)$;<br>Do not use $\operatorname{arcosech} x$. |

## Complex Numbers

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n11.1">n11.1</span> | $\mathrm{i}$ | Imaginary unit | $\mathrm{i}^2 = -1$;<br>Do not use $i$ or `i` |
| <span id="n11.2">n11.2</span> | $\operatorname{Re} z$ | Real part of $z$ | See [n11.3](#n11.3). |
| <span id="n11.3">n11.3</span> | $\operatorname{Im} z$ | Imaginary part of $z$ | If $z = x + \mathrm{i} y\quad (x, y\in\mathbf{R})$, then $x = \operatorname{Re} z$, $y = \operatorname{Im} z$. |
| <span id="n11.4">n11.4</span> | $\lvert z\rvert$ | Modulus of $z$ | $\lvert z\rvert=\sqrt{(\operatorname{Re} z)^2+(\operatorname{Im} z)^2}$. |
| <span id="n11.5">n11.5</span> | $\arg z$ | Argument of $z$ | If $z = r \mathrm{e}^{\mathrm{i}\varphi}$, where $r = \lvert z\rvert$ and $-\pi < \varphi \leq \pi$, then $\varphi = \arg z$.<br>$\operatorname{Re} z = r \cos \varphi$, $\operatorname{Im} z = r \sin \varphi$. |
| <span id="n11.6">n11.6</span> | $\bar{z}$;<br>$z^*$ | Complex conjugate of $z$ | $\bar{z}=\operatorname{Re}z-\mathrm{i}\operatorname{Im}z$. |
| <span id="n11.7">n11.7</span> | $\operatorname{sgn} z$ | Signum function of $z$ | $\operatorname{sgn} z =z / \lvert z\rvert = \exp(\mathrm{i} \arg z)\quad (z \ne 0)$;<br>$\operatorname{sgn} 0 = 0$;<br>See [n6.13](#n6.13). |

## Matrices

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n12.1">n12.1</span> | $A$;<br>*see*[^n12.1-ref1] | $m\times n$ matrix $A$ | $a_{ij} = (A)_{ij}$;<br>Also denoted as $A = (a_{ij})$. Here $m$ is the number of rows and $n$ is the number of columns.<br>If $m=n$, it is called a square matrix.<br>Square brackets can be used instead of parentheses. |
| <span id="n12.2">n12.2</span> | $A + B$ | Sum of matrices $A$ and $B$ | $(A + B)_{ij} = (A)_{ij} + (B)_{ij}$;<br>Matrices $A$ and $B$ must have the same number of rows and columns. |
| <span id="n12.3">n12.3</span> | $x A$ | Product of scalar $x$ and matrix $A$ | $(x A)_{ij} = x (A)_{ij}$. |
| <span id="n12.4">n12.4</span> | $AB$ | Product of matrices $A$ and $B$ | $\displaystyle(AB)_{ik} = \sum\limits_{j}(A)_{ij}(B)_{jk}$;<br>The number of columns of matrix $A$ must equal the number of rows of matrix $B$. |
| <span id="n12.5">n12.5</span> | $I$;<br>$E$ | Identity matrix | $(I)_{ik} = \delta_{ik}$;<br>For the definition of $\delta_{ik}$, see [n14.9](#n14.9). |
| <span id="n12.6">n12.6</span> | $A^{-1}$ | Inverse of square matrix $A$ | $AA^{-1} = A^{-1}A = I\quad (\det A \ne 0)$.<br>For the definition of $\det A$, see [n12.10](#n12.10). |
| <span id="n12.7">n12.7</span> | $A^{\mathrm{T}}$;<br>$A'$ | Transpose of $A$ | $(A^{\mathrm{T}})_{ik} = (A)_{ki}$. |
| <span id="n12.8">n12.8</span> | $\overline{A}$;<br>$A^*$ | Complex conjugate matrix of $A$ | $\left(\overline{A}\right)_{ik}=\overline{(A)_{ik}}$. |
| <span id="n12.9">n12.9</span> | $A^{\mathrm{H}}$;<br>$A^{\dagger}$ | Hermitian conjugate (conjugate transpose) of $A$ | $A^{\mathrm{H}} = \left(\overline{A}\right)^{\mathrm{T}}$. |
| <span id="n12.10">n12.10</span> | $\det A$;<br>*see*[^n12.10-ref1] | Determinant of square matrix $A$ | Can also be denoted as $\lvert A\rvert$. |
| <span id="n12.11">n12.11</span> | $\operatorname{rank}A$ | Rank of matrix $A$ | |
| <span id="n12.12">n12.12</span> | $\operatorname{tr}A$ | Trace of square matrix $A$ | $\displaystyle\operatorname{tr}A=\sum\limits_{i}(A)_{ii}$. |
| <span id="n12.13">n12.13</span> | $\lVert A\rVert$ | Norm of matrix $A$ | Satisfies the triangle inequality: if $A + B = C$, then $\lVert A\rVert+\lVert B\rVert \geq \lVert C\rVert$. |

[^n12.1-ref1]: $\begin{pmatrix}a_{11}&\cdots&a_{1n}\\\vdots&\ddots&\vdots\\a_{m1}&\cdots&a_{mn}\end{pmatrix}$

[^n12.10-ref1]: $\begin{vmatrix}a_{11}&\cdots&a_{1n}\\\vdots& &\vdots\\a_{n1}&\cdots&a_{nn}\end{vmatrix}$

## Coordinate Systems

This section considers several coordinate systems in three-dimensional space. The point $\mathrm{O}$ is the **origin** of the coordinate system. Any point $\mathrm{P}$ is determined by the **position vector** from the origin $\mathrm{O}$ to the point $\mathrm{P}$.

| ID | Coordinates | Position Vector and Differential | Coordinate Name | Notes |
|:--- |:--- |:--- |:--- |:--- |
| <span id="n13.1">n13.1</span> | $x, y, z$ | $\boldsymbol{r} = x \boldsymbol{e}_x + y \boldsymbol{e}_y + z \boldsymbol{e}_z$;<br>$\mathrm{d}\boldsymbol{r} = \mathrm{d}x~\boldsymbol{e}_x + \mathrm{d}y~\boldsymbol{e}_y + \mathrm{d}z~\boldsymbol{e}_z$ | Cartesian coordinates | The basis vectors $\boldsymbol{e}_x, \boldsymbol{e}_y, \boldsymbol{e}_z$ form a right-handed orthogonal system; see [Figure 1](#figure-1) and [Figure 4](#figure-4).<br>Basis vectors can also be denoted as $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ or $\boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}$, and coordinates as $x_1, x_2, x_3$ or $i, j, k$. |
| <span id="n13.2">n13.2</span> | $\rho, \varphi, z$ | $\boldsymbol{r} = \rho~\boldsymbol{e}_{\rho} + z~\boldsymbol{e}_z$;<br>$\mathrm{d}\boldsymbol{r} = \mathrm{d}\rho~\boldsymbol{e}_{\rho} +\rho~\mathrm{d}\varphi~\boldsymbol{e}_{\varphi} + \mathrm{d}z~\boldsymbol{e}_z$ | Cylindrical coordinates | $\boldsymbol{e}_{\rho}(\varphi), \boldsymbol{e}_{\varphi}(\varphi), \boldsymbol{e}_z$ form a right-handed orthogonal system; see [Figure 2](#figure-2).<br>If $z = 0$, then $\rho$ and $\varphi$ are polar coordinates on a plane. |
| <span id="n13.3">n13.3</span> | $r, \vartheta, \varphi$ | $\boldsymbol{r} = r \boldsymbol{e}_r$;<br>$\mathrm{d}\boldsymbol{r} = \mathrm{d}r~\boldsymbol{e}_r + r~\mathrm{d}\vartheta~\boldsymbol{e}_{\vartheta} + r~\sin\vartheta~\mathrm{d}\varphi~\boldsymbol{e}_{\varphi}$ | Spherical coordinates | $\boldsymbol{e}_r(\vartheta, \varphi), \boldsymbol{e}_{\vartheta}(\vartheta, \varphi), \boldsymbol{e}_{\varphi}(\varphi)$ form a right-handed orthogonal system; see [Figure 3](#figure-3). |

If a [left-handed coordinate system](#figure-5) is used instead of a [right-handed coordinate system](#figure-4), it should be explicitly stated beforehand to avoid misuse of signs.

![](./images/symbol-1.svg)

<span id="figure-1">**Figure 1**</span> Right-handed Cartesian coordinate system

![](./images/symbol-2.svg)

<span id="figure-2">**Figure 2**</span> Right-handed cylindrical coordinate system

![](./images/symbol-3.svg)

<span id="figure-3">**Figure 3**</span> Right-handed spherical coordinate system

![](./images/symbol-4.svg)

<span id="figure-4">**Figure 4**</span> Right-handed coordinate system

![](./images/symbol-5.svg)

<span id="figure-5">**Figure 5**</span> Left-handed coordinate system

## Scalars and Vectors

In this section, basis vectors are denoted by $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$. Many concepts in this section can be generalized to $n$-dimensional space.

Scalars and vectors themselves are independent of the choice of coordinate system, whereas the scalar components of a vector depend on the choice of coordinate system.

For basis vectors $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$, any vector $\boldsymbol{a}$ can be expressed as $\boldsymbol{a}=a_1\boldsymbol{e}_1+a_2\boldsymbol{e}_2+a_3\boldsymbol{e}_3$, where $a_1, a_2$, and $a_3$ are uniquely determined scalar values, referred to as the "coordinates" of the vector with respect to this basis; $a_1\boldsymbol{e}_1, a_2\boldsymbol{e}_2$, and $a_3\boldsymbol{e}_3$ are called the component vectors of the vector with respect to this basis.

In this section, only Cartesian (orthogonal) coordinates in ordinary space are considered. Cartesian coordinates are denoted by $x, y, z$ or $a_1, a_2, a_3$ or $x_1, x_2, x_3$.

All indices $i, j, k$ in this section range from $1$ to $3$.

| ID | Symbol, Expression | Meaning, Equivalent Expression | Notes and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n14.1">n14.1</span> | $\boldsymbol{a}$;<br>$\vec{a}$ | Vector $\boldsymbol{a}$ | |
| <span id="n14.2">n14.2</span> | $\boldsymbol{a} + \boldsymbol{b}$ | Sum of vectors $\boldsymbol{a}$ and $\boldsymbol{b}$ | $(\boldsymbol{a} + \boldsymbol{b})_i = a_i + b_i$. |
| <span id="n14.3">n14.3</span> | $x\boldsymbol{a}$ | Product of scalar $x$ and vector $\boldsymbol{a}$ | $(x\boldsymbol{a})_i = xa_i$. |
| <span id="n14.4">n14.4</span> | $\lvert \boldsymbol{a}\rvert$ | Magnitude of vector $\boldsymbol{a}$, norm of vector $\boldsymbol{a}$ | $\lvert \boldsymbol{a}\rvert=\sqrt{a_x^2+a_y^2+a_z^2}$;<br>$\lVert a\rVert$ can also be used. |
| <span id="n14.5">n14.5</span> | $\boldsymbol{0}$;<br>$\vec{0}$ | Zero vector | The magnitude of the zero vector is $0$. |
| <span id="n14.6">n14.6</span> | $\boldsymbol{e_a}$ | Unit vector in the direction of $\boldsymbol{a}$ | $\boldsymbol{e_a} = \boldsymbol{a}/\lvert\boldsymbol{a}\rvert\quad (\boldsymbol{a}\ne \boldsymbol{0})$. |
| <span id="n14.7">n14.7</span> | $\boldsymbol{e}_x, \boldsymbol{e}_y, \boldsymbol{e}_z$;<br>$\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ | Unit vectors along Cartesian axes | $\boldsymbol{i}, \boldsymbol{j}, \boldsymbol{k}$ can also be used. |
| <span id="n14.8">n14.8</span> | $a_x, a_y, a_z$;<br>$a_i$ | Cartesian components of vector $\boldsymbol{a}$ | $\boldsymbol{a} = a_x \boldsymbol{e}_x + a_y \boldsymbol{e}_y + a_z \boldsymbol{e}_z$;<br>If the basis vectors are fixed by context, the vector can be written as $\boldsymbol{a} = (a_x, a_y, a_z)$.<br>$a_x = \boldsymbol{a}\cdot \boldsymbol{e}_x, a_y = \boldsymbol{a}\cdot \boldsymbol{e}_y, a_z = \boldsymbol{a}\cdot \boldsymbol{e}_z$;<br>$\boldsymbol{r} = x\boldsymbol{e}_x + y\boldsymbol{e}_y + z\boldsymbol{e}_z$ is the position vector with coordinates $x, y, z$. |
| <span id="n14.9">n14.9</span> | $\delta_{ik}$ | Kronecker delta symbol | $\delta_{ik}=[i=k]$, where the definition of $[\cdot]$ is given in [n6.24](#n6.24), i.e.:<br>$\delta_{ik}=1\quad (i=k)$;<br>$\delta_{ik}=0\quad (i\ne k)$. |
| <span id="n14.10">n14.10</span> | $\varepsilon_{ijk}$ | Levi-Civita symbol | $\varepsilon_{123} = \varepsilon_{231} = \varepsilon_{312} = 1$;<br>$\varepsilon_{132} = \varepsilon_{321} = \varepsilon_{213} = -1$;<br>All other $\varepsilon_{ijk}$ are $0$. |
| <span id="n14.11">n14.11</span> | $\boldsymbol{a}\cdot\boldsymbol{b}$ | Scalar product/dot product of vectors $\boldsymbol{a}$ and $\boldsymbol{b}$ | $\displaystyle\boldsymbol{a}\cdot\boldsymbol{b}=\sum\limits_i a_ib_i$. |
| <span id="n14.12">n14.12</span> | $\boldsymbol{a}\times\boldsymbol{b}$ | Vector product/cross product of vectors $\boldsymbol{a}$ and $\boldsymbol{b}$ | In a right-handed Cartesian coordinate system, $\displaystyle (\boldsymbol{a}\times\boldsymbol{b})_i = \sum\limits_j\sum\limits_k\varepsilon_{ijk}a_jb_k$;<br>See [n14.10](#n14.10) for the definition of $\varepsilon_{ijk}$. |
| <span id="n14.13">n14.13</span> | $\mathbf{\nabla}$ | Nabla operator | $\displaystyle \mathbf{\nabla} = \boldsymbol{e}_x\frac{\partial}{\partial x}+\boldsymbol{e}_y\frac{\partial}{\partial y}+\boldsymbol{e}_z\frac{\partial}{\partial z}=\sum\limits_i\boldsymbol{e}_i\frac{\partial}{\partial x_i}$. |
| <span id="n14.14">n14.14</span> | $\mathbf{\nabla}\varphi$;<br>$\operatorname{\mathbf{grad}}\varphi$ | Gradient of $\varphi$ | $\displaystyle \mathbf{\nabla}\varphi=\sum\limits_i\boldsymbol{e}_i\frac{\partial\varphi}{\partial x_i}$;<br>$\operatorname{\mathbf{grad}}$ should use `\operatorname{\mathbf{grad}}`. |
| <span id="n14.15">n14.15</span> | $\mathbf{\nabla}\cdot\boldsymbol{a}$;<br>$\operatorname{\mathbf{div}}\boldsymbol{a}$ | Divergence of $\boldsymbol{a}$ | $\displaystyle \mathbf{\nabla}\cdot\boldsymbol{a}=\sum\limits_i\frac{\partial a_i}{\partial x_i}$;<br>$\operatorname{\mathbf{div}}$ should use `\operatorname{\mathbf{div}}`. |
| <span id="n14.16">n14.16</span> | $\mathbf{\nabla}\times\boldsymbol{a}$;<br>$\operatorname{\mathbf{rot}}\boldsymbol{a}$ | Curl of $\boldsymbol{a}$ | $\displaystyle (\mathbf{\nabla}\times\boldsymbol{a})_i=\sum\limits_j\sum\limits_k\varepsilon_{ijk}\frac{\partial a_k}{\partial x_j}$;<br>$\operatorname{\mathbf{rot}}$ should use `\operatorname{\mathbf{rot}}`. Do not use $\operatorname{\mathbf{curl}}$.<br>See [n14.10](#n14.10) for the definition of $\varepsilon_{ijk}$. |
| <span id="n14.17">n14.17</span> | $\mathbf{\nabla}^2$;<br>$\Delta$ | Laplace operator | $\mathbf{\nabla}^2=\dfrac{\partial^2}{\partial x^2}+\dfrac{\partial^2}{\partial y^2}+\dfrac{\partial^2}{\partial z^2}$. |

## Special Functions

In this section, $z$ and $w$ are complex numbers, $k$ and $n$ are natural numbers, and $k\leq n$.

| ID | Symbol, Expression | Meaning, Equivalent Expression | Remarks and Examples |
|:--- |:--- |:--- |:--- |
| <span id="n15.1">n15.1</span> | $\gamma$ | Euler–Mascheroni constant | $\displaystyle \gamma=\lim\limits_{n\to\infty}\left(\sum\limits_{k=1}^n\frac{1}{k}-\ln n\right)= 0.577~215~6 \dots$. |
| <span id="n15.2">n15.2</span> | $\Gamma(z)$ | Gamma function | $\displaystyle\Gamma(z)=\int\limits_0^{\infty}t^{z-1}\mathrm{e}^{-t}\mathrm{d}t\quad (\operatorname{Re}z>0)$;<br>$\Gamma(n+1)=n!$. |
| <span id="n15.3">n15.3</span> | $\zeta(z)$ | Riemann zeta function | $\displaystyle\zeta(z)=\sum\limits_{n=1}^{\infty}\frac{1}{n^z}\quad (\operatorname{Re}z>1)$. |
| <span id="n15.4">n15.4</span> | $\operatorname{B}(z, w)$ | Beta function | $\displaystyle\operatorname{B}(z, w)=\int\limits_0^1 t^{z-1}(1-t)^{w-1}\mathrm{d}t\quad (\operatorname{Re} z>0$, $\operatorname{Re} w>0)$;<br>$\operatorname{B}(z, w)=\dfrac{\Gamma(z)\Gamma(w)}{\Gamma(z+w)}$;<br>$\dfrac{1}{(n+1)\operatorname{B}(k+1, n-k+1)}=\dbinom{n}{k}$. |
