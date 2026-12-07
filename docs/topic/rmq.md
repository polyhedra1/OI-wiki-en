## Introduction

RMQ is the acronym for Range Maximum/Minimum Query, which denotes querying the maximum (or minimum) value within a range.

In the following descriptions, the size of the initial array is denoted as $n$, and the number of queries is denoted as $m$.

In the subsequent descriptions, time complexities will be denoted in the format $O(A) \sim O(B)$, where $O(A)$ represents the preprocessing time complexity, and $O(B)$ represents the single-query time complexity.

## Monotonic Stack

Since **OI Wiki** already covers this section, this article only provides the [Link](../ds/monotonic-stack.md) and will not elaborate further.

Time complexity: $O(m\log m) \sim O(\log n)$, space complexity: $O(n)$.

## Sparse Table

Since **OI Wiki** already covers this section, this article only provides the [Link](../ds/sparse-table.md) and will not elaborate further.

Time complexity: $O(n\log n) \sim O(1)$, space complexity: $O(n\log n)$.

## Segment Tree

Since **OI Wiki** already covers this section, this article only provides the [Link](../ds/seg.md) and will not elaborate further.

Time complexity: $O(n) \sim O(\log n)$, space complexity: $O(n)$.

## Four Russians

The Four Russians algorithm is an algorithm based on the Sparse Table proposed by four Russian computer scientists.

The improvement made by the Four Russians algorithm on top of the Sparse Table is sequence blocking (square root decomposition style).

Specifically, we divide the original array—let's call it array A—into blocks of size $S$, resulting in a total of $n/S$ blocks.

For each block, we precalculate the minimum value of the elements within the block, construct an array B of length $n/S$, and preprocess array B using a Sparse Table.

At the same time, we also build a Sparse Table for each individual block of array A.

During a query, the range can be partitioned into at most 1 contiguous block range on array B and at most 2 contiguous ranges within full blocks on array A. All of these sub-problems can be solved using Sparse Table range queries.

When $S = \log n$, the preprocessing complexity reaches its optimum: $O((n / \log n)\log n+(n / \log n)\times\log n\times\log \log n)=O(n\log \log n)$.

Time complexity: $O(n\log \log n) \sim O(1)$, space complexity: $O(n\log \log n)$.

Of course, since the query needs to access three Sparse Tables, this implementation has a relatively large constant factor.

??? note "A Minor Algorithm Improvement"
    If the two endpoints of a query belong to different blocks in array A, the in-block query simply reduces to querying a prefix or a suffix of the respective blocks.
    
    Obviously, the answers to these queries can be preprocessed in $O(n)$ time complexity.
    
    In this way, each query requires at most one Sparse Table lookup.

??? note "A Metaphysical Algorithm Improvement"
    Because the Four Russians algorithm is based on the Sparse Table, and competitive programming generally does not impose extremely strict time complexity requirements, the standard Sparse Table can usually replace it, making it less practical in competitive programming. Here we present an improved algorithm that is more practical in competitive programming.
    
    We set the block size to $\sqrt n$, precalculate the prefix and suffix RMQs within each block, and then use a brute-force approach to precalculate the RMQ between any arbitrary contiguous sequence of full blocks, yielding a time complexity of $O(n)$.
    
    During a query, if the left and right endpoints are not in the same block, we can obtain in $O(1)$ time the suffix RMQ of the block containing the left endpoint, the contiguous full-block RMQ between the left and right endpoints, and the prefix RMQ of the block containing the right endpoint. The answer is simply the extremum among these three parts.
    
    If the left and right endpoints are in the same block, we can compute the RMQ between the two points by brute force, which takes $O(\sqrt n)$ time. However, the expected number of queries where both endpoints fall into the same block is $O\left(\frac{\sqrt n}{n}\right)$, so the expected time complexity of this approach remains $O(n)$.
    
    In competitive programming, we do not need to worry too much about setters anti-failing this algorithm, because we can largely avoid the algorithm hitting the worst-case scenario on specially crafted block-size data by introducing a random perturbation to the block size around $\sqrt n$. Moreover, if a setter intends to break this method, a brute-force approach might actually pass.
    
    This is an algorithm whose expected time complexity achieves the lower bound, while both the implementation difficulty and the algorithm's constant factor are small, making it quite practical in competitive programming.
    
    The above approach references the editorial of [Luogu P3793 Youni Saves Grandpa](https://www.luogu.com.cn/problem/P3793).

## $\pm 1$ RMQ

If a sequence satisfies the property that adjacent elements differ by $\pm 1$, performing RMQ on this sequence is called $\pm 1$ RMQ. Based on this characteristic, the Four Russians algorithm can be improved to achieve $O(n) \sim O(1)$ time complexity and $O(n)$ space complexity.

Since the bottleneck of the Four Russians algorithm lies in the in-block RMQ problem, we focus our discussion on optimizing the in-block RMQ.

Since the difference between any two adjacent numbers is $\pm 1$, when the starting element of a block is fixed, the number of possible right-side sequences of length at most $\log n$ is $\sum_{i=1}^{\log n} 2^{i-1}$, and this expression is strictly less than $n$.

This inspires us to precalculate the value of $(\text{minimum} - \text{first element})$ for all cases not exceeding $n$ types.

During preprocessing, calculate the differences between adjacent numbers within the same block and represent them using binary bits.

During a query, find the binary representation corresponding to the range and look up the answer in the precalculated table.

This optimizes the preprocessing time complexity of the Four Russians algorithm down to $O(n)$.

## Application of Cartesian Trees in RMQ

Friends who are unfamiliar with Cartesian trees, please refer to [Cartesian Tree](../ds/cartesian-tree.md).

![](../ds/images/cartesian-tree-1.svg)

It is not difficult to find that the min/max between two points in the original sequence is equal to the weight of the LCA of the two points on the Cartesian tree. Based on this point, we can solve RMQ by finding the LCA of two points on a tree in $O(n) \sim O(1)$ time. $O(n) \sim O(1)$ tree LCA has already been described in [LCA - Standard RMQ](../graph/lca.md#standard-rmq), and will not be expanded here.

To summarize, the application of Cartesian trees in RMQ works by transforming the ordinary RMQ problem into an LCA problem, which is then further converted into a $\pm 1$ RMQ problem to be solved, achieving a time complexity of $O(n) \sim O(1)$. Of course, due to the multiple transformation steps, the constant factor for $O(n) \sim O(1)$ RMQ is relatively large.

If the data is random, one can also simply perform a brute-force search on the Cartesian tree. The expected time complexity in this case is $O(n) \sim O(\log n)$, and in practical usage, the constant factor of this algorithm tends to be very small.

### Example Problem [Luogu P3865 [Template] Sparse Table](https://www.luogu.com.cn/problem/P3865)

## Linear RMQ Algorithm Based on Bitmask

### Implicit Requirements

-   The sequence length $n$ satisfies $\log_2{n} \leq 64$.

### Prerequisites

-   [Sparse Table](../ds/sparse-table.md)

-   Basic bitwise operations

-   Prefix and suffix extrema

### Algorithm Principle

Divide the original sequence $A[1\cdots n]$ into $O\left(\frac{n}{\log_2{n}}\right)$ blocks, each of length $O(\log_2{n})$.

> Rumor has it that setting the block length to $1.5 \times \log_2{n}$ yields a smaller constant factor.

Record the maximum value of each block, and maintain the inter-block maximums using a Sparse Table, with a complexity of $O(n)$.

Record the prefix and suffix maximums for each position within the blocks, $Pre[1\cdots n], Sub[1\cdots n]$ (where $Pre[i]$ is the maximum from $A[i]$ to the start of its block), with a complexity of $O(n)$.

If the query range $l, r$ spans two different blocks, denoted as block $bl$ and block $br$ respectively, then the maximum value is the maximum of three components: the inter-block maximum between blocks $[bl+1, br-1]$, $Sub[l]$, and $Pre[r]$.

The remaining problem is what to do if $l$ and $r$ fall within the same block.

Insert $A[1\cdots r]$ into a monotonic stack sequentially, recording indices and values, such that the values decrease from the bottom of the stack to the top. Then the maximum value in $A[l, r]$ is the first value in the monotonic stack from the bottom up whose index satisfies $p \geq l$.

Since $A[p]$ is the maximum in $A[l, r]$, when $A[p]$ is inserted, all elements $A[l\cdots p-1]$ are popped, and inserting $A[p+1\cdots r]$ will never pop $A[p]$.

If we use $0/1$ to represent whether each number is currently in the stack, we can compress this state into an integer using bit manipulation. Then $p$ corresponds to the position of the first $1$ after the $l$-th bit.

Since the block size is $O(\log_2{n})$, it takes at most $64$ bits, which can be stored in a single integer (hence the reason for the implicit condition).

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdio>
    
    constexpr int MAXN = 1e5 + 5;
    constexpr int MAXM = 20;
    
    struct RMQ {
      int N, A[MAXN];
      int blockSize;
      int S[MAXN][MAXM], Pow[MAXM], Log[MAXN];
      int Belong[MAXN], Pos[MAXN];
      int Pre[MAXN], Sub[MAXN];
      int F[MAXN];
    
      void buildST() {
        int cur = 0, id = 1;
        Pos[0] = -1;
        for (int i = 1; i <= N; ++i) {
          S[id][0] = std::max(S[id][0], A[i]);
          Belong[i] = id;
          if (Belong[i - 1] != Belong[i])
            Pos[i] = 0;
          else
            Pos[i] = Pos[i - 1] + 1;
          if (++cur == blockSize) {
            cur = 0;
            ++id;
          }
        }
        if (N % blockSize == 0) --id;
        Pow[0] = 1;
        for (int i = 1; i < MAXM; ++i) Pow[i] = Pow[i - 1] * 2;
        for (int i = 2; i <= id; ++i) Log[i] = Log[i / 2] + 1;
        for (int i = 1; i <= Log[id]; ++i) {
          for (int j = 1; j + Pow[i] - 1 <= id; ++j) {
            S[j][i] = std::max(S[j][i - 1], S[j + Pow[i - 1]][i - 1]);
          }
        }
      }
    
      void buildSubPre() {
        for (int i = 1; i <= N; ++i) {
          if (Belong[i] != Belong[i - 1])
            Pre[i] = A[i];
          else
            Pre[i] = std::max(Pre[i - 1], A[i]);
        }
        for (int i = N; i >= 1; --i) {
          if (Belong[i] != Belong[i + 1])
            Sub[i] = A[i];
          else
            Sub[i] = std::max(Sub[i + 1], A[i]);
        }
      }
    
      void buildBlock() {
        static int S[MAXN], top;
        for (int i = 1; i <= N; ++i) {
          if (Belong[i] != Belong[i - 1])
            top = 0;
          else
            F[i] = F[i - 1];
          while (top > 0 && A[S[top]] <= A[i]) F[i] &= ~(1 << Pos[S[top--]]);
          S[++top] = i;
          F[i] |= (1 << Pos[i]);
        }
      }
    
      void init() {
        for (int i = 1; i <= N; ++i) scanf("%d", &A[i]);
        blockSize = log2(N) * 1.5;
        buildST();
        buildSubPre();
        buildBlock();
      }
    
      int queryMax(int l, int r) {
        int bl = Belong[l], br = Belong[r];
        if (bl != br) {
          int ans1 = 0;
          if (br - bl > 1) {
            int p = Log[br - bl - 1];
            ans1 = std::max(S[bl + 1][p], S[br - Pow[p]][p]);
          }
          int ans2 = std::max(Sub[l], Pre[r]);
          return std::max(ans1, ans2);
        } else {
          return A[l + __builtin_ctz(F[r] >> Pos[l])];
        }
      }
    } R;
    
    int M;
    
    int main() {
      scanf("%d%d", &R.N, &M);
      R.init();
      for (int i = 0, l, r; i < M; ++i) {
        scanf("%d%d", &l, &r);
        printf("%d\n", R.queryMax(l, r));
      }
      return 0;
    }
    ```

### Practice Problems

[\[BJOI 2020\] Sealing](https://loj.ac/problem/3298): SAM + RMQ
