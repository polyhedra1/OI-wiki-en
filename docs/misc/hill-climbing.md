## Overview

Hill Climbing is a local search optimization method. It uses heuristic approaches as an improvement over depth-first search, utilizing feedback information to guide the decision-making process for generating solutions.

Intuitively, when the optimal solution cannot be reached directly, but we can determine which of two solutions is better, we generate a new potential solution based on certain feedback information.

Therefore, the hill climbing algorithm always searches for a new solution in the neighborhood of the currently found optimal solution $x$. If this new solution $x'$ is better, we transition to $x'$ and keep it; otherwise, we stay at $x$.

This algorithm is obviously viable for unimodal functions.

Q: Since we already know it's a unimodal function, why not use ternary search?

A: The advantage of hill climbing is that when you do not know how to write the exact solution (commonly seen in wicked computational geometry and wicked mathematics problems), or when the state space has many dimensions making it difficult to write a divide-and-conquer approach (Example 2 could actually be solved using binary search for a legitimate exact solution), you can obtain the optimal solution through brute-force calculations.

However, for most functions that need to be solved, hill climbing easily gets trapped in a local optimum. As shown in the figure below (the optimal solution is $\color{green}{\Uparrow}$, while the local optimum that hill climbing might find is $\color{red}{\Downarrow}$):

![](./images/hill-climbing.svg)

## Implementation Details

The hill climbing algorithm generally introduces a temperature parameter (similar to Simulated Annealing). Analytically speaking, hill climbing is like a drunk rabbit jumping around on a mountain. It always jumps towards what it perceives to be a higher place (which is often just an inaccurate trend). Obviously, it might occasionally jump all the way to the peak, or overshoot and tumble down the opposite side. But that's fine; after tumbling over, the rabbit will jump back. Obviously, this process is useless—the rabbit will never find a way out. Therefore, during this process, the rabbit calms down, becoming more cautious with each jump and jumping a little less, so as to reach a suitable optimal point.

The process of the rabbit gradually sobering up is the cooling process, meaning the temperature parameter continuously decreases during the climb.

Regarding cooling: The cooling parameter is a constant slightly less than $1$, generally chosen within $[0.985, 0.999]$.

## Example Problems

???+ example "[JSOI 2008] Spherical Space Generator](https://www.luogu.com.cn/problem/P4035)"
    Given $n+1$ points in an $n$-dimensional space, known to lie on the same $n$-dimensional sphere, find the center of the sphere. $n \leq 10$, and the absolute values of the coordinates do not exceed $20000$.
    
    ??? note "Solution"
        This is a clear unimodal function and can be solved using hill climbing. The algorithm flow for this problem is:
        
        1. Initialize the sphere's center to the centroid of all given points (i.e., each of its dimensional coordinates is the average of the corresponding dimensional coordinates of all given points) to reduce the search space.
        2. For the current center, compute the average Euclidean distance from each given point to this center.
        3. Iterate through all given points. Record a displacement vector $\textit{cans}$ (recorded separately for each dimension). For each point, if its Euclidean distance is greater than the average, add the difference to the displacement vector; otherwise, subtract it. In fact, we don't even need to check this condition; as long as we don't consider absolute values, we can calculate it directly using coordinates. This process can be vividly visualized as a new sphere center being pushed around in space: when it encounters a point that is too far, it pulls slightly towards the point; when it encounters a point that is too close, it pushes slightly away from the point.
        4. Multiply our recorded $\textit{cans}$ by the temperature, update the sphere center, and return to step 2.
        5. Terminate when the temperature falls below a given threshold.
        
        Therefore, when updating the center, we do not directly add the displacement vector, but rather add the product of the displacement vector and the temperature.
        
        Not every hill climbing problem can be solved explicitly using temperature; this is just an example.
    
    ??? note "Reference Code"
        ```cpp
        #include <cmath>
        #include <iomanip>
        #include <iostream>
        using namespace std;
        double ans[10001], cans[100001], dis[10001], tot, f[1001][1001];
        int n;
        
        void check() {
          tot = 0;
          for (int i = 1; i <= n + 1; i++) {
            dis[i] = 0;
            cans[i] = 0;
            for (int j = 1; j <= n; j++)
              dis[i] += (f[i][j] - ans[j]) * (f[i][j] - ans[j]);
            dis[i] = sqrt(dis[i]);  // Euclidean distance
            tot += dis[i];
          }
          tot /= (n + 1);  // average
          for (int i = 1; i <= n + 1; i++)
            for (int j = 1; j <= n; j++)
              cans[j] += (dis[i] - tot) * (f[i][j] - ans[j]) /
                         tot;  // Update the modification value for each dimension, Euclidean distance difference * difference contribution
        }
        
        int main() {
          cin >> n;
          for (int i = 1; i <= n + 1; i++)
            for (int j = 1; j <= n; j++) {
              cin >> f[i][j];
              ans[j] += f[i][j];
            }
          for (int i = 1; i <= n; i++) ans[i] /= (n + 1);      // Initialize
          for (double t = 10001; t >= 0.0001; t *= 0.99995) {  // Continuously cool down
            check();
            for (int i = 1; i <= n; i++) ans[i] += cans[i] * t;  // Modify
          }
          cout << fixed << setprecision(3);
          for (int i = 1; i <= n; i++) cout << ans[i] << ' ';
        }
        ```

???+ example "[BZOJ 3680] Beat XXX](https://hydro.ac/p/bzoj-P3680)"
    Find the weighted generalized Fermat point for $n$ points.
    
    ??? note "Solution"
        The framework is similar, incorporating some physics principles.
    
    ??? note "Reference Code"
        ```cpp
        #include <cmath>
        #include <iomanip>
        #include <iostream>
        constexpr int N = 10005;
        int n, x[N], y[N], w[N];
        double ansx, ansy;
        
        void hillclimb() {
          double t = 1000;
          while (t > 1e-8) {
            double nowx = 0, nowy = 0;
            for (int i = 1; i <= n; ++i) {
              double dx = x[i] - ansx, dy = y[i] - ansy;
              double dis = sqrt(dx * dx + dy * dy);
              if (dis == 0) continue;  // Points coincident with the current position produce no pulling force
              nowx += (x[i] - ansx) * w[i] / dis;
              nowy += (y[i] - ansy) * w[i] / dis;
            }
            ansx += nowx * t, ansy += nowy * t;
            if (t > 0.5)
              t *= 0.5;
            else
              t *= 0.97;
          }
        }
        
        int main() {
          std::cin.tie(nullptr)->sync_with_stdio(false);
          std::cin >> n;
          for (int i = 1; i <= n; ++i) {
            std::cin >> x[i] >> y[i] >> w[i];
            ansx += x[i], ansy += y[i];
          }
          ansx /= n, ansy /= n;
          hillclimb();
          std::cout << std::fixed << std::setprecision(3) << ansx << ' ' << ansy
                    << '\n';
          return 0;
        }
        ```

## Optimizations

It is easy to think of running hill climbing multiple times to obtain better answers as much as possible. Methods include modifying the initial state / modifying the cooling parameter / modifying the initial temperature, and then maintaining a global optimum to record the answer. After each hill climbing run, update the global optimum.

The potential issue with this approach is Time Limit Exceeded (TLE). During an official contest, please manually generate large test data to tune your parameters.

## Disadvantages

In fact, the disadvantages of the hill climbing algorithm have already been mentioned above: it is prone to getting stuck in a local optimum. When the objective function is not a unimodal function, this disadvantage is fatal. Therefore, we need to introduce [**Simulated Annealing**](./simulated-annealing.md).
