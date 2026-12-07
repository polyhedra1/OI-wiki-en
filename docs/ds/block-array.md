## Building a Block Array

A block array (also known as square root decomposition) involves dividing an array into several blocks, where information within each block is stored collectively. When querying, we process the incomplete blocks at the ends by brute force. In general, the block size is $O(\sqrt{n})$. For a detailed analysis, please refer to "A Preliminary Study on Unconventional Block Size Algorithms" by Xu Mingkuan in the 2017 National Training Team papers.

Below is the code for building a block array.

???+ note "Implementation"
    ```cpp
    num = sqrt(n);
    for (int i = 1; i <= num; i++)
      st[i] = n / num * (i - 1) + 1, ed[i] = n / num * i;
    ed[num] = n;
    for (int i = 1; i <= num; i++) {
      for (int j = st[i]; j <= ed[i]; j++) {
        belong[j] = i;
      }
      size[i] = ed[i] - st[i] + 1;
    }
    ```

Here, `st[i]` and `ed[i]` are the start and end indices of the block, and `size[i]` is the size of the block.

## Storing and Modifying Block Information

### Example 1: [The Cult Leader's Magic](https://www.luogu.com.cn/problem/P2801)

Two operations:

1. Add $z$ to every number in the range $[x, y]$.
2. Query the number of elements in the range $[x, y]$ that are greater than or equal to $z$.

To query the number of elements greater than or equal to a given value within a block, we use an array `t` to store the sorted elements of the block, while `a` stores the original (unsorted) array. When modifying an entire block, we use a technique similar to permanent lazy tags, where a `delta` array records the value added to the entire block. Let $q$ be the total number of query and modification operations; the time complexity is $O(q\sqrt{n}\log n)$.

Use the `delta` array to record the cumulative increment for each block.

???+ note "Implementation"
    ```cpp
    void Sort(int k) {
      for (int i = st[k]; i <= ed[k]; i++) t[i] = a[i];
      sort(t + st[k], t + ed[k] + 1);
    }
    
    void Modify(int l, int r, int c) {
      int x = belong[l], y = belong[r];
      if (x == y)  // Modify directly if the range is within a single block
      {
        for (int i = l; i <= r; i++) a[i] += c;
        Sort(x);
        return;
      }
      for (int i = l; i <= ed[x]; i++) a[i] += c;     // Modify the starting segment directly
      for (int i = st[y]; i <= r; i++) a[i] += c;     // Modify the ending segment directly
      for (int i = x + 1; i < y; i++) delta[i] += c;  // Apply tags to intermediate blocks as a whole
      Sort(x);
      Sort(y);
    }
    
    int Answer(int l, int r, int c) {
      int ans = 0, x = belong[l], y = belong[r];
      if (x == y) {
        for (int i = l; i <= r; i++)
          if (a[i] + delta[x] >= c) ans++;
        return ans;
      }
      for (int i = l; i <= ed[x]; i++)
        if (a[i] + delta[x] >= c) ans++;
      for (int i = st[y]; i <= r; i++)
        if (a[i] + delta[y] >= c) ans++;
      for (int i = x + 1; i <= y - 1; i++)
        ans +=
            ed[i] - (lower_bound(t + st[i], t + ed[i] + 1, c - delta[i]) - t) + 1;
      // Use lower_bound to find the first element >= c in each intermediate block
      return ans;
    }
    ```

### Example 2: Cold Night Ark

Two operations:

1. Set every number in the range $[x, y]$ to $z$.
2. Query the number of elements in the range $[x, y]$ that are less than or equal to $z$.

Use a `delta` array to record the value that each block has been set to. When there is no "set" tag for an entire block, use a special value (e.g., `0x3f3f3f3f3f3f3f3fll`) to represent it. Before querying the edge blocks, perform a `pushdown` to propagate the information stored in the block to each individual element. After a range assignment, remember to re-sort the block. Other aspects are similar to the previous problem.

???+ note "Implementation"
    ```cpp
    void Sort(int k) {
      for (int i = st[k]; i <= ed[k]; i++) t[i] = a[i];
      sort(t + st[k], t + ed[k] + 1);
    }
    
    void PushDown(int x) {
      if (delta[x] != 0x3f3f3f3f3f3f3f3fll)  // Use this value to mark elements not covered by block-level assignment
        for (int i = st[x]; i <= ed[x]; i++) a[i] = t[i] = delta[x];
      delta[x] = 0x3f3f3f3f3f3f3f3fll;
    }
    
    void Modify(int l, int r, int c) {
      int x = belong[l], y = belong[r];
      PushDown(x);
      if (x == y) {
        for (int i = l; i <= r; i++) a[i] = c;
        Sort(x);
        return;
      }
      PushDown(y);
      for (int i = l; i <= ed[x]; i++) a[i] = c;
      for (int i = st[y]; i <= r; i++) a[i] = c;
      Sort(x);
      Sort(y);
      for (int i = x + 1; i < y; i++) delta[i] = c;
    }
    
    int Binary_Search(int l, int r, int c) {
      int ans = l - 1, mid;
      while (l <= r) {
        mid = (l + r) / 2;
        if (t[mid] <= c)
          ans = mid, l = mid + 1;
        else
          r = mid - 1;
      }
      return ans;
    }
    
    int Answer(int l, int r, int c) {
      int ans = 0, x = belong[l], y = belong[r];
      PushDown(x);
      if (x == y) {
        for (int i = l; i <= r; i++)
          if (a[i] <= c) ans++;
        return ans;
      }
      PushDown(y);
      for (int i = l; i <= ed[x]; i++)
        if (a[i] <= c) ans++;
      for (int i = st[y]; i <= r; i++)
        if (a[i] <= c) ans++;
      for (int i = x + 1; i <= y - 1; i++) {
        if (0x3f3f3f3f3f3f3f3fll == delta[i])
          ans += Binary_Search(st[i], ed[i], c) - st[i] + 1;
        else if (delta[i] <= c)
          ans += size[i];
      }
      return ans;
    }
    ```

## Practice Problems

1. [Point Update, Range Query](https://loj.ac/problem/130)
2. [Range Update, Range Query](https://loj.ac/problem/132)
3. [[Template] Segment Tree 2](https://www.luogu.com.cn/problem/P3373)
4. [[Ynoi2019 Simulation] Yuno loves sqrt technology III](https://www.luogu.com.cn/problem/P5048)
5. [[Violet] Dandelion](https://www.luogu.com.cn/problem/P4168)
6. [Poetry](https://www.luogu.com.cn/problem/P4135)
