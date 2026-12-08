This page will briefly introduce heuristic search and its usage.

## Definition

Heuristic search is a search algorithm that incorporates a heuristic function on top of standard search algorithms.

The heuristic function evaluates each branch of the search based on available information and selects branches accordingly. Simply put, heuristic search analyzes both taking and not taking a choice, and selects the better solution or prunes invalid branches.

## Example Problem

Since the concept is quite abstract, we will explain it using an example problem.

???+ note "[Luogu P1048 「NOIP2005 Popular Group」Herb Gathering](https://www.luogu.com.cn/problem/P1048)"
    Problem Description: There are $N$ types of items and a knapsack of capacity $W$. Each item has a weight $w_i$ and a value $v_i$. You need to choose a subset of items (each item can be chosen at most once) to put into the knapsack such that the total value is maximized and the total weight does not exceed the knapsack's capacity.
    
    ??? note "Solution"
        We can write an evaluation function $f$ to prune all invalid branches (i.e., prune a large number of useless branches where we do not take the item).
        
        The execution process of the evaluation function $f$ is as follows:
        
        When we take a herb, we check whether it exceeds the specified weight limit (feasibility pruning); when we do not take this herb, we check whether the total value of the remaining herbs + the current value is greater than the currently found optimal solution (optimality pruning).
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;
        constexpr int N = 105;
        int n, m, ans;
        
        struct Node {
          int a, b;  // a represents time, b represents value
          double f;
        } node[N];
        
        bool operator<(Node p, Node q) { return p.f > q.f; }
        
        int f(int t, int v) {  // Calculate the maximum value of remaining items at the current time
          int tot = 0;
          for (int i = 1; t + i <= n; i++)
            if (v >= node[t + i].a) {
              v -= node[t + i].a;
              tot += node[t + i].b;
            } else
              return (int)(tot + v * node[t + i].f);
          return tot;
        }
        
        void work(int t, int p, int v) {
          ans = max(ans, v);
          if (t > n) return;                         // Boundary condition: only n types of items
          if (f(t, p) + v > ans) work(t + 1, p, v);  // Optimality pruning
          if (node[t].a <= p) work(t + 1, p - node[t].a, v + node[t].b);  // Feasibility pruning
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> m >> n;
          for (int i = 1; i <= n; i++) {
            cin >> node[i].a >> node[i].b;
            node[i].f = 1.0 * node[i].b / node[i].a;  // f is the cost-effectiveness ratio
          }
          sort(node + 1, node + n + 1);  // Sort by cost-effectiveness ratio
          work(1, m, 0);
          cout << ans << '\n';
          return 0;
        }
        ```
