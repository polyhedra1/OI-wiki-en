author: Ir1d, LeoJacob, Xeonacid, greyqz, StudyingFather, Marcythm, minghu6, Backl1ght

## String Prefix and Suffix Definitions

For the definitions of string prefixes, proper prefixes, suffixes, and proper suffixes, see [String Basics](./basic.md).

## Prefix Function

### Definition

Given a string $s$ of length $n$, its **prefix function** is defined as an array $\pi$ of length $n$, where $\pi[i]$ is defined as:

1. If the substring $s[0\dots i]$ has a pair of equal proper prefix and proper suffix: $s[0\dots k-1]$ and $s[i - (k - 1) \dots i]$, then $\pi[i]$ is the length of this equal proper prefix (or proper suffix, since they are equal), which means $\pi[i]=k$;
2. If there is more than one such pair, $\pi[i]$ is the length of the longest pair;
3. If there are no such pairs, $\pi[i]=0$.

In short, $\pi[i]$ is the length of the longest proper prefix of the substring $s[0\dots i]$ that is also a suffix of this substring.

Expressed in mathematical language:

$$
\pi[i] = \max_{k = 0 \dots i}\{k: s[0 \dots k - 1] = s[i - (k - 1) \dots i]\}
$$

In particular, we define $\pi[0]=0$.

### Algorithm

For example, for the string `abcabcd`:

$\pi[0]=0$, because `a` has no proper prefix and proper suffix, so by definition it is 0.

$\pi[1]=0$, because `ab` has no equal proper prefix and proper suffix.

$\pi[2]=0$, because `abc` has no equal proper prefix and proper suffix.

$\pi[3]=1$, because `abca` has only one pair of equal proper prefix and proper suffix: `a`, with length 1.

$\pi[4]=2$, because `abcab` has only one pair of equal proper prefix and proper suffix: `ab`, with length 2.

$\pi[5]=3$, because `abcabc` has only one pair of equal proper prefix and proper suffix: `abc`, with length 3.

$\pi[6]=0$, because `abcabcd` has no equal proper prefix and proper suffix.

Similarly, we can calculate the prefix function of the string `aabaaab` as $[0, 1, 0, 1, 2, 2, 3]$.

## Naive Algorithm for Computing the Prefix Function

### Algorithm

An algorithm that computes the prefix function directly according to the definition:

- Compute the values of the prefix function $\pi[i]$ in a loop from $i = 1$ to $n - 1$ (assigning $0$ to $\pi[0]$).
- To compute the current prefix function value $\pi[i]$, we let a variable $j$ try all possible lengths starting from the maximum possible proper prefix length $i$.
- If the proper prefix and proper suffix of the current length are equal, then this length is $\pi[i]$. Otherwise, decrement $j$ by 1 and continue matching until $j = 0$.
- If $j = 0$ and still no match is found, set $\pi[i] = 0$ and move on to the next index $i + 1$.

???+ note "Implementation"
    The specific implementation is as follows:
    
    === "C++"
        ```cpp
        // Note:
        // string substr (size_t pos = 0, size_t len = npos) const;
        vector<int> prefix_function(string s) {
          int n = (int)s.length();
          vector<int> pi(n);
          for (int i = 1; i < n; i++)
            for (int j = i; j >= 0; j--)
              if (s.substr(0, j) == s.substr(i - j + 1, j)) {
                pi[i] = j;
                break;
              }
          return pi;
        }
        ```
    
    === "Python"
        ```python
        def prefix_function(s):
            n = len(s)
            pi = [0] * n
            for i in range(1, n):
                for j in range(i, -1, -1):
                    if s[0:j] == s[i - j + 1 : i + 1]:
                        pi[i] = j
                        break
            return pi
        ```
    
    === "Java"
        ```java
        static int[] prefix_function(String s) {
            int n = s.length();
            int[] pi = new int[n];
            for (int i = 1; i < n; i++) {
                for (int j = i; j >= 0; j--) {
                    if (s.substring(0, j).equals(s.substring(i - j + 1, i + 1))) {
                        pi[i] = j;
                        break;
                    }
                }
            }
            return pi;
        }
        ```

It is clear that the time complexity of this algorithm is $O(n^3)$, which leaves significant room for improvement.

## Efficient Algorithm for Computing the Prefix Function

### First Optimization

The first crucial observation is that **adjacent prefix function values increase by at most $1$**.

As shown in the figure below, we can reason as follows: when choosing the largest possible $\pi[i+1]$, it necessarily requires the newly added character $s[i+1]$ to also match its corresponding character, i.e., $s[i+1]=s[\pi[i]]$, in which case $\pi[i+1] = \pi[i]+1$.

$$
\underbrace{\overbrace{s_0 ~ s_1 ~ s_2}^{\pi[i] = 3} ~ s_3}_{\pi[i+1] = 4} ~ \dots ~ \underbrace{\overbrace{s_{i-2} ~ s_{i-1} ~ s_{i}}^{\pi[i] = 3} ~ s_{i+1}}_{\pi[i+1] = 4}
$$

Therefore, when moving to the next position, the value of the prefix function will either increase by one, remain unchanged, or decrease.

???+ note "Implementation"
    The improved algorithm at this stage is:
    
    === "C++"
        ```cpp
        vector<int> prefix_function(string s) {
          int n = (int)s.length();
          vector<int> pi(n);
          for (int i = 1; i < n; i++)
            for (int j = pi[i - 1] + 1; j >= 0; j--)  // improved: j=i => j=pi[i-1]+1
              if (s.substr(0, j) == s.substr(i - j + 1, j)) {
                pi[i] = j;
                break;
              }
          return pi;
        }
        ```
    
    === "Python"
        ```python
        def prefix_function(s):
            n = len(s)
            pi = [0] * n
            for i in range(1, n):
                for j in range(pi[i - 1] + 1, -1, -1):
                    if s[0:j] == s[i - j + 1 : i + 1]:
                        pi[i] = j
                        break
            return pi
        ```
    
    === "Java"
        ```java
        static int[] prefix_function(String s) {
            int n = s.length();
            int[] pi = new int[n];
            for (int i = 1; i < n; i++) {
                for (int j = pi[i - 1] + 1; j >= 0; j--) {
                    if (s.substring(0, j).equals(s.substring(i - j + 1, i + 1))) {
                        pi[i] = j;
                        break;
                    }
                }
            }
            return pi;
        }
        ```

In this preliminary improved algorithm, when computing each $\pi[i]$, the best case is that a match is completed on the very first string comparison, which means the base number of string comparisons is $n-1$.

Due to the constraint imposed by `j = pi[i-1]+1` (`pi[0]=0`) on the maximum number of string comparisons, we can see that the upper bound for the number of string comparisons accumulates $1$ only in the best case, while each string comparison exceeding one consumes the growth headroom for subsequent operations.

From this, we can deduce the worst-case scenario for string comparisons: at least $1$ string comparison consumption and at most $n-2$ comparison accumulations, resulting in $n-1 + n-2 = 2n-3$ string comparisons.

It can be seen that after this optimization, computing the prefix function requires only $O(n)$ string comparisons, reducing the total complexity to $O(n^2)$.

### Second Optimization

In the first optimization, we discussed the best case when computing $\pi[i+1]$: $s[i+1]=s[\pi[i]]$, where $\pi[i+1] = \pi[i]+1$. Now let us take this train of thought a step further: how to transition when $s[i+1] \neq s[\pi[i]]$.

![](images/prefix_str_1.svg)

As shown in the figure above, upon a mismatch, we want to find the second largest length $j$ for the substring $s[0\dots i]$ (strictly less than $\pi[i]$) such that the prefix property at position $i$ is still maintained, i.e., $s[0 \dots j - 1] = s[i - j + 1 \dots i]$:

$$
\overbrace{\underbrace{s_0 ~ s_1}_j ~ s_2 ~ s_3}^{\pi[i]} ~ \dots ~ \overbrace{s_{i-3} ~ s_{i-2} ~ \underbrace{s_{i-1} ~ s_{i}}_j}^{\pi[i]} ~ s_{i+1}
$$

If we find such a length $j$, we only need to compare $s[i + 1]$ and $s[j]$ again. If they are equal, then $\pi[i + 1] = j + 1$. Otherwise, we need to find the second largest length $j^{(2)}$ for the substring $s[0\dots i]$ that is strictly less than $j$ and maintains the prefix property, and so on, until $j = 0$. If $s[i + 1] \neq s[0]$, then $\pi[i + 1] = 0$. The diagram for the second comparison is shown below:

![](images/prefix_str_2.svg)

Observing the figure above, we can find that because $s[0\dots \pi[i]-1] = s[i-\pi[i]+1\dots i]$, for the second length $j$ of $s[0\dots i]$, it has the following property:

$$
s[0 \dots j - 1] = s[i - j + 1 \dots i]= s[\pi[i]-j\dots \pi[i]-1]
$$

The schematic diagram of this formula is shown below:

![](images/prefix_str_3.svg)

That is to say, $j$ is equivalent to the prefix function value of the substring $s[\pi[i]-1]$, corresponding to the lower half of the above figure, i.e., $j=\pi[\pi[i]-1]$. Similarly, the second length smaller than $j$ is equivalent to the prefix function value of $s[j-1]$, which is $j^{(2)}=\pi[j-1]$.

Obviously, we can obtain a state transition equation for $j$: $j^{(n)}=\pi[j^{(n-1)}-1], \ \ (j^{(n-1)}>0)$

### Final Algorithm

Ultimately, we can construct an algorithm that requires no string comparisons and takes only $O(n)$ operations.

Moreover, the implementation of this algorithm is unexpectedly short and intuitive:

???+ note "Implementation"
    === "C++"
        ```cpp
        vector<int> prefix_function(string s) {
          int n = (int)s.length();
          vector<int> pi(n);
          for (int i = 1; i < n; i++) {
            int j = pi[i - 1];
            while (j > 0 && s[i] != s[j]) j = pi[j - 1];
            if (s[i] == s[j]) j++;
            pi[i] = j;
          }
          return pi;
        }
        ```
    
    === "Python"
        ```python
        def prefix_function(s):
            n = len(s)
            pi = [0] * n
            for i in range(1, n):
                j = pi[i - 1]
                while j > 0 and s[i] != s[j]:
                    j = pi[j - 1]
                if s[i] == s[j]:
                    j += 1
                pi[i] = j
            return pi
        ```
    
    === "Java"
        ```java
        static int[] prefix_function(String s) {
            int n = s.length();
            int[] pi = new int[n];
            for (int i = 1; i < n; i++) {
                int j = pi[i - 1];
                while (j > 0 && s.charAt(i) != s.charAt(j)) {
                    j = pi[j - 1];
                }
                if (s.charAt(i) == s.charAt(j)) {
                    j++;
                }
                pi[i] = j;
            }
            return pi;
        }
        ```

This is an **online** algorithm, meaning it processes data as it arrives—for example, you can read the string character by character and immediately process them to compute the prefix function value for each character. The algorithm still needs to store the string itself and the previously computed prefix function values, but if we already know the maximum possible value $M$ of the prefix function for the string in advance, we only need to store the first $M + 1$ characters of the string and their corresponding prefix function values.

## Applications

### Substring Search in a String: The Knuth–Morris–Pratt Algorithm

This algorithm was published jointly by Knuth, Pratt, and Morris in 1977 [^kmp]. This task is a classic application of the prefix function.

#### Algorithm

Given a text $t$ and a string $s$, we try to find and display all occurrences of $s$ in $t$.

For simplicity, let $n$ denote the length of string $s$, and $m$ denote the length of text $t$.

We construct a string $s + \# + t$, where $\#$ is a separator that appears neither in $s$ nor in $t$. Next, we compute the prefix function for this string. Now let's consider the meaning of the remaining prefix function values after removing the first $n + 1$ values (i.e., those belonging to string $s$ and the separator). By definition, $\pi[i]$ is the length of the longest proper substring ending at $i$ that is also a prefix. Specifically in our case, its value is the length of the longest substring ending at $i$ that matches a prefix of $s$. Due to the presence of the separator, this length cannot exceed $n$. If the equality $\pi[i] = n$ holds, it means $s$ appears completely at this position (i.e., its right endpoint is located at position $i$). Note that the index of this position is relative to the string $s + \# + t$.

Therefore, if $\pi[i] = n$ holds at some position $i$, then the string $s$ appears in the string $t$ at index $i - (n - 1) - (n + 1) = i - 2n$. The diagram below illustrates the indexing.

![](./images/strstr_kmp_indices.svg)

As already mentioned in the computation of the prefix function, if we know that the values of the prefix function never exceed a certain specific value, we do not need to store the entire string and the entire prefix function, but only a prefix of both. In our case, this means we only need to store the string $s + \#$ and its corresponding prefix function values. We can read one character of string $t$ at a time and compute the prefix function value for the current position.

Therefore, the Knuth–Morris–Pratt algorithm (KMP algorithm for short) solves this problem in $O(n + m)$ time and $O(n)$ memory.

???+ note "Implementation"
    === "C++"
        ```cpp
        vector<int> find_occurrences(string text, string pattern) {
          string cur = pattern + '#' + text;
          int sz1 = text.size(), sz2 = pattern.size();
          vector<int> v;
          vector<int> lps = prefix_function(cur);
          for (int i = 2 * sz2; i <= sz1 + sz2; i++) {
            if (lps[i] == sz2) v.push_back(i - 2 * sz2);
          }
          return v;
        }
        ```
    
    === "Python"
        ```python
        def find_occurrences(t, s):
            cur = s + "#" + t
            sz1, sz2 = len(t), len(s)
            ret = []
            lps = prefix_function(cur)
            for i in range(2 * sz2, sz1 + sz2 + 1):
                if lps[i] == sz2:
                    ret.append(i - 2 * sz2)
            return ret
        ```
    
    === "Java"
        ```java
        static List<Integer> find_occurrences(String text, String pattern) {
            String cur = pattern + '#' + text;
            int sz1 = text.length(), sz2 = pattern.length();
            List<Integer> v = new ArrayList<>();
            int[] lps = prefix_function(cur);
            for (int i = 2 * sz2; i <= sz1 + sz2; i++) {
                if (lps[i] == sz2) {
                    v.add(i - 2 * sz2);
                }
            }
            return v;
        }
        ```

### Period of a String

For a string $s$ and $0 < p \le |s|$, if $s[i] = s[i+p]$ holds for all $i \in [0, |s| - p - 1]$, then $p$ is called a period of $s$.

For a string $s$ and $0 \le r < |s|$, if the prefix of $s$ of length $r$ and the suffix of $s$ of length $r$ are equal, then the prefix of length $r$ is called a border of $s$.

From the fact that $s$ has a border of length $r$, we can deduce that $|s|-r$ is a period of $s$.

According to the definition of the prefix function, we can obtain all border lengths of $s$, namely $\pi[n-1], \pi[\pi[n-1]-1], \ldots$. [^ref1]

Therefore, using the prefix function, all periods of $s$ can be calculated in $O(n)$ time. Among them, since $\pi[n-1]$ is the length of the longest border of $s$, $n - \pi[n-1]$ is the minimum period of $s$.

### Counting the Occurrences of Each Prefix

In this section, we will discuss two problems simultaneously. Given a string $s$ of length $n$, in the first variant of the problem we want to count the occurrences of each prefix $s[0 \dots i]$ in the same string $s$, and in the second variant we want to count the occurrences of each prefix $s[0 \dots i]$ in another given string $t$.

Let us solve the first problem first. Consider the prefix function value $\pi[i]$ at position $i$. By definition, this means that a prefix of string $s$ of length $\pi[i]$ appears at position $i$ ending at $i$, and there is no longer prefix satisfying the aforementioned definition. At the same time, shorter prefixes may end at this position. It is easy to see that we have encountered a question already answered when computing the prefix function: given a prefix of length $j$ which is also a suffix ending at $i$, what is the next smaller prefix length $k < j$ that is also a suffix ending at $i$? Thus, ending at position $i$, there is a prefix of length $\pi[i]$, a prefix of length $\pi[\pi[i] - 1]$, a prefix of length $\pi[\pi[\pi[i] - 1] - 1]$, and so on, until the length becomes $0$. Therefore, we can compute the answer in the following way.

???+ note "Implementation"
    === "C++"
        ```cpp
        vector<int> ans(n + 1);
        for (int i = 0; i < n; i++) ans[pi[i]]++;
        for (int i = n - 1; i > 0; i--) ans[pi[i - 1]] += ans[i];
        for (int i = 0; i <= n; i++) ans[i]++;
        ```
    
    === "Python"
        ```python
        ans = [0] * (n + 1)
        for i in range(0, n):
            ans[pi[i]] += 1
        for i in range(n - 1, 0, -1):
            ans[pi[i - 1]] += ans[i]
        for i in range(0, n + 1):
            ans[i] += 1
        ```

#### Explanation

In the code above, we first count how many times each prefix function value appears in the array $\pi$, and then calculate the final answer: if we know that the prefix of length $i$ appears $\text{ans}[i]$ times, this value must be added to the occurrence count of its longest proper substring that is both a prefix and a suffix. Finally, to account for the original prefixes, we add $1$ to each result.

Now consider the second problem. We apply the technique from Knuth–Morris–Pratt: construct a string $s + \# + t$ and compute its prefix function. The only difference from the first problem is that we only care about the prefix function values related to the string $t$, i.e., $\pi[i]$ for $i \ge n + 1$. Having these values, we can apply the same algorithm as in the first problem to solve it.

### Number of Distinct Substrings in a String

Given a string $s$ of length $n$, we want to calculate the number of its distinct substrings.

We will solve this problem iteratively. In other words, given the number of distinct substrings of the current string, we want to find a way to recalculate this number after appending a character to the end of $s$.

Let $k$ be the current number of distinct substrings of $s$. We append a new character $c$ to $s$. Obviously, some new substrings will end with the character $c$. We want to count those substrings ending with this character that we have not encountered before.

Construct the string $t = s + c$ and reverse it to get the string $t^{\sim}$. Now our task becomes counting how many prefixes of $t^{\sim}$ do not appear anywhere else in $t^{\sim}$. If we compute the maximum prefix function value $\pi_{\max}$ of $t^{\sim}$, the length of the longest prefix that appears in $s$ is $\pi_{\max}$. Naturally, all shorter prefixes have also appeared.

Therefore, the number of newly appeared substrings after adding a new character is $|s| + 1 - \pi_{\max}$.

Thus, for each added character, we can calculate the number of new substrings in $O(n)$ time, resulting in a final time complexity of $O(n^2)$.

It is worth noting that we can also recalculate the number of distinct substrings when prepending a character, or removing a character from either the tail or the head.

### String Compression

Given a string $s$ of length $n$, we want to find its shortest "compressed" representation, meaning we want to find the shortest string $t$ such that $s$ can be formed by concatenating one or more copies of $t$.

Obviously, we only need to find the length of $t$. Knowing this length, the answer to the problem is simply the prefix of $s$ of that length.

Let us compute the prefix function of $s$. Using the last value of this function, $\pi[n - 1]$, we define $k = n - \pi[n - 1]$. We will prove that if $k$ divides $n$, then $k$ is the answer; otherwise, no valid compression exists, so the answer is $n$.

Assume $n$ is divisible by $k$. Then the string can be divided into several blocks of length $k$. According to the definition of the prefix function, the prefix of the string of length $n - k$ is equal to its suffix. But this means the last block is equal to the second-to-last block, and the second-to-last block is equal to the third-to-last block, and so on. As a result, all blocks are equal, so we can compress the string $s$ to length $k$.

???+ note "Proof"
    Indeed, we still need to prove that this value is the optimal solution. In fact, if there is a compressed representation smaller than $k$, then the last value of the prefix function $\pi[n - 1]$ must be greater than $n - k$. Therefore, $k$ is the answer.
    
    Now suppose $n$ is not divisible by $k$, and we will prove by contradiction that this implies the answer is $n$ [^1]. Assume its minimum compression representation $r$ has length $p$ ($p$ divides $n$), and the string $s$ is divided into $n / p \ge 2$ blocks. Then the last value of the prefix function $\pi[n - 1]$ must be greater than $n - p$ (if it were equal, then $n$ would be divisible by $k$), which means the suffix it represents will partially overlap the first block. Now consider the second block of the string. This block has two interpretations: the first is $r_0 r_1 \dots r_{p - 1}$, and the second is $r_{p - k} r_{p - k + 1} \dots r_{p - 1} r_0 r_1 \dots r_{p - k - 1}$. Since both interpretations correspond to the same string, we obtain a system of $p$ equations, which can be simplified as $r_{(i + k) \bmod p} = r_{i \bmod p}$, where $\cdot \bmod p$ denotes the least non-negative residue modulo $p$.
    
    $$
    \begin{gathered}
    \overbrace{r_0 ~ r_1 ~ r_2 ~ r_3 ~ r_4 ~ r_5}^p ~ \overbrace{r_0 ~ r_1 ~ r_2 ~ r_3 ~ r_4 r_5}^p \\
    r_0 ~ r_1 ~ r_2 ~ r_3 ~ \underbrace{\overbrace{r_0 ~ r_1 ~ r_2 ~ r_3 ~ r_4 ~ r_5}^p ~ r_0 ~ r_1}_{\pi[11] = 8}
    \end{gathered}
    $$
    
    According to the Extended Euclidean Algorithm, we can obtain a set of $x$ and $y$ such that $xk + yp = \gcd(k, p)$. By appropriately combining this with the identity $pk - kp = 0$, we can obtain a set of $x' > 0$ and $y' < 0$ such that $x'k + y'p = \gcd(k, p)$. This means that by repeatedly applying the equations in the aforementioned system, we can derive a new system of equations $r_{(i + \gcd(k, p)) \bmod p} = r_{i \bmod p}$.
    
    Since $\gcd(k, p)$ divides $p$, this means $\gcd(k, p)$ is a period of $r$. And because $\pi[n - 1] > n - p$, we have $n - \pi[n - 1] = k < p$, so $\gcd(k, p)$ is a period of $r$ that is strictly smaller than $p$. Therefore, the string $s$ has a compressed representation of length $\gcd(k, p) < p$, which contradicts the minimality of $p$.
    
    In summary, there is no compressed representation of length smaller than $k$, so the answer is $k$.

[^1]: This proof appears to be flawed in both the Russian and English versions. The proof in this article was added by the author independently.

### Building an Automaton from the Prefix Function

Let us return to the new string formed by concatenating two strings with a separator. For strings $s$ and $t$, we compute the prefix function of $s + \# + t$. Obviously, because $\#$ is a separator, the prefix function value will never exceed $|s|$. Therefore, we only need to store the string $s + \#$ and its corresponding prefix function values, after which we can dynamically compute the prefix function values for all subsequent characters:

$$
\underbrace{s_0 ~ s_1 ~ \dots ~ s_{n-1} ~ \#}_{\text{need to store}} ~ \underbrace{t_0 ~ t_1 ~ \dots ~ t_{m-1}}_{\text{do not need to store}}
$$

In fact, in this case, knowing the next character $c$ of $t$ and the prefix function value at the previous position is sufficient to calculate the prefix function value at the next position, without needing any other characters of $t$ or their corresponding prefix function values.

In other words, we can construct an **automaton** (a finite state machine): its states are the current prefix function values, and transitions from one state to another are determined by the next character.

Therefore, even without the string $t$, we can still construct a transition table $( \text { old } \pi , c ) \rightarrow \text { new } _ { - } \pi$ using the transition table construction algorithm:

???+ note "Implementation"
    ```cpp
    void compute_automaton(string s, vector<vector<int>>& aut) {
      s += '#';
      int n = s.size();
      vector<int> pi = prefix_function(s);
      aut.assign(n, vector<int>(26));
      for (int i = 0; i < n; i++) {
        for (int c = 0; c < 26; c++) {
          int j = i;
          while (j > 0 && 'a' + c != s[j]) j = pi[j - 1];
          if ('a' + c == s[j]) j++;
          aut[i][c] = j;
        }
      }
    }
    ```

However, in this form, for a lowercase alphabet, the time complexity of the algorithm is $O(|\Sigma|n^2)$. We can use dynamic programming to reuse the transition results already computed in the table. As long as we transition from value $j$ to $\pi[j - 1]$, it means that the transition $(j, c)$ reaches the same state as the transition $(\pi[j - 1], c)$, and that answer has already been precisely computed.

???+ note "Implementation"
    ```cpp
    void compute_automaton(string s, vector<vector<int>>& aut) {
      s += '#';
      int n = s.size();
      vector<int> pi = prefix_function(s);
      aut.assign(n, vector<int>(26));
      for (int i = 0; i < n; i++) {
        for (int c = 0; c < 26; c++) {
          if (i > 0 && 'a' + c != s[i])
            aut[i][c] = aut[pi[i - 1]][c];
          else
            aut[i][c] = i + ('a' + c == s[i]);
        }
      }
    }
    ```

Ultimately, we can construct this automaton in $O(|\Sigma|n)$ time complexity.

When is this automaton useful? First, remember that most of the time we use the prefix function of the string $s + \# + t$ for one purpose: finding all occurrences of string $s$ in string $t$.

Therefore, the most direct benefit of using this automaton is to **accelerate the computation of the prefix function of $s + \# + t$**.

By building the automaton for $s + \#$, we no longer need to store the string $s$ and its corresponding prefix function values. All transitions have already been computed in the table.

However, besides this, there is another less direct application. When the string $t$ is a **giant string constructed according to certain rules**, this automaton can be used to accelerate the computation. Gray strings, or strings recursively combined from shorter input strings, are examples.

For completeness, let us solve the following problem: given a number $k \le 10^5$, and a string $s$ of length $\le 10^5$, we need to calculate the number of occurrences of $s$ in the $k$-th Gray string. Recall that Gray strings are defined in the following way:

$$
\begin{aligned}
g_1 &= \mathtt{a}\\
g_2 &= \mathtt{aba}\\
g_3 &= \mathtt{abacaba}\\
g_4 &= \mathtt{abacabadabacaba}
\end{aligned}
$$

Due to their astronomical length, constructing the string $t$ in this case is impossible: the $k$-th Gray string has $2^k - 1$ characters. However, knowing only the prefix function values at the beginning, we can efficiently calculate the prefix function values at the end of the string.

In addition to the automaton, we also need to compute the values $G[i][j]$: the state of the automaton after processing $g_i$ starting from state $j$, and the values $K[i][j]$: the number of occurrences of $s$ in $g_i$ when processing $g_i$ starting from state $j$. In fact, $K[i][j]$ is the number of times the prefix function takes the value $|s|$ during the operation. It is easy to see that the answer to the problem is $K[k][0]$.

How do we calculate these values? First, by definition, the initial conditions are $G[0][j] = j$ and $K[0][j] = 0$. Afterwards, all values can be calculated using the previous values and the automaton. To calculate the corresponding values for some $i$, recall that the string $g_i$ is formed by concatenating $g_{i - 1}$, the $i$-th character of the alphabet, and $g_{i - 1}$. Therefore, the automaton will pass through the following states:

$$
\begin{gathered}
\text{mid} = \text{aut}[G[i - 1][j]][i] \\
G[i][j] = G[i - 1][\text{mid}]
\end{gathered}
$$

The values of $K[i][j]$ are also easy to calculate:

$$
K[i][j] = K[i - 1][j] + [\text{mid} == |s|] + K[i - 1][\text{mid}]
$$

where $[\cdot]$ evaluates to $1$ when the expression inside is true, and $0$ otherwise. In summary, we are now able to solve problems concerning Gray strings and a wide class of similar problems. For example, applying the same method can solve the following problem: given a string $s$ and some patterns $t_i$, where each pattern is given in the following way: the pattern consists of ordinary characters, into which previous strings may be recursively inserted in the form of $t_{k}^{\text{cnt}}$, meaning at that position we must insert the string $t_k$ $\text{cnt}$ times. Below is an example of such patterns:

$$
\begin{aligned}
t_1 &= \mathtt{abdeca} \\
t_2 &= \mathtt{abc} + t_1^{30} + \mathtt{abd} \\
t_3 &= t_2^{50} + t_1^{100} \\
t_4 &= t_2^{10} + t_3^{100}
\end{aligned}
$$

Recursive substitution causes the string lengths to grow explosively, and their lengths can even reach magnitudes of $100^{100}$. And we must find the number of occurrences of string $s$ in each string.

This problem can also be solved by constructing the automaton of the prefix function. As before, we use the previously computed results to calculate transitions for each pattern and tally the answers accordingly.

## Practice Problems

-   [UVa 455 "Periodic Strings"](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=396)
-   [UVa 11022 "String Factoring"](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1963)
-   [UVa 11452 "Dancing the Cheeky-Cheeky"](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=2447)
-   [UVa 12604 - Caesar Cipher](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=4282)
-   [UVa 12467 - Secret Word](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=3911)
-   [UVa 11019 - Matrix Matcher](http://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1960)
-   [SPOJ - Pattern Find](http://www.spoj.com/problems/NAJPF/)
-   [Codeforces - Anthem of Berland](http://codeforces.com/contest/808/problem/G)
-   [Codeforces - MUH and Cube Walls](http://codeforces.com/problemset/problem/471/D)

## References and Notes

**This page is mainly translated from the blog post [Prefix function. Knuth–Morris–Pratt algorithm](http://e-maxx.ru/algo/prefix_function) and its English translation [Prefix function. Knuth–Morris–Pratt algorithm](https://cp-algorithms.com/string/prefix-function.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**

[^ref1]: [Jin Ce - Selected Topics in String Algorithms](https://github.com/hzwer/shareOI/blob/master/%E5%AD%97%E7%AC%A6%E4%B8%B2/%E5%AD%97%E7%AC%A6%E4%B8%B2%E7%AE%97%E6%B3%95%E9%80%89%E8%AE%B2_%E9%87%91%E7%AD%96.pdf)

[^kmp]: Knuth, Donald E., James H. Morris, Jr, and Vaughan R. Pratt. "Fast pattern matching in strings." SIAM journal on computing 6.2 (1977): 323-350.[doi: 10.1137/0206024](https://epubs.siam.org/doi/abs/10.1137/0206024)
