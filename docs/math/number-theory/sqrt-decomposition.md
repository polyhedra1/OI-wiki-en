Number theoretic block division (also known as integer division grouping or square root decomposition of number theoretic functions) can quickly calculate sums of the form

$$
\sum_{i=1}^nf(i)g\left(\left\lfloor\dfrac ni\right\rfloor\right)
$$

If $\sum_{i=l}^{r}f(i)$ can be calculated in $O(1)$ time, or if the prefix sums of $f$ have already been preprocessed, number theoretic block division can compute the value of the above sum in $O(\sqrt{n})$ time.

Number theoretic block division is often combined with techniques such as [Mobius Inversion](./mobius.md).

## Idea

First, let us illustrate the idea of number theoretic block division with a simple example. Suppose we want to calculate the number of lattice points under the hyperbola as shown in the figure:

![Lattice Points Under a Hyperbola](./images/sqrt-decomposition.svg)

This is equivalent to computing the sum:

$$
\sum_{i=1}^{11}\left\lfloor\dfrac{11}{i}\right\rfloor.
$$

This is a special case of the aforementioned sum when $f(k)=1$ and $g(k)=k$.

The most straightforward approach is naturally to compute column by column and then sum them up, but this requires calculating the number of lattice points in each column for $i=1, 2, \cdots, 11$. Observing the illustration, we can find that these columns of lattice points can be divided into $5$ blocks. Within each block, the height of the point columns is uniform, forming a rectangular dot matrix. Therefore, as long as we know the widths of these blocks, we can quickly complete the counting by calculating the sizes of these rectangular blocks.

This is the basic idea of number theoretic block division.

## Properties

This section discusses several conclusions regarding the block division of lattice points under the hyperbola $y = \dfrac{n}{x}$. Specifically, we need to divide the integers between $1$ and $n$ into several blocks according to the value of $\left\lfloor\dfrac{n}{i}\right\rfloor$. Let

$$
D(n) = \left\{\left\lfloor\dfrac{n}{i}\right\rfloor : 1 \le i \le n,~i\in\mathbf N_+\right\}.
$$

This is the set of all possible values of $\left\lfloor\dfrac{n}{i}\right\rfloor$.

First, there are only $O(\sqrt{n})$ such distinct values. Therefore, the number of blocks obtained by number theoretic block division is only $O(\sqrt{n})$.

???+ note "Property 1"
    $|D(n)|\le 2\sqrt{n}$.
    
    ??? note "Proof"
        Discuss in two cases:
        
        -   When $i\le\sqrt{n}$, there are at most $\sqrt{n}$ possible values for $i$, so there are at most $\sqrt{n}$ possible values for $\left\lfloor\dfrac{n}{i}\right\rfloor$.
        -   When $i>\sqrt{n}$, $\left\lfloor\dfrac{n}{i}\right\rfloor \le\dfrac{n}{i} < \sqrt{n}$, which also has at most $\sqrt{n}$ possible values.
        
        Therefore, the total number of all possible values satisfies $|D(n)|\le 2\sqrt{n}$.

Through more meticulous analysis, we can actually describe the set $D(n)$ and its size precisely.

???+ note "Property 2"
    Let $s = \lfloor\sqrt{n}\rfloor$. The elements in the set $D(n)$ in ascending order are
    
    $$
    1 < 2 < \cdots < s-1 < s \le \left\lfloor\dfrac{n}{s}\right\rfloor < \left\lfloor\dfrac{n}{s-1}\right\rfloor < \cdots < \left\lfloor\dfrac{n}{2}\right\rfloor < \left\lfloor\dfrac{n}{1}\right\rfloor = n.
    $$
    
    Furthermore, $|D(n)| = \lfloor \sqrt{4n+1}\rfloor - 1$.
    
    ??? note "Proof"
        First, for $1 \le i \le s$, we can prove that $\left\lfloor\dfrac{n}{\lfloor n/i\rfloor}\right\rfloor = i$. Let $d = \left\lfloor\dfrac{n}{i}\right\rfloor$; we need to prove that $\left\lfloor\dfrac{n}{d}\right\rfloor = i$. Written as an inequality, we are given $d \le \dfrac{n}{i} < d + 1$, and we need to prove $i \le \dfrac{n}{d} < i + 1$. The given condition can be written as $i\le\dfrac{n}{d} < i + \dfrac{i}{d}$. Therefore, we only need to prove $\dfrac{i}{d} \le 1$, which is equivalent to $i \le d = \left\lfloor\dfrac{n}{i}\right\rfloor$. This is equivalent to $i \le \dfrac{n}{i}$, which holds for all $1 \le i \le s \le \sqrt{n}$.
        
        This result actually shows that the mapping $i \mapsto \left\lfloor\dfrac{n}{i}\right\rfloor$ forms a bijection between the set $\{i:1\le i \le s\}$ and the set $\left\{\left\lfloor\dfrac{n}{i}\right\rfloor: 1\le i\le s\right\}$. Since the $i$'s are all distinct, the $\left\lfloor\dfrac{n}{i}\right\rfloor$'s are also all distinct. The only possible element shared by both sets is $s$ and $\left\lfloor\dfrac{n}{s}\right\rfloor$. Thus, $|D(n)|=2s - \left[s = \lfloor n/s\rfloor\right]$.
        
        To obtain the final expression for $|D(n)|$, we need to examine when $s = \left\lfloor\dfrac{n}{s}\right\rfloor$ holds.
        
        -   When $s = \left\lfloor\dfrac{n}{s}\right\rfloor$, we always have $s \le \dfrac{n}{s} < s + 1$, which means $s^2 \le n < s^2+s$. At this time, we have $4s^2 + 1 \le 4n + 1 < 4s^2+4s+1 = (2s+1)^2$. Also, since $4n+1$ must be an odd number, the left side can be equivalently relaxed to $4s^2$, so this condition is equivalent to $2s \le \sqrt{4n+1} < 2s+1$, which means $\lfloor \sqrt{4n+1}\rfloor = 2s$.
        -   When $s < \left\lfloor\dfrac{n}{s}\right\rfloor$, we always have $s + 1 \le \dfrac{n}{s}$, which means $s^2 + s\le n$. Also because $n < (s+1)^2$, we have $s^2 + s\le n < (s+1)^2$. This is equivalent to $(2s+1)^2\le 4n+1 < 4(s+1)^2+1$. Utilizing the fact that $4n+1$ is odd once again, the right side can be equivalently tightened to $4(s+1)^2$, so this condition is equivalent to $2s+1\le\sqrt{4n+1} < 2s+2$, which means $\lfloor \sqrt{4n+1}\rfloor = 2s+1$.
        
        Summarizing these two cases, we obtain $|D(n)| = \lfloor \sqrt{4n+1}\rfloor - 1$.

Next, the left and right endpoints of a single block are very easy to determine.

???+ note "Property 3"
    For $d\in D(n)$, the range of all integers $i$ satisfying $\left\lfloor\dfrac{n}{i}\right\rfloor=d$ is
    
    $$
    \left\lfloor\dfrac{n}{d+1}\right\rfloor + 1\le i \le \left\lfloor\dfrac{n}{d}\right\rfloor.
    $$
    
    ??? note "Proof"
        Because $\left\lfloor\dfrac{n}{i}\right\rfloor=d$ is equivalent to the inequality
        
        $$
        d\le \dfrac{n}{i} < d+1.
        $$
        
        Which is further equivalent to
        
        $$
        \dfrac{n}{d+1} < i\le \dfrac{n}{d}.
        $$
        
        Using the fact that $i\in\mathbf N_+$, we can take the ceiling of this inequality, making it equivalent to
        
        $$
        \left\lfloor\dfrac{n}{d+1}\right\rfloor + 1 \le i\le \left\lfloor\dfrac{n}{d}\right\rfloor.
        $$

This property also reflects the symmetry of the graph: the set of right endpoints of each block (the green dots in the previous figure) is precisely $D(n)$. This is easy to understand because the entire graph is symmetric with respect to the line $y=x$.

In addition to these properties, the set $D(n)$ also possesses good recursive properties:

???+ note "Property 4"
    For $m\in D(n)$, we have $D(m)\subseteq D(n)$.
    
    ??? note "Proof"
        Let $m = \left\lfloor\dfrac{n}{k}\right\rfloor$. Then, since for all $i\in\mathbf N_+$, we have
        
        $$
        \left\lfloor\dfrac{m}{i}\right\rfloor = \left\lfloor\dfrac{\lfloor n/k\rfloor}{i}\right\rfloor = \left\lfloor\dfrac{n}{ki}\right\rfloor \in D(n),
        $$
        
        Therefore, $D(m)\subseteq D(n)$. Here, the second equality uses the property of the [floor function](./basic.md#rounding-functions) regarding nested fractions.

As mentioned earlier, $D(n)$ is both the set of values of $\left\lfloor\dfrac{n}{i}\right\rfloor$ in each block and the set of right endpoints of each block. This means that if we recursively apply number theoretic block division (i.e., the value of the function at $n$ depends on its values at $m\in D(n)\setminus\{n\}$), the set of values and the set of right endpoints involved throughout the entire computation process are actually both $D(n)$. A typical example is [Du's Sieve](./hyperbola.md#dus-sieve).

## Algorithm

Using the conclusions stated in the previous section, we can derive the specific procedure for number theoretic block division (square root decomposition on floor functions).

To compute the sum

$$
\sum_{i=1}^nf(i)g\left(\left\lfloor\dfrac ni\right\rfloor\right)
$$

we can partition the indices $i = 1, 2, \cdots, n$ into blocks according to the value of $\left\lfloor\dfrac{n}{i}\right\rfloor$. Since indices that share the same value of $\left\lfloor\dfrac{n}{i}\right\rfloor$ form a contiguous range of integers $[l, r]$, the contribution of this block to the sum is

$$
\left(\sum_{i=l}^rf(i)\right)\cdot g\left(\left\lfloor\dfrac nl\right\rfloor\right).
$$

To compute this sum efficiently, we typically need to be able to evaluate the sum of $f$ on the left side quickly. In some cases, a closed-form expression for this sum is known, allowing $O(1)$ single-point evaluations; in other cases, we can precompute prefix sums of $f$, which still allows $O(1)$ single-point queries.

When sequentially determining the left and right endpoints of each block, the left endpoint $l$ of the current block is simply the right endpoint of the previous block plus $1$, while the right endpoint of the current block is given by $\left\lfloor\dfrac{n}{\lfloor n/l \rfloor}\right\rfloor$. Based on this, we obtain the following pseudocode:

$$
\begin{array}{l}
\textbf{Algorithm }\text{Sum}(f,g,n):\\
\textbf{Input. }n,~s(k)=\sum_{i=1}^kf(i),~g(k).\\
\textbf{Output. }S(n) = \sum_{i=1}^nf(i)g(\lfloor n/i\rfloor).\\
\textbf{Method.}\\
\begin{array}{ll}
1 & l \gets 1\\
2 & \textit{result} \gets 0 \\
3 & \textbf{while } l \leq n \textbf{ do}\\
4 & \qquad r \gets \left\lfloor \dfrac{n}{\lfloor n/l \rfloor} \right\rfloor\\
5 & \qquad \textit{result} \gets \textit{result} + (s(r)-s(l-1))\cdot g\left(\left\lfloor \dfrac{n}{l} \right\rfloor\right)\\
6 & \qquad l \gets r+1\\
7 & \textbf{end while}\\
8 & \textbf{return }\textit{result}
\end{array}
\end{array}
$$

Assuming the time complexity of evaluating $s(\cdot)$ once is $O(1)$, the time complexity of the entire process is $O(\sqrt{n})$.

## Extensions

The previous discussion covered the most common and basic form of number theoretic block division. This section further discusses its extended forms.

### Number Theoretic Block Division with Ceilings

Number theoretic block division can be applied to compute sums involving ceiling division:

$$
\sum_{i=1}^nf(i)g\left(\left\lceil\dfrac ni\right\rceil\right).
$$

Since $\left\lceil\dfrac{n}{i}\right\rceil = \left\lfloor\dfrac{n-1}{i}\right\rfloor + 1$, this sum can be transformed into the floor division form:

$$
f(n)g(1) + \sum_{i=1}^{n-1}f(i)g\left(\left\lfloor\dfrac {n-1}i\right\rfloor + 1\right).
$$

Note that the upper bound of the summation has changed, and there is a separate term for $i = n$.

### Multi-Dimensional Number Theoretic Block Division

Number theoretic block division can also be used to handle sums containing multiple floor division terms:

$$
\sum_{i=1}^{n}f(i)g\left(\left\lfloor\dfrac {n_1}i\right\rfloor,\left\lfloor\dfrac {n_2}i\right\rfloor,\cdots,\left\lfloor\dfrac {n_m}i\right\rfloor\right).
$$

Here, we usually have $n \le \min\{n_1, n_2, \cdots, n_m\}$; otherwise, any case where $\lfloor n_j/i \rfloor = 0$ must be handled separately. To apply the idea of number theoretic block division, we need to ensure that the values of all floor division terms $\left\lfloor\dfrac{n_1}{i}\right\rfloor, \left\lfloor\dfrac{n_2}{i}\right\rfloor, \cdots, \left\lfloor\dfrac{n_m}{i}\right\rfloor$ remain constant within each block. In other words, a multi-dimensional block should be the intersection of all one-dimensional blocks. To this end, given a left endpoint $l$, the corresponding right endpoint is

$$
\min\left\{\left\lfloor\dfrac {n_1}{\lfloor n_1/l\rfloor}\right\rfloor,\left\lfloor\dfrac {n_2}{\lfloor n_2/l\rfloor}\right\rfloor,\cdots,\left\lfloor\dfrac {n_m}{\lfloor n_m/l\rfloor}\right\rfloor\right\}.
$$

That is, we take the minimum of the right endpoints across all one-dimensional block divisions as the right endpoint of the multi-dimensional block. This can be understood with the help of the following diagram:

![Multi-Dimensional Number-Theoretic Block Division Diagram](./images/n-dimension-sqrt-decomposition.svg)

The two-dimensional case is the most common. In this scenario, $r \gets \left\lfloor \dfrac{n}{\lfloor n/l \rfloor}\right\rfloor$ in the aforementioned pseudocode can be replaced with

$$
r \gets \min\left\{\left\lfloor \dfrac{n_1}{\lfloor n_1/l \rfloor}\right\rfloor,\left\lfloor \dfrac{n_2}{\lfloor n_2/l \rfloor}\right\rfloor\right\}.
$$

### Arbitrary Exponent Number Theoretic Block Division

Number theoretic block division can be used to compute sums of floor division terms with arbitrary exponents:

$$
\sum_{i=1}^{\lfloor n^{\alpha/\beta}\rfloor}f(i)g\left(\left\lfloor\dfrac {n^\alpha}{i^\beta}\right\rfloor\right).
$$

where $\alpha$ and $\beta$ are positive real numbers. In the basic form discussed in this article, $\alpha = \beta = 1$.

???+ note "Properties"
    For a positive integer $n$ and positive real numbers $\alpha, \beta$, let
    
    $$
    D(n,\alpha,\beta) = \left\{\left\lfloor\dfrac{n^\alpha}{i^\beta}\right\rfloor: i=1,2,\cdots,\lfloor n^{\alpha/\beta}\rfloor\right\}.
    $$
    
    Then, we have:
    
    1.  $|D(n,\alpha,\beta)|\le 2n^{\alpha/(1+\beta)}$.
    2.  For $d\in D(n,\alpha,\beta)$, the range of $i$ for which $\left\lfloor\dfrac{n^\alpha}{i^\beta}\right\rfloor=d$ holds is
    
        $$
        \left\lfloor\dfrac{n^{\alpha/\beta}}{(d+1)^{1/\beta}}\right\rfloor + 1\le i \le \left\lfloor\dfrac{n^{\alpha/\beta}}{d^{1/\beta}}\right\rfloor.
        $$
    
    ??? note "Proof"
        For the first point, we consider two cases:
        
        -   When $i\le \dfrac{n^\alpha}{i^\beta}$, we have $i\le n^{\alpha/(1+\beta)}$, so $\left\lfloor\dfrac{n^\alpha}{i^\beta}\right\rfloor$ takes at most $n^{\alpha/(1+\beta)}$ distinct values.
        -   When $i > \dfrac{n^\alpha}{i^\beta}$, we have $i> n^{\alpha/(1+\beta)}$, which implies $\dfrac{n^\alpha}{i^\beta} < n^{\alpha/(1+\beta)}$, so $\left\lfloor\dfrac{n^\alpha}{i^\beta}\right\rfloor$ also takes at most $n^{\alpha/(1+\beta)}$ distinct values.
        
        Combining both cases, we get $|D(n,\alpha,\beta)|\le 2n^{\alpha/(1+\beta)}$.
        
        For the second point, $\left\lfloor\dfrac{n^\alpha}{i^\beta}\right\rfloor=d$ is equivalent to
        
        $$
        d \le \dfrac{n^\alpha}{i^\beta} < d+1 \iff \dfrac{n^{\alpha/\beta}}{(d+1)^{1/\beta}} < i \le \dfrac{n^{\alpha/\beta}}{d^{1/\beta}}.
        $$
        
        Taking the bounds of this inequality yields the second proposition.

Using these properties, we can implement number theoretic block division for arbitrary exponents with a time complexity of $O(n^{\alpha/(1+\beta)})$.

???+ example "Example"
    For instance, for the following sum when $\alpha=\beta=1/2$:
    
    $$
    \sum_{i=1}^nf(i)g\left(\left\lfloor\sqrt{\dfrac {n}{i}}\right\rfloor\right),
    $$
    
    it can be solved in $O(n^{1/3})$ time using number theoretic block division. When the left endpoint of a block is known to be $l$, its right endpoint can be computed as $r=\left\lfloor\dfrac{n}{\lfloor\sqrt{n/l}\rfloor^2}\right\rfloor$.

## Practice Problems

???+ example "[UVa11526 H(n)](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=27&page=show_problem&problem=2521)"
    Given $T$ test cases, each containing an integer $n$. For each test case, output $\sum_{i=1}^n\left\lfloor\dfrac ni\right\rfloor$.
    
    ??? note "Solution"
        According to the previous analysis, we can compute the sum for each block of identical $\left\lfloor\dfrac{n}{i}\right\rfloor$ values together. The time complexity is $O(T\sqrt{n})$.
    
    ??? note "Implementation"
        ```cpp
        #include <iostream>
        
        long long H(int n) {
          long long res = 0;  // Store the result
          int l = 1, r;       // Left and right endpoints of the block
          while (l <= n) {
            r = n / (n / l);  // Calculate the right endpoint of the current block
            // Add the contribution of this block to the result. Multiply by 1LL to prevent overflow
            res += 1LL * (r - l + 1) * (n / l);
            l = r + 1;  // Move the left endpoint to the next block
          }
          return res;
        }
        
        int main() {
          std::ios::sync_with_stdio(false);
          std::cin.tie(nullptr);
          int t, n;
          std::cin >> t;
          while (t--) {
            std::cin >> n;
            std::cout << H(n) << '\n';
          }
          return 0;
        }
        ```

???+ example "[Codeforces 1954E Chain Reaction](https://codeforces.com/contest/1954/problem/E)"
    There is a row of $n$ monsters, where the $i$-th monster has an initial health of $a_i$. An attack reduces the health of a contiguous segment of living monsters by $k$, and monsters with health $\le 0$ are considered dead. For each $k$, find the total number of attacks required to kill all monsters, where $n, a_i \le 10^5$.
    
    ??? note "Solution"
        Let $a_0 = 0$. Suppose it takes $T(k, i-1)$ attacks to kill the first $(i-1)$ monsters, and the health of the $i$-th monster is $a_i$. Since killing the $(i-1)$-th monster requires attacking it $\lceil a_{i-1}/k \rceil$ times, all of these attacks can be extended to cover the $i$-th monster as well. Therefore, to kill the $i$-th monster, we only need an additional $\max\{0, \lceil a_i/k \rceil - \lceil a_{i-1}/k \rceil\}$ attacks. Consequently, the total number of attacks is
        
        $$
        T(k,n)=\sum_{i=1}^n\max\left\{0,\left\lceil\dfrac{a_i}{k}\right\rceil-\left\lceil\dfrac{a_{i-1}}{k}\right\rceil\right\}.
        $$
        
        Since the values of $n$ and $k$ involved in the problem are relatively large, computing this sum independently for each $k$ is infeasible. Instead, we can maintain the sequence $\{T(k, i)\}_k$ for each $i = 1, 2, \cdots, n$. Initially, let $T(k, 0) \equiv 0$. Assuming the sequence $\{T(k, i-1)\}_k$ is known, consider how to update it to obtain the sequence $\{T(k, i)\}_k$. Based on the previous analysis, we only need to increase the $k$-th term of the sequence by $\max\left\{0, \left\lceil\dfrac{a_i}{k}\right\rceil-\left\lceil\dfrac{a_{i-1}}{k}\right\rceil\right\}$. Using multi-dimensional number theoretic block division, this update operation can be split into $O(\sqrt{a_{i-1}} + \sqrt{a_i})$ range update operations, where the increment value is constant on each range. The final resulting sequence $\{T(k, n)\}_k$ is the answer.
        
        Since the problem involves a series of range addition operations and queries only occur after all modifications are complete, we can maintain a difference array to perform range additions, and finally obtain the desired sequence via prefix sums. The total time complexity is $O(\max_i a_i + \sum_i \sqrt{a_i})$. Alternative solutions also exist for this problem.
    
    ??? note "Implementation"
        ```cpp
        #include <algorithm>
        #include <iostream>
        
        constexpr int N = 100009;
        int n, a[N], maxn;
        long long ans[N];
        
        int main() {
          std::ios::sync_with_stdio(false);
          std::cin.tie(nullptr);
          std::cin >> n;
          for (int i = 1; i <= n; ++i) {
            std::cin >> a[i];
            maxn = std::max(maxn, a[i]);
          }
          for (int i = 0; i < n; ++i)
            for (int l = 1, r;; l = r + 1) {
              r = std::min(l < a[i] ? (a[i] - 1) / ((a[i] - 1) / l) : N,
                           l < a[i + 1] ? (a[i + 1] - 1) / ((a[i + 1] - 1) / l)
                                        : N);  // 2D number theoretic block division
              if (r == N) break;
              int x = (a[i + 1] - 1) / l - std::max(a[i] - 1, 0) / l;
              if (x > 0) ans[l] += x, ans[r + 1] -= x;  // Accumulate contribution
            }
          ++ans[0];  // The formula ⌈a/l⌉=(a-1)/l+1 fails when a=0 and needs correction
          for (int i = 1; i <= maxn; ++i)
            std::cout << (ans[i] += ans[i - 1]) << " \n"[i == maxn];
          return 0;
        }
        ```

## Practice Problems

-   [UVa 11526 H(n)](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=27&page=show_problem&problem=2521)
-   [Luogu P2261 [CQOI2007] Remainder Sum](https://www.luogu.com.cn/problem/P2261)
-   [Luogu P3455 [POI2007] ZAP-Queries](https://www.luogu.com.cn/problem/P3455)

## References and Notes

-   [Time and Space Complexity Analysis of Duijiao Sieve by riteme](https://riteme.site/blog/2018-9-11/time-space-complexity-dyh-algo.html)
