author: ouuan, HeRaNO

A heap is a tree structure where each node has a key, and the key of every node is greater than or equal to / less than or equal to the key of its parent.

A heap where the key of every node is greater than or equal to its parent's key is called a min-heap; otherwise, it is called a max-heap. [`std::priority_queue` in the STL](../lang/csl/container-adapter.md#priority-queue) is essentially a max-heap.

The primary operations supported by a (min-)heap include: inserting a number, querying the minimum value, deleting the minimum value, merging two heaps, and decreasing the value of an element.

Some powerful heaps (mergeable heaps) can also (efficiently) support operations like `merge`.

Some even more powerful heaps support persistence, meaning they can query or operate on any historical version to generate new versions.

## Classification of Heaps

| Operations `\` Data Structures[^ref4] |                                      Pairing Heap                                   | Binary Heap  |  Leftist Tree |    Binomial Heap     |    Fibonacci Heap  |
| :-----------------------------------: | :---------------------------------------------------------------------------------: | :----------: | :----------: | :------------------: | :----------------: |
|           Insert (insert)             |                                        $O(1)$                                       |  $O(\log n)$ |  $O(\log n)$ |  $O(\log n)$[^ref1]  |       $O(1)$       |
|          Find Min (find-min)          |                                        $O(1)$                                       |    $O(1)$    |    $O(1)$    | $O(1)$[^ref2][^ref3] |       $O(1)$       |
|         Delete Min (delete-min)       |                                  $O(\log n)$[^ref3]                                 |  $O(\log n)$ |  $O(\log n)$ |      $O(\log n)$     | $O(\log n)$[^ref3] |
|            Merge (merge)              |                                        $O(1)$                                       |    $O(n)$    |  $O(\log n)$ |      $O(\log n)$     |       $O(1)$       |
|      Decrease Key (decrease-key)      | $o(\log n)$ (Lower bound $\Omega(\log \log n)$, Upper bound $O(2^{2\sqrt{\log \log n}})$) |  $O(\log n)$ |  $O(\log n)$ |      $O(\log n)$     |    $O(1)$[^ref3]   |
|       Supports Persistence            |                                       $\times$                                      | $\checkmark$ | $\checkmark$ |     $\checkmark$     |      $\times$      |

[^ref1]: The complexity of a single insertion is $O(\log n)$, but for $k$ consecutive insertions, one can create a binomial heap containing only the elements to be inserted and then merge this heap with the original binomial heap, yielding an amortized complexity of $O(1)$.

[^ref2]: By maintaining a pointer to the minimum element and updating this pointer during other operations, queries can be performed in $O(1)$ time.

[^ref3]: The complexity is amortized complexity.

[^ref4]: The table is adapted from [Wikipedia](https://en.wikipedia.org/wiki/Priority_queue#Summary_of_running_times).

By convention, referring to a "heap" without qualification usually implies a binary heap.
