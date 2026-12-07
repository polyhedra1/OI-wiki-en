## Introduction

What is a Monotonic Stack? As the name suggests, a monotonic stack is a stack data structure that satisfies monotonicity. Compared to a monotonic queue, its elements enter and leave from only one end.

For ease of description, the following examples and pseudocode will use maintaining a monotonically increasing stack of integers as an example.

## Algorithm

### Insertion

When inserting an element into a monotonic stack, to maintain its monotonicity, we need to pop the minimum number of elements such that the entire stack remains monotonic after the new element is inserted at the top.

For example, suppose the elements from top to bottom in the stack are $\{0, 11, 45, 81\}$.

![](images/monotonic-stack-before.svg)

When inserting the element $14$, to ensure monotonicity, elements $0$ and $11$ must be popped successively. After the operation, the stack becomes $\{14, 45, 81\}$.

![](images/monotonic-stack-after.svg)

This is described in pseudocode as follows:

???+ note "Implementation"
    ```text
    insert x
    while !sta.empty() && sta.top()<x
        sta.pop()
    sta.push(x)
    ```

### Usage

This naturally involves reading an element from the top of the stack, which satisfies one end of the monotonicity.

In the example above, the value retrieved is the minimum value in the stack.

## Applications

??? note "[POJ 3250 Bad Hair Day](http://poj.org/problem/id=3250)"
    There are $N$ cows standing in a row from left to right, each with a height $h_i$. Let $c_i$ be the number of cows between the $i$-th cow from the left and "the first cow to its right with a height $\ge h_i$". Find $\sum_{i=1}^{N} c_i$.

This problem is a basic application of a monotonic stack. We record the position where each cow is popped. If it has never been popped, it extends to the furthest end. With some minor processing, the required result can be calculated.

Additionally, a monotonic stack can be used to solve the RMQ problem offline.

We can sort all queries by their right endpoints, and then scan the sequence from left to right up to the right endpoint of the current query, inserting the scanned elements into the monotonic stack. Thus, whenever we answer a query, the values stored in the monotonic stack are decision points with positions $\le r$ that can potentially be the answer, and these elements satisfy monotonicity. At this point, the first element in the monotonic stack with position $\ge l$ is the answer to the current query, which can be found using binary search. The time complexity of using a monotonic stack to solve the RMQ problem is $O(q\log q + q\log n)$, and the space complexity is $O(n)$.

## Practice Problems

-   [Luogu P5788 [Template] Monotonic Stack](https://www.luogu.com.cn/problem/P5788)
-   [Luogu P1901 Transmission Towers](https://www.luogu.com.cn/problem/P1901)
