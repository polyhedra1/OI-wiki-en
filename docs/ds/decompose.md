author: Ir1d, HeRaNO, Xeonacid

## Introduction

In fact, square root decomposition is a concept rather than a data structure.

From NOIP to NOI and IOI, square root decomposition ideas of varying difficulties appear everywhere.

The basic idea of square root decomposition is to appropriately partition the original data and pre-process some information on each block to achieve a better time complexity than standard brute-force algorithms.

The time complexity of square root decomposition mainly depends on the block size. Generally, the optimal block size for a given problem and its corresponding time complexity can be derived using the AM-GM inequality (mean inequality).

Square root decomposition is a very flexible idea. Compared with Fenwick Trees and Segment Trees, the advantage of square root decomposition lies in its better universality, as it can maintain a lot of information that Fenwick Trees and Segment Trees cannot.

Of course, the disadvantage of square root decomposition is that its asymptotic complexity is not as good as that of Segment Trees and Fenwick Trees.

However, for most problems, square root decomposition remains a great choice for solving them.

Here are a few examples.

## Range Sum

??? note "Example Problem [LibreOJ 6280 Introduction to Sequence Division 4](https://loj.ac/problem/6280)"
    Given a sequence $\{a_i\}$ of length $n$, you need to perform $n$ operations. The operations are divided into two types:
    
    1.  Add $x$ to all numbers between $a_l$ and $a_r$;
    2.  Query $\sum_{i=l}^r a_i$.
    
        $1 \leq n \leq 5 \times 10^4$

We partition the sequence into blocks of size $s$, and record the range sum $b_i$ for each block.

$$
\underbrace{a_1, a_2, \ldots, a_s}_{b_1}, \underbrace{a_{s+1}, \ldots, a_{2s}}_{b_2}, \dots, \underbrace{a_{(s-1) \times s+1}, \dots, a_n}_{b_{\frac{n}{s}}}
$$

The last block may be incomplete (since $n$ is likely not a multiple of $s$), but this does not affect the discussion much.

First, consider the query operation:

-   If $l$ and $r$ are in the same block, we can just brute-force the sum. Since the block size is $s$, the worst-case complexity is $O(s)$.
-   If $l$ and $r$ are not in the same block, the answer consists of three parts: the incomplete block starting with $l$, several complete middle blocks, and the incomplete block ending with $r$. For the incomplete blocks, we still use the brute-force calculation method mentioned above; for the complete blocks, we directly sum using the pre-calculated $b_i$. In this case, the worst-case complexity is $O(\dfrac{n}{s}+s)$.

Next is the update operation:

-   If $l$ and $r$ are in the same block, we can just brute-force the updates. Since the block size is $s$, the worst-case complexity is $O(s)$.
-   If $l$ and $r$ are not in the same block, we need to update three parts: the incomplete block starting with $l$, several complete middle blocks, and the incomplete block ending with $r$. For the incomplete blocks, we still brute-force the value of each element (don't forget to update the range sum $b_i$); for the complete blocks, we directly modify $b_i$ (using lazy tags). In this case, the worst-case complexity is still $O(\dfrac{n}{s}+s)$.

Using the AM-GM inequality, when $\dfrac{n}{s}=s$, i.e., $s=\sqrt{n}$, the time complexity of a single operation is optimal, which is $O(\sqrt{n})$.

??? note "Reference Code"
    ```cpp
    #include <cmath>
    #include <iostream>
    using namespace std;
    int id[50005], len;
    // id represents block index, len=sqrt(n), i.e., s in the above solution, optimal time complexity when sqrt
    long long a[50005], b[50005], s[50005];

    // array a stores the data, array b records the overall assignment of each block, similar to lazy_tag, s
    // represents the sum of elements within the block
    void add(int l, int r, long long x) {  // Range addition
      int sid = id[l], eid = id[r];
      if (sid == eid) {  // Within a single block
        for (int i = l; i <= r; i++) a[i] += x, s[sid] += x;
        return;
      }
      for (int i = l; id[i] == sid; i++) a[i] += x, s[sid] += x;
      for (int i = sid + 1; i < eid; i++)
        b[i] += x, s[i] += len * x;  // Update range sum array (complete blocks)
      for (int i = r; id[i] == eid; i--) a[i] += x, s[eid] += x;
      // For the two incomplete blocks above, simple brute-force summation is fine
    }

    long long query(int l, int r, long long p) {  // Range query
      int sid = id[l], eid = id[r];
      long long ans = 0;
      if (sid == eid) {  // Brute-force summation directly within a block
        for (int i = l; i <= r; i++) ans = (ans + a[i] + b[sid]) % p;
        return ans;
      }
      for (int i = l; id[i] == sid; i++) ans = (ans + a[i] + b[sid]) % p;
      for (int i = sid + 1; i < eid; i++) ans = (ans + s[i]) % p;
      for (int i = r; id[i] == eid; i--) ans = (ans + a[i] + b[eid]) % p;
      // Same logic as the range update above
      return ans;
    }

    int main() {
      int n;
      cin >> n;
      len = sqrt(n);  // AM-GM inequality shows the optimal complexity is O(sqrt(n))
      for (int i = 1; i <= n; i++) {  // Problem requirement
        cin >> a[i];
        id[i] = (i - 1) / len + 1;
        s[id[i]] += a[i];
      }
      for (int i = 1; i <= n; i++) {
        int op, l, r, c;
        cin >> op >> l >> r >> c;
        if (op == 0)
          add(l, r, c);
        else
          cout << query(l, r, c + 1) << endl;
      }
      return 0;
    }

    /*
    https://loj.ac/s/1151495
     */
    ```

## Range Sum 2

The complexity of the previous approach is $\Omega(1) , O(\sqrt{n})$.

Here we introduce an $O(\sqrt{n}) - O(1)$ algorithm.

To achieve $O(1)$ queries, we can maintain various prefix sums.

However, when there are modifications, it is inconvenient to maintain, and we can only maintain the prefix sums within a single block,

as well as the prefix sums treating each entire block as a single unit.

Each modification takes $O(T+\frac{n}{T})$.

Queries: involve three parts, each of which can be directly obtained via prefix sums, with a time complexity of $O(1)$.

## Query Decomposition

For the same problem, suppose the sequence length is $n$, and there are $m$ operations.

If the number of update operations is small, we can record the operations and add the influence of these operations during queries.

Assuming at most $T$ operations are recorded, updates take $O(1)$ and queries take $O(T)$.

After $T$ operations, recompute the prefix sums, which takes $O(n)$.

Total complexity: $O(mT+n\frac{m}{T})$.

When $T=\sqrt{n}$, the total complexity is $O(m \sqrt{n})$.

### Other Problems

The idea of square root decomposition can also be applied to other integer-related problems: finding the number of zero elements, finding the first non-zero element, calculating the number of elements satisfying a certain property, and so on.

There are also some problems that can be solved using square root decomposition, such as maintaining a set that allows adding or deleting numbers, checking whether a number belongs to this set, and finding the $k$-th largest number. To solve this problem, the numbers must be stored in increasing order and partitioned into multiple blocks, with each block containing $\sqrt{n}$ numbers. Every time a number is added or deleted, re-blocking must be performed by shifting numbers across adjacent block boundaries.

A well-known offline algorithm, [Mo's Algorithm](../misc/mo-algo.md), is also implemented based on the idea of square root decomposition.

## Practice Problems

-   [UVa - 12003 - Array Transformer](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=3154)
-   [UVa - 11990 Dynamic Inversion](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=3141)
-   [SPOJ - Give Away](http://www.spoj.com/problems/GIVEAWAY/)
-   [Codeforces - Till I Collapse](http://codeforces.com/contest/786/problem/C)
-   [Codeforces - Destiny](http://codeforces.com/contest/840/problem/D)
-   [Codeforces - Holes](http://codeforces.com/contest/13/problem/E)
-   [Codeforces - XOR and Favorite Number](https://codeforces.com/problemset/problem/617/E)
-   [Codeforces - Powerful array](http://codeforces.com/problemset/problem/86/D)
-   [SPOJ - DQUERY](https://www.spoj.com/problems/DQUERY)

    **This page was mainly translated from the blog [Sqrt-декомпозиция](http://e-maxx.ru/algo/sqrt_decomposition) and its English translation version [Sqrt Decomposition](https://cp-algorithms.com/data_structures/sqrt_decomposition.html). The copyright license for the Russian version is Public Domain + Leave a Link; the copyright license for the English version is CC-BY-SA 4.0.**
