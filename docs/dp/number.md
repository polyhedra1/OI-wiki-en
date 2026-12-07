This page provides a brief introduction to Digit DP.

## Introduction

"Digit" refers to breaking down a number into its individual components (ones, tens, hundreds, thousands, etc.) and focusing on the value of each position. If we are dealing with decimal numbers, each digit is between 0 and 9; other bases are analogous to decimal.

Digit DP is used to solve a specific class of problems. These problems are generally easy to identify and share the following characteristics:

1.  The goal is to count the number of integers that satisfy certain conditions.
2.  These conditions can be translated and understood using the concept of "digits."
3.  The input provides a numerical range (or sometimes just an upper bound) as a constraint.
4.  The upper bound is very large (e.g., $10^{18}$), making brute-force enumeration too slow.

Basic principle of Digit DP:

The most naive counting method is to increment by one from the smallest to the largest. However, when the number of digits is large, the counting process contains many repetitive parts. For example, the process of counting from 7000 to 7999, 8000 to 8999, and 9000 to 9999 is very similar; in all cases, the last three digits go from 000 to 999, and only the thousands digit differs. Therefore, these processes can be merged, and the counting results can be stored in a general array. This array stores states based on the specific requirements of the problem, and transitions are performed using recursion or DP.

In Digit DP, we often use standard counting techniques, such as splitting the answer for a range into two parts (i.e., $\mathit{ans}_{[l, r]} = \mathit{ans}_{[0, r]}-\mathit{ans}_{[0, l - 1]}$).

Once we have the general answer array, the next step is to calculate the final result. This can be done using memoized search or iterative DP. To count all valid numbers up to the upper bound without omission or duplication, we enumerate each digit from highest to lowest, consider the possible values for each position, and finally use the general answer array to aggregate the results.

Next, let's look at a few specific problems.

## Example 1

???+ note "Example 1 [Luogu P2602 Digit Counting](https://www.luogu.com.cn/problem/P2602)"
    Problem statement: Given two positive integers $a$ and $b$, find the total number of occurrences of each digit in all integers within the range $[a, b]$.

### Method 1

#### Explanation

We observe that for numbers with exactly $i$ digits, the frequency of each digit is the same. Let $\mathit{dp}_i$ be the number of times each digit appears in all numbers with exactly $i$ digits (ignoring leading zeros for now). Then $\mathit{dp}_i=10 \times \mathit{dp}_{i−1}+10^{i−1}$, where the first part comes from the contribution of the first $i-1$ digits, and the second part comes from the contribution of the $i$-th digit.

With the $\mathit{dp}$ array, we consider how to calculate the answer. Split the upper bound by digits and enumerate from highest to lowest. When not constrained by the upper bound, subsequent digits can take any value. When constrained by the upper bound, subsequent digits can only range from 0 to the corresponding digit of the upper bound. Calculate the contributions of these two parts separately. Finally, handle leading zeros: when the $i$-th digit is a leading zero, the digits from $1$ to $i-1$ are also zeros, which means we have overcounted the filled $i-1$ digit numbers; this must be subtracted.

#### Implementation

???+ note "Reference Code"
    ```cpp
    #include <cstdio>
    using namespace std;
    constexpr int N = 15;
    using ll = long long;
    ll l, r, dp[N], mi[N];
    ll ans1[N], ans2[N];
    int a[N];
    
    void solve(ll n, ll *ans) {
      ll tmp = n;
      int len = 0;
      while (n) a[++len] = n % 10, n /= 10;
      for (int i = len; i >= 1; --i) {
        for (int j = 0; j < 10; j++) ans[j] += dp[i - 1] * a[i];
        for (int j = 0; j < a[i]; j++) ans[j] += mi[i - 1];
        tmp -= mi[i - 1] * a[i], ans[a[i]] += tmp + 1;
        ans[0] -= mi[i - 1];
      }
    }
    
    int main() {
      scanf("%lld%lld", &l, &r);
      mi[0] = 1ll;
      for (int i = 1; i <= 13; ++i) {
        dp[i] = dp[i - 1] * 10 + mi[i - 1];
        mi[i] = 10ll * mi[i - 1];
      }
      solve(r, ans1), solve(l - 1, ans2);
      for (int i = 0; i < 10; ++i) printf("%lld ", ans1[i] - ans2[i]);
      return 0;
    }
    ```

### Method 2

#### Explanation

This problem can also be solved using memoized search. $\mathit{dp}_i$ represents the answer for a number with $i$ digits when not constrained by the upper bound and without leading zeros.

See code comments for details.

#### Process

???+ note "Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    using namespace std;
    using ll = long long;
    constexpr int N = 50005;
    ll a, b;
    ll f[15], ksm[15], p[15], now[15];
    
    ll dfs(int u, int x, bool f0,
           bool lim) {  // u: digit position, f0: has leading zeros, lim: is constrained by upper bound
      if (!u) {
        if (f0) f0 = false;
        return 0;
      }
      if (!lim && !f0 && (~f[u])) return f[u];
      ll cnt = 0;
      int lst = lim ? p[u] : 9;
      for (int i = 0; i <= lst; i++) {  // Enumerate the digit to fill
        if (f0 && i == 0)
          cnt += dfs(u - 1, x, 1, lim && i == lst);  // Handle leading zeros
        else if (i == x && lim && i == lst)
          cnt += now[u - 1] + 1 +
                 dfs(u - 1, x, 0,
                     lim && i == lst);  // Current digits are constrained by the upper bound
        else if (i == x)
          cnt += ksm[u - 1] + dfs(u - 1, x, 0, lim && i == lst);
        else
          cnt += dfs(u - 1, x, 0, lim && i == lst);
      }
      if ((!lim) && (!f0)) f[u] = cnt;  // Memoize only if not constrained and no leading zeros
      return cnt;
    }
    
    ll gans(ll d, int dig) {
      int len = 0;
      memset(f, -1, sizeof(f));
      while (d) {
        p[++len] = d % 10;
        d /= 10;
        now[len] = now[len - 1] + p[len] * ksm[len - 1];
      }
      return dfs(len, dig, 1, 1);
    }
    
    int main() {
      scanf("%lld%lld", &a, &b);
      ksm[0] = 1;
      for (int i = 1; i <= 12; i++) ksm[i] = ksm[i - 1] * 10ll;
      for (int i = 0; i < 9; i++) printf("%lld ", gans(b, i) - gans(a - 1, i));
      printf("%lld\n", gans(b, 9) - gans(a - 1, 9));
      return 0;
    }
    ```

## Example 2

???+ note "Example 2 [HDU 2089 Don't count 62](https://acm.hdu.edu.cn/showproblem.php?pid=2089)"
    Problem statement: Count how many numbers in a given range do not contain the digit 4 and do not contain the consecutive sequence 62.

### Explanation

To exclude 4, simply skip it during enumeration; no memoization is needed for this. Excluding 62 involves two digits, where the previous digit being 6 affects the count. Therefore, we need a state to record different scenarios. $\mathit{dp}_{\mathit{pos},\mathit{sta}}$ represents the current position $\mathit{pos}$ and whether the previous digit was 6. Here, $\mathit{sta}$ only needs to be 0 or 1: cases where the previous digit is not 6 can be grouped together as they do not affect the count.

### Implementation

???+ note "Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    using namespace std;
    int x, y, dp[15][3], p[50];
    
    void pre() {
      memset(dp, 0, sizeof(dp));
      dp[0][0] = 1;
      for (int i = 1; i <= 10; i++) {
        dp[i][0] = dp[i - 1][0] * 9 - dp[i - 1][1];
        dp[i][1] = dp[i - 1][0];
        dp[i][2] = dp[i - 1][2] * 10 + dp[i - 1][1] + dp[i - 1][0];
      }
    }
    
    int cal(int x) {
      int cnt = 0, ans = 0, tmp = x;
      while (x) {
        p[++cnt] = x % 10;
        x /= 10;
      }
      bool flag = false;
      p[cnt + 1] = 0;
      for (int i = cnt; i; i--) {  // Enumerate digits from most to least significant
        ans += p[i] * dp[i - 1][2];
        if (flag)
          ans += p[i] * dp[i - 1][0];
        else {
          if (p[i] > 4) ans += dp[i - 1][0];
          if (p[i] > 6) ans += dp[i - 1][1];
          if (p[i] > 2 && p[i + 1] == 6) ans += dp[i][1];
          if (p[i] == 4 || (p[i] == 2 && p[i + 1] == 6)) flag = true;
        }
      }
      return tmp - ans;
    }
    
    int main() {
      pre();
      while (~scanf("%d%d", &x, &y)) {
        if (!x && !y) break;
        if (x > y) swap(x, y);
        printf("%d\n", cal(y + 1) - cal(x));
      }
      return 0;
    }
    ```

## Example 3

???+ note "Example 3 [SCOI2009 windy numbers](https://loj.ac/problem/10165)"
    Problem statement: Given a range $[l, r]$, find the number of integers that **do not contain leading zeros and have a difference of at least 2 between adjacent digits**.

### Explanation

First, we transform the problem into a simpler form. Let $\mathit{ans}_i$ be the number of valid integers in the range $[1, i]$. The answer is $\mathit{ans}_r-\mathit{ans}_{l-1}$.

For numbers less than $n$, there must be a position from highest to lowest where the digit is smaller than the corresponding digit in $n$, while all previous digits are equal to those in $n$.

Based on this, we can define $f(i, st, op)$ as the number of valid integers where we are considering the $i$-th digit from the left, the current prefix state is $st$, and the relationship between the prefix and the target number is $op$ ($op=1$ means equal, $op=0$ means less than). In this problem, the forbidden digits for the current position are determined only by the previous digit, so the prefix state is simply the value of the previous digit. In other problems, this value could be: the sum of prefix digits, the GCD of all prefix digits, the remainder of the prefix modulo some number, or a combination of these.

The **state transition equation** is: $f(i, st, op)=\sum_{k=1}^{\mathit{maxx}} f(i+1, k, op=1~ \operatorname{and}~ k=\mathit{maxx} )\quad (|\mathit{st}-k|\ge 2)$

Here, $k$ is the value of the next digit being enumerated, and $\mathit{maxx}$ is the maximum value allowed at the current position. If $op=1$, the value chosen at this position cannot exceed the corresponding digit of the target number; otherwise, there is no restriction.

Different prefixes with the same three parameters for $f$ yield the same result. To avoid redundant calculations, we can use [memoized search](./memo.md).

### Implementation

???+ note "Reference Code"
    ```cpp
    int dfs(int x, int st, int op)  // op=1 =; op=0 <
    {
      if (!x) return 1;
      if (!op && ~f[x][st]) return f[x][st];
      int maxx = op ? dim[x] : 9, ret = 0;
      for (int i = 0; i <= maxx; i++) {
        if (abs(st - i) < 2) continue;
        if (st == 11 && i == 0)
          ret += dfs(x - 1, 11, op & (i == maxx));
        else
          ret += dfs(x - 1, i, op & (i == maxx));
      }
      if (!op) f[x][st] = ret;
      return ret;
    }
    
    int solve(int x) {
      memset(f, -1, sizeof f);
      dim.clear();
      dim.push_back(-1);
      int t = x;
      while (x) {
        dim.push_back(x % 10);
        x /= 10;
      }
      return dfs(dim.size() - 1, 11, 1);
    }
    ```

## Example 4

???+ note "Example 4 [SPOJ MYQ10](https://www.spoj.com/problems/MYQ10/en/)"
    Problem statement: If you write down all integers between $[n, m]$, how many look exactly the same in a mirror? ($n, m < 10^{44}, T < 10^5$)

### Explanation

Note: Since we are considering reflections, only $0, 1, 8$ reflect to themselves. Therefore, "look exactly the same" here does not mean a traditional palindrome, but a palindrome consisting only of $0, 1, 8$.

First, in the Digit DP process, we can only choose $0, 1, 8$.

Second, since the values exceed the range of `long long`, $[n, m] = [1, m] - [1, n - 1]$ is not applicable (high-precision arithmetic is cumbersome). Instead, we check if $n$ is valid and use $[n, m] = [1, m] - [1, n] + \mathrm{check}(n)$.

Reflections are handled; how to check for palindromes?

We need a small array to record previous values. When the length is less than half, we only need to ensure we don't exceed the upper bound. When the length exceeds half, we also need to check if the digit is equal to its "mirror-symmetric" counterpart.

A special note: for the memoization part of this problem, do not use `memset`, as it will cause a Time Limit Exceeded error.

### Implementation

???+ note "Reference Code"
    ```cpp
    int check(char cc[]) {  // Special case for n
      int strc = strlen(cc);
      for (int i = 0; i < strc; ++i) {
        if (!(cc[i] == cc[strc - i - 1] &&
              (cc[i] == '1' || cc[i] == '8' || cc[i] == '0')))
          return 0ll;
      }
      return 1ll;
    }
    
    // now: current position, eff: effective digit, fulc: fully constrained, ful0: all zeros
    int dfs(int now, int eff, bool ful0, bool fulc) {
      if (now == 0) return 1ll;
      if (!fulc && f[now][eff][ful0] != -1)  // Memoization
        return f[now][eff][ful0];
    
      int res = 0, maxk = fulc ? dig[now] : 9;
      for (int i = 0; i <= maxk; ++i) {
        if (i != 0 && i != 1 && i != 8) continue;
        b[now] = i;
        if (ful0 && i == 0)  // All leading zeros
          res += dfs(now - 1, eff - 1, 1, 0);
        else if (now > eff / 2)                                  // Not past the halfway point
          res += dfs(now - 1, eff, 0, fulc && (dig[now] == i));  // Past the halfway point
        else if (b[now] == b[eff - now + 1])
          res += dfs(now - 1, eff, 0, fulc && (dig[now] == i));
      }
      if (!fulc) f[now][eff][ful0] = res;
      return res;
    }
    
    char cc1[100], cc2[100];
    int strc, ansm, ansn;
    
    int get(char cc[]) {  // Handle encapsulation
      strc = strlen(cc);
      for (int i = 0; i < strc; ++i) dig[strc - i] = cc[i] - '0';
      return dfs(strc, strc, 1, 1);
    }
    
    scanf("%s%s", cc1, cc2);
    printf("%lld\n", get(cc2) - get(cc1) + check(cc1));
    ```

## Example 5

???+ note "Example 5 [Luogu P3311 Counting](https://www.luogu.com.cn/problem/P3311)"
    Problem statement: A positive integer $x$ is a "lucky number" if and only if its decimal representation does not contain any element from the set of strings $S$ as a substring. For example, if $S = \{22, 333, 0233\}$, then $233233$ is a lucky number, while $23332333$, $2023320233$, and $32233223$ are not. Given $n$ and $S$, calculate the number of lucky numbers no greater than $n$. The answer should be modulo $10^9 + 7$.
    
    $1 \leq n < 10^{1201}, 1 \leq m \leq 100, 1 \leq \sum_{i = 1}^m |s_i| \leq 1500, \min_{i = 1}^m |s_i| \geq 1$, where $|s_i|$ is the length of string $s_i$. $n$ has no leading zeros, but $s_i$ may have leading zeros.

### Explanation

Treating numbers as strings, the problem becomes a multi-pattern matching problem, which can be solved using an Aho-Corasick Automaton. In standard Digit DP, we enumerate digits from high to low and then enumerate what to fill in each position. In this problem, we enumerate the number of digits filled so far, then enumerate which node we are currently at in the AC Automaton, and transition from the current node to its child node in the AC Automaton.

Let $f(i, j, 0/1)$ represent that we have filled $i$ digits from high to low (i.e., traversed $i$ edges in the AC Automaton), we are currently at node $j$, and whether we are currently constrained by the upper bound.

Regarding the "does not contain" condition, simply mark the end nodes of each pattern string in the AC Automaton. During the DP, if we encounter these end nodes, skip them.

The transition is straightforward; see the main function in the code.

### Implementation

???+ note "Reference Code"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    using namespace std;
    using ll = long long;
    constexpr int N = 1505;
    constexpr int mod = 1000000007;
    int n, m;
    char s[N], c[N];
    int ch[N][10], fail[N], ed[N], tot, len;
    
    void insert() {
      int now = 0;
      int L = strlen(s);
      for (int i = 0; i < L; ++i) {
        if (!ch[now][s[i] - '0']) ch[now][s[i] - '0'] = ++tot;
        now = ch[now][s[i] - '0'];
      }
      ed[now] = 1;
    }
    
    queue<int> q;
    
    void build() {
      for (int i = 0; i < 10; ++i)
        if (ch[0][i]) q.push(ch[0][i]);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = 0; i < 10; ++i) {
          if (ch[u][i]) {
            fail[ch[u][i]] = ch[fail[u]][i], q.push(ch[u][i]),
            ed[ch[u][i]] |= ed[fail[ch[u][i]]];
          } else
            ch[u][i] = ch[fail[u]][i];
        }
      }
      ch[0][0] = 0;
    }
    
    ll f[N][N][2], ans;
    
    void add(ll &x, ll y) { x = (x + y) % mod; }
    
    int main() {
      scanf("%s", c);
      n = strlen(c);
      scanf("%d", &m);
      for (int i = 1; i <= m; ++i) scanf("%s", s), insert();
      build();
      f[0][0][1] = 1;
      for (int i = 0; i < n; ++i) {
        for (int j = 0; j <= tot; ++j) {
          if (ed[j]) continue;
          for (int k = 0; k < 10; ++k) {
            if (ed[ch[j][k]]) continue;
            add(f[i + 1][ch[j][k]][0], f[i][j][0]);
            if (k < c[i] - '0') add(f[i + 1][ch[j][k]][0], f[i][j][1]);
            if (k == c[i] - '0') add(f[i + 1][ch[j][k]][1], f[i][j][1]);
          }
        }
      }
      for (int j = 0; j <= tot; ++j) {
        if (ed[j]) continue;
        add(ans, f[n][j][0]);
        add(ans, f[n][j][1]);
      }
      printf("%lld\n", ans - 1);
      return 0;
    }
    ```

This problem is excellent for understanding the principles of Digit DP.

## Practice Problems

[Ahoi2009 self-similar distribution](https://www.luogu.com.cn/problem/P4127)

[Luogu P3413 SAC#1 - Cute Numbers](https://www.luogu.com.cn/problem/P3413)

[HDU 6148 Valley Number](https://acm.hdu.edu.cn/showproblem.php?pid=6148)

[CF55D Beautiful numbers](http://codeforces.com/problemset/problem/55/D)

[CF628D Magic Numbers](http://codeforces.com/problemset/problem/628/D)
