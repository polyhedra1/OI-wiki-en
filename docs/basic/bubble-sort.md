This page will briefly introduce bubble sort.

## Definition

Bubble sort is a simple sorting algorithm. During the execution of the algorithm, smaller elements slowly "bubble" to the top of the sequence, hence the name bubble sort.

## Algorithm

Its working principle is to check adjacent elements each time, and if the preceding element and the succeeding element satisfy the given sorting condition, swap the two adjacent elements. When no adjacent elements need to be swapped, the sorting is complete.

After $i$ scans, the last $i$ items of the sequence are guaranteed to be the $i$ largest items; therefore, scanning $n-1$ passes is sufficient to make the array sorted.

## Properties

### Stability

Bubble sort is a stable sorting algorithm.

### Time Complexity

When the sequence is completely sorted, bubble sort only needs to traverse the array once without performing any swap operations, yielding a time complexity of $O(n)$.

In the worst case, bubble sort needs to perform $\dfrac{(n-1)n}{2}$ swap operations, yielding a time complexity of $O(n^2)$.

The average time complexity of bubble sort is $O(n^2)$.

## Implementation

### Pseudocode

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{An array } A \text{ consisting of }n\text{ elements.} \\
2 & \textbf{Output. } A\text{ will be sorted in nondecreasing order stably.} \\
3 & \textbf{Method. }  \\
4 & \textit{flag}\gets \mathrm{True}\\
5 & \textbf{while }\textit{flag}\\
6 & \qquad \textit{flag}\gets \mathrm{False}\\
7 & \qquad\textbf{for }i\gets1\textbf{ to }n-1\\
8 & \qquad\qquad\textbf{if }A[i]>A[i + 1]\\
9 & \qquad\qquad\qquad \textit{flag}\gets \mathrm{True}\\
10 & \qquad\qquad\qquad \text{Swap } A[i]\text{ and }A[i + 1]
\end{array}
$$

=== "C++"
    ```cpp
    // Assuming the array size is n + 1, bubble sort starts from array index 1
    void bubble_sort(int *a, int n) {
      bool flag = true;
      while (flag) {
        flag = false;
        for (int i = 1; i < n; ++i) {
          if (a[i] > a[i + 1]) {
            flag = true;
            int t = a[i];
            a[i] = a[i + 1];
            a[i + 1] = t;
          }
        }
      }
    }
    ```

=== "Python"
    ```python
    def bubble_sort(a, n):
        flag = True
        while flag:
            flag = False
            for i in range(1, n):
                if a[i] > a[i + 1]:
                    flag = True
                    a[i], a[i + 1] = a[i + 1], a[i]

    ```

=== "Java"
    ```java
    // Assuming the array size is n + 1, bubble sort starts from array index 1
    static void bubble_sort(int[] a, int n) {
        boolean flag = true;
        while (flag) {
            flag = false;
            for (int i = 1; i < n; i++) {
                if (a[i] > a[i + 1]) {
                    flag = true;
                    int t = a[i];
                    a[i] = a[i + 1];
                    a[i + 1] = t;
                }
            }
        }
    }
    ```
