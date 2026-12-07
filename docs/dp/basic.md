author: Ir1d, CBW2007, ChungZH, xhn16729, Xeonacid, tptpp, hsfzLZH1, ouuan, Marcythm, HeRaNO, greyqz, Chrogeek, partychicken, zhb2000, xyf007, Persdre, XiaoSuan250, hhc0001, ZhangZhanhaoxiang, Taoran\_01

This page mainly introduces the basic concepts of dynamic programming (DP), as well as the design principles of states and state transition equations in dynamic programming, helping beginners gain a preliminary understanding of DP.

Other pages in this section will introduce how to set up dynamic programming models for various types of problems, along with some optimization techniques for dynamic programming.

## Introduction

???+ note "[\[IOI1994\] Number Triangle](https://www.luogu.com.cn/problem/P1216)"
    Given a number triangle with $r$ rows ($r \leq 1000$), find a path from the top to any point at the bottom such that the sum of the numbers along the path is maximized. Each step can be taken to the bottom-left or bottom-right adjacent point.
    
    ```plain
            7 
          3   8 
        8   1   0 
      2   7   4   4 
    4   5   2   6   5 
    ```
    
    In the example above, the optimal path is $7 \to 3 \to 8 \to 7 \to 5$.

The most brute-force approach is to try all possible paths. Since the number of paths is $O(2^r)$, this approach is unacceptable.

Notice the fact that every step of an optimal path is an optimal decision.

Taking the optimal path mentioned in the example, if we only consider the first four steps $7 \to 3 \to 8 \to 7$, there is no path from the very top to the 2nd number in the 4th row with a greater sum of weights.

There are only two possible next-step decisions for each point: move to the bottom-left or the bottom-right (if they exist). Therefore, we only need to record the maximum weight of the current point, use it to make the next decision, and update the maximum weights of subsequent points.

Doing this has another advantage: we successfully reduce the scale of the problem by dividing one problem into multiple smaller subproblems. To get the optimal solution from the top to the $r$-th row, we only need information about the optimal solution from the top to the $(r-1)$-th row.

At this point, there is still a problem: many subproblems overlap, and the same subproblem may be visited repeatedly, making the efficiency still unsatisfactory. The solution to this problem is to store the solution of each subproblem and restrict the order of visits through memoization, ensuring that each subproblem is visited at most once.

The above represents some basic ideas of dynamic programming. Below, the concepts of dynamic programming will be introduced more systematically.

## Principles of Dynamic Programming

A problem that can be solved by dynamic programming needs to satisfy three conditions: optimal substructure, no aftereffect, and overlapping subproblems.

### Optimal Substructure

A problem exhibiting optimal substructure might also be suitable for a greedy approach.

Be sure to ensure that all subproblems used in the optimal solution have been examined.

1.  Prove that the first component of the optimal solution to the problem is making a choice;
2.  For a given problem, among all possible first-step choices, assume you already know which choice will lead to the optimal solution. You don't care how this choice is made at this moment, but simply assume it is known;
3.  Given the choice that yields the optimal solution, determine which subproblems are produced by this choice and how to best characterize the subproblem space;
4.  Prove that the solution to each subproblem in the original problem's optimal solution is itself optimal. The method is proof by contradiction: if the solution to a subproblem were not optimal, replacing it with the subproblem's optimal solution in the original problem would yield a better solution to the original problem, contradicting the assumption that the original problem's solution is optimal.

Keep the subproblem space as simple as possible and expand it only when necessary.

The differences in optimal substructure manifest in two aspects:

1.  How many subproblems are involved in the optimal solution of the original problem;
2.  How many choices need to be examined when determining which subproblems are used in the optimal solution.

Each vertex in the subproblem graph corresponds to a subproblem, and the choices that need to be examined correspond to the edges incident to the subproblem vertex.

### No Aftereffect

Once a subproblem is solved, its solution is no longer affected by subsequent decisions.

### Overlapping Subproblems

If there are a large number of overlapping subproblems, space can be used to store their solutions to avoid repeatedly solving the same subproblems, thereby improving efficiency.

### Basic Approach

For a problem that can be solved by dynamic programming, the following approach is generally adopted:

1.  Divide the original problem into several **stages**, where each stage corresponds to several subproblems, and extract the features of these subproblems (called **states**);
2.  Find the possible **decisions** for each state, or the mutual transition methods between states (described in mathematical language as **state transition equations**);
3.  Solve the problems of each stage in order.

If understood through the perspective of graph theory, we construct a [Directed Acyclic Graph (DAG)](../graph/dag.md), where each state corresponds to a node on the graph, and decisions correspond to directed edges between nodes. Thus, the problem is transformed into finding the longest (or shortest) path on a DAG (refer to: [DP on DAGs](./dag.md)).

## Longest Common Subsequence

???+ note "Longest Common Subsequence Problem"
    Given a sequence $A$ of length $n$ and a sequence $B$ of length $m$ ($n, m \leq 5000$), find the longest sequence that is both a subsequence of $A$ and a subsequence of $B$.

The definition of a subsequence can be found in [Subsequence](../string/basic.md). A brief example: the common subsequences of the string `abcde` and the string `acde` include `a`, `c`, `d`, `e`, `ac`, `ad`, `ae`, `cd`, `ce`, `de`, `acd`, `ade`, `ace`, `cde`, `acde`, and the length of the longest common subsequence is 4.

Let $f(i, j)$ denote the length of the longest common subsequence considering only the first $i$ elements of $A$ and the first $j$ elements of $B$. Finding the length of this longest common subsequence is the **subproblem**. $f(i, j)$ is what we call the **state**, and $f(n, m)$ is the final state to reach, which is the desired result.

For each $f(i, j)$, there are three possible decisions: if $A_i = B_j$, it can be appended to the end of the common subsequence; the other two decisions are to skip $A_i$ or $B_j$ respectively. The state transition equation is as follows:

$$
f(i,j)=\begin{cases}f(i-1,j-1)+1&A_i=B_j\\\max(f(i-1,j),f(i,j-1))&A_i\ne B_j\end{cases}
$$

You can refer to [SourceForge LCS Interactive Webpage](http://lcs-demo.sourceforge.net/) to better understand the implementation process of LCS.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        int n, m, a[MAXN], b[MAXM], f[MAXN][MAXM];

        int dp() {
          for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
              if (a[i] == b[j])
                f[i][j] = f[i - 1][j - 1] + 1;
              else
                f[i][j] = std::max(f[i - 1][j], f[i][j - 1]);
          return f[n][m];
        }
        ```
    
    === "Python"
        ```cpp
        def dp(n, m, a, b):
            f = [[0] * (m + 1) for _ in range(n + 1)]
            for i in range(1, n + 1):
                for j in range(1, m + 1):
                    if a[i] == b[j]:
                        f[i][j] = f[i - 1][j - 1] + 1
                    else:
                        f[i][j] = max(f[i - 1][j], f[i][j - 1])
            return f[n][m]

        ```

The time complexity of this approach is $O(nm)$.

Additionally, there exists an $O\left(\dfrac{nm}{w}\right)$ algorithm for this problem[^ref1]. Interested readers can explore it on their own.

## Longest Non-Decreasing Subsequence

???+ note "Longest Non-Decreasing Subsequence Problem"
    Given a sequence $a$ of length $n$ ($n \leq 5000$), find the longest subsequence of $a$ such that each element is greater than or equal to the preceding one.

### Algorithm 1

Let $f(i)$ denote the length of the longest non-decreasing subsequence ending with $a_i$. Then the answer is $\max_{1 \leq i \leq n} f(i)$.

When calculating $f(i)$, try to append $a_i$ to other longest non-decreasing subsequences to update the answer. Thus, we can write the following state transition equation: $f(i) = \max_{1 \leq j < i, ~ a_j \leq a_i} (f(j) + 1)$.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        int n, a[MAXN], d[MAXN];

        int dp() {
          d[1] = 1;
          int ans = 1;
          for (int i = 2; i <= n; i++) {
            d[i] = 1;
            for (int j = 1; j < i; j++)
              if (a[j] <= a[i]) {
                d[i] = std::max(d[i], d[j] + 1);
                ans = std::max(ans, d[i]);
              }
          }
          return ans;
        }
        ```
    
    === "Python"
        ```python
        def dp(n, a):
            d = [0] * (n + 1)
            d[1] = 1
            ans = 1
            for i in range(2, n + 1):
                d[i] = 1
                for j in range(1, i):
                    if a[j] <= a[i]:
                        d[i] = max(d[i], d[j] + 1)
                        ans = max(ans, d[i])
            return ans

        ```

It is easy to see that the time complexity of this algorithm is $O(n^2)$.

### Algorithm 2

When the range of $n$ is expanded to $n \leq 10^5$, the first approach is no longer fast enough. Below is an $O(n \log n)$ approach.

Consider the previously defined state $(i, l)$, which indicates that the non-decreasing subsequence ending at the $i$-th element has a maximum length of $l$. Unlike the traditional method of processing states by fixing $i$, here we directly determine whether $(i, l)$ is valid:

-   The initial state $(1, 1)$ is definitely valid.
-   For any $(i, l)$, if there exists $j < i$ such that $(j, l-1)$ is valid and $a_j \le a_i$, then $(i, l)$ is valid.

Finally, we only need to find the valid state $(i, l)$ with the largest $l$ to obtain the length of the longest non-decreasing subsequence.

Let the original sequence be $a_1, \cdots, a_n$, and define an array $d$, where the $x$-th entry represents the minimum value of the ending element of all non-decreasing subsequences of length $x$. Initially, the sequence is empty. Iterate $i$ from $1$ to $n$ to find the length of the longest non-decreasing subsequence of the first $i$ elements sequentially. For the current element $a_i$:

-   If $a_i$ is greater than or equal to the last element in the sequence $d$, directly append the element $a_i$ to the end of sequence $d$.
    -   Explanation: If $a_i$ is greater than or equal to the ending element of the current longest subsequence, it indicates that a non-decreasing subsequence can be extended with $a_i$. Not appending it would violate optimality.
-   If $a_i$ is strictly less than the last element in $d$, find the **first** element greater than it, and replace it with $a_i$.
    -   Explanation: If it were directly appended to the end, it would destroy the monotonicity of $d$; the replacement operation ensures that the ending element of each length is as small as possible, thereby preserving more possibilities for subsequent elements.
    -   Optimization: Since $d$ is monotonically non-decreasing, binary search can be used to directly find the insertion position, reducing the overall complexity to $O(n \log n)$ instead of $O(n^2)$ for brute-force searching.

If we also need to output the specific longest non-decreasing subsequence, we can maintain an additional array $d'_x$, which represents the position of the minimum ending element in non-decreasing subsequences of length $x$ (if there are multiple, any can be chosen). During maintenance, we only need to update $d'_x$ to $i$ when inserting element $a_i$ into $d_x$. Meanwhile, we record the optimal predecessor $p_i$ of $i$ as $d'_{x-1}$. Finally, starting from any maximum length state and backtracking along the predecessors $p_i$, the complete subsequence can be obtained.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        int n, a[MAXN], d[MAXN], di[MAXN], pre[MAXN], res[MAXN];

        int dp() {
          int ans = 0;
          for (int i = 1; i <= n; ++i) {
            int tmp = std::upper_bound(d, d + ans, a[i]) - d;
            pre[i] = tmp ? di[tmp - 1] : -1;
            d[tmp] = a[i];
            di[tmp] = i;
            if (tmp == ans) ++ans;
          }
          // Construct the subsequence.
          for (int k = ans, i = di[ans - 1]; k; --k) {
            res[k] = a[i];
            i = pre[i];
          }
          return ans;
        }
        ```
    
    === "Python"
        ```python
        n = 0
        a = [0] * MAXN
        d = [0] * MAXN
        di = [0] * MAXN
        pre = [0] * MAXN
        res = [0] * MAXN


        def dp():
            ans = 0
            for i in range(1, n + 1):
                tmp = bisect.bisect_right(d, a[i], 0, ans)
                pre[i] = di[tmp - 1] if tmp else -1
                d[tmp] = a[i]
                di[tmp] = i
                if tmp == ans:
                    ans += 1

            # Construct the subsequence
            k = ans
            i = di[ans - 1]
            while k:
                res[k] = a[i]
                i = pre[i]
                k -= 1

            return ans

        ```

The time complexity of this algorithm is $O(n \log n)$. The time complexity to output the answer is $O(\textit{ans})$.

???+ tip "Note"
    For the longest **strictly increasing** subsequence problem, similarly, we can let $d_i$ denote the minimum value of the ending element of all strictly increasing subsequences of length $i$.
    
    Note that in step 2, if $a_i \leq d_{len}$, since adjacent elements in a strictly increasing subsequence cannot be equal, we need to find the **first** element **not less than** $a_i$ in the $d$ sequence and replace it with $a_i$.
    
    In implementation (taking C++ as an example), the `upper_bound` function needs to be changed to `lower_bound`.

## References and Notes

-   [Detailed Explanation of $n \log n$ Algorithm for Longest Non-Decreasing Subsequence - lvmememe - Cnoblogs](https://www.cnblogs.com/itlqs/p/5743114.html)

[^ref1]: [Bitwise Operations for Longest Common Subsequence - -Wallace- - Cnoblogs](https://www.cnblogs.com/-Wallace-/p/bit-lcs.html)
