author: Ir1d, sshwy, StudyingFather, Marcythm, partychicken, H-J-Granger, NachtgeistW, countercurrent-time, Enter-tainer, Tiphereth-A, weiranfu, greyqz, iamtwz, Konano, ksyx, ouuan, paigeman, wolfdan666, AngelKitty, CCXXXI, cjsoft, diauweb, Early0v0, ezoixx130, GekkaSaori, GoodCoder666, Henry-ZHR, HeRaNO, Link-cute, LovelyBuggies, LuoshuiTianyi, Makkiy, mgt, minghu6, odeinjul, oldoldtea, P-Y-Y, PotassiumWings, SamZhangQingChuan, shenshuaijie, Suyun514, weiyong1024, Xeonacid, xyf007, Alisahhh, Alphnia, c-forrest, cbw2007, dhbloo, fps5283, GavinZhengOI, Gesrua, hsfzLZH1, hydingsy, kenlig, kxccc, lychees, Menci, Peanut-Tang, PlanariaIce, sbofgayschool, shawlleyw, Siyuan, SukkaW, TianKong-y, tLLWtG, WAAutoMaton, x4Cx58x54, xk2013, zhb2000, zhufengning, hhc0001

Prerequisites: [Introduction to Dynamic Programming](../index.md).

## Introduction

Before diving into the specifics of "Knapsack DP," let's look at the following example:

???+ note "[USACO07 DEC] Charm Bracelet"
    Problem Summary: There are $n$ items and a knapsack with capacity $W$. Each item has a weight $w_{i}$ and a value $v_{i}$. The goal is to select a subset of items to put into the knapsack such that the total weight does not exceed $W$ and the total value is maximized.

In the example above, since each item has only two possible states (taken or not taken), corresponding to $0$ and $1$ in binary, this type of problem is called the "0-1 Knapsack Problem."

## 0-1 Knapsack

### Explanation

In the example, we are given the weight $w_{i}$ and value $v_{i}$ of the $i$-th item, as well as the total capacity $W$ of the knapsack.

Let the DP state $f_{i,j}$ be the maximum total value achievable using a subset of the first $i$ items with a total capacity of $j$.

Consider the transition. Suppose we have already processed all states for the first $i-1$ items. For the $i$-th item:
- If we do not put it into the knapsack, the remaining capacity remains the same, and the total value remains the same. Thus, the maximum value is $f_{i-1,j}$.
- If we put it into the knapsack, the remaining capacity decreases by $w_{i}$, and the total value increases by $v_{i}$. Thus, the maximum value is $f_{i-1,j-w_{i}}+v_{i}$.

From this, we derive the state transition equation:

$$
f_{i,j}=\max(f_{i-1,j},f_{i-1,j-w_{i}}+v_{i})
$$

If we use a 2D array to store the states, we might encounter Memory Limit Exceeded (MLE). We can optimize this using a rolling array.

Since $f_i$ only depends on $f_{i-1}$, we can remove the first dimension and use $f_{i}$ to represent the maximum value for a knapsack of capacity $i$ when processing the current item, leading to the following equation:

$$
f_j=\max \left(f_j,f_{j-w_i}+v_i\right)
$$

**Be sure to memorize and understand this transition equation, as most knapsack problem transitions are derived from this basis.**

### Implementation

Note that while the following core code is easy to think of, it is **incorrect**:

=== "C++"
    ```cpp
    for (int i = 1; i <= n; i++)
      for (int l = 0; l <= W - w[i]; l++)
        f[l + w[i]] = max(f[l] + v[i], f[l + w[i]]);
    // Simplified from f[i][l + w[i]] = max(max(f[i - 1][l + w[i]], f[i - 1][l] + v[i]),
    // f[i][l + w[i]])
    ```

=== "Python"
    ```python
    for i in range(1, n + 1):
        for l in range(0, W - w[i] + 1):
            f[l + w[i]] = max(f[l] + v[i], f[l + w[i]])
    # Simplified from f[i][l + w[i]] = max(max(f[i - 1][l + w[i]], f[i - 1][l] + v[i]),
    # f[i][l + w[i]])
    ```

What is wrong with this code? The order of enumeration is incorrect.

Observing the code: for the current item $i$ and current state $f_{i,j}$, when $j\geqslant w_{i}$, $f_{i,j}$ is affected by $f_{i,j-w_{i}}$. This is equivalent to allowing the $i$-th item to be placed into the knapsack multiple times, which contradicts the problem statement. (In fact, this is the solution to the Unbounded Knapsack Problem.)

To avoid this error, we can iterate backwards from $W$ down to $w_{i}$, ensuring that $f_{i,j}$ is always updated before $f_{i,j-w_{i}}$.

Therefore, the actual core code is:

=== "C++"
    ```cpp
    for (int i = 1; i <= n; i++)
      for (int l = W; l >= w[i]; l--) f[l] = max(f[l], f[l - w[i]] + v[i]);
    ```

=== "Python"
    ```python
    for i in range(1, n + 1):
        for l in range(W, w[i] - 1, -1):
            f[l] = max(f[l], f[l - w[i]] + v[i])
    ```

??? note "Example Problem Code"
    ```cpp
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 13010;
    int n, W, w[MAXN], v[MAXN], f[MAXN];

    int main() {
      cin >> n >> W;
      for (int i = 1; i <= n; i++) cin >> w[i] >> v[i];  // Read data
      for (int i = 1; i <= n; i++)
        for (int l = W; l >= w[i]; l--)
          if (f[l - w[i]] + v[i] > f[l]) f[l] = f[l - w[i]] + v[i];  // State equation
      cout << f[W];
      return 0;
    }
    ```

## Unbounded Knapsack

### Explanation

The Unbounded Knapsack model is similar to the 0-1 Knapsack, with the only difference being that each item can be selected an infinite number of times instead of just once.

Borrowing the idea from the 0-1 Knapsack, define the state: let $f_{i,j}$ be the maximum value achievable using the first $i$ items with a capacity of $j$.

Note that although the definition is similar to the 0-1 Knapsack, the state transition equation is different.

### Algorithm

Consider a naive approach: for the $i$-th item, enumerate how many times it is selected. The time complexity is $O(nW^2)$, where $n$ is the total number of items and $W$ is the knapsack capacity.

The state transition equation is:

$$
f_{i,j}=\max_{k=0}^{\lfloor j/w_i\rfloor}(f_{i-1,j-k\times w_i}+v_i\times k)
$$

Consider a simple optimization: $f_{i,j}$ only needs to be transitioned from $f_{i,j-w_i}$. Therefore, the state transition equation is:

$$
f_{i,j}=\max(f_{i-1,j},f_{i,j-w_i}+v_i)
$$

The reason is that when we transition this way, $f_{i,j-w_i}$ has already been updated by $f_{i,j-2\times w_i}$, meaning $f_{i,j-w_i}$ already represents the optimal result after fully considering the selection count of the $i$-th item. In other words, we reuse the previous enumeration process through the property of optimal substructure, optimizing the complexity.

Similar to the 0-1 Knapsack, we can remove the first dimension to optimize space complexity. If you understand the optimization of the 0-1 Knapsack, it is easy to see that the compressed loop is forward-ordered (which is the "incorrect" optimization mentioned earlier).

??? note "[Luogu P1616] Crazy Herb Gathering"
    Problem Summary: There are $n$ types of items and a knapsack with capacity $W$. Each type of item has a weight $w_{i}$ and a value $v_{i}$. The goal is to select items to put into the knapsack such that the total value is maximized and the total weight does not exceed $W$.

??? note "Example Problem Code"
    ```cpp
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 1e4 + 5;
    constexpr int MAXW = 1e7 + 5;
    int n, W, w[MAXN], v[MAXN];
    long long f[MAXW];

    int main() {
      cin >> W >> n;
      for (int i = 1; i <= n; i++) cin >> w[i] >> v[i];
      for (int i = 1; i <= n; i++)
        for (int l = w[i]; l <= W; l++)
          if (f[l - w[i]] + v[i] > f[l]) f[l] = f[l - w[i]] + v[i];  // Core state equation
      cout << f[W];
      return 0;
    }
    ```

## Bounded Knapsack

The Bounded Knapsack is another variation of the 0-1 Knapsack. The difference is that each type of item has $k_i$ copies, rather than just one.

A naive idea is: convert "selecting $k_i$ copies of each item" into "having $k_i$ identical items, each selected once." This transforms it into a 0-1 Knapsack model, which can be solved using the method above. The state transition equation is:

$$
f_{i,j}=\max_{k=0}^{k_i}(f_{i-1,j-k\times w_i}+v_i\times k)
$$

The time complexity is $O(W\sum_{i=1}^nk_i)$.

??? note "Core Code"
    ```cpp
    for (int i = 1; i <= n; i++) {
      for (int weight = W; weight >= w[i]; weight--) {
        // Iterate through item count
        for (int k = 1; k * w[i] <= weight && k <= cnt[i]; k++) {
          dp[weight] = max(dp[weight], dp[weight - k * w[i]] + k * v[i]);
        }
      }
    }
    ```

### Binary Grouping Optimization

Consider optimization. We still aim to convert the Bounded Knapsack into a 0-1 Knapsack model.

### Explanation

Clearly, the $O(nW)$ part of the complexity cannot be further optimized; we must focus on $O(\sum k_i)$. For convenience, let $A_{i,j}$ represent the $j$-th item split from the $i$-th type.

In the naive approach, $\forall j\le k_i$, $A_{i,j}$ represents the same item. The inefficiency stems from redundant calculations. For example, we consider "selecting $A_{i,1}$ and $A_{i,2}$ simultaneously" and "selecting $A_{i,2}$ and $A_{i,3}$ simultaneously," which are equivalent. Since there are many such redundancies, we can optimize the splitting method.

### Algorithm

"Binary Grouping" can improve splitting efficiency.

Specifically, let $A_{i,j}\left(j\in\left[0,\lfloor \log_2(k_i+1)\rfloor-1\right]\right)$ represent large items "bundled" from $2^{j}$ individual items. Specifically, if $k_i+1$ is not a power of $2$, we add a final large item bundled from $k_i-2^{\lfloor \log_2(k_i+1)\rfloor}+1$ individual items to complete the count.

Examples:
- $6=1+2+3$
- $8=1+2+4+1$
- $18=1+2+4+8+3$
- $31=1+2+4+8+16$

Clearly, this splitting method can represent any equivalent selection of $\le k_i$ items. After splitting each item this way, solve it using the 0-1 Knapsack method.

The time complexity is $O(W\sum_{i=1}^n\log_2k_i)$.

### Implementation

??? note "Binary Grouping Code"
    === "C++"
        ```cpp
        index = 0;
        for (int i = 1; i <= m; i++) {
          int c = 1, p, h, k;
          cin >> p >> h >> k;
          while (k > c) {
            k -= c;
            list[++index].w = c * p;
            list[index].v = c * h;
            c *= 2;
          }
          list[++index].w = p * k;
          list[index].v = h * k;
        }
        ```
    
    === "Python"
        ```python
        index = 0
        for i in range(1, m + 1):
            c = 1
            p, h, k = map(int, input().split())
            while k > c:
                k -= c
                index += 1
                list[index].w = c * p
                list[index].v = c * h
                c *= 2
            index += 1
            list[index].w = p * k
            list[index].v = h * k
        ```

### Monotonic Queue Optimization

See [Monotonic Queue/Monotonic Stack Optimization](../opt/monotonic-queue-stack.md).

Practice Problem: [Luogu P1776 Treasure Screening_NOI Guide 2010 Advanced (02)](https://www.luogu.com.cn/problem/P1776)

## Counting Solutions

For problems involving a given knapsack capacity, item costs, and other constraints, we may need to find the total number of ways to fill the knapsack to a certain capacity.

This type of problem simply replaces the maximization with summation.

For example, the 0-1 Knapsack transition equation becomes:

$$
\mathit{dp}_j \leftarrow \mathit{dp}_j + \mathit{dp}_{j-c_i} \qquad (j \ge c_i)
$$

Initial condition: $\mathit{dp}_0=1$.

This is because there is one way to have a capacity of $0$: by putting nothing in the knapsack.

## References and Notes

- [Nine Lectures on Knapsack Problems - Cui Tianyi](https://github.com/tianyicui/pack).
