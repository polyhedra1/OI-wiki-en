This section will introduce the

### Multi-Tape Turing Machine

A standard Turing machine can only operate on a single tape, but for convenience, this article studies multi-tape Turing machines. For a $k$-tape Turing machine, one of the tapes is a read-only input tape, while the remaining $k-1$ tapes can be read from and written to, and one of these $k-1$ tapes also serves as the output tape.

The number of tapes in a multi-tape Turing machine must be finite.

The space used by a multi-tape Turing machine is the number of cells visited by the heads on tapes other than the input tape.

### Encoding of Turing Machines

Turing machines can be encoded by natural numbers; that is, there exists a surjective function $f:\mathbb{N}\to\mathbb{M}$ such that each natural number corresponds to a Turing machine, and each Turing machine has infinitely many encodings. Therefore, the set consisting of various Turing machines can be a language.

Denote the Turing machine encoded by the natural number $\alpha$ as $M_{\alpha}$.

### Universal Turing Machine

There exists a Turing machine $\mathcal{U}$ satisfying:

1. If $M_{\alpha}$ halts within finite time on input $x$, then $\mathcal{U}(x, \alpha)=M_{\alpha}(x)$; otherwise, $\mathcal{U}(x, \alpha)$ does not halt within finite time.
2. If for any $x\in\{0, 1\}^\ast$, $M_\alpha$ halts within $T(|x|)$ time on input $x$, then for any $x\in\{0, 1\}^\ast$, $\mathcal{U}(x, \alpha)$ halts within $O(T(|x|)\log T(|x|))$ time.

That is, there exists a universal Turing machine that can simulate any Turing machine, and the time it takes is only slower than the simulated Turing machine by a logarithmic factor of its running time.

## Computability

### Undecidable Problems

For a decision problem, if there exists a Turing machine that always halts within a finite number of steps and can correctly decide it, then the problem is **Turing computable**; otherwise, it is **Turing uncomputable**.

Since Turing machines can be encoded by natural numbers, the number of Turing machines is countably infinite, while the number of languages (i.e., sets of binary strings) is uncountably infinite. Since each Turing machine can decide at most one language, there must exist Turing uncomputable problems.

### Halting Problem

The halting problem is a classic Turing uncomputable problem: given $\alpha$ and $x$, determine whether $M_{\alpha}$ will halt within a finite number of steps when given input $x$.

??? note "Proof that the Halting Problem is Turing Uncomputable"
    Define the function $\mathsf{UC}:\{0,1\}^\ast\to\{0,1\}$ as:
    
    $$
    \mathsf{UC}(\alpha)=\begin{cases}0&M_\alpha(\alpha)=1\\1&\text{otherwise}\end{cases}
    $$
    
    We first prove that the function $\mathsf{UC}$ is Turing uncomputable:
    
    Suppose there exists a Turing machine $M_{\beta}$ capable of computing $\mathsf{UC}$. Then according to the definition of $\mathsf{UC}$, we have $\mathsf{UC}(\beta)=1\iff M_\beta(\beta)\neq 1$. On the other hand, since $M_{\beta}$ computes $\mathsf{UC}$, we have $M_{\beta}(\beta)=\mathsf{UC}(\beta)$, which creates a contradiction. Therefore, the assumption does not hold, and no Turing machine can compute $\mathsf{UC}$.
    
    Let $M_{\mathsf{HALT}}$ be a Turing machine that can solve the halting problem. The value of $M_{\mathsf{HALT}}(x,\alpha)$ is the solution to the decision problem of whether $M_\alpha$ halts within a finite number of steps on input $x$. Then we can construct a Turing machine $M_{\mathsf{UC}}$ that computes the $\mathsf{UC}$ function:
    
    $M_\mathsf{UC}$ first calls $M_\mathsf{HALT}(\alpha,\alpha)$. If it outputs $0$, then $M_\mathsf{UC}(\alpha)=1$; otherwise, $M_\mathsf{UC}$ uses the universal Turing machine to simulate the computation and obtain the answer.
    
    Since the $\mathsf{UC}$ function is Turing uncomputable, $M_{\mathsf{HALT}}$ does not exist, which means the halting problem is Turing uncomputable.

## Church-Turing Thesis

The Church-Turing thesis states that if there is an effective method to solve a class of problems, then this class of problems can be solved by some Turing machine.

Here, an "effective method" must satisfy:

1. It consists of a finite number of precise instructions;
2. When applied to solve a problem in this class, the method must terminate within a finite number of steps and yield the correct answer.

This thesis has not been proved, but it is a fundamental axiom of computation theory.

## Complexity Classes

There are many complexity classes; this article will only introduce a small, common subset of them.

### R and RE

For a language $L$ and a Turing machine $M$, if $M$ halts within a finite number of steps on any input, and $M(x)=1\iff x\in L$, then $M$ is said to **decide** $L$.

For a language $L$ and a Turing machine $M$, if for any input belonging to $L$, $M$ halts within a finite number of steps, and $M(x)=1\iff x\in L$, then $M$ is said to **recognize** $L$.

The complexity class $\mathsf{R}$ denotes the set of languages that can be decided by some Turing machine, i.e., all Turing-computable languages.

The complexity class $\mathsf{RE}$ denotes the set of languages that can be recognized by some Turing machine. $\mathsf{RE}$ is also called recursively enumerable languages.

From the definitions, we have $\mathsf{R}\subseteq\mathsf{RE}$.

### DTIME

If a language can be decided by a deterministic Turing machine such that for any input $x$, the Turing machine halts within $O(f(|x|))$ time, then this language belongs to the class $\mathsf{DTIME}(f(n))$.

### P

The complexity class $\mathsf P$ represents the set of decision problems that can be solved by a deterministic Turing machine in polynomial time, namely:

$$
\mathsf{P}=\bigcup\limits_{k\in\mathbb{N}}\mathsf{DTIME}(n^k)
$$

Linear programming, computing the greatest common divisor, and the decision version of the maximum matching problem are all problems in class $\mathsf P$.

### EXPTIME

The complexity class $\mathsf{EXPTIME}$ represents the set of decision problems that can be solved by a deterministic Turing machine in exponential time, namely:

$$
\mathsf{EXPTIME}=\bigcup\limits_{k\in\mathbb{N}}\mathsf{DTIME}(2^{n^k})
$$

A weakened version of the halting problem—given the encoding of a Turing machine and a positive integer $k$, determining whether the Turing machine halts within $k$ steps—is a problem in $\mathsf{EXPTIME}$. This is because its solution requires $O(

### NSPACE

If there exists a nondeterministic Turing machine that can decide a language within $O(f(|x|))$ space given an input $x$, then this language belongs to the $\mathsf{NSPACE}(f(n))$ complexity class.

-   $\mathsf{REG}=\mathsf{DSPACE}(O(1))=\mathsf{NSPACE}(O(1))$

-   $\mathsf{NL}=\mathsf{NSPACE}(O(\log n))$

-   $\mathsf{CSL}=\mathsf{NSPACE}(O(n))$, i.e., context-sensitive languages.

-   $\mathsf{PSPACE}=\mathsf{NPSPACE}=\bigcup\limits_{k\in\mathbb N}\mathsf{NSPACE}(n^k)$

-   $\mathsf{EXPSPACE}=\mathsf{NEXPSPACE}=\bigcup\limits_{k\in\mathbb N}\mathsf{NSPACE}(2^{n^k})$

## Polynomial Time

Simply speaking, if there exists a positive number $k$ such that the time complexity of an algorithm is $O(n^k)$ (note that it is not $\Theta(n^k)$), where $n$ is the problem size (the length of the input), then this algorithm is said to run in **polynomial time**. If a problem can be solved by an algorithm running in polynomial time (on a deterministic Turing machine), then this problem belongs to the complexity class $\mathsf{P}$.

Polynomial time can be divided into strongly polynomial time and weakly polynomial time. In addition, there is pseudo-polynomial time.

### Strongly polynomial time

We first define a computational model called the arithmetic model. In the arithmetic model, arithmetic operations between numbers (addition, subtraction, multiplication, division, and comparisons) can be completed in unit time (i.e., in $O(1)$ time, independent of the sizes of the numbers).

If the number of operations performed by an algorithm in the arithmetic model is a polynomial in the number of items in the input, and its space complexity is a polynomial in the input size (rather than the number of items), then this algorithm runs in **strongly polynomial time**. Since arithmetic operations under the standard computational model can be completed in polynomial time with respect to the input size (i.e., the logarithm of the numbers' values), a strongly polynomial time algorithm is always a polynomial time algorithm.

Generally speaking, the time complexity of a strongly polynomial time algorithm is independent of the numerical values of the input.

### Weakly polynomial time

If an algorithm runs in polynomial time but is not strongly polynomial time, then it runs in **weakly polynomial time**.

For example, the Euclidean algorithm for computing the greatest common divisor has a time complexity of $O(\log a + \log b)$ (where $a$ and $b$ are the sizes of the input numbers), which is weakly polynomial time.

### Pseudo-polynomial time

If the execution time of an algorithm is a polynomial in the numerical values of the input, it is said to run in **pseudo-polynomial time**. A pseudo-polynomial time algorithm may or may not be a polynomial time algorithm. It might fail to be polynomial time because representing a positive integer of magnitude $n$ typically requires only $O(\log n)$ binary bits; hence, an algorithm that is polynomial with respect to the numerical values is often exponential with respect to the input length. Although pseudo-polynomial time could theoretically be polynomial time by definition, whenever we call an algorithm pseudo-polynomial time, we generally mean that it is not polynomial time.

For example, the Knapsack Problem is NP-hard, but it has a pseudo-polynomial time solution based on dynamic programming.

If an NPC/NP-hard problem has a pseudo-polynomial time solution, the problem is called a **weakly NPC** / **weakly NP-hard** problem. If an NPC/NP-hard problem has no pseudo-polynomial time solution assuming $\mathsf{P} \ne \mathsf{NP}$, it is called a **strongly NPC** / **strongly NP-hard** problem.

## Constructible Functions

### Time Constructible Functions

Sometimes, it is necessary for a Turing machine to know how much time it has used, for example, to force the Turing machine to halt after $T(n)$ steps. However, if the time taken to compute $T(n)$ itself exceeds $T(n)$, this becomes impossible. To this end, time constructible functions are introduced to avoid such issues.

If there exists a Turing machine $M$ such that given an input $1^n$ ($n$ ones), $M$ halts within $O(f(n))$ time and outputs the binary representation of $f(n)$ (note that the output of the Turing machine here is not accept/reject, but a string, and the output can be written on the tape), then $f(n)$ is a **time constructible function**.

Since reading the input takes $O(n)$ time, any non-constant function that is $o(n)$ cannot be a time constructible function.

### Space Constructible Functions

Space constructible functions can be defined similarly.

If there exists a Turing machine $M$ such that given an input $1^n$ ($n$ ones), $M$ halts within $O(f(n))$ space and outputs the binary representation of $f(n)$, then $f(n)$ is a **space constructible function**.

## Relationships Between Complexity Classes

### Time Hierarchy Theorems

#### Deterministic Time Hierarchy Theorem

If $f(n)$ is a time constructible function, then:

$$
\mathsf {DTIME}\left(o\left({\frac {f(n)}{\log f(n)}}\right)\right)\subsetneq \mathsf {DTIME}(f(n))
$$

From the Deterministic Time Hierarchy Theorem, we can derive $\mathsf{P}\subsetneq\mathsf{EXPTIME}$.

??? note "Proof of the Deterministic Time Hierarchy Theorem"
    Define the language $L=\{(x, y)\mid\mathcal{U}((x, y), x)\text{ halts within } f(|x|+|y|) \text{ steps and rejects}\}$. Since $f(n)$ is a time constructible function, $L$ can be decided by computing according to its definition, taking $O(f(|x|+|y|))$ time, so $L\in\mathsf{DTIME}(f(n))$.
    
    Now assume $L\in\mathsf{DTIME}\left(o\left({\dfrac {f(n)}{\log f(n)}}\right)\right)$, and let $M_z$ be the Turing machine that decides $L$ within $o\left({\dfrac {f(n)}{\log f(n)}}\right)$ time.
    
    Let the execution time of the universal Turing machine $\mathcal{U}(x, z)$ with respect to $x$ be $g(|x|)$. From the introduction to universal Turing machines above, we have $g(n)=o(f(n))$, and therefore, when $y$ is sufficiently large, $g(|z|+|y|)<f(|z|+|y|)$.
    
    Let $y'$ be a sufficiently large $y$; then $\mathcal{U}((z, y'), z)$ must halt within $f(|z|+|y'|)$ time, which leads to $M_z(z, y')\neq M_z(z, y')$, creating a contradiction. Thus the assumption does not hold, and the Deterministic Time Hierarchy Theorem is proved.

#### Nondeterministic Time Hierarchy Theorem

If $g(n)$ is a time constructible function and $f(n+1)=o(g(n))$, then $\mathsf{NTIME}(f(n))\subsetneq\mathsf{NTIME}(g(n))$.

From the Nondeterministic Time Hierarchy Theorem, we can derive $\mathsf{NP}\subsetneq\mathsf{NEXPTIME}$.

### Space Hierarchy Theorem

If $f(n)$ is a space-constructible function and $f(n)=\Omega(\log n)$, then $\mathsf{SPACE}(o(f(n)))\subsetneq\mathsf{SPACE}(f(n))$.

Here $\mathsf{SPACE}$ can refer to either $\mathsf{DSPACE}$ or $\mathsf{NSPACE}$.

From the Space Hierarchy Theorem, we can obtain $\mathsf{PSPACE}\subsetneq\mathsf{EXPSPACE}$.

### Savitch's Theorem

A deterministic Turing machine can simulate a non-deterministic Turing machine using space bounded by the square of the space consumed by the non-deterministic Turing machine (though the time consumed may be much greater), that is:

If $f(n)=\Omega(\log n)$, then:

$$
\mathsf{NSPACE}\left(f\left(n\right)\right)\subseteq \mathsf {DSPACE}\left(\left(f\left(n\right)\right)^2\right)
$$

Corollary: $\mathsf{PSPACE}=\mathsf{NPSPACE}$, $\mathsf{EXPSPACE}=\mathsf{NEXPSPACE}$.

### P vs NP ($\mathsf{P?=\mathsf{NP}}$)

Whether the complexity classes $\mathsf{P}$ and $\mathsf{NP}$ are equal is a famous unsolved problem in computational complexity theory.

If $\mathsf{P}=\mathsf{NP}$, it implies that $\mathsf{NP}=\mathsf{co-NP}$, but not vice versa (currently there is no method to prove $\mathsf{P}=\mathsf{NP}$ based on $\mathsf{NP}=\mathsf{co-NP}$).

???+ note "Why is NP?=co-NP not obvious?"
    Since an $\mathsf{NP}$ problem and its corresponding $\mathsf{co-NP}$ problem have opposite answers, one might easily think: for a $\mathsf{co-NP}$ problem, I can simply invert the output of the non-deterministic Turing machine that solves its complement, and thus solve the $\mathsf{co-NP}$ problem, so $\mathsf{NP}=\mathsf{co-NP}$.
    
    In reality, the method described above does solve the $\mathsf{co-NP}$ problem, but it does not find a non-deterministic Turing machine to solve it: if a machine simply inverts the output of a non-deterministic Turing machine, that machine is not a non-deterministic Turing machine. This is because a non-deterministic Turing machine accepts if *some* branch accepts, and rejects if *all* branches reject; whereas inverting its output would mean accepting if *all* branches accept, and rejecting if *any* branch rejects, which violates the definition of a non-deterministic Turing machine. Therefore, being able to solve this $\mathsf{co-NP}$ problem with such a machine does not make this $\mathsf{co-NP}$ problem an $\mathsf{NP}$ problem.

If $\mathsf{P}=\mathsf{NP}$, we can also obtain $\mathsf{EXPTIME}=\mathsf{NEXPTIME}$.

If $\mathsf{P}\ne\mathsf{NP}$, it implies that NP-intermediate is non-empty.

## References

1.  [Computational Complexity (1) Automata and Regular Languages](https://lingerois.com/p/%
