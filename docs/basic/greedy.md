This page provides a brief introduction to the greedy algorithm.

## Introduction

A greedy algorithm simulates the decision-making process of a "greedy" person. This person is very greedy, always choosing the locally optimal operation based on some metric at each step. Furthermore, they are short-sighted, focusing only on the immediate present without considering potential future consequences.

Greedy algorithms do not always yield the optimal solution, so when using a greedy approach, one must generally ensure that its correctness can be proven.

## Explanation

### Scope of Application

Greedy algorithms are particularly effective for problems with optimal substructure. Optimal substructure means that a problem can be decomposed into subproblems, and the optimal solutions to these subproblems can be combined to form the optimal solution to the original problem. [^ref1]

### Proof

Common proof techniques include exchange arguments and mathematical induction, which can also be used in combination.

1.  **Exchange Argument**: Starting from an arbitrary optimal solution, perform a finite number of swaps or replacements that maintain feasibility and do not worsen the objective value, transforming it into the solution obtained by the greedy algorithm. This proves that the greedy solution is also optimal. Proof by contradiction is often used here.
2.  **Mathematical Induction**: First, calculate the optimal solution $F_1$ for the base case (e.g., $n = 1$), then prove that for every $n$, $F_{n+1}$ can be derived from $F_n$.

## Key Points

### Common Problem Types

In problems below the difficulty level of the "Advanced" (NOIP/CSP-S) level, there are two most common types of greedy problems:

-   Sort XXX according to a certain order, then select elements in a specific sequence (e.g., from smallest to largest).
-   Repeatedly select the maximum/minimum element from XXX and update XXX. (Sometimes the operation of selecting the maximum/minimum can be optimized, for example, by using a priority queue.)

The difference between the two is that the former is always offline, allowing for processing before selection, while the latter may be online, requiring selection while processing.

### Sorting Approach

The sorting/adjacent exchange method is commonly used when the input consists of an array containing a few (usually one or two) weights, where the optimal value is found by sorting and then iterating through the simulation.

???+ note "Example Problem [NOIP 2012 King's Game](https://www.luogu.com.cn/problem/P1080)"
    On the occasion of H-Country's National Day, the King invited $n$ ministers to play a prize game. First, he asked each minister to write an integer on their left and right hands, and the King also wrote an integer on his own left and right hands. Then, he had the $n$ ministers stand in a line, with the King standing at the very front. After lining up, all ministers receive a certain number of gold coins as a reward from the King. The number of gold coins each minister receives is the product of the numbers on the left hands of everyone in front of them, divided by the number on their own right hand, rounded down.
    
    The King does not want any single minister to receive an excessive reward, so he asks you to help him rearrange the order of the line so that the maximum reward received by any minister is minimized. Note that the King's position is always at the very front of the line.

??? note "Solution Strategy"
    Let the numbers on the left and right hands of the $i$-th minister in the current arrangement be $a_i, b_i$. Consider deriving the greedy strategy using the adjacent exchange method.
    
    Ignoring the floor function for a moment, let $s$ represent the product of $a_i$ for all people before the $i$-th minister. The maximum reward between the two people before swapping is:
    
    $$
    \dfrac{s}{b_i b_{i+1}}\max(b_{i+1},a_i b_i),\tag{1}
    $$
    
    The maximum reward between the two people after swapping is:
    
    $$
    \dfrac{s}{b_i b_{i+1}}\max(b_i,a_{i+1}b_{i+1}).\tag{2}
    $$
    
    If $a_i b_i \le a_{i+1}b_{i+1}$, since $b_{i+1} \le a_{i+1}b_{i+1}$, expression $(1)$ is no greater than expression $(2)$. The floor function is monotonic, and $\max(\lfloor u\rfloor,\lfloor v\rfloor)=\lfloor\max(u,v)\rfloor$, so the maximum reward will not decrease after swapping the two people. Therefore, sorting in ascending order of $a_i b_i$ yields the optimal solution.
    
    In the implementation, we use a struct to store the two input numbers and overload the operator:
    
    ```cpp
    struct uv {
      int a, b;
    
      bool operator<(const uv& x) const { return 1LL * a * b < 1LL * x.a * x.b; }
    };
    ```

### Regret Approach

The idea is to temporarily accept a new option; if a constraint conflict occurs, revoke the worst option among those already selected based on the greedy criterion. The strategy still requires a proof of correctness.

???+ note "Example Problem [USACO09OPEN Work Scheduling](https://www.luogu.com.cn/problem/P2949)"
    John's workday starts at time $0$ and lasts for $10^9$ units of time. At any unit of time, he can choose to complete any one of the $N$ ($1 \leq N \leq 10^5$) jobs, numbered $1$ to $N$. The deadline for job $i$ is $D_i$ ($1 \leq D_i \leq 10^9$), and the profit upon completion is $P_i$ ($1 \leq P_i \leq 10^9$). Given the profits and deadlines of the jobs, find the maximum profit John can obtain.

??? note "Solution Strategy"
    1.  Assume all jobs are performed, sort them by deadline, and add them to a queue.
    2.  When deciding whether to perform job `i`, if its deadline is met, compare it with the element in the queue that has the minimum profit. If job `i` has a higher profit (regret), then `ans += a[i].p - q.top()`.
        Use a priority queue (min-heap) to maintain the element with the minimum profit at the top.
    3.  When `a[i].d <= q.size()`, it can be understood that in the time interval from 0 to `a[i].d`, only `a[i].d` tasks can be completed. If `q.size() >= a[i].d`, it means the time to complete `q.size()` tasks is greater than or equal to `a[i].d`, so if the $i$-th task has a higher profit, the task with the minimum profit should be swapped out of the priority queue.

??? note "Reference Code"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <cmath>
        #include <cstring>
        #include <iostream>
        #include <queue>
        using namespace std;

        struct f {
          long long d;
          long long p;
        } a[100005];

        bool cmp(f A, f B) { return A.d < B.d; }

        // Min-heap to maintain minimum
        priority_queue<long long, vector<long long>, greater<long long>> q;

        int main() {
          long long n, i;
          cin >> n;
          for (i = 1; i <= n; i++) {
            cin >> a[i].d >> a[i].p;
          }
          sort(a + 1, a + n + 1, cmp);
          long long ans = 0;
          for (i = 1; i <= n; i++) {
            if (a[i].d <= (int)q.size()) {  // Exceeds deadline
              if (q.top() < a[i].p) {       // Regret
                ans += a[i].p - q.top();
                q.pop();
                q.push(a[i].p);
              }
            } else {  // Add to queue directly
              ans += a[i].p;
              q.push(a[i].p);
            }
          }
          cout << ans << endl;
          return 0;
        }
        ```
    
    === "Python"
        ```python
        from heapq import heappush, heapreplace

        a = [tuple(map(int, input().split())) for _ in range(int(input()))]
        a.sort(key=lambda job: job[0])  # Sort by deadline ascending

        ans = 0  # Record total profit
        q = []  # Min-heap to maintain minimum
        for d, p in a:
            if d <= len(q):  # Exceeds deadline
                if q[0] < p:  # Regret
                    ans += p - heapreplace(q, p)
            else:  # Add to queue directly
                ans += p
                heappush(q, p)
        print(ans)
        ```

??? note "Complexity Analysis"
    -   Space Complexity: When inputting $n$ tasks, we use an array of $n$ elements. In the worst case, the priority queue stores $n$ elements, so the space complexity is $O(n)$.
    -   Time Complexity: The time complexity of `std::sort` is $O(n\log n)$, and the time complexity of maintaining the priority queue is $O(n\log n)$. In summary, the time complexity is $O(n\log n)$.

## Differences from Dynamic Programming

Conventional greedy algorithms rely on locally optimal choices that can be proven safe; dynamic programming maintains the optimal values of various states and compares candidate transitions.

## Practice Problems

-   [USACO1.3 Barn Repair](https://www.luogu.com.cn/problem/P1209)
-   [Luogu P2123 Queen's Game](https://www.luogu.com.cn/problem/P2123)
-   [Problems tagged with Greedy Algorithm on LeetCode](https://leetcode-cn.com/tag/greedy/)

## References

[^ref1]: [Greedy Algorithm - Wikipedia](https://zh.wikipedia.org/wiki/%E8%B4%AA%E5%BF%83%E7%AE%97%E6%B3%95)
