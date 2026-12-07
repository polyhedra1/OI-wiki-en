author: LeoJacob, Marcythm, minghu6

Convention: String indexing starts from $0$.

## Definition

For a string $s$ of length $n$, the **Z-function** is defined as an array $z$ where $z[i]$ is the length of the longest common prefix (LCP) between $s$ and the suffix of $s$ starting at $i$ (i.e., $s[i,n-1]$). Specifically, $z[0] = 0$.

In English literature, the algorithm for computing this array is generally called the **Z Algorithm**, while in China it is often referred to as **Extended KMP** (exKMP).

This article introduces an algorithm to compute the Z-function in $O(n)$ time complexity along with various applications.

## Explanation

The following examples illustrate the Z-functions of different strings:

-   $z(\mathtt{aaaaa}) = [0, 4, 3, 2, 1]$
-   $z(\mathtt{aaabaab}) = [0, 2, 1, 0, 2, 1, 0]$
-   $z(\mathtt{abacaba}) = [0, 0, 1, 0, 3, 0, 1]$

## Naive Algorithm

The naive algorithm for the Z-function has a complexity of $O(n^2)$:

???+ note "Implementation"
    === "C++"
        ```cpp
        vector<int> z_function_trivial(string s) {
          int n = (int)s.length();
          vector<int> z(n);
          for (int i = 1; i < n; ++i)
            while (i + z[i] < n && s[z[i]] == s[i + z[i]]) ++z[i];
          return z;
        }
        ```
    
    === "Python"
        ```python
        def z_function_trivial(s):
            n = len(s)
            z = [0] * n
            for i in range(1, n):
                while i + z[i] < n and s[z[i]] == s[i + z[i]]:
                    z[i] += 1
            return z
        ```

## Linear Algorithm

Like algorithms introduced in most string-related topics, the key lies in applying the idea of automata to find state transition functions under restrictive conditions, allowing us to leverage previous states to accelerate the computation of new states.

In this algorithm, we compute the values of $z[i]$ sequentially from $1$ to $n-1$ ($z[0]=0$). When computing $z[i]$, we utilize the already computed values $z[0],\ldots,z[i-1]$.

For any index $i$, we call the interval $[i,i+z[i]-1]$ the **matching segment** of $i$, also known as the Z-box.

The algorithm maintains the matching segment with the rightmost endpoint, denoted as $[l,r]$. By definition, $s[l,r]$ is a prefix of $s$. When computing $z[i]$, we ensure that $l \le i$. Initially, $l = r = 0$.

When computing $z[i]$:

-   If $i \le r$, then according to the definition of $[l,r]$, we have $s[i,r] = s[i-l,r-l]$, and therefore $z[i] \ge \min(z[i-l], r-i+1)$. At this point:
    -   If $z[i-l] < r-i+1$, then $z[i] = z[i-l]$.
    -   Otherwise, $z[i-l] \ge r-i+1$. In this case, we set $z[i] = r-i+1$, and then naively compare the subsequent characters to expand $z[i]$ until no further expansion is possible.
-   If $i > r$, we directly use the naive algorithm, starting the comparison from $s[i]$ to compute $z[i]$ brute-force.
-   After computing $z[i]$, if $i+z[i]-1 > r$, we need to update $[l,r]$ by setting $l = i$ and $r = i+z[i]-1$.

You can visit [this website](https://personal.utdallas.edu/~besp/demo/John2010/z-algorithm.htm) to view a simulation of the Z-function computation.

### Implementation

=== "C++"
    ```cpp
    vector<int> z_function(string s) {
      int n = (int)s.length();
      vector<int> z(n);
      for (int i = 1, l = 0, r = 0; i < n; ++i) {
        if (i <= r && z[i - l] < r - i + 1) {
          z[i] = z[i - l];
        } else {
          z[i] = max(0, r - i + 1);
          while (i + z[i] < n && s[z[i]] == s[i + z[i]]) ++z[i];
        }
        if (i + z[i] - 1 > r) l = i, r = i + z[i] - 1;
      }
      return z;
    }
    ```

=== "Python"
    ```python
    def z_function(s):
        n = len(s)
        z = [0] * n
        l, r = 0, 0
        for i in range(1, n):
            if i <= r and z[i - l] < r - i + 1:
                z[i] = z[i - l]
            else:
                z[i] = max(0, r - i + 1)
                while i + z[i] < n and s[z[i]] == s[i + z[i]]:
                    z[i] += 1
            if i + z[i] - 1 > r:
                l = i
                r = i + z[i] - 1
        return z
    ```

## Complexity Analysis

For the inner `while` loop, each execution causes $r$ to move forward by at least $1$ position, and since $r \le n-1$, it will execute at most $n$ times in total.

The outer loop consists of a single linear traversal.

The total time complexity is $O(n)$.

## Applications

Let us now consider the applications of the Z-function in several specific scenarios.

These applications are largely similar to those of the [Prefix Function (KMP)](./kmp.md).

### Substring Matching

To avoid confusion, we call $t$ the **text** and $p$ the **pattern**. The problem presented is: find all occurrences of the pattern $p$ within the text $t$.

To solve this problem, we construct a new string $s = p + \diamond + t$, meaning we concatenate $p$ and $t$ with a special separator character $\diamond$ in between (we choose $\diamond$ such that it never appears in $p$ or $t$).

First, we compute the Z-function of $s$. Next, for any $i$ in the range $[0, |t| - 1]$, we consider the Z-function value $k = z[i + |p| + 1]$ corresponding to the suffix starting at $t[i]$ in $s$. If $k = |p|$, then we know an occurrence of $p$ exists at position $i$ in $t$; otherwise, no occurrence of $p$ is present at position $i$.

The time complexity (as well as space complexity) is $O(|t| + |p|)$.

### Number of Distinct Substrings

Given a string $s$ of length $n$, calculate the number of distinct substrings in $s$.

Consider an incremental approach: given the number of distinct substrings in the current string $s$, calculate the number of distinct substrings after appending a character to the end of $s$.

Let $k$ be the current number of distinct substrings in $s$. We append a new character $c$ to the end of $s$. Naturally, some new substrings ending with $c$ will appear (substrings ending with $c$ that have never appeared before).

Let $t$ be the reversed string of $s + c$ (the reversed string is formed by writing the characters of the original string in reverse order). Our task is to calculate how many prefixes of $t$ do not appear anywhere else in $t$. Consider computing the Z-function of $t$ and finding its maximum value $z_{\max}$. Then, the reverses of the prefixes of $t$ whose lengths are less than or equal to $z_{\max}$ are substrings ending with $c$ that have already appeared in $s$.

Therefore, the number of newly appeared substrings after adding character $c$ to $s$ is $|t| - z_{\max}$.

The algorithm time complexity is $O(n^2)$.

Note that using the same method, the number of distinct substrings after adding or deleting a character at either end (from the tail or the head) can be recomputed in $O(n)$ time.

### Period of a String

Given a string $s$ of length $n$, find its shortest period, i.e., find the shortest string $t$ such that $s$ can be formed by concatenating multiple copies of $t$.

Consider computing the Z-function of $s$. The length of its shortest period is the smallest divisor $i$ of $n$ such that $i + z[i] = n$.

The proof of this fact is identical to the proof used in the application of the [Prefix Function](./kmp.md).

## Practice Problems

-   [Luogu P5410 [Template] Extended KMP / exKMP (Z Function)](https://www.luogu.com.cn/problem/P5410)
-   [Luogu P7114 [NOIP2020] String Matching](https://www.luogu.com.cn/problem/P7114)
-   [Codeforces 126B Password](http://codeforces.com/problemset/problem/126/B)
-   [UVa #455 Periodic Strings](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=396)
-   [UVa #11022 String Factoring](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1963)
-   [UVa 11475 - Extend to Palindrome](http://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=2470)
-   [Codechef - Chef and Strings](https://www.codechef.com/problems/CHSTR)
-   [Codeforces - Prefixes and Suffixes](http://codeforces.com/problemset/problem/432/D)
-   [LeetCode 2223 - Sum of Scores of Built Strings](https://leetcode.com/problems/sum-of-scores-of-built-strings/)

**This page was translated mainly from the blog [Z-function and its calculation](http://e-maxx.ru/algo/z_function) and its English translation [Z-function and its calculation](https://cp-algorithms.com/string/z-function.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
