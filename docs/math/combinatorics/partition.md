Partition: Representing a natural number $n$ as a sum of positive integers in non-increasing order.

$$
n=r_1+r_2+\ldots+r_k \quad r_1 \ge r_2 \ge \ldots \ge r_k \ge 1
$$

Each positive integer in the sum is called a part.

Partition Number: $p_n$. The number of ways to partition a natural number $n$.

Partition numbers starting from $0$:

| n     | 0 | 1 | 2 | 3 | 4 | 5 | 6  | 7  | 8  |
| ----- | - | - | - | - | - | - | -- | -- | -- |
| $p_n$ | 1 | 1 | 2 | 3 | 5 | 7 | 11 | 15 | 22 |

## k-Part Partition Number

The number of ways to partition $n$ into exactly $k$ parts is called the $k$-part partition number, denoted as $p(n,k)$.

Clearly, the $k$-part partition number $p(n,k)$ is also the number of solutions to the following equation:

$$
n-k=y_1+y_2+\ldots+y_k\quad y_1\ge y_2\ge\ldots\ge y_k\ge 0
$$

If there are exactly $j$ non-zero parts in this equation, there are exactly $p(n-k,j)$ solutions. Therefore, we have the summation:

$$
p(n,k)=\sum_{j=0}^k p(n-k,j)
$$

Taking the difference between two adjacent summations, we get:

$$
p(n,k)=p(n-1,k-1)+p(n-k,k)
$$

If we list this in a table, the value in each cell is equal to the sum of the value in the cell to the upper-left and the value in the cell $k$ positions above in the same column.

| k        | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| -------- | - | - | - | - | - | - | - | - | - |
| $p(0,k)$ | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| $p(1,k)$ | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| $p(2,k)$ | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| $p(3,k)$ | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| $p(4,k)$ | 0 | 1 | 2 | 1 | 1 | 0 | 0 | 0 | 0 |
| $p(5,k)$ | 0 | 1 | 2 | 2 | 1 | 1 | 0 | 0 | 0 |
| $p(6,k)$ | 0 | 1 | 3 | 3 | 2 | 1 | 1 | 0 | 0 |
| $p(7,k)$ | 0 | 1 | 3 | 4 | 3 | 2 | 1 | 1 | 0 |
| $p(8,k)$ | 0 | 1 | 4 | 5 | 5 | 3 | 2 | 1 | 1 |

### Example Problem

???+ note "Calculate k-part partition number"
    Calculate the $k$-part partition number $p(n,k)$. Multiple inputs, where the upper bound for $n$ is $10000$ and the upper bound for $k$ is $1000$, modulo $1000007$.
    
    Observing the table and the recurrence relation, updating by columns is more memory-efficient. It is not difficult to write the program:
    
    ```cpp
    #include <cstdio>
    #include <cstring>
    
    int p[10005][1005]; /* Number of ways to partition natural number n into k parts */
    
    int main() {
      int n, k;
      while (~scanf("%d%d", &n, &k)) {
        memset(p, 0, sizeof(p));
        p[0][0] = 1;
        int i;
        for (i = 1; i <= n; ++i) {
          int j;
          for (j = 1; j <= k; ++j) {
            if (i - j >= 0) /* p[i-j][j] where all parts are greater than 1 */
            {
              p[i][j] = (p[i - j][j] + p[i - 1][j - 1]) %
                        1000007; /* p[i-1][j-1] where at least one part is 1 */
            }
          }
        }
        printf("%d\n", p[n][k]);
      }
    }
    ```

### Generating Function

From the geometric series summation formula, we have:

$$
\frac{1}{1-x^k}=1+x^k+x^{2k}+x^{3k}+\ldots
$$

$$
1+p_1 x+p_2 x^2+p_3 x^3+\ldots=\frac{1}{1-x}  \frac{1}{1-x^2}  \frac{1}{1-x^3}\ldots
$$

For the $k$-part partition number, the generating function is slightly more complex. It is written as follows:

$$
\sum_{n,k=0}^\infty {p(n,k) x^n y^k }=\frac{1}{1-xy}  \frac{1}{1-x^2 y}  \frac{1}{1-x^3 y}\ldots
$$

### Ferrers Diagram

Ferrers Diagram: Represent each part of a partition as a row of dots. The number of dots in each row equals the size of the part.

According to the definition of a partition, the different rows in a Ferrers diagram are arranged in non-increasing order, with the longest row at the top.

For example: The Ferrers diagram for the partition $12=5+4+2+1$.

![](./images/ferrers.svg)

Flipping a Ferrers diagram along its diagonal results in a new Ferrers diagram called the conjugate of the original, and the new partition is called the conjugate of the original partition. Clearly, conjugation is a symmetric relation.

For example, the conjugate of the partition $12=5+4+2+1$ mentioned above is the partition $12=4+3+2+2+1$.

Maximum $k$-partition number: The number of partitions of a natural number $n$ where the largest part is $k$.

According to the definition of conjugation, we have the obvious conclusion:

The maximum $k$-partition number is the same as the $k$-part partition number, both being $p(n,k)$.

## Distinct Partition Number

Distinct partition number: $pd_n$. The number of ways to partition a natural number $n$ such that all parts are distinct.

| n      | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| ------ | - | - | - | - | - | - | - | - | - |
| $pd_n$ | 1 | 1 | 1 | 2 | 2 | 3 | 4 | 5 | 6 |

Similarly, we define the distinct $k$-part partition number $pd(n,k)$, representing the number of distinct partitions with exactly $k$ parts, which is the number of solutions to this equation:

$$
n=r_1+r_2+\ldots+r_k\quad r_1>r_2>\ldots>r_k\ge 1
$$

Exactly the same as above, it is also the number of solutions to this equation:

$$
n-k=y_1+y_2+\ldots+y_k\quad y_1>y_2>\ldots>y_k\ge 0
$$

The difference here is that, due to the distinctness, at most one part in the new equation can be zero. We have the invariant conclusion: if there are exactly $j$ non-zero parts, there are exactly $pd(n-k,j)$ solutions, where $j$ takes values $k$ or $k-1$. Thus, we directly obtain the recurrence:

$$
pd(n,k)=pd(n-k,k-1)+pd(n-k,k)
$$

Similar to the binomial coefficient table, the value in each cell is the sum of the value in the cell in the previous column $k$ positions above, and the value in the cell in the same column $k$ positions above.

| k         | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --------- | - | - | - | - | - | - | - | - | - |
| $pd(0,k)$ | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| $pd(1,k)$ | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| $pd(2,k)$ | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| $pd(3,k)$ | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| $pd(4,k)$ | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| $pd(5,k)$ | 0 | 1 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| $pd(6,k)$ | 0 | 1 | 2 | 1 | 0 | 0 | 0 | 0 | 0 |
| $pd(7,k)$ | 0 | 1 | 3 | 1 | 0 | 0 | 0 | 0 | 0 |
| $pd(8,k)$ | 0 | 1 | 3 | 2 | 0 | 0 | 0 | 0 | 0 |

### Example Problem

???+ note "Calculate distinct partition number"
    Calculate the distinct partition number $pd_n$. Multiple inputs, where the upper bound for $n$ is $50000$, modulo $1000007$.
    
    Observing the table and the recurrence relation, updating by columns is more memory-efficient. The code reduces space for the previous index, keeping only adjacent terms.
    
    ```cpp
    #include <cstdio>
    #include <cstring>
    
    int pd[50005][2]; /* Number of ways to partition natural number n into k distinct parts */
    
    int main() {
      int n;
      while (~scanf("%d", &n)) {
        memset(pd, 0, sizeof(pd));
        pd[0][0] = 1;
        int ans = 0;
        int j;
        for (j = 1; j < 350; ++j) {
          int i;
          for (i = 0; i < 350; ++i) {
            pd[i][j & 1] = 0; /* pd[i][j] only depends on pd[][j] and pd[][j-1] */
          }
          for (i = 0; i <= n; ++i) {
            if (i - j >= 0) /* pd[i-j][j] where all parts are greater than 1 */
            {
              pd[i][j & 1] = (pd[i - j][j & 1] + pd[i - j][(j - 1) & 1]) %
                             1000007; /* pd[i-j][j-1] where at least one part is 1 */
            }
          }
          ans = (ans + pd[n][j & 1]) % 1000007;
        }
        printf("%d\n", ans);
      }
    }
    ```

### Odd Partition Number

Odd partition number: $po_n$. The number of ways to partition a natural number $n$ such that all parts are odd.

There is an obvious equality:

$$
\prod_{i=1}^\infty (1+x^i ) =\frac{\prod_{i=1}^\infty (1-x^{2i} ) }{\prod_{i=1}^\infty (1-x^i ) }=\prod_{i=1}^\infty \frac{1}{1-x^{2i-1} }
$$

The leftmost side is the generating function for distinct partitions, and the rightmost side is the generating function for odd partitions. The corresponding coefficients are the same; therefore, the odd partition number and the distinct partition number are the same:

$$
po_n=pd_n
$$

However, it is clear that the $k$-part odd partition number and the distinct $k$-part partition number are not the same concept, so they are not listed here.

Introduce two more concepts:

Distinct even partition number: $pde_n$. The number of distinct partitions of a natural number $n$ with an even number of parts.

Distinct odd partition number: $pdo_n$. The number of distinct partitions of a natural number $n$ with an odd number of parts.

Therefore, we have:

$$
pd_n=pde_n+pdo_n
$$

There are also corresponding $k$-part concepts. Since they are too complex, they are not listed.

## Pentagonal Number Theorem

Observing the denominator part of the generating function for partition numbers:

$$
\prod_{i=1}^\infty (1-x^i ) 
$$

Expanding this part, one can think of distinct partitions and their relation to the parity of the number of parts.

Specifically, in the expansion, we count distinct partitions with an even number of parts positively and distinct partitions with an odd number of parts negatively. Thus, the coefficients in the expansion are the difference between these two counts. That is:

$$
\sum_{n=0}^\infty ({pde}_n-{pdo}_n ) x^n =\prod_{i=1}^\infty (1-x^i )
$$

Next, we explain that in most cases, the two counts are equal, resulting in a coefficient of $0$ in the expansion; only in a few positions do the two counts differ by $1$ or $-1$.

We can use a constructive correspondence here.

Draw the Ferrers diagram for each distinct partition. The last row is called the base of the diagram, and the number of dots in the base is denoted by $b$ (Bottom); the longest 45-degree line segment connecting the last dot of the top row to a dot in the diagram is called the slope, and the number of dots on the slope is denoted by $s$ (Slide).

![](./images/bottom-slide.svg)

To construct a correspondence between distinct even partitions and distinct odd partitions, we define a transformation that changes the number of rows by $1$ while preserving the distinctness condition:

Transformation A: When $b \le s$, move the base to the right to become a new slope.

Transformation B: When $b > s$, move the slope to the bottom to become a new base.

For any distinct partition of most $n$, exactly one of these transformations can be performed, establishing a one-to-one correspondence between distinct even partitions and distinct odd partitions. Since the counts of the two types of partitions are equal, the coefficient of the $n$-th term in the expansion is $0$.

However, for some $n$, there is exactly one distinct partition that cannot undergo the above transformations.

-   Case 1: When $b=s$ and the base and slope share a common dot, Transformation A cannot be performed. At this point:

$$
n=s+(s+1)+\ldots+(s+s-1)=\frac{s(3s-1)}{2}
$$

The $n$-th term of the expansion depends on the parity of the number of parts, being $(-1)^s x^n$.

-   Case 2: When $b=s+1$ and the base and slope share a common dot, Transformation B cannot be performed. At this point:

$$
n=(s+1)+(s+2)+\ldots+(s+s)=\frac{s(3s+1)}{2}
$$

The $n$-th term of the expansion is $(-1)^s x^n$.

Replacing $s$ with $-s$ in the above expression gives $n=\frac{s(3s-1)}{2}$, where $s$ is a negative integer, and the $n$-th term of the expansion remains $(-1)^s x^n$.

Since both cases cannot occur for the same $n$, we can combine the two conditions to find that $n$ must satisfy:

$$
\exists k\in\mathbb{Z},n=\frac{k(3k-1)}{2}
$$

Thus, we have proven:

$$
(1-x)(1-x^2 )(1-x^3 )\ldots=\sum_{k=-\infty}^{+\infty} (-1)^k x^{\frac{k(3k-1)}{2}} =\ldots+x^{26}-x^{15}+x^7-x^2+1-x+x^5-x^{12}+x^{22}-\ldots
$$

Recall: This expression is the reciprocal of the generating function for partition numbers, so its product with the generating function for partition numbers is $1$. Rearranging and comparing the coefficients on both sides, we obtain the recurrence relation for the partition number sequence.

$$
(1+p_1 x+p_2 x^2+p_3 x^3+\ldots)(1-x-x^2+x^5+x^7-x^{12}-x^{15}+x^{22}+x^{26}-\ldots)=1
$$

$$
p_n=p_{n-1}+p_{n-2}-p_{n-5}-p_{n-7}+\ldots
$$

This recurrence relation has infinitely many terms, but if we define partition numbers for negative integers as $0$ (the partition number of $0$ is already defined as $1$), it simplifies to a finite number of terms.

### Example Problem

???+ note "Calculate partition number"
    Calculate the partition number $p_n$. Multiple inputs, where the upper bound for $n$ is $50000$, modulo $1000007$.
    
    Using the Pentagonal Number Theorem method. The code is:
    
    ```cpp
    #include <cstdio>
    
    long long a[100010];
    long long p[50005];
    
    int main() {
      p[0] = 1;
      p[1] = 1;
      p[2] = 2;
      int i;
      for (i = 1; i < 50005;
           i++) /* Recurrence coefficients 1, 2, 5, 7, 12, 15, 22, 26... i*(3*i-1)/2, i*(3*i+1)/2 */
      {
        a[2 * i] = i * (i * 3 - 1) / 2; /* Pentagonal numbers 1, 5, 12, 22... i*(3*i-1)/2 */
        a[2 * i + 1] = i * (i * 3 + 1) / 2;
      }
      for (
          i = 3; i < 50005;
          i++) /*p[n]=p[n-1]+p[n-2]-p[n-5]-p[n-7]+p[n-12]+p[n-15]-...+p[n-i*[3i-1]/2]+p[n-i*[3i+1]/2]*/
      {
        p[i] = 0;
        int j;
        for (j = 2; a[j] <= i; j++) /* May be negative, add 1000007 to the formula */
        {
          if (j & 2) {
            p[i] = (p[i] + p[i - a[j]] + 1000007) % 1000007;
          } else {
            p[i] = (p[i] - p[i - a[j]] + 1000007) % 1000007;
          }
        }
      }
      int n;
      while (~scanf("%d", &n)) {
        printf("%lld\n", p[n]);
      }
    }
    ```
