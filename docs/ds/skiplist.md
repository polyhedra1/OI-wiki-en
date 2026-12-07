A Skip List is a data structure invented by William Pugh that supports fast search, insertion, and deletion of data.

The expected space complexity of a skip list is $O(n)$, and the expected time complexity for search, insertion, and deletion operations is $O(\log n)$.

## Basic Idea

As the name suggests, a skip list is a data structure similar to a linked list. More precisely, a skip list is an enhancement of an ordered linked list.

For convenience, all subsequent ordered linked lists are assumed to be sorted in **ascending** order.

The search operation in a standard ordered linked list starts from the head and compares elements one by one until the current node's value is greater than or equal to the target node's value. Obviously, the time complexity of this operation is $O(n)$.

A skip list introduces the concept of **levels** on top of an ordered linked list. Specifically, each level of a skip list is an ordered linked list, and the bottom level is the initial ordered linked list. Each node at level $i$ appears at level $i+1$ with a probability of $p$, where $p$ is a constant.

Let $L(n)$ be the level in a skip list of $n$ nodes that is expected to contain $\frac{1}{p}$ elements. It is easy to see that $L(n) = \log_{\frac{1}{p}}n$.

Searching in a skip list starts from level $L(n)$, moving horizontally and comparing one by one until the next node's value is greater than or equal to the target value, and then dropping down to the next level. This process is repeated until it reaches the first level and can no longer proceed. At this point, if the next node is the target node, the search is successful; otherwise, the element does not exist. In this way, the search process skips unnecessary comparisons, making the skip list search faster than that of a standard ordered linked list. It can be proven that the average time complexity of a skip list search is $O(\log n)$.

## Complexity Proof

### Space Complexity

For a given node, the probability that its maximum level is $i$ is $p^{i-1}(1 - p)$. Therefore, the expected number of levels in a skip list is $\sum_{i\ge 1} ip^{i - 1}(1-p) = \frac{1}{1 - p}$. Since $p$ is a constant, the **expected space complexity** of the skip list is $O(n)$.

In the worst case, every level's ordered linked list is identical to the initial ordered linked list, which means the **worst-case space complexity** of the skip list is $O(n \log n)$.

### Time Complexity

Analyzing the search path backward, the process can be divided into two parts: climbing from the bottom level to level $L(n)$, and subsequent operations. For the analysis, assume that the specific information of a node is unknown before it is accessed.

Suppose we are currently at a node $x$ on level $i$. We do not know the maximum level of $x$ or the maximum level of the nodes to the left of $x$; we only know that the maximum level of $x$ is at least $i$. If the maximum level of $x$ is strictly greater than $i$, the next step should be to move upward, which occurs with probability $p$; if the maximum level of $x$ equals $i$, the next step should be to move left, which occurs with probability $1-p$.

Let $C(i)$ be the expected cost of climbing up $i$ levels in an infinite-length skip list. We have:

$$
\begin{aligned}
C(0) & = 0 \\
C(i) & = (1-p)(1+C(i)) + p(1+C(i-1))
\end{aligned}
$$

Solving this gives $C(i)=\frac{i}{p}$.

From this, we can conclude that in a skip list of length $n$, the upper bound for the expected number of steps to climb from the bottom level to level $L(n)$ is $\frac{L(n) - 1}{p}$.

Now we only need to analyze the number of steps taken after reaching level $L(n)$. It is easy to see that after reaching level $L(n)$, the number of leftward steps will not exceed the total number of nodes at level $L(n)$ and higher, and the expectation of this total is $\frac{1}{p}$. Therefore, the upper bound for the expected number of leftward steps after reaching level $L(n)$ is $\frac{1}{p}$. Similarly, the upper bound for the expected number of upward steps after reaching level $L(n)$ is $\frac{1}{p}$.

Thus, the expected number of search steps in a skip list is $\frac{L(n) - 1}{p} + \frac{2}{p}$. Since $L(n)=\log_{\frac{1}{p}}n$, the **expected time complexity** of a skip list search is $O(\log n)$.

In the worst case, every level's ordered linked list is equal to the initial ordered linked list, and the search process is equivalent to searching the highest-level ordered linked list. Thus, the **worst-case time complexity** of a skip list search is $O(n)$.

Both insertion and deletion first perform a search, recording the nodes that need to be modified along the way, and finally complete the modifications. It is easy to see that at most one node needs to be modified per level. Since the expected number of levels in a skip list is $\log_{\frac{1}{p}}n$, the **expected time complexity** for insertion and deletion is also $O(\log n)$.

## Concrete Implementation

### Get the Maximum Level of a Node

Simulate adding a level with probability $p$, and finally take the minimum with the upper limit.

```cpp
int randomLevel() {
  int lv = 1;
  // MAXL = 32, S = 0xFFFF, PS = S * P, P = 1 / 4
  while ((rand() & S) < PS) ++lv;
  return min(MAXL, lv);
}
```

### Search

Search whether a node with the key `key` exists in the skip list. In actual implementation, two sentinel nodes can be set to reduce boundary condition checks.

```cpp
V& find(const K& key) {
  SkipListNode<K, V>* p = head;

  // Find the last node in this layer with a key less than the target, then move to the next layer
  for (int i = level; i >= 0; --i) {
    while (p->forward[i]->key < key) {
      p = p->forward[i];
    }
  }
  // It is currently less than, so we need to take one more step forward
  p = p->forward[0];

  // Successfully found the node
  if (p->key == key) return p->value;

  // Node does not exist, return INVALID
  return tail->value;
}
```

### Insertion

Insert a node `(key, value)`. First perform a search, record which nodes the new node should be inserted after along the way, and finally execute the insertion. The last node at each level whose key is less than `key` is the node that needs to be modified.

```cpp
void insert(const K &key, const V &value) {
  // Used to record nodes that need to be modified
  SkipListNode<K, V> *update[MAXL + 1];

  SkipListNode<K, V> *p = head;
  for (int i = level; i >= 0; --i) {
    while (p->forward[i]->key < key) {
      p = p->forward[i];
    }
    // The node that needs modification at level i is p
    update[i] = p;
  }
  p = p->forward[0];

  // Modify if it already exists
  if (p->key == key) {
    p->value = value;
    return;
  }

  // Get the maximum level of the new node
  int lv = randomLevel();
  if (lv > level) {
    lv = ++level;
    update[lv] = head;
  }

  // Create a new node
  SkipListNode<K, V> *newNode = new SkipListNode<K, V>(key, value, lv);
  // Insert the new node at levels 0 to lv
  for (int i = lv; i >= 0; --i) {
    p = update[i];
    newNode->forward[i] = p->forward[i];
    p->forward[i] = newNode;
  }

  ++length;
}
```

### Deletion

Delete the node with the key `key`. First perform a search, record which nodes the node to be deleted is located after along the way, and finally execute the deletion. The last node at each level whose key is less than `key` is the node that needs to be modified.

```cpp
bool erase(const K &key) {
  // Used to record nodes that need to be modified
  SkipListNode<K, V> *update[MAXL + 1];

  SkipListNode<K, V> *p = head;
  for (int i = level; i >= 0; --i) {
    while (p->forward[i]->key < key) {
      p = p->forward[i];
    }
    // The node that needs modification at level i is p
    update[i] = p;
  }
  p = p->forward[0];

  // Node does not exist
  if (p->key != key) return false;

  // Start deletion from the bottom layer
  for (int i = 0; i <= level; ++i) {
    // If this level does not have p, deletion is complete
    if (update[i]->forward[i] != p) {
      break;
    }
    // Disconnect p's links
    update[i]->forward[i] = p->forward[i];
  }

  // Reclaim space
  delete p;

  // Deleting a node may cause the maximum level to decrease
  while (level > 0 && head->forward[level] == tail) --level;

  // Skip list length
  --length;
  return true;
}
```

### Complete Code

The following code is a map implemented using a skip list. It has not been rigorously tested and is for reference only.

??? note "Reference Code"
    ```cpp
    #include <cassert>
    #include <climits>
    #include <ctime>
    #include <iostream>
    #include <map>
    using namespace std;
    
    template <typename K, typename V>
    struct SkipListNode {
      int level;
      K key;
      V value;
      SkipListNode **forward;
    
      SkipListNode() {}
    
      SkipListNode(K k, V v, int l, SkipListNode *nxt = NULL) {
        key = k;
        value = v;
        level = l;
        forward = new SkipListNode *[l + 1];
        for (int i = 0; i <= l; ++i) forward[i] = nxt;
      }
    
      ~SkipListNode() {
        if (forward != NULL) delete[] forward;
      }
    };
    
    template <typename K, typename V>
    struct SkipList {
      static constexpr int MAXL = 32;
      static constexpr int P = 4;
      static constexpr int S = 0xFFFF;
      static constexpr int PS = S / P;
      static constexpr int INVALID = INT_MAX;
    
      SkipListNode<K, V> *head, *tail;
      int length;
      int level;
    
      SkipList() {
        srand(time(nullptr));
    
        level = length = 0;
        tail = new SkipListNode<K, V>(INVALID, 0, 0);
        head = new SkipListNode<K, V>(INVALID, 0, MAXL, tail);
      }
    
      ~SkipList() {
        delete head;
        delete tail;
      }
    
      int randomLevel() {
        int lv = 1;
        while ((rand() & S) < PS) ++lv;
        return MAXL > lv ? lv : MAXL;
      }
    
      void insert(const K &key, const V &value) {
        SkipListNode<K, V> *update[MAXL + 1];
    
        SkipListNode<K, V> *p = head;
        for (int i = level; i >= 0; --i) {
          while (p->forward[i]->key < key) {
            p = p->forward[i];
          }
          update[i] = p;
        }
        p = p->forward[0];
    
        if (p->key == key) {
          p->value = value;
          return;
        }
    
        int lv = randomLevel();
        if (lv > level) {
          lv = ++level;
          update[lv] = head;
        }
    
        SkipListNode<K, V> *newNode = new SkipListNode<K, V>(key, value, lv);
        for (int i = lv; i >= 0; --i) {
          p = update[i];
          newNode->forward[i] = p->forward[i];
          p->forward[i] = newNode;
        }
    
        ++length;
      }
    
      bool erase(const K &key) {
        SkipListNode<K, V> *update[MAXL + 1];
        SkipListNode<K, V> *p = head;
    
        for (int i = level; i >= 0; --i) {
          while (p->forward[i]->key < key) {
            p = p->forward[i];
          }
          update[i] = p;
        }
        p = p->forward[0];
    
        if (p->key != key) return false;
    
        for (int i = 0; i <= level; ++i) {
          if (update[i]->forward[i] != p) {
            break;
          }
          update[i]->forward[i] = p->forward[i];
        }
    
        delete p;
    
        while (level > 0 && head->forward[level] == tail) --level;
        --length;
        return true;
      }
    
      V &operator[](const K &key) {
        V v = find(key);
        if (v == tail->value) insert(key, 0);
        return find(key);
      }
    
      V &find(const K &key) {
        SkipListNode<K, V> *p = head;
        for (int i = level; i >= 0; --i) {
          while (p->forward[i]->key < key) {
            p = p->forward[i];
          }
        }
        p = p->forward[0];
        if (p->key == key) return p->value;
        return tail->value;
      }
    
      bool count(const K &key) { return find(key) != tail->value; }
    };
    
    int main() {
      SkipList<int, int> L;
      map<int, int> M;
    
      clock_t s = clock();
    
      for (int i = 0; i < 1e5; ++i) {
        int key = rand(), value = rand();
        L[key] = value;
        M[key] = value;
      }
    
      for (int i = 0; i < 1e5; ++i) {
        int key = rand();
        if (i & 1) {
          L.erase(key);
          M.erase(key);
        } else {
          int r1 = L.count(key) ? L[key] : 0;
          int r2 = M.count(key) ? M[key] : 0;
          assert(r1 == r2);
        }
      }
    
      clock_t e = clock();
      cout << "Time elapsed: " << (double)(e - s) / CLOCKS_PER_SEC << endl;
      // about 0.2s
    
      return 0;
    }
    ```

## Random Access Optimization for Skip Lists

Accessing the $k$-th node in a skip list is equivalent to accessing the $k$-th node in the initial ordered linked list. Obviously, the time complexity of this operation is $O(n)$, which is not efficient enough.

The random access optimization for skip lists maintains an additional length for each forward pointer. Suppose $A$ and $B$ are both nodes in the skip list, where $A$ is the $a$-th node and $B$ is the $b$-th node ($a < b$), and in a certain level of the skip list, $A$'s forward pointer points to $B$. Then the length of this forward pointer is $b - a$.

To access the $k$-th node in the skip list, we can start from the top level, traverse the linked list horizontally in that level until the current node's position plus the length of its forward pointer in this level is greater than or equal to $k$, and then move down to the next level. Repeat this process until reaching the first level and unable to continue. At this point, the current node is the $k$-th node in the skip list.

In this way, the $k$-th element of the skip list can be accessed quickly. It can be proven that the time complexity of this operation is $O(\log n)$.

## References

1.  [Skip Lists: A Probabilistic Alternative to Balanced Trees](https://15721.courses.cs.cmu.edu/spring2018/papers/08-oltpindexes1/pugh-skiplists-cacm1990.pdf)
2.  [Skip List](https://en.wikipedia.org/wiki/Skip_list)
3.  [A Skip List Cookbook](http://cglab.ca/~morin/teaching/5408/refs/p90b.pdf)
