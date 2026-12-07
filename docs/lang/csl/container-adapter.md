author: Xeonacid, ksyx, Early0v0

## Stack

The STL [Stack](../../ds/stack.md) (`std::stack`) is a Last-In, First-Out (LIFO) container adapter. It only supports querying or removing the most recently added element (the top element). It does not support random access, and to ensure strict data ordering, it does not support iterators.

### Header File

```cpp
#include <stack>
```

### Definition

```cpp
std::stack<TypeName> s;  // Use default underlying container deque, data type is TypeName
std::stack<TypeName, Container> s;  // Use Container as the underlying container
std::stack<TypeName> s2(s1);        // Copy s1 to construct s2
```

### Member Functions

**All functions below have constant time complexity:**

-   `top()`: Access the top element (accessing an empty stack results in an error).
-   `push(x)`: Insert element `x` into the stack.
-   `pop()`: Remove the top element.
-   `size()`: Query the number of elements in the container.
-   `empty()`: Check whether the container is empty.

### Simple Example

```cpp
std::stack<int> s1;
s1.push(2);
s1.push(1);
std::stack<int> s2(s1);
s1.pop();
std::cout << s1.size() << " " << s2.size() << std::endl;  // 1 2
std::cout << s1.top() << " " << s2.top() << std::endl;    // 2 1
s1.pop();
std::cout << s1.empty() << " " << s2.empty() << std::endl;  // 1 0
```

## Queue

The STL [Queue](../../ds/queue.md) (`std::queue`) is a First-In, First-Out (FIFO) container adapter. It only supports querying or removing the first added element (the front element). It does not support random access, and to ensure strict data ordering, it does not support iterators.

### Header File

```cpp
#include <queue>
```

### Definition

```cpp
std::queue<TypeName> q;  // Use default underlying container deque, data type is TypeName
std::queue<TypeName, Container> q;  // Use Container as the underlying container

std::queue<TypeName> q2(q1);  // Copy q1 to construct q2
```

### Member Functions

**All functions below have constant time complexity:**

-   `front()`: Access the front element (accessing an empty queue results in an error).
-   `push(x)`: Insert element `x` into the queue.
-   `pop()`: Remove the front element.
-   `size()`: Query the number of elements in the container.
-   `empty()`: Check whether the container is empty.

### Simple Example

```cpp
std::queue<int> q1;
q1.push(2);
q1.push(1);
std::queue<int> q2(q1);
q1.pop();
std::cout << q1.size() << " " << q2.size() << std::endl;    // 1 2
std::cout << q1.front() << " " << q2.front() << std::endl;  // 1 2
q1.pop();
std::cout << q1.empty() << " " << q2.empty() << std::endl;  // 1 0
```

## Priority Queue

The priority queue `std::priority_queue` is a [Heap](../../ds/heap.md), typically implemented as a [Binary Heap](../../ds/binary-heap.md).

### Header File

```cpp
#include <queue>
```

### Definition

```cpp
std::priority_queue<TypeName> q;             // Data type is TypeName
std::priority_queue<TypeName, Container> q;  // Use Container as the underlying container
std::priority_queue<TypeName, Container, Compare> q;
// Use Container as the underlying container, use Compare as the comparison type

// Default underlying container is vector
// Comparison type less<TypeName> (top() returns the maximum value)
// To make top() return the minimum value, use greater<TypeName>
// Note: Cannot skip Container to pass Compare directly

// Since C++11, if using a lambda function to customize Compare
// It must be passed as a constructor argument, e.g.:
auto cmp = [](const std::pair<int, int> &l, const std::pair<int, int> &r) {
  return l.second < r.second;
};
std::priority_queue<std::pair<int, int>, std::vector<std::pair<int, int>>,
                    decltype(cmp)>
    pq(cmp);
```

### Member Functions

**All functions below have constant time complexity:**

-   `top()`: Access the top element (the priority queue must not be empty).
-   `empty()`: Check whether the container is empty.
-   `size()`: Query the number of elements in the container.

**All functions below have logarithmic time complexity:**

-   `push(x)`: Insert an element and reorder the underlying container.
-   `pop()`: Remove the top element (the priority queue must not be empty).

### Simple Example

```cpp
std::priority_queue<int> q1;
std::priority_queue<int, std::vector<int>> q2;
// Spaces can be omitted since C++11
std::priority_queue<int, std::deque<int>, std::greater<int>> q3;
// q3 is a min-heap
for (int i = 1; i <= 5; i++) q1.push(i);
// Elements in q1: [1, 2, 3, 4, 5]
std::cout << q1.top() << std::endl;
// Output: 5
q1.pop();
// Elements in heap: [1, 2, 3, 4]
std::cout << q1.size() << std::endl;
// Output: 4
for (int i = 1; i <= 5; i++) q3.push(i);
// Elements in q3: [1, 2, 3, 4, 5]
std::cout << q3.top() << std::endl;
// Output: 1
```
