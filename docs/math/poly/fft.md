author: H-J-Granger, ranwen, abc1763613206, Ahacad, Allenyou1126, AndrewWayne, AngelKitty, AtomAlpaca, Backl1ght, billchenchina, c-forrest, CCXXXI, Cheuring, Chrogeek, ChungZH, countercurrent-time, DepletedPrism, Early0v0, EarthMessenger, Enter-tainer, F1shAndCat, GavinZhengOI, Gesrua, Great-designer, greyqz, Haohu Shen, henryrabbit, heroming, hly1204, Ir1d, isdanni, jiang1997, kenlig, Lewy Zeng, lucifer1004, Menci, muoshuosha, NachtgeistW, needtocalmdown, opsiff, ouuan, ouuan, partychicken, schtonn, Sshwy, sshwy, StudyingFather, SukkaW, Taoran-01, Tiphereth-A, TrisolarisHD, untitledunrevised, Xeonacid, YouXam, Yukimaikoriya

Prerequisite knowledge: [Complex Numbers](../complex.md).

This article will introduce an algorithm that supports multiplying two $n$-degree polynomials in $O(n\log n)$ time, which is more efficient than the naive $O(n^2)$ algorithm. Since the multiplication of two integers can also be treated as polynomial multiplication, this algorithm can also be used to speed up large integer multiplication.

## Introduction

We now introduce two polynomials $A$ and $B$:

$$
\begin{aligned}
A ={}& 5x^2 + 3x + 7 \\
B ={}& 7x^2 + 2x + 1 \\
\end{aligned}
$$

The product $C = A \times B$ of the two polynomials can be solved in $O(n^2)$ time complexity (where $n$ is the degree of polynomial $A$ or $B$):

$$
\begin{aligned}
C ={}& A \times B \\
  ={}& 35x^4 + 31x^3 + 60x^2 + 17x + 7
\end{aligned}
$$

Obviously, the coefficients $c_i$ of polynomial $C$ satisfy $c_i = \sum_{j = 0}^i a_j b_{i - j}$. In this naive algorithm, the time complexity of calculating each term is $O(n)$, and there are $O(n)$ terms in total, so the time complexity is $O(n^2)$.

Can we reduce the time complexity? Using the Fast Fourier Transform, it can be reduced to $O(n \log n)$.

## Fourier Transform

The Fourier Transform is a method for analyzing signals. It can analyze the components of a signal and also synthesize signals using these components. Many waveforms can serve as signal components, and the Fourier Transform uses sine waves as its signal components.

Let $f(t)$ be a function of time $t$. Then the Fourier Transform can detect the degree to which a period of frequency $\omega$ appears in $f(t)$:

$$
F(\omega)=\mathbb{F}[f(t)]=\int_{-\infty}^{\infty}f(t)\mathrm{e}^{-\mathrm{i}{\omega}t}dt
$$

Its inverse transform is

$$
f(t)=\mathbb{F}^{-1}[F(\omega)]=\frac{1}{2\pi}\int_{-\infty}^{\infty}F(\omega)\mathrm{e}^{\mathrm{i}{\omega}t}d\omega
$$

The form of the inverse transform is very similar to the forward transform, and the denominator $2\pi$ is precisely the period of the exponential function.

The Fourier Transform is equivalent to taking a continuous inner product of a time-domain function with a complex exponential function of period $2\pi$. The inverse transform remains an inner product.

The Fourier Transform has a corresponding convolution theorem, which can convert time-domain convolution into frequency-domain multiplication, or frequency-domain convolution into time-domain multiplication.

## Discrete Fourier Transform

The **Discrete Fourier Transform** (DFT) is a form of the Fourier Transform where both the time and frequency domains are discrete, transforming time-domain samples of a signal into frequency-domain samples of its DTFT (discrete-time Fourier transform).

While the Fourier Transform is a continuous function inner product in the form of an integral, the Discrete Fourier Transform is an inner product in the form of a summation.

Let $\{x_n\}_{n=0}^{N-1}$ be a sequence satisfying finiteness conditions. Its Discrete Fourier Transform (DFT) is:

$$
X_k=\sum_{n=0}^{N-1}x_n\mathrm{e}^{-\mathrm{i}\frac{2\pi}{N}kn}
$$

where $\mathrm{e}$ is the base of the natural logarithm, and $i$ is the imaginary unit. This transformation is usually denoted by the symbol $\mathcal{F}$, i.e.,

$$
\hat{x}=\mathcal{F}x
$$

Similar to the integral form, its **Inverse Discrete Fourier Transform** (IDFT) is:

$$
x_n=\frac{1}{N}\sum_{k=0}^{N-1}X_k\mathrm{e}^{\mathrm{i}\frac{2\pi}{N}kn}
$$

which can be written as:

$$
x=\mathcal{F}^{-1}\hat{x}
$$

In fact, the normalization coefficients preceding the summation in the DFT and IDFT transformation formulas are not strictly fixed. In the definition above, the coefficients before DFT and IDFT are $1$ and $\frac{1}{N}$ respectively. Sometimes we change both of these coefficients to $\frac{1}{\sqrt{N}}$.

The Discrete Fourier Transform remains a transformation from the time domain to the frequency domain. Due to the special nature of the summation form, there can be alternative interpretations.

If the sequence $x_n$ is viewed as the coefficients of $x^n$ in a polynomial $f(x)$, then the calculated $X_k$ is precisely the point value $f(\mathrm{e}^{\frac{-2\pi \mathrm{i}k}{N}})$ of the polynomial $f(x)$ evaluated at the root of unity $\mathrm{e}^{\frac{-2\pi \mathrm{i}k}{N}}$.

This forms another explanation of the convolution theorem, namely, special evaluation of a polynomial. The Discrete Fourier Transform evaluates the polynomial values precisely at the roots of unity.

For example, to compute:

$$
\dbinom{n}{3}+\dbinom{n}{7}+\dbinom{n}{11}+\dbinom{n}{15}+\ldots
$$

Define a function $f(x)$ as:

$$
f(x)={(1+x)}^n=\dbinom{n}{0}x^0+\dbinom{n}{1}x^1+\dbinom{n}{2}x^2+\dbinom{n}{3}x^3+\ldots
$$

Then we can find that evaluating at the fourth roots of unity $f(\mathrm{i})$ yields the following sequence:

$$
f(\mathrm{i})={(1+\mathrm{i})}^n=\dbinom{n}{0}+\dbinom{n}{1}\mathrm{i}-\dbinom{n}{2}-\dbinom{n}{3}\mathrm{i}+\ldots
$$

Thus, the following summation can exactly cancel out the remaining terms:

$$
f(1)+\mathrm{i}f(\mathrm{i})-f(-1)-\mathrm{i}f(-\mathrm{i})=4\dbinom{n}{3}+4\dbinom{n}{7}+4\dbinom{n}{11}+4\dbinom{n}{15}+\ldots
$$

Therefore, the answer to this math problem is:

$$
\dbinom{n}{3}+\dbinom{n}{7}+\dbinom{n}{11}+\dbinom{n}{15}+\ldots=\frac{2^n+\mathrm{i}(1+\mathrm{i})^n-\mathrm{i}(1-\mathrm{i})^n}{4}
$$

Evaluating this math problem at the roots of unity precisely constitutes a Discrete Fourier Transform.

### Matrix Formula

Since the Discrete Fourier Transform is a **linear** operator, it can be described using matrix multiplication. In matrix notation, the Discrete Fourier Transform is expressed as follows:

$$
\begin{bmatrix}
    X_{0}  \\
    X_{1}  \\
    X_{2}  \\
    \vdots \\
    X_{N-1}
\end{bmatrix}
=
\begin{bmatrix}
    1      & 1            & 1               & \cdots & 1                   \\
    1      & \alpha       & \alpha^{2}      & \cdots & \alpha^{N-1}        \\
    1      & \alpha^{2}   & \alpha^{4}      & \cdots & \alpha^{2(N-1)}     \\
    \vdots & \vdots       & \vdots          & \ddots & \vdots              \\
    1      & \alpha^{N-1} & \alpha^{2(N-1)} & \cdots & \alpha^{(N-1)(N-1)}
\end{bmatrix}
\begin{bmatrix}
    x_{0}  \\
    x_{1}  \\
    x_{2}  \\
    \vdots \\
    x_{N-1}
\end{bmatrix}
$$

where $\alpha = \mathrm{e}^{-\mathrm{i}\frac{2\pi}{N}}$.

## Fast Fourier Transform

FFT is an efficient algorithm for implementing the DFT, known as the Fast Fourier Transform (FFT). It brings no new theoretical discoveries to the Fourier Transform, but it is a major step forward for applying the Discrete Fourier Transform in computer systems or digital systems. The Number Theoretic Transform (NTT) is an implementation of the Fast Fourier Transform (FFT) based on number theory.

In 1965, Cooley and Tukey published the Fast Fourier Transform algorithm. In fact, the FFT had been discovered earlier than that, but modern computers had not yet been invented at the time, and people did not realize the importance of the FFT. Some investigators believe that the FFT was discovered by Runge and König in 1924. However, Gauss actually invented this algorithm as early as 1805, though he never published it.

### Divide-and-Conquer Implementation

The basic idea of the FFT algorithm is divide and conquer. It computes the DFT via divide and conquer, which is the value of $f(x)$ when $x = \omega_n^k$. The divide-and-conquer idea of the radix-2 FFT is reflected in splitting the polynomial into odd-degree and even-degree terms for processing.

For example, consider a polynomial with a total of $8$ terms:

$$
f(x) = a_0 + a_1x + a_2x^2+a_3x^3+a_4x^4+a_5x^5+a_6x^6+a_7x^7
$$

Group them according to the parity of their degrees, and then factor out an $x$ from the right group:

$$
\begin{aligned}
f(x) &= (a_0+a_2x^2+a_4x^4+a_6x^6) + (a_1x+a_3x^3+a_5x^5+a_7x^7)\\
     &= (a_0+a_2x^2+a_4x^4+a_6x^6) + x(a_1+a_3x^2+a_5x^4+a_7x^6)
\end{aligned}
$$

Build new functions using the even- and odd-degree terms respectively:

$$
\begin{aligned}
G(x) &= a_0+a_2x+a_4x^2+a_6x^3\\
H(x) &= a_1+a_3x+a_5x^2+a_7x^3
\end{aligned}
$$

Then the original $f(x)$ can be expressed using the new functions as:

$$
f(x)=G\left(x^2\right) + x  \times  H\left(x^2\right)
$$

Using the property of even-degree roots of unity $\omega^i_n = -\omega^{i + n/2}_n$, and the fact that $G(x^2)$ and $H(x^2)$ are even functions, we know that on the complex plane, $\omega^i_n$ and $\omega^{i+n/2}_n$ correspond to the same values of $G(x^2)$ and $H(x^2)$. We obtain:

$$
\begin{aligned}
f(\omega_n^k) &= G((\omega_n^k)^2) + \omega_n^k  \times H((\omega_n^k)^2) \\
              &= G(\omega_n^{2k}) + \omega_n^k  \times H(\omega_n^{2k}) \\
              &= G(\omega_{n/2}^k) + \omega_n^k  \times H(\omega_{n/2}^k)
\end{aligned}
$$

and:

$$
\begin{aligned}
f(\omega_n^{k+n/2}) &= G(\omega_n^{2k+n}) + \omega_n^{k+n/2}  \times H(\omega_n^{2k+n}) \\
                    &= G(\omega_n^{2k}) - \omega_n^k  \times H(\omega_n^{2k}) \\
                    &= G(\omega_{n/2}^k) - \omega_n^k  \times H(\omega_{n/2}^k)
\end{aligned}
$$

Therefore, once we have computed $G(\omega_{n/2}^k)$ and $H(\omega_{n/2}^k)$, we can simultaneously compute $f(\omega_n^k)$ and $f(\omega_n^{k+n/2})$. Thus, we can recursively perform DFT on $G$ and $H$ respectively.

Considering that the divide-and-conquer DFT can only handle polynomial lengths of $2^m (m \in \mathbf{N}^\ast)$, otherwise the left and right sides would have unequal lengths during division, and the right side would fail to fetch coefficients. Therefore, before the first DFT, the sequence must be padded upwards to a length of $2^m (m \in \mathbf{N}^\ast)$ (higher-degree coefficients padded with $0$), with a maximum degree of $2^m-1$.

Because we need to evaluate $n$ different values, we substitute a total of $2^m$ different values: $\omega_n^0, \omega_n^1, \omega_n^2, \cdots, \omega_n^{n-1}$ (where $n = 2^m (m \in \mathbf{N}^\ast)$).

In terms of code implementation, the STL provides a complex number template, or it can be implemented manually. The difference between the two is that using STL's `complex` allows calling the `exp` function to find $\omega_n$. However, using imaginary numbers derived from Euler's formula to find $\omega_n$ is also equivalent.

This concludes the introduction to the DFT in the FFT algorithm, which transforms a polynomial from coefficient representation to point-value representation.

It is worth noting that because we are dealing with roots of unity, we need to pad the higher-order terms of the $n$-term polynomial with zeros so that $n = 2^k, k \in \mathbf{N}^\ast$.

???+ note "Recursive FFT"
    ```cpp
    #include <cmath>
    #include <complex>
    
    using Comp = std::complex<double>;  // STL complex
    
    constexpr Comp I(0, 1);  // i
    constexpr int MAX_N = 1 << 20;
    
    Comp tmp[MAX_N];
    
    // rev=1, DFT; rev=-1, IDFT
    // Pay attention to the handling of the normalization factor after applying this function
    void DFT(Comp* f, int n, int rev) {
      if (n == 1) return;
      for (int i = 0; i < n; ++i) tmp[i] = f[i];
      // Put evens on the left and odds on the right
      for (int i = 0; i < n; ++i) {
        if (i & 1)
          f[n / 2 + i / 2] = tmp[i];
        else
          f[i / 2] = tmp[i];
      }
      Comp *g = f, *h = f + n / 2;
      // Recursive DFT
      DFT(g, n / 2, rev), DFT(h, n / 2, rev);
      // cur is the current root of unity; for k = 0, its corresponding root of unity is omega^0_n = 1.
      // step is the difference between two roots of unity, satisfying omega^k_n = step * omega^{k-1}_n,
      // Definition is equivalent to exp(I * (-2 * M_PI / n * rev))
      Comp cur(1, 0), step(cos(2 * M_PI / n), sin(-2 * M_PI * rev / n));
      for (int k = 0; k < n / 2;
           ++k) {  // F(omega^k_n) = G(omega^k_{n/2}) + omega^k_n*H(omega^k_{n/2})
        tmp[k] = g[k] + cur * h[k];
        // F(omega^{k+n/2}_n) = G(omega^k_{n/2}) - omega^k_n*H(omega^k_{n/2})
        tmp[k + n / 2] = g[k] - cur * h[k];
        cur *= step;
      }
      for (int i = 0; i < n; ++i) f[i] = tmp[i];
    }
    ```

Time complexity: $O(n\log n)$.

### Iterative Implementation (Doubling Method)

This algorithm can be further optimized from a "divide and conquer" perspective. For the radix-2 FFT, we split the odd-degree and even-degree coefficients of the entire polynomial at every step until only a single coefficient remains. However, this recursive process requires more memory. Therefore, we can first "simulate recursion" to "split" these coefficients within the original array, and then merge the computed values via "doubling".

For "splitting", bit-reversal permutation can be used.

"Merging" is optimized using butterfly operations, requiring only $O(1)$ extra space.

#### Bit-Reversal Permutation

Taking an $8-term$ polynomial as an example, let's simulate the splitting process:

-   Initial sequence: $\{x_0, x_1, x_2, x_3, x_4, x_5, x_6, x_7\}$
-   After one split: $\{x_0, x_2, x_4, x_6\}, \{x_1, x_3, x_5, x_7\}$
-   After two splits: $\{x_0, x_4\}, \{x_2, x_6\}, \{x_1, x_5\}, \{x_3, x_7\}$
-   After three splits: $\{x_0\}\{x_4\}\{x_2\}\{x_6\}\{x_1\}\{x_5\}\{x_3\}\{x_7\}$

Pattern: In fact, it is just the original sequence where each number is represented in binary, and then its binary representation is reversed and symmetric, which gives the final position's index. For example, $x_1$ is 001, and its reversal is 100, which is 4, and indeed the final position is 4. We call this transformation a bit-reversal permutation. The proof is left to the reader.

According to its definition, we can find the transformed result for each number in $O(n)$ time:

???+ note "Bit-Reversal Permutation Implementation ($O(n)$)"
    ```cpp
    /*
     * Bit-reversal permutation before FFT and IFFT
     * Swap position i with the bit-reversed position of i
     * len must be a power of 2
     */
    void change(Complex y[], int len) {
      // Initially i is 0...01 and j is 10...0, which are inversely symmetric in binary.
      // Afterwards, i gradually increments by 1 while j maintains inverse symmetry with i until i = 1...11.
      for (int i = 1, j = len / 2, k; i < len - 1; i++) {
        // Swap elements whose indices are reversals of each other; i < j ensures each pair is swapped once
        if (i < j) swap(y[i], y[j]);
        // i increments normally (+1), j increments in a bit-reversed manner (+1), keeping i and j always bit-reversals of each other.
        // Here k represents the highest bit where 0 appears. j first subtracts the numbers with high bits all set to 1,
        // until it encounters 0, and then adds to it.
        // Considering the number of bit flips in j, the highest bit will flip n times,
        // the second highest bit will flip n/2 times, and so on. Thus the time complexity is:
        // T(n) = n + n/2 + n/4 + ... = O(n)
        k = len / 2;
        while (j >= k) {
          j = j - k;
          k = k / 2;
        }
        j += k;
      }
    }
    ```

Bit-reversal permutation can also be implemented iteratively from smallest to largest in $O(n)$. Let $len = 2^k$, where $k$ represents the length of the binary number, and let $R(x)$ denote the number obtained by reversing a $k$-bit binary number $x$ (padding with $0$ on the high bits). What we need to find are $R(0), R(1), \cdots, R(n-1)$.

First, $R(0) = 0$.

We compute $R(x)$ from smallest to largest. Thus, when computing $R(x)$, the value of $R\left(\left\lfloor \dfrac{x}{2} \right\rfloor\right)$ is already known. Therefore, we shift $x$ right by one bit (divide by $2$), reverse it, and then shift it right by one bit again to obtain the reversal result of all bits of $x$ **except the lowest (binary) bit**.

Consider the reversal of the lowest bit: if the lowest bit is $0$, the highest bit after reversal is $0$. If the lowest bit is $1$, the highest bit after reversal is $1$, so we also need to add $\dfrac{len}{2} = 2^{k-1}$. In summary:

$$
R(x)=\left\lfloor \frac{R\left(\left\lfloor \frac{x}{2} \right\rfloor\right)}{2} \right\rfloor + (x\bmod 2)\times \frac{len}{2}
$$

For example: let $k = 5$, $len = (100000)_2$. To reverse $(11001)_2$:

1.  Consider $(1100)_2$, we know $R((1100)_2) = R((01100)_2) = (00110)_2$, and shifting it right by one bit gives $(00011)_2$.
2.  Consider the lowest bit: if it is $1$, it gets reversed to the highest bit of the number, which means adding $(10000)_2 = 2^{k-1}$ to the reversed number; if it is $0$, no change is needed.

???+ note "Bit-Reversal Permutation Implementation ($O(n)$)"
    ```cpp
    // Also need to ensure len is a power of 2
    // Let rev[i] be the value of i with its bits reversed
    void change(Complex y[], int len) {
      for (int i = 0; i < len; ++i) {
        rev[i] = rev[i >> 1] >> 1;
        if (i & 1) {  // If the last bit is 1, reverse it to len/2
          rev[i] |= len >> 1;
        }
      }
      for (int i = 0; i < len; ++i) {
        if (i < rev[i]) {  // Ensure each pair of numbers is swapped only once
          swap(y[i], y[rev[i]]);
        }
      }
      return;
    }
    ```

#### Butterfly Operation Optimization

Given $G(\omega_{n/2}^k)$ and $H(\omega_{n/2}^k)$, we need to use the following two formulas to compute $f(\omega_n^k)$ and $f(\omega_n^{k+n/2})$:

$$
\begin{aligned}
    f(\omega_n^k)       & = G(\omega_{n/2}^k) + \omega_n^k \times H(\omega_{n/2}^k) \\
    f(\omega_n^{k+n/2}) & = G(\omega_{n/2}^k) - \omega_n^k \times H(\omega_{n/2}^k)
\end{aligned}
$$

After applying the bit-reversal permutation, for given $n, k$:

-   The value of $G(\omega_{n/2}^k)$ is stored at array index $k$, and the value of $H(\omega_{n/2}^k)$ is stored at array index $k + \dfrac{n}{2}$.
-   The value of $f(\omega_n^k)$ will be stored at array index $k$, and the value of $f(\omega_n^{k+n/2})$ will be stored at array index $k + \dfrac{n}{2}$.

Therefore, we can directly overwrite the values at array indices $k$ and $k + \frac{n}{2}$ without needing an extra array to store them. This method is called a **butterfly operation**, or more precisely, a radix-2 butterfly operation.

Let's explain in more detail how to use butterfly operations to complete all merge operations for segments of length $\frac{n}{2}$:

1.  Set the segment length to $s = \frac{n}{2}$;
2.  Simultaneously iterate over the left endpoints of the sequence $\{G(\omega_{n/2}^k)\}$ as $l_g = 0, 2s, 4s, \cdots, N-2s$ and the left endpoints of the sequence $\{H(\omega_{n/2}^k)\}$ as $l_h = s, 3s, 5s, \cdots, N-s$;
3.  When merging two segments, iterate $k = 0, 1, 2, \cdots, s-1$. At this point, $G(\omega_{n/2}^k)$ is stored at array index $l_g + k$, and $H(\omega_{n/2}^k)$ is stored at array index $l_h + k$;
4.  Use butterfly operations to compute $f(\omega_n^k)$ and $f(\omega_n^{k+n/2})$, and then overwrite them directly in place.

## Inverse Fast Fourier Transform

The Inverse Fourier Transform can be expressed using the Fourier Transform. There are two ways to understand this.

### Linear Algebra Perspective

The purpose of IDFT (Inverse Discrete Fourier Transform) is to convert the point-value form of a target polynomial into its coefficient form. Since DFT itself is a linear transformation, it can be interpreted as treating the target polynomial as a vector and left-multiplying it by a matrix to obtain the transformed vector, simulating the process of substituting primitive roots of unity into the polynomial:

$$
\begin{bmatrix}y_0 \\ y_1 \\ y_2 \\ y_3 \\ \vdots \\ y_{n-1} \end{bmatrix}
=
\begin{bmatrix}1 & 1 & 1 & 1 & \cdots & 1 \\
1 & \omega_n^1 & \omega_n^2 & \omega_n^3 & \cdots & \omega_n^{n-1} \\
1 & \omega_n^2 & \omega_n^4 & \omega_n^6 & \cdots & \omega_n^{2(n-1)} \\
1 & \omega_n^3 & \omega_n^6 & \omega_n^9 & \cdots & \omega_n^{3(n-1)} \\
\vdots & \vdots & \vdots & \vdots & \ddots & \vdots \\
1 & \omega_n^{n-1} & \omega_n^{2(n-1)} & \omega_n^{3(n-1)} & \cdots & \omega_n^{(n-1)^2} \end{bmatrix}
\begin{bmatrix} a_0 \\ a_1 \\ a_2 \\ a_3 \\ \vdots \\ a_{n-1} \end{bmatrix}
$$

Now that we have obtained the leftmost result, the $x$ values in the middle also correspond one-to-one to the point-value representation of the target polynomial. Therefore, according to the basics of matrix theory, we just need to left-multiply both sides of the equation by the inverse of that large matrix in the middle.

Since the elements of this matrix are very special, its inverse also has a special property: each term is **inverted (reciprocated)**, and then **divided by the transformation length $n$**, which yields its inverse matrix.

Note: The length of the Fourier transform is not the length of the polynomial; the transformation length should be greater than the length of the product polynomial. If the polynomials to be multiplied are not long enough, $0$s must be padded at the higher-degree terms.

To make the calculated result the reciprocal of the original, according to Euler's formula, we can obtain

$$
\frac{1}{\omega_k}=\omega_k^{-1}=\mathrm{e}^{-\frac{2\pi \mathrm{i}}{k}}=\cos\left(\frac{2\pi}{k}\right)+\mathrm{i} \sin\left(-\frac{2\pi}{k}\right)
$$

Therefore, we can try taking the roots of unity $\omega_k$ as $\mathrm{e}^{-\frac{2\pi \mathrm{i}}{k}}$. This way, our calculation result will become the reciprocal of the original, and the only additional operation left is to **divide by its length $n$**, while all other operation steps remain identical to DFT. We can define a function with a parameter of either $1$ or $-1$, and multiply it with $\pi$. Passing $1$ corresponds to DFT, and passing $-1$ corresponds to IDFT.

### Periodicity of Roots of Unity

The relationship between IDFT and DFT can also be understood using the periodicity of roots of unity.

Consider that the original polynomial is $f(x)=a_0+a_1x+a_2x^2+\cdots+a_{n-1}x^{n-1}=\sum_{i=0}^{n-1}a_ix^i$. IDFT converts your point-value representation back to the coefficient representation.

Consider the **construction method**. We are given $y_i=f\left( \omega_n^i \right),i\in\{0,1,\cdots,n-1\}$, and want to find $\{a_0,a_1,\cdots,a_{n-1}\}$. Construct the polynomial as follows:

$$
A(x)=\sum_{i=0}^{n-1}y_ix^i
$$

This is equivalent to treating $\{y_0,y_1,y_2,\cdots,y_{n-1}\}$ as the coefficient representation of polynomial $A$.

At this point, we have two derivation approaches, which correspond to two implementation methods.

#### Method 1

Let $b_i=\omega_n^{-i}$. Then the point-value representation of polynomial $A$ at $x=b_0,b_1,\cdots,b_{n-1}$ is $\left\{ A(b_0),A(b_1),\cdots,A(b_{n-1}) \right\}$.

By transforming the definition of $A(x)$, $A(b_k)$ can be expressed as

$$
\begin{aligned}
A(b_k)&=\sum_{i=0}^{n-1}f(\omega_n^i)\omega_n^{-ik}=\sum_{i=0}^{n-1}\omega_n^{-ik}\sum_{j=0}^{n-1}a_j(\omega_n^i)^{j}\\
&=\sum_{i=0}^{n-1}\sum_{j=0}^{n-1}a_j\omega_n^{i(j-k)}=\sum_{j=0}^{n-1}a_j\sum_{i=0}^{n-1}\left(\omega_n^{j-k}\right)^i\\
\end{aligned}
$$

Let $S\left(\omega_n^a\right)=\sum_{i=0}^{n-1}\left(\omega_n^a\right)^i$.

When $a=0 \pmod{n}$, $S\left(\omega_n^a\right)=n$.

When $a\neq 0 \pmod{n}$, using shift-and-subtract:

$$
\begin{aligned}
S\left(\omega_n^a\right)&=\sum_{i=0}^{n-1}\left(\omega_n^a\right)^i\\
\omega_n^a S\left(\omega_n^a\right)&=\sum_{i=1}^{n}\left(\omega_n^a\right)^i\\
S\left(\omega_n^a\right)&=\frac{\left(\omega_n^a\right)^n-\left(\omega_n^a\right)^0}{\omega_n^a-1}=0\\
\end{aligned}
$$

That is,

$$
S\left(\omega_n^a\right)=
\begin{cases}
n,&a=0\\
0,&a\neq 0
\end{cases}
$$

Substituting back into the original formula:

$$
A(b_k)=\sum_{j=0}^{n-1}a_jS\left(\omega_n^{j-k}\right)=a_k\cdot n
$$

In other words, given the points $b_i=\omega_n^{-i}$, the point-value representation of $A$ is

$$
\begin{aligned}
&\left\{ (b_0,A(b_0)),(b_1,A(b_1)),\cdots,(b_{n-1},A(b_{n-1})) \right\}\\
=&\left\{ (b_0,a_0\cdot n),(b_1,a_1\cdot n),\cdots,(b_{n-1},a_{n-1}\cdot n) \right\}
\end{aligned}
$$

In summary, we take the roots of unity as their reciprocals, run FFT on $\{y_0,y_1,y_2,\cdots,y_{n-1}\}$, and then divide by $n$ to obtain the coefficient representation of $f(x)$.

#### Method 2

We directly substitute $\omega_n^i$ into $A(x)$.

The derivation process is similar to Method 1. Eventually, we obtain $A(\omega_n^k) = \sum_{j=0}^{n-1}a_jS\left(\omega_n^{j+k}\right)$.

$S\left(\omega_n^{j+k}\right) = n$ if and only if $j+k=0 \pmod{n}$, and $0$ otherwise. Therefore, $A(\omega_n^k) = a_{(n-k)\bmod n}\cdot n$.

This means that if we apply a DFT transformation to $\{y_0,y_1,y_2,\cdots,y_{n-1}\}$, divide by $n$, and then reverse the last $n - 1$ elements, we can similarly recover the coefficient representation of $f(x)$.

### Code Implementation

Thus, our FFT function can integrate both DFT and IDFT. The code implementation is as follows:

???+ note "Non-recursive FFT (Corresponding to Method 1)"
    ```cpp
    /*
     * Perform FFT
     * len must be in the form of 2^k
     * on == 1 for DFT, on == -1 for IDFT
     */
    void fft(Complex y[], int len, int on) {
      // Bit-reversal permutation
      change(y, len);
      // Simulate the merge process: initially merging from length 1 to length 2, all the way to length len.
      for (int h = 2; h <= len; h <<= 1) {
        // wn: interval of the current root of unity: w^1_h
        Complex wn(cos(2 * PI / h), sin(on * 2 * PI / h));
        // Merge, total len / h times.
        for (int j = 0; j < len; j += h) {
          // Calculate the current root of unity, initially 1 = w^0_n, then increasing with interval wn: w^1_n
          // ...
          Complex w(1, 0);
          for (int k = j; k < j + h / 2; k++) {
            // The left and right parts are solutions to subproblems
            Complex u = y[k];
            Complex t = w * y[k + h / 2];
            // This is adding up the results of the two divided parts
            y[k] = u + t;
            y[k + h / 2] = u - t;
            // The omega in the second half of "step" is guaranteed to be the negation of the one in the "first half"
            // The points on the "red circle" rotate a full circle "back", rotating half a circle makes them exact negations
            // The square of the negation of a number is equal to the square of the number itself
            w = w * wn;
          }
        }
      }
      // If it is IDFT, each element of its inverse matrix is not only the reciprocal of the original element, but also divided by the length len.
      if (on == -1) {
        for (int i = 0; i < len; i++) {
          y[i].x /= len;
          y[i].y /= len;
        }
      }
    }
    ```

???+ note "Non-recursive FFT (Corresponding to Method 2)"
    ```cpp
    /*
     * Perform FFT
     * len must be in the form of 2^k
     * on == 1 for DFT, on == -1 for IDFT
     */
    void fft(Complex y[], int len, int on) {
      change(y, len);
      for (int h = 2; h <= len; h <<= 1) {             // Simulate the merge process
        Complex wn(cos(2 * PI / h), sin(2 * PI / h));  // Calculate the current root of unity
        for (int j = 0; j < len; j += h) {
          Complex w(1, 0);  // Calculate the current root of unity
          for (int k = j; k < j + h / 2; k++) {
            Complex u = y[k];
            Complex t = w * y[k + h / 2];
            y[k] = u + t;  // This is adding up the results of the two divided parts
            y[k + h / 2] = u - t;
            // The omega in the second half of "step" is guaranteed to be the negation of the one in the "first half"
            // The points on the "red circle" rotate a full circle "back", rotating half a circle makes them exact negations
            // The square of the negation of a number is equal to the square of the number itself
            w = w * wn;
          }
        }
      }
      if (on == -1) {
        reverse(y + 1, y + len);
        for (int i = 0; i < len; i++) {
          y[i].x /= len;
          y[i].y /= len;
        }
      }
    }
    ```

??? note "FFT Template ([HDU 1402 - A * B Problem Plus](http://acm.hdu.edu.cn/showproblem.php?pid=1402))"
    ```cpp
    #include <cmath>
    #include <cstring>
    #include <iostream>

    const double PI = acos(-1.0);

    struct Complex {
      double x, y;

      Complex(double _x = 0.0, double _y = 0.0) {
        x = _x;
        y = _y;
      }

      Complex operator-(const Complex &b) const {
        return Complex(x - b.x, y - b.y);
      }

      Complex operator+(const Complex &b) const {
        return Complex(x + b.x, y + b.y);
      }

      Complex operator*(const Complex &b) const {
        return Complex(x * b.x - y * b.y, x * b.y + y * b.x);
      }
    };

    /*
     * Bit-reversal permutation before FFT and IFFT
     * Swap position i with the bit-reversed position of i
     * len must be a power of 2
     */
    void change(Complex y[], int len) {
      int i, j, k;

      for (int i = 1, j = len / 2; i < len - 1; i++) {
        if (i < j) std::swap(y[i], y[j]);

        // Swap elements whose indices are reversals of each other; i<j ensures each pair is swapped once
        // i increments normally (+1), j increments in a bit-reversed manner (+1), keeping i and j always bit-reversals of each other
        k = len / 2;

        while (j >= k) {
          j = j - k;
          k = k / 2;
        }

        if (j < k) j += k;
      }
    }

    /*
     * Perform FFT
     * len must be in the form of 2^k
     * on == 1 for DFT, on == -1 for IDFT
     */
    void fft(Complex y[], int len, int on) {
      change(y, len);

      for (int h = 2; h <= len; h <<= 1) {
        Complex wn(cos(2 * PI / h), sin(on * 2 * PI / h));

        for (int j = 0; j < len; j += h) {
          Complex w(1, 0);

          for (int k = j; k < j + h / 2; k++) {
            Complex u = y[k];
            Complex t = w * y[k + h / 2];
            y[k] = u + t;
            y[k + h / 2] = u - t;
            w = w * wn;
          }
        }
      }

      if (on == -1) {
        for (int i = 0; i < len; i++) {
          y[i].x /= len;
        }
      }
    }

    constexpr int MAXN = 200020;
    Complex x1[MAXN], x2[MAXN];
    char str1[MAXN / 2], str2[MAXN / 2];
    int sum[MAXN];
    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      while (cin >> str1 >> str2) {
        int len1 = strlen(str1);
        int len2 = strlen(str2);
        int len = 1;

        while (len < len1 * 2 || len < len2 * 2) len <<= 1;

        for (int i = 0; i < len1; i++) x1[i] = Complex(str1[len1 - 1 - i] - '0', 0);

        for (int i = len1; i < len; i++) x1[i] = Complex(0, 0);

        for (int i = 0; i < len2; i++) x2[i] = Complex(str2[len2 - 1 - i] - '0', 0);

        for (int i = len2; i < len; i++) x2[i] = Complex(0, 0);

        fft(x1, len, 1);
        fft(x2, len, 1);

        for (int i = 0; i < len; i++) x1[i] = x1[i] * x2[i];

        fft(x1, len, -1);

        for (int i = 0; i < len; i++) sum[i] = int(x1[i].x + 0.5);

        for (int i = 0; i < len; i++) {
          sum[i + 1] += sum[i] / 10;
          sum[i] %= 10;
        }

        len = len1 + len2 - 1;

        while (sum[len] == 0 && len > 0) len--;

        for (int i = len; i >= 0; i--) cout << char(sum[i] + '0');

        cout << '\n';
      }

      return 0;
    }
    ```

## References

1.  [Taojiang's Algorithm Notes](https://zhuanlan.zhihu.com/p/41867199).
