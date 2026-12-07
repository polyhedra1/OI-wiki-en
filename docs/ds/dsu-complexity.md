author: orzAtalod

This content is reproduced and modified from [Time Complexity - A Brief Discussion on Potential Analysis](https://www.luogu.com.cn/blog/Atalod/shi-jian-fu-za-du-shi-neng-fen-xi-qian-tan), with authorization from the original author.

## Definition

### Ackermann Function

First, we define $\alpha(n)$. To do this, we must first define $A_k(j)$.

Define $A_k(j)$ as:

$$
A_k(j)=\left\{
\begin{aligned}
&j+1& &k=0&\\
&A_{k-1}^{(j+1)}(j)& &k\geq1&
\end{aligned}
\right.
$$

This is the Ackermann function.

Here, $f^i(x)$ denotes the application of $f$ to $x$ for $i$ times, i.e., $f^0(x)=x$ and $f^i(x)=f(f^{i-1}(x))$.

Next, define $\alpha(n)$ as the smallest integer such that $A_{\alpha(n)}(1) \geq n$. Note that we previously described it as $A_{\alpha(n)}(\alpha(n)) \geq n$; regardless, their growth rates are extremely slow, and their values do not exceed 4.

### Basic Definitions

Each node has a `rank`. Here, `rank` does not refer to the number of nodes, but to the height. The initial rank of a node is 0. During a merge, if the ranks of two nodes are different, the node with the smaller rank is merged into the node with the larger rank, and the rank of the larger node is not updated. Otherwise, one node is randomly merged into the other, and the rank of the root node is incremented by 1. The rank of the root node represents the height of the tree. Let $rnk(x)$ denote the rank of $x$, and similarly, let $fa(x)$ denote the parent of $x$. We always have $rnk(x)+1 \leq rnk(fa(x))$.

To define the potential function, we need an auxiliary function $level(x)$, where $level(x)=\max(k:rnk(fa(x))\geq A_k(rnk(x)))$. When $rnk(x) \geq 1$, we further define an auxiliary function $iter(x)=\max(i:rnk(fa(x))\geq A_{level(x)}^i(rnk(x)))$. For these definitions, $x$ must satisfy $rnk(x) > 0$ and $x$ must not be the root of a tree.

The definitions above might be confusing. To clarify: for a node $x$ and its parent $fa(x)$, if $rnk(x) > 0$, we can always find a pair $(i, k)$ such that $rnk(fa(x)) \geq A_k^i(rnk(x))$. Then $level(x)$ is the maximum such $k$, and under this condition, $iter(x)$ is the maximum such $i$. $level$ describes the maximum iteration level of $A$, while $iter$ describes the maximum number of iterations at that level.

For these two functions, $level(x)$ only increases or stays the same during operations. If $level(x)$ does not increase, $iter(x)$ also only increases or stays the same. Furthermore, they always satisfy the following two inequalities:

$$
0\leq level(x)<\alpha(n)
$$

$$
1\leq iter(x)\leq rnk(x)
$$

Considering the definitions of $level(x)$, $iter(x)$, and $A_k^j$, these properties are easy to prove and are left to the reader to familiarize themselves with the definitions.

Define the potential function $\Phi(S)=\sum\limits_{x\in S}\Phi(x)$, where $S$ represents the entire Disjoint Set Union (DSU) and $x$ is a node in the DSU. Define $\Phi(x)$ as:

$$
\Phi(x)=
\begin{cases}
\alpha(n)\times \mathit{rnk}(x)& \mathit{rnk}(x)=0\ \text{Or}\ x\ \text{is the root of a tree}\\
(\alpha(n)-\mathit{level}(x))\times \mathit{rnk}(x)-iter(x)& \text{otherwise}
\end{cases}
$$

We then prove the amortized time complexity is $\Theta(\alpha(n))$ by analyzing the change in potential caused by operations. Note that the $union(x, y)$ operation discussed here assumes $x$ and $y$ are both roots of trees, so no additional $find(x)$ or $find(y)$ is required.

The potential is always non-negative. Initially, the potential of the DSU is 0.

## Proof

### union(x, y) Operation

The time cost is $\Theta(1)$, so we consider the change in potential.

Assume $rnk(x) \leq rnk(y)$, meaning $x$ is attached to $y$. The nodes whose potential might increase are only $x$ (changing from a root to a non-root), $y$ (rank might increase), and the children of $y$ before the operation (the rank of their parent might increase). We first prove that the potential of a child $c$ of $y$ before the operation cannot increase, and if it decreases, it decreases by at least 1.

Let $\Phi(c)$ be the potential of $c$ before the operation and $\Phi(c')$ after. $c$ can be any non-root node with $rnk(c) > 0$. The operation can be any operation, including the $find$ operation below. We discuss three cases:

1.  $iter(c)$ and $level(c)$ do not increase. Clearly, $\Phi(c) = \Phi(c')$.
2.  $iter(c)$ increases, $level(c)$ does not. Here $iter(c)$ increases by at least 1, so $\Phi(c') \leq \Phi(c) - 1$; the potential decreases by at least 1.
3.  $level(c)$ increases, $iter(c)$ might decrease. However, since $0 < iter(c) \leq rnk(c)$, $iter(c)$ decreases by at most $rnk(c)-1$, while $level(c)$ increases by at least 1. By the definition $\Phi(c)=(\alpha(n)-level(c))\times rnk(c)-iter(c)$, we have $\Phi(c') \leq \Phi(c) - 1$.
4.  Other cases. Since $rnk(c)$ is constant and $rnk(fa(c))$ does not decrease, these cases do not exist.

Thus, the only nodes whose potential might increase are $x$ or $y$. Since $x$ changes from a root to a non-root, if $rnk(x)=0$, then $\Phi(x)=\Phi(x')=0$. Otherwise, $\alpha(n)\times rnk(x) \geq (\alpha(n)-level(x))\times rnk(x)-iter(x)$, so $\Phi(x') \leq \Phi(x)$.

Therefore, the only node whose potential might increase is $y$, and its potential increases by at most $\alpha(n)$. Thus, the amortized time complexity of the $union$ operation is $\Theta(\alpha(n))$.

### find(a) Operation

If the search path contains $\Theta(s)$ nodes, the search time complexity is $\Theta(s)$. If no node's potential increases due to the search, and at least $s-\alpha(n)$ nodes have their potential decreased by at least 1, then the time complexity of the $find(a)$ operation is $\Theta(\alpha(n))$. To avoid confusion, we use $a$ as the parameter, while $x$ refers to any node in the DSU.

First, we prove no node's potential increases. As proven above, the potential of all non-root nodes does not increase, and the $rnk$ of the root does not change, so no node's potential increases.

Next, we prove at least $s-\alpha(n)$ nodes have their potential decreased by at least 1. We proved that if $level(x)$ or $iter(x)$ changes, their potential decreases by at least 1. Thus, we only need to prove that at least $s-\alpha(n)$ nodes have a change in $level(x)$ or $iter(x)$.

Recall the definition of the potential of a non-root node: $\Phi(x)=(\alpha(n)-level(x))\times rnk(x)-iter(x)$, where $level(x)$ and $iter(x)$ are the maximum values such that $rnk(fa(x)) \geq A_{level(x)}^{iter(x)}(rnk(x))$.

If $root_x$ represents the root of the tree containing $x$, we only need to prove $rnk(root_x) \geq A_{level(x)}^{iter(x)+1}(rnk(x))$. By the definition of $A_k^i$, $A_{level(x)}^{iter(x)+1}(rnk(x)) = A_{level(x)}(A_{level(x)}^{iter(x)}(rnk(x)))$.

Note that we may use $k(x)$ for $level(x)$ and $i(x)$ for $iter(x)$ to keep formulas concise. Here, we need $rnk(root_x) \geq A_{k(x)}(A_{k(x)}^{i(x)}(rnk(x)))$.

If you feel confused, you might need to re-read this or skip ahead and return later.

We need an external $A_{k(x)}$, which means we need to find another node $y$. Let $y$ be the node on the search path after $x$ such that $k(y)=k(x)$. "After $x$" means $y$ is an ancestor of $x$. Clearly, not every $x$ has such a $y$. It is easy to prove that there are at most $\alpha(n)+2$ nodes $x$ without such a $y$, because only the last $x$ for each $k$, plus $a$ and $root_a$, lack such a $y$.

We emphasize that $fa(x)$ refers to the parent of $x$ **before** path compression, while the parent **after** path compression is denoted by $root_x$. For every $x$ that has a $y$, we always have $rnk(y) \geq rnk(fa(x))$. Also, $rnk(fa(x)) \geq A_{k(x)}^{i(x)}(rnk(x))$. Since $k(x)=k(y)$, we use $k$ to denote both: $rnk(fa(x)) \geq A_k^{i(x)}(rnk(x))$. We can ignore the value of $iter(y)$ and use the weaker $rnk(fa(y)) \geq A_k(rnk(y))$.

Combining these inequalities, we find $rnk(fa(y)) \geq A_k^{i(x)+1}(rnk(x))$. That is, to iterate from $rnk(x)$ to $rnk(fa(y))$, we can iterate $A_k$ at least $i(x)+1$ times without exceeding $rnk(fa(y))$.

Clearly, $rnk(root_y) \geq rnk(fa(y))$, and $rnk(x)$ remains unchanged during path compression. Thus, $rnk(root_x) \geq A_k^{i(x)+1}(rnk(x))$, meaning $iter(x)$ increases by at least 1. If $iter(x)$ does not increase, $level(x)$ must have increased.

Therefore, $\Phi(x)$ decreases by at least 1. Since there are at least $s-\alpha(n)-2$ such nodes, $\Phi(S)$ decreases by at least $s-\alpha(n)-2$, and the amortized time complexity is $\Theta(\alpha(n)+2)=\Theta(\alpha(n))$.

## Why DSU Can Be "Hacked"

This asks: if we do not use union-by-rank, what properties are destroyed, causing the time complexity to no longer be $\Theta(m\alpha(n))$?

If we merge a node with a larger $rnk$ into one with a smaller $rnk$, we set the $rnk$ of the smaller node to the other node's $rnk$ plus one. This ensures $rnk(fa(x)) \geq rnk(x)+1$, maintaining the necessary properties.

If we do this, we break the statement: "the potential of $y$ increases by at most $\alpha(n)$."

There exists a structure that increases the time complexity of path-compressed DSU to $\Omega(m\log_{1+\frac{m}{n}}n)$, defined as follows:

Binomial trees (different from standard ones), where $j$ is a constant, and $T_k$ is a $T_{k-1}$ plus a $T_{k-j}$ as a child of the root.

![Binomial Tree](./images/dsu-complexity.svg)

Boundary conditions: $T_1$ to $T_j$ are single nodes.

Let $rnk(T_k)=r_k$, where $r_k=(k-1)/j$ (proof omitted). In each round, we attach it to a single node and query the bottom $j$ nodes. When attaching to a single node, the potential of the single node increases by $(k-1)/j+1$. For $j=\lfloor\frac{m}{n}\rfloor$, $i=\lfloor\log_{j+1}\frac{n}{2}\rfloor$, and $k=ij$, the potential increase is:

$$
\alpha(n)\times((ij-1)/j+1)=\alpha(n)\times((\lfloor\log_{\lfloor\frac{m}{n}\rfloor+1}\frac{n}{2}\rfloor\times \lfloor\frac{m}{n}\rfloor-1)/\lfloor\frac{m}{n}\rfloor+1)
$$

Removing the floor symbols, the potential increase is $\geq \alpha(n)\times(\log_{1+\frac{m}{n}}n-\frac{n}{m})$. For $m$ operations, this is $\Omega(m\log_{1+\frac{m}{n}}n-n)=\Omega(m\log_{1+\frac{m}{n}}n)$.

## Regarding Heuristic Merging

Since union-by-rank is harder to implement than heuristic merging, many experts choose heuristic merging. Specifically, maintain $size(x)$ for each root and merge the smaller $size$ into the larger one.

So, can heuristic merging be "hacked"?

First, consider the properties used in the proof involving rank. If $size$ can replace $rnk$, heuristic merging works. The properties are:

1.  Each merge increases the rank of at most one node, by at most 1.
2.  $rnk(fa(x)) \geq rnk(x)+1$ always holds.
3.  The rank of a node is non-decreasing.

$siz$ satisfies properties 2 and 3, but not 1 (merging $x$ into $y$ increases $siz(y)$ by $siz(x)$).

However, we can use $\log_2 siz(x)$ instead of $rnk(x)$.

Regarding property 1, since $siz$ at most doubles, $\log_2 siz(x)$ increases by at most 1. Properties 2 and 3 hold similarly.

Therefore, if you don't want to implement union-by-rank, heuristic merging works just as well, with a time complexity of $\Theta(m\alpha(n))$.
