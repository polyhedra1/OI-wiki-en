## Definition

Iterative deepening is a depth-first search that **limits the search depth at each step**.

## Explanation

The essence of iterative deepening search is still depth-first search, but it carries a depth parameter $d$ during the search. When $d$ reaches the preset depth limit, it returns. It is generally used to find optimal solutions. If no valid solution is found in one search, the preset depth is incremented by one, and the search restarts from the root.

Since the goal is to find an optimal solution, why not use BFS? We know that BFS is based on a queue, and the space complexity of the queue is very large. When there are many states or a single state is relatively large, BFS using a queue shows its disadvantage. In fact, iterative deepening is similar to a BFS implemented via DFS, and its space complexity is relatively small.

When the search tree has many branches, the search complexity experiences an exponential explosion with each additional layer. In this case, the complexity of repeatedly searching the previous layers can be almost neglected. Therefore, iterative deepening can be approximately viewed as BFS.

## Algorithm

First, set a small depth as a global variable and perform DFS. Each time DFS is entered, the current depth is incremented by one, and it returns when $d$ exceeds the preset depth limit $\textit{limit}$. If an answer is found during the search, it can backtrack, and the path can be recorded during backtracking. If no answer is found, it returns to the function entry, increases the preset depth, and continues searching.

???+ note "Implementation (Pseudocode)"
    ```text
    IDDFS(u,d)
        if d>limit
            return
        else
            for each edge (u,v)
                IDDFS(v,d+1)
    return
    ```

## Notes

In most problems, breadth-first search is still quite convenient and easy to handle state duplication. When breadth-first search is found to be inefficient in terms of space, and the problem requires finding an optimal solution, iterative deepening should be considered.
