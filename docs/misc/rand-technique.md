author: Ir1d, partychicken, ouuan, Marcythm, TianyiQ

## Overview

Prerequisites: [Random Functions](../misc/random.md) and [Basics of Probability](../math/probability/basic-conception.md)

This article provides a simple classification of randomization-related techniques in OI/ICPC and introduces each category. This article also introduces some methods that are rarely used in OI/ICPC but are stylistically similar; these contents are marked with `(*)`.

This classification does not represent a broad consensus and certainly cannot cover all possibilities, so it is for reference only.

**Notation and Conventions**:

-   $\mathrm{Pr}[A]$ denotes the probability that event $A$ occurs.
-   $\mathrm{E}[X]$ denotes the expectation of random variable $X$.
-   The assignment operator $:=$ denotes the introduction of a new quantity, e.g., $Y:=1926$ means introducing a quantity $Y$ with the value $1926$.

## Covering Target Elements with Random Sets

There is one (or more) solution we want within a vast solution space. We can try casting our net multiple times; as long as we catch the target solution once, we succeed.

### Example: 3-Coloring Decision

???+ note "Problem"
    Given a simple undirected graph with $n$ nodes and $m$ edges, color each node with one of three colors $\{R, G, B\}$ such that no two neighbors have the same color, or report that no solution exists.

For each node $v$, independently and uniformly choose a color $C_v$ from $\{R, G, B\}$ and stipulate that $v$ **must not** be colored with $C_v$. The probability that an optimal solution happens to satisfy these constraints is clearly $\big(\frac 23\big)^n$.

Under these constraints, for a pair of neighbors $(u, v)$, the requirement that "$u$ and $v$ have different colors" is equivalent to the following "implication" relationship:

-   For all colors $X$ other than $C_u$ and $C_v$, if $u$ is colored with $X$, then $v$ must be colored with $\{R, G, B\}\setminus\{X, C_v\}$.

Thus, we can set a boolean variable $B_v$ for each $v$, where its value represents which of the two remaining colors $v$ is colored with. With the 2-SAT model, this problem can be solved with $O(n+m)$ complexity.

By doing this, the success probability of a single run is $\big(\frac 23\big)^n$. By repeating the algorithm $-\big(\frac 32\big)^n\log \epsilon$ times and outputting the solution if one is found, we can guarantee a success probability of $1-\epsilon$. (See "Analysis of Probability Bounds" later in this article.)

***

**Review**: In this problem, the "solution space" is the set $\{R, G, B\}^n$. We search for the "target solution"—a valid coloring scheme—within a narrowed range by randomly imposing constraints each time.

### Example: [CodeChef SELEDGE](https://www.codechef.com/problems/SELEDGE)

???+ note "Brief Problem Statement"
    Given an undirected graph where both nodes and edges have non-negative weights, find a set of edges $S$ with size $\leq K$ to maximize the sum of weights of nodes connected to $S$ minus the sum of weights of edges in $S$. A node's weight is counted only once.

Observation: If the selected edges contain a chain of three edges, removing the middle one is never worse; if the selected edges contain several edges forming a cycle, removing any one of them is never worse.

Corollary: The edge set chosen by the optimal solution must form a collection of disjoint "star graphs" (i.e., trees with a diameter of at most 2).

Corollary: The edge set chosen by the optimal solution must form a bipartite graph.

We independently and uniformly color each node either black or white, and require that this coloring scheme happens to be the black-white coloring scheme corresponding to the optimal solution.

Attempt to calculate the probability that the optimal solution satisfies this requirement:

-   Consider a star graph with $n$ nodes; it clearly has 2 coloring schemes, so the probability that it is colored correctly is $\dfrac 2{2^n}=2^{1-n}$.
-   Suppose the number of nodes in each star in the optimal solution is $a_1, \cdots, a_l$; then we must have $(a_1-1)+\cdots+(a_l-1)\leq K$, where $K$ is the maximum number of edges that can be selected.
-   Thus, the probability that all stars are colored correctly is $2^{1-a_1}\cdots 2^{1-a_l}\geq 2^{-K}$.

Under the above requirements, attempt to build a min-cost max-flow model to calculate the optimal answer:

-   Build a bipartite graph with white nodes on the left connected to $S$, and black nodes on the right connected to $T$.
    -   For a white node $v$, add an edge from $S$ to it with capacity 1 and cost $-A_v$, and an edge with capacity $\infty$ and cost 0.
    -   For a black node $v$, add an edge from it to $T$ with capacity 1 and cost $-A_v$, and an edge with capacity $\infty$ and cost 0.
-   For an edge $(u, v, B)$ in the original graph where $u$ is white and $v$ is black, add an edge from $u$ to $v$ with capacity 1 and cost $B$.
-   By restricting the total flow to be at most $K$ in this graph, the negation of the minimum cost is the answer.

When solving with SPFA min-cost flow, the complexity is $O\big(K^2(n+m)\big)$. Proof:

-   First, it is clear that the number of SPFA runs is $\leq K$.
-   Then, in one SPFA run, any node enters the queue at most $O(K)$ times. This is because:
    -   At any time, there are no more than $3K$ edges with flow; otherwise, it would mean more than $K$ edges were selected in the original graph.
    -   For any augmenting path of length $L$, at least $\dfrac L2-2$ edges are reverse edges of edges with flow, because forward edges always point from the left side of the graph to the right, and only these reverse edges point from the right to the left.
    -   Combining these two, the length of any augmenting path is at most $6K+4$.
-   In summary, the complexity is $O\big(K^2(n+m)\big)$.

Similar to the previous problem, we need to repeat the entire process $-2^K \log\epsilon$ times to obtain a success probability of $1-\epsilon$. The total complexity is $O\big(2^KK^2(n+m)\cdot -\log\epsilon\big)$.

## Hitting a Target Set with Random Elements

We need to identify an arbitrary element within a set. To do this, we select elements randomly, hoping to hit the target set exactly.

### Example: [Gym 101550I](https://codeforces.com/gym/101550/attachments)

???+ note "Brief Problem Statement"
    There is a graph shaped like two parallel chains connected by two parallel edges. Given several simple paths on this graph (each representing a call), choose the minimum number of edges to place wiretaps such that every given path contains at least one wiretap.

The entire graph can be decomposed into a cycle plus four chains extending from the cycle. For any one of these four chains (denoted as $C$), consider how to place wiretaps on this chain. It is easy to obtain a strategy using a greedy algorithm that satisfies the following conditions:

-   Under the premise of intercepting all calls occurring within $C$, the number of wiretaps used is minimized.
-   Under the previous premise, the shortest distance from the wiretaps on $C$ to the cycle is minimized.
    -   The purpose of this requirement is to intercept as many calls as possible that have exactly one endpoint within $C$.

Next, consider the 4 edges where the chains meet the cycle, and brute-force enumerate whether wiretaps are placed on these edges. Clearly, if we want to intercept calls that span across the chains and the cycle, placing wiretaps on these 4 edges is optimal. Now, we can categorize the call routes as follows:

1.  Call routes entirely within a chain. These have already been intercepted and can be ignored.
2.  Call routes spanning across a chain and the cycle that have already been intercepted. These can be ignored.
3.  Call routes spanning across a chain and the cycle that have not been intercepted. We can directly truncate the part within the chain (since the wiretap placement strategy on the chains is fixed) and only keep the part on the cycle.
4.  Call routes entirely within the cycle.

Thus, the problem is reduced to a problem on a cycle.

Suppose the optimal solution places wiretaps on a set of edges $S$ on the cycle. If we have already determined any element $e \in S$, we can:

-   Break the cycle into a chain at $e$.
-   Greedily find the next edge to place a wiretap starting from $e$. Note that with appropriate preprocessing, each greedy step can be performed in $O(1)$ time.
-   Solve the problem in $O(|S|)$ time.

We consider randomly selecting an edge $e'$ on the cycle, assuming $e' \in S$, and then executing the above process, repeating this multiple times to take the optimal result.

Analysis of single-run complexity:

-   Observation: Let $S'$ be the optimal solution among all strategies that select $e'$. Then $|S'| \leq |S| + 1$.
-   Thus, the single-run complexity is $O(|S'|) = O(|S|)$.

Analysis of success probability:

-   Clearly, the single-run success probability is $\dfrac{|S|}{n}$, where $n$ is the length of the cycle.
-   Therefore, we need to repeat $-\dfrac{n}{|S|} \log \epsilon$ times to achieve a success probability of $1 - \epsilon$.

In summary, the complexity of this algorithm is $O\left(|S| \cdot -\dfrac{n}{|S|} \log \epsilon\right) = O(-n \log \epsilon)$.

### Example: [CSES 1685 New Flight Routes](https://cses.fi/problemset/task/1685)

???+ note "Brief Problem Statement"
    Given a directed graph, add the minimum number of edges to make the graph strongly connected, and output the construction.

First, condense the strongly connected components (SCCs) of the original graph. Our goal is clearly to ensure that every sink can reach every source.

It is not hard to prove that we will only add edges from sinks to sources, because any other edge can be mapped to a connection from a sink to a source that is at least as effective.

A core operation is to take a sink $t$ and a source $s$ (they do not need to be in the same weakly connected component) and add an edge $t \to s$ such that **neither $s$ nor $t$ remains a sink or a source** (referred to as Target I). Ideally, this operation reduces the number of sinks and sources by one each time. We repeat this until only one sink or one source remains, which is a trivial case. From this, we conjecture that the answer is the maximum of the number of sources and the number of sinks.

It is not hard to find that the necessary and sufficient condition for the above operation to achieve Target I is: $t$ has a predecessor other than $s$, and $s$ has a successor other than $t$. It can be proven (proof provided later) that for any DAG with at least two sources and at least two sinks, such an $(s, t)$ pair exists; however, the existence conclusion does not help us construct the solution, so further analysis is needed.

-   Having this necessary and sufficient condition is not enough to directly derive an algorithm, mainly because adding an edge $t \to s$ might affect the validity of other $(s', t')$ pairs, which is difficult to handle.

Note that we know very little about the relationship between sources and sinks (even checking reachability between an $s-t$ pair requires DFS + bitset preprocessing, which is not feasible within the time limit), which suggests we need a very general and powerful property.

Observation: There are at most $n + m - 1$ pairs of $(s, t)$ that do not satisfy Target I, where $n$ is the number of sources and $m$ is the number of sinks.

-   Reason: For each such pair $(s, t)$, if we view it as an edge between $s$ and $t$, the graph formed by all these edges looks like several disjoint chains, so the number of edges does not exceed the number of vertices minus one.
-   The motivation for this observation is that to apply existence conclusions to algorithms, the prerequisite step is often to strengthen qualitative results into quantitative ones.

Corollary: If we select $(s, t)$ uniformly at random, the probability of satisfying the aforementioned requirements is $\geq \dfrac{(n-1)(m-1)}{nm}$.

-   Note that this conclusion is strictly stronger than the previously given existence conclusion.

Corollary: If we independently and randomly select $\dfrac{\min(n, m)}{2}$ pairs of $(s, t)$ that do not share common elements and perform the operations **sequentially** (i.e., adding edges $t \to s$), the probability that all these operations satisfy Target I is $\geq \dfrac{1}{4}$.

-   Reason:

$$
\begin{aligned}
&\phantom{=\ }\dfrac {(n-1)(m-1)}{nm}\cdot\dfrac{(n-2)(m-2)}{(n-1)(m-1)}\cdots\dfrac{(n-k)(m-k)}{(n-k+1)(m-k+1)}\\
&=\dfrac{(n-k)(m-k)}{nm}\\
&\geq \dfrac 14
\end{aligned}
$$

After selecting $k$ pairs of $(s, t)$, checking whether they all satisfy Target I is simple: just run the SCC condensation again and check if both $n$ and $m$ have decreased by $k$. Note that if we reduce $k = \dfrac{\min(n, m)}{2}$ each time, $\min(n, m)$ will necessarily become 1 within $O(\log(n + m))$ rounds, reducing it to the trivial case.

???+ note "Algorithm Pseudocode"
    ```text
    while(n>1 and m>1):
        randomly choose k=min(n,m)/2 pairs (s,t)
        add edge t->s for all these pairs
        if new_n>n-k or new_m>m-k:
            roll_back()
    solve_trivial()
    ```

The complexity is $O((|V| + |E|) \log |V|)$.

***

**Review**: We need to identify an arbitrary pair $(s, t)$ that can achieve Target I. To do this, we select $(s, t)$ randomly.

## Utilizing Properties of Random Data

If a problem's input is randomly generated, we may be able to solve it by exploiting the properties of random data. In some cases, even if the data is not randomly generated, we can use randomization to impart certain properties of random data to it, thereby helping to solve the problem.

### Example: Randomized Incremental Method

Randomly generated element sequences may possess properties such as "the expected number of changes to the prefix optimal solution is very small." The randomized incremental method achieves these properties by randomly shuffling the input sequence.

See [Randomized Incremental Method](../geometry/random-incremental.md) for details.

### Example: Randomized Solution for [TopCoder MagicMolecule](https://archive.topcoder.com/ProblemStatement/pm/11705)

???+ note "Problem Summary"
    Given an undirected graph with $n$ vertices, each having a weight, find the clique with the maximum total vertex weight among all cliques of size at least $\dfrac {2n}3$.
    
    $n\leq 50$

It is not difficult to think of a meet-in-the-middle approach. Divide the vertex set evenly into two halves $V_L$ and $V_R$ (each of size $\dfrac n2$). Calculate an array $f_{L,k}$, representing the maximum weight sum of all cliques of size $\geq k$ within the vertex set $L \subseteq V_L$. Then, iterate through every clique $C_R$ in the right half, calculate which vertices in the left half are connected to all vertices in $C_R$ (let this set be $N_L$), and update the answer using $f_{N_L,\frac 23 n-|C_R|}+\textit{value}(C_R)$.

-   Note that we can transition each $f_{L,k}$ in $O(1)$. Specifically, take $d$ as any element in $L$, and discuss by cases:
    -   Assume $d$ is not in the clique in the optimal solution: transition from $f_{L\setminus \{d\},k}$.
    -   Assume $d$ is in the clique in the optimal solution: transition from $f_{L\cap N(d),k-1}+\textit{value}(d)$, where $N(d)$ is the set of neighbors of $d$.
    -   Don't forget to update $f_{L,k}$ using $f_{L,k+1}$.

This approach will time out. Let's try to optimize:

-   Divide the vertex set using a uniform random partition. In this way, the optimal clique $C_{res}$ will also be split evenly with a significant probability (i.e., $|C_{res}\cap V_L|=|C_{res}\cap V_R|$).
    -   Of course, $|C_{res}|$ might be odd. For simplicity, assume it is even; the odd case does not fundamentally change the approach.
    -   Experiments show that trying about 20 random partitions will satisfy this property with high probability. That is, if our algorithm relies on the property that "$C_{res}$ is split evenly," repeating the algorithm 20 times and taking the best result will also guarantee the correct answer with high probability.
-   With this property, we can directly fix the size of the left clique $L$ and the right clique $C_R$ to be $\geq \dfrac n3$. This brings two improvements to the complexity:
    -   The dimension recording the size can be removed from $f$.
    -   Since we only need to consider cliques of size $\geq \dfrac n3$, the number of left cliques $L$ and right cliques $C_R$ to consider is significantly reduced to about $1.8\cdot 10^6$.
-   The bottleneck now becomes finding the weight sum of a subset on one side, as this requires $O\big(2^{|V_L|}+2^{|V_R|}\big)$ preprocessing.
    -   Solution: Split $V_L$ and $V_R$ again; when querying the weight sum of a subset, split the subset into two halves, query them, and add the answers together.
-   This allows the problem to be solved.

***

**Review**: A random set has the property that "the difference in the number of elements between the two halves is not too extreme," and we obtained this property through random partitioning.

## Randomization for Hashing

### Example: [UOJ #207 Uncle Coder Travels to Changsha](https://uoj.ac/problem/207)

???+ note "Problem Summary"
    Maintain a dynamically changing tree and a dynamic set of vertex pairs. You need to support:
    
    -   Edge deletion and addition. It is guaranteed that the graph remains a tree.
    -   Adding/deleting a vertex pair.
    -   Given an edge $e$, determine if $e$ lies on the simple path between $s$ and $t$ for every vertex pair $(s,t)$ in the set.

For each edge $e$ in the graph, we define the set $S_e$ as the set of critical paths (i.e., the $(a,b)$ pairs in the problem) that pass through this edge. Consider dynamically maintaining the hash value of the set $S_e$ for each edge, so that we can easily determine if $S_e$ is equal to the entire set (i.e., whether $e$ is a "mandatory path").

The hashing method is to assign a random non-negative integer $H_{(a,b)}$ within $2^{64}$ to each $(a,b)$, and the hash value of a set is the XOR sum of the $H$ values of its elements.

In this way, the hash value of any fixed non-empty set must follow a uniform distribution over $R:=\left\{0,1,\cdots,2^{64}-1\right\}$ (in other words, the hash value range is $R$, and the probability of taking each value is equal). This is because:

1.  A single $H_{(a,b)}$ obviously follows a uniform distribution.
2.  The XOR sum of two independent random variables that follow a uniform distribution over $R$ must also follow a uniform distribution over $R$. The proof is straightforward.

Thus, the accuracy of this algorithm is guaranteed.

As for how to maintain this hash value, using an LCT (Link-Cut Tree) is sufficient.

### Example: [CodeChef PANIC](https://www.codechef.com/problems/PANIC) and Error Rate Analysis

The general approach for this problem is:

1.  It can be proven[^ref1] that $S(N)$ satisfies an $O(K)$-order linear recurrence relation with respect to $N$.
2.  Use the Berlekamp-Massey (BM) algorithm to find this recurrence.
3.  Using the recurrence, calculate $S(N)$ via the Cayley-Hamilton theorem.

We focus here only on the second part: how to find a recurrence for a sequence of matrices. Thus, we only need to consider the following problem:

???+ note "Problem"
    Given a sequence of matrices, the sequence satisfies a homogeneous linear recurrence relation modulo $P:=998244353$ (where scalar multiplication and addition in the recurrence are defined as matrix scalar multiplication and addition). Find the shortest recurrence relation.

If a sequence of matrices satisfies a recurrence $F$, then each of its entries must also satisfy $F$. However, if we find the shortest recurrence $F'$ for a specific entry, $F'$ might be shorter than $F$, which leads to issues.

Solution: Assign a random weight $x_{i,j} < P$ to each entry $(i,j)$ of the matrix. Then, for each matrix in the sequence, calculate the weighted sum of all its entries modulo $P$. Form a sequence from these sums and run the BM algorithm on the resulting sequence.

Error rate analysis:

-   Suppose the above method yields an $l$-order recurrence $F'$ that is different from $F$ (and clearly no longer than $F$).
-   Since the matrix sequence does not satisfy $F'$, there must exist some position $(i,j)$ in the matrix such that the sequence $S_{i,j}$ corresponding to that position does not satisfy $F'$ at some $N$. That is:

$$
S(N)_{i,j}-F'_1S(N-1)_{i,j}-\cdots-F'_lS(N-l)_{i,j}\not\equiv 0\pmod {P}
$$

-   Assuming $(i,j)$ is the only position that does not satisfy it, we must have:

$$
T_{i,j}:=\Big(x_{i,j}\cdot\big(S(N)_{i,j}-F'_1S(N-1)_{i,j}-\cdots-F'_lS(N-l)_{i,j}\big)\bmod P\Big)=0
$$

-   Clearly, this holds only if $x_{i,j}=0$, which occurs with probability $P^{-1}$.
-   What if there are multiple positions that do not satisfy it?
    -   For each such position $(i,j)$, it is easy to prove that $T_{i,j}$ follows a uniform distribution over $R:=\{0,1,\cdots,P-1\}$.
    -   The sum of several independent random variables, each following a uniform distribution over $R$, remains uniformly distributed over $R$ modulo $P$. The proof is straightforward.
    -   Thus, the error rate in this case is also $P^{-1}$.

### Example: [UOJ #552 Isomorphism Testing Duck](https://uoj.ac/problem/552) and Error Rate Analysis

???+ note "Brief Problem Statement"
    Given two directed graphs $G_0, G_1$ with lowercase letters as edge weights, calculate the "multiset of strings corresponding to all paths" (which may be an infinite set) for each graph, and determine if these two multisets are equal. If they are not equal, output the shortest string such that its number of occurrences in the two multisets is different.

Let $f_{K,i,j}$ be the hash value of the multiset of all strings corresponding to paths of length $j$ starting from node $i$ in graph $G_K$. Consider each state in increasing order of $j$; during the transition, enumerate the outgoing edges of $i$ and fix that edge as the first edge of the path.

To determine if there exists a "bad string" of length $=L$, simply "aggregate" $\{f_{0,*,L}\}$ and $\{f_{1,*,L}\}$ respectively and compare them (the wildcard `*` here represents every node; for example, $\{f_{0,*,L}\}$ denotes the set of all $f_{0,i,L}$ where $i$ ranges over all nodes). The official editorial[^ref2] proves that the shortest bad string (if it exists) has a length not exceeding $n_1+n_2$, so the complexity of this solution is reliable.

Next, consider the specific hashing method. Note that the conventional hashing method—mapping a string $a_1a_2\cdots a_k$ to $(a_1+Pa_2+P^2a_3+\cdots+P^{k-1}a_k)\bmod Q$ and setting the hash of the multiset as the sum of the hashes of its elements modulo $Q$—does not work here. A counterexample is that the sets `{"ab","cd"}` and `{"cb","ad"}` have the same hash value regardless of the choice of $P$ and $Q$.

The problem with the above approach is that the hash of a string is a sum, so each term can be extracted and rearranged. To avoid this, we consider changing the hash value to a product. Furthermore, the commutative property of multiplication makes different positions indistinguishable; to avoid this, we assign different weights to different positions.

For each pair $(c,j)$ (where $c$ is a character and $j$ is an integer representing the position of $c$ in a string), we pre-generate a random number $x_{c,j}$. Then, we map the string $a_1a_2\cdots a_k$ to $x_{a_1,1}x_{a_2,2}\cdots x_{a_k,k}\bmod Q$ (where $Q$ is a **randomly chosen** prime), and set the hash of the multiset to be the sum of the hashes of its elements modulo $Q$. Next, we analyze its error rate.

???+ note "(*) Schwartz–Zippel Lemma"
    Let $f\in F[z_1,\cdots,z_k]$ be a non-zero polynomial of degree $d$ in $k$ variables over a field $F$. Let $S$ be a finite subset of $F$. Then there are at most $d\cdot |S|^{k-1}$ tuples $(z_1,\cdots,z_k)\in S^k$ such that $f(z_1,\cdots,z_k)=0$.
    
    ??? note "If you don't know what a field is"
        You only need to remember that these two things are fields:
        
        1.  The residue system modulo a prime, along with its operations.
        2.  The set of real numbers, along with its operations.
    
    Corollary: If $z_1,\cdots,z_k$ are chosen independently and uniformly at random from $S$, then $\mathrm{Pr}\big[f(z_1,\cdots,z_k)=0\big]\leq \dfrac d{|S|}$.

Let $F$ be the field corresponding to the residue system modulo $Q$. For $L\leq n_1+n_2$, $\sum\limits_i f_{0,i,L}$ and $\sum\limits_i f_{1,i,L}$ correspond to $L$-degree multivariate polynomials $P_0, P_1$ over $F$ with respect to the set of variables $\{x_{*,*}\}$.

If the hash values of two different multisets of strings are the same, there are two possibilities:

1.  $P_0\equiv P_1\pmod {Q}$, meaning the coefficients of each term in $P_0$ and $P_1$ are equal modulo $Q$.
2.  $P_0\not\equiv P_1\pmod {Q}$, but $P_0(x_{*,*})\equiv P_1(x_{*,*})\pmod {Q}$, meaning $P_0$ and $P_1$ are not identical, but the chosen set $\{x_{*,*}\}$ happens to make their values equal at this point.

Analyzing the probability of the former:

-   Observation: For any $A\neq B; A,B\leq N$ and a randomly chosen prime $Q\leq Q_{\max}$, we have:

$$
\mathrm{Pr}\big[A\equiv B\pmod {Q}\big]=O\Big(\dfrac{\log N \log Q_{max}}{Q_{max}}\Big)
$$

-   This is because any $Q$ that satisfies $A\equiv B$ must satisfy $Q\mid(A-B)$. There are at most $\omega(A-B)\leq \log_2 N$ such primes. By the Prime Number Theorem, there are $\Theta\Big(\dfrac {Q_{\max}}{\log Q_{\max}}\Big)$ distinct primes up to $Q_{\max}$. Dividing the two gives the above expression.
-   In the observation above, let $A, B$ (where $A\neq B$) be the coefficients of a specific term in $P_0$ and $P_1$ (which equals the number of occurrences of the corresponding string in $G_0$ and $G_1$). Since $A, B\leq (m_1+m_2)^{L}$, we get:

$$
\mathrm{Pr}\big[A\equiv B\pmod {Q}\big]=O\Big(\dfrac{L\log (m_1+m_2) \log Q_{max}}{Q_{max}}\Big)
$$

-   Thus, choosing $Q_{\max}\approx 10^{12}$ is more than sufficient. If the machine cannot support such large integer arithmetic, double hashing can be used instead.

Analyzing the probability of the latter:

-   In the Schwartz–Zippel Lemma:
    -   Let the field $F$ be the residue system modulo $Q$.
    -   Let $f(x_{*,*})=P_0(x_{*,*})-P_1(x_{*,*})$ be a non-zero polynomial of degree $L$.
    -   Let $S=F$.
-   We get: the probability is $\leq \dfrac LQ$.

Note that we need to ensure correctness for every $L$. To be rigorous, one should use the Union Bound (see below).

In practice, we do not necessarily need to choose the modulus randomly, because—for example—using your birthday as the modulus is effectively equivalent to a random number.

[^ref1]: Reference 1: [Link to relevant paper/blog]
[^ref2]: Reference 2: [Link to official editorial]

### Example: (*) Number of Distinct Elements in a Submatrix

???+ note "Problem"
    Given an $n \times m$ matrix, answer $q$ queries for the number of distinct elements in a continuous submatrix. An online algorithm is required.
    
    You are allowed a relative error of $\epsilon$ and an error rate of $\delta$. In other words, for at least $(1-\delta)q$ queries, you must provide an answer with a relative error of no more than $\epsilon$.
    
    $n \cdot m \leq 2 \cdot 10^5; q \leq 10^6; \epsilon = 0.5, \delta = 0.2$

Lemma: Let $X_{1 \cdots k}$ be independent random variables uniformly distributed in $[0, 1]$. Then $\mathrm{E}\big[\min\limits_i X_i\big] = \dfrac{1}{k+1}$.

-   Proof: Consider a unit circle with $k+1$ points distributed uniformly at random in terms of **relative position** at locations $0, X_1, X_2, \dots, X_k$. Then $\min\limits_i X_i$ is equal to the length of a specific segment among the $k+1$ gaps. Since these gaps are "symmetric," the expected length of any specific gap is $\dfrac{1}{k+1}$.

We take $k$ to be the number of distinct elements and use the lemma above to estimate $k$ from $\min\limits_i X_i$.

Consider using a hash function to map each element in the matrix uniformly and independently to a real number in $[0, 1]$, such that equal elements map to equal real numbers. Thus, the set of real numbers corresponding to all elements in a submatrix, after removing duplicates, is exactly an instance of the set $\{X_1, \dots, X_k\}$, where $k$ is the number of distinct elements in the submatrix.

We then obtain the algorithm:

1.  Assign a hash value in $[0, 1]$ to each element in the matrix. To ensure randomness, the hash function can be implemented using a `map` and a random number generator: every time a new value is encountered, assign it a random hash value.
2.  To answer a query, find the minimum hash value $M$ in the submatrix and output $\dfrac{1}{M} - 1$.

However, this algorithm is not satisfactory. The expectation of its output is $\mathrm{E}\Big[\dfrac{1}{\min\limits_i X_i} - 1\Big]$, which is not equal to $\dfrac{1}{\mathrm{E}\big[\min\limits_i X_i\big]} - 1 = k$, but (as can be proven) is equal to $\infty$.

In other words, we cannot directly place the single sample of $\min\limits_i X_i$ in the denominator; we must first calculate its expectation and then place the expected value in the denominator.

How do we calculate the expectation? By averaging multiple random samples.

We use $C$ sets of different hash functions to perform the process described above. When answering a query, we calculate $C$ different $M$ values, compute their average $\overline M$, and output $(\overline M)^{-1} - 1$.

Experiments show that $C \approx 80$ is sufficient to meet the requirements. The rigorous proof is tedious and is omitted here.

Finally, how to find the minimum in a submatrix? Use a 2D Sparse Table. Preprocessing takes $O(nm \log n \log m)$, and queries take $O(1)$.

## Other Applications of Randomization in Algorithms

Other roles of randomization include:

-   Preventing test case designers from using targeted data to break the algorithm. For example, randomly shuffling the order of neighbors during a search.
-   Ensuring that "operations" performed during the algorithm have (in some sense) uniformity. For example, the [Simulated Annealing](../misc/simulated-annealing.md) algorithm.

In these scenarios, randomization is often (though not always) associated with "hacking" or heuristic approaches.

### Example: [TJOI2015] Linear Algebra](https://loj.ac/problem/2100)

The standard algorithm for this problem is network flow, but here we adopt a heuristic approach:

-   Randomly pick a position, flip its value, check the size, and update the answer.

??? note "Code"
    ```cpp
    #include <algorithm>
    #include <cstdlib>
    #include <cstring>
    #include <iostream>
    
    int n;
    
    int a[510], b[510], c[510][510], d[510];
    int p[510], q[510];
    
    int maxans = 0;
    
    void check() {
      memset(d, 0, sizeof d);
      int nowans = 0;
      for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) d[i] += a[j] * c[i][j];
      for (int i = 1; i <= n; i++) nowans += (d[i] - b[i]) * a[i];
      maxans = std::max(maxans, nowans);
    }
    
    int main() {
      srand(19260817);
      std::cin >> n;
      for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) std::cin >> c[i][j];
      for (int i = 1; i <= n; i++) std::cin >> b[i];
      for (int i = 1; i <= n; i++) a[i] = 1;
      check();
      for (int T = 1000; T; T--) {
        int tmp = rand() % n + 1;
        a[tmp] ^= 1;
        check();
      }
      std::cout << maxans << '\n';
    }
    ```

### Example: (*) Randomized Heap[^ref3]

The most common implementation of a mergeable heap is the Leftist Tree, which ensures merge complexity by maintaining tree height to keep the tree "left-leaning." However, maintaining tree height is cumbersome, and we prefer to avoid it.

We can consider using a Randomized Heap, where we swap children randomly instead of based on tree height.

???+ note "Code"
    ```cpp
    struct Node {
      int child[2];
      long long val;
    } nd[100010];
    
    int root[100010];
    
    int merge(int u, int v) {
      if (!(u && v)) return u | v;
      int x = rand() & 1, p = nd[u].val > nd[v].val ? u : v;
      nd[p].child[x] = merge(nd[p].child[x], u + v - p);
      return p;
    }
    
    void pop(int &now) { now = merge(nd[now].child[0], nd[now].child[1]); }
    ```

A randomized heap has no hard or soft requirements on the shape of the heap; the expected complexity of the merge operation holds for any two heaps (as parameters to the `merge` function). The proof follows.

???+ note "Proof of Expected Complexity"
    We will prove that for any heap $A$, if we start from the root and randomly choose to go left or right at each step (until we can go no further), the expected path length (number of nodes on the path) $h(A) \leq \log_2 (|A| + 1)$.
    
    -   Note that the expected complexity of merging heaps $A$ and $B$ is $O(h(A) + h(B))$, so the above conclusion guarantees the expected complexity of the randomized heap.
    
    The proof uses mathematical induction. The base case is when $A$ is an empty graph, which is trivial. Assume $A$ is non-empty.
    
    Let the two subtrees of $A$ be $L$ and $R$. Then:
    
    $$
    \begin{align} h(A)
    &=1+\frac{h(L)+h(R)}2
    \\&\leq1+\frac{\log_2(|L|+1)+\log_2(|R|+1)}2
    \\&=\log_2{2\sqrt{(|L|+1)(|R|+1)}}
    \\&\leq\log_2{\frac{2\big((|L|+1)+(|R|+1)\big)}2}
    \\&=\log_2{(|A|+1)} \end{align}
    $$
    
    Q.E.D.

## Proof Techniques Related to Randomness

Below are a few useful techniques.

Naturally, these few items are not exhaustive; if you know of a technique not listed here, you are welcome to contribute.

### Analysis of Probability Upper Bounds

See the [Concentration Inequalities](../math/probability/concentration-inequality.md) page for details.

In addition to the various inequalities mentioned in the page above, the following conclusion is frequently used during derivations:

**Use of the Natural Constant**: $\Big(1-\dfrac{1}{n}\Big)^n\leq \dfrac{1}{\mathrm{e}},\forall n\geq1$

-   The left-hand side is monotonically increasing for $n\geq 1$ and its limit at $+\infty$ is $\dfrac{1}{\mathrm{e}}$, hence this conclusion holds.
-   This tells us that if there are $n$ independent events, each occurring with probability $1-\dfrac 1n$, then the probability that all of them occur is at most $\dfrac{1}{\mathrm{e}}$.

### The "Coupling" Technique

The "coupling" technique is often used to handle more than one random object simultaneously, or to handle both random and deterministic objects at the same time.

#### Introduction: Connectivity of Random Graphs

???+ note "Problem"
    For $n \in \mathbf{N}^*; p,q\in [0,1]$ with $q\leq p$, prove that the expected number of connected components in a random graph $G_1(n,p)$ is no more than the expected number of connected components in a random graph $G_2(n,q)$. Here $G(n,\alpha)$ denotes a simple undirected graph $G$ with $n$ vertices, where each of the $\dfrac {n(n-1)}2$ possible edges exists with probability $\alpha$, and these probabilities are independent.

This conclusion seems very natural, but a rigorous proof is not that easy.

???+ note "Proof Idea"
    We imagine that these two graphs use a 01 random number generator to determine the existence of each edge, where the generator $T_1$ for $G_1$ outputs 1 with probability $p$, and the generator $T_2$ for $G_2$ outputs 1 with probability $q$. Thus, to construct a graph, we only need to run the corresponding generator $\dfrac {n(n-1)}2$ times.
    
    Now we combine the two generators into one. Consider a random number generator $T$ that outputs 0 with probability $q$, 1 with probability $p-q$, and 2 with probability $1-p$. If we run this $T$ for $\dfrac {n(n-1)}2$ times, we can construct $G_1$ and $G_2$ simultaneously. Specifically, if the output is 2, we assume neither $G_1$ nor $G_2$ has the current edge; if the output is 1, we assume only $G_1$ has the current edge; if the output is 0, we assume both $G_1$ and $G_2$ have the current edge.
    
    It is easy to verify that the $G_1$ and $G_2$ generated this way conform to their definitions, and in every instance, the edge set of $G_2$ is a subset of the edge set of $G_1$. Therefore, in every instance, the number of connected components of $G_2$ is no less than that of $G_1$; thus, the expected values naturally satisfy the same inequality.

The idea used in this proof is called "coupling," which can be understood literally. In this example, it manifests as combining two originally independent random processes into one.

#### Application: [NERC 2019 Problem G: Game Relics](https://codeforces.com/contest/1267/problem/G)

???+ note "Brief Problem Statement"
    There are several items, each with a price $c_i$. You want to obtain all items, and for this, you can perform two types of operations arbitrarily:
    
    1.  Choose an unowned item $i$ and buy it for $c_i$.
    2.  Spend $x$ to randomly draw one item from all items (including those already owned) with equal probability. If you do not yet own the item, you obtain it; otherwise, you get nothing, but you are refunded $\dfrac x2$. $x$ is an input constant.
    
    Find the expected cost under the optimal strategy.

Observation: If you choose to draw an item, you will definitely keep drawing until you obtain a new item.

-   Reason: If you draw once and do not obtain a new item, the new state is identical to the state before drawing. Therefore, if the optimal action in the old state is "draw once," the optimal action in the new state must also be "draw again."

We can calculate $f_k$ as: if we currently own $k$ distinct items, what is the expected cost to draw a new item? Based on the observation above, we can treat $f_k$ as a fixed cost, i.e., transforming it into "spend $f_k$ to randomly obtain a new item each time."

???+ note "Calculation of Expected Cost"
    Clearly $f_k=\dfrac x2 \cdot (R-1)+x$, where $R$ is the expected number of draws to obtain a new item.
    
    Lemma: If a coin has probability $p$ of landing heads, the expected number of tosses to get the first head is $\dfrac 1p$.
    
    -   Intuition: $\dfrac 1p \cdot p = 1$, so tossing this many times expects 1 head, which seems reasonable.
    -   This intuition can be formalized via the [Law of Large Numbers](https://en.wikipedia.org/wiki/Law_of_large_numbers), by considering $n\to \infty$ experiments of "tossing a coin until heads appears." Derivation details omitted.
    -   Another valid proof is to plug the definition of expectation into the calculation directly. Derivation details omitted.
    
    Clearly, the probability of obtaining a new item in one draw is $\dfrac {n-k}n$, so $R=\dfrac n{n-k}$.

Conclusion: The optimal strategy must be to draw a certain number of times, then buy all remaining items that were not drawn.

This conclusion is intuitive because $f_k$ is increasing with respect to $k$, so drawing earlier seems better than drawing later.

???+ note "Proof"
    First, consider proving a special case. We will prove:
    
    -   Random process $A$: Buy item $x$ first, then keep drawing until all items are obtained.
    -   ...is definitely not better than...
    -   Random process $B$: Keep drawing until all items except $x$ are obtained, then if $x$ is not yet obtained, buy it.
    
    Consider letting random process $A$ and random process $B$ use the same random number generator. That is, the first draw of $A$ and the first draw of $B$ will draw the same element, and the second, third, etc., will also be the same.
    
    Clearly, the number of draws for $A$ and $B$ must be equal. For an item $y\neq x$ drawn by $A$, observe that:
    
    -   The number of items held by $A$ when $y$ is drawn is definitely greater than or equal to the number of items held by $B$ when $y$ is drawn.
    
    Therefore, the single-draw cost of $B$ is no higher than that of $A$, and consequently, the total drawing cost is no higher than $A$.
    
    Clearly, the purchase cost of $B$ is also no higher than $A$. In summary, $B$ is definitely not worse than $A$.
    
    Then, this conclusion can be generalized to the general case via mathematical induction. Specifically, each time we find the last purchase in the current strategy, we can move this purchase to the very end without being worse off, based on the conclusion above. Details omitted.

Based on this conclusion, we transform the problem equivalently again: change the operation "select an item and pay the corresponding price to buy" to "randomly select an unowned item and pay the corresponding price to buy." The reason for equivalence is that since buying is only used for cleanup, it doesn't matter which one is selected.

Now we find that "drawing" and "buying" have essentially become the same operation, with the only difference being the price paid. Choosing to buy or draw has no effect on the order in which items are obtained, and every order of obtaining items is equally likely.

Observation: At any given moment, we should choose to buy if and only if the cost of the next draw (determined by the number of items already drawn) is greater than the average price of the remaining items (if equal, either is fine).

-   It can be proven that as time progresses, the growth rate of the drawing cost is no less than the growth rate of the average price of the remaining items. This shows there is only one "critical point" from drawing to buying, further verifying the previous conclusion.

Finally, we enumerate all possible states (i.e., the set of already owned elements), calculate the probability of this state occurring (number of permutations of existing elements divided by total permutations), multiply by the cost of the optimal decision in the current state (determined by the number of owned elements and the total price of remaining items), and sum them up. This process can be optimized with knapsack-style DP to solve the problem.

***

**Review**: As we can see, the coupling technique was used twice in this problem. The first time was during the proof, where we let two random processes use the same random source; the second time was transforming buying into random buying (i.e., introducing a random source), thereby "coupling" the two operations of buying and drawing into the same operation (i.e., letting the drawing and buying operations share a random source).

## References

[^ref1]: [PANIC - Editorial](https://discuss.codechef.com/t/panic-editorial/80145)

[^ref2]: [UOJ NOI Round #4 Day 2 Editorial](https://peehs-moorhsum.blog.uoj.ac/blog/6375)

[^ref3]: [Anna Gambin and Adam Malinowski, Randomized Meldable Priority Queues](https://www.researchgate.net/publication/2801527_Randomized_Meldable_Priority_Queues)
