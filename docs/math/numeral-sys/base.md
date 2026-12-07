author: c-forrest, Enter-tainer, hhc0001, Ir1d, KingMario, ksyx, Lutra-Fs, MegaOwIer, niujiaxing, StudyingFather, Tiphereth-A, TOMWT-qwq, ZnPdCo

**Positional notation**, also known as **carry system**, **radix system**, **positional notation**, **place-value notation**, or **positional numeral system**, is a numeral system that can represent all natural numbers using a finite set of symbols. The number of symbols available in a positional system is called the **radix** or **base**. A positional system with radix $n$ is called an $n$-ary system ($n>1$). For example, in the most commonly used decimal system, we typically use only the ten symbols `0, 1, 2, 3, 4, 5, 6, 7, 8, 9` for counting. "Carrying" refers to the operation where "when a certain digit reaches the radix, it is reset to 0 and the next higher digit is incremented by 1."

In general, an $n$-ary number is often denoted as $(a_k\cdots a_1a_0)_n$, $(a_k\cdots a_1a_0)_{(n)}$, ${a_k\cdots a_1a_0}_{(n)}$, ${a_k\cdots a_1a_0}_{n}$, etc. If the radix is implicit from the context, we can also omit the subscript. Note that $a_k\cdots a_1a_0$ here is not the product of $k+1$ numbers, but a sequence of digits.

For a $k$-ary number $a_n\cdots a_1a_0$, the value it represents is $a_nk^n+\cdots+a_1k^1+a_0k^0=\sum_{i=0}^n a_ik^i$. For a number $m$, suppose its $k$-ary representation is $a_n\cdots a_1a_0$, then we have:

$$
\begin{array}{cc}
    a_0=m-q_0k,&q_0=f(m/k),\\
    a_1=q_0-q_1k,&q_1=f(q_0/k),\\
    \vdots&\vdots\\
    a_n=q_{n-1}-q_nk,&q_n=f(q_{n-1}/k)=0,\\
\end{array}
$$

where $f(x)=\lfloor x\rfloor$.

The length of the representation of a number $n$ in base $k$ is $\lceil\log_k (n+1)\rceil$.

We generally indicate decimals by adding a decimal point `.` [^note4], negative numbers by adding a minus sign `-`, and purely repeating decimals by adding an overline over the repeating block at the end of the fractional part, etc. For readability, we can insert separator symbols (such as spaces, `,`, `'`, etc.) every few digits, such as $12~345$ representing $12345$.

In computers, the more commonly used positional systems are binary, octal, and hexadecimal.

## Conversions Between Different Positional Systems

### Decimal to Other Bases

Here we use binary as an example to demonstrate; the principle for other bases is similar.

For the integer part, continuously divide by $2$ until the quotient is $0$, and arrange the resulting remainders from bottom to top to get the integer part of the binary number. For the fractional part, continuously multiply by $2$, extract the integer part each time, and continue calculating with the remaining fractional part until the fractional part is $0$. Arrange the extracted integer parts from top to bottom to get the fractional part of the binary number.

???+ example "Example"
    Convert $35.25$ into a binary number.
    
    Integer part:
    
    $$
    \begin{aligned}
        35/2&=17  &\dots 1,\\
        17/2&=8   &\dots 1,\\
        8/2&=4    &\dots 0,\\
        4/2&=2    &\dots 0,\\
        2/2&=1    &\dots 0,\\
        1/2&=0    &\dots 1.
    \end{aligned}
    $$
    
    Fractional part:
    
    $$
    \begin{aligned}
        0.25\times 2&=0.5  &\dots 0,\\
        0.5\times 2&=1     &\dots 1.
    \end{aligned}
    $$
    
    That is, $35.25 = (100011.01)_2$.

???+ note "Implementation"
    ```cpp
    #include <algorithm>
    #include <string>

    // only non-negative
    // 2 <= base && base <= 36
    std::string from_dec(int x, int base) {
      if (x == 0) return "0";
      std::string res;
      while (x) {
        int r = x % base;
        x /= base;

        // Method 1
        res.push_back(r < 10 ? '0' + r : 'A' + r - 10);
        // Method 2
        // const static std::string digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        // res.push_back(digits[r]);
      }
      std::reverse(res.begin(), res.end());
      return res;
    }
    ```

### Other Bases to Decimal

Still taking binary as an example. To convert a binary number to a decimal number, simply multiply the value of each digit by $2^i$, where $i$ is the position of the current digit, and the units place has a position of $0$.

???+ example "Example"
    Convert $(11010.01)_{2}$ into a decimal number.
    
    $$
    \begin{aligned}
        (11010.01)_{2}&=\phantom{+~}1\times 2^4+1\times 2^3+0\times 2^2+1\times 2^1+0\times 2^0\\
        &\phantom{=}+~0\times 2^{-1}+1\times 2^{-2} \\
                    &=26.25.
    \end{aligned}
    $$
    
    That is, $(11010.01)_2 = (26.25)_{10}$.

???+ note "Implementation"
    ```cpp
    #include <cctype>
    #include <string>

    // only non-negative
    // 2 <= base && base <= 36
    int to_dec(std::string const& s, int base) {
      int res = 0;
      for (char c : s) {
        res *= base;
        if (isdigit(c))
          res += c - '0';
        else if (isupper(c))
          res += c - 'A' + 10;
        else if (islower(c))
          res += c - 'a' + 10;
      }
      return res;
    }
    ```

### Conversions Between Binary, Octal, and Hexadecimal

One octal digit can be represented by 3 binary digits (since $2^3 = 8$), and one hexadecimal digit can be represented by 4 binary digits ($2^4 = 16$). The reverse is also true.

## Method of Complements

See also: [Ones' and Two's Complement](../bit.md#integers-and-bit-sequences)

The **method of complements** is a technique for representing negative numbers using positive numbers, allowing subtraction to be performed using the same algorithms, circuits, or mechanical structures as positive number addition. The method of complements is widely used in calculator and computer design to simplify structure.

For an $n$-digit number $a$ in base $b$, its **radix complement** (referred to as the $b$'s complement) is $b^n-a$, and its **diminished radix complement** (referred to as the $(b-1)$'s complement, or simply **diminished complement**) is $b^n-1-a$. In binary, the radix complement is called the two's complement, and the diminished radix complement is called the ones' complement; in decimal, the radix complement is called the ten's complement, and the diminished radix complement is called the nine's complement; and so on for other bases.

For two $n$-digit numbers $x, y$ in base $b$, when calculating $x-y$, we have the following methods (if the result exceeds $n$ digits, the high-order overflow is discarded):

1. Consider the diminished complement of $x$, $x'=b^n-1-x$. Calculate $x'+y=b^n-1-x+y$, then the diminished complement of this result is the answer.
2. Consider the diminished complement of $y$, $y'=b^n-1-y$. Calculate $x+y'=b^n-1+x-y$, and adding $1$ directly yields the answer.
3. Consider the radix complement of $x$, $x'=b^n-x$. Calculate $x'+y=b^n-x+y$, then the radix complement of this result is the answer.
4. Consider the radix complement of $y$, $y'=b^n-y$. Calculate $x+y'=b^n+x-y$, which is the answer.

In addition, for a number in base $k$, let $d=k-1$, then $\cdots dd=:\overline{d}=\sum_{i=0}^{\infty} dk^i=-1$. Therefore, for an $n$-digit number $x$, if we let its radix complement in base $k$ be represented as $a_{n-1}\cdots a_1a_0$, then $\overline{d}a_{n-1}\cdots a_1a_0$ represents $\sum_{i=0}^{n-1}a_ik^i+\sum_{i=n}^{\infty} dk^i=k^n-x+(-k^n)=-x$. This concept of "infinite-digit numbers" can be generalized to [**$p$-adic numbers**](https://en.wikipedia.org/wiki/P-adic_number).

Furthermore, we have an interesting theorem concerning complements and purely repeating decimals:

???+ note "Midy's Theorem"
    Let $a$ be a positive integer, $p$ be a positive prime, and let $a/p$ be represented in base $b$ as $0.\overline{a_1a_2\cdots a_l}$, where $l$ is the length of the (shortest) repeating period. If $l$ is even [^note5], let $l=2k$, then $a_1a_2\cdots a_k$ is the diminished complement of $a_{k+1}a_{k+2}\cdots a_{2k}$, meaning:
    
    - $a_i+a_{i+k}=b-1$,
    - $a_1a_2\cdots a_k+a_{k+1}a_{k+2}\cdots a_{2k}=b^k-1$.
    
    Furthermore, if $l$ has a non-trivial factor $k$ such that $l=nk$, then $\sum_{i=0}^{n-1}a_{ik+1}a_{ik+2}\cdots a_{(i+1)k}$ is a multiple of $b^k-1$.

??? example "Example"
    For $1/19=0.\overline{052~631~578~947~368~421}=0.\overline{032~745}_{(8)}$, we have:
    
    - $052~631~578+947~368~421=999~999~999$,
    - $052+631+578+947+368+421=3\times 999$,
    - $032_{(8)}+745_{(8)}=777_{(8)}$,
    - $03_{(8)}+27_{(8)}+45_{(8)}=77_{(8)}$.

??? note "Proof"
    For $a, b, p, l, n, k$ in the theorem, it is straightforward to see that $1\leq a<p$, $b>1$, and $(a,p)=(b,p)=1$.
    
    For integers $0\leq i<l$, let $f(i)=b^i\cdot a/p-\lfloor b^i\cdot a/p\rfloor$, we have
    
    $$
    0<f(i)=0.\overline{a_{i+1}a_{i+2}\cdots a_{nk}a_1a_2\cdots a_i}<1 \implies 0<pf(i)<p.
    $$
    
    Noting that $pf(i)\in\mathbf{N}_+$ and $pf(i)\equiv ab^i\pmod p$, it follows that $pf(i)=ab^i\bmod p$.
    
    Let $S_n=\sum_{i=0}^{n-1}f(ik)=\sum_{i=0}^{n-1}0.\overline{a_{ik+1}a_{ik+2}\cdots a_{nk}a_1a_2\cdots a_{ik}}$. We can "exchange" several digits among the fractions (for example, $0.\overline{{\color{Orchid}{14}}{\color{RoyalBlue}{28}}{\color{YellowGreen}{57}}}+0.\overline{{\color{RoyalBlue}{28}}{\color{YellowGreen}{57}}{\color{Orchid}{14}}}+0.\overline{{\color{YellowGreen}{57}}{\color{Orchid}{14}}{\color{RoyalBlue}{28}}}=0.\overline{\color{Orchid}{141414}}+0.\overline{\color{RoyalBlue}{282828}}+0.\overline{\color{YellowGreen}{575757}}=0.\overline{\color{Orchid}{14}}+0.\overline{\color{RoyalBlue}{28}}+0.\overline{\color{YellowGreen}{57}}=14/99+28/99+57/99=1$), then
    
    $$
    \begin{aligned}
        S_n&=\sum_{i=0}^{n-1}0.\overline{a_{ik+1}a_{ik+2}\cdots a_{(i+1)k}}\\
        &=\sum_{i=0}^{n-1}a_{ik+1}a_{ik+2}\cdots a_{(i+1)k}/\left(b^k-1\right),
    \end{aligned}
    $$
    
    Consequently,
    
    $$
    pS_n=p\sum_{i=0}^{n-1}a_{ik+1}a_{ik+2}\cdots a_{(i+1)k}/\left(b^k-1\right)= \sum_{i=0}^{n-1} \left(ab^{ik}\bmod p\right),
    $$
    
    Therefore,
    
    $$
    \sum_{i=0}^{n-1}a_{ik+1}a_{ik+2}\cdots a_{(i+1)k}=\left(b^k-1\right)\frac{\sum_{i=0}^{n-1} \left(ab^{ik}\bmod p\right)}{p}.
    $$
    
    If $p\mid \left(b^k-1\right)$, noting that
    
    $$
    \left(b^k-1\right)a/p=a_1a_2\cdots a_k.\overline{a_{k+1}a_{k+2}\cdots a_{nk}a_1a_2\cdots a_k}-0.\overline{a_{1}a_{2}\cdots a_{nk}},
    $$
    
    then $a_{k+1}a_{k+2}\cdots a_{nk}a_1a_2\cdots a_k=a_{1}a_{2}\cdots a_{nk}$, which further implies $a_1a_2\cdots a_k=a_{k+1}a_{k+2}\cdots a_{2k}=\dots=a_{(n-1)k+1}a_{(n-1)k+2}\cdots a_{nk}$, meaning $0.\overline{a_1a_2\cdots a_l}=0.\overline{a_1a_2\cdots a_k}$. This contradicts the definition of $l$, so $p\nmid \left(b^k-1\right)$.
    
    Thus, there exists a positive integer $c=\dfrac{\sum_{i=0}^{n-1} \left(ab^{ik}\bmod p\right)}{p}$ such that
    
    $$
    \sum_{i=0}^{n-1}a_{ik+1}a_{ik+2}\cdots a_{(i+1)k}=c\left(b^k-1\right).
    $$

???+ note "Corollary"
    For $b, n, k, p$ defined above, we have
    
    $$
    \sum_{i=0}^{n-1} b^{ik}\equiv 0\pmod p.
    $$

## Generalized Numeral Systems

In a standard numeral system, the base $b$ is always a fixed positive number, and each digit is chosen from $b$ different symbols to represent a non-negative number (ignoring decimal points and negative signs). In fact, there are still many numeration and numeral systems with similar characteristics that do not completely conform to the rules of standard numeral systems. We call such numeral systems **generalized numeral systems** or **non-standard positional numeral systems**. Below we introduce several common generalized numeral systems.

### Bijective Numeral System

Standard numeral systems cannot establish a bijection with the numbers they represent (for example, $1$, $01$, and $001$ represent the same number)[^note1], whereas a **bijective numeral system** can establish a bijection with the numbers it represents.

The bijective base-$k$ ($k\geq 1$) system uses the digit set $\{1,2,\dots,k\}$ to uniquely represent a number, according to the following rules:

1. Use the empty string to represent $0$;
2. Use the non-empty string $a_n\cdots a_1a_0$ to represent the number $a_nk^n+\cdots+a_1k^1+a_0k^0=\sum_{i=0}^n a_ik^i$.

For a positive number $m$, suppose its representation in the bijective base-$k$ system is $a_n\cdots a_1a_0$, then we have:

$$
\begin{array}{cc}
    a_0=m-q_0k,&q_0=f(m/k),\\
    a_1=q_0-q_1k,&q_1=f(q_0/k),\\
    \vdots&\vdots\\
    a_n=q_{n-1}-q_nk,&q_n=f(q_{n-1}/k)=0,\\
\end{array}
$$

where $f(x)=\lceil x\rceil-1$.

For example, column labels in Microsoft Excel use the bijective base-$26$ system.

In the bijective numeral system, we have the [Unary numeral system](https://en.wikipedia.org/wiki/Unary_numeral_system). In the unary system, non-empty strings consist solely of $1$, and the length of the string represents the number itself.

Similar to the discussion under [Method of complements](#method-of-complements), in a bijective base-$k$ system where $k>1$, let $d=k-1$, then $\cdots dd=:\overline{d}=\sum_{i=0}^{\infty} dk^i=-1$, and further $\overline{d}k=0$. Therefore, if the representation of $x$ in the bijective base-$k$ system is $a_{n-1}\cdots a_1a_0$, then $\overline{d}ka_{n-1}\cdots a_1a_0$ represents $-x$.

Below are some properties of bijective base-$k$ numbers:

- There are $k^l$ numbers of length $l\geq 0$.
- When $k\geq 2$, the length of the representation of a number $n$ in the bijective base-$k$ system is $\lfloor\log_k (n+1)(k-1)\rfloor$.
- When $k\geq 2$, if the representation of a number $n$ in base $k$ contains no $0$, then its representation in base $k$ is identical to its representation in the bijective base-$k$ system.

The conversion from a bijective base-$k$ number to decimal is the same as the conversion from a standard base-$k$ number to decimal. Below is the reference implementation for converting from decimal to a bijective base-$k$ number:

???+ note "Implementation"
    ```cpp
    #include <algorithm>
    #include <string>

    // only non-negative
    // 1 <= base && base < 36
    std::string from_dec_bi(int x, int base) {
      std::string res;
      while (x > 0) {
        int q = (x + base - 1) / base - 1, r = x - q * base;
        x = q;

        // Method 1
        res.push_back(r < 10 ? '0' + r : 'A' + r - 10);
        // Method 2
        // const static std::string digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        // res.push_back(digits[r]);
      }
      std::reverse(res.begin(), res.end());
      return res;
    }
    ```

### Signed-Digit Numeral Systems

Some positional numeral systems allow negative numbers to appear among the digits, such as [Balanced Ternary](./balanced-ternary.md).

### Gray Code

Main article: [Gray Code](./gray-code.md)

Gray code, also known as **reflected binary code** (RBC), is a special binary numeral system commonly used in data error detection.

### Negative and Complex Base Systems

We know that for a base-$k$ number $a_n\cdots a_1a_0$, the value it represents is $\sum_{i=0}^n a_ik^i$. With a slight modification, we can define a base-$(-k)$ number ${a_n\cdots a_1a_0}_{(-k)}$ to represent $\sum_{i=0}^n a_i(-k)^i$, where $a_n,\dots,a_1,a_0\in \{0,1,\dots,k-1\}$. For example, $12345_{(-10)}=8265_{(10)}$. This type of numeral system is called a [negative-base system](https://en.wikipedia.org/wiki/Negative_base).

Similarly, we can also define [complex-base systems](https://en.wikipedia.org/wiki/Complex-base_system), such as the [quater-imaginary base](https://en.wikipedia.org/wiki/Quater-imaginary_base) (using base $2\mathrm{i}$), and we can also define [non-integer bases of numeration](https://en.wikipedia.org/wiki/Non-integer_base_of_numeration) used to represent real numbers via [$\beta$-expansions](https://en.wikipedia.org/wiki/Non-integer_base_of_numeration), etc.

### Mixed Radix Systems

In standard numeral systems, the base corresponding to each digit position is fixed, whereas mixed radix systems allow each digit position to correspond to a different base. The most common application of mixed radix numeral systems is timekeeping: hours use base $24$, while minutes and seconds use base $60$.

A number $a_n\cdots a_1a_0$ in base $b$ represents $\sum_{i=0}^n a_ib^i$, whereas in a mixed radix system, it represents $\sum_{i=0}^n a_i\prod_{j=0}^{i-1}b_j$, where $b_j$ is the base corresponding to $a_j$.

In competitive programming, the most common mixed radix numeral system is the [factorial number system](https://en.wikipedia.org/wiki/Factorial_number_system), where numbers can be denoted as ${a_n\cdots a_1a_0}_{~!}$, representing the value $\sum_{i=0}^na_i i!$[^note2]. Applications of the factorial number system in competitive programming can be found in [Lehmer Code / Cantor Expansion](../permutation.md#ranking).

???+ note "Implementation (Decimal to Factorial Number System)"
    ```cpp
    #include <algorithm>
    #include <string>

    // only non-negative
    std::string from_dec_factorial(int x) {
      if (x == 0) return "0";
      std::string res;
      int base = 1;
      while (x) {
        int r = x % base;
        x /= base++;

        // Method 1
        res.push_back(r < 10 ? '0' + r : 'A' + r - 10);
        // Method 2
        // const static std::string digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        // res.push_back(digits[r]);
      }
      std::reverse(res.begin(), res.end());
      return res;
    }
    ```

???+ note "Implementation (Factorial Number System to Decimal)"
    ```cpp
    #include <cctype>
    #include <string>

    // only non-negative
    int to_dec_factorial(std::string const& s) {
      int res = 0, base = s.size();
      for (char c : s) {
        res *= base--;
        if (isdigit(c))
          res += c - '0';
        else if (isupper(c))
          res += c - 'A' + 10;
        else if (islower(c))
          res += c - 'a' + 10;
      }
      return res;
    }
    ```

## Implementation in C++

For non-negative numbers, C++ uses `<prefix><digits><suffix>` to represent an integer literal, where both `<digits>` and `<suffix>` can be empty. The `<suffix>` is used to indicate the type of the literal, such as `u` or `U` for `unsigned`, `l` or `L` for `long`, etc. Regarding the `<prefix>`:

- When the `<prefix>` is `0x` or `0X`, it represents a hexadecimal literal, in which case characters in `<digits>` can only be chosen from `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, a, A, b, B, c, C, d, D, e, E, f, F`. For example, `0x1234ABCD` is $\text{1234ABCD}_{(16)}=305~441~741$;
- When the `<prefix>` is `0`, it represents an octal literal, in which case characters in `<digits>` can only be chosen from `0, 1, 2, 3, 4, 5, 6, 7`. For example, `01234567` is $1234567_{(8)}=342391$;[^note3]
- When the `<prefix>` is `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, or `9`, it represents a decimal literal, in which case characters in `<digits>` can only be chosen from `0, 1, 2, 3, 4, 5, 6, 7, 8, 9`;
- Starting from C++14, when the `<prefix>` is `0b` or `0B`, it represents a binary literal, in which case characters in `<digits>` can only be chosen from `0, 1`. For example, `0b11001010` is $11001010_{(2)}=202$.

## References and Notes

- [Positional notation - Wikipedia](https://en.wikipedia.org/wiki/Positional_notation)
- [Method of complements - Wikipedia](https://en
