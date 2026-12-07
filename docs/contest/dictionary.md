Prerequisite Knowledge: [Square Root Decomposition](../ds/decompose.md).

Naïve precomputation (often referred to in Chinese competitive programming as "Da Biao", literally table generation) refers to calculating and saving the answers for all possible inputs during the contest, storing them in an array within the code, and directly outputting them when queried.

Note that this technique is only suitable for problems where the input value range is small (e.g., there is only a single input and its range is very small). Otherwise, it may lead to excessively long code, Memory Limit Exceeded (MLE), or taking too much time to generate the table.

???+ note "Example Problem"
    Let $f(x)$ be the number of $1$s in the binary representation of an integer $x$. Given a positive integer $n$ ($n \leq 10^9$), output $\sum_{i=1}^n f^2(i)$.

If we were to store $f(n)$ for every single $n$, besides potentially causing an MLE, the code might also exceed the maximum code length limit, leading to a compilation error.

We can consider optimizing this answer table. Using the idea of [Square Root Decomposition](../ds/decompose.md), we set a reasonable block size $m$ (this block size generally depends on the code length limit). For the $i$-th block, we compute:

$$
\sum_{k=\frac{n}{m}(i-1)+1}^{\frac{ni}{m}} f^2(k)
$$

Then, when outputting the answer, we handle it using the block decomposition approach. That is, the answers for complete blocks are calculated using precomputed values, and the answers for incomplete blocks are computed naively.

Generally speaking, such problems are very fast at processing a single function value $f(x)$, but when a large number of function values need to be summed (multiplied, or subjected to some rapidly mergeable operations), enumeration would exceed the time limit. When standard approaches cannot be found, segmented precomputation is a great choice.

???+ note "Precautions"
    When the exponent in the problem above is not a constant, but its range is small, precomputation can still be considered.

### Example Problems

[BZOJ 3798: Special Primes](https://hydro.ac/p/bzoj-P3798): Find the number of primes in the interval $[l, r]$ that can be decomposed into the sum of squares of two positive integers.

[Luogu P1822: Magic Fingerprint](https://www.luogu.com.cn/problem/P1822)
