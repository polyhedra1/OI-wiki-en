The Josephus problem has a long history, and solutions to it are constantly being improved, though there is still no extremely efficient algorithm (sub-logarithmic) to solve it.

## Problem Description

> $n$ people are labeled $0, 1, \cdots, n-1$ and stand in a counterclockwise circle, starting from person $0$. Each time, count $k$ people counterclockwise from the current person, and eliminate that person. Find the identity of the last remaining person.

This classic problem was posed by Flavius Josephus in the 1st century AD, although he only considered the case where $k=2$ at the time. Today, we can solve this problem using many efficient algorithms.

## Algorithm

### Naive Algorithm

The most naive algorithm is direct simulation. Use a circular linked list to simulate the elimination process, repeating $n-1$ times to get the answer. The complexity is $\Theta(n^2)$.

### Simple Optimization

The process of finding the next person can be optimized using a Segment Tree. Specifically, build a Segment Tree for $0, 1, \cdots, n-1$ and record the number of remaining people in each interval. Finding the position of the current person and the $k$-th person after them can be done via binary search on the Segment Tree.

### Linear Algorithm

Let $J_{n,k}$ denote the answer to the Josephus problem with parameters $n$ and $k$. We have the following recurrence relation:

$$
J_{n,k}=(J_{n-1,k}+k)\bmod n
$$

This is also quite easy to derive. Starting from $0$, you count $k$ people, eliminate the $(k-1)$-th person, and leave $n-1$ people. After calculating the answer chosen among these $n-1$ people, you add a relative displacement of $k$ to get the true answer. The complexity of this algorithm is clearly $\Theta(n)$.

???+ note "Implementation"
    ```cpp
    int josephus(int n, int k) {
      int res = 0;
      for (int i = 1; i <= n; ++i) res = (res + k) % i;
      return res;
    }
    ```

### Logarithmic Algorithm

For cases where $k$ is relatively small and $n$ is large, there is an algorithm with a complexity of $\Theta(k\log n)$.

Considering that we eliminate one person every $k$ steps, we can eliminate $\left\lfloor\frac{n}{k}\right\rfloor$ people within one full circle, leaving $n-\left\lfloor\frac{n}{k}\right\rfloor$ people. At this point, we are at the position of the $\left\lfloor\frac{n}{k}\right\rfloor\cdot k$-th person. You will find that this equals $n-n\bmod k$. Thus, we can recursively process this and restore its relative position afterwards. The basis for restoring the relative position is: every deletion removes every $k$-th person counted, and their labels are successively inherited by subsequent people. That is, when calculating with a ring of $n-\left\lfloor\frac{n}{k}\right\rfloor$ people, every $k$ people results in $1$ person whose position is miscalculated. Therefore, when the result is less than $0$, we take modulo $n$ with respect to the $n$-person ring whose multiples of $k$ have not yet been deleted; when the result is greater than or equal to $0$, we can directly multiply by $\frac{k}{k-1}$, yielding the following algorithm:

???+ note "Implementation"
    ```cpp
    int josephus(int n, int k) {
      if (n == 1) return 0;
      if (k == 1) return n - 1;
      if (k > n) return (josephus(n - 1, k) + k) % n;  // Linear algorithm
      int res = josephus(n - n / k, k);
      res -= n % k;
      if (res < 0)
        res += n;  // mod n
      else
        res += res / (k - 1);  // Restore position
      return res;
    }
    ```

It can be proven that the complexity of this algorithm is $\Theta(k\log n)$. Let $x$ be the number of recursive steps in this process. Each time, the problem size roughly becomes $\displaystyle n\left(1-\frac{1}{k}\right)$, giving:

$$
n\left(1-\frac{1}{k}\right)^x=1
$$

Solving this equation yields:

$$
x=-\frac{\ln n}{\ln\left(1-\frac{1}{k}\right)}
$$

Next, we prove that the complexity of the algorithm is $\Theta(k\log n)$.

???+ note "Proof"
    Considering $\displaystyle \lim _{k \rightarrow \infty} k \log \left(1-\frac{1}{k}\right)$, we have:
    
    $$
    \begin{aligned}
    \lim _{k \rightarrow \infty} k \log \left(1-\frac{1}{k}\right)&=\lim _{k \rightarrow \infty} \frac{\log \left(1-\frac{1}{k}\right)}{1 / k}\\
    &=\lim _{k \rightarrow \infty} \frac{\frac{\mathrm d}{\mathrm d k} \log \left(1-\frac{1}{k}\right)}{\frac{\mathrm d}{\mathrm d k}\left(\frac{1}{k}\right)}\\
    &=\lim _{k \rightarrow \infty} \frac{\frac{1}{k^{2}\left(1-\frac{1}{k}\right)}}{-\frac{1}{k^{2}}}\\
    &=\lim _{k \rightarrow \infty}-\frac{k}{k-1}\\
    &=-\lim _{k \rightarrow \infty} \frac{1}{1-\frac{1}{k}}\\
    &=-1
    \end{aligned}
    $$
    
    Therefore, $x \sim k \ln n, k\to \infty$, which means $-\dfrac{\ln n}{\ln\left(1-\frac{1}{k}\right)}= \Theta (k\log n)$.

**This page is mainly translated from the blog posts [Задача Иосифа](https://e-maxx.ru/algo/joseph_problem) and its English translation [Josephus Problem](https://cp-algorithms.com/others/josephus_problem.html). The license for the Russian version is Public Domain + Leave a Link, and the license for the English version is CC-BY-SA 4.0.**
