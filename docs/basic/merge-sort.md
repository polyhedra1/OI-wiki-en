This page introduces merge sort and its application in counting inversions.

## Definition

Merge sort is an efficient, stable, comparison-based sorting algorithm.

## Properties

Merge sort uses a divide-and-conquer approach to sort segments of an array and then merge them. Its time complexity is $\Theta (n \log n)$ in the best, worst, and average cases, and its space complexity is $\Theta (n)$.

Merge sort can be implemented using only $\Theta (1)$ auxiliary space, but for convenience, an auxiliary array of the same length as the original array is typically used.

## Algorithm

### Merging

The core of merge sort is the merge process: combining two sorted arrays `a` and `b` into a single sorted array `c`.

Iterate through `a[i]` and `b[j]` from left to right, writing the smaller element to `c[k]` at each step. When one array is exhausted, append the remaining elements of the other array to `c`.

To ensure the stability of the sort, when the first element of the front segment is less than or equal to the first element of the back segment (`a[i] <= b[j]`), it should be placed into `c[k]` as the minimum value.

#### Implementation

=== "C/C++"
    === "Array Implementation"
        ```cpp
        void merge(const int* a, size_t aLen, const int* b, size_t bLen, int* c) {
          size_t i = 0, j = 0, k = 0;
          while (i < aLen && j < bLen) {
            if (b[j] < a[i]) {  // <!> Check b[j] < a[i] first to ensure stability
              c[k] = b[j];
              ++j;
            } else {
              c[k] = a[i];
              ++i;
            }
            ++k;
          }
          // One array is empty, merge the remaining non-empty array into c
          for (; i < aLen; ++i, ++k) c[k] = a[i];
          for (; j < bLen; ++j, ++k) c[k] = b[j];
        }
        ```
    
    === "Pointer Implementation"
        ```cpp
        void merge(const int* aBegin, const int* aEnd, const int* bBegin,
                   const int* bEnd, int* c) {
          while (aBegin != aEnd && bBegin != bEnd) {
            if (*bBegin < *aBegin) {
              *c = *bBegin;
              ++bBegin;
            } else {
              *c = *aBegin;
              ++aBegin;
            }
            ++c;
          }
          for (; aBegin != aEnd; ++aBegin, ++c) *c = *aBegin;
          for (; bBegin != bEnd; ++bBegin, ++c) *c = *bBegin;
        }
        ```
    
    You can also use the `std::merge` function from the `<algorithm>` library, which is used in the same way as the pointer-based implementation above.

=== "Python"
    ```python
    def merge(a, b):
        i, j = 0, 0
        c = []
        while i < len(a) and j < len(b):
            # <!> Check b[j] < a[i] first to ensure stability
            if b[j] < a[i]:
                c.append(b[j])
                j += 1
            else:
                c.append(a[i])
                i += 1
        # One array is empty, merge the remaining non-empty array into c
        c.extend(a[i:])
        c.extend(b[j:])
        return c

    ```

### Divide and Conquer Implementation

1.  When the array length is $1$, the array is already sorted and does not need to be decomposed.
2.  When the array length is greater than $1$, the array is likely not sorted. In this case, divide the array into two segments and check if each segment is sorted (using step 1). If they are sorted, merge them into a single sorted array; otherwise, repeat step 2 for the unsorted segments, then merge.

Using mathematical induction, it can be proven that this process transforms an array into a sorted one.

To ensure the complexity of the sort, the array is typically divided into two segments of nearly equal length ($\textit{mid} = \left\lfloor \dfrac{l + r}{2} \right\rfloor$).

#### Implementation

Note that the intervals represented in the code below are $[l, r)$, $[l, \textit{mid})$, and $[\textit{mid}, r)$.

=== "C/C++"
    ```cpp
    void merge_sort(int* a, int l, int r) {
      if (r - l <= 1) return;
      // Divide
      int mid = l + ((r - l) >> 1);
      merge_sort(a, l, mid);
      merge_sort(a, mid, r);
      // Merge
      std::vector<int> tmp(r - l);  // Allocate buffer only for this merge interval
      merge(a + l, a + mid, a + mid, a + r, tmp.data());
      for (int i = l; i < r; ++i) a[i] = tmp[i - l];
    }
    ```

=== "Python"
    ```python
    def merge_sort(a, ll, rr):
        if rr - ll <= 1:
            return
        # Divide
        mid = (rr + ll) // 2
        merge_sort(a, ll, mid)
        merge_sort(a, mid, rr)
        # Merge
        a[ll:rr] = merge(a[ll:mid], a[mid:rr])

    ```

### Iterative (Bottom-Up) Implementation

It is known that when an array has a length of $1$, it is already sorted.

Divide the entire array into segments of length $1$.

Merge two sorted segments of length $1$ from left to right to obtain a series of sorted segments of length $\le 2$.

Merge two sorted segments of length $\le 2$ from left to right to obtain a series of sorted segments of length $\le 4$.

Merge two sorted segments of length $\le 4$ from left to right to obtain a series of sorted segments of length $\le 8$.

……

Repeat the above process until only one sorted segment remains, which is the sorted original array.

???+ note "Why $\le$ instead of $=$?"
    The array length is likely not a power of $2$. In this case, the final segment might be shorter than the others, or there might not be another segment available to merge with it.

#### Implementation

=== "C/C++"
    ```cpp
    void merge_sort(int* a, size_t n) {
      std::vector<int> tmp(n);  // Merge buffer is the same length as input
      for (size_t seg = 1; seg < n; seg <<= 1) {
        for (size_t left1 = 0; left1 < n - seg;
             left1 += seg + seg) {  // n - seg: No need to merge if only one segment remains
          size_t right1 = left1 + seg;
          size_t left2 = right1;
          size_t right2 = std::min(left2 + seg, n);  // <!> Note the boundary of the last segment
          merge(a + left1, a + right1, a + left2, a + right2,
                tmp.data() + left1);  // pointer-style merge
          for (size_t i = left1; i < right2; ++i) a[i] = tmp[i];
        }
      }
    }
    ```

=== "Python"
    ```python
    def merge_sort_iterative(a):
        seg = 1
        while seg < len(a):
            for l1 in range(0, len(a) - seg, seg + seg):
                r1 = l1 + seg
                l2 = r1
                r2 = l2 + seg
                a[l1:r2] = merge(a[l1:r1], a[l2:r2])
            seg <<= 1

    ```

## Inversions

Related reading and reference implementation: [Inversions](../math/permutation.md#inversion-number)

An inversion is an ordered pair $(i, j)$ such that $i < j$ and $a_i > a_j$.

A sorted array contains no inversions. During the merge operation of merge sort, every time the first element of the back segment is taken as the current minimum, the number of remaining elements in the front segment is added to the total count of inversions reduced by the merge operation. Therefore, the time complexity for counting inversions using merge sort is $\Theta (n \log n)$. Additionally, inversion counting can be solved using a Fenwick Tree or a Segment Tree, also with a time complexity of $O(n \log n)$; for a detailed explanation of this algorithm, see the corresponding description in [Fenwick Tree](../ds/fenwick.md#global-inversions-global-two-dimensional-partial-order). Reference implementations for both algorithms can be found in the [Inversions](../math/permutation.md#inversion-number) section.

## External Links

-   [Merge Sort - GeeksforGeeks](https://www.geeksforgeeks.org/merge-sort/)
-   [Merge Sort - Wikipedia](https://en.wikipedia.org/wiki/Merge_sort)
-   [Inversion (discrete mathematics) - Wikipedia](https://en.wikipedia.org/wiki/Inversion_(discrete_mathematics))
