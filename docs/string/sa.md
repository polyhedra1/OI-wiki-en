## Some Conventions

For definitions related to strings, please refer to [String Basics](./basic.md).

String indices start from $1$.

The length of a string $s$ is denoted by $n$.

"Suffix $i$" refers to the suffix starting at the $i$-th character, and $i$ is used during storage to represent the suffix $s[i\dots n]$ of string $s$.

## What is a Suffix Array?

The Suffix Array mainly involves two arrays: $sa$ and $rk$.

Among them, $sa[i]$ represents the starting index of the $i$-th smallest suffix after sorting all suffixes. This is the suffix array itself, also referred to as the index array $sa$ in the following text;

$rk[i]$ represents the rank of suffix $i$, which is an important auxiliary array, also referred to as the rank array $rk$ in the following text.

These two arrays satisfy the property: $sa[rk[i]]=rk[sa[i]]=i$.

### Explanation

Example of a Suffix Array:

[![](./images/sa1.svg)][2]

## How to Compute the Suffix Array?

### The $O(n^2\log n)$ Approach

Directly use `sort` to sort an array containing all suffix strings. Sorting requires $O(n\log n)$ string comparisons, and each string comparison takes $O(n)$ character comparisons, so the time complexity for sorting is $O(n^2\log n)$.

### The $O(n\log^2n)$ Approach

This approach utilizes the idea of binary lifting.

First, sort all substrings of string $s$ of length $1$ (i.e., each individual character), obtaining the sorted index array $sa_1$ and rank array $rk_1$.

Binary lifting process:

1. Use the ranks of two substrings of length $1$, namely $rk_1[i]$ and $rk_1[i+1]$, as the first and second keys for sorting. This allows us to sort all substrings of string $s$ of length $2$: $\{s[i\dots \min(i+1, n)]\ |\ i \in [1,\ n]\}$, obtaining $sa_2$ and $rk_2$;

2. Next, use the ranks of two substrings of length $2$, namely $rk_2[i]$ and $rk_2[i+2]$, as the first and second keys for sorting. This allows us to sort all substrings of string $s$ of length $4$: $\{s[i\dots \min(i+3, n)]\ |\ i \in [1,\ n]\}$, obtaining $sa_4$ and $rk_4$;

3. Continuing this binary lifting, use the ranks of substrings of length $w/2$, namely $rk_{w/2}[i]$ and $rk_{w/2}[i+w/2]$, as the first and second keys for sorting. This allows us to sort all substrings of string $s$ of length $w$: $s[i\dots \min(i+w-1,\ n)]$, obtaining $sa_w$ and $rk_w$. Here, similar to lexicographical sorting rules, when $i+w/2>n$, $rk_{w/2}[i+w/2]$ is considered to be infinitely small;

4. $rk_w[i]$ is the rank of the substring $s[i\dots i + w - 1]$. Thus, when $w \geqslant n$, the obtained index array $sa_w$ is precisely the suffix array we need.

#### Process

Illustration of the binary lifting sort:

[![](./images/sa2.svg)][2]

Obviously, the binary lifting process takes $O(\log n)$ steps, and each step uses `sort` to sort substrings with a time complexity of $O(n\log n)$, where each substring comparison requires $2$ character comparisons;

In addition, after each `sort` operation in the binary lifting process, there is an extra step of updating $rk$ with a time complexity of $O(n)$, which is negligible compared to $O(n\log n)$;

Therefore, the time complexity of this algorithm is $O(n\log^2n)$.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    
    using namespace std;
    
    constexpr int N = 1000010;
    
    char s[N];
    int n, w, sa[N], rk[N << 1], oldrk[N << 1];
    
    // To prevent array out-of-bounds access when accessing rk[i+w], double the array size.
    // Alternatively, bounds can be checked before access, but doubling the array is more convenient.
    
    int main() {
      int i, p;
    
      scanf("%s", s + 1);
      n = strlen(s + 1);
      for (i = 1; i <= n; ++i) sa[i] = i, rk[i] = s[i];
    
      for (w = 1; w < n; w <<= 1) {
        sort(sa + 1, sa + n + 1, [](int x, int y) {
          return rk[x] == rk[y] ? rk[x + w] < rk[y + w] : rk[x] < rk[y];
        });  // Lambda is used here
        memcpy(oldrk, rk, sizeof(rk));
        // Since the original rk will be overwritten during rk calculation, make a copy first
        // If two substrings are identical, their corresponding rk must also be the same, so deduplicate
        for (p = 0, i = 1; i <= n; ++i) {
          if (oldrk[sa[i]] == oldrk[sa[i - 1]] &&
              oldrk[sa[i] + w] == oldrk[sa[i - 1] + w]) {
            rk[sa[i]] = p;
          } else {
            rk[sa[i]] = ++p;
          }
        }
      }
    
      for (i = 1; i <= n; ++i) printf("%d ", sa[i]);
    
      return 0;
    }
    ```

### The $O(n\log n)$ Approach

In the aforementioned $O(n\log^2n)$ approach, a single sort takes $O(n\log n)$. If we can sort in $O(n)$, we can compute the suffix array in $O(n\log n)$.

Prerequisites: [Counting Sort](../basic/counting-sort.md), [Radix Sort](../basic/radix-sort.md).

Since the sorting keys during the suffix array computation are ranks with a value range of $O(n)$, and it is a two-key sorting problem, we can use radix sort to optimize it to $O(n)$.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    
    using namespace std;
    
    constexpr int N = 1000010;
    
    char s[N];
    int n, sa[N], rk[N << 1], oldrk[N << 1], id[N], cnt[N];
    
    int main() {
      int i, m, p, w;
    
      scanf("%s", s + 1);
      n = strlen(s + 1);
      m = 127;
      for (i = 1; i <= n; ++i) ++cnt[rk[i] = s[i]];
      for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
      for (i = n; i >= 1; --i) sa[cnt[rk[i]]--] = i;
      memcpy(oldrk + 1, rk + 1, n * sizeof(int));
      for (p = 0, i = 1; i <= n; ++i) {
        if (oldrk[sa[i]] == oldrk[sa[i - 1]]) {
          rk[sa[i]] = p;
        } else {
          rk[sa[i]] = ++p;
        }
      }
    
      for (w = 1; w < n; w <<= 1, m = n) {
        // Counting sort for the second key: id[i] + w
        memset(cnt, 0, sizeof(cnt));
        memcpy(id + 1, sa + 1,
               n * sizeof(int));  // id stores a copy of sa, which is essentially oldsa
        for (i = 1; i <= n; ++i) ++cnt[rk[id[i] + w]];
        for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
        for (i = n; i >= 1; --i) sa[cnt[rk[id[i] + w]]--] = id[i];
    
        // Counting sort for the first key: id[i]
        memset(cnt, 0, sizeof(cnt));
        memcpy(id + 1, sa + 1, n * sizeof(int));
        for (i = 1; i <= n; ++i) ++cnt[rk[id[i]]];
        for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
        for (i = n; i >= 1; --i) sa[cnt[rk[id[i]]]--] = id[i];
    
        memcpy(oldrk + 1, rk + 1, n * sizeof(int));
        for (p = 0, i = 1; i <= n; ++i) {
          if (oldrk[sa[i]] == oldrk[sa[i - 1]] &&
              oldrk[sa[i] + w] == oldrk[sa[i - 1] + w]) {
            rk[sa[i]] = p;
          } else {
            rk[sa[i]] = ++p;
          }
        }
      }
    
      for (i = 1; i <= n; ++i) printf("%d ", sa[i]);
    
      return 0;
    }
    ```

### Some Constant Factor Optimizations

If you submit the code above to [LOJ #111: Suffix Sorting](https://loj.ac/problem/111):

![](./images/sa3.png)

This is because the constant factor of the above code is indeed quite large.

#### The Second Key Does Not Need Counting Sort

Thinking about the essence of sorting by the second key, it is actually moving those $sa[i]$ that exceed the string range (i.e., $sa[i] + w > n$) to the front of the $sa$ array, and then putting the rest in their original relative order:

```cpp
int cur = 0;
for (int i = n - w + 1; i <= n; i++) id[++cur] = i;
for (int i = 1; i <= n; i++)
  if (sa[i] > w) id[++cur] = sa[i] - w;
```

#### Optimizing the Value Range of Counting Sort

After each update to $rk$, we calculate a $p$, which is the value range of $rk$. We can restrict the value range to $p$.

#### Generating the Suffix Array Directly if All Ranks Are Distinct

Consider the new $rk$ array. If its value range is $[1, n]$, then every rank is unique, and no further sorting is needed.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    
    using namespace std;
    
    constexpr int N = 1000010;
    
    char s[N];
    int n;
    int m, p, rk[N * 2], oldrk[N], sa[N * 2], id[N], cnt[N];
    
    int main() {
      scanf("%s", s + 1);
      n = strlen(s + 1);
      m = 128;
    
      for (int i = 1; i <= n; i++) cnt[rk[i] = s[i]]++;
      for (int i = 1; i <= m; i++) cnt[i] += cnt[i - 1];
      for (int i = n; i >= 1; i--) sa[cnt[rk[i]]--] = i;
    
      for (int w = 1;; w <<= 1, m = p) {  // m = p is the range optimization
        int cur = 0;
        for (int i = n - w + 1; i <= n; i++) id[++cur] = i;
        for (int i = 1; i <= n; i++)
          if (sa[i] > w) id[++cur] = sa[i] - w;
    
        memset(cnt, 0, sizeof(cnt));
        for (int i = 1; i <= n; i++) cnt[rk[i]]++;
        for (int i = 1; i <= m; i++) cnt[i] += cnt[i - 1];
        for (int i = n; i >= 1; i--) sa[cnt[rk[id[i]]]--] = id[i];
    
        p = 0;
        memcpy(oldrk, rk, sizeof(oldrk));
        for (int i = 1; i <= n; i++) {
          if (oldrk[sa[i]] == oldrk[sa[i - 1]] &&
              oldrk[sa[i] + w] == oldrk[sa[i - 1] + w])
            rk[sa[i]] = p;
          else
            rk[sa[i]] = ++p;
        }
    
        if (p == n) break;  // When p = n, no further sorting is needed
      }
    
      for (int i = 1; i <= n; i++) printf("%d ", sa[i]);
    
      return 0;
    }
    ```

### The $O(n)$ Approach

In general problems, the binary lifting method for finding the suffix array with a small constant factor is completely sufficient. Parts other than finding the suffix array often also have a complexity of $O(n\log n)$, so the binary lifting suffix array will not become a bottleneck.

However, if you encounter special problems, tight time limits, or wish to pursue even faster execution times, you need to learn the $O(n)$ algorithm for constructing the suffix array.

#### SA-IS

You can refer to [Induced Sorting and the SA-IS Algorithm](https://riteme.site/blog/2016-6-19/sais.html). Additionally, its [Comments Page](https://github.com/riteme/riteme.github.io/issues/28) is also valuable.

#### DC3

You can refer to [[2009] Suffix Array — A Powerful Tool for Processing Strings by Lu Suiqian][2].

## Applications of the Suffix Array

### Finding the Lexicographically Smallest Cyclic Shift

Duplicating the string $S$ to form $SS$ transforms the problem into a suffix sorting problem.

Example Problem: [Luogu P4051 "JSOI2007" String Encryption](https://www.luogu.com.cn/problem/P4051)

### Finding Substrings in a String

The task is to online search for a pattern string $S$ within a text string $T$. "Online" means that we know the text string $T$ in advance, but we only learn the pattern string $S$ at the time of the query. We can first construct the suffix array of $T$ and then search for the substring $S$. If the substring $S$ appears in $T$, it must be a prefix of some suffix of $T$. Since all suffixes are already sorted, we can binary search for $S$ in the $p$ array. The time complexity of comparing the substring $S$ with the current suffix is $O(|S|)$, so the time complexity for finding the substring is $O(|S|\log |T|)$. Note that if the substring appears multiple times in $T$, all occurrences will be contiguous in the $p$ array. Therefore, the frequency of occurrences can be found by another binary search, and outputting the positions of each occurrence is also straightforward.

### Minimizing Lexicographical Order by Taking Characters from the Ends of a String

Example Problem: [Luogu P2870 "USACO07DEC" Best Cow Line](https://www.luogu.com.cn/problem/P2870)

Problem Statement: Given a string, repeatedly take a character from either the front or the back to form a new string. Find the lexicographically smallest string that can be formed.

??? note "Solution"
    The brute-force approach takes $O(n)$ in the worst case to determine whether to take from the front or the back (i.e., comparing the string formed by taking from the front with the reversed string formed by taking from the back). We only need to optimize this comparison process.
    
    Since comparisons are needed between the set of suffixes of the original string and the set of suffixes of its reverse, we can concatenate the reverse string after the original string, separated by a character that does not appear in the string (such as `#`, or an empty character in the code), compute the suffix array, and complete this decision in $O(1)$ time.

??? note "Reference Code"
    ```cpp
    #include <cctype>
    #include <cstring>
    #include <iostream>
    using namespace std;

    constexpr int N = 1000010;

    char s[N];
    int n, sa[N], id[N], oldrk[N * 2], rk[N * 2], px[N], cnt[N];

    bool cmp(int x, int y, int w) {
      return oldrk[x] == oldrk[y] && oldrk[x + w] == oldrk[y + w];
    }

    int main() {
      int i, w, m = 200, p, l = 1, r, tot = 0;

      cin >> n;
      r = n;

      for (i = 1; i <= n; ++i)
        while (cin >> s[i], !isalpha(s[i]));
      for (i = 1; i <= n; ++i)
        rk[i] = rk[2 * n + 2 - i] = s[i];  // Concatenate the forward and reverse strings with a character left empty in the middle

      n = 2 * n + 1;
      // Compute suffix array
      for (i = 1; i <= n; ++i) ++cnt[rk[i]];
      for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
      for (i = n; i >= 1; --i) sa[cnt[rk[i]]--] = i;

      for (w = 1; w < n; w *= 2, m = p) {  // m=p optimizes the counting sort value range
        for (p = 0, i = n; i > n - w; --i) id[++p] = i;
        for (i = 1; i <= n; ++i)
          if (sa[i] > w) id[++p] = sa[i] - w;
        memset(cnt, 0, sizeof(cnt));
        for (i = 1; i <= n; ++i) ++cnt[px[i] = rk[id[i]]];
        for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
        for (i = n; i >= 1; --i) sa[cnt[px[i]]--] = id[i];
        memcpy(oldrk, rk, sizeof(rk));
        for (p = 0, i = 1; i <= n; ++i)
          rk[sa[i]] = cmp(sa[i], sa[i - 1], w) ? p : ++p;
      }
      // Use suffix array for O(1) judgment
      while (l <= r) {
        cout << (rk[l] < rk[n + 1 - r] ? s[l++] : s[r--]);
        if ((++tot) % 80 == 0) cout << '\n';  // Carriage return
      }

      return 0;
    }
    ```

## The height Array

### LCP (Longest Common Prefix)

The LCP of two strings $S$ and $T$ is the largest $x$ ($x\le \min(|S|, |T|)$) such that $S_i=T_i\ (\forall\ 1\le i\le x)$.

In the following text, $lcp(i, j)$ denotes the length of the longest common prefix of suffix $i$ and suffix $j$.

### Definition of the height Array

$height[i]=lcp(sa[i], sa[i-1])$, which is the length of the longest common prefix between the $i$-th ranked suffix and the $(i-1)$-th ranked suffix.

$height[1]$ can be considered as $0$.

### A Lemma Needed for Computing the height Array in $O(n)$ Time

$height[rk[i]]\ge height[rk[i-1]]-1$

???+ note "Proof"
    When $height[rk[i-1]]\le1$, the inequality holds trivially (the right side is less than or equal to $0$).
    
    When $height[rk[i-1]]>1$:
    
    According to the definition of $height$, we have $lcp(sa[rk[i-1]], sa[rk[i-1]-1]) = height[rk[i-1]] > 1$.
    
    Since suffix $i-1$ and suffix $sa[rk[i-1]-1]$ have a longest common prefix of length $height[rk[i-1]]$,
    
    we can denote this longest common prefix as $aA$ (where $a$ is a character, and $A$ is a non-empty string of length $height[rk[i-1]]-1$).
    
    Then suffix $i-1$ can be represented as $aAD$, and suffix $sa[rk[i-1]-1]$ can be represented as $aAB$ (with $B < D$, where $B$ may be an empty string and $D$ is non-empty).
    
    Furthermore, suffix $i$ can be represented as $AD$, and there exists a suffix $(sa[rk[i-1]-1]+1)$ which is $AB$.
    
    Since suffix $sa[rk[i]-1]$ ranks immediately before suffix $sa[rk[i]]$, which is suffix $i$, in lexicographical order, and $AB < AD$.
    
    Therefore, $AB \leqslant$ suffix $sa[rk[i]-1] < AD$. Clearly, suffix $i$ and suffix $sa[rk[i]-1]$ share a common prefix $A$.
    
    Thus, we can deduce that $lcp(i, sa[rk[i]-1])$ is at least $height[rk[i-1]]-1$, which means $height[rk[i]]\ge height[rk[i-1]]-1$.

### $O(n)$ Code Implementation for the height Array

We can find it in brute-force using the lemma above:

```cpp
for (i = 1, k = 0; i <= n; ++i) {
  if (rk[i] == 0) continue;
  if (k) --k;
  while (s[i + k] == s[sa[rk[i] - 1] + k]) ++k;
  height[rk[i]] = k;
}
```

$k$ will not exceed $n$, and it can decrease at most $n$ times, so it can increase at most $2n$ times. Thus, the total time complexity is $O(n)$.

## Applications of the height Array

### Longest Common Prefix of Two Substrings

$lcp(sa[i],sa[j])=\min\{height[i+1..j]\}$

Intuitive understanding: If $height$ remains consistently greater than a certain number, the prefix of that length has never changed; conversely, since the suffixes are already sorted, once it changes, it cannot change back.

For a rigorous proof, refer to [\[2004\] Suffix Array by Xuzhilei][1].

With this theorem, finding the longest common prefix of two substrings is transformed into the [RMQ Problem](../topic/rmq.md).

### Comparing the Magnitude of Two Substrings of a String

Suppose we need to compare the magnitude of $A=S[a..b]$ and $B=S[c..d]$.

If $lcp(a, c)\ge\min(|A|, |B|)$, then $A<B\iff |A|<|B|$.

Otherwise, $A<B\iff rk[a]< rk[c]$.

### Number of Distinct Substrings

A substring is a prefix of a suffix, so we can iterate over each suffix, calculate the total number of prefixes, and then subtract duplicates.

The "total number of prefixes" is simply the number of substrings, which is $n(n+1)/2$.

If we iterate over the suffixes in the order of the suffix array, each newly added substring is the remaining prefix of the current suffix after removing its LCP with the previous suffix. These prefixes are guaranteed to be newly added; otherwise, it would violate the property $lcp(sa[i],sa[j])=\min\{height[i+1..j]\}$. Only these prefixes are newly added because the LCP portion was already counted when iterating over the previous prefix.

Therefore, the answer is:

$\frac{n(n+1)}{2}-\sum\limits_{i=2}^nheight[i]$

### Maximum Length of a Substring Appearing at Least $k$ Times

Example Problem: [USACO06DEC Milk Patterns](https://www.luogu.com.cn/problem/P2852).

??? note "Solution"
    Appearing at least $k$ times means that after suffix sorting, there are at least $k$ consecutive suffixes that share this substring as a common prefix.
    
    Therefore, the answer is found by taking the minimum of every $k-1$ consecutive $height$ values, and then finding the maximum of these minimums.
    
    This can be solved in $O(n)$ using a monotonic queue, but other approaches are also sufficient to AC.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <set>

    using namespace std;

    constexpr int N = 40010;

    int n, k, a[N], sa[N], rk[N], oldrk[N], id[N], px[N], cnt[1000010], ht[N], ans;
    multiset<int> t;  // multiset is the easiest implementation

    bool cmp(int x, int y, int w) {
      return oldrk[x] == oldrk[y] && oldrk[x + w] == oldrk[y + w];
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int i, j, w, p, m = 1000000;

      cin >> n >> k;
      --k;

      for (i = 1; i <= n; ++i) cin >> a[i];  // Compute suffix array
      for (i = 1; i <= n; ++i) ++cnt[rk[i] = a[i]];
      for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
      for (i = n; i >= 1; --i) sa[cnt[rk[i]]--] = i;

      for (w = 1; w < n; w <<= 1, m = p) {
        for (p = 0, i = n; i > n - w; --i) id[++p] = i;
        for (i = 1; i <= n; ++i)
          if (sa[i] > w) id[++p] = sa[i] - w;
        memset(cnt, 0, sizeof(cnt));
        for (i = 1; i <= n; ++i) ++cnt[px[i] = rk[id[i]]];
        for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
        for (i = n; i >= 1; --i) sa[cnt[px[i]]--] = id[i];
        memcpy(oldrk, rk, sizeof(rk));
        for (p = 0, i = 1; i <= n; ++i)
          rk[sa[i]] = cmp(sa[i], sa[i - 1], w) ? p : ++p;
      }

      for (i = 1, j = 0; i <= n; ++i) {  // Compute height
        if (j) --j;
        while (a[i + j] == a[sa[rk[i] - 1] + j]) ++j;
        ht[rk[i]] = j;
      }

      for (i = 1; i <= n; ++i) {  // Find the maximum of all minimums
        t.insert(ht[i]);
        if (i > k) t.erase(t.find(ht[i - k]));
        ans = max(ans, *t.begin());
      }

      cout << ans;

      return 0;
    }
    ```

### Whether a String Appears at Least Twice Non-Overlappingly in a Text String

We can binary search for the length of the target string $|s|$, partition the $h$ array into several contiguous segments where the LCP is greater than or equal to $|s|$, and use RMQ to find the maximum and minimum indices of the numbers appearing in each segment. If the distance between these two indices satisfies the condition, then there must exist a string of length $|s|$ that appears at least twice non-overlappingly.

### Consecutive Identical Substrings

We can iterate over the length of the contiguous string $|s|$, partition the entire string into blocks of size $|s|$, and perform LCP and LCS queries on the block starts of adjacent blocks. For details, refer to [\[2009\] Suffix Array: A Powerful Tool for String Processing][2].

Example Problem: [NOI2016 Excellent Division](https://loj.ac/p/2083).

### Combining with DSU

Some problems require you to partition the suffix array into contiguous segments where the LCP length is greater than or equal to a certain value—that is, partitioning the $h$ array into contiguous segments where the minimum is greater than or equal to a certain value, and calculating the answer for each segment. If there are multiple queries, we can offline the queries. When the given value decreases monotonically, the number of valid intervals always decreases, and new intervals are formed by connecting two or more previous intervals. Furthermore, the $h$ values of the parts in the new intervals that were not in the previous intervals are all equal to this decreased value. We only need to maintain a Disjoint Set Union (DSU), merge adjacent intervals each time, and maintain the aggregate statistics.

Classic Problem: [NOI2015 Wine Tasting Festival](https://uoj.ac/problem/131)

### Combining with Segment Tree

Some problems ask you to find the first $k$ numbers satisfying a condition, where these numbers lie within an interval in the suffix array. In this case, we can use the properties of merge sort to combine the information of two nodes, and use a segment tree to maintain and query interval answers.

### Combining with Monotonic Stack

Example Problem: [AHOI2013 Difference](https://loj.ac/problem/2377)

??? note "Solution"
    The first two terms of the summand are easy to handle, which is $n(n-1)(n+1)/2$ (each suffix appears $n-1$ times, and the total length of suffixes is $n(n+1)/2$). The key is the last term, which is the pairwise LCP of suffixes.
    
    We know that $lcp(i,j)=k$ is equivalent to $\min\{height[i+1..j]\}=k$. Thus, we can attribute the contribution of $lcp(i,j)$ to the answer as $\min\{x|i+1\le x\le j, height[x]=lcp(i,j)\}$.
    
    To consider the contribution of each position to the answer (i.e., which suffixes have this position as their LCP), we actually choose one suffix from a number of consecutive $height$ values greater than it going to the left, and another suffix from a number of consecutive $height$ values no less than it going to the right. This can be computed using a [Monotonic Stack](../ds/monotonic-stack.md).
    
    The monotonic stack part is similar to [Luogu P2659 Beautiful Sequence](https://www.luogu.com.cn/problem/P2659) and [Hovelined Method (Line Envelope Method)](../misc/hoverline.md).

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <string>
    using namespace std;

    constexpr int N = 500010;

    string s;
    int n, sa[N], rk[N << 1], oldrk[N << 1], id[N], px[N], cnt[N], ht[N], sta[N],
        top, l[N];
    long long ans;

    bool cmp(int x, int y, int w) {
      return oldrk[x] == oldrk[y] && oldrk[x + w] == oldrk[y + w];
    }

    int main() {
      int i, k, w, p, m = 300;

      cin >> s;
      n = s.size();
      s = " " + s;
      ans = 1ll * n * (n - 1) * (n + 1) / 2;
      // Compute suffix array
      for (i = 1; i <= n; ++i) ++cnt[rk[i] = s[i]];
      for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
      for (i = n; i >= 1; --i) sa[cnt[rk[i]]--] = i;

      for (w = 1; w < n; w <<= 1, m = p) {
        for (p = 0, i = n; i > n - w; --i) id[++p] = i;
        for (i = 1; i <= n; ++i)
          if (sa[i] > w) id[++p] = sa[i] - w;
        memset(cnt, 0, sizeof(cnt));
        for (i = 1; i <= n; ++i) ++cnt[px[i] = rk[id[i]]];
        for (i = 1; i <= m; ++i) cnt[i] += cnt[i - 1];
        for (i = n; i >= 1; --i) sa[cnt[px[i]]--] = id[i];
        memcpy(oldrk, rk, sizeof(rk));
        for (p = 0, i = 1; i <= n; ++i)
          rk[sa[i]] = cmp(sa[i], sa[i - 1], w) ? p : ++p;
      }
      // Compute height
      for (i = 1, k = 0; i <= n; ++i) {
        if (k) --k;
        while (s[i + k] == s[sa[rk[i] - 1] + k]) ++k;
        ht[rk[i]] = k;
      }
      // Maintain monotonic stack
      for (i = 1; i <= n; ++i) {
        while (ht[sta[top]] > ht[i]) --top;  // top acts like a pointer
        l[i] = i - sta[top];
        sta[++top] = i;
      }
      // Finally, use the monotonic stack to calculate ans
      sta[++top] = n + 1;
      ht[n + 1] = -1;
      for (i = n; i >= 1; --i) {
        while (ht[sta[top]] >= ht[i]) --top;
        ans -= 2ll * ht[i] * l[i] * (sta[top] - i);
        sta[++top] = i;
      }

      cout << ans;

      return 0;
    }
    ```

Similar problems: [HAOI2016 Finding Identical Characters](https://loj.ac/problem/2064).

## Practice Problems

-   [UVa 760 - DNA Sequencing](http://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=701)
-   [UVa 1223 - Editor](http://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=3664)
-   [Codechef - Tandem](https://www.codechef.com/problems/TANDEM)
-   [Codechef - Substrings and Repetitions](https://www.codechef.com/problems/ANUSAR)
-   [Codechef - Entangled Strings](https://www.codechef.com/problems/TANGLED)
-   [Codeforces - Martian Strings](http://codeforces.com/problemset/problem/149/E)
-   [Codeforces - Little Elephant and Strings](http://codeforces.com/problemset/problem/204/E)
-   [SPOJ - Ada and Terramorphing](http://www.spoj.com/problems/ADAPHOTO/)
-   [SPOJ - Ada and Substring](http://www.spoj.com/problems/ADASTRNG/)
-   [UVa - 1227 - The longest constant gene](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=3668)
-   [SPOJ - Longest Common Substring](http://www.spoj.com/problems/LCS/en/)
-   [UVa 11512 - GATTACA](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2507)
-   [QOJ 11240 - Suffixes and Palindromes](https://qoj.ac/problem/11240)
-   [GYM - Por Costel and the Censorship Committee](http://codeforces.com/gym/100923/problem/D)
-   [UVa 1254 - Top 10](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=3695)
-   [UVa 12191 - File Recover](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=3343)
-   [UVa 12206 - Stammering Aliens](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=3358)
-   [Codechef - Jarvis and LCP](https://www.codechef.com/problems/INSQ16F)
-   [Luogu P8617 - Repeated Patterns](https://www.luogu.com.cn/problem/P8617)
-   [UVa 11107 - Life Forms](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=2048)
-   [UVa 12974 - Exquisite Strings](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=862&page=show_problem&problem=4853)
-   [UVa 10526 - Intellectual Property](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=1467)
-   [UVa 12338 - Anti-Rhyme Pairs](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=3760)
-   [DevSkills Reconstructing Blue Print of Life](https://devskill.com/CodingProblems/ViewProblem/328)
-   [UVa 12191 - File Recover](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&page=show_problem&problem=3343)
-   [SPOJ - Suffix Array](http://www.spoj.com/problems/SARRAY/)
-   [Gym 102470J - Stammering Aliens](https://codeforces.com/gym/102470/problem/J)
-   [SPOJ - LCS2](http://www.spoj.com/problems/LCS2/)
-   [Codeforces - Fake News (hard)](http://codeforces.com/contest/802/problem/I)
-   [SPOJ - Longest Common Substring](http://www.spoj.com/problems/LONGCS/)
-   [SPOJ - Lexicographical Substring Search](http://www.spoj.com/problems/SUBLEX/)
-   [Codeforces - Forbidden Indices](http://codeforces.com/contest/873/problem/F)
-   [Codeforces - Tricky and Clever Password](http://codeforces.com/contest/30/problem/E)
-   [Gym 101470B - Circle of digits](https://codeforces.com/gym/101470/problem/B)

## References

Parts of this page (introduced in commit [4070a9b](https://github.com/OI-wiki/OI-wiki/pull/950/commits/4070a9b3db8576db16c74d3ec33806ad10476eef)) are primarily translated from the blog post [Суффиксный массив](http://e-maxx.ru/algo/suffix_array) and its English translation [Suffix Array](https://cp-algorithms.com/string/suffix-array.html). The copyright license for the Russian version is Public Domain + Leave a Link, and for the English version is CC-BY-SA 4.0.

Papers:

1.  [\[2004\] Suffix Array by Zhilei Xu][1]

2.  [\[2009\] Suffix Array: A Powerful Tool for String Processing by Suiqian Luo][2]

[1]: https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2004%E8%AE%BA%E6%96%87%E9%9B%86/%E8%AE%B8%E6%99%BA%E7%A3%8A--%E5%90%8E%E7%BC%80%E6%95%B0%E7%BB%84.pdf "[2004] Suffix Array by Zhilei Xu"

[2]: https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2009%E8%AE%BA%E6%96%87%E9%9B%86/11.%E7%BD%97%E7%A9%97%E9%AA%9E%E3%80%8A%E5%90%8E%E7%BC%80%E6%95%B0%E7%BB%84%E2%80%94%E2%80%94%E5%A4%84%E7%90%86%E5%AD%97%E7%AC%A6%E4%B8%B2%E7%9A%84%E6%9C%89%E5%8A%9B%E5%B7%A5%E5%85%B7%E3%80%8B/%E5%90%8E%E7%BC%80%E6%95%B0%E7%BB%84%E2%80%94%E2%80%94%E5%A4%84%E7%90%86%E5%AD%97%E7%AC%A6%E4%B8%B2%E7%9A%84%E6%9C%89%E5%8A%9B%E5%B7%A5%E5%85%B7.pdf "[2009] Suffix Array: A Powerful Tool for String Processing by Suiqian Luo"
