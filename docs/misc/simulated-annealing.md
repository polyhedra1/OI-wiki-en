## Introduction

Simulated Annealing is a randomized algorithm. When the number of solutions to a problem is extremely large (even infinite) and the objective function is not unimodal, we often use simulated annealing to find a solution.

## Explanation

Based on the process of the [Hill Climbing Algorithm](./hill-climbing.md), we find that for a non-optimal solution near the current optimal solution, hill climbing simply discards it. However, in many cases, we need to accept such non-optimal solutions in order to jump out of local optima. This is precisely the simulated annealing algorithm.

??? note "What is Annealing? (Selected from [Baidu Encyclopedia](https://baike.baidu.com/item/%E9%80%80%E7%81%AB/1039313))"
    Annealing is a metal heat treatment process that involves slowly heating a metal to a certain temperature, holding it for a sufficient time, and then cooling it at a suitable rate. Its purpose is to reduce hardness and improve machinability; eliminate residual stresses, stabilize dimensions, and reduce the tendency toward deformation and cracking; and refine grain size, adjust microstructure, and eliminate structural defects. To be precise, annealing is a heat treatment process applied to materials, including both metallic and non-metallic materials. Furthermore, the purpose of annealing new materials has both similarities and differences compared to traditional metal annealing.

Because the rules of annealing introduce more randomized factors, the probability of obtaining the global optimal solution is greatly increased. Therefore, we can simulate this process, treating the objective function as the energy function.

### Process

To summarize in one sentence: if the new state yields a better solution, update the answer; otherwise, accept the new state with a certain probability.

We define the current temperature as $T$, and the difference in energy (value) between the new state $S'$ and the known state $S$ (where the new state is randomly generated from the known state) as $\Delta E$ ($\Delta E\geqslant 0$). Then the probability of state transition (updating the optimal solution) is:

$$
P(\Delta E)=
\begin{cases}
1,                              & S' \text{ is better than } S,\\
\mathrm{e}^\frac{-\Delta E}{T}, & \text{otherwise}.
\end{cases}
$$

**Note**: To make the obtained solution of higher quality, after the simulated annealing process finishes, we sometimes perform multiple random state explorations near the obtained solution at the current temperature, attempting to find an even better solution (the process is similar to simulated annealing).

### How to Anneal (Cooling Down)

There are three parameters in simulated annealing: the initial temperature $T_0$, the cooling rate $d$, and the stopping temperature $T_k$. Here, $T_0$ is a relatively large number, $d$ is a number very close to $1$ but less than $1$, and $T_k$ is a positive number close to $0$.

First, set the temperature $T = T_0$, then try a state transition according to the steps above, and then update $T = d \cdot T$. When $T < T_k$, the simulated annealing process terminates, and the current optimal solution is taken as the final best solution.

Note that to make the solution more precise, we usually do not just take the final state's solution as the answer, but instead maintain the best value among all encountered solutions throughout the annealing process.

Here is an image cited from [Simulated annealing - Wikipedia](https://en.wikipedia.org/wiki/Simulated_annealing) (as the temperature decreases, the jumps become less random, and the optimal solution becomes more stable).

![](./images/simulated-annealing.gif)

## Implementation

The code here uses [BZOJ 3680: Beating XXX](https://hydro.ac/p/bzoj-P3680) (finding the weighted generalized Fermat point of $n$ points) as an example.

```cpp
#include <cmath>
#include <cstdlib>
#include <ctime>
#include <iomanip>
#include <iostream>

constexpr int N = 10005;
int n, x[N], y[N], w[N];
double ansx, ansy, dis;

double Rand() { return (double)rand() / RAND_MAX; }

double calc(double xx, double yy) {
  double res = 0;
  for (int i = 1; i <= n; ++i) {
    double dx = x[i] - xx, dy = y[i] - yy;
    res += sqrt(dx * dx + dy * dy) * w[i];
  }
  if (res < dis) dis = res, ansx = xx, ansy = yy;
  return res;
}

void simulateAnneal() {
  double t = 100000;
  double nowx = ansx, nowy = ansy;
  while (t > 0.001) {
    double nxtx = nowx + t * (Rand() * 2 - 1);
    double nxty = nowy + t * (Rand() * 2 - 1);
    double delta = calc(nxtx, nxty) - calc(nowx, nowy);
    if (exp(-delta / t) > Rand()) nowx = nxtx, nowy = nxty;
    t *= 0.97;
  }
  for (int i = 1; i <= 1000; ++i) {
    double nxtx = ansx + t * (Rand() * 2 - 1);
    double nxty = ansy + t * (Rand() * 2 - 1);
    calc(nxtx, nxty);
  }
}

int main() {
  std::cin.tie(nullptr)->sync_with_stdio(false);
  srand(0);  // Note that in actual use, a fixed random seed should not be used.
  std::cin >> n;
  for (int i = 1; i <= n; ++i) {
    std::cin >> x[i] >> y[i] >> w[i];
    ansx += x[i], ansy += y[i];
  }
  ansx /= n, ansy /= n, dis = calc(ansx, ansy);
  simulateAnneal();
  std::cout << std::fixed << std::setprecision(3) << ansx << ' ' << ansy
            << '\n';
  return 0;
}
```

## Some Tips

### Partitioned Simulated Annealing

Sometimes a function has many peaks, making it difficult for standard simulated annealing to find the global optimum.

In such cases, the entire domain can be divided into several segments, running simulated annealing on each segment, and finally taking the best solution among them.

### Time Capping

There is a `clock()` function that returns the elapsed execution time of the program.

You can replace `simulateAnneal();` in the main program with `while ((double)clock()/CLOCKS_PER_SEC < MAX_TIME) simulateAnneal();`. This will continuously run simulated annealing until the elapsed time is about to exceed the time limit.

Here, `MAX_TIME` is a custom-defined number slightly less than the time limit (in seconds).

## Practice Problems

-   [BZOJ 3680: Beating XXX](https://hydro.ac/p/bzoj-P3680)
-   [JSOI 2016: Bomb Attack](https://loj.ac/problem/2076)
-   [HAOI 2006: Equalizing Data](https://www.luogu.com.cn/problem/P2503)
