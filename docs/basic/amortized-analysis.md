Prerequisite Knowledge: [Time Complexity](./complexity.md)

This page will introduce the basics of amortized complexity.

## Introduction

Amortized Analysis is a technique used to analyze the performance of algorithms and dynamic data structures. Rather than just focusing on the cost of a single operation, it evaluates the average cost across a sequence of operations, providing a more accurate assessment of overall performance. Amortized analysis does not involve probability; it only guarantees the average time per operation in the worst-case scenario and does not confirm the average performance of the system in practice. In the worst case, amortized analysis ensures that the average cost of overall operations remains within a reasonable range by distributing the overhead of high-cost operations across low-cost operations.

Amortized analysis typically employs three primary methods: Aggregate Analysis, Accounting Analysis, and Potential Method. Each method has its own focus and suits different scenarios, but their common goal is to optimize the worst-case overall performance of data structures by balancing operation costs.

## Content

Consider a resizable array, such as `vector` in C++, with an initial capacity of $m = 1$. Each time a new element is inserted, if the array is full, its size is doubled, the elements from the old array are copied into the new array, and finally the new element is inserted.

Next, using the insertion operation of a dynamic array as an example, we will analyze its amortized cost using Aggregate Analysis, Accounting Analysis, and Potential Method.

### Aggregate Analysis

Aggregate Analysis determines the amortized time complexity per operation by calculating the total cost of a sequence of operations and averaging it over the number of operations.

Taking the dynamic array as an example, we can first identify two key costs for an insertion operation:

- If the array is not full, the cost of an insertion is $O(1)$.
- If the array is full, a resizing is triggered, and the cost of copying elements after resizing is $O(m)$, where $m$ is the current size of the array.

Therefore, to calculate the total cost of $n$ insertions, we can divide it into two parts:

1. **Cost of insertions**: The direct cost of inserting a new element each time is a constant time $O(1)$. For $n$ operations, the total cost is $O(n)$;
2. **Cost of array resizing**: Each resizing involves copying elements of the old array to the new array. These operations occur when the array size is a power of $2$. The total number of elements copied during resizing is the sum of all powers of $2$ strictly less than $n$. When $n \ge 1$, the total copying cost is $\sum_{i=0}^{\lceil\log_2 n\rceil - 1}2^i=2^{\lceil\log_2 n\rceil}-1<2n$, making the total cost $O(n)$.

Thus, the total insertion cost for the array is $O(n)$, and the amortized cost per operation is $O(1)$. Even in the worst case, the average cost per insertion operation remains constant time.

### Accounting Analysis

The Accounting Method assigns a fixed amortized cost to each operation in advance, ensuring that the total cost of all operations does not exceed the sum of these pre-allocated costs. The accounting method is similar to a **prepaid fee** mechanism, where lower-cost operations store a portion of the fees to pay for future high-cost operations.

Taking the dynamic array as an example, we can assign a fixed amortized cost to each insertion operation to ensure that sufficient funds have been reserved when a resize is needed.

1. **Cost allocation**:
 - Assume the actual cost of each insertion operation is $1$, and the amortized cost is set to $3$.
 - Of this, $1$ is used for the current insertion operation, and $2$ is reserved for potential future resizing operations.

2. **Fund usage**:
 - When the array is full, a resize is required, with an actual cost of $O(m)$, where $m$ is the current size of the array.
 - Suppose the number of elements in the array before resizing is $n$. Since the latter half ($n/2$ elements) of the old array each pre-stored $2$ units of amortized cost upon insertion, it is exactly enough to pay for the cost of the resizing operation.

Below is a specific example:

```text
Initial state:
arr    = [1, 2, 3, 4]  // Initial array
amount = [2, 2, 2, 2]  // Pre-stored cost for each element

// First expansion: array is full, needs resizing
arr    = [1, 2, 3, 4, null, null, null, null]  // Array after expansion
amount = [2, 2, 0, 0, 0, 0, 0, 0]  // Costs of 3 and 4 are used to pay for the expansion

// Continue inserting new elements until full again
arr    = [1, 2, 3, 4, 5, 6, 7, 8]  // Continue filling the array
amount = [2, 2, 0, 0, 2, 2, 2, 2]  // Newly inserted elements also pre-store costs

// Second expansion: array is full again, needs more space
arr    = [1, 2, 3, 4, 5, 6, 7, 8, null, null, null, null, null, null, null, null]  // Array after expansion
amount = [2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]  // Costs of 5, 6, 7, and 8 are used to pay for the expansion
```

The above process demonstrates that the amortized cost stored by each insertion operation is sufficient to pay for future resizing operations, thereby ensuring that the amortized cost per operation remains at $O(1)$.

### Potential Method

The Potential Method measures the **potential energy** of a data structure—representing reserved resources in the system state that can be used to pay for future high-cost operations—by defining a potential function (usually denoted as $\Phi$). Changes in potential are used to balance the total cost of a sequence of operations, ensuring that the overall amortized cost of the algorithm stays within a reasonable range.

#### Principle

First, define the **state** $S$ as the state of the data structure at a given moment, which may include information such as the number of elements, capacity, and pointers. Let the initial state be $S_0$, which is the state before any operations are performed.

Next, define a potential function $\Phi(S)$ to measure the potential of the data structure state $S$. Let the initial state be $S_0$; the potentials of all reachable states $S$ must satisfy $\Phi(S) \geq \Phi(S_0)$[^clemson][^uci][^stanford], while some sources additionally require $\Phi(S_0)=0$[^cornell], which is actually unnecessary.

For each operation, its amortized cost $\hat{c}$ is defined as:

$$
\hat{c} = c + \Phi(S') - \Phi(S)
$$

where $c$ is the actual cost of the operation, and $S$ and $S'$ represent the data structure states before and after the operation, respectively. This formula shows that the amortized cost equals the actual cost plus the change in potential. If the operation increases the potential (i.e., $\Phi(S') > \Phi(S)$), the amortized cost goes up; if the operation consumes potential (i.e., $\Phi(S') < \Phi(S)$), the amortized cost goes down.

We can use the potential function to analyze the total cost of a sequence of operations. Let $S_1, S_2, \dots, S_m$ be the sequence of states produced after $m$ operations starting from the initial state $S_0$, and $c_i$ be the actual cost of the $i$-th operation. Then the amortized cost $p_i$ of the $i$-th operation is:

$$
p_i = c_i + \Phi(S_i) - \Phi(S_{i-1})
$$

Therefore, the total time cost of $m$ operations is:

$$
\sum_{i=1}^m c_i = \sum_{i=1}^m p_i + \Phi(S_0) - \Phi(S_m)
$$

Since $\Phi(S) \geq \Phi(S_0)$, the upper bound on the total time cost is:

$$
\sum_{i=1}^m p_i \geq \sum_{i=1}^m c_i
$$

Thus, if $p_i = O(T(n))$, then $O(T(n))$ is an upper bound on the amortized complexity.

#### Example: Resizing Analysis of a Dynamic Array

Taking the insertion operation of a dynamic array `vector` as an example, let the initial state be $h_0$, and define the following potential function $\Phi(h)$:

$$
\Phi(h) = 2n - m
$$

where $n$ is the number of elements in the array, and $m$ is the current capacity of the array. The change in this potential function reflects the increase or decrease in pre-stored funds used to pay for future resizings. In the initial state of an empty array with capacity $1$, $\Phi(h_0) = -1$; in any non-empty reachable state where capacity doubles when full, $m \le 2n$, so $\Phi(h) \ge 0 > \Phi(h_0)$.

1. **Insertion operation (no resizing required)**:
 - **Operation cost**: $O(1)$, because only one element needs to be inserted.
 - **Potential change**: After insertion, the number of elements increases by $1$, and the potential increases by $2$.
 - $\Phi(h') - \Phi(h) = 2(n + 1) - m - (2n - m) = 2$.
 - **Amortized cost**: $1 + 2 = 3$.

2. **Insertion operation (triggering a resize)**:
 - Suppose the current capacity $m = n$, and inserting a new element triggers a resize, making the new capacity $2n$.
 - **Operation cost**: $O(n)$, because all elements need to be copied to the new array and the new element must be inserted.
 - **Potential change**: The change in potential after resizing and insertion is $2 - n$, which decreases only when $n > 2$.
 - $\Phi(h') - \Phi(h) = 2(n + 1) - 2n - (2n - n) = 2 - n$.
 - **Amortized cost**: $n + 1 + (2 - n) = 3$.

Through the above analysis, we can see that although the actual cost of the resizing operation is high, the overall amortized cost remains at a constant level of $O(1)$ due to the design of the potential function.

## Extended Example: Stack Operations

Stack operations are one of the classic application scenarios for amortized analysis. Assuming we start with an empty stack, and `pop` is only applied to non-empty stacks, a stack `S` supports the following three operations:

| Operation | Description | Actual Cost $c_i$ |
| --- | --- | --- |
| `S.push(x)` | Push element $x$ onto the stack | $1$ |
| `S.pop()` | Pop the top element from the stack | $1$ |
| `S.multi-pop(k)` | Pop up to $k$ elements from the stack top | $O(\min(\lvert S\rvert,k))$ |

We will analyze the amortized cost of these stack operations using Aggregate Analysis, Accounting Analysis, and Potential Method.

### Aggregate Analysis Method

Aggregate analysis calculates the total cost of all operations and averages it across each operation to derive the amortized cost.

1. For $n_{\text{push}}$ `push(x)` operations, each costs $O(1)$, so the total cost is $O(n_{\text{push}})$;
2. For $n_{\text{pop}}$ `pop()` operations, each costs $O(1)$, so the total cost is $O(n_{\text{pop}})$;
3. For $n_{\text{multi-pop}}$ `multi-pop(k)` operations, although the actual cost of each is $O(\min(\lvert S \rvert, k))$, the number of elements popped by these operations cannot exceed the number of elements previously pushed by `push(x)`, so the total cost is still bounded by $n_{\text{push}}$.

The total number of operations is $n = n_{\text{push}} + n_{\text{pop}} + n_{\text{multi-pop}}$, with $n_{\text{push}} \le n$. Each element is pushed and popped at most once, so the total cost charged per element is $O(n_{\text{push}}) = O(n)$; even if we account for the constant check overhead per call, the total cost remains $O(n)$, amortizing to $O(1)$.

### Accounting Analysis Method

Accounting analysis reserves a portion of the fee for each `push(x)` operation to pay for potential future `pop()` or `multi-pop(k)` operations.

1. **`S.push(x)`**: Assume the amortized cost of each `push(x)` operation is $2$, where $1$ unit is used for the current operation and another $1$ unit is stored as credit to pay for future `pop()` or `multi-pop(k)` operations;
2. **`S.pop()`**: The actual cost is $1$, but since the previous `push(x)` operation has pre-stored $1$ unit of credit for it, the amortized cost is $0$;
3. **`S.multi-pop(k)`**: The actual cost for each popped element is $1$, which can be paid using the credit pre-stored by that element's `push(x)` operation, so the amortized cost is $0$.

Through the above analysis, the credit pre-stored by the push operations is sufficient to pay for the future pop operations of those elements, so the amortized cost of each operation is $O(1)$.

### Potential Method

The Potential Method defines a potential function to measure the state of the stack and uses changes in potential to balance the operation costs.

1. **Potential function**: Let $\Phi(h)$ be the number of elements in the stack, i.e., $\Phi(h) = \lvert S \rvert$. Each element contributes $1$ unit of potential;
2. **`S.push(x)`**: Each `push(x)` operation increases the number of elements in the stack, increasing the potential by $1$, so the amortized cost is $1 + 1 = 2$;
3. **`S.pop()`**: Each `pop()` operation decreases the number of elements in the stack, reducing the potential by $1$, so the amortized cost is $1 - 1 = 0$;
4. **`S.multi-pop(k)`**: Let $t = \min(\lvert S\rvert, k)$. `multi-pop(k)` actually pops $t$ elements, reducing the potential by $t$. The amortized cost charged per element is $t - t = 0$; factoring in the call overhead, it is $O(1)$.

Through this potential function design, the amortized cost of a `push(x)` operation is $2$, while the amortized cost of `pop()` and `multi-pop(k)` operations is $0$. Therefore, the amortized cost of all stack operations is $O(1)$.

## References and Notes

- [Amortized Analysis - Wikipedia](https://en.wikipedia.org/wiki/Amortized_analysis)

[^clemson]: [Clemson University - Amortized Analysis + Splay Trees](https://people.computing.clemson.edu/~srimani/8380_F22/Course_Materials_Web/5_F22_Amortized%20Analysis%2BSplay%20Trees.pdf#page=8)

[^uci]: [UC Irvine - Amortized Analysis](https://ics.uci.edu/~goodrich/teach/cs263/notes/02-Amortized.pdf#page=5)

[^stanford]: [Stanford CS166 - Amortized Analysis](https://web.stanford.edu/class/archive/cs/cs166/cs166.1206/lectures/07/Small07.pdf#page=69)

[^cornell]: [Cornell CS 3110 - Lecture 20: Amortized Analysis](https://www.cs.cornell.edu/courses/cs3110/2011sp/Lectures/lec20-amortized/amortized.htm)
