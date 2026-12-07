author: StudyingFather, Backl1ght, countercurrent-time, Ir1d, greyqz, MicDZ, ouuan, renbaoshuo, Lixuannan

Make sure you are already familiar with the standard Mo's Algorithm. If not, please read the previous section on [Mo's Algorithm](./mo-algo.md) first.

## Characteristics

Standard Mo's algorithm does not support updates.

Similar to DP, we can add a **time dimension** to record the operation time, allowing the algorithm to support updates.

The time dimension represents the number of modification operations that have elapsed.

That is, we transform a query $[l, r]$ into $[l, r, \text{time}]$.

Thus, our coordinates can also move along the time dimension. Compared to $[l, r]$, the time dimension adds two more possible directions of movement:

-   $[l-1, r, \text{time}]$
-   $[l+1, r, \text{time}]$
-   $[l, r-1, \text{time}]$
-   $[l, r+1, \text{time}]$
-   $[l, r, \text{time}-1]$
-   $[l, r, \text{time}+1]$

These transitions are also $O(1)$, but our sorting now has an additional key, which we can handle accordingly.

We can sort and transition using a method similar to standard Mo's algorithm, achieving an overall time complexity of $O(n^{5/3})$.

This time, our sorting strategy divides the sequence into blocks of size $n^{2/3}$ (resulting in $n^{1/3}$ blocks). The primary key is the block where the left endpoint resides, the secondary key is the block where the right endpoint resides, and the tertiary key is the time.

???+ note "Optimal Block Size and Time Complexity Analysis"
    Let the sequence length be $n$, the number of queries be $m$, and the number of updates be $t$.
    
    The secondary key for sorting in Mo's algorithm with updates is the block ID of the right endpoint, which differs from standard Mo's algorithm.
    
    Think about it: if we do not block the right endpoints:
    
    -   Unordered right endpoints would move $n$ times for each query.
    -   Ordered right endpoints would result in unordered time, moving $t$ times per query.
    
    In either case, the time overhead incurred would be unacceptable.
    
    Next, let's analyze the time complexity.
    
    Suppose the block size is $s$, yielding $\dfrac{n}{s}$ blocks. For block $i$ and block $j$, let $q_{i,j}$ be the number of queries whose left endpoint is in block $i$ and right endpoint is in block $j$.
    
    For each "group" of queries $(i,j)$ where the left and right endpoints do not change blocks, the endpoints move $O(s)$ times, and time increases monotonically, taking $O(t)$.
    
    The time spent when the left and right endpoints change blocks is negligible.
    
    Expressed mathematically:
    
    $$
    \begin{aligned}
    &\sum_{i=1}^{n/s}\sum_{j=i+1}^{n/s}(q_{i,j}\cdot s+t)\\
    =&ms+\left(\dfrac{n}{s}\right)^2t\\
    =&ms+\dfrac{n^2t}{s^2}
    \end{aligned}
    $$
    
    Consider finding the derivative to find the minimum value of this expression. Let $f(s)=ms+\dfrac{n^2t}{s^2}$. Then $f'(s)=m-\dfrac{2n^2t}{s^3}=0$.
    
    We get $s=\sqrt[3]{\dfrac{2n^2t}{m}}=\dfrac{2^{1/3}n^{2/3}t^{1/3}}{m^{1/3}}=s_0$.
    
    That is, when the block size is chosen as $\dfrac{n^{2/3}t^{1/3}}{m^{1/3}}$, we achieve the optimal time complexity of $O\left(n^{2/3}m^{2/3}t^{1/3}\right)$.
    
    When people commonly say $O\left(n^{5/3}\right)$, they are assuming $n, m$, and $t$ are of the same order of magnitude.
    
    In actual practice, it is still recommended to set $n^{2/3}$ as the block size.

## Example Problem

???+ note "Example Problem [National Training Team Color Counting / Maintaining Queue](https://www.luogu.com.cn/problem/P1903)"
    Problem Description: You are given a sequence and $m$ operations of two types:
    
    1.  Modify the number at a certain position in the sequence.
    2.  Query the number of distinct elements in the range $[l, r]$ (multiple identical numbers count as only one).

If there were no Type 1 operations (updates), this could be solved using standard Mo's algorithm.

However, the problem also includes point updates, so we use **Mo's Algorithm with Updates**.

### Algorithm

First, let's consider the approach of standard Mo's algorithm:

-   When expanding the range, for each added number, we check how many times it has already appeared. If its occurrence count before adding is $0$, it means this is a new type of number, and the answer increases by $1$. Then, the occurrence count of this number increases by $1$.
-   When shrinking the range, for each deleted number, we check its occurrence count after deletion. If its occurrence count after deletion is $0$, it means this type of number has been completely removed from the current range, which means the current range has one fewer color, and the answer decreases by $1$. Then, the occurrence count of this number decreases by $1$.

Now, let's consider updates:

-   Point updates modify the number at a specific position. Suppose we are transitioning from a query with $i$ elapsed modifications to a query with $j$ elapsed modifications, where $i < j$. We need to forcibly apply updates from the $(i+1)$-th to the $j$-th.
-   If $j < i$, we need to forcibly revert updates from the $i$-th down to the $(j+1)$-th.

How do we forcibly apply an update? Suppose an update modifies the color at position $pos$, where the original color at $pos$ was $a$, and the new color is $b$. Also assume the current Mo's algorithm range has expanded to $[l, r]$.

-   Applying the update: We first check whether $pos$ is within the range $[l, r]$. If it is, it is equivalent to deleting color $a$ from the range, adding color $b$, and updating the color of the $pos$-th item in the current color sequence to $b$. If it is not within $[l, r]$, we simply modify the $pos$-th item of the current color sequence to $b$.
-   Reverting the update: This is equivalent to applying an update at the $pos$-th item that changes color $b$ back to color $a$.

Thus, this problem can be easily solved using Mo's Algorithm with Updates!

### Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <iostream>
    using namespace std;

    long long qsize;

    struct query {
      long long id, t, l, r;

      bool operator<(query b) const {
        if (l / qsize != b.l / qsize) {
          return l / qsize > b.l / qsize;
        } else if (r / qsize != b.r / qsize) {
          return r / qsize > b.r / qsize;
        } else {
          return t > b.t;
        }
      }
    } q[150009];

    struct operation {
      long long p, x;
    } r[150009];

    char op;
    long long n, m, x, y, cur, qcnt, rcnt, mp[1500009], a[150009], ans[150009];

    void add(long long x) {
      if (!mp[x]) {
        cur += 1;
      }
      mp[x] += 1;
    }

    void del(long long x) {
      mp[x] -= 1;
      if (!mp[x]) {
        cur -= 1;
      }
    }

    void process() {
      sort(q + 1, q + qcnt + 1);
      long long L = 1, R = 0, last = 0;
      for (long long i = 1; i <= qcnt; i++) {
        while (R < q[i].r) {
          add(a[++R]);
        }
        while (R > q[i].r) {
          del(a[R--]);
        }
        while (L > q[i].l) {
          add(a[--L]);
        }
        while (L < q[i].l) {
          del(a[L++]);
        }
        while (last < q[i].t) {
          last += 1;
          if (r[last].p >= L && r[last].p <= R) {
            add(r[last].x);
            del(a[r[last].p]);
          }
          swap(a[r[last].p], r[last].x);
        }
        while (last > q[i].t) {
          if (r[last].p >= L && r[last].p <= R) {
            add(r[last].x);
            del(a[r[last].p]);
          }
          swap(a[r[last].p], r[last].x);
          last -= 1;
        }
        ans[q[i].id] = cur;
      }
    }

    signed main() {
      cin.tie(nullptr);
      ios::sync_with_stdio(false);
      cin >> n >> m;
      qsize = pow(n, 2.0 / 3.0);
      for (long long i = 1; i <= n; i++) {
        cin >> a[i];
      }
      for (long long i = 1; i <= m; i++) {
        cin >> op >> x >> y;
        if (op == 'Q') {
          ++qcnt, q[qcnt] = {qcnt, rcnt, x, y};
        } else if (op == 'R') {
          r[++rcnt] = {x, y};
        }
      }
      process();
      for (long long i = 1; i <= qcnt; i++) {
        cout << ans[i] << '\n';
      }
    }
    ```
