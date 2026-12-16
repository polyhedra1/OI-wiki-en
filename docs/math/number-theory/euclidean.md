author: sshwy, FFjet, qz-cqy

## Introduction

The Euclidean-like algorithm was introduced by Hong Huadun during the 2016 Winter Camp. It is commonly used to solve summation problems for sequences (with index $i$) of the form:

$$
\left\lfloor\dfrac{ai+b}{c}\right\rfloor
$$

The core idea is to utilize the recursive structure of fractions to transform the problem into one of a smaller scale, which can then be solved recursively. Because the recursive structure of fractions is directly related to the [Euclidean algorithm](./gcd.md#euclidean-algorithm) (see [Continued Fraction Representation](./continued-fraction.md#computing-continued-fraction-representations)), this summation method is also known as the Euclidean-like algorithm.

Since methods such as [continued fractions](./continued-fraction.md) and the [Stern–Brocot tree](./stern-brocot.md) also characterize the recursive structure of fractions, problems solvable by the Euclidean-like algorithm can usually be solved by these methods as well. Compared to those methods, the Euclidean-like algorithm is generally easier to understand, and its implementation is more concise.

## Euclidean-like Algorithm

The simplest example is the summation problem:

$$
f(a,b,c,n)=\sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor,
$$

where $a, b, c, n$ are all positive integers.

### Algebraic Solution

First, we can simplify the problem by taking $a$ and $b$ modulo $c$, reducing it to the case where $0 \le a, b < c$:

$$
\begin{aligned}
f(a,b,c,n)&=\sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor\\
&=\sum_{i=0}^n\left\lfloor
\frac{\left(\left\lfloor\frac{a}{c}\right\rfloor c+(a\bmod c)\right)i+\left(\left\lfloor\frac{b}{c}\right\rfloor c+(b\bmod c)\right)}{c}\right\rfloor\\
&=\sum_{i=0}^n\left(\left\lfloor\frac{a}{c}\right\rfloor i+\left\lfloor\frac{b}{c}\right\rfloor+\left\lfloor\frac{\left(a\bmod c\right)i+\left(b\bmod c\right)}{c}
\right\rfloor\right)\\
&=\frac{n(n+1)}{2}\left\lfloor\frac{a}{c}\right\rfloor
+(n+1)\left\lfloor\frac{b}{c}\right\rfloor+f(a\bmod c,b\bmod c,c,n).
\end{aligned}
$$

Now, consider the transformed problem. Let

$$
m = \left\lfloor \frac{an+b}{c} \right\rfloor.
$$

Then, the original problem can be written as a double summation:

$$
\sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor
=\sum_{i=0}^n\sum_{j=0}^{m-1}\left[j<\left\lfloor \frac{ai+b}{c} \right\rfloor\right].
$$

By changing the order of summation, we need to calculate the range of $i$ that satisfies the condition for each $j$. To do this, we transform the condition:

$$
\begin{aligned}
&j<\left\lfloor \frac{ai+b}{c} \right\rfloor = \left\lceil \frac{ai+b+1}{c} \right\rceil-1\\
&\iff j + 1 < \left\lceil \frac{ai+b+1}{c} \right\rceil
\iff j+1< \frac{ai+b+1}{c} \\
&\iff \dfrac{cj+c-b-1}{a} < i
\iff \left\lfloor\dfrac{cj+c-b-1}{a}\right\rfloor < i.
\end{aligned}
$$

During the transformation, we repeatedly use the properties of the [floor function](./basic.md#rounding-functions). Substituting the transformed condition, the original expression can be written as:

$$
\begin{aligned}
f(a,b,c,n)&=\sum_{j=0}^{m-1}
\sum_{i=0}^n\left[i>\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor \right]\\
&=\sum_{j=0}^{m-1}\left(n-\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor\right)\\
&=nm-f\left(c,c-b-1,a,m-1\right).
\end{aligned}
$$

Let $(a', b', c', n') = (c, c-b-1, a, m-1)$, which returns us to the case where $a' > c'$ discussed earlier.

Combining these two steps, we find that in the process, $(a, c)$ are repeatedly taken modulo and swapped until $a=0$. This is similar to the Euclidean algorithm for $(a, c)$, which is why it is called the Euclidean-like algorithm. Its time complexity is $O(\log \min\{a, c\})$.

During the calculation, the case $m=0$ might occur, in which case the inner recursion will have $n=-1$. This does not affect the final result. However, if the algorithm is terminated directly when $m=0$, the time complexity can be improved to $O(\log \min\{a, c, n\})$.

??? note "Explanation of Complexity"
    Using the similarity between this algorithm and the Euclidean algorithm, it is easy to show that its time complexity is $O(\log \min\{a, c\})$. Therefore, we only need to show that if the algorithm terminates when $m=0$, its time complexity is also $O(\log n)$.
    
    Let $m = \lfloor(an+b)/c\rfloor$, and denote $S = mn$, $k = m/n$. These correspond to the area of the lattice point diagram and the slope of the line in the geometric intuition (see the next section), respectively. For sufficiently large $n$, we have $k \doteq a/c$.
    
    Consider the changes in $S$ and $k$ during the algorithm. In the first step (modulo), $n$ remains unchanged, $k$ approximately changes from $a/c$ to $(a \bmod c)/c$, which is equivalent to the slope changing from $k$ to $k - \lfloor k \rfloor$, and $S$ approximately changes to $(k - \lfloor k \rfloor)/k$ times its original value. In the second step (swapping horizontal and vertical coordinates), $S$ remains approximately unchanged, while $k$ becomes its reciprocal. Therefore, if we denote the pair $(k, S)$ after two steps as $(k', S')$, we have $k' = (k - \lfloor k \rfloor)^{-1}$ and $S' = \dfrac{k - \lfloor k \rfloor}{k} S \le (k - \lfloor k \rfloor) S$, because from the second round onwards, we always have $k \ge 1$ at the start of each round.
    
    Since $1 \le \lfloor k' \rfloor \le k' < \lfloor k' \rfloor + 1$, after two rounds of recursive calculation, $S$ becomes at most:
    
    $$
    (k'-\lfloor k'\rfloor)(k-\lfloor k\rfloor) = 1-\dfrac{\lfloor k'\rfloor}{k'} < 1-\dfrac{\lfloor k'\rfloor}{\lfloor k'\rfloor+1} = \dfrac{1}{\lfloor k'\rfloor+1}\le \dfrac{1}{2}.
    $$
    
    Therefore, the algorithm must terminate in at most $O(\log S)$ rounds. Since from the second round onwards, $S$ at the start of each round never exceeds the $S$ after the modulo operation in the previous round, and the latter is roughly $kn^2$ with $k < 1$, we have $O(\log S) \subseteq O(\log n)$. This leads to the conclusion above.

The reference implementation for the template problem is as follows:

??? example "Template Implementation ([Library Checker - Sum of Floor of Linear](https://judge.yosupo.jp/problem/sum_of_floor_of_linear))"
    ```cpp
    #include <iostream>

    long long solve(long long a, long long b, long long c, long long n) {
      long long n2 = n * (n + 1) / 2;
      if (a >= c || b >= c)
        return solve(a % c, b % c, c, n) + (a / c) * n2 + (b / c) * (n + 1);
      long long m = (a * n + b) / c;
      if (!m) return 0;
      return m * n - solve(c, c - b - 1, a, m - 1);
    }

    int main() {
      int t;
      std::cin >> t;
      for (; t; --t) {
        int a, b, c, n;
        std::cin >> n >> c >> a >> b;
        std::cout << solve(a, b, c, n - 1) << '\n';
      }
      return 0;
    }
    ```

### Geometric Intuition

This algorithm can also be understood from a geometric perspective. The problems that the Euclidean-like algorithm mainly solves are lattice point counting problems under a line.

As shown in the leftmost part of the figure below, the summation is equivalent to counting the number of lattice points under the line

$$
y = \dfrac{ax+b}{c}
$$

above the $x$-axis (excluding the $x$-axis), with $x$-coordinates in the range $[0, n]$.

![](./images/euclidean-1.svg)

First, remove the integer parts of the slope and intercept. This step is equivalent to calculating the number of blue points in the middle part of the figure separately. When the slope and intercept are both integers, the blue points must form a trapezoidal array, meaning the lattice points in different columns form an arithmetic progression, so the number of these points is easy to calculate. After removing these points, the remaining lattice points correspond to the number of red points in the rightmost part of the figure. The problem is then transformed into the case where both the slope and intercept are less than one. Since the height of the trapezoid is $n+1$ and the two base lengths are $\lfloor b/c \rfloor$ and $(\lfloor a/c \rfloor n + \lfloor b/c \rfloor)$, using the trapezoid area formula, this step can be summarized as:

$$
f(a,b,c,n) = f(a\bmod c,b\bmod c,c,n) + \dfrac{1}{2}(n+1)\left(\left\lfloor\dfrac{b}{c}\right\rfloor+\left(\left\lfloor\dfrac{a}{c}\right\rfloor n+\left\lfloor\dfrac{b}{c}\right\rfloor\right)\right).
$$

Next, flip the horizontal and vertical axes. As shown in the leftmost part of the figure below, the red and blue points in the figure form a rectangular lattice with horizontal length $n$ and vertical length $m = \lfloor(an+b)/c\rfloor$. To calculate the number of red points, we only need to calculate the number of blue points and subtract that from the total number of points in the rectangular lattice. After flipping, the blue point lattice in the left half of the figure becomes a red point lattice under a certain line. Moreover, after flipping, the slope becomes greater than one, returning to the case already handled above.

![](./images/euclidean-2.svg)

The key is how to calculate the equation of the line above the new red point lattice. Flipping the horizontal and vertical axes of the leftmost part of the figure gives the middle part. The line above the red point lattice after flipping (the solid line in the middle part) does not correspond to the line before flipping (the solid line in the leftmost part), but rather the result of shifting the line before flipping slightly to the upper left (the dashed line in the leftmost part). This is because if we directly flip the line (the solid line in the leftmost part), we would get the dashed line in the middle part; however, by definition, the lattice points under it include those exactly on the line, which would lead to double-counting of points on the line. To avoid this, we need to shift the line $y=(ax+b)/c$ downwards slightly after flipping to get $y=(cx-b)/a$, resulting in $y=(cx-b-1)/a$, so that the lattice points under it are exactly the blue points from before the flip.

There is another detail to handle. The intercept of the line in the middle part of the figure is negative, which means we have not returned to the initial state. To restore the intercept to a non-negative value, we just need to shift the line (the solid line in the middle part) one unit to the left. This does not miss any lattice points because there are no points with a vertical coordinate of zero in the blue point lattice before the flip, so there are no points with a horizontal coordinate of zero after the flip. Finally, the line equation becomes $y=(cx+c-b-1)/a$; at the same time, the upper bound of the horizontal coordinate of the lattice changes from $m$ to $m-1$. This step can be summarized as:

$$
f(a,b,c,n) = mn - f(c,c-b-1,a,m-1).
$$

This recursive algorithm works for two main reasons:

- First, the slope of the line is repeatedly taken modulo and then inverted, which is equivalent to calculating the [continued fraction expansion](./continued-fraction.md#computing-continued-fraction-representations) of the line slope $k=a/c$. Since the length of the continued fraction expansion of a rational fraction is $O(\log \min\{a, c\})$, this process must terminate after $O(\log \min\{a, c\})$ steps.
- Second, because the slope of the line is less than one every time the axes are flipped, intuitively we should have $m < n$, meaning the range of the horizontal coordinate keeps shrinking after each iteration. The complexity analysis above rigorously shows that after every two iterations, $S=mn$ is at most half of its original value, so this process must terminate in $O(\log n)$ steps.

This is why the complexity of the Euclidean-like algorithm for rational slopes is $O(\log \min\{a, c, n\})$.

Using similar geometric intuition, the Euclidean-like algorithm can be generalized to cases with irrational slopes; for specific analysis, please refer to the example problems below.

### Example Problems

???+ example "[[Template] Euclidean-like Algorithm](https://www.luogu.com.cn/problem/P5170)"
    Multiple queries. Given positive integers $a, b, c, n$, calculate:
    
    $$
    \begin{aligned}
    f(a,b,c,n) &= \sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor,\\
    g(a,b,c,n) &= \sum_{i=0}^ni\left\lfloor \frac{ai+b}{c} \right\rfloor,\\
    h(a,b,c,n) &= \sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor^2.
    \end{aligned}
    $$
    
    ??? note "Solution 1"
        Similar to the derivation of $f$, we can obtain recursive expressions for $g$ and $h$.
        
        First, use modulo to transform the problem into the case where $0 \le a, b < c$:
        
        $$
        \begin{aligned}
        g(a,b,c,n)
        &=g(a\bmod c,b\bmod c,c,n)+\left\lfloor\frac{a}{c}\right\rfloor\frac{n(n+1)(2n+1)}{6}+\left\lfloor\frac{b}{c}\right\rfloor\frac{n(n+1)}{2}, \\
        h(a,b,c,n)&=h(a\bmod c,b\bmod c,c,n)\\
        &\quad+2\left\lfloor\frac{b}{c}\right\rfloor f(a\bmod c,b\bmod c,c,n)
        +2\left\lfloor\frac{a}{c}\right\rfloor g(a\bmod c,b\bmod c,c,n)\\
        &\quad+\left\lfloor\frac{a}{c}\right\rfloor^2\frac{n(n+1)(2n+1)}{6}+\left\lfloor\frac{b}{c}\right\rfloor^2(n+1)
        +\left\lfloor\frac{a}{c}\right\rfloor\left\lfloor\frac{b}{c}\right\rfloor n(n+1).
        \end{aligned}
        $$
        
        Then, use the change of summation order to further transform it. Similarly, let
        
        $$
        m = \left\lfloor \frac{an+b}{c} \right\rfloor.
        $$
        
        Then, for the sum $g$:
        
        $$
        \begin{aligned}
        g(a,b,c,n)&=\sum_{i=0}^ni\left\lfloor \frac{ai+b}{c} \right\rfloor\\
        &=\sum_{i=0}^n \sum_{j=0}^{m-1}i
        \left[j<\left\lfloor\frac{ai+b}{c}\right\rfloor\right] \\
        &=\sum_{j=0}^{m-1}\sum_{i=0}^n i\left[i>\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor \right]\\
        &=\sum_{j=0}^{m-1}\dfrac{1}{2}\left(\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor+n+1\right)\left(n-\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor\right)\\
        &=\dfrac{1}{2}mn(n+1) - \dfrac{1}{2}\sum_{j=0}^{m-1}\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor - \dfrac{1}{2}\sum_{j=0}^{m-1}\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor^2\\
        &=\dfrac{1}{2}mn(n+1) - \dfrac{1}{2}f(c,c-b-1,a,m-1) - \dfrac{1}{2}h(c,c-b-1,a,m-1).
        \end{aligned}
        $$
        
        For the sum $h$:
        
        $$
        \begin{aligned}
        h(a,b,c,n)&=\sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor^2\\
        &=\sum_{i=0}^n\sum_{j=0}^{m-1}(2j+1)\left[j<\left\lfloor\frac{ai+b}{c}\right\rfloor\right]\\
        &=\sum_{j=0}^{m-1}\sum_{i=0}^n(2j+1)\left[i>\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor \right]\\
        &=\sum_{j=0}^{m-1}(2j+1)\left(n-\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor\right)\\
        &=nm^2 - \sum_{j=0}^{m-1}\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor - 2\sum_{j=0}^{m-1}j\left\lfloor\frac{cj+c-b-1}{a}\right\rfloor\\
        &=nm^2 - f(c,c-b-1,a,m-1) - 2g(c,c-b-1,a,m-1).
        \end{aligned}
        $$
        
        From a geometric perspective, these non-linear summations are equivalent to assigning a weight $w(i, j)$ to each point $(i, j)$ in the region. Apart from these weights, the calculation process is identical. For the choice of weights, generally:
        
        $$
        \sum_{i=0}^ni^r\left\lfloor \frac{ai+b}{c} \right\rfloor^s = \sum_{i=0}^n\sum_{j=0}^{m-1} i^r\left((j+1)^s-j^s\right)\left[j<\left\lfloor\frac{ai+b}{c}\right\rfloor\right].
        $$
        
        Another feature of this problem is that $g$ and $h$ are intertwined during recursive calculation. Therefore, we need to recurse on the triple $(f, g, h)$ simultaneously.
        
        ```cpp
        #include <iostream>
        
        struct Data {
          int f, g, h;
        };
        
        Data solve(long long a, long long b, long long c, long long n) {
          constexpr long long M = 998244353;
          constexpr long long i2 = (M + 1) / 2;
          constexpr long long i6 = (M + 1) / 6;
          long long n2 = (n + 1) * n % M * i2 % M;
          long long n3 = (2 * n + 1) * (n + 1) % M * n % M * i6 % M;
          Data res = {0, 0, 0};
          if (a >= c || b >= c) {
            auto tmp = solve(a % c, b % c, c, n);
            long long aa = a / c, bb = b / c;
            res.f = (tmp.f + aa * n2 + bb * (n + 1)) % M;
            res.g = (tmp.g + aa * n3 + bb * n2) % M;
            res.h = (tmp.h + 2 * bb * tmp.f % M + 2 * aa * tmp.g % M +
                     aa * aa % M * n3 % M + bb * bb % M * (n + 1) % M +
                     2 * aa * bb % M * n2 % M) %
                    M;
            return res;
          }
          long long m = (a * n + b) / c;
          if (!m) return res;
          auto tmp = solve(c, c - b - 1, a, m - 1);
          res.f = (m * n - tmp.f + M) % M;
          res.g = (m * n2 + (M - tmp.f) * i2 + (M - tmp.h) * i2) % M;
          res.h = (n * m % M * m - tmp.f - tmp.g * 2 + 3 * M) % M;
          return res;
        }
        
        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            int n, a, b, c;
            std::cin >> n >> a >> b >> c;
            auto res = solve(a, b, c, n);
            std::cout << res.f << ' ' << res.h << ' ' << res.g << '\n';
          }
          return 0;
        }
        ```

???+ example "[\[Tsinghua Training 2014\] Sum](https://www.luogu.com.cn/problem/P5172)"
    Multiple queries. Given positive integers $n$ and $r$, calculate:
    
    $$
    \sum_{d=1}^n(-1)^{\lfloor d\sqrt{r}\rfloor}.
    $$
    
    ??? note "Solution 1"
        If $r$ is a perfect square, then if $\sqrt{r}$ is even, the sum is $n$; otherwise, the sum alternates between $0$ and $-1$ depending on the parity of $n$. Below, we consider the case where $r$ is not a perfect square.
        
        To apply the Euclidean-like algorithm, first transform the sum into a familiar form:
        
        $$
        \begin{aligned}
        \sum_{d=1}^n(-1)^{\lfloor d\sqrt{r}\rfloor} &= \sum_{d=1}^n\left(1 - 2(\lfloor d\sqrt{r}\rfloor\bmod 2)\right)\\
        &= n - 2\sum_{d=1}^n\left(\lfloor d\sqrt{r}\rfloor - 2\left\lfloor\dfrac{\lfloor d\sqrt{r}\rfloor}{2}\right\rfloor\right) \\
        &= n - 2\sum_{d=1}^n\lfloor d\sqrt{r}\rfloor + 4 \sum_{d=1}^n\left\lfloor\dfrac{d\sqrt{r}}{2}\right\rfloor\\
        &= n - 2f(1,0,1,n) + 4f(1,0,2,n).
        \end{aligned}
        $$
        
        The function $f$ has the form:
        
        $$
        f(a,b,c,n) = \sum_{i=1}^n\left\lfloor\dfrac{a\sqrt{r}+b}{c}i\right\rfloor.
        $$
        
        Unlike the algorithm in the main text, the slope here is no longer a rational number. Let the slope be
        
        $$
        k = \dfrac{a\sqrt{r}+b}{c}.
        $$
        
        We discuss two cases. If $k \ge 1$, then:
        
        $$
        \begin{aligned}
        f(a,b,c,n) &= \sum_{i=1}^n \lfloor ki\rfloor = \sum_{i=1}^n \lfloor(k-\lfloor k\rfloor)i\rfloor + \lfloor k\rfloor \sum_{i=1}^ni\\
        &= \lfloor k\rfloor\dfrac{n(n+1)}{2} + f(a,b-c\lfloor k\rfloor,c,n).
        \end{aligned}
        $$
        
        The problem is transformed into the case where the slope is less than one. If $k < 1$, let $m = \lfloor nk \rfloor$, then:
        
        $$
        \begin{aligned}
        f(a,b,c,n) &= \sum_{i=1}^n \lfloor ki\rfloor = \sum_{i=1}^n\sum_{j=1}^m[j\le\lfloor ki\rfloor]\\
        &= \sum_{j=1}^m\sum_{i=1}^n[i>\lfloor k^{-1}j\rfloor] = nm - \sum_{j=1}^m\sum_{i=1}^n[i\le\lfloor k^{-1}j\rfloor].
        \end{aligned}
        $$
        
        The derivation here, swapping $i$ and $j$, is simpler than in the main text because there are no lattice points on the line $y=kx$ other than the origin. The key is to write the swapped sum in the form $f(a, b, c, n)$, which requires $a', b', c'$ to satisfy:
        
        $$
        k^{-1} = \dfrac{a'\sqrt{r}+b'}{c'}.
        $$
        
        This is not difficult; by rationalizing the denominator, we get:
        
        $$
        k^{-1} = \dfrac{c}{a\sqrt{r}+b} = \dfrac{ca\sqrt{r}-cb}{a^2r-b^2}.
        $$
        
        Therefore:
        
        $$
        a'=ca,~b'=-cb,~c'=a^2r-b^2.
        $$
        
        This implies:
        
        $$
        f(a,b,c,n) = nm - f(ca,-cb,a^2r-b^2,m).
        $$
        
        To avoid integer overflow, we need to divide $a, b, c$ by their greatest common divisor at each step. Since this calculation process is identical to calculating the continued fraction of $k$, according to [Continued Fraction Theory](./continued-fraction.md#quadratic-irrationals), as long as $\gcd(a, b, c) = 1$, they will necessarily remain within the integer range during the calculation. Additionally, although $(a, b, c, n)$ will not overflow, under the data range of this problem, $f(a, b, c, n)$ might exceed the range of a 64-bit integer; natural overflow is sufficient, no extra handling is needed, and the final result is guaranteed to be in $[-n, n]$.
        
        Although the slope will not become zero, the complexity of the algorithm is still $O(\log n)$, which is easy to see from the previous argument regarding algorithm complexity.
        
        ```cpp
        #include <cmath>
        #include <iostream>
        
        long long r;
        long double sqrt_r;
        
        long long gcd(long long a, long long b) { return b ? gcd(b, a % b) : a; }
        
        unsigned long long f(long long a, long long b, long long c, long long n) {
          if (!n) return 0;
          auto d = gcd(a, gcd(b, c));
          a /= d;
          b /= d;
          c /= d;
          unsigned long long k = (a * sqrt_r + b) / c;
          if (k) {
            return n * (n + 1) / 2 * k + f(a, b - c * k, c, n);
          } else {
            unsigned long long m = n * (a * sqrt_r + b) / c;
            return n * m - f(c * a, -c * b, a * a * r - b * b, m);
          }
        }
        
        unsigned long long solve(long long n, long long r) {
          long long sqr = sqrt_r = sqrtl(r);
          if (r == sqr * sqr) return r % 2 ? (n % 2 ? -1 : 0) : n;
          return n - 2 * f(1, 0, 1, n) + 4 * f(1, 0, 2, n);
        }
        
        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            int n;
            std::cin >> n >> r;
            long long res = solve(n, r);
            std::cout << res << '\n';
          }
          return 0;
        }
        ```

???+ example "[Fraction](https://www.luogu.com.cn/problem/P5179)"
    Given positive integers $a, b, c, d$, find the simplest fraction $p/q$ such that $a/b < p/q < c/d$ with the lexicographically smallest $(q, p)$.
    
    ??? note "Solution"
        This problem is also a classic application of the [Stern–Brocot tree](./stern-brocot.md), and relevant solutions can be found [here](./continued-fraction.md#trees-of-continued-fractions). Since it only depends on the recursive structure of fractions, it can also be solved using a method similar to the Euclidean algorithm, and thus can be viewed as an application of the Euclidean-like algorithm.
        
        If there is at least one natural number between $a/b$ and $c/d$ (excluding endpoints), we can directly take $(q, p) = (1, \lfloor a/b \rfloor + 1)$. Otherwise, we must have:
        
        $$
        \left\lfloor\dfrac{a}{b}\right\rfloor \le \dfrac{a}{b} <\dfrac{p}{q} <\dfrac{c}{d}\le\left\lfloor\dfrac{a}{b}\right\rfloor+1.
        $$
        
        From this inequality, we can see that the integer part of $p/q$ can be determined as $\lfloor a/b \rfloor$. We can directly eliminate this integer part and then take the reciprocal to determine its fractional part. This is the [basic method](./continued-fraction.md#computing-continued-fraction-representations) for determining the continued fraction of $p/q$. If the final answer is $p/q$, the time complexity of the algorithm is $O(\log \min\{p, q\})$.
        
        There is a detail here: whether the lexicographically smallest fraction obtained after taking the reciprocal is the lexicographically smallest fraction before taking the reciprocal. In other words, among fractions $p/q$ satisfying $a/b < p/q < c/d$, is the one with the smallest lexicographical order $(q, p)$ also the one with the smallest lexicographical order $(p, q)$? Suppose not; let $p/q$ be the one with the smallest $(q, p)$, but $r/s \neq p/q$ be the one with the smallest $(r, s)$. This must imply $r < p$ and $q < s$. However, this means:
        
        $$
        \dfrac{a}{b} < \dfrac{r}{s} < \dfrac{r}{q} < \dfrac{p}{q} < \dfrac{c}{d}.
        $$
        
        Therefore, $r/q$ is strictly smaller than the current solution according to either lexicographical order. This contradicts the assumption. Thus, the algorithm above is correct.
        
        ```cpp
        #include <iostream>
        
        void solve(int a, int b, int& p, int& q, int c, int d) {
          if ((a / b + 1) * d < c) {
            p = a / b + 1;
            q = 1;
          } else {
            solve(d, c - d * (a / b), q, p, b, a % b);
            p += q * (a / b);
          }
        }
        
        int main() {
          int a, b, c, d, p, q;
          while (std::cin >> a >> b >> c >> d) {
            solve(a, b, p, q, c, d);
            std::cout << p << '/' << q << '\n';
          }
          return 0;
        }
        ```

## Universal Euclidean Algorithm

The derivation of the Class Euclidean Algorithm discussed in the previous section is often quite tedious, and the summations it can solve are primarily those that can be transformed into counting lattice points (with weights) under a straight line. This section discusses a more general method that further abstracts the aforementioned process, allowing it to solve a wider range of problems. Consequently, this method is also known as the Universal Euclidean Algorithm. It also utilizes the recursive structure of fractions to solve problems, but the approach to reducing the problem differs slightly from that of the Class Euclidean Algorithm.

Consider again the classic summation problem:

$$
f(a,b,c,n)=\sum_{i=1}^n\left\lfloor \frac{ai+b}{c} \right\rfloor,
$$

where $a, b, c, n$ are all positive integers.

### Problem Transformation

Let the line segment with parameters $(a, b, c, n)$ be

$$
y = \frac{ax+b}{c},~0< x\le n.
$$

For this line segment, a string $S$ consisting of $U$ and $R$ can be defined as follows, also known as the **operation sequence**:

- The string consists exactly of $n$ $R$'s and $m = \lfloor(an+b)/c\rfloor$ $U$'s;
- The number of $U$'s preceding the $i$-th $R$ is exactly $\lfloor(ai+b)/c\rfloor$, where $i = 1, \dots, n$.

Geometrically, this roughly corresponds to starting from the origin and writing down an $R$ every time we cross a vertical grid line to the right, and writing down a $U$ every time we cross a horizontal grid line upwards. As shown in the figure below:

![](./images/euclidean-universal.svg)

Of course, such a definition requires consideration of a series of special cases:

- When passing through a lattice point (i.e., crossing both vertically and horizontally simultaneously), one must write $U$ before $R$;
- At the beginning of the string, in addition to the number of times the grid line is crossed upwards in the interval $(0, 1]$, one needs to supplement $\lfloor b/c\rfloor$ $U$'s;
- At the end of the string, there should be no extra $U$'s.

If there is any ambiguity regarding the geometric description, one can refer to the algebraic definition above for assistance. The geometric intuition helps in understanding the algorithmic process described below.

The basic idea of the Universal Euclidean Algorithm is to treat the $U$'s and $R$'s in the operation sequence as elements within a certain [monoid](../algebra/basic.md#groups), and treat the entire operation sequence as the product of elements in the monoid. The final answer to the problem is related to this product.

For example, in this problem, we can define a state vector $v = (1, y, \sum y)$, representing the current state after starting from the origin and undergoing several upward and rightward grid line crossings. Here, the first component is a constant, the second component is the ordinate $y$, and the third component is the required summation. Initially, $v = (1, 0, 0)$. Every time we cross a grid line upwards, the ordinate increases by one, which is equivalent to right-multiplying the state vector by the matrix

$$
U = \begin{pmatrix}1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}.
$$

Every time we cross a grid line to the right, the summation increases by the current ordinate, which is equivalent to right-multiplying the state vector by the matrix

$$
R = \begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1\end{pmatrix}.
$$

Therefore, the final state is the product $(1, 0, 0)S$, where $S$ is understood as the product of the aforementioned matrices. The answer sought is the third component of the final state.

Besides defining elements in the monoid as matrices, one can also define them as the contribution of an operation sequence to the final result, and then define the product of operations as the merging of the contributions of two operation sequences.

In this problem, we can define the contribution of each operation sequence as $(x, y, \sum y)$. To explain these notations rigorously, these components can be viewed as functions of the operation sequence. That is, for an operation sequence $S$, its contribution can be written as $(x(S), y(S), (\sum y)(S))$. Here, $x(S)$ and $y(S)$ correspond to the number of $R$'s and $U$'s in the operation sequence $S$, respectively, which are the number of times the line segment crosses grid lines to the right and upwards. The summation symbol in the last term generally has the following definition: for a function $f(S)$ on an operation sequence, we can define $(\sum f)(S)$, or denoted as $\sum_S f$, as the following expression:

$$
\sum_S f:= \sum\{f(S_{[1,r]}):S_r=R\}.
$$

where $S_r$ is the $r$-th character in $S$, and $S_{[1, r]}$ is the prefix consisting of the first $r$ characters of $S$. That is, this notation denotes the sum over all prefixes of the operation sequence $S$ that end with $R$. For example, we have

$$
\sum_S 1 = x,~ \sum_S x = \dfrac{1}{2}x(x+1).
$$

As another example, $\sum y$ is the accumulation of the number of upward grid crossings before each rightward grid crossing in the operation sequence. For the entire operation sequence, the value of $y$ at all prefixes ending in $R$ is the set of all values $\lfloor(ai+b)/c\rfloor$ at $i = 1, \dots, n$. Therefore, the $\sum y$ calculated for the entire operation sequence is the quantity required by the problem.

The two operations are $U = (0, 1, 0)$ and $R = (1, 0, 0)$. Furthermore, the product of two elements $(x_1, y_1, s_1)$ and $(x_2, y_2, s_2)$ can be defined as

$$
(x_1,y_1,s_1)\cdot (x_2,y_2,s_2) = (x_1+x_2,y_1+y_2,s_1+s_2+x_2y_1).
$$

where the result of merging the last term's contribution can be calculated as follows:

$$
\sum_{S_1+S_2}y = \sum_{S_1}y + \sum_{S_2}(y+y_1) = \sum_{S_1}y + \sum_{S_2}y + y_1\sum_{S_2}1 = s_1+s_2+x_2y_1.
$$

It is easy to verify that this multiplication operation satisfies the associative law, and the identity element is $(0, 0, 0)$, so these elements form a monoid under this multiplication operation. The answer sought is the third component of the product.

Both methods can yield the correct result. However, because they retain more redundant information, the constant factor for matrix operations is larger, so the second method is more practical when dealing with actual problems.

### Algorithm Process

Unlike the overall reduction of the Class Euclidean Algorithm, the means of reducing problems in the Universal Euclidean Algorithm is to merge these operations in batches. Let the product of operations corresponding to the string be

$$
F(a,b,c,n,U,R).
$$

The reduction process is specifically as follows:

- When $b \ge c$, the beginning of the operation sequence has $\lfloor b/c\rfloor$ $U$'s. Calculate their product directly and remove these $U$'s from the operation sequence. At this point, the number of $U$'s preceding the $i$-th $R$ is equal to

    $$
    \left\lfloor\dfrac{ai+b}{c}\right\rfloor - \left\lfloor\dfrac{b}{c}\right\rfloor = \left\lfloor\dfrac{ai+(b\bmod c)}{c}\right\rfloor.
    $$

    Therefore, this is equivalent to changing the line segment parameters from $(a, b, c, n)$ to $(a, b \bmod c, c, n)$. So, for this case, we have

    $$
    F(a,b,c,n,U,R) = U^{\lfloor b/c\rfloor}F(a,b\bmod c,c,n,U,R).
    $$

- When $a \ge c$, every $R$ in the operation sequence is preceded by at least $\lfloor a/c\rfloor$ $U$'s, which can be merged into $R$. That is, $R$ can be replaced by $U^{\lfloor a/c\rfloor}R$. In the merged string, the number of $U$'s preceding the $i$-th $R$ is equal to

    $$
    \left\lfloor\dfrac{ai+b}{c}\right\rfloor - \left\lfloor\dfrac{a}{c}\right\rfloor i = \left\lfloor\dfrac{(a\bmod c)i+b}{c}\right\rfloor.
    $$

    Therefore, this is equivalent to changing the line segment parameters from $(a, b, c, n)$ to $(a \bmod c, b, c, n)$. So, for this case, we have

    $$
    F(a,b,c,n,U,R) = F(a\bmod c,b,c,n,U,U^{\lfloor a/c\rfloor}R).
    $$

- For the remaining cases, it is necessary to swap the horizontal and vertical coordinates, which is basically swapping $U$ and $R$, except that the parameters of the line segment after swapping need to be calculated carefully. According to the definition of the operation sequence, it is necessary to determine the coefficients $(a', b', c', n')$ such that in the operation sequence before the transformation, the number of $R$'s preceding the $j$-th $U$ is exactly $\lfloor(a'j+b')/c'\rfloor$ and there are a total of $n'$ $U$'s. According to the definition,

    $$
    n'=\left\lfloor\dfrac{an+b}{c}\right\rfloor = m,
    $$

    The number of $R$'s preceding the $j$-th $U$ is equal to the largest $i$ such that

    $$
    \begin{aligned}
    \left\lfloor\dfrac{ai+b}{c}\right\rfloor < j
    &\iff \dfrac{ai+b}{c} < j \iff i < \dfrac{cj-b}{a} \\
    &\iff i < \left\lceil\dfrac{cj-b}{a}\right\rceil = \left\lfloor\dfrac{cj-b - 1}{a}\right\rfloor + 1.
    \end{aligned}
    $$

    Therefore, $i = \lfloor(cj-b-1)/a\rfloor$. This derivation process is similar to the derivation of the Class Euclidean Algorithm mentioned earlier, also utilizing the properties of the floor and ceiling functions.

    There are two details to handle:

    - The intercept term $-(b+1)/a$ is negative. Note that if the line segment is shifted to the left by one unit, the intercept term can be restored to a non-negative value, because $(c-b-1)/a \ge 0$ always holds. Therefore, the first segment $R^{\lfloor(c-b-1)/a\rfloor}U$ before the swap can be extracted, and only the $U$'s and $R$'s in the remaining operation sequence are swapped;
    - After swapping $U$ and $R$, there are extra $U$'s at the end. Therefore, before swapping $U$ and $R$, it is necessary to first extract the last segment of $R$'s. The number of $R$'s in this segment is $n - \lfloor(cm-b-1)/a\rfloor$.

    After removing several characters from the beginning and end, the number of $R$'s preceding the $j$-th $U$ becomes:

    $$
    \left\lfloor\dfrac{c(j+1)-b-1}{a}\right\rfloor - \left\lfloor\dfrac{c-b-1}{a}\right\rfloor = \left\lfloor\dfrac{cj+(c-b-1)\bmod a}{a}\right\rfloor.
    $$

    Recall that the number of $U$'s in the sequence before the swap is $m = \lfloor(an+b)/c\rfloor$. The aforementioned left-shift operation by one unit requires ensuring that there is at least one $U$ before the swap, i.e., $m > 0$. Using this condition, it can be divided into two cases:

    - For the case $m > 0$, after handling the two points above, the operation sequence after swapping $U$ and $R$ corresponds to the valid sequence of a line segment with parameters $(c, (c-b-1) \bmod a, a, m-1)$. So, we have

        $$
        F(a,b,c,n,U,R) = R^{\lfloor(c-b-1)/a\rfloor}UF(c,(c-b-1)\bmod a,a,m-1,R,U)R^{n-\lfloor(cm-b-1)/a\rfloor}.
        $$

    - In particular, for the case $m = 0$, the operation sequence before the swap contains only $n$ $R$'s, so no swap is needed, and it can be returned directly:

        $$
        F(a,b,c,n,U,R) = R^n.
        $$

    Unlike the Class Euclidean Algorithm, this special case of the Universal Euclidean Algorithm needs to be handled separately; otherwise, it will fail to calculate correctly due to involving negative powers.

Using these discussions, the problem can be solved recursively.

Assume that the time complexity of a single multiplication of elements within the monoid is $O(1)$. Then, if the power calculations of these elements during the process use [Binary Exponentiation](../binary-exponentiation.md), the final algorithm complexity is $O(\log\max\{a, c\} + \log(b/c))$ [^complexity].

??? note "Explanation of Complexity"
    Compared to the (Class) Euclidean Algorithm, the Universal Euclidean Algorithm only adds the step of calculating binary exponentiation. The complexity of the rest of the calculation process is similar to the Class Euclidean Algorithm, which has already been stated as $O(\log\min\{a, c, n\})$. Now, we need to calculate the total complexity of these binary exponentiations.
    
    Except for the first iteration, we always have $b < c$, so each round of these iterations involves three binary exponentiation calculations. The total complexity is:
    
    $$
    O\left(\log\left\lfloor\dfrac{a}{c}\right\rfloor+\log\left\lfloor\dfrac{c-b_1-1}{a_1}\right\rfloor+\log\left(n-\left\lfloor\dfrac{cm-b_1-1}{a_1}\right\rfloor\right)\right),
    $$
    
    where $a_1 = a \bmod c$, $b_1 = b \bmod c$, and $m = \lfloor(a_1n+b_1)/c\rfloor$. For the latter two terms, we have the estimates:
    
    $$
    \begin{aligned}
    \dfrac{c-b_1-1}{a_1} &\le \dfrac{c}{a_1},\\
    n-\left\lfloor\dfrac{cm-b_1-1}{a_1}\right\rfloor &\le n - \dfrac{cm-b_1-1}{a_1} + 1 \\
    &\le n - \dfrac{c((a_1n+b_1)/c-1)-b_1-1}{a_1} +1 \\
    &= \dfrac{c+1}{a_1}+1.
    \end{aligned}
    $$
    
    Therefore, the complexity of these two terms is $O(\log(c/a_1))$.
    
    In each round of iteration, the parameters of the line segment are transformed from $(a, \cdot, c, \cdot)$ to $(c, \cdot, a \bmod c, \cdot)$, and the total time complexity for that round is
    
    $$
    O\left(\log\dfrac{a}{c}+\log\dfrac{c}{a\bmod c}\right).
    $$
    
    For all recursive rounds, these terms can be telescopically summed, so the final total complexity is $O(\log a + \log c) = O(\log\max\{a, c\})$.
    
    Finally, adding the complexity $O(\log(b/c))$ of the binary exponentiation $U^{\lfloor b/c\rfloor}$ in the first iteration, we get the total complexity of $O(\log\max\{a, c\} + \log(b/c))$.

The flow of the Universal Euclidean Algorithm can be written as a unified template. When dealing with specific problems, one only needs to change the implementation of the template type `T`.

???+ example "Reference Implementation"
    ```cpp
    // Class T implements the monoid.
    // Assume that it provides a multiplication operator
    //     and a default constructor returning the unity in the monoid.

    // Binary exponentiation.
    template <typename T>
    T pow(T a, int b) {
      T res;
      for (; b; b >>= 1) {
        if (b & 1) res = res * a;
        a = a * a;
      }
      return res;
    }

    // Universal Euclidean algorithm.
    template <typename T>
    T euclid(int a, int b, int c, int n, T U, T R) {
      if (b >= c) return pow(U, b / c) * euclid(a, b % c, c, n, U, R);
      if (a >= c) return euclid(a % c, b, c, n, U, pow(U, a / c) * R);
      auto m = ((long long)a * n + b) / c;
      if (!m) return pow(R, n);
      return pow(R, (c - b - 1) / a) * U *
             euclid(c, (c - b - 1) % a, a, m - 1, R, U) *
             pow(R, n - (c * m - b - 1) / a);
    }
    ```

Using the Universal Euclidean Algorithm, the implementation for the template problem is as follows:

??? example "Template Problem Implementation ([Library Checker - Sum of Floor of Linear](https://judge.yosupo.jp/problem/sum_of_floor_of_linear))"
    ```cpp
    #include <array>
    #include <iostream>

    // Switch between matrix and info merging approaches.
    #define MATRIX 1

    // Class T implements the monoid.
    // Assume that it provides a multiplication operator
    //     and a default constructor returning the unity in the monoid.

    // Binary exponentiation.
    template <typename T>
    T pow(T a, int b) {
      T res;
      for (; b; b >>= 1) {
        if (b & 1) res = res * a;
        a = a * a;
      }
      return res;
    }

    // Universal Euclidean algorithm.
    template <typename T>
    T euclid(int a, int b, int c, int n, T U, T R) {
      if (b >= c) return pow(U, b / c) * euclid(a, b % c, c, n, U, R);
      if (a >= c) return euclid(a % c, b, c, n, U, pow(U, a / c) * R);
      auto m = ((long long)a * n + b) / c;
      if (!m) return pow(R, n);
      return pow(R, (c - b - 1) / a) * U *
             euclid(c, (c - b - 1) % a, a, m - 1, R, U) *
             pow(R, n - (c * m - b - 1) / a);
    }

    #if MATRIX

    template <size_t N>
    struct Matrix {
      std::array<long long, N * N> mat;

      auto loc(size_t i, size_t j) const { return mat[i * N + j]; }

      auto& loc(size_t i, size_t j) { return mat[i * N + j]; }

      Matrix() : mat{} {
        for (size_t i = 0; i != N; ++i) {
          loc(i, i) = 1;
        }
      }

      Matrix operator*(const Matrix& rhs) const {
        Matrix res;
        res.mat.fill(0);
        for (size_t i = 0; i != N; ++i) {
          for (size_t k = 0; k != N; ++k) {
            for (size_t j = 0; j != N; ++j) {
              res.loc(i, j) += loc(i, k) * rhs.loc(k, j);
            }
          }
        }
        return res;
      }
    };

    long long solve(int a, int b, int c, int n) {
      if (!n) return 0;
      Matrix<3> U, R;
      U.loc(0, 1) = R.loc(1, 2) = 1;
      auto res = euclid(a, b, c, n, U, R);
      return res.loc(0, 2);
    }

    #else

    struct Info {
      long long x, y, s;

      Info() : x(0), y(0), s(0) {}

      Info operator*(const Info& rhs) const {
        Info res;
        res.x = x + rhs.x;
        res.y = y + rhs.y;
        res.s = s + rhs.s + rhs.x * y;
        return res;
      }
    };

    long long solve(int a, int b, int c, int n) {
      if (!n) return 0;
      Info U, R;
      U.y = 1;
      R.x = 1;
      auto res = euclid(a, b, c, n, U, R);
      return res.s;
    }

    #endif

    int main() {
      int t;
      std::cin >> t;
      for (; t; --t) {
        int a, b, c, n;
        std::cin >> n >> c >> a >> b;
        std::cout << solve(a, b, c, n - 1) << '\n';
      }
      return 0;
    }
    ```

### Example Problems

???+ example "[[Template] Euclidean Algorithm-like Problems](https://www.luogu.com.cn/problem/P5170)"
    Given multiple queries with positive integers $a, b, c, n$, calculate:
    
    $$
    \begin{aligned}
    f(a,b,c,n) &= \sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor,\\
    g(a,b,c,n) &= \sum_{i=0}^ni\left\lfloor \frac{ai+b}{c} \right\rfloor,\\
    h(a,b,c,n) &= \sum_{i=0}^n\left\lfloor \frac{ai+b}{c} \right\rfloor^2.
    \end{aligned}
    $$
    
    ??? note "Solution 2"
        To apply the Universal Euclidean Algorithm template, first extract the $i=0$ term and consider it separately. For the remaining part, it can be viewed as calculating $\sum y, \sum xy, \sum y^2$ for a line segment with parameters $(a, b, c, n)$. As mentioned in the main text, there are two ways to convert the operation sequence into monoid elements.
        
        **Matrix Operations**: Define the state vector as $(1, x, y, xy, y^2, \sum y, \sum xy, \sum y^2)$. The initial state is $(1, 0, 0, 0, 0, 0, 0, 0)$, and the two operations are:
        
        $$
        U =
        \begin{pmatrix}
        1 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\
        0 & 1 & 0 & 1 & 0 & 0 & 0 & 0 \\
        0 & 0 & 1 & 0 & 2 & 0 & 0 & 0 \\
        0 & 0 & 0 & 1 & 0 & 0 & 0 & 0 \\
        0 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\
        0 & 0 & 0 & 0 & 0 & 1 & 0 & 0 \\
        0 & 0 & 0 & 0 & 0 & 0 & 1 & 0 \\
        0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 
        \end{pmatrix},~
        R = 
        \begin{pmatrix}
        1 & 1 & 0 & 0 & 0 & 0 & 0 & 0 \\
        0 & 1 & 0 & 0 & 0 & 0 & 0 & 0 \\
        0 & 0 & 1 & 1 & 0 & 1 & 1 & 0 \\
        0 & 0 & 0 & 1 & 0 & 0 & 1 & 0 \\
        0 & 0 & 0 & 0 & 1 & 0 & 0 & 1 \\
        0 & 0 & 0 & 0 & 0 & 1 & 0 & 0 \\
        0 & 0 & 0 & 0 & 0 & 0 & 1 & 0 \\
        0 & 0 & 0 & 0 & 0 & 0 & 0 & 1 
        \end{pmatrix}.
        $$
        
        The final answer is the last three components of the vector obtained by multiplying the initial state by the product of these operation matrices from the right.
        
        This approach has a huge constant factor and cannot pass this problem; the details are provided here only to assist understanding.
        
        **Contribution Merging**: Define the contribution of an operation sequence as $(x, y, \sum y, \sum xy, \sum y^2)$. The two operations are:
        
        $$
        U = (0,1,0,0,0),~ R = (1,0,0,0,0).
        $$
        
        When merging contributions, we have:
        
        $$
        \begin{aligned}
        \sum_{S_1+S_2} y 
        &= \sum_{S_1}y + \sum_{S_2}(y+y_1) = \sum_{S_1}y + \sum_{S_2}y + x_2y_1,\\
        \sum_{S_1+S_2} xy
        &= \sum_{S_1}xy + \sum_{S_2}(x+x_1)(y+y_1) \\
        &= \sum_{S_1}xy + \sum_{S_2}xy + x_1\sum_{S_2}y + y_1\sum_{S_2}x + x_1y_1\sum_{S_2}1\\
        &= \sum_{S_1}xy + \sum_{S_2}xy + x_1\sum_{S_2}y + \dfrac{1}{2}x_2(x_2+1)y_1 + x_1x_2y_1,\\
        \sum_{S_1+S_2}y^2
        &= \sum_{S_1}y^2 + \sum_{S_2}(y+y_1)^2 \\
        &= \sum_{S_1}y^2 + \sum_{S_2}y^2 + 2y_1\sum_{S_2}y + y_1^2\sum_{S_2}1 \\
        &= \sum_{S_1}y^2 + \sum_{S_2}y^2 + 2y_1\sum_{S_2}y + x_2y_1^2.
        \end{aligned}
        $$
        
        This indicates that the multiplication of operations should be defined as:
        
        $$
        \begin{aligned}
        &(x_1,y_1,s_1,t_1,u_1)\cdot(x_2,y_2,s_2,t_2,u_2)\\
        &= (x_1+x_2,y_1+y_2,s_1+s_2+x_2y_1,\\
        &\qquad t_1+t_2+x_1s_2+(1/2)x_2(x_2+1)y_1+x_1x_2y_1,\\
        &\qquad u_1+u_2+2y_1s_2+x_2y_1^2).
        \end{aligned}
        $$
        
        Although direct verification is tedious, the defined contribution vector indeed forms a monoid under this multiplication, with the identity element being $(0, 0, 0, 0, 0)$.
        
        For the general case, we have:
        
        $$
        \begin{aligned}
        \sum_{S_1+S_2}x^ry^s &= \sum_{S_1}x^ry^s + \sum_{S_2}(x+x_1)^r(y+y_1)^s \\
        &= \sum_{S_1}x^ry^s + \sum_{i=0}^r\sum_{j=0}^s\binom{r}{i}\binom{s}{j}x_1^{r-i}y_1^{s-j}\sum_{S_2}x^iy^j.
        \end{aligned}
        $$
        
        As long as all contributions of lower powers are maintained, the sum for the general case can be calculated.
        
        ```cpp
        #include <iostream>
        
        template <typename T>
        T pow(T a, int b) {
          T res;
          for (; b; b >>= 1) {
            if (b & 1) res = res * a;
            a = a * a;
          }
          return res;
        }
        
        template <typename T>
        T euclid(int a, int b, int c, int n, T U, T R) {
          if (b >= c) return pow(U, b / c) * euclid(a, b % c, c, n, U, R);
          if (a >= c) return euclid(a % c, b, c, n, U, pow(U, a / c) * R);
          auto m = ((long long)a * n + b) / c;
          if (!m) return pow(R, n);
          return pow(R, (c - b - 1) / a) * U *
                 euclid(c, (c - b - 1) % a, a, m - 1, R, U) *
                 pow(R, n - (c * m - b - 1) / a);
        }
        
        constexpr int M = 998244353;
        
        struct Info {
          long long x, y, s, t, u;
        
          Info() : x(0), y(0), s(0), t(0), u(0) {}
        
          Info operator*(const Info& rhs) const {
            Info res;
            res.x = (x + rhs.x) % M;
            res.y = (y + rhs.y) % M;
            res.s = (s + rhs.s + rhs.x * y) % M;
            auto tmp = (rhs.x * (rhs.x + 1) / 2 + x * rhs.x) % M;
            res.t = (t + rhs.t + x * rhs.s + tmp * y) % M;
            res.u = (u + rhs.u + 2 * y * rhs.s + rhs.x * y % M * y) % M;
            return res;
          }
        };
        
        void solve(int a, int b, int c, int n) {
          Info U, R;
          U.y = 1;
          R.x = 1;
          auto res = euclid(a, b, c, n, U, R);
          auto f = (res.s + b / c) % M;
          auto g = res.t;
          auto h = (res.u + (long long)(b / c) * (b / c)) % M;
          std::cout << f << ' ' << h << ' ' << g << '\n';
        }
        
        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            int a, b, c, n;
            std::cin >> n >> a >> b >> c;
            solve(a, b, c, n);
          }
          return 0;
        }
        ```

???+ example "[\[Tsinghua Training 2014\] Sum](https://www.luogu.com.cn/problem/P5172)"
    Given multiple queries with positive integers $n$ and $r$, calculate:
    
    $$
    \sum_{d=1}^n(-1)^{\lfloor d\sqrt{r}\rfloor}.
    $$
    
    ??? note "Solution 2"
        First, handle the case where $r$ is a perfect square separately, which is identical to the previous discussion and omitted here. We only consider the case where $r$ is not a perfect square.
        
        There are many ways to apply the Universal Euclidean Algorithm to this problem. For example, one can define a linear transformation for each operation:
        
        $$
        U(x) = -x,~ R(x) = x + 1.
        $$
        
        The multiplication of operations is defined as the composition of linear transformations. The final answer is the value of the function corresponding to the composition of the operation sequence at $x=0$.
        
        Alternatively, one can define the contribution for each operation sequence as $((-1)^y, \sum(-1)^y)$. Then, the two operations are:
        
        $$
        U = (-1,0),~ R = (1,1).
        $$
        
        The merging of contributions is defined as:
        
        $$
        (u_1,v_1)\cdot(u_2,v_2) = (u_1u_2,v_1+u_1v_2).
        $$
        
        It is easy to verify that under this multiplication, all operations form a monoid, and the identity element is $(1, 0)$. The final answer is the second component of the product of all elements.
        
        These two methods are consistent because if we write the linear transformation as $f(x) = ux + v$, the change in coefficients corresponding to the composition of linear transformations is exactly the multiplication of the operations defined above. In other words, these two monoids are isomorphic.
        
        In this problem, the parameters of the line segment are $(k, n)$, where $k \in \mathbb{R}$ is the slope of the line. Let the product corresponding to the operation sequence be $F(k, n, U, R)$. Then, we have the following recursive algorithm:
        
        - If $k \ge 1$, then every $R$ in the operation sequence is preceded by at least $\lfloor k \rfloor$ $U$'s, so:
        
        $$
        F(k,n,U,R) = F(k-\lfloor k\rfloor,n,U,U^{\lfloor k\rfloor} R).
        $$

        - If $k < 1$, then swap $U$ and $R$ in the operation sequence and discard the trailing $U$ (which was the $R$ before swapping). Let $m = \lfloor kn \rfloor$, then:
        
        $$
        F(k,n,U,R) = F(k^{-1},m,R,U)R^{n-\lfloor k^{-1}m\rfloor}.
        $$
        
        In the algorithm, the iteration process of $k$ is essentially finding the continued fraction expansion of $\sqrt{r}$. To this end, one can apply the [PQa Algorithm](./pell-equation.md#the-pqa-algorithm). The process of finding the continued fraction and the iteration of the Universal Euclidean Algorithm can be performed simultaneously.
        
        Consistent with the Euclidean Algorithm-like problems, the complexity of the algorithm remains $O(\log n)$.
        
        ```cpp
        #include <algorithm>
        #include <cmath>
        #include <iostream>
        
        template <typename T>
        T pow(T a, int b) {
          T res;
          for (; b; b >>= 1) {
            if (b & 1) res = res * a;
            a = a * a;
          }
          return res;
        }
        
        struct LinearTransform {
          int u, v;
        
          LinearTransform() : u(0), v(1) {}
        
          LinearTransform operator*(const LinearTransform& rhs) const {
            LinearTransform res;
            res.u = u + v * rhs.u;
            res.v = v * rhs.v;
            return res;
          }
        
          int eval(int x) const { return u + v * x; }
        };
        
        int solve(int n, int r) {
          long double sqrt_r = sqrtl(r);
          int sqr = sqrt_r;
          if (r == sqr * sqr) return sqr % 2 ? (n % 2 ? -1 : 0) : n;
          int P = 0, Q = 1, D = r, val = 0;
          LinearTransform U, R;
          U.v = -1;
          R.u = 1;
          while (n) {
            int a = (P + sqr) / Q;
            R = pow(U, a) * R;
            int m = ((P + sqrt_r) / Q - a) * n;
            P = a * Q - P;
            Q = (D - P * P) / Q;
            int rem = n - (int)(m * (P + sqrt_r) / Q);
            val = pow(R, rem).eval(val);
            std::swap(U, R);
            n = m;
          }
          return val;
        }
        
        int main() {
          int t;
          std::cin >> t;
          for (; t; --t) {
            int n, r;
            std::cin >> n >> r;
            std::cout << solve(n, r) << '\n';
          }
          return 0;
        }
        ```

## Practice Problems

Template problems:

- [Library Checker - Sum of Floor of Linear](https://judge.yosupo.jp/problem/sum_of_floor_of_linear)
- [Luogu P5170 [Template] Euclidean Algorithm-like Problems](https://www.luogu.com.cn/problem/P5170)
- [Luogu P5171 Earthquake](https://www.luogu.com.cn/problem/P5171)
- [Luogu P5172 \[Tsinghua Training 2014\] Sum](https://www.luogu.com.cn/problem/P5172)
- [Luogu P4132 \[BJOI2012\] Unsolvable Equation](https://www.luogu.com.cn/problem/P4132)
- [LOJ 138. Euclidean Algorithm-like Problems](https://loj.ac/p/138)
- [LOJ 6440. Universal Euclidean Algorithm](https://loj.ac/p/6440)
- [Luogu P5179 Fraction](https://www.luogu.com.cn/problem/P5179)
- [Codeforces 1182 F. Maximum Sine](https://codeforces.com/problemset/problem/1182/F)

Application problems:

- [Luogu P4433 \[COCI 2009/2010 #1\] ALADIN](https://www.luogu.com.cn/problem/P4433)
- [AtCoder Beginner Contest 372 G - Ax + By < C](https://atcoder.jp/contests/abc372/tasks/abc372_g)
- [AtCoder Beginner Contest 313 G - Redistribution of Piles](https://atcoder.jp/contests/abc313/tasks/abc313_g)
- [AtCoder Beginner Contest 283 Ex - Popcount Sum](https://atcoder.jp/contests/abc283/tasks/abc283_h)
- [Codeforces 1098 E. Fedya the Potter](https://codeforces.com/problemset/problem/1098/E)
- [Codeforces 868 G. El Toll Caves](https://codeforces.com/problemset/problem/868/G)

## References and Notes

[^complexity]: In the problems typically considered, $b$ is of the same order as $a$, so the $O(\log(b/c))$ term can be ignored. Furthermore, if a round of modulo operations from the Euclidean Algorithm-like approach is performed before calling the Universal Euclidean Algorithm to eliminate the effect of $b$, the complexity of the fast exponentiation in this term can be avoided. This is because in typical problems, the initial form of $U$ is relatively special, and its powers have simpler forms that do not require calculation via fast exponentiation. For example, in the example in the main text, the result of $U^{\lfloor b/c \rfloor}$ is simply replacing the $1$ not on the diagonal of $U$ with $\lfloor b/c \rfloor$, without needing fast exponentiation.
