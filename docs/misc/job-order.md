You have $n$ tasks, and you are asked to find an execution order that minimizes the total cost. The time required for the $i$-th task is $t_i$, and if the $i$-th task waits for a time $t$, it incurs a cost of $f_i(t)$.

Formally, given $n$ functions $f_i$ and $n$ numbers $t_i$, find a permutation $p$ that minimizes

$$
F(p)=\sum_{i=1}^nf_{p_i}\left(\sum_{j=1}^{i-1}t_{p_j}\right)
$$

## Special Cost Functions

### Linear Cost Functions

First, consider the case where all functions are linear functions, i.e., $f_i(x) = c_ix + d_i$, where $c_i$ are non-negative integers. We can first sum up the constant terms and convert the functions to the form $f_i(x) = c_ix$.

Consider two permutations $p$ and $p'$, where $p'$ is obtained from $p$ by swapping the elements at the $i$-th and $(i+1)$-th positions. Then

$$
\begin{aligned}
F(p')-F(p)&=c_{p'_i}\sum_{j=1}^{i-1}t_{p'_j}+c_{p'_{i+1}}\sum_{j=1}^{i}t_{p'_j}
-\left(c_{p_i}\sum_{j=1}^{i-1}t_{p_j}+c_{p_{i+1}}\sum_{j=1}^{i}t_{p_j}\right)\\
&=c_{p_i}t_{p_{i+1}}-c_{p_{i+1}}t_{p_i}
\end{aligned}
$$

Thus, we can use a sorting strategy based on the condition: swap if $c_{p_i}t_{p_{i+1}}-c_{p_{i+1}}t_{p_i} < 0$. Rewriting this as $\dfrac{c_{p_i}}{t_{p_i}} < \dfrac{c_{p_{i+1}}}{t_{p_{i+1}}}$, it can be interpreted as sorting the permutation in descending order of $\dfrac{c_i}{t_i}$.

To solve this problem, our approach is to consider the change caused by a perturbation and greedily select the optimal solution.

### Exponential Cost Functions

Consider the cost functions of the form $f_i(x) = c_i\mathrm{e}^{ax}$, where $c_i \ge 0, a > 0$.

Following the previous idea, we consider the change in cost caused by swapping the $i$-th and $(i+1)$-th positions. The resulting algorithm sorts the permutation in ascending order of $\dfrac{1-\mathrm{e}^{at_i}}{c_i}$.

### Identical Monotonically Increasing Functions

Suppose all $f_i(x)$ are the same monotonically increasing function. Then, obviously, we just need to sort the permutation in ascending order of $t_i$.

## Livshits–Kladov Theorem

The Livshits–Kladov theorem holds if and only if the cost functions fall into one of the following three cases:

-   Linear functions: $f_i(t) = c_it + d_i$, where $c_i \ge 0$;
-   Exponential functions: $f_i(t) = c_i \mathrm{e}^{a t} + d_i$, where $c_i, a > 0$;
-   Identical monotonically increasing functions: $f_i(t) = \phi(t)$, where $\phi(t)$ is a monotonically increasing function.

The theorem is proved under the assumption that the cost functions are sufficiently smooth (having third derivatives). In these three cases, the optimal solution to the problem can be solved in $O(n\log n)$ time via simple sorting.

**This page is primarily translated from the blog post [Задача Джонсона с одним станком](http://e-maxx.ru/algo/johnson_problem_1) and its English translation [Scheduling jobs on one machine](https://cp-algorithms.com/schedules/schedule_one_machine.html). The copyright license of the Russian version is Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**
