author: GavinZhengOI, PlanariaIce

## Introduction

Coordinate Compression is a data processing technique that can essentially be seen as a form of [Hashing](../string/hash.md#the-idea-of-hashing), while ensuring that the data preserves its original [total/partial order](../math/order-theory.md#partially-ordered-sets) after hashing.

Colloquially speaking, when values are too large or of types that are not easily usable as array indices, and only the relative order of the elements affects the final result, we can map the data to their ranks. This process is known as coordinate compression.

The data to be compressed can be large integers, floating-point numbers, strings, etc.

## Implementation

Querying after compressing an array is a common application scenario.

### Method 1

Typically, there are duplicate elements in the original array, and identical elements are generally compressed into the same value.

The procedure is as follows:

1. Create a copy of the original array.
2. Sort the values in the copy in ascending order.
3. Remove duplicates from the sorted copy.
4. Find the position of each element from the original array in the copy. This position serves as its rank and is used as the compressed value.

```cpp
// arr[i] is the initial array, with index range [1, n]

for (int i = 1; i <= n; ++i)  // step 1
  tmp[i] = arr[i];
std::sort(tmp + 1, tmp + n + 1);                          // step 2
int len = std::unique(tmp + 1, tmp + n + 1) - (tmp + 1);  // step 3
for (int i = 1; i <= n; ++i)                              // step 4
  arr[i] = std::lower_bound(tmp + 1, tmp + len + 1, arr[i]) - tmp;
```

For the STL algorithms used in the reference implementation, refer to [STL Algorithms](../lang/csl/algorithm.md).

Similarly, we can also compress a [std::vector](../lang/csl/sequence-container.md#vector):

```cpp
// std::vector<int> arr;
std::vector<int> tmp(arr);  // tmp is a copy of arr
std::sort(tmp.begin(), tmp.end());
tmp.erase(std::unique(tmp.begin(), tmp.end()), tmp.end());
for (int i = 0; i < n; ++i)
  arr[i] = std::lower_bound(tmp.begin(), tmp.end(), arr[i]) - tmp.begin();
```

### Method 2

Depending on the problem requirements, identical elements may sometimes be compressed into different values based on their input order.

In this case, implementing it using the `std::lower_bound()` function becomes somewhat difficult, and we need to adopt a different approach:

1. Create a copy of the original array while recording the original position of each element.
2. Sort the copy in ascending order of their values. If the values are equal, sort them in ascending order of their appearance positions.
3. Place the compressed numbers back into the original array.

```cpp
struct Data {
  int idx, val;

  bool operator<(const Data& o) const {
    if (val == o.val)
      return idx < o.idx;  // When values are the same, the element that appears earlier gets a smaller discretized value
    return val < o.val;
  }
} tmp[MAXN];  // std::pair can also be used

for (int i = 1; i <= n; ++i) tmp[i] = Data{i, arr[i]};
std::sort(tmp + 1, tmp + n + 1);
for (int i = 1; i <= n; ++i) arr[tmp[i].idx] = i;
```

### Complexity

For Method 1, deduplication takes $O(n)$ time, sorting takes $O(n \log n)$ time, and the final $n$ lookups take $O(n \log n)$ time.

For Method 2, sorting takes $O(n \log n)$ time.

Therefore, the total time complexity for both methods is $O(n \log n)$.

The space complexity is $O(n)$.

## Practice Problems

-   [HAOI2014 - Posting Posters](https://www.luogu.com.cn/problem/P3740)
-   [NOI2015 - Program Automatic Analysis](https://www.luogu.com.cn/problem/P1955)
