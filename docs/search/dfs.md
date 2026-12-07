## Introduction

DFS is a concept in graph theory; for details, see the [DFS (Graph Theory)](../graph/dfs.md) page. In **searching algorithms**, the term often refers to using recursive functions to conveniently implement brute-force enumeration algorithms. It shares certain similarities with the DFS algorithm in graph theory, but they are not entirely identical.

## Explanation

Consider the following example:

???+ note "Example Problem"
    Decompose a positive integer $n$ into $3$ positive integers, such as $6 = 1 + 2 + 3$, where subsequent numbers must be greater than or equal to the preceding numbers. Output all possible solutions.

For this problem, what should you do if you do not know about search? Naturally, you would use three nested loops. The reference code is as follows:

???+ note "Implementation"
    === "C++"
        ```cpp
        for (int i = 1; i <= n; ++i)
          for (int j = i; j <= n; ++j)
            for (int k = j; k <= n; ++k)
              if (i + j + k == n) printf("%d = %d + %d + %d\n", n, i, j, k);
        ```
    
    === "Python"
        ```python
        for i in range(1, n + 1):
            for j in range(i, n + 1):
                for k in range(j, n + 1):
                    if i + j + k == n:
                        print("%d = %d + %d + %d" % (n, i, j, k))
        ```
    
    === "Java"
        ```Java
        for (int i = 1; i < n + 1; i++) {
            for (int j = i; j < n + 1; j++) {
                for (int k = j; k < n + 1; k++) {
                    if (i + j + k == n) System.out.printf("%d = %d + %d + %d%n", n, i, j, k);
                }
            }
        }
        ```

What if it is decomposed into four integers? Add another loop? What about decomposing it into at most $m$ integers?

At this point, recursive search is needed. The characteristic of this type of searching algorithm is that the target to be searched is divided into several "layers", and each layer makes decisions based on the states of the previous layers until the target state is reached.

Consider the problem above: decomposing a positive integer $n$ into the sum of at most $m$ positive integers, where subsequent numbers must be greater than or equal to the preceding numbers, and outputting all solutions.

Suppose a solution decomposes the positive integer $n$ into the sum of $k$ positive integers $a_1, a_2, \ldots, a_k$. Divide the problem into layers, where the $i$-th layer determines $a_i$. The decision at the $i$-th layer needs to record three state variables: $n-\sum_{j=1}^{i-1}{a_j}$, representing the sum remaining for all subsequent positive integers; $a_{i-1}$, representing the positive integer from the previous layer to ensure that the positive integers are non-decreasing; and $i$, to ensure that we output at most $m$ positive integers. To record the solution, we use the `arr` array, where the $i$-th entry represents $a_i$. Notice that `arr` is actually a stack of length $i-1$.

The code is as follows:

???+ note "Implementation"
    === "C++"
        ```cpp
        int m, arr[103];  // arr is used to record the solution
        
        void dfs(int n, int i, int a) {
          if (n == 0) {
            for (int j = 1; j <= i - 1; ++j) printf("%d ", arr[j]);
            printf("\n");
          }
          if (i <= m) {
            for (int j = a; j <= n; ++j) {
              arr[i] = j;
              dfs(n - j, i + 1, j);  // Please carefully think about the meaning of this line.
            }
          }
        }
        
        // Main function
        scanf("%d%d", &n, &m);
        dfs(n, 1, 1);
        ```
    
    === "Python"
        ```python
        arr = [0] * 103  # arr is used to record the solution
        
        
        def dfs(n, i, a):
            if n == 0:
                print(arr[1:i])
            if i <= m:
                for j in range(a, n + 1):
                    arr[i] = j
                    dfs(n - j, i + 1, j)  # Please carefully think about the meaning of this line.
        
        
        # Main function
        n, m = map(int, input().split())
        dfs(n, 1, 1)
        ```
    
    === "Java"
        ```Java
        static int m;
        
        // arr is used to record the solution
        static int[] arr = new int[103];
        
        public static void dfs(int n, int i, int a) {
            if (n == 0) {
                for (int j = 1; j <= i - 1; j++) System.out.printf("%d ", arr[j]);
                System.out.println();
            }
            if (i <= m) {
                for (int j = a; j <= n; ++j) {
                    arr[i] = j;
                    dfs(n - j, i + 1, j); // Please carefully think about the meaning of this line.
                }
            }
        }
        
        // Main function
        final int N = new Scanner(System.in).nextInt();
        m = new Scanner(System.in).nextInt();
        dfs(N, 1, 1);
        ```

## Example Problems

???+ note "[Luogu P1706 Full Permutation Problem](https://www.luogu.com.cn/problem/P1706)"
    ```cpp
    #include <iomanip>
    #include <iostream>
    using namespace std;
    int n;
    bool vis[50];  // Visited marking array
    int a[50];     // Permutation array, storing the current search result in order

    void dfs(int step) {
      if (step == n + 1) {  // Boundary
        for (int i = 1; i <= n; i++) {
          cout << setw(5) << a[i];  // Keep a field width of 5
        }
        cout << endl;
        return;
      }
      for (int i = 1; i <= n; i++) {
        if (!vis[i]) {  // Check if the number i is in the current permutation
          vis[i] = true;
          a[step] = i;
          dfs(step + 1);
          vis[i] = false;  // This step does not use this number; setting it to 0 allows its use in the next step
        }
      }
      return;
    }

    int main() {
      cin >> n;
      dfs(1);
      return 0;
    }
    ```
