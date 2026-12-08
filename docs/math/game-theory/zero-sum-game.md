Prerequisite: [Introduction to Game Theory](./intro.md)

This article discusses (two-player) [zero-sum games](./intro.md#zero-sumnon-zero-sum-games).

In a zero-sum game, the sum of the payoffs of the two players is always zero; one player's gain necessarily implies the other's loss. Zero-sum games can be viewed as a special case of constant-sum games. Conversely, any constant-sum game can be equivalently transformed into a zero-sum game by adding or subtracting a constant from one player's payoff, so it is sufficient to discuss zero-sum games.

In competitive programming, zero-sum games can generally be divided into two categories: sequential zero-sum games and simultaneous zero-sum games.

## Sequential Zero-Sum Games

In sequential zero-sum games, two players take turns moving until the game terminates.

In sequential zero-sum games, the payoff function of the players exhibits a recursive structure. Game states $S$ can be divided into three categories: terminal states $S_0$, states where player 1 moves $S_1$, and states where player 2 moves $S_2$. Suppose that at a terminal state $s \in S_0$, the payoff for player 1 is $v(s)$, and accordingly, the payoff for player 2 is $-v(s)$. Therefore, when it is player 2's turn, maximizing their own payoff is equivalent to minimizing player 1's payoff. Thus, assuming both sides adopt optimal strategies, the maximum payoff $V(s)$ that player 1 can obtain at state $s \in S$ satisfies the following recurrence relation:

$$
V(s) = \begin{cases}
v(s), & s \in S_0,\\
\max_{t\in s} V(t), & s\in S_1,\\
\min_{t\in s} V(t), & s\in S_2.
\end{cases}
$$

where $t \in s$ denotes that $t$ is a successor state of $s$. This is the [minimax principle](../../search/alpha-beta.md#minimax-algorithm).

When applying this algorithm to practical problems, the following specific methods are usually employed:

-   If the number of states involved in the game is small, implement this algorithm directly using brute force.

-   If the number of states is large and lacks special structure, consider [Alpha–Beta pruning](../../search/alpha-beta.md#alphabeta-pruning) in combination with other search pruning algorithms.

-   If a single state in the game is often a successor to multiple states, consider memoized search or other dynamic programming algorithms to avoid redundant searches.

-   If the final payoff of the game is the sum of payoffs from all actions taken before the end of the game, the modeling approach can be optimized. Specifically, suppose that when reaching a terminal state $s \in S_0$, the action sequences for players $i=1,2$ are $\{a^{(i)}_j\}_{j=1}^{k_i}$, and the payoff corresponding to action $a$ is $w(a)$. The payoff function for player 1 is

    $$
    v(s) = \sum_{j=1}^{k_1}w(a_j^{(1)}) - \sum_{j=1}^{k_2}w(a_j^{(2)}).
    $$

    Then, we can define $\tilde V(s)$ as the maximum difference between the payoff of the current player and the opponent in the game following state $s \in S$. For the initial state $s_0$ where player 1 moves first, $V(s_0)=\tilde V(s_0)$, so finding $\tilde V(\cdot)$ is sufficient to solve the original problem. For $\tilde V(\cdot)$, we have the following recurrence relation:

    $$
    \tilde V(s) = \begin{cases}
    0, & s \in S_0, \\
    \max_{t\in s} \{w(a_{s\to t}) - \tilde V(t)\}, & s\in S_1\cup S_2.
    \end{cases}
    $$

    where $a_{s\to t}$ denotes the action that transitions the state from $s$ to $t$; if there are multiple such actions, take the one with the highest payoff $w(a)$.

-   Impartial games are all sequential zero-sum games; one only needs to set the payoffs for the winner and loser as $+1$ and $-1$, respectively. In this case, the recurrence relation for the payoff function $V(\cdot)$ is essentially the [lemma](./impartial-game.md#game-graph-and-states) for determining winning and losing states.

    There is a common variation of this type of problem: finding the minimum number of turns required for the winner to win and the maximum number of turns the loser can hold out. To solve this, perform a BFS starting from the terminal states, determine winning and losing states according to the lemma, and record the BFS round number at which each state is determined; this is the required number of turns. This is because a state is determined to be a winning state if at least one successor state is a losing state, and it is always reached from the losing successor state with the minimum round number; conversely, a state is determined to be a losing state if all successor states are winning states, and it is always reached from the winning successor state with the maximum round number.

    This method can also be generalized to general [directed graph games](./impartial-game.md#games-on-directed-graphs).

### Example Problem

???+ example "[Codeforces 794 E. Choosing Carrot](https://codeforces.com/problemset/problem/794/E)"
    Given a sequence $\{a_i\}$ of length $n$. Two players, 1 and 2, take turns removing a number from either end of the sequence until only one number remains. Player 1's goal is to maximize this final remaining number, and player 2's goal is to minimize it. Before the game officially starts, player 1 can perform $k$ extra moves. Assuming both players adopt optimal strategies throughout the process, for each $k = 0, 1, 2, \dots, n-1$, find the final remaining number. Here, $1 \le n \le 3\times 10^5$.
    
    ??? note "Solution"
        Since the remaining part of the sequence is always a contiguous subarray regardless of how the numbers are removed, the game states can be described solely by the interval $[l, r]$ and the current player $i=1, 2$. A dynamic programming algorithm can be used. Let $f(l, r, i)$ be the final remaining number when the state is $(l, r, i)$. From the analysis above, when $l < r$, this function satisfies the state transition equation:
        
        $$
        \begin{aligned}
        f(l,r,1) &= \max\{f(l+1,r,2),f(l,r-1,2)\},\\
        f(l,r,2) &= \min\{f(l+1,r,1),f(l,r-1,1)\}.
        \end{aligned}
        $$
        
        The base case is $f(l, l, 1) = f(l, l, 2) = a_l$. Based on this, all function values for possible states can be computed in $\Theta(n^2)$ time. For each $k$, the answer is
        
        $$
        g(k) = \max f(l,r,1) \text{ subject to } r - l + 1 = n - k.
        $$
        
        This algorithm cannot pass within the constraints of the original problem, so we must consider optimizing the transitions. There are many ways to handle this; here we provide one.
        
        View the state transition equation as an operation on the sequence as a whole. The two transition equations represent taking the maximum and minimum of adjacent numbers to obtain a new sequence, which we call the "maximization operation" and "minimization operation," respectively. Each operation reduces the sequence length by one. There are $(n-d+1)$ results corresponding to all intervals of length $d$, which is equivalent to the sequence obtained after $(d-1)$ operations. Additionally, to obtain the result $f(l, r, 1)$, we must ensure the last operation is a maximization operation. Therefore, these operation sequences alternate between the two types, ending with a maximization operation.
        
        Consider the change brought to the sequence by two consecutive operations. Suppose we perform a minimization operation followed by a maximization operation. The sequence $a_1, a_2, a_3$ becomes
        
        $$
        \max\{\min\{a_1,a_2\},\min\{a_2,a_3\}\}.
        $$
        
        Enumerating all possible size relationships between $a_1, a_2, a_3$, we find that except for the case where $a_1 < a_2$ and $a_2 > a_3$ (i.e., $a_2$ is a strict local maximum), this expression is always equal to $a_2$. In other words, if a sequence contains no strict local maxima, the only effect of two consecutive operations is to remove one number from each end of the sequence. This significantly simplifies the transition. The only remaining question is: how to ensure the sequence has no strict local maxima? In fact, performing one maximization operation on the sequence ensures there are no strict local maxima. Thus, the results of all even-numbered operations can be obtained by taking the sequence after two operations on the initial sequence and removing elements from the ends in pairs; the results of all odd-numbered operations can be obtained by taking the sequence after one operation on the initial sequence and removing elements from the ends in pairs. (The case of zero operations, i.e., $k=n-1$, where the answer is $\max_i a_i$, must be handled separately.)
        
        Since at most 3 full operations are performed on the sequence, and calculating the answers only requires 2 traversals, the total time complexity of this algorithm is $\Theta(n)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        
        int main() {
          int n;
          std::cin >> n;
          std::vector<int> a(n);
          for (int& x : a) std::cin >> x;
          std::vector<int> ans(n), tmp;
          tmp = a;
          for (int i = 0; i < n - 1; ++i) {
            tmp[i] = std::max(tmp[i], tmp[i + 1]);
          }
          for (int l = n / 2 - 1, r = (n - 1) / 2, ma = 0; l >= 0; --l, ++r) {
            ma = std::max({ma, tmp[l], tmp[r]});
            ans[r - l] = ma;
          }
          tmp = a;
          for (int i = 0; i < n - 1; ++i) {
            tmp[i] = std::min(tmp[i], tmp[i + 1]);
          }
          for (int i = 0; i < n - 2; ++i) {
            tmp[i] = std::max(tmp[i], tmp[i + 1]);
          }
          for (int l = (n - 1) / 2 - 1, r = n / 2 - 1, ma = 0; l >= 0; --l, ++r) {
            ma = std::max({ma, tmp[l], tmp[r]});
            ans[r - l] = ma;
          }
          ans[n - 1] = *std::max_element(a.begin(), a.end());
          for (auto x : ans) std::cout << x << ' ';
          std::cout << std::endl;
          return 0;
        }
        ```

### Practice Problems

-   [Luogu P2734 [USACO3.3] A Game](https://www.luogu.com.cn/problem/P2734)
-   [Luogu P4576 [CQOI2013] Board Game](https://www.luogu.com.cn/problem/P4576)
-   [Luogu P7097 [yLOI2020] Qian Si Xi](https://www.luogu.com.cn/problem/P7097)
-   [Codeforces 388 C. Fox and Card Game](https://codeforces.com/problemset/problem/388/C)
-   [Codeforces 794 E. Choosing Carrot](https://codeforces.com/problemset/problem/794/E)
-   [Codeforces 1628 D2. Game on Sum (Hard Version)](https://codeforces.com/problemset/problem/1628/D2)
-   [Luogu P3210 [HNOI2010] Stone Taking Game](https://www.luogu.com.cn/problem/P3210)

## Simultaneous Zero-Sum Games

In a simultaneous zero-sum game, two players act at the same time.

Simultaneous zero-sum games are typically represented using a payoff matrix. Suppose the action sets for players $i=1, 2$ are $A_i$, and when players $1$ and $2$ choose actions $a_1 \in A_1$ and $a_2 \in A_2$ respectively, their payoffs are $v(a_1, a_2)$ and $-v(a_1, a_2)$.

???+ example "Example"
    Consider the game of Rock-Paper-Scissors. Assume a win yields $1$ point, a loss yields $-1$ point, and a draw yields $0$ points. The payoffs for both players in the game can be represented as:
    
    $$
    \begin{pmatrix}
    0,0 & 1,-1 & -1,1 \\
    -1,1 & 0,0 & 1,-1 \\
    1,-1 & -1,1 & 0,0
    \end{pmatrix}.
    $$
    
    General two-player simultaneous games can be represented in a similar form, which is why they are also called [Bimatrix games](https://en.wikipedia.org/wiki/Bimatrix_game). For zero-sum games, since the payoff matrix of player $1$ and the payoff matrix of player $2$ are negatives of each other, we can consider only the payoff matrix of player $1$:
    
    $$
    V = (v(a_1,a_2))_{(a_1,a_2)\in A_1\times A_2} = \begin{pmatrix}
    0 & 1 & -1 \\
    -1 & 0 & 1 \\
    1 & -1 & 0
    \end{pmatrix}.
    $$

The problem to be solved is: given the payoff matrix $V = (v(a_1, a_2))_{(a_1, a_2) \in A_1 \times A_2}$, how can we find the optimal strategies and the maximum payoff for both players?

### Mixed Strategies

Compared to sequential zero-sum games, the roles of the two players in simultaneous games are symmetric. However, since we have already solved sequential zero-sum games, we might consider the sequential version of simultaneous games. For example, if we assume player $1$ makes an action first, and player $2$ makes an action afterwards, then according to the previous discussion, the payoff for player $1$ at the end of the game will be given by:

$$
w_-=\max_{a_1\in A_1}\min_{a_2\in A_2} v(a_1,a_2)
$$

Since player $1$'s action is transparent to player $2$, this should be the worst result player $1$ can obtain. Symmetrically, if we assume player $2$ acts first, then player $1$'s payoff will be given by:

$$
w_+ = \min_{a_2\in A_2}\max_{a_1\in A_1} v(a_1,a_2)
$$

Since player $2$'s action is transparent to player $1$, this should be the best result player $1$ can obtain. Player $1$ should expect a payoff $w \in [w_-, w_+]$ when the game is actually played. Although the inequality $w_- \le w_+$ always holds (see [Weak Duality Theorem](../linear-programming.md#duality-principle) for proof), since the equality does not necessarily hold, using only the analytical methods for sequential games generally cannot uniquely determine the game's outcome.

???+ example "Example (Continued)"
    In Rock-Paper-Scissors, if there is an order to the moves, the first player always loses and the second player always wins. Translated into mathematical language, this is the following inequality:
    
    $$
    w_- = -1 \le +1 = w_+.
    $$
    
    In this case, $w_- = w_+$ does not hold.

The analysis above misses a key factor of simultaneous games: players cannot accurately predict their opponent's actions. Formally, this means both sides can adopt some form of randomized strategy. This idea does not hold in the context of sequential games because no matter how the first player randomly chooses an action, the second player can always accurately observe this action and respond accordingly. However, for simultaneous games, the strategic ambiguity introduced by randomized strategies makes it impossible for the opponent to effectively counter one's own action.

???+ example "Example (Continued)"
    In Rock-Paper-Scissors, if player $1$ chooses one of the three actions (Rock, Paper, Scissors) uniformly at random, then depending on player $2$'s action, the expected payoff for player $1$ is:
    
    $$
    \dfrac{1}{3}(0,1,-1)^T + \dfrac{1}{3}(-1,0,1)^T + \dfrac{1}{3}(1,-1,0)^T = (0,0,0)^T.
    $$
    
    In this case, no matter how player $2$ chooses their action, player $1$'s expected payoff is always $0$. This is clearly better than choosing a single action deterministically.

Thus, the concept of a mixed strategy is introduced.

???+ abstract "Mixed Strategy"
    In a simultaneous game, a **mixed strategy** for player $i$, or simply a **strategy**, is a function $s_i: A_i \to [0, 1]$ that satisfies $\sum_{a_i \in A_i} s_i(a_i) = 1$. In other words, a strategy $s_i$ is a probability distribution over player $i$'s action set $A_i$. The set of all mixed strategies for player $i$ is denoted as $S_i = \Delta(A_i)$, where $\Delta(A_i)$ represents the set of all probability distributions over $A_i$. If $s_i$ is a degenerate probability distribution, i.e., there exists $a \in A_i$ such that $s_i(a) = 1$, then the strategy $s_i$ is also called a **pure strategy**.

The payoff of a mixed strategy is the expected value of the payoffs of individual actions:

$$
v(s_1,s_2) = \sum_{a_1\in A_1}\sum_{a_2\in A_2}s_1(a_1)s_2(a_2)v(a_1,a_2).
$$

By viewing individual actions as corresponding pure strategies, we can embed the action set $A_i$ into the (mixed) strategy set $S_i$, and the $v(s_1, s_2)$ defined above can be seen as an extension of $v(a_1, a_2)$ from $A_1 \times A_2$ to $S_1 \times S_2$.

### von Neumann Theorem

After introducing mixed strategies, the results obtained from the maximin and minimax approaches are consistent, and thus the outcome of a simultaneous zero-sum game is uniquely determined.

???+ note "Theorem (von Neumann)"
    In a simultaneous zero-sum game that allows mixed strategies, if both sides adopt optimal strategies, the maximum payoff for player $1$ is:
    
    $$
    w = \max_{s_1\in S_1}\min_{s_2\in S_2} v(s_1,s_2) = \min_{s_2\in S_2}\max_{s_1\in S_1} v(s_1,s_2),
    $$
    
    The maximum payoff for player $2$ is $-w$.
    
    ??? note "Proof"
        Let $w = \max_{s_1 \in S_1} \min_{s_2 \in S_2} v(s_1, s_2)$. Consider the inner minimization problem. Since $v(s_1, s_2) = \sum_{a_2 \in A_2} s_2(a_2) v(s_1, a_2)$, we have $\min_{s_2 \in S_2} v(s_1, s_2) = \min_{a_2 \in A_2} v(s_1, a_2)$, where the pure strategy corresponding to the optimal solution of the latter is an optimal solution for the former. Therefore, $w = \max_{s_1 \in S_1} \min_{a_2 \in A_2} v(s_1, a_2)$. Furthermore, by introducing an auxiliary variable $u$, the problem can be rewritten as:
        
        $$
        w = \max_{u,s_1} u \text{ subject to }u \le \min_{a_2\in A_2} v(s_1,a_2).
        $$
        
        This constraint is equivalent to $u \le v(s_1, a_2)$ holding for all $a_2 \in A_2$. Finally, introducing the definition of the mixed strategy $s_1$ and the expression for the payoff function $v(s_1, a_2)$, the original problem is equivalent to the [Linear Programming problem](../linear-programming.md):
        
        $$
        (P) \qquad
        \begin{aligned}
        w = \max_{u,s_1}\; & u\\
        \text{subject to }& \sum_{a_1\in A_1}s_1(a_1)v(a_1,a_2) \ge u,~\forall a_2\in A_2,\\
        & \sum_{a_1\in A_1}s_1(a_1) = 1,\\
        & s_1(a_1) \ge 0,~\forall a_1\in A_1.
        \end{aligned}
        $$
        
        This problem is clearly feasible, and the objective function is bounded, so an optimal solution exists. According to the [Duality Principle](../linear-programming.md#duality-principle), its optimal value is equal to the optimal value of the dual problem:
        
        $$
        (D) \qquad
        \begin{aligned}
        w = \min_{t,s_2}\; & t\\
        \text{subject to }&\sum_{a_2\in A_2}s_2(a_2)v(a_1,a_2) \le t,~\forall a_1\in A_1,\\
        &\sum_{a_2\in A_2}s_2(a_2) = 1,\\
        &s_2(a_2)\ge 0,~\forall a_2\in A_2.
        \end{aligned}
        $$
        
        Repeating the previous steps, this problem is equivalent to $\min_{s_2 \in S_2} \max_{s_1 \in S_1} v(s_1, s_2)$. The theorem is proven.

The optimal strategies of both sides constitute a [Nash equilibrium](https://en.wikipedia.org/wiki/Nash_equilibrium) of this game. That is, assuming both sides choose the optimal strategies in the equilibrium, no player can strictly benefit from unilaterally deviating from the equilibrium strategy.

### Conversion to Linear Programming

The proof of the von Neumann theorem also points out the method for solving simultaneous zero-sum games. Let $n$ and $m$ be the number of actions available to players $1$ and $2$, respectively. Given player $1$'s payoff matrix $V \in \mathbf{R}^{n \times m}$, we can solve the following linear programming problem:

$$
\begin{aligned}
w = \max_{(u,s)\in\mathbf R\times\mathbf R^n}\; & u\\
\text{subject to }& V^Ts \ge u\mathbf 1,\\
& \mathbf 1^Ts = 1,\\
& s \ge 0.
\end{aligned}
$$

This is a linear programming problem with $n+1$ variables and $m+1$ constraints (excluding non-negativity constraints), which can be solved efficiently using the [Simplex Method](../simplex.md). Since $u$ may be negative, one can first add a constant $c$ to all elements of $V$ to make them all positive, thereby requiring $u \ge 0$; this does not change the optimal strategy, and the value $w$ obtained minus $c$ is the value of the original game. The optimal solution $s$ obtained by the algorithm is player $1$'s optimal (mixed) strategy. To obtain player $2$'s optimal strategy, one only needs to obtain the dual variables (i.e., shadow prices) of the optimal solution of this problem from the simplex tableau.

### Practice Problems

-   [Luogu P4232 Hide and Seek Beyond Consciousness](https://www.luogu.com.cn/problem/P4232)

## References

-   [Zero-sum game - Wikipedia](https://en.wikipedia.org/wiki/Zero-sum_game)
-   [Minimax theorem - Wikipedia](https://en.wikipedia.org/wiki/Minimax_theorem)
