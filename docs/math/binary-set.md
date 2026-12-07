Prerequisites: [Bitwise Operations](./bit.md#bitwise-operations), [Integers and Bit Sequences](./bit.md#integers-and-bit-sequences).

The binary representation of a number can be viewed as a set ($0$ means the element is not in the set, $1$ means it is). For example, the set $\{1, 3, 4, 8\}$ can be represented as $(100011010)_2$. Correspondingly, bitwise operations can be viewed as operations on sets.

| Operation | Set Representation | Bitwise Representation |
| :--- | :---: | :---: |
| Intersection | $a \cap b$ | $a \operatorname{AND} b$ |
| Union | $a \cup b$ | $a \operatorname{OR} b$ |
| Complement | $\bar{a}$ | $\operatorname{NOT} a$ (Universal set is all $1$s) |
| Difference | $a \setminus b$ | $a \operatorname{AND} \operatorname{NOT} b$ |
| Symmetric Difference | $a\triangle b$ | $a \operatorname{XOR} b$ |

Before introducing submask enumeration, let's look at some applications of bitwise operations.

### Modulo Powers of 2

Taking a number modulo a non-negative integer power of $2$ is equivalent to taking the last few bits of the number in binary, which is equivalent to performing an AND operation with $mod-1$.

=== "C++"
    ```cpp
    int modPowerOfTwo(int x, int mod) { return x & (mod - 1); }
    ```

=== "Python"
    ```python
    def modPowerOfTwo(x, mod):
        return x & (mod - 1)
    ```

From this, we can see that a non-negative integer power of $2$ modulo itself is $0$; that is, if $n$ is a non-negative integer power of $2$, the result of $n$ AND $n-1$ is $0$.

In fact, for a positive integer $n$, $n-1$ flips the lowest set bit of $n$ to $0$ and sets all bits to the right of it to $1$. Therefore, the AND operation of $n$ and $n-1$ is equivalent to removing the lowest set bit of $n$.

This can be used to determine if a number is a non-negative integer power of $2$. A number $n$ is a non-negative integer power of $2$ if and only if its binary representation contains exactly one $1$.

=== "C++"
    ```cpp
    bool isPowerOfTwo(int n) { return n > 0 && (n & (n - 1)) == 0; }
    ```

=== "Python"
    ```python
    def isPowerOfTwo(n):
        return n > 0 and (n & (n - 1)) == 0
    ```

### Submask Enumeration

Iterating over all subsets of a set represented by a binary number is equivalent to enumerating all submasks of the mask corresponding to that binary number.

A mask is a sequence of bits used to perform an AND operation with a source, resulting in a new operand where certain input bits are masked out.

A mask can "mask" the source; a $1$ in the mask means the corresponding bit of the source is preserved, while a $0$ means the corresponding bit is set to $0$. By changing some $1$s in a mask to $0$s, we obtain a submask. A mask is also a submask of itself.

Given a mask $m$, if we want to efficiently iterate over all submasks $s$ of $m$, we can consider an implementation based on bitwise tricks.

```cpp
// Iterate over non-empty subsets of m in descending order
int s = m;
while (s > 0) {
  // s is a non-empty subset of m
  s = (s - 1) & m;
}
```

Or use a more compact `for` statement:

```cpp
// Iterate over non-empty subsets of m in descending order
for (int s = m; s; s = (s - 1) & m)
// s is a non-empty subset of m
```

Neither of these code snippets handles the submask equal to $0$. To handle the submask equal to $0$, other methods can be used, for example:

```cpp
// Iterate over subsets of m in descending order
for (int s = m;; s = (s - 1) & m) {
  // s is a subset of m
  if (s == 0) break;
}
```

Next, we prove that the code above visits all submasks of $m$ without repetition and in descending order.

Suppose we have a current submask $s$ and want to visit the next one. Subtracting $1$ from $s$ is equivalent to removing the rightmost set bit of $s$ and setting all bits to its right to $1$.

To ensure $s-1$ becomes a new submask, we need to remove any extra $1$ bits that are not present in the original mask $m$. This can be done using the bitwise operation `(s - 1) & m`.

These two steps are equivalent to "cutting" the mask $s-1$ to determine the largest value that can be taken arithmetically, which is the next submask of $s$ in descending order.

Therefore, the algorithm generates all submasks of the given mask in descending order, performing only two operations per iteration.

A special case is $s=0$. After executing $s-1$, we get $-1$, where all bits are $1$. After the `(s - 1) & m` operation, we get a new $s$ equal to $m$. Thus, if the loop does not terminate when $s=0$, it will become an infinite loop.

Using $\text{popcount}(m)$ to denote the number of $1$s in the binary representation of $m$, this method allows us to iterate over all subsets of $m$ in $O(2^{\text{popcount}(m)})$ time complexity.

### Iterating Over All Submasks of All Masks

In problems involving Bitmask DP, we sometimes want to iterate over all submasks for every mask:

```cpp
for (int m = 0; m < (1 << n); ++m)
  // Iterate over non-empty subsets of m in descending order
  for (int s = m; s; s = (s - 1) & m)
// s is a non-empty subset of m
```

This allows us to traverse every subset of every subset of a set of size $n$.

Next, we prove that the time complexity of this operation is $O(3^n)$, where $n$ is the total number of bits in the mask, i.e., the total number of elements in the set.

Consider the $i$-th bit, which represents the $i$-th element in the set. There are three possibilities:

- It is $0$ in mask $m$, so it is $0$ in submask $s$ (the element is not in the large subset).
- It is $1$ in $m$, but $0$ in $s$ (the element is in the large subset but not in the small subset).
- It is $1$ in both $m$ and $s$ (the element is in both the large and small subsets).

Since there are $n$ bits, there are $3^n$ different combinations.

Another way to prove this is:

If a mask $m$ has $k$ set bits, it has $2^k$ submasks. For a given $k$, there are $\binom{n}{k}$ such masks $m$. The total number of submasks is:

$$
\sum_{k=0}^n \dbinom{n}{k} 2^k
$$

The sum above is equal to the expansion of $(1+2)^n$ using the Binomial Theorem, thus there are $3^n$ different combinations.

### References

**This page is primarily translated from the blog post [Перебор всех подмасок данной маски](http://e-maxx.ru/algo/all_submasks) and its English translation [Submask Enumeration](https://cp-algorithms.com/algebra/all-submasks.html). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**

### Practice Problems

- [Atcoder - Close Group](https://atcoder.jp/contests/abc187/tasks/abc187_f)
- [Codeforces - Nuclear Fusion](http://codeforces.com/problemset/problem/71/E)
- [Codeforces - Sandy and Nuts](http://codeforces.com/problemset/problem/599/E)
- [UVa 1439 - Exclusive Access 2](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=4185)
- [UVa 11825 - Hackers' Crackdown](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2925)
