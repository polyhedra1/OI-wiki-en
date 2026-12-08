author: Ir1d, ShadowsEpic, Fomalhauthmj, siger-young, MingqiHuang, Xeonacid, hsfzLZH1, orzAtalod, NachtgeistW

This page will briefly introduce binary lifting.

## Definition

Binary lifting, as the name suggests, means "growing exponentially". When we use dynamic programming, if the state space is very large and standard linear DP cannot meet the requirements of time and space complexity, we can use an exponential growth approach, only computing DP values at positions that are integer powers of $k$ to serve as representatives. When we need values at other positions, by using the property that "any integer can be expressed as a sum of several powers of $k$", we can combine the previously computed representative values to obtain the required value. Therefore, using the binary lifting algorithm also requires the state space of the problem to be partitionable with respect to powers of $k$. Usually, $k$ is taken as $2$. [^ref1]

This method has applications in many algorithms, among which the most common ones are the RMQ problem and finding [LCA (Lowest Common Ancestor)](../graph/lca.md).

## Applications

### RMQ Problem

See also: [RMQ Topic](../topic/rmq.md).

RMQ stands for Range Maximum/Minimum Query, which denotes querying the maximum (minimum) value in a range. The method of using the binary lifting idea to solve the RMQ problem is the [Sparse Table](../ds/sparse-table.md).

### Tree-based Binary Lifting for LCA

See also: [Lowest Common Ancestor](../graph/lca.md).

## Example Problems

### Problem 1

???+ note "Example Problem"
    How to use the minimum number of weights to weigh all weights between $[0, 31]$? (Weights can only be placed on one pan of the balance scale)
    
    ??? note "Solution"
        The answer is to use five weights: 1, 2, 4, 8, and 16, which can weigh all weights between $[0, 31]$. Similarly, if you want to weigh all weights between $[0, 127]$, you can use seven weights: 1, 2, 4, 8, 16, 32, and 64. By choosing non-negative integer powers of 2 as the weight values each time, any required weight can be measured using very few weights.
        
        For example, if we want to measure all weights between $[0, 1023]$, we only need 10 weights, and to measure all weights between $[0, 1048575]$, we only need 20. When the target weight doubles, the number of weights only needs to increase by 1. This is called a "logarithmic" growth rate because the number of required weights is proportional to the logarithm of the target weight range.

### Problem 2

???+ note "Example Problem"
    Given a cycle of length $n$ and a constant $k$, each step jumps from the $i$-th point to the $(i+k)\bmod n+1$-th point, with a total of $m$ jumps. Each point has a weight denoted as $a_i$. Find the sum of the weights of the starting points for the $m$ jumps modulo $10^9+7$.
    
    Data range: $1\leq n\leq 10^6$, $1\leq m\leq 10^{18}$, $1\leq k\leq n$, $0\le a_i\le 10^9$.
    
    ??? note "Solution"
        It is obviously impossible to brutally simulate $m$ jumps here. Since $m$ can be as large as $10^{18}$, brute-force simulation exceeds time limits.
        
        Therefore, preprocessing is needed to integrate information in advance so that queries can yield results faster. If we record the results corresponding to every possible number of jumps, it would be unaffordable in both time and space.
        
        So how should we preprocess? Look at the first example problem. Do you have any ideas?
        
        Returning to this problem. We need to preprocess some information and then use the preprocessed information to integrate the answer as quickly as possible. At the same time, the preprocessed information cannot be too large. Therefore, we can preprocess information in units of non-negative integer powers of 2, so that only a small amount of information needs to be processed during preprocessing, and no complicated effort is needed during integration.
        
        In this problem, it means we preprocess the results (ending point and sum of point weights) after starting from each point and jumping $1, 2, 4, 8$, etc., steps. Then if we want to jump 13 steps, we only need to jump $1 + 4 + 8$ steps. That is to say, we first jump 1 step from the starting point, then jump 4 steps from the resulting ending point, and then jump 8 steps, while simultaneously accumulating the preprocessed point weight sums to know the sum of point weights for jumping 13 steps.
        
        For each point, we preprocess the information of jumping $2^i$ steps. Let `go[i][x]` denote the ending point after the $x$-th point jumps $2^i$ steps, and `sum[i][x]` denote the sum of point weights obtained after the $x$-th point jumps $2^i$ steps. During preprocessing, using a double loop, jumping $2^i$ steps can be viewed as first jumping $2^{i-1}$ steps and then jumping $2^{i-1}$ steps, because $2^{i-1}+2^{i-1}=2^i$. That is, we have `sum[i][x] = sum[i-1][x] + sum[i-1][go[i-1][x]]`, and `go[i][x] = go[i-1][go[i-1][x]]`.
        
        Some implementation details also need attention. To ensure that counting has no omissions or duplicates, we generally preprocess the point weight sum of a "left-closed, right-open" interval. That is, when jumping 1 step, we only record the point weight of the current point; when jumping 2 steps, we only record the point weights of this point and its next point. This is equivalent to never including the ending point's weight in `sum`. This way, during preprocessing, we only need to directly add the point weight sums of the two parts without worrying about whether the endpoint of the first segment and the starting point of the second segment will be counted repeatedly.
        
        In this problem, $m\leq 10^{18}$, which sounds terrifying, but in fact, we only need to preprocess layers $0$ to $59$ to easily solve it, which is much faster than brute-force enumeration. In professional jargon, the [time complexity](./complexity.md) of this approach is $\Theta(n\log m)$ for preprocessing, and $\Theta(\log m)$ per query.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstdio>
        using namespace std;
        
        constexpr int mod = 1000000007;
        
        int modadd(int a, int b) {
          if (a + b >= mod) return a + b - mod;  // Use subtraction instead of modulo to speed up operations
          return a + b;
        }
        
        int vi[1000005];
        
        int go[60][1000005];  // Slightly enlarge the array to avoid out-of-bounds errors; define the smaller dimension first
        int sum[60][1000005];
        
        int main() {
          int n, k;
          scanf("%d%d", &n, &k);
          for (int i = 1; i <= n; ++i) {
            scanf("%d", vi + i);
          }
        
          for (int i = 1; i <= n; ++i) {
            go[0][i] = (i + k) % n + 1;
            sum[0][i] = vi[i];
          }
        
          // m <= 10^18, only needs 0..59 layers
          for (int i = 1; i < 60; ++i) {
            for (int j = 1; j <= n; ++j) {
              go[i][j] = go[i - 1][go[i - 1][j]];
              sum[i][j] = modadd(sum[i - 1][j], sum[i - 1][go[i - 1][j]]);
            }
          }
        
          long long m;
          scanf("%lld", &m);
        
          int ans = 0;
          int curx = 1;
          for (int i = 0; m; ++i) {
            if (m & (1ll << i)) {  // See bit manipulation topics; checks if the i-th bit of m is 1
              ans = modadd(ans, sum[i][curx]);
              curx = go[i][curx];
              m ^= 1ll << i;  // Clear the i-th bit to zero
            }
          }
        
          printf("%d\n", ans);
        }
        ```

## References and Notes

[^ref1]: Quoted from Li Yudong's *Algorithmic Competition Guide*, Section 0x06, Binary Lifting.
