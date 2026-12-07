## Description

Given a string $s$ of length $n$, find all pairs $(i, j)$ such that the substring $s[i \dots j]$ is a palindrome. A string $t$ is a palindrome when $t = t_{\text{rev}}$ ($t_{\text{rev}}$ is the reversed string of $t$).

## Explanation

Obviously, in the worst case, there could be $O(n^2)$ palindromes, so at first glance, it seems that there is no linear-time algorithm for this problem.

However, information about palindromes can be expressed in **a more compact way**: for each position $i = 0 \dots n - 1$, we find the values $d_1[i]$ and $d_2[i]$. They represent the number of palindromes of odd length and even length centered at position $i$, respectively. Alternatively, they can also be viewed as the radius lengths of the longest palindromes centered at position $i$ (the radii $d_1[i]$ and $d_2[i]$ are the number of characters from position $i$ to the rightmost position of the palindrome, inclusive).

For example, the string $s = \mathtt{abababc}$ has three odd-length palindromes centered at $s[3] = b$, with the longest palindrome radius being $3$, i.e., $d_1[3] = 3$:

$$
a\ \overbrace{b\ a\ \underset{s_3}{b}\ a\ b}^{d_1[3]=3}\ c
$$

The string $s = \mathtt{cbaabd}$ has two even-length palindromes centered at $s[3] = a$, with the longest palindrome radius being $2$, i.e., $d_2[3] = 2$:

$$
c\ \overbrace{b\ a\ \underset{s_3}{a}\ b}^{d_2[3]=2}\ d
$$

Therefore, the key idea is that if we have a palindrome of length $l$ centered at some position $i$, then we also have palindromes of lengths $l - 2$, $l - 4$, and so on centered at $i$. Thus, the two arrays $d_1[i]$ and $d_2[i]$ are sufficient to represent the information of all sub-palindromes in the string.

A surprising fact is that there exists an algorithm that is both linear in complexity and sufficiently simple to compute these two "palindrome property arrays" $d_1[]$ and $d_2[]$. In this article, we will describe this algorithm in detail.

## Solution

In general, this problem has multiple solutions: using string hashing, the problem can be solved in $O(n \log n)$ time; while using suffix arrays and fast LCA, it can be solved in $O(n)$ time.

However, the algorithm described here is **overwhelmingly** simple, and has smaller constants in both time and space complexity. The algorithm was proposed by **Glenn K. Manacher** in 1975.

## Naive Algorithm

To avoid ambiguity in later discussions, let us specify what the "naive algorithm" is.

The algorithm works as follows: for each center position $i$, after comparing a pair of corresponding characters, the algorithm attempts to increase the answer by $1$ as long as possible.

This algorithm is slow: it can only compute the answer in $O(n^2)$ time.

The implementation of this naive algorithm is as follows:

???+ note "Implementation"
    === "C++"
        ```cpp
        vector<int> d1(n), d2(n);
        for (int i = 0; i < n; i++) {
          d1[i] = 1;
          while (0 <= i - d1[i] && i + d1[i] < n && s[i - d1[i]] == s[i + d1[i]]) {
            d1[i]++;
          }
        
          d2[i] = 0;
          while (0 <= i - d2[i] - 1 && i + d2[i] < n &&
                 s[i - d2[i] - 1] == s[i + d2[i]]) {
            d2[i]++;
          }
        }
        ```
    
    === "Python"
        ```python
        d1 = [0] * n
        d2 = [0] * n
        for i in range(0, n):
            d1[i] = 1
            while 0 <= i - d1[i] and i + d1[i] < n and s[i - d1[i]] == s[i + d1[i]]:
                d1[i] += 1
        
            d2[i] = 0
            while 0 <= i - d2[i] - 1 and i + d2[i] < n and s[i - d2[i] - 1] == s[i + d2[i]]:
                d2[i] += 1
        ```

## Manacher's Algorithm

Here we only introduce the algorithm for finding all odd-length sub-palindromes, i.e., computing only $d_1[]$; the algorithm for finding all even-length sub-palindromes (i.e., computing the array $d_2[]$) requires only minor modifications based on this.

For fast computation, we maintain the **boundaries $[l, r]$** of the rightmost sub-palindrome found so far (i.e., the palindrome with the maximum $r$ value, where $l$ and $r$ are the left and right boundary positions of the palindrome, respectively). Initially, we set $l = 0$ and $r = -1$ ($-1$ needs to be distinguished from reverse index positions; it can be any negative number here, just for convenience at the start of the loop).

### Algorithm

Now assume we want to compute $d_1[i]$ for the next $i$, while all previous values in $d_1[]$ have already been computed. We will compute it in the following way:

-   If $i$ lies outside the current sub-palindrome, i.e., $i > r$, then we invoke the naive algorithm.

    Thus, we will continuously increment $d_1[i]$ while checking at each step whether the current substring $[i - d_1[i] \dots i + d_1[i]]$ ($d_1[i]$ denotes the radius length, same below) is a palindrome. The algorithm stops if we find the first mismatch in corresponding characters or hit the boundaries of $s$. In either case, we have finished computing $d_1[i]$. Afterwards, we must remember to update $(l, r)$.

-   Now consider the case where $i \le r$. We will try to extract some information from the previously computed values of $d_1[]$. First, we reflect position $i$ within the sub-palindrome $(l, r)$, giving us $j = l + (r - i)$. Now we examine the value $d_1[j]$. Because position $j$ is symmetric to position $i$, we can **almost always** set $d_1[i] = d_1[j]$. An illustration of this idea is as follows (we can think of the palindrome centered at $j$ as being "copied" to the position centered at $i$):

    $$
    \ldots\
    \overbrace{
        s_l\ \ldots\
        \underbrace{
            s_{j-d_1[j]+1}\ \ldots\ s_j\ \ldots\ s_{j+d_1[j]-1}
        }_\text{palindrome}\
        \ldots\
        \underbrace{
            s_{i-d_1[j]+1}\ \ldots\ s_i\ \ldots\ s_{i+d_1[j]-1}
        }_\text{palindrome}\
        \ldots\ s_r
    }^\text{palindrome}\
    \ldots
    $$

    However, there is a **tricky case** that needs to be handled correctly: when the "inner" palindrome reaches or exceeds the boundary of the "outer" palindrome, i.e., $j - d_1[j] + 1 \le l$ (or equivalently, $i + d_1[j] - 1 \ge r$). Because symmetry outside the "outer" palindrome is not guaranteed, setting $d_1[i] = d_1[j]$ directly would be incorrect: we do not have enough information to assert that the palindrome at position $i$ has the same length.

    In fact, to handle this case correctly, we should "truncate" the palindrome length, i.e., set $d_1[i] = r - i + 1$. After that, we will run the naive algorithm to try to increase the value of $d_1[i]$ as much as possible.

    An illustration of this case is as follows (the palindrome centered at $j$ has been truncated to fit inside the "outer" palindrome):

    $$
    \ldots\
    \overbrace{
        \underbrace{
            s_l\ \ldots\ s_j\ \ldots\ s_{j+(j-l)}
        }_\text{palindrome}\
        \ldots\
        \underbrace{
            s_{i-(r-i)}\ \ldots\ s_i\ \ldots\ s_r
        }_\text{palindrome}
    }^\text{palindrome}\
    \underbrace{
        \ldots \ldots \ldots \ldots \ldots
    }_\text{try moving here}
    $$

    This illustration shows that although the palindrome centered at $j$ may be longer and extend beyond the "outer" palindrome, at position $i$ we can only utilize the part that falls entirely within the "outer" palindrome. However, the answer for position $i$ might be even larger than this value, so next we will run the naive algorithm to try to extend it beyond the "outer" palindrome, into the region marked as "try moving here".

Finally, it is still necessary to remember to update the values $(l, r)$ after computing each $d_1[i]$.

At the same time, let us repeat: the algorithm for computing the even-length palindrome array $d_2[]$ is very similar to the algorithm for computing the odd-length palindrome array $d_1[]$ described above.

## Complexity of Manacher's Algorithm

Since we always run the naive algorithm when computing the answer for a specific position, it is not immediately obvious at first glance that the time complexity of the algorithm is linear.

However, a more careful analysis shows that the algorithm has linear complexity. Here we note that [the algorithm for computing the Z-function](./z-func.md) is quite similar to this algorithm and also has linear time complexity.

In fact, observing that each iteration of the naive algorithm increases $r$ by $1$, and $r$ never decreases during the execution of the algorithm, it follows that the naive algorithm requires a total of only $O(n)$ iterations.

The other parts of Manacher's algorithm are clearly also linear, so the total complexity is $O(n)$.

## Implementation of Manacher's Algorithm

### Case-by-Case Approach

To compute $d_1[]$, we have the following code:

=== "C++"
    ```cpp
    vector<int> d1(n);
    for (int i = 0, l = 0, r = -1; i < n; i++) {
      int k = (i > r) ? 1 : min(d1[l + r - i], r - i + 1);
      while (0 <= i - k && i + k < n && s[i - k] == s[i + k]) {
        k++;
      }
      d1[i] = k--;
      if (i + k > r) {
        l = i - k;
        r = i + k;
      }
    }
    ```

=== "Python"
    ```python
    d1 = [0] * n
    l, r = 0, -1
    for i in range(0, n):
        k = 1 if i > r else min(d1[l + r - i], r - i + 1)
        while 0 <= i - k and i + k < n and s[i - k] == s[i + k]:
            k += 1
        d1[i] = k
        k -= 1
        if i + k > r:
            l = i - k
            r = i + k
    ```

The code for computing $d_2[]$ is very similar, but differs slightly in arithmetic expressions:

=== "C++"
    ```cpp
    vector<int> d2(n);
    for (int i = 0, l = 0, r = -1; i < n; i++) {
      int k = (i > r) ? 0 : min(d2[l + r - i + 1], r - i + 1);
      while (0 <= i - k - 1 && i + k < n && s[i - k - 1] == s[i + k]) {
        k++;
      }
      d2[i] = k--;
      if (i + k > r) {
        l = i - k - 1;
        r = i + k;
      }
    }
    ```

=== "Python"
    ```python
    d2 = [0] * n
    l, r = 0, -1
    for i in range(0, n):
        k = 0 if i > r else min(d2[l + r - i + 1], r - i + 1)
        while 0 <= i - k - 1 and i + k < n and s[i - k - 1] == s[i + k]:
            k += 1
        d2[i] = k
        k -= 1
        if i + k > r:
            l = i - k - 1
            r = i + k
    ```

### Unified Approach

Although we considered the computation of $d_1[]$ and $d_2[]$ separately during the explanation and implementations above, in fact, we can unify both computations into the computation of $d_1[]$ using a single trick.

Given a string $s$ of length $n$, we insert separator characters $\#$ into its $n + 1$ gaps, thereby constructing a string $s'$ of length $2n + 1$. For example, for the string $s = \mathtt{abababc}$, the corresponding $s'$ is $s' = \mathtt{\#a\#b\#a\#b\#a\#b\#c\#}$.

The $\#$ characters between letters actually represent the "gaps" in $s$. The $\#$ characters at both ends are for implementation convenience.

Notice that after computing $d_1[]$ for $s'$, for any position $i$, the longest sub-palindrome described by $d_1[i]$ must end with a $\#$ (if it ended with a letter, since letters must have a $\#$ on both sides, it could be extended outward by one to get a longer one). Therefore, for a maximal sub-palindrome centered at a letter in $s$ of length $m + 1$, it corresponds to a maximal sub-palindrome in $s'$ centered at the corresponding letter of length $2m + 3$; whereas for a maximal sub-palindrome centered at a gap in $s$ of length $m$, it corresponds to a maximal sub-palindrome in $s'$ centered at the corresponding $\#$ representing the gap, of length $2m + 1$ (in both cases $m$ is even, but whether this property holds does not affect the conclusion). Combining the above observations and a little arithmetic, it is easy to see that in $s'$, $d_1[i]$ represents **one plus the total length** of the maximal sub-palindrome in $s$ centered at the corresponding position.

The above conclusion establishes the relationship between $d_1[]$ of $s'$ and $d_1[]$ and $d_2[]$ of $s$.

Since this unified approach essentially boils down to finding $d_1[]$ of $s'$, once $s'$ is obtained, the code is identical to computing $d_1[]$ as shown in the previous section.

## Practice Problems

-   [UVa #11475 "Extend to Palindrome"](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2470)
-   [Luogu P4555 "Longest Bipalindromic Substring" (National Training Team)](https://www.luogu.com.cn/problem/P4555)
-   [CF1326D2. Labyrinth](https://codeforces.com/contest/1326/problem/D2)

**This page is mainly translated from the blog post [Нахождение всех подпалиндромов](http://e-maxx.ru/algo/palindromes_count) and its English translation [Finding all sub-palindromes in $O(N)$](https://cp-algorithms.com/string/manacher.html). The copyright license of the Russian version is Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
