This page provides a brief introduction to Tournament Sort.

## Definition

Tournament sort, also known as tree selection sort, is an optimized version of [Selection Sort](./selection-sort.md) and a variant of [Heap Sort](./heap-sort.md) (both utilize complete binary trees). It improves upon selection sort by using a priority queue to find the next element to be selected.

## Introduction

The name "Tournament sort" is derived from the single-elimination tournament format. In such a format, many participants compete, pairing off against each other, with the winner advancing to the next round. This elimination method can determine the best participant, but the participant eliminated in the final round is not necessarily the second-best—they might be inferior to participants eliminated in earlier rounds.

## Algorithm

Taking a **Min-Tournament Sort Tree** as an example:

![tournament-sort1](./images/tournament-sort1.svg)

The elements to be sorted are the values shown in the leaf nodes. The red edges represent the path of the smaller element winning in each round of comparison. Completing one "tournament" selects the minimum value among the set of elements.

After comparing $n$ elements in each round, we obtain $\left\lceil\dfrac{n}{2}\right\rceil$ "winners," where the smaller element of each pair advances to the next round. If an element cannot be paired, it advances to the next round directly.

![tournament-sort2](./images/tournament-sort2.svg)

After completing a "tournament," the selected element must be removed. This is done by setting it to $\infty$ (an operation similar to [Heap Sort](./heap-sort.md)), and then holding another "tournament" to select the second-smallest element.

This process is repeated until all elements are sorted.

## Properties

### Stability

Tournament sort is an unstable sorting algorithm.

### Time Complexity

The best-case, average-case, and worst-case time complexities of Tournament sort are all $O(n\log n)$. It takes $O(n)$ time to initialize the "tournament" and $O(\log n)$ time to select one element from $n$ elements.

### Space Complexity

The space complexity of Tournament sort is $O(n)$.

## Implementation

=== "C++"
    ```cpp
    int n, a[MAXN], tmp[MAXN << 1];

    int winner(int pos1, int pos2) {
      int u = pos1 >= n ? pos1 : tmp[pos1];
      int v = pos2 >= n ? pos2 : tmp[pos2];
      if (tmp[u] <= tmp[v]) return u;
      return v;
    }

    void create_tree(int& value) {
      for (int i = 0; i < n; i++) tmp[n + i] = a[i];
      for (int i = 2 * n - 1; i > 1; i -= 2) {
        int k = i / 2;
        int j = i - 1;
        tmp[k] = winner(i, j);
      }
      value = tmp[tmp[1]];
      tmp[tmp[1]] = INF;
    }

    void recreate(int& value) {
      int i = tmp[1];
      while (i > 1) {
        int j, k = i / 2;
        if (i % 2 == 0)
          j = i + 1;
        else
          j = i - 1;
        tmp[k] = winner(i, j);
        i = k;
      }
      value = tmp[tmp[1]];
      tmp[tmp[1]] = INF;
    }

    void tournament_sort() {
      if (n <= 1) return;
      int value;
      create_tree(value);
      for (int i = 0; i < n; i++) {
        a[i] = value;
        recreate(value);
      }
    }
    ```

=== "Python"
    ```python
    n = 0
    a = [0] * MAXN
    tmp = [0] * MAXN * 2


    def winner(pos1, pos2):
        u = pos1 if pos1 >= n else tmp[pos1]
        v = pos2 if pos2 >= n else tmp[pos2]
        if tmp[u] <= tmp[v]:
            return u
        return v


    def create_tree():
        for i in range(0, n):
            tmp[n + i] = a[i]
        for i in range(2 * n - 1, 1, -2):
            k = i // 2
            j = i - 1
            tmp[k] = winner(i, j)
        value = tmp[tmp[1]]
        tmp[tmp[1]] = INF
        return value


    def recreate():
        i = tmp[1]
        while i > 1:
            j = k = i // 2
            if i % 2 == 0:
                j = i + 1
            else:
                j = i - 1
            tmp[k] = winner(i, j)
            i = k
        value = tmp[tmp[1]]
        tmp[tmp[1]] = INF
        return value


    def tournament_sort():
        if n <= 1:
            return
        value = create_tree()
        for i in range(0, n):
            a[i] = value
            value = recreate()

    ```

## External Links

-   [Tournament sort - Wikipedia](https://en.wikipedia.org/wiki/Tournament_sort)
