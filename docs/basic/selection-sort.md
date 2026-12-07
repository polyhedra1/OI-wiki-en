This page will briefly introduce selection sort.

## Definition

Selection sort is a simple and intuitive sorting algorithm. Its working principle is to find the $i$-th smallest element each time (that is, the minimum element in $A_{i..n}$), and then swap this element with the element at the $i$-th position of the array.

![selection sort animate example](images/selection-sort-animate.svg)

## Properties

### Stability

The stability of selection sort depends on its specific implementation.

If a linked list is used, since arbitrary insertion and deletion in a linked list take $O(1)$ time, there is no need to use a swap operation: each time the minimum element is selected from the unsorted part (if there are duplicates, the first one is chosen), it is inserted before the first element of the unsorted part, thereby guaranteeing stability.

Array implementations generally use `swap` to move the minimum element into the sorted part to reduce the number of element movements, making it unstable.

The implementation examples given below are all based on the exchange of array elements, and thus they are **unstable**.

### Time Complexity

The best-case, average-case, and worst-case time complexities of selection sort are all $O(n^2)$.

## Code Implementation

### Pseudocode

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{An array } A \text{ consisting of }n\text{ elements.} \\
2 & \textbf{Output. } A\text{ will be sorted in nondecreasing order.} \\
3 & \textbf{Method. }  \\
4 & \textbf{for } i\gets 1\textbf{ to }n-1\\
5 & \qquad \textit{ith}\gets i\\
6 & \qquad \textbf{for }j\gets i+1\textbf{ to }n\\
7 & \qquad\qquad\textbf{if }A[j]<A[\textit{ith}]\\
8 & \qquad\qquad\qquad \textit{ith}\gets j\\
9 & \qquad \text{swap }A[i]\text{ and }A[\textit{ith}]\\
\end{array}
$$

=== "C++"
    ```cpp
    #include <utility>

    void selection_sort(int* a, int n) {
      for (int i = 1; i < n; ++i) {
        int ith = i;
        for (int j = i + 1; j <= n; ++j) {
          if (a[j] < a[ith]) {
            ith = j;
          }
        }
        std::swap(a[i], a[ith]);
      }
    }
    ```

=== "Python"
    ```python
    def selection_sort(a, n):
        for i in range(1, n):
            ith = i
            for j in range(i + 1, n + 1):
                if a[j] < a[ith]:
                    ith = j
            a[i], a[ith] = a[ith], a[i]

    ```

=== "Java"
    ```java
    // arr array is 1-indexed
    static void selection_sort(int[] arr, int n) {
        for (int i = 1; i < n; i++) {
            int ith = i;
            for (int j = i + 1; j <= n; j++) {
                if (arr[j] < arr[ith]) {
                    ith = j;
                }
            }
            // swap
            int temp = arr[i];
            arr[i] = arr[ith];
            arr[ith] = temp;
        }
    }
    ```
