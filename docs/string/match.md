This page will briefly introduce the string matching problem and its solutions.

## String Matching Problem

### Definition

Also known as pattern matching. This problem can be summarized as: "Given a string $S$ and a string $T$, find occurrences of the substring $T$ within the text string $S$." The string $T$ is called the pattern string.

### Types

-   Single-pattern matching: Given one pattern string and one text string to be matched, find all occurrences of the former within the latter.
-   Multi-pattern matching: Given multiple pattern strings and one text string to be matched, find all occurrences of these pattern strings within the latter.
    -   When multiple text strings are given, they can be concatenated directly and treated as a single text string.
    -   They can be processed directly as single-pattern matching, but the efficiency is not high enough.
-   Other types: For example, matching arbitrary suffixes of a single string, matching arbitrary suffixes of multiple strings, etc.

## Brute Force Approach

Abbreviated as the BF (Brute Force) algorithm. The basic idea of this algorithm is to start comparing the first character of the text string $S$ with the first character of the pattern string $T$. If they are equal, continue comparing their subsequent characters; otherwise, the pattern string $T$ resets to its first character, and a new comparison begins with the second character of the text string $S$. This process repeats until all characters in $S$ or $T$ have been compared.

### Implementation

=== "C++"
    ```cpp
    /*
     * s: main string to be matched
     * t: pattern string
     * n: length of the main string
     * m: length of the pattern string
     */
    std::vector<int> match(char *s, char *t, int n, int m) {
      std::vector<int> ans;
      int i, j;
      for (i = 0; i < n - m + 1; i++) {
        for (j = 0; j < m; j++) {
          if (s[i + j] != t[j]) break;
        }
        if (j == m) ans.push_back(i);
      }
      return ans;
    }
    ```

=== "Python"
    ```python
    def match(s, t, n, m):
        if m < 1:
            return []
    
        ans = []
        for i in range(0, n - m + 1):
            for j in range(0, m):
                if s[i + j] != t[j]:
                    break
            else:
                ans.append(i)
        return ans
    ```

### Time Complexity

Let $n$ be the length of the text string and $m$ be the length of the pattern string. By default, assume $m\ll n$.

When the BF algorithm successfully matches, in the best case, only one pass is successful, and the number of comparisons in this pass is $m$. Meanwhile, every other unsuccessful pass fails at the first character of the pattern string, requiring another $n-m$ comparisons. The total number of comparisons is $n$, so the time complexity is $O(n)$. In the worst case, the number of successful matching passes is $n-m+1$, and the number of comparisons per pass is $m$. The total number of comparisons is $m(n-m+1)$, so the time complexity is $O(mn)$.

When the BF algorithm fails to match, in the best case, every unsuccessful pass fails at the first character of the pattern string, and the BF algorithm performs $n-m+1$ comparisons, resulting in a time complexity of $O(n)$. In the worst case, every unsuccessful pass fails at the last character of the pattern string, and the BF algorithm performs $m(n-m+1)$ comparisons, resulting in a time complexity of $O(mn)$.

If the pattern string contains at least two distinct characters, the average time complexity of the BF algorithm is $O(n)$. However, in OI problems, the given strings are generally not purely random.

## Hashing Method

See: [String Hashing](./hash.md)

## KMP Algorithm

See: [Prefix Function and KMP Algorithm](./kmp.md)
