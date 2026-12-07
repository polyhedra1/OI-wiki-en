A suffix tree is a data structure that maintains all suffixes of a string.

## Some Notations

Let $S$ be the source string used to build the suffix tree, with length $n$ and character set $\Sigma$.

Let $S[i]$ denote the $i$-th character of $S$, where $1 \le i \le n$.

Let $S[l, r]$ denote the substring formed by the characters from the $l$-th to the $r$-th of $S$, which is called a substring of $S$.

Let $S[i, n]$ denote the suffix of $S$ starting at $i$, and $S[1, i]$ denote the prefix of $S$ ending at $i$.

## Definition

The **suffix trie** of a string $S$ is defined as the trie obtained by inserting all suffixes of $S$ into a trie. In the suffix trie, the string corresponding to a node $x$ is the concatenation of characters along the path from the root to $x$. Nodes in the suffix trie that correspond to some suffix of $S$ are called suffix nodes.

It is easy to see the superior property of the suffix trie: its non-root nodes correspond precisely to all distinct non-empty substrings of $S$. However, both the time and space complexity of building a suffix trie are $O(n^2)$, which is unacceptable in many cases, so we introduce the concept of the suffix tree.

If we designate all nodes in the suffix trie with more than one child and all suffix nodes as key nodes, the compressed trie formed by retaining only the key nodes and compressing chains of non-key nodes into a single edge is defined as the **Suffix Tree**. If we designate only the nodes with more than one child and the leaf nodes as key nodes, the compressed trie formed by retaining only these key nodes is defined as the **Implicit Suffix Tree**. It is easy to see that an implicit suffix tree is the result of further compressing a suffix tree.

In both suffix trees and implicit suffix trees, each edge corresponds to a string; each non-root node $x$ corresponds to a set of strings, which is the concatenation of the string from the root to the parent of $x$, $fa_x$, with any non-empty prefix of the string corresponding to the tree edge from $fa_x$ to $x$, denoted as $str_x$. Meanwhile, in an implicit suffix tree, a suffix that does not correspond to any node is called an **implicit suffix**.

The figures from left to right below show the suffix trie, suffix tree, and implicit suffix tree built with the string $\texttt{cabab}$ as the source string.

![](./images/suffix-tree1.svg)

Consider inserting the suffixes of $S$ into the suffix trie one by one. Starting from the second insertion, at most one node with more than one child and one suffix node are added each time, so the maximum number of nodes in a suffix tree is $2n$, which is very efficient.

## Construction of a Suffix Tree

### Algorithms Supporting Dynamic Character Insertion at the Front

The parent tree of the SAM built on the reversed string is the suffix tree of this string, so we can insert the characters of the reversed string into the SAM one by one.

???+ note "Reference Implementation"
    ```cpp
    struct SuffixAutomaton {
      int tot, lst;
      int siz[N << 1];
      int buc[N], id[N << 1];
    
      struct Node {
        int len, link;
        int ch[26];
      } st[N << 1];
    
      SuffixAutomaton() : tot(1), lst(1) {}
    
      void extend(int ch) {
        int cur = ++tot, p = lst;
        lst = cur;
        siz[cur] = 1, st[cur].len = st[p].len + 1;
        for (; p && !st[p].ch[ch]; p = st[p].link) st[p].ch[ch] = cur;
        if (!p)
          st[cur].link = 1;
        else {
          int q = st[p].ch[ch];
          if (st[q].len == st[p].len + 1)
            st[cur].link = q;
          else {
            int pp = ++tot;
            st[pp] = st[q];
            st[pp].len = st[p].len + 1;
            st[cur].link = st[q].link = pp;
            for (; p && st[p].ch[ch] == q; p = st[p].link) st[p].ch[ch] = pp;
          }
        }
      }
    } SAM;
    ```

### Algorithms Supporting Dynamic Character Insertion at the Back

Ukkonen's algorithm is an incremental construction algorithm. We insert each character of string $S$ into the tree sequentially and correctly maintain the current suffix tree after each insertion.

#### Naive Algorithm

First, we introduce a relatively brute-force construction method, demonstrating the process with the string $\texttt{abbbc}$.

Initially, create a root node, referred to as node $0$. At the same time, for each edge, we maintain an interval $[l, r]$ indicating that the string on this edge is $S[l, r]$. In addition, we maintain the number of inserted characters $m$, initially $0$.

First, insert the character $\texttt{a}$. Directly extend an edge from node $0$, labeled as $[1, \infty]$, pointing to a newly created node. Here, $\infty$ is a sufficiently large value that can be understood as the end of the string, so that when a new character is inserted, this edge will automatically include the new character.

![](./images/suffix-tree2.svg)

Next, we insert the character $\texttt{b}$, also extending an edge from $0$ labeled $[2, \infty]$. Notice that the meaning of the previously extended edge $[1, \infty]$ automatically changes; as the end of the string changes, the string it represents changes from $\texttt{a}$ to $\texttt{ab}$. This is correct because all previous suffixes have already appeared in the tree in the form of a leaf node, and we only need to insert the current character at the end of all leaf nodes.

![](./images/suffix-tree3.svg)

Next, we need to insert another character $\texttt{b}$. However, $\texttt{b}$ is a substring of the previously inserted string, so the original tree already contains $\texttt{b}$. At this point, we do nothing and record a variable $k$ indicating that $S[k, m]$ is the currently longest implicit suffix.

![](./images/suffix-tree4.svg)

Next, we insert another $\texttt{b}$. Because the previous $\texttt{b}$ was not successfully inserted, $k=3$ at this point, representing that the suffix to be inserted is $\texttt{bb}$. We search downwards from the root for $\texttt{bb}$ and find that it is also in the original tree. Similarly, we still do nothing.

![](./images/suffix-tree5.svg)

Notice that we did not care about the suffixes after $k$. Because if $S[k, m]$ is an implicit suffix, then for any $l > k$, $S[l, m]$ are also implicit suffixes. This is because since $S[k, m]$ is an implicit suffix, there exists a character $c$ such that $S[k, m] + c$ is a substring of $S$, which implies that $S[l, m] + c$ is also a substring of $S$. By the definition of an implicit suffix tree, $S[l, m]$ does not appear as a leaf node either.

Next, we insert $\texttt{c}$. At this point $k=3$, so we need to search downwards along the root for $\texttt{bbc}$ and find that it is not in the original tree. We need to extend an outgoing edge labeled $[5, \infty]$ from the node represented by $\texttt{bb}$. However, we find that this node does not actually exist; instead, it is contained within an edge. Therefore, we need to split this edge, create a new node, and then extend the outgoing edge we want to create from the newly created node. At this point, the insertion is successful, and we let $k \to k+1$ because $S[k, m]$ is no longer an implicit suffix.

![](./images/suffix-tree6.svg)

Next, because $k$ has changed, we repeat this process until another implicit suffix appears again, or $k > m$ (in this example, it is the latter).

![](./images/suffix-tree7.svg)

The construction process ends.

The worst-case time complexity of this algorithm's brute-force root-to-leaf searches and insertions is $O(n)$, so the total complexity is $O(n^2)$.

#### Suffix Links

The naive algorithm is slow mainly because every extend operation requires finding the insertion position of the longest implicit suffix from the root. Therefore, we consider recording this position. First, we use a pair $(now, rem)$ to describe the current longest implicitly contained suffix $S[k, m]$. Walking a length $rem$ along the outgoing edge of node $now$ whose first character is $S[m-rem+1]$ should uniquely represent a string. Every time we insert a new character, we only need to search starting from the position described by $now$ and $rem$.

Now, we only need to update $(now, rem)$ when $k \to k + 1$. At this time, if $now = 0$, we only need to let $rem \to rem - 1$, because the next suffix to be inserted is the length of the just-inserted one minus $1$. Otherwise, let the substring corresponding to $str_{now}$ be $S[l, r]$, and we need to find a node $now'$ corresponding to $S[l+1, r]$ and set $now \to now'$.

First, we have the lemma: For any non-leaf, non-root node $x$ in an implicit suffix tree, there exists another non-leaf node $y$ in the tree such that $str_y$ is the string $str_x$ with its leading character removed.

Proof. Let $s$ be the string formed by removing the leading character of $str_x$. By the definition of the implicit suffix tree, there exist two different characters $c_1$ and $c_2$ such that both $str_x + c_1$ and $str_x + c_2$ are substrings of $S$. Therefore, $s + c_1$ and $s + c_2$ are also substrings of $S$, which means $s$ also corresponds to a branching key node in the suffix trie, i.e., there exists a node $y$ in the implicit suffix tree such that $str_y = s$. Q.E.D.

Based on this lemma, we define $\operatorname{Link}(x) = y$, called the **Suffix Link** of $x$. Thus, $now' = \operatorname{Link}(now)$ must exist. Now, we just need to be able to find the $\operatorname{Link}$ for all non-root, non-leaf nodes in the implicit suffix tree.

#### Ukkonen's Algorithm

The overall workflow of Ukkonen's algorithm is as follows:

To build the implicit suffix tree, we add characters of $S$ from left to right. Assume the root node is $0$, and we have already built the implicit suffix tree for $S[1, m]$ along with its suffix links. The longest implicit suffix of $S[1, m]$ is $S[k, m]$, and its position in the tree is $(now, rem)$. Let $S[m + 1] = x$; now we need to add the character $x$. At this point, every suffix of $S[1, m]$ needs to have the character $x$ appended to its end. Since all explicit suffixes correspond to some leaf node in the tree, the right endpoints of their parent edges are $\infty$, and they do not need to be maintained. Therefore, we only need to consider the impact of appending $x$ to the end of implicit suffixes on the structure of the tree. First, consider $S[k, m]$. There are two cases:

1. The position $(now, rem)$ already has a transition for $x$. At this point, the structure of the suffix tree does not change. Since $S[k, m+1]$ has already appeared in the suffix tree, for any $l > k$, $S[l, m+1]$ will also appear in the suffix tree. We only need to set $rem \to rem + 1$ without making any modifications.
2. The position $(now, rem)$ does not have a transition for $x$. If $(now, rem)$ is precisely a node in the tree, a new outgoing edge $x$ is added to this node; otherwise, we need to split the node, add a new node at this position, and add an outgoing edge $x$ at the new node. At this point, for $l > k$, we do not yet know what impact $S[l, m]$ will have on the suffix tree structure, so we need to continue considering $S[k + 1, m]$. Consider how to find the position of $S[k + 1, m]$ in the suffix tree: if $now$ is not $0$, we can use the suffix link and set $now = \operatorname{Link}(now)$; otherwise, set $rem \to rem - 1$. Finally, let $k \to k + 1$ and repeat this process.

Each step consumes only constant time, and the algorithm stops after inserting all characters, so the time complexity is $O(n)$.

Since Ukkonen's algorithm can only construct the implicit suffix tree of $S$, and an implicit suffix tree may not be as powerful as a suffix tree in solving certain problems, when needed, a never-before-seen character can be appended to the end of $S$. At this point, all suffixes of $S$ can be put into one-to-one correspondence with all leaves of the tree.

???+ note "Reference Implementation"
    ```cpp
    struct SuffixTree {
      int ch[M + 5][RNG + 1], st[M + 5], len[M + 5], link[M + 5];
      int s[N + 5];
      int now{1}, rem{0}, n{0}, tot{1};
    
      SuffixTree() { len[0] = inf; }
    
      int new_node(int s, int le) {
        ++tot;
        st[tot] = s;
        len[tot] = le;
        return tot;
      }
    
      void extend(int x) {
        s[++n] = x;
        ++rem;
        for (int lst{1}; rem;) {
          while (rem > len[ch[now][s[n - rem + 1]]])
            rem -= len[now = ch[now][s[n - rem + 1]]];
          int &v{ch[now][s[n - rem + 1]]}, c{s[st[v] + rem - 1]};
          if (!v || x == c) {
            lst = link[lst] = now;
            if (!v)
              v = new_node(n, inf);
            else
              break;
          } else {
            int u{new_node(st[v], rem - 1)};
            ch[u][c] = v;
            ch[u][x] = new_node(n, inf);
            st[v] += rem - 1;
            len[v] -= rem - 1;
            lst = link[lst] = v = u;
          }
          if (now == 1)
            --rem;
          else
            now = link[now];
        }
      }
    } Tree;
    ```

## Applications

The path from any node in a suffix tree to the root is a non-empty substring of $S$, which is very useful when dealing with many string problems.

The DFS order of a suffix tree gives the suffix array. A subtree of the suffix tree corresponds to an interval in the suffix array. The longest common prefix of two suffixes in a suffix tree is the LCA of their corresponding leaf nodes. Therefore, conclusions regarding the height array of a suffix array can be understood as the LCA of several nodes in the tree being equal to the LCA of the nodes with the minimum and maximum DFS orders.

## Example Problems

### [Luogu P3804 [Template] Suffix Automaton (SAM)](https://www.luogu.com.cn/problem/P3804)

Problem Statement:

Given a string $S$ consisting only of lowercase letters.

Find the maximum value of the product of the length of a substring and its occurrence count, among all substrings of $S$ whose occurrence count is not $1$.

??? note "Solution"
    Build the implicit suffix tree with an appended termination character. Each path starting from the root in the tree constitutes a substring. The occurrence count of an explicit suffix is simply the number of leaf nodes in the subtree of the corresponding node. Implicit suffixes do not need to be considered because the occurrence count of an implicit suffix is equal to the occurrence count of the first explicit suffix node encountered when walking downwards, and it is strictly shorter than that explicit suffix. Therefore, traverse the entire tree, find the number of leaves in the subtree of each node and the path length from each node to the root. If the number of leaves is $>1$, update the answer. Complexity is $O(|S||\Sigma|)$.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <string>
    using namespace std;
    constexpr int N(1e6), M(2 * N), inf(1e7), RNG{26};

    struct SuffixTree {
      int ch[M + 5][RNG + 1], st[M + 5], len[M + 5], link[M + 5];
      int s[N + 5];
      int now{1}, rem{0}, n{0}, tot{1};

      SuffixTree() { len[0] = inf; }

      int new_node(int s, int le) {
        ++tot;
        st[tot] = s;
        len[tot] = le;
        return tot;
      }

      void extend(int x) {
        s[++n] = x;
        ++rem;
        for (int lst{1}; rem;) {
          while (rem > len[ch[now][s[n - rem + 1]]])
            rem -= len[now = ch[now][s[n - rem + 1]]];
          int &v{ch[now][s[n - rem + 1]]}, c{s[st[v] + rem - 1]};
          if (!v || x == c) {
            lst = link[lst] = now;
            if (!v)
              v = new_node(n, inf);
            else
              break;
          } else {
            int u{new_node(st[v], rem - 1)};
            ch[u][c] = v;
            ch[u][x] = new_node(n, inf);
            st[v] += rem - 1;
            len[v] -= rem - 1;
            lst = link[lst] = v = u;
          }
          if (now == 1)
            --rem;
          else
            now = link[now];
        }
      }

      pair<long long, int> search(int u, int dep = 0) {
        if (st[u] + len[u] >= n) return {0, 1};
        dep += len[u];
        long long ans{0};
        int ys{0};
        for (int i{0}; i <= RNG; ++i)
          if (ch[u][i]) {
            auto res = search(ch[u][i], dep);
            ans = max(ans, res.first);
            ys += res.second;
          }
        if (ys > 1) ans = max(ans, 1LL * dep * ys);
        return {ans, ys};
      }
    } T;

    string s;

    int main() {
      cin >> s;
      for (int i = 0; i < s.size(); ++i) T.extend(s[i] - 'a' + 1);
      T.extend(0);
      cout << T.search(1).first << endl;
      return 0;
    }
    ```

### [CF235C Cyclical Quest](https://codeforces.com/problemset/problem/235/C)

Problem Statement: Given a main string $S$ consisting of lowercase letters and $n$ query strings, find the total sum of occurrences of all cyclic shifts of each query string $x_i$ in the main string.

??? note "Solution"
    Build the implicit suffix tree with an appended termination character.
    
    Iterate over which cyclic shift we are currently on, recording how long of a prefix can be found in the tree.
    
    Repeat a process similar to Ukkonen's algorithm, recording the currently matched position $(now, rem)$. Each time, try to insert the next character. If successful, continue insertion; otherwise, break out of the loop.
    
    If a certain match of the current cyclic shift succeeds, and this cyclic shift has not appeared before, update the answer.
    
    Then, when switching to the next cyclic shift, we need to remove the leading character of the currently matched substring: this is equivalent to setting $now \to \operatorname{Link}(now)$. Of course, if $now = 1$, we can just set $rem \to rem - 1$.
    
    Complexity is $O(|S||\Sigma|+\sum|x_i|)$.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <string>
    using namespace std;
    constexpr int N(1e6);

    struct SuffixTree {
      static constexpr int N{2 * ::N}, RNG{26}, inf = 1e7;
      int ch[N + 5][RNG + 1];
      int st[N + 5], len[N + 5], link[N + 5], s[::N + 5];
      int now{1}, rem{0}, tot{1}, n{0};
      int cnt[N + 5], vis[N + 5];

      SuffixTree() { len[0] = inf; }

      void clear() {
        memset(ch, 0, sizeof ch);
        now = tot = 1;
        rem = n = 0;
      }

      int new_node(int s, int le) {
        ++tot;
        st[tot] = s;
        len[tot] = le;
        return tot;
      }

      void extend(int x) {
        s[++n] = x;
        ++rem;
        for (int lst{1}; rem;) {
          while (rem > len[ch[now][s[n - rem + 1]]])
            rem -= len[now = ch[now][s[n - rem + 1]]];
          int &v{ch[now][s[n - rem + 1]]}, c{s[st[v] + rem - 1]};
          if (!v || x == c) {
            lst = link[lst] = now;
            if (!v)
              v = new_node(n, inf);
            else
              break;
          } else {
            int u{new_node(st[v], rem - 1)};
            ch[u][c] = v;
            ch[u][x] = new_node(n, inf);
            st[v] += rem - 1;
            len[v] -= rem - 1;
            lst = link[lst] = v = u;
          }
          if (now == 1)
            --rem;
          else
            now = link[now];
        }
      }

      void init(int u) {
        if (len[u] > 1e6) return cnt[u] = 1, void();
        for (int i{0}; i <= RNG; ++i)
          if (ch[u][i]) init(ch[u][i]), cnt[u] += cnt[ch[u][i]];
      }

      long long test(const char *t, int m) {
        static int time{0};
        ++time;
        int now{1}, rem{0}, o{0};
        long long ans{0};
        for (int i{1}; i <= m; ++i) {
          while (o < i + m - 1) {
            while (rem >= len[ch[now][t[o - rem + 1]]])
              rem -= len[now = ch[now][t[o - rem + 1]]];
            int v{ch[now][t[o - rem + 1]]}, c{s[st[v] + rem]};
            if (v && c == t[o + 1]) {
              ++o;
              ++rem;
            } else {
              break;
            }
          }
          if (o == i + m - 1 && vis[ch[now][t[o - rem + 1]]] != time)
            ans += cnt[ch[now][t[o - rem + 1]]],
                vis[ch[now][t[o - rem + 1]]] = time;
          if (now == 1)
            --rem;
          else
            now = link[now];
        }
        return ans;
      }
    } T;

    string s;

    int main() {
      cin >> s;
      for (int i = 0; i < s.size(); ++i) T.extend(s[i] - 'a' + 1);
      T.extend(0);
      T.init(1);
      int pw;
      cin >> pw;
      while (pw--) {
        cin >> s;
        int n = s.size();
        for (auto &ch : s) ch += 1 - 'a';
        s = " " + s + s;
        cout << T.test(s.data(), n) << "\n";
      }
      return 0;
    }
    ```

## References

1. 2021 National Training Team Paper, "Construction of Suffix Trees" by Chenxin Dai.
2. [Cool Suffix Tree Magic - EternalAlexander's Blog](https://www.luogu.com.cn/blog/EternalAlexander/xuan-ku-hou-zhui-shu-mo-shu)
