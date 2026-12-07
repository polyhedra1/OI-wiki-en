???+ warning "Note"
    The Eulerian numbers discussed below refer specifically to Eulerian numbers. Note that these should be distinguished from Euler numbers and Euler's number (which refers to mathematical constants such as $\gamma$ or $\mathrm{e}$).

In combinatorics, an **Eulerian number** is the number of permutations of $1$ to $n$ that have exactly $m$ ascents (where an ascent is a position where the element is greater than the previous one). It is defined as:

$$
A(n, m) = 
\left\langle 
\begin{matrix}
  n\\
  m
\end{matrix}
\right\rangle
$$

For example, there are $4$ permutations of the numbers $1$ to $3$ that have exactly one ascent:

| Permutation | Adjacent elements satisfying the condition | Count |
| ----------- | ------------------------------------------ | ----- |
| 1 2 3       | 1, 2 & 2, 3                                | 2     |
| 1 3 2       | 1, 3                                       | 1     |
| 2 1 3       | 1, 3                                       | 1     |
| 2 3 1       | 2, 3                                       | 1     |
| 3 1 2       | 1, 2                                       | 1     |
| 3 2 1       |                                            | 0     |

Thus, according to the definition of $A(n, m)$: if $n$ is $3$ and $m$ is $1$, the Eulerian number is $4$, representing the $4$ permutations that have exactly $1$ ascent.

For small values of $n$ and $m$, the Eulerian numbers can be obtained directly:

| $A(n, m)$ | Permutations satisfying the requirement | Count |
| --------- | ---------------------------------------- | ----- |
| $A(1, 0)$ | $(1)$                                    | 1     |
| $A(2, 0)$ | $(2, 1)$                                 | 1     |
| $A(2, 1)$ | $(1, 2)$                                 | 1     |
| $A(3, 0)$ | $(3, 2, 1)$                              | 1     |
| $A(3, 1)$ | $(1, 3, 2), (2, 1, 3), (2, 3, 1), (3, 1, 2)$ | 4     |
| $A(3, 2)$ | $(1, 2, 3)$                              | 1     |

## Formula

Eulerian numbers can be calculated using recurrence or recursion.

First, when $m = 0$, only the descending permutation satisfies the condition, so the Eulerian number is $1$. This also holds for $n = 0$: the unique empty permutation has no "ascents," so $A(0, 0) = 1$.

Second, when $m \ge 1$ and $m \ge n$, since a permutation of $n$ elements has at most $n - 1$ "ascents," there are no permutations satisfying the condition, so the Eulerian number is $0$.

Finally, consider inserting $n$ into a permutation of $n-1$ elements to obtain a permutation of $n$. Since inserting $n$ increases the number of ascents by at most $1$, $A(n, m)$ can be derived from $A(n-1, m-1)$ and $A(n-1, m)$.

Consider the position where $n$ is inserted: when $p_{i-1} < p_{i}$, if $n$ is inserted before $p_{i}$ (i.e., inserting $n$ into an "ascent"), the number of ascents in the permutation remains unchanged; additionally, inserting $n$ at the very beginning also leaves the count unchanged. Otherwise, if $n$ is inserted into any other position, the number of ascents increases by $1$.

Considering the transition from $A(n-1, m-1)$ to $A(n, m)$, we need the number of ascents to increase by $1$. We must not insert $n$ into an "ascent" or at the beginning, which leaves $n - (m-1) - 1 = n-m$ possible positions.

Considering the transition from $A(n-1, m)$ to $A(n, m)$, we need the number of ascents to remain unchanged. We must insert $n$ into an "ascent" or at the beginning, which gives $m+1$ possible positions.

In summary, we have:

$$
A(n, m) = \begin{cases}
    1, & m = 0, \\
    0, & m \ge n \text{ and } m \ge 1, \\
    (n-m) \cdot A(n-1, m-1) + (m+1) \cdot A(n-1, m), & \text{otherwise}.
\end{cases}
$$

## Implementation

=== "C++"
    ```cpp
    int eulerianNumber(int n, int m) {
      if (m == 0) return 1;
      if (m >= n || n == 0) return 0;
      return (((n - m) * eulerianNumber(n - 1, m - 1)) +
              ((m + 1) * eulerianNumber(n - 1, m)));
    }
    ```

=== "Python"
    ```python
    def eulerianNumber(n, m):
        if m == 0:
            return 1
        if m >= n or n == 0:
            return 0
        return ((n - m) * eulerianNumber(n - 1, m - 1)) + (
            (m + 1) * eulerianNumber(n - 1, m)
        )
    ```

## Practice Problems

-   [CF1349F1 Slime and Sequences (Easy Version)](https://codeforces.com/problemset/problem/1349/F1)
-   [CF1349F2 Slime and Sequences (Hard Version)](https://codeforces.com/problemset/problem/1349/F2)
-   [UOJ 593. New Year's Army](https://uoj.ac/problem/593)
-   [P7511 Three to Six](https://www.luogu.com.cn/problem/P7511)
