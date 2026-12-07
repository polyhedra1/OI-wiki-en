This page will briefly introduce Heapsort.

## Definition

Heapsort is a sorting algorithm designed using a [Binary Heap](../ds/binary-heap.md). The data structure suitable for heapsort is an array.

## Algorithm

The essence of heapsort is selection sorting based on a heap.

### Sorting

First, build a max-heap. Then, extract the element at the top of the heap (which is the maximum value), swap it with the element at the end of the array, and restore the heap property for the remaining heap;

Next, extract the element at the top of the heap (the second-largest value), swap it with the second-to-last element of the array, and restore the heap property for the remaining heap;

By repeating this process, after $n-1$ operations, the entire array is sorted.

### Building a Binary Heap on an Array

Starting from the root node, arrange the nodes of each level sequentially into the array.

Thus, for a node with index `i` in the array, its parent node, left child node, and right child node are as follows:

```cpp
iParent(i) = (i - 1) / 2;
iLeftChild(i) = 2 * i + 1;
iRightChild(i) = 2 * i + 2;
```

## Properties

### Stability

Like selection sorting, exchanges in heapsort may change the relative order of equal elements, so it is an unstable sorting algorithm.

### Time Complexity

The worst-case time complexity of heapsort is $O(n\log n)$.

### Space Complexity

Since the heap can be built in-place on the input array, it is an in-place algorithm.

## Implementation

=== "C++"
    ```cpp
    void sift_down(int arr[], int start, int end) {
      // Calculate indices of parent and child nodes
      int parent = start;
      int child = parent * 2 + 1;
      while (child <= end) {  // Compare only if child index is within range
        // Compare two child nodes first and choose the largest one
        if (child + 1 <= end && arr[child] < arr[child + 1]) child++;
        // If parent is larger than child, adjustment is complete, exit function
        if (arr[parent] >= arr[child])
          return;
        else {  // Otherwise swap parent and child contents, and compare child with grandchild
          swap(arr[parent], arr[child]);
          parent = child;
          child = parent * 2 + 1;
        }
      }
    }

    void heap_sort(int arr[], int len) {
      // Start sift down from the parent of the last node to heapify
      for (int i = (len - 1 - 1) / 2; i >= 0; i--) sift_down(arr, i, len - 1);
      // Swap the first element with the element right before the sorted portion, then readjust until sorting is complete
      for (int i = len - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        sift_down(arr, 0, i - 1);
      }
    }
    ```

=== "Python"
    ```python
    def sift_down(arr, start, end):
        # Calculate indices of parent and child nodes
        parent = int(start)
        child = int(parent * 2 + 1)
        while child <= end:  # Compare only if child index is within range
            # Compare two child nodes first and choose the largest one
            if child + 1 <= end and arr[child] < arr[child + 1]:
                child += 1
            # If parent is larger than child, adjustment is complete, exit function
            if arr[parent] >= arr[child]:
                return
            else:  # Otherwise swap parent and child contents, and compare child with grandchild
                arr[parent], arr[child] = arr[child], arr[parent]
                parent = child
                child = int(parent * 2 + 1)


    def heap_sort(arr, len):
        # Start sift down from the parent of the last node to heapify
        i = (len - 2) // 2
        while i >= 0:
            sift_down(arr, i, len - 1)
            i -= 1
        # Swap the first element with the element right before the sorted portion, then readjust until sorting is complete
        i = len - 1
        while i > 0:
            arr[0], arr[i] = arr[i], arr[0]
            sift_down(arr, 0, i - 1)
            i -= 1

    ```

## External Links

-   [Heapsort - Wikipedia](https://en.wikipedia.org/wiki/Heapsort)
