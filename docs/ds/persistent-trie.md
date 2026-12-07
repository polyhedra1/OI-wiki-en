## Introduction

The implementation of a Persistent Trie is similar to that of a Persistent Segment Tree: each update only modifies the newly created or changed nodes while preserving the unchanged ones, linking them to the previous version. This ensures that a traversal starting from the root of any version yields a complete Trie containing all the information for that version.

In most problems involving a Persistent Trie, the Trie appears in the form of a [01-Trie](../string/trie.md#maintaining-xor-extremes).

??? note "Example Problem [Maximum XOR Sum](https://www.luogu.com.cn/problem/P4735)"
    Maintain the following operations on an array $a$ of length $n$:
    
    1.  Append a number $x$ to the end of the array, and increment the length $n$ of the array by $1$.
    2.  Given a query range $[l, r]$ and a value $k$, find the maximum value of $k \oplus \bigoplus^{n}_{i=p} a_i$ for some $l \le p \le r$.

## Algorithm

Finding this value directly might be a bit tricky. Using the standard technique for prefix XORs, let $s_x = \bigoplus_{i=1}^x a_i$. The expression is then equivalent to $s_{p-1} \oplus s_n \oplus k$. Observing that $s_n \oplus k$ remains constant throughout the query process, the query transforms into finding the maximum XOR value with the constant $s_n \oplus k$ within the range $[l-1, r-1]$.

Continuing with the idea similar to a Persistent Segment Tree, we consider querying the entire range for each query. We just need to build a Trie for this range by inserting each number from the range into this Trie, and during the query, greedily jump to the branch that differs from the current bit.

To query a range, we can employ the prefix sum and difference technique. By subtracting two prefix Tries (which correspond to two historical versions of numbers inserted in order), we obtain the Trie for that range. Furthermore, using the idea of Dynamic Node Creation, we avoid allocating unvisited nodes to reduce space consumption.

```cpp
#include <algorithm>
#include <cstring>
#include <iostream>
using namespace std;
constexpr int MAXN = 600010;
int n, q, a[MAXN], s[MAXN], l, r, x;
char op;

struct Trie {
  int cnt, rt[MAXN], ch[MAXN * 33][2], val[MAXN * 33];

  void insert(int o, int lst, int v) {
    for (int i = 28; i >= 0; i--) {
      val[o] = val[lst] + 1;  // Update based on the original version
      if ((v & (1 << i)) == 0) {
        if (!ch[o][0]) ch[o][0] = ++cnt;
        ch[o][1] = ch[lst][1];
        o = ch[o][0];
        lst = ch[lst][0];
      } else {
        if (!ch[o][1]) ch[o][1] = ++cnt;
        ch[o][0] = ch[lst][0];
        o = ch[o][1];
        lst = ch[lst][1];
      }
    }
    val[o] = val[lst] + 1;
  }

  int query(int o1, int o2, int v) {
    int ret = 0;
    for (int i = 28; i >= 0; i--) {
      int t = ((v & (1 << i)) ? 1 : 0);
      if (val[ch[o1][!t]] - val[ch[o2][!t]])
        ret += (1 << i), o1 = ch[o1][!t],
                         o2 = ch[o2][!t];  // Try to jump to different places
      else
        o1 = ch[o1][t], o2 = ch[o2][t];
    }
    return ret;
  }
} st;

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n >> q;
  for (int i = 1; i <= n; i++) cin >> a[i], s[i] = s[i - 1] ^ a[i];
  for (int i = 1; i <= n; i++)
    st.rt[i] = ++st.cnt, st.insert(st.rt[i], st.rt[i - 1], s[i]);
  while (q--) {
    cin >> op;
    if (op == 'A') {
      n++;
      cin >> a[n];
      s[n] = s[n - 1] ^ a[n];
      st.rt[n] = ++st.cnt;
      st.insert(st.rt[n], st.rt[n - 1], s[n]);
    }
    if (op == 'Q') {
      cin >> l >> r >> x;
      l--;
      r--;
      if (l == 0)
        cout << max(s[n] ^ x, st.query(st.rt[r], st.rt[0], s[n] ^ x)) << '\n';
      else
        cout << st.query(st.rt[r], st.rt[l - 1], s[n] ^ x) << '\n';
    }
  }
  return 0;
}
```
