## Definition

Interval Dynamic Programming is an extension of linear dynamic programming. When dividing the problem into stages, it is heavily related to the order of elements appearing within a stage and which elements from the previous stage are merged to form it.

Let the state $f(i,j)$ denote the maximum value obtainable by merging all elements from index position $i$ to $j$. Then $f(i,j)=\max\{f(i,k)+f(k+1,j)+cost\}$, where $cost$ is the value obtained by merging these two groups of elements.

## Properties

Interval DP has the following characteristics:

**Merge**: That is, integrating two or more parts, though the reverse operation is also possible;

**Characteristics**: The problem can be decomposed into a form where parts can be merged pairwise;

**Computation**: Set the optimal value for the entire problem, iterate over the merge point to decompose the problem into left and right parts, and finally combine the optimal values of the two parts to obtain the optimal value of the original problem.

## Explanation

### Example Problem

???+ note "[NOI 1995] Stone Merging](https://loj.ac/problem/10147)"
    Problem description: There are $n$ numbers $a_1, a_2, \dots, a_n$ on a ring. Perform $n-1$ merge operations, where each operation merges two adjacent piles into one, yielding a score equal to the number of stones in the new pile. You need to maximize your score.

First, consider the case where the stones are on a straight line rather than a ring.

Let $f(i,j)$ be the maximum score of merging all stones within the interval $[i,j]$ together.

Write down the **State Transition Equation**: $f(i,j)=\max\{f(i,k)+f(k+1,j)+\sum_{t=i}^{j} a_t \}~(i\le k<j)$

Let $sum_i$ be the prefix sum of array $a$. The state transition equation can be rewritten as $f(i,j)=\max\{f(i,k)+f(k+1,j)+sum_j-sum_{i-1} \}$.

### How to Perform State Transition

Since calculating the value of $f(i,j)$ requires knowing the values of all $f(i,k)$ and $f(k+1,j)$, both of which contain fewer elements than $f(i,j)$, we use $len = j - i + 1$ as the stage of the DP. First, iterate over $len$ from small to large, then iterate over the value of $i$, calculate $j$ using the formula based on $len$ and $i$, and finally iterate over $k$. The time complexity is $O(n^3)$.

### How to Handle Rings

The problem states that the stones form a ring instead of a line. What should we do?

**Method 1**: Since the stones form a ring, we can iterate over the split position and transform the ring into a line. Since we need to iterate $n$ times, the final time complexity is $O(n^4)$.

**Method 2**: We can duplicate the line to twice its length, resulting in $2\times n$ piles, where the $i$-th pile is identical to the $(n+i)$-th pile. After solving it with dynamic programming, we take the optimal value among $f(1,n), f(2,n+1), \dots, f(n,2n-1)$ as the final answer. The time complexity is $O(n^3)$.

## Implementation

=== "C++"
    ```cpp
    for (len = 2; len <= n; len++)
      for (i = 1; i <= 2 * n - len; i++) {
        int j = len + i - 1;
        for (k = i; k < j; k++)
          f[i][j] = max(f[i][j], f[i][k] + f[k + 1][j] + sum[j] - sum[i - 1]);
      }
    ```

=== "Python"
    ```python
    for len in range(2, n + 1):
        for i in range(1, 2 * n - len + 1):
            j = len + i - 1
            for k in range(i, j):
                f[i][j] = max(f[i][j], f[i][k] + f[k + 1][j] + sum[j] - sum[i - 1])
    ```

## Practice Problems

[NOIP 2006 Energy Necklace](https://www.luogu.com.cn/problem/P1063)

[NOIP 2007 Matrix Game](https://www.luogu.com.cn/problem/P1005)

[IOI 2000 Post Office](https://www.luogu.com.cn/problem/P4767)
