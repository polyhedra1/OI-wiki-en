author: chu-yuehan

SAT is an abbreviation for the Satisfiability problem. Its general form is the $k$-satisfiability problem, referred to as $k$-SAT. The problem is NP-complete when $k>2$, so we only consider the case where $k=2$.

## Definition

Simply put, 2-SAT gives $n$ Boolean equations, where each equation relates to two variables, such as $a \vee b$, meaning at least one of the variables $a$ and $b$ must be satisfied. Then, it determines whether a feasible solution exists. Obviously, there may be multiple choice solutions, and typically a problem only requires one to be found. Additionally, $\neg a$ denotes the negation of $a$.

## Solution Approach

???+ example "[Luogu P4782 "Template" 2-SAT](https://www.luogu.com.cn/problem/P4782)"
    There are $n$ Boolean variables $x_1\sim x_n$, along with $m$ conditions that need to be satisfied. Each condition is of the form "$x_i$ is `true`/`false` or $x_j$ is `true`/`false`". For example, "$x_1$ is true or $x_3$ is false", "$x_7$ is false or $x_2$ is false".
    
    The goal of the 2-SAT problem is to assign values to each variable such that all conditions are satisfied.

Represent the above problem using Boolean equations. Let $a$ denote that $x_a$ is true ($\neg a$ denotes that $x_a$ is false). Suppose the requirements proposed by someone are $a$ and $b$, i.e., $(a \vee b)$ (at least one of variables $a$ and $b$ must be satisfied). Build a directed graph for these variable relationships, representing whether $a$ holds or does not hold as nodes in the graph, with $\neg a\to b$ and $\neg b\to a$ indicating that if $a$ **does not hold**, then $b$ **must hold**; similarly, if $b$ **does not hold**, then $a$ **must hold**. After building the graph, the 2-SAT problem can be solved using the strongly connected components (SCC) condensation algorithm.

| Original Expression | Graph Construction |
| :----------------: | :------------------------------: |
|   $\neg a \vee b$  | $a \to b$ and $\neg b \to \neg a$ |
|     $a \vee b$     | $\neg a \to b$ and $\neg b \to a$ |
| $\neg a\vee\neg b$ | $a \to \neg b$ and $b \to \neg a$ |

Many 2-SAT problems require finding relationships such as: if $a$ **does not hold**, then $b$ **holds**.

## Solving

Think about what it means if two points are in the same strongly connected component. According to the logical meaning of the edges discussed earlier: if two points are in the same strongly connected component, then the conditions represented by these two points **either both hold, or both do not hold**.

After building the graph, we use the [Tarjan Algorithm to find SCC](./scc.md). For any Boolean variable $a$, we check whether the node representing $a$ being true and the node representing $a$ being false are in the same SCC (the same condition cannot be both satisfied and unsatisfied, nor can it be both unsatisfied and not unsatisfied). If they are, we output that there is no solution; otherwise, a solution exists.

To output the solution, we can determine the value of each variable based on its topological order in the graph. If variable $x$'s topological order comes after $\neg x$, then we assign the value true to $x$. Applying this to the condensation from Tarjan's algorithm, if the SCC ID containing $x$ comes before $\neg x$, we assign true to $x$. Because Tarjan's algorithm uses a stack when finding strongly connected components, a larger topological order after Tarjan condensation means the node is traversed later, popped from the stack earlier during condensation, and thus gets a smaller component ID. Therefore, the SCC IDs obtained by Tarjan's algorithm are equivalent to the **reverse topological order**.

The algorithm traverses the entire graph. Since $n$ and $m$ are of the same order in this graph, the complexity of calculating the answer is $O(n)$, resulting in a total time complexity of $O(n)$.

??? note "Code Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <stack>
    using namespace std;
    const int N = 2e6 + 2;
    int n, m, dfn[N], low[N], t, tot, head[N], a[N];
    bool vis[N];
    stack<int> s;

    struct node {
      int to, Next;
    } e[N];

    void adde(int u, int v) {
      e[++tot].to = v;
      e[tot].Next = head[u];
      head[u] = tot;
    }

    void Tarjan(int u) {
      dfn[u] = low[u] = ++t;
      s.push(u);
      vis[u] = 1;
      for (int i = head[u]; i; i = e[i].Next) {
        int v = e[i].to;
        if (!dfn[v]) {
          Tarjan(v);
          low[u] = min(low[u], low[v]);
        } else if (vis[v])
          low[u] = min(low[u], dfn[v]);
      }
      if (dfn[u] == low[u]) {
        int cur;
        ++tot;
        do {
          cur = s.top();
          s.pop();
          vis[cur] = 0;
          a[cur] = tot;
        } while (cur != u);
      }
    }

    int main() {
      scanf("%d%d", &n, &m);
      for (int i = 1, I, J, A, B; i <= m; i++) {
        scanf("%d%d%d%d", &I, &A, &J, &B);
        adde(A ? I + n : I, B ? J : J + n);
        adde(B ? J + n : J, A ? I : I + n);
      }
      tot = 0;
      for (int i = 1; i <= (n << 1); i++)
        if (!dfn[i]) Tarjan(i);
      for (int i = 1; i <= n; i++) {
        if (a[i] == a[i + n]) {
          printf("IMPOSSIBLE");
          return 0;
        }
      }
      puts("POSSIBLE");
      for (int i = 1; i <= n; i++)
        printf("%c%c", a[i] < a[i + n] ? '1' : '0', " \n"[i == n]);
      return 0;
    }
    ```

## Examples

### Example 1

???+ example "[HDU3062 Party](https://acm.hdu.edu.cn/showproblem.php?pid=3062)"
    $n$ pairs of couples are invited to a party. Due to venue limitations, only one person from each couple can attend. Among the $2n$ people, some have major conflicts with each other (naturally, there are no conflicts between husband and wife), and two people with a conflict will not appear at the party at the same time. Is it possible for $n$ people to attend simultaneously?

Following the analysis above, if the husband in $a_1$ and the wife in $a_2$ do not get along, we add directed edges between the husband in $a_1$ and the husband in $a_2$, and between the wife in $a_2$ and the wife in $a_1$. Then we perform SCC condensation, coloring, and checking.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    constexpr int MAXN = 2018;
    constexpr int MAXM = 4000400;
    using namespace std;
    int Index, instack[MAXN], DFN[MAXN], LOW[MAXN];
    int tot, color[MAXN];
    int numedge, head[MAXN];

    struct Edge {
      int nxt, to;
    } edge[MAXM];

    int sta[MAXN], top;
    int n, m;

    void add(int x, int y) {
      edge[++numedge].to = y;
      edge[numedge].nxt = head[x];
      head[x] = numedge;
    }

    void tarjan(int x) {  // For condensing points, if you don't understand, please refer to the strongly connected components link above.
      sta[++top] = x;
      instack[x] = 1;
      DFN[x] = LOW[x] = ++Index;
      for (int i = head[x]; i; i = edge[i].nxt) {
        int v = edge[i].to;
        if (!DFN[v]) {
          tarjan(v);
          LOW[x] = min(LOW[x], LOW[v]);
        } else if (instack[v])
          LOW[x] = min(LOW[x], DFN[v]);
      }
      if (DFN[x] == LOW[x]) {
        tot++;
        do {
          color[sta[top]] = tot;  // Coloring
          instack[sta[top]] = 0;
        } while (sta[top--] != x);
      }
    }

    bool solve() {
      for (int i = 0; i < 2 * n; i++)
        if (!DFN[i]) tarjan(i);
      for (int i = 0; i < 2 * n; i += 2)
        if (color[i] == color[i + 1]) return false;
      return true;
    }

    void init() {
      top = 0;
      tot = 0;
      Index = 0;
      numedge = 0;
      memset(sta, 0, sizeof(sta));
      memset(DFN, 0, sizeof(DFN));
      memset(instack, 0, sizeof(instack));
      memset(LOW, 0, sizeof(LOW));
      memset(color, 0, sizeof(color));
      memset(head, 0, sizeof(head));
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      while (cin >> n >> m) {
        init();
        for (int i = 1; i <= m; i++) {
          int a1, a2, c1, c2;
          cin >> a1 >> a2 >> c1 >> c2;
          add(2 * a1 + c1, 2 * a2 + 1 - c2);
          // For the i-th couple, we use 2i+1 to represent the husband and 2i to represent the wife.
          add(2 * a2 + c2, 2 * a1 + 1 - c1);
        }
        if (solve())
          cout << "YES\n";
        else
          cout << "NO\n";
      }
      return 0;
    }
    ```

### Example 2

???+ example "[2018-2019 ACM-ICPC Asia Seoul Regional K TV Show Game](https://codeforces.com/gym/101987/problem/K)"
    There are $k$ lamps, each of which is either red or blue, but their initial colors are unknown. There are $n$ people, each of whom chooses three lamps and guesses their colors. A person wins a prize if they guess the colors of at least two lamps correctly. Determine whether there exists a coloring scheme for the lamps such that everyone can win a prize, and if so, output a coloring scheme for the lamps.

According to [Wu Yu - "Solving 2-SAT Problems via Symmetry"](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2003%E8%AE%BA%E6%96%87%E9%9B%86/%E4%BC%8D%E6%98%B1--%E7%94%B1%E5%AF%B9%E7%A7%B0%E6%80%A7%E8%A7%A32-SAT%E9%97%AE%E9%A2%98/%E4%BC%8D%E6%98%B1.ppt), we can deduce: to output a feasible solution to a 2-SAT problem, we only need to select and delete bottom-up on the DAG obtained after Tarjan condensation.

In specific implementations, we can construct the reverse graph of the DAG and then perform a topological sort on the reverse graph; alternatively, we can rely on the property that after Tarjan condensation, the smaller the component ID, the closer the node is to the leaf nodes, thus prioritizing nodes with smaller component IDs.

The code for the second implementation method is given below.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 1e4 + 5;
    constexpr int MAXK = 5005;

    int n, k;
    int id[MAXN][5];
    char s[MAXN][5][5], ans[MAXK];
    bool vis[MAXN];

    struct Edge {
      int v, nxt;
    } e[MAXN * 100];

    int head[MAXN], tot = 1;

    void addedge(int u, int v) {
      e[tot].v = v;
      e[tot].nxt = head[u];
      head[u] = tot++;
    }

    int dfn[MAXN], low[MAXN], color[MAXN], stk[MAXN], ins[MAXN], top, dfs_clock, c;

    void tarjan(int x) {  // Tarjan's algorithm for strongly connected components
      stk[++top] = x;
      ins[x] = 1;
      dfn[x] = low[x] = ++dfs_clock;
      for (int i = head[x]; i; i = e[i].nxt) {
        int v = e[i].v;
        if (!dfn[v]) {
          tarjan(v);
          low[x] = min(low[x], low[v]);
        } else if (ins[v])
          low[x] = min(low[x], dfn[v]);
      }
      if (dfn[x] == low[x]) {
        c++;
        do {
          color[stk[top]] = c;
          ins[stk[top]] = 0;
        } while (stk[top--] != x);
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> k >> n;
      for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= 3; j++) cin >> id[i][j] >> s[i][j];

        for (int j = 1; j <= 3; j++) {
          for (int k = 1; k <= 3; k++) {
            if (j == k) continue;
            int u = 2 * id[i][j] - (s[i][j][0] == 'B');
            int v = 2 * id[i][k] - (s[i][k][0] == 'R');
            addedge(u, v);
          }
        }
      }

      for (int i = 1; i <= 2 * k; i++)
        if (!dfn[i]) tarjan(i);

      for (int i = 1; i <= 2 * k; i += 2)
        if (color[i] == color[i + 1]) {
          cout << "-1\n";
          return 0;
        }

      for (int i = 1; i <= 2 * k; i += 2) {
        int f1 = color[i], f2 = color[i + 1];
        if (vis[f1]) {
          ans[(i + 1) >> 1] = 'R';
          continue;
        }
        if (vis[f2]) {
          ans[(i + 1) >> 1] = 'B';
          continue;
        }
        if (f1 < f2) {
          vis[f1] = true;
          ans[(i + 1) >> 1] = 'R';
        } else {
          vis[f2] = true;
          ans[(i + 1) >> 1] = 'B';
        }
      }
      ans[k + 1] = 0;
      cout << (ans + 1) << '\n';
      return 0;
    }
    ```

## Practice Problems

-   [Luogu P5782 Peace Committee](https://www.luogu.com.cn/problem/P5782)
-   [POJ3683 Priest John's Busiest Day](http://poj.org/problem?id=3683)
