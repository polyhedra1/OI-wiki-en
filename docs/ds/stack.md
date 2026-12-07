## Introduction

![](./images/stack.svg)

A stack is a linear data structure commonly used in competitive programming. Please note that this article primarily discusses the stack as a data structure, rather than the system stack or stack memory during program execution.

The modification and access of a stack follow the Last-In, First-Out (LIFO) principle. Therefore, a stack is often referred to as a Last-In, First-Out table, or LIFO table for short.

??? warning "Warning"
    LIFO states that the elements **currently inside the container** that arrived *last* will be the *first* to exit.
    
    Consider the following stack:
    
    ```text
    push(1)
    pop(1)
    push(2)
    pop(2)
    ```
    
    If we consider it globally, $1$ enters the stack first and exits first, while $2$ enters last and exits last. This would make it a First-In, First-Out (FIFO) table, which is obviously incorrect.
    
    Therefore, when considering whether a data structure is LIFO or FIFO, one should consider the state of elements currently inside the container.

## Simulating a Stack Using Arrays

A stack can be simulated using an array as follows:

???+ note "Implementation"
    === "C++"
        ```cpp
        int st[N];
        // st[0] (or *st) represents the number of elements and the top index
        
        // Push:
        st[++*st] = var1;
        // Get top:
        int u = st[*st];
        // Pop: check for underflow, cannot pop when *st == 0
        if (*st) --*st;
        // Clear stack
        *st = 0;
        ```
    
    === "Python"
        ```python
        st = [0] * N
        # st[0] represents the number of elements and the top index
        
        # Push:
        st[st[0] + 1] = var1
        st[0] = st[0] + 1
        # Get top:
        u = st[st[0]]
        # Pop: check for underflow, cannot pop when *st == 0
        if st[0]:
            st[0] = st[0] - 1
        # Clear stack
        st[0] = 0
        ```

## Stack in C++ STL

The C++ STL provides a container named `std::stack`. You need to include the `stack` header file before using it.

???+ info "Definition of `stack` in STL"
    ```cpp
    // clang-format off
    template<
        class T,
        class Container = std::deque<T>
    > class stack;
    ```
    
    `T` is the data type to be stored in the stack.
    
    `Container` is the underlying container type used to store the elements. This container must provide the following functions with standard semantics:
    
    -   `back()`
    -   `push_back()`
    -   `pop_back()`
    
    The STL containers `std::vector`, `std::deque`, and `std::list` satisfy these requirements. If not specified, `std::deque` is used as the default underlying container.

The `stack` container in the STL provides a variety of member functions for invocation. The most commonly used ones are:

-   Element Access
    -   `st.top()` returns the top of the stack.
-   Modifiers
    -   `st.push()` inserts the passed parameter to the top of the stack.
    -   `st.pop()` pops the top of the stack.
-   Capacity
    -   `st.empty()` returns whether the stack is empty.
    -   `st.size()` returns the number of elements.

In addition, `std::stack` provides some operators. The most commonly used is the assignment operator `=` to assign values to a `stack`, as shown in the example below:

```cpp
// Create two stacks st1 and st2
std::stack<int> st1, st2;

// Push 1 into st1
st1.push(1);

// Assign st1 to st2
st2 = st1;

// Output the top element of st2
cout << st2.top() << endl;
// Output: 1
```

## Simulating a Stack Using Python's `list`

In Python, you can use a list to simulate a stack:

???+ note "Implementation"
    ```python
    st = [5, 1, 4]
    
    # Use append() to add an element to the top
    st.append(2)
    st.append(3)
    # >>> st
    # [5, 1, 4, 2, 3]
    
    # Use pop to remove the top element
    st.pop()
    # >>> st
    # [5, 1, 4, 2]
    
    # Use clear to empty the stack
    st.clear()
    ```

## References

1.  [std::stack - cppreference.com](https://en.cppreference.com/w/cpp/container/stack)
