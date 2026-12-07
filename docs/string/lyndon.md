author: sshwy, StudyingFather, orzAtalod

## Definition

First, let us introduce the concept of Lyndon factorization.

Lyndon word: For a non-empty string $s$, if $s$ is strictly lexicographically smaller than all of its non-empty proper suffixes, we call $s$ a simple string, or a **Lyndon word**. To give some examples, `a`, `b`, `ab`, `aab`, `abb`, `ababb`, and `abcd` are all Lyndon words. A string $s$ is a Lyndon word if and only if its lexicographical order is strictly smaller than all of its nontrivial (nontrivial: non-empty and different from itself) cyclic shifts.

Lyndon factorization: The Lyndon factorization of a string $s$ is expressed as $s=w_1w_2\cdots w_k$, where each $w_i$ is a simple string, and their lexicographical orders are sorted in a non-increasing manner, i.e., $w_1\ge w_2\ge\cdots\ge w_k$. It can be shown that such a factorization always exists and is unique.

## Duval's Algorithm

### Explanation

Duval's algorithm can find the Lyndon factorization of a string in $O(n)$ time.

First, let us introduce another concept: if a string $t$ can be decomposed into the form $t=ww\cdots\overline{w}$, where $w$ is a Lyndon word, and $\overline{w}$ is a prefix of $w$ (where $\overline{w}$ can be an empty string), then $t$ is called a pre-simple string, or an approximate Lyndon word. A Lyndon word is also an approximate Lyndon word.

Duval's algorithm employs a greedy approach. During the algorithm, we divide the string $s$ into three parts, $s=s_1s_2s_3$, where the Lyndon factorization of $s_1$ has already been recorded; $s_2$ is an approximate Lyndon word; and $s_3$ is the unprocessed part.

### Algorithm Process

To describe it broadly, the algorithm repeatedly attempts to append the first character of $s_3$ to the end of $s_2$. If $s_2$ is no longer an approximate Lyndon word, we can cut off a prefix of $s_2$ (which is a Lyndon factor) and append it to the end of $s_1$.

The algorithm proceeds in detail as follows. Define a pointer $i$ pointing to the first character of $s_2$, so $i$ iterates from $1$ to $n$ (the length of the string). Inside the loop, define another pointer $j$ pointing to the first character of $s_3$, and a pointer $k$ pointing to the currently examined character in $s_2$ (meaning it corresponds to the character in the previous period of $s_2$ where $j$ would fall). To append $s[j]$ to the end of $s_2$, we need to compare $s[j]$ with $s[k]$:

1.  If $s[j]=s[k]$, appending $s[j]$ to the end of $s_2$ does not affect its pre-simplicity. Thus, we simply increment the pointers $j$ and $k$ (moving them to the next position).
2.  If $s[j]>s[k]$, then $s_2s[j]$ becomes a Lyndon word. Therefore, we increment pointer $j$ and reset $k$ to point to the first character of $s_2$, so that $s_2$ becomes a new Lyndon word with a repetition count of 1.
3.  If $s[j]<s[k]$, then $s_2s[j]$ is no longer an approximate Lyndon word. We must decompose a Lyndon substring out of $s_2$, whose length will be $j-k$, representing one of its periods. Then we update $s_2$ to be the remaining part after the decomposition and continue the loop (note that in this case we do not change the pointers $j$ and $k$) until the period is completely cut off. For the remaining part, we simply "rollback" the progress to the beginning of the remaining part.

### Implementation

The following code returns the Lyndon factorization of string $s$.

=== "C++"
    ```cpp
    // duval_algorithm
    vector<string> duval(string const& s) {
      int n = s.size(), i = 0;
      vector<string> factorization;
      while (i < n) {
        int j = i + 1, k = i;
        while (j < n && s[k] <= s[j]) {
          if (s[k] < s[j])
            k = i;
          else
            k++;
          j++;
        }
        while (i <= k) {
          factorization.push_back(s.substr(i, j - k));
          i += j - k;
        }
      }
      return factorization;
    }
    ```

=== "Python"
    ```python
    # duval_algorithm
    def duval(s):
        n, i = len(s), 0
        factorization = []
        while i < n:
            j, k = i + 1, i
            while j < n and s[k] <= s[j]:
                if s[k] < s[j]:
                    k = i
                else:
                    k += 1
                j += 1
            while i <= k:
                factorization.append(s[i : i + j - k])
                i += j - k
        return factorization
    ```

### Complexity Analysis

Next, we prove the complexity of this algorithm.

The outer loop runs at most $n$ times because $i$ increases in each iteration. The second inner loop is also $O(n)$ because it only records the Lyndon factorization scheme. Let us analyze the inner loop. It is easy to see that the Lyndon word found in each outer loop is longer than the remaining string being compared against. Therefore, the sum of the lengths of the remaining strings is less than $n$, meaning we run the inner loop at most $O(n)$ times in total. In fact, the total number of loop iterations does not exceed $4n-3$, resulting in a time complexity of $O(n)$.

## Finding the Smallest Cyclic Shift

For a string $s$ of length $n$, the smallest cyclic shift can be found using the above algorithm.

We construct the Lyndon factorization of the concatenated string $ss$, and then find a Lyndon word $t$ in this factorization such that its starting position is less than $n$ and its ending position is greater than or equal to $n$. Using the properties of Lyndon factorization, it can be easily proven that the first character of the substring $t$ is the first character of the smallest cyclic shift of $s$. That is, the string formed by taking $n$ characters starting from the beginning of $t$ gives the smallest cyclic shift of $s$.

Thus, during the factorization process, we simply record the starting position of the approximate Lyndon word at each step.

=== "C++"
    ```cpp
    // smallest_cyclic_string
    string min_cyclic_string(string s) {
      s += s;
      int n = s.size();
      int i = 0, ans = 0;
      while (i < n / 2) {
        ans = i;
        int j = i + 1, k = i;
        while (j < n && s[k] <= s[j]) {
          if (s[k] < s[j])
            k = i;
          else
            k++;
          j++;
        }
        while (i <= k) i += j - k;
      }
      return s.substr(ans, n / 2);
    }
    ```

=== "Python"
    ```python
    # smallest_cyclic_string
    def min_cyclic_string(s):
        s += s
        n = len(s)
        i, ans = 0, 0
        while i < n // 2:
            ans = i
            j, k = i + 1, i
            while j < n and s[k] <= s[j]:
                if s[k] < s[j]:
                    k = i
                else:
                    k += 1
                j += 1
            while i <= k:
                i += j - k
        return s[ans : ans + n // 2]
    ```

## Practice Problems

-   [UVa #719 - Glass Beads](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=660)

    **This page is primarily translated from the blog post [Декомпозиция Линдона. Алгоритм Дюваля. Нахождение наименьшего циклического сдвига](http://e-maxx.ru/algo/duval_algorithm) and its English translation [Lyndon factorization](https://cp-algorithms.com/string/lyndon_factorization.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
