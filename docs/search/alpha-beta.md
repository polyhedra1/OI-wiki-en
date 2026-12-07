This page will briefly introduce the Minimax algorithm and Alpha–Beta pruning.

## Minimax Algorithm

The Minimax algorithm, also known as the minimax algorithm, is an algorithm designed to minimize the potential loss in the worst-case (i.e., maximum loss) scenario.

### Algorithm

In a determined two-player zero-sum game, adversarial search is often required to build a search tree where every node represents a deterministic state. Odd-numbered layers belong to our turn, and even-numbered layers belong to the opponent's turn. We assign a heuristic value to each leaf node in the search tree, where a larger value indicates a more favorable winning prospect for us. We strive to maximize our winning chances, while the opponent will try to minimize them. Reflected in the search tree, odd-numbered layer nodes (our nodes) always choose the child node state with the maximum winning prospect, while even-numbered layer nodes (opponent's nodes) always choose the child node state with the minimum winning prospect (for us).

In the Minimax algorithm, the search tree is traversed from top to bottom, and upon backtracking, the information from the subtrees is used to update the answer, ultimately yielding the value of the root node—which represents the maximum score we can obtain assuming both parties adopt the optimal strategy.

### Example

Let's look at a simple example.

Let us call MAX, and the opponent MIN. The illustration is as follows:

![](images/minimax-1.svg)

For example, given the following game state, assuming we search from left to right, the value of the root node represents our winning prospect:

![](images/minimax-2.svg)

We should choose the middle route. Because if we choose the left route, the worst-case winning prospect is $3$; if we choose the middle route, the worst-case winning prospect is $15$; if we choose the right route, the worst-case winning prospect is $1$. Although choosing the right route might yield a winning prospect of $22$, a sufficiently rational opponent will limit us to a winning prospect of $1$. Therefore, after weighing the options, choosing the middle route is clearly better.

![](images/minimax-3.svg)

In fact, when looking at the right route, once we find that the winning prospect could be $1$, we don't need to look at the branches with winning prospects of $12$, $20$, and $22$ anymore. Compared to the winning prospects of the two routes on the left, it is already determined that the right route is not the best one.

The naive Minimax algorithm often requires constructing a massive search tree, making both time and space complexities unbearable. Alpha–Beta pruning is a method that optimizes Minimax by using the upper and lower bounds of scores for both players at each node of the search tree to prune branches.

Note that in different problems, the meaning of the node values in the search tree varies; they can be heuristic values, scores, winning probabilities, and so on. For convenience, they will be collectively referred to as scores below.

## Alpha–Beta Pruning

Alpha–Beta pruning is a search pruning technique specifically for the Minimax algorithm.

### Algorithm

In the Minimax algorithm, if the scores of all child nodes of a given node are known, the score of that node can be calculated: for a MAX node, take the maximum score; for a MIN node, take the minimum score.

When the search for a certain node is not yet complete, although its exact score cannot be calculated, the value range of both players' scores **among the nodes that have already been searched** can be calculated. During the search, two variables, $\alpha$ and $\beta$, are maintained, representing the lower and upper bounds of the scores that the Alpha player (i.e., the party seeking the maximum score) and the Beta player (i.e., the party seeking the minimum score) can guarantee to achieve, respectively, when the game state reaches that node **considering all searched nodes**.

The pruning strategy of Alpha–Beta pruning relies on the values of $\alpha$ and $\beta$ when searching the current node. If the current node is a MAX node, the Alpha player can continue searching its child nodes to raise the score lower bound $\alpha$. However, if $\alpha \ge \beta$ after a certain search, continuing to search this node will not affect the game outcome: as long as the game reaches this node, the Alpha player can guarantee a score of at least $\alpha$; however, the Beta player already knows there exists a strategy (deviating from the current path) that guarantees the score will not exceed $\beta \le \alpha$. Therefore, the Beta player has no need to let the game progress to the **current node**. Similarly, if the current node is a MIN node, and searching one of its child nodes reveals that $\beta \le \alpha$ holds at this node, there is likewise no need to continue searching other child nodes, because the Alpha player has no reason to let the game enter the **current node**. Combining both scenarios, we can conclude that: when $\alpha \ge \beta$, there is no need to continue searching the remaining branches of the node (i.e., pruning can be performed). Note that when $\alpha = \beta$, pruning can also be performed because the opponent already has an alternative option that guarantees a score no worse than $\alpha$ (i.e., $\beta$), and continuing to search the remaining branches will not change the result of the upper-level node.

During the search, there is no need to maintain the exact node scores; only $\alpha$ and $\beta$ need to be maintained. Initially, set $\alpha = -\infty$ and $\beta = +\infty$. When searching downward, $\alpha$ and $\beta$ information must be passed down together to record the alternative options of both players.

After searching a child node, the information at the current node needs to be updated. Let us assume that the current node $X$ is a MAX node, and its child node $Y$ has just been searched. Then, the $\beta$ value at node $X$ will not change, and only the $\alpha$ value needs to be updated by taking the maximum with the score of child node $Y$. If child node $Y$ is a leaf node, update the $\alpha$ value at the current node $X$ directly using the score of child node $Y$; otherwise, we only need to update the $\alpha$ value at the current node $X$ using the $\beta$ value of child node $Y$. At this point, there are three possibilities:

1.  The $\beta$ value of child node $Y$ strictly lies between the $\alpha$ value and $\beta$ value of node $X$. Since child node $Y$ inherited the $\alpha$ value of node $X$ and did not update it, having $\beta > \alpha$ hold after searching child node $Y$ indicates that no pruning occurred while searching child node $Y$. The final $\beta$ value of child node $Y$ is equal to the minimum among its inherited $\beta$ value from node $X$ and the scores of all its (i.e., child node $Y$'s) child nodes. Since this minimum is strictly less than the $\beta$ value of node $X$, it must be the minimum score among all child nodes of child node $Y$. Therefore, as a MIN node, the score of child node $Y$ is precisely this $\beta$ value. It is reasonable to use it to update the $\alpha$ value of node $X$.
2.  The $\beta$ value of child node $Y$ is equal to the $\beta$ value of node $X$. As mentioned above, this indicates that the scores of all child nodes of child node $Y$ are no less than the $\beta$ value of node $X$. This further indicates that the Beta player has no need to let the game enter node $X$: because once the Alpha player chooses child node $Y$, the Beta player cannot obtain a score lower than $\beta$. Therefore, updating the $\alpha$ value of node $X$ using the $\beta$ value of child node $Y$ at this point is done to make $\alpha = \beta$ at node $X$, thereby triggering the pruning condition. Its effect is identical to updating the $\alpha$ value of node $X$ using the actual score at $Y$—a number greater than or equal to the $\beta$ value at node $X$.
3.  The $\beta$ value of child node $Y$ is less than or equal to the $\alpha$ value of node $X$. At this point, child node $Y$ has triggered the pruning condition, and its actual score will not exceed the $\beta$ value of child node $Y$, let alone the $\alpha$ value of node $X$. Updating the $\alpha$ value of node $X$ with the actual score of child node $Y$ will not change the $\alpha$ value. This has the exact same effect as updating the $\alpha$ value of node $X$ with the $\beta$ value of child node $Y$.

This analysis shows that when a child node finishes searching, only in the first scenario does $\alpha$ (or $\beta$) accurately record the actual score of this child node as a MAX node (or MIN node). For other scenarios, although it may not be the exact score, the information it provides is sufficient to guarantee correct pruning, thereby not affecting the score recorded at the root node.

### Example

This section uses an example to demonstrate how to update the $\alpha$ and $\beta$ values at each node during the search. Along the way, the scores at the relevant nodes are also calculated. Thus, we can observe the relationship between the actual score at each node and the recorded $\alpha$ and $\beta$ values. However, it should be noted that when implementing this algorithm, the actual scores of these nodes are not computed.

For the following game state, assuming we search from left to right:

![](images/alpha-beta-1.svg)

Initialization: set $\alpha = -\infty$ and $\beta = +\infty$, and pass this information down along the search path.

![](images/alpha-beta-2.svg)

When searching to node A, since the left child node has a score of $3$ and node A is a MIN node seeking a smaller score, its $\beta$ value is modified to $3$ because $3$ is less than the current $\beta$ value ($\beta = +\infty$). Then the right child node of node A has a score of $17$; at this point, node A's $\beta$ value is not modified because $17$ is greater than the current $\beta$ value ($\beta = 3$). At this time, all child nodes of node A have been searched, so the score of node A can be calculated as $3$, which matches the $\beta$ value recorded at this node (Scenario 1 above).

![](images/alpha-beta-3.svg)

Node A is a child node of node B. After calculating the score of node A, the $\alpha$ and $\beta$ values of node B can be updated. Since node B is a MAX node seeking a larger score, its $\alpha$ value is modified to $3$ because the $\beta$ value at child node A ($\beta = 3$) is greater than the current $\alpha$ value ($\alpha = -\infty$). Afterward, we search node B's right child node C, and pass node B's $\alpha$ and $\beta$ values to node C.

![](images/alpha-beta-4.svg)

For node C, since its left child node has a score of $2$ and node C is a MIN node, its $\beta$ value is modified to $2$. At this point $\alpha \ge \beta$, so the remaining child nodes of node C do not need to be searched, because it can be determined that the Alpha player will not allow the game to progress to node C. At this point, node C is a MIN node, and its score is $2$, which does not exceed the recorded $\beta$ value (Scenario 3 above). Since all child nodes of node B have been searched, the score of node B can be calculated as $3$, which is the same as the recorded $\alpha$ value (Scenario 1 above).

![](images/alpha-beta-5.svg)

After calculating the score of node B, node B is a child node of node D, so the $\alpha$ and $\beta$ values of node D can be updated. Since node D is a MIN node, its $\beta$ value is modified to $3$. Then node D passes the $\alpha$ and $\beta$ values to node E, which in turn passes them to node F. For node F, it has only one child node with a score of $15$. Since $15$ is greater than the current $\beta$ value and node F is a MIN node, its $\beta$ value is not updated. Then the score of node F can be calculated as $15$, which is greater than the recorded $\beta$ value (Scenario 2 above).

![](images/alpha-beta-6.svg)

After calculating the score of node F, node F is a child node of node E, so the $\alpha$ and $\beta$ values of node E can be updated. Node E is a MAX node, so its $\alpha$ value is updated. At this point $\alpha \ge \beta$, so the remaining branch of node E (i.e., node G) can be pruned. Then, as a MAX node, node E sets its score to $15$, which is strictly greater than the recorded $\alpha$ value (Scenario 3 above). Using node E's $\alpha$ value to update node D's $\beta$ value yields $3$. At this time, all child nodes of node D have been searched, so the score of node D can be calculated as $3$, which equals the recorded $\beta$ value (Scenario 1 above).

![](images/alpha-beta-7.svg)

After calculating the score of node D, node D is a child node of node H, so the $\alpha$ and $\beta$ values of node H can be updated. Node H is a MAX node, so $\alpha$ is updated. Then, following the search order, node H's $\alpha$ and $\beta$ values are passed sequentially to nodes I, J, and K. For node K, its left child node has a score of $2$, and since node K is a MIN node, $\beta$ is updated. At this point $\alpha \ge \beta$, so the remaining branches of node K can be pruned. Then, node K sets its score to $2$, which is less than or equal to the recorded $\beta$ value (Scenario 3 above).

![](images/alpha-beta-8.svg)

After calculating the score of node K, node K is a child node of node J, so the $\alpha$ and $\beta$ values of node J can be updated. Node J is a MAX node, so $\alpha$ is updated; however, because node K's score is less than $\alpha$, node J's $\alpha$ value remains $3$. Then, node J's $\alpha$ and $\beta$ values are passed to node L. Since node L is a MIN node, $\beta$ is updated to $3$. At this point $\alpha \ge \beta$, so the remaining branches of node L can be pruned. Since node L has no remaining branches, no actual pruning occurs here. Then, node L sets its score to $3$, which is less than or equal to the recorded $\beta$ value (Scenario 3 above).

![](images/alpha-beta-9.svg)

After calculating the score of node L, node L is a child node of node J, so the $\alpha$ and $\beta$ values of node J can be updated. Node J is a MAX node, so $\alpha$ is updated; however, because node L's score is less than or equal to $\alpha$, node J's $\alpha$ value remains $3$. At this time, all child nodes of node J have been searched, so the score of node J can be calculated as $3$, which equals the recorded $\alpha$ value (Scenario 2 above).

After calculating the score of node J, node J is a child node of node I, so the $\alpha$ and $\beta$ values of node I can be updated. Node I is a MIN node, so $\beta$ is updated. At this point $\alpha \ge \beta$, so the remaining branches of node I can be pruned. It is worth noting that due to the presence of the right child node, the actual score of node I is $2$, which is less than the recorded $\beta$ value (Scenario 3 above).

After calculating the score of node I, node I is a child node of node H, so the $\alpha$ and $\beta$ values of node H can be updated. Node H is a MAX node, so $\alpha$ is updated; however, because node I's score is less than or equal to $\alpha$, node H's $\alpha$ value remains $3$. At this time, all child nodes of node H have been searched, so the score of node H can be calculated as $3$, which equals the recorded $\alpha$ value (Scenario 1 above).

![](images/alpha-beta-10.svg)

This is the final result.

### Implementation

???+ example "Reference Code"
    ```cpp
    int alpha_beta(int u, int alph, int beta, bool is_max) {
      if (!son_num[u]) return val[u];
      if (is_max) {
        for (int i = 0; i < son_num[u]; ++i) {
          int d = son[u][i];
          alph = max(alph, alpha_beta(d, alph, beta, !is_max));
          if (alph >= beta) break;
        }
        return alph;
      } else {
        for (int i = 0; i < son_num[u]; ++i) {
          int d = son[u][i];
          beta = min(beta, alpha_beta(d, alph, beta, !is_max));
          if (alph >= beta) break;
        }
        return beta;
      }
    }
    ```

## References and Notes

-   [Minimax Algorithm - Wikipedia](https://en.wikipedia.org/wiki/Minimax#Minimax_algorithm_with_alternate_moves)
-   [Alpha–beta pruning - Wikipedia](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning)

**Portions of this article are adapted from the blog post [Detailed Explanation of Minimax Algorithm and Alpha-Beta Pruning by Wenjianmuran](https://blog.csdn.net/wenjianmuran/article/details/90633418), licensed under CC 4.0 BY-SA. Content has been modified.**
