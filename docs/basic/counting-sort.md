Prerequisite Knowledge: [Prefix Sum](./prefix-sum.md)

???+ warning "Warning"
    This page is not about [**Radix Sort**](./radix-sort.md).

This page will briefly introduce counting sort.

## Definition

Counting sort is a sorting algorithm with linear time complexity.

## Algorithm

The working principle of counting sort is to use an extra array $C$, where the $i$-th element is the count of elements in the array to be sorted $A$ whose value is equal to $i$, and then place the elements of $A$ into their correct positions based on array $C$. [^ref1]

Its workflow is divided into three steps:

1. Calculate the frequency of each number;
2. Compute the [prefix sum](./prefix-sum.md) of the frequencies of each number;
3. Use the prefix sums of the frequencies to calculate the rank of each number from right to left.

### Reasons for Computing Prefix Sums

Reconstructing based on frequencies can sort pure keys and handle duplicate values; if you want to stably rearrange the original records, you can use the prefix sums of frequencies to determine the output positions.

By computing the prefix sum for each entry in the extra array $C$ and combining it with the value of each entry, we can determine a unique rank for duplicate elements:

Each entry in the extra array $C$ records the number of elements corresponding to that key value, and the prefix sum of that entry is the rank of the last element with the same value.

If we iterate through $A$ in reverse order, it is clear that the sorted array will preserve the original relative order of $A$ (for identical key values), which yields a stable sorting algorithm.

![counting sort animate example](images/counting-sort-animate.svg)

## Properties

### Stability

Counting sort is a stable sorting algorithm.

### Time Complexity

The time complexity of counting sort is $O(n+w)$, where $w$ represents the value range size of the data to be sorted.

## Code Implementation

### Pseudocode

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{An array } A \text{ consisting of }n\text{ positive integers no greater than } w. \\
2 & \textbf{Output. } \text{Array }A\text{ after sorting in nondecreasing order stably.} \\
3 & \textbf{Method. }  \\
4 & \textbf{for }i\gets0\textbf{ to }w\\
5 & \qquad \textit{cnt}[i]\gets0\\
6 & \textbf{for }i\gets1\textbf{ to }n\\
7 & \qquad \textit{cnt}[A[i]]\gets\textit{cnt}[A[i]]+1\\
8 & \textbf{for }i\gets1\textbf{ to }w\\
9 & \qquad \textit{cnt}[i]\gets \textit{cnt}[i]+\textit{cnt}[i-1]\\
10 & \textbf{for }i\gets n\textbf{ downto }1\\
11 & \qquad B[\textit{cnt}[A[i]]]\gets A[i]\\
12 & \qquad \textit{cnt}[A[i]]\gets \textit{cnt}[A[i]]-1\\
13 & \textbf{return } B
\end{array}
$$

=== "C++"
    ```cpp
    #include <cstring>
    constexpr int MAXN = 1010;
    constexpr int MAXW = 100010;

    int cnt[MAXW], b[MAXN];

    int* counting_sort(int* a, int n, int w) {
      memset(cnt, 0, sizeof(cnt));
      for (int i = 1; i <= n; ++i) ++cnt[a[i]];
      for (int i = 1; i <= w; ++i) cnt[i] += cnt[i - 1];
      for (int i = n; i >= 1; --i) b[cnt[a[i]]--] = a[i];
      return b;
    }
    ```

=== "Python"
    ```python
    def counting_sort(a, n, w):
        b = [0] * (n + 1)
        cnt = [0] * (w + 1)
        for i in range(1, n + 1):
            cnt[a[i]] += 1
        for i in range(1, w + 1):
            cnt[i] += cnt[i - 1]
        for i in range(n, 0, -1):
            b[cnt[a[i]]] = a[i]
            cnt[a[i]] -= 1
        return b

    ```

## References and Notes

[^ref1]: [Counting sort - Wikipedia](https://en.wikipedia.org/wiki/Counting_sort)
