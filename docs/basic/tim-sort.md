This page introduces Timsort, a hybrid, stable sorting algorithm.

## Introduction

Timsort was designed by Python core developer Tim Peters in 2002 and implemented for the Python language. It combines the advantages of insertion sort and merge sort, leveraging the existing order in datasets to optimize sorting, making it particularly suitable for datasets containing many partially ordered subsequences. CPython has used Timsort since version 2.3, and starting from version 3.11, it replaced its merge order strategy with Powersort[^powersort]. Timsort is also widely used in other programming environments, such as Java SE 7, which uses it to sort arrays of non-primitive objects.

This page describes the traditional Timsort, following the merge rules used in CPython 3.6.5, where the stack invariant maintenance issue was fixed[^merge-policy].

## Steps

The core idea of Timsort is to identify and utilize the existing order in a dataset to improve sorting efficiency. The main steps are as follows:

1.  **Identify Runs**: Scan the array to be sorted and identify ordered contiguous subsequences (Runs);
2.  **Extend Runs**: If the length of an identified Run is less than `MIN_RUN`, extend it using insertion sort;
3.  **Merge Runs**: Timsort maintains a special stack and uses specific merge rules to merge existing Runs in the stack into larger ordered sequences.

### Identify Runs

First, Timsort scans the array from left to right to identify contiguous ordered sequences, which are called Runs:

-   **Ascending Run**: If the next element is greater than or equal to the previous element, continue extending the Run.
-   **Descending Run**: If the next element is less than the previous element, continue extending the Run, then reverse the Run to make it ascending.

### Extend Runs

To improve sorting efficiency for small-scale data, Timsort introduces a minimum Run length, `MIN_RUN`. Its value is generally calculated dynamically based on the length of the array being sorted, typically between $32$ and $64$.

-   If the length of the identified Run is greater than or equal to `MIN_RUN`, no additional action is needed; push the Run onto the stack.
-   If the length of the identified Run is less than `MIN_RUN`, use binary insertion sort to insert subsequent elements into the Run until its length reaches `MIN_RUN`, then push it onto the stack.

### Merge Runs

Timsort uses a **stack** to manage the merging process. The stack stores identified ordered Runs, and the algorithm merges these Runs according to specific rules to maintain the balance and stability of the sequence.

#### Merge Rules

Timsort is a stable sorting algorithm, meaning that identical elements maintain their original relative order after sorting. To ensure this, Timsort only merges adjacent, contiguous Runs during the merge process and does not directly merge non-adjacent Runs. This is because non-adjacent Runs might contain identical elements, and merging them directly could disrupt their relative order.

Furthermore, to control the balance of the merge and the number of Runs to be merged, Timsort requires that every group of three adjacent Runs in the stack satisfies the following invariants. Let the three Runs from the top of the stack to the bottom be X, Y, and Z:

-   **Condition 1**: `len(Z) > len(Y) + len(X)`
-   **Condition 2**: `len(Y) > len(X)`

When there are only two Runs in the stack, it is also required that `len(Y) > len(X)`. After each new Run is pushed, `mergeCollapse` checks the top four Runs (let them be X, Y, Z, and W from top to bottom) and decides whether to merge based on the following order[^merge-policy]:

1.  If `len(Z) <= len(Y) + len(X)` or `len(W) <= len(Z) + len(Y)`, merge Y with the shorter of X and Z; if X and Z are of equal length, choose X;
2.  Otherwise, if `len(Y) <= len(X)`, merge Y with X;
3.  Otherwise, stop the current round of merging and continue to identify the next Run.

Only check the conditions for Runs that exist; after each merge, re-determine X, Y, Z, and W and repeat the process. The figure below illustrates the stack changes when merging X and Y.

![Merge Rules](./images/tim-sort-1.svg)

???+ note "Why is it necessary to check the fourth Run?"
    Checking only the top three Runs might miss violations of the invariant deeper in the stack after a merge. For example, if Runs of lengths $240, 160, 50, 40, 60$ are pushed sequentially (from bottom to top), the old rule would merge $50$ and $40$ to get $240, 160, 90, 60$. At this point, the top of the stack satisfies $160 > 90 + 60$ and $90 > 60$, but deeper in the stack, we have $240 \le 160 + 90$.
    
    This defect invalidates the fixed stack capacity guarantee derived from the full-stack invariant. CPython fixed this check condition in 2015[^merge-fix].

#### Merge Optimization

To improve efficiency and reduce space overhead when merging Runs of different lengths, Timsort precisely locates the range of elements to be processed using binary search before merging, only merging the parts that need to be moved. Specifically:

1.  **Determine Insertion Points**: Use binary search to find the insertion position of the first element of the second Run in the first Run, and the insertion position of the last element of the first Run in the second Run. This narrows the range to be merged, processing only the elements that need to be moved;

2.  **Temporary Buffer**: Traditional in-place merge algorithms are inefficient and require many element moves. To reduce this overhead, Timsort uses a temporary buffer, copies the shorter Run into the buffer, and then gradually copies elements back from the buffer to the original array.

For example, suppose there are two Runs A and B:

-   Run A: $[1, 2, 3, 6, 10]$
-   Run B: $[4, 5, 7, 9, 12, 14, 17]$

Through binary search, we can determine:

-   Element $4$ should be inserted at the fourth position of Run A.
-   Element $10$ should be inserted at the fifth position of Run B.

Therefore, the first $3$ elements of Run A and the last $3$ elements of Run B are already in their correct positions and do not need to be processed. We only need to merge $[6, 10]$ from Run A and $[4, 5, 7, 9]$ from Run B. The merge process is shown in the figure below:

![Timsort Merge](./images/tim-sort-2.apng)

#### Galloping Mode

To further improve merge efficiency, Timsort introduces **Galloping Mode**. During standard merging, the algorithm compares elements from two Runs one by one and places the smaller element into the result array. However, if one Run has a large number of consecutive elements smaller than the current element of the other Run, comparing them one by one causes unnecessary overhead.

To solve this, Timsort sets a threshold `Min_Gallop` (default value $7$). When the number of consecutive successful comparisons from one Run reaches `Min_Gallop`, the algorithm enters Galloping Mode to quickly locate element positions. The specific steps are:

1.  **Exponential Search**: Starting from the current position, the algorithm searches in one Run with exponentially increasing step sizes $(1, 2, 4, 8, \dots)$ until it finds an interval containing the target element;
2.  **Binary Search**: Once the interval containing the target element is determined, the algorithm uses binary search within that interval to precisely locate the target element.

This allows Timsort to skip many unnecessary comparisons and quickly process consecutive smaller (or larger) elements from one Run, moving them in batches to the merged result.

However, Galloping Mode is not always more efficient. In some data distributions, it may lead to more comparisons. Therefore, Timsort uses a dynamic adjustment strategy:

-   **Threshold Adjustment**: Maintain a variable `Min_Gallop` parameter. When Galloping Mode performs well (i.e., selecting elements from the same Run multiple times consecutively), `Min_Gallop` is decremented by $1$, encouraging continued use of Galloping Mode; when it performs poorly (frequent switching between two Runs), `Min_Gallop` is incremented by $1$, reducing the frequency of Galloping Mode.

By dynamically adjusting `Min_Gallop`, the algorithm balances between normal merge mode and Galloping Mode based on actual data. For partially or highly ordered data, Galloping Mode can significantly improve efficiency, making Timsort's performance approach $O(n)$; for random data, the algorithm gradually tends to use normal merging, ensuring an $O(n \log n)$ time complexity.

## Complexity

Timsort's time complexity depends on the orderliness of the data:

-   **Best Case**: $O(n)$
    -   When the data is already ordered or nearly ordered, the identified Run lengths are close to $n$, the number of merges decreases, and the complexity approaches $O(n)$.
-   **Worst Case**: $O(n \log n)$
    -   If there are $r$ Runs, $r-1$ two-way merges are ultimately required; the number of merges cannot be written as $O(\log n)$.

Identifying Runs takes $O(n)$, and extending short Runs with a bounded `MIN_RUN` also takes $O(n)$ in total. The merge cost is the sum of the lengths of the two Runs being merged each time, which is equivalent to the sum of the number of times each element participates in a merge. The upper bound of this sum depends on the specific merge rules. For the Python 3.6.5 Timsort merge rules analyzed in the literature[^complexity], amortized analysis gives $O(n + n \log r)$, resulting in a worst-case of $O(n \log n)$.

Timsort requires approximately $O(n)$ additional space for the stack and temporary buffer, so the total space complexity is $O(n)$.

## Implementation

???+ note "Pseudocode Implementation"
    $$
    \begin{array}{ll}
    1 & \textit{nRemaining} \gets \text{Array length} \\
    2 & \textit{minRun} \gets \text{Select appropriate MinRun}(\textit{nRemaining}) \\
    3 & \textit{startIndex} \gets 0 \\
    4 & \textbf{while } \textit{nRemaining} > 0 \ \textbf{do} \\
    5 & \qquad \textit{runLength} \gets \text{Identify Run}(\textit{array}, \textit{startIndex}, \textit{nRemaining}) \\
    6 & \qquad \textbf{if } \textit{runLength} < \textit{minRun} \ \textbf{then} \\
    7 & \qquad \qquad \textit{extendLength} \gets \min(\textit{minRun}, \textit{nRemaining}) \\
    8 & \qquad \qquad \text{Extend interval using insertion sort} [\textit{startIndex}, \textit{startIndex} + \textit{extendLength} - 1]\\
    9 & \qquad \qquad \textit{runLength} \gets \textit{extendLength} \\
    10 & \qquad \textbf{end if} \\
    11 & \qquad \text{Push Run} (\textit{startIndex}, \textit{runLength}) \text{onto stack} \\
    12 & \qquad \textbf{call } \text{mergeCollapse(stack)} \ \text{Check and merge Runs in stack} \\
    13 & \qquad \textit{startIndex} \gets \textit{startIndex} + \textit{runLength} \ \text{Update start position} \\
    14 & \qquad \textit{nRemaining} \gets \textit{nRemaining} - \textit{runLength} \ \text{Update remaining length} \\
    15 & \textbf{end while} \\
    16 & \textbf{call } \text{mergeForceCollapse(stack)} \ \text{Final merge of all Runs in stack} \\
    \end{array}
    $$

## References

1.  [Timsort](https://en.wikipedia.org/wiki/Timsort)
2.  [Tim Peters' Design Notes (CPython 3.6.5, merge conditions follow the version's code)](https://github.com/python/cpython/blob/v3.6.5/Objects/listsort.txt)
3.  [Java Implementation](https://cs.android.com/android/platform/superproject/main/+/main:libcore/ojluni/src/main/java/java/util/TimSort.java)
4.  [C Implementation (CPython 3.6.5)](https://github.com/python/cpython/blob/v3.6.5/Objects/listobject.c)

[^complexity]: [On the Worst-Case Complexity of TimSort](https://drops.dagstuhl.de/opus/volltexte/2018/9467/pdf/LIPIcs-ESA-2018-4.pdf).

[^powersort]: [CPython: Commit adopting the Powersort merge order strategy](https://github.com/python/cpython/commit/5cb4c672d855033592f0e05162f887def236c00a); [CPython 3.11 Merge Strategy Explanation](https://github.com/python/cpython/blob/v3.11.0/Objects/listsort.txt#L329-L347).

[^merge-policy]: [CPython 3.6.5: `merge_collapse`](https://github.com/python/cpython/blob/v3.6.5/Objects/listobject.c#L1816-L1849).

[^merge-fix]: [CPython Issue 23515: Bad logic in timsort's merge\_collapse](https://bugs.python.org/issue23515).
