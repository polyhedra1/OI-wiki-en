## Definition

A Trie, also known as a prefix tree or digital tree, is—as the name suggests—a tree-like data structure that resembles a dictionary.

## Overview

Let's start with a diagram:

![](./images/trie1.svg)

In this Trie, edges represent characters, and a path from the root node to a certain node represents a string. For example, $1\to4\to 8\to 12$ represents the string `caa`.

The structure of a Trie is very intuitive. We use $\delta(u,c)$ to denote the next node pointed to by character $c$ from node $u$, or equivalently, the node formed by appending a character $c$ to the string represented by node $u$. (The range of $c$ depends on the character set size and is not necessarily $0\sim 26$.)

Sometimes we need to mark which strings have been inserted into the Trie. When an insertion is completed, we simply mark the node that represents this string.

## Implementation

Here is a template encapsulated in a struct:

=== "C++"
    ```cpp
    struct trie {
      int nex[100000][26], cnt;
      bool exist[100000];  // Whether the string ending at this node exists
    
      void insert(char *s, int l) {  // Insert string
        int p = 0;
        for (int i = 0; i < l; i++) {
          int c = s[i] - 'a';
          if (!nex[p][c]) nex[p][c] = ++cnt;  // If not present, add node
          p = nex[p][c];
        }
        exist[p] = true;
      }
    
      bool find(char *s, int l) {  // Search string
        int p = 0;
        for (int i = 0; i < l; i++) {
          int c = s[i] - 'a';
          if (!nex[p][c]) return 0;
          p = nex[p][c];
        }
        return exist[p];
      }
    };
    ```

=== "Python"
    ```python
    class trie:
        def __init__(self):
            self.nex = [[0 for i in range(26)] for j in range(100000)]
            self.cnt = 0
            self.exist = [False] * 100000  # Whether the string ending at this node exists
    
        def insert(self, s):  # Insert string
            p = 0
            for i in s:
                c = ord(i) - ord("a")
                if not self.nex[p][c]:
                    self.cnt += 1
                    self.nex[p][c] = self.cnt  # If not present, add node
                p = self.nex[p][c]
            self.exist[p] = True
    
        def find(self, s):  # Search string
            p = 0
            for i in s:
                c = ord(i) - ord("a")
                if not self.nex[p][c]:
                    return False
                p = self.nex[p][c]
            return self.exist[p]
    ```

=== "Java"
    ```java
    public class Trie {
        int[][] tree = new int[10000][26];
        int cnt = 0;
        boolean[] end = new boolean[10000];
        
        public void insert(String word) {
            int p = 0;
            char[] chars = word.toCharArray();
            for (int i = 0; i < chars.length; i++) {
                int c = chars[i] - 'a';
                if (tree[p][c] == 0) {
                    tree[p][c] = ++cnt;
                }
                p = tree[p][c];
            }
            end[p] = true;
        }
        
        public boolean find(String word) {
            int p = 0;
            char[] chars = word.toCharArray();
            for (int i = 0; i < chars.length; i++) {
                int c = chars[i] - 'a';
                if (tree[p][c] == 0) {
                    return false;
                }
                p = tree[p][c];
            }
            return end[p];
        }
    }
    ```

## Applications

### String Search

The most basic application of a Trie is to check whether a string has appeared in the "dictionary".

???+ note "[And Then His Wrong Roll Call Began](https://www.luogu.com.cn/problem/P2580)"
    You are given $n$ name strings, followed by $m$ roll-call queries. For each query, you need to output one of three responses: "Name does not exist", "Called this name for the first time", or "Already called this name".
    
    $1\le n\le 10^4$, $1\le m\le 10^5$, and the length of all strings does not exceed $50$.
    
    ??? note "Solution"
        Build a Trie for all names. Then query the Trie to check if the string exists and whether it has been called before. Mark it as called upon the first successful query.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstdio>
        using namespace std;
        constexpr int N = 500010;

        char s[N];
        int n, m, ch[N][26], tag[N], tot = 1;

        int main() {
          scanf("%d", &n);

          for (int i = 1; i <= n; ++i) {
            scanf("%s", s + 1);
            int u = 1;
            for (int j = 1; s[j]; ++j) {
              int c = s[j] - 'a';
              // If the node's children do not have this character, add it and record its node index as ++tot
              if (!ch[u][c]) ch[u][c] = ++tot;
              u = ch[u][c];  // Search deeper
            }
            tag[u] = 1;  // Mark name as unvisited (1) for the node u corresponding to the last character
          }

          scanf("%d", &m);

          while (m--) {
            scanf("%s", s + 1);
            int u = 1;
            for (int j = 1; s[j]; ++j) {
              int c = s[j] - 'a';
              u = ch[u][c];
              if (!u) break;  // Absence of outgoing edge for the corresponding character indicates the name does not exist
            }
            if (tag[u] == 1) {
              tag[u] = 2;  // The name corresponding to the last character (node u) has already been visited
              puts("OK");
            } else if (tag[u] == 2)  // Already visited, duplicate access
              puts("REPEAT");
            else
              puts("WRONG");
          }

          return 0;
        }
        ```

### Aho-Corasick Automaton

A Trie is a fundamental component of an [Aho-Corasick Automaton](./ac-automaton.md).

### Maintaining XOR Extremes

By treating the binary representation of numbers as strings, we can build a Trie with a character set of $\{0,1\}$.

???+ note "[BZOJ1954 Longest XOR Path](https://hydro.ac/p/bzoj-P1954)"
    You are given a weighted tree, and you need to find a pair $(u, v)$ such that the XOR sum of edge weights on the path from $u$ to $v$ is maximized, and output this maximum value. The XOR sum here refers to the XOR sum of all edge weights on the path.
    
    The number of nodes does not exceed $10^5$, and edge weights are within $[0,2^{31})$.
    
    ??? note "Solution"
        Arbitrarily designate a root $root$, and let $T(u, v)$ denote the XOR sum of edge weights on the path between $u$ and $v$. Then $T(u,v)=T(root, u)\oplus T(root,v)$, because the portion above their [LCA](../graph/lca.md) is XORed twice and thus cancels out.
        
        If we insert all $T(root, u)$ into a Trie, we can quickly find the $T(root, v)$ that maximizes the XOR sum with any given $T(root, u)$:
        
        Starting from the root of the Trie, if we can move to a subtree whose current bit is different from the corresponding bit of $T(root, u)$, we move there; otherwise, we have no choice.
        
        Correctness of the greedy strategy: Moving this way ensures that the current bit becomes $1$; otherwise, it would become $0$. Since higher bits take precedence, we always try to maximize them first.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;

        constexpr int N = 100010;

        int head[N], nxt[N << 1], to[N << 1], weight[N << 1], cnt;
        int n, dis[N], ch[N << 5][2], tot = 1, ans;

        void insert(int x) {
          for (int i = 30, u = 1; i >= 0; --i) {
            int c = ((x >> i) & 1);  // Extract bits one by one downwards
            if (!ch[u][c]) ch[u][c] = ++tot;
            u = ch[u][c];
          }
        }

        void get(int x) {
          int res = 0;
          for (int i = 30, u = 1; i >= 0; --i) {
            int c = ((x >> i) & 1);
            if (ch[u][c ^ 1]) {  // If possible to move to a subtree with a different bit, move there
              u = ch[u][c ^ 1];
              res |= (1 << i);
            } else
              u = ch[u][c];
          }
          ans = max(ans, res);  // Update answer
        }

        void add(int u, int v, int w) {  // Add edge
          nxt[++cnt] = head[u];
          head[u] = cnt;
          to[cnt] = v;
          weight[cnt] = w;
        }

        void dfs(int u, int fa) {
          insert(dis[u]);
          get(dis[u]);
          for (int i = head[u]; i; i = nxt[i]) {  // Traverse child nodes
            int v = to[i];
            if (v == fa) continue;
            dis[v] = dis[u] ^ weight[i];
            dfs(v, u);
          }
        }

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n;

          for (int i = 1; i < n; ++i) {
            int u, v, w;
            cin >> u >> v >> w;
            add(u, v, w);  // Bidirectional edge
            add(v, u, w);
          }

          dfs(1, 0);

          cout << ans;
          return 0;
        }
        ```

### Maintaining XOR Sums

A 01-trie refers to a Trie with a character set of $\{0,1\}$. A 01-trie can be used to maintain the XOR sum of a set of numbers, supporting modifications (deletion + re-insertion), and global increment by one (i.e., incrementing all values maintained by `1`, which is essentially a special modification operation).

To maintain XOR sums, the Trie must be built from the lowest bit to the highest bit according to the values.

**A Convention**: In this text, **upward** from the current node refers to the path from the current node to the root, and **downward** from the current node refers to the subtree rooted at the current node.

#### Insertion & Deletion

To maintain XOR sums, we **only** need to know the **parity** of the counts of `0` and `1` at a certain bit. In other words, for the number `1`, the digit at a specific bit is `1` if and only if the count of `1`s at this bit is odd. Please keep this sentence in mind: if we are only maintaining the XOR sum, we only need to know the quantity of `1`s at each bit, not the exact set of numbers currently in the Trie.

For each node, we need to record the following three quantities:

- `ch[o][0/1]` represents the two children of node `o`. `ch[o][0]` points to the child where the next bit is `0`, and similarly `ch[o][1]` points to the child where the next bit is `1`.
- `w[o]` represents the count (weight) of values along the edge from node `o` to its parent. Every time a number `x` is inserted, the weights along its binary decomposition path in the Trie are incremented by `1`.
- `xorv[o]` represents the XOR sum maintained by the subtree rooted at `o`.

The code to maintain the nodes is shown below.

```cpp
void maintain(int o) {
  w[o] = xorv[o] = 0;
  if (ch[o][0]) {
    w[o] += w[ch[o][0]];
    xorv[o] ^= xorv[ch[o][0]] << 1;
  }
  if (ch[o][1]) {
    w[o] += w[ch[o][1]];
    xorv[o] ^= (xorv[ch[o][1]] << 1) | (w[ch[o][1]] & 1);
  }
  // w[o] = w[o] & 1;
  // Only parity is needed, specific values are unnecessary. This sentence can be omitted since only parity was used above.
}
```

The code for insertion and deletion is very similar.

Things to note:

- Here `MAXH` denotes the depth of the Trie, which forces the distance from every leaf node to the root to be `MAXH`. For smaller values, we might not always need to build a Trie this deep (for example, if inserting the number `4`, its binary decomposition is `100`, so we only need to insert the three bits `001` starting from the root), but we force the insertion of `MAXH` bits. The purpose of this is to make it easier to handle carries during a global `+1` operation. For example, if the original number is `3` (`11`), incrementing it makes it `4` (`100`); if we had only inserted `2` bits when inserting `3`, the carry would be lost.

- For insertion and deletion, we only need to modify `w[]` at the leaf nodes and maintain it all the way back up during backtracking.

???+ note "Implementation"
    ```cpp
    namespace trie {
    constexpr int MAXH = 21;
    int ch[_ * (MAXH + 1)][2], w[_ * (MAXH + 1)], xorv[_ * (MAXH + 1)];
    int tot = 0;
    
    int mknode() {
      ++tot;
      ch[tot][1] = ch[tot][0] = w[tot] = xorv[tot] = 0;
      return tot;
    }
    
    void maintain(int o) {
      w[o] = xorv[o] = 0;
      if (ch[o][0]) {
        w[o] += w[ch[o][0]];
        xorv[o] ^= xorv[ch[o][0]] << 1;
      }
      if (ch[o][1]) {
        w[o] += w[ch[o][1]];
        xorv[o] ^= (xorv[ch[o][1]] << 1) | (w[ch[o][1]] & 1);
      }
      w[o] = w[o] & 1;
    }
    
    void insert(int &o, int x, int dp) {
      if (!o) o = mknode();
      if (dp > MAXH) return (void)(w[o]++);
      insert(ch[o][x & 1], x >> 1, dp + 1);
      maintain(o);
    }
    
    void erase(int o, int x, int dp) {
      if (dp > 20) return (void)(w[o]--);
      erase(ch[o][x & 1], x >> 1, dp + 1);
      maintain(o);
    }
    }  // namespace trie
    ```

#### Global Increment by One

Global increment by one means adding `1` to all values stored in this Trie.

Formally, suppose the values maintained in the Trie are $V_1, V_2, V_3 \dots V_n$. After a global increment by one, the values should become $V_1+1, V_2+1, V_3+1 \dots V_n+1$.

```cpp
void addall(int o) {
  swap(ch[o][0], ch[o][1]);
  if (ch[o][0]) addall(ch[o][0]);
  maintain(o);
}
```

##### Process

Let's think about how `+1` operates in binary.

We just need to scan from the lowest bit to the highest bit to find the first occurrence of `0`, change it to `1`, and then change all subsequent `1`s behind this position to `0`.

Here are a few examples to get a feel for it (numbers in parentheses indicate their decimal equivalents):

 1000(8) + 1 = 1001(9);
 10011(19) + 1 = 10100(20);
 11111(31) + 1 = 100000(32);
 10101(21) + 1 = 10110(22);
 100000000111111(16447) + 1 = 100000001000000(16448);

Corresponding to operations on the Trie, this actually means swapping its left and right children, and recursively following the **newly swapped** `0`-edge downwards.

Let's review the definition of `w[o]`: `w[o]` refers to the number of values (weight) along the edge from node `o` to its parent.

Does this definition feel a bit unusual? Storing the edge weights from a parent node to its two children might feel closer to convention. However, here, when swapping left and right children, storing the weight from the child node to its parent makes the implementation significantly more convenient.

### 01-Trie Merging

This refers to merging two of the aforementioned 01-tries while simultaneously merging the maintained information.

Articles about Trie merging are relatively scarce, but the core idea of merging Tries is very similar to merging Segment Trees. You can search for "Segment Tree Merging" to learn how Trie merging works.

Actually, Trie merging is very simple. We just consider having an `int merge(int a, int b)` function. This function takes the node IDs of two nodes from two Tries at the same relative position, merges them, and returns the ID of the merged node.

#### Process

How should we implement this?

There are three cases:

- If `a` does not have a node at this position, the newly merged node is `b`.
- If `b` does not have a node at this position, the newly merged node is `a`.
- If both `a` and `b` exist, we merge the information of `b` into `a`, making the newly merged node `a`, and then recursively process the left and right children of `a`.

 **Tip**: If the required merge is to combine `a` and `b` into a brand new tree, you can create a new node and merge into it. The code implementation here simply merges `b`'s information directly into `a`.

#### Implementation

```cpp
int merge(int a, int b) {
  if (!a) return b;  // If a does not have a node at this position, return b
  if (!b) return a;  // If b does not have a node at this position, return a
  /*
    If both `a` and `b` exist,
    merge `b`'s information into `a`.
  */
  w[a] = w[a] + w[b];
  xorv[a] ^= xorv[b];
  /* Do not use maintain(),
    maintain() merges information of a's two children,
    whereas here we need to merge information between nodes a and b
   */
  ch[a][0] = merge(ch[a][0], ch[b][0]);
  ch[a][1] = merge(ch[a][1], ch[b][1]);
  return a;
}
```

In fact, any Trie can be merged. In other words, Trie merging is not limited to 01-tries.

???+ note "[[luogu-P6018] [Ynoi2010] Fusion tree](https://www.luogu.com.cn/problem/P6018)"
    You are given a tree with $n$ nodes, where each node has a weight. There are $m$ operations.
    You need to support the following operations:
    
    - Increment the weights of all nodes at a distance of $1$ from a given node $x$ by $1$. The distance between two points on a tree is defined as the number of edges on the shortest path from one point to the other.
    
    - Decrease the weight at node $x$ by $v$.
    
    - Query the XOR sum of the weights of all nodes at a distance of $1$ from a given node $x$.
    For $100\%$ of the data, $1\le n \le 5\times 10^5$, $1\le m \le 5\times 10^5$, $0\le a_i \le 10^5$, $1 \le x \le n$, $opt\in\{1,2,3\}$.
    It is guaranteed that the weight of each node is non-negative at any time.
    
    ??? note "Solution"
        Build a Trie at each node to maintain the weights of its children. The Trie should support global increment by one.
        We can use lazy tags set at each node to track the increase in children's weights.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        using namespace std;
        constexpr int _ = 5e5 + 10;

        namespace trie {
        constexpr int _n = _ * 25;
        int rt[_];
        int ch[_n][2];
        int w[_n];  // `w[o]` refers to the count of values (weight) on the edge from node `o` to its parent.
        int xorv[_n];
        int tot = 0;

        void maintain(int o) {  // Maintain w array and xorv (xor of weights) array
          w[o] = xorv[o] = 0;
          if (ch[o][0]) {
            w[o] += w[ch[o][0]];
            xorv[o] ^= xorv[ch[o][0]] << 1;
          }
          if (ch[o][1]) {
            w[o] += w[ch[o][1]];
            xorv[o] ^= (xorv[ch[o][1]] << 1) | (w[ch[o][1]] & 1);
          }
        }

        int mknode() {  // Create a new node
          ++tot;
          ch[tot][0] = ch[tot][1] = 0;
          w[tot] = 0;
          return tot;
        }

        void insert(int &o, int x, int dp) {  // x is weight, dp is depth
          if (!o) o = mknode();
          if (dp > 20) return (void)(w[o]++);
          insert(ch[o][x & 1], x >> 1, dp + 1);
          maintain(o);
        }

        void erase(int o, int x, int dp) {
          if (dp > 20) return (void)(w[o]--);
          erase(ch[o][x & 1], x >> 1, dp + 1);
          maintain(o);
        }

        void addall(int o) {  // Incrementing all nodes by 1 swaps ch[o][1] and ch[o][0] for all nodes
          swap(ch[o][1], ch[o][0]);
          if (ch[o][0]) addall(ch[o][0]);
          maintain(o);
        }
        }  // namespace trie

        int head[_];

        struct edges {
          int node;
          int nxt;
        } edge[_ << 1];

        int tot = 0;

        void add(int u, int v) {
          edge[++tot].nxt = head[u];
          head[u] = tot;
          edge[tot].node = v;
        }

        int n, m;
        int rt;
        int lztar[_];
        int fa[_];

        void dfs0(int o, int f) {  // Get fa array
          fa[o] = f;
          for (int i = head[o]; i; i = edge[i].nxt) {  // Traverse child nodes
            int node = edge[i].node;
            if (node == f) continue;
            dfs0(node, o);
          }
        }

        int V[_];

        // Weight function
        int get(int x) { return (fa[x] == -1 ? 0 : lztar[fa[x]]) + V[x]; }

        int main() {
          cin >> n >> m;
          for (int i = 1; i < n; i++) {
            int u, v;
            cin >> u >> v;
            add(u, v);  // Add bidirectional edge
            add(rt = v, u);
          }
          dfs0(rt, -1);  // rt is a random point
          for (int i = 1; i <= n; i++) {
            cin >> V[i];
            if (fa[i] != -1) trie::insert(trie::rt[fa[i]], V[i], 0);
          }
          while (m--) {
            int opt, x;
            cin >> opt >> x;
            if (opt == 1) {
              lztar[x]++;
              if (x != rt) {
                if (fa[fa[x]] != -1) trie::erase(trie::rt[fa[fa[x]]], get(fa[x]), 0);
                V[fa[x]]++;
                if (fa[fa[x]] != -1)
                  trie::insert(trie::rt[fa[fa[x]]], get(fa[x]), 0);  // Re-insert
              }
              trie::addall(trie::rt[x]);  // Increment all nodes by 1
            } else if (opt == 2) {
              int v;
              cin >> v;
              if (x != rt) trie::erase(trie::rt[fa[x]], get(x), 0);
              V[x] -= v;
              if (x != rt) trie::insert(trie::rt[fa[x]], get(x), 0);  // Re-insert
            } else {
              int res = 0;
              res = trie::xorv[trie::rt[x]];
              res ^= get(fa[x]);
              cout << res << '\n';
            }
          }
          return 0;
        }
        ```

???+ note "[[luogu-P6623] [Provincial Selection Joint Exam 2020 Volume A] Tree](https://www.luogu.com.cn/problem/P6623)"
    Given a rooted tree $T$ with $n$ nodes, numbered from $1$ with node $1$ as the root, each node has a positive integer weight $v_i$.
    Let the nodes in the subtree of node $x$ (including $x$ itself) be $c_1, c_2, \dots, c_k$. Define the value of $x$ as: 
    $val(x)=(v_{c_1}+d(c_1,x)) \oplus (v_{c_2}+d(c_2,x)) \oplus \cdots \oplus (v_{c_k}+d(c_k, x))$ where $d(x,y)$ 
    represents the number of edges on the unique simple path between node $x$ and node $y$ on the tree, and $d(x,x) = 0$. $\oplus$ denotes the XOR operation.
    Please calculate the result of $\sum\limits_{i=1}^n val(i)$.
    
    ??? note "Solution"
        Consider the contribution of each node to all of its ancestors.
        Build a Trie for each node, initially storing only that node's weight. Then bottom-up merge the Tries of all child nodes, perform a global increment by one, and aggregate the answer once completed.
    
    ??? note "Reference Code"
        ```cpp
        constexpr int _ = 526010;
        int n;
        int V[_];
        int debug = 0;
        
        namespace trie {
        constexpr int MAXH = 21;
        int ch[_ * (MAXH + 1)][2], w[_ * (MAXH + 1)], xorv[_ * (MAXH + 1)];
        int tot = 0;
        
        int mknode() {
          ++tot;
          ch[tot][1] = ch[tot][0] = w[tot] = xorv[tot] = 0;
          return tot;
        }
        
        void maintain(int o) {
          w[o] = xorv[o] = 0;
          if (ch[o][0]) {
            w[o] += w[ch[o][0]];
            xorv[o] ^= xorv[ch[o][0]] << 1;
          }
          if (ch[o][1]) {
            w[o] += w[ch[o][1]];
            xorv[o] ^= (xorv[ch[o][1]] << 1) | (w[ch[o][1]] & 1);
          }
          w[o] = w[o] & 1;
        }
        
        void insert(int &o, int x, int dp) {
          if (!o) o = mknode();
          if (dp > MAXH) return (void)(w[o]++);
          insert(ch[o][x & 1], x >> 1, dp + 1);
          maintain(o);
        }
        
        int merge(int a, int b) {
          if (!a) return b;
          if (!b) return a;
          w[a] = w[a] + w[b];
          xorv[a] ^= xorv[b];
          ch[a][0] = merge(ch[a][0], ch[b][0]);
          ch[a][1] = merge(ch[a][1], ch[b][1]);
          return a;
        }
        
        void addall(int o) {
          swap(ch[o][0], ch[o][1]);
          if (ch[o][0]) addall(ch[o][0]);
          maintain(o);
        }
        }  // namespace trie
        
        int rt[_];
        long long Ans = 0;
        vector<int> E[_];
        
        void dfs0(int o) {
          for (int i = 0; i < E[o].size(); i++) {
            int node = E[o][i];
            dfs0(node);
            rt[o] = trie::merge(rt[o], rt[node]);
          }
          trie::addall(rt[o]);
          trie::insert(rt[o], V[o], 0);
          Ans += trie::xorv[rt[o]];
        }
        
        int main() {
          n = read();
          for (int i = 1; i <= n; i++) V[i] = read();
          for (int i = 2; i <= n; i++) E[read()].push_back(i);
          dfs0(1);
          printf("%lld", Ans);
          return 0;
        }
        ```

### Persistent Trie

See [Persistent Trie](../ds/persistent-trie.md).
