This page introduces data structures related to queues and their applications.

![](./images/queue.svg)

## Introduction

A queue is a table with the property that "the element that enters the queue first must leave the queue first." Due to this property, a queue is also known as a First-In-First-Out (FIFO) table.

## Implementation

### Array-based Queue Simulation

Typically, an array is used to simulate a queue, with two variables marking the front and the rear of the queue.

```cpp
int q[SIZE], ql = 1, qr;
```

The code corresponding to queue operations is as follows:

-   Insert element: `q[++qr] = x;`
-   Delete element: `ql++;`
-   Access front: `q[ql]`
-   Access rear: `q[qr]`
-   Clear queue: `ql = 1; qr = 0;`

??? example "[Luogu B3616 [Template] Queue](https://www.luogu.com.cn/problem/B3616) Array-based Reference Implementation"
    ```cpp
    #include <cstdio>
    using namespace std;

    const int SIZE = 10000 + 5;

    struct Queue {
      int q[SIZE], ql, qr;

      Queue() : ql(1), qr(0) {}

      bool empty() { return ql > qr; }

      void push(int x) { q[++qr] = x; }

      void pop() { ++ql; }

      int front() { return q[ql]; }

      int back() { return q[qr]; }

      int size() { return qr - ql + 1; }

      void clear() {
        ql = 1;
        qr = 0;
      }
    };

    int main() {
      Queue q;
      int n;
      scanf("%d", &n);
      while (n--) {
        int opt;
        scanf("%d", &opt);
        if (opt == 1) {
          int x;
          scanf("%d", &x);
          q.push(x);
        } else if (opt == 2) {
          if (q.empty())
            printf("ERR_CANNOT_POP\n");
          else
            q.pop();
        } else if (opt == 3) {
          if (q.empty())
            printf("ERR_CANNOT_QUERY\n");
          else
            printf("%d\n", q.front());
        } else
          printf("%d\n", q.size());
      }
      return 0;
    }
    ```

### Two-Stack Queue Simulation

Another less common method is to use two [stacks](./stack.md) to simulate a queue.

This method uses two stacks $F$ and $S$ to simulate a queue, where $F$ is the stack for the rear and $S$ is the stack for the front. It supports `push` (insert at the rear) and `pop` (remove from the front) operations:

-   `push`: Insert into stack $F$.
-   `pop`: If $S$ is not empty, pop from $S$; otherwise, move all elements from $F$ to $S$ (by popping from $F$ and pushing into $S$, which reverses the order), then pop from $S$.

It is easy to prove that each element enters, moves, and is popped exactly once, resulting in an amortized complexity of $O(1)$.

??? example "[Luogu B3616 [Template] Queue](https://www.luogu.com.cn/problem/B3616) Two-Stack Reference Implementation"
    ```cpp
    #include <cstdio>
    #include <stack>
    using namespace std;

    struct Queue {
      stack<int> f, s;

      bool empty() { return f.empty() && s.empty(); }

      void push(int x) { f.push(x); }

      void pop() {
        if (s.empty())
          for (; !f.empty(); f.pop()) s.push(f.top());
        s.pop();
      }

      int front() {
        if (s.empty())
          for (; !f.empty(); f.pop()) s.push(f.top());
        return s.top();
      }

      int size() { return f.size() + s.size(); }
    };

    int main() {
      Queue q;
      int n;
      scanf("%d", &n);
      while (n--) {
        int opt;
        scanf("%d", &opt);
        if (opt == 1) {
          int x;
          scanf("%d", &x);
          q.push(x);
        } else if (opt == 2) {
          if (q.empty())
            printf("ERR_CANNOT_POP\n");
          else
            q.pop();
        } else if (opt == 3) {
          if (q.empty())
            printf("ERR_CANNOT_QUERY\n");
          else
            printf("%d\n", q.front());
        } else
          printf("%d\n", q.size());
      }
      return 0;
    }
    ```

## Queues in C++ STL

C++ provides a container `std::queue` in the STL. You need to include the `<queue>` header file before using it.

???+ info "Definition of `queue` in STL"
    ```cpp
    // clang-format off
    template<
        class T,
        class Container = std::deque<T>
    > class queue;
    ```
    
    `T` is the data type to be stored in the queue.
    
    `Container` is the underlying container type used to store elements. This container must provide the following functions with standard semantics:
    
    -   `back()`
    -   `front()`
    -   `push_back()`
    -   `pop_front()`
    
    The STL containers `std::deque` and `std::list` satisfy these requirements. If not specified, `std::deque` is used as the default underlying container.

The `queue` container in STL provides a variety of member functions. The most commonly used ones are:

-   Element access
    -   `q.front()` returns the front element
    -   `q.back()` returns the rear element
-   Modification
    -   `q.push()` inserts an element at the rear
    -   `q.pop()` removes the front element
-   Capacity
    -   `q.empty()` checks if the queue is empty
    -   `q.size()` returns the number of elements in the queue

Additionally, `queue` provides several operators. The most common is the assignment operator `=`, used to assign one `queue` to another. Example:

```cpp
std::queue<int> q1, q2;

// Insert 1 at the end of q1
q1.push(1);

// Assign q1 to q2
q2 = q1;

// Output the front element of q2
std::cout << q2.front() << std::endl;
// Output: 1
```

## Special Queues

### Double-Ended Queue (Deque)

A double-ended queue (deque) is a queue that allows insertion or deletion of elements at both the front and the rear. It is essentially a combination of stack and queue functionality. Specifically, a deque supports 4 operations:

-   Insert an element at the front
-   Insert an element at the rear
-   Delete an element from the front
-   Delete an element from the rear

The array-based simulation of a deque is similar to that of a standard queue.

Similarly, one can use the two-stack simulation idea to maintain a deque, but note that if one stack is empty, alternating queries between the front and rear will invalidate the amortized analysis. Consider moving only half of the elements from the non-empty stack to the empty one during a move, while maintaining the properties of the front and rear stacks. This approach still achieves amortized constant-time insertion and deletion.

??? note "Brief Proof"
    Since insertion operations only contribute constant complexity, let us consider the pop operation. Suppose there are $m$ elements in the queue initially. We calculate the time complexity to pop all elements (regardless of whether they are from the front or rear). The first balancing operation has a complexity of $O(m)$. Then, each of the two stacks has $m/2$ elements. At this point, it takes $O(m/2)$ time to clear one stack, which can trigger another balancing operation with complexity $O(m/2)$, and so on, until all elements are popped. Therefore, the total complexity is:
    
    $$
    T(m)=T\left(\frac{m}{2}\right)+O(m)
    $$
    
    According to the Master Theorem, $T(m)=O(m)$. Thus, this maintenance method still has amortized constant complexity.

??? example "[Luogu B3656 [Template] Deque 1](https://www.luogu.com.cn/problem/B3656) Reference Implementation"
    ```cpp
    #include <iostream>
    #include <stack>
    #include <vector>
    using namespace std;

    const int M = 1000000 + 5;

    struct Deque {
      // Change the underlying container of stack from deque to vector to reduce space constant
      stack<int, vector<int>> f, s;

      bool empty() { return f.empty() && s.empty(); }

      void push_back(int x) { f.push(x); }

      void push_front(int x) { s.push(x); }

      void balance() {
        // An auxiliary stack is needed to reverse elements within the stack for balancing
        stack<int, vector<int>> t;
        if (s.empty()) {
          int n = f.size() / 2;
          for (; f.size() > n; f.pop()) t.push(f.top());
          for (; !t.empty(); t.pop()) s.push(t.top());
          for (; !f.empty(); f.pop()) t.push(f.top());
          f.swap(t);
          if (!f.empty()) s.swap(f);
        } else if (f.empty()) {
          int n = s.size() / 2;
          for (; s.size() > n; s.pop()) t.push(s.top());
          for (; !t.empty(); t.pop()) f.push(t.top());
          for (; !s.empty(); s.pop()) t.push(s.top());
          s.swap(t);
          if (!s.empty()) f.swap(s);
        }
      }

      void pop_front() {
        if (s.empty()) balance();
        s.pop();
      }

      void pop_back() {
        if (f.empty()) balance();
        f.pop();
      }

      int front() {
        if (s.empty()) balance();
        return s.top();
      }

      int back() {
        if (f.empty()) balance();
        return f.top();
      }

      int size() { return f.size() + s.size(); }
    };

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      vector<Deque> q(M);
      int n;
      cin >> n;
      while (n--) {
        string opt;
        int a;
        cin >> opt >> a;
        if (opt == "push_back") {
          int x;
          cin >> x;
          q[a].push_back(x);
        } else if (opt == "pop_back") {
          if (!q[a].empty()) q[a].pop_back();
        } else if (opt == "push_front") {
          int x;
          cin >> x;
          q[a].push_front(x);
        } else if (opt == "pop_front") {
          if (!q[a].empty()) q[a].pop_front();
        } else if (opt == "size")
          cout << q[a].size() << "\n";
        else if (opt == "front") {
          if (!q[a].empty()) cout << q[a].front() << "\n";
        } else {
          if (!q[a].empty()) cout << q[a].back() << "\n";
        }
      }
      return 0;
    }
    ```

#### Double-Ended Queues in C++ STL

C++ also provides a container `std::deque` in the STL. You need to include the `<deque>` header file before using it.

??? info "Definition of `deque` in STL"
    ```cpp
    // clang-format off
    template<
        class T,
        class Allocator = std::allocator<T>
    > class deque;
    ```
    
    `T` is the data type to be stored in the deque.
    
    `Allocator` is the allocator, which we will not discuss in detail here; the default is generally sufficient.

The `deque` container in STL provides a variety of member functions. The most commonly used ones are:

-   Element access
    -   `q.front()` returns the front element
    -   `q.back()` returns the rear element
-   Modification
    -   `q.push_back()` inserts an element at the rear
    -   `q.pop_back()` removes the rear element
    -   `q.push_front()` inserts an element at the front
    -   `q.pop_front()` removes the front element
    -   `q.insert()` inserts an element before the specified position (takes an iterator and an element)
    -   `q.erase()` removes an element at the specified position (takes an iterator)
-   Capacity
    -   `q.empty()` checks if the deque is empty
    -   `q.size()` returns the number of elements in the deque

Additionally, `deque` provides several operators. The most common ones are:

-   Using the assignment operator `=` to assign a `deque`, similar to `queue`.
-   Using `[]` to access elements, similar to `vector`.

The `<queue>` header also provides `std::priority_queue`, but since it is more similar to a [Heap](./heap.md), it is not discussed in detail here.

#### Double-Ended Queues in Python

In Python, the deque container is provided by `collections.deque`.

Example:

???+ note "Implementation"
    ```python
    from collections import deque
    
    # Create a new deque and initialize it with [1, 2, 3]
    queue = deque([1, 2, 3])
    
    # Insert element 4 at the end
    queue.append(4)
    
    # Insert element 0 at the front
    queue.appendleft(0)
    
    # Access the queue
    # >>> queue
    # deque([0, 1, 2, 3, 4])
    ```

### Circular Queue

Using an array to simulate a queue leads to a problem: as time passes, the entire queue moves toward the end of the array. Once it reaches the end, even if there is free space at the beginning of the array, further insertions will cause an overflow (this phenomenon where an array has free space but an overflow occurs is called "false overflow").

To solve false overflow, the array used to store queue elements can be organized into a ring, where the position with index 0 is considered the successor of the last position. This forms a circular queue, where the successor of index `x` is `(x + 1) % SIZE`.

## References

1.  [std::queue - zh.cppreference.com](https://zh.cppreference.com/w/cpp/container/queue)
2.  [std::deque - zh.cppreference.com](https://zh.cppreference.com/w/cpp/container/deque)
