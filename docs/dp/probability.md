author: Tiphereth-A, ShaoChenHeng, Enter-tainer, ksyx, c-forrest, StudyingFather, H-J-Granger, iamtwz, imp2002, Ir1d, kenlig, LeBronGod, Marcythm, MegaOwIer, NachtgeistW, ouuan, Patchouliys, Soohti, TianKong-y, sun2snow

## Introduction

Probability DP is used to solve problems involving probabilities and expectations. It is recommended to have a preliminary understanding of [Probability & Expectation](../math/probability/exp-var.md) first. Generally, solving probability problems requires sequential iteration (forward loops), while solving expectation problems uses reverse iteration (backward loops). If the defined state transition equation suffers from aftereffect issues, [Gaussian Elimination](../math/numerical/gauss.md) is also needed for optimization. Probability DP is often examined in combination with other topics, such as [State Compression DP](./state.md) and tree-based DP transitions.

## Probability DP

This type of problem uses forward propagation, starting from the initial state and pushing towards the result. Similar to standard DP, the difficulty still lies in formulating the state transition equations, except that these problems are wrapped in the language of probability theory.

### Example Problem

???+ example "[Codeforces 148D Bag of mice](https://codeforces.com/problemset/problem/148/D)"
    A bag contains $w$ white mice and $b$ black mice. The princess and the dragon take turns drawing mice from the bag. Whoever draws a white mouse first wins. If the bag becomes empty and no one has drawn a white mouse, the dragon wins. The princess draws one mouse each turn, and after each time the dragon draws a mouse, one additional mouse jumps out of the bag. Every mouse drawn or jumping out is chosen uniformly at random. The princess goes first. Find the probability that the princess wins.
    
    ??? note "Solution"
        Let $f_{i,j}$ be the probability that the princess wins when it is her turn and there are $i$ white mice and $j$ black mice left in the bag. Initialize the boundary conditions: $f_{0,j} = 0$ because with no white mice left, the dragon wins; $f_{i,0} = 1$ because drawing one mouse guarantees it is white, so the princess wins.
        Consider the transitions for $f_{i,j}$:
        
        -   The princess draws a white mouse, and she wins. The probability is $\dfrac{i}{i+j}$.
        -   The princess draws a black mouse, and the dragon draws a white mouse, so the dragon wins. The probability is $\dfrac{j}{i+j}\cdot\dfrac{i}{i+j-1}$.
        -   The princess draws a black mouse, the dragon draws a black mouse, and a black mouse jumps out. This transitions to $f_{i,j-3}$. The probability is $\dfrac{j}{i+j}\cdot\dfrac{j-1}{i+j-1}\cdot\dfrac{j-2}{i+j-2}$.
        -   The princess draws a black mouse, the dragon draws a black mouse, and a white mouse jumps out. This transitions to $f_{i-1,j-2}$. The probability is $\dfrac{j}{i+j}\cdot\dfrac{j-1}{i+j-1}\cdot\dfrac{i}{i+j-2}$.
        
        When considering the probability that the princess wins, the second case does not contribute to her victory. Additionally, to ensure the last two cases are valid, we must check the values of $i$ and $j$: at least 3 black mice are required for the third case, and 1 white mouse and 2 black mice are required for the fourth case.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstring>
        #include <iomanip>
        #include <iostream>
        using namespace std;
        
        using ll = long long;
        int w, b;
        double dp[1010][1010];
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> w >> b;
          memset(dp, 0, sizeof(dp));
          for (int i = 1; i <= w; i++) dp[i][0] = 1;  // Initialize
          for (int i = 1; i <= b; i++) dp[0][i] = 0;
          for (int i = 1; i <= w; i++) {
            for (int j = 1; j <= b; j++) {  // Below is the problem statement probability transition
              dp[i][j] += (double)i / (i + j);
              if (j >= 3) {
                dp[i][j] += (double)j / (i + j) * (j - 1) / (i + j - 1) * (j - 2) /
                            (i + j - 2) * dp[i][j - 3];
              }
              if (i >= 1 && j >= 2) {
                dp[i][j] += (double)j / (i + j) * (j - 1) / (i + j - 1) * i /
                            (i + j - 2) * dp[i - 1][j - 2];
              }
            }
          }
          cout << fixed << setprecision(9) << dp[w][b] << '\n';
          return 0;
        }
        ```

### Practice Problems

-   [POJ3071 Football](http://poj.org/problem?id=3071)
-   [CodeForces 768D Jon and Orbs](https://codeforces.com/problemset/problem/768/D)

## Expectation DP

### Example Problem

???+ example "[POJ2096 Collecting Bugs](http://poj.org/problem?id=2096)"
    A software system has $s$ subsystems and can produce $n$ types of bugs. A person finds one bug per day, which belongs to a certain bug category and a certain subsystem. The probability of a bug belonging to any subsystem is $\dfrac{1}{s}$, and the probability of belonging to any bug category is $\dfrac{1}{n}$. Find the expected number of days needed to find all $n$ types of bugs and at least one bug in all $s$ subsystems.
    
    ??? note "Solution"
        Let $f_{i,j}$ be the expected number of days to reach the target state given that $i$ bug categories and bugs in $j$ subsystems have already been found. The target state here is finding all $n$ bug categories and bugs in all $s$ subsystems. Thus $f_{n,s} = 0$, because the target state has already been reached and no more days are needed to find bugs. We then iterate backward starting from the target state, and the answer is $f_{0,0}$.
        
        Consider the state transitions for $f_{i,j}$:
        
        -   $f_{i,j}$: The found bug belongs to one of the already discovered $i$ bug categories and $j$ subsystems. The probability is $p_1 = \dfrac{i}{n}\cdot\dfrac{j}{s}$.
        -   $f_{i,j+1}$: The found bug belongs to one of the already discovered $i$ bug categories, but does not belong to the discovered subsystems. The probability is $p_2 = \dfrac{i}{n}\cdot(1-\dfrac{j}{s})$.
        -   $f_{i+1,j}$: The found bug does not belong to the discovered bug categories, but belongs to one of the $j$ subsystems. The probability is $p_3 = (1-\dfrac{i}{n})\cdot\dfrac{j}{s}$.
        -   $f_{i+1,j+1}$: The found bug neither belongs to the discovered bug categories nor the discovered subsystems. The probability is $p_4 = (1-\dfrac{i}{n})\cdot(1-\dfrac{j}{s})$.
        
        Using the linearity of expectation, we can derive the state transition equation:
        
        $$
        \begin{aligned}
        f_{i,j} &= p_1\cdot f_{i,j}+p_2\cdot f_{i,j+1}+p_3\cdot f_{i+1,j}+p_4\cdot f_{i+1,j+1} + 1\\
        &= \dfrac{p_2\cdot f_{i,j+1}+p_3\cdot f_{i+1,j}+p_4\cdot f_{i+1,j+1}+1}{1-p_1}
        \end{aligned}
        $$
    
    ??? note "Reference Code"
        ```cpp
        #include <iomanip>
        #include <iostream>
        using namespace std;
        int n, s;
        double dp[1010][1010];
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> s;
          dp[n][s] = 0;
          for (int i = n; i >= 0; i--) {
            for (int j = s; j >= 0; j--) {
              if (i == n && s == j) continue;
              dp[i][j] = (dp[i][j + 1] * i * (s - j) + dp[i + 1][j] * (n - i) * j +
                          dp[i + 1][j + 1] * (n - i) * (s - j) + n * s) /
                         (n * s - i * j);  // Probability transition
            }
          }
          cout << fixed << setprecision(4) << dp[0][0] << '\n';
          return 0;
        }
        ```

???+ example "[NOIP 2016 - Changing Classrooms](http://uoj.ac/problem/262)"
    NiuNiu has classes in $n$ time slots. For the $i$-th time slot, his class is in classroom $c_i$, and he can apply to change it to classroom $d_i$ with a success probability of $p_i$. He can apply to change classrooms for at most $m$ time slots. After finishing the class in the $i$-th time slot, he needs to walk to the classroom for the $(i+1)$-th time slot. Given a graph with $v$ classrooms and $e$ roads, moving consumes physical stamina. Which courses should he apply to change so that the expected total stamina consumed by moving between classrooms is minimized? In other words, find the minimum expected total distance.
    
    ??? note "Solution"
        For this undirected connected graph, first use Floyd's algorithm to compute all-pairs shortest paths to facilitate subsequent state transitions. Treat moving one step as a stage (moving from the $i$-th time slot to the $(i+1)$-th time slot is one step). At each step, there is a probability $p_i$ of moving to $d_i$ (though we can choose to apply at most $m$ times among all $d_i$), and a probability $1-p_i$ of going to $c_i$. We want to find the minimum expected total distance after completing all $n$ stages.
        
        Define $f_{i,j,0/1}$ as the minimum expected distance traveled up to the $i$-th time slot, having used $j$ change opportunities among these time slots, given that we do not change (0) or do change (1) the classroom in the current time slot. The answer is then $\min \{f_{n,i,0}, f_{n,i,1}\}, i \in [0, m]$. Note the boundary conditions: $f_{1,0,0} = f_{1,1,1} = 0$.
        
        Consider the state transitions for $f_{i,j,0/1}$:
        
        -   If we do not change in this stage, i.e., $f_{i,j,0}$, it could transition from the previous state of not changing, which is $f_{i-1,j,0} + w_{c_{i-1},c_{i}}$, or from the previous state of changing, which (combining conditional probability and the law of total probability) gives $f_{i-1,j,1} + w_{d_{i-1},c_{i}}\cdot p_{i-1} + w_{c_{i-1},c_{i}}\cdot (1-p_{i-1})$. Thus the state transition equation is:
        
        $$
        \begin{aligned}
        f_{i,j,0}=\min(f_{i-1,j,0}+w_{c_{i-1},c_{i}},f_{i-1,j,1}+w_{d_{i-1},c_{i}}\cdot p_{i-1}+w_{c_{i-1},c_{i}}\cdot (1-p_{i-1}))
        \end{aligned}
        $$
        
        -   If we do change in this stage, i.e., $f_{i,j,1}$, similarly, it may transition from the previous state of not changing or the previous state of changing. When encountering a non-changed state, multiply by $(1-p_i)$; when encountering a changed state, multiply by $p_i$. We enumerate all possible situations and calculate accordingly. We will not reiterate all transition cases here, but believing that with the previous example, writing out these transitions should be straightforward.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iomanip>
        #include <iostream>
        
        using namespace std;
        
        constexpr int MAXN = 2010;
        int n, m, v, e;
        int f[MAXN][MAXN], c[MAXN], d[MAXN];
        double dp[MAXN][MAXN][2], p[MAXN];
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m >> v >> e;
          for (int i = 1; i <= n; i++) cin >> c[i];
          for (int i = 1; i <= n; i++) cin >> d[i];
          for (int i = 1; i <= n; i++) cin >> p[i];
          for (int i = 1; i <= v; i++)
            for (int j = 1; j < i; j++) f[i][j] = f[j][i] = 1e9;
        
          int u, V, w;
          for (int i = 1; i <= e; i++) {
            cin >> u >> V >> w;
            f[u][V] = f[V][u] = min(w, f[u][V]);
          }
        
          for (int k = 1; k <= v; k++)
            for (int i = 1; i <= v; i++)  // For the preceding part, perform a state transition according to the previous solution
              for (int j = 1; j < i; j++)
                if (f[i][k] + f[k][j] < f[i][j]) f[i][j] = f[j][i] = f[i][k] + f[k][j];
        
          for (int i = 1; i <= n; i++)
            for (int j = 0; j <= m; j++) dp[i][j][0] = dp[i][j][1] = 1e9;
        
          dp[1][0][0] = dp[1][1][1] = 0;
          for (int i = 2; i <= n; i++)  // Equation with future dependence
            for (int j = 0; j <= min(i, m); j++) {
              dp[i][j][0] = min(dp[i - 1][j][0] + f[c[i - 1]][c[i]],
                                dp[i - 1][j][1] + f[c[i - 1]][c[i]] * (1 - p[i - 1]) +
                                    f[d[i - 1]][c[i]] * p[i - 1]);
              if (j != 0) {
                dp[i][j][1] = min(dp[i - 1][j - 1][0] + f[c[i - 1]][d[i]] * p[i] +
                                      f[c[i - 1]][c[i]] * (1 - p[i]),
                                  dp[i - 1][j - 1][1] +
                                      f[c[i - 1]][c[i]] * (1 - p[i - 1]) * (1 - p[i]) +
                                      f[c[i - 1]][d[i]] * (1 - p[i - 1]) * p[i] +
                                      f[d[i - 1]][c[i]] * (1 - p[i]) * p[i - 1] +
                                      f[d[i - 1]][d[i]] * p[i - 1] * p[i]);
              }
            }
        
          double ans = 1e9;
          for (int i = 0; i <= m; i++) ans = min(dp[n][i][0], min(dp[n][i][1], ans));
          cout << fixed << setprecision(2) << ans;
        
          return 0;
        }
        ```

Comparing these two problems, we can see that in expectation DP, whether a problem asks to compute a specific value or an optimal solution has some impact on the state transition method. However, whether DP is used to find probabilities or expectations, it is always inseparable from probability theory, formulating and simplifying calculation formulas, and the thought process for writing state transition equations is quite similar.

### Practice Problems

-   [HDU3853 LOOPS](https://acm.hdu.edu.cn/showproblem.php?pid=3853)
-   [HDU4035 Maze](https://acm.hdu.edu.cn/showproblem.php?pid=3853) (Note: original link ID is 4035)
-   [SCOI 2008 - Bonus Level](https://www.luogu.com.cn/problem/P2473)

## DP with Aftereffects

### Example Problem

???+ example "[CodeForces 24D Broken robot](https://codeforces.com/problemset/problem/24/D)"
    Given an $n \times m$ grid. A robot starts at row $x$, column $y$. In each step, the robot uniformly at random chooses to stay in place, move left, move right, or move down. If the robot is at a boundary, it will not move outside the grid. Find the expected number of steps for the robot to reach the last row.
    
    ??? note "Solution"
        When $m=1$, in each step there is a probability of $\dfrac{1}{2}$ to stay and $\dfrac{1}{2}$ to move down one row. The answer is $2 \cdot (n-x)$.
        Let $f_{i,j}$ be the expected number of steps for the robot starting from row $i$, column $j$ to reach the $n$-th row. The base cases are $f_{n,j} = 0$.
        Since the robot uniformly at random chooses to stay, move left, move right, or move down, consider the state transitions for $f_{i,j}$:
        
        -   $f_{i,1} = \dfrac{1}{3}\cdot(f_{i+1,1} + f_{i,2} + f_{i,1}) + 1$
        -   $f_{i,j} = \dfrac{1}{4}\cdot(f_{i,j} + f_{i,j-1} + f_{i,j+1} + f_{i+1,j}) + 1$
        -   $f_{i,m} = \dfrac{1}{3}\cdot(f_{i,m} + f_{i,m-1} + f_{i+1,m}) + 1$
        
        Between rows, since the robot can only move downwards, there is no aftereffect. Between columns, the robot can move left and right, which can create cycles during movement, thus exhibiting aftereffects.
        Rearranging the equations gives:
        
        -   $2f_{i,1} - f_{i,2} = 3 + f_{i+1,1}$
        -   $3f_{i,j} - f_{i,j-1} - f_{i,j+1} = 4 + f_{i+1,j}$
        -   $2f_{i,m} - f_{i,m-1} = 3 + f_{i+1,m}$
        
        Since we are iterating in reverse order, each $f_{i+1,j}$ is already known.
        Since there are $m$ columns, the right-hand side acts as a column vector of size $m$, and the left-hand side forms an $m \times m$ matrix. Using an augmented matrix, it becomes an $m \times (m+1)$ matrix, which can then be solved using [Gaussian Elimination](../math/numerical/gauss.md) to find the answer.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstdio>
        #include <cstring>
        using namespace std;
        
        constexpr int MAXN = 1e3 + 10;
        
        double a[MAXN][MAXN], f[MAXN];
        int n, m;
        
        void solve(int x) {
          for (int i = 1; i <= m; i++) {
            if (i == 1) {
              a[i][i] = 2;
              a[i][i + 1] = -1;
              a[i][m + 1] = 3 + f[i];
              continue;
            } else if (i == m) {
              a[i][i] = 2;
              a[i][i - 1] = -1;
              a[i][m + 1] = 3 + f[i];
              continue;
            }
            a[i][i] = 3;
            a[i][i + 1] = -1;
            a[i][i - 1] = -1;
            a[i][m + 1] = 4 + f[i];
          }
        
          for (int i = 1; i < m; i++) {
            double p = a[i + 1][i] / a[i][i];
            a[i + 1][i] = 0;
            a[i + 1][i + 1] -= a[i][i + 1] * p;
            a[i + 1][m + 1] -= a[i][m + 1] * p;
          }
        
          f[m] = a[m][m + 1] / a[m][m];
          for (int i = m - 1; i >= 1; i--)
            f[i] = (a[i][m + 1] - f[i + 1] * a[i][i + 1]) / a[i][i];
        }
        
        int main() {
          scanf("%d %d", &n, &m);
          int st, ed;
          scanf("%d %d", &st, &ed);
          if (m == 1) {
            printf("%.10f\n", 2.0 * (n - st));
            return 0;
          }
          for (int i = n - 1; i >= st; i--) {
            solve(i);
          }
          printf("%.10f\n", f[ed]);
          return 0;
        }
        ```

### Practice Problems

-   [HDU 4418 Time Travel](https://acm.hdu.edu.cn/showproblem.php?pid=4418)
-   [HNOI 2013 - Random Walk](https://loj.ac/problem/2383)

## References

[Kuangbin's Summary on Probability DP](https://www.cnblogs.com/kuangbin/archive/2012/10/02/2710606.html)
