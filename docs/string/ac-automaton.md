author: Ir1d, Tiphereth-A, sshwy, ksyx, Marcythm, orzAtalod, Xeonacid, Enter-tainer, GavinZhengOI, Henry-ZHR, iamtwz, 383494, abc1763613206, aofall, Chrogeek, CoelacanthusHex, Dafenghh, DanJoshua, Gesrua, kenlig, lyccrius, Menci, opsiff, ouuan, partychicken, Persdre, Ruakker, shuzhouliu, StudyingFather, szdytom, XuYueming520, ZXyaang, alphagocc, c-forrest, Early0v0, GoodCoder666, HeRaNO, liangbob2023, qq2964, r-value, rickyxrc, Rickyxrc, shawlleyw, Unnamed2964, zica87, ZnPdCo, sun2snow

## Overview

The Aho–Corasick (AC) Automaton is an automaton **built on the structure of a Trie**, combined **with the ideas of KMP**, used to solve tasks such as multi-pattern matching.

An AC Automaton is essentially an automaton on a Trie.

Before reading this article, please read [KMP](./kmp.md) and [Trie](./trie.md).

## Explanation

Simply put, building an AC Automaton consists of two steps:

1.  Basic Trie Structure: Construct a Trie containing all the pattern strings;
2.  KMP Ideas: Construct failure pointers for all nodes in the Trie.

Once built, it can be used for multi-pattern matching.

## Trie Construction

Initially, an AC Automaton inserts several pattern strings into a Trie, and then builds the AC Automaton on the Trie. This Trie is an ordinary Trie, which can be constructed using the standard Trie building method.

Note that a node in the Trie represents a prefix of some pattern string. We also refer to it as a state later on. A node represents a state, and the edges of the Trie represent state transitions.

Formally, given several pattern strings $s_1, s_2, \cdots, s_n$ to construct a Trie, let the set of all its states be denoted as $Q$.

## Failure Pointers

The AC Automaton uses a `fail` pointer to assist in multi-pattern matching.

The `fail` pointer of state $u$ points to another state $v$, where $v \in Q$, and $v$ is the longest suffix of $u$ (i.e., among several suffix states, the longest one is chosen as the `fail` pointer).

Compared with the `next` pointer in [KMP](./kmp.md):

1.  Similarities: Both are pointers used for jumping when a mismatch occurs.
2.  Differences: The `next` pointer finds the longest Border (i.e., the longest identical prefix and suffix), whereas the `fail` pointer points to the longest suffix among the prefixes of all pattern strings that matches the current state.

Because KMP only matches a single pattern string, whereas an AC Automaton matches multiple pattern strings, it is possible that the node pointed to by the `fail` pointer corresponds to another pattern string, and the two have different prefixes.

In summary, the failure pointer of an AC Automaton points to the longest suffix state of the current state.

Note: When matching, an AC Automaton can match multiple pattern strings at the same position.

### Building Pointers

Below is the **basic idea** of building `fail` pointers:

Building `fail` pointers can be modeled after the idea of constructing `next` pointers in KMP.

Consider the current node $u$ in the Trie, whose parent node is $p$. Node $p$ points to $u$ via an edge with character $c$, i.e., $\operatorname{trie}(p, c)=u$. Assume that the `fail` pointers of all nodes with a depth less than $u$ have already been found.

1.  If $\operatorname{trie}(\operatorname{fail}(p), c)$ exists: Then let the `fail` pointer of $u$ point to $\operatorname{trie}(\operatorname{fail}(p), c)$. This is equivalent to appending a character $c$ after $p$ and $\operatorname{fail}(p)$, corresponding to $u$ and $\operatorname{fail}(u)$ respectively;
2.  If $\operatorname{trie}(\operatorname{fail}(p), c)$ does not exist: Then we continue to find $\operatorname{trie}(\operatorname{fail}(\operatorname{fail}(p)), c)$. Repeat the checking process by continuously jumping along the `fail` pointers all the way up to the root node;
3.  If it still does not exist, let the `fail` pointer point to the root node.

This completes the construction of $\operatorname{fail}(u)$.

### Example

Below is an animation demonstrating the process of building `fail` pointers for the Trie formed by the strings $\mathtt{i}$, $\mathtt{he}$, $\mathtt{his}$, $\mathtt{she}$, and $\mathtt{hers}$:

1.  Yellow node: Current node $u$.
2.  Green nodes: Nodes that have already been traversed via BFS.
3.  Orange edges: `fail` pointers.
4.  Red edges: The `fail` pointer currently being computed.

![](./images/ac-automaton-build-fail.svg)

Let's focus on the construction of the `fail` pointer for node $6$:

![](./images/ac-automaton1.svg)

Find the parent of $6$, which is $5$, with $\operatorname{fail}(5)=10$. However, node $10$ has no outgoing edge for the letter $\mathtt{s}$; continue jumping to the `fail` pointer of $10$, $\operatorname{fail}(10)=0$. We find that node $0$ has an outgoing edge for the letter $\mathtt{s}$ pointing to node $7$; thus $\operatorname{fail}(6)=7$.

The following figure shows the state after construction is complete:

![](./images/ac-automaton4.svg)

## Trie and Trie Graph

Focus on the `build` function. This function has two goals: one is to build the `fail` pointers, and the other is to build the automaton. The related variables are defined as follows:

1.  `tr[u].son[c]`: Can be understood in two ways. We can simply understand it as an edge on the Trie, i.e., $\operatorname{trie}(u, c)$; or we can understand it as the state (node) reached by appending character $c$ after state (node) $u$, i.e., a state transition function $\operatorname{trans}(u, c)$. For convenience, we will use the second interpretation in the following text.
2.  Queue `q`: Used for BFS traversal of the Trie.
3.  `tr[u].fail`: The `fail` pointer of node $u$.

???+ note "Implementation"
    === "C++"
        ```cpp
        void build() {
          queue<int> q;
          for (int i = 0; i < 26; i++)
            if (tr[0].son[i]) q.push(tr[0].son[i]);
          while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int i = 0; i < 26; i++) {
              if (tr[u].son[i]) {
                tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];
                q.push(tr[u].son[i]);
              } else
                tr[u].son[i] = tr[tr[u].fail].son[i];
            }
          }
        }
        ```
    
    === "Python"
        ```python
        from collections import deque
        
        
        def build():
            q = deque()
            for i in range(0, 26):
                if tr[0][i] != 0:
                    q.append(tr[0][i])
            while q:
                u = q.popleft()
                for i in range(0, 26):
                    if tr[u][i] != 0:
                        fail[tr[u][i]] = tr[fail[u]][i]
                        q.append(tr[u][i])
                    else:
                        tr[u][i] = tr[fail[u]][i]
        ```

### Explanation

The `build` function pushes nodes into the queue in BFS order and computes their `fail` pointers sequentially. The root node of the Trie here is $0$, and we push the children of the root node into the queue one by one. If we were to push the root node itself into the queue, during the first BFS step, the root node's children's `fail` pointers would be marked as the root node itself. Therefore, we push the children of the root node into the queue individually instead of pushing the root node.

Then the BFS begins: each time, we pop the front node $u$ from the queue ($\operatorname{fail}(u)$ has already been computed during previous BFS steps), and then iterate over the alphabet (here $0 \sim 25$, corresponding to $\mathtt{a} \sim \mathtt{z}$, i.e., the various child nodes of $u$):

1.  If $\operatorname{trans}(u, c)$ exists, we assign the `fail` pointer of $\operatorname{trans}(u, c)$ to $\operatorname{trans}(\operatorname{fail}(u), c)$. According to our previous description, we should use a `while` loop to continuously jump along `fail` pointers and check if a node corresponding to character $c$ exists before assigning, but here this code is simplified through special handling, which will be explained below;
2.  Otherwise, make $\operatorname{trans}(u, c)$ point to the state $\operatorname{trans}(\operatorname{fail}(u), c)$.

The handling here is that we modify the Trie structure using the `else` statement, linking non-existent Trie states to the corresponding states of the failure pointers. In the original Trie, each node represents a string $S$, which is a prefix of some pattern string. After modifying the Trie structure, although many transition relations are added, the string represented by each node (state) remains unchanged.

$\operatorname{trans}(S, c)$ is equivalent to appending a character $c$ after $S$ to become another state $S'$. If $S'$ exists, it means a prefix of some pattern string is $S'$; otherwise, we make $\operatorname{trans}(S, c)$ point to $\operatorname{trans}(\operatorname{fail}(S), c)$. Since the string corresponding to $\operatorname{fail}(S)$ is a suffix of $S$, the string corresponding to $\operatorname{trans}(\operatorname{fail}(S), c)$ is also a suffix of $S'$.

In other words, when jumping on a Trie, we only jump from $S$ to $S'$, which is equivalent to matching an $S'$; but when jumping on an AC Automaton, we jump from $S$ to a suffix of $S'$. That is to say, we match a character $c$ and then discard some prefix of $S$. Discarding prefixes is obviously valid for matching. At the same time, if the text string can match $S$, it can obviously also match suffixes of $S$, so the `fail` pointer also serves to discard prefixes. The so-called `fail` pointer is actually a set of suffixes of $S$.

The child array `son` of Trie nodes has another simpler interpretation: if a mismatch occurs at position $u$, we will jump to the position of $\operatorname{fail}(u)$. Note that this may cause us to traverse along the `fail` array multiple times before reaching the next matching position. Therefore, we can use `son` to directly record the next matching position, which guarantees the time complexity of the program.

This modification to the Trie structure makes matching transitions more complete. At the same time, it compresses the path of `fail` pointer jumps, turning what would have required many `fail` jumps into a single jump.

### Process

Below is an animation demonstrating the construction process:

![](./images/ac-automaton-build-transitions.svg)

1.  Blue nodes: Node $u$ visited by BFS.
2.  Blue edges: Edges created by the AC Automaton modifying the Trie structure at the current node.
3.  Black edges: Edges created by the AC Automaton modifying the Trie structure.
4.  Red edges: The `fail` pointer computed for the current node.
5.  Yellow edges: `fail` pointers.
6.  Gray edges: Trie edges.

As we can see, the interlaced black edges turn the Trie into a **Trie Graph**. Black edges pointing to the root node are omitted from the graph (otherwise it would be too cluttered). Let's focus on the situation when node $5$ is visited. We compute the `fail` pointer for $\operatorname{trans}(5, \mathtt{s})=6$:

![](./images/ac-automaton2.svg)

The original strategy was to find the `fail` pointer, so we jumped to $\operatorname{fail}(5)=10$ and found no Trie edge outgoing from $\mathtt{s}$, so we jumped to $\operatorname{fail}(10)=0$, and found $\operatorname{trie}(0, \mathtt{s})=7$, so $\operatorname{fail}(6)=7$. But with black and blue edges, after jumping to $\operatorname{fail}(5)=10$, we can directly walk $\operatorname{trans}(10, \mathtt{s})=7$ to arrive at node $7$.

This is the two things that `build` accomplishes: building `fail` pointers and constructing the Trie graph. The Trie graph also plays a crucial role during queries.

## Multi-Pattern Matching

Next, let's analyze the matching function `query`:

???+ note "Implementation"
    === "C++"
        ```cpp
        int query(const char t[]) {
          int u = 0, res = 0;
          for (int i = 1; t[i]; i++) {
            u = tr[u].son[t[i] - 'a'];
            for (int j = u; j && tr[j].cnt != -1; j = tr[j].fail) {
              res += tr[j].cnt, tr[j].cnt = -1;
            }
          }
          return res;
        }
        ```
    
    === "Python"
        ```python
        def query(t: str) -> int:
            u, res = 0, 0
            for c in t:
                u = tr[u][ord(c) - ord("a")]
                j = u
                while j and e[j] != -1:
                    res += e[j]
                    e[j] = -1
                    j = fail[j]
            return res
        ```

### Explanation

Here $u$ acts as the currently matched node on the Trie, and `res` is the returned answer. The loop iterates through the text string, and $u$ tracks the current character on the Trie. It uses `fail` pointers to find all matching pattern strings and accumulates them into the answer. Then it clears the occurrence count of the matched strings so that the same string is not counted repeatedly. As analyzed above, the structure of the Trie is actually a `trans` function. Once this function is built, when matching strings, we discard some prefixes to achieve the minimum required matching. The `fail` pointer points to more matching states. Finally, here is a diagram. For the automaton we just had:

![](./images/ac-automaton3.svg)

We start attempting to match $\mathtt{ushersheishis}$ from the root node, and $p$ will change as follows:

![](./images/ac-automaton-match.svg)

1.  Red node: Node $p$.
2.  Pink arrows: $p$'s jumps on the automaton.
3.  Blue edges: Successfully matched pattern strings.
4.  Blue nodes: Nodes (states) visited when jumping along `fail` pointers.

## Efficiency Optimization

For the problem, please refer to Luogu [P5357 [Template] AC Automaton](https://www.luogu.com.cn/problem/P5357).

Because in our AC Automaton, every match continuously jumps along `fail` edges to find all matches, this efficiency is relatively low and will time out on certain problems.

So how can we optimize it? First, we need to understand a property of `fail` pointers: in an AC Automaton, if only `fail` edges are retained, the remaining graph is guaranteed to be a tree.

This is obvious because `fail` pointers do not form cycles, and their depths are strictly lower, which proves the claim.

Thus, matching in an AC Automaton can be transformed into a subtree summation problem on the `fail` tree. We just need to optimize this part.

Two approaches are provided here.

### Topological Sort Optimization

Observing that time is mainly wasted on repeatedly jumping `fail` pointers, if we can pre-record them and sum them up all at once, efficiency will be optimized.

Therefore, following the `fail` tree, we perform an inward-directed tree topological sort to find the occurrence counts of all pattern strings at once.

Based on the original implementation, the `build` function adds in-degree counting to prepare for topological sort.

???+ note "Construction"
    ```cpp
    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) q.push(tr[0].son[i]);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];
            tr[tr[tr[u].fail].son[i]].du++;  // In-degree count
            q.push(tr[u].son[i]);
          } else
            tr[u].son[i] = tr[tr[u].fail].son[i];
        }
      }
    }
    ```

During queries, we simply mark the `ans` of the found nodes, and finally use topological sort to compute the answers.

???+ note "Query"
    ```cpp
    void query(const char t[]) {
      int u = 0;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];
        tr[u].ans++;
      }
    }
    
    void topu() {
      queue<int> q;
      for (int i = 0; i <= tot; i++)
        if (tr[i].du == 0) q.push(i);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        ans[tr[u].idx] = tr[u].ans;
        int v = tr[u].fail;
        tr[v].ans += tr[u].ans;
        if (!--tr[v].du) q.push(v);
      }
    }
    ```

Finally, the main function:

???+ note "Main Function"
    ```cpp
    int main() {
      // do_something();
      AC::build();
      scanf("%s", s + 1);
      AC::query(s);
      AC::topu();
      for (int i = 1; i <= n; i++) printf("%d\n", AC::ans[idx[i]]);
      // do_another_thing();
    }
    ```

??? note "Template Problem [Luogu P5357 [Template] AC Automaton](https://www.luogu.com.cn/problem/P5357) Topological Sort Optimization Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    using namespace std;

    constexpr int N = 2e5 + 6;
    constexpr int LEN = 2e6 + 6;
    constexpr int SIZE = 2e5 + 6;

    int n;

    namespace AC {
    struct Node {
      int son[26];  // Child node
      int ans;      // Match count
      int fail;     // Fail pointer
      int du;       // In-degree
      int idx;

      void init() {  // Node initialization
        memset(son, 0, sizeof(son));
        ans = fail = idx = 0;
      }
    } tr[SIZE];

    int tot;  // Total number of nodes
    int ans[N], pidx;

    void init() {
      tot = pidx = 0;
      tr[0].init();
    }

    void insert(char s[], int &idx) {
      int u = 0;
      for (int i = 1; s[i]; i++) {
        int &son = tr[u].son[s[i] - 'a'];  // Reference to the next child node
        if (!son) son = ++tot, tr[son].init();  // Insert a new node if it does not exist and initialize
        u = son;                                // Continue from the next node
      }
      // Since duplicate pattern strings may appear, map identical ones to the same ID
      if (!tr[u].idx) tr[u].idx = ++pidx;  // First occurrence, assign new ID
      idx = tr[u].idx;  // The ID of this pattern string corresponds to the ID of this node
    }

    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) q.push(tr[0].son[i]);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {                               // Corresponding child node exists
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];  // Only need to jump the fail pointer once
            tr[tr[tr[u].fail].son[i]].du++;                 // In-degree count
            q.push(tr[u].son[i]);                           // And add to the queue
          } else
            tr[u].son[i] =
                tr[tr[u].fail]
                    .son[i];  // Link non-existent Trie states to the corresponding states of the fail pointer
        }
      }
    }

    void query(char t[]) {
      int u = 0;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];  // Transition
        tr[u].ans++;
      }
    }

    void topu() {
      queue<int> q;
      for (int i = 0; i <= tot; i++)
        if (tr[i].du == 0) q.push(i);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        ans[tr[u].idx] = tr[u].ans;
        int v = tr[u].fail;
        tr[v].ans += tr[u].ans;
        if (!--tr[v].du) q.push(v);
      }
    }
    }  // namespace AC

    char s[LEN];
    int idx[N];

    int main() {
      AC::init();
      scanf("%d", &n);
      for (int i = 1; i <= n; i++) {
        scanf("%s", s + 1);
        AC::insert(s, idx[i]);
        AC::ans[i] = 0;
      }
      AC::build();
      scanf("%s", s + 1);
      AC::query(s);
      AC::topu();
      for (int i = 1; i <= n; i++) {
        printf("%d\n", AC::ans[idx[i]]);
      }
      return 0;
    }
    ```

### DFS Optimization

This is close to the idea of topological sort, but we use DFS instead of topological sort. In fact, these two methods are essentially the same: both compute subtree sums on the `fail` tree.

For the complete code, please refer to Summary Template 3.

## DP on AC Automaton

This section will use [P2292 [HNOI2004] L Language](https://www.luogu.com.cn/problem/P2292) as an example problem.

A naive idea is easy to come up with: build an AC Automaton, transition on the AC Automaton for all substrings of `fail` pointers, and finally take the maximum value to get the answer.

The main code is as follows. If you are not familiar with the type definitions in the code, you can check the complete code at the end:

???+ note "Main Code for Query Section"
    ```cpp
    int query(const char t[]) {
      int u = 0, len = strlen(t + 1);
      for (int i = 1; i <= len; i++) dp[i] = 0;
      for (int i = 1; i <= len; i++) {
        u = tr[u].son[t[i] - 'a'];
        for (int j = u; j; j = tr[j].fail) {
          if (tr[j].idx && (dp[i - tr[j].depth] || i - tr[j].depth == 0)) {
            dp[i] = dp[i - tr[j].depth] + tr[j].depth;
          }
        }
      }
      int ans = 0;
      for (int i = 1; i <= len; i++) ans = std::max(ans, dp[i]);
      return ans;
    }
    ```

However, the complexity of this approach is not linear (because it needs to jump the `fail` pointer of each node), which will time out in the second subtask, so optimization is required.

The lengths of all words are at most $20$, and we can use this property for bitmask DP optimization.

The current time bottleneck is mainly in the step of jumping `fail` pointers. If we can optimize it to $O(1)$, we can guarantee solving the entire problem in strictly linear time.

We can store the possible lengths of substrings among the first $20$ characters, compress them into a state, and store them in each child node.

Thus, `build` can be written as follows:

???+ note "Building Failure Pointers"
    ```cpp
    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) {
          q.push(tr[0].son[i]);
          tr[tr[0].son[i]].depth = 1;
        }
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        int v = tr[u].fail;
        // State updates go here
        tr[u].stat = tr[v].stat;
        if (tr[u].idx) tr[u].stat |= 1 << tr[u].depth;
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];
            tr[tr[u].son[i]].depth = tr[u].depth + 1;  // Record depth
            q.push(tr[u].son[i]);
          } else
            tr[u].son[i] = tr[tr[u].fail].son[i];
        }
      }
    }
    ```

Then during queries, we can remove the loop that jumps `fail` pointers, simplifying the code as follows:

???+ note "Query"
    ```cpp
    int query(const char t[]) {
      int u = 0, mx = 0;
      unsigned st = 1;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];
        st <<= 1;  // Jumping down one level increases the length of each position by 1
        if (tr[u].stat & st) st |= 1, mx = i;
      }
      return mx;
    }
    ```

Our `tr[u].stat` maintains the set of lengths along the entire `fail` chain starting from node $u$ (since the length set is less than $32$, it fits in an integer), while `st` maintains the length set of the first $32$ bits (due to bitmask natural overflow) of the query string processed so far.

If the result of the `&` operation is non-zero, it means the intersection of the two length sets is non-empty, and we have found a match at this point.

??? note "[P2292 [HNOI2004] L Language](https://www.luogu.com.cn/problem/P2292) Complete Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    using namespace std;

    constexpr int N = 20 + 6, M = 50 + 6;
    constexpr int LEN = 2e6 + 6;
    constexpr int SIZE = 450 + 6;

    int n, m;

    namespace AC {
    struct Node {
      int son[26];
      int fail;
      int idx;
      int depth;
      unsigned stat;

      void init() {
        memset(son, 0, sizeof(son));
        fail = idx = depth = 0;
      }
    } tr[SIZE];

    int tot;

    void init() {
      tot = 0;
      tr[0].init();
    }

    void insert(char s[], int idx) {
      int u = 0;
      for (int i = 1; s[i]; i++) {
        int &son = tr[u].son[s[i] - 'a'];
        if (!son) son = ++tot, tr[son].init();
        u = son;
      }
      tr[u].idx = idx;
    }

    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) {
          q.push(tr[0].son[i]);
          tr[tr[0].son[i]].depth = 1;
        }
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        int v = tr[u].fail;
        // State updates go here
        tr[u].stat = tr[v].stat;
        if (tr[u].idx) tr[u].stat |= 1 << tr[u].depth;
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];
            tr[tr[u].son[i]].depth = tr[u].depth + 1;  // Record depth
            q.push(tr[u].son[i]);
          } else
            tr[u].son[i] = tr[tr[u].fail].son[i];
        }
      }
    }

    int query(char t[]) {
      int u = 0, mx = 0;
      unsigned st = 1;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];
        st <<= 1;
        if (tr[u].stat & st) st |= 1, mx = i;
      }
      return mx;
    }
    }  // namespace AC

    char s[LEN];

    int main() {
      AC::init();
      scanf("%d%d", &n, &m);
      for (int i = 1; i <= n; i++) {
        scanf("%s", s + 1);
        AC::insert(s, i);
      }
      AC::build();
      for (int i = 1; i <= m; i++) {
        scanf("%s", s + 1);
        printf("%d\n", AC::query(s));
      }
      return 0;
    }
    ```

## Summary

Time Complexity: Let $|s_i|$ be the length of the pattern strings, $|S|$ be the length of the text string, and $|\Sigma|$ be the alphabet size (a constant, typically $26$). If the Trie graph is built, the time complexity is $O(\sum|s_i| + n|\Sigma| + |S|)$, where $n$ is the number of nodes in the AC Automaton, and can reach up to $O(\sum|s_i|)$ in the worst case. If the Trie graph is not built, and traversal of empty children is avoided when constructing `fail` pointers, the time complexity is $O(\sum|s_i| + |S|)$.

??? note "Template Problem [Luogu P3808 AC Automaton (Easy Version)](https://www.luogu.com.cn/problem/P3808) Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    using namespace std;

    constexpr int N = 1e6 + 6;
    constexpr int LEN = 1e6 + 6;
    constexpr int SIZE = 1e6 + 6;

    int n;

    namespace AC {
    struct Node {
      int son[26];  // Child node
      int cnt;      // Number of strings ending at this node
      int fail;     // Fail pointer

      void init() {  // Node initialization
        memset(son, 0, sizeof(son));
        cnt = fail = 0;
      }
    } tr[SIZE];

    int tot;  // Total number of nodes

    void init() {
      tot = 0;
      tr[0].init();
    }

    void insert(char s[]) {
      int u = 0;
      for (int i = 1; s[i]; i++) {
        int &son = tr[u].son[s[i] - 'a'];  // Reference to the next child node
        if (!son) son = ++tot, tr[son].init();  // Insert a new node if it does not exist and initialize
        u = son;                                // Continue from the next node
      }
      tr[u].cnt++;
    }

    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) q.push(tr[0].son[i]);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {                               // Corresponding child node exists
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];  // Only need to jump the fail pointer once
            q.push(tr[u].son[i]);                           // And add to the queue
          } else
            tr[u].son[i] =
                tr[tr[u].fail]
                    .son[i];  // Link non-existent Trie states to the corresponding states of the fail pointer
        }
      }
    }

    int query(char t[]) {
      int u = 0, res = 0;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];  // Transition
        for (int j = u; j && tr[j].cnt != -1; j = tr[j].fail) {
          res += tr[j].cnt, tr[j].cnt = -1;
        }
      }
      return res;
    }
    }  // namespace AC

    char s[LEN];

    int main() {
      AC::init();
      scanf("%d", &n);
      for (int i = 1; i <= n; i++) {
        scanf("%s", s + 1);
        AC::insert(s);
      }
      AC::build();
      scanf("%s", s + 1);
      printf("%d", AC::query(s));
      return 0;
    }
    ```

??? note "Template Problem [Luogu P3796 AC Automaton (Easy Version II)](https://www.luogu.com.cn/problem/P3796) Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    using namespace std;

    constexpr int N = 150 + 6;
    constexpr int LEN = 1e6 + 6;
    constexpr int SIZE = N * 70 + 6;

    int n;

    namespace AC {
    struct Node {
      int son[26];
      int fail;
      int idx;

      void init() {
        memset(son, 0, sizeof(son));
        idx = fail = 0;
      }
    } tr[SIZE];

    int tot;

    void init() {
      tot = 0;
      tr[0].init();
    }

    void insert(char s[], int idx) {  // Insert the idx-th string s
      int u = 0;
      for (int i = 1; s[i]; i++) {
        int &son = tr[u].son[s[i] - 'a'];
        if (!son) son = ++tot, tr[son].init();
        u = son;
      }
      tr[u].idx = idx;
    }

    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) q.push(tr[0].son[i]);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];
            q.push(tr[u].son[i]);
          } else
            tr[u].son[i] = tr[tr[u].fail].son[i];
        }
      }
    }

    int query(char t[], int cnt[]) {
      int u = 0, res = 0;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];
        for (int j = u; j; j = tr[j].fail)
          ++cnt[tr[j].idx];  // Count occurrences of each string
      }
      for (int i = 0; i <= tot; ++i)
        if (tr[i].idx) res = max(res, cnt[tr[i].idx]);
      return res;
    }
    }  // namespace AC

    char s[N][75], t[LEN];
    int cnt[N];  // Occurrence count of each string

    int main() {
      while (scanf("%d", &n) != EOF && n != 0) {
        AC::init();
        for (int i = 1; i <= n; i++) {
          scanf("%s", s[i] + 1);
          AC::insert(s[i], i);
          cnt[i] = 0;
        }
        AC::build();
        scanf("%s", t + 1);
        int x = AC::query(t, cnt);
        printf("%d\n", x);
        for (int i = 1; i <= n; i++)
          if (cnt[i] == x) printf("%s\n", s[i] + 1);
      }
      return 0;
    }
    ```

??? note "Template Problem [Luogu P5357 [Template] AC Automaton](https://www.luogu.com.cn/problem/P5357) DFS Optimization Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    #include <vector>
    using namespace std;

    constexpr int N = 2e5 + 6;
    constexpr int LEN = 2e6 + 6;
    constexpr int SIZE = 2e5 + 6;

    int n;

    namespace AC {
    struct Node {
      int son[26];
      int ans;
      int fail;
      int idx;

      void init() {
        memset(son, 0, sizeof(son));
        ans = idx = 0;
      }
    } tr[SIZE];

    int tot;
    int ans[N], pidx;

    vector<int> g[SIZE];  // Fail tree

    void init() {
      tot = pidx = 0;
      tr[0].init();
    }

    void insert(char s[], int &idx) {
      int u = 0;
      for (int i = 1; s[i]; i++) {
        int &son = tr[u].son[s[i] - 'a'];
        if (!son) son = ++tot, tr[son].init();
        u = son;
      }
      // Since duplicate pattern strings may appear, map identical ones to the same ID
      if (!tr[u].idx) tr[u].idx = ++pidx;  // First occurrence, assign new ID
      idx = tr[u].idx;  // The ID of this pattern string corresponds to the ID of this node
    }

    void build() {
      queue<int> q;
      for (int i = 0; i < 26; i++)
        if (tr[0].son[i]) {
          q.push(tr[0].son[i]);
          g[0].push_back(tr[0].son[i]);  // Don't forget the fail pointer here
        }
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = 0; i < 26; i++) {
          if (tr[u].son[i]) {
            tr[tr[u].son[i]].fail = tr[tr[u].fail].son[i];
            g[tr[tr[u].fail].son[i]].push_back(tr[u].son[i]);  // Record fail tree
            q.push(tr[u].son[i]);
          } else
            tr[u].son[i] = tr[tr[u].fail].son[i];
        }
      }
    }

    void query(char t[]) {
      int u = 0;
      for (int i = 1; t[i]; i++) {
        u = tr[u].son[t[i] - 'a'];
        tr[u].ans++;
      }
    }

    void dfs(int u) {
      for (int v : g[u]) {
        dfs(v);
        tr[u].ans += tr[v].ans;
      }
      ans[tr[u].idx] = tr[u].ans;
    }
    }  // namespace AC

    char s[LEN];
    int idx[N];

    int main() {
      AC::init();
      scanf("%d", &n);
      for (int i = 1; i <= n; i++) {
        scanf("%s", s + 1);
        AC::insert(s, idx[i]);
        AC::ans[i] = 0;
      }
      AC::build();
      scanf("%s", s + 1);
      AC::query(s);
      AC::dfs(0);
      for (int i = 1; i <= n; i++) {
        printf("%d\n", AC::ans[idx[i]]);
      }
      return 0;
    }
    ```
