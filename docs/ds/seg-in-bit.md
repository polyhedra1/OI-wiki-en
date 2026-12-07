author: Ir1d, sshwy, Enter-tainer, H-J-Granger, ouuan, GavinZhengOI, hsfzLZH1, xyf007

The problem of [Static Range $k$-th Smallest (POJ 2104 K-th Number)](http://poj.org/problem?id=2104) can be solved within $O(n\log n)$ time complexity using a [Value Segment Tree](./persistent-seg.md).

What if the range becomes dynamic? That is, what if we also need to support point updates (modifying the value at a certain position)?

??? note "Example Problem [Two-Dimensional Balanced Tree (Nested Trees)](https://loj.ac/problem/106)"
    Maintain an ordered sequence supporting the following operations:
    
    -   Query the rank of $x$ within a range;
    -   Query the value of the $k$-th rank within a range;
    -   Modify the value at a specific position;
    -   Query the predecessor of $x$ within a range (defined as the largest number strictly less than $x$);
    -   Query the successor of $x$ within a range (defined as the smallest number strictly greater than $x$).

??? note "Example Problem [Luogu P2617 Dynamic Rankings](https://www.luogu.com.cn/problem/P2617)"
    Given a sequence of $n$ numbers $a_1, a_2 \dots a_n$, support two types of operations:
    
    -   `Q l r k`: Query the $k$-th smallest number whose index falls in the range $[l, r]$.
    -   `C x y`: Change $a_x$ to $y$.

If we adopt the method of [Segment Tree Nested with Balanced Trees](./balanced-in-seg.md), we maintain a balanced BST for the range represented by each node in the Segment Tree, and then use binary search to find the $k$-th smallest value. Since each query operation covers multiple intervals (i.e., multiple nodes) and balanced trees cannot perform simultaneous multi-way searches, the time complexity is $O(n\log^3 n)$, which is not optimal.

The optimization idea is to combine the binary search for the answer with the operation of querying the count of numbers less than a given value, using a **Segment Tree Nested with Dynamic Node Creation Value Segment Trees**. Since the structures of all inner segment trees are identical, we can perform binary search on the segment trees simultaneously across multiple trees.

During an update, we first traverse downwards from the root of the outer Segment Tree to the node being modified. We delete the old value from the dynamic node creation value segment trees along the path, and then insert the new value. Since we pass through $O(\log n)$ outer Segment Tree nodes, and each modification in a dynamic node creation value segment tree takes $O(\log n)$ time, the time complexity of an update operation is $O(\log^2 n)$.

When querying for the answer, we first extract all nodes of the outer Segment Tree that cover the query range. Then, similar to the static range $k$-th smallest method, we simultaneously traverse these nodes to their left or right children. If the sum of the values stored in the left children of all these nodes is greater than or equal to $k$, we move to the left children; otherwise, we move to the right children. Since at most $O(\log n)$ nodes are covered, at most this many nodes descend simultaneously at each step, yielding a time complexity of $O(\log^2 n)$.

Because Segment Trees have a large constant factor, implementations often use a **Fenwick Tree (Binary Indexed Tree)** instead, which has a smaller constant factor and handles prefix sums more conveniently. Additionally, the space complexity is $O(n\log^2 n)$, so **pay attention to the memory limits** when using it.

Here is a reference implementation:

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <map>
    #include <set>
    #define LC o << 1
    #define RC o << 1 | 1
    using namespace std;
    constexpr int MAXN = 1000010;
    int n, m, a[MAXN], u[MAXN], x[MAXN], l[MAXN], r[MAXN], k[MAXN], cur, cur1, cur2,
        q1[MAXN], q2[MAXN], q[MAXN], v[MAXN];
    char op[MAXN];
    set<int> ST;
    map<int, int> mp;
    
    struct segment_tree  // Encapsulated dynamic-creation segment tree
    {
      int cur, rt[MAXN * 4], sum[MAXN * 60], lc[MAXN * 60], rc[MAXN * 60];
    
      void build(int& o) { o = ++cur; }
    
      void print(int o, int l, int r) {
        if (!o) return;
        if (l == r && sum[o]) printf("%d ", l);
        int mid = (l + r) >> 1;
        print(lc[o], l, mid);
        print(rc[o], mid + 1, r);
      }
    
      void update(int& o, int l, int r, int x, int v) {
        if (!o) o = ++cur;
        sum[o] += v;
        if (l == r) return;
        int mid = (l + r) >> 1;
        if (x <= mid)
          update(lc[o], l, mid, x, v);
        else
          update(rc[o], mid + 1, r, x, v);
      }
    } st;
    
    // Binary Indexed Tree implementation
    namespace fenwick_impl {
    int lowbit(int o) { return (o & (-o)); }
    
    void upd(int o, int x, int v) {
      for (; o <= n; o += lowbit(o)) st.update(st.rt[o], 1, n, x, v);
    }
    
    void gtv(int o, int* A, int& p) {
      p = 0;
      for (; o; o -= lowbit(o)) A[++p] = st.rt[o];
    }
    
    int qry(int l, int r, int k) {
      if (l == r) return l;
      int mid = (l + r) >> 1, siz = 0;
      for (int i = 1; i <= cur1; i++) siz += st.sum[st.lc[q1[i]]];
      for (int i = 1; i <= cur2; i++) siz -= st.sum[st.lc[q2[i]]];
      // printf("j %d %d %d %d\n",cur1,cur2,siz,k);
      if (siz >= k) {
        for (int i = 1; i <= cur1; i++) q1[i] = st.lc[q1[i]];
        for (int i = 1; i <= cur2; i++) q2[i] = st.lc[q2[i]];
        return qry(l, mid, k);
      } else {
        for (int i = 1; i <= cur1; i++) q1[i] = st.rc[q1[i]];
        for (int i = 1; i <= cur2; i++) q2[i] = st.rc[q2[i]];
        return qry(mid + 1, r, k - siz);
      }
    }
    }  // namespace fenwick_impl
    
    using namespace fenwick_impl;
    
    // Segment tree implementation
    namespace segtree_impl {
    void build(int o, int l, int r) {
      st.build(st.rt[o]);
      if (l == r) return;
      int mid = (l + r) >> 1;
      build(LC, l, mid);
      build(RC, mid + 1, r);
    }
    
    void print(int o, int l, int r) {
      printf("%d %d:", l, r);
      st.print(st.rt[o], 1, n);
      printf("\n");
      if (l == r) return;
      int mid = (l + r) >> 1;
      print(LC, l, mid);
      print(RC, mid + 1, r);
    }
    
    void update(int o, int l, int r, int q, int x, int v) {
      st.update(st.rt[o], 1, n, x, v);
      if (l == r) return;
      int mid = (l + r) >> 1;
      if (q <= mid)
        update(LC, l, mid, q, x, v);
      else
        update(RC, mid + 1, r, q, x, v);
    }
    
    void getval(int o, int l, int r, int ql, int qr) {
      if (l > qr || r < ql) return;
      if (ql <= l && r <= qr) {
        q[++cur] = st.rt[o];
        return;
      }
      int mid = (l + r) >> 1;
      getval(LC, l, mid, ql, qr);
      getval(RC, mid + 1, r, ql, qr);
    }
    
    int query(int l, int r, int k) {
      if (l == r) return l;
      int mid = (l + r) >> 1, siz = 0;
      for (int i = 1; i <= cur; i++) siz += st.sum[st.lc[q[i]]];
      if (siz >= k) {
        for (int i = 1; i <= cur; i++) q[i] = st.lc[q[i]];
        return query(l, mid, k);
      } else {
        for (int i = 1; i <= cur; i++) q[i] = st.rc[q[i]];
        return query(mid + 1, r, k - siz);
      }
    }
    }  // namespace segtree_impl
    
    int main() {
      scanf("%d%d", &n, &m);
      for (int i = 1; i <= n; i++) scanf("%d", a + i), ST.insert(a[i]);
      for (int i = 1; i <= m; i++) {
        scanf(" %c", op + i);
        if (op[i] == 'C')
          scanf("%d%d", u + i, x + i), ST.insert(x[i]);
        else
          scanf("%d%d%d", l + i, r + i, k + i);
      }
      for (set<int>::iterator it = ST.begin(); it != ST.end(); it++)
        mp[*it] = ++cur, v[cur] = *it;
      for (int i = 1; i <= n; i++) a[i] = mp[a[i]];
      for (int i = 1; i <= m; i++)
        if (op[i] == 'C') x[i] = mp[x[i]];
      n += m;
      // build(1,1,n);
      for (int i = 1; i <= n; i++) upd(i, a[i], 1);
      // print(1,1,n);
      for (int i = 1; i <= m; i++) {
        if (op[i] == 'C') {
          upd(u[i], a[u[i]], -1);
          upd(u[i], x[i], 1);
          a[u[i]] = x[i];
        } else {
          gtv(r[i], q1, cur1);
          gtv(l[i] - 1, q2, cur2);
          printf("%d\n", v[qry(1, n, k[i])]);
        }
      }
      return 0;
    }
    ```
