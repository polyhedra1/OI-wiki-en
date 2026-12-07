author: CBW2007, ChungZH, Marcythm, abc1763613206, Ir1d

## Introduction

DFS (Depth-First Search) is a common algorithm. Most problems can be solved using DFS, but in most cases, this is merely a score-hacking method, and pure brute-force DFS is rarely the optimal solution for a problem, because the time complexity of DFS is exceptionally high. (Those who haven't learned DFS should study it first.)

Since it rarely serves as the optimal solution, let's use it to hack as many points as possible. This article will introduce some practical optimization algorithms (commonly known as "pruning").

Let's start with a standard DFS template, which subsequent templates will be based upon.

```cpp
int ans = WORST_CASE, now;  // now is the current answer

void dfs(state) {
  if (reached destination) ans = best(ans, now);
  for (each possible transition)
    if (feasible) {
      apply transition;
      dfs(smaller_state);
      undo transition;
    }
}
```

Here, `ans` can be a record of the solution. Selecting the optimal solution from the current solution and existing solutions then turns into outputting the solution.

## Pruning Methods

The three most commonly used pruning techniques are memoized search, optimal pruning, and feasibility pruning.

### Memoized Search

Because in a search, identical incoming parameters often yield identical solutions, we can use an array to remember them. See [Memoized Search](../dp/memo.md) for details.

**Template:**

```cpp
int g[MAXN];  // define memoization array
int ans = WORST_CASE, now;

void dfs(state) {
  if (g[state] != INVALID) return;  // or record the solution, depending on the situation
  if (reached destination) ans = best(ans, now);  // output the solution, depending on the situation
  for (each possible transition)
    if (feasible) {
      apply transition;
      dfs(smaller_state);
      undo transition;
    }
}

int main() {
  // ...
  memset(g, INVALID, sizeof(g));  // initialize memoization array
  // ...
}
```

### Optimal Pruning

Another reason for slow execution during searches is continuing to search even when the current solution is already worse than the existing optimal solution. We simply need to check whether the current solution is already worse than the best one found so far.

**Template:**

```cpp
int ans = WORST_CASE, now;

void dfs(state) {
  if (now is worse than ans) return;
  if (reached destination) ans = best(ans, now);
  for (each possible transition)
    if (feasible) {
      apply transition;
      dfs(smaller_state);
      undo transition;
    }
}
```

### Feasibility Pruning

Continuing to search when the current solution is already invalid is also a cause of slow execution.

**Template:**

```cpp
int ans = WORST_CASE, now;

void dfs(state) {
  if (current solution is invalid) return;
  if (reached destination) ans = best(ans, now);
  for (each possible transition)
    if (feasible) {
      apply transition;
      dfs(smaller_state);
      undo transition;
    }
}
```

## Pruning Strategies

There are many pruning strategies, and most require specific analysis based on the problem at hand. Here are a few common pruning strategies:

-   Extreme Value Method: Consider the most extreme (ideal) case. If even the most extreme case cannot be satisfied, then the actual search result will certainly not be any better.

-   Adjustment Method: Prune redundant subtrees and subtrees that are obviously not promising by comparing subtrees.

-   Mathematical Methods: For example, using connected components in graph theory, analyzing modular equations in number theory, or using inequality bounds to estimate lower bounds.

## Example Problems

???+ note "Job Assignment Problem"
    There are $n$ ($1 \leq n \leq 15$) jobs to be assigned to $n$ people, with each person completing one job. The time taken by the $i$-th person to complete the $k$-th job is a positive integer $t_{i,k}$ ($1 \leq t_{i,k} \leq 10^4$), where $1 \leq i, k \leq n$. Determine an assignment scheme such that the total time required to complete these $n$ jobs is minimized.

Since everyone must be assigned a job, we can set up a 2D array `time[i][j]` to represent the time spent by the $i$-th person on the $j$-th job. We use a loop starting from the 1st person to assign jobs until everyone is assigned one. When assigning a job to the $i$-th person, we loop through each job to check if it has already been assigned. If not, it is assigned to the $i$-th person; otherwise, we check the next job. We can use a 1D array `is_working[j]` to indicate whether the $j$-th job has been assigned (`0` if unassigned, `1` otherwise). Using backtracking, after the loop for a worker finishes, we return to the previous worker, cancel their currently assigned job, and try the next job until a valid assignment is found. By backtracking all the way back to the 1st worker this way, we can obtain all feasible solutions.

Checking job assignments is essentially ensuring that for a feasible solution, the first-dimension indices and second-dimension indices of the 2D array are all distinct. Since we want to find the minimum total time to complete these $n$ jobs (i.e., the feasible solution with the minimum total time), we need to define a global variable `cost_time_total_min` to represent the minimum total time found so far. Initially, `cost_time_total_min` is set to the sum of `time[i][i]`, which is the sum of the diagonal job times. When all people have been assigned jobs, we compare `count` with `cost_time_total_min`. If `count` is smaller than `cost_time_total_min`, it means we have found a better solution, so we assign `count` to `cost_time_total_min`.

However, considering algorithm efficiency, there is a pruning optimization we can perform: during the calculation of the partial cost variable `count`, if we determine that `count` is already greater than `cost_time_total_min`, there is no need to continue searching further down, because the resulting solution at that point will inevitably not be optimal.

??? note "Reference Code"
    ```cpp
    #include <iostream>
    constexpr int N = 16;
    int is_working[N] = {0};  // whether a task is assigned
    int tm[N][N];             // time required to complete a task
    int cost_time_total_min;  // minimum total time to complete n tasks

    // i represents the person index, count represents the total work cost
    void work(int i, int count, int n) {
      // if i exceeds the maximum assignable tasks, assignment is complete, and count is less than the original
      // cost_time_total_min, update the value of cost_time_total_min
      if (i > n && count < cost_time_total_min) {
        cost_time_total_min = count;
        return;
      }
      // backtracking concept
      if (count < cost_time_total_min) {
        // j represents the task index
        for (int j = 1; j <= n; j++) {
          // if the task is not assigned, is_working = 0
          if (is_working[j] == 0) {
            // assign the task, is_working = 1
            is_working[j] = 1;
            // hand the task over to the (i + 1)-th person
            work(i + 1, count + tm[i][j], n);
            // after a round of iteration, return to the previous person and reassign this task
            // reset is_working[j] to 0
            is_working[j] = 0;
          }
        }
      }
    }

    using std::cin;
    using std::cout;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int n;
      cin >> n;
      for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
          cin >> tm[i][j];
        }
        cost_time_total_min += tm[i][i];
      }
      work(1, 0, n);
      cout << cost_time_total_min << '\n';
      return 0;
    }
    ```
