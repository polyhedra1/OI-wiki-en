## Introduction

Permutations and combinations are the foundations of combinatorics. A permutation refers to selecting a specified number of elements from a given set and arranging them in a specific order; a combination refers to selecting a specified number of elements without regard to order. The central problem of permutations and combinations is calculating the total number of arrangements and selections that satisfy given requirements. Permutations and combinations are closely related to classical probability theory.

In high school elementary mathematics, permutations and combinations are often solved using methods such as listing and enumeration.

## Addition & Multiplication Principles

### Addition Principle

If a task can be completed in $n$ categories of methods, where $a_i (1 \le i \le n)$ represents the number of ways in the $i$-th category, then there are $S = a_1 + a_2 + \cdots + a_n$ different ways to complete the task.

### Multiplication Principle

If a task requires $n$ steps to complete, where $a_i (1 \le i \le n)$ represents the number of different ways to perform the $i$-th step, then there are $S = a_1 \times a_2 \times \cdots \times a_n$ different ways to complete the task.

## Basics of Permutations and Combinations

### Permutation Count

Selecting $m$ elements ($m \le n$, where $m$ and $n$ are natural numbers, same below) from $n$ distinct elements and arranging them in a specific order is called a permutation of $m$ elements taken from $n$ distinct elements. The number of all such permutations is called the permutation count, denoted by the symbol $\mathrm A_n^m$ (or $\mathrm P_n^m$).

The formula for calculating permutations is as follows:

$$
\mathrm A_n^m = n(n-1)(n-2) \cdots (n-m+1) = \frac{n!}{(n - m)!}
$$

$n!$ represents the factorial of $n$, i.e., $6! = 1 \times 2 \times 3 \times 4 \times 5 \times 6$.

The formula can be understood as follows: choose $m$ people out of $n$ to line up ($m \le n$). There are $n$ choices for the first position, $n-1$ for the second, and so on, until the $m$-th (last) position, which has $n-m+1$ choices. Thus:

$$
\mathrm A_n^m = n(n-1)(n-2) \cdots (n-m+1) = \frac{n!}{(n - m)!}
$$

Full permutation: All $n$ people line up, so the length is $n$. There are $n$ choices for the first position, $n-1$ for the second, and so on:

$$
\mathrm A_n^n = n(n-1)(n-2) \cdots 3 \times 2 \times 1 = n!
$$

A full permutation is a special case of a permutation.

### Combination Count

Selecting $m \le n$ elements from $n$ distinct elements to form a set is called a combination of $m$ elements taken from $n$ distinct elements. The number of all such combinations is called the combination count, denoted by the symbol $\dbinom{n}{m}$, read as "$n$ choose $m$".

The formula for calculating combinations is:

$$
\dbinom{n}{m} = \frac{\mathrm A_n^m}{m!} = \frac{n!}{m!(n - m)!}
$$

How to understand this formula? Consider choosing $m$ people out of $n$ ($m \le n$) without lining them up or caring about order. If order mattered, it would be $\mathrm A_n^m$; if it does not, we must divide by the number of duplicates. How many duplicates are there? The $m$ chosen people can be arranged in $m!$ ways, so:

$$
\begin{aligned}
\dbinom{n}{m} \times m! &= \mathrm A_n^m\\
\dbinom{n}{m} &= \frac{\mathrm A_n^m}{m!} = \frac{n!}{m!(n-m)!}
\end{aligned}
$$

The combination count is also commonly denoted as $\mathrm C_n^m$, i.e., $\displaystyle \mathrm C_n^m=\binom{n}{m}$. Currently, the mathematical community generally uses the notation $\dbinom{n}{m}$ rather than $\mathrm C_n^m$.

The combination count is also called the "binomial coefficient," and the binomial theorem will explain the connection below.

In particular, it is defined that when $m > n$, $\mathrm A_n^m = \dbinom{n}{m} = 0$.

## Stars and Bars

Stars and bars is a technique used to find the number of ways to group identical elements, which can also be used to find the number of solutions to certain linear indeterminate equations.

### Number of Sums of Positive Integers

Problem 1: Given $n$ **completely identical** elements, how many ways are there to divide them into $k$ groups such that each group has at least one element?

Consider inserting $k-1$ dividers into the $n-1$ gaps formed between the $n$ elements.

Since the elements are identical, the answer is $\dbinom{n-1}{k-1}$.

This is essentially finding the number of positive integer solutions to $x_1 + x_2 + \cdots + x_k = n$.

### Number of Sums of Non-negative Integers

Problem 2: If the problem changes such that each group is allowed to be empty?

In this case, we cannot use stars and bars directly because multiple dividers might be placed in the same gap, making counting difficult.

We consider creating conditions to transform this into the restricted Problem 1. Borrow $k$ elements first, and insert dividers into the $n+k-1$ gaps formed by these $n+k$ elements. The answer is:

$$
\binom{n + k - 1}{k - 1} = \binom{n + k - 1}{n}
$$

Although this is not the original problem directly, this expression is the answer to the original problem. It can be understood as follows:

At the beginning, we borrowed $k$ elements to ensure each group has at least one element. After placing the dividers, we remove the $k$ borrowed elements from the $k$ groups. Since the elements are identical, the schemes before and after the transformation correspond one-to-one, and the answers are equal.

From this, we can derive the stars and bars formula: $\dbinom{n+k-1}{n}$.

This is essentially finding the number of non-negative integer solutions to $x_1 + x_2 + \cdots + x_k = n$ (i.e., requiring $x_i \ge 0$).

### Number of Sums with Different Lower Bounds

Problem 3: If we extend this further, requiring that for the $i$-th group, at least $a_i$ elements must be allocated, with $\sum a_i \le n$?

This is essentially finding the number of solutions to $x_1 + x_2 + \cdots + x_k = n$, where $x_i \ge a_i$.

Analogous to the unrestricted case, we borrow $\sum a_i$ elements to ensure the $i$-th group receives at least $a_i$. That is, let:

$$
x_i^{\prime}=x_i-a_i
$$

We obtain a new equation:

$$
\begin{aligned}
(x_1^{\prime}+a_1)+(x_2^{\prime}+a_2)+\cdots+(x_k^{\prime}+a_k)&=n\\
x_1^{\prime}+x_2^{\prime}+\cdots+x_k^{\prime}&=n-a_1-a_2-\cdots-a_k\\
x_1^{\prime}+x_2^{\prime}+\cdots+x_k^{\prime}&=n-\sum a_i
\end{aligned}
$$

where:

$$
x_i^{\prime}\ge 0
$$

Then Problem 3 is transformed into Problem 2. Using the stars and bars formula directly, the answer is:

$$
\binom{n - \sum a_i + k - 1}{n - \sum a_i}
$$

### Non-adjacent Permutations

Selecting $k$ numbers from the natural numbers $1 \sim n$ such that no two numbers are adjacent has $\dbinom{n-k+1}{k}$ combinations.

## Binomial Theorem

Before entering the advanced section of permutations and combinations, we first introduce a theorem closely related to combination counts—the binomial theorem.

The binomial theorem clarifies the coefficients of an expansion:

$$
(a+b)^n=\sum_{i=0}^n\binom{n}{i}a^{n-i}b^i
$$

The proof can be done using mathematical induction, utilizing $\dbinom{n}{k} + \dbinom{n}{k-1} = \dbinom{n+1}{k}$ for the inductive step.

The binomial theorem can also be easily extended to polynomial form:

Let $n$ be a positive integer and $x_i$ be real numbers:

$$
(x_1 + x_2 + \cdots + x_t)^n = \sum_{\substack{n_1 + \cdots + n_t = n \\ n_i \ge 0}} \binom{n}{n_1,n_2,\cdots,n_t} x_1^{n_1}x_2^{n_2}\cdots x_t^{n_t}
$$

Where $\dbinom{n}{n_1, n_2, \cdots, n_t}$ are the multinomial coefficients, which have similar properties:

$$
\sum{\binom{n}{n_1,n_2,\cdots,n_t}} = t^n
$$

## Advanced Permutations and Combinations

Next, we introduce some variations of permutations and combinations.

### Permutations of Multisets | Multinomial Coefficients

Please be sure to distinguish between **multinomial coefficients** and **combinations of multisets**! They are completely different concepts!

A multiset is a generalized set containing repeated elements. Let $S = \{n_1 \cdot a_1, n_2 \cdot a_2, \cdots, n_k \cdot a_k\}$ represent a multiset consisting of $n_1$ of $a_1$, $n_2$ of $a_2$, ..., $n_k$ of $a_k$. The number of full permutations of $S$ is:

$$
\frac{n!}{\prod_{i=1}^kn_i!}=\frac{n!}{n_1!n_2!\cdots n_k!}
$$

This is equivalent to dividing by the number of permutations of identical elements. Specifically, suppose there are $k$ types of distinct balls, with $n_1, n_2, \cdots, n_k$ balls of each type, and $n = n_1 + n_2 + \cdots + n_k$. The number of full permutations of these $n$ balls is the **permutation count of a multiset**. The permutation count of a multiset is often called a **multinomial coefficient**. We can use the multinomial coefficient symbol to represent the above expression:

$$
\binom{n}{n_1,n_2,\cdots,n_k}=\frac{n!}{\prod_{i=1}^kn_i!}
$$

It can be seen that $\dbinom{n}{m}$ is equivalent to $\dbinom{n}{m, n-m}$, but the latter is more cumbersome and thus not used.

### Combinations of Multisets 1

Let $S = \{n_1 \cdot a_1, n_2 \cdot a_2, \cdots, n_k \cdot a_k\}$ represent a multiset consisting of $n_1$ of $a_1$, $n_2$ of $a_2$, ..., $n_k$ of $a_k$. Then for an integer $r (r < n_i, \forall i \in [1, k])$, the number of ways to choose $r$ elements from $S$ to form a multiset is the **combination count of a multiset**. This problem is equivalent to the number of non-negative integer solutions to $x_1 + x_2 + \cdots + x_k = r$, which can be solved using stars and bars, with the answer:

$$
\binom{r+k-1}{k-1}
$$

### Combinations of Multisets 2

Consider this problem: Let $S = \{n_1 \cdot a_1, n_2 \cdot a_2, \cdots, n_k \cdot a_k\}$ represent a multiset consisting of $n_1$ of $a_1$, $n_2$ of $a_2$, ..., $n_k$ of $a_k$. Then for a positive integer $r$, find the number of ways to choose $r$ elements from $S$ to form a multiset.

This limits the number of elements of each type that can be taken. Similarly, we can transform this into solving a linear equation with constraints:

$$
\forall i\in [1,k],\ x_i\le n_i,\ \sum_{i=1}^kx_i=r
$$

Thus, the Principle of Inclusion-Exclusion naturally comes to mind. The inclusion-exclusion model is as follows:

1.  Universal set: Non-negative integer solutions to $\displaystyle \sum_{i=1}^k x_i = r$.
2.  Attribute: $x_i \le n_i$.

Let $S_i$ be the set satisfying attribute $i$, and $\overline{S_i}$ be the set not satisfying attribute $i$, i.e., the set satisfying $x_i \ge n_i + 1$ (transformed into Problem 3 of the stars and bars method). The answer is:

$$
\left|\bigcap_{i=1}^kS_i\right|=|U|-\left|\bigcup_{i=1}^k\overline{S_i}\right|
$$

According to the Principle of Inclusion-Exclusion:

$$
\begin{aligned}
\left|\bigcup_{i=1}^k\overline{S_i}\right|
=&\sum_i\left|\overline{S_i}\right|
-\sum_{i,j}\left|\overline{S_i}\cap\overline{S_j}\right|
+\sum_{i,j,k}\left|\overline{S_i}\cap\overline{S_j}\cap\overline{S_k}\right|
-\cdots\\
&+(-1)^{k-1}\left|\bigcap_{i=1}^k\overline{S_i}\right|\\
=&\sum_i\binom{k+r-n_i-2}{k-1}
-\sum_{i,j}\binom{k+r-n_i-n_j-3}{k-1}+\sum_{i,j,k}\binom{k+r-n_i-n_j-n_k-4}{k-1}
-\cdots\\
&+(-1)^{k-1}\binom{k+r-\sum_{i=1}^kn_i-k-1}{k-1}
\end{aligned}
$$

Subtracting the above from the universal set $\displaystyle |U| = \binom{k+r-1}{k-1}$ gives the combination count of the multiset:

$$
Ans=\sum_{p=0}^k(-1)^p\sum_{A}\binom{k+r-1-\sum_{A} n_{A_i}-p}{k-1}
$$

Where $A$ acts as an enumerated subset, satisfying $|A| = p, A_i < A_{i+1}$.

### Circular Permutations

If $n$ people are arranged in a circle, the total number of permutations is denoted as $\mathrm Q_n^n$. Consider a circle that is already arranged; breaking it at different positions results in different linear sequences.
Therefore:

$$
\mathrm Q_n^n \times n = \mathrm A_n^n \Longrightarrow \mathrm Q_n = \frac{\mathrm A_n^n}{n} = (n-1)!
$$

From this, we know the formula for partial circular permutations:

$$
\mathrm Q_n^r = \frac{\mathrm A_n^r}{r} = \frac{n!}{r \times (n-r)!}
$$

## Properties of Combination Counts | Binomial Corollaries

Since combination counts are very important in OI, we introduce some of their properties here.

$$
\binom{n}{m}=\binom{n}{n-m}\tag{1}
$$

Equivalent to taking the complement of the selected set relative to the universal set, so the value remains unchanged. (Symmetry)

$$
\binom{n}{k} = \frac{n}{k} \binom{n-1}{k-1}\tag{2}
$$

A recurrence relation derived from the definition.

$$
\binom{n}{m}=\binom{n-1}{m}+\binom{n-1}{m-1}\tag{3}
$$

Recurrence relation for combination counts (the formulaic expression of Pascal's Triangle). We can use this formula to derive combination counts with $O(n^2)$ complexity.

$$
\binom{n}{0}+\binom{n}{1}+\cdots+\binom{n}{n}=\sum_{i=0}^n\binom{n}{i}=2^n\tag{4}
$$

This is a special case of the binomial theorem. Taking $a=b=1$ yields the above.

$$
\sum_{i=0}^n(-1)^i\binom{n}{i}=[n=0]\tag{5}
$$

Another special case of the binomial theorem, taking $a=1, b=-1$. A special case of the formula is when $n=0$, the answer is $1$.

$$
\sum_{i=0}^k \binom{n}{i}\binom{m}{k-i} = \binom{m+n}{k}\tag{6}
$$

A formula for splitting combination counts, used in some data structure problems. This formula is called [Vandermonde's Identity](https://en.wikipedia.org/wiki/Vandermonde%27s_identity).

$$
\sum_{i=0}^n\binom{n}{i}^2=\binom{2n}{n}\tag{7}
$$

This is a special case of (6), taking $n=k=m$.

$$
\sum_{i=0}^ni\binom{n}{i}=n2^{n-1}\tag{8}
$$

A formula for weighted sums, which can be proven by differentiating the polynomial function corresponding to (4).

$$
\sum_{i=0}^ni^2\binom{n}{i}=n(n+1)2^{n-2}\tag{9}
$$

Similar to the above, it can be proven by differentiating the polynomial function.

$$
\sum_{l=0}^n\binom{l}{k} = \binom{n+1}{k+1}\tag{10}
$$

Can be proven by combinatorial analysis by considering the number of $(k+1)$-subsets of $S = \{a_1, a_2, \cdots, a_{n+1}\}$, commonly used in identity proofs. This formula is called [Hockey-stick Identity](https://en.wikipedia.org/wiki/Hockey-stick_identity).

$$
\binom{n}{r}\binom{r}{k} = \binom{n}{k}\binom{n-k}{r-k}\tag{11}
$$

Can be proven by definition.

$$
\sum_{i=0}^n\binom{n-i}{i}=F_{n+1}\tag{12}
$$

Where $F$ is the Fibonacci sequence.

$$
\binom{n+k}{k}^2=\sum_{j=0}^k\binom{k}{j}^2\binom{n+2k-j}{2k}\tag{13}
$$

Can be proven using (6). This formula is called [Li Shanlan's Identity](https://en.wikipedia.org/wiki/Li_Shanlan_identity).

## Binomial Inversion

Let $f_n$ denote the number of ways to form a specific structure using exactly $n$ distinct elements, and $g_n$ denote the total number of ways to form a specific structure by selecting $i \ge 0$ elements from $n$ distinct elements.

If $f_n$ is known and we want to find $g_n$, then clearly:

$$
g_n = \sum_{i = 0}^{n} \binom{n}{i} f_i
$$

If $g_n$ is known and we want to find $f_n$, then:

$$
f_n = \sum_{i = 0}^{n} \binom{n}{i} (-1)^{n-i} g_i
$$

The process of finding $f_n$ from $g_n$ is called **Binomial Inversion**.

### Proof

Expanding $g_i$ in the inversion formula:

$$
\begin{aligned}
f_n &= \sum_{i = 0}^{n} \binom{n}{i} (-1)^{n-i} \left[\sum_{j = 0}^{i} \binom{i}{j} f_j\right] \\
&= \sum_{i = 0}^{n}\sum_{j = 0}^{i}\binom{n}{i}\binom{i}{j} (-1)^{n-i}f_j
\end{aligned}
$$

First enumerate $j$, then enumerate $i$:

$$
\begin{aligned}
f_n &= \sum_{j = 0}^{n}\sum_{i = j}^{n}\binom{n}{i}\binom{i}{j} (-1)^{n-i}f_j \\
&= \sum_{j = 0}^{n}f_j\sum_{i = j}^{n}\binom{n}{i}\binom{i}{j} (-1)^{n-i}
\end{aligned}
$$

Using formula (11) from ["Properties of Combination Counts | Binomial Corollaries"](#properties-of-combination-counts-binomial-corollaries):

$$
\begin{aligned}
f_n &= \sum_{j = 0}^{n}f_j\sum_{i = j}^{n}\binom{n}{j}\binom{n - j}{i - j} (-1)^{n-i} \\
&= \sum_{j = 0}^{n}\binom{n}{j}f_j\sum_{i = j}^{n}\binom{n - j}{i - j} (-1)^{n-i}
\end{aligned}
$$

Let $k = i - j$. Then $i = k + j$, and the expression becomes:

$$
f_n = \sum_{j = 0}^{n}\binom{n}{j}f_j\sum_{k = 0}^{n - j}\binom{n - j}{k} (-1)^{n-j-k}1^{k}
$$

Using formula (5) from ["Properties of Combination Counts | Binomial Corollaries"](#properties-of-combination-counts-binomial-corollaries):

$$
f_n = \sum_{j = 0}^{n}\binom{n}{j}f_j[n = j] = f_n
$$

Q.E.D.
