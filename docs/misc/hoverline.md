author: mwsht, sshwy, ouuan, Ir1d, Henry-ZHR, hsfzLZH1

## Introduction

The scope of application of the "hanging-line method" (or maximum subrectangle algorithm) is a subset of the monotonic stack. Specifically, the hanging-line method can be applied to problems that satisfy the following conditions:

-   Need to maintain monotonic information while scanning a sequence;
-   Can be solved using a monotonic stack;
-   Do not need to binary search on the monotonic stack.

It might seem that the hanging-line method is replaceable and not very useful, but the concept of the hanging-line method is simpler than that of a monotonic stack, making it more suitable for beginners in competitive programming to understand and solve problems such as the maximum subrectangle.

## Example Problem

???+ note "[SPOJ HISTOGRA - Largest Rectangle in a Histogram](https://www.spoj.com/problems/HISTOGRA)"
    Description: There are $n$ rectangles of width $1$ on a horizontal line. Find the area of the largest subrectangle contained within these rectangles.

A hanging line is a vertical line characterized by two properties: its initial position and its height. As long as its upper endpoint does not exceed the height of the rectangle at the current position, it can move left and right.

By moving a hanging line left and right while keeping its upper endpoint within the height of the rectangle at the current position and not moving out of bounds, we find the furthest reachable positions on both sides. The area swept by this hanging line is then the largest possible rectangle containing this hanging line. It is easy to see that the maximum subrectangle must contain a hanging line with an initial position $i$ and height $a_i$. The time complexity to implement this process via enumeration is $O(n^2)$, but we can optimize it to $O(n)$ using the hanging-line method.

Let us consider how to quickly find the leftmost position that a hanging line can reach.

### Algorithm

Define $l_i$ as the leftmost position that the hanging line at position $i$ can currently extend to. Initially, $l_i = $ $i$. We need to determine whether it can extend further to the left:

-   If the current $l_i = 1$, it has already reached the boundary, so it cannot.
-   If the current $a_i > a_{l_i - 1}$, the current hanging line cannot extend any further to the left from its reached position.
-   If the current $a_i \le a_{l_i - 1}$, the current hanging line can still extend to the left. Furthermore, any position reachable to the left by the hanging line at position $l_i - 1$ can also be reached by the hanging line at position $i$. Therefore, we update $l_i$ to $l_{l_i - 1}$ and continue the check.

Through amortized analysis, we can prove that each $l_i$ is visited by other $l_j$'s at most once, so the time complexity is $O(n)$.

### Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using std::max;
    constexpr int N = 100010;
    int n, a[N];
    int l[N], r[N];
    long long ans;
    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      while (cin >> n, n) {
        ans = 0;
        for (int i = 1; i <= n; i++) cin >> a[i], l[i] = r[i] = i;
        for (int i = 1; i <= n; i++)
          while (l[i] > 1 && a[i] <= a[l[i] - 1]) l[i] = l[l[i] - 1];
        for (int i = n; i >= 1; i--)
          while (r[i] < n && a[i] <= a[r[i] + 1]) r[i] = r[r[i] + 1];
        for (int i = 1; i <= n; i++)
          ans = max(ans, (long long)(r[i] - l[i] + 1) * a[i]);
        cout << ans << '\n';
      }
      return 0;
    }
    ```

???+ note "[UVa1619 Feel Good](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=4494)"
    For an array of length $n$, find a subsegment such that the product of the minimum element in the subsegment and the sum of elements in the subsegment is maximized. If there are ties for the maximum comfort value, minimize the length; if the lengths are also tied, minimize the starting index.

In this problem, we can consider enumerating the minimum value. Treat each number $a_i$ at position $i$ as the minimum value, and try to extend to the left and right from $i$ to find the interval $[l, r]$ maximized as much as possible such that $\min\limits_{j=l}^{r} a_j = a_i$. Thus, this problem is transformed into the hanging-line method model.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    constexpr int N = 100010;
    int n, a[N], l[N], r[N];
    long long sum[N];
    long long ans;
    int ansl, ansr;
    bool fir = true;
    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      while (cin >> n) {
        memset(a, -1, sizeof(a));
        if (!fir)
          cout << '\n';
        else
          fir = false;
        ans = 0;
        ansl = ansr = 1;
        for (int i = 1; i <= n; i++) {
          cin >> a[i];
          sum[i] = sum[i - 1] + a[i];
          l[i] = r[i] = i;
        }
        for (int i = 1; i <= n; i++)
          while (a[l[i] - 1] >= a[i]) l[i] = l[l[i] - 1];
        for (int i = n; i >= 1; i--)
          while (a[r[i] + 1] >= a[i]) r[i] = r[r[i] + 1];
        for (int i = 1; i <= n; i++) {
          long long x = a[i] * (sum[r[i]] - sum[l[i] - 1]);
          if (ans < x || (ans == x && ansr - ansl > r[i] - l[i]))
            ans = x, ansl = l[i], ansr = r[i];
        }
        cout << ans << '\n' << ansl << ' ' << ansr << '\n';
      }
      return 0;
    }
    ```

## Maximum Subrectangle

???+ note "[Luogu P4147 Yuchan Palace](https://www.luogu.com.cn/problem/P4147)"
    Given an $n \times m$ matrix containing `'F'` and `'R'`, find the maximum area of a subrectangle containing only `'F'`, multiplied by $3$.

We will find that the model of this problem is very similar to the first problem. Upon careful analysis, if we consider all elements in a given row at a time, and take the maximum upward extension distance of the element at position $(x, y)$ as the hanging line length at this position, then the maximum subrectangle must be one of the largest possible rectangles obtained by extending these hanging lines left and right.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    int m, n, a[1010], l[1010], r[1010], ans;
    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
          l[j] = r[j] = j;
        }
        char s[3];
        for (int j = 1; j <= m; j++) {
          cin >> s;
          if (s[0] == 'F')
            a[j]++;
          else if (s[0] == 'R')
            a[j] = 0;
        }
        for (int j = 1; j <= m; j++)
          while (l[j] != 1 && a[l[j] - 1] >= a[j]) l[j] = l[l[j] - 1];
        for (int j = m; j >= 1; j--)
          while (r[j] != m && a[r[j] + 1] >= a[j]) r[j] = r[r[j] + 1];
        for (int j = 1; j <= m; j++) ans = std::max(ans, (r[j] - l[j] + 1) * a[j]);
      }
      cout << ans * 3;
      return 0;
    }
    ```

## Practice Problems

-   [Luogu P1169 [ZJOI2007] Checkerboard Making](https://www.luogu.com.cn/problem/P1169)
