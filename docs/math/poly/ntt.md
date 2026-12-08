author: ChungZH, Yukimaikoriya, tigerruanyifan, isdanni, Saisyc, 383494, Tiphereth-A, XuYueming520

## Overview

The **number-theoretic transform** (NTT) is an implementation of the discrete Fourier transform (DFT) based on number theory; the **fast number-theoretic transform** (FNTT) is an implementation of the [Fast Fourier Transform](./fft.md) (FFT) based on number theory.

The **number-theoretic transform** is a fast algorithm for computing convolutions. The most commonly used algorithm includes the aforementioned Fast Fourier Transform. However, the Fast Fourier Transform has some drawbacks in implementation. For example, the data vector must be multiplied by a matrix with complex coefficients, and the real and imaginary parts of each complex coefficient are sine and cosine functions. Consequently, most coefficients are floating-point numbers, requiring floating-point operations on complex numbers during calculation, which leads to larger computational load and errors.

NTT solves polynomial multiplication with a modulus, which is somewhat constrained by the modulus and involves relatively large numbers. Currently, the most common modulus is $998244353$.

## Prerequisites

Learning the number-theoretic transform requires the following prerequisites: Discrete Fourier Transform, generating subgroups, [primitive roots](../number-theory/primitive-root.md), and discrete logarithms. Related knowledge can be learned on their respective pages and will not be repeated here.

## Definition

### Number-Theoretic Transform

In mathematics, NTT is a discrete Fourier transform (DFT) over an arbitrary [ring](../algebra/basic.md#rings). In the case of a finite fields, it is usually called the number-theoretic transform (NTT).

The **number-theoretic transform** (NTT) maps the discrete Fourier transform to $F={\mathbb {Z}/p}$, where integers are modulo a prime $p$. This is a **finite field**. As long as $n$ divides $p-1$, there exists a primitive $n$-th root of unity, so we have $p=\xi n+1$ for some positive integer $\xi$. Specifically, for a prime $p=qn+1$ (where $n=2^m$), the primitive root $g$ satisfies $g^{qn} \equiv 1 \pmod p$. Treating $g_n=g^q\pmod p$ as equivalent to $\omega_n$, it satisfies similar properties, such as $g_n^n \equiv 1 \pmod p$ and $g_n^{n/2} \equiv -1 \pmod p$.

Since number-theoretic transforms are involved here, $N$ (we call $n$ here $N$ to distinguish it from $n$ in FFT) can be larger than $n$ in FFT, but as long as we treat $\frac{qN}{n}$ as $q$ here, size issues can be avoided.

Common forms include:

$$
p = 167772161 = 5 \times 2^{25}+1, g=3
$$

$$
p = 469762049 = 7 \times 2^{26}+1, g=3
$$

$$
p = 754974721 = 3^2 \times 5 \times 2^{24}+1, g=11
$$

$$
p = 998244353 = 7 \times 17 \times 2^{23}+1, g=3
$$

$$
p = 1004535809 = 479 \times 2^{21}+1, g=3
$$

which is the equivalent of $g^{qn}$ to $\mathrm{e}^{2\pi \mathrm{i} n}$.

When iterating to length $l$, $g_l = g^{\frac{p-1}{l}}$, or $\omega_l = g_l = g_N^{\frac{N}{l}} = g^{\frac{p-1}{l}}$.

## Fast Number-Theoretic Transform

The **fast number-theoretic transform** (FNTT) is a fast algorithm that adds divide-and-conquer operations to the number-theoretic transform (NTT).

The divide-and-conquer strategy used by the fast number-theoretic transform is completely identical to that used by the Fast Fourier Transform. This means that by simply modifying the code of the Fast Fourier Transform, one can obtain the code for the fast number-theoretic transform.

In algorithmic competitions, the term NTT often actually refers to the fast number-theoretic transform, and "number-theoretic transform" is generally assumed to mean "fast number-theoretic transform".

The logic behind this abbreviation is similar to that of the Fast Fourier Transform. In fact, the term "Fast Fourier Transform" (FFT) stands for "Fast Discrete Fourier Transform" (FDFT). However, because "fast" can only operate on discrete cases—specifically, special cases where the order of the primitive roots of unity is a power of $2$—and cannot operate on continuous cases, the word "discrete" is omitted, changing FDFT to FFT. Thus, FFT always refers to the special discrete case.

Number-theoretic transforms or fast number-theoretic transforms are operations performed under a modulo, where no continuous case exists; they are always discrete, and naturally, there is no need to mention the word "discrete".

In the field of algorithms, operations without speed optimization are meaningless. The term DFT is introduced in the Fast Fourier Transform because DFT also has other specific applications in signal processing and image processing, and DFT is also the principle or prerequisite of FFT.

If it does not cause confusion, NTT is commonly used to refer to FNTT. To avoid confusion, the following text distinguishes between NTT and FNTT.

The specific relationship between DFT, FFT, NTT, and FNTT is:

-   Building upon DFT and NTT, adding divide-and-conquer operations yields FFT and FNTT. The methods and principles of the divide-and-conquer operations can be found in the Fast Fourier Transform article.

-   Building upon DFT and FFT, replacing complex addition and complex multiplication with addition and multiplication modulo $p$ (typically with values restricted between $0$ and $p-1$), and changing the primitive roots of unity to primitive roots of the same order modulo $p$ whose order is a power of $2$, yields NTT and FNTT.

Since the replaced operations only involve addition and multiplication, DFT, FFT, NTT, and FNTT share the same principles. They are all performed on rings satisfying addition and multiplication, without requiring the stricter conditions of division in a field.

In fact, as long as a primitive root (i.e., a generator in group theory) exists, NTT or FNTT under that modulus can be performed. Considering that cases where the modulus is $1$, $2$, and $4$ are too small to have practical significance, for an odd prime $p$ and a positive integer $\alpha$, as long as the primitive roots $g$ for moduli $p^\alpha$ and $2p^\alpha$ are given, NTT or FNTT can still be performed using the same method.

## Template

??? example "[Library Checker - Convolution](https://judge.yosupo.jp/problem/convolution_mod)"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    using namespace std;

    constexpr int N = 1 << 20, P = 998244353;

    int qpow(int x, int y) {
      int res = 1;
      while (y) {
        if (y & 1) res = 1ll * res * x % P;
        x = 1ll * x * x % P;
        y >>= 1;
      }
      return res;
    }

    int r[N];

    void ntt(int *x, int lim, int opt) {
      for (int i = 0; i < lim; ++i)
        if (r[i] < i) swap(x[i], x[r[i]]);
      for (int m = 2; m <= lim; m <<= 1) {
        int k = m >> 1;
        int gn = qpow(3, (P - 1) / m);
        for (int i = 0; i < lim; i += m) {
          int g = 1;
          for (int j = 0; j < k; ++j, g = 1ll * g * gn % P) {
            int tmp = 1ll * x[i + j + k] * g % P;
            x[i + j + k] = (x[i + j] - tmp + P) % P;
            x[i + j] = (x[i + j] + tmp) % P;
          }
        }
      }
      if (opt == -1) {
        reverse(x + 1, x + lim);
        int inv = qpow(lim, P - 2);
        for (int i = 0; i < lim; ++i) x[i] = 1ll * x[i] * inv % P;
      }
    }

    int A[N], B[N], C[N];

    int main() {
      int n, m;
      scanf("%d %d", &n, &m);
      for (int i = 0; i < n; i++) scanf("%d", &A[i]);
      for (int i = 0; i < m; i++) scanf("%d", &B[i]);
      int N = max(n, m), lim = 1;
      while (lim < (N << 1)) lim <<= 1;
      for (int i = 0; i < lim; ++i) r[i] = (i & 1) * (lim >> 1) + (r[i >> 1] >> 1);
      ntt(A, lim, 1);
      ntt(B, lim, 1);
      for (int i = 0; i < lim; ++i) C[i] = 1ll * A[i] * B[i] % P;
      ntt(C, lim, -1);
      for (int i = 0; i < n + m - 1; i++)
        printf("%d%c", C[i], " \n"[i == n + m - 2]);
      return 0;
    }
    ```

## References and Extended Reading

1.  [Detailed Zero-Based Explanation of FWT (Fast Walsh-Hadamard Transform) qaq (ACM/OI)](https://zhuanlan.zhihu.com/p/41867199)
2.  [Detailed 0-Based Explanation of FFT (Fast Fourier Transform)! With NTT (ACM/OI)](https://zhuanlan.zhihu.com/p/40505277)
3.  [Number-theoretic transform (NTT) - Wikipedia](https://en.wikipedia.org/wiki/Discrete_Fourier_transform_%28general%29#Number-theoretic_transform)
4.  [Tutorial on FFT/NTT—The tough made simple. (Part 1)](https://codeforces.com/blog/entry/43499)
5.  [NTT Template - BlackJack\_ CSDN Blog](https://blog.csdn.net/blackjack_/article/details/79346433)
