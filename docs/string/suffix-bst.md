## Definition

The relative order of suffixes is defined by lexicographical order. A suffix balanced tree is a balanced binary search tree that maintains the order of these suffixes. In other words, the suffix balanced tree of a string $T$ is an ordered set of all suffixes of $T$. Each node in the suffix balanced tree corresponds to a suffix of the original string.

Particularly, the in-order traversal of a suffix balanced tree yields the suffix array.

## Construction Process

To build a suffix balanced tree for a string $T$ of length $n$, we can consider inserting its suffixes in reverse order.

Let the set maintained by the suffix balanced tree be $X$, and the currently added suffix be $S$. Adding the next suffix means inserting $\texttt{c}S$ into $X$ (which can also be understood as: the suffix balanced tree maintains the string $S$, and the next step is to prepend a character $\texttt{c}$ to $S$). This operation is simply inserting a node into the balanced tree.

Here, we use a balanced tree with an expected height of $O(\log n)$, such as a Scapegoat Tree or a Treap.

### Approach 1

During insertion, we brute-force compare the size relationship between two suffixes to decide which subtree to descend into. With this approach, a single insertion performs at most $O(\log n)$ comparisons, and each comparison takes up to $O(n)$ time, resulting in $O(n \log n)$ per insertion.

Since there are $n$ insertions in total, the time complexity of this approach is bounded by $O(n^2 \log n)$.

### Approach 2

Notice that the only difference between $\texttt{c}S$ and $S$ is the character $\texttt{c}$, and $S$ already belongs to $X$. We can utilize this property to optimize the insertion operation.

Suppose we currently want to compare two strings $\texttt{c}S$ and $A$, where $A, S \in X$. When comparing them, we first compare their first characters. If the first characters are unequal, their relative order is immediately determined. If the first characters are equal, we only need to determine the relative order of the two strings after removing their first characters. Since both strings without their first characters already belong to $X$, we can use the $O(\log n)$ rank query operation of the balanced tree to complete the rest of the comparison. Thus, a single insertion takes at most $O(\log^2 n)$ time.

Since there are $n$ insertions in total, the time complexity of this approach is bounded by $O(n \log^2 n)$.

### Approach 3

According to Approach 2, if we can determine the relative order of two nodes in the balanced tree in $O(1)$ time, we can construct the suffix balanced tree in $O(n \log n)$ time.

Let $val_i$ denote the value of node $i$. If during the construction of the balanced tree, each node maintains an extra tag $tag_i$ such that $tag_i > tag_j \iff val_i > val_j$, then we can determine the relative order of two nodes in $O(1)$ time based on their $tag$ values.

We can assign a real interval to each node in the balanced tree, letting the root node correspond to $(0, 1)$. For node $i$, let its corresponding real interval be $(l, r)$. We set $tag_i = \frac{l + r}{2}$, with its left subtree corresponding to the interval $(l, tag_i)$ and its right subtree corresponding to the interval $(tag_i, r)$. It is easy to prove that $tag_i$ satisfies the above requirements.

Since we use a balanced tree with an expected height of $O(\log n)$, the precision is guaranteed to a certain extent. In actual implementation, a larger initial interval can also be used, such as letting the root correspond to $(0, 10^{18})$.

### Approach 4

In fact, we can first construct the suffix array, and then build the suffix balanced tree based on the suffix array. The complexity bottleneck of this approach lies in the time complexity of constructing the suffix array or inserting $n$ elements into the balanced tree all at once.

## Deletion Operation

Suppose the currently added suffix is $\texttt{c}S$, and the previously added suffix is $S$. The suffix balanced tree also supports the operation of deleting the suffix $\texttt{c}S$ (which can also be understood as: the suffix balanced tree maintains the string $\texttt{c}S$, and the leading character $\texttt{c}$ is deleted).

Similar to the insertion operation, the deletion of $\texttt{c}S$ can be completed with the help of the balanced tree's node deletion operation.

## Advantages of Suffix Balanced Trees

-   The concept of a suffix balanced tree is relatively clear and easier to understand compared to suffix structures like Suffix Automata; if you can write a balanced tree, you can write a suffix balanced tree.
-   The complexity of a suffix balanced tree does not depend on the size of the alphabet.
-   A suffix balanced tree supports deleting a character from the beginning of the string.
-   If a persistent balanced tree is used, the suffix balanced tree can also be made persistent.

## Example Problems

### [Luogu P3809 [Template] Suffix Sorting](https://www.luogu.com.cn/problem/P3809)

A template problem for the suffix array. After building the suffix balanced tree, the suffix array can be obtained via an in-order traversal.

??? note "Reference Code (SGT Version)"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <string>
    using namespace std;

    constexpr int N = 1e6 + 5;
    constexpr double INF = 1e18;

    int n, m, sa[N];
    string t;

    // SuffixBST(SGT Ver)

    // Add sequentially, reverse the query string when querying
    // The suffix starting at i corresponds to the node numbered i
    constexpr double alpha = 0.75;
    int root;
    int sz[N], L[N], R[N];
    double tag[N];
    int buffer_size, buffer[N];

    bool cmp(int x, int y) {
      if (t[x] != t[y]) return t[x] < t[y];
      return tag[x + 1] < tag[y + 1];
    }

    void init() { root = 0; }

    void new_node(int& rt, int p, double lv, double rv) {
      rt = p;
      sz[rt] = 1;
      tag[rt] = (lv + rv) / 2;
      L[rt] = R[rt] = 0;
    }

    void push_up(int x) {
      if (!x) return;
      sz[x] = sz[L[x]] + 1 + sz[R[x]];
    }

    bool balance(int rt) { return alpha * sz[rt] > max(sz[L[rt]], sz[R[rt]]); }

    void flatten(int rt) {
      if (!rt) return;
      flatten(L[rt]);
      buffer[++buffer_size] = rt;
      flatten(R[rt]);
    }

    void build(int& rt, int l, int r, double lv, double rv) {
      if (l > r) {
        rt = 0;
        return;
      }
      int mid = (l + r) >> 1;
      double mv = (lv + rv) / 2;

      rt = buffer[mid];
      tag[rt] = mv;
      build(L[rt], l, mid - 1, lv, mv);
      build(R[rt], mid + 1, r, mv, rv);
      push_up(rt);
    }

    void rebuild(int& rt, double lv, double rv) {
      buffer_size = 0;
      flatten(rt);
      build(rt, 1, buffer_size, lv, rv);
    }

    void insert(int& rt, int p, double lv, double rv) {
      if (!rt) {
        new_node(rt, p, lv, rv);
        return;
      }

      if (cmp(p, rt))
        insert(L[rt], p, lv, tag[rt]);
      else
        insert(R[rt], p, tag[rt], rv);

      push_up(rt);
      if (!balance(rt)) rebuild(rt, lv, rv);
    }

    void inorder(int rt) {
      if (!rt) return;
      inorder(L[rt]);
      sa[++m] = rt;
      inorder(R[rt]);
    }

    void solve(int Case) {
      cin >> t;
      n = t.size();
      t = " " + t;

      init();
      for (int i = n; i >= 1; --i) {
        insert(root, i, 0, INF);
      }

      // The in-order traversal of the suffix balanced tree is the suffix array
      m = 0;
      inorder(root);

      for (int i = 1; i <= n; ++i) cout << sa[i] << ' ';
      cout << '\n';
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      solve(1);
      return 0;
    }
    ```

### [P6164 [Template] Suffix Balanced Tree](https://www.luogu.com.cn/problem/P6164)

???+ note "Problem Description"
    Given an initial string $s$ and $q$ operations:
    
    1.  Append several characters to the end of the current string.
    2.  Delete several characters from the end of the current string.
    3.  Query how many times string $t$ appears as a contiguous substring in the current string.
    
    The problem is **forces online**, the change in string length and the initial length are $\le 8 \times 10^5$, $q \le 10^5$, and the total length of query strings is $\le 3 \times 10^6$.

For operations 1 and 2, since the suffix balanced tree is convenient for maintaining prepending and un-prepending (deletion from the front), we can convert appending and deleting at the back into prepending and deleting from the front. If we maintain the suffix balanced tree of the reversed string of $s$ rather than $s$ itself, we can accomplish this transformation. Both insertion and deletion in the balanced tree take $O(\log n)$, so adding or deleting a character takes $O(\log n)$ time. Let $N$ be the total number of characters added and deleted, then the total time complexity for this part is $O(N \log n)$.

For operation 3, the number of occurrences of $t$ equals the number of suffixes that have $t$ as a prefix, and the number of suffixes having $t$ as a prefix equals the rank of its successor minus the rank of its predecessor. We can construct a successor of $t$ by appending a character larger than any valid character to $t$. We can construct a predecessor of $t$ by decrementing the last character of $t$ by $1$.

Now we need to query the rank of a certain string $t$ in the suffix balanced tree. Since we cannot guarantee that $t$ actually appears in the suffix balanced tree, we must brute-force compare string sizes during the queries. A single comparison takes $O(|t|)$ time, and each query performs at most $O(\log n)$ comparisons, so the complexity of a single query is $O(|t|\log n)$. Let $L$ be the sum of lengths of all query strings, then the total time complexity for this part is $O(L \log n)$.

??? note "Reference Code (SGT Version)"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <string>
    using namespace std;

    constexpr int N = 8e5 + 5;
    constexpr double INF = 1e18;

    void decode(string& s, int len, int mask) {
      for (int i = 0; i < len; ++i) {
        mask = (mask * 131 + i) % len;
        swap(s[i], s[mask]);
      }
    }

    int q, n, na;
    string a;
    char t[N];

    // SuffixBST(SGT Ver)

    // Add sequentially, reverse the query string when querying
    // The prefix ending at i corresponds to the node numbered i
    // Note: Lazy deletion cannot be used, otherwise the tree structure may be corrupted
    constexpr double alpha = 0.75;
    int root;
    int sz[N], L[N], R[N];
    double tag[N];
    int buffer_size, buffer[N];

    bool cmp(int x, int y) {
      if (t[x] != t[y]) return t[x] < t[y];
      return tag[x - 1] < tag[y - 1];
    }

    void init() { root = 0; }

    void new_node(int& rt, int p, double lv, double rv) {
      rt = p;
      sz[rt] = 1;
      tag[rt] = (lv + rv) / 2;
      L[rt] = R[rt] = 0;
    }

    void push_up(int x) {
      if (!x) return;
      sz[x] = sz[L[x]] + 1 + sz[R[x]];
    }

    bool balance(int rt) { return alpha * sz[rt] > max(sz[L[rt]], sz[R[rt]]); }

    void flatten(int rt) {
      if (!rt) return;
      flatten(L[rt]);
      buffer[++buffer_size] = rt;
      flatten(R[rt]);
    }

    void build(int& rt, int l, int r, double lv, double rv) {
      if (l > r) {
        rt = 0;
        return;
      }
      int mid = (l + r) >> 1;
      double mv = (lv + rv) / 2;

      rt = buffer[mid];
      tag[rt] = mv;
      build(L[rt], l, mid - 1, lv, mv);
      build(R[rt], mid + 1, r, mv, rv);
      push_up(rt);
    }

    void rebuild(int& rt, double lv, double rv) {
      buffer_size = 0;
      flatten(rt);
      build(rt, 1, buffer_size, lv, rv);
    }

    void insert(int& rt, int p, double lv, double rv) {
      if (!rt) {
        new_node(rt, p, lv, rv);
        return;
      }

      if (cmp(p, rt))
        insert(L[rt], p, lv, tag[rt]);
      else
        insert(R[rt], p, tag[rt], rv);

      push_up(rt);
      if (!balance(rt)) rebuild(rt, lv, rv);
    }

    void remove(int& rt, int p, double lv, double rv) {
      if (!rt) return;

      if (rt == p) {
        if (!L[rt] || !R[rt]) {
          rt = (L[rt] | R[rt]);
          rebuild(rt, lv, rv);
        } else {
          // Find the predecessor of rt to replace rt
          int nrt = L[rt];
          while (R[nrt]) {
            nrt = R[nrt];
          }
          remove(L[rt], nrt, lv, tag[rt]);
          L[nrt] = L[rt];
          R[nrt] = R[rt];
          rt = nrt;
          tag[rt] = (lv + rv) / 2;
        }
      } else {
        double mv = (lv + rv) / 2;
        if (cmp(p, rt))
          remove(L[rt], p, lv, mv);
        else
          remove(R[rt], p, mv, rv);
      }

      push_up(rt);
      if (!balance(rt)) rebuild(rt, lv, rv);
    }

    bool cmp1(const string& s, int len, int p) {
      for (int i = 1; i <= len; ++i, --p) {
        if (s[i] < t[p]) return true;
        if (s[i] > t[p]) return false;
      }
      return false;
    }

    int query(int rt, const string& s, int len) {
      if (!rt) return 0;
      if (cmp1(s, len, rt))
        return query(L[rt], s, len);
      else
        return sz[L[rt]] + 1 + query(R[rt], s, len);
    }

    void solve() {
      cin.tie(nullptr)->sync_with_stdio(false);
      n = 0;
      cin >> q;
      init();

      cin >> a;
      na = a.size();
      a = " " + a;
      for (int i = 1; i <= na; ++i) {
        t[++n] = a[i];
        insert(root, n, 0, INF);
      }

      int mask = 0;
      char op[10];
      for (int i = 1; i <= q; ++i) {
        cin >> op;

        // Handle the three cases separately

        if (op[0] == 'A') {  // ADD
          cin >> a;
          na = a.size();
          decode(a, na, mask);
          a = " " + a;

          for (int i = 1; i <= na; ++i) {
            t[++n] = a[i];
            insert(root, n, 0, INF);
          }
        } else if (op[0] == 'D') {  // DEL
          int x;
          cin >> x;
          while (x) {
            remove(root, n, 0, INF);
            --n;
            --x;
          }
        } else if (op[0] == 'Q') {  // QUERY
          cin >> a;
          na = a.size();
          decode(a, na, mask);
          a = " " + a;

          reverse(a.begin() + 1, a.begin() + 1 + na);

          a.push_back('Z' + 1);
          int ans = query(root, a, na + 1);

          --a[na];
          ans -= query(root, a, na + 1);

          cout << ans << '\n';
          mask ^= ans;
        }
      }
    }

    int main() {
      solve();
      return 0;
    }
    ```

## References

-   lijicong (cyjain) - "Applications of Weight-Balanced Trees and Suffix Balanced Trees in Informatics Olympiads"
