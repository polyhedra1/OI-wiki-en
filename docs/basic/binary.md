This page will briefly introduce binary search, answer-halving (binary search on answer), and ternary search, which is derived from the bisection method.

## Binary Search

Binary search, also known as half-interval search or logarithmic search, is an algorithm for finding a specific element within a sorted sequence.

### Algorithm

Let's take finding a number in an ascending array as an example.

It accesses the middle element of the current portion of the array in each step. If the middle element is exactly the target, the search terminates. If the middle element is less than the target value, then all elements to its left are less than or equal to the middle element and cannot possibly be the target; thus, we only need to search the right side. Similarly, if the middle element is greater than the target value, we only need to search the left side.

Specifically, suppose array $a$ is 1-indexed, has length $n$, and we want to find the position of the number $x$. Let $l$ and $r$ denote the current range of indices $i$ under consideration, such that $l \le i \le r$. Initially, set $l \gets 1$ and $r \gets n$. In each step, access the middle element $a_{\textit{mid}}$, where $\textit{mid}=\left\lfloor\dfrac{l+r}{2}\right\rfloor$, and proceed based on the cases below:

-   If $a_{\textit{mid}} < x$: Since the array is sorted in ascending order, all numbers with indices less than or equal to $\textit{mid}$ must be strictly less than $x$. Therefore, we do not need to search these numbers and only need to search numbers with indices greater than $\textit{mid}$, which means setting $l \gets \textit{mid} + 1$ while keeping $r$ unchanged.
-   If $a_{\textit{mid}} > x$: Since the array is sorted in ascending order, all numbers with indices greater than or equal to $\textit{mid}$ must be strictly greater than $x$. Therefore, we do not need to search these numbers and only need to search numbers with indices less than $\textit{mid}$, which means keeping $l$ unchanged and setting $r \gets \textit{mid} - 1$.
-   If $a_{\textit{mid}} = x$: We have found the position of $x$, and the algorithm terminates.

If the search range becomes empty (i.e., $l > r$) without finding the position of $x$, it means $x$ is not in the array $a$.

### Properties

#### Time Complexity

The best-case time complexity of binary search is $O(1)$.

The average and worst-case time complexities of binary search are both $O(\log n)$. Because the algorithm halves the search range in each step, finding the target element in an array of length $n$ requires at most $O(\log n)$ comparisons.

#### Space Complexity

The iterative version of binary search has a space complexity of $O(1)$.

The recursive version of binary search (without tail-call elimination) has a space complexity of $O(\log n)$.

### Implementation

```cpp
int binary_search(int x, int l = 1, int r = n) {  // Find the index of number x in an ascending array
  int ret = -1;                                   // Return -1 if not found
  while (l <= r) {
    int mid = (l + r) >> 1;  // l + r may overflow, see Note below
    if (a[mid] < x)
      l = mid + 1;
    else if (a[mid] > x)
      r = mid - 1;
    else {  // Final equality check because most search cases are either greater or less
      ret = mid;
      break;
    }
  }
  return ret;
}
```

???+ note "Note"
    -   Refer to [Compilation Optimizations #Bit Shifts Instead of Multiplication](../lang/optimizations.md#shifting-instead-of-multiplication). When $s$ is a signed integer and guaranteed to be $s \ge 0$, `s >> 1` requires fewer instructions than `s / 2`.
    
    -   When $l$ or $r$ are extremely large, $l + r$ may overflow. If $r - l$ does not overflow, you can replace `(l + r) >> 1` in the code with `l + ((r - l) >> 1)`.

???+ warning "Warning"
    When $s$ is a negative odd integer, the results of `s >> 1` and `s / 2` differ by $1$ and are not the same. This is because the former rounds toward negative infinity (standardized in C++20; previously implementation-defined), while the latter rounds toward zero. For details, see [C++ Bitwise Operators](../lang/op.md#bitwise-operators). Therefore, when $l + r$ might be negative, `(l + r) / 2` may round toward $r$, leading to an **infinite loop** in implementations structured like `r = mid`. For example, when $l = -1$ and $r = 0$, `(l + r) / 2` evaluates to $0$. Take note of this difference when implementing the code.

### bsearch

The `bsearch` function is a binary search implemented in the C standard library, defined in `<stdlib.h>`. In the C++ standard library, this function is defined in `<cstdlib>`. `qsort` and `bsearch` are the only two algorithm-style functions in the C standard library.

Compared to the four parameters of `qsort` (see [Sorting-related STL](./stl-sort.md)), the `bsearch` function adds a parameter on the far left: "the address of the element to search for". It takes the address so that it can directly reuse the same comparison function as `qsort`, enabling an immediate search after sorting. Therefore, you cannot pass the value directly as a literal or expression; you must first store the target value in a variable and then pass the address of that variable.

Thus, the `bsearch` function takes a total of five parameters: the address of the element to search for, the base address of the array, the number of elements, the size of each element, and the comparison rule. The comparison rule is still specified by providing a comparison function; see [Sorting-related STL](./stl-sort.md) for details.

The return value of the `bsearch` function is the address of the found element, with a return type of `void *`.

Note: `bsearch` differs from `std::lower_bound` and `std::upper_bound` (to be introduced later) in two ways:

-   When there are multiple matching elements, which one is returned is unspecified.
-   When the corresponding element is not found, it returns `NULL`.

`lower_bound` can achieve nearly the exact same functionality as `bsearch` (simply by handling the case where the element is not found separately). Therefore, problems that can be solved using `bsearch` can also be solved using `lower_bound`.

## Binary Search on Answer

Binary search on answer is an algorithm that utilizes the generalized ordered property of a problem's answer (usually referred to as monotonicity) to quickly find the answer using a technique similar to binary search.

Unless otherwise specified, binary search on answer usually refers to binary search over an integer range, meaning it is known beforehand that the answer must be an integer.

Problems that can be solved using binary search on answer typically take the form of "find the maximum (or minimum) value that satisfies condition $P$", and possess the following properties:

1.  Given any number $x$, it is easy to determine whether $x$ satisfies the condition;
2.  A rough upper and lower bound for the problem's answer can be established—that is, we can determine $L$ and $R$ such that if a valid answer $x$ exists, it is guaranteed that $L \le x \le R$;
3.  The roughly defined upper and lower bounds form a large range, and enumerating and checking them one by one would result in a Time Limit Exceeded (TLE);
4.  Condition $P$ possesses a generalized ordered property.

Suppose there is a function $f(x)$ such that $f(x) = 1$ if and only if $x$ satisfies condition $P$, and $f(x) = 0$ otherwise. The generalized ordered property of condition $P$ can be defined in the following ways:

-   If for any $L \le i < j \le R$, $f(i) \le f(j)$—meaning $f(x)$ is monotonically non-decreasing—writing $f(i)$ for $i = L, \dots, R$ as a 01 sequence yields a pattern like `00...011...1`. In this case, binary search on answer can find the **minimum** value that satisfies condition $P$.

-   If for any $L \le i < j \le R$, $f(i) \ge f(j)$—meaning $f(x)$ is monotonically non-increasing—the corresponding 01 sequence looks like `11...100...0`. In this case, binary search on answer can find the **maximum** value that satisfies condition $P$.

In other words, the first ordered property means: if we know that $x$ satisfies condition $P$, then all numbers greater than $x$ are guaranteed to satisfy condition $P$ as well. Binary search on answer can find the $x$ that fits the description: "numbers smaller than it do not satisfy condition $P$, while it and all numbers greater than it satisfy condition $P$."

Conversely, the second ordered property means: if we know that $x$ satisfies condition $P$, then all numbers smaller than $x$ are guaranteed to satisfy condition $P$ as well. Binary search on answer can find the $x$ that fits the description: "it and all numbers smaller than it satisfy condition $P$, while numbers greater than it do not satisfy condition $P$."

### Algorithm

Let's take finding the minimum value using binary search on answer as an example (in which case the algorithm requires the problem to satisfy the first ordered property described above). Let the rough upper and lower bounds of the answer be $L$ and $R$.

Let $l$ and $r$ denote the range in which we can be certain that the answer $x$ satisfies $l \le x \le r$. Similar to binary search, initially set $l \gets L$ and $r \gets R$. In each step, we evaluate whether $\textit{mid} = \left\lfloor\dfrac{l+r}{2}\right\rfloor$ satisfies condition $P$, and proceed based on the cases below:

-   If $\textit{mid}$ does not satisfy the condition (i.e., $f(\textit{mid})$ is $0$), by the problem's ordered property, all numbers less than or equal to $\textit{mid}$ do not satisfy the condition and need not be considered. Therefore, we set $l \gets \textit{mid} + 1$ while keeping $r$ unchanged.
-   If $\textit{mid}$ satisfies the condition (i.e., $f(\textit{mid})$ is $1$), by the problem's ordered property, all numbers greater than or equal to $\textit{mid}$ satisfy the condition. However, because the problem asks for the minimum value, any numbers strictly greater than $\textit{mid}$ are unnecessary to consider; we only need to consider numbers less than or equal to $\textit{mid}$. In this case, we set $r \gets \textit{mid}$ while keeping $l$ unchanged.

When the answer range satisfies $l = r$ (i.e., $l < r$ no longer holds), the algorithm terminates. At this point, $l$ (or $r$) is the answer.

Note: If no answer exists within the upper and lower bounds (commonly referred to as having no solution), every query of $f(\textit{mid})$ will return $0$. Consequently, upon algorithm termination, $l = r = R$, and $f(l) = 0$. Therefore, if you need to check whether a solution exists, simply perform an additional check to see if $f(l)$ equals $0$.

Similar to binary search, the algorithm halves the search range in each step, resulting in a time complexity of $O(M \log (R-L+1))$, where $M$ is the time complexity of checking whether $\textit{mid}$ satisfies condition $P$ in each step.

### Implementation

Based on the algorithm description above, we can write the following implementation:

```cpp
// Find the minimum integer x in [L, R] satisfying condition P, where L <= R
// Condition P must satisfy the first monotonicity property, i.e., f(x) is monotonically non-decreasing
// In code implementation, usually check(x) = f(x)
// Return -1 if there is no solution in the range
int binary_search_min(int L, int R) {
  if (L > R) return -1;
  int l = L, r = R;
  while (l < r) {
    int mid = (l + r) >> 1;
    if (check(mid))  // f(mid) = 1, satisfies condition P
      r = mid;       // The answer is in [l, mid]
    else
      l = mid + 1;  // The answer is in [mid + 1, r]
  }
  // At this point l == r
  if (!check(l)) return -1;  // No solution check
  return l;
}
```

When using `-1` to represent no solution, we must ensure it does not conflict with any valid answer.

### Implementation Details

When looking at problem editorials, we might see another implementation approach:

```cpp
// Find the minimum integer x in [L, R] satisfying check(x)
// check must be monotonically non-decreasing on [L, R]
// Return -1 if the interval is empty or no solution exists
int binary_search_min(int L, int R) {
  if (L > R) return -1;
  int l = L, r = R;
  while (l <= r) {
    int mid = (l + r) >> 1;
    if (check(mid))
      r = mid - 1;
    else
      l = mid + 1;
  }

  if (l > R) return -1;
  return l;
}
```

The answers found by these two methods are identical, but the loop invariants they maintain are different.

??? note "Why do both approaches find the minimum feasible value?"
    First, assume $[L,R]$ is non-empty and there exists an answer within the range. Let $\textit{ans}$ be the smallest number satisfying the condition $P$. Due to the non-decreasing property of $f$, within the original range $[L,R]$, we have:
    
    $$
    f(x)=0\quad (x<\textit{ans}),\qquad
    f(x)=1\quad (x\ge \textit{ans}).
    $$
    
    **The `l < r` approach keeps the answer within the closed interval.**
    
    The invariant it maintains is:
    
    $$
    l\le \textit{ans}\le r.
    $$
    
    In each step, we take $\textit{mid}=\left\lfloor\dfrac{l+r}{2}\right\rfloor$. If $f(\textit{mid})=1$, then $\textit{ans}\le\textit{mid}$, so we set $r\gets\textit{mid}$. If $f(\textit{mid})=0$, then $\textit{ans}>\textit{mid}$, so we set $l\gets\textit{mid}+1$. Both updates preserve the invariant.
    
    When $l<r$, we have $l\le\textit{mid}<r$, ensuring that every iteration strictly narrows the range. When the loop terminates, $l=r$, and from the invariant we know $\textit{ans}=l$.
    
    **The `l <= r` approach excludes already determined parts, and the answer may lie one position past the right boundary.**
    
    The invariant it maintains is: within the original range $[L,R]$, all $x<l$ satisfy $f(x)=0$, and all $x>r$ satisfy $f(x)=1$. Given that an answer exists, this implies:
    
    $$
    l\le \textit{ans}\le r+1.
    $$
    
    If $f(\textit{mid})=1$, then all $x\ge\textit{mid}$ within the original range satisfy $f(x)=1$, so we can set $r\gets\textit{mid}-1$. If $f(\textit{mid})=0$, then all $x\le\textit{mid}$ within the original range satisfy $f(x)=0$, so we can set $l\gets\textit{mid}+1$.
    
    Each iteration excludes at least one integer from the search range, so the loop will eventually terminate.
    
    During the loop execution, we have $l\le\textit{mid}\le r$. If $r\gets\textit{mid}-1$ is executed, the new right boundary satisfies $r\ge l-1$. If $l\gets\textit{mid}+1$ is executed, the new left boundary satisfies $l\le r+1$. Therefore, regardless of which update is used, we always have $l\le r+1$ post-update. The loop terminates when $l>r$. Combined with the properties of integer boundaries, we must have $l=r+1$ at this point. From the answer position invariant $l\le\textit{ans}\le r+1$, we obtain $\textit{ans}=l$.
    
    Note here: the search range $[l,r]$ does not necessarily always contain the answer. For example, if we happen to pick $\textit{mid}=\textit{ans}$ in this round, executing $r\gets\textit{mid}-1$ results in $\textit{ans}=r+1$. At this point, even though the answer is no longer inside $[l,r]$, it still satisfies the invariant $l\le\textit{ans}\le r+1$, so the correctness proof remains unaffected.
    
    **When there is no solution, the termination positions of the two approaches differ.**
    
    For the `l <= r` approach, if $l\le R$ after the loop terminates, since the left boundary always satisfies $l\ge L$, $l$ lies within the original range. Furthermore, from $l=r+1$ and the invariant "all $x>r$ within the original range satisfy $f(x)=1$", we know $f(l)=1$, so there is no need to call `check(l)` again.
    
    If there is no solution, eventually $l=R+1$, which exceeds the original search range. Since we only require `check` to be valid within $[L,R]$, we should first check `l > R` and not directly call `check(l)` to determine if a solution exists.
    
    For the `l < r` approach, recalling the description above, if there is no solution within the range, eventually $l=r=R$. At this point, we need an extra check `check(l)` to determine whether the answer is $R$ or there is no solution in the range.
    
    In summary, given $L\le R$ and that $f$ is non-decreasing on $[L,R]$, both approaches terminate after a finite number of iterations. If a feasible value exists in the range, both ultimately yield $l=\textit{ans}$ and return the minimum integer satisfying the condition within the range. If no solution exists in the range, the `l < r` approach determines it via `check(l)` after termination, while the `l <= r` approach determines it via `l > R` after termination, and both return the agreed-upon no-solution marker. For an empty range where $L>R$, both code snippets return the no-solution marker directly before entering the loop. Therefore, although the two implementations maintain different loop invariants and termination positions, both correctly query the minimum feasible value and return the same result.

These two approaches illustrate that the correctness of binary search implementation relies on the coordination among boundary meanings, loop invariants, loop conditions, and update rules. Checking merely whether the range endpoints are included, or whether the loop uses `l < r` or `l <= r`, is insufficient to determine whether an implementation is correct.

To prove an implementation is correct, one must verify:

1.  Initialization satisfies the loop invariant.
2.  Every update preserves the invariant and strictly decreases the number of integers in the search range, ensuring the loop eventually terminates.
3.  Upon loop termination, the invariant and termination condition determine that the return value is indeed the answer; if no-solution cases are allowed, one must also explain how to identify them.

When discussing implementation methods, we must clearly distinguish between the "range yet to be searched" and the "range guaranteed to contain the final answer": due to differing boundary conditions, these two are not necessarily the same, and we cannot universally require the answer to always lie within the search range.

Below are several common implementations. All assume $L\le R$, the problem satisfies the first ordered property, and the minimum feasible value $\textit{ans}$ exists. The position of the answer follows the "answer position invariant" column.

| Implementation Approach              | Initial $l,r$   | Loop Condition | $\textit{mid}$                            | When $f(\textit{mid})=1$ | When $f(\textit{mid})=0$ | Answer Position Invariant | Termination | Return |
| ------------------------------------ | --------------- | -------------- | ----------------------------------------- | ------------------------ | ------------------------ | ------------------------- | ----------- | ------ |
| Closed interval $[l,r]$, exclude checked part | $l=L,\ r=R$     | $l\le r$       | $\left\lfloor\dfrac{l+r}{2}\right\rfloor$ | $r\gets\textit{mid}-1$   | $l\gets\textit{mid}+1$   | $l\le\textit{ans}\le r+1$ | $l=r+1$     | $l$    |
| Closed interval $[l,r]$, keep answer | $l=L,\ r=R$     | $l<r$          | $\left\lfloor\dfrac{l+r}{2}\right\rfloor$ | $r\gets\textit{mid}$     | $l\gets\textit{mid}+1$   | $l\le\textit{ans}\le r$   | $l=r$       | $l$    |
| Left-closed right-open $[l,r)$, exclude checked part | $l=L,\ r=R+1$   | $l<r$          | $\left\lfloor\dfrac{l+r}{2}\right\rfloor$ | $r\gets\textit{mid}$     | $l\gets\textit{mid}+1$   | $l\le\textit{ans}\le r$   | $l=r$       | $l$    |
| Left-open right-closed $(l,r]$, keep answer | $l=L-1,\ r=R$   | $l+1<r$        | $\left\lfloor\dfrac{l+r}{2}\right\rfloor$ | $r\gets\textit{mid}$     | $l\gets\textit{mid}$     | $l<\textit{ans}\le r$     | $l+1=r$     | $r$    |
| Open interval $(l,r)$, maintain both boundaries | $l=L-1,\ r=R+1$ | $l+1<r$        | $\left\lfloor\dfrac{l+r}{2}\right\rfloor$ | $r\gets\textit{mid}$     | $l\gets\textit{mid}$     | $l<\textit{ans}\le r$     | $l+1=r$     | $r$    |

A few points in the table need further clarification:

-   In row 3, $[l, r)$ is the search range, but the answer might happen to equal $r$.
-   Row 4 keeps the answer inside $(l, r]$, relying on the initial right boundary $R$ satisfying $f(R) = 1$. During loop execution, $r - l \ge 2$, so using ceiling division for the midpoint in rows 4 and 5 is also correct.
-   $(l, r)$ in row 5 denotes the positions yet to be judged between the two boundaries. We can view the initial $L - 1$ as a virtual sentinel with value 0, and $R + 1$ as a virtual sentinel with value 1. The loop only calls the judgment function within the original range and does not need to actually compute function values at the sentinels.
-   To handle no-solution cases: rows 1, 3, and 5 can determine this by checking whether the return value equals $R + 1$; row 2 requires checking $f(l)$; row 4 requires checking $f(R)$ first.

### Minimizing the Maximum and Maximizing the Minimum

Problems involving minimizing the maximum or maximizing the minimum are classic applications of binary search on the answer.

Take minimizing the maximum as an example. Typically, each solution corresponds to a set $S$ that needs to be considered. If we want to find a solution among all possibilities such that the maximum value in the corresponding set $S$ is minimized, we can transform the problem into: find the minimum $k$ such that there exists a solution satisfying $\max(S) \le k$.

This problem possesses a generalized monotonic property: if there exists a solution satisfying $\max(S) \le k$, then for any $i \ge k$, that same solution also satisfies $\max(S) \le i$. Therefore, for $i \ge k$, there still exists a solution satisfying $\max(S) \le i$, which also satisfies the problem conditions. Thus, this can be solved using binary search on the answer. The same logic applies to maximizing the minimum.

### Binary Search in the STL

#### std::lower\_bound and std::upper\_bound

The C++ Standard Library implements:

-   [`std::lower_bound`](https://zh.cppreference.com/w/cpp/algorithm/lower_bound): Finds the first element that is not less than a given value.
-   [`std::upper_bound`](https://zh.cppreference.com/w/cpp/algorithm/upper_bound): Finds the first element that is strictly greater than a given value.

Both are implemented using binary search, so the elements must be sorted prior to calling them (note that "sorted" here refers to the provided comparison function, which may not necessarily be sorted in the mathematical sense). This ensures that the corresponding problems satisfy the generalized monotonic property (i.e., for `std::lower_bound`, if $a_i$ is not less than the given value, the numbers after $i$ are also not less than it; for `std::upper_bound`, if $a_i$ is greater than the given value, the numbers after $i$ are also greater than it).

Both `std::lower_bound` and `std::upper_bound` take four parameters:

-   `first`: The starting [iterator](../lang/csl/iterator.md) of the sequence, pointing to the first element.
-   `last`: The ending iterator of the sequence, pointing to the **position after** the last element. In other words, if `last` is a bidirectional iterator, `--last` points to the last element of the sequence.
-   `value`: The given value.
-   `comp` (optional): The comparison function, written in the same way as for the `sort` function. Note that `std::lower_bound` is called in the form `comp(element, value)`, while `std::upper_bound` is called in the form `comp(value, element)`.

The return value of both functions is an iterator to the element that satisfies the condition, of the same type as the input iterators. That is, if array pointers are passed, it returns the array pointer corresponding to the matching element. If no matching element is found, `last` is returned.

Both are defined in the header `<algorithm>`.

???+ note "Usage Examples"
    -   To find the index of the first number not less than $x$ in an array $a$ of length $n$ (1-indexed) within the range from index $l$ to $r$, and obtain its index: `lower_bound(a+l,a+r+1,x)-a`.
    -   To find the value of the first number strictly greater than $x$ in an array $a$ of length $n$ (0-indexed, assuming such a number exists): `*upper_bound(a,a+n,x)`.
    -   To find the index of the first number not less than $x$ in a `vector` $a$ of length $n$ and get its index (note that `vector` is 0-indexed): `lower_bound(a.begin(),a.end(),x)-a.begin()`.

???+ note "About Iterators"
    The aforementioned starting and ending iterators must be ForwardIterators. Array pointers as well as iterators for `vector`, `set`, `map`, and `string` all meet this requirement.

??? note "About Time Complexity"
    In the libstdc++ standard library implementation used by GCC, both functions use `std::advance` to access intermediate elements. This means that the time complexity is $O(\log n)$ only when the iterators support random access (such as passing array pointers or `vector` iterators). If random access is not supported (such as `set` or `map`), the complexity is the sum of the time complexities of querying intermediate elements each time (usually linear). For example, performing an operation like `lower_bound(st.begin(),st.end(),val)` on a `set` or `map` has a time complexity of $O(n)$. In this case, you should use the member function `st.lower_bound(val)` instead.

??? note "Implementing `std::lower_bound` and `std::upper_bound` using `bsearch`"
    Since `bsearch` returns `NULL` when an element is not found (see [bsearch](./binary.md#bsearch)), implementing the functionality of `lower_bound` using `bsearch` becomes difficult when searching for $3$ in the sequence $1, 2, 4, 5, 6$.
    
    When implementing `std::lower_bound` and `std::upper_bound` using `bsearch`, you can rely on the parameter conventions of its comparison function: the first parameter points to the key being sought, and the second parameter points to an element in the array being searched. Therefore, as long as the comparison function can access the base address of the array, it can be implemented.
    
    ```cpp
    int A[100005];  // Example global array
    
    // compare values pointed to by two int pointers: *p1 > *p2 returns positive, equals returns
    // 0, less than returns negative
    int compare(const void*, const void*);
    
    // Find the address of the first element not less than the queried element
    int lower(const void* p1, const void* p2) {
      int* a = (int*)p1;
      int* b = (int*)p2;
      if ((b == A || compare(a, b - 1) > 0) && compare(a, b) > 0)
        return 1;
      else if (b != A && compare(a, b - 1) <= 0)
        return -1;  // Address subtraction is used, so the element type must be specified
      else
        return 0;
    }
    
    // Find the address of the first element greater than the queried element
    int upper(const void* p1, const void* p2) {
      int* a = (int*)p1;
      int* b = (int*)p2;
      if ((b == A || compare(a, b - 1) >= 0) && compare(a, b) >= 0)
        return 1;
      else if (b != A && compare(a, b - 1) < 0)
        return -1;  // Address subtraction is used, so the element type must be specified
      else
        return 0;
    }
    ```
    
    Note: If the answer is the end position (e.g., the target element is greater than all elements), the above method will still return `NULL` and requires separate handling.
    
    Since modern OI contestants rarely write pure C, and this method has limited utility, it is not a primary focus. Beginners are advised to directly use C++'s `std::lower_bound` and `std::upper_bound` functions.

#### std::partition\_point

C++11 introduced [`std::partition_point`](https://zh.cppreference.com/w/cpp/algorithm/partition_point). Its purpose is to quickly locate the "partition point" in a partitioned sequence using binary search.

`std::partition_point` takes three parameters:

-   `first`, `last`: Same as above.
-   `p`: A unary [predicate](../lang/csl/container.md#associative-containers). This is a callable object that accepts a single parameter $v$ and returns a boolean value indicating whether $v$ satisfies the partition condition.

Given a sequence $a$, the function returns an iterator to the first element that does not satisfy the partition condition—that is, the iterator pointing to the element with the minimum index $x$ such that $p(a_x)$ is `false`.

The sequence must already be partitioned, meaning it satisfies the second generalized monotonic property described above. In other words, if the result of $p(v)$ for each element $v$ in the sequence is written as a 01 sequence, it looks like `11...100...0`, and the function returns an iterator corresponding to the first `0`.

??? note "Relationship between `std::partition_point` and `std::lower_bound` / `std::upper_bound`"
    In fact, `std::lower_bound` and `std::upper_bound` are special cases of `std::partition_point`.
    
    Define a function `f` with the body: `bool f(int v) { return !(val <= v); }`. Passing `f` as the predicate into `std::partition_point` yields the same result as `std::lower_bound`. The same logic applies to `std::upper_bound`.

### Real-Number Binary Search on the Answer

Real-number binary search on the answer, also known as floating-point binary search, is a variant of binary search used when the answer is a real number.

Unlike integer binary search, real-number binary search typically does not require finding an exact answer, but rather a real-number approximation that satisfies a given precision requirement.

#### Algorithm

Taking minimization as an example. Let the rough lower and upper bounds of the answer be $L$ and $R$. Let $l$ and $r$ denote the range where the answer $x$ is guaranteed to satisfy $l \le x \le r$. Initially, set $l \gets L$ and $r \gets R$. In each step, compute $\textit{mid} = \dfrac{l+r}{2}$ (note that this is real-number arithmetic) and check whether $\textit{mid}$ satisfies condition $P$:

-   If $\textit{mid}$ satisfies the condition, similar to the integer case, set $r \gets \textit{mid}$, leaving $l$ unchanged.
-   If $\textit{mid}$ does not satisfy the condition, similar to the integer case, set $l \gets \textit{mid}$, leaving $r$ unchanged.

Note that unlike integer binary search, real-number binary search cannot shrink the interval by `mid + 1` or `mid - 1`, because there are no adjacent elements in the real number domain; we must set the boundary equal to $\textit{mid}$ and rely on the interval length halving repeatedly to approach the answer.

When the interval length $r - l$ does not exceed the given precision $\textit{eps}$, or a preset number of iterations is reached, the algorithm terminates. At this point, $l$, $r$, or $\dfrac{l+r}{2}$ can all serve as an approximation of the answer (if the final return value is strictly required to satisfy condition $P$, $r$ should be returned). When maximizing, simply reverse the directions of the two cases: if $\textit{mid}$ satisfies the condition, set $l \gets \textit{mid}$; otherwise, set $r \gets \textit{mid}$ (accordingly, if the final return value is required to satisfy condition $P$, $l$ should be returned).

If `while (r - l > eps)` is used, the time complexity of real-number binary search is $O(M \log((R-L)/\textit{eps}))$. If a fixed number of iterations $k$ is used, the time complexity is $O(Mk)$, where $M$ is the time complexity of checking whether $\textit{mid}$ satisfies condition $P$ in each step. Due to floating-point rounding errors, practical implementations usually do not directly check $l = f(r)$, but rather check $r - l < \textit{eps}$, or simply loop for a fixed number of times (such as $60$ to $100$ times) to avoid infinite loops and ensure precision.

#### Implementation

```cpp
double binary_search_iter(double L, double R) {  // Fixed iteration count implementation
  double l = L, r = R;
  for (int i = 0; i < 100; ++i) {
    double mid = (l + r) / 2;
    if (check(mid))
      r = mid;
    else
      l = mid;
  }
  return r;
}

const double eps = 1e-7;  // Precision requirement, usually 1/100 or less of the problem's required precision

double binary_search_eps(double L, double R) {  // eps implementation
  double l = L, r = R;
  while (r - l > eps) {
    double mid = (l + r) / 2;
    if (check(mid))
      r = mid;
    else
      l = mid;
  }
  return r;
}
```

???+ warning "Warning"
    `eps` should not be set too large, otherwise precision will be insufficient; nor should it be set too small, otherwise it may fail to reach the target due to floating-point errors, leading to an infinite loop. If the answer range is large or high precision is required, it is recommended to use a fixed number of iterations instead of `while (r - l > eps)`.

### Example Problem

???+ note "[Luogu P1873 Cut Trees](https://www.luogu.com.cn/problem/P1873)"
    Lumberjack Mirko needs to chop down $M$ meters of wood. This is an easy job for Mirko because he has a fancy new woodcutting machine that can chop down forests like a wildfire. However, Mirko is only allowed to cut down a single row of trees.
    
    Mirko's woodcutting machine works as follows: Mirko sets a height parameter $H$ (in meters), and the machine raises a giant saw blade to height $H$ and saws off all parts of the trees strictly higher than $H$ (of course, parts of the trees no higher than $H$ meters remain intact). Mirko then gets the sawed-off parts of the trees.
    
    For example, if the heights of a row of trees are $20,~15,~10,~17$, and Mirko sets the saw blade to a height of $15$ meters, the remaining heights of the trees after cutting will be $15,~15,~10,~15$. Mirko will obtain $5$ meters of wood from the first tree and $2$ meters of wood from the fourth tree, totaling $7$ meters of wood.
    
    Mirko is very concerned about ecological protection, so he does not want to cut down too much wood. This is precisely why he sets the woodcutter's saw blade as high as possible. Your task is to help Mirko find the maximum integer height $H$ of the saw blade such that he can obtain at least $M$ meters of wood. That is, if the saw blade were raised by another $1$ meter, he would not obtain $M$ meters of wood.
    
    ??? note "Solution"
        We can iterate through the possible answers from $0$ to $10^9$, but this naive approach definitely cannot get a full score because iterating from $0$ to $10^9$ takes too much time. We can perform a binary search for the candidate answer within $[0,~10^9]$ and check the feasibility of the candidate answer (usually using a greedy approach). **This is Binary Search on Answer.**
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        using namespace std;
        
        int a[1000005];
        int n, m;
        
        bool check(int k) {  // Check feasibility, k is the saw blade height
          long long sum = 0;
          for (int i = 1; i <= n; i++)       // Check each tree
            if (a[i] > k)                    // If the tree is taller than the saw blade height
              sum += (long long)(a[i] - k);  // Accumulate the wood length
          return sum >= m;                   // If the minimum length is met, it is feasible
        }
        
        int find() {
          int l = 0, r = 1e9 + 1;   // Since it is left-closed and right-open, 10^9 needs to plus 1
                                    // Keep check(l) true and check(r) false
          while (l + 1 < r) {       // If two points are not adjacent
            int mid = (l + r) / 2;  // Take the middle value
            if (check(mid))         // If feasible
              l = mid;              // Raise the saw blade height
            else
              r = mid;  // Otherwise lower the saw blade height
          }
          return l;  // Return the left value
        }
        
        int main() {
          cin >> n >> m;
          for (int i = 1; i <= n; i++) cin >> a[i];
          cout << find();
          return 0;
        }
        ```
        
        After reading the code above, you will certainly have two questions:
        
        1.  Why is the search range left-closed and right-open?
        
            Because when the search reaches the end, it looks like this (taking the maximum valid value as an example):
        
            ![](./images/binary-final-1.svg)
        
            Then it becomes
        
            ![](./images/binary-final-2.svg)
        
            The minimum valid value is precisely the opposite.
        2.  Why return the left value?
        
            Same as above. When the loop terminates, $l+1=r$, `check(l)` is true and `check(r)` is false, so $l$ is the maximum valid value.

## Ternary Search

### Introduction

Binary search can be used to approximately find the zeros of a function. If you need to find the extreme points of a unimodal function, you typically need to use ternary search.

This section adopts the following strict unimodality convention: For a function $f(x)$ defined on $[l,r]$, if there exists $x^*\in[l,r]$ such that $f(x)$ is strictly monotonically increasing on $[l,x^*]$ and strictly monotonically decreasing on $[x^*,r]$, then $f(x)$ is called a unimodal function. Here both intervals contain $x^*$, so $x^*$ is the unique maximum point, and $f(x^*)$ is the maximum value.

??? note "Why not find extreme points by finding the zeros of the derivative?"
    First, unimodality does not guarantee a unique derivative zero, and points where the derivative is zero are not necessarily maximum points. For example,
    
    $$
    f(x)=\begin{cases}
      (x-1)^3+1,&0\le x<2,\\
      (3-x)^3+1,&2\le x\le 4.
    \end{cases}
    $$
    
    The zeros of $f'(x)$ are $x=1$ and $x=3$, while the maximum value of $f(x)$ is attained at the non-differentiable point $x=2$.
    
    Secondly, for some functions, the process and result of differentiation are relatively complex, or it may even be impossible to write them in the form $y=f(x)$.
    
    Finally, the unimodal function whose extreme point needs to be found in some problems is not a single function, but a function obtained through special operations on multiple functions (such as finding the maximum of the minima of multiple linear functions whose monotonicity is not completely identical). In this case, the derivative of the function may be a piecewise function and may not be differentiable at certain points.

???+ warning "Note"
    Ternary search can be used to find both the maximum value of a unimodal function and the minimum value of an "antimodal" (valley) function. For convenience, unless otherwise specified, the following discussion uses finding the maximum value of a unimodal function as an example.

### Algorithm

The basic idea of ternary search is similar to binary search, but each operation requires arbitrarily choosing two points $\textit{lmid} < \textit{rmid}$ (the two blue points in the figure below) within the current interval $[l,r]$ (between the two orange points in the figure below). As shown in the figure below, if $f(\textit{lmid})<f(\textit{rmid})$, the function must be monotonically increasing in $[l,\textit{lmid})$ (the red part in the figure below), and the maximum point (the green point in the figure below) cannot possibly lie in this interval, so this interval can be discarded; however, the possibility that the maximum point lies to the right of $\textit{rmid}$ cannot be ruled out, so more intervals cannot be discarded. The converse holds symmetrically.

![](images/ternary.svg)

The correctness of ternary search does not depend on the specific choices of $\textit{lmid}$ and $\textit{rmid}$, as long as they are two distinct points within the interval, which can usually be taken as two trisection points. However, their choices affect the efficiency of ternary search. Each operation discards one of the two outer intervals, so you can also choose two dividing points close to the midpoint to increase the size of the discarded interval. If you choose $\textit{mid}\pm\delta$, where $\delta>0$ is sufficiently small, comparing function values at this point is equivalent to determining the sign of the approximate derivative $\dfrac{f(\textit{mid}+\delta)-f(\textit{mid}-\delta)}{2\delta}$. Since the functions encountered in algorithmic competitions usually have good smoothness, you can roughly determine which side of $\textit{mid}$ the extreme point lies on based on this, achieving an efficiency close to binary search.

### Implementation

The pseudocode is as follows:

$$
\begin{array}{l}
\textbf{Algorithm}\operatorname{TernarySearch}(f,l,r):\\
\textbf{Input. } \text{A unimodal function } f(x) \text{ and its domain } [l,r].  \\
\textbf{Output. } \text{The maximizer }x^*\text{, up to an error of }\varepsilon\text{, and its value } f(x^*). \\
\textbf{Method. } \\
\begin{array}{ll}
1 & \textbf{while } r - l > \varepsilon\\
2 & \qquad \textit{mid}\gets (l+r)/2\\
3 & \qquad \textit{lmid}\gets \textit{mid} - \varepsilon / 3 \\
4 & \qquad \textit{rmid}\gets \textit{mid} + \varepsilon / 3 \\
5 & \qquad \textbf{if } f(\textit{lmid}) < f(\textit{rmid}) \\
6 & \qquad \qquad l\gets \textit{lmid} \\
7 & \qquad \textbf{else } \\
8 & \qquad \qquad r\gets \textit{rmid} \\
9 & x^* \gets (l+r)/2 \\
10& \textbf{return } x^*,~ f(x^*)
\end{array}
\end{array}
$$

???+ tip "Choice of Division Points"
    In the code, the division points are chosen as $\textit{mid} \pm \varepsilon / 3$ to ensure that the division points always lie strictly between the current $l$ and $r$, thereby avoiding infinite loops.

???+ info "Integer Case"
    If the domain of the function $f(x)$ is integers, then the above ternary search and the golden-section search described later should terminate when $r-l$ is very small. For cases where $r-l$ is very small, the maximum point needs to be found through brute-force traversal.

### Optimization: Golden-Section Search

If the cost of a single call to $f(x)$ is very high and the number of calls to $f(x)$ needs to be further reduced, the constant factor of ternary search can be further improved via golden-section search. This is also an important part of Hua Luogeng's optimization method.

In ternary search, each iteration requires two function calls, and the interval length is reduced to at most $1/2$ of its original length after a single iteration. This means that to achieve precision $\varepsilon$, at least

$$
2\log_2\dfrac{r-l}{\varepsilon}
$$

function calls are required. This is the best result that ternary search can achieve. If other division points are chosen, such as trisection points, the number of calls will further increase because the interval shrinks more slowly during each iteration.

The improvement idea of golden-section search is to reuse the division points that have already been calculated previously. Thus, except for the first iteration which requires two function calls, all subsequent iterations require only a single function call. Let the golden ratio be

$$
\phi = \dfrac{\sqrt{5}-1}{2} \approx 0.618.
$$

During each iteration, the chosen division points are the two left and right golden-section points:

$$
m^l = \phi l +(1-\phi)r,~m^r = (1-\phi)l+\phi r.
$$

Golden-section points divide a line segment with a self-similar structure. That is, $m^l$ is the left golden-section point of the segment $[l,r]$, and it is also the right golden-section point of the segment $[l,m^r]$. The advantage of choosing division points this way is that among the division points chosen in the $k>1$-th iteration, exactly one division point has already been calculated, and its calculation result can be directly reused.

![](./images/golden-section-search.svg)

After choosing the division points in this manner, to achieve precision $\varepsilon$, only

$$
1 + \log_{\phi^{-1}}\dfrac{r-l}{\varepsilon} \approx 1 + 1.44\log_2\dfrac{r-l}{\varepsilon}
$$

function calls are needed. Asymptotically, the number of function calls is smaller.

The pseudocode is as follows:

$$
\begin{array}{l}
\textbf{Algorithm}\operatorname{GoldenSectionSearch}(f,l,r):\\
\textbf{Input. } \text{A unimodal function } f(x) \text{ and its domain } [l,r].  \\
\textbf{Output. } \text{The maximizer }x^*\text{, up to an error of }\varepsilon\text{, and its value } f(x^*). \\
\textbf{Method. } \\
\begin{array}{ll}
1 & \textit{lmid} \gets \phi l + (1-\phi)r \\
2 & \textit{rmid} \gets (1-\phi)l + \phi r \\
3 & \textit{lval} \gets f(\textit{lmid}) \\
4 & \textit{rval} \gets f(\textit{rmid}) \\
5 & \textbf{while } r - l > \varepsilon \\
6 & \qquad \textbf{if } \textit{lval} > \textit{rval} \\
7 & \qquad \qquad r \gets \textit{rmid} \\
8 & \qquad \qquad \textit{rmid} \gets \textit{lmid} \\
9 & \qquad \qquad \textit{rval} \gets \textit{lval} \\
10& \qquad \qquad \textit{lmid} \gets \phi l + (1-\phi)r \\
11& \qquad \qquad \textit{lval} \gets f(\textit{lmid}) \\
12& \qquad \textbf{else} \\
13& \qquad \qquad l \gets \textit{lmid} \\
14& \qquad \qquad \textit{lmid} \gets \textit{rmid} \\
15& \qquad \qquad \textit{lval} \gets \textit{rval} \\
16& \qquad \qquad \textit{rmid} \gets (1-\phi)l + \phi r \\
17& \qquad \qquad \textit{rval} \gets f(\textit{rmid}) \\
18& x^* \gets (l+r)/2 \\
19& \textbf{return }x^*,~f(x^*)
\end{array}
\end{array}
$$

### Example Problem

???+ note "[Luogu P3382 - Ternary Search](https://www.luogu.com.cn/problem/P3382)"
    Given an $N$-th degree polynomial function and a range $[l, r]$, find the unique value of $x$ such that the function is monotonically increasing on $[l, x]$ and monotonically decreasing on $[x, r]$.
    
    ??? note "Solution"
        This problem asks for the value of the independent variable when an $N$-th degree function takes its maximum value in $[l, r]$. Obviously, ternary search can be used. The following implementation uses two trisection points and updates the interval endpoints to the actually compared division points; when the interval length is sufficiently small, it outputs the midpoint of the interval.
    
    ??? note "Reference Code"
        === "C++"
            ```cpp
            #include <cmath>
            #include <iomanip>
            #include <iostream>
            using namespace std;
        
            constexpr double eps = 1e-7;
            int N;
            double l, r, A[20], lmid, rmid;
        
            double f(double x) {
              double res = (double)0;
              for (int i = N; i >= 0; i--) res += A[i] * pow(x, i);
              return res;
            }
        
            int main() {
              cin.tie(nullptr)->sync_with_stdio(false);
              cin >> N >> l >> r;
              for (int i = N; i >= 0; i--) cin >> A[i];
              while (r - l > eps) {
                lmid = l + (r - l) / 3;
                rmid = r - (r - l) / 3;
                if (f(lmid) > f(rmid))
                  r = rmid;
                else
                  l = lmid;
              }
              cout << fixed << setprecision(6) << (l + r) / 2;
              return 0;
            }
            ```
        
        === "Python"
            ```python
            eps = 1e-7
            n, l, r = map(float, input().split())
            a = tuple(map(float, input().split()))[::-1]
        
        
            def f(x):
                return sum(x**i * j for i, j in enumerate(a))
        
        
            while r - l > eps:
                lmid = l + (r - l) / 3
                rmid = r - (r - l) / 3
                if f(lmid) > f(rmid):
                    r = rmid
                else:
                    l = lmid
            print(f"{(l + r) / 2:.6f}")
            ```

### Practice Problems

-   [UVa 1476 - Error Curves](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=447&page=show_problem&problem=4222)
-   [UVa 10385 - Duathlon](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=15&page=show_problem&problem=1326)
-   [UOJ 162 - [Tsinghua Training 2015] Bulb Testing](https://uoj.ac/problem/162)
-   [Luogu P7579 - "RdOI R2" Weighing](https://www.luogu.com.cn/problem/P7579)

## Fraction Programming

See also: [Fractional Programming](../misc/frac-programming.md)

Fractional programming is typically described as the following problem: each item has two attributes $c_i$ and $d_i$, and the goal is to select a subset of items in a certain way to maximize or minimize $\dfrac{\sum{c_i}}{\sum{d_i}}$.

Classic examples include the optimal ratio cycle, the optimal ratio spanning tree, etc.

Fractional programming can be solved using binary search.

## References and Notes

-   [Ternary search - Wikipedia](https://en.wikipedia.org/wiki/Ternary_search)
-   [Golden-section search - Wikipedia](https://en.wikipedia.org/wiki/Golden-section_search)
-   [Ternary search - CP Algorithms](https://cp-algorithms.com/num_methods/ternary_search.html)
