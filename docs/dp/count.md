**Counting DP** is a method that utilizes memoized search similar to DP (which differs somewhat from DP in the narrow sense, i.e., optimization problems) to solve counting (and summation) problems.

## Basics

### Basic Idea

Counting problems generally refer to finding the size of a set $S$. In OI, the size of $S$ can sometimes reach $\Theta(n^n)$ or even $\Theta(2^{n!})$ (though it is usually taken modulo a fixed number), where $n$ is the problem scale. Therefore, we cannot determine the elements of $S$ one by one.

If we can partition $S$ into several disjoint subsets, then the number of elements in $S$ is equal to the sum of the number of elements in these parts. If the counting of these subsets happens to be similar to the original problem, we can solve it using a method akin to dynamic programming.

### Example Problem

???+ note "Example Problem"
    Given a positive integer $n$, find the number of ways to partition $n$ into the sum of $k$ positive integers, where different orders of the terms are considered distinct partition schemes.

Let the set $S_{n,k}$ be the set of positive integer tuples of the form $(a_1, \dots, a_k)$ such that $a_1 + \dots + a_k = n$. If $a_k$ is fixed, we can derive the following: since $a_1 + a_2 + \dots + a_{k-1} + a_k = n$, we have $a_1 + a_2 + \dots + a_{k-1} = n - a_k$. According to the definition of $S_{n,k}$, $(a_1, a_2, \dots, a_{k-1}) \in S_{n - a_k, k - 1}$.

Since $a_1, a_2, \dots, a_k$ are positive integers, the range of $a_k$ is $[1, n - k + 1] \cap \mathbb Z$. Therefore, we can partition $S_{n,k}$ into $n - k + 1$ subsets based on $a_k$. When $a_k = i$, the subset is:

$$
\{(L, i) \mid L \in S_{n-i,k-1}\}.
$$

The number of elements in this subset is obviously equal to $|S_{n-i,k-1}|$. Because of the different values of $i$, these subsets are mutually disjoint. Thus:

$$
|S_{n,k}| = \sum_{i=1}^{n-k+1} |S_{n-i,k-1}|.
$$

In this way, we can process it using a DP-like approach: let $f_{n,k}$ be $|S_{n,k}|$, and we get the state transition equation:

$$
f_{n,k} = \sum_{i=1}^{n-k+1} f_{n-i,k-1}.
$$

Thus, we can solve it using DP methods.

### Similarities and Differences with Optimization DP

We can find that both counting DP and optimization DP seek a value (size value, optimal value) within a range $\Omega$. This value is obtained by processing all elements in $\Omega$ and then consolidating the processed values.

For example, in the 0-1 Knapsack problem, each scheme $S$ in $\Omega$ is a feasible set of items. Processing $S$ gives $w(S)$, which is the total value of the items in $S$. Taking the maximum of all processed values yields the answer.

For counting problems, the elements in $\Omega$ are the sets $S$ whose element count needs to be calculated. The processing changes all elements in $S$ into $1$, and then sums these $1$s. Since each element in $S$ corresponds to a $1$, the value obtained this way is the number of elements in $S$.

When the aggregation operation is maximum/minimum, we can partition $\Omega$ into any number of parts as long as their union is $\Omega$, without requiring the disjoint condition. However, because counting problems do not satisfy this condition, we need to partition $\Omega$ into several parts such that they are pairwise disjoint. This is the key difference from optimization DP.

## Example Problems

???+ note "Example Problem"
    Given a positive integer $n$, find the number of ways to partition $n$ into the sum of any number of positive integers, where different orders of the terms are considered **identical** partition schemes.

### Solution 1

The elements of the set to be counted are positive integer multisets whose sum is $n$. However, this is clearly difficult to deduce directly.

If a multiset $T$ contains only positive integers $\le M$, and the sum of all elements in $T$ is $n$, we say $T \in S_{n, M}$. Consider the occurrence count of $M$, which could be $k \in \left[0, \left\lfloor \dfrac nM \right\rfloor\right] \cap \mathbb Z$. Thus it can transition to $S_{n - kM, M - 1}$. Summing over these gives the result. The time complexity is $\Theta(n^2 \log n)$ (the $\log$ comes from the harmonic series caused by the range of $k$).

However, this is not efficient enough. Consider the following example:

$$
\begin{aligned}
f_{8, 3} &= {\color{red}f_{8, 2} + f_{5, 2} + f_{2, 2}} \\
f_{9, 3} &= {\color{blue}f_{9, 2} + f_{6, 2} + f_{3, 2} + f_{0, 2}} \\
f_{10, 3} &= {\color{green}f_{10, 2} + f_{7, 2} + f_{4, 2} + f_{1, 2}}\\
f_{11, 3} &= f_{11, 2} + {\color{red}f_{8, 2} + f_{5, 2} + f_{2, 2}}\\
f_{12, 3} &= f_{12, 2} + {\color{blue}f_{9, 2} + f_{6, 2} + f_{3, 2} + f_{0, 2}}\\
f_{13, 3} &= f_{13, 2} + {\color{green}f_{10, 2} + f_{7, 2} + f_{4, 2} + f_{1, 2}}\\
\end{aligned}
$$

By substitution, we get $f_{11, 3} = f_{11, 2} + f_{8, 3}$, $f_{12, 3} = f_{12, 2} + f_{9, 3}$, $f_{13, 3} = f_{13, 2} + f_{10, 3}$. Similarly, we can obtain a general state transition equation:

$$
f_{n, M} = f_{n, M - 1} + \begin{cases} f_{n - M, M} & n \ge M, \\ 0 & \text{otherwise}. \end{cases}
$$

At this point, the time complexity is $\Theta(n^2)$.

### Solution 2

Considering that any positive integer multiset $T$ can necessarily be obtained through two operations: "increment every element in $T$" and "add an element with a value of $1$ to $T$", and different operation sequences yield different results.

Thus, the transition on $T$ can be converted to a transition on operation sequences. Consider the last operation in the operation sequence that partitions $n$ into $m$ numbers (let all such operation sequences be denoted as $B_{n,m}$). If the operation is $1$, it does not increase the count of numbers, but $\sum T$ increases by $m$. To make the final $\sum T = n$, the sum of the original $T$ (denoted as $T'$) needs to be $n-m$. So $B_{n,m} \to B_{n-m,m}$; if the operation is $2$, it adds a number, and $\sum T$ increases by $1$. So $B_{n,m} \to B_{n-1,m-1}$.

The time complexity of this approach remains $\Theta(n^2)$.

### Solution 3

Consider splitting $T$ into two parts: $T_1$, which consists of elements greater than $\sqrt n$, and $T_2$, which consists of elements less than or equal to $\sqrt n$. $T_2$ can be solved using Solution 1, while the number of $T_1$ can be found by slightly modifying Solution 2: consider changing the two operations to "increment every element in $T_1$" and "add an element with a value of $\lfloor \sqrt n \rfloor + 1$ to $T_1$". The state transition equation can be easily set up.

Split $n$ into two parts $A$ and $B$. Enumerating one of them gives the other. Calculate the number of $T_1$ such that $\sum T_1 = A$ and the number of $T_2$ such that $\sum T_2 = B$, multiply them together, and sum over all $A$ to get the final result.

Since $M \le \sqrt n$, the time complexity to compute $T_2$ using Solution 1 is $\Theta(n^{3/2})$. Similarly, during the computation of the number of $T_1$, $|T_1| \le \dfrac{\sum T_1}{\sqrt n} \le \dfrac{n}{\sqrt n} = \sqrt n$, so the time complexity to compute $T_1$ using Solution 2 is also $\Theta(n^{3/2})$. Therefore, the total time complexity is $\Theta(n^{3/2})$.
