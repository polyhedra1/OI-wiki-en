## Introduction

The **Kahan summation** algorithm, also known as compensated summation or carry-summation, is an algorithm designed to **reduce the error in the cumulative sum of a finite-precision floating-point sequence**. It primarily uses a separate variable (commonly named $c$) to accumulate the error.

This algorithm was mainly discovered by William Kahan in the 1960s. Because Ivo Babuška also independently proposed a similar algorithm, the Kahan summation algorithm is alternatively known as the Kahan–Babuška summation algorithm.

## Rounding Error

In computer programs, real numbers must be approximated using a finite number of digits. Most modern computers use floating-point numbers specified by [IEEE-754](https://en.wikipedia.org/wiki/IEEE_754) to make this approximation. For $\frac{1}{3}$, since a finite number of digits cannot represent it precisely, some portion of the value must be rounded when using the IEEE-754 representation. This **rounding off error** is a characteristic of floating-point computations.

In floating-point addition, commutativity holds, but associativity does not. That is, $a+b = b+a$, but $(a+b)+c \neq a+(b+c)$. Therefore, when computing the sum of a floating-point sequence, elements can be accumulated one by one from left to right, or they can be paired up in their original order. The second approach is relatively slower and requires more memory, and is often used by specific summation functions in some languages, but the result is relatively more accurate.

To obtain a more accurate floating-point accumulation result, we need to use the Kahan summation algorithm.

When computing $S_{new}=S_{old}+a$ (where $a$ is a value in the floating-point sequence), define the actual value added to $S$ as $a_{eff}=S_{new}-S_{old}$. If $a_{eff}$ is greater than $a$, it indicates an upward rounding error; if $a_{eff}$ is less than $a$, it indicates a downward rounding error. The rounding error is then defined as $E_{roundoff} = a_{eff} - a$. The value used to correct this portion of the rounding error is $a-a_{eff}$, which is the negative of $E_{roundoff}$. Defining $c$ as the variable that compensates for the lost lower bits, we obtain $c_{new} = c_{old} + (a - a_{eff})$.

## Algorithm

The Kahan summation algorithm primarily uses a single variable to accumulate errors. As shown in the reference code below, $sum$ is the final accumulated result returned. $c$ is the variable that compensates for the lost lower-bit operations (the part that was rounded off), which is also a necessary variable in the Kahan summation algorithm.

Because $sum$ is large and $y$ is small, the lower bits of $y$ are lost. $(t - sum)$ cancels out the higher-order part of $y$, and subtracting $y$ restores the negative value (the lower-order part of $y$). Therefore, algebraically, $c$ remains zero throughout. In the next iteration, the lost lower-bit parts are updated and added to $y$.

## Implementation

??? note "Reference Code"
    ```cpp
    float kahanSum(vector<float> nums) {
      float sum = 0.0f;
      float c = 0.0f;
      for (auto num : nums) {
        float y = num - c;
        float t = sum + y;
        c = (t - sum) - y;
        sum = t;
      }
      return sum;
    }
    ```

## Practice Problems

In competitive programming, Kahan summation mainly serves as an auxiliary tool to provide values with smaller errors for computational results.

???+ note "Example Problem [CodeForces Contest 800 Problem A. Voltage Keepsake](https://codeforces.com/contest/800/problem/A)"
    There are $n$ devices in simultaneous use. The $i$-th device consumes $a_{i}$ units of power per second. This usage is continuous. That is, within $\lambda$ seconds, the device will consume $\lambda \times a_{i}$ units of power. The $i$-th device currently stores $b_{i}$ units of power. All devices can store an arbitrary amount of power. There is a charger that can be plugged into any single device at a time. The charger adds $p$ units of power to the device per second. This charging is continuous. That is, if a device is plugged in for $\lambda$ seconds, it will gain $\lambda \times p$ units of power. We can switch which device is being charged at any time unit (including real numbers), and the time required for switching is negligible. Find the maximum possible time these devices can be used before any one of them reaches $0$ units of power.

???+ note "Example Problem [CodeForces Contest 504 Problem B. Misha and Permutations Summation](https://codeforces.com/problemset/problem/504/B)"
    Define the sum of two permutations $p$ and $q$ of the numbers $0, 1, \cdots, (n - 1)$ as $Perm((Ord(p)+Ord(q))\bmod n!)$, where $Perm(x)$ is the $x$-th lexicographical permutation of the numbers $0, 1, \cdots, (n-1)$ (zero-indexed), and $Ord(p)$ is the lexicographical rank of permutation $p$. For example, $Perm(0) = (0, 1, \cdots , n - 2, n - 1)$, and $Perm(n! - 1) = (n - 1, n-2,\cdots, 1,0)$. Misha has two permutations $p$ and $q$; find their sum.

## Summation in Programming Languages

Python's standard library provides the [fsum](https://docs.python.org/3/library/math.html#math.fsum) function, which specifies accurately rounded summation and can be used to return an accurate floating-point total of values in an iterable. It uses Shewchuk's algorithm to track multiple intermediate partial sums, avoiding loss of precision.

In the Julia language, the default implementation of the [sum](https://docs.julialang.org/en/v1/base/collections/#Base.sum) function is pairwise summation to achieve high precision and good performance. Meanwhile, the external library function [sum\_kbn](http://www.jlhub.com/julia/manual/en/function/sum_kbn) provides an implementation of the Neumaier variant for cases requiring higher precision, as seen in [KahanSummation.jl](https://github.com/JuliaMath/KahanSummation.jl).

## References and Notes

1.  [Kahan\_summation\_algorithm - Wikipedia](https://en.wikipedia.org/wiki/Kahan_summation_algorithm)
2.  [Kahan summation - Rosetta Code](https://rosettacode.org/wiki/Kahan_summation)
3.  [VK Cup Round 2 + Codeforces Round 409 Announcement](https://codeforces.com/blog/entry/51577)
4.  [Rounding off errors in Java - GeeksforGeeks](https://www.geeksforgeeks.org/rounding-off-errors-java/)
