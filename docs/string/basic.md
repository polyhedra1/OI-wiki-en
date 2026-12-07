author: Ir1d, ouuan, qinggniq, i-Yirannn, minghu6

## Definitions

### Character Set

A **character set** $\Sigma$ is a set equipped with a [total order](../math/order-theory.md#partially-ordered-set) relation. That is, any two distinct elements $\alpha$ and $\beta$ in $\Sigma$ can be compared, and either $\alpha<\beta$ or $\beta<\alpha$ holds. Elements in the character set $\Sigma$ are called characters.

### String

A **string** $S$ is a sequence formed by arranging $n\ (n\ge 0)$ characters in order. Here, $n$ is called the length of $S$ and is denoted as $|S|$. In particular, when $n=0$, $S$ contains no characters and is called the **empty string**, denoted as $\varepsilon$.

If string indexing starts from $1$, the $i$-th character of $S$ is denoted as $S[i]$;

If string indexing starts from $0$, the $i$-th character of $S$ is denoted as $S[i-1]$.

### Substring

A **substring** of a string $S$, denoted as $S[i..j]$ where $i\le j$, represents the segment from index $i$ to $j$ in $S$, which is the string formed by sequentially arranging $S[i], S[i+1], \ldots, S[j]$.

Sometimes $S[i..j]$ with $i>j$ is also used to represent the empty string $\varepsilon$.

### Subsequence

A **subsequence** of a string $S$ is a sequence formed by extracting several elements from $S$ without changing their relative positions, i.e., $S[p_1], S[p_2], \ldots, S[p_k]$, where $1\le p_1< p_2<\cdots< p_k\le|S|$ and $k\ge 0$.

### Suffix

A **suffix** is a special substring starting from a certain position $i$ and ending at the end of the entire string. The suffix of string $S$ starting at position $i$ is denoted as $\textit{Suffix(S,i)}$, which is $\textit{Suffix(S,i)}=S[i..|S|-1]$.

A **proper suffix** refers to any suffix of $S$ except $S$ itself.

For example, all suffixes of the string `abcabcd` are `{ε, d, cd, bcd, abcd, cabcd, bcabcd, abcabcd}`, and its proper suffixes are `{ε, d, cd, bcd, abcd, cabcd, bcabcd}`.

### Prefix

A **prefix** is a special substring starting from the beginning of the string and ending at a certain position $i$. The prefix of string $S$ ending at position $i$ is denoted as $\textit{Prefix(S,i)}$, which is $\textit{Prefix(S,i)}=S[0..i]$.

A **proper prefix** refers to any prefix of $S$ except $S$ itself.

For example, all prefixes of the string `abcabcd` are `{ε, a, ab, abc, abca, abcab, abcabc, abcabcd}`, and its proper prefixes are `{ε, a, ab, abc, abca, abcab, abcabc}`.

### Lexicographical Order

Comparison is performed by taking the $i$-th character as the $i$-th primary key. The null character is smaller than any character in the character set (i.e., $a < aa$).

### Palindrome

A **palindrome** is a string that reads the same forwards and backwards, i.e., a string $s$ satisfying $\forall 1\le i\le|s|, s[i]=s[|s|+1-i]$.

### Hamming Distance

The **Hamming distance** is the distance between two strings of equal length, representing the number of positions at which the corresponding characters are different.

We can simply think of it as taking the bitwise XOR operation of the two strings, where the number of resulting $1$s is the Hamming distance between the two strings.

## String Storage

-   Stored using a `char` array, with the null character `\0` representing the end of the string (C-style string).
-   Stored using the [`string` class](../lang/csl/string.md) provided by the C++ Standard Library.
-   String constants can be represented using string literals (strings enclosed in double quotes).
