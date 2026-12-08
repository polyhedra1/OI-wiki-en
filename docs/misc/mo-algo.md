author: StudyingFather, Backl1ght, countercurrent-time, Ir1d, greyqz, MicDZ, ouuan

## Form

Assuming $n=m$, for range query problems on a sequence, if the answer for $[l, r]$ can be extended in $O(1)$ time to the answers for $[l-1, r]$, $[l+1, r]$, $[l, r+1]$, and $[l, r-1]$ (i.e., intervals adjacent to $[l, r]$), then the answers to all queries can be found within $O(n\sqrt{n})$ time complexity.

## Explanation

After offline processing and sorting, process each query sequentially and naively transition the answer from the previous interval to the next interval (by moving step by step).

## Sorting Method

For an interval $[l, r]$, sort them in ascending order using the block index of $l$ as the primary key and $r$ as the secondary key.

## Implementation

```cpp
void move(int pos, int sign) {
  // update nowAns
}

void solve() {
  BLOCK_SIZE = int(ceil(pow(n, 0.5)));
  sort(queries, queries + m);
  for (int i = 0; i < m; ++i) {
    const query &q = queries[i];
    while (l > q.l) move(--l, 1);
    while (r < q.r) move(++r, 1);
    while (l < q.l) move(l++, -1);
    while (r > q.r) move(r--, -1);
    ans[q.id] = nowAns;
  }
}
```

## Complexity Analysis

The following discussion assumes that $n$ and $m$ are of the same order of magnitude.

First is the blocking step, whose time complexity is $O(\sqrt{n}\cdot\sqrt{n}\log\sqrt{n}+n\log n)=O(n\log n)$.

Next comes the essence of Mo's Algorithm. Below, we prove its time complexity is $O(n\sqrt{n})$ using an intuitive junior-high-school-level method.

???+ note "Proof"
    Proof: Let the maximum values of $L$ in each block be $\max_1, \max_2, \max_3, \dots, \max_{\lceil\sqrt{n}\rceil}$.
    
    From the primary sorting key, we know that $\max_1 \le \max_2 \le \dots \le \max_{\lceil\sqrt{n}\rceil}$.
    
    Clearly, the time complexity for naively solving the first query in each block is $O(n)$.
    
    Consider the worst-case scenario: in every block, the maximum value of $R$ is $n$, and each update operation requires moving $L$ from $\max_{i-1}$ to $\max_i$, or from $\max_i$ to $\max_{i-1}$.
    
    Consider $R$: since $R$ is already sorted within each block, the time complexity of updating $R$ within a single block is $O(n)$. Across all blocks, it is $O(n\sqrt{n})$.
    
    Now focus on $L$: because the time complexity of each change is $O(\max_i - \max_{i-1})$, the time complexity within a single block is $O(\sqrt{n}\cdot(\max_i - \max_{i-1}))$.
    
    Summing the time complexity of $L$ for all blocks, we get:
    
    The total time complexity for $L$ is
    
    $$
    \begin{aligned}
    & O(\sqrt{n}(\max{}_1-1)+\sqrt{n}(\max{}_2-\max{}_1)+\sqrt{n}(\max{}_3-\max{}_2)+\cdots+\sqrt{n}(\max{}_{\lceil\sqrt{n}\rceil}-\max{}_{\lceil\sqrt{n}\rceil-1})) \\
    = \phantom{} & O(\sqrt{n}\cdot(\max{}_1-1+\max{}_2-\max{}_1+\max{}_3-\max{}_2+\cdots+\max{}_{\lceil\sqrt{n}\rceil-1}-\max{}_{\lceil\sqrt{n}\rceil-2}+\max{}_{\lceil\sqrt{n}\rceil}-\max{}_{\lceil\sqrt{n}\rceil-1})) \\
    = \phantom{} & O(\sqrt{n}\cdot(\max{}_{\lceil\sqrt{n}\rceil}-1))\\
    \end{aligned}
    $$
    
    (using telescoping sums)
    
    From the problem statement, $\max_{\lceil\sqrt{n}\rceil}$ is at most $n$, so the worst-case total time complexity for $L$ is $O(n\sqrt{n})$.

In summary, the time complexity of Mo's Algorithm is $O(n\sqrt{n})$.

However, for other values of $m$, such as $m < n$, the block size needs to be adjusted to achieve optimal performance.

How should we determine the block size?

Let the block size be $S$. For any set of queries within the same block, the total moving distance for $R$ is $n$. With $\displaystyle \frac{n}{S}$ blocks in total, the total number of moves for $R$ is $\displaystyle \frac{n^2}{S}$. Since moves can also span across blocks, we need to add a complexity term of $mS$, giving a total complexity of $\displaystyle O\left(\frac{n^2}{S}+mS\right)$. To minimize this value, we should make the two terms as close as possible. We find that setting $S$ to $\displaystyle \frac{n}{\sqrt{m}}$ is optimal, yielding a complexity of $\displaystyle O\left(\frac{n^2}{\displaystyle \frac{n}{\sqrt{m}}}+m\left(\frac{n}{\sqrt{m}}\right)\right)=O(n\sqrt{m})$.

In fact, if the block size is chosen incorrectly, the time complexity of Mo's Algorithm can be severely affected. For example, if $m$ is of the same order as $\sqrt{n}$ and the block size is mistakenly set to $\sqrt{n}$, one can easily construct a test case where the time complexity becomes $O(n\sqrt{n})$ instead of the correct $O(n^{5/4})$.

Mo's Algorithm looks quite brute-force, largely because its block-based sorting method appears coarse. One might think of sorting all intervals using a finer sorting method. One approach is to view all intervals $[l, r]$ as points $(l, r)$ in the plane, construct a Manhattan Minimum Spanning Tree for all points, and transition the answer between queries along the edges of the Manhattan Minimum Spanning Tree. This seems like it could improve the time complexity of Mo's Algorithm, but in reality, the upper bound on the time complexity of the query blocking and sorting method is already optimal.

Assume $n$ and $m$ are of the same order and $n$ is a perfect square. Consider intervals of the form $[a \sqrt{n}, b \sqrt{n}] (1 \le a, b \le \sqrt{n})$. There are $n$ such intervals. If we view all intervals as points in the plane, the Manhattan distance between two points is exactly the transition cost between the two intervals, and the minimum Manhattan distance between any two such intervals is $\sqrt{n}$. Therefore, the minimum time complexity to process all queries is $O(n\sqrt{n})$. Data construction methods for other cases are similar.

Mo's Algorithm has another characteristic: when $n$ is fixed, the larger $m$ is, the smaller the average transition cost per query becomes. Some other offline algorithms share this same feature (such as Tarjan's algorithm for LCA), but Mo's Algorithm shows the most prominent change in average transition cost with respect to $m$.

## Example Problems & Code

???+ note "Example Problem [National Training Team] Little Z's Socks](https://www.luogu.com.cn/problem/P1494)"
    Problem Description:
    
    Given a sequence $\{c_i\}$ of length $n$. Now you are given $m$ queries. Each query gives two numbers $l$ and $r$, asking for the probability of choosing two socks of the same color when randomly picking two socks from distinct positions between indices $l$ and $r$ inclusive.

### Algorithm

Approach: A standard template problem for Mo's Algorithm.

For interval $[l, r]$, sort them in ascending order using the block index of $l$ as the primary key and $r$ as the secondary key.

Then calculate the answers starting from the first query in the sequence. The first query is solved directly by brute force with a complexity of $O(n)$, and subsequent queries obtain their answers based on the previous query.

Specific method:

For interval $[i, i]$, since the interval contains only a single element, we easily know the answer. Then, move step by step from the current interval (whose answer is known) toward the next interval.

Let $col[i]$ denote the current frequency of color $i$, and $ans$ denote the current total number of valid matching pairs (how many ways there are to choose a pair of socks of the same color). Update the answer at each step: let the current color be $k$. If the interval is expanding, $ans$ increases by $\dbinom{col[k]+1}{2}-\dbinom{col[k]}{2}$; if it is shrinking, $ans$ decreases by $\dbinom{col[k]}{2}-\dbinom{col[k]-1}{2}$. The answer to the query is then $\displaystyle \frac{ans}{\dbinom{r-l+1}{2}}$.

There is an optimization here: $\displaystyle \dbinom{a}{2}=\frac{a (a-1)}{2}$.

Therefore, $\displaystyle \dbinom{a+1}{2}-\dbinom{a}{2}=\frac{(a+1) a}{2}-\frac{a (a-1)}{2}=\frac{a}{2}\cdot (a+1-a+1)=\frac{a}{2}\cdot 2=a$.

Thus, $\dbinom{col[k]+1}{2}-\dbinom{col[k]}{2}=col[k]$.

Total algorithm complexity: $O(n\sqrt{n})$

In the code below, `deno` represents the denominator of the answer, `nume` represents the numerator, `sqn` represents the block size ($\sqrt{n}$), `arr` is the input array, `node` is the structure storing queries, `tab` is the sorted sequence of queries, and `col` is as described above.

**Note: Due to the presence of `++l` and `--r`, the order and positions of the 4 `while` loops for moving intervals in the code below are critical and cannot be arbitrarily swapped.**

??? note "Discussion on the Order of the Four Loops"
    The process of moving the interval in Mo's Algorithm is equivalent to inserting elements of $[1, r]$ and removing elements of $[1, l-1]$. Therefore,
    
    -   For $l \le r$, elements of $[1, l-1]$ are added once and then removed once, elements of $[l, r]$ are added once, and elements of $[r+1, +\infty)$ are never added. This interval is a valid interval.
    -   For $l = r+1$, elements of $[1, r]$ are added once and then removed once, and elements of $[r+1, +\infty)$ are never added. This represents an empty interval.
    -   For $l > r+1$, elements in $[r+1, l-1]$ (which is a non-empty interval) are removed once without ever being added, meaning these elements have a negative addition count.
    
    Therefore, if $l > r+1$ occurs at any point, there will be elements with a negative addition count. This causes issues in certain problems; for instance, if we use a `set` to maintain all numbers in the interval, it would lead to trying to "remove an element from the `set` that does not exist".
    
    There are $4! = 24$ permutations of the four `while` loops in the code. Assuming the first loop operates on the left endpoint, there are $12$ permutations (the other $12$ are symmetric). The table below lists the correctness of these 12 writing styles, along with counterexamples for incorrect ones.
    
    | Loop Order | Correctness | Counterexample or Note |
    | :--- | :--- | :--- |
    | `l--,l++,r--,r++` | Incorrect | $l<r<l'<r'$ |
    | `l--,l++,r++,r--` | Incorrect | $l<r<l'<r'$ |
    | `l--,r--,l++,r++` | Incorrect | $l<r<l'<r'$ |
    | `l--,r--,r++,l++` | Correct | Proof is tedious |
    | `l--,r++,l++,r--` | Correct | |
    | `l--,r++,r--,l++` | Correct | |
    | `l++,l--,r--,r++` | Incorrect | $l<r<l'<r'$ |
    | `l++,l--,r++,r--` | Incorrect | $l<r<l'<r'$ |
    | `l++,r++,l--,r--` | Incorrect | $l<r<l'<r'$ |
    | `l++,r++,r--,l--` | Incorrect | $l<r<l'<r'$ |
    | `l++,r--,l--,r++` | Incorrect | $l<r<l'<r'$ |
    | `l++,r--,r++,l--` | Incorrect | $l<r<l'<r'$ |
    
    Out of all 24 permutations, only 6 are correct. Two of them have tedious proofs, so we only provide the proof for 4 of them here.
    
    The common feature of these 4 correct implementations is that the first two steps expand the interval (`l--` or `r++`), and the last two steps shrink the interval (`l++` or `r--`). Writing it this way ensures that the first two steps expand the interval, maintaining $l \le r+1$; once the first two steps finish, $l \le l' \le r' \le r$ is guaranteed to hold, and executing the final two steps only shrinks the interval down to $[l', r']$, still satisfying $l \le r+1$. Therefore, this implementation is correct.

### Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <iostream>
    using namespace std;
    constexpr int N = 50005;
    int n, m, maxn;
    int c[N];
    long long sum;
    int cnt[N];
    long long ans1[N], ans2[N];

    struct query {
      int l, r, id;

      bool operator<(const query &x) const {  // Overload the < operator
        if (l / maxn != x.l / maxn) return l < x.l;
        return (l / maxn) & 1 ? r < x.r : r > x.r;
      }
    } a[N];

    void add(int i) {
      sum += cnt[i];
      cnt[i]++;
    }

    void del(int i) {
      cnt[i]--;
      sum -= cnt[i];
    }

    long long gcd(long long a, long long b) { return b ? gcd(b, a % b) : a; }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      maxn = sqrt(n);
      for (int i = 1; i <= n; i++) cin >> c[i];
      for (int i = 0; i < m; i++) cin >> a[i].l >> a[i].r, a[i].id = i;
      sort(a, a + m);
      for (int i = 0, l = 1, r = 0; i < m; i++) {  // Specific implementation
        if (a[i].l == a[i].r) {
          ans1[a[i].id] = 0, ans2[a[i].id] = 1;
          continue;
        }
        while (l > a[i].l) add(c[--l]);
        while (r < a[i].r) add(c[++r]);
        while (l < a[i].l) del(c[l++]);
        while (r > a[i].r) del(c[r--]);
        ans1[a[i].id] = sum;
        ans2[a[i].id] = (long long)(r - l + 1) * (r - l) / 2;
      }
      for (int i = 0; i < m; i++) {
        if (ans1[i] != 0) {
          long long g = gcd(ans1[i], ans2[i]);
          ans1[i] /= g, ans2[i] /= g;
        } else
          ans2[i] = 1;
        cout << ans1[i] << '/' << ans2[i] << '\n';
      }
      return 0;
    }
    ```

## Optimizations for Standard Mo's Algorithm

### Algorithm

Let's look at the following set of data:

```text
// Set block size to 2 (assumed)
1 1
2 100
3 1
4 100
```

Simulating this manually, we can find that the number of moves for the $r$ pointer is roughly 300. After we finish processing the first block, $l = 2, r = 100$. At this point, we only need to move the $l$ pointer twice to get the answer for the fourth query. However, because of the standard ordering, we instead move the $r$ pointer all the way back to 1 to process the third query, and then move it back to 100 to process the fourth query, resulting in over ninety extra pointer moves. How can we optimize this? This is where parity-based sorting comes in.

What is parity-based sorting? Parity-based sorting means that for queries belonging to odd-numbered blocks, $r$ is sorted in ascending order; for queries belonging to even-numbered blocks, $r$ is sorted in descending order. In this way, after finishing the queries in an odd-numbered block, the $r$ pointer processes the even-numbered block on its way back, and then moves towards $n$ to process the next odd-numbered block. This optimizes the number of moves for the $r$ pointer. Under normal circumstances, this optimization can speed up the program by about 30%.

### Implementation

Sorting code:

=== "Compact"
    ```cpp
    // clang-format off
    // Here is a small detail that will be explained later
    int unit; // Block size
    struct node {
      int l, r, id;
      bool operator < (const node &x) const {
        return l / unit == x.l / unit ? (r == x.r ? 0 : ((l / unit) & 1) ^ (r < x.r)) : l < x.l;
      }
    };
    ```

=== "Verbose"
    ```cpp
    struct node {
      int l, r, id;
    
      bool operator<(const node &x) const {
        if (l / unit != x.l / unit) return l < x.l;
        // Note that the following two lines cannot use less (greater) than or equal to, otherwise it will cause errors (see details below)
        if ((l / unit) & 1) return r < x.r;
        return r > x.r;
      }
    };
    ```

???+ warning "Minor Detail"
    When using `sort` to compare two structures, avoid a situation where both $a < b$ and $b < a$ can be true at the same time; otherwise, it will lead to a runtime error. For details, see [Common Mistakes](../contest/common-mistakes.md#causes-of-re).

For the compact version, if there is no special handling for `r == x.r`, when $l$ belongs to the same odd-numbered block and $r$ is equal, the issue mentioned in the small detail above will occur (try simulating it manually). For the verbose version, writing less-than-or-equal (or greater-than-or-equal) will also cause the same problem.

## References

-   [Mo's Algorithm Study Notes | Sengxian's Blog](https://blog.sengxian.com/algorithms/mo-s-algorithm)
