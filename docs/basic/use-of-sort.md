This page briefly introduces the usage of sorting.

## Understanding Data Characteristics

Sorting helps to understand the characteristics of data, facilitating subsequent analysis and visualization. For example, if dictionaries or menus were not arranged in a specific order, the time required for people to find the desired content would increase dramatically.

Computers need to process large-scale data. After sorting, people can design subsequent computer processing workflows based on the characteristics and requirements of the data.

## Reducing Time Complexity

Using sorting as a preprocessing step can reduce the time complexity required to solve a problem, which is typically a balance of trading space for time. If a sorted list needs to be analyzed multiple times, it is very cost-effective to spend the resources needed for sorting just once, because every subsequent analysis can save a lot of time.

???+ note "Example: Check if there are equal elements in a given sequence"
    Consider a sequence of numbers, and you need to check whether there are any equal elements.
    
    A naive approach is to check every pair of numbers and determine whether they are equal. The time complexity is $O(n^2)$.
    
    We can first sort this sequence of numbers. Afterward, it is not hard to find that: if there are two equal numbers, they must be adjacent to each other in the new sequence. At this point, we only need to scan the new sequence in $O(n)$ time.
    
    The total time complexity is dominated by the sorting complexity, which is $O(n\log n)$.

## As Preprocessing for Searching

Sorting is the necessary preprocessing work for [Binary Search](./binary.md). By using binary search after sorting, you can find the specified element in the sequence in $O(\log n)$ time.
