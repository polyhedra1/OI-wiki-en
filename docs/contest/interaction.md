author: countercurrent-time, StudyingFather

Interactive problems were already featured in IOI competitions in the last century. Although they have not appeared in competitions below the provincial selection level in recent years, two interactive problems, "P5208 [WC2019] I-kun's Shop" and "P5473 [NOI2019] I-kun's Expedition," appeared consecutively in the 2019 NOI series, which may signal the return of interactive problems to the NOI series.

Interactive problems do not have high prerequisites for specific algorithms and generally do not have strict time limits; the excellence of a program often depends solely on the limit of interaction queries. Therefore, it is recommended to learn interactive problems in order of increasing difficulty. If you are interested in training your algorithmic thinking rather than just learning algorithms, solving interactive problems is an excellent method. Although the requirements for algorithms already mastered by the contestant are usually low for interactive problems, it is still recommended to attempt them only after mastering certain advanced and provincial-level algorithms, as your algorithmic thinking and knowledge base will have reached a certain level by then. For an introduction to basic interactive problems, please refer to the **OI Wiki** section [Problem Types - Interactive Problems](./problems.md#interactive-problems).

Special errors in interactive problems:

-   You must flush the buffer after every output; otherwise, it will cause an "Idleness limit exceeded" (ILE) error. Additionally, if a problem contains multiple test cases and your program can determine the answer before reading all input, you must still read all input; otherwise, you will still trigger an ILE due to input desynchronization (you can make multiple queries at once and receive all responses at once). Also, try to avoid using fast I/O.
-   If your program makes too many queries, Codeforces will return a "Wrong Answer" verdict (though the judging system will specify the reason for the Wrong Answer), while UVa will return a "Protocol Limit Exceeded" (PLE) verdict.
-   If your program's interaction format is incorrect, UVa will return a "Protocol Violation" (PV) verdict.

Since input and output for interactive problems can be cumbersome, it is recommended to encapsulate the input and output functions separately.

During a competition, if the problem setter provides a grader header file (for debugging grader-based interactive problems) or a checker program (for debugging stdio-based interactive problems), debugging is relatively simple, as stress testing interactive problems is much more difficult than for standard problems. Without `testlib.h`, the stdio interaction library for problems with complex interaction details can be around 3k lines of code, and adding a 3k-line stress tester means it takes at least an hour to implement. However, regardless of whether a debugging program is provided, debugging interactive code often requires the contestant to simulate the interaction process. Therefore, interactive problems require the contestant to design high-quality programs, ensure they are correct on the first attempt as much as possible, and possess strong static debugging skills.

Example Problems:

-   [CF679A Bear and Prime 100](https://codeforces.com/problemset/problem/679/A)
-   [CF843B Interactive LowerBound](https://codeforces.com/problemset/problem/843/B)
-   [UOJ206 [APIO2016] Gap](http://uoj.ac/problem/206)
-   [CF750F New Year and Finding Roots](https://codeforces.com/problemset/problem/750/F)
-   [UVa12731 Mysterious Space Station](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=823&page=show_problem&problem=4584)

## CF679A Bear and Prime 100

Every prime number has exactly two factors, so we can directly enumerate the factors of the number to be guessed. Since there is a limit of 20 queries, and when attempting to factorize larger numbers (like 92), we find that we only need to enumerate primes up to $\lfloor\frac{n}{2}\rfloor$. Therefore, we first sieve the primes up to 50 and query all of them.

Since stress testing this problem is relatively easy, we can try all numbers in the range. We will find that the program cannot effectively handle the squares of primes. So, we include the squares of 2, 3, 5, and 7 (4, 9, 25, 49), totaling 19 numbers, which fits the constraints.

??? note "Reference Code"
    ```cpp
    #include <cstdio>
    constexpr int prime[] = {2,  3,  4,  5,  7,  9,  11, 13, 17, 19,
                             23, 25, 29, 31, 37, 41, 43, 47, 49};
    int cnt = 0;
    char res[5];
    
    int main() {
      for (int i : prime) {
        printf("%d\n", i);
        fflush(stdout);
        scanf("%s", res);
        if (res[0] == 'y' && ++cnt == 2) return printf("composite"), 0;
      }
      printf("prime");
      return 0;
    }
    ```

## CF843B Interactive LowerBound

The linked list has at most $5 \times 10 ^ 4$ elements, but we can only make 1999 queries and can only access the next element of a node, so the standard method of traversing the entire linked list is not feasible. There is only one way to approach the target element's position: random sampling.

For $n < 2000$, we enumerate directly. For $n \ge 2000$, we sample 1000 points. The expected distance between these points is very small, so we can start traversing from the largest value less than $x$. It can be proven that we will obtain the answer before reaching the next sampled point. Once an element greater than or equal to $x$ is found during the traversal, we can exit immediately.

Although the overall idea is simple, it might be difficult to think of if you haven't learned non-perfect random algorithms like simulated annealing.

Also, because Codeforces has a hack mechanism, many people will deliberately break code that does not initialize the random seed, so you need `srand((size_t)new char)` before the `random_shuffle()` function.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstdlib>
    constexpr int N = 50005;
    int n, start, x;
    int a[N];
    
    int main() {
      scanf("%d%d%d", &n, &start, &x);
      if (n < 2000) {
        int ans = 2e9;
        for (int i = 1; i <= n; i++) {
          printf("? %d\n", i), fflush(stdout);
          int val, next;
          scanf("%d%d", &val, &next);
          if (val >= x) ans = std::min(ans, val);
        }
        if (ans == 2e9) ans = -1;
        printf("! %d", ans), fflush(stdout);
      } else {
        srand((size_t) new char);
        int p = start, ans = 0;
        for (int i = 1; i <= n; i++) a[i] = i;
        std::random_shuffle(a + 1, a + n + 1);
        for (int i = 1; i <= 1000; i++) {
          printf("? %d\n", a[i]), fflush(stdout);
          int val, next;
          scanf("%d%d", &val, &next);
          if (val < x && val > ans) p = a[i], ans = val;
        }
        while (p != -1 && ans < x) {
          printf("? %d\n", p), fflush(stdout);
          int val, next;
          scanf("%d%d", &val, &next);
          ans = val;
          p = next;
        }
        if (ans < x) ans = -1;
        printf("! %d", ans), fflush(stdout);
      }
      return 0;
    }
    ```

## UOJ206 [APIO2016] Gap

Discussed in two subtasks:

1.  Query count limit.

    Consider the first query. Since we don't know any numbers initially, we need to query the range $[1, 10 ^ {18}]$ to obtain the maximum and minimum values.

    Since the query limit is exactly $\frac{N + 1}{2}$, we consider how to obtain a previously unobtained value in each step, which allows us to obtain all numbers in the sequence within the query limit. The method is simple: after each query $[s, t]$, let the obtained values be $mn$ and $mx$. The next query will be $[mn + 1, mx - 1]$.

2.  Query range size limit.

    Since the problem requires that the sum of the number of elements in the queried ranges does not exceed $3N$, we consider minimizing the query ranges. The method above is no longer applicable because the sum of the number of elements in its query ranges is $O(N ^ 2)$. We could consider binary searching the value range, but this method is not reliable and can be forced to $O(N ^ 2)$ in the worst case. Therefore, we need a more efficient way to partition the value range to avoid repeatedly querying points within the query range, which wastes opportunities.

    Considering that the answer will not be less than $\lfloor\frac{a_n - a_1}{N - 1}\rfloor$, we can partition the value range based on this value. Let $i$ be initialized to 0 and $ans$ be initialized to the value above. Each time, query $[i, i + ans]$, update $ans$, and then increment $i$ by the step size $ans$.

    However, this method does not work well for subtask 1, because in the worst case, many queried ranges might contain no numbers at all.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    
    #include "gap.h"
    
    long long findGap(int T, int N) {
      static long long a[100005] = {}, ans = 0;
      long long s = 0, t = 1e18, s1, t1;
      if (T == 1) {
        int l = 1, r = N;
        while (l <= r) {
          MinMax(s, t, &s1, &t1);
          a[l++] = s1, a[r--] = t1;
          s = s1 + 1, t = t1 - 1;
        }
        for (int i = 2; i <= N; i++) ans = std::max(ans, a[i] - a[i - 1]);
      } else if (T == 2) {
        MinMax(s, t, &s1, &t1);
        ans = (t1 - s1) / (N - 1);
        long long l = s1 + 1, r = t1, last = s1;
        for (long long i = l; i <= r;) {
          MinMax(i, i + ans, &s1, &t1);
          i += ans + 1;
          if (s1 != -1) ans = std::max(ans, s1 - last), last = t1;
        }
      }
      return ans;
    }
    ```

## CF750F New Year and Finding Roots

Given the strict requirements of $h \le 7$ and query count $\le 16$, we need to maximize the information gained from each access very strictly.

For $h \le 4$, we can use brute force. However, for $h > 4$, we need a highly efficient traversal algorithm.

Random sampling is not a good method because it cannot determine if it is close enough to the root, and with pure random sampling, the probability of hitting the root at least once is $1 - (\frac{2 ^ h - 2}{2 ^ h - 1})$. Even after excluding repeated sampling, the probability of hitting the root remains very small.

Since $1 \le k \le 3$ and we don't know which direction is closer to the root, we must consider the worst case: if $k = 3$, the first two traversal directions are away from the root, and the third is toward the root. Therefore, we must traverse in all three directions.

Consider BFS and DFS. Since the BFS search tree can be very large, we prioritize DFS. Of course, if we know the current depth and the search tree scale within the current depth range is less than or equal to the remaining queries, we can use BFS directly.

Knowing the current node's depth and the current traversal direction provides a significant advantage. However, knowing whether you are traversing toward the root or toward the leaves is very difficult. If using DFS, you only know the direction when you reach the root ($k = 2$) or a leaf ($k = 1$). Therefore, we need to know the current node depth as much as possible and cannot use methods like iterative deepening search that stop midway.

Consider picking a random initial node; starting from it might lead to the worst-case scenario mentioned above.

If $k = 1$, we can directly know the current node's depth.

If $k = 2$, the current node is the root.

If $k = 3$, we directly consider DFS in all three directions. Considering that two of these directions lead directly to leaves (with the same path length), and the other leads toward the root (though it might accidentally head toward a leaf midway, resulting in a longer path), we can calculate the current node's depth.

When $k = 1$ or $k = 3$, we need to consider longer traversal paths. We can identify the node with the minimum depth on the path (which must be shallower than the initial node). If we mark visited nodes to avoid re-traversal, there is only one traversal path from that node. Although this path might still lead to a leaf, there must be a node on this path with a depth shallower than the starting point, and we can repeat the above steps from that node.

Of course, when considering the worst case of $h = 7$ (where every step toward the root is followed by a step toward a leaf), we find that if we only use DFS, the worst case requires $\frac{(1 + 7) \times 7}{2} = 28$ queries. However, since we already know the depth of the initial node, we can calculate the depths of all visited nodes and, based on our discussion of BFS, determine if we can directly perform BFS from the node with the minimum depth.

In this case, we can calculate that the worst case requires 17 queries. So we consider removing a node from the search tree (given the blind nature of DFS, we consider BFS): when performing a BFS of depth $k$, the search tree has at most $2 ^ k - 1$ nodes, and it might take $2 ^ k - 1$ queries to determine which node has exactly 2 neighbors. However, if we have already queried $2 ^ k - 2$ of them, we know the last one must be the root.

The optimal solution for the worst case is: when $h = 7$, perform DFS from a leaf, always moving one step toward the root and then directly toward a leaf. After 10 queries, the node with the minimum known depth is at depth 4. Since its parent is known, we start BFS from its parent (search tree depth 3, number of nodes $2 ^ 3 - 1 = 7$). After $2 ^ 3 - 2 = 6$ queries during BFS, we determine that the last node in the BFS search tree is the root.

Our algorithm can just fit within the worst-case limit of 16 queries.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <queue>
    #include <vector>
    using namespace std;
    constexpr int N = 256 + 5;
    int T, h, chance;
    bool ok;
    vector<int> to[N], path;
    
    bool read(int x) {
      if (to[x].empty()) {
        printf("? %d\n", x), fflush(stdout);
        int k, t;
        scanf("%d", &k);
        if (k == 0) exit(0);
        for (int i = 0; i < k; i++) {
          scanf("%d", &t);
          to[x].push_back(t);
        }
        if (k == 2) {
          printf("! %d\n", x), fflush(stdout);
          return ok = true;
        }
        chance--;
      }
      return false;
    }
    
    bool dfs(int x) {
      if (to[x].empty()) path.push_back(x);
      if (read(x)) return true;
      for (int i : to[x])
        if (to[i].empty()) return dfs(i);
      return false;
    }
    
    void bfs(int s, int k) {
      queue<int> q;
      for (int i : to[s])
        if (to[i].empty()) q.push(i);
      for (int i = 1; i < k; i++) {
        int x = q.front();
        q.pop();
        if (read(x)) return;
        for (int j : to[x])
          if (to[j].empty()) q.push(j);
      }
      for (int i = 1; i < k; i++) {
        int x = q.front();
        q.pop();
        if (read(x)) return;
      }
      printf("! %d\n", q.front()), fflush(stdout);
    }
    
    int main() {
      for (scanf("%d", &T); T--;) {
        ok = false;
        for (int i = 0; i < N; i++) to[i].clear();
        chance = 16;
        scanf("%d", &h);
        if (h == 0) exit(0);
        vector<int> long_path;
        if (read(1)) continue;
        int root, dep;
        if (to[1].size() == 1)
          root = 1, dep = h;
        else {
          for (int i : to[1]) {
            path.clear();
            if (dfs(i)) break;
            if (path.size() > long_path.size()) swap(path, long_path);
          }
          if (ok) continue;
          dep = h - (path.size() + long_path.size()) / 2;
          root = long_path.at((long_path.size() - (h - dep)) - 1);
        }
        while ((1 << (dep - 1)) - 2 > chance) {
          path.clear();
          if (dfs(root)) break;
          dep = h - (h - dep + path.size()) / 2;
          root = path.at((path.size() - (h - dep)) - 1);
        }
        if (!ok) bfs(root, 1 << (dep - 2));
      }
      return 0;
    }
    ```

## UVa12731 Mysterious Space Station

Since the only feedback is whether you hit a wall when moving, we should consider moving as close to the walls as possible without getting the robot lost. This has several advantages:

-   When walking near a wall, it is easy to know whether you will hit a wall, allowing you to acquire as much information as possible.
-   Walls are cells where portals never appear, which prevents the robot from getting lost.

Therefore, if the robot's possible position near a wall is known, it can be verified using the ["Wall Follower" algorithm](https://en.wikipedia.org/wiki/Maze_solving_algorithm). According to topological principles, in a maze where both sides are walls, if you enter from the entrance and always keep one hand on the same wall, you are guaranteed to find the exit. Since the walls in this problem are closed, simply walking along the path by the wall guarantees returning to the origin without hitting a wall. Additionally, since the path along the wall is the largest closed loop on the map, the actual code does not need to deliberately hit a wall to ensure the robot is by the wall; you can mark the wall-side paths on the map. Furthermore, once a wall is hit, you need to return along the original path quickly, which reduces the number of steps while preventing the robot from getting lost.

From the above, we can infer a trial-and-error method to determine if the robot is in a specific cell: move the robot to a wall-side path without entering unknown cells or known portals, and then walk around the wall-side path once. If no wall is hit during this process, it can be confirmed that the robot is indeed in the specific cell.

We can use the method above: first mark all unknown cells in the map, then judge whether each unknown cell is a portal from top to bottom, left to right. You can first move to the cell above the unknown cell, then move down and left. Then use the method above to judge if the robot is on the left side of the unknown cell. If not, it means the robot is not where it should be, i.e., the unknown cell is a portal.

After finding the unknown cells, we need to determine the pairing relationship of the $2k$ unknown cells. The actual method is very simple: just brute-force the pairings. Since $k \le 5$, at most $9 + 7 + 5 + 3$ trial-and-error operations are needed. In contrast, judging all unknown cells in the map requires at most $121 - 40$ trial-and-error operations.

Since the code below can only pass the UOJ mirror problem: [#247. {Rujia Liu's Present 7} Mysterious Space Station](http://uoj.ac/problem/247) and cannot pass the original UVa problem. Even after modifying Liu Rujia's reference solution on UOJ, it still cannot pass, and I am currently unable to contact Liu Rujia. Therefore, the code below is based on UOJ.

However, the quality of Liu Rujia's reference solution is much higher than the code below; you can view the [reference solution that passed the UOJ mirror problem](http://uoj.ac/submission/105789) on UOJ. Under the same data, the reference solution uses very few moves.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    #include <queue>
    #include <stack>
    
    #define Wall 0
    #define Unknown 1
    #define Space 2
    #define Gate 3
    #define Path 4
    
    const int N = 20;
    const int dir[8][2] = {{0, 1},  {1, 0}, {0, -1}, {-1, 0},
                           {-1, 1}, {1, 1}, {1, -1}, {-1, -1}};
    const char dirs[5] = "ESWN";
    int n, m, k;
    int a[N][N], id[N][N];
    
    struct point {
      int x, y;
    
      point(int x = 0, int y = 0) : x(x), y(y) {}
    
      bool operator==(const point& tmp) const { return x == tmp.x && y == tmp.y; }
    
      bool operator!=(const point& tmp) const { return !(*this == tmp); }
    
      point side(int d) const { return point(x + dir[d][0], y + dir[d][1]); }
    
      int check(int d) { return a[x + dir[d][0]][y + dir[d][1]]; }
    
      int id() { return ::id[x][y]; }
    } start;
    
    std::vector<std::pair<point, int>> path;
    std::pair<point, point> ans[N];
    std::pair<point, bool> vis[N];
    
    bool walk(int d) {
      printf("MoveRobot %c\n", dirs[d]);
      fflush(stdout);
      int ret;
      scanf("%d", &ret);
      return ret;
    }
    
    bool walk(int d, std::stack<int>& st) {
      if (walk(d)) {
        st.push(d);
        return true;
      }
      return false;
    }
    
    bool read() {
      if (scanf("%d%d%d", &n, &m, &k) != 3) return false;
      if (n == 0) return false;
      memset(a, 0, sizeof(a));
      for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
          char c;
          std::cin >> c;
          if (c == 'S') start = point(i, j);
          if (c == '*')
            a[i][j] = Wall;
          else
            a[i][j] = Unknown;
        }
      return true;
    }
    
    void answer() {
      for (int i = 0; i < k; i++)
        printf("Answer %d %d\n", ans[i].first.id(), ans[i].second.id());
      fflush(stdout);
    }
    
    // Wall-following method: since the path along the wall is a large closed loop, you only need to follow the path
    // without hitting any obstacles.
    void wall_follower_init(point x, int last, int wallside, point s) {
      if (x == s && !path.empty()) return;
      if (x.check(wallside) == Path) {
        path.push_back(std::make_pair(x, wallside));
        wall_follower_init(x.side(wallside), wallside, last ^ 2, s);
      } else if (x.check(last) == Wall) {
        for (int i = 0; i < 4; i++)
          if (i != (last ^ 2) && x.check(i) != Wall) {
            path.push_back(std::make_pair(x, i));
            wall_follower_init(x.side(i), i, last, s);
            return;
          }
      } else {
        path.push_back(std::make_pair(x, last));
        wall_follower_init(x.side(last), last, wallside, s);
      }
    }
    
    void init() {
      int cnt = 1;
      for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
          if (a[i][j] == Unknown) {
            id[i][j] = cnt++;
            for (int k = 0; k < 8; k++)
              if (point(i, j).check(k) == Wall) {
                a[i][j] = Path;
                break;
              }
          } else
            id[i][j] = 0;
        }
      path.clear();
      int wallside = 0, last = 0;
      for (int i = 0; i < 4; i++)
        if (start.check(i) == Wall) {
          wallside = i;
          break;
        }
      for (int i = 0; i < 4; i++)
        if (start.check(i) == Path && i != (wallside ^ 2)) {
          last = i;
          break;
        }
      wall_follower_init(start, last, wallside, start);
    }
    
    void undo(std::stack<int>& st) {
      while (!st.empty()) walk(st.top() ^ 2), st.pop();
    }
    
    bool wall_follower(point x) {
      std::stack<int> st;
      bool ok = true;
      int i = 0;
      while (i < path.size() && path[i].first != x) i++;
      for (int j = i; ok && j < path.size(); j++) {
        if (walk(path[j].second))
          st.push(path[j].second);
        else
          ok = false;
      }
      for (int j = 0; ok && j < i; j++) {
        if (walk(path[j].second))
          st.push(path[j].second);
        else
          ok = false;
      }
      if (!ok) undo(st);
      return ok;
    }
    
    // Determine current position at
    // x, using the "crossing the river by feeling the stones" method; just move along a direction that avoids obstacles, unknown cells, and portals to reach
    // the path. Used when searching for and pairing portals.
    void bfs(point s, point t, std::vector<int>& v) {
      static int map[N][N] = {};
      memset(map, -1, sizeof(map));
      std::queue<point> q;
      map[s.x][s.y] = 4;
      q.push(s);
      while (!q.empty()) {
        point x = q.front();
        q.pop();
        if (x == t) break;
        for (int i = 0; i < 4; i++) {
          point y = x.side(i);
          if ((x.check(i) == Path || x.check(i) == Space) && map[y.x][y.y] == -1) {
            map[y.x][y.y] = i;
            q.push(y);
          }
        }
      }
      for (point x = t; x != s; x = x.side(map[x.x][x.y] ^ 2)) {
        v.push_back(map[x.x][x.y]);
      }
      std::reverse(v.begin(), v.end());
    }
    
    bool move(point s, point t, std::stack<int>& st) {  // Used when approaching a portal.
      static std::vector<int> v;
      v.clear();
      bfs(s, t, v);
      for (int i : v)
        if (!walk(i, st)) return false;
      return true;
    }
    
    // Move toward the wall as quickly as possible.
    bool make_sure(point x, int last) {
      if (a[x.x][x.y] == Path) return wall_follower(x);
      for (int i = 0; i < 4; i++)
        if ((x.check(i) == Path || x.check(i) == Space) && i != (last ^ 2)) {
          if (!walk(i)) return false;
          bool ret = make_sure(x.side(i), i);
          walk(i ^ 2);
          return ret;
        }
      return false;
    }
    
    void find_gate() {
      int cnt = 0;
      std::stack<int> st;
      for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
          if (cnt == k * 2 && a[i][j] == Unknown)
            a[i][j] = Space;
          else if (a[i][j] == Unknown) {
            bool ok = true;
            if (!move(start, point(i - 1, j), st))
              ok = false;
            else if (!walk(1, st))
              ok = false;
            else if (!walk(2, st))
              ok = false;
            else if (!make_sure(point(i, j - 1), -1))
              ok = false;
            if (!ok) {
              vis[cnt++] = std::make_pair(point(i, j), false);
              a[i][j] = Gate;
              for (int k = 0; k < 8; k++) {
                point y = point(i, j).side(k);
                if (point(i, j).check(k) == Unknown) a[y.x][y.y] = Space;
              }
            } else
              a[i][j] = Space;
            undo(st);
          }
    }
    
    void make_gate_pair() {
      int cnt = 0;
      std::stack<int> st;
      for (int i = 0; i < k * 2; i++)
        if (!vis[i].second)
          for (int j = 0; !vis[i].second && j < k * 2; j++)
            if (j != i && !vis[j].second) {
              bool ok = true;
              if (!move(start, vis[i].first.side(2), st))
                ok = false;
              else if (!walk(0, st))
                ok = false;
              else if (!make_sure(vis[j].first.side(0), -1))
                ok = false;
              if (ok) {
                ans[cnt++] = std::make_pair(vis[i].first, vis[j].first);
                vis[i].second = vis[j].second = true;
              }
              undo(st);
            }
    }
    
    int main() {
      while (read()) {
        init();
        find_gate();
        make_gate_pair();
        answer();
      }
      return 0;
    }
    ```

## Practice Problems

-   [Liu Rujia's interactive problem contest "Rujia Liu's Present 7" is of very high quality and highly recommended.](https://onlinejudge.org/contests/328-9976a2e2/)
-   [P5473 [NOI2019] I-kun's Expedition](https://www.luogu.com.cn/problem/P5473)
-   [P5208 [WC2019] I-kun's Shop](https://www.luogu.com.cn/problem/P5208)

## References and Further Reading

-   [Implementing interactive problem functionality for online judges using Linux pipes](https://www.cnblogs.com/tsreaper/p/pipe-interactive.html)
