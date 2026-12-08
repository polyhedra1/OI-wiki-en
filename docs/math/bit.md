Bitwise operations refer to unary and binary operations performed on the binary representation of integers, categorized into **bitwise operations** and **bit shifts**. Bitwise operations are among the most fundamental operations in a CPU and are typically very fast.

## Integers and Bit Sequences

See also: [Integer Types](../lang/var.md#integer-types), [Two's Complement](./numeral-sys/base.md)

We call a fixed-length sequence consisting only of `0`s and `1`s a bit sequence. The leftmost bit is called the most significant bit (MSB), and the rightmost bit is called the least significant bit (LSB).

Computers use bit sequences to represent integers within a certain range. A bit sequence of length $N$ has only $2^N$ possibilities, so it can only establish a one-to-one correspondence with $2^N$ integers. This correspondence can be divided into two categories: **signed** and **unsigned**. Signed refers to the inclusion of negative integers in the correspondence, while unsigned refers to the correspondence consisting entirely of non-negative integers.

- For unsigned correspondence, we can directly use the binary representation of the integer as the bit sequence, padding with `0`s at the high-order positions if the length is insufficient.

 Under unsigned correspondence, a bit sequence of length $N$ can represent integers in the range $[0, 2^N-1]$.

- For signed correspondence, there are two representation rules: **ones' complement** and **two's complement**.

 For non-negative integers, the representation rule is the same as the unsigned rule. For negative integers, we take the bit sequence corresponding to its absolute value, perform a **bitwise NOT** (changing `0` to `1` and `1` to `0`), which is called the ones' complement. To obtain the two's complement, we convert the ones' complement to an integer using the unsigned correspondence, add one, and then convert the result back to a bit sequence using the unsigned correspondence, discarding any bits that exceed the original length.

 Under the ones' complement correspondence, a bit sequence of length $N$ can represent integers in the range $[-2^{N-1}+1, 2^{N-1}-1]$.

 Under the two's complement correspondence, a bit sequence of length $N$ can represent integers in the range $[-2^{N-1}, 2^{N-1}-1]$.

Taking a 3-bit sequence as an example:

| Bit Sequence | Unsigned Integer | Signed Integer (Ones' Complement) | Signed Integer (Two's Complement) |
| ------------ | ---------------- | ---------------------------------- | --------------------------------- |
| `000` | $0$ | $0$ | $0$ |
| `001` | $1$ | $1$ | $1$ |
| `010` | $2$ | $2$ | $2$ |
| `011` | $3$ | $3$ | $3$ |
| `100` | $4$ | $-3$ | $-4$ |
| `101` | $5$ | $-2$ | $-3$ |
| `110` | $6$ | $-1$ | $-2$ |
| `111` | $7$ | $-0$ | $-1$ |

As we can see, the main problem with ones' complement is the existence of $-0$, a "negative number" that does not exist in reality, so we generally only use two's complement. Since the sign of a signed integer is determined solely by the most significant bit of the bit sequence, we call this bit the **sign bit**.

Converting a bit sequence back to an integer is also straightforward: no special operation is needed for non-negative numbers; for ones' complement, perform a bitwise NOT to get the opposite number; for two's complement, perform a bitwise NOT and add one to get the opposite number.

## Bitwise Operations

Bitwise operations refer to operations that apply certain [Boolean functions](./boolean-algebra.md#boolean-functions) to a bit sequence bit by bit. Formally, for a Boolean function $f:\mathbf{B}^k\to \mathbf{B}$, a bitwise operation is a function of the form:

$$
\begin{aligned}
 F:\left(\mathbf{B}^m\right)^k&\to \mathbf{B}^m\\
 ((p_{1,1},\dots,p_{m,1}),\dots,(p_{1,k},\dots,p_{m,k}))&\mapsto (f(p_{1,1},\dots,p_{1,k}),\dots,f(p_{m,1},\dots,p_{m,k}))
\end{aligned}
$$

where $m$ is the length of the bit sequence. Similarly, we generally only study unary and binary bitwise operations. Unless otherwise specified, the bitwise operations discussed below are limited to unary and binary cases.

Generally, we consider **bitwise NOT**, **bitwise AND**, **bitwise OR**, and **bitwise XOR** as the basic bitwise operations, and all other bitwise operations can be derived from combinations of these.

| Bitwise Operation | Mathematical Notation | Boolean Function | C++ Operator | Explanation |
| ----------------- | --------------------- | ---------------- | ------------ | ----------- |
| Bitwise NOT | $\operatorname{NOT}$ | $\lnot$ | `~` | $0$ becomes $1$, $1$ becomes $0$ |
| Bitwise AND | $\operatorname{AND}$ | $\land$ | `&` | $1$ only if both corresponding bits are $1$ |
| Bitwise OR | $\operatorname{OR}$ | $\lor$ | `\|` | $1$ if at least one corresponding bit is $1$ |
| Bitwise XOR | $\oplus, \operatorname{XOR}$ | $\oplus$ | `^` | $1$ only if the two corresponding bits are different |

???+ warning "Warning"
    Be careful to distinguish between bitwise operations and Boolean functions.

For example:

- $\operatorname{NOT} 01010111=10101000$,
- $01010011 \operatorname{AND} 00110010=00010010$,
- $01010011 \operatorname{OR} 00110010=01110011$,
- $01010011 \operatorname{XOR} 00110010=01100001$.

Since the operations on each bit are independent in the four bitwise operations mentioned above, these operations directly inherit the properties of their corresponding Boolean functions.

For convenience, when the length of the bit sequence is known, we can also perform bitwise operations directly on integers, for example:

$$
\begin{aligned}
 \operatorname{NOT} 5&=-6,\\
 \operatorname{NOT} (-5)&=4,\\
 5 \operatorname{AND} 6 &=4,\\
 5 \operatorname{OR} 6 &=7,\\
 5 \operatorname{XOR} 6 &=3.
\end{aligned}
$$

Assuming $x, y \geq 0$, bitwise operations can also be expressed using summation:

$$
\begin{aligned}
 \operatorname{NOT} x&=\sum_{n=0}^{\lfloor\log_{2}x\rfloor}2^n\left(\left(\left\lfloor\frac{x}{2^n}\right\rfloor\bmod 2+1\right)\bmod 2\right)\\
 &=2^{\left\lfloor\log_{2}x\right\rfloor +1}-1-x\\
 x\operatorname{AND} y&=\sum_{n=0}^{\lfloor\log_{2}\max\{x,y\}\rfloor}2^n\left(\left\lfloor\frac{x}{2^n}\right\rfloor\bmod 2\right)\left(\left\lfloor{\frac{y}{2^n}}\right\rfloor\bmod 2\right)\\
 x\operatorname{OR} y&=\sum_{n=0}^{\lfloor\log_{2}\max\{x,y\}\rfloor}2^n\left(\left(\left\lfloor\frac{x}{2^n}\right\rfloor\bmod 2\right)+\left(\left\lfloor{\frac{y}{2^n}}\right\rfloor\bmod 2\right)-\left(\left\lfloor\frac{x}{2^n}\right\rfloor\bmod 2\right)\left(\left\lfloor{\frac{y}{2^n}}\right\rfloor\bmod 2\right)\right)\\
 x\operatorname{XOR} y&=\sum_{n=0}^{\lfloor\log_{2}\max\{x,y\}\rfloor}2^n\left(\left(\left(\left\lfloor\frac{x}{2^n}\right\rfloor\bmod 2\right)+\left(\left\lfloor{\frac{y}{2^n}}\right\rfloor\bmod 2\right)\right)\bmod 2\right)\\
 &=\sum_{n=0}^{\lfloor\log_{2}\max\{x,y\}\rfloor}2^n\left(\left(\left\lfloor\frac{x}{2^n}\right\rfloor +\left\lfloor\frac{y}{2^n}\right\rfloor\right)\bmod 2\right)
\end{aligned}
$$

In the following text, the prefix "bitwise" will be omitted where it does not cause ambiguity.

## Bit Shifts

See also: [C++ Bitwise Operators](../lang/op.md#bitwise-operators).

Bit shifting is a type of binary operation that "moves" a bit sequence left or right. The first parameter is the bit sequence, and the second parameter is generally a non-negative integer. Moving to the left is called **left shift**, and moving to the right is called **right shift**. Based on how the vacated positions are filled, shift operations can be classified into **arithmetic shift**, **logical shift**, and **circular shift**. Among these:

- Logical shifts fill vacated positions with $0$.
- Arithmetic right shifts fill vacated positions with the sign bit; arithmetic left shifts are identical to logical left shifts.
- Circular shifts fill vacated positions with the bits that were shifted out.

For example, for an 8-bit sequence `10 01 01 10`:

| Operation | Result |
| --------- | ------ |
| Arithmetic left shift by 2 | `01 01 10 00` |
| Arithmetic right shift by 2 | `11 10 01 01` |
| Logical left shift by 2 | `01 01 10 00` |
| Logical right shift by 2 | `00 10 01 01` |
| Circular left shift by 2 | `01 01 10 10` |
| Circular right shift by 2 | `10 10 01 01` |

In C++, we use `a << b` for left shift and `a >> b` for right shift. For the specific rules adopted, see [C++ Bitwise Operators](../lang/op.md#bitwise-operators).

We can implement circular shifts using the following code:

???+ note "Implementation"
    ```cpp
    // From <https://stackoverflow.com/a/776523/224132>
    #include <climits>
    #include <cstdint>

    uint32_t rotl32(uint32_t value, unsigned int count) {
      const unsigned int mask = CHAR_BIT * sizeof(value) - 1;
      count &= mask;
      return (value << count) | (value >> (-count & mask));
    }

    uint32_t rotr32(uint32_t value, unsigned int count) {
      const unsigned int mask = CHAR_BIT * sizeof(value) - 1;
      count &= mask;
      return (value >> count) | (value << (-count & mask));
    }
    ```

## Applications of Bitwise Operations

Bitwise operations generally serve three purposes:

1. Performing certain operations efficiently, replacing other less efficient methods. See [Compiler Optimization #Strength Reduction](../lang/optimizations.md#strength-reduction).
2. [Representing sets](./binary-set.md) (often used in [Bitmask DP](../dp/state.md)).
3. The problem explicitly requires bitwise operations.

Note that using bitwise operations to replace other operations often does not bring significant optimization and may instead make the code more complex; use them with discretion.

### Applications of Powers of 2

Since bitwise operations target binary representations, many applications related to powers of 2 can be derived.

Multiplying (or dividing) a number by a non-negative integer power of 2:

=== "C++"
    ```cpp
    int mulPowerOfTwo(int n, int m) {  // Calculate n*(2^m)
      return n << m;
    }

    int divPowerOfTwo(int n, int m) {  // Calculate n/(2^m)
      return n >> m;
    }
    ```

=== "Python"
    ```python
    def mulPowerOfTwo(n, m):  # Calculate n*(2^m)
        return n << m


    def divPowerOfTwo(n, m):  # Calculate n/(2^m)
        return n >> m

    ```

??? warning "Warning"
    The division we typically use rounds towards $0$, whereas the right shift operation here rounds towards negative infinity (note the difference). That is, when the number is greater than or equal to $0$, both methods are equivalent; when the number is less than $0$, they differ. For example, the value of `-1 / 2` is `0`, while the value of `-1 >> 1` is `-1`.

### Absolute Value

On some machines, this is more efficient than `n > 0? n: -n`.

=== "C++"
    ```cpp
    int Abs(int n) {
      return (n ^ (n >> 31)) - (n >> 31);
      /* n>>31 gets the sign of n. If n is positive, n>>31 is 0; if n is negative, n>>31 is -1.
        If n is positive, n^0=n (unchanged). If n is negative, n^(-1) is performed.
        Calculate the two's complement of n and -1, then XOR them.
        The result flips the sign and yields |n|-1; subtracting -1 gives the absolute value */
    }
    ```

=== "Python"
    ```python
    def Abs(n):
        return (n ^ (n >> 31)) - (n >> 31)
        """
        n>>31 Get n sign of, if n is positive, n>>31 equals 0, if n is negative, n>>31 equals -1
        if n is positive n^0=n, number remains unchanged, if n is negative, there is n^(-1)
        Need to calculate n and -1 two's complement, then perform XOR operation,
        result n changes sign and is n absolute value of minus 1, then subtract -1 is the absolute value
        """

    ```

### Maximum/Minimum of Two Numbers

On some machines, this is more efficient than `a > b? a: b`.

=== "C++"
    ```cpp
    // If a >= b, (a - b) >> 31 is 0, otherwise -1
    int max(int a, int b) { return (b & ((a - b) >> 31)) | (a & (~(a - b) >> 31)); }

    int min(int a, int b) { return (a & ((a - b) >> 31)) | (b & (~(a - b) >> 31)); }
    ```

=== "Python"
    ```python
    # If a >= b, (a - b) >> 31 is 0, otherwise -1
    def max(a, b):
        return b & ((a - b) >> 31) | a & (~(a - b) >> 31)


    def min(a, b):
        return a & ((a - b) >> 31) | b & (~(a - b) >> 31)

    ```

### Determine if Two Non-zero Numbers Have the Same Sign

=== "C++"
    ```cpp
    bool isSameSign(int x, int y) {  // Exception for 0
      return (x ^ y) >= 0;
    }
    ```

=== "Python"
    ```python
    # Exception for 0
    def isSameSign(x, y):
        return (x ^ y) >= 0

    ```

### Swapping Two Numbers

???+ note "This method has limitations"
    This approach can only be used to swap two integers and has a limited scope of application.
    
    For general swap operations, it is recommended to call the `std::swap` function from the `algorithm` library directly.

```cpp
void swap(int& a, int& b) { a ^= b ^= a ^= b; }
```

### Manipulating Binary Bits of a Number

Get the $i$-th bit of a number:

=== "C++"
    ```cpp
    // Get the b-th bit of a, starting from 0
    int getBit(int a, int b) { return (a >> b) & 1; }
    ```

=== "Python"
    ```python
    # Get the b-th bit of a, starting from 0
    def getBit(a, b):
        return (a >> b) & 1

    ```

Set the $i$-th bit of a number to $0$:

=== "C++"
    ```cpp
    // Set the b-th bit of a to 0, starting from 0
    int unsetBit(int a, int b) { return a & ~(1 << b); }
    ```

=== "Python"
    ```python
    # Set the b-th bit of a to 0, starting from 0
    def unsetBit(a, b):
        return a & ~(1 << b)

    ```

Set the $i$-th bit of a number to $1$:

=== "C++"
    ```cpp
    // Set the b-th bit of a to 1, starting from 0
    int setBit(int a, int b) { return a | (1 << b); }
    ```

=== "Python"
    ```python
    # Set the b-th bit of a to 1, starting from 0
    def setBit(a, b):
        return a | (1 << b)

    ```

Toggle the $i$-th bit of a number:

=== "C++"
    ```cpp
    // Toggle the b-th bit of a, starting from 0
    int flapBit(int a, int b) { return a ^ (1 << b); }
    ```

=== "Python"
    ```python
    # Toggle the b-th bit of a, starting from 0
    def flapBit(a, b):
        return a ^ (1 << b)

    ```

These operations treat a 32-bit integer variable as a boolean array of length 32.

## Hamming Weight

The Hamming weight is the number of symbols that are different from the zero-symbol (defined on the character set used) in a string of symbols. For a binary number, its Hamming weight is equal to the number of $1$s it contains (i.e., `popcount`).

To find the Hamming weight of a number, one can use a loop: we continuously remove the last bit of the number in binary (i.e., right shift by 1), maintain an answer variable, and update the answer based on whether the lowest bit is $1$ during the division process.

The code is as follows:

```cpp
// Calculate Hamming weight of x
int popcount(int x) {
  int cnt = 0;
  while (x) {
    cnt += x & 1;
    x >>= 1;
  }
  return cnt;
}
```

To find the Hamming weight of a number, one can also use the `lowbit` operation: we continuously subtract the `lowbit`[^note1] of the number from itself until the number becomes $0$.

The code is as follows:

```cpp
// Calculate Hamming weight of x
int popcount(int x) {
  int cnt = 0;
  while (x) {
    cnt++;
    x -= x & -x;
  }
  return cnt;
}
```

### Constructing a Permutation with Increasing Hamming Weight

In [Bitmask DP](../dp/state.md), enumerating states in increasing order of `popcount` can sometimes avoid redundant state enumeration. This is a major use case for constructing a permutation with increasing Hamming weight.

Next, we explore how to construct a permutation with increasing Hamming weight in $O(n)$ time.

We know that the smallest integer with a Hamming weight of $n$ is $2^n-1$. As long as we can construct the successor with the same Hamming weight in constant time, we can construct the required permutation for $0 \sim n$ in $O(n)$ time by enumerating Hamming weights and continuously finding the next number starting from $2^n-1$.

The idea for finding the successor of a number $x$ with the same Hamming weight is as follows, taking $(10110)_2$ as an example:

- Move the rightmost $1$ of $(10110)_2$ to the left; if it cannot be moved, move the $1$ to its left, and so on, to obtain $(11010)_2$.
- Move all $1$s from the original position of the last moved $1$ down to the lowest bit to the far right. Here, the last moved $1$ was originally at the third position, so the last three bits $010$ should become $001$, resulting in $(11001)_2$.

This process can be optimized using bitwise operations:

```cpp
  int t = x + (x & -x);
  x = t | ((((t & -t) / (x & -x)) >> 1) - 1);
```

- In the first step, we add the `lowbit` of $x$ to $x$. In binary representation, this is equivalent to replacing the rightmost contiguous block of $1$s in $x$ with a $1$ to its left. For the binary number $(10110)_2$ mentioned earlier, adding its `lowbit` results in $(11000)_2$. This actually gives us the first half of our answer.
- Next, we need to fill in the $1$s at the end of the answer. The `lowbit` of $t$ is the position of the leftmost $1$ of the rightmost contiguous block of $1$s in $x$ after it has been moved, while the `lowbit` of $x$ is the position of the rightmost $1$ of the rightmost contiguous block of $1$s in $x$. Taking $(10110)_2$ as an example again, $t = (11000)_2$, $\operatorname{lowbit}(t) = (01000)_2$, and $\operatorname{lowbit}(x)=(00010)_2$.
- The subsequent division operation is the most difficult part of this bitwise manipulation to understand, but it is also the most critical. Let the highest bit of the rightmost contiguous block of $1$s in the **original number** be at position $r$ (positions start from $0$), and the lowest bit be at position $l$. The `lowbit` of $t$ is equal to `1 << (r+1)`, and the `lowbit` of $x$ is equal to `1 << l`. The result of `(((t&-t)/(x&-x))>>1)` is `(1<<(r+1))/(1<<l)/2 = (1<<r)/(1<<l) = 1<<(r-l)`. In binary representation, this is a $1$ followed by $r-l$ zeros, where the number of zeros is exactly equal to the number of contiguous $1$s minus $1$. Using our example number: $\frac{\operatorname{lowbit(t)/2}}{\operatorname{lowbit(x)}} = \frac{(00100)_2}{(00010)_2} = (00010)_2$. Subtracting $1$ from this gives the low bits we need to fill in, and ORing it with $t$ gives the final answer.

Therefore, the complete code for enumerating the permutation of $0 \sim n$ in increasing order of Hamming weight is:

```cpp
  for (int i = 0; (1 << i) - 1 <= n; i++) {
    for (int x = (1 << i) - 1, t; x <= n; t = x + (x & -x),
             x = x ? (t | ((((t & -t) / (x & -x)) >> 1) - 1)) : (n + 1)) {
      // Write down the required operations
    }
  }
```

Note that $0$ must be handled as a special case, as $0$ has no successor with the same Hamming weight.

## Related Classes and Functions in C++

### GCC Built-in Functions

GCC provides several built-in functions for bitwise operations:

- `int __builtin_ffs(int x)`: Returns the position of the last $1$ bit in the binary representation of $x$, with positions numbered starting from $1$ (the lowest bit is $1$). Returns $0$ if $x$ is $0$.
- `int __builtin_clz(unsigned int x)`: Returns the number of leading zeros in the binary representation of $x$. The result is undefined if $x$ is $0$.
- `int __builtin_ctz(unsigned int x)`: Returns the number of trailing zeros in the binary representation of $x$. The result is undefined if $x$ is $0$.
- `int __builtin_clrsb(int x)`: Returns the number of leading zeros in the binary representation of $x$ minus one if the sign bit is $0$, otherwise returns the number of leading ones minus one.
- `int __builtin_popcount(unsigned int x)`: Returns the number of $1$s in the binary representation of $x$.
- `int __builtin_parity(unsigned int x)`: Returns the parity of the number of $1$s in the binary representation of $x$.

These functions can have `l` or `ll` appended to the function name (e.g., `__builtin_popcountll`) to change the parameter type to (`unsigned`) `long` or (`unsigned`) `long long` (the return type remains `int`).
For example, if we want to calculate the base-2 logarithm of a number, ignoring the special case of $0$, it is equivalent to the number of bits minus $1$. The number of bits in the binary representation of an $N$-bit integer $n$ can be expressed as `N - __builtin_clz(n)`, so `N - 1 - __builtin_clz(n)` can be used to calculate the base-2 logarithm of $n$.

Since these are built-in functions, they are highly optimized by the compiler and run very quickly (some even compile to a single instruction).

### More Bits

If the sequence of bits you need to manipulate is very long, you can use [`std::bitset`](../lang/csl/bitset.md).

## Recommended Problems

- [Luogu P1225 Othello Game](https://www.luogu.com.cn/problem/P1225)

## References and Notes

1. [Bit Twiddling Hacks](https://graphics.stanford.edu/~seander/bithacks.html)
2. [Bit Operation Builtins (Using the GNU Compiler Collection (GCC))](https://gcc.gnu.org/onlinedocs/gcc/Bit-Operation-Builtins.html)
3. [Bitwise operation - Wikipedia](https://en.wikipedia.org/wiki/Bitwise_operation)

[^note1]: The first $1$ in the binary representation of a number from least significant to most significant, along with the trailing zeros. For example, the `lowbit` of $(1010)_2$ is $(0010)_2$. See [Fenwick Tree](../ds/fenwick.md) for details.
