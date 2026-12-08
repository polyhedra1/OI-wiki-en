## Introduction

The **stable matching problem** is a classic problem in combinatorial optimization and cooperative game theory. Compared to traditional graph-theoretic matching problems, stable matching introduces individual preferences and stability constraints, making algorithm design rely more on preference orderings rather than purely on graph structures. In the stable matching problem model, each individual has preferences over potential matching partners, and the goal is to establish a stable matching relationship among them. In a stable matching, no group of individuals will collude to deviate from the current matching result in order to achieve a better outcome. Stable matching and its related problems are widely applied in scenarios such as labor markets, school admissions, and medical resource allocation.

The stable matching problem that most frequently appears in competitive programming is the one-to-one matching in a two-sided market, namely the stable marriage problem. This article will focus on the stable marriage problem and its algorithms.

## Stable Marriage Problem

The stable marriage problem is the earliest studied stable matching problem. Similar to bipartite matching, it can be described as a matching problem in the marriage market: suppose there are a number of men and women, and everyone has a preference ranking over the opposite sex. The objective is to find a matching such that no pair of a man and a woman would rather abandon their respective matched partners and choose each other.

### Problem Description

A matching market consists of a set of men $M$ and a set of women $W$. Each person has a strict preference ranking over the opposite sex:

-   For each man $m \in M$, there is a strict total order $\preceq_m$ on the set $W \cup \{m\}$;
-   For each woman $w \in W$, there is a strict total order $\preceq_w$ on the set $M \cup \{w\}$.

In addition to comparing among the opposite sex, each person also includes themselves in this preference ranking. This indicates that the person only accepts partners they prefer more than staying single; such partners are called **acceptable**. Obviously, the preference order of unacceptable members of the opposite sex is insignificant; in principle, it is only necessary to provide the preference order among acceptable members of the opposite sex. Therefore, preferences that include unacceptable members of the opposite sex are also referred to as preferences with incomplete lists.

???+ example "Example"
    Suppose $m$ is a man, $w_1, w_2, w_3$ are three women, and the preference relation $w_1 \prec_m m \prec_m w_2 \prec_m w_3$ holds. Then, man $m$ prefers staying single over being matched with woman $w_1$; prefers being matched with woman $w_2$ over staying single; and prefers being matched with woman $w_3$ over being matched with woman $w_2$. For man $m$, woman $w_1$ is unacceptable, while women $w_2$ and $w_3$ are acceptable.

A **matching** $\mu: M \cup W \rightarrow M \cup W$ in the market must satisfy the following properties:

-   Each person can only be matched to someone of the opposite sex or themselves, meaning that for all $m \in M$, $\mu(m) \in W \cup \{m\}$, and for all $w \in W$, $\mu(w) \in M \cup \{w\}$.
-   Matching is mutual, meaning that for all $i \in M \cup W$, $i = \mu(\mu(i))$.

Two types of instability may exist in a matching $\mu$:

-   If there exists an individual $i \in M \cup W$ such that $\mu(i) \prec_i i$, which means that individual $i$ would rather be single than have their current matched partner, then $i$ is called a **blocking individual** of the matching $\mu$.
-   If there exists a pair of opposite-sex individuals $m \in M$ and $w \in W$ such that $\mu(m) \prec_m w$ and $\mu(w) \prec_w m$, which means that man $m$ and woman $w$ prefer each other over their respective current matched partners, then $(m, w)$ is called a **blocking pair** of the matching $\mu$.

If a matching $\mu$ has neither blocking individuals nor blocking pairs, the matching $\mu$ is called **stable**. In a stable matching, no one can disrupt the current situation: single people cannot find anyone willing to be with them, and married people are neither willing to divorce and become single nor can they find someone willing to elope with them.

The stable matching problem asks: For any given set of preference rankings, does a stable matching always exist? If so, how can such a stable matching be found?

### Gale–Shapley Algorithm

Gale and Shapley proposed the **deferred acceptance algorithm** in 1962, which can find a stable matching for any given set of preference rankings. Therefore, a stable matching is guaranteed to exist.

The Gale–Shapley algorithm has two symmetric versions, namely male-proposing and female-proposing. Taking the male-proposing Gale–Shapley algorithm as an example, the algorithm workflow is as follows:

1.  At the beginning of the algorithm, every woman is considered to be holding a marriage proposal from herself, and every man is marked as active.
2.  An active man proposes to the woman he finds most preferred among those who are acceptable to him and whom he has not yet proposed to; if no such woman exists, no action is taken. Regardless of whether a proposal was made or not, mark all men as inactive.
3.  A woman who receives new marriage proposals compares them with the proposal she was previously holding, retains only the one she likes the most (which may be herself), and rejects all other marriage proposals. Reset the status of the rejected men to active.
4.  Repeat the first two steps until there are no active men. At this point, women accept the marriage proposals they are currently holding. The matching result obtained in this way is a stable matching.

Since each man proposes to each woman at most once, the algorithm is guaranteed to terminate in $O(|M||W|)$ time.

The reference implementation is as follows:

??? example "Reference Implementation for Template Problem [SPOJ STABLEMP - Stable Marriage Problem](https://www.spoj.com/problems/STABLEMP/)"
    ```cpp
    #include <iostream>
    #include <queue>
    #include <vector>

    // Solver for stable marriage problems.
    // Assume strict preferences with incomplete lists.
    struct StableMatching {
      int nx, ny;
      std::vector<std::vector<int>> pref_x,
          pref_y;  // Preferences: preferred first, only acceptable.
      std::vector<int> match_x, match_y;  // Matching: -1 means unmatched.

      StableMatching(int nx, int ny)
          : nx(nx),
            ny(ny),
            pref_x(nx),
            pref_y(ny),
            match_x(nx, -1),
            match_y(ny, -1) {}

      // Gale-Shapley algorithm.
      // Complexity: O(nx * ny).
      void solve() {
        // Compute Y's ranks over X.
        std::vector<std::vector<int>> ranks(ny, std::vector<int>(nx));
        for (int j = 0; j != ny; ++j) {
          for (int i = 0; i != (int)pref_y[j].size(); ++i) {
            ranks[j][pref_y[j][i]] = nx - i;
          }
        }
        // Initialize.
        std::vector<int> waitlist(ny);  // Best proposal rank for j in Y.
        std::vector<int> ids(nx);       // Next j in Y for i in X to propose to.
        std::queue<int> q;              // Currently active i's in X.
        for (int i = 0; i != nx; ++i) q.push(i);
        // Loop.
        while (!q.empty()) {
          auto i = q.front();
          q.pop();
          if (ids[i] == (int)pref_x[i].size()) continue;  // List exhausted.
          auto j = pref_x[i][ids[i]++];
          if (ranks[j][i] > waitlist[j]) {
            if (waitlist[j]) q.push(pref_y[j][nx - waitlist[j]]);
            waitlist[j] = ranks[j][i];
          } else {
            q.push(i);
          }
        }
        // Output.
        for (int j = 0; j != ny; ++j) {
          if (waitlist[j]) {
            int i = pref_y[j][nx - waitlist[j]];
            match_x[i] = j;
            match_y[j] = i;
          }
        }
      }
    };

    void solve() {
      // Input.
      int n;
      std::cin >> n;
      StableMatching solver(n, n);
      for (int j = 0, x; j < n; ++j) {
        auto& cur = solver.pref_y[j];
        std::cin >> x;
        for (int i = 0; i < n; ++i) {
          std::cin >> x;
          cur.push_back(x - 1);
        }
      }
      for (int i = 0, y; i < n; ++i) {
        auto& cur = solver.pref_x[i];
        std::cin >> y;
        for (int j = 0; j < n; ++j) {
          std::cin >> y;
          cur.push_back(y - 1);
        }
      }
      // Solve the problem.
      solver.solve();
      // Output.
      for (int i = 0; i < n; ++i) {
        std::cout << (i + 1) << ' ' << (solver.match_x[i] + 1) << '\n';
      }
    }

    int main() {
      std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
      int t;
      std::cin >> t;
      for (; t; --t) {
        solve();
      }
      return 0;
    }
    ```

### Properties of Stable Matching

Stable matching possesses favorable theoretical properties. First, the Gale–Shapley algorithm constructively proves that a stable matching always exists.

???+ note "Theorem 1 (Gale and Shapley, 1962)"
    The output of the Gale–Shapley algorithm is a stable matching. Therefore, a stable matching exists.
    
    ??? note "Proof"
        Men do not propose to women they find unacceptable, and women immediately reject proposals from men they find unacceptable. Therefore, the men and women ultimately matched to each other are mutually acceptable, and no blocking individuals can exist. To prove that it is a stable matching, we only need to show that no blocking pairs exist.
        
        Proof by contradiction. Suppose $(m, w)$ is a blocking pair. Then, since $\mu(m) \prec_m w$, man $m$ must have already proposed to $w$. However, since woman $w$ rejected $m$, she must have received a proposal from someone she prefers more, $m'$. If $m' \neq \mu(w)$, then woman $w$ prefers $\mu(w)$ over $m'$. Consequently, woman $w$ must prefer her final matched partner $\mu(w)$ over $m$. This contradicts the assumption that $(m, w)$ is a blocking pair. Therefore, the matching is stable.

???+ note "Corollary"
    If $|M| = |W|$ and all members of the opposite sex are acceptable, then a stable perfect matching exists.

In the Gale–Shapley algorithm, either men can propose or women can propose. In general, the stable matchings obtained by these two versions of the Gale–Shapley algorithm are not identical. In fact, the stable matching obtained by the male-proposing Gale–Shapley algorithm is the most advantageous for all men among all stable matchings; and vice versa.

???+ note "Theorem 2 (Gale and Shapley, 1962)"
    Let $\mu_M$ and $\mu_W$ be the stable matchings obtained by the male-proposing and female-proposing Gale–Shapley algorithms, respectively. For any stable matching $\mu$, $\mu(m) \preceq_m \mu_M(m)$ holds for all $m \in M$, and $\mu(w) \preceq_w \mu_W(w)$ holds for all $w \in W$.
    
    ??? note "Proof"
        By symmetry, we only need to prove that $\mu(m) \preceq_m \mu_M(m)$ holds for all $m \in M$. To this end, let us again consider the male-proposing Gale–Shapley algorithm, and let $k(m, w)$ denote the round of the algorithm in which woman $w$ rejects man $m$'s proposal. This round is well-defined for all $(m, w)$ satisfying $\mu_M(m) \prec_m w$.
        
        Suppose $\mu_M$ is not the most advantageous for all men, meaning there exists a stable matching $\mu$ and a man $m \in M$ such that $\mu_M(m) \prec_m \mu(m)$ holds. Since the matching $\mu_M$ is stable, we have $m \preceq_m \mu_M(m) \prec_m \mu(m)$, so $\mu(m)$ is a woman, and $k(m, \mu(m))$ is well-defined. Thus, without loss of generality, let $m$ be the man among all such men who minimizes $k(m, \mu(m))$. Suppose during the algorithm, woman $w = \mu(m)$ rejects man $m$ while holding a proposal from man $m'$, meaning $m = \mu(w) \prec_w m'$. Since $\mu$ is a stable matching, $(m', w)$ cannot be a blocking pair, and since $\mu(m') \neq w$, we must have $w \prec_{m'} \mu(m')$. Since woman $w$ does not necessarily hold $m'$'s proposal until the end during the Gale–Shapley algorithm, we have $\mu_M(m') \preceq_{m'} w \prec_{m'} \mu(m')$. At this point, $k(m', \mu(m'))$ is well-defined. Moreover, since $w \prec_{m'} \mu(m')$, woman $\mu(m')$ rejects $m'$'s proposal before $w$ holds $m'$'s proposal, meaning $k(m', \mu(m')) < k(m, \mu(m))$. This contradicts the choice of $m$. Therefore, by proof by contradiction, $\mu_M$ is the most advantageous stable matching for all men.

A matching market may contain an exponential number of stable matchings. Let $\mathcal{S}$ be the set of all stable matchings. Two partial orders can be defined on this set:

-   $\mu_1 \preceq_M \mu_2$ if and only if $\mu_1(m) \preceq_m \mu_2(m)$ holds for all $m \in M$;
-   $\mu_1 \preceq_W \mu_2$ if and only if $\mu_1(w) \preceq_w \mu_2(w)$ holds for all $w \in W$.

These two partial orders indicate that the matching results are better for all men and all women, respectively. In general, two stable matchings are not necessarily comparable. However, any two stable matchings induce a decomposition as shown in the figure, such that in the three resulting parts, $\mu_1 \preceq_M \mu_2$, $\mu_1 = \mu_2$, and $\mu_2 \preceq_M \mu_1$ hold respectively. Note that although not directly drawn, the part where $\mu_1 = \mu_2$ actually includes the case of being matched to oneself (i.e., unmatched).

![](./images/stable-match-decompose.svg)

This decomposition relies on the following lemma:

???+ note "Lemma (Knuth, 1976)"
    Let $\mu_1$ and $\mu_2$ be two stable matchings. Let $M(\mu_i) = \{m \in M : \mu_j(m) \prec_m \mu_i(m)\}$ and $W(\mu_i) = \{w \in W : \mu_j(w) \prec_w \mu_i(w)\}$ be the sets of men and women who prefer the matching results in $\mu_i$, respectively, where $i, j = 1, 2$ and $i \neq j$. Then, both $\mu_1$ and $\mu_2$ are bijections between $M(\mu_1)$ and $W(\mu_2)$, and both are also bijections between $M(\mu_2)$ and $W(\mu_1)$.
    
    ??? note "Proof"
        Let $m \in M(\mu_1)$. Since $m \preceq_m \mu_2(m) \prec_m \mu_1(m)$, we have $\mu_1(m) \in W$. Let $w = \mu_1(m)$. Because $\mu_2(w) \neq m$, and $\mu_2(w) \prec_w m$ would imply that $(m, w)$ is a blocking pair for $\mu_2$, we must have $\mu_1(w) = m \prec_w \mu_2(w)$. That is, $w \in W(\mu_2)$. This shows that $\mu_1(M(\mu_1)) \subseteq W(\mu_2)$. By symmetry, we can also establish $\mu_2(W(\mu_2)) \subseteq M(\mu_1)$. Since both $\mu_1$ and $\mu_2$ are injections, $|M(\mu_1)| = |W(\mu_2)|$ and both mappings are surjections. This shows that $\mu_1$ and $\mu_2$ are both bijections between $M(\mu_1)$ and $W(\mu_2)$. Similarly, they are also bijections between $M(\mu_2)$ and $W(\mu_1)$.

This lemma shows that the partially ordered sets $(\mathcal{S}, \preceq_M)$ and $(\mathcal{S}, \preceq_W)$ are [dual](../../math/order-theory.md#duality) to each other. Furthermore, under each partial order, the set $\mathcal{S}$ forms a [lattice](../../math/order-theory.md#directed-sets-and-lattices). Because $\mathcal{S}$ is finite, these two lattices must possess a greatest element and a least element. These two extremal elements are precisely the stable matchings obtained by the two versions of the Gale–Shapley algorithm mentioned earlier.

???+ note "Theorem 3 (Conway and Knuth, 1976)"
    The partially ordered sets $(\mathcal{S}, \preceq_M)$ and $(\mathcal{S}, \preceq_W)$ are dual lattices to each other. Furthermore, $\mu_M$ and $\mu_W$ are the greatest and least elements of $(\mathcal{S}, \preceq_M)$, and the least and greatest elements of $(\mathcal{S}, \preceq_W)$, respectively.
    
    ??? note "Proof"
        According to the lemma, it is easy to show that the two posets are dual. If $\mu_1 \preceq_M \mu_2$, this implies $M(\mu_1) = \varnothing$; by the lemma, $W(\mu_2) = \varnothing$, which means $\mu_2 \preceq_W \mu_1$. The converse also holds. This shows that the two are dual to each other. Combining this with Theorem 2 above, we find that $\mu_M$ and $\mu_W$ are the extremal elements of the two posets. What remains to be proved in the proposition is that the two posets are lattices. By symmetry, we only need to prove that $(\mathcal{S}, \preceq_M)$ is a lattice. Furthermore, by the symmetry of meet and join operations, we only need to prove that the join of stable matchings is still a stable matching. Formally, for any $\mu_1, \mu_2 \in \mathcal{S}$, we need to prove that the matching $\mu = \mu_1 \lor_M \mu_2$ defined by $\mu(m) = \mu_1(m) \lor_m \mu_2(m)$ for all $m \in M$ is a stable matching, where $\lor_m$ is the join operation under the total order $\preceq_m$ (i.e., the one preferred more by $m$).
        
        We continue to use the notation from the lemma. For $i \in M(\mu_1) \cup W(\mu_2)$, let $\mu(i) = \mu_1(i)$; otherwise, let $\mu(i) = \mu_2(i)$. By the lemma, both $\mu_1$ and $\mu_2$ map the set $M(\mu_1) \cup W(\mu_2)$ to itself, so $\mu$ is a well-defined matching. Since $\mu_1$ and $\mu_2$ are both stable, there are no blocking individuals, and $\mu$ is likewise free of them. Suppose $(m, w)$ is a blocking pair for $\mu$. If $m \in M(\mu_1)$, then $\mu_2(m) \prec_m \mu_1(m) = \mu(m) \prec_m w$. At this point, if $w \in W(\mu_2)$, then $\mu_1(w) = \mu(w) \prec_w m$, making $(m, w)$ a blocking pair for $\mu_1$, which is a contradiction; otherwise, $w \in W \setminus W(\mu_2)$, so $\mu_2(w) = \mu(w) \prec_w m$, making $(m, w)$ a blocking pair for $\mu_2$, which is also a contradiction. Similarly, the case where $m \in M \setminus M(\mu_1)$ can only lead to contradictions. By proof by contradiction, such a blocking pair does not exist. Therefore, $\mu_1 \lor_M \mu_2$ is a stable matching. The proposition is proved.

Finally, among all stable matchings, the sets of unmatched men and women are invariant.

???+ note "Theorem 4 (McVitie and Wilson, 1970)"
    Let $\mu_1$ and $\mu_2$ be two stable matchings. Then the sets of fixed points of $\mu_1$ and $\mu_2$ are identical.
    
    ??? note "Proof"
        Suppose there exists $m \in M$ such that $\mu_1(m) = m$ and $\mu_2(m) \neq m$ holds for some pair $\mu_1, \mu_2 \in \mathcal{S}$. At this point, we have $m \in M(\mu_2)$. By the lemma, $m = \mu_1(m) \in W(\mu_1)$, which contradicts $m \in M$. Therefore, no such $m \in M$ exists. Similarly, no such $w \in W$ exists. Thus, the set of fixed points must be identical for any two stable matchings.

In addition to the properties discussed in this section, stable matchings possess several desirable strategic properties. For more details on these topics, please refer to the literature listed at the end of this article.

## Related Problems

Stable matching and its similar problems also appear in many other contexts.

### College Admissions Problem

If we relax the one-to-one matching restriction in the stable marriage problem to allow many-to-one matching, we obtain the **college admissions problem**. In this setting, a college can admit multiple students as long as it does not exceed its enrollment quota; however, each student is still allowed to attend at most one college. Similar scenarios also appear in company hiring, hospital residency matching, etc.

The Gale–Shapley algorithm still applies to this type of problem. For example, in the student-proposing Gale–Shapley algorithm, colleges can maintain a waitlist of a length not exceeding their quota, simply rejecting the applications of the worst students whenever the number of applications exceeds the quota. The previous discussion on the properties of stable matchings still applies to this scenario. In particular, the counterpart to Theorem 4 states that among all stable matchings, the number of students that each college can admit is fixed. This is also known as the **rural hospitals theorem**, because it implies that no matter how the matching mechanism is altered, as long as the resulting matching is stable, rural hospitals that cannot fill their resident quotas will never be able to fill them.

### Stable Roommates Problem

If we relax the condition in the stable marriage problem that requires matching between individuals of opposite sexes, we obtain the **stable roommates problem**. In this setting, there are initially a number of students who need to be paired up as roommates. A stable matching is not guaranteed to exist for this problem. Irving proposed an algorithm in 1985 that can solve this problem in $O(n^2)$ time.

### Housing Market Problem

In the stable marriage problem, two groups of individuals have preferences over each other, making it a two-sided matching problem. In addition, one-sided matching problems can also be considered. A common scenario is the **housing market problem**. There are $n$ residents, each initially owning one house. Each person has a strict preference ordering over all houses. Now, these houses need to be reassigned to the residents such that no resident is assigned a house worse than their initial one, and no subset of residents can privately trade their properties to achieve a more satisfactory outcome. This problem can be solved in $O(n^2)$ time using the Top Trading Cycle algorithm. Problems of this type also appear in scenarios such as kidney exchanges.

## Practice Problems

-   [UOJ 41. [Tsinghua Training 2014] Matrix Transformation](https://uoj.ac/problem/41)
-   [Codeforces 1147 F. Zigzag Game](https://codeforces.com/problemset/problem/1147/F)

## References and Notes

-   [What is an Algorithm: How to Find Stable Marriages - Matrix67](https://matrix67.com/blog/archives/2976)
-   [Gale–Shapley Algorithm: Finding Stable Matchings in Bipartite Graphs](https://reimuyk.github.io/2021-03-24-Gale-Shapley-Algorithm/)
-   [Stable matching problem - Wikipedia](https://en.wikipedia.org/wiki/Stable_matching_problem)
-   [Lattice of stable matchings - Wikipedia](https://en.wikipedia.org/wiki/Lattice_of_stable_matchings)
-   [Stable roommates problem - Wikipedia](https://en.wikipedia.org/wiki/Stable_roommates_problem)
-   [Top trading cycle - Wikipedia](https://en.wikipedia.org/wiki/Top_trading_cycle)
-   [Stable matching: Theory, evidence, and practical design - the 2012 Nobel Prize in Economics](https://www.nobelprize.org/uploads/2018/06/popular-economicsciences2012.pdf)
-   [Notes on Matching and Market Design by Xiang Sun](https://www.xiangsun.org/wp-content/uploads/2013/02/notes-2015-matching.pdf)
-   Gale, David, and Lloyd S. Shapley. "College admissions and the stability of marriage." The American Mathematical Monthly 69, no. 1 (1962): 9-15.
-   Irving, Robert W. "An efficient algorithm for the stable roommates problem." Journal of Algorithms 6, no. 4 (1985): 577-595.
-   Knuth, Donald Ervin. "Mariages stables et leurs relations avec d’autres problèmes combinatoires." Les Presses de l’Université de Montréal (1976).
-   McVitie, David G., and Leslie B. Wilson. "Stable marriage assignment for unequal sets." BIT Numerical Mathematics 10, no. 3 (1970): 295-309.
-   Roth, Alvin E., and Marilda Sotomayor. "Two-sided matching." Handbook of game theory with economic applications 1 (1992): 485-541.
-   Roth, Alvin E. "Deferred acceptance algorithms: History, theory, practice, and open questions." International Journal of Game Theory 36, no. 3-4 (2008): 537-569.
