## Introduction

A pairing heap is a data structure supporting operations such as insertion, query/deletion of the minimum element, merging, and key decrease. It is a type of mergeable heap. It has the advantages of fast speed and simple structure, but because its amortized complexity is based on potential analysis, it cannot be made persistent.

## Definition

A pairing heap is a weighted multi-way tree that satisfies the heap property (as shown in the figure below), meaning that the weight of each node is less than or equal to the weights of all its children (taking a min-heap as an example, same below).  
![](./images/pairing-heap-1.svg)

Usually, we use the first-child left-sibling representation (or son-brother representation as shown below) to store a pairing heap, where all child nodes of a node form a singly linked list. Each node stores a pointer to its first child (the head of the linked list) and a pointer to its right sibling.

This approach facilitates the implementation of pairing heaps and also simplifies complexity analysis.

![](./images/pairing-heap-2.svg)

```cpp
struct Node {
  T v;  // T is the weight type
  Node *child, *sibling;
  // child points to the first child of the node, sibling points to the next sibling.
  // If the node has no child/next sibling, the pointer points to nullptr.
};
```

From the definition, we can see that compared to other common heap structures, a pairing heap does not maintain any extra tree size, depth, rank, or other information (binary heaps also do not maintain extra information, but they guarantee operation complexity by maintaining a strict complete binary tree structure). Moreover, any tree that satisfies the heap property is a valid pairing heap. Such a simple yet highly flexible data structure lays the foundation for the excellent efficiency of pairing heaps in practice; by contrast, the poor constant factor of Fibonacci heaps is precisely due to the need to maintain a lot of extra information.

A pairing heap guarantees its total complexity through a carefully designed sequence of operations. The original paper[^ref1] refers to it as "a self-adjusting heap." In this regard, it bears considerable similarity to the Splay tree (referred to as a "self-adjusting binary tree" in the original paper).

## Algorithm

### Query Minimum

From the definition of a pairing heap, the weight of the root node of a pairing heap is guaranteed to be the minimum, so we can simply return the root node.

### Merge

The operation of merging two pairing heaps is very straightforward. First, make the root node with the smaller weight the new root, and then insert the root node with the larger weight as its child (see the figure below).

![](./images/pairing-heap-3.svg)

Note that a node's child linked list is sorted by insertion time, meaning the rightmost node became a child of the parent earliest, and the leftmost node became a child of the parent most recently.

???+ note "Implementation"
    ```cpp
    Node* meld(Node* x, Node* y) {
      // If one is empty, directly return the other
      if (x == nullptr) return y;
      if (y == nullptr) return x;
      if (x->v > y->v) std::swap(x, y);  // After swap, x is the heap with smaller weight, y is the heap with larger weight
      // Make y a child of x
      y->sibling = x->child;
      x->child = y;
      return x;  // The new root node is x
    }
    ```

### Insertion

Once merging is available, insertion can simply be done by treating the new element as a new pairing heap and merging it with the original heap.

### Delete Minimum

None of the above operations maintain the data structure, so the delete-minimum operation must be carefully designed to guarantee the overall complexity.

The root node is the minimum, so the node to be deleted is the root. After deletion, all its original children form a forest; however, a pairing heap must be a tree, so these children need to be merged back together in some order.

A very natural idea is to use the `meld` function to merge the children one by one from left to right. Doing this ensures correctness is obvious, but it will cause the single-operation complexity to degenerate to $O(n)$.

To guarantee the total amortized complexity, a "two-pass" merging method must be used:

1. Pair the children up, and use the `meld` operation to merge each pair of children together (see Figure 1 below).
2. Merge the newly generated heaps **from right to left** (i.e., in the direction from older children to newer children) one by one (see Figure 2 below).

![](./images/pairing-heap-4.svg)

![](./images/pairing-heap-5.svg)

First, implement an auxiliary function `merges`, whose purpose is to merge all siblings of a node.

???+ note "Implementation"
    ```cpp
    Node* merges(Node* x) {
      if (x == nullptr || x->sibling == nullptr)
        return x;  // If the tree is empty or has no next sibling, no merge is needed, return.
      Node* y = x->sibling;                // y is the next sibling of x
      Node* c = y->sibling;                // c is the sibling after that
      x->sibling = y->sibling = nullptr;   // Separate
      return meld(merges(c), meld(x, y));  // Core part
    }
    ```

The last sentence is the core of this function, which consists of three parts:

1. `meld(x,y)` "pairs" `x` and `y`.
2. `merges(c)` recursively merges `c` and its remaining siblings.
3. Merges the two new trees produced by the above 2 operations.

Note that the second step of the aforementioned "two-pass" method requires merging from right to left, and this recursive implementation already guarantees this order. When implementing an iterative version yourself, this order must also be maintained, otherwise the complexity cannot be guaranteed.

With the `merges` function, the `delete-min` operation becomes straightforward.

???+ note "Implementation"
    ```cpp
    Node* delete_min(Node* x) {
      Node* t = merges(x->child);
      delete x;  // If memory recycling is needed
      return t;
    }
    ```

### Decrease Key

To implement this operation, we need to add a "parent" pointer to the nodes. When a node has a left sibling, it points to the left sibling instead of the actual parent; otherwise, it points to its parent.

First, the node definition is modified to:

???+ note "Implementation"
    ```cpp
    struct Node {
      LL v;
      int id;
      Node *child, *sibling;
      Node *father;  // Added: parent pointer, points to nullptr if the node is the root node
    };
    ```

The `meld` operation is modified to:

???+ note "Implementation"
    ```cpp
    Node* meld(Node* x, Node* y) {
      if (x == nullptr) return y;
      if (y == nullptr) return x;
      if (x->v > y->v) std::swap(x, y);
      if (x->child != nullptr) {  // Added: maintain parent pointer
        x->child->father = y;
      }
      y->sibling = x->child;
      y->father = x;  // Added: maintain parent pointer
      x->child = y;
      return x;
    }
    ```

The `merges` operation is modified to:

???+ note "Implementation"
    ```cpp
    Node *merges(Node *x) {
      if (x == nullptr) return nullptr;
      x->father = nullptr;  // Added: maintain parent pointer
      if (x->sibling == nullptr) return x;
      Node *y = x->sibling, *c = y->sibling;
      y->father = nullptr;  // Added: maintain parent pointer
      x->sibling = y->sibling = nullptr;
      return meld(merges(c), meld(x, y));
    }
    ```

Now let us consider how to implement the `decrease-key` operation.  
First, we find that when we decrease the weight of node `x`, the subtree rooted at `x` still satisfies the pairing heap property, but the heap property may no longer hold between `x`'s parent and `x`.  
Therefore, we detach the entire subtree rooted at `x`. Now both trees satisfy the pairing heap property, and then we merge them together to complete the entire operation.

???+ note "Implementation"
    ```cpp
    // root is the heap root, x is the node to operate on, v is the new weight, caller must ensure v <= x->v
    // The return value is the new root node
    Node *decrease_key(Node *root, Node *x, LL v) {
      x->v = v;                 // Update weight
      if (x == root) return x;  // If x is the root, return directly
      // Cut x out from fa's child nodes, discussing x's position here.
      if (x->father->child == x) {
        x->father->child = x->sibling;
      } else {
        x->father->sibling = x->sibling;
      }
      if (x->sibling != nullptr) {
        x->sibling->father = x->father;
      }
      x->sibling = nullptr;
      x->father = nullptr;
      return meld(root, x);  // Re-merge x and the root node
    }
    ```

## Complexity Analysis

Although the pairing heap structure and implementation are simple, analyzing its time complexity is not easy.

The original paper[^ref1] only analyzed the complexity of both `meld` and `delete-min` operations as amortized $O(\log n)$, but conjectured that all its operations have the same complexity as Fibonacci heaps.

Unfortunately, it was later discovered that pairing heaps without extra information maintenance have an amortized complexity lower bound of at least $\Omega (\log \log n)$ for the `decrease-key` operation under specific operation sequences[^ref2].

Currently, better estimates for the complexity upper bound include Iacono's $O(1)$ `meld` and $O(\log n)$ `decrease-key`[^ref3]; and Pettie's $O(2^{2 \sqrt{\log \log n}})$ `meld` and `decrease-key`[^ref4]. Note that the aforementioned complexities are all amortized complexities, so one cannot take the minimum across the different results independently.

## References

[^ref1]: [The pairing heap: a new form of self-adjusting heap](http://www.cs.cmu.edu/~sleator/papers/pairing-heaps.pdf)

[^ref2]: [On the efficiency of pairing heaps and related data structures](https://dl.acm.org/doi/10.1145/320211.320214)

[^ref3]: [Improved upper bounds for pairing heaps](https://arxiv.org/abs/1110.4428)

[^ref4]: [Towards a Final Analysis of Pairing Heaps](http://web.eecs.umich.edu/~pettie/papers/focs05.pdf)

-   <https://en.wikipedia.org/wiki/Pairing_heap>
-   <https://brilliant.org/wiki/pairing-heap/>
