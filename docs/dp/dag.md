## Definition

A DAG refers to a [Directed Acyclic Graph](../graph/dag.md). Binary relations in many practical problems can be modeled using a DAG, thereby transforming these problems into finding the longest (or shortest) path on a DAG.

## Explanation

Let us analyze the DAG modeling process using the following problem as an example.

???+ note "Example Problem [UVa 437 The Tower of Babylon](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=378)"
    There are $n$ ($n \leqslant 30$) types of blocks, with their three dimensions given. There is an infinite supply of each type of block. We want to choose some cuboids to stack into a tower as high as possible (each block can choose any of its three edges to serve as the height), such that the length and width of the base of each block are strictly smaller than the length and width of the base of the block immediately below it. Find the maximum height of the tower.

## Algorithm

### Building the DAG

Since the length and width of the base of each block must be strictly smaller than those of the block below it, it is natural to use this relationship as the basis for building the graph, transforming the problem into finding the longest path.

Specifically, if block $j$ can be placed on top of block $i$, then there exists a directed edge $(i, j)$ with a weight equal to the height chosen for block $j$.

Another issue in this problem is that each block has three choices for its height. How should we build the graph to make it most appropriate?

We can decompose each block into three stacking configurations, meaning each block is split into three distinct blocks, each choosing a different dimension as its height.

The initial starting point is the ground, which has an infinite base area so that it can reach any block. Of course, we do not need to explicitly represent infinity in our program.

Suppose we have two blocks with dimensions $31 \times 41 \times 59$ and $33 \times 83 \times 27$ respectively. The entire DAG should look like the figure below.

![](./images/dag-babylon.svg)

The blue solid boxes in the figure represent a group of blocks obtained by decomposing a single block. The reason we use $\{\}$ to represent the base dimensions is that once a block chooses its height, the base dimensions form an unordered pair.

The yellow dashed boxes in the figure indicate redundantly computed parts, which can be avoided using [Memoized Search](./memo.md).

### Transition

The problem asks for the maximum height of the tower, which has been transformed into finding the longest path. As noted above, the starting point is the ground. What about the endpoint? Clearly, the endpoint is naturally determined when no more blocks can be stacked on top of a certain block.

Now let us consider the state transition equation.

Let $d(i, r)$ denote the maximum height of the tower given that block $i$ is at the bottom using its $r$-th stacking configuration. We have the following state transition equation:

$$
d(i, r) = \max\left\{d(j, r') + h\right\}
$$

Here, $j$ iterates over all blocks that can be placed on top of block $i$ configured in way $r$, $r'$ corresponds to the stacking configuration of $j$ at that moment, and $h$ corresponds to the height of block $i$ when using the $r$-th configuration.

??? note "Implementation"
    ```cpp
    #include <cmath>
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 30 + 5;
    constexpr int MAXV = 500 + 5;
    int d[MAXN][3];
    int x[MAXN], y[MAXN], z[MAXN];

    int babylon_sub(int c, int rot, int n) {
      if (d[c][rot] != -1) {
        return d[c][rot];
      }
      d[c][rot] = 0;
      int base1, base2;
      if (rot == 0) {  // Handle three directions
        base1 = x[c];
        base2 = y[c];
      }
      if (rot == 1) {
        base1 = y[c];
        base2 = z[c];
      }
      if (rot == 2) {
        base1 = x[c];
        base2 = z[c];
      }
      for (int i = 0; i < n; i++) {  // Call different recursions based on conditions
        if ((x[i] < base1 && y[i] < base2) || (y[i] < base1 && x[i] < base2))
          d[c][rot] = max(d[c][rot], babylon_sub(i, 0, n) + z[i]);
        if ((y[i] < base1 && z[i] < base2) || (z[i] < base1 && y[i] < base2))
          d[c][rot] = max(d[c][rot], babylon_sub(i, 1, n) + x[i]);
        if ((x[i] < base1 && z[i] < base2) || (z[i] < base1 && x[i] < base2))
          d[c][rot] = max(d[c][rot], babylon_sub(i, 2, n) + y[i]);
      }
      return d[c][rot];
    }

    int babylon(int n) {
      for (int i = 0; i < n; i++) {
        d[i][0] = -1;
        d[i][1] = -1;
        d[i][2] = -1;
      }
      int r = 0;
      for (int i = 0; i < n; i++) {  // Three construction methods
        r = max(r, babylon_sub(i, 0, n) + z[i]);
        r = max(r, babylon_sub(i, 1, n) + x[i]);
        r = max(r, babylon_sub(i, 2, n) + y[i]);
      }
      return r;
    }

    int main() {
      int t = 0;
      while (true) {  // Infinite loop to find the answer
        int n;
        cin >> n;
        if (n == 0) break;  // Stop when there are no bricks left
        t++;
        for (int i = 0; i < n; i++) {
          cin >> x[i] >> y[i] >> z[i];
        }
        cout << "Case " << t << ":"
             << " maximum height = " << babylon(n);  // Recursion
        cout << endl;
      }
      return 0;
    }
    ```
