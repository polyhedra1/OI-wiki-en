This page will briefly introduce Quicksort.

## Definition

Quicksort, also known as partition-exchange sort, is a widely used sorting algorithm.

## Basic Principles and Implementation

### Algorithm

Quicksort sorts an array using [Divide and Conquer](./divide-and-conquer.md).

Quicksort consists of three steps:

1. Partition the sequence into two parts (while maintaining relative order conditions);
2. Recursively apply quicksort to the two sub-sequences;
3. No combination step is needed, because the sequence is already fully sorted at this point.

Unlike merge sort, the first step does not simply divide the sequence into front and back halves, but rather ensures relative ordering during the partitioning process. Specifically, the first step divides the sequence into two parts, ensuring that all numbers in the first sub-sequence are less than or equal to those in the second sub-sequence. To guarantee average time complexity, a pivot $m$ is usually chosen randomly to separate the two sub-sequences.

Next, maintain two pointers, $p$ and $q$, starting from the front and back respectively, and check whether the current numbers are placed in their correct positions (front or back). If a number is not in the correct position—for example, if the rear pointer $q$ encounters a number smaller than $m$—you can swap the numbers at positions $p$ and $q$, and then increment $p$ by one. Once the elements are correctly placed, move the pointers to continue processing until they meet.

In fact, quicksort does not specify how the first step must be implemented; both the process of selecting $m$ and the partitioning process have more than one implementation method.

In the third step, the sub-sequences are already sorted individually, and all elements in the first sub-sequence are less than or equal to those in the second sub-sequence, so they can simply be concatenated.

Below are basic implementations with a fixed pivot: a non-recursive C++ implementation that picks the last element of the current subarray, and a recursive C++ implementation and Python implementation that pick the first element. Because they do not use randomized pivot selection, they may degrade to $O(n^2)$ on sorted inputs and similar cases.

=== "C++"
    === "Non-Recursive Implementation[^ref2]"
        ```cpp
        struct Range {
          int start, end;

          Range(int s = 0, int e = 0) { start = s, end = e; }
        };

        template <typename T>
        void quick_sort(T arr[], const int len) {
          if (len <= 0) return;
          vector<Range> r(len);
          int p = 0;
          r[p++] = Range(0, len - 1);
          while (p) {
            Range range = r[--p];
            if (range.start >= range.end) continue;
            T mid = arr[range.end];
            int left = range.start, right = range.end - 1;
            while (left < right) {
              while (arr[left] < mid && left < right) left++;
              while (arr[right] >= mid && left < right) right--;
              std::swap(arr[left], arr[right]);
            }
            if (arr[left] >= arr[range.end])
              std::swap(arr[left], arr[range.end]);
            else
              left++;
            r[p++] = Range(range.start, left - 1);
            r[p++] = Range(left + 1, range.end);
          }
        }
        ```
    
    === "Recursive Implementation"
        ```cpp
        template <typename T>
        int partition(T A[], int low, int high) {
          T pivot = A[low];
          while (low < high) {
            while (low < high && pivot <= A[high]) --high;
            A[low] = A[high];
            while (low < high && A[low] <= pivot) ++low;
            A[high] = A[low];
          }
          A[low] = pivot;
          return low;
        }

        template <typename T>
        void quickSort(T A[], int low, int high) {
          if (low < high) {
            int pivot = partition(A, low, high);
            quickSort(A, low, pivot - 1);
            quickSort(A, pivot + 1, high);
          }
        }

        template <typename T>
        void quickSort(T A[], int len) {
          quickSort(A, 0, len - 1);
        }
        ```

=== "Python[^ref2]"
    ```python
    def quick_sort(alist, first, last):
        if first >= last:
            return
        mid_value = alist[first]
        low = first
        high = last
        while low < high:
            while low < high and alist[high] >= mid_value:
                high -= 1
            alist[low] = alist[high]
            while low < high and alist[low] < mid_value:
                low += 1
            alist[high] = alist[low]
        alist[low] = mid_value
        quick_sort(alist, first, low - 1)
        quick_sort(alist, low + 1, last)

    ```

## Properties

### Stability

Quicksort is an unstable sorting algorithm.

### Time Complexity

The best-case and average-case time complexities of quicksort are $O(n\log n)$, and the worst-case time complexity is $O(n^2)$.

For the best case, the pivot chosen at each step is the median of the sequence. The recurrence relation for the time complexity is $T(n) = 2T(\dfrac{n}{2}) + \Theta(n)$. By the Master Theorem, $T(n) = \Theta(n\log n)$.

For the worst case, the pivot chosen at each step is the extreme value of the sequence. The recurrence relation for the time complexity is $T(n) = T(n - 1) + \Theta(n)$. Summing this up yields $T(n) = \Theta(n^2)$.

The following expectation analysis assumes distinct keys and that the pivot is chosen uniformly at random from the current subarray at each step.

??? note "Proof"
    Below we prove that the time complexity of the algorithm in this case is $O(n\log n)$.
    
    **Lemma 1:** When quicksort is run on an array of $n$ elements, let $X$ be the number of distinct pairs of elements compared during the partitioning process. Then the time complexity of quicksort is $O(n + X)$.
    
    Each partition selects an element as a pivot, so there are at most $n$ partitions. Moreover, since each pair of elements is compared a constant number of times during partitioning, the comparison workload and the number of other basic operations are of the same order of magnitude. Thus, the total time complexity is $O(n + X)$.
    
    Let $a_i$ be the $i$-th smallest number in the original array. Define $A_{i,j}$ as $\{ a_i, a_{i+1}, \dots, a_j \}$, and let $X_{i,j}$ be a discrete random variable taking values $0$ or $1$ indicating whether $a_i$ and $a_j$ are compared during the sorting process.
    
    Clearly, the pivot chosen at each step is distinct, and elements are only compared with the pivot. Therefore, the number of distinct compared pairs is
    
    $$
    \begin{aligned} X = \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {j = i + 1} ^ n X_{i,j} \end{aligned}
    $$
    
    By linearity of expectation,
    
    $$
    \begin{aligned} E[X] & = E \left[ \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {j = i + 1} ^ n X_{i,j} \right] \\ & = \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {j = i + 1} ^ n E[X_{i,j}] \\ & = \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {j = i + 1} ^ n P(a_i\ \text{Sum}\ a_j\ \text{Compare}) \end{aligned}
    $$
    
    **Lemma 2:** A necessary and sufficient condition for $a_i$ and $a_j$ to be compared is that either $a_i$ or $a_j$ is the first pivot selected in the set $A_{i,j}$.
    
    We first prove necessity: if neither $a_i$ nor $a_j$ is the first pivot selected in $A_{i,j}$, then $a_i$ and $a_j$ are not compared.
    
    If neither $a_i$ nor $a_j$ is the first pivot selected in $A_{i,j}$, there must exist some $x$ such that $i < x < j$, and $a_x$ is the first pivot selected in $A_{i,j}$. In the partition with $a_x$ as the pivot, $a_i$ and $a_j$ are partitioned into two different sub-sequences of the array, so $a_i$ and $a_j$ will never be compared afterwards. Furthermore, because elements are only compared against the pivot, $a_i$ and $a_j$ are not compared before or during this partition. Thus, $a_i$ and $a_j$ are not compared.
    
    Next, we prove sufficiency: if either $a_i$ or $a_j$ is the first pivot selected in $A_{i,j}$, then $a_i$ and $a_j$ are compared.
    
    Without loss of generality, assume $a_i$ is the first pivot selected in $A_{i,j}$. Since no other number in $A_{i,j}$ has been chosen as a pivot yet, all elements in $A_{i,j}$ are in the same sub-sequence of the array. In the partition with $a_i$ as the pivot, $a_i$ is compared with all other elements in the current sub-sequence, so $a_i$ and $a_j$ are also compared.
    
    Consider computing $P(a_i\ \text{and}\ a_j\ \text{are compared})$. Before any element in $A_{i,j}$ is chosen as a pivot, all elements in $A_{i,j}$ reside in the same sub-sequence of the array. Therefore, every element in $A_{i,j}$ has an equal probability of becoming the pivot first. Since there are $j - i + 1$ elements in $A_{i,j}$, by Lemma 2,
    
    $$
    P(a_i \text{Sum} a_j \text{Compare}) = P(a_i \text{Or} a_j \text{is a set} A_{i,j} \text{first selected pivot}) = \dfrac{2}{j-i+1}
    $$
    
    Therefore,
    
    $$
    \begin{aligned} E[X] & = \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {j = i + 1} ^ n P(a_i\ \text{Sum}\ a_j\ \text{Compare}) \\ & = \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {j = i + 1} ^ n \dfrac{2}{j - i + 1} \\ & = \sum \limits _ {i = 1} ^ {n - 1} \sum \limits _ {k = 2} ^ {n - i + 1} \dfrac{2}{k} \\ & = \sum \limits _ {i = 1} ^ {n - 1} O(\log n) \\ & = O(n \log n) \end{aligned}
    $$
    
    From this, the expected time complexity of quicksort is $O(n \log n)$.

Randomized pivot selection reduces the probability of encountering the worst-case partition. In addition, the memory access pattern of quicksort exhibits the principle of locality, which helps it achieve good performance in practice.[^ref1]

## Optimizations

### Naive Optimization Ideas

If quicksort is implemented using only the basic idea above (or by directly copying the template), it generally cannot pass [Luogu P1177 Template - Quicksort](https://www.luogu.com.cn/problem/P1177), because data can be constructed to degrade naive quicksort to $O(n^2)$.

Therefore, we need to optimize the naive quicksort idea. There are three common optimization strategies[^ref3]:

-   Use **median-of-three (i.e., choosing the median of the first, last, and middle elements)** to select the pivot element for the two sub-sequences. This avoids degradation caused by extreme data (such as strictly ascending or descending sequences).
-   Use **Insertion Sort** when the sequence is short, as it is more efficient.
-   After each partition pass, **group elements equal to the pivot around the pivot**, which avoids degradation caused by extreme data (such as sequences where most elements are identical).

Several well-established quicksort optimization methods are listed below.

### 3-Way Quicksort

#### Definition

3-way quicksort divides elements into three parts according to their relation to the pivot. Its algorithmic idea is based on the solution to the [Dutch National Flag Problem](https://en.wikipedia.org/wiki/Dutch_national_flag_problem).

#### Algorithm

Unlike the original quicksort, 3-way quicksort divides the array to be sorted into three parts after randomly selecting a pivot $m$: elements less than $m$, equal to $m$, and greater than $m$. This achieves the effect of clustering elements equal to the pivot around it.

#### Properties

3-way quicksort is far more efficient than original quicksort when processing arrays with many duplicate values. Its best-case time complexity is $O(n)$.

#### Implementation

3-way quicksort is very simple to implement. Below is a reference implementation of 3-way quicksort.

=== "C++"
    ```cpp
    // Template parameter T represents the element type, which requires the less-than (<) operator
    template <typename T>
    // arr is the array to be sorted, len is the array length
    void quick_sort(T arr[], const int len) {
      if (len <= 1) return;
      // Randomly select a pivot
      const T pivot = arr[rand() % len];
      // i: index of the current element being processed
      // arr[0, j): stores elements smaller than the pivot
      // arr[k, len): stores elements greater than the pivot
      int i = 0, j = 0, k = len;
      // Complete one partition of 3-way quicksort, dividing the sequence into:
      // Elements < pivot | Elements == pivot | Elements > pivot
      while (i < k) {
        if (arr[i] < pivot)
          swap(arr[i++], arr[j++]);
        else if (pivot < arr[i])
          swap(arr[i], arr[--k]);
        else
          i++;
      }
      // Recursively perform quicksort on the two sub-sequences
      quick_sort(arr, j);
      quick_sort(arr + k, len - k);
    }
    ```

=== "Python[^ref2]"
    ```python
    def quick_sort(arr, l, r):
        if l >= r:
            return
        random_index = random.randint(l, r)
        pivot = arr[random_index]
        arr[l], arr[random_index] = arr[random_index], arr[l]
        i = l + 1
        j = l
        k = r + 1
        while i < k:
            if arr[i] < pivot:
                arr[i], arr[j + 1] = arr[j + 1], arr[i]
                j += 1
                i += 1
            elif arr[i] > pivot:
                arr[i], arr[k - 1] = arr[k - 1], arr[i]
                k -= 1
            else:
                i += 1
        arr[l], arr[j] = arr[j], arr[l]
        quick_sort(arr, l, j - 1)
        quick_sort(arr, k, r)

    ```

### Introsort

#### Definition

Introsort (Introspective sort)[^ref4] is a hybrid sorting algorithm combining quicksort and [Heap Sort](./heap-sort.md), invented by David Musser in 1997. Introsort is essentially an optimization of quicksort that guarantees a worst-case time complexity of $O(n\log n)$.

#### Properties

Introsort sets a depth limit on quicksort partitioning, usually bounded by $2\lfloor \log_2n \rfloor$[^ref5]. When this limit is exceeded, it switches to heap sort. This preserves the memory locality of quicksort while preventing its performance from degrading to $O(n^2)$ in certain cases.

#### Implementation

Since June 2000, the implementation of the `sort()` function in SGI C++ STL's `stl_algo.h` has adopted the introsort algorithm.

## Linear Selection of the $k$-th Order Statistic

In the code examples below, the $k$-th order statistic (the element at index $k$ in ascending order) is defined as the element at the $k$-th position when the sequence is sorted in ascending order (0-indexed).

The simplest way to find the $k$-th order statistic is to sort first and then directly find the element at index $k$. The time complexity of this approach is $O(n\log n)$, which is inefficient for this problem.

We can solve this problem using the idea of quicksort. Consider the partitioning process of quicksort. After the "partition" step of quicksort, the sequence $A_{p} \cdots A_{r}$ is divided into $A_{p} \cdots A_{q}$ and $A_{q+1} \cdots A_{r}$. We can then determine whether we only need to recurse on the left or the right side by comparing $k$ with the number of elements on the left ($q - p + 1$).

Like quicksort, the time complexity of this method depends on the pivot chosen at each partition step. If pivots are chosen randomly, it can be proven that the expected time complexity of the program is $O(n)$.

???+ note "Reference Implementation"
    ```cpp
    // Template parameter T represents the element type, which requires the less-than (<) operator
    template <typename T>
    // arr is the search range array, rk is the target rank (0-indexed), len is the array length
    T find_kth_element(T arr[], int rk, const int len) {
      if (len <= 1) return arr[0];
      // Randomly select a pivot
      const T pivot = arr[rand() % len];
      // i: index of the current element being processed
      // arr[0, j): stores elements smaller than the pivot
      // arr[k, len): stores elements greater than the pivot
      int i = 0, j = 0, k = len;
      // Complete one partition of 3-way quicksort, dividing the sequence into:
      // Elements smaller than pivot | Elements equal to pivot | Elements greater than pivot
      while (i < k) {
        if (arr[i] < pivot)
          swap(arr[i++], arr[j++]);
        else if (pivot < arr[i])
          swap(arr[i], arr[--k]);
        else
          i++;
      }
      // Recursively search the appropriate sub-range for the element at ascending index k based on the target rank and partition boundaries
      // If the count of elements smaller than the pivot is greater than k, the element at ascending index k must be smaller than the pivot
      // element
      if (rk < j) return find_kth_element(arr, rk, j);
      // Otherwise, if the sum of elements smaller and equal to the pivot is still less than k,
      // then the element at ascending index k must be greater than the pivot
      else if (rk >= k)
        return find_kth_element(arr + k, rk - k, len - k);
      // Otherwise, the pivot is the element at ascending index k
      return pivot;
    }
    ```

### Median of Medians

The median of medians provides a deterministic way to choose the pivot during the partitioning process, allowing the algorithm for finding the $k$-th order statistic to achieve linear time complexity even in the worst case.

The workflow of the algorithm is as follows:

1. Divide the sequence into $\lceil n/5\rceil$ groups, with at most five elements per group, keeping any trailing group with fewer than five elements;
2. Sort each group and find its median, taking the smaller median in case of even lengths;
3. Recursively select the median of these medians as the pivot, perform a 3-way partition into less than, equal to, and greater than the pivot, and only recurse into the strictly less than or strictly greater than interval containing the target.

#### Proof of Time Complexity

Let the number of groups of medians be $g=\lceil n/5\rceil$. There are at least $\lfloor g/2\rfloor$ group medians on each side of the pivot (including equality); excluding the trailing group, each complete group contributes at least three elements that are either no greater than or no less than the pivot. Consequently, there are at least $3n/10-O(1)$ such elements on each side, and the sizes of both the strictly less than and strictly greater than intervals are at most $7n/10+O(1)$. The equal-value interval is not recursed into. Grouping, finding the median of each group, and partitioning take a total of $O(n)$ time. Putting this together, we obtain the following inequality:

$$
T(n)\le T(\lceil n/5\rceil)+T(7n/10+O(1))+O(n).
$$

Choose fixed constants $a, b$ such that the sum of the two recursive sizes on the right-hand side is at most $9n/10+a$, and the non-recursive cost is at most $bn$. When $n\ge20a$, this sum is at most $19n/20$. Under the inductive hypothesis $T(m)\le cm$, we only need to choose $c\ge20b$ and increase $c$ to cover a finite number of base cases, giving $T(n)\le19cn/20+bn\le cn$. Therefore, the worst-case time complexity is $O(n)$.

## References and Notes

[^ref1]: [C++ Performance Juicer: Principle of Locality - I'm Root lee !](http://irootlee.com/juicer_locality/)

[^ref2]: [Algorithm Implementation/Sorting/Quicksort - Wikibooks, open books for an open world](https://zh.wikibooks.org/wiki/%E7%AE%97%E6%B3%95%E5%AE%9E%E7%8E%B0/%E6%8E%92%E5%BA%8F/%E5%BF%AB%E9%80%9F%E6%8E%92%E5%BA%8F)

[^ref3]: [Three Quicksort Variants and Quicksort Optimizations](https://blog.csdn.net/insistGoGo/article/details/7785038)

[^ref4]: [introsort](https://en.wikipedia.org/wiki/Introsort)

[^ref5]: For example, [libstdc++ 14.2.0: `__introsort_loop` and `__sort`](https://github.com/gcc-mirror/gcc/blob/releases/gcc-14.2.0/libstdc%2B%2B-v3/include/bits/stl_algo.h#L1876-L1908). In practice, limiting the depth to $O(\log n)$ and switching to heap sort when the limit is reached guarantees an overall time complexity of $O(n\log n)$.
