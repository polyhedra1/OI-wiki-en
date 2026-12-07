???+ warning "Note"
    This page does not introduce [**Counting Sort**](./counting-sort.md).

This page provides a brief introduction to Radix Sort.

## Definition

Radix sort is a non-comparative sorting algorithm, originally used to solve the problem of sorting punched cards. Radix sort breaks down the elements to be sorted into $k$ keys and completes the sorting of all elements by sorting each key one by one.

If the comparison is performed in the order from the $1$st key to the $k$th key, this radix sort is called MSD (Most Significant Digit first) radix sort.

If the comparison is performed in the order from the $k$th key to the $1$st key, this radix sort is called LSD (Least Significant Digit first) radix sort.

## Comparison of k-Key Elements

Let $a_i$ denote the $i$-th key of element $a$.

Suppose an element has $k$ keys. For two elements $a$ and $b$, the default comparison method is:

-   Compare the $1$st keys $a_1$ and $b_1$. If $a_1 < b_1$, then $a < b$; if $a_1 > b_1$, then $a > b$; if $a_1 = b_1$, proceed to the next step.
-   Compare the $2$nd keys $a_2$ and $b_2$. If $a_2 < b_2$, then $a < b$; if $a_2 > b_2$, then $a > b$; if $a_2 = b_2$, proceed to the next step.
-   ……
-   Compare the $k$-th keys $a_k$ and $b_k$. If $a_k < b_k$, then $a < b$; if $a_k > b_k$, then $a > b$; if $a_k = b_k$, then $a = b$.

Examples:

-   When comparing natural numbers, if you align them by the units digit and pad with $0$s at higher positions, the $i$-th digit from the left can serve as the $i$-th key.
-   When comparing strings lexicographically, the $i$-th character from the left can serve as the $i$-th key.
-   The default comparison method for `std::pair` and `std::tuple` in C++ is the same as described above.

## MSD Radix Sort

Based on the comparison method for $k$-key elements, one can think: first compare the $1$st keys of all elements to determine their approximate relative order; then, for **elements with the same $1$st key**, compare their $2$nd keys... and so on.

Since the comparison is performed in order from the $1$st key to the $k$th key, the sorting algorithm derived from this idea is called MSD (Most Significant Digit first) radix sort.

### Algorithm Process

Split the elements to be sorted into $k$ keys. First, perform a stable sort based on the $1$st key, then for each group of **elements with the same key**, perform a stable sort based on the $2$nd key (recursively)... finally, for each group of **elements with the same key**, perform a stable sort based on the $k$th key.

Radix sort is generally assumed to be stable, so MSD radix sort only considers using **stable algorithms** (usually counting sort) to complete the inner key sorting.

For correctness, refer to the comparison of $k$-key elements above.

### Reference Code

#### Sorting Natural Numbers

The following is a recursive MSD radix sort that processes at most `MAXN` integers in the range $[0, 2^{32}-1]$. The initial `digit` is $10$; when modifying the radix, `RADIX` and `powRADIX` must be updated accordingly.

??? example "Reference Code"
    ```cpp
    constexpr unsigned MAXN = 1000;  // Number of elements to sort
    constexpr unsigned RADIX = 10;   // Radix
    constexpr unsigned powRADIX[10] = {1,         10,        100,     1000,
                                       10000,     100000,    1000000, 10000000,
                                       100000000, 1000000000};  // Power of RADIX

    unsigned get_digit(unsigned value, int digit)  // Extract the digit-th digit
    {
      return (value / powRADIX[digit]) % RADIX;
    }

    void MSD_radix_sort(unsigned* begin, unsigned* end, int digit)
    // Elements in [begin, end) share the same prefix
    // Only the last digit digits need sorting
    // Usage: MSD_radix_sort(a, a + n, 10)
    {
      if (begin >= end)  // Empty range
      {
        return;
      }
      /** Counting sort (personal implementation) **/
      static unsigned cnt[RADIX + 1],
          tmp[MAXN + 5];  // Different recursion levels do not use cnt, tmp simultaneously
                          // Arrays (used sequentially), declared as static
                          // Keywords save space
      vector<unsigned> beg;
      beg.resize(RADIX + 1);  // Access to beg might conflict, use local variables
      for (int i = 0; i <= RADIX; i++) {
        cnt[i] = beg[i] = 0;  // Clearing is good practice
      }
      for (unsigned* it = begin; it != end; it++)  // Count
      {
        int bitVal = get_digit(*it, digit - 1);
        cnt[bitVal] += 1;
      }
      beg[0] = 0;  // Calculate starting positions (offsets) for each digit
      for (int i = 1; i <= RADIX; i++) {
        beg[i] = beg[i - 1] + cnt[i - 1];
      }
      // Calculate beg[RADIX] to define range [beg[i], beg[i+1])
      // Avoid out-of-bounds for beg[i+1]
      for (int i = 0; i < RADIX; i++) {
        cnt[i] = 0;
      }
      for (unsigned* it = begin; it != end; it++)  // Store counting sort results in tmp
      {
        unsigned bitVal = get_digit(*it, digit - 1);  // Extract the (digit - 1)-th digit
        // Traverse in original order, current is the (cnt[bitVal]+1)-th element with bitVal
        tmp[beg[bitVal] + cnt[bitVal]] = *it;
        cnt[bitVal]++;
      }
      for (unsigned* it = begin; it != end; it++)  // Copy tmp back to original array
      {
        *it = tmp[it - begin];
      }
      /** Recursively sort buckets for the next digit **/
      if (digit == 1)  // Already at the lowest digit
      {
        return;
      }
      for (int i = 0; i < RADIX; i++)  // Recursively sort next digit
      {
        MSD_radix_sort(begin + beg[i], begin + beg[i + 1], digit - 1);
      }
    }
    ```

#### Sorting Strings

The following is a recursive MSD radix sort that sorts `std::string` containing only lowercase English letters lexicographically:

??? example "Reference Code"
    ```cpp
    constexpr int MAXN = 1000;

    int get_digit(string* arr, int i, int dig) {
      if (arr[i][dig] == '\0') return 0;
      return arr[i][dig] - 'a' + 1;
    }

    void MSD_radix_sort_string_base(string* arr, int* begin, int* end,
                                    int digit)  // Main function
    // Sort strings consisting of lowercase letters
    // Elements in [begin, end) share the same [0, digit) prefix
    // Sort starting from the digit-th position
    // Usage: MSD_radix_sort_string(a, a + n)
    // Similar to previous code, fewer comments
    // Sort index array to save space/time, compare via string characters
    {
      if (begin >= end) return;
      static int tmp[MAXN + 5];
      static int cnt[28];
      vector<int> beg;
      beg.resize(28);
      // Q: Why size 28?
      // A: 0=null, 1-26=a-z, 27=buffer
      for (int i = 0; i < 28; i++) cnt[i] = beg[i] = 0;
      for (int* it = begin; it != end; it++) cnt[get_digit(arr, *it, digit)] += 1;
      beg[0] = 0;
      for (int i = 1; i <= 27; i++) beg[i] = beg[i - 1] + cnt[i - 1];
      for (int i = 0; i < 28; i++) cnt[i] = 0;
      for (int* it = begin; it != end; it++) {
        int bitVal = get_digit(arr, *it, digit);
        tmp[beg[bitVal] + cnt[bitVal]] = *it;
        cnt[bitVal]++;
      }
      for (int* it = begin; it != end; it++) *it = tmp[it - begin];
      // No need to recurse if null character, recurse 1-26
      for (int i = 1; i <= 26; i++)
        MSD_radix_sort_string_base(arr, begin + beg[i], begin + beg[i + 1],
                                   digit + 1);
    }

    int label[MAXN + 5];

    void MSD_radix_sort_string(string* begin, string* end)  // Interface
    {
      static string tmp[MAXN + 5];
      int n = end - begin;
      for (int i = 0; i < n; i++) {
        label[i] = i;
        tmp[i] = *(begin + i);
      }
      MSD_radix_sort_string_base(tmp, label, label + n, 0);
      for (int i = 0; i < n; i++) {
        *(begin + i) = tmp[label[i]];
      }
    }
    ```

Since comparing two strings can easily reach $O(n)$ linear complexity, MSD radix sort is superior to most comparison-based sorting algorithms in terms of both time complexity and actual runtime for string sorting.

### Relationship with Bucket Sort

Prerequisite: [Bucket Sort](./bucket-sort.md)

Bucket sort requires other sorting algorithms to sort the elements within each bucket. In fact, one can continue to perform bucket sort on each bucket until the number of elements in a bucket is $\le 1$.

Therefore, another way to understand MSD radix sort is: it is a bucket sort implemented using bucket sort.

Consequently, an optimization for the time constant of MSD radix sort can be proposed: if the number of elements in a bucket at any step is $\le B$ (where $B$ is a chosen constant), perform insertion sort directly and return, reducing the number of recursive calls.

## LSD Radix Sort

MSD radix sort compares from the $1$st key to the $k$th key, which requires recursion or iteration, leading to a larger time constant and some inconvenience when comparing natural numbers.

By reversing the recursive operation and comparing from the $k$th key to the $1$st key, we obtain the non-recursive LSD (Least Significant Digit first) radix sort.

### Algorithm Process

Split each element to be sorted into $k$ keys. First, stably sort **all elements** by the $k$th key, then stably sort **all elements** by the $(k-1)$-th key, then stably sort **all elements** by the $(k-2)$-th key... finally, stably sort **all elements** by the $1$st key to complete the stable sorting of the entire sequence.

![Full Walkthrough Example of LSD Radix Sort](images/radix-sort-1.svg)

LSD radix sort also requires a **stable algorithm** to complete the inner key sorting. Similarly, counting sort is usually used.

For the correctness of LSD radix sort, you can refer to the solution for [Exercise 8.3-3 in "Introduction to Algorithms" (3rd Edition)](https://walkccc.github.io/CLRS/Chap08/8.3/#83-3) or the explanation below.

### Correctness

Recall the comparison method for $k$-key elements:

-   If you want to determine the relative order of two elements $a$ and $b$ using only $a_1$ and $b_1$, you need to know the conclusion from comparing $a_2$ and $b_2$ in advance to handle the case where $a_1 = b_1$.
-   To determine the relative order using $a_2$ and $b_2$, you need to know the conclusion from comparing $a_3$ and $b_3$ in advance to handle the case where $a_2 = b_2$.
-   ……
-   To determine the relative order using $a_{k-1}$ and $b_{k-1}$, you need to know the conclusion from comparing $a_k$ and $b_k$ in advance to handle the case where $a_{k-1} = b_{k-1}$.
-   $a_k$ and $b_k$ can be compared directly.

Now, reverse the order:

-   $a_k$ and $b_k$ can be compared directly.
-   Knowing the conclusion from comparing $a_k$ and $b_k$, we can obtain the conclusion for comparing $a_{k-1}$ and $b_{k-1}$.
-   ……
-   Knowing the conclusion from comparing $a_2$ and $b_2$, we can obtain the conclusion for comparing $a_1$ and $b_1$.
-   Knowing the conclusion from comparing $a_1$ and $b_1$, we finally obtain the conclusion for comparing $a$ and $b$.

In this process, by comparing and rearranging elements for each key, we obtain the LSD radix sort.

### Pseudocode

$$
\begin{array}{ll}
1 & \textbf{Input. } \text{An array } A \text{ consisting of }n\text{ elements, where each element has }k\text{ keys.}\\
2 & \textbf{Output. } \text{Array }A\text{ will be sorted in nondecreasing order stably.} \\
3 & \textbf{Method. }  \\
4 & \textbf{for }i\gets k\textbf{ down to }1\\
5 & \qquad\text{sort }A\text{ into nondecreasing order by the }i\text{-th key stably}
\end{array}
$$

### Reference Code

The following is an implementation of sorting $k$-key elements using LSD radix sort.

??? example "Reference Code"
    ```cpp
    constexpr int N = 100010;
    constexpr int W = 100010;
    constexpr int K = 100;

    int n, w, k, cnt[W];

    struct Element {
      int key[K];
    } a[N], b[N];

    void counting_sort(int p) {
      memset(cnt, 0, sizeof(cnt));
      for (int i = 1; i <= n; ++i) ++cnt[a[i].key[p]];
      for (int i = 1; i <= w; ++i) cnt[i] += cnt[i - 1];
      // Iterate from n to 1 to ensure stability
      // Maintain relative order for identical keys
      for (int i = n; i >= 1; --i) b[cnt[a[i].key[p]]--] = a[i];
      memcpy(a, b, sizeof(a));
    }

    void radix_sort() {
      for (int i = k; i >= 1; --i) {
        // Sort keys using counting sort
        counting_sort(i);
      }
    }
    ```

In fact, it is not strictly necessary to enumerate from back to front to maintain stability; one can simply perform an operation equivalent to `std::exclusive_scan` on the `cnt` array.

???+ note "Example Problem [Luogu P1177 Template: Sorting](https://www.luogu.com.cn/problem/P1177)"
    Given $n$ positive integers, output them in ascending order.
    
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <utility>

    void radix_sort(int n, int a[]) {
      int *b = new int[n];  // Temporary space
      int *cnt = new int[1 << 8];
      int mask = (1 << 8) - 1;
      int *x = a, *y = b;
      for (int i = 0; i < 32; i += 8) {
        for (int j = 0; j != (1 << 8); ++j) cnt[j] = 0;
        for (int j = 0; j != n; ++j) ++cnt[x[j] >> i & mask];
        for (int sum = 0, j = 0; j != (1 << 8); ++j) {
          // Equivalent to std::exclusive_scan(cnt, cnt + (1 << 8), cnt, 0);
          sum += cnt[j], cnt[j] = sum - cnt[j];
        }
        for (int j = 0; j != n; ++j) y[cnt[x[j] >> i & mask]++] = x[j];
        std::swap(x, y);
      }
      delete[] cnt;
      delete[] b;
    }

    int main() {
      std::ios::sync_with_stdio(false);
      std::cin.tie(nullptr);
      int n;
      std::cin >> n;
      int *a = new int[n];
      for (int i = 0; i < n; ++i) std::cin >> a[i];
      radix_sort(n, a);
      for (int i = 0; i < n; ++i) std::cout << a[i] << " \n"[i == n - 1];
      delete[] a;
      return 0;
    }
    ```

## Properties

### Stability

If the inner key sorting is stable, both MSD and LSD radix sorts are stable sorting algorithms.

### Time Complexity

Generally, radix sort is faster than comparison-based sorting algorithms (such as quicksort). However, because it requires additional memory space, in-place algorithms (such as quicksort) might be a better choice when memory is scarce.[^ref1]

The following time bounds assume that extracting a single key and moving an element (or its index) both take $O(1)$ time. Generally, if the range of each key is small, [Counting Sort](./counting-sort.md) can be used as the inner sort. The time complexities for LSD and MSD are:

$$
O\left(kn+\sum_{i=1}^k w_i\right),\qquad O\left(kn+\sum_{i=1}^k b_iw_i\right),
$$

where $b_i$ is the number of buckets used for counting sort at the $i$-th layer, and $w_i$ is the range of the $i$-th key. If the range of keys is very large, one can directly use a comparison-based $O(nk \log n)$ sort instead of radix sort.

### Space Complexity

The following discusses auxiliary space excluding the input, assuming each element or its index occupies $O(1)$ space. When using counting sort, LSD can reuse a temporary array of length $n$ and a counting array, resulting in auxiliary space of $O(n + \max_i w_i)$. Recursive MSD, if it reuses the temporary array but retains bucket boundaries in each recursion level, has an auxiliary space of $O(n + \sum_{i=1}^k w_i)$. When the range of each digit is fixed, these simplify to $O(n)$ and $O(n + k)$ respectively, where $k$ is the number of keys.

## References and Notes

[^ref1]: Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein. *Introduction to Algorithms* (3rd ed.). MIT Press and McGraw-Hill, 2009. ISBN 978-0-262-03384-8. "8.3 Radix sort", pp. 199.
