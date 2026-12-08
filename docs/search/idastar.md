Prerequisite Knowledge: [A\* Algorithm](./astar.md), [Iterative Deepening Search](./iterative.md)

This page will briefly introduce the IDA\* algorithm. IDA\* is essentially the A\* algorithm implemented using iterative deepening search.

## Overview

The IDA\* algorithm is a variant of iterative deepening search. While iterative deepening search limits the search depth in each DFS, IDA\* limits the path cost of a single DFS.

In an iteration, the algorithm starts a DFS from the starting node $s$, records the actual cost $g(x)$ to reach the current node $x$, and uses the estimated minimum cost $h(x)$ to the destination for pruning. If the estimated total cost to reach the destination via the current path

$$
f(x) = g(x) + h(x)
$$

exceeds the threshold $C$, the search along this branch is stopped.

The threshold $C$ is updated dynamically between iterations. The initial threshold is set to the estimated total cost of the starting node, $h(s)$. In an iteration, whenever the search stops due to exceeding the threshold, we record the minimum estimated total cost among all unvisited successor nodes. After the iteration ends, the threshold is updated to this minimum value, and the next round of search continues.

## Properties

Since it uses the same pruning strategy as the A\* algorithm, discussions on the properties of the A\* algorithm also apply to the IDA\* algorithm.

Compared with the A\* algorithm, the IDA\* algorithm has the following advantages:

-   No need for duplicate checking (visited sets) or sorting, which facilitates deep pruning.
-   Reduced space requirements. Each iteration is a depth-first search, but with a limit on the path cost in the search; using DFS helps reduce memory consumption.

At the same time, it also has disadvantages:

-   Repeated search. Even if two consecutive searches differ only slightly, each relaxation of the constraint requires restarting the search from the beginning.

## Implementation

Let $h$ be a suitable heuristic function, and $s$ be the starting node of the search. The complete algorithm workflow is roughly as follows:

$$
\begin{array}{l}
\textbf{Algorithm. }\textrm{IdaStar}():\\
\textbf{Output. }\text{The shortest path, }\textit{path}\text{, and its cost, }C\text{, if a path exists,}\\
\quad \text{and }\textrm{NOT}\_\textrm{FOUND}\text{, otherwise.}\\
\textbf{Method.}\\
\begin{array}{ll}
1  & C \gets h(s) \\
2  & path \gets [s] \\
3  & \textbf{while }\text{true}\\
4  & \quad t \gets \textrm{Search}(\textit{path},0,C)\\
5  & \quad \textbf{if } t=\text{FOUND}\textbf{ then return }(\textit{path},C) \\
6  & \quad \textbf{if } t=\infty\textbf{ then return }\textrm{NOT}\_\textrm{FOUND} \\
7  & \quad C \gets t
\end{array}\\
\\
\textbf{Sub-Algorithm. }\textrm{Search}(\textit{path},g,C):\\
\textbf{Input. }\text{The current path, }\textit{path}\text{, its cost, }g\text{, and search limit }C.\\
\textbf{Output. }\text{FOUND, if the target node has been reached; }\infty\text{, if all}\\
\quad \text{reachable nodes have been explored; otherwise, the minimum}\\
\quad \text{total cost, }t\text{, among nodes not yet explored.}\\
\textbf{Method.}\\
\begin{array}{ll}
1  & \textit{node} \gets \text{the last element in }\textit{path}\\
2  & f \gets g + h(\textit{node}) \\
3  & \textbf{if } f > C \textbf{ then return } f \\
4  & \textbf{if }\textit{node}\text{ is the target }\textbf{then return }\text{FOUND}\\
5  & \textit{min} \gets \infty \\
6  & \textbf{for }\text{each }\textit{child}\text{ of }\textit{node }\textbf{do}\\
7  & \quad \textbf{if }\textit{child}\text{ not in }\textit{path}\textbf{ then}\\
8  & \quad \quad \text{append }\textit{child}\text{ to }\textit{path}\\
9  & \quad \quad t \gets \text{Search}(\textit{path}, g + \text{Cost}(\textit{node},\textit{child}), C)\\
10 & \quad \quad \textbf{if }t = \text{FOUND}\textbf{ then return }\text{FOUND}\\
11 & \quad \quad \textbf{if }t < \textit{min}\textbf{ then }\textit{min}\gets t\\
12 & \quad \quad \text{remove the last element of }\textit{path}\\
13 & \textbf{return }\textit{min}
\end{array}
\end{array}
$$

## Example Problems

???+ example "[Egyptian Fractions](https://www.luogu.com.cn/problem/P1763)"
    In ancient Egypt, people used sums of distinct unit fractions (i.e., $1/a$, $a\in\mathbf{N}_+$) to represent all rational numbers. For example, $\dfrac{2}{3}=\dfrac{1}{2}+\dfrac{1}{6}$, but $\dfrac{2}{3}=\dfrac{1}{3}+\dfrac{1}{3}$ is not allowed because duplicate unit fractions are forbidden among the addends.
    
    For a given fraction $\dfrac{a}{b}$, there are many ways to represent it. The rules are: among different representations of the same fraction, one with fewer addends is better than one with more; if the number of addends is the same, the larger the smallest fraction, the better. For example, $\dfrac{19}{45}=\dfrac{1}{5}+\dfrac{1}{6}+\dfrac{1}{18}$ is the optimal solution.
    
    Given integers $a, b$ ($0<a<b<1000$), write a program to calculate the optimal expression.
    
    ??? note "Solution"
        This problem can theoretically be solved using backtracking, but the solution tree would be "terrifying" — not only does the depth have no obvious upper bound, but the choice of addends is theoretically infinite. In other words, if breadth-first search is used, not even a single level can be fully expanded because each level is infinitely large.
        
        The solution is to use iterative deepening search: enumerate the depth upper bound $C$ from small to large, and in each search, only consider nodes whose depth does not exceed $C$. Thus, as long as the depth of the solution is finite, it is guaranteed to be found within a finite amount of time.
        
        The depth upper bound $C$ can also be used for pruning. Expanding in order of increasing denominators, if at the $i$-th layer, the sum of the first $i$ fractions is $\dfrac{c}{d}$, and the $i$-th fraction is $\dfrac{1}{e}$, then at least
        
        $$
        h = \left(\dfrac{a}{b}-\dfrac{c}{d}\right)/\left(\dfrac{1}{e+1}\right)
        $$
        
        more fractions are needed to reach the target sum $\dfrac{a}{b}$. For example, currently searching $\dfrac{19}{45}=\dfrac{1}{5}+\dfrac{1}{100}+\cdots$, the subsequent fractions can each be at most $\dfrac{1}{101}$, and at least $\left({\dfrac{19}{45}-\dfrac{1}{5}}\right)/\left({\dfrac{1}{101}}\right)=23$ terms are needed to reach $\dfrac{19}{45}$. Therefore, the first $22$ iterations would not consider this subtree at all. The key here is: we can estimate at least how many steps are still needed to reach a solution.
        
        Note that the word "at least" is used here to indicate that the estimation is "optimistic." Like the A\* algorithm, a good heuristic function must be "optimistic," meaning it must not overestimate the actual cost. Replacing the depth limit $g \le C$ in iterative deepening search with the stricter limit $g + h \le C$ yields the IDA\* algorithm discussed in this article. Because the path cost in this article is simply its length, the IDA\* algorithm similarly limits the path length, but with the addition of an estimate for the remaining steps. In more general problems, depending on the specific cost to be minimized, other heuristic functions can be designed.
        
        In the implementation, further pruning optimizations are applied to the IDA\* algorithm:
        
        1.  When expanding nodes, the next denominator to consider must be at least $\left(\dfrac{a}{b}-\dfrac{c}{d}\right)^{-1}$, which can be used to improve the starting point for enumerating $e$.
        2.  The path cost constraint of IDA\* can be transformed into
        
            $$
            e \le \left(\dfrac{a}{b}-\dfrac{c}{d}\right)^{-1}(C-g) - 1.
            $$
        
            Therefore, there is no need to enumerate all subsequent denominators and check them one by one; we only need to enumerate up to this upper bound.
        3.  When searching for the last two fractions, directly use quadratic equations to calculate feasibility rather than continuing the search. Specifically, to find $e<x<y\le E_\text{max}$ such that
        
            $$
            \dfrac{1}{x} + \dfrac{1}{y} = \dfrac{p}{q} := \dfrac{a}{b}-\dfrac{c}{d},
            $$
        
            We only need to solve the system of simultaneous equations
        
            $$
            \begin{cases}
            x + y = kp,\\
            xy = kq
            \end{cases}
            $$
        
            where $k\in\mathbf N_+$. From the theory of quadratic equations, the system has two distinct real roots when
        
            $$
            \Delta = k^2p^2-4kq > 0 \iff k > \dfrac{4q}{p^2}
            $$
        
            given by
        
            $$
            x = \dfrac{kp - \sqrt{\Delta}}{2},~ y = \dfrac{kp + \sqrt{\Delta}}{2}.
            $$
        
            Therefore, we can directly enumerate all feasible $k$ and determine whether such a set of integer solutions exists. When enumerating $k$, the upper bound is checked via $y < E_\text{max}$.
        4.  Every time a set of answers is obtained, adjust the denominator upper bound $M_e$ to the maximum denominator in the current answer minus one.
        
        Additionally, in the implementation, the values of $\dfrac{a}{b}-\dfrac{c}{d}$ and $C-g$ are recorded directly. The numerator and denominator of the former are stored in variables `a` and `b` respectively, while the latter is stored as variable `d`.
    
    ??? note "Reference Code"
        ```cpp
        #include <cmath>
        #include <iostream>
        #include <numeric>
        #include <vector>
        
        int max_e = 1e7;
        std::vector<int> ans;
        std::vector<int> current;
        
        long long gcd(long long x, long long y) { return y ? gcd(y, x % y) : x; }
        
        bool dfs(int d, long long a, long long b, int e) {
          long long _gcd = gcd(a, b);
          a /= _gcd;
          b /= _gcd;
        
          bool solved = false;
          if (d == 2) {
            for (int k = 4 * b / (a * a) + 1;; ++k) {
              long long delta = a * a * k * k - 4 * b * k;
              long long t = std::sqrt(delta + 0.5l);
              long long x = (a * k - t) / 2;
              long long y = (a * k + t) / 2;
              if (y > max_e) break;
              if (x <= e) continue;
              if (!t || t * t != delta || (a * k - t) % 2 != 0) continue;
              ans = current;
              ans.push_back(x);
              ans.push_back(y);
              max_e = y - 1;
              solved = true;
            }
          } else {
            int e1 = std::max(e + 1, int((b + a - 1) / a));
            for (; e1 <= d * b / a && e1 <= max_e; e1++) {
              current.push_back(e1);
              // a/b - 1/e
              solved |= dfs(d - 1, a * e1 - b, b * e1, e1);
              current.pop_back();
            }
          }
          return solved;
        }
        
        int solve(int a, int b) {
          if (b % a == 0) {
            ans.push_back(b / a);
            return 1;
          }
          for (int lim = 2; lim <= 100; lim++)
            if (dfs(lim, a, b, 1)) return lim;
          return -1;
        }
        
        int main() {
          int a, b;
          std::cin >> a >> b;
          solve(a, b);
          for (auto x : ans) std::cout << x << ' ';
          std::cout << std::endl;
          return 0;
        }
        ```

## Practice Problems

-   [UVa1343 The Rotation Game](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=4089)
