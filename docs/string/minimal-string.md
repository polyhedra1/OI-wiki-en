## Definition

The Minimum Representation is a method used to solve the minimum string rotation problem.

## Minimum String Rotation

### Cyclic Isomorphism

If a position $i$ can be selected in string $S$ such that

$$
S[i\cdots n]+S[1\cdots i-1]=T
$$

then $S$ and $T$ are said to be cyclically isomorphic.

### Minimum Representation

The minimum representation of a string $S$ is the lexicographically smallest string among all strings cyclically isomorphic to $S$.

## Simple Brute Force

We compare the cyclic representations starting from $i$ and $j$ respectively, and denote the currently compared position as $k$. Whenever we encounter different characters, we skip the larger one. The remaining one at the end is the optimal solution.

### Implementation

=== "C++"
    ```cpp
    int k = 0, i = 0, j = 1;
    while (k < n && i < n && j < n) {
      if (sec[(i + k) % n] == sec[(j + k) % n]) {
        ++k;
      } else {
        if (sec[(i + k) % n] > sec[(j + k) % n])
          ++i;
        else
          ++j;
        k = 0;
        if (i == j) i++;
      }
    }
    i = min(i, j);
    ```

=== "Python"
    ```python
    k, i, j = 0, 0, 1
    while k < n and i < n and j < n:
        if sec[(i + k) % n] == sec[(j + k) % n]:
            k += 1
        else:
            if sec[(i + k) % n] > sec[(j + k) % n]:
                i += 1
            else:
                j += 1
            k = 0
            if i == j:
                i += 1
    i = min(i, j)
    ```

### Explanation

This implementation performs well on random data, but special data can be constructed to hack it.

For example: for $\texttt{aaa}\cdots\texttt{aab}$, the complexity of this algorithm degrades to $O(n^2)$.

We observe that when multiple consecutive repeated substrings appear in the string, the efficiency of this algorithm drops. We consider optimizing this process.

## Minimum Representation Algorithm

### Core of the Algorithm

Consider a pair of strings $A$ and $B$ whose starting positions in the original string $S$ are $i$ and $j$ respectively, and their first $k$ characters are identical, i.e.,

$$
S[i \cdots i+k-1]=S[j \cdots j+k-1]
$$

Without loss of generality, let's consider the case where $S[i+k]>S[j+k]$. We find that no string with a starting index $l$ satisfying $i\le l\le i+k$ can be the answer. This is because for any string $S_{i+p}$ (representing the string starting at $i+p$, where $p \in [0, k]$), there is always a string $S_{j+p}$ that is strictly better than it.

Therefore, during comparison, we can skip indices $l\in [i,i+k]$ and directly compare from $S_{i+k+1}$.

Thus, we have optimized the brute-force approach mentioned above.

### Time Complexity

$O(n)$

### Algorithm

1. Initialize pointer $i$ to $0$, $j$ to $1$, and the match length $k$ to $0$.
2. Compare the characters at offset $k$, and shift the corresponding pointers based on the comparison result. If the two pointers point to the same index after shifting, increment either of them by one to ensure that the two compared strings are distinct.
3. Repeat the above process until the comparison completes.
4. The answer is the smaller of $i$ and $j$.

### Implementation

=== "C++"
    ```cpp
    int k = 0, i = 0, j = 1;
    while (k < n && i < n && j < n) {
      if (sec[(i + k) % n] == sec[(j + k) % n]) {
        k++;
      } else {
        sec[(i + k) % n] > sec[(j + k) % n] ? i = i + k + 1 : j = j + k + 1;
        if (i == j) i++;
        k = 0;
      }
    }
    i = min(i, j);
    ```

=== "Python"
    ```python
    k, i, j = 0, 0, 1
    while k < n and i < n and j < n:
        if sec[(i + k) % n] == sec[(j + k) % n]:
            k += 1
        else:
            if sec[(i + k) % n] > sec[(j + k) % n]:
                i = i + k + 1
            else:
                j = j + k + 1
            if i == j:
                i += 1
            k = 0
    i = min(i, j)
    ```
