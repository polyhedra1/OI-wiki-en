This page will briefly introduce bucket sort.

## Definition

Bucket sort is a sorting algorithm suitable for situations where the value range of the data to be sorted is large, but the values are distributed relatively evenly.

## Algorithm

Bucket sort proceeds through the following steps:

1.  Set up a quantitative array of empty buckets;
2.  Iterate through the sequence and place each element into its corresponding bucket;
3.  Sort each non-empty bucket;
4.  Concatenate the elements from all non-empty buckets back into the original sequence.

## Properties

### Stability

If a stable inner sorting algorithm is used, and the relative order of elements is preserved when inserting them into the buckets, then bucket sort is a stable sorting algorithm.

Since the number of elements in each bucket is typically small, insertion sort is commonly used. In this case, bucket sort is a stable sorting algorithm.

### Time Complexity

Let $n$ be the number of elements and $k$ be the number of buckets. If the elements are independent and uniformly distributed across the buckets, the average time complexity of bucket sort is $O(n + n^2/k + k)$ (partitioning the range into $k$ blocks + sorting + recombining elements). When $k\approx n$, this simplifies to $O(n)$ [^ref1].

The worst-case time complexity of bucket sort is $O(n^2+k)$.

## Implementation

In the following, the 1-based indexing `a[]` is used, with the constraints $0\le a_i\le w$ and $0\le n<N$, where $w$ is the upper bound of the maximum key value.

=== "C++"
    ```cpp
    constexpr int N = 100010;

    int n, w, a[N];
    vector<int> bucket[N];

    void insertion_sort(vector<int>& A) {
      for (int i = 1; i < A.size(); ++i) {
        int key = A[i];
        int j = i - 1;
        while (j >= 0 && A[j] > key) {
          A[j + 1] = A[j];
          --j;
        }
        A[j + 1] = key;
      }
    }

    void bucket_sort() {
      if (n == 0) return;
      auto bucket_size = unsigned(w / n) + 1;
      for (int i = 0; i < n; ++i) {
        bucket[i].clear();
      }
      for (int i = 1; i <= n; ++i) {
        bucket[a[i] / bucket_size].push_back(a[i]);
      }
      int p = 0;
      for (int i = 0; i < n; ++i) {
        insertion_sort(bucket[i]);
        for (int j = 0; j < bucket[i].size(); ++j) {
          a[++p] = bucket[i][j];
        }
      }
    }
    ```

=== "Python"
    ```python
    N = 100010
    w = n = 0
    a = [0] * N
    bucket = [[] for i in range(N)]


    def insertion_sort(A):
        for i in range(1, len(A)):
            key = A[i]
            j = i - 1
            while j >= 0 and A[j] > key:
                A[j + 1] = A[j]
                j -= 1
            A[j + 1] = key


    def bucket_sort():
        if n == 0:
            return
        bucket_size = w // n + 1
        for i in range(0, n):
            bucket[i].clear()
        for i in range(1, n + 1):
            bucket[a[i] // bucket_size].append(a[i])
        p = 0
        for i in range(0, n):
            insertion_sort(bucket[i])
            for j in range(0, len(bucket[i])):
                p += 1
                a[p] = bucket[i][j]

    ```

## References and Notes

[^ref1]: [Bucket sort - Wikipedia](https://en.wikipedia.org/wiki/Bucket_sort#Average-case_analysis)
