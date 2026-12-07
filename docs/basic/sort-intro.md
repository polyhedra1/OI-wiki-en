This page will briefly introduce sorting algorithms.

## Definition

A **sorting algorithm** is an algorithm that arranges a given set of data in a specific order. There are many kinds of sorting algorithms, and their properties vary significantly.

## Properties

### Stability

Stability refers to whether the relative order of equal elements changes after sorting.

An algorithm with the property of stability preserves the original relative order of records with equal keys. That is, if a sorting algorithm is stable, and there are two records $R$ and $S$ with equal keys such that $R$ appears before $S$ in the original list, then $R$ will also appear before $S$ in the sorted list.

Radix sort, counting sort, insertion sort, bubble sort, and merge sort are stable sorting algorithms.

Selection sort, heap sort, quick sort, and shell sort are not stable sorting algorithms.

### Time Complexity

Main page: [Complexity](./complexity.md)

Time complexity is used to measure the relationship between the execution time of an algorithm and the input size, typically expressed using Big-$O$ notation.

A simple way to calculate complexity is to count the number of times "simple operations" are executed, or sometimes directly approximate it by counting the nesting levels of loops.

Time complexity is categorized into best-case time complexity, average-case time complexity, and worst-case time complexity. In competitive programming, we generally consider the worst-case time complexity because it represents the lower bound of the algorithm's performance, ensuring that no worse result will occur during evaluation.

Any comparison-based sorting algorithm that sorts $n$ distinct elements requires $\Omega(n\log n)$ comparisons in the worst case.

Of course, there are also algorithms that are not $O(n\log n)$. For example, the time complexity of [Counting Sort](./counting-sort.md) is $O(n+w)$, where $w$ represents the value range size of the input data.

Below is a comparison of several sorting algorithms.

![Comparison of Several Sorting Algorithms](images/sort-intro-1.apng)

### Space Complexity

Similar to time complexity, space complexity is used to describe the scale of memory consumption of an algorithm. In general, the smaller the space complexity, the better the algorithm.

## External Links

- [Sorting algorithm - Wikipedia](https://en.wikipedia.org/wiki/Sorting_algorithm)
