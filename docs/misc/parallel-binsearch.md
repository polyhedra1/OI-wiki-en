## Introduction

In competitive programming, some problems can be solved using binary search. However, when there are multiple queries and performing a direct binary search for each query would lead to TLE (Time Limit Exceeded), parallel binary search is used. The core idea of parallel binary search is to solve multiple queries simultaneously (hence it is an offline algorithm).

Problems that can be solved using parallel binary search must satisfy the following properties [^ref1]:

1. The answer to the query must be monotonically binary-searchable.
2. **The contributions of updates to the verdict of the answer are mutually independent**, meaning updates do not affect each other's outcomes.
3. If an update contributes to the verdict of the answer, the contribution is a definite value independent of the judgment criterion.
4. The contributions satisfy the commutative and associative laws, and are additive.
5. The problem allows the use of an offline algorithm.

## Explanation

Let $[l,r]$ be the value range of the answer, and $[L,R]$ be the domain range of the answer (i.e., when finding the answer, we only consider operations and queries whose indices are within the range $[L,R]$, where the answers to these queries lie within $[l,r]$).

- We first store all operations in an array **in chronological order**, and then start divide and conquer.
- In each layer of divide and conquer, data structures (commonly Fenwick trees) are used to compute the relationship between the current query's answer and $mid$.
- Based on the relationship between the queried answer and $mid$ (less than or equal to $mid$ vs. greater than $mid$), the current sequence of operations is partitioned into two parts, $q1$ and $q2$, which are then recursively processed.
- When $l=r$, the answer is found; we record the answer and return.

It should be noted that during the parallel binary search process, if the currently processed value range is $[l,r]$, queries whose final answer range does not fall into $[l,r]$ will be processed at other times.

## Algorithm

???+ tip "Note"
    1. For readability, the code in this text may not adopt the common writing styles used in actual competitions.
    2. If any piece of code seems difficult to understand, please first refer to the explanations of previous problems, as content explained to save space will not be repeated.

Starting from ordinary binary search:

### Querying the Global $k$-th Smallest Element

???+ note "Problem 1"
    Query the $k$-th smallest number in an array.
    
    ??? note "Solution"
        Of course, you can sort it directly. What if you use binary search? You can use a data structure to record how many numbers fall within each range of sizes, then guess using binary search and verify using the data structure.

???+ note "Problem 2"
    Query the $k$-th smallest number in an array multiple times.
    
    ??? note "Solution"
        You can perform a binary search for each query individually; however, you can also put all queries together and binary search them in parallel.
        
        First, consider the essence of binary search: suppose we want to guess a number between $[l,r]$. After making a guess, we know whether our guess was too large, too small, or just right. We could enumerate from $l$ to $r$, but a more efficient method is binary search: guess the answer is $m = \lfloor\frac{l + r}{2}\rfloor$, verify the correctness of $m$, and then adjust the boundaries. Doing this takes $O(\log n)$ time per query. If there are $q$ queries, the time complexity would be $O(q\log n)$.
        
        Coming back to this, for all current queries, we can guess that the answers to all queries are $mid$, and then sequentially verify whether the answer to each query should be less than or equal to $mid$ or greater than $mid$. We then partition the queries into two parts (less than or equal to / greater than) and continue the binary search on each part. Note: If a query's answer is greater than $mid$, its $k$ needs to be updated before moving it to the right part. That is, if there are $t$ numbers less than or equal to $mid$ in the current array, after partitioning the query, we are actually querying the $(k - t)$-th smallest number in the right interval. If $l = r$ for a certain part, the binary search for this part terminates. Using the knowledge of segment trees, we partition the entire possible answer interval $[1,n]$ (assuming it has been coordinate-compressed) into several parts. Such partitions are performed $O(\log n)$ times in total, and each partition processes the entire operation sequence once. If operating on the entire sequence and supporting the corresponding queries takes $O(T)$ time, the time complexity of the parallel binary search is $O(T\log n)$.
    
    ??? note "Reference Code"
        ```cpp
        struct Query {
          int id, k;  // The ID of this query, and its k
        };
        
        int ans[N], a[N];  // ans[i] stores the answer for the query with ID i, a is the original array
        int val[N], cnt[N];  // After discretization, record the corresponding values and their counts (assumed to be processed)
        
        // Returns the count of numbers in the original array within the value range [l,r]
        int check(int l, int r) {
          int res = 0;
          for (int i = l; i <= r; i++) {
            res += cnt[i];
          }
          return res;
        }
        
        // Parallel binary search (WQS binary search / overall binary search)
        void solve(int l, int r, vector<Query> q) {
          int m = (l + r) / 2;
          if (l == r) {
            for (unsigned i = 0; i < q.size(); i++) ans[q[i].id] = val[l];
            return;
          }
          vector<Query> q1, q2;
          int t = check(l, m);
          for (unsigned i = 0; i < q.size(); i++) {
            if (q[i].k <= t)
              q1.push_back(q[i]);
            else
              q[i].k -= t, q2.push_back(q[i]);
          }
          solve(l, m, q1), solve(m + 1, r, q2);
          return;
        }
        ```

### Querying the Range $k$-th Smallest Element

???+ note "Problem 3"
    Query the $k$-th smallest number in a given range of an array multiple times.
    
    ??? note "Solution"
        When interval-based queries are involved, using the previous method directly would cause the time complexity of the `check` function to explode. We still consider the relationship between the query and the midpoint of the value range $m$: if there are $t$ numbers less than or equal to $m$ within the query interval, and we are querying the $k$-th smallest number in the interval, then when $k \leq t$, the answer should be less than or equal to $m$; otherwise, the answer should be greater than $m$ (pay attention to boundary issues). Here, we need to record the count of numbers less than or equal to a specified value within an interval, which is point updates and range sum queries, and can be handled efficiently using a Fenwick tree. To improve efficiency, we only count numbers whose values fall within the value range interval $[l,r]$, meaning that before further recursion, not only are the queries partitioned, but the currently processed numbers are also partitioned into two halves according to their value range.
    
    ??? note "Reference Code (Key Parts)"
        ```cpp
        struct Num {
          int p, x;
        };  // The value of the number at the p-th position in the sequence is x
        
        struct Query {
          int l, r, k, id;
        };  // A query with ID id, asking for the k-th smallest number in [l,r]
        
        int ans[N];
        void add(int p, int x);  // Binary Indexed Tree, add x at position p
        int query(int p);        // Binary Indexed Tree, query the sum of [1,p]
        void clear();            // Binary Indexed Tree, clear
        
        void solve(int l, int r, vector<Num> a, vector<Query> q)
        // a stores the numbers from the given sequence whose values fall in [l,r]
        {
          int m = (l + r) / 2;
          if (l == r) {
            for (unsigned i = 0; i < q.size(); i++) ans[q[i].id] = l;
            return;
          }
          vector<Num> a1, a2;
          vector<Query> q1, q2;
          for (unsigned i = 0; i < a.size(); i++)
            if (a[i].x <= m)
              a1.push_back(a[i]), add(a[i].p, 1);
            else
              a2.push_back(a[i]);
          for (unsigned i = 0; i < q.size(); i++) {
            int t = query(q[i].r) - query(q[i].l - 1);
            if (q[i].k <= t)
              q1.push_back(q[i]);
            else
              q[i].k -= t, q2.push_back(q[i]);
          }
          clear();
          solve(l, m, a1, q1), solve(m + 1, r, a2, q2);
          return;
        }
        ```

Below is a competition-oriented implementation of parallel binary search for [Luogu P3834 (Persistent Segment Tree 2)](https://www.luogu.com.cn/problem/P3834).

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    constexpr int N = 200020;
    int n, m;
    int ans[N];
    // BIT begin
    int t[N];
    int a[N];

    int sum(int p) {
      int ans = 0;
      while (p) {
        ans += t[p];
        p -= p & (-p);
      }
      return ans;
    }

    void add(int p, int x) {
      while (p <= n) {
        t[p] += x;
        p += p & (-p);
      }
    }

    // BIT end
    int tot = 0;

    struct Query {
      int l, r, k, id, type;  // set values to -1 when they are not used!
    } q[N * 2], q1[N * 2], q2[N * 2];

    void solve(int l, int r, int ql, int qr) {
      if (ql > qr) return;
      if (l == r) {
        for (int i = ql; i <= qr; i++)
          if (q[i].type == 2) ans[q[i].id] = l;
        return;
      }
      int mid = (l + r) / 2, cnt1 = 0, cnt2 = 0;
      for (int i = ql; i <= qr; i++) {
        if (q[i].type == 1) {
          if (q[i].l <= mid) {
            add(q[i].id, 1);
            q1[++cnt1] = q[i];
          } else
            q2[++cnt2] = q[i];
        } else {
          int x = sum(q[i].r) - sum(q[i].l - 1);
          if (q[i].k <= x)
            q1[++cnt1] = q[i];
          else {
            q[i].k -= x;
            q2[++cnt2] = q[i];
          }
        }
      }
      // rollback changes
      for (int i = 1; i <= cnt1; i++)
        if (q1[i].type == 1) add(q1[i].id, -1);
      // move them to the main array
      for (int i = 1; i <= cnt1; i++) q[i + ql - 1] = q1[i];
      for (int i = 1; i <= cnt2; i++) q[i + cnt1 + ql - 1] = q2[i];
      solve(l, mid, ql, cnt1 + ql - 1);
      solve(mid + 1, r, cnt1 + ql, qr);
    }

    pair<int, int> b[N];
    int toRaw[N];

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      // read and discrete input data
      for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        b[i].first = x;
        b[i].second = i;
      }
      sort(b + 1, b + n + 1);
      int cnt = 0;
      for (int i = 1; i <= n; i++) {
        if (b[i].first != b[i - 1].first) cnt++;
        a[b[i].second] = cnt;
        toRaw[cnt] = b[i].first;
      }
      for (int i = 1; i <= n; i++) {
        q[++tot] = {a[i], -1, -1, i, 1};
      }
      for (int i = 1; i <= m; i++) {
        int l, r, k;
        cin >> l >> r >> k;
        q[++tot] = {l, r, k, i, 2};
      }
      solve(0, cnt + 1, 1, tot);
      for (int i = 1; i <= m; i++) cout << toRaw[ans[i]] << '\n';
    }
    ```

### Range $k$-th Smallest Element with Updates

???+ note "Problem 4 ([Dynamic Rankings](https://www.luogu.com.cn/problem/P2617))"
    Given an array, support point updates and range $k$-th smallest queries.
    
    ??? note "Solution"
        An update operation can be understood simply as deleting a number from the original array and adding a new one. For convenience, queries and updates are collectively referred to as "operations". Since subsequent operations depend on previous ones, we cannot separate the statistical processing of queries as in Problem 3. Instead, we can store all operations in a single array, distinguish their types using identifiers, and process each operation sequentially. To facilitate handling with a Fenwick tree, update operations can be split into an erasure operation and an insertion operation.
        
        **Optimizations**
        
        1. Notice that every time operations are classified, only their order is changed, so we can operate directly on the original array. Specifically, during binary search, replace the $q$ and $a$ arrays that record operations with a large global array. During binary search, track the information using $L$ and $R$, representing which interval of the global array is currently being processed. Use temporary arrays to record the current classification, and write the temporary array information back to the original array before further recursion.
        2. Clearing the Fenwick tree every time would cause the time complexity to explode. We can record the current modified positions whenever the Fenwick tree is used (already achieved by the temporary array mentioned in optimization 1), and quickly reset it by adding $-1$ at the original positions after the current operation finishes.
        3. The initial setup of the array at the beginning can be simplified into insertion operations.
    
    ??? note "Reference Code (Key Parts)"
        ```cpp
        struct Opt {
          int x, y, k, type, id;
          // For a query, type = 1, x, y represent the range boundaries, k represents the k-th smallest
          // For an update, type = 0, x represents the modification position, y represents the new value
          // k indicates whether the current operation is insertion (1) or erasure (-1), used when updating the BIT.
          // id records the original ID of each operation, as the operation order will be disrupted during binary search
        };
        
        Opt q[N], q1[N], q2[N];
        // q stores all operations
        // During binary search, operations routed to the left are stored in q1, and those to the right in q2
        int ans[N];
        void add(int p, int x);
        int query(int p);  // Binary Indexed Tree functions, meaning as in problem 3
        
        void solve(int l, int r, int L, int R)
        // Current value range is [l,r], processing operations in the range [L,R]
        {
          if (l > r || L > R) return;
          int cnt1 = 0, cnt2 = 0, m = (l + r) / 2;
          // cnt1, cnt2 are the counts of operations routed to the left and right respectively
          if (l == r) {
            for (int i = L; i <= R; i++)
              if (q[i].type == 1) ans[q[i].id] = l;
            return;
          }
          for (int i = L; i <= R; i++)
            if (q[i].type == 1) {  // It is a query: classify
              int t = query(q[i].y) - query(q[i].x - 1);
              if (q[i].k <= t)
                q1[++cnt1] = q[i];
              else
                q[i].k -= t, q2[++cnt2] = q[i];
            } else
              // It is an update: update BIT & classify
              if (q[i].y <= m)
                add(q[i].x, q[i].k), q1[++cnt1] = q[i];
              else
                q2[++cnt2] = q[i];
          for (int i = 1; i <= cnt1; i++)
            if (q1[i].type == 0) add(q1[i].x, -q1[i].k);  // Clear the Binary Indexed Tree
          for (int i = 1; i <= cnt1; i++) q[L + i - 1] = q1[i];
          for (int i = 1; i <= cnt2; i++)
            q[L + cnt1 + i - 1] = q2[i];  // Merge the elements in the temporary array back into the original array
          solve(l, m, L, L + cnt1 - 1), solve(m + 1, r, L + cnt1, R);
          return;
        }
        ```

### Optimization for Static Sequences

???+ note "Problem 5 ([Luogu P3834 (Persistent Segment Tree 2)](https://www.luogu.com.cn/problem/P3834))"
    Given a sequence, query the $k$-th smallest element in a range.
    
    ??? note "Solution"
        The time complexity of both nested trees and parallel binary search for solving the range $k$-th smallest problem with updates is $O(n \log^2 n)$. However, the static range $k$-th smallest problem can be solved in $O(n \log n)$ time using a persistent segment tree, whereas almost all parallel binary search implementations for the static range $k$-th smallest problem have a time complexity of $O(n \log^2 n)$, risking TLE when facing large data ranges (here we assume the value range is of the same order as the sequence length; different orders can be transformed into the same order via coordinate compression).
        
        **Optimizations**
        
        1. For each round of partitioning, if there are $t$ numbers less than or equal to $mid$ in the current array, partitioning the queries means we are actually querying the $(k - t)$-th smallest number in the right interval, thereby modifying the queries partitioned to the right interval. If the original value range of the answer is $[L,R]$, and the answer value range for a certain partition is $[l,r]$, then for the queries participating in this partition, the influence of all values in $[L,l)$ has already been eliminated previously.
        2. Because every round of partitioning needs to be related only to the current answer value range $[l,r]$, the Fenwick tree needs to be loaded and cleared multiple times.
        
        What if the partitioning is not solely tied to the current answer value range?
        
        From this, we can derive an optimization method related to the global sequence: maintain a pointer $pos$ to track the $mid$ (divide-and-conquer center) of each round of partitioning, set the indices corresponding to all elements $\le pos$ to $1$ in the Fenwick tree, and set the rest of the Fenwick tree positions to $0$. Before each partition, move $pos$ and update the Fenwick tree. The number of movements of the pointer $pos$ is of the same order as $n \log n$. During partitioning, query the value of the corresponding interval in the Fenwick tree for each query. If the condition is met, partition it to the left interval; otherwise, partition it to the right interval, **without needing to modify the queries**.
        
        To track the divide-and-conquer center, we need $pos$ to update the Fenwick tree accurately. Before the parallel binary search, sort the sequence by element values and record the corresponding indices of the elements. When the pointer moves, modify the corresponding indices in the Fenwick tree. For the vast majority of problems that **can be solved using parallel binary search and do not have updates**, this optimization can be applied to significantly reduce the number of times data structures are used.
        
        Because it reduces many Fenwick tree loading and clearing operations, applying this optimization usually noticeably improves the efficiency of parallel binary search (even if it's just a constant factor optimization). On the static range $k$-th smallest value problem, its efficiency is no less than the persistent segment tree which has a better theoretical time complexity. Note that the static range $k$-th smallest value problem also has a parallel binary search implementation with a time complexity of $O(n \log n)$.
    
    ??? note "Reference Code (Key Parts)"
        ```cpp
        struct Query {
          int i, l, r, k;
        };  // The i-th query asks for the k-th smallest value in the range [l,r]
        
        Query s[200005], t1[200005], t2[200005];
        int n, m, cnt, pos, p[200005], ans[200005];
        pair<int, int> a[200005];
        
        void add(int x, int y);  // Binary Indexed Tree add y at position x
        int sum(int x);          // Binary Indexed Tree prefix sum [1,x]
        
        // Currently processing queries [l,r], answer value range is [ql,qr]
        void overall_binary(int l, int r, int ql, int qr) {
          if (l > r) return;
          if (ql == qr) {
            for (int i = l; i <= r; i++) ans[s[i].i] = ql;
            return;
          }
          int cnt1 = 0, cnt2 = 0, mid = (ql + qr) >> 1;
          // Track the divide-and-conquer center, assuming values in [1,pos] are loaded into the BIT
          while (pos <= n - 1 && a[pos + 1].first <= mid)
            add(a[pos + 1].second, 1), ++pos;
          while (pos >= 1 && a[pos].first > mid) add(a[pos].second, -1), --pos;
        
          for (int i = l; i <= r; i++) {
            int now = sum(s[i].r) - sum(s[i].l - 1);
            if (s[i].k <= now)
              t1[++cnt1] = s[i];
            else
              t2[++cnt2] = s[i];  // Note: query information should not be modified
          }
          for (int i = 1; i <= cnt1; i++) s[l + i - 1] = t1[i];
          for (int i = 1; i <= cnt2; i++) s[l + cnt1 + i - 1] = t2[i];
        
          overall_binary(l, l + cnt1 - 1, ql, mid);
          overall_binary(l + cnt1, r, mid + 1, qr);
        }
        
        int main() {
          scanf("%d%d", &n, &m);
          for (int i = 1; i <= n; i++) {
            scanf("%d", &a[i].first);
            a[i].second = i;
            p[++cnt] = a[i].first;
          }
          sort(a + 1, a + n + 1);  // Sort and discretize the sequence
          sort(p + 1, p + n + 1);
          cnt = unique(p + 1, p + n + 1) - p - 1;
          for (int i = 1; i <= n; i++)
            a[i].first = lower_bound(p + 1, p + cnt + 1, a[i].first) - p;
          // Omit reading queries
          overall_binary(1, m, 1, cnt);
          for (int i = 1; i <= n; i++) printf("%d\n", p[ans[i]]);
          return 0;
        }
        ```

### Range Predecessor and Successor

???+ note "Problem 6"
    Query the predecessor (strictly less than $k$ and the largest) or successor (strictly greater than $k$ and the smallest) of $k$ within a range of an array multiple times, guaranteed that such a number exists.
    
    ??? note "Solution"
        Taking the predecessor as an example, the method using data structures to solve this kind of problem is usually to first query how many numbers strictly less than $k$ are within the range (let their count be $x$), and then query the $x$-th smallest number in the range. For the successor, it is to query how many numbers less than or equal to $k$ are within the range (count $x$), and then query the $(x+1)$-th smallest number in the range.
        
        Consider using parallel binary search to solve this problem: parallel binary search is an efficient offline algorithm for solving the range $k$-th smallest problem, while [CDQ Divide and Conquer](./cdq-divide.md) can efficiently solve range ranks offline. Running a CDQ divide-and-conquer pass to find the ranks first allows us to use parallel binary search to obtain the predecessors and successors within the ranges.
        
        This problem can also be solved offline using CDQ divide and conquer combined with a segment tree in a single pass, but its efficiency is far lower than running CDQ divide and conquer + parallel binary search twice.

### Constructing a Monotonic Sequence

???+ note "Problem 7 ([Sequence](https://www.luogu.com.cn/problem/P4597))"
    Given a sequence, each operation can increment or decrement a number by $1$. The requirement is to make the sequence monotonically non-decreasing, and the modified sequence can only contain numbers that existed before the modification. Output the minimum number of operations.
    
    ??? note "Solution"
        Such problems can also be solved using dynamic programming or greedy with regret.
        
        Under the premise of minimizing the number of operations, there must exist a scheme such that every number in the final sequence already existed in the sequence before modification. This conclusion can be proven using mathematical induction. Since the problem does not require information about the final sequence, it reduces to finding the minimum number of operations.
        
        Since the final sequence is required to be monotonically non-decreasing, parallel binary search can be used. Each round of parallel binary search determines the value range $[l,r]$ of the final sequence, where the value range of the answer is $[ql,qr]$. Let $mid=\lfloor\frac{ql + qr}{2}\rfloor$. At the beginning of each round of binary search, by default, all numbers are partitioned into $[mid+1,qr]$ (the number of elements that should be partitioned into $[ql,mid]$ is initially set to $0$), and the initial cost is set as the number of operations required to set the entire sequence interval $[l,r]$ to $mid+1$. Sequentially iterate through the numbers $i$ in the interval $[l,r]$ and calculate the sum of operation numbers for setting $[l,i]$ to $mid$ and $[i+1,r]$ to $mid+1$. If it improves upon the previous operation count, update the minimum operation count and the number of elements to be partitioned into $[ql,mid]$.
        
        Partitioning already guarantees that the monotonicity of the final sequence is not violated. Meanwhile, because the minimum operation count is taken each time, assigning $mid$ to the numbers eventually partitioned to the left interval is definitely better than assigning $mid+1$. Therefore, the sequence obtained by parallel binary search is guaranteed to be monotonically non-decreasing with the minimum number of operations. Calculate and output the operation count.
    
    ??? note "Reference Code (Key Parts)"
        ```cpp
        int a[500005], ans[500005];  // a: original sequence, ans: constructed sequence
        
        void overall_binary(int l, int r, int ql, int qr) {
          if (l > r) return;
          if (ql == qr) {
            for (int i = l; i <= r; i++) ans[i] = ql;
            return;
          }
          int cnt = 0,
              mid = ql + ((qr - ql) >> 1);  // Default to mid+1 initially, routing all to the right range
          long long res = 0ll, sum = 0ll;
          for (int i = l; i <= r; i++) sum += abs(a[i] - (mid + 1));
          res = sum;
          for (int i = l; i <= r;
               i++) {  // Try to change [l,i] from mid+1 to mid and route to the left range
            sum -= abs(a[i] - (mid + 1));
            sum += abs(a[i] - mid);
            if (sum < res) cnt = i - l + 1, res = sum;  // Found that taking mid for [l,i] is better, update
          }
          overall_binary(l, l + cnt - 1, ql, mid);
          overall_binary(l + cnt, r, mid + 1, qr);
        }
        ```

### Reference Practice Problems

-   [National Training Team Matrix Multiplication](https://www.luogu.com.cn/problem/P1527)
-   [POI 2011 R3 Day2 Meteors](https://loj.ac/p/2169)
-   [Double Super Balanced BST](https://loj.ac/p/106)
-   [BalticOI 2004 Sequence Number Sequence](https://www.luogu.com.cn/problem/P4331)

## References and Notes

-   Xu, Haoran. "A Few Non-Classical Solutions to Data Structure Problems." [2013 National Olympiad in Informatics China National Team Candidate Proceedings](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2013%E8%AE%BA%E6%96%87%E9%9B%86.pdf).

[^ref1]: Xu, Haoran. "A Few Non-Classical Solutions to Data Structure Problems." [2013 National Olympiad in Informatics China National Team Candidate Proceedings](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2013%E8%AE%BA%E6%96%87%E9%9B%86.pdf).
