## Prerequisites

Generalized Suffix Automaton is based on the following topics:

- [Trie](./trie.md)
- [Suffix Automaton](./sam.md)

Please make sure you are thoroughly familiar with both of the above topics before reading this article, and have a good understanding of **suffix links** in a **Suffix Automaton**.

## Introduction

### Origin

The Generalized Suffix Automaton was proposed by Yanyi Liu in his 2015 national team paper "Extensions of Suffix Automaton on Trie Trees", which builds a suffix automaton directly on a Trie.

> Most string problems that can be solved using a suffix automaton can be extended to Trie trees. —— Yanyi Liu

### Conventions

Refer to [String Conventions](./basic.md).

Let the number of strings be $k$, denoted as $S_1, S_2, S_3 \dots S_k$.

The root node of both the Trie and the Generalized Suffix Automaton is conventionally numbered $0$.

### Overview

A Suffix Automaton (SAM) is a powerful tool for processing substring problems on a single string.

A Generalized Suffix Automaton, on the other hand, integrates the suffix automaton into a Trie to solve substring problems involving multiple strings.

## Common Pseudo-Generalized Suffix Automatons

1. Concatenate multiple strings using special symbols, and then build a standard SAM.
2. Repeatedly build on the same SAM for each string, resetting the `last` pointer to zero before each build.

Methods 1 and 2 are simple to implement and often achieve the same correctness as a generalized suffix automaton when tackling problem statements. Therefore, many people choose these approaches online. For example, the last application in the article on Suffix Automaton uses Method 1 [(original link)](./sam.md).

However, regardless of Method 1 or Method 2, their time complexity can be risky.

## Constructing a Generalized Suffix Automaton

According to the original paper, we should first build a Trie on multiple strings, and then build the generalized suffix automaton based on the Trie.

### Using a Trie

First, we need to build a Trie for multiple strings. This is not difficult; if you have already mastered the prerequisites, you can build it quickly. To keep the context of the code consistent, here is a possible implementation of a Trie.

??? note "Implementation"
    ```cpp
    constexpr int MAXN = 2000000;
    constexpr int CHAR_NUM = 30;
    
    struct Trie {
      int next[MAXN][CHAR_NUM];  // Transition
      int tot;                   // Total nodes: [0, tot)
    
      void init() { tot = 1; }
    
      int insertTrie(int cur, int c) {
        if (next[cur][c]) return next[cur][c];
        return next[cur][c] = tot++;
      }
    
      void insert(const string &s) {
        int root = 0;
        for (auto ch : s) root = insertTrie(root, ch - 'a');
      }
    };
    ```

Here we obtain a Trie built using the `next` array.

### Building the Suffix Automaton

If we directly treat such a tree as a suffix automaton, we can derive the following conclusions:

- For any node `i`, its `len[i]` is equal to its depth in the Trie.
- Performing a topological sort on the Trie yields a sequence where `len` is non-decreasing. The result of a BFS is the same.

The construction of a standard suffix automaton can be viewed as continually inserting values with strictly increasing `len` and a difference of $1$. Therefore, the topological sort result of the Trie can be used as a queue, and we can insert them into the suffix automaton in this order.

In a standard suffix automaton, the `len` value of the previous node is fixed, which is the `len` of the `last` node. However, in a generalized suffix automaton, the insertion queue is a non-strictly increasing sequence. Thus, for each value, its `last` node is known and fixed, which in the Trie is simply its parent node.

An approximate suffix automaton has already been built in the Trie. By appropriately processing its structure, it can be transformed into a generalized suffix automaton. Specifically, update each node according to the aforementioned queue order.

By slightly modifying the insertion operation of the SAM, we can obtain the update operation for each node.

Note that insertions are performed in non-decreasing order of `len`. Therefore, when copying data after a `clone`, you must not copy data whose `len` is less than the current `len`.

### Procedure

Based on the logic above, the entire construction process can be described in the following steps:

1. Insert all strings into a Trie.
2. Perform a BFS starting from the root node of the Trie, recording the visit order and the parent node of each node.
3. Using the resulting BFS sequence, perform the build operation for each node on the original Trie. Note that operations must not be performed on data whose `len` is less than the current `len`.

### Proof of Linear Operation Count

Since we only process the sequence obtained from the BFS, we are guaranteed that every node in the Trie is visited exactly once.

Consider the worst-case scenario where the Trie has the maximum number of nodes — that is, any two strings share no common prefix. Then the number of nodes is $\sum_{i=1}^{k}|S_i|$, which is the sum of the lengths of all strings.

The complexity of the update operation for a suffix automaton has already been proven in [Suffix Automaton](./sam.md).

Thus, it can be proven that its worst-case complexity is linear.

In contrast, the average complexity of pseudo-generalized suffix automata is typically equivalent to the worst-case complexity of a true generalized suffix automaton. When facing a large number of strings, the efficiency of pseudo-generalized suffix automata is far inferior to that of a standard generalized suffix automaton.

### Implementation

The required function can be obtained by slightly modifying the insertion function.

??? note "Reference Code"
    ```cpp
    struct GSA {
      int len[MAXN];             // Node length
      int link[MAXN];            // Suffix link, link
      int next[MAXN][CHAR_NUM];  // Transition
      int tot;                   // Total nodes: [0, tot)
    
      int insertSAM(int last, int c) {
        int cur = next[last][c];
        len[cur] = len[last] + 1;
        int p = link[last];
        while (p != -1) {
          if (!next[p][c])
            next[p][c] = cur;
          else
            break;
          p = link[p];
        }
        if (p == -1) {
          link[cur] = 0;
          return cur;
        }
        int q = next[p][c];
        if (len[p] + 1 == len[q]) {
          link[cur] = q;
          return cur;
        }
        int clone = tot++;
        for (int i = 0; i < CHAR_NUM; ++i)
          next[clone][i] = len[next[q][i]] != 0 ? next[q][i] : 0;
        len[clone] = len[p] + 1;
        while (p != -1 && next[p][c] == q) {
          next[p][c] = clone;
          p = link[p];
        }
        link[clone] = link[q];
        link[cur] = clone;
        link[q] = clone;
        return cur;
      }
    
      void build() {
        queue<pair<int, int>> q;
        for (int i = 0; i < CHAR_NUM; ++i)
          if (next[0][i]) q.push({i, 0});
        while (!q.empty()) {
          auto item = q.front();
          q.pop();
          auto last = insertSAM(item.second, item.first);
          for (int i = 0; i < CHAR_NUM; ++i)
            if (next[last][i]) q.push({i, last});
        }
      }
    };
    ```

- Because the parent node continuously changes based on the order obtained from the entire BFS process, there is no need to maintain a `last` pointer.
- In the insertion operation, `int cur = next[last][c];` differs from `int cur = tot++;` in a standard suffix automaton because the node we are inserting has already been completed within the tree structure, so we only need to retrieve it directly.
- In the data copying after `clone`, there is a check: `next[clone][i] = len[next[q][i]]!= 0? next[q][i]: 0;`. This differs from the direct assignment `next[clone][i] = next[q][i];` in a standard suffix automaton. This is done to avoid updating values whose `len` is greater than the current node's `len`. In the array, `len` is assigned a value if and only if that node has been visited by the BFS and inserted into the suffix automaton.

## Properties

1. The structure of a generalized suffix automaton is consistent with that of a standard suffix automaton, and the vast majority of properties on a suffix automaton hold for a generalized suffix automaton as well ([Properties of Suffix Automaton](./sam.md)).
2. Once a generalized suffix automaton is built, the original Trie structure is typically destroyed. Thus, a generalized suffix automaton generally cannot be used to solve Trie-specific problems. Of course, you can also choose to allocate double the space and build the suffix automaton in a separate memory space.

## Applications

### Number of Distinct Substrings Across All Strings

According to the properties of a suffix automaton, the number of substrings ending at node $i$ is equal to `len[i] - len[link[i]]`.

Thus, we can iterate over all nodes and sum these values up.

Example Problem: [[Template] Generalized Suffix Automaton (Generalized SAM)](https://www.luogu.com.cn/problem/P6139)

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <queue>
    using namespace std;
    constexpr int MAXN = 2000000;  // Double string length
    constexpr int CHAR_NUM = 30;   // Character set size, remember to modify (-'a') below

    struct exSAM {
      int len[MAXN];             // Node length
      int link[MAXN];            // Suffix link, link
      int next[MAXN][CHAR_NUM];  // Transition
      int tot;                   // Total nodes: [0, tot)

      void init() {  // Initialization function
        tot = 1;
        link[0] = -1;
      }

      int insertSAM(int last, int c) {  // last is parent, c is child
        int cur = next[last][c];
        if (len[cur]) return cur;
        len[cur] = len[last] + 1;
        int p = link[last];
        while (p != -1) {
          if (!next[p][c])
            next[p][c] = cur;
          else
            break;
          p = link[p];
        }
        if (p == -1) {
          link[cur] = 0;
          return cur;
        }
        int q = next[p][c];
        if (len[p] + 1 == len[q]) {
          link[cur] = q;
          return cur;
        }
        int clone = tot++;
        for (int i = 0; i < CHAR_NUM; ++i)
          next[clone][i] = len[next[q][i]] != 0 ? next[q][i] : 0;
        len[clone] = len[p] + 1;
        while (p != -1 && next[p][c] == q) {
          next[p][c] = clone;
          p = link[p];
        }
        link[clone] = link[q];
        link[cur] = clone;
        link[q] = clone;
        return cur;
      }

      int insertTrie(int cur, int c) {
        if (next[cur][c]) return next[cur][c];  // Node already exists, return directly
        return next[cur][c] = tot++;            // Node does not exist, create node
      }

      void insert(const string &s) {
        int root = 0;
        for (auto ch : s) root = insertTrie(root, ch - 'a');
      }

      void insert(const char *s, int n) {
        int root = 0;
        for (int i = 0; i < n; ++i)
          root =
              insertTrie(root, s[i] - 'a');  // Insert and update the parent of the newly inserted node simultaneously
      }

      void build() {
        queue<pair<int, int>> q;
        for (int i = 0; i < CHAR_NUM; ++i)
          if (next[0][i]) q.push({i, 0});
        while (!q.empty()) {  // BFS traversal
          auto item = q.front();
          q.pop();
          auto last = insertSAM(item.second, item.first);
          for (int i = 0; i < CHAR_NUM; ++i)
            if (next[last][i]) q.push({i, last});
        }
      }
    } exSam;

    char s[1000100];

    int main() {
      int n;
      cin >> n;
      exSam.init();
      for (int i = 0; i < n; ++i) {
        cin >> s;
        int len = strlen(s);
        exSam.insert(s, len);
      }
      exSam.build();
      long long ans = 0;
      for (int i = 1; i < exSam.tot; ++i) {
        ans += exSam.len[i] - exSam.len[exSam.link[i]];
      }
      cout << ans << endl;
    }
    ```

### Longest Common Substring of Multiple Strings

We need to maintain an array `flag` of length $k$ for each node (in this problem, it can simply be a boolean flag array; if you need to find the number of occurrences of this substring, it needs to be changed to a counting array).

When inserting strings into the Trie, count across all nodes and store the counts in the array corresponding to the current string.

Then, iterate in descending order of `len`, merging the `flag` array of the current node with other nodes via suffix links.

Iterate through all nodes to find a node with the maximum `len` such that for all $k$, its `flag` values are non-zero. The $len$ of this node is the solution.

Example Problem: [SPOJ Longest Common Substring II](https://www.spoj.com/problems/LCS2/)

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <queue>
    using namespace std;

    constexpr int MAXN = 2000000;  // Double string length
    constexpr int CHAR_NUM = 30;   // Character set size, remember to modify (-'a') below
    constexpr int NUM = 15;        // Number of strings

    struct exSAM {
      int len[MAXN];             // Node length
      int link[MAXN];            // Suffix link, link
      int next[MAXN][CHAR_NUM];  // Transition
      int tot;                   // Total nodes: [0, tot)
      int lenSorted[MAXN];   // Array sorted by len, only sorting [1, tot)
                             // Part, final index range [0, tot - 1)
      int sizeC[MAXN][NUM];  // Represents the number of substrings of a certain string
      int curString;         // Actual number of strings
      /**
       * Auxiliary space array used for counting sort
       */
      int lc[MAXN];  // Count frequencies

      void init() {
        tot = 1;
        link[0] = -1;
      }

      int insertSAM(int last, int c) {
        int cur = next[last][c];
        len[cur] = len[last] + 1;
        int p = link[last];
        while (p != -1) {
          if (!next[p][c])
            next[p][c] = cur;
          else
            break;
          p = link[p];
        }
        if (p == -1) {
          link[cur] = 0;
          return cur;
        }
        int q = next[p][c];
        if (len[p] + 1 == len[q]) {
          link[cur] = q;
          return cur;
        }
        int clone = tot++;
        for (int i = 0; i < CHAR_NUM; ++i)
          next[clone][i] = len[next[q][i]] != 0 ? next[q][i] : 0;
        len[clone] = len[p] + 1;
        while (p != -1 && next[p][c] == q) {
          next[p][c] = clone;
          p = link[p];
        }
        link[clone] = link[q];
        link[cur] = clone;
        link[q] = clone;
        return cur;
      }

      int insertTrie(int cur, int c) {
        if (!next[cur][c]) next[cur][c] = tot++;
        sizeC[next[cur][c]][curString]++;
        return next[cur][c];
      }

      void insert(const string &s) {
        int root = 0;
        for (auto ch : s) root = insertTrie(root, ch - 'a');
        curString++;
      }

      void insert(const char *s, int n) {
        int root = 0;
        for (int i = 0; i < n; ++i) root = insertTrie(root, s[i] - 'a');
        curString++;
      }

      void build() {
        queue<pair<int, int>> q;
        for (int i = 0; i < CHAR_NUM; ++i)
          if (next[0][i]) q.push({i, 0});
        while (!q.empty()) {  // BFS traversal
          auto item = q.front();
          q.pop();
          auto last = insertSAM(item.second, item.first);
          for (int i = 0; i < CHAR_NUM; ++i)
            if (next[last][i]) q.push({i, last});
        }
      }

      void sortLen() {
        for (int i = 1; i < tot; ++i) lc[i] = 0;
        for (int i = 1; i < tot; ++i) lc[len[i]]++;
        for (int i = 2; i < tot; ++i) lc[i] += lc[i - 1];
        for (int i = 1; i < tot; ++i) lenSorted[--lc[len[i]]] = i;
      }

      void getSizeLen() {
        for (int i = tot - 2; i >= 0; --i)
          for (int j = 0; j < curString; ++j)
            sizeC[link[lenSorted[i]]][j] += sizeC[lenSorted[i]][j];
      }
    } exSam;

    int main() {
      exSam.init();  // Initialization
      string s;
      while (cin >> s) exSam.insert(s);
      exSam.build();
      exSam.sortLen();
      exSam.getSizeLen();
      int ans = 0;
      for (int i = 0; i < exSam.tot; ++i) {
        bool flag = true;
        for (int j = 0; j < exSam.curString; ++j) {
          if (!exSam.sizeC[i][j]) {
            flag = false;
            break;
          }
        }
        if (flag) ans = max(ans, exSam.len[i]);
      }
      cout << ans << endl;
    }
    ```
