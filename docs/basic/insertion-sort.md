This article will briefly introduce insertion sort.

## Definition

Insertion sort is a simple and intuitive sorting algorithm. It works by dividing the elements to be sorted into two parts: "sorted" and "unsorted". In each step, an "unsorted" element is selected and inserted into its correct position within the "sorted" part.

A real-world analogy to insertion sort is sorting playing cards in your hand: drawing a card from the table, inserting it into your hand according to its rank, and then drawing the next card.

![insertion sort animate example](images/insertion-sort-animate.svg)

## Properties

### Stability

Insertion sort is a stable sorting algorithm.

### Time Complexity

The best-case time complexity of insertion sort is $O(n)$, making it very efficient when the array is nearly sorted.

The worst-case and average-case time complexities of insertion sort are both $O(n^2)$.

## Implementation

### Pseudocode

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{An array } A \text{ consisting of }n\text{ elements.} \\
2 & \textbf{Output. } A\text{ will be sorted in nondecreasing order stably.} \\
3 & \textbf{Method. }  \\
4 & \textbf{for } i\gets 2\textbf{ to }n\\
5 & \qquad \textit{key}\gets A[i]\\
6 & \qquad j\gets i-1\\
7 & \qquad\textbf{while }j>0\textbf{ and }A[j]>\textit{key}\\
8 & \qquad\qquad A[j + 1]\gets A[j]\\
9 & \qquad\qquad j\gets j - 1\\
10 & \qquad A[j + 1]\gets \textit{key}
\end{array}
$$

=== "C++"
    ```cpp
    void insertion_sort(int arr[], int len) {
      for (int i = 1; i < len; ++i) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = key;
      }
    }
    ```

=== "Python"
    ```python
    def insertion_sort(arr, n):
        for i in range(1, n):
            key = arr[i]
            j = i - 1
            while j >= 0 and arr[j] > key:
                arr[j + 1] = arr[j]
                j -= 1
            arr[j + 1] = key

    ```

=== "Java"
    ```java
    public static void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
    ```

## Binary Insertion Sort

Insertion sort can also be optimized using binary search, which provides a more noticeable performance improvement when sorting a larger number of elements.

### Time Complexity

Binary insertion sort uses binary search to determine the insertion position, reducing the total number of comparisons to $O(n\log n)$. However, it still requires shifting $\Theta(n^2)$ elements in the worst case, so its worst-case time complexity remains $\Theta(n^2)$.

### Implementation

=== "C++"
    ```cpp
    void insertion_sort(int arr[], int len) {
      if (len < 2) return;
      for (int i = 1; i != len; ++i) {
        int key = arr[i];
        auto index = upper_bound(arr, arr + i, key) - arr;
        // Use memmove to move elements, faster than a for loop; time complexity remains O(n)
        memmove(arr + index + 1, arr + index, (i - index) * sizeof(int));
        arr[index] = key;
      }
    }
    ```
