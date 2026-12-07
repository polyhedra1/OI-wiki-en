author: 383494, buuzzing, c-forrest, cr4c1an, Emp7iness, Enter-tainer, Great-designer, HeRaNO, jifbt, Kaiser-Yang, Koishilll, ksyx, Marcythm, Qiu-Quanzhi, Saisyc, sshwy, StarryReverie, StudyingFather, Tiphereth-A, Xeonacid, xyf007

An important component of number theory in competitive programming is **modular arithmetic**, which involves performing various integer operations under a certain modulus. Beyond basic arithmetic operations and exponentiation, one can also conveniently perform operations such as taking logarithms, extracting roots, computing factorials, and calculating binomial coefficients.

Modular arithmetic frequently appears in a wide range of problems, not limited to number theory alone. The actual answer to many problems can be extremely large, exceeding the storage range of standard integer types. To avoid introducing arbitrary-precision arithmetic and outputting excessively long numbers, problems often require the answer to be taken modulo a number before outputting. This demands a high level of proficiency in various modular arithmetic techniques.

## Integer Division and Modulo Operations in C/C++

In C/C++, integer division and modulo operations differ from the customary mathematical definitions of modulo and division.

For all standard versions of C/C++, it is specified that in integer division:

1. When the divisor is 0, the behavior is undefined;
2. Otherwise, the result of `(a / b) * b + a % b` is equal to `a`.

In other words, the sign of the modulo operation depends on how division rounds; and how division rounds is implementation-defined (determined by the compiler).

Starting from the [C99](https://en.cppreference.com/w/c/language/operator_arithmetic) and [C++11](https://en.cppreference.com/w/cpp/language/operator_arithmetic) standards, it is specified that **division truncates towards zero** (discarding the fractional part); and the sign of the modulo is the same as that of the dividend. From then on, the following assertion is guaranteed to be true:

```c
assert(5 % 3 == 2);
assert(5 % -3 == 2);
assert(-5 % 3 == -2);
assert(-5 % -3 == -2);
```

## Modular Integer Class

Modular arithmetic can be viewed as performing various operations on [congruence classes](./basic.md#congruence-classes-and-residue-systems) under a specific modulus. If a congruence class is represented by a struct, and operations such as addition, subtraction, and multiplication between congruence classes are encapsulated as struct methods or operator overloads, modular arithmetic can be naturally implemented as a modular integer class. Below is a simple example that supports addition, subtraction, multiplication, and binary exponentiation for $32$-bit signed integers under a modulus $M < 2^{30}$:

???+ example "A Simple Modular Integer Class"
    ```cpp
    // A simple ModInt implementation.
    template <int M>
    struct ModInt {
      struct skip_mod {};

      ModInt(int v, skip_mod) : v(v) {}

      int v;

      ModInt() : v(0) {}

      // Initialization: find remainder.
      // Equivalent to: v = int((x % M + M) % M)
      ModInt(long long x) {
        x %= M;
        if (x < 0) x += M;
        v = int(x);
      }

      // Addition.
      // Equivalent to: ModInt((l.v + r.v) % M)
      friend ModInt operator+(ModInt l, ModInt r) {
        int res = l.v + r.v;
        if (res >= M) res -= M;
        return ModInt(res, skip_mod{});
      }

      // Subtraction.
      // Equivalent to: ModInt((l.v - r.v + M) % M)
      friend ModInt operator-(ModInt l, ModInt r) {
        int res = l.v - r.v;
        if (res < 0) res += M;
        return ModInt(res, skip_mod{});
      }

      // Multiplication.
      friend ModInt operator*(ModInt l, ModInt r) {
        return ModInt(1LL * l.v * r.v % M, skip_mod{});
      }

      // Exponentiation.
      ModInt pow(long long b) const {
        ModInt res{1}, po{*this};
        for (; b; b >>= 1) {
          if (b & 1) res = res * po;
          po = po * po;
        }
        return res;
      }
    };
    ```

This implementation intentionally reduces the number of modulo operations because modulo operations are usually much more time-consuming than ordinary addition, subtraction, multiplication, or comparison operations. Equivalent and more direct implementation approaches are provided in the code comments. The main idea behind these simple optimizations is that when two integers in $[0, M)$ undergo addition or subtraction, the result is guaranteed to fall within the interval $(-M, 2M)$. Therefore, a single addition or subtraction can adjust the value back into the interval $[0, M)$. The exponentiation operation in this implementation utilizes the technique of [binary exponentiation](../binary-exponentiation.md#exponentiation-modulo-m).

In addition to these basic operations, the following operations can also be performed under various moduli:

- [Modular Inverse](./inverse.md)
- [Division](./linear-equation.md)
- [Factorial](./factorial.md)
- [Binomial Coefficient](./lucas.md)
- [Square Root Modulo a Prime](./quad-residue.md#square-root-modulo-m)
- [Discrete Logarithm](./discrete-logarithm.md)
- [General Root Extraction Modulo $m$](./residue.md#root-extraction-modulo-m)

These operations are usually simpler when the modulus is a prime number. For composite moduli, extended versions of the corresponding algorithms and the [Chinese Remainder Theorem](./crt.md) are often required. Most of these operations modulo $m$ can be seen as solving certain congruence equations. For general methods of solving congruence equations, refer to the [Congruence Equation](./congruence-equation.md) page.

## Related Algorithms

This section introduces several methods for optimizing modulo, multiplication, and binary exponentiation operations under a given modulus. For the vast majority of problems, the simple implementation provided earlier is already sufficiently efficient. However, when a problem has strict requirements on the algorithm's constant factor, these optimization techniques come into play, further reducing the time overhead of the algorithm by eliminating unnecessary calculations and modulo operations.

### Fast Multiplication

In primality tests and integer factorization, one frequently encounters multiplication-modulo operations where the modulus is within the `long long` range. To avoid integer overflow issues during computation, this section introduces a "fast multiplication" method that handles moduli within the `long long` range without using `__int128`, achieving a time complexity of $O(1)$. This algorithm requires that the judging system represents `long double` with at least $80$-bit extended precision floating-point numbers[^long-double-80bit].

Suppose $0 \le a, b < m$, and we want to compute $ab\bmod m$. Notice that:

$$
ab\bmod m=ab-\left\lfloor \dfrac{ab}m \right\rfloor m.
$$

Using the natural overflow behavior of `unsigned long long`:

$$
ab\bmod m=ab-\left\lfloor \dfrac{ab}m \right\rfloor m=\left(ab-\left\lfloor \dfrac{ab}m \right\rfloor m\right)\bmod 2^{64}.
$$

As long as we can compute the quotient $\left\lfloor\dfrac{ab}m\right\rfloor$, the multiplication and subtraction operations in the rightmost expression can be computed directly using `unsigned long long`.

Next, we only need to consider how to compute $\left\lfloor\dfrac {ab}m\right\rfloor$. The solution is to first use `long double` to compute $\dfrac am$ and then multiply it by $b$. Since `long double` is used, there will undoubtedly be precision errors. Assuming `long double` is represented as an $80$-bit extended precision floating-point number (i.e., 1 sign bit, 15 exponent bits, and 64 mantissa bits), the maximum number of significant bits that `long double` can accurately represent is $64$[^floating-format]. Therefore, $\dfrac am$ starts to become inaccurate at worst from the $65$-th bit, with an error range[^ld-mul-err] of $\left(-2^{-64},2^{-64}\right)$. Multiplying this by $b$, a $64$-bit signed integer, yields an error range of $(-0.5, 0.5)$. To simplify the subsequent discussion, we can add $0.5$ first and then take the floor, resulting in a final error range of $\{0, 1\}$.

Finally, when substituting back into the formula above, we need to multiply by $-m$, so the final error range is $\{0, -m\}$. Because $m$ is within the `long long` range, when the result $r \in [0, m)$, we return $r$ directly; otherwise, we return $r + m$.

The code implementation is as follows:

???+ example "Reference Implementation"
    ```cpp
    long long mul(long long a, long long b, long long m) {
      long long c = (unsigned long long)a * b -
                    (unsigned long long)((long double)a / m * b + 0.5L) * m;
      return c < 0 ? c + m : c;
    }
    ```

Nowadays, C/C++ compilers equipped on the vast majority of judging systems already support the `__int128` type[^int128], so one can also directly cast the multiplier type to `__int128` and compute the modulo:

???+ example "Reference Implementation"
    ```cpp
    long long mul(long long a, long long b, long long m) {
      return (__int128)a * b % m;
    }
    ```

Of course, the modulo operation for `__int128` is not inexpensive. If you need to further optimize the constant factor, you can consider the methods introduced in the next two sections.

### Barrett Reduction

As mentioned earlier, division and modulo operations are generally more time-consuming than the other four basic arithmetic operations. To reduce the overhead of modulo operations, there are algorithms that can achieve the same result without performing direct modulo operations. The Barrett reduction algorithm introduced in this section is one of them.

Let $m$ be a fixed modulus, and suppose we need to compute $a\bmod m$ multiple times for different $a > 0$. By the division theorem:

$$
z = a\bmod m = a - \left\lfloor\dfrac{a}{m}\right\rfloor m.
$$

The key lies in computing the quotient $\left\lfloor\dfrac{a}{m}\right\rfloor$. Let $R$ be some constant, then we have[^floor-barrett]:

$$
\left\lfloor\dfrac{a}{m}\right\rfloor = \left\lfloor a\dfrac{R}{m} / R\right\rfloor \approx \left\lfloor a\left\lfloor\dfrac{R}{m}\right\rfloor/R\right\rfloor.
$$

If we choose $R = 2^k$, then in the right-hand expression, $\left\lfloor\dfrac{R}{m}\right\rfloor$ can be precomputed, and division by $R$ can be performed using bitwise shift operations. Therefore, computing the quotient using the right-hand expression requires only one multiplication and one shift operation. Substituting this back into the expression for $a\bmod m$ gives an estimate $z'$ of the required remainder.

Now let's analyze the error introduced by this approach. The [floor function](./basic.md#floor-and-ceiling-functions) has the property that for any $x > y > 0$, $\lfloor x\rfloor - \lfloor y\rfloor \le \lceil x - y\rceil$. Therefore, the error

$$
\begin{aligned}
\Delta &= |z' - z| = m\left|\left\lfloor\dfrac{a}{m}\right\rfloor - \left\lfloor a\left\lfloor\dfrac{R}{m}\right\rfloor/R\right\rfloor\right|\\
&\le m\left\lceil a\left(\dfrac{R}{m} - \left\lfloor\dfrac{R}{m}\right\rfloor\right) /R\right\rceil \le m\left\lceil\dfrac{a}{R}\right\rceil.
\end{aligned}
$$

As long as $a \le R$, the error $\Delta$ does not exceed $m$. Since $z' \ge z$, the estimated value $z'$ can only be $z$ or $z + m$. As long as we subtract the excess $m$ whenever $z' \ge m$ after obtaining the estimate, correctness of the answer is guaranteed.

In the computation process of Barrett reduction, only two multiplications, one shift operation, and at most two subtractions are used to complete the integer modulo operation. However, the efficiency gain does not come without cost. In fact, the intermediate variables involved in Barrett reduction are often longer than the input variables. It is easy to find that the longest intermediate variable involved in Barrett reduction is $a\left\lfloor\dfrac{R}{m}\right\rfloor$. Let $\ell(x)$ be the binary representation length of integer $x$. Then, we have:

$$
\ell\left(a\left\lfloor\dfrac{R}{m}\right\rfloor\right) \approx \ell(a) + \ell(R) - \ell(m).
$$

Since the choice of $R$ needs to satisfy the condition $a \le R$, this length is at least $2\ell(a) - \ell(m)$. However, when a modulo operation is needed, we generally have $\ell(m) \le \ell(a)$; thus, the length of this intermediate variable may exceed the input length $\ell(a)$. For example, if we need to take a $64$-bit integer modulo a $32$-bit integer, the intermediate variable actually requires a $96$-bit integer.

One application scenario of Barrett reduction is computing the remainder of a product $ab\bmod m$. When one of the multipliers is fixed—say $b$ is fixed—we can perform estimations similar to the above via:

$$
ab\bmod m = ab - \left\lfloor a\left\lfloor\dfrac{bR}{m}\right\rfloor/R\right\rfloor m
$$

by precomputing the value of $\left\lfloor\dfrac{bR}{m}\right\rfloor$. This scenario where $b$ is fixed is sometimes also referred to as Shoup multiplication[^shoup].

A more common scenario is when neither $a$ nor $b$ is fixed. In this case, we first need to compute the value of $ab$, and then use Barrett reduction to obtain $ab\bmod m$. For instance, when implementing multiplication modulo $m$, we need to compute $ab\bmod m$ for $0 \le a, b < m$. At this point, the chosen $R$ must satisfy $ab \le R$. According to the previous analysis, the maximum length of the intermediate variable involved in the computation is $2\ell(ab) - \ell(m)$. When $\ell(a) \approx \ell(b) \approx \ell(m)$, this length is $3\ell(m)$. In other words, if Barrett reduction is used to implement modulo multiplication for $32$-bit integers, a $96$-bit integer is required for intermediate variables. This is also a limitation of Barrett reduction in practical applications within competitive programming.

As an example, a reference implementation for $32$-bit signed integer modulo multiplication using Barrett reduction is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Modular multiplication of int32_t using Barrett reduction.
    class Barrett {
      int32_t m;
      uint64_t r;

     public:
      Barrett(int32_t m) : m(m), r((uint64_t)(-m) / m + 1) {}

      // Barrett reduction: a % m.
      int32_t reduce(int64_t a) const {
        int64_t q = (__int128)a * r >> 64;
        a -= q * m;
        return a >= m ? a - m : a;
      }

      // Modular multiplication: (a * b) % m;
      // Assume that 0 <= a, b < m.
      int32_t mul(int32_t a, int32_t b) const { return reduce((int64_t)a * b); }
    };
    ```

The implementation requires the use of $128$-bit integers[^int128].

### Montgomery Multiplication

The functionality of the Montgomery multiplication algorithm is very similar to that of the Barrett algorithm; it also reduces the overhead of modulo operations during integer modular arithmetic. Unlike the previous two algorithms, which approximate quotients, Montgomery multiplication maps all integers into the Montgomery space, where operations are relatively easy, thereby lowering the overall computational cost.

Let the modulus $m$ be an odd integer, and choose $R = 2^k > m$. Then, the Montgomery form corresponding to the congruence class $a \bmod m$ is

$$
aR\bmod m.
$$

Since $R\perp m$, a bijection exists between the congruence class $a \bmod m$ and its Montgomery form $aR\bmod m$. Therefore, after converting integers into Montgomery form, one can perform a series of modulo $m$ operations, and finally convert the resulting Montgomery form back to an integer, with the result always being correct.

Many integer modular operations can be conveniently performed using the Montgomery form. As already mentioned, to check whether two congruence classes are equal, it suffices to compare their Montgomery forms. Furthermore, since

$$
(a\pm b)R\bmod m = ((aR\bmod m)\pm(bR\bmod m)) \bmod{m},
$$

the addition and subtraction of congruence classes correspond to the addition and subtraction of their Montgomery forms, respectively. However, to compute the multiplication of congruence classes, one cannot simply multiply two Montgomery forms directly because

$$
(ab)R\bmod m =  ((aR\bmod m)(bR\bmod m)R^{-1}) \bmod{m},
$$

Therefore, when computing the multiplication of two Montgomery forms, their product $x$ must be subjected to the following **Montgomery reduction** operation:

$$
\operatorname{REDC}: x \mapsto xR^{-1}\bmod m.
$$

Using this operation, the Montgomery form of the product $ab$ is $\operatorname{REDC}((aR\bmod m)(bR\bmod m))$. The Montgomery reduction operation is the core operation of Montgomery multiplication:

-   Converting $a$ to its Montgomery form is $\operatorname{REDC}((a\bmod m)(R^2\bmod m))$.
-   Converting the Montgomery form of $a$ back to $a\bmod m$ is $\operatorname{REDC}(aR\bmod m)$.
-   The Montgomery form corresponding to the modular inverse $a^{-1}\bmod m$ is $\operatorname{REDC}((aR\bmod m)^{-1}(R^3\bmod m))$.

Now we discuss the implementation of the Montgomery reduction operation $\operatorname{REDC}$. When computing $\operatorname{REDC}(x)$, it is always assumed that $0 \le x < m^2$, which holds for all the above cases. Since $R\perp m$, by [Bézout's identity](./bezouts.md), there exist integers $R^{-1}$ and $m'$ such that

$$
RR^{-1} + mm' = 1.
$$

Thus, letting $q=\lfloor xm' / R\rfloor$, we have

$$
\begin{aligned}
xR^{-1} &= x\dfrac{1 - mm'}{R} \equiv \dfrac{x-xmm' + qmR}{R} = \dfrac{x - m(xm'\bmod R)}{R} \pmod{m}.
\end{aligned}
$$

Since $0 \le x < m^2 < mR$ and $0 \le xm'\bmod R < R$, we obtain

$$
-m < \dfrac{x - m(xm'\bmod R)}{R} < m.
$$

That is, this quotient and $xR^{-1}\bmod m$ differ by at most a multiple of $m$. By simply adding $m$ when the quotient is less than zero, one can obtain $\operatorname{REDC}(x)$. Computing this quotient requires only two integer multiplications, one integer subtraction, and two bitwise operations (modulo $m$ and division by $R=2^k$, respectively). Therefore, the Montgomery reduction operation can be performed efficiently.

To perform Montgomery multiplication, a series of constants must be precomputed. First, Montgomery reduction uses $m' = m^{-1}\bmod R$, which can be computed via the Newton–Hensel method introduced [below](#integer-classes-modulo-powers-of-2). Second, reducing various operations to Montgomery reduction involves constants such as $R^2\bmod m$. To obtain it, one computes $R\bmod m$ once, and adds it to itself to get $2R\bmod m$. Then, viewing this as the Montgomery form of $2$, one directly computes binary exponentiation to obtain $2^kR\bmod m = R^2\bmod m$.

As an example, the implementation of Montgomery multiplication for $32$-bit signed integers is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Montgomery modular multiplication.
    // The modulus m must be odd. The constant r is 2^32.
    class Montgomery {
      int32_t m;
      uint32_t mm, r2;

     public:
      Montgomery(int32_t m) : m(m), mm(1), r2(-m) {
        // Compute mm as inv(m) mod r.
        for (int i = 0; i < 5; ++i) {
          mm *= 2 - mm * m;
        }
        // Compute r2 as r * r mod m.
        // If allowed to use modular operation for uint64_t, simply use:
        //   r2 = (uint64_t)(-m) % m;
        r2 %= m;
        r2 <<= 1;
        if (r2 >= (uint32_t)m) r2 -= m;
        for (int i = 0; i < 5; ++i) {
          r2 = mul(r2, r2);
        }
      }

      // Montgomery reduction: x * inv(r) % m.
      // Also used to transform x from Montgomery space to the normal space.
      int32_t reduce(int64_t x) {
        uint32_t u = (uint32_t)x * mm;
        int32_t ans = (x - (int64_t)m * u) >> 32;
        return ans < 0 ? ans + m : ans;
      }

      // Multiplication in Montgomery space: x * y * inv(r) % m.
      int32_t mul(int32_t x, int32_t y) { return reduce((int64_t)x * y); }

      // Transform x from the normal space to Montgomery space.
      int32_t init(int32_t x) { return mul(x, r2); }
    };
    ```

Compared to Barrett reduction for implementing modular multiplication, Montgomery multiplication involves multiple steps such as conversion, multiplication of Montgomery forms, and inverse conversion. Therefore, only when the number of modulo operations between conversion and inverse conversion is sufficiently large can the cost of conversion and inverse conversion be amortized, thereby achieving higher overall efficiency. However, Montgomery multiplication only involves intermediate variables of length $2\ell(m)$, making its implementation more flexible. For instance, modular multiplication for $32$-bit integers only requires intermediate variables of $64$ bits. Hence, if one needs to implement an integer modular class for various number-theoretic computations, Montgomery multiplication is more suitable.

### Integer Classes Modulo Powers of 2

This section discusses the implementation of integer modular classes when the modulus is a power of $2$. In this special case, division and modulo operations can be implemented via bitwise operations, resulting in high computational efficiency. Both Barrett reduction and Montgomery multiplication exploit this property when $2^e$ is used as the divisor and modulus to accelerate operations. In particular, when the modulus is precisely special numbers such as $2^{32}$ and $2^{64}$, one can utilize unsigned integers of the corresponding bit-widths combined with natural overflow to implement integer modular classes without any explicit modulo operations. Even if the modulus is not exactly of this form, it can be transformed into the case of these special moduli. For example, when the modulus is $2^{58}$, intermediate calculations can be performed modulo $2^{64}$, and the result can finally be taken modulo $2^{58}$. Aside from convenient modulo operations, other operations on modulo $2^e$ integer classes also have many specialized implementations. This section focuses on the implementation of inversion and exponentiation operations.

First is the inversion operation: given an odd integer $a$ and modulus $m=2^e~(e > 2)$, we need to find $a^{-1}\bmod m$. Common methods for finding modular inverses include the Extended Euclidean Algorithm and binary exponentiation. The Extended Euclidean Algorithm involves modulo operations for general moduli; ordinary binary exponentiation requires computing $a^{\varphi(m)-1}\bmod{m}$, which takes $\Theta(e)$ integer multiplications. A more efficient method is the [Newton–Hensel Method](../poly/newton.md). Specifically, consider applying the following conclusion:[^newton-hensel]

$$
ax \equiv 1 \pmod{2^e} \implies ax(2 - ax) \equiv 1\pmod{2^{2e}}.
$$

According to this expression, starting from $x = 1$ and repeatedly applying $x \gets x(2-ax)$, one can obtain $a^{-1}\bmod m$ after $\lceil\log_2 e\rceil$ iterations.

As an example, the reference implementation for the inversion operation of integers modulo $2^{32}$ is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Compute 1/v mod 2^32 for odd v.
    uint32_t inv_mod_2_32(uint32_t v) {
      uint32_t x = 1;
      for (int i = 0; i != 5; ++i) {
        x *= 2 - v * x;
      }
      return x;
    }
    ```

Next, we discuss the exponentiation operation: given $x, a, b$ and modulus $m=2^e~(e > 2)$, we need to compute $xa^b\bmod m$, where $a$ is an odd integer. According to the [analysis](./primitive-root.md#recurrence-formula) of the multiplicative structure of integers modulo $2^e$, $a$ can always be written in the form $\pm g^{\ell}$[^mod-2-g], with the negative sign appearing if and only if $a\equiv 3\pmod 4$. In this case, one can replace $a$ with $-a$ and multiply the final result by $(-1)^b$. Therefore, we can assume without loss of generality that $a\equiv 1\pmod 4$ holds. At this point, the core idea of the algorithm is to write $a$ in the form $g^{L(a)}\bmod m$, and then compute the required power using $xg^{bL(a)}\bmod m$.

Computing $L(a)$ is equivalent to computing the discrete logarithm $\operatorname{ind}_ga$. Notice that as long as $a\equiv 1\pmod 4$, $a$ can always be written in the following form:

$$
a \equiv (2^{e_1}+1)(2^{e_2}+1)\cdots(2^{e_s}+1) \pmod{m},
$$

where $1 < e_1 < e_2 < \cdots < e_s < e$. This is because expanding this product directly reveals that the second-lowest bit equal to $1$ in the binary representation of $a$ is the $e_1$-th bit ($0$-indexed), from which this representation can be found recursively. According to the [properties](./discrete-logarithm.md#properties) of discrete logarithms, we have

$$
4L(a) \equiv 4L(2^{e_1}+1) + 4L(2^{e_2}+1) + \cdots + 4L(2^{e_s}+1) \pmod{m}. 
$$

Since the modulus of the discrete logarithm equals the order $\delta_m(g)=2^{e-2}=m/4$, we multiply the entire congruence relation by $4$ directly here to ensure that calculations can be performed within the residue classes modulo $m$. Consequently, one only needs to precompute all $4L(2^d+1)$ for $1 < d < e$ to rapidly compute the value of $4L(a)$.

Conversely, from $L(a)$ it is also easy to obtain the value of $g^{L(a)}\bmod{m}$. According to the [Binomial Theorem](../combinatorics/combination.md#binomial-theorem), for $1 < d < e$, we have

$$
\begin{aligned}
(2^d+1)^{2^{e-d}} \equiv 1 \pmod{m},\quad
(2^d+1)^{2^{e-d-1}} \equiv 1 + 2^{e-1} \pmod{m},
\end{aligned}
$$

Therefore, $\delta_m(2^d+1) = 2^{e-d}$. By the properties of order,

$$
\delta_m(2^d+1) = \dfrac{\delta_m(g)}{\gcd(\delta_m(g), \operatorname{ind}_g(2^d+1))}.
$$

Thus, $\gcd(\delta_m(g), \operatorname{ind}_g(2^d+1)) = 2^{d-2}$. This indicates that $L(2^d+1) = \operatorname{ind}_g(2^d+1) = 2^{d-2}r$, where $2\nmid r$. Hence, the lowest bit equal to $1$ in the binary representation of $4L(2^d+1)$ is precisely the $d$-th bit ($0$-indexed). Therefore, $4L(a)$ can similarly be decomposed recursively into sums of the form $4L(2^d+1)$ via its binary representation. From this, the value of $a$ can be obtained.

In practical implementation, there are a few points that can be further optimized. First, when decomposing $a$ into a product, division is still required. It is more convenient to compute the decomposition of $a^{-1}$, i.e., finding $1 < e_1 < e_2 < \cdots < e_s < e$ such that

$$
a(2^{e_1}+1)(2^{e_2}+1)\cdots(2^{e_s}+1) \equiv 1 \pmod{m}
$$

holds. Similarly, $e_1$ is determined by finding the second-lowest bit equal to $1$, but to eliminate the $2^{e_1}+1$ factor in $a^{-1}$, one only needs to multiply $a$ by $2^{e_1}+1$, which can be done via bitwise operations. Furthermore, since $4L(a^{-1})=-4L(a)$, subtraction must be used instead of addition when accumulating $4L(a)$. Second, for a specially chosen base $g$, the iterations do not need to continue until $d = e-1$, but only up to $d = \lceil e/2\rceil - 1$. To this end, one needs to choose $g$ such that

$$
4L(2^{\lceil e/2\rceil} + 1) = 2^{\lceil e/2\rceil}.
$$

For all $d \ge e / 2$, we have

$$
(2^d+1)^2 = 2^{2d} + 2^{d+1} + 1 \equiv 2^{d+1} + 1 \pmod{m}.
$$

Therefore, by induction starting from $d = \lceil e/2\rceil$, $4L(2^d+1)=2^d$ holds for all $d \ge e/2$. Furthermore, as long as $e/2 \le e_1 < e_2 < \cdots < e_s < e$, we have

$$
(2^{e_1}+1)(2^{e_2}+1)\cdots(2^{e_s}+1) \equiv 1 + 2^{e_1} + 2^{e_2} + \cdots + 2^{e_s} \pmod{m}
$$

and

$$
4L((2^{e_1}+1)(2^{e_2}+1)\cdots(2^{e_s}+1)) = 2^{e_1} + 2^{e_2} + \cdots + 2^{e_s}.
$$

Consequently, after processing all binary bits with $d < e/2$, the discrete logarithm of the remaining part can be obtained directly without bit-by-bit computation. After applying the first optimization, the entire exponentiation operation requires only $O(e)$ addition/subtraction and bitwise operations along with $1$ multiplication operation; after applying the second optimization, roughly half of the addition/subtraction and bitwise operations can be saved, at the cost of $1$ additional multiplication operation.

As an example, the reference implementation for the exponentiation operation of integers modulo $2^{32}$ is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Store 4L(a) for a = 2^d + 1, where L(a) is disc. log. base 388251981.
    // The first two values are never used and thus set to zero.
    // The base is chosen such that 4L(2^16+1) = 2^16.
    constexpr uint32_t log_table[16] = {
        0x00000000, 0x00000000, 0xbba0267c, 0x49b9d1e8, 0xf0026f90, 0xd6e17e20,
        0xe78bf840, 0x039fe080, 0xaf7f8100, 0x60fe0200, 0xd1f80400, 0x23e00800,
        0x47801000, 0x8e002000, 0x18004000, 0x20008000,
    };

    // Compute 4L(v).
    uint32_t log_mod_2_32(uint32_t x, uint32_t v) {
      for (int i = 2; i != 16; ++i) {
        if ((v >> i) & 1) {
          v += v << i;
          x -= log_table[i];
        }
      }
      x += v ^ 1;
      return x;
    }

    // Compute x*a for 4L(a) = v.
    uint32_t exp_mod_2_32(uint32_t x, uint32_t v) {
      for (int i = 2; i != 16; ++i) {
        if ((v >> i) & 1) {
          x += x << i;
          v -= log_table[i];
        }
      }
      x *= v ^ 1;
      return x;
    }

    // Compute x*a^b for odd a.
    uint32_t pow_odd_mod_2_32(uint32_t a, uint32_t b, uint32_t x) {
      if (a & 2) {
        a = -a;
        if (b & 1) {
          x = -x;
        }
      }
      return exp_mod_2_32(x, log_mod_2_32(0, a) * b);
    }

    // Compute x*a^b mod 2^32.
    uint32_t pow_mod_2_32(uint32_t a, uint32_t b, uint32_t x = 1) {
      if (!a) return b == 0 ? x : 0;
      auto d = __builtin_ctz(a);
      if ((uint64_t)d * b >= 32) return 0;
      return pow_odd_mod_2_32(a >> d, b, x) << (d * b);
    }
    ```

The precomputation of discrete logarithms can be performed via the Pohlig–Hellman algorithm, and the base $g$ can be chosen as

$$
5^{\operatorname{ind}_5(2^{\lceil e/2\rceil}+1)/2^{\lceil e/2\rceil - 2}}\bmod{2^e}.
$$

## References and Notes

-   [Fast modular multiplication by orz - Codeforces](https://codeforces.com/blog/entry/96759)
-   [Barrett Reduction - Wikipedia](https://en.wikipedia.org/wiki/Barrett_reduction)
-   [Barrett Reduction - A41](https://encrypt.a41.io/primitives/modular-arithmetic/modular-reduction/barrett-reduction#cost-analysis-of-modular-multiplication)
-   [Principles and Correctness Proof of Barrett Reduction by Chen - Zhihu Column](https://zhuanlan.zhihu.com/p/690876166)
-   [Montgomery Multiplication - CP Algorithms](https://cp-algorithms.com/algebra/montgomery_multiplication.html)
-   [Montgomery Multiplication by Chen - Zhihu Column](https://zhuanlan.zhihu.com/p/645428404)
-   [Binary Exponentiation by Factoring - CP Algorithms](https://cp-algorithms.com/algebra/factoring-exp.html)
-   Barrett, Paul. "Implementing the Rivest Shamir and Adleman public key encryption algorithm on a standard digital signal processor." In Conference on the Theory and Application of Cryptographic Techniques, pp. 311-323. Berlin, Heidelberg: Springer Berlin Heidelberg, 1986.
-   Becker, Hanno, Vincent Hwang, Matthias J. Kannwischer, Bo-Yin Yang, and Shang-Yi Yang. "Neon NTT: Faster Dilithium, Kyber, and Saber on Cortex-A72 and Apple M1." IACR Transactions on Cryptographic Hardware and Embedded Systems (2022): 221-244.
-   Montgomery, Peter L. "Modular multiplication without trial division." Mathematics of computation 44, no. 170 (1985): 519-521.

[^long-double-80bit]: This applies to GCC or Clang compilers on most 64-bit systems.

[^floating-format]: See [Extended precision - Wikipedia](https://en.wikipedia.org/wiki/Extended_precision).

[^ld-mul-err]: The condition $a < m$ is used here, meaning $a / m \in [0,1)$.

[^int128]: In current mainstream compilation environments, only MSVC on the Windows platform does not support the `__int128` type. To write multi-platform compatible code, you can detect the MSVC compilation environment using the `_MSC_VER` macro, include the [`<intrin.h>`](https://learn.microsoft.com/en-us/cpp/intrinsics/x64-amd64-intrinsics-list?view=msvc-170) header file under that condition, and use its provided intrinsic functions (such as `_umul128`, etc.) to indirectly implement 128-bit integer arithmetic (available only on 64-bit platforms).

[^floor-barrett]: Here $\left\lfloor\dfrac{R}{m}\right\rfloor$ can also be replaced by other integer estimations of $\dfrac{R}{m}$, such as the ceiling function $\left\lceil\dfrac{R}{m}\right\rceil$ and the round-to-nearest function $\left\lfloor\dfrac{R}{m}\right\rceil$, as long as the error correction steps for the estimated value are adjusted accordingly.

[^shoup]: Shoup implemented this extension of Barrett reduction in his number theory library [NTL](https://libntl.org/), hence the name.

[^newton-hensel]: Direct verification: Since $ax \equiv 1 \pmod{2^e}$, we can let $ax = 1 + \lambda 2^e$. Then we have $ax(2-ax) = (1+\lambda 2^e)(1-\lambda 2^e) = 1 - \lambda^2 2^{2e} \equiv 1\pmod{2^{2e}}$.

[^mod-2-g]: The cited page only proves that $g$ can be chosen as $5$. In fact, by completely repeating that proof, it can be shown that $g$ can be any integer congruent to $5$ modulo $8$. The selection method for $g$ will be discussed later.
