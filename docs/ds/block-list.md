author: HeRaNO, konnyakuxzy, littlefrog

![](./images/block-list.svg)

This is roughly what a block-linked list looks like...

A block-linked list is a linked list where each node points to an array.
We divide the original array of length $n$ into $\sqrt{n}$ nodes, where the size of the array corresponding to each node is $\sqrt{n}$.
Therefore, we define the structure as follows. The code is shown below.
Here, `sqn` denotes `sqrt(n)`, i.e., $\sqrt{n}$, and `pb` stands for `push_back`, which means adding an element to this `node`.

???+ note "Implementation"
    ```cpp
    struct node {
      node* nxt;
      int size;
      char d[(sqn << 1) + 5];
    
      node() { size = 0, nxt = NULL, memset(d, 0, sizeof(d)); }
    
      void pb(char c) { d[size++] = c; }
    };
    ```

A block-linked list should support at least: splitting, insertion, and lookup.
What is splitting? Splitting means dividing one `node` into two smaller `node`s to ensure that the size of each `node` is close to $\sqrt{n}$ (otherwise it might degenerate into an ordinary array). A split operation is performed when the size of a `node` exceeds $2\times \sqrt{n}$.

How is the split operation performed? First, create a new node, then `copy` the last $\sqrt{n}$ values of the node being split into the new node, then delete the last $\sqrt{n}$ values from the node being split (`size--`), and finally insert the new node right after the split node.

The complexity of all operations in a block-linked list is $\sqrt{n}$.

There is one more thing to mention.
As elements are inserted (or deleted), $n$ changes, and $\sqrt{n}$ also changes. Thus the block size would change. Do we need to maintain the block size every time?

Actually, no. We can just set $\sqrt{n}$ to a fixed value. For example, if the problem's range is $10^6$, we can set $\sqrt{n}$ as a constant of size $10^3$ and never change it.

```cpp
list<vector<char>> orz_list;
```

## `rope` in libstdc++

### Inclusion

The `rope` container in libstdc++ also serves the purpose of a block-linked list. It is implemented using a persistent balanced binary search tree, supporting random access, insertion, and deletion of elements.

Since `rope` is not implemented using a block-linked list, its time complexity differs from that of a block-linked list and is instead the same as a persistent balanced binary search tree (i.e., $O(\log n)$).

It can be included as follows:

```cpp
#include <ext/rope>
using namespace __gnu_cxx;
```

???+ warning "Regarding Library Functions Starting with Double Underscores"
    In OI, whether library functions starting with double underscores can be used was once uncertain. The [Supplementary Explanation on Programming Language Usage Restrictions in NOI Series Activities](https://www.noi.cn/xw/2021-09-01/735729.shtml) released by CCF in 2021 stated that "Library functions or macros starting with underscores are allowed to be used, except for those with explicitly prohibited operations." Therefore, `rope` can currently be used normally in OI.

### Basic Operations

|            Operation            |                        Action                        |
| :-----------------------------: | :--------------------------------------------------: |
|          `rope<int> a`          | Initialize a `rope` (very similar to containers like `vector`) |
|        `a.push_back(x)`         |             Add element `x` to the end of `a`            |
|       `a.insert(pos, x)`        |      Add element `x` at the `pos`-th position of `a`      |
|        `a.erase(pos, x)`        | Delete `x` elements starting from the `pos`-th position of `a` |
|      `a.at(x)` or `a[x]`        |            Access the `x`-th element of `a`          |
|    `a.length()` or `a.size()`   |                Get the size of `a`                   |

## Example Problem

[POJ 2887 Big String](http://poj.org/problem?id=2887)

Solution:
A very simple template problem. The code is as follows:

```cpp
#include <cctype>
#include <cstring>
#include <iostream>
using namespace std;
constexpr int sqn = 1e3;

struct node {  // Define block-based linked list
  node* nxt;
  int size;
  char d[(sqn << 1) + 5];

  node() { size = 0, nxt = NULL; }

  void pb(char c) { d[size++] = c; }
}* head = NULL;

char inits[(int)1e6 + 5];
int llen, q;

void readch(char& ch) {  // Read character
  do cin >> ch;
  while (!isalpha(ch));
}

void check(node* p) {  // Check, remember to split
  if (p->size >= (sqn << 1)) {
    node* q = new node;
    for (int i = sqn; i < p->size; i++) q->pb(p->d[i]);
    p->size = sqn, q->nxt = p->nxt, p->nxt = q;
  }
}

void insert(char c, int pos) {  // Element insertion, understand via linked list
  node* p = head;
  int tot, cnt;
  if (pos > llen++) {
    while (p->nxt != NULL) p = p->nxt;
    p->pb(c), check(p);
    return;
  }
  for (tot = head->size; p != NULL && tot < pos; p = p->nxt, tot += p->size);
  tot -= p->size, cnt = pos - tot - 1;
  for (int i = p->size - 1; i >= cnt; i--) p->d[i + 1] = p->d[i];
  p->d[cnt] = c, p->size++;
  check(p);
}

char query(int pos) {  // Query
  node* p;
  int tot;
  for (p = head, tot = head->size; p != NULL && tot < pos;
       p = p->nxt, tot += p->size);
  tot -= p->size;
  return p->d[pos - tot - 1];
}

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> inits >> q;
  llen = strlen(inits);
  node* p = new node;
  head = p;
  for (int i = 0; i < llen; i++) {
    if (i % sqn == 0 && i) p->nxt = new node, p = p->nxt;
    p->pb(inits[i]);
  }
  char a;
  int k;
  while (q--) {
    readch(a);
    if (a == 'Q')
      cin >> k, cout << query(k) << '\n';
    else
      readch(a), cin >> k, insert(a, k);
  }
  return 0;
}
```
