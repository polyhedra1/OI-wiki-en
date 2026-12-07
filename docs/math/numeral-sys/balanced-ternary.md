author: Enter-tainer, Falicitas, HeRaNO, iamtwz, ImpleLee, Tiphereth-A, Xeonacid, Yanjun-Zhao

## Definition

Balanced ternary is a non-standard positional numeral system.

While standard ternary uses the digits `0`, `1`, and `2`, balanced ternary uses the digits `-1`, `0`, and `1`. Its base is also `3` (since there are three possible values). Since writing `-1` as a digit is inconvenient, we will use the letter `Z` to represent `-1`.

## Explanation

Here are a few examples:

| Decimal | Balanced Ternary | Decimal | Balanced Ternary |
| ------- | ---------------- | ------- | ---------------- |
| `0`     | `0`              | `5`     | `1ZZ`            |
| `1`     | `1`              | `6`     | `1Z0`            |
| `2`     | `1Z`             | `7`     | `1Z1`            |
| `3`     | `10`             | `8`     | `10Z`            |
| `4`     | `11`             | `9`     | `100`            |

In this numeral system, a negative number can be represented simply by inverting the digits of the corresponding positive number (changing `Z` to `1`, and `1` to `Z`).

| Decimal | Balanced Ternary |
| ------- | ---------------- |
| `-1`    | `Z`              |
| `-2`    | `Z1`             |
| `-3`    | `Z0`             |
| `-4`    | `ZZ`             |
| `-5`    | `Z11`            |

As can be easily seen, the most significant digit is `Z` for negative numbers and `1` for positive numbers.

## Algorithm

To convert a number to balanced ternary, we first write down the given number $x$ in standard ternary. In standard ternary representation, each digit is `0`, `1`, or `2`. Iterating from the lowest digit (least significant), we can skip any `0` and `1`. However, if we encounter a `2`, we should change it to `Z` and add `1` to the next higher digit. If we encounter a `3`, we should convert it to `0` and add `1` to the next higher digit.

### Application 1

Convert `64` to balanced ternary.

First, we rewrite the number in standard ternary:

$$
\text 64_{10} = 02101_3
$$

We process starting from the digit with the smallest impact on the whole number (the lowest bit):

-   Skip `101` (since `0` and `1` are allowed in balanced ternary);
-   `2` becomes `Z`, and the digit to its left increases by `1`, yielding `1Z101`;
-   Skip `1`, yielding `1Z101`.

The final result is `1Z101`.

Let's convert it back to decimal:

$$
\texttt {1Z101}=81 \times 1 +27 \times (-1) + 9 \times 1 + 3 \times 0 + 1 \times 1 = 64_{10}
$$

### Application 2

Convert `237` to balanced ternary.

First, we rewrite the number in standard ternary:

$$
\text 237_{10} = 22210_3
$$

-   Skip `0` and `1` (since `0` and `1` are allowed in balanced ternary);
-   `2` becomes `Z`, and the digit to its left increases by `1`, yielding `23Z10`;
-   `3` becomes `0`, and the digit to its left increases by `1`, yielding `30Z10`;
-   `3` becomes `0`, and the digit to its left (which defaults to `0`) increases by `1`, yielding `100Z10`;
-   Skip `1`, yielding `100Z10`.

The final result is `100Z10`.

Let's convert it back to decimal:

$$
\texttt{100Z10} = 243 \cdot 1 + 81 \cdot 0 + 27 \cdot 0 + 9 \cdot (-1) + 3 \cdot 1 + 1 \cdot 0 = 237_{10}
$$

## Properties

For a balanced ternary number $X_3$, multiplying each digit $x_i$ by its corresponding weight $3^i$ and summing them up uniquely yields the decimal number $Y_{10}$.

Does a decimal number $Y_{10}$ **uniquely correspond to a balanced ternary number**?

The answer is yes. This property is known as the uniqueness of balanced ternary.

???+ note "Proof"
    We use **proof by contradiction**:
    
    Assume that there exists a decimal number $Y_{10}$ and two **different balanced ternary numbers** $A_3$ and $B_3$ that both convert to $Y_{10}$ in decimal, i.e., we want to prove $A_3 = B_3$. We consider several cases:
    
    1.  When $Y_{10} = 0$, obviously $A_3 = B_3 = 0_3$, which contradicts the assumption.
    2.  When $Y_{10} > 0$:
    
        -   Number the digits of $A_3$ and $B_3$ from lowest to highest, letting $a_i$ be the $i$-th digit of $A_3$ and $b_i$ be the $i$-th digit of $B_3$. There must exist some index $i$ in $A_3$ and $B_3$ such that $a_i \neq b_i$. Notice that the $i-1, i-2, \dots, 0$-th digits are irrelevant to the proof. Therefore, by shifting $A_3$ and $B_3$ right by $i$ positions to obtain $A_3'$ and $B_3'$, the original problem is equivalent to proving $A_3' = B_3'$.
        -   For the $0$-th digit of $A_3'$ and $B_3'$, $a_0 \neq b_0$. Assume $b_0 > a_0$ (the result is the same when $a_0 > b_0$). It is easy to see that $b_0 - a_0 \in \{1, 2\}$. The contribution of digits $i = 1, 2, 3, \dots$ to the value of $A_3'$ is $S_1 = a_1 \times 3^1 + a_2 \times 3^2 + \dots$, and their contribution to the value of $B_3'$ is $S_2 = b_1 \times 3^1 + b_2 \times 3^2 + \dots$. Since $A_3' = B_3'$, we have $S_1 - S_2 = b_0 - a_0$. $S_1$ and $S_2$ share a common factor of $3$, whereas $b_0 - a_0$ is not divisible by $3$, which contradicts our assumption. Thus $A_3' \neq B_3'$.
    3.  When $Y_{10} < 0$, the proof is identical to the case when $Y_{10} > 0$.
    
    Thus, for any decimal number $Y_{10}$, there is a unique corresponding balanced ternary number $X_3$.

## Practice Problems

[Topcoder SRM 604 PowerOfThree](https://archive.topcoder.com/ProblemStatement/pm/12917)

---

**Some parts of this page are translated from the blog post [Троичная сбалансированная система счисления](http://e-maxx.ru/algo/balanced_ternary) and its English translation [Balanced Ternary](https://cp-algorithms.com/algebra/balanced-ternary.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
