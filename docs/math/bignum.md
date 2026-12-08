> TL;DR: See the end for templates...

## Definition

Arbitrary-Precision Arithmetic, also known as "bignum" arithmetic, employs specific algorithmic structures to support operations on integers that exceed the range of built-in language types.

## Introduction

High-precision problems involve many subtle details, and their implementation requires careful consideration.

Let's build a simple calculator together.

???+ note "Task"
    Input: An expression in the form `a <op> b`.
    
    -   `a` and `b` are non-negative decimal integers with lengths not exceeding $1000$.
    -   `<op>` is a character (`+`, `-`, `*`, or `/`) representing the operation.
    -   The integers and the operator are separated by a space.
    
    Output: The result of the operation.
    
    -   For `+`, `-`, and `*` operations, output the result on a single line.
    -   For `/` operations, output the quotient and remainder on two separate lines.
    -   It is guaranteed that the results are non-negative integers.

## Storage

High-precision numbers are typically represented as strings, where each character represents a decimal digit. Thus, high-precision arithmetic is essentially a form of specialized string processing.

When reading a string, the most significant digit is at the beginning (lower index). However, by convention, the lowest index stores the **least significant digit** (i.e., the string is stored in reverse). The reason for this is that while the length of the number may change, we want digits of the same place value to remain aligned (e.g., all units digits at index `[0]`, all tens digits at index `[1]`, etc.). Furthermore, addition, subtraction, and multiplication are typically performed starting from the units digit (reminiscent of elementary school long arithmetic), which provides a strong justification for "reversed storage."

We will follow this convention throughout. Define a constant `LEN = 1004` to represent the maximum length supported by the program.

Based on this, it is straightforward to write code for reading high-precision numbers:

```cpp
void clear(int a[]) {
  for (int i = 0; i < LEN; ++i) a[i] = 0;
}

void read(int a[]) {
  static char s[LEN + 1];
  scanf("%s", s);

  clear(a);

  int len = strlen(s);
  // Reverse as mentioned above
  for (int i = 0; i < len; ++i) a[len - i - 1] = s[i] - '0';
  // s[i] - '0' is the digit represented by s[i]
  // Some may prefer using ord(s[i]) - ord('0')
}
```

Output is also performed in the reverse order of storage. To avoid leading zeros, we search for the first non-zero digit starting from the most significant digit. The termination condition `i >= 1` (instead of `i >= 0`) is used because we still want to output a single `0` when the entire number is $0$.

```cpp
void print(int a[]) {
  int i;
  for (i = LEN - 1; i >= 1; --i)
    if (a[i] != 0) break;
  for (; i >= 0; --i) putchar(a[i] + '0');
  putchar('\n');
}
```

Putting it all together, we get a complete "copycat" program.

??? note "`copycat.cpp`"
    ```cpp
    #include <cstdio>
    #include <cstring>
    
    constexpr int LEN = 1004;
    
    int a[LEN];
    
    void clear(int a[]) {
      for (int i = 0; i < LEN; ++i) a[i] = 0;
    }
    
    void read(int a[]) {
      static char s[LEN + 1];
      scanf("%s", s);
    
      clear(a);
    
      int len = strlen(s);
      for (int i = 0; i < len; ++i) a[len - i - 1] = s[i] - '0';
    }
    
    void print(int a[]) {
      int i;
      for (i = LEN - 1; i >= 1; --i)
        if (a[i] != 0) break;
      for (; i >= 0; --i) putchar(a[i] + '0');
      putchar('\n');
    }
    
    int main() {
      read(a);
      print(a);
    
      return 0;
    }
    ```

## Arithmetic Operations

The difficulty of the four arithmetic operations varies. The simplest are high-precision addition and subtraction, followed by high-precision vs. single-precision (standard `int`) multiplication and high-precision vs. high-precision multiplication, and finally, high-precision vs. high-precision division.

We will implement the required functionality in this order.

### Addition

High-precision addition is essentially long addition.

![](./images/plus.svg)

Starting from the least significant digit, add the digits at corresponding positions of the two addends and check if the sum reaches or exceeds $10$. If it does, handle the carry: increment the result of the next higher position by $1$ and subtract $10$ from the current position's result.

```cpp
void add(int a[], int b[], int c[]) {
  clear(c);

  // In high-precision implementation, set array length LEN larger than input
  // Skipping the last few loops simplifies boundary condition handling
  // Since input won't exceed 1000 digits, looping to LEN - 1 = 1003 is sufficient
  for (int i = 0; i < LEN - 1; ++i) {
    // Add digits at the corresponding positions
    c[i] += a[i] + b[i];
    if (c[i] >= 10) {
      // Carry
      c[i + 1] += 1;
      c[i] -= 10;
    }
  }
}
```

Combining this with the previous section, we can create an addition calculator.

??? note "`adder.cpp`"
    ```cpp
    #include <cstdio>
    #include <cstring>
    
    constexpr int LEN = 1004;
    
    int a[LEN], b[LEN], c[LEN];
    
    void clear(int a[]) {
      for (int i = 0; i < LEN; ++i) a[i] = 0;
    }
    
    void read(int a[]) {
      static char s[LEN + 1];
      scanf("%s", s);
    
      clear(a);
    
      int len = strlen(s);
      for (int i = 0; i < len; ++i) a[len - i - 1] = s[i] - '0';
    }
    
    void print(int a[]) {
      int i;
      for (i = LEN - 1; i >= 1; --i)
        if (a[i] != 0) break;
      for (; i >= 0; --i) putchar(a[i] + '0');
      putchar('\n');
    }
    
    void add(int a[], int b[], int c[]) {
      clear(c);
    
      for (int i = 0; i < LEN - 1; ++i) {
        c[i] += a[i] + b[i];
        if (c[i] >= 10) {
          c[i + 1] += 1;
          c[i] -= 10;
        }
      }
    }
    
    int main() {
      read(a);
      read(b);
    
      add(a, b, c);
      print(c);
    
      return 0;
    }
    ```

### Subtraction

High-precision subtraction is essentially long subtraction.

![](./images/subtraction.svg)

Subtract digit by digit starting from the units place, borrowing $1$ from the next higher position when a negative result occurs. The overall logic is identical to addition.

```cpp
void sub(int a[], int b[], int c[]) {
  clear(c);

  for (int i = 0; i < LEN - 1; ++i) {
    // Subtract digit by digit
    c[i] += a[i] - b[i];
    if (c[i] < 0) {
      // Borrow
      c[i + 1] -= 1;
      c[i] += 10;
    }
  }
}
```

Replacing `add()` with `sub()` in the previous program gives us a subtraction calculator.

??? note "`subtractor.cpp`"
    ```cpp
    #include <cstdio>
    #include <cstring>
    
    constexpr int LEN = 1004;
    
    int a[LEN], b[LEN], c[LEN];
    
    void clear(int a[]) {
      for (int i = 0; i < LEN; ++i) a[i] = 0;
    }
    
    void read(int a[]) {
      static char s[LEN + 1];
      scanf("%s", s);
    
      clear(a);
    
      int len = strlen(s);
      for (int i = 0; i < len; ++i) a[len - i - 1] = s[i] - '0';
    }
    
    void print(int a[]) {
      int i;
      for (i = LEN - 1; i >= 1; --i)
        if (a[i] != 0) break;
      for (; i >= 0; --i) putchar(a[i] + '0');
      putchar('\n');
    }
    
    void sub(int a[], int b[], int c[]) {
      clear(c);
    
      for (int i = 0; i < LEN - 1; ++i) {
        c[i] += a[i] - b[i];
        if (c[i] < 0) {
          c[i + 1] -= 1;
          c[i] += 10;
        }
      }
    }
    
    int main() {
      read(a);
      read(b);
    
      sub(a, b, c);
      print(c);
    
      return 0;
    }
    ```

Try it out: input `1 2`—the output is `/9999999`. Wait, why did **OI Wiki** give me a broken piece of code?

In fact, the code above only handles cases where the minuend $a$ is greater than or equal to the subtrahend $b$. Handling the case where $a < b$ is simple:

$a - b = -(b - a)$

To calculate $b - a$, since $b > a$, you can call the `sub` function from the code above as `sub(b, a, c)`. To get $a - b$, simply prepend a negative sign to the result.

### Multiplication

#### High-Precision vs. Single-Precision

High-precision multiplication, i.e., long... wait, hold on!

Let's first consider a simpler case: one of the multipliers is a standard `int`. Is there a simple way to handle this?

An intuitive approach is to multiply each digit of $a$ by $b$. Numerically, this is correct, but it does not conform to decimal representation, so we need to reorganize it into the standard form.

During reorganization, we process carries digit by digit starting from the units place. However, the carry here can be very large, potentially much greater than $9$, because the product at each position can reach the order of $9b$. Therefore, the carry cannot be handled by a simple $-10$ operation; instead, we must use the quotient and remainder of division by $10$. See the code comments for details, or refer to the figure below showing the process of multiplying the high-precision number $1337$ by the single-precision number $42$.

![](./images/multiplication-short.svg)

Of course, for this reason, this method requires careful attention to the range of the multiplier $b$. If it is of the same order of magnitude as $10^9$ (or the upper bound of the corresponding integer type), use high-precision vs. single-precision multiplication with caution.

```cpp
void mul_short(int a[], int b, int c[]) {
  clear(c);

  for (int i = 0; i < LEN - 1; ++i) {
    // Multiply digit i of a by the multiplier and add to result
    c[i] += a[i] * b;

    if (c[i] >= 10) {
      // Handle carry
      // c[i] / 10 is the quotient added to the carry
      c[i + 1] += c[i] / 10;
      // c[i] % 10 is the remainder left at the current position
      c[i] %= 10;
    }
  }
}
```

#### High-Precision vs. High-Precision

If both multipliers are high-precision, long multiplication can be used effectively.

Recall that each step of long multiplication effectively calculates the sum of several $a \times b_i \times 10^i$ terms. For example, calculating $1337 \times 42$ involves calculating $1337 \times 2 \times 10^0 + 1337 \times 4 \times 10^1$.

Thus, we can decompose $b$ into all its digits, where each digit is a single-precision number. Multiply each with $a$, shift them to their respective positions, and add them up. Finally, handle the carries as in the previous example.

![](./images/multiplication-long.svg)

Note that this process is not exactly the same as standard long multiplication; our algorithm does not carry during each multiplication step but keeps the results in their corresponding positions, handling all carries at the end. This does not affect the final result.

```cpp
void mul(int a[], int b[], int c[]) {
  clear(c);

  for (int i = 0; i < LEN - 1; ++i) {
    // Calculate the i-th digit from low to high, handling carry simultaneously
    // The i-th loop adds the sum of products a[p] * b[q] where p + q = i to c[i]
    // This is equivalent to the standard multiplication sum but more concise
    for (int j = 0; j <= i; ++j) c[i] += a[j] * b[i - j];

    if (c[i] >= 10) {
      c[i + 1] += c[i] / 10;
      c[i] %= 10;
    }
  }
}
```

### Division

One way to implement high-precision division is long division.

![](./images/division.svg)

Long division can be viewed as a process of successive subtraction. For example, the calculation of the tens digit of the quotient in the figure above can be understood as: subtract $12$ from $45$ three times until the remainder is less than $12$; thus, this digit is $3$.

To reduce redundant operations, we pre-calculate the lengths of the dividend $l_a$ and the divisor $l_b$, and calculate the quotient from the index $l_a - l_b$ down to the lowest position. This is equivalent to aligning the highest digit of the first multiplication with the highest digit of the dividend in manual calculation.

The reference implementation includes a function `greater_eq()` to determine if the dividend, starting from `last_dg` as the lowest digit, can be further reduced by the divisor while remaining non-negative. For each digit of the quotient, we repeatedly call `greater_eq()` and use high-precision subtraction to subtract the divisor from the remainder whenever the condition holds, simulating the long division process.

```cpp
// Can the dividend a, starting at last_dg, subtract divisor b while remaining non-negative?
// len is the length of divisor b, precalculated to avoid repetition
bool greater_eq(int a[], int b[], int last_dg, int len) {
  // The remaining dividend might be longer than the divisor by at most 1 digit
  if (a[last_dg + len] != 0) return true;
  // Compare digit by digit from high to low
  for (int i = len - 1; i >= 0; --i) {
    if (a[last_dg + i] > b[i]) return true;
    if (a[last_dg + i] < b[i]) return false;
  }
  // Equality is also acceptable
  return true;
}

void div(int a[], int b[], int c[], int d[]) {
  clear(c);
  clear(d);

  int la, lb;
  for (la = LEN - 1; la > 0; --la)
    if (a[la - 1] != 0) break;
  for (lb = LEN - 1; lb > 0; --lb)
    if (b[lb - 1] != 0) break;
  if (lb == 0) {  // Divisor cannot be zero
    puts("> <");
    return;
  }

  // c is the quotient
  // d is the remainder of the dividend, becoming the final remainder
  for (int i = 0; i < la; ++i) d[i] = a[i];
  for (int i = la - lb; i >= 0; --i) {
    // Calculate the i-th digit of the quotient
    while (greater_eq(d, b, i, lb)) {
      // Subtract if possible
      // This section is high-precision subtraction
      for (int j = 0; j < lb; ++j) {
        d[i + j] -= b[j];
        if (d[i + j] < 0) {
          d[i + j + 1] -= 1;
          d[i + j] += 10;
        }
      }
      // Increment this digit of the quotient
      c[i] += 1;
      // Return to the start of the loop to re-check
    }
  }
}
```

## Introduction Complete!

By combining the implementations of the four arithmetic operations introduced above, you can complete the calculator program mentioned at the beginning.

??? note "`calculator.cpp`"
    ```cpp
    #include <cstdio>
    #include <cstring>
    
    constexpr int LEN = 1004;
    
    int a[LEN], b[LEN], c[LEN], d[LEN];
    
    void clear(int a[]) {
      for (int i = 0; i < LEN; ++i) a[i] = 0;
    }
    
    void read(int a[]) {
      static char s[LEN + 1];
      scanf("%s", s);
    
      clear(a);
    
      int len = strlen(s);
      for (int i = 0; i < len; ++i) a[len - i - 1] = s[i] - '0';
    }
    
    void print(int a[]) {
      int i;
      for (i = LEN - 1; i >= 1; --i)
        if (a[i] != 0) break;
      for (; i >= 0; --i) putchar(a[i] + '0');
      putchar('\n');
    }
    
    void add(int a[], int b[], int c[]) {
      clear(c);
    
      for (int i = 0; i < LEN - 1; ++i) {
        c[i] += a[i] + b[i];
        if (c[i] >= 10) {
          c[i + 1] += 1;
          c[i] -= 10;
        }
      }
    }
    
    void sub(int a[], int b[], int c[]) {
      clear(c);
    
      for (int i = 0; i < LEN - 1; ++i) {
        c[i] += a[i] - b[i];
        if (c[i] < 0) {
          c[i + 1] -= 1;
          c[i] += 10;
        }
      }
    }
    
    void mul(int a[], int b[], int c[]) {
      clear(c);
    
      for (int i = 0; i < LEN - 1; ++i) {
        for (int j = 0; j <= i; ++j) c[i] += a[j] * b[i - j];
    
        if (c[i] >= 10) {
          c[i + 1] += c[i] / 10;
          c[i] %= 10;
        }
      }
    }
    
    bool greater_eq(int a[], int b[], int last_dg, int len) {
      if (a[last_dg + len] != 0) return true;
      for (int i = len - 1; i >= 0; --i) {
        if (a[last_dg + i] > b[i]) return true;
        if (a[last_dg + i] < b[i]) return false;
      }
      return true;
    }
    
    void div(int a[], int b[], int c[], int d[]) {
      clear(c);
      clear(d);
    
      int la, lb;
      for (la = LEN - 1; la > 0; --la)
        if (a[la - 1] != 0) break;
      for (lb = LEN - 1; lb > 0; --lb)
        if (b[lb - 1] != 0) break;
      if (lb == 0) {
        puts("> <");
        return;
      }
    
      for (int i = 0; i < la; ++i) d[i] = a[i];
      for (int i = la - lb; i >= 0; --i) {
        while (greater_eq(d, b, i, lb)) {
          for (int j = 0; j < lb; ++j) {
            d[i + j] -= b[j];
            if (d[i + j] < 0) {
              d[i + j + 1] -= 1;
              d[i + j] += 10;
            }
          }
          c[i] += 1;
        }
      }
    }
    
    int main() {
      read(a);
    
      char op[4];
      scanf("%s", op);
    
      read(b);
    
      switch (op[0]) {
        case '+':
          add(a, b, c);
          print(c);
          break;
        case '-':
          sub(a, b, c);
          print(c);
          break;
        case '*':
          mul(a, b, c);
          print(c);
          break;
        case '/':
          div(a, b, c, d);
          print(c);
          print(d);
          break;
        default:
          puts("> <");
      }
    
      return 0;
    }
    ```

## Compressed-Digit High-Precision

### Introduction

Standard high-precision addition, subtraction, and multiplication split numbers into individual digits and perform operations digit by digit.

For example, when calculating $8192 \times 42$, if we use the high-precision vs. high-precision multiplication method, we are effectively calculating $(8000 + 100 + 90 + 2) \times (40 + 2)$.

When the number of digits is large, the number of split parts increases, and the efficiency of high-precision operations decreases.

Is there a way to optimize this?

The way we split the number does not affect the final result, so we can combine multiple digits.

### Process

In the example above, if we split every two digits, we get $(8100 + 92) \times 42$.

This splitting does not affect the final result, but because the number of split parts is reduced, the computational efficiency is improved.

Understanding this from the perspective of [Numeral Systems](./numeral-sys/base.md), we use a larger base (splitting every two digits is equivalent to using base $100$), reducing the number of digits involved in the operation and improving efficiency.

This is the core idea of **Compressed-Digit High-Precision**.

Below is the addition code for compressed-digit high-precision to further illustrate the implementation:

??? note "Reference Implementation of Compressed-Digit High-Precision Addition"
    ```cpp
    // a, b, and c are numbers in base p
    // Convert to decimal for final output
    void add(int a[], int b[], int c[]) {
      clear(c);
    
      for (int i = 0; i < LEN - 1; ++i) {
        c[i] += a[i] + b[i];
        if (c[i] >= p) {  // For standard high-precision operations, p=10
          c[i + 1] += 1;
          c[i] -= p;
        }
      }
    }
    ```

### Efficient Long Division with Compressed Digits

When using compressed-digit high-precision, if we still use the method described above for trial division, the computational constant will be very large because the number of trial divisions will be high. For example, in base $10000$, we would need an average of $5000$ trial divisions per digit, which is unacceptable. Therefore, we need a more efficient trial division method.

We can use `double` as a medium. Suppose the dividend has $4$ digits: $a_4, a_3, a_2, a_1$, and the divisor has $3$ digits: $b_3, b_2, b_1$. We only need to estimate a single-digit quotient: using base $base$, estimate the quotient using the formula $\dfrac{a_4 \cdot base + a_3}{b_3 + b_2 \cdot base^{-1} + (b_1 + 1) \cdot base^{-2}}$. Multi-digit estimation simply requires repeating this process. Since the divisor participates in the estimation with $3$-digit precision, we can guarantee that the estimated quotient $q'$ satisfies $q - 1 \le q' \le q$, meaning at most two trial divisions are needed per digit. We also require $base^3$ to be within the precision of `double`, i.e., $base^3 < 2^{53}$. Therefore, it is recommended not to exceed base $32768$ when using this method, otherwise, errors due to insufficient precision may occur.

Additionally, since the estimated quotient is always less than or equal to the actual quotient, there is room for further optimization. In most cases, we only estimate the quotient once per digit. Even if the estimated quotient for the next digit is $\ge base$ due to errors in the previous digit, it doesn't matter; we can simply handle the carries at the end. For example, if $base = 10$, to calculate $395081 / 9876$, the trial division steps are:

1.  First, estimate the quotient: $3950 / 988 = 3$. Then $395081 - (9876 \times 3 \times 10^1) = 98801$. An error occurred here, but we ignore it and proceed.
2.  Continue estimating the quotient for the remainder $98801$: $9880 / 988 = 10$. Then $98801 - (9876 \times 10 \times 10^0) = 41$, which is the final remainder.
3.  Sum the results of the trial division and handle carries: $3 \times 10^1 + 10 \times 10^0 = 40$, which is the accurate quotient.

Although the method looks simple, the implementation is prone to pitfalls. Therefore, a verified implementation is provided below for your reference, with important details noted in the comments.

??? note "Reference Implementation of Efficient Compressed-Digit Long Division"
    ```cpp
    // Full template and implementation: https://baobaobear.github.io/post/20210228-bigint1/
    // Subtract b * mul shifted by offset, used for division
    BigIntSimple &sub_mul(const BigIntSimple &b, int mul, int offset) {
      if (mul == 0) return *this;
      int borrow = 0;
      // Unlike subtraction, borrow can be large, requiring a different approach
      for (size_t i = 0; i < b.v.size(); ++i) {
        borrow += v[i + offset] - b.v[i] * mul - BIGINT_BASE + 1;
        v[i + offset] = borrow % BIGINT_BASE + BIGINT_BASE - 1;
        borrow /= BIGINT_BASE;
      }
      // Continue if there is still a borrow
      for (size_t i = b.v.size(); borrow; ++i) {
        borrow += v[i + offset] - BIGINT_BASE + 1;
        v[i + offset] = borrow % BIGINT_BASE + BIGINT_BASE - 1;
        borrow /= BIGINT_BASE;
      }
      return *this;
    }
    
    BigIntSimple div_mod(const BigIntSimple &b, BigIntSimple &r) const {
      BigIntSimple d;
      r = *this;
      if (absless(b)) return d;
      d.v.resize(v.size() - b.v.size() + 1);
      // Precalculate the reciprocal of the top three digits of the divisor + 1
      // db is the reciprocal of a3 + a2/base + (a1+1)/base^2, used to estimate quotient digits
      // This method works within int32 when BIGINT_BASE <= 32768
      // With int64, it works only when BIGINT_BASE <= 131072 (due to double precision)
      // Ensures the estimated q' satisfies q' <= q <= q' + 1
      // Each digit trial only needs one attempt, followed by unified carry handling
      // For larger bases, use a different trial division scheme
      double t = (b.get((unsigned)b.v.size() - 2) +
                  (b.get((unsigned)b.v.size() - 3) + 1.0) / BIGINT_BASE);
      double db = 1.0 / (b.v.back() + t / BIGINT_BASE);
      for (size_t i = v.size() - 1, j = d.v.size() - 1; j <= v.size();) {
        int rm = r.get(i + 1) * BIGINT_BASE + r.get(i);
        int m = std::max((int)(db * rm), r.get(i + 1));
        r.sub_mul(b, m, j);
        d.v[j] += m;
        if (!r.get(i + 1))  // Check if the highest digit is 0 to avoid edge cases
          --i, --j;
      }
      r.trim();
      // Correct the last digit of the result
      int carry = 0;
      while (!r.absless(b)) {
        r.subtract(b);
        ++carry;
      }
      // Correct the carry for each digit
      for (size_t i = 0; i < d.v.size(); ++i) {
        carry += d.v[i];
        d.v[i] = carry % BIGINT_BASE;
        carry /= BIGINT_BASE;
      }
      d.trim();
      d.sign = sign * b.sign;
      return d;
    }
    
    BigIntSimple operator/(const BigIntSimple &b) const {
      BigIntSimple r;
      return div_mod(b, r);
    }
    
    BigIntSimple operator%(const BigIntSimple &b) const {
      BigIntSimple r;
      div_mod(b, r);
      return r;
    }
    ```

## Karatsuba Multiplication

Let $n$ be the number of digits of the high-precision numbers. Standard high-precision vs. high-precision long multiplication takes $O(n^2)$ time. This section introduces a more efficient algorithm proposed by the Soviet (Russian) mathematician Anatoly Karatsuba, which is a divide-and-conquer algorithm.

Consider two large decimal integers $x$ and $y$, both containing $n$ digits (leading zeros allowed). Pick any $0 < m < n$, and let:

$$
\begin{aligned}
x &= x_1 \cdot 10^m + x_0, \\
y &= y_1 \cdot 10^m + y_0, \\
x \cdot y &= z_2 \cdot 10^{2m} + z_1 \cdot 10^m + z_0,
\end{aligned}
$$

where $x_0, y_0, z_0, z_1 < 10^m$. Then:

$$
\begin{aligned}
z_2 &= x_1 \cdot y_1, \\
z_1 &= x_1 \cdot y_0 + x_0 \cdot y_1, \\
z_0 &= x_0 \cdot y_0.
\end{aligned}
$$

Observe that:

$$
z_1 = (x_1 + x_0) \cdot (y_1 + y_0) - z_2 - z_0,
$$

Thus, to calculate $z_1$, we only need to calculate $(x_1 + x_0) \cdot (y_1 + y_0)$ and then subtract $z_0$ and $z_2$.

The above formula is the core of the Karatsuba algorithm, transforming a multiplication problem of length $n$ into $3$ subproblems of smaller length. If we let $m = \left\lceil \dfrac n 2 \right\rceil$ and denote the time complexity of the Karatsuba algorithm for two $n$-digit integers as $T(n)$, we have $T(n) = 3 \cdot T \left(\left\lceil \dfrac n 2 \right\rceil\right) + O(n)$. By the Master Theorem, $T(n) = \Theta(n^{\log_2 3}) \approx \Theta(n^{1.585})$.

The entire process can be implemented recursively. For clarity, the code below implements polynomial multiplication using the Karatsuba algorithm and handles all carries at the end.

??? note "karatsuba_mulc.cpp"
    ```cpp
    int *karatsuba_polymul(int n, int *a, int *b) {
      if (n <= 32) {
        // Calculate directly for small scales to avoid recursion overhead
        int *r = new int[n * 2 + 1]();
        for (int i = 0; i <= n; ++i)
          for (int j = 0; j <= n; ++j) r[i + j] += a[i] * b[j];
        return r;
      }
    
      int m = n / 2 + 1;
      int *r = new int[m * 4 + 1]();
      int *z0, *z1, *z2;
    
      z0 = karatsuba_polymul(m - 1, a, b);
      z2 = karatsuba_polymul(n - m, a + m, b + m);
    
      // Calculate z1
      // Temporary change, restore after calculation
      for (int i = 0; i + m <= n; ++i) a[i] += a[i + m];
      for (int i = 0; i + m <= n; ++i) b[i] += b[i + m];
      z1 = karatsuba_polymul(m - 1, a, b);
      for (int i = 0; i + m <= n; ++i) a[i] -= a[i + m];
      for (int i = 0; i + m <= n; ++i) b[i] -= b[i + m];
      for (int i = 0; i <= (m - 1) * 2; ++i) z1[i] -= z0[i];
      for (int i = 0; i <= (n - m) * 2; ++i) z1[i] -= z2[i];
    
      // Combine z0, z1, z2 to get the result
      for (int i = 0; i <= (m - 1) * 2; ++i) r[i] += z0[i];
      for (int i = 0; i <= (m - 1) * 2; ++i) r[i + m] += z1[i];
      for (int i = 0; i <= (n - m) * 2; ++i) r[i + m * 2] += z2[i];
    
      delete[] z0;
      delete[] z1;
      delete[] z2;
      return r;
    }
    
    void karatsuba_mul(int a[], int b[], int c[]) {
      int *r = karatsuba_polymul(LEN - 1, a, b);
      memcpy(c, r, sizeof(int) * LEN);
      for (int i = 0; i < LEN - 1; ++i)
        if (c[i] >= 10) {
          c[i + 1] += c[i] / 10;
          c[i] %= 10;
        }
      delete[] r;
    }
    ```

??? note "About `new` and `delete`"
    See [Memory Pool](../contest/common-tricks.md#memory-pool).

However, this implementation has a problem: in base $b$, each coefficient of the polynomial can reach the order of $n \cdot b^2$, which may cause integer overflow in compressed-digit high-precision implementations. If carries are handled during polynomial multiplication, the result of $x_1 + x_0$ and $y_1 + y_0$ can reach $2 \cdot b^m$, adding an extra digit (if the $x_1 - x_0$ calculation method is used, negative numbers must be handled specially). Therefore, the implementation method should be chosen based on the actual application scenario.

## Efficient Large Integer Multiplication Based on Polynomials

If the data scale reaches $10^{10^5}$ or larger, standard high-precision multiplication may time out. This section introduces methods to optimize such multiplication using polynomials.

For an $n$-digit decimal integer $a$, it can be viewed as a polynomial $A = a_0 10^0 + a_1 10^1 + \cdots + a_{n-1} 10^{n-1}$, where each coefficient is an integer not exceeding $10$. This transforms the multiplication of two integers into the multiplication of two polynomials.

Standard polynomial multiplication still has a time complexity of $O(n^2)$, but it can be optimized using algorithms like [Fast Fourier Transform (FFT)](poly/fft.md) or [Number Theoretic Transform (NTT)](poly/ntt.md) from the polynomial section, resulting in a time complexity of $O(n \log n)$.

## Encapsulated Class

[Here](https://paste.ubuntu.com/p/7VKYzpC7dn/) is an encapsulated high-precision integer class, and [here](https://github.com/Baobaobear/MiniBigInteger/blob/main/bigint_tiny.h) is a super-mini implementation class that supports dynamic length and the four arithmetic operations.

??? note "Here is another template"
    ```cpp
    constexpr int MAXN = 9999;
    // MAXN is the maximum value of a single digit
    constexpr int MAXSIZE = 10024;
    // MAXSIZE is the number of digits
    constexpr int DLEN = 4;
    
    // DLEN records the compression factor
    struct Big {
      int a[MAXSIZE], len;
      bool flag;  // Mark the '-' sign
    
      Big() {
        len = 1;
        memset(a, 0, sizeof a);
        flag = false;
      }
    
      Big(const int);
      Big(const char*);
      Big(const Big&);
      Big& operator=(const Big&);
      Big operator+(const Big&) const;
      Big operator-(const Big&) const;
      Big operator*(const Big&) const;
      Big operator/(const int&) const;
      // TODO: Big / Big;
      Big operator^(const int&) const;
      // TODO: Big ^ Big;
    
      // TODO: Big bitwise operations
    
      int operator%(const int&) const;
      // TODO: Big ^ Big;
      bool operator<(const Big&) const;
      bool operator<(const int& t) const;
      void print() const;
    };
    
    Big::Big(const int b) {
      int c, d = b;
      len = 0;
      memset(a, 0, sizeof a);
      while (d > MAXN) {
        c = d - (d / (MAXN + 1) * (MAXN + 1));
        d = d / (MAXN + 1);
        a[len++] = c;
      }
      a[len++] = d;
    }
    
    Big::Big(const char* s) {
      int t, k, index, l;
      memset(a, 0, sizeof a);
      l = strlen(s);
      len = l / DLEN;
      if (l % DLEN) ++len;
      index = 0;
      for (int i = l - 1; i >= 0; i -= DLEN) {
        t = 0;
        k = i - DLEN + 1;
        if (k < 0) k = 0;
        for (int j = k; j <= i; ++j) t = t * 10 + s[j] - '0';
        a[index++] = t;
      }
    }
    
    Big::Big(const Big& T) : len(T.len) {
      memset(a, 0, sizeof a);
      for (int i = 0; i < len; ++i) a[i] = T.a[i];
      // TODO: Overload here?
    }
    
    Big& Big::operator=(const Big& T) {
      memset(a, 0, sizeof a);
      len = T.len;
      for (int i = 0; i < len; ++i) a[i] = T.a[i];
      return *this;
    }
    
    Big Big::operator+(const Big& T) const {
      Big t(*this);
      int big = len;
      if (T.len > len) big = T.len;
      for (int i = 0; i < big; ++i) {
        t.a[i] += T.a[i];
        if (t.a[i] > MAXN) {
          ++t.a[i + 1];
          t.a[i] -= MAXN + 1;
        }
      }
      if (t.a[big])
        t.len = big + 1;
      else
        t.len = big;
      return t;
    }
    
    Big Big::operator-(const Big& T) const {
      int big;
      bool ctf;
      Big t1, t2;
      if (*this < T) {
        t1 = T;
        t2 = *this;
        ctf = true;
      } else {
        t1 = *this;
        t2 = T;
        ctf = false;
      }
      big = t1.len;
      int j = 0;
      for (int i = 0; i < big; ++i) {
        if (t1.a[i] < t2.a[i]) {
          j = i + 1;
          while (t1.a[j] == 0) ++j;
          --t1.a[j--];
          // WTF?
          while (j > i) t1.a[j--] += MAXN;
          t1.a[i] += MAXN + 1 - t2.a[i];
        } else
          t1.a[i] -= t2.a[i];
      }
      t1.len = big;
      while (t1.len > 1 && t1.a[t1.len - 1] == 0) {
        --t1.len;
        --big;
      }
      if (ctf) t1.a[big - 1] = -t1.a[big - 1];
      return t1;
    }
    
    Big Big::operator*(const Big& T) const {
      Big res;
      int up;
      int te, tee;
      for (int i = 0; i < len; ++i) {
        up = 0;
        for (int j = 0; j < T.len; ++j) {
          te = a[i] * T.a[j] + res.a[i + j] + up;
          if (te > MAXN) {
            tee = te - te / (MAXN + 1) * (MAXN + 1);
            up = te / (MAXN + 1);
            res.a[i + j] = tee;
          } else {
            up = 0;
            res.a[i + j] = te;
          }
        }
        if (up) res.a[i + T.len] = up;
      }
      res.len = len + T.len;
      while (res.len > 1 && res.a[res.len - 1] == 0) --res.len;
      return res;
    }
    
    Big Big::operator/(const int& b) const {
      Big res;
      // Remainder * (MAXN + 1) may exceed int range, use long long
      long long down = 0;
      for (int i = len - 1; i >= 0; --i) {
        long long cur = a[i] + down * (MAXN + 1);
        res.a[i] = cur / b;
        down = cur % b;
      }
      res.len = len;
      while (res.len > 1 && res.a[res.len - 1] == 0) --res.len;
      return res;
    }
    
    int Big::operator%(const int& b) const {
      // Remainder * (MAXN + 1) may exceed int range, use long long
      long long d = 0;
      for (int i = len - 1; i >= 0; --i) d = (d * (MAXN + 1) + a[i]) % b;
      return d;
    }
    
    Big Big::operator^(const int& n) const {
      Big t(*this), res(1);
      int y = n;
      while (y) {
        if (y & 1) res = res * t;
        t = t * t;
        y >>= 1;
      }
      return res;
    }
    
    bool Big::operator<(const Big& T) const {
      int ln;
      if (len < T.len) return true;
      if (len == T.len) {
        ln = len - 1;
        while (ln >= 0 && a[ln] == T.a[ln]) --ln;
        if (ln >= 0 && a[ln] < T.a[ln]) return true;
        return false;
      }
      return false;
    }
    
    bool Big::operator<(const int& t) const {
      Big tee(t);
      return *this < tee;
    }
    
    void Big::print() const {
      printf("%d", a[len - 1]);
      for (int i = len - 2; i >= 0; --i) printf("%04d", a[i]);
    }
    
    void print(const Big& s) {
      int len = s.len;
      printf("%d", s.a[len - 1]);
      for (int i = len - 2; i >= 0; --i) printf("%04d", s.a[i]);
    }
    
    char s[100024];
    ```

## Practice Problems

-   [NOIP 2012 King's Game](https://loj.ac/problem/2603)
-   [SPOJ - Fast Multiplication](http://www.spoj.com/problems/MUL/en/)
-   [SPOJ - GCD2](http://www.spoj.com/problems/GCD2/)
-   [UVa - Division](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1024)
-   [UVa - Fibonacci Freeze](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=436)
-   [Codeforces - Notepad](http://codeforces.com/contest/17/problem/D)

## References

1.  [Karatsuba algorithm - Wikipedia](https://en.wikipedia.org/wiki/Karatsuba_algorithm)
