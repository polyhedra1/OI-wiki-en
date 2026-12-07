## Definition

![Sparse Table Diagram](images/st.svg)

A Sparse Table (ST Table) is a data structure used to solve **range overlap-friendly queries**.

???+ note "What is a range overlap-friendly query?"
    A **range overlap-friendly query** refers to an operation $\operatorname{opt}$ satisfying $x\operatorname{opt} x=x$, where the corresponding range query is an overlap-friendly query. For example, the maximum operation satisfies $\max(x,x)=x$, and $\operatorname{gcd}$ satisfies $\operatorname{gcd}(x,x)=x$. Therefore, Range Maximum/Minimum Query (RMQ) and range GCD are both overlap-friendly queries. In contrast, range sum does not possess this property; if the preprocessed ranges overlap when computing a range sum, the overlapping part would be counted twice, which is undesirable. Additionally, $\operatorname{opt}$ must also satisfy associativity in order for an ST Table to be applicable.

???+ note "What is RMQ?"
    RMQ stands for Range Maximum/Minimum Query, which asks for the maximum (or minimum) value within a given range. There are many ways to solve RMQ problems; refer to the [RMQ Topic](../topic/rmq.md).

## Introduction

???+ example "[Luogu P3865 Template: ST Table & RMQ Problem](https://www.luogu.com.cn/problem/P3865)"
    Given $n$ ($1\le n\le 10^5$) integers and $m$ ($1\le m\le 2\times 10^6$) queries, for each query, you need to answer the maximum value in the range $[l,r]$.

Consider a brute-force approach: scanning the range $[l,r]$ for each query to find the maximum value.

Obviously, this algorithm will TLE (Time Limit Exceeded).

## ST Table

Based on the [binary lifting](../basic/binary-lifting.md) idea, an ST Table achieves $\Theta(n\log n)$ preprocessing and $\Theta(1)$ query time. However, it does not support point or range updates.

Based on the binary lifting idea, we consider how to find the range maximum. We can observe that if we follow the standard binary lifting process—jumping by $2^i$ steps each time—the query time complexity would still be $\Theta(\log n)$, which is no better than a Segment Tree, while its preprocessing is even slower than a Segment Tree.

We notice that $\max(x,x)=x$, which means that the range maximum is a problem with the "overlap-friendly" property. That is, even if the preprocessed intervals used for the query overlap, as long as their union covers the requested range, the final calculated answer will be correct.

By manually simulating, we can see that we can cover the query interval using at most two preprocessed intervals, which means the query time complexity can be reduced to $\Theta(1)$, making it extremely effective for problems with a large number of queries.

The specific implementation is as follows:

Let $f(i,j)$ denote the maximum value of the range $[i, i+2^j-1]$.

Obviously, $f(i,0)=a_i$.

According to the definition, the second dimension is equivalent to "jumping $2^j-1$ steps" in binary lifting. Following the binary lifting logic, we can write the state transition equation: $f(i,j)=\max(f(i,j-1), f(i+2^{j-1}, j-1))$.

![](./images/st-preprocess-lift.svg)

The above covers the preprocessing part. As for queries, they can be implemented simply as follows:

For each query $[l,r]$, we divide it into two parts: $[l, l+2^s-1]$ and $[r-2^s+1, r]$, where $s=\left\lfloor\log_2(r-l+1)\right\rfloor$. The maximum of the results from these two parts is the answer.

![Sparse Table Query Process](./images/st-query.svg)

Based on the above argument for "range overlap-friendly queries", since the maximum operation is overlap-friendly, overlapping does not affect the range maximum. Furthermore, because these two intervals completely cover $[l,r]$, the correctness of the answer is guaranteed.

???+ example "[Luogu P3865 Template: ST Table & RMQ Problem](https://www.luogu.com.cn/problem/P3865) Reference Implementation"
    === "C Style"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;
        constexpr int N = 100000 + 5;
        constexpr int logN = 16;  // ⌊ log_2 N ⌋
        int f[logN + 1][N], Logn[N];

        // Initialize logarithm values
        void pre() {
          Logn[2] = 1;
          for (int i = 3; i < N; i++) {
            Logn[i] = Logn[i / 2] + 1;
          }
        }

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          pre();
          int n, m;
          cin >> n >> m;
          for (int i = 1; i <= n; i++) cin >> f[0][i];
          for (int j = 1; j <= logN; j++)
            for (int i = 1; i + (1 << j) - 1 <= n; i++)
              f[j][i] = max(f[j - 1][i], f[j - 1][i + (1 << (j - 1))]);  // Concrete implementation of ST table
          for (int i = 1; i <= m; i++) {
            int x, y;
            cin >> x >> y;
            int s = Logn[y - x + 1];
            cout << max(f[s][x], f[s][y - (1 << s) + 1]) << '\n';
          }
          return 0;
        }
        ```
    
    === "C++ Style"
        ```cpp
        #include <algorithm>
        #include <functional>
        #include <iostream>
        #include <vector>
        #if defined(_MSC_VER) && !defined(__clang__)
        #include <immintrin.h>
        #define __builtin_clz _lzcnt_u32
        #endif
        using namespace std;

        // Use built-in function to calculate ⌊ log_2 x ⌋
        int lg2(int x) { return 31 - __builtin_clz(x); }

        template <typename T>
        class SparseTable {
          using VT = vector<T>;
          using VVT = vector<VT>;
          using func_type = function<T(const T &, const T &)>;

          VVT ST;

          static T default_func(const T &t1, const T &t2) { return max(t1, t2); }

          func_type op;

         public:
          SparseTable(const vector<T> &v, func_type _func = default_func) {
            op = _func;
            int n = v.size(), l = lg2(n);
            ST.assign(l + 1, VT(n, 0));
            for (int i = 0; i < n; ++i) {
              ST[0][i] = v[i];
            }
            for (int j = 1; j <= l; ++j) {
              for (int i = 0; i + (1 << j) <= n; ++i) {
                ST[j][i] = op(ST[j - 1][i], ST[j - 1][i + (1 << (j - 1))]);
              }
            }
          }

          T query(int l, int r) {
            int q = lg2(r - l + 1);
            return op(ST[q][l], ST[q][r - (1 << q) + 1]);
          }
        };

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          int n, m;
          cin >> n >> m;
          vector<int> a(n);
          for (int &i : a) cin >> i;
          SparseTable<int> st(a);
          for (int i = 1; i <= m; ++i) {
            int x, y;
            cin >> x >> y;
            cout << st.query(x - 1, y - 1) << '\n';
          }
          return 0;
        }
        ```
    
    === "Python"
        ```python
        import sys

        input = sys.stdin.readline


        class SparseTable:
            def __init__(self, arr: list, func=min):
                self.func = func
                self.n = len(arr)
                self.log = [0] * (self.n + 1)

                for i in range(2, self.n + 1):
                    self.log[i] = self.log[i // 2] + 1

                self.k = self.log[self.n]
                self.st = [[0] * (self.n) for _ in range(self.k + 1)]
                self.st[0] = arr

                for j in range(1, self.k + 1):
                    i = 0
                    while i + (1 << j) <= self.n:
                        self.st[j][i] = self.func(
                            self.st[j - 1][i], self.st[j - 1][i + (1 << (j - 1))]
                        )
                        i += 1

            def query(self, left: int, right: int):
                j = self.log[right - left + 1]
                return self.func(self.st[j][left], self.st[j][right - (1 << j) + 1])


        n, m = map(int, input().split())
        a = list(map(int, input().split()))
        st = SparseTable(a, max)
        for _ in range(m):
            left, right = map(int, input().split())
            print(st.query(left - 1, right - 1))
        ```

## Notes

1.  Since input and output data are usually large, it is recommended to enable fast I/O.

2.  When preprocessing the ST Table, it is common to create a 2D array where one dimension of size $\log n$ and the other dimension of size $n$. You should prioritize making the dimension of size $\log n$ the first dimension to improve cache locality.

3.  It is inefficient to recompute logarithms every time using [std::log](https://en.cppreference.com/w/cpp/numeric/math/log). It is recommended to use built-in functions like `__builtin_clz` or `__lg`. If these built-in functions are not available, you can also precompute logarithm values. The preprocessing method is as follows:

$$
\begin{cases}
\texttt{Logn}[1] \gets 0, \\
\texttt{Logn}\left[i\right] \gets \texttt{Logn}\left[\frac{i}{2}\right] + 1.
\end{cases}
$$

## Maintaining Other Information with ST Table

Besides RMQ, there are other "overlap-friendly" problems. For example, "range bitwise AND", "range bitwise OR", and "range GCD" can all be solved efficiently using an ST Table.

It is worth noting that for "range GCD", the query complexity of an ST Table is not better than that of a Segment Tree (let the value domain be $w$, the query complexity of an ST Table is $\Theta(\log w)$, while a Segment Tree is $\Theta(\log n+\log w)$, and the value domain is generally larger than $n$). However, the preprocessing complexity of an ST Table is no worse than that of a Segment Tree, and in terms of implementation complexity, an ST Table is much simpler than a Segment Tree.

If we analyze it, "overlap-friendly queries" generally contain some component similar to RMQ. For example, "range bitwise AND" takes the minimum for each bit, and "range GCD" takes the minimum for the exponent of each prime factor.

## Summary

An ST Table can effectively maintain "overlap-friendly" range information (which must also satisfy associativity), features low time complexity, and requires relatively little code compared to other algorithms. However, the information an ST Table can maintain is very limited, difficult to extend, and does not support update operations.

## Practice Problems

-   [SCOI 2007 Rainfall](https://loj.ac/p/2279)

-   [USACO 2007 JAN Balanced Lineup](https://www.luogu.com.cn/problem/P2880)

## Appendix: Time Complexity Analysis of Range GCD Using ST Table

During the execution of the algorithm, there may be $\Theta(\log n)$ iterations. Each iteration may recursively call the GCD function. Let the value domain be $w$; the time complexity of the GCD function is at most $O(\log w)$, so the total time complexity might seem to be $O(n\log n\log w)$.

However, during the GCD process, every recursive call (except the last one) causes at least one number in the sequence to be at least halved. The maximum number of times a number in the sequence can be halved is $\log_2 (w^n)=\Theta(n\log w)$. Therefore, the recursive part of GCD will run at most $O(n\log w)$ times. Adding the loop part (and the last layer of recursion) of $\Theta(n\log n)$, the final time complexity is $O(n(\log w+\log n))$. Since data can be constructed to make the time complexity $\Omega(n(\log w+\log n))$, the ultimate time complexity is indeed $\Theta(n(\log w+\log n))$.

The time complexity of the query part is easy to analyze. Consider the worst-case scenario where every query asks for the worst pair of numbers; the time complexity is $\Theta(\log w)$. Therefore, the time complexity for an ST Table to maintain "range GCD" is $\Theta(n(\log n+\log w))$ for preprocessing and $\Theta(\log w)$ for a single query.

The corresponding operations for a Segment Tree are $\Theta(n\log w)$ for preprocessing and $\Theta(\log n+\log w)$ for a single query.

This is not a rigorous mathematical proof; a more rigorous one is attached below:

??? note "More Rigorous Proof"
    To understand this section, you may need knowledge of the "Potential Method" from [Time Complexity](../basic/complexity.md).
    
    Let's first analyze the time complexity of the preprocessing part:
    
    Define the "sequence under consideration" as the sequence in the current layer of the loop when preprocessing the ST Table. For example, the 0-th layer sequence is the original sequence, and the 1-st layer sequence is the sequence after one iteration of the 0-th layer sequence, i.e., `st[1..n][1]`, which we denote as $A$.
    
    The potential function is defined as the base-2 logarithm of the product of all numbers in the "sequence under consideration". That is: $\Phi(A)=\log_2\left(\prod\limits_{i=1}^n A_i\right)$.
    
    In a single iteration, the time spent is equivalent to the sum of the time spent on the iteration loop and the time spent on GCD. The time spent on GCD can vary; the shortest might take only two or even one recursive call, while the longest might take $O(\log w)$ recursive calls. However, during the GCD process, except for the topmost and bottommost layers, every recursive call causes at least one result in the "sequence under consideration" to be at least halved. That is, $\Phi(A)$ decreases by at least $1$, and we can use the potential function to amortize the time spent on that layer of recursion.
    
    Meanwhile, the initial value of $\Phi(A)$ is at most $\log_2 (w^n)=\Theta(n\log w)$, and $\Phi(A)$ is non-increasing. Therefore, the time complexity of the ST Table preprocessing part is $O(n(\log w+\log n))$.
