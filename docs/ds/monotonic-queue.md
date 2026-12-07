author: Link-cute, Xeonacid, ouuan, Alphnia, Lyccrius

## Introduction

Before learning about monotonic queues, let us first look at an example problem.

???+ note "Example Problem"
    [Sliding Window](http://poj.org/problem?id=2823)
    
    The problem asks us to give an array of length $n$, and output the maximum and minimum values in every contiguous window of $k$ numbers.

The most brute-force approach is very simple: for each segment $i \sim i+k-1$, compare elements one by one to find the maximum (and minimum) values. The time complexity is approximately $O(n \times k)$.

Clearly, there is a lot of redundant work here. Except for the first $k-1$ and last $k-1$ numbers, every number is compared $k$ times. Moreover, $100\%$ of the test data satisfies $n \le 1000000$. When $k$ is slightly larger, this will inevitably TLE.

This is where the monotonic queue comes in.

## Definition

As the name suggests, the key concepts of a monotonic queue are "monotonic" and "queue".

"Monotonic" refers to the "pattern" of the elements—increasing (or decreasing).

"Queue" refers to the property that elements can only be operated on at the front and the back.

Ps. The "queue" in a monotonic queue has some differences from a standard queue, which will be discussed later.

## Example Analysis

### Explanation

With the concept of a "monotonic queue" introduced above, it is easy to think of using a monotonic queue for optimization.

We want to find the maximum (minimum) value in every contiguous window of $k$ numbers. Obviously, when a number enters the range where we want to "search" for the maximum, if this number is greater than the preceding numbers (those that entered the queue earlier), those preceding numbers will leave the queue earlier than this number and can no longer possibly be the maximum.

In other words—when the above condition is met, the preceding numbers can be "popped", and the new number can be truly pushed into the back of the queue.

This is equivalent to maintaining a decreasing queue, which fits the definition of a monotonic queue. It reduces redundant comparisons. Not only that, because the maintained queue is within the query range and is decreasing, the front of the queue is guaranteed to be the maximum value within that query region. Therefore, we only need to output the front of the queue.

Obviously, in such an algorithm, each number enters and leaves the queue at most once, so the time complexity is reduced to $O(n)$.

Since the query interval length is fixed, values outside the query window cannot be output no matter how large they are. Therefore, we also need a `site` array to record the position of the $i$-th number in the queue within the original array, so as to pop out-of-bounds queue fronts.

### Algorithm

For example, if we construct a monotonically increasing queue, it works as follows:

The original sequence is:

```text
1 3 -1 -3 5 3 6 7
```

Because we always want to maintain the **increasing** property of the queue, the following events will happen (assuming $k = 3$):

| Operation | Queue State |
| :--- | :--- |
| 1 is pushed | `{1}` |
| 3 is greater than 1, 3 is pushed | `{1 3}` |
| -1 is smaller than all elements in the queue, so the queue is cleared and -1 is pushed | `{-1}` |
| -3 is smaller than all elements in the queue, so the queue is cleared and -3 is pushed | `{-3}` |
| 5 is greater than -3, pushed directly | `{-3 5}` |
| 3 is smaller than 5, 5 is popped, 3 is pushed | `{-3 3}` |
| -3 is already out of the window, so -3 is popped; 6 is greater than 3, 6 is pushed | `{3 6}` |
| 7 is greater than 6, 7 is pushed | `{3 6 7}` |

???+ note "Example Reference Code"
    ```cpp
    #include <cstdlib>
    #include <cstring>
    #include <iostream>
    constexpr int MAXN = 1000100;
    using namespace std;
    int q[MAXN], a[MAXN];
    int n, k;

    void getmin() {  // Get the minimum value in this queue, just find the last one
      int head = 0, tail = -1;
      for (int i = 1; i < k; i++) {
        while (head <= tail && a[q[tail]] >= a[i]) tail--;
        q[++tail] = i;
      }
      for (int i = k; i <= n; i++) {
        while (head <= tail && a[q[tail]] >= a[i]) tail--;
        q[++tail] = i;
        while (q[head] <= i - k) head++;
        cout << a[q[head]] << ' ';
      }
    }

    void getmax() {  // Same as above
      int head = 0, tail = -1;
      for (int i = 1; i < k; i++) {
        while (head <= tail && a[q[tail]] <= a[i]) tail--;
        q[++tail] = i;
      }
      for (int i = k; i <= n; i++) {
        while (head <= tail && a[q[tail]] <= a[i]) tail--;
        q[++tail] = i;
        while (q[head] <= i - k) head++;
        cout << a[q[head]] << ' ';
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> k;
      for (int i = 1; i <= n; i++) cin >> a[i];
      getmin();
      cout << '\n';
      getmax();
      cout << '\n';
      return 0;
    }
    ```

Ps. A major difference between the "queue" here and a regular queue is that operations are allowed at the back of the queue. STL provides a similar data structure called `std::deque`.

???+ note "Example 2 [Luogu P2698 Flowerpot S](https://www.luogu.com.cn/problem/P2698)"
    Given the coordinates of $N$ water drops, $y$ represents the height of the water drop, and $x$ represents its landing position on the $x$-axis. Each water drop falls at a speed of 1 unit length per second. You need to place a flowerpot somewhere on the $x$-axis such that the time difference between the first water drop caught by the flowerpot and the last water drop caught by the flowerpot is at least $D$.
    We assume that a water drop is caught as soon as it lands on the $x$-axis and aligns with the edge of the flowerpot. Given the coordinates of $N$ water drops and the value of $D$, please calculate the minimum width $W$ of the flowerpot. $1\leq N \leq 100000 , 1 \leq D \leq 1000000, 0 \leq x,y\leq 10^6$

After sorting all water drops by their $x$-coordinates, the problem can be transformed into finding an interval with the minimum $x$-coordinate difference such that the difference between the maximum and minimum $y$-coordinates within this interval is at least $D$. This problem, like the previous example, deals with interval maximums and minimums, but here the interval size is not fixed, and the interval size itself is the desired answer.

We can still use one increasing and one decreasing monotonic queue to maintain the maximum and minimum values in $[L,R]$ as $R$ continuously moves forward. However, we notice that if $L$ is fixed, the maximum value in $[L,R]$ will only become larger, and the minimum value will only become smaller. Therefore, let $f(R) = \max[L,R]-\min[L,R]$, then $f(R)$ is an increasing function with respect to $R$. Thus, $f(R)\geq D \implies f(r)\geq D, R\lt r \leq N$. This means that for each fixed $L$, the first $R$ to the right that satisfies the condition is the optimal answer.
Therefore, the solving process is to first fix $L$, move $R$ from front to back, and use two monotonic queues to maintain the extrema of $[L,R]$. When the first $R$ satisfying the condition is found, update the answer and move $L$ forward as well. As $L$ moves forward, both monotonic queues need to pop their fronts in a timely manner. In this way, until $R$ reaches the end, each element still enters and exits the queues exactly once, ensuring an $O(n)$ time complexity.

???+ note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    constexpr int N = 100005;
    using ll = long long;
    int mxq[N], mnq[N];
    int D, ans, n, hx, rx, hn, rn;

    struct la {
      int x, y;

      bool operator<(const la &y) const { return x < y.x; }
    } a[N];

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> D;
      for (int i = 1; i <= n; ++i) cin >> a[i].x >> a[i].y;
      sort(a + 1, a + n + 1);
      hx = hn = 1;
      ans = 2e9;
      int L = 1;
      for (int i = 1; i <= n; ++i) {
        while (hx <= rx && a[mxq[rx]].y < a[i].y) rx--;
        mxq[++rx] = i;
        while (hn <= rn && a[mnq[rn]].y > a[i].y) rn--;
        mnq[++rn] = i;
        while (L <= i && a[mxq[hx]].y - a[mnq[hn]].y >= D) {
          ans = min(ans, a[i].x - a[L].x);
          L++;
          while (hx <= rx && mxq[hx] < L) hx++;
          while (hn <= rn && mnq[hn] < L) hn++;
        }
      }
      if (ans < 2e9)
        cout << ans << '\n';
      else
        cout << "-1\n";
      return 0;
    }
    ```
