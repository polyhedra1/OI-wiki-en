author: sshwy

A balanced bracket sequence is defined as a string consisting only of `(` and `)` such that:

-   The empty string $\varepsilon$ is a balanced bracket sequence.
-   If $s$ is a balanced bracket sequence, then $(s)$ is also a balanced bracket sequence.
-   If $s$ and $t$ are both balanced bracket sequences, then $st$ is also a balanced bracket sequence.

For example, $(())()$ is a balanced bracket sequence, while $)()$ is not.

Sometimes there are multiple types of brackets, such as $[()]\{\}$. Such variants of bracket sequences have definitions similar to the simple bracket sequence.

This article will introduce classic problems related to bracket sequences.

Note: In English, the left bracket is generally called an opening bracket, and the right bracket is a closing bracket.

## Checking for Validity

The classic method to determine if $s$ is a balanced bracket sequence is using a greedy approach. This algorithm also applies to variants of bracket sequences.

We maintain a stack and consider each character for $i=1, 2, \ldots, |s|$:

-   If $s_i$ is a closing bracket, the stack is not empty, and the top element is the corresponding opening bracket for $s_i$, pop the top element.
-   If the above condition is not met, push $s_i$ onto the stack.

After traversing the entire string $s$, if the stack is empty, then $s$ is a balanced bracket sequence; otherwise, it is not. The time complexity is $O(n)$.

## Counting Balanced Bracket Sequences

Consider finding the number of balanced bracket sequences $f_n$ of length $2n$. Let us enumerate the position of the bracket that matches $s_1$, assuming it is at $2i+2$. This divides the entire sequence into two shorter balanced bracket sequences. Therefore:

$$
f_n=\sum_{i=0}^{n-1}f_if_{n-i-1}
$$

This is the recurrence relation for Catalan numbers. That is, $f_n=\frac{1}{n+1}\binom{2n}{n}$.

Of course, for counting variants of balanced bracket sequences, the method is similar. Assuming there are $k$ different types of brackets, then $f'_n=\frac{1}{n+1}\binom{2n}{n}k^n$.

## Lexicographical Successor

Given a balanced bracket sequence $s$, we want to find the next balanced bracket sequence in lexicographical order among all balanced bracket sequences of length $|s|$. In this problem, we consider the opening bracket to be lexicographically smaller than the closing bracket, and we do not consider variants of bracket sequences.

We need to find the largest $i$ such that $s_i$ is an opening bracket. Then, change it to a closing bracket and reconstruct the part $s[i+1, |s|]$. Additionally, $i$ must satisfy the condition that the number of opening brackets in $s[1, i-1]$ is **greater than** the number of closing brackets.

Suppose that after $s_i$ is changed to a closing bracket, there are $k$ more opening brackets than closing brackets in $s[1, i]$. Then we make the last $k$ characters of $s$ closing brackets, and fill $s[i+1, |s|-k]$ in the form of $((\dots(())\dots))$ because this filling results in the smallest lexicographical order.

The time complexity of this algorithm is $O(n)$.

??? note "Reference Implementation"
    ```cpp
    bool next_balanced_sequence(string& s) {
      int n = s.size();
      int depth = 0;
      for (int i = n - 1; i >= 0; i--) {
        if (s[i] == '(')
          depth--;
        else
          depth++;
    
        if (s[i] == '(' && depth > 0) {
          depth--;
          int open = (n - i - 1 - depth) / 2;
          int close = n - i - 1 - open;
          string next =
              s.substr(0, i) + ')' + string(open, '(') + string(close, ')');
          s.swap(next);
          return true;
        }
      }
      return false;
    }
    ```

## Lexicographical Rank

Given a balanced bracket sequence $s$, we want to find its lexicographical rank.

Consider finding the number of bracket sequences $p$ that are lexicographically smaller than $s$.

Suppose $p_i < s_i$ and $\forall 1 \le j < i, p_j = s_j$. Obviously, $p_i$ is an opening bracket and $s_i$ is a closing bracket. Enumerate $i$ (where $s_i$ is a closing bracket). Assuming there are $k$ more opening brackets than closing brackets in $p[1, i]$, we need to count the number of bracket sequences of length $|s|-i$ that have $k$ unmatched closing brackets and no unmatched opening brackets.

Let $f(i, j)$ denote the number of bracket sequences of length $i$ with $j$ unmatched closing brackets and no unmatched opening brackets.

By enumerating the first character of the bracket sequence, we can obtain the transition for $f$: $f(i, j) = f(i-1, j-1) + f(i-1, j+1)$. Initially, $f(0, 0) = 1$. In fact, $f$ is [OEIS - A053121](http://oeis.org/A053121).

Thus, we can calculate the lexicographical rank in $O(|s|^2)$.

The processing method for variant bracket sequences is similar, but we need to consider characters smaller than $s_i$ for each $s_i$ and calculate accordingly (in the algorithm above, because there are no characters smaller than an opening bracket, we only considered the case where $s_i$ is a closing bracket).

Additionally, using the $f$ array, we can also find the balanced bracket sequence with a given lexicographical rank $k$.

**This page is mainly translated from the blog post <http://e-maxx.ru/algo/bracket_sequences> and its English translation [Balanced bracket sequences](https://cp-algorithms.com/combinatorics/bracket_sequences.html). The Russian version is under the Public Domain + Leave a Link license; the English version is under the CC-BY-SA 4.0 license.**
