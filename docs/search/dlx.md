author: LeverImmy, 383494

This page introduces the Exact Cover Problem, the Repeated Cover Problem, Algorithm X for solving these two problems, and Dancing Links, a doubly linked list of quadruplets used to optimize Algorithm X. This page also demonstrates how to use DLX to solve certain search problems with appropriate modeling.

## Exact Cover Problem

### Definition

The Exact Cover Problem refers to given a set of collections $S_i (1 \le i \le n)$ and a set $X$, finding an unordered tuple $(T_1, T_2, \cdots , T_m)$ that satisfies the following conditions:

1.  $\forall i, j \in [1, m],T_i\bigcap T_j = \varnothing (i \neq j)$
2.  $X = \bigcup\limits_{i = 1}^{m}T_i$
3.  $\forall i \in[1, m], T_i \in \{S_1, S_2, \cdots, S_n\}$

### Explanation

For example, given

$$
\begin{aligned}
  & S_1 = \{5, 9, 17\} \\
  & S_2 = \{1, 8, 119\} \\
  & S_3 = \{3, 5, 17\} \\
  & S_4 = \{1, 8\} \\
  & S_5 = \{3, 119\} \\
  & S_6 = \{8, 9, 119\} \\
  & X = \{1, 3, 5, 8, 9, 17, 119\}
\end{aligned}
$$

Then $(S_1, S_4, S_5)$ is a valid solution.

### Problem Transformation

By discretizing all numbers in $\bigcup\limits_{i = 1}^{n}S_i$, we can obtain the following model:

> Given a 01 matrix, you can choose some rows such that every column [^note1] in the final choice has exactly one 1.
> For example, modeling the above example gives us the following matrix:

$$
\begin{pmatrix}
0 & 0 & 1 & 0 & 1 & 1 & 0 \\
1 & 0 & 0 & 1 & 0 & 0 & 1 \\
0 & 1 & 1 & 0 & 0 & 1 & 0 \\
1 & 0 & 0 & 1 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 & 0 & 0 & 1 \\
0 & 0 & 0 & 1 & 1 & 0 & 1
\end{pmatrix}
$$

> Where the $i$-th row represents $S_i$, and each number in this row sequentially indicates $[1 \in S_i],[3 \in S_i],[5 \in S_i],\cdots,[119 \in S_i]$.

### Implementation

#### Brute Force 1

One approach is to enumerate which rows to choose and finally check if the scheme is valid.

Since each row has two states (chosen or not chosen), the time complexity of enumerating rows is $O(2^n)$;

And each check takes $O(nm)$ time complexity. Thus, the total complexity is $O(nm\cdot2^n)$.

??? note "Implementation"
    ```cpp
    int ok = 0;
    for (int state = 0; state < 1 << n; ++state) {  // Enumerate whether each row is selected
      for (int i = 1; i <= n; ++i)
        if ((1 << i - 1) & state)
          for (int j = 1; j <= m; ++j) a[i][j] = 1;
      int flag = 1;
      for (int j = 1; j <= m; ++j)
        for (int i = 1, bo = 0; i <= n; ++i)
          if (a[i][j]) {
            if (bo)
              flag = 0;
            else
              bo = 1;
          }
      if (!flag)
        continue;
      else {
        ok = 1;
        for (int i = 1; i <= n; ++i)
          if ((1 << i - 1) & state) printf("%d ", i);
        puts("");
      }
      memset(a, 0, sizeof(a));
    }
    if (!ok) puts("No solution.");
    ```

#### Brute Force 2

Considering the special properties of the 01 matrix, each row can be viewed as an $m$-bit binary number.

Therefore, the original problem is transformed into:

> Given $n$ numbers of $m$ bits in binary, choose some numbers such that the bitwise AND of any two numbers is 0, and the bitwise OR of all numbers is $2^m - 1$. `tmp` represents the bitwise OR of the binary numbers selected so far.

Since each row has two states (chosen or not chosen), the time complexity of enumerating rows is $O(2^n)$;

And each calculation of `tmp` takes $O(n)$ time complexity. Thus, the total complexity is $O(n\cdot2^n)$.

??? note "Implementation"
    ```cpp
    int ok = 0;
    for (int i = 1; i <= n; ++i)
      for (int j = m; j >= 1; --j) num[i] = num[i] << 1 | a[i][j];
    for (int state = 0; state < 1 << n; ++state) {
      int tmp = 0;
      bool flag = true;
      for (int i = 1; i <= n; ++i)
        if ((1 << i - 1) & state) {
          if (tmp & num[i]) {
            flag = false;
            break;
          }
          tmp |= num[i];
        }
      if (flag && tmp == (1 << m) - 1) {
        ok = 1;
        for (int i = 1; i <= n; ++i)
          if ((1 << i - 1) & state) printf("%d ", i);
        puts("");
      }
    }
    if (!ok) puts("No solution.");
    ```

## Repeated Cover Problem

The Repeated Cover Problem is similar to the Exact Cover Problem, but without the restriction on element uniqueness. [Algorithm X](#x-algorithm) introduced below was originally designed for the exact cover problem, but with some modifications and optimizations (noted within), it can also efficiently solve the repeated cover problem.

## Algorithm X

Donald E. Knuth proposed Algorithm X, whose idea is similar to the brute force method above, but much more convenient to optimize.

### Algorithm

Continuing with the example mentioned above, we get the following 01 matrix:

$$
\begin{pmatrix}
  0 & 0 & 1 & 0 & 1 & 1 & 0 \\
  1 & 0 & 0 & 1 & 0 & 0 & 1 \\
  0 & 1 & 1 & 0 & 0 & 1 & 0 \\
  1 & 0 & 0 & 1 & 0 & 0 & 0 \\
  0 & 1 & 0 & 0 & 0 & 0 & 1 \\
  0 & 0 & 0 & 1 & 1 & 0 & 1
\end{pmatrix}
$$

1.  At this point, the first row has $3$ ones, the second row has $3$ ones, the third row has $3$ ones, the fourth row has $2$ ones, the fifth row has $2$ ones, and the sixth row has $3$ ones. Choose the first row, delete it, and mark all columns containing $1$;

    $$
    \begin{pmatrix}
      \color{Blue}0 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 & \color{Blue}0 \\
      1 & 0 & \color{Red}0 & 1 & \color{Red}0 & \color{Red}0 & 1 \\
      0 & 1 & \color{Red}1 & 0 & \color{Red}0 & \color{Red}1 & 0 \\
      1 & 0 & \color{Red}0 & 1 & \color{Red}0 & \color{Red}0 & 0 \\
      0 & 1 & \color{Red}0 & 0 & \color{Red}0 & \color{Red}0 & 1 \\
      0 & 0 & \color{Red}0 & 1 & \color{Red}1 & \color{Red}0 & 1
      \end{pmatrix}
    $$

2.  Select all marked columns, delete them, and mark the rows containing $1$ in these columns (repeated cover problems do not need to mark rows here);

    $$
    \begin{pmatrix}
      \color{Blue}0 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 & \color{Blue}0 \\
      1 & 0 & \color{Blue}0 & 1 & \color{Blue}0 & \color{Blue}0 & 1 \\
      \color{Red}0 & \color{Red}1 & \color{Blue}1 & \color{Red}0 & \color{Blue}0 & \color{Blue}1 & \color{Red}0 \\
      1 & 0 & \color{Blue}0 & 1 & \color{Blue}0 & \color{Blue}0 & 0 \\
      0 & 1 & \color{Blue}0 & 0 & \color{Blue}0 & \color{Blue}0 & 1 \\
      \color{Red}0 & \color{Red}0 & \color{Blue}0 & \color{Red}1 & \color{Blue}1 & \color{Blue}0 & \color{Red}1
    \end{pmatrix}
    $$

3.  Select all marked rows, delete them;

    $$
    \begin{pmatrix}
      \color{Blue}0 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 & \color{Blue}0 \\
      1 & 0 & \color{Blue}0 & 1 & \color{Blue}0 & \color{Blue}0 & 1 \\
      \color{Blue}0 & \color{Blue}1 & \color{Blue}1 & \color{Blue}0 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 \\
      1 & 0 & \color{Blue}0 & 1 & \color{Blue}0 & \color{Blue}0 & 0 \\
      0 & 1 & \color{Blue}0 & 0 & \color{Blue}0 & \color{Blue}0 & 1 \\
      \color{Blue}0 & \color{Blue}0 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 & \color{Blue}0 & \color{Blue}1
    \end{pmatrix}
    $$

    **This means that this row has been selected, and no other $1$s are allowed in the columns where this row's $1$s are located**.

    Thus, a new smaller 01 matrix is obtained:

    $$
    \begin{pmatrix}
      1 & 0 & 1 & 1 \\
      1 & 0 & 1 & 0 \\
      0 & 1 & 0 & 1
    \end{pmatrix}
    $$

4.  At this point, the first row (original second row) has $3$ ones, the second row (original fourth row) has $2$ ones, the third row (original fifth row) has $2$ ones. Choose the first row (original second row), delete it, and mark all columns containing $1$;

    $$
    \begin{pmatrix}
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 \\
      \color{Red}1 & 0 & \color{Red}1 & \color{Red}0 \\
      \color{Red}0 & 1 & \color{Red}0 & \color{Red}1
    \end{pmatrix}
    $$

5.  Select all marked columns, delete them, and mark the rows containing $1$ in these columns;

    $$
    \begin{pmatrix}
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 \\
      \color{Blue}1 & \color{Red}0 & \color{Blue}1 & \color{Blue}0 \\
      \color{Blue}0 & \color{Red}1 & \color{Blue}0 & \color{Blue}1
    \end{pmatrix}
    $$

6.  Select all marked rows, delete them;

    $$
    \begin{pmatrix}
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 \\
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 \\
      \color{Blue}0 & \color{Blue}1 & \color{Blue}0 & \color{Blue}1
    \end{pmatrix}
    $$

    This results in an empty matrix. However, the previously deleted row `1 0 1 1` is not all $1$s, indicating that the choice was incorrect;

    $$
    \begin{pmatrix}
    \end{pmatrix}
    $$

7.  Backtrack to step 4, consider choosing the second row (original fourth row), delete it, and mark all columns containing $1$;

    $$
    \begin{pmatrix}
      \color{Red}1 & 0 & \color{Red}1 & 1 \\
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 \\
      \color{Red}0 & 1 & \color{Red}0 & 1
    \end{pmatrix}
    $$

8.  Select all marked columns, delete them, and mark the rows containing $1$ in these columns;

    $$
    \begin{pmatrix}
      \color{Blue}1 & \color{Red}0 & \color{Blue}1 & \color{Red}1 \\
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 \\
      \color{Blue}0 & 1 & \color{Blue}0 & 1
    \end{pmatrix}
    $$

9.  Select all marked rows, delete them;

    $$
    \begin{pmatrix}
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}1 \\
      \color{Blue}1 & \color{Blue}0 & \color{Blue}1 & \color{Blue}0 \\
      \color{Blue}0 & 1 & \color{Blue}0 & 1
      \end{pmatrix}
    $$

    Thus we get such a matrix:

    $$
    \begin{pmatrix}
      1 & 1
    \end{pmatrix}
    $$

10. At this point, the first row (original fifth row) has $2$ ones, delete them all to get an empty matrix:

    $$
    \begin{pmatrix}
    \end{pmatrix}
    $$

11. The last deleted row was all $1$s, so it is successful, and the algorithm ends.

    The answer is the three deleted rows: $1, 4, 5$.

It is strongly recommended to simulate the matrix deletion, restoration, and backtracking process yourself before reading on.

Through the above steps, the flow of Algorithm X can be summarized as follows:

1.  For the current matrix $M$, select and mark a row $r$, and add $r$ to $S$;
2.  If all $r$'s have been tried and no solution is found, the algorithm ends and reports no solution;
3.  Mark rows $r_i$ and columns $c_i$ related to $r$ (related rows and columns are defined the same as in step 2 of [Algorithm X](#algorithm), same below);
4.  Delete all marked rows and columns to get a new matrix $M'$;
5.  If $M'$ is empty and $r$ is all $1$s, the algorithm ends and outputs the set $S$ composed of the deleted rows;

    If $M'$ is empty and $r$ is not all $1$s, restore the rows $r_i$ and columns $c_i$ related to $r$, and jump to step 1;

    If $M'$ is not empty, jump to step 1.

It is not hard to see that Algorithm X requires a large number of "delete row", "delete column", "restore row", and "restore column" operations.

A naive idea is to use a 2D array to store the matrix, and four arrays to store the row numbers adjacent to each row. Each deletion and restoration only needs to update the elements in the four arrays. However, since the number of 0s in the matrix of general problems is far greater than the number of 1s, the space complexity of this approach is unacceptable.

Donald E. Knuth thought of using a doubly linked list of quadruplets (Dancing Links) to maintain these operations.

And the process of continuously jumping on the Dancing Links is like "dancing", so the doubly linked list used to optimize Algorithm X is also called "Dancing Links".

## Algorithm X Optimized by Dancing Links

### Precompilation Commands

```cpp
#define IT(i, A, x) for (i = A[x]; i != x; i = A[i])
```

### Definition

There are four pointer fields in the Dancing Links, pointing to the up, down, left, and right elements respectively; and each element $i$ corresponds to a grid in the entire Dancing Links, so it is also necessary to represent the column and row where $i$ is located, as shown in the figure:

![dlx-1.svg](./images/dlx-1.svg)

Large doubly linked lists are more complex:

![dlx-2.svg](./images/dlx-2.svg)

Each row has a row header indicator, and each column has a column indicator.

The row header indicator is `first[]`, and the column indicators are the $c + 1$ newly created sentinel nodes. Note that **the row header indicator is not a sentinel node in the linked list**. It is virtual, similar to the `first[]` array in an adjacency list, and **directly points** to the first element in this row.

At the same time, each column has a `siz[]` representing the number of elements in this column.

In particular, node $0$ having no right node is equivalent to this Dancing Links being empty.

```cpp
constexpr int MS = 1e5 + 5;
int n, m, idx, first[MS], siz[MS];
int L[MS], R[MS], U[MS], D[MS];
int col[MS], row[MS];
```

### Algorithm

#### Remove Operation

`remove(c)` means deleting the $c$-th column and the rows and columns related to it in the Dancing Links.

First delete $c$, at this time:

-   The right node of the node to the left of $c$ should be the right node of $c$.
-   The left node of the node to the right of $c$ should be the left node of $c$.

That is `L[R[c]] = L[c], R[L[c]] = R[c];`.

![dlx-3.svg](./images/dlx-3.svg)

Then go down this column and delete every row passed through.

How to delete each row? Enumerate the pointer $j$ of the current row, at this time:

-   The down node of the node above $j$ should be the down node of $j$.
-   The up node of the node below $j$ should be the up node of $j$.

Note that the element count of each column needs to be modified.

That is `U[D[j]] = U[j], D[U[j]] = D[j], --siz[col[j]];`.

![dlx-4.svg](./images/dlx-4.svg)

The implementation code of `remove` is as follows:

???+ note "Implementation"
    ```cpp
    void remove(const int &c) {
      int i, j;
      L[R[c]] = L[c], R[L[c]] = R[c];
      // Traverse down this column
      IT(i, D, c)
      // Traverse from left to right along this row
      IT(j, R, i)
      U[D[j]] = U[j], D[U[j]] = D[j], --siz[col[j]];
    }
    ```

#### Recover Operation

`recover(c)` means restoring the $c$-th column and the rows and columns related to it in the Dancing Links.

`recover(c)` is the inverse operation of `remove(c)` and will not be repeated here.

**It is worth noting that** the order of all operations in `recover(c)` **is exactly the opposite** of the operations in `remove(c)`.

The implementation code of `recover(c)` is as follows:

???+ note "Implementation"
    ```cpp
    void recover(const int &c) {
      int i, j;
      IT(i, U, c) IT(j, L, i) U[D[j]] = D[U[j]] = j, ++siz[col[j]];
      L[R[c]] = R[L[c]] = c;
    }
    ```

#### Build Operation

`build(r, c)` means creating a new Dancing Links of size $r \times c$, i.e., with $r$ rows and $c$ columns.

Create $c + 1$ new nodes as column indicators.

The left node of the $i$-th point is $i - 1$, the right node is $i + 1$, the up node is $i$, and the down node is $i$. In particular, the left node of node $0$ is $c$, and the right node of node $c$ is $0$.

Thus we get a circular doubly linked list:

![dlx-5.svg](./images/dlx-5.svg)

This initializes a Dancing Links.

The implementation code of `build(r, c)` is as follows:

???+ note "Implementation"
    ```cpp
    void build(const int &r, const int &c) {
      n = r, m = c;
      for (int i = 0; i <= c; ++i) {
        L[i] = i - 1, R[i] = i + 1;
        U[i] = D[i] = i;
      }
      L[0] = c, R[c] = 0, idx = c;
      memset(first, 0, sizeof(first));
      memset(siz, 0, sizeof(siz));
    }
    ```

#### Insert Operation

`insert(r, c)` means inserting a node at row $r$, column $c$.

The insertion operation is divided into two cases:

-   If row $r$ has no elements, insert an element directly and make `first[r]` point to this element.

    This can be implemented with `first[r] = L[idx] = R[idx] = idx;`.

-   If row $r$ has elements, connect this new element with $c$ and $first(r)$ in a special way.

    Let this new element be $idx$, then:

    -   Insert $idx$ directly below $c$, at this time:

        -   The down node of $idx$ is the original down node of $c$;
        -   The up node of the node below $idx$ (i.e., the original down node of $c$) is $idx$;
        -   The up node of $idx$ is $c$;
        -   The down node of $c$ is $idx$.

        Remember to record the column and row where $idx$ is located, and update the element count of this column.

        ```cpp
        col[++idx] = c, row[idx] = r, ++siz[c];
        U[idx] = c, D[idx] = D[c], U[D[c]] = idx, D[c] = idx;
        ```

        **It is strongly recommended that readers fully master the order of these steps before continuing to read this article.**

    -   Insert $idx$ directly to the right of $first(r)$, at this time:

        -   The right node of $idx$ is the original right node of $first(r)$;
        -   The left node of the node to the right of the original $first(r)$ is $idx$;
        -   The left node of $idx$ is $first(r)$;
        -   The right node of $first(r)$ is $idx$.

        ```cpp
        L[idx] = first[r], R[idx] = R[first[r]];
        L[R[first[r]]] = idx, R[first[r]] = idx;
        ```

        **It is strongly recommended that readers fully master the order of these steps before continuing to read this article.**

The `insert(r, c)` operation can be understood with reference to the following figure:

![dlx-6.svg](./images/dlx-6.svg)

Pay attention to the direction of the curved arrows.

The implementation code of `insert(r, c)` is as follows:

???+ note "Implementation"
    ```cpp
    void insert(const int &r, const int &c) {
      row[++idx] = r, col[idx] = c, ++siz[c];
      U[idx] = c, D[idx] = D[c], U[D[c]] = idx, D[c] = idx;
      if (!first[r])
        first[r] = L[idx] = R[idx] = idx;
      else {
        L[idx] = first[r], R[idx] = R[first[r]];
        L[R[first[r]]] = idx, R[first[r]] = idx;
      }
    }
    ```

#### Dance Operation

`dance()` is the process of recursively deleting and restoring each row and column.

1.  If node $0$ has no right node, the matrix is empty, record the answer and return;
2.  Choose the column with the fewest elements, and delete this column;
3.  Traverse all rows with $1$ in this column, and enumerate whether to choose it;
4.  Recursively call `dance()`, if feasible, return; if not feasible, restore the selected row;
5.  If there is no solution, return.

The implementation code of `dance()` is as follows:

???+ note "Implementation"
    ```cpp
    bool dance(int dep) {
      int i, j, c = R[0];
      if (!R[0]) {
        ans = dep;
        return true;
      }
      IT(i, R, 0) if (siz[i] < siz[c]) c = i;
      remove(c);
      IT(i, D, c) {
        stk[dep] = row[i];
        IT(j, R, i) remove(col[j]);
        if (dance(dep + 1)) return true;
        IT(j, L, i) recover(col[j]);
      }
      recover(c);
      return false;
    }
    ```

Where `stk[]` is used to record the answer.

Note that we always prioritize deleting the column with the fewest elements, which ensures that the program has a certain heuristic, minimizing the search tree branches.

When searching for the repeated cover problem, an estimation function (similar to [A*](astar.md)) can be used for pruning: if the number of selected rows in the current best case exceeds the current optimal solution, it can be returned directly.

## Template

??? note "[Template Code](https://www.luogu.com.cn/problem/P4929)"
    ```cpp
    #include <cctype>
    #include <cstring>
    #include <iostream>
    constexpr int N = 500 + 10;
    int n, m, ans;
    int stk[N];

    struct DLX {
      static constexpr int MAXSIZE = 1e5 + 10;
      int n, m, tot, first[MAXSIZE + 10], siz[MAXSIZE + 10];
      int L[MAXSIZE + 10], R[MAXSIZE + 10], U[MAXSIZE + 10], D[MAXSIZE + 10];
      int col[MAXSIZE + 10], row[MAXSIZE + 10];

      void build(const int &r, const int &c) {  // Perform build operation
        n = r, m = c;
        for (int i = 0; i <= c; ++i) {
          L[i] = i - 1, R[i] = i + 1;
          U[i] = D[i] = i;
        }
        L[0] = c, R[c] = 0, tot = c;
        memset(first, 0, sizeof(first));
        memset(siz, 0, sizeof(siz));
      }

      void insert(const int &r, const int &c) {  // Perform insert operation
        col[++tot] = c, row[tot] = r, ++siz[c];
        D[tot] = D[c], U[D[c]] = tot, U[tot] = c, D[c] = tot;
        if (!first[r])
          first[r] = L[tot] = R[tot] = tot;
        else {
          R[tot] = R[first[r]], L[R[first[r]]] = tot;
          L[tot] = first[r], R[first[r]] = tot;
        }
      }

      void remove(const int &c) {  // Perform remove operation
        int i, j;
        L[R[c]] = L[c], R[L[c]] = R[c];
        for (i = D[c]; i != c; i = D[i])
          for (j = R[i]; j != i; j = R[j])
            U[D[j]] = U[j], D[U[j]] = D[j], --siz[col[j]];
      }

      void recover(const int &c) {  // Perform recover operation
        int i, j;
        for (i = U[c]; i != c; i = U[i])
          for (j = L[i]; j != i; j = L[j]) U[D[j]] = D[U[j]] = j, ++siz[col[j]];
        L[R[c]] = R[L[c]] = c;
      }

      bool dance(int dep) {  // dance
        if (!R[0]) {
          ans = dep;
          return true;
        }
        int i, j, c = R[0];
        for (i = R[0]; i != 0; i = R[i])
          if (siz[i] < siz[c]) c = i;
        remove(c);
        for (i = D[c]; i != c; i = D[i]) {
          stk[dep] = row[i];
          for (j = R[i]; j != i; j = R[j]) remove(col[j]);
          if (dance(dep + 1)) return true;
          for (j = L[i]; j != i; j = L[j]) recover(col[j]);
        }
        recover(c);
        return false;
      }
    } solver;

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      solver.build(n, m);
      for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j) {
          int x;
          cin >> x;
          if (x) solver.insert(i, j);
        }
      solver.dance(1);
      if (ans)
        for (int i = 1; i < ans; ++i) cout << stk[i] << ' ';
      else
        cout << "No Solution!\n";
      return 0;
    }
    ```

## Properties

The number of times DLX recurses and backtracks is related to the number of $1$s in the matrix, and has nothing to do with parameters such as $r$ and $c$ of the matrix. Therefore, its time complexity is **exponential**, with a theoretical complexity of roughly $O(c^n)$, where $c$ is a constant very close to $1$, and $n$ is the number of $1$s in the matrix.

However, in practice, DLX performs very well and can generally solve most problems.

## Modeling

The difficulty of DLX lies not entirely in the construction of the linked list, but in the modeling.

Please make sure you have fully mastered the DLX template before continuing to read this article.

Whenever we tackle a problem, we should consider the meanings represented by rows and columns:

-   Rows represent *decisions*, because each row corresponds to a subset, which in turn corresponds to choosing/not choosing;

-   Columns represent *states*, because the $i$-th column corresponds to a certain condition $P_i$.

For a certain row, since the values in different columns vary, we **define a decision based on different states**.

### Example Problem 1 [Luogu P1784 Sudoku](https://www.luogu.com.cn/problem/P1784)

??? note "Solution"
    First, let's consider what a decision is.
    
    In this problem, each decision can be represented by an ordered triple of the form $(r, c, w)$.
    
    Notice that the "subgrid" (box) is not a parameter of the decision because it **can be uniquely represented by each determined $(r, c)$**.
    
    Therefore, there are $9 \times 9 \times 9 = 729$ rows.
    
    Next, let's consider what the states are.
    
    Let's think about the impact of the decision $(r, c, w)$. Let $b$ be the subgrid where $(r, c)$ is located.
    
    1.  Row $r$ uses a $w$ (represented by $9 \times 9 = 81$ columns);
    2.  Column $c$ uses a $w$ (represented by $9 \times 9 = 81$ columns);
    3.  Subgrid $b$ uses a $w$ (represented by $9 \times 9 = 81$ columns);
    4.  Position $(r, c)$ is filled with a number (represented by $9 \times 9 = 81$ columns).
    
    Therefore, there are $81 \times 4 = 324$ columns, with a total of $729 \times 4 = 2916$ ones ($1$s).
    
    At this point, we have successfully transformed the $9 \times 9$ Sudoku problem into an exact cover problem with **$729$ rows, $324$ columns, and a total of $2916$ ones ($1$s)**.

??? note "Reference Code"
    ```cpp
    #include <cctype>
    #include <cstring>
    #include <iostream>
    constexpr int N = 1e6 + 10;
    int ans[10][10], stk[N];

    struct DLX {
      static constexpr int MAXSIZE = 1e5 + 10;
      int n, m, tot, first[MAXSIZE + 10], siz[MAXSIZE + 10];
      int L[MAXSIZE + 10], R[MAXSIZE + 10], U[MAXSIZE + 10], D[MAXSIZE + 10];
      int col[MAXSIZE + 10], row[MAXSIZE + 10];

      void build(const int &r, const int &c) {  // Perform build operation
        n = r, m = c;
        for (int i = 0; i <= c; ++i) {
          L[i] = i - 1, R[i] = i + 1;
          U[i] = D[i] = i;
        }
        L[0] = c, R[c] = 0, tot = c;
        memset(first, 0, sizeof(first));
        memset(siz, 0, sizeof(siz));
      }

      void insert(const int &r, const int &c) {  // Perform insert operation
        col[++tot] = c, row[tot] = r, ++siz[c];
        D[tot] = D[c], U[D[c]] = tot, U[tot] = c, D[c] = tot;
        if (!first[r])
          first[r] = L[tot] = R[tot] = tot;
        else {
          R[tot] = R[first[r]], L[R[first[r]]] = tot;
          L[tot] = first[r], R[first[r]] = tot;
        }
      }

      void remove(const int &c) {  // Perform remove operation
        int i, j;
        L[R[c]] = L[c], R[L[c]] = R[c];
        for (i = D[c]; i != c; i = D[i])
          for (j = R[i]; j != i; j = R[j])
            U[D[j]] = U[j], D[U[j]] = D[j], --siz[col[j]];
      }

      void recover(const int &c) {  // Perform recover operation
        int i, j;
        for (i = U[c]; i != c; i = U[i])
          for (j = L[i]; j != i; j = L[j]) U[D[j]] = D[U[j]] = j, ++siz[col[j]];
        L[R[c]] = R[L[c]] = c;
      }

      bool dance(int dep) {  // dance
        int i, j, c = R[0];
        if (!R[0]) {
          for (i = 1; i < dep; ++i) {
            int x = (stk[i] - 1) / 9 / 9 + 1;
            int y = (stk[i] - 1) / 9 % 9 + 1;
            int v = (stk[i] - 1) % 9 + 1;
            ans[x][y] = v;
          }
          return true;
        }
        for (i = R[0]; i != 0; i = R[i])
          if (siz[i] < siz[c]) c = i;
        remove(c);
        for (i = D[c]; i != c; i = D[i]) {
          stk[dep] = row[i];
          for (j = R[i]; j != i; j = R[j]) remove(col[j]);
          if (dance(dep + 1)) return true;
          for (j = L[i]; j != i; j = L[j]) recover(col[j]);
        }
        recover(c);
        return false;
      }
    } solver;

    int GetId(int row, int col, int num) {
      return (row - 1) * 9 * 9 + (col - 1) * 9 + num;
    }

    void Insert(int row, int col, int num) {
      int dx = (row - 1) / 3 + 1;
      int dy = (col - 1) / 3 + 1;
      int room = (dx - 1) * 3 + dy;
      int id = GetId(row, col, num);
      int f1 = (row - 1) * 9 + num;            // task 1
      int f2 = 81 + (col - 1) * 9 + num;       // task 2
      int f3 = 81 * 2 + (room - 1) * 9 + num;  // task 3
      int f4 = 81 * 3 + (row - 1) * 9 + col;   // task 4
      solver.insert(id, f1);
      solver.insert(id, f2);
      solver.insert(id, f3);
      solver.insert(id, f4);
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      solver.build(729, 324);
      for (int i = 1; i <= 9; ++i)
        for (int j = 1; j <= 9; ++j) {
          cin >> ans[i][j];
          for (int v = 1; v <= 9; ++v) {
            if (ans[i][j] && ans[i][j] != v) continue;
            Insert(i, j, v);
          }
        }
      solver.dance(1);
      for (int i = 1; i <= 9; ++i, cout << '\n')
        for (int j = 1; j <= 9; ++j, cout << ' ') cout << ans[i][j];
      return 0;
    }
    ```

### Example Problem 2 [Target Sudoku](https://www.luogu.com.cn/problem/P1074)

??? note "Solution"
    The model construction for this problem is **identical** to [Sudoku](https://www.luogu.com.cn/problem/P1784). The main difference lies in how the answer is updated.
    
    For this problem, we can maintain a weight array. Every time a solution to the Sudoku is found,
    
    we multiply the number at each position by its corresponding weight and add it to the answer.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cctype>
    #include <cstring>
    #include <iostream>
    constexpr int oo = 0x3f3f3f3f;
    constexpr int N = 1e5 + 10;
    constexpr int e[] = {6, 6, 6, 6, 6, 6, 6,  6, 6, 6, 7, 7, 7, 7, 7, 7, 7,
                         6, 6, 7, 8, 8, 8, 8,  8, 7, 6, 6, 7, 8, 9, 9, 9, 8,
                         7, 6, 6, 7, 8, 9, 10, 9, 8, 7, 6, 6, 7, 8, 9, 9, 9,
                         8, 7, 6, 6, 7, 8, 8,  8, 8, 8, 7, 6, 6, 7, 7, 7, 7,
                         7, 7, 7, 6, 6, 6, 6,  6, 6, 6, 6, 6, 6};
    int ans = -oo, a[10][10], stk[N];

    int GetWeight(int row, int col, int num) {  // Calculate the product of the number and its corresponding weight
      return num * e[(row - 1) * 9 + (col - 1)];
    }

    struct DLX {
      static constexpr int MAXSIZE = 1e5 + 10;
      int n, m, tot, first[MAXSIZE + 10], siz[MAXSIZE + 10];
      int L[MAXSIZE + 10], R[MAXSIZE + 10], U[MAXSIZE + 10], D[MAXSIZE + 10];
      int col[MAXSIZE + 10], row[MAXSIZE + 10];

      void build(const int &r, const int &c) {  // Perform build operation
        n = r, m = c;
        for (int i = 0; i <= c; ++i) {
          L[i] = i - 1, R[i] = i + 1;
          U[i] = D[i] = i;
        }
        L[0] = c, R[c] = 0, tot = c;
        memset(first, 0, sizeof(first));
        memset(siz, 0, sizeof(siz));
      }

      void insert(const int &r, const int &c) {  // Perform insert operation
        col[++tot] = c, row[tot] = r, ++siz[c];
        D[tot] = D[c], U[D[c]] = tot, U[tot] = c, D[c] = tot;
        if (!first[r])
          first[r] = L[tot] = R[tot] = tot;
        else {
          R[tot] = R[first[r]], L[R[first[r]]] = tot;
          L[tot] = first[r], R[first[r]] = tot;
        }
      }

      void remove(const int &c) {  // Perform remove operation
        int i, j;
        L[R[c]] = L[c], R[L[c]] = R[c];
        for (i = D[c]; i != c; i = D[i])
          for (j = R[i]; j != i; j = R[j])
            U[D[j]] = U[j], D[U[j]] = D[j], --siz[col[j]];
      }

      void recover(const int &c) {  // Perform recover operation
        int i, j;
        for (i = U[c]; i != c; i = U[i])
          for (j = L[i]; j != i; j = L[j]) U[D[j]] = D[U[j]] = j, ++siz[col[j]];
        L[R[c]] = R[L[c]] = c;
      }

      void dance(int dep) {  // dance
        int i, j, c = R[0];
        if (!R[0]) {
          int cur_ans = 0;
          for (i = 1; i < dep; ++i) {
            int cur_row = (stk[i] - 1) / 9 / 9 + 1;
            int cur_col = (stk[i] - 1) / 9 % 9 + 1;
            int cur_num = (stk[i] - 1) % 9 + 1;
            cur_ans += GetWeight(cur_row, cur_col, cur_num);
          }
          ans = std::max(ans, cur_ans);
          return;
        }
        for (i = R[0]; i != 0; i = R[i])
          if (siz[i] < siz[c]) c = i;
        remove(c);
        for (i = D[c]; i != c; i = D[i]) {
          stk[dep] = row[i];
          for (j = R[i]; j != i; j = R[j]) remove(col[j]);
          dance(dep + 1);
          for (j = L[i]; j != i; j = L[j]) recover(col[j]);
        }
        recover(c);
      }
    } solver;

    int GetId(int row, int col, int num) {
      return (row - 1) * 9 * 9 + (col - 1) * 9 + num;
    }

    void Insert(int row, int col, int num) {
      int dx = (row - 1) / 3 + 1;    // r
      int dy = (col - 1) / 3 + 1;    // c
      int room = (dx - 1) * 3 + dy;  // room
      int id = GetId(row, col, num);
      int f1 = (row - 1) * 9 + num;            // task 1
      int f2 = 81 + (col - 1) * 9 + num;       // task 2
      int f3 = 81 * 2 + (room - 1) * 9 + num;  // task 3
      int f4 = 81 * 3 + (row - 1) * 9 + col;   // task 4
      solver.insert(id, f1);
      solver.insert(id, f2);
      solver.insert(id, f3);
      solver.insert(id, f4);
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      solver.build(729, 324);
      for (int i = 1; i <= 9; ++i)
        for (int j = 1; j <= 9; ++j) {
          cin >> a[i][j];
          for (int v = 1; v <= 9; ++v) {
            if (a[i][j] && v != a[i][j]) continue;
            Insert(i, j, v);
          }
        }
      solver.dance(1);
      cout << (ans == -oo ? -1 : ans);
      return 0;
    }
    ```

### Example Problem 3 [NOI2005 Pentomino Game](https://www.luogu.com.cn/problem/P4205)

??? note "Solution"
    Definition: The shape of the pentomino given in the problem is called the *standard shape* of this pentomino.
    
    Obviously, we can change the shape of this pentomino by varying two parameters: $d$ (representing the number of $90^{\circ}$ clockwise rotations) and $f$ (whether to flip horizontally).
    
    Again, let's first consider what a decision is.
    
    In this problem, each decision can be represented by an ordered quadruple of the form $(v, d, f, i)$.
    
    This represents the top-left position of the *standard shape* of the $i$-th pentomino, where the serial number is $v$, after being rotated clockwise by $90^{\circ}$ $d$ times.
    
    Coincidentally, we can let $f = 1$ denote no horizontal flip and $f = -1$ denote a horizontal flip, thereby simplifying the code.
    
    Therefore, there are $55 \times 4 \times 2 \times 12 = 5280$ rows.
    
    It should be noted that because some invalid fillings exist, such as $(1, 0, 1, 4)$,
    
    **in actual operation, the empty pentomino board only needs to construct $2730$ rows.**
    
    Next, let's consider what the states are.
    
    The states in this problem are relatively simple.
    
    Let's think about what impact the decision $(v, d, f, i)$ will have.
    
    1.  Certain cells are occupied (represented by $55$ columns);
    2.  The $i$-th pentomino is used (represented by $12$ columns).
    
    Therefore, there are $55 + 12 = 67$ columns, with a total of $5280 \times (5 + 1) = 31680$ ones ($1$s).
    
    At this point, we have successfully transformed the Pentomino Game into an exact cover problem with **$5280$ rows, $67$ columns, and a total of $31680$ ones ($1$s)**.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <string>
    int numcol, numrow;
    int dfn[3000], tx[2], nxt[2], num[50][50], vis[50];
    std::string ans[50];
    constexpr int f[2] = {-1, 1};
    constexpr int table[12][5][2] = {
        // directions of shapes
        {{0, 0}, {1, 0}, {0, 1}},                   // A
        {{0, 0}, {0, 1}, {0, 2}, {0, 3}},           // B
        {{0, 0}, {1, 0}, {0, 1}, {0, 2}},           // C
        {{0, 0}, {1, 0}, {0, 1}, {1, 1}},           // D
        {{0, 0}, {1, 0}, {2, 0}, {2, 1}, {2, 2}},   // E
        {{0, 0}, {0, 1}, {1, 1}, {0, 2}, {0, 3}},   // F
        {{0, 0}, {1, 0}, {0, 1}, {0, 2}, {1, 2}},   // G
        {{0, 0}, {1, 0}, {0, 1}, {1, 1}, {0, 2}},   // H
        {{0, 0}, {0, 1}, {0, 2}, {1, 2}, {1, 3}},   // I
        {{0, 0}, {-1, 1}, {0, 1}, {1, 1}, {0, 2}},  // J
        {{0, 0}, {1, 0}, {1, 1}, {2, 1}, {2, 2}},   // K
        {{0, 0}, {1, 0}, {0, 1}, {0, 2}, {0, 3}},   // L
    };
    constexpr int len[12] = {3, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5};
    constexpr int getx[] = {
        0,  1,  2,  2,  3,  3,  3,  4,  4,  4,  4,  5,  5,  5,  5,  5,  6,
        6,  6,  6,  6,  6,  7,  7,  7,  7,  7,  7,  7,  8,  8,  8,  8,  8,
        8,  8,  8,  9,  9,  9,  9,  9,  9,  9,  9,  9,  10, 10, 10, 10, 10,
        10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12,
        12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13,
        13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 14};
    constexpr int gety[] = {
        0, 1, 1,  2,  1,  2,  3,  1,  2, 3, 4, 1, 2, 3,  4,  5,  1, 2, 3, 4, 5,
        6, 1, 2,  3,  4,  5,  6,  7,  1, 2, 3, 4, 5, 6,  7,  8,  1, 2, 3, 4, 5,
        6, 7, 8,  9,  1,  2,  3,  4,  5, 6, 7, 8, 9, 10, 1,  2,  3, 4, 5, 6, 7,
        8, 9, 10, 11, 1,  2,  3,  4,  5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5,
        6, 7, 8,  9,  10, 11, 12, 13, 1, 2, 3, 4, 5, 6,  7,  8,  9};

    struct DLX {
      static constexpr int MS = 1e5 + 10;
      int n, m, tot, first[MS], siz[MS];
      int L[MS], R[MS], U[MS], D[MS];
      int col[MS], row[MS];

      void build(const int &r, const int &c) {
        n = r, m = c;
        for (int i = 0; i <= c; ++i) {
          L[i] = i - 1, R[i] = i + 1;
          U[i] = D[i] = i;
        }
        L[0] = c, R[c] = 0, tot = c;
        memset(first, 0, sizeof(first));
        memset(siz, 0, sizeof(siz));
      }

      void insert(const int &r, const int &c) {  // insert
        col[++tot] = c, row[tot] = r, ++siz[c];
        D[tot] = D[c], U[D[c]] = tot, U[tot] = c, D[c] = tot;
        if (!first[r])
          first[r] = L[tot] = R[tot] = tot;
        else
          R[tot] = R[first[r]], L[R[first[r]]] = tot, L[tot] = first[r],
          R[first[r]] = tot;  // !
      }

      void remove(const int &c) {  // remove
        int i, j;
        L[R[c]] = L[c], R[L[c]] = R[c];
        for (i = D[c]; i != c; i = D[i])
          for (j = R[i]; j != i; j = R[j])
            U[D[j]] = U[j], D[U[j]] = D[j], --siz[col[j]];
      }

      void recover(const int &c) {  // recover
        int i, j;
        for (i = U[c]; i != c; i = U[i])
          for (j = L[i]; j != i; j = L[j]) U[D[j]] = D[U[j]] = j, ++siz[col[j]];
        L[R[c]] = R[L[c]] = c;
      }

      bool dance() {  // dance
        if (!R[0]) return true;
        int i, j, c = R[0];
        for (i = R[0]; i != 0; i = R[i])
          if (siz[i] < siz[c]) c = i;
        remove(c);
        for (i = D[c]; i != c; i = D[i]) {
          if (col[i] <= 55) ans[getx[col[i]]][gety[col[i]]] = dfn[row[i]] + 'A';
          for (j = R[i]; j != i; j = R[j]) {
            remove(col[j]);
            if (col[j] <= 55) ans[getx[col[j]]][gety[col[j]]] = dfn[row[j]] + 'A';
          }
          if (dance()) return true;
          for (j = L[i]; j != i; j = L[j]) recover(col[j]);
        }
        recover(c);
        return false;
      }
    } solver;

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      for (int i = 1; i <= 10; ++i) {
        cin >> ans[i];
        ans[i] = " " + ans[i];
      }
      for (int i = 1; i <= 10; ++i)
        for (int j = 1; j <= i; ++j) {
          if (ans[i][j] != '.') vis[ans[i][j] - 'A'] = 1;
          num[i][j] = ++numcol;
        }
      solver.build(2730, numcol + 12);
      /*******build*******/
      for (int id = 0, op; id < 12; ++id) {  // every block
        for (++numcol, op = 0; op <= 1; ++op) {
          for (int dx = 0; dx <= 1; ++dx) {
            for (int dy = 0; dy <= 1; ++dy) {
              for (tx[0] = 1; tx[0] <= 10; ++tx[0]) {
                for (tx[1] = 1; tx[1] <= tx[0]; ++tx[1]) {
                  bool flag = true;
                  // Check if out of bound.
                  for (int k = 0; k < len[id]; ++k) {
                    nxt[op] = tx[op] + f[dx] * table[id][k][0];
                    nxt[op ^ 1] = tx[op ^ 1] + f[dy] * table[id][k][1];
                    if (nxt[1] < 1 || nxt[0] < nxt[1] || nxt[0] > 10) {
                      flag = false;
                      break;
                    }
                  }
                  if (!flag) continue;
                  // Check if illegal.
                  for (int k = 0; k < len[id]; ++k) {
                    nxt[op] = tx[op] + f[dx] * table[id][k][0];
                    nxt[op ^ 1] = tx[op ^ 1] + f[dy] * table[id][k][1];
                    if (vis[id]) {
                      if (ans[nxt[0]][nxt[1]] != id + 'A') {
                        flag = false;
                        break;
                      }
                    } else if (ans[nxt[0]][nxt[1]] != '.') {
                      flag = false;
                      break;
                    }
                  }
                  if (!flag) continue;
                  // Try to insert.
                  dfn[++numrow] = id;
                  solver.insert(numrow, numcol);
                  for (int k = 0; k < len[id]; ++k) {
                    nxt[op] = tx[op] + f[dx] * table[id][k][0];
                    nxt[op ^ 1] = tx[op ^ 1] + f[dy] * table[id][k][1];
                    solver.insert(numrow, num[nxt[0]][nxt[1]]);
                  }
                }
              }
            }
          }
        }
      }
      /********end********/
      if (!solver.dance())
        cout << "No solution\n";
      else
        for (int i = 1; i <= 10; ++i, cout << '\n')
          for (int j = 1; j <= i; ++j) cout << ans[i][j];
      return 0;
    }
    ```

## Practice Problems

-   [SUDOKU - Sudoku](https://www.spoj.com/problems/SUDOKU/)
-   [Kuangbin's Training Topic 3: Dancing Links](https://vjudge.net/contest/65998#overview)

## External Links

-   [Dancing Dancers, Dancing Links Algorithm - Solving the Exact Cover Problem by Wancang Yishu](https://www.cnblogs.com/grenet/p/3145800.html)
-   [Search: DLX Algorithm by Jingting Fengyin](https://www.cnblogs.com/aininot260/p/9629926.html)
-   [Algorithm Competition Introductory Classic - Training Guide](https://book.douban.com/subject/35431537/)

## References and Notes

[^note1]: (Cross-strait terminology differences) Taiwan terminology: column (zhihang), row (henglie)
