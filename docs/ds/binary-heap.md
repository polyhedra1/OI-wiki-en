author: HeRaNO, Xeonacid, AzurIce

## Structure

Starting from the structure of a binary heap, it is a binary tree, specifically a complete binary tree, where each node stores an element (or a weight).

Heap Property: The weight of a parent is not less than the weight of its children (Max-Heap). Similarly, we can define a Min-Heap. This article uses a Max-Heap as an example.

Due to the heap property, the root of the tree stores the maximum value (which solves the `getmax` operation).

## Algorithm

### Insertion

The insertion operation refers to inserting an element into a binary heap while ensuring that it remains a complete binary tree after insertion.

The simplest method is to insert the element after the rightmost leaf in the bottom layer.

If the bottom layer is full, a new layer is added.

After insertion, the heap property might be violated.

**Sift Up (Bubble Up)**: If the weight of the current node is greater than the weight of its parent, swap them. Repeat this process until the property is satisfied or the root is reached.

It can be proven that after insertion and the subsequent sift-up process, no other nodes will violate the heap property.

The time complexity of the sift-up operation is $O(\log n)$.

![Binary heap insertion operation](./images/binary_heap_insert.svg)

### Deletion

The deletion operation refers to deleting the maximum element in the heap, i.e., deleting the root node.

However, if we delete it directly, the tree splits into two heaps, which is difficult to handle.

Therefore, we might consider the inverse of the insertion process: find a way to move the root node to the last position and then delete it.

In practice, this is not easy to implement directly. The standard method is to swap the root node with the last node.

Then, we delete the root node (which is now at the last position). However, the new root node might violate the heap property...

**Sift Down (Bubble Down)**: Among the children of the current node, find the largest one and swap it with the current node. Repeat this process until the bottom layer is reached.

It can be proven that after deletion and the subsequent sift-down process, no other nodes will violate the heap property.

The time complexity is $O(\log n)$.

### Increasing the Weight of a Node

Clearly, after directly modifying the value, perform a sift-up operation once. The time complexity is $O(\log n)$.

## Implementation

We find that the operations described above mainly rely on two core procedures: sift-up and sift-down.

Consider using an array $h$ to represent the heap. The two children of $h_i$ are $h_{2i}$ and $h_{2i+1}$, with $1$ being the root node:

![Heap structure of h](./images/binary-heap-array.svg)

Reference code:

```cpp
void up(int x) {
  while (x > 1 && h[x] > h[x / 2]) {
    std::swap(h[x], h[x / 2]);
    x /= 2;
  }
}

void down(int x) {
  while (x * 2 <= n) {
    t = x * 2;
    if (t + 1 <= n && h[t + 1] > h[t]) t++;
    if (h[t] <= h[x]) break;
    std::swap(h[x], h[t]);
    x = t;
  }
}
```

### Building a Heap

Consider the problem of starting with an empty heap and inserting $n$ elements, regardless of their order.

Inserting them one by one takes $O(n \log n)$ time. Is there a better method?

#### Method 1: Sift Up

Start from the root and proceed in BFS order.

```cpp
void build_heap_1() {
  for (i = 1; i <= n; i++) up(i);
}
```

This approach is still equivalent to inserting elements one by one, just placing them in the array beforehand, which can improve the constant factor. Therefore, in the worst case, the time complexity recurrence is $T(n) = T(n - 1) + \Theta(\log n)$, which sums to $T(n) = \Theta(n \log n)$.

#### Method 2: Sift Down

Here, we use a different approach: start from the leaves and perform sift-down operations one by one.

```cpp
void build_heap_2() {
  for (i = n; i >= 1; i--) down(i);
}
```

Another way to understand this is that each step "merges" two already-adjusted heaps, which explains its correctness.

Note that leaf nodes do not need to be adjusted, so we can start adjusting from approximately the $n/2$ position in the array, which improves the constant factor. Based on the understanding of merging two heaps at each step, the recurrence relation for the time complexity is $T(n) = 2T(\dfrac{n}{2}) + O(\log n)$. By the Master Theorem, $T(n) = \Theta(n)$.

The reason we can build a heap in $\Theta(n)$ is that the heap property is relatively weak; a binary heap is not unique.

If the condition were as strict as sorting, it would be a different story.

## Applications

### Dual Heaps (Two Heaps)

??? note "[SPOJ RMID2 - Running Median Again](https://www.spoj.com/problems/RMID2/)"
    Maintain a sequence and support two operations:
    
    1.  Insert an element into the sequence.
    2.  Output and delete the current median of the sequence (if the sequence length is even, output the smaller median).

This problem can be further abstracted as: dynamically maintaining the $k$-th largest number in a sequence, where the value of $k$ may change.

Such problems can be solved using **Dual Heaps** (which avoids the complexity of writing a Value Segment Tree or a BST).

Dual Heaps consist of a Max-Heap and a Min-Heap. The Min-Heap maintains the larger values (the top $k$ values, including the $k$-th one), and the Max-Heap maintains the smaller values (those smaller than the $k$-th largest).

This data structure supports the following operations:

-   Maintenance: When the size of the Min-Heap is less than $k$, repeatedly extract the top element from the Max-Heap and insert it into the Min-Heap until the size of the Min-Heap equals $k$. When the size of the Min-Heap is greater than $k$, repeatedly extract the top element from the Min-Heap and insert it into the Max-Heap until the size of the Min-Heap equals $k$.
-   Insert element: If the inserted element is greater than or equal to the top of the Min-Heap, insert it into the Min-Heap; otherwise, insert it into the Max-Heap, then maintain the dual heaps.
-   Query $k$-th largest element: The top of the Min-Heap is the answer.
-   Delete $k$-th largest element: Delete the top of the Min-Heap, then maintain the dual heaps.
-   $k$ value $+1/-1$: Directly maintain the dual heaps based on the new $k$ value.

Clearly, the time complexity for querying the $k$-th largest element is $O(1)$. Since the size of the Min-Heap differs from the desired $k$ by at most 1 after insertion, deletion, or adjustment of $k$, each maintenance step requires at most one adjustment between the Max-Heap and Min-Heap. Therefore, the time complexity for these operations is $O(\log n)$.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <queue>
    using namespace std;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int t, x;
      cin >> t;
      while (t--) {
        // Max-heap, maintains the first half (stores smaller values)
        priority_queue<int, vector<int>, less<int>> a;
        // Min-heap, maintains the second half (stores larger values)
        priority_queue<int, vector<int>, greater<int>> b;
        while (cin >> x, x) {
          // If query and delete, output and remove the max-heap top
          // Since the problem requires the smaller median (two candidates for even counts)
          // Slightly different from the k-th largest explanation, but adaptable if understood
          if (x == -1) {
            cout << a.top() << '\n';
            a.pop();
          }
          // If insert, choose the appropriate heap based on the max-heap top
          else {
            if (a.empty() || x <= a.top())
              a.push(x);
            else
              b.push(x);
          }
          // Adjust the dual-heap structure
          if (a.size() > (a.size() + b.size() + 1) / 2) {
            b.push(a.top());
            a.pop();
          } else if (a.size() < (a.size() + b.size() + 1) / 2) {
            a.push(b.top());
            b.pop();
          }
        }
      }
      return 0;
    }
    ```

### Practice Problems

-   [SPOJ RMID - Running Median](https://www.spoj.com/problems/RMID)
-   [Luogu P1801 Black Box](https://www.luogu.com.cn/problem/P1801)
