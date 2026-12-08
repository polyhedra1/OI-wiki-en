## Introduction

This article introduces the method of optimizing dynamic programming problems using WQS Binary Search. In different literature, it is also frequently referred to as weighted binary search, convex optimization DP, convex Monotone DP, the Lagrange multiplier method, and in the English-speaking community, the Aliens Trick. It was first summarized by Qinshi Wang in the article "A Brief Analysis of a Class of Binary Search Methods".

WQS Binary Search is typically used to solve optimization problems that come with a quantity constraint, where solving them directly has a high cost; however, once this constraint is removed, the problem itself becomes much easier to solve.

For example, suppose the problem to be solved is to select $m$ items from $n$ items and optimize a certain complex objective function. If we define $f(i, j)$ as the optimal value of the objective function when selecting $j$ items from the first $i$ items, then the answer to the original problem is $f(n, m)$. In this class of problems, the state transition equation is usually two-dimensional. Implementing this state transition equation directly yields a time complexity of $O(nm)$, which is unacceptable.

Suppose further that the optimization problem without quantity constraints is easy to solve. However, the optimal quantity selected may not necessarily satisfy the quantity constraint of the original problem. Suppose too many items are selected. We can then consider attaching a fixed-size penalty $k$ (the "weight" in "weighted binary search") to each selected item when picking items, and still solve the optimization problem without quantity constraints. Depending on the value of $k$, the optimal quantity selected will also vary; moreover, as $k$ changes, the optimal quantity selected changes monotonically. Therefore, we can find a $k$ via binary search such that the optimal quantity selected is precisely $m$. Assuming the optimal value of the objective function at this point is $f_k(n)$, the answer to the original problem can be obtained by removing the value loss caused by the additionally attached penalty: $f(n, m) = f_k(n) - km$. Assuming the complexity of solving the penalized problem once is $O(T(n))$, the overall complexity of the algorithm is reduced to $O(T(n) \log L)$, where $O(\log L)$ is the number of iterations required for binary searching over $k$.

This is the basic idea of WQS Binary Search. However, for this idea to work, the premise is that $f(n, m)$ must be convex with respect to $m$. Otherwise, an additional penalty $k$ that makes the optimal quantity exactly $m$ may not exist. This is also why this DP optimization method is often called "convex optimization DP" or "convex Monotone DP".

## Traditional Method

Let the non-empty set $X$ be the (finite) decision space, $f: X \rightarrow \mathbf R$ be the objective function, and let $g: X \rightarrow \mathbf R^d$ be a function used to impose constraints. The problem to be solved can be viewed as calculating the value of the value function $v(y)$ of the following optimization problem at a certain point:

$$
\begin{aligned}
v(y)=\min_{x\in X}\;&f(x)\\
\text{subject to }&g(x)=y.
\end{aligned}
$$

For instance, for the quantity-constrained problem mentioned earlier, $X$ can be understood as the family of subsets of the set of all items, $x \in X$ is a single subset, $f(x)$ is the value function of a single subset, and $g(x)$ is the number of elements in subset $x$. Of course, $g(x)$ does not have to be just a quantity constraint; examples of more general constraint conditions are provided later.

???+ info "Convention"
    For convenience, this article only discusses problems of minimizing the objective function. Problems of maximizing the objective function are similar, except that the (lower) convex functions in this article need to be correspondingly replaced with concave functions (also known as upper convex functions). Alternatively, by adding a negative sign, a maximization problem can be transformed into a minimization problem of its opposite.

### Geometric Intuition

Since most problems encountered in competitive programming are combinatorial optimization problems, the decision space $X$ usually lacks a nice structure. Therefore, we can instead examine the set

$$
\mathcal D = \{(g(x),f(x))\in\mathbf R^d\times\mathbf R:x\in X\}.
$$

The traditional method can mainly solve the case where $d = 1$, i.e., the case with only a single constraint. The figure below provides a possible illustration of the point set $\mathcal{D}$ in this case.

![](../images/wqs-binary-search/wqs-f-g-space.svg)

The red and blue dots in the figure are the set $\mathcal{D}$ obtained by projecting all possible choices in $X$ onto the plane $(g(x), f(x))$. Thus, what the original problem requires is the minimum vertical coordinate $v(y)$ among those points with horizontal coordinate $y$. As $y$ varies, all such points $(y, v(y))$ form the set of red dots in the figure.

To find the vertical coordinate of the point $(y, v(y))$, we can consider cutting the set $\mathcal{D}$ with a line of slope $\lambda \in \mathbf R$. As shown in the figure, when the slope of the line is appropriately chosen, the line passing through the point $(y, v(y))$ has the minimum intercept $f(x) - \lambda g(x)$ among all lines passing through points in the set $\mathcal{D}$ with slope $\lambda$. Denoting this minimum as

$$
h(\lambda) = \min_{x\in X}f(x)-\lambda g(x).
$$

Then, since $(y, v(y))$ also lies on this line, we can obtain the solution to the original problem:

$$
v(y) = h(\lambda) + \lambda y.
$$

Assuming that for all reasonable ranges of $\lambda$, the above function $h(\lambda)$ is easy to solve—which is often true in competitive programming because it removes the constraints from the original problem—the two most important questions we now face are:

1. Does there exist such a line slope $\lambda$ such that its minimum intercept is attained precisely at the point $(y, v(y))$?
2. If it exists, how do we find such a slope $\lambda$?

The first question is relatively easy to resolve. Because as the line slope $\lambda$ changes, the set cut out by all these lines (i.e., the intersection of their corresponding upper half-planes) must be a convex set. Therefore, these lines can pass through a point if and only if that point lies on the lower convex hull of this convex set. This is equivalent to saying that the function $v(y)$ is a [convex function](./slope-trick.md#convex-functions-on-discrete-point-sets).

The second question is more delicate. Since we know the horizontal coordinate of the desired point is $y$, a natural idea is to calculate $g(x_\lambda)$—the value of the constraint function $g(x)$ at the current optimal solution $x_\lambda$—while computing $h(\lambda)$. For example, in the problem mentioned earlier, when solving the penalized problem, we can record the number of items selected when the penalized objective function achieves its optimal solution. Then, we compare $g(x_\lambda)$ with the desired $y$, and adjust the value of $\lambda$ for the next calculation accordingly. This is the traditional WQS binary search method.

To summarize, the basic workflow of traditional WQS binary search is as follows:

1. Initially, choose a reasonable range for $\lambda$;
2. Choose a $\lambda$ within the current range;
3. Solve the penalized problem $h(\lambda) = \min_{x \in X} f(x) - \lambda g(x)$, and record the value $g(x_\lambda)$ of $g(x)$ at its optimal solution $x_\lambda$;
4. If $g(x_\lambda) = y$, the optimal value of the original problem is obtained as $v(y) = h(\lambda) + \lambda y$, and the algorithm terminates immediately;
5. Otherwise, based on the relationship between $g(x_\lambda)$ and $y$, adjust the range of $\lambda$, and return to step 2.

This basic workflow is sufficient to solve some problems, but it is not complete. Next, this article will discuss improvements to this basic workflow.

### Handling Collinear Cases

When applying the basic workflow, the first problem encountered is that collinear cases cannot be handled correctly.

If three or more red dots on the lower convex hull of the point set $\mathcal{D}$ are collinear, the above basic workflow may fail to correctly determine the relationship between $g(x_\lambda)$ and $y$. For instance, suppose the horizontal coordinates of three collinear red dots are $y_1, y_2, y_3$, and the slope of their collinear line is $\lambda^*$. To correctly solve $v(y_2)$, we must ensure that when the algorithm terminates, the last calculated problem is $h(\lambda^*)$, because $\lambda^*$ is the only slope of the line that passes through the point $(y_2, v(y_2))$ while minimizing the intercept. However, during the process of solving $h(\lambda^*)$, the recorded $g(x_{\lambda^*})$ could be any of $y_1, y_2,$ or $y_3$. If the recorded $g(x_{\lambda^*})$ is not equal to $y_2$, the algorithm will erroneously continue running, adjust the range of $\lambda$ in the direction away from $y_2$, and ultimately yield an incorrect result.

To handle collinear cases, one approach is to always make the recorded $g(x_\lambda)$ corresponding to the optimal solution $x_\lambda$ as large as possible (or as small as possible). At the same time, change the termination condition in the binary search from finding $\lambda$ such that $g(x_\lambda) = y$ to finding the minimum (or maximum) $\lambda$ such that $g(x_\lambda) \ge y$ (or $g(x_\lambda) \le y$). In the example of the previous paragraph, this is equivalent to outputting $g(x_{\lambda^*}) = y_3$ when computing the problem $h(\lambda^*)$. This guarantees that when the algorithm terminates, the last calculated problem is $h(\lambda^*)$. When implementing this method, note that the final output should be $h(\lambda) + \lambda y$ instead of $h(\lambda) + \lambda g(x_\lambda)$, because the recorded $g(x_\lambda)$ is not necessarily equal to the actual constraint $y$.

Another approach is real-number binary search. If the numbers involved in the problem are all integers, the slope in WQS binary search is clearly also an integer. Introducing real numbers into the binary search is to ensure that if the correct option $\lambda^*$ is erroneously excluded, it can be adjusted back via the fractional part, ultimately converging to the correct answer $\lambda^*$. For example, in the above example, if $g(x_{\lambda^*})$ is recorded as $y_1$ when calculating the problem $h(\lambda^*)$, which is less than the desired $y_2$, the algorithm would switch to considering the interval $(\lambda^*, \lambda_r]$, where $\lambda_r$ is the right endpoint of $\lambda$'s interval. For integers, this interval should actually be written as $[\lambda^* + 1, \lambda_r]$, which rules out the possibility of approaching the correct answer $\lambda^*$ in subsequent algorithms. However, with real-number binary search, the interval considered is still $(\lambda^*, \lambda_r]$, and for $\lambda$ in this interval, the recorded $g(x_\lambda)$ when solving $h(\lambda)$ is never less than $y_3$, thus strictly greater than $y_2$. Therefore, as the algorithm continues, the right half-intervals are continuously discarded, ensuring that the final range of $\lambda$ is guaranteed to be near $\lambda^*$. Of course, since we already know that the target slope is an integer, the precision at the termination of the real-number binary search does not need to be very high—as long as it ensures that the binary search interval contains only a single integer, that integer is the desired $\lambda^*$.

After correctly handling collinear cases, WQS binary search is sufficient to solve the vast majority of WQS binary search problems encountered in competitive programming. However, this method still has some shortcomings: it cannot handle cases where $g(x_\lambda)$ is difficult to record, nor can it handle cases where multiple points are coplanar in high-dimensional WQS binary search. This article will further examine the properties of the optimization problem $v(y)$ and propose a more general handling method.

## Duality Method

This section introduces an implementation method for WQS Binary Search, which only requires that for all $\lambda\in\mathbf R^d$, we can efficiently compute

$$
h(\lambda) = \min_{x\in X}f(x)-\lambda\cdot g(x)
$$

and the optimal value $v(y)$ of the primal problem is a convex function with respect to $y\in\mathbf R^d$ [^high-d-convex]. In a single sentence, this section will prove that the value function $v(y)$ of the primal problem is equal to the optimal value of its dual problem:

$$
v^\star(y) = \sup_{\lambda\in\mathbf R^d} h(\lambda)+\lambda\cdot y,
$$

The objective function of the dual problem is a concave function with respect to $\lambda\in\mathbf R^d$, making it a unimodal function that can be efficiently solved via [Ternary Search](../../basic/binary.md#ternary-search) or [Golden-Section Search](../../basic/binary.md#optimization-golden-section-search). The time complexity remains $O(T(n)\log^d L)$. This completely resolves potential issues with recording the value of $g(x_\lambda)$ in the traditional WQS Binary Search method, while also allowing the idea of WQS Binary Search to be applied to high-dimensional settings.

Additionally, this section illustrates that the range of $g(x_\lambda)$ can be obtained through $h(\lambda)$ without extra recording during the computation of $h(\lambda)$. For example, when $d=1$ and the problem only involves integers, it can be proven that the value range of $g(x_\lambda)$ is exactly

$$
[h(\lambda-1)-h(\lambda),h(\lambda)-h(\lambda+1)].
$$

This actually provides yet another approach to solving collinearity problems for those tasks where one is forced to adopt the binary search workflow described previously.

Next, this section will use the theory of convex analysis to prove that these conclusions hold. For the specific applications of these methods, please refer to the [Example Problems](#example-problems) section.

### Lagrange Duality

Consider solving the problem using the [Lagrange Multiplier Method](https://en.wikipedia.org/wiki/Lagrange_multiplier). Introduce the Lagrange multiplier $\lambda\in\mathbf R^d$; then, the Lagrangian can be written as

$$
L(x,\lambda,y) = f(x) - \lambda\cdot g(x)+\lambda\cdot y.
$$

Because as long as any component of $g(x)-y$ is non-zero, we can let the corresponding component of $\lambda$ tend to positive or negative infinity, we have

$$
\sup_{\lambda\in\mathbf R^d}L(x,\lambda,y)
= \begin{cases}
f(x),&g(x)=y,\\
+\infty,&\text{otherwise}.
\end{cases}
$$

This indicates that the primal problem can be written as

$$
\begin{aligned}
v(y) &= \min_{x\in X}\sup_{\lambda\in\mathbf R^d}L(x,\lambda,y).
\end{aligned}
$$

Exchanging the two extremum operations yields its [dual problem](https://en.wikipedia.org/wiki/Duality_%28optimization%29):

$$
\begin{aligned}
v^\star(y)&=\sup_{\lambda\in\mathbf R^d}\min_{x\in X}L(x,\lambda,y)\\
&=\sup_{\lambda\in\mathbf R^d}h(\lambda)+\lambda\cdot y.
\end{aligned}
$$

We are about to show that under the condition that $v(y)$ is a convex function with respect to $y$, strong duality holds, meaning $v^\star(y)=v(y)$.

### Convex Conjugate

To show that strong duality holds, we need to introduce the concept of the convex conjugate.

???+ abstract "Convex Conjugate"
    For a function $f:\mathbf R^d\rightarrow\mathbf R\cup\{\pm\infty\}$, its **convex conjugate**, also known as the **Legendre–Fenchel transformation**, refers to the function
    
    $$
    f^*(x^*) = \sup_{x\in\mathbf R^d}x^*\cdot x - f(x).
    $$

From the perspective of the variable $x^*$, $f^*(x^*)$ is the supremum of a family of linear functions, and therefore must be a convex function on $\mathbf R^d$.

???+ info "Slope Vector and Intercept of a Hyperplane"
    The equations of hyperplanes in the vector space $\mathbf R^{d+1}$ discussed in this article all take the form
    
    $$
    y = k\cdot x + b.
    $$
    
    That is, this article does not deal with hyperplanes parallel to the $y$-axis. For convenience of expression, this article loosely refers to $k$ as the "slope vector" of the hyperplane and $b$ as the "intercept". Writing the equation of this hyperplane in a more standard form gives
    
    $$
    k\cdot x - y = -b.
    $$
    
    One of its normal vectors is $(k,-1)$. Therefore, the so-called slope vector is actually the first $d$ components of the normal vector obtained when normalizing the hyperplane's normal vector such that its last component equals $-1$.

Geometrically, the convex conjugate of a function $f(x)$ describes the following: for all hyperplanes whose slope vector is $x^*$ and which intersect the epigraph of the function $f(x)$

$$
\operatorname{epi}f = \{(x,y)\in\mathbf R^d\times\mathbf R:f(x)\le y\}
$$

the minimum value of the intercept $f(x)-x^*\cdot x$ is $-f^*(x^*)$. In other words, the function $f(x)$ always lies above the hyperplane $y = x^*\cdot x-f^*(x^*)$ and is tangent to this plane at the point $(x_0,f(x_0))$ (though other points of tangency may exist). Such a hyperplane is called a **supporting hyperplane** of $f(x)$ at $x_0$. The intercept of a supporting hyperplane of $f(x)$ is uniquely determined by its slope vector, and the convex conjugate provides this mapping from the slope vector to the intercept.

Minimizing $f(x)-\lambda\cdot g(x)$ over the set $X$ is equivalent to minimizing $v(y)-\lambda\cdot y$ over the set $\{(y,v(y))\}$:

$$
\begin{aligned}
\min_x f(x)-\lambda\cdot g(x) &= \min_{y\in g(X)}\left(\min_{x\in X:g(x)=y} f(x) - \lambda\cdot g(x)\right)\\
&= \min_{y\in g(X)}\left(\min_{x\in X:g(x)=y} f(x)\right) - \lambda\cdot y \\
&= \min_{y\in g(X)}v(y) - \lambda\cdot y.
\end{aligned}
$$

Therefore, we have

$$
h(\lambda) = \min_{y\in g(X)}v(y) - \lambda\cdot y = -v^*(\lambda).
$$

This shows that $h(\lambda)$ is a concave function with respect to $\lambda\in\mathbf R^d$. Consequently, we have

$$
v^\star(y) = \sup_{\lambda\in\mathbf R^d}\lambda\cdot y-v^*(\lambda) = v^{**}(y).
$$

That is, the value function $v^{\star}(y)$ of the dual problem is the double convex conjugate of the primal value function $v(y)$, also known as the **biconjugate**.

Thus, the problem reduces to: what kind of function $v(y)$ satisfies that its biconjugate equals itself? The answer to this question is given by the following theorem:

???+ note "Theorem (Fenchel–Moreau)"
    For a function $f:\mathbf R^d\rightarrow\mathbf R\cup\{\pm\infty\}$, its biconjugate equals itself, i.e., $f^{**}=f$, if and only if one of the following three conditions is satisfied:
    
    1. $f(x)$ is a proper convex function and is [lower semi-continuous](https://en.wikipedia.org/wiki/Semi-continuity),
    2. $f(x)\equiv+\infty$, or
    3. $f(x)\equiv-\infty$.
    
    ??? note "Proof"
        A function is proper if and only if it never takes the value $-\infty$ and does not identically take the value $+\infty$.
        
        For improper functions, one can verify that $f(x)\equiv+\infty$ and $f(x)\equiv-\infty$ are conjugates of each other. Furthermore, as long as $f(x)$ takes the value $-\infty$ at any point, we necessarily have $f^*(x^*)\equiv+\infty$. Therefore, the only improper functions satisfying $f^{**}=f$ are these two cases. The following discussion is restricted to proper functions. For proper functions, the condition of being lower semi-continuous and convex is equivalent to its epigraph being a closed convex set.
        
        The necessity of this condition is easy. Since $f=f^{**}$ is the convex conjugate of $f^*$, as the supremum of a family of linear functions, its epigraph must be the intersection of a family of closed convex sets, and thus must be a closed convex set. This shows that proper functions satisfying $f^{**}=f$ must be lower semi-continuous and convex.
        
        Conversely, these conditions are also sufficient. As with the proofs of other strong duality theorems, the proof can be divided into two steps.
        
        Step 1: Show that weak duality holds, i.e., $f(x)\ge f^{**}(x)$. By the definition of the convex conjugate, for all $x,x^*\in\mathbf R^d$, we have
        
        $$
        f^*(x^*) \ge x^*\cdot x-f(x).
        $$
        
        This implies that for all $x,x^*\in\mathbf R^d$, we likewise have
        
        $$
        f(x) \ge x^*\cdot x-f^*(x^*).
        $$
        
        Taking the supremum over $x^*$ on the right-hand side of the inequality yields $f(x)\ge f^{**}(x)$.
        
        Step 2: Use the [Hyperplane Separation Theorem](https://en.wikipedia.org/wiki/Hyperplane_separation_theorem) to show that $f(x)\le f^{**}(x)$. Suppose for the sake of contradiction that there exists $x_0\in\mathbf R^d$ such that $f(x_0)>f^{**}(x_0)$ holds. Since the epigraph $\operatorname{epi}(f)$ of $f(x)$ is a closed convex set, and the singleton set $\{(x_0,f^{**}(x_0))\}$ is a compact convex set, by the Hyperplane Separation Theorem, there exist $(\lambda,t)\in\mathbf R^d\times\mathbf R$ and $\alpha\in\mathbf R$ such that for all $x\in\operatorname{dom} f:=\{x\in\mathbf R^d:f(x)<+\infty\}$ and all $y\ge f(x)$, we have
        
        $$
        \lambda\cdot x-ty <\alpha <\lambda\cdot x_0 - tf^{**}(x_0)
        $$
        
        Since $y$ can be chosen arbitrarily large, we must have $t\ge 0$. This can be further divided into two cases.
        
        First, consider the case $t>0$. In this case, dividing both sides of the inequality by $t$, and letting $\lambda'=t^{-1}\lambda$ and $\alpha'=t^{-1}\alpha$, we obtain
        
        $$
        \lambda'\cdot x-y < \alpha'< \lambda'\cdot x_0-f^{**}(x_0).
        $$
        
        For all $x\in\operatorname{dom} f$, setting $y=f(x)$, it always holds that
        
        $$
        \alpha' > \lambda'\cdot x - f(x).
        $$
        
        Hence, taking the supremum over $x$ on the right-hand side of the inequality, we have
        
        $$
        \alpha' \ge \sup_{x\in\mathbf R^d}\lambda'\cdot x - f(x) = f^*(\lambda').
        $$
        
        Consequently, we have
        
        $$
        f^{**}(x_0) < \lambda'\cdot x_0-f^*(\lambda') \le \sup_{x^*\in\mathbf R^d}x^*\cdot x_0-f^*(x^*) = f^{**}(x_0).
        $$
        
        This contradiction shows that the case $t>0$ is impossible.
        
        Finally, consider the case $t=0$. In fact, we will show that it can be transformed into the $t>0$ case via perturbation. Arbitrarily pick $\lambda_0\in\operatorname{dom}f^*$; by the definition of the convex conjugate, for any $x\in\operatorname{dom}f$ and $y\ge f(x)$, we have
        
        $$
        \lambda_0\cdot x-y\le f^*(\lambda_0).
        $$
        
        Therefore, for any $\varepsilon>0$, we have
        
        $$
        (\lambda+\varepsilon\lambda_0)\cdot x - \varepsilon y<\alpha+\varepsilon f^*(\lambda_0).
        $$
        
        Meanwhile, since $\alpha<\lambda\cdot x_0$, for a sufficiently small $\varepsilon>0$, we also have
        
        $$
        \alpha+\varepsilon f^*(\lambda_0) < (\lambda+\varepsilon\lambda_0)\cdot x_0 - \varepsilon f^{**}(x_0).
        $$
        
        Therefore, if we choose $\lambda'=\lambda+\varepsilon\lambda_0$, $t'=\varepsilon$, and $\alpha'=\alpha+\varepsilon f^*(\lambda_0)$, we obtain
        
        $$
        \lambda'\cdot x-t'y <\alpha' <\lambda'\cdot x_0 - t'f^{**}(x_0).
        $$
        
        This brings us back to the previous case, once again leading to a contradiction.
        
        This contradiction shows that there is no point $x_0\in\mathbf R^d$ satisfying $f(x_0)>f^{**}(x_0)$. Therefore, we always have $f(x_0)\le f^{**}(x_0)$.
        
        Combining the results of these two steps of the proof yields $f^{**}(x)=f(x)$.

Therefore, strong duality holds if and only if $v(y)$ is a convex function with respect to $y\in\mathbf R^d$ [^other-conditions].

### Subgradient

The previous section showed that the value function $h(\lambda)$ of a penalized problem is the negative of the convex conjugate of the value function $v(y)$ of the original problem. Because the definition of a convex conjugate is essentially an optimization problem containing parameters, it also satisfies conclusions similar to the [Envelope theorem](https://en.wikipedia.org/wiki/Envelope_theorem). However, since a convex function is not differentiable everywhere, we first need to generalize the definition of the derivative to the case of convex functions. This leads to the concept of the subgradient.

???+ abstract "Subgradient"
    For a convex function $f:\mathbf R^d\rightarrow\mathbf R\cup\{\pm\infty\}$ and $x_0\in\operatorname{dom}f$, if a vector $x^*\in\mathbf R^d$ satisfies that for any $x\in\mathbf R^d$,
    
    $$
    f(x) \ge f(x_0)+x^*\cdot(x-x_0),
    $$
    
    then $x^*$ is called a **subgradient** of $f(x)$ at $x_0$. The set of all subgradients of $f(x)$ at $x_0$ is called the **subdifferential** at that point, denoted as $\partial f(x_0)$.

Geometrically speaking, the subdifferential of a convex function $f(x)$ at $x_0$ is the set of slope vectors of all its supporting hyperplanes at that point. For the one-dimensional case, the subdifferential is

$$
\partial f(x_0) = [\partial_-f(x_0),\partial_+f(x_0)],
$$

where $\partial_-f(x_0)$ and $\partial_+f(x_0)$ are the left and right derivatives of the function $f(x)$ at $x_0$, respectively. Furthermore, for $\tilde f(x)$ extended from a convex function $f:\mathbf Z\rightarrow\mathbf R\cup\{\pm\infty\}$ on the set of integers, its left and right derivatives at the integer point $x=k$ are the first-order differences on the left and right sides:

$$
\partial\tilde f(k) = [f(k)-f(k-1),f(k+1)-f(k)]. 
$$

Clearly, a convex function $f(x)$ is differentiable at a point $x_0$ if and only if its subdifferential $\partial f(x_0)$ at that point is a singleton set.

Since the convex conjugate provides a mapping from the slope vector of a supporting hyperplane to its intercept, we can use the convex conjugate to determine whether a slope vector $x^*$ is a subgradient of a convex function $f(x)$ at a given point $x$.

???+ note "Theorem (Convex Conjugate and Subgradient)"
    For a proper convex function $f:\mathbf R^d\rightarrow\mathbf R\cup\{\pm\infty\}$ and arbitrary $x,x^*\in\mathbf R^d$, we always have
    
    $$
    x^*\in\partial f(x) \iff x^*\cdot x = f(x) + f^*(x^*).
    $$
    
    Furthermore, if $f$ is also lower semi-continuous, then both conditions are equivalent to $x\in\partial f^*(x^*)$.
    
    ??? note "Proof"
        According to the definition of a subgradient, $x^*\in\partial f(x)$ if and only if
        
        $$
        f(x') \ge f(x) + x^*\cdot(x'-x),~\forall x'\in\mathbf R^d.
        $$
        
        which is equivalent to
        
        $$
        x^*\cdot x - f(x) \ge x^*\cdot x'-f(x'),~\forall x'\in\mathbf R^d.
        $$
        
        which in turn is equivalent to
        
        $$
        x^*\cdot x - f(x) \ge \sup_{x'\in\mathbf R^d}x^*\cdot x'-f(x') = f^*(x^*).
        $$
        
        However, by the definition of the convex conjugate, we always have
        
        $$
        x^*\cdot x - f(x) \le f^*(x^*).
        $$
        
        Therefore, the greater-than-or-equal-to sign in the previous expression is actually equivalent to equality, which is also equivalent to the following:
        
        $$
        x^*\cdot x = f(x) + f^*(x^*).
        $$
        
        This completes the proof of the first part.
        
        For the case where $f$ is a lower semi-continuous proper convex function, by the Fenchel–Moreau theorem, we have $f^{**}=f$. Therefore, these conditions are equivalent to
        
        $$
        x^*\cdot x = f^*(x^*) + f^{**}(x).
        $$
        
        Applying the conclusion of the first part again, they are also equivalent to $x\in\partial f^*(x^*)$.

This conclusion shows that if $f^{**}=f$, then the subdifferential $\partial f^{*}(x^*)$ of the convex conjugate $f^*$ at $x^*$ is precisely the set of $x$-components of the intersection points between the supporting hyperplane with slope vector $x^*$ and the epigraph $\operatorname{epi}f$.

???+ note "Corollary"
    For a lower semi-continuous proper convex function $f:\mathbf R^d\rightarrow\mathbf R\cup\{\pm\infty\}$ and arbitrary $x,x^*\in\mathbf R^d$, we have
    
    $$
    \begin{aligned}
    \partial f(x) &= \arg\max_{y^*\in\mathbf R^d} x\cdot y^* - f^*(y^*),\\
    \partial f^*(x^*) &= \arg\max_{y\in\mathbf R^d} x^*\cdot y - f(y).
    \end{aligned}
    $$
    
    ??? note "Proof"
        Below, we prove the second equality. The proof of the first equality is similar.
        
        According to the definition of the convex conjugate, we have
        
        $$
        f^*(x^*) = \sup_{y\in\mathbf R^d} x^*\cdot y - f(y),
        $$
        
        Therefore,
        
        $$
        x \in \arg\max_{y\in\mathbf R^d} x^*\cdot y - f(y)
        $$
        
        if and only if $f^*(x^*) = x^*\cdot x - f(x)$, and this equality holds if and only if $x\in\partial f^*(x^*)$. This proves that the two sets are equal.

Applied to the context of this article, this conclusion shows that when solving the problem

$$
h(\lambda) = \min_{x\in X}f(x)-\lambda\cdot g(x) = \min_{y\in g(X)}v(y) - \lambda\cdot y
$$

the image of the constraint function $g(x)$ on the optimal decision set is precisely $\partial(-h(\lambda))$. For the case where $d=1$ and the problem only involves integers, this set is an interval

$$
[h(\lambda-1)-h(\lambda),h(\lambda)-h(\lambda+1)].
$$

For consecutive integers $\lambda$, these intervals are connected end-to-end. Therefore, if used for binary search, it suffices to compute the endpoint on one side.

## Proof of Convexity

The prerequisite for applying WQS Binary Search is the convexity of the value function. In algorithmic competitions, one can guess that convexity holds by precomputing small cases (generating tables), intuitive understanding, etc. However, rigorously proving convexity is often not easy. This section combines the following classic problem to introduce common methods for proving convexity in algorithmic competitions.

???+ example "Tree Planting Problem"
    There are $n$ tree pits and we need to plant $m$ trees. Trees cannot be planted in two adjacent pits. Given a sequence $\{a_i\}$ of length $n$ representing the profit of planting a tree in each pit, which can be positive or negative. Find the maximum possible total profit after planting these $m$ trees.
    
    In short, this is the problem of finding the maximum weight independent set of size $m$ on a chain of length $n$.

These methods can be roughly divided into four categories:

- Reducing to the convexity of the value function with respect to parameters in convex optimization problems (including [Linear Programming](../../math/linear-programming.md), etc.), which includes methods such as building [Min-Cost Max-Flow](../../graph/flow/min-cost.md) models;
- Using state transition equations to inductively prove convexity, a process that may utilize some [convexity-preserving transformations](./slope-trick.md#transformations-of-convex-functions);
- For interval partition-type problems, verifying that the cost function of each interval satisfies the [Quadrangle Inequality](./quadrangle.md);
- Finally, for special problems, directly demonstrating convexity through exchange arguments.

These proof methods themselves are often closely tied to a certain solution of the problem.

### Reduction to Parameterized Convex Optimization

Consider the parameterized convex optimization problem of the following form:

$$
v(y)=\inf_{x\in\mathcal D(y)} f(x,y).
$$

where the objective function $f:\mathbf{R}^m\times\mathbf{R}^d\rightarrow\mathbf{R}\cup\{\pm\infty\}$ is a convex function with respect to $x\in\mathbf{R}^m$ for each $y\in\mathbf{R}^d$, and the feasible region $\mathcal{D}:\mathbf{R}^d\rightarrow\mathcal{P}(\mathbf{R}^m)$ is a set-valued function on $\mathbf{R}^d$, such that for each $y\in\mathbf{R}^d$, the set $\mathcal{D}(y)$ is a convex set. These conditions ensure that for any parameter $y\in\mathbf{R}^d$, this is a convex optimization problem.

???+ note "Theorem"
    Assume that the above parameterized convex optimization problem satisfies the following conditions:
    
    1. The objective function $f(x,y)$ is a convex function with respect to $(x,y)$;
    2. The graph of the feasible region mapping $y\mapsto\mathcal D(y)$, given by $\{(x,y):x\in\mathcal{D}(y)\}$, is a convex set.
    
    If $v(y)>-\infty$ for all $y\in\mathbf{R}^d$, then the value function $v(y)$ is a proper convex function with respect to $y$.
    
    ??? note "Proof"
        For any $y_1,y_2\in\mathbf{R}^d$ and $\alpha\in(0,1)$, we need to prove that
        
        $$
        v(\alpha y_1+(1-\alpha)y_2) \le \alpha v(y_1) + (1-\alpha) v(y_2).
        $$
        
        If $v(y_1)=+\infty$ or $v(y_2)=+\infty$, then the right side of the inequality is $+\infty$, and the inequality holds trivially. Otherwise, both $v(y_1)$ and $v(y_2)$ are finite values. For any $\varepsilon>0$ and $i=1,2$, there exists $x_i\in\mathcal{D}(y_i)$ such that $f(x_i,y_i)< v(y_i)+\varepsilon$ holds. Using the convexity of the graph of the mapping $\mathcal{D}$, we know that
        
        $$
        \alpha x_1+(1-\alpha)x_2 \in \mathcal D(\alpha y_1+(1-\alpha)y_2).
        $$
        
        That is, $\alpha x_1+(1-\alpha)x_2$ is a feasible solution to the optimization problem with parameter $\alpha y_1+(1-\alpha)y_2$. Using the optimization conditions and the convexity of the objective function, we have
        
        $$
        \begin{aligned}
        v(\alpha y_1+(1-\alpha)y_2)
        &\le f(\alpha x_1+(1-\alpha)x_2,\alpha y_1+(1-\alpha)y_2) \\
        &\le \alpha f(x_1,y_1) + (1-\alpha)f(x_2,y_2) \\
        &< \alpha v(y_1) + (1-\alpha) v(y_2) + \varepsilon.
        \end{aligned}
        $$
        
        Since $\varepsilon$ is arbitrary, taking $\varepsilon\rightarrow 0$, we get
        
        $$
        v(\alpha y_1+(1-\alpha)y_2) \le \alpha v(y_1) + (1-\alpha) v(y_2).
        $$
        
        Therefore, the convexity of the value function $v(y)$ holds.

In algorithmic competitions, the most common convex optimization problems are linear programming problems.

???+ note "Corollary"
    Let $c\in\mathbf{R}^n$, $A_1\in\mathbf{R}^{d_1\times n}$, $A_2\in\mathbf{R}^{d_2\times n}$, $y_1\in\mathbf{R}^{d_1}$, $y_2\in\mathbf{R}^{d_2}$. Consider the following parameterized linear programming problem:
    
    $$
    v(y_1,y_2)=\min_{x\in\mathbf R^n} c\cdot x \text{ subject to }A_1x\le y_1,A_2x=y_2,x\ge 0.
    $$
    
    Then the value function $v(y_1,y_2)$ is a convex function with respect to $(y_1,y_2)$.

Whether they are inequality constraints or equality constraints, the value function of linear programming is a convex function of the constraint parameters.

Many graph theory problems can be formulated as linear programming problems:

- Network flow problems: Maximum Flow, Minimum Cut, Min-Cost Max-Flow;
- Shortest path problems with no negative cycles;
- Bipartite matching (maximum weight matching), minimum vertex cover, etc.;
- General graph matching (maximum weight matching);
- Minimum spanning tree problem[^mst].

Therefore, the value functions of these problems are convex (concave) functions of their parameters.

???+ warning "Integer Constraints"
    When modeling real-world problems using graph theory models, there are usually implicit integer restrictions, such as an edge can only be chosen or not chosen, or flow can only be integers. Therefore, they can only be transformed into Integer Linear Programming (ILP) problems rather than Linear Programming (LP) problems. Since ILP problems are not convex optimization problems, their value functions are not necessarily convex functions of the problem parameters. Relaxing the integer constraints in an ILP problem yields an LP problem, but the latter does not necessarily have an optimal solution that satisfies the integer constraints. Therefore, the optimal value of the LP obtained by relaxing the integer constraints can be strictly better than the corresponding ILP problem, and the two are not necessarily equivalent.
    
    The graph theory problems listed above can all be written as LP problems without imposing integer constraints; however, for some other problems, such as the maximum independent set problem on general graphs, integer constraints are necessary. In addition, even if a graph theory problem can be written in the form of an LP, introducing additional linear constraints to the problem may still destroy the equivalence between the corresponding ILP and LP problems, so that this constrained graph theory problem can no longer be formulated as linear programming.

For example, in the context of min-cost flow, there is the following common conclusion:

???+ note "Corollary"
    In the [Min-Cost Max-Flow model](../../graph/flow/min-cost.md), the minimum cost $v(m)$ is a convex function of the flow $m$.
    
    ??? note "Proof"
        Let the directed graph be $G=(V,E)$, the capacity of edge $(i,j)$ be $c_{ij}$, the cost per unit flow be $w_{ij}$, and the source and sink be $s$ and $t$, respectively. Let the decision variables be $\{f_{ij}\}$, where $f_{ij}$ is the flow of edge $(i,j)\in E$. Then, the min-cost flow can be written as the following linear programming problem:
        
        $$
        \begin{aligned}
        v(m)=\min_{\{f_{ij}\}}\;&\sum_{(i,j)\in E}w_{ij}f_{ij}\\
        \text{subject to }&\sum_{(j,i)\in E}f_{ji} - \sum_{(i,j)\in E}f_{ij} = 
        \begin{cases}
        -m, & i=s,\\
        m, & i=t,\\
        0, & \text{otherwise},
        \end{cases}
        ~\forall i\in V,\\
        &0\le f_{ij}\le c_{ij},~\forall (i,j)\in E.
        \end{aligned}
        $$
        
        Therefore, the minimum cost $v(m)$ is a convex function of the parameter $m$.

Many problems in algorithmic competitions can be reduced to network flow and other graph theory problems, and thus the convexity of their value functions can be established in a similar way.

Using this method, we can obtain the first convexity proof for the tree planting problem:

??? example "Proof of Convexity 1"
    The maximum profit of the tree planting problem can actually be obtained through the following Max-Cost Max-Flow model:
    
    - From the source node $s$, add an edge to node $r$ with capacity $m$ and cost $0$;
    - From node $r$, add an edge to each odd-indexed node $i=1,3,\cdots,2\lceil n/2\rceil-1$ with capacity $1$ and cost $0$;
    - From each even-indexed node $i=0,2,\cdots,2\lfloor n/2\rfloor$, add an edge to the sink node $t$ with capacity $1$ and cost $0$;
    - For each $i=1,\cdots,n$, from the odd-indexed nodes among $i-1$ and $i$, add an edge to the even-indexed node with capacity $1$ and cost $a_i$.
    
    The final answer is the maximum cost obtained. Converting this graph theory model into the corresponding linear programming problem (refer to the proof of the corollary above), the total flow $m$ will appear in the inequality representing the flow limit of edge $(s,r)$. According to the corollary, the maximum cost $v(m)$ is a concave function of the flow $m$.
    
    Using this min-cost flow model, the problem can be solved in $O(n\log n)$ time complexity via a simulated min-cost flow or [greedy with regret](../../basic/greedy.md#regret-approach) approach.

### Utilizing State Transition Equations

Although state transition equations may not always provide an efficient computational method, they can frequently be used to prove that the state function $f(i,j)$ is convex with respect to the parameter $j$. Specifically, by viewing the function $f(i,\cdot)$ as the state at $i$, we can treat the state transition equation for $f(i,j)$ as a recurrence relation for $f(i,\cdot)$, thereby inductively proving that each $f(i,\cdot)$ is a convex function. This type of convexity proof is more commonly seen in scenarios involving [Slope Trick DP Optimization](./slope-trick.md), which also discusses common transformations that preserve convexity.

This method can similarly be used to prove the convexity of the tree-planting problem:

??? example "Convexity Proof 2"
    Let $f(i,j)$ be the maximum profit when planting $j$ trees in the first $i$ pits. Consider the following state transition equation:
    
    $$
    f(i,j) = \max\{f(i-1,j),f(i-2,j-1)+a_i\}.
    $$
    
    View this state transition equation as a recurrence relation for the function $f(i,\cdot)$. Because the extremum operator involves two different functions, this cannot be expressed in the form of a convolution supremum. However, one can still prove inductively that the function $f(i,\cdot)$ is a concave function.
    
    In fact, we need to prove inductively that the following two conditions hold:
    
    - $f(i,j)-f(i-2,j-1)$ is decreasing with respect to $j$;
    - $f(i,j)-f(i-1,j)$ is increasing with respect to $j$.
    
    The base case of the induction is trivial. Assuming they hold for all natural numbers up to $i-1$, we now prove that they also hold for $i$. This can be verified directly.
    
    First, by the induction hypothesis, we have
    
    $$
    f(i-1,j) - f(i-2,j-1) = (f(i-1,j)-f(i-3,j-1)) - (f(i-2,j-1)-f(i-3,j-1))
    $$
    
    is decreasing with respect to $j$. Therefore, we have
    
    $$
    f(i,j) - f(i-2,j-1) = \max\{f(i-1,j) - f(i-2,j-1), a_i\}
    $$
    
    is decreasing with respect to $j$, and
    
    $$
    f(i,j) - f(i-1,j) = \max\{0,a_i-(f(i-1,j) - f(i-2,j-1))\}
    $$
    
    is increasing with respect to $j$. This completes the induction.
    
    Furthermore, we have
    
    $$
    f(i,j) - f(i,j-1) = (f(i,j)-f(i-2,j-1)) - (f(i,j-1) - f(i-1,j-1)) - (f(i-1,j-1) - f(i-2,j-1))
    $$
    
    is decreasing with respect to $j$. This demonstrates that $f(i,j)$ is a concave function with respect to $j$, and thus the value function $v(m)=f(n,m)$ is a concave function with respect to $m$.
    
    A byproduct of this proof is that for any $i$, there exists $p_i$ such that
    
    $$
    f(i,j) =
    \begin{cases}
    f(i-1,j), & j\le p_i,\\
    f(i-2,j-1) + a_i, & j> p_i.
    \end{cases}
    $$
    
    This indicates that we can directly maintain the sequence $f(i,\cdot)$ using a balanced binary search tree, with a time complexity of $O(n\log^2n)$. The advantage, however, is that it can handle the general case with arbitrary tree-planting intervals and yields the values of all $v(m)$ simultaneously.

### Quadrangle Inequality

Another common class of problems exhibiting convexity in competitive programming is the [Interval Partition Problem](./quadrangle.md#interval-partitioning-problem). That page proves that if the cost function of a single interval satisfies the quadrangle inequality, then the minimum cost of the interval partition problem constrained by the number of intervals is a convex function of the number of intervals. That page also provides methods to determine whether a given function $w(l,r)$ satisfies the quadrangle inequality. The most direct method is to compute its second-order mixed difference:

$$
\begin{aligned}
\Delta_l \Delta_r w(l,r) &= \Delta_l(w(l,r+1)-w(l,r)) \\
&= w(l+1,r+1)-w(l+1,r)-w(l,r+1)+w(l,r).
\end{aligned}
$$

A function $w(l,r)$ satisfies the quadrangle inequality if and only if $\Delta_l \Delta_r w(l,r) \le 0$. Intuitively, a function satisfying the quadrangle inequality usually implies that expanding an interval in both directions—namely, moving the left endpoint to the left and the right endpoint to the right—exhibits a certain synergy effect.

The tree-planting problem can also be viewed as an interval partition problem, and its convexity can be proved by verifying the quadrangle inequality.

??? example "Convexity Proof 3"
    Prepend an element $a_0$ to the profit sequence of the tree-planting problem, where $a_0$ can be any value. The tree-planting problem then becomes equivalent to partitioning the sequence $\{a_0,a_1,\cdots,a_n\}$ into $m$ segments, where the profit function of each segment is
    
    $$
    w(l,r) = \max_{i\in[l+1,r]} a_i
    $$
    
    This forms an interval partition problem. In other words, the profit of each segment is the maximum profit of the trees excluding the first tree in that segment—which guarantees the spacing between planted trees.
    
    Since this is a maximization problem, we need to verify "cross is greater than containment", meaning that for any $a<b<c<d$, the following holds:
    
    $$
    w(a,c)+w(b,d) \ge w(a,d)+w(b,c).
    $$
    
    Substituting the expression for the profit function, and letting
    
    $$
    A = \max_{i\in[a+1,b]} a_i,~ B = \max_{i\in[b+1,c]} a_i,~ C = \max_{i\in[c+1,d]}a_i,
    $$
    
    then the inequality to be proved can be written as
    
    $$
    \max\{A,B\} + \max\{B,C\} \ge \max\{A,B,C\} + B.
    $$
    
    Notice that the larger of the two terms on the left-hand side of the inequality, $\max\{A,B\}$ and $\max\{B,C\}$, is equal to $\max\{A,B,C\}$, while the smaller of the two is always no less than $B$. Therefore, the inequality holds.
    
    After transforming the tree-planting problem into an interval partition problem, we only need to use data structures such as a Sparse Table to precompute range extrema so that the cost of a single interval can be computed in $O(1)$ time. Then, we can apply the algorithms for the interval partition problem to solve it within a time complexity of $O(n\log n\log L)$ or $O(n(n+m))$. This method can also handle the problem with arbitrary tree-planting intervals.

### Exchange Argument

In combinatorial optimization problems, proving the convexity of value functions often relies on an exchange argument. Specifically, starting from the optimal solutions for problems with parameters $m-1$ and $m+1$, one constructs a feasible solution for parameter $m$ with a value not exceeding $(v(m-1)+v(m+1))/2$ by exchanging certain elements, thereby leveraging the optimality of $v(m)$ to prove convexity. Compared to the case of convex optimization, combinatorial optimization problems lack a natural way to construct an "intermediate state" between two solutions; hence, the application of exchange arguments is usually somewhat tricky.

???+ warning "“Increasing Marginal Cost” Does Not Necessarily Imply Convexity"
    In combinatorial optimization problems, objective functions often possess properties resembling "increasing marginal cost," but this does not necessarily imply convexity. A classic example is [\[IOI 2005\] Riv Rivers](https://www.luogu.com.cn/problem/P3354). The path version of this problem satisfies the quadrangle inequality and thus is convex, but counterexamples where convexity fails exist for the tree version.
    
    A common property used to characterize "increasing marginal cost" is supermodularity. For a function $f:\mathcal PX\rightarrow\mathbf R$ defined on the subset family $\mathcal PX$ of a finite set $X$, if it satisfies either of the following two equivalent conditions:
    
    1. (Cross is smaller than containment) For any subsets $A,B\subseteq X$, $f(A)+f(B) \le f(A\cup B) + f(A\cap B)$ holds;
    2. (Increasing marginal cost) For any subsets $A\subseteq B\subseteq X$ and $x\in X\setminus B$, $f(A\cup\{x\})-f(A)\le f(B\cup\{x\})-f(B)$ holds;
    
    then the function $f$ is called **supermodular**. However, in optimization problems where a supermodular function serves as the objective function, the value function
    
    $$
    v(m) = \min_{A\subseteq X} f(A) \text{ subject to }|A|=m
    $$
    
    is **not necessarily** a convex function of $m$. The reason is that, generally speaking, it is impossible to construct a feasible solution of subset size $m$ satisfying the aforementioned value function relationship starting from optimal solutions of subset sizes $m-1$ and $m+1$.

The exchange argument provides yet another way to prove the convexity of the tree-planting problem.

??? example "Convexity Proof 4"
    Using an exchange argument. Let the optimal solutions for planting $m-1$ trees and $m+1$ trees be given by $\{x_i^{(m-1)}\}\in\{0,1\}^n$ and $\{x_i^{(m+1)}\}\in\{0,1\}^n$ respectively, where a value of $1$ indicates that a tree is planted at that pit, and a value of $0$ indicates that no tree is planted at that pit. Define the sequence $\{z_i\}\in\{0,\pm 1\}^n$ satisfying
    
    $$
    z_i = x_i^{(m+1)} - x_i^{(m-1)},~i=1,\cdots,n.
    $$
    
    This sequence marks the differences between the two tree-planting schemes. Positions with a value of $0$ in this sequence indicate that a tree is either planted in both schemes or in neither scheme; whereas positions with values of $-1$ and $+1$ indicate that a tree is planted at that pit exclusively in scheme $x^{(m-1)}$ or exclusively in scheme $x^{(m+1)}$, respectively. Since no scheme can plant trees in adjacent pits, we have the following observations:
    
    - In any contiguous non-zero subsegment, the values of $z_i$ must alternate between $\pm 1$;
    - The $0$s immediately to the left and right of each maximal contiguous non-zero subsegment must represent pits where no trees are planted in either scheme.
    
    Therefore, if the sum of $z_i$ in some maximal contiguous non-zero subsegment is exactly $+1$, meaning that scheme $x^{(m+1)}$ plants one more tree than scheme $x^{(m-1)}$ within this segment of pits, we can swap the tree-planting positions between the two schemes within this segment. This yields two feasible schemes, each planting $m$ trees. Because this operation does not change the total locations and quantities of the planted trees in the two schemes, but merely redistributes them, the total profit remains unchanged at $v(m-1)+v(m+1)$. However, these two $m$-tree schemes are not necessarily optimal, so their respective profits cannot exceed $v(m)$. This proves that
    
    $$
    v(m-1) + v(m+1) \le 2v(m),
    $$
    
    In other words, $v(m)$ is a concave function with respect to $m$.
    
    Now, only one question remains: do maximal contiguous non-zero subsegments with a sum of exactly $+1$ exist? Since it is the sum of several alternating $\pm 1$ values, the sum of any contiguous non-zero subsegment can only be $0$ or $\pm 1$. Furthermore, because the sum of all these maximal contiguous non-zero subsegments equals $2$, there must exist at least two maximal contiguous non-zero subsegments whose sums are each equal to $+1$. This completes the proof.

## Example Problems

This section introduces several example problems applying the WQS Binary Search method in different scenarios.

### Template Problems

???+ example "[Luogu P1484 Planting Trees](https://www.luogu.com.cn/problem/P1484)"
    There are $n$ tree pits, and **at most** $m$ trees can be planted. Trees cannot be planted in adjacent pits. Given a sequence $\{a_i\}$ of length $n$ representing the profit of planting a tree in each pit, where profits can be positive or negative, find the maximum possible total profit.
    
    ??? note "Solution"
        Slightly different from the tree-planting problem discussed earlier, this problem requires planting at most $m$ trees rather than exactly $m$ trees. Still letting $v(m)$ denote the value function of the tree-planting problem discussed previously, the answer to this problem is actually $\tilde v(m)=\max_{k\le m}v(k)$. Since $v(m)$ is a concave function, which is a unimodal function, the answer to this problem is equivalent to keeping only the part of $v(m)$ that rises up to the peak, after which the function remains at the peak; this is equivalent to keeping only the portion where the tangent slope is non-negative. Therefore, the only difference between this problem and the previously discussed one is that during WQS Binary Search, the initial slope range is $[0,\max_ia_i]$ instead of $[\min_ia_i,\max_ia_i]$.
        
        After applying the WQS Binary Search method to remove the quantity constraint, the problem transforms into computing the maximum weight independent set on a path, except that the original profits $\{a_i\}$ are replaced by $\{a_i+k\}$. This is a classic dynamic programming problem. We can define $f(i,j)$ as the maximum profit of the subproblem for the first $i$ tree pits when the $i$-th pit chooses to plant a tree ($j=1$) or not plant a tree ($j=0$). From this, the state transition equation can be written as
        
        $$
        \begin{aligned}
        f(i,0) &= \max\{f(i-1,0),f(i-1,1)\},\\
        f(i,1) &= f(i-1,0) + a_i + k.
        \end{aligned}
        $$
        
        The initial conditions are $f(0,0)=0$ and $f(0,1)=-\infty$, and the final answer is $\max\{f(n,0),f(n,1)\}$. The complexity of a single computation is $O(n)$, and the overall time complexity is $O(n\log L)$, where $L=\max_i|a_i|$.
        
        The reference implementation is as follows:
        
        === "Traditional Method"
            ```cpp
            #include <algorithm>
            #include <cstring>
            #include <iostream>
            #include <tuple>
            #include <vector>
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              std::vector<int> a(n + 1);
              for (int i = 1; i <= n; ++i) std::cin >> a[i];
              // Calculate h(k) = max_x f(x) - k * g(x).
              // Meanwhile, obtain the maximum value g(x) of the optimizer x.
              auto calc = [&](int k) -> std::pair<long long, int> {
                long long dp[2] = {0, -0x3f3f3f3f3f3f3f3f};
                int opt[2] = {0, 0};
                for (int i = 1; i <= n; ++i) {
                  long long tmp_dp[2];
                  int tmp_opt[2];
                  if (dp[0] > dp[1]) {
                    tmp_dp[0] = dp[0];
                    tmp_opt[0] = opt[0];
                  } else if (dp[1] > dp[0]) {
                    tmp_dp[0] = dp[1];
                    tmp_opt[0] = opt[1];
                  } else {
                    tmp_dp[0] = dp[0];
                    tmp_opt[0] = std::max(opt[0], opt[1]);
                  }
                  tmp_dp[1] = dp[0] + a[i] - k;
                  tmp_opt[1] = opt[0] + 1;
                  std::memcpy(dp, tmp_dp, sizeof(dp));
                  std::memcpy(opt, tmp_opt, sizeof(opt));
                }
                long long val;
                int opt_m;
                if (dp[0] > dp[1]) {
                  val = dp[0];
                  opt_m = opt[0];
                } else if (dp[1] > dp[0]) {
                  val = dp[1];
                  opt_m = opt[1];
                } else {
                  val = dp[0];
                  opt_m = std::max(opt[0], opt[1]);
                }
                return {val, opt_m};
              };
              // WQS binary search.
              long long val, tar_val;
              int opt_m, tar_k;
              std::tie(val, opt_m) = calc(0);
              if (opt_m <= m) {
                // Have already reached the peak.
                tar_k = 0;
                tar_val = val;
              } else {
                // Find the maximum k such that g(x) >= m.
                int ll = 0, rr = 1000000;
                while (ll <= rr) {
                  int mm = (ll + rr) / 2;
                  std::tie(val, opt_m) = calc(mm);
                  if (opt_m >= m) {
                    tar_k = mm;
                    tar_val = val;
                    ll = mm + 1;
                  } else {
                    rr = mm - 1;
                  }
                }
              }
              long long res = tar_val + (long long)tar_k * m;
              std::cout << res << std::endl;
              return 0;
            }
            ```
        
        === "Dual Method"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <tuple>
            #include <type_traits>
            #include <vector>
        
            // Golden section search on integer domain (unimodal function)
            template <typename T, typename F>
            typename std::enable_if<
                std::is_integral<T>::value,
                std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
            golden_section_search(T ll, T rr, F func) {
              constexpr long double phi = 0.618033988749894848204586834L;
              T ml = ll + static_cast<T>((rr - ll) * (1 - phi));
              T mr = ll + static_cast<T>((rr - ll) * phi);
              auto fl = func(ml), fr = func(mr);
              while (ml < mr) {
                if (fl > fr) {
                  rr = mr;
                  mr = ml;
                  fr = fl;
                  ml = ll + static_cast<T>((rr - ll) * (1 - phi));
                  fl = func(ml);
                } else {
                  ll = ml;
                  ml = mr;
                  fl = fr;
                  mr = ll + static_cast<T>((rr - ll) * phi);
                  fr = func(mr);
                }
              }
              T best_x = ll;
              auto best_val = func(ll);
              for (T i = ll + 1; i <= rr; ++i) {
                auto val = func(i);
                if (val > best_val) {
                  best_val = val;
                  best_x = i;
                }
              }
              return {best_x, best_val};
            }
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              std::vector<int> a(n + 1);
              for (int i = 1; i <= n; ++i) std::cin >> a[i];
              // Calculate h(k) = max_x f(x) + k * g(x).
              auto calc = [&](int k) -> long long {
                long long dp[2] = {0, -0x3f3f3f3f3f3f3f3f};
                for (int i = 1; i <= n; ++i) {
                  std::tie(dp[0], dp[1]) =
                      std::make_pair(std::max(dp[0], dp[1]), dp[0] + a[i] + k);
                }
                return std::max(dp[0], dp[1]);
              };
              // Solve the dual problem to find v(m).
              // Implemented as a minimization problem by adding negative signs.
              // Only consider tangent lines of negative slopes to ignore the part
              //     of the curve after the peak.
              auto res = -golden_section_search(-1000000, 0, [&](int k) -> long long {
                            return -calc(k) + (long long)k * m;
                          }).second;
              std::cout << res << std::endl;
              return 0;
            }
            ```

???+ example "[Luogu P2619 [National Training Team] Tree I](https://www.luogu.com.cn/problem/P2619)"
    Given a weighted undirected connected graph where each edge is either black or white, find the minimum weight of a spanning tree with exactly $m$ white edges.
    
    ??? note "Solution"
        First, it can be proven via an exchange argument that $v(m)$ is a convex function. We can assume without loss of generality that all edge weights are distinct: cases where two edges have equal weights can be perturbed to make all edge weights distinct; then by letting the perturbation magnitude approach zero, we can prove that the convexity of the function still holds in the limit case—that is, the case where edges have equal weights. The key to the proof lies in the following lemma: [^edge-swap]
 
???+ note "Lemma"
    Let $S$ and $T$ be two spanning trees of an undirected connected graph $G=(V,E)$. For any $e\in S\setminus T$, there exists at least one edge $f\in T\setminus S$ such that both $S-e+f$ and $T-f+e$ are spanning trees of graph $G$.
    
    ??? note "Proof"
        Let $e=(u,v)$, and let $P$ be the unique path in tree $T$ connecting $u$ and $v$. Since $P+e$ is the only cycle in graph $T+e$, removing any edge $f$ from $P$ makes $T-f+e$ a spanning tree. At the same time, graph $S-e$ is a forest with two connected components, whose vertex sets are denoted as $V_1$ and $V_2$ respectively. Therefore, by choosing an edge $f\in P$ such that $f$ connects $V_1$ and $V_2$, we ensure that $S-e+f$ is a spanning tree. Such an edge $f$ always exists because $u$ and $v$ belong to $V_1$ and $V_2$ respectively, and $P$ connects $u$ and $v$. Moreover, $f\notin S$, because in graph $S-e$, $V_1$ and $V_2$ are not connected. This completes the proof.
        
        Let $T_{m-1}$ and $T_{m+1}$ be the minimum spanning trees with $m-1$ and $m+1$ white edges, respectively. Let $e$ be a white edge in $T_{m+1}\setminus T_{m-1}$. Applying the above lemma to it, we know there exists an edge $f\in T_{m-1}\setminus T_{m+1}$ such that $T'=T_{m+1}-e+f$ and $T''=T_{m-1}+e-f$ are both spanning trees. Since we merely swapped a pair of edges, the sum of edge weights of trees $T'$ and $T''$ is still $v(m-1)+v(m+1)$. Next, we discuss two cases:
        
        - If $f$ is a black edge, then the number of white edges in both $T'$ and $T''$ is $m$. Their respective edge weight sums cannot be less than $v(m)$. This proves that $2v(m)\le v(m-1)+v(m+1)$, hence $v(m)$ is convex with respect to $m$.
        - If $f$ is a white edge, then the number of white edges in $T'$ and $T''$ is $m+1$ and $m-1$ respectively, so their edge weight sums are no less than $v(m+1)$ and $v(m-1)$ respectively. However, as shown above, the sum of their edge weights combined equals $v(m-1)+v(m+1)$. This implies that the edge weight sum of $T'$ must equal $v(m+1)$. Comparing $T'$ with $T_{m+1}$, we see that the edge weights of $e$ and $f$ must be equal. This contradicts the assumption, so this case is impossible.
        
        This proves that $v(m)$ is a convex function of $m$.
        
        Having established the convexity of the function $v(m)$, we can solve the problem using WQS Binary Search. Remove the quantity constraint, subtract $k$ from the weight of each white edge, and solve the minimum spanning tree problem. For this, [Kruskal's Algorithm](../../graph/mst.md#kruskals-algorithm) can be applied. Using DSU to maintain connectivity, the complexity of the algorithm is $O(E\log E+E\alpha(V))$, where $E$ and $V$ are the number of edges and vertices respectively, and $\alpha(\cdot)$ is the inverse Ackermann function. The main part of the complexity, $O(E\log E)$, is the sorting of edges, which can be further optimized in this problem. Although minimum spanning trees need to be computed multiple times during WQS Binary Search, only the weights of white edges are uniformly adjusted by a constant each time. Therefore, we can pre-sort the white and black edges separately, and then merge the adjusted white and black edges each time we compute the minimum spanning tree. This reduces the overall complexity to $O(E\log E+E\alpha(V)\log L)$, where $L$ is the length of the range of edge weights.
        
        The reference implementation is as follows:
        
        === "Traditional Method"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <numeric>
            #include <tuple>
            #include <vector>
        
            class DisjointSet {
              std::vector<int> fa, sz;
        
              int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }
        
             public:
              DisjointSet(int n) : fa(n), sz(n, 1) { std::iota(fa.begin(), fa.end(), 0); }
        
              bool unite(int x, int y) {
                x = find(x);
                y = find(y);
                if (x == y) return false;
                if (sz[x] < sz[y]) std::swap(x, y);
                fa[y] = x;
                sz[x] += sz[y];
                return true;
              }
            };
        
            int main() {
              int V, E, m;
              std::cin >> V >> E >> m;
              std::array<std::vector<std::array<int, 3>>, 2> edges;
              edges[0].reserve(E);  // white edges.
              edges[1].reserve(E);  // black edges.
              for (int i = 0; i < E; ++i) {
                int u, v, c, w;
                std::cin >> u >> v >> w >> c;
                edges[c].push_back({u, v, w});
              }
              // Sort edges.
              std::sort(edges[0].begin(), edges[0].end(),
                        [&](const auto& lhs, const auto& rhs) -> bool {
                          return lhs[2] < rhs[2];
                        });
              std::sort(edges[1].begin(), edges[1].end(),
                        [&](const auto& lhs, const auto& rhs) -> bool {
                          return lhs[2] < rhs[2];
                        });
              // Calculate h(k) = min_x f(x) - k * g(x) by Kruskal algorithm.
              // Use white edges first, whenever possible.
              auto calc = [&](int k) -> std::pair<int, int> {
                int res = 0, cnt = 0;
                DisjointSet djs(V);
                int i[2] = {};
                while (i[0] < edges[0].size() && i[1] < edges[1].size()) {
                  int c = edges[0][i[0]][2] - k > edges[1][i[1]][2];
                  if (djs.unite(edges[c][i[c]][0], edges[c][i[c]][1])) {
                    res += edges[c][i[c]][2] - (c ? 0 : k);
                    cnt += c ? 0 : 1;
                  }
                  ++i[c];
                }
                while (i[0] < edges[0].size()) {
                  if (djs.unite(edges[0][i[0]][0], edges[0][i[0]][1])) {
                    res += edges[0][i[0]][2] - k;
                    ++cnt;
                  }
                  ++i[0];
                }
                while (i[1] < edges[1].size()) {
                  if (djs.unite(edges[1][i[1]][0], edges[1][i[1]][1])) {
                    res += edges[1][i[1]][2];
                  }
                  ++i[1];
                }
                return {res, cnt};
              };
              // WQS binary search.
              // Find the minimum k such that g(x) >= m.
              int val, opt_m, tar_val, tar_k;
              int ll = -100, rr = 100;
              while (ll <= rr) {
                int mm = ll + (rr - ll) / 2;
                std::tie(val, opt_m) = calc(mm);
                if (opt_m >= m) {
                  tar_val = val;
                  tar_k = mm;
                  rr = mm - 1;
                } else {
                  ll = mm + 1;
                }
              }
              int res = tar_val + tar_k * m;
              std::cout << res << std::endl;
              return 0;
            }
            ```
        
        === "Dual Method"
            ```cpp
            #include <algorithm>
            #include <array>
            #include <iostream>
            #include <numeric>
            #include <tuple>
            #include <type_traits>
            #include <vector>
        
            // Golden section search on integer domain (unimodal function)
            template <typename T, typename F>
            typename std::enable_if<
                std::is_integral<T>::value,
                std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
            golden_section_search(T ll, T rr, F func) {
              constexpr long double phi = 0.618033988749894848204586834L;
              T ml = ll + static_cast<T>((rr - ll) * (1 - phi));
              T mr = ll + static_cast<T>((rr - ll) * phi);
              auto fl = func(ml), fr = func(mr);
              while (ml < mr) {
                if (fl > fr) {
                  rr = mr;
                  mr = ml;
                  fr = fl;
                  ml = ll + static_cast<T>((rr - ll) * (1 - phi));
                  fl = func(ml);
                } else {
                  ll = ml;
                  ml = mr;
                  fl = fr;
                  mr = ll + static_cast<T>((rr - ll) * phi);
                  fr = func(mr);
                }
              }
              T best_x = ll;
              auto best_val = func(ll);
              for (T i = ll + 1; i <= rr; ++i) {
                auto val = func(i);
                if (val > best_val) {
                  best_val = val;
                  best_x = i;
                }
              }
              return {best_x, best_val};
            }
        
            class DisjointSet {
              std::vector<int> fa, sz;
        
              int find(int x) { return fa[x] == x ? x : fa[x] = find(fa[x]); }
        
             public:
              DisjointSet(int n) : fa(n), sz(n, 1) { std::iota(fa.begin(), fa.end(), 0); }
        
              bool unite(int x, int y) {
                x = find(x);
                y = find(y);
                if (x == y) return false;
                if (sz[x] < sz[y]) std::swap(x, y);
                fa[y] = x;
                sz[x] += sz[y];
                return true;
              }
            };
        
            int main() {
              int V, E, m;
              std::cin >> V >> E >> m;
              std::array<std::vector<std::array<int, 3>>, 2> edges;
              edges[0].reserve(E);  // white edges.
              edges[1].reserve(E);  // black edges.
              for (int i = 0; i < E; ++i) {
                int u, v, c, w;
                std::cin >> u >> v >> w >> c;
                edges[c].push_back({u, v, w});
              }
              // Sort edges.
              std::sort(edges[0].begin(), edges[0].end(),
                        [&](const auto& lhs, const auto& rhs) -> bool {
                          return lhs[2] < rhs[2];
                        });
              std::sort(edges[1].begin(), edges[1].end(),
                        [&](const auto& lhs, const auto& rhs) -> bool {
                          return lhs[2] < rhs[2];
                        });
              // Calculate h(k) = min_x f(x) - k * g(x) by Kruskal algorithm.
              auto calc = [&](int k) -> int {
                int res = 0;
                DisjointSet djs(V);
                int i[2] = {};
                while (i[0] < edges[0].size() && i[1] < edges[1].size()) {
                  int c = edges[0][i[0]][2] - k > edges[1][i[1]][2];
                  if (djs.unite(edges[c][i[c]][0], edges[c][i[c]][1])) {
                    res += edges[c][i[c]][2] - (c ? 0 : k);
                  }
                  ++i[c];
                }
                while (i[0] < edges[0].size()) {
                  if (djs.unite(edges[0][i[0]][0], edges[0][i[0]][1])) {
                    res += edges[0][i[0]][2] - k;
                  }
                  ++i[0];
                }
                while (i[1] < edges[1].size()) {
                  if (djs.unite(edges[1][i[1]][0], edges[1][i[1]][1])) {
                    res += edges[1][i[1]][2];
                  }
                  ++i[1];
                }
                return res;
              };
              // Solve the dual problem to find v(m).
              auto res = golden_section_search(-100, 100, [&](int k) -> int {
                           return calc(k) + k * m;
                         }).second;
              std::cout << res << std::endl;
              return 0;
            }
            ```

### Interval Partition Problems

???+ example "[Luogu P6246 [IOI 2000] Post Office Enhanced Edition Enhanced Edition](https://www.luogu.com.cn/problem/P6246)"
    Given a positive integer sequence $\{a_i\}$ of length $n$ in increasing order representing the positions of $n$ villages along a highway, we need to build $m$ post offices. The selection of post office locations needs to minimize the sum of distances from all villages to their nearest post offices. Find this minimum value.
    
    ??? note "Solution"
        This is a typical [Interval Partition Problem](./quadrangle.md#interval-partitioning-problem). Please refer to that page for implementation details of the monotonic queue.
        
        Each post office serves the villages closest to it; thus, these villages must be a contiguous set of villages along the highway. Therefore, building $m$ post offices is equivalent to partitioning all villages into $m$ contiguous segments and building a post office with the minimum cost for each segment of villages. As is well known, a post office should be built at the median position of the villages. From this, the cost function for an interval $[l,r]$ can be written as
        
        $$
        w(l,r) = \sum_{i=l}^r|a_i-a_{\lfloor(l+r)/2\rfloor}|.
        $$
        
        It satisfies the Monge property (quadrangle inequality) because its second mixed difference is non-positive:
        
        $$
        \Delta_l\Delta_r w(l,r)
        = \Delta_l(a_{r+1} - a_{\lfloor(l+r+1)/2\rfloor})
        = a_{\lfloor(l+r+1)/2\rfloor}-a_{\lfloor(l+r+2)/2\rfloor} \le 0.
        $$
        
        This indicates that the problem can be solved in $O(n\log n\log L)$ time complexity using monotonic queues combined with WQS Binary Search.
        
        The reference implementation is as follows:
        
        === "Traditional Method"
            ```cpp
            #include <cmath>
            #include <deque>
            #include <iostream>
            #include <tuple>
            #include <type_traits>
            #include <vector>
        
            // Monotone decision DP.
            // This solves f(i) = min f(j-1) + w(j,i) s.t. 1 <= j <= i.
            // Also records the minimal optimal decision j for each f(i).
            template <typename W>
            std::pair<std::vector<decltype(std::declval<W>()(0, 0))>, std::vector<int>>
            monotone_decision_opt_dp(int n, W ww) {
              using ValueT = decltype(std::declval<W>()(0, 0));
              std::vector<ValueT> f(n + 1);
              std::vector<int> opt(n + 1), lt(n + 1), rt(n + 1);
              std::deque<int> dq;
              auto w = [&](int j, int i) -> ValueT { return ww(j, i) + f[j - 1]; };
              for (int j = 1; j <= n; ++j) {
                if (!dq.empty() && rt[dq.front()] < j) dq.pop_front();
                if (!dq.empty()) lt[dq.front()] = j;
                while (!dq.empty() && w(j, lt[dq.back()]) < w(dq.back(), lt[dq.back()])) {
                  dq.pop_back();
                }
                if (dq.empty()) {
                  lt[j] = j;
                  rt[j] = n;
                  dq.emplace_back(j);
                } else if (w(j, rt[dq.back()]) >= w(dq.back(), rt[dq.back()])) {
                  if (rt[dq.back()] < n) {
                    lt[j] = rt[dq.back()] + 1;
                    rt[j] = n;
                    dq.emplace_back(j);
                  }
                } else {
                  int ll = lt[dq.back()], rr = rt[dq.back()], i = rr;
                  while (ll <= rr) {
                    int mm = (ll + rr) / 2;
                    if (w(j, mm) < w(dq.back(), mm)) {
                      i = mm;
                      rr = mm - 1;
                    } else {
                      ll = mm + 1;
                    }
                  }
                  rt[dq.back()] = i - 1;
                  lt[j] = i;
                  rt[j] = n;
                  dq.emplace_back(j);
                }
                f[j] = w(dq.front(), j);
                opt[j] = dq.front();
              }
              return {f, opt};
            }
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              std::vector<long long> a(n + 1), ps(n + 1);
              for (int i = 1; i <= n; ++i) {
                std::cin >> a[i];
                ps[i] = ps[i - 1] + a[i];
              }
              // Cost function for interval [l,r].
              auto w = [&](int j, int i) -> long long {
                int mm = j + (i - j) / 2;
                return ps[i] + ps[j - 1] - 2 * ps[mm] + (2 * mm - j - i + 1) * a[mm];
              };
              // Calculate h(k) = min_x f(x) - k * g(x).
              // Also record the minimum of optimal number of segments.
              auto calc = [&](long long k) -> std::pair<long long, int> {
                auto res = monotone_decision_opt_dp(
                    n, [&](int j, int i) -> long long { return w(j, i) - k; });
                auto val = res.first[n];
                int cnt = 0;
                for (int i = n; i; i = res.second[i] - 1) {
                  ++cnt;
                }
                return {val, cnt};
              };
              // WQS binary search.
              // Find the largest k such that g(x) <= m.
              long long val, tar_val;
              int opt_m, tar_k;
              long long ll = -(1LL << 32), rr = 0;
              while (ll <= rr) {
                long long mm = ll + (rr - ll) / 2;
                std::tie(val, opt_m) = calc(mm);
                if (opt_m <= m) {
                  tar_val = val;
                  tar_k = mm;
                  ll = mm + 1;
                } else {
                  rr = mm - 1;
                }
              }
              long long res = tar_val + (long long)tar_k * m;
              std::cout << res << std::endl;
              return 0;
            }
            ```
        
        === "Dual Method"
            ```cpp
            #include <cmath>
            #include <deque>
            #include <iostream>
            #include <type_traits>
            #include <utility>
            #include <vector>
        
            // Monotone decision DP.
            // This solves f(i) = min f(j-1) + w(j,i) s.t. 1 <= j <= i.
            // Also records the minimal optimal decision j for each f(i).
            template <typename W>
            std::pair<std::vector<decltype(std::declval<W>()(0, 0))>, std::vector<int>>
            monotone_decision_opt_dp(int n, W ww) {
              using ValueT = decltype(std::declval<W>()(0, 0));
              std::vector<ValueT> f(n + 1);
              std::vector<int> opt(n + 1), lt(n + 1), rt(n + 1);
              std::deque<int> dq;
              auto w = [&](int j, int i) -> ValueT { return ww(j, i) + f[j - 1]; };
              for (int j = 1; j <= n; ++j) {
                if (!dq.empty() && rt[dq.front()] < j) dq.pop_front();
                if (!dq.empty()) lt[dq.front()] = j;
                while (!dq.empty() && w(j, lt[dq.back()]) < w(dq.back(), lt[dq.back()])) {
                  dq.pop_back();
                }
                if (dq.empty()) {
                  lt[j] = j;
                  rt[j] = n;
                  dq.emplace_back(j);
                } else if (w(j, rt[dq.back()]) >= w(dq.back(), rt[dq.back()])) {
                  if (rt[dq.back()] < n) {
                    lt[j] = rt[dq.back()] + 1;
                    rt[j] = n;
                    dq.emplace_back(j);
                  }
                } else {
                  int ll = lt[dq.back()], rr = rt[dq.back()], i = rr;
                  while (ll <= rr) {
                    int mm = (ll + rr) / 2;
                    if (w(j, mm) < w(dq.back(), mm)) {
                      i = mm;
                      rr = mm - 1;
                    } else {
                      ll = mm + 1;
                    }
                  }
                  rt[dq.back()] = i - 1;
                  lt[j] = i;
                  rt[j] = n;
                  dq.emplace_back(j);
                }
                f[j] = w(dq.front(), j);
                opt[j] = dq.front();
              }
              return {f, opt};
            }
        
            // Golden section search on integer domain (unimodal function)
            template <typename T, typename F>
            typename std::enable_if<
                std::is_integral<T>::value,
                std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
            golden_section_search(T ll, T rr, F func) {
              constexpr long double phi = 0.618033988749894848204586834L;
              T ml = ll + static_cast<T>((rr - ll) * (1 - phi));
              T mr = ll + static_cast<T>((rr - ll) * phi);
              auto fl = func(ml), fr = func(mr);
              while (ml < mr) {
                if (fl > fr) {
                  rr = mr;
                  mr = ml;
                  fr = fl;
                  ml = ll + static_cast<T>((rr - ll) * (1 - phi));
                  fl = func(ml);
                } else {
                  ll = ml;
                  ml = mr;
                  fl = fr;
                  mr = ll + static_cast<T>((rr - ll) * phi);
                  fr = func(mr);
                }
              }
              T best_x = ll;
              auto best_val = func(ll);
              for (T i = ll + 1; i <= rr; ++i) {
                auto val = func(i);
                if (val > best_val) {
                  best_val = val;
                  best_x = i;
                }
              }
              return {best_x, best_val};
            }
        
            int main() {
              int n, m;
              std::cin >> n >> m;
              std::vector<long long> a(n + 1), ps(n + 1);
              for (int i = 1; i <= n; ++i) {
                std::cin >> a[i];
                ps[i] = ps[i - 1] + a[i];
              }
              // Cost function for interval [l,r].
              auto w = [&](int j, int i) -> long long {
                int mm = j + (i - j) / 2;
                return ps[i] + ps[j - 1] - 2 * ps[mm] + (2 * mm - j - i + 1) * a[mm];
              };
              // Calculate h(k) = min_x f(x) - k * g(x).
              auto solve = [&](long long k) -> long long {
                return monotone_decision_opt_dp(
                           n, [&](int j, int i) -> long long { return w(j, i) - k; })
                           .first[n] +
                       k * m;
              };
              // Solve the dual problem to find v(m).
              auto res = golden_section_search(-(1LL << 32), 0LL, solve).second;
              std::cout << res << std::endl;
              return 0;
            }
            ```

### Two-Dimensional Constraints

???+ example "[Codeforces 739 E. Gosha is hunting](https://codeforces.com/problemset/problem/739/E)"
    There are $n$ Pokémon. Sequences $\{p_i\}$ and $\{q_i\}$ represent the probabilities of catching the $i$-th Pokémon using a Poké Ball and a Great Ball, respectively. You can throw a Poké Ball, or a Great Ball, or both, or neither, at a Pokémon. Given $m_1$ Poké Balls and $m_2$ Great Balls, they need to be reasonably allocated and thrown simultaneously. Find the maximum expected number of Pokémon caught. Success or failure of a single catch is independent of the others.
    
    More generally, it can be abstracted into the following problem:
    
    Given three positive real number sequences $\{A_i\},\{B_i\},\{C_i\}$ of length $n$, and $C_i\le A_i+B_i$ holds for all $i=1,\cdots,n$. Find optimal index sets $X$ and $Y$ satisfying $|X|=m_1$ and $|Y|=m_2$ that maximize
    
    $$
    \sum_{i\in X\setminus Y}A_i + \sum_{i\in Y\setminus X}B_i + \sum_{i\in X\cap Y}C_i.
    $$
    
    ??? note "Solution"
        The original problem can be viewed as a special case of this more general problem when
        
        $$
        A_i = p_i,~ B_i = q_i,~ C_i = p_i+q_i-p_iq_i
        $$
        
        Therefore, we only need to discuss the solution to the more general problem.
        
        Let $v(m_1,m_2)$ denote the value function of this problem; we need to prove that it is a concave function with respect to $(m_1,m_2)$. Consider the following min-cost max-flow model:
        
        - From the source $s$, direct an edge to node $x$ and another to node $y$, with capacities $m_1$ and $m_2$, and costs $0$ respectively;
        - For all $i=1,\cdots,n$, direct an edge from node $x$ to node $i$ and another from node $y$ to node $i$, both with capacity $1$ and costs $A_i$ and $B_i$ respectively;
        - For all $i=1,\cdots,n$, direct two edges from node $i$ to the sink $t$, both with capacity $1$, and costs $0$ and $C_i-A_i-B_i$ respectively.
        
        The answer to the problem is the maximum-weight maximum-flow of this min-cost max-flow model. The condition $C_i-A_i-B_i\le 0$ ensures that when the flow through node $i$ is $1$, the edge with cost $0$ will be prioritized for outflow. Expressing this min-cost max-flow model as a linear programming problem, $m_1$ and $m_2$ appear in the inequalities representing the capacity constraints of edges $(s,x)$ and $(s,y)$, respectively. Therefore, $v(m_1,m_2)$ is indeed a concave function of $(m_1,m_2)$.
        
        To apply WQS Binary Search, we need to consider the optimization problem after removing the quantity constraints. Let $k_1$ and $k_2$ be the extra rewards obtained when placing an index into sets $X$ and $Y$ respectively. Without quantity constraints, the decisions for each index are independent, hence:
        
        $$
        h(k_1,k_2) = \sum_{i=1}^n\max\{0,A_i+k_1,B_i+k_2,C_i+k_1+k_2\}.
        $$
        
        The answer to the original problem is given by
        
        $$
        v(m_1,m_2) = \min_{k_1,k_2} h(k_1,k_2) - k_1m_1 - k_2m_2
        $$
        
        The total time complexity is $O(n\log^2 L)$, where $O(\log L)$ is the number of binary searches for a single dimension.
        
        The reference implementation for the Pokémon hunting problem is as follows:
        
        ```cpp
        #include <algorithm>
        #include <iomanip>
        #include <iostream>
        #include <tuple>
        #include <type_traits>
        #include <vector>
        
        // Golden section search on floating-point domain (unimodal function)
        template <typename T, typename F>
        typename std::enable_if<
            std::is_floating_point<T>::value,
            std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
        golden_section_search(T ll, T rr, F func, T eps) {
          constexpr long double phi = 0.618033988749894848204586834L;
          T ml = ll + (rr - ll) * (1 - phi);
          T mr = ll + (rr - ll) * phi;
          auto fl = func(ml), fr = func(mr);
          while ((rr - ll) > eps) {
            if (fl > fr) {
              rr = mr;
              mr = ml;
              fr = fl;
              ml = ll + (rr - ll) * (1 - phi);
              fl = func(ml);
            } else {
              ll = ml;
              ml = mr;
              fl = fr;
              mr = ll + (rr - ll) * phi;
              fr = func(mr);
            }
          }
          T mid = (ll + rr) / 2;
          return {mid, func(mid)};
        }
        
        int main() {
          int n, m1, m2;
          std::cin >> n >> m1 >> m2;
          std::vector<long double> p(n + 1), q(n + 1);
          for (int i = 1; i <= n; ++i) std::cin >> p[i];
          for (int i = 1; i <= n; ++i) std::cin >> q[i];
          // Calculate h(k1,k2).
          auto solve = [&](long double k1, long double k2) -> long double {
            long double res = 0;
            for (int i = 1; i <= n; ++i) {
              res += std::max(
                  {0.0l, p[i] + k1, q[i] + k2, p[i] + q[i] - p[i] * q[i] + k1 + k2});
            }
            return res;
          };
          // Solve the dual problem to find v(m1,m2).
          // Implemented as a minimization problem by adding negative signs.
          auto res = -golden_section_search(
                          -1.0l, 0.0l,
                          [&](long double k1) -> long double {
                            return golden_section_search(
                                       -1.0l, 0.0l,
                                       [&](long double k2) -> long double {
                                         return -solve(k1, k2) + k2 * m2;
                                       },
                                       1e-8l)
                                       .second +
                                   k1 * m1;
                          },
                          1e-8l)
                          .second;
          std::cout << std::fixed << std::setprecision(10) << res << std::endl;
          return 0;
        }
        ```

### Broader Constraints

???+ example "[Codeforces 1661 F. Teleporters](https://codeforces.com/problemset/problem/1661/F)"
    There are $n$ segments, and their lengths are given by the sequence $\{a_i\}$. They can be arbitrarily cut into several segments of integer lengths. The goal is to minimize the sum of squared lengths of all segments. Find the minimum number of cuts required to reduce this sum of squares to at most $V$.
    
    ??? note "Solution"
        Let $f(a,m)$ be the minimum sum of squares obtained by cutting a segment of length $a$ into $m$ pieces. According to the mean inequality, when the sum of two numbers is constant, the smaller their difference, the smaller the sum of their squares. Therefore, the more evenly distributed the segment lengths are after cutting, the smaller the total sum of squared lengths. However, due to the integer constraint, the most even distribution yields $a\bmod (m+1)$ segments of length $\lceil a/(m+1)\rceil$ and $m+1-(a\bmod (m+1))$ segments of length $\lfloor a/(m+1)\rfloor$. Thus, we have the following expression:
        
        $$
        \begin{aligned}
        f(a,m) &= (a\bmod (m+1))\left\lceil\dfrac{a}{m+1}\right\rceil^2 + (m+1-(a\bmod (m+1)))\left\lfloor\dfrac{a}{m+1}\right\rfloor^2 \\
        &= (a\bmod (m+1))\left(\left\lfloor\dfrac{a}{m+1}\right\rfloor+1\right)^2 + (m+1-(a\bmod (m+1)))\left\lfloor\dfrac{a}{m+1}\right\rfloor^2.
        \end{aligned}
        $$
        
        The second equality holds because $\lceil a/(m+1)\rceil \neq \lfloor a/(m+1)\rfloor + 1$ if and only if $a\bmod (m+1) = 0$.
        
        It can be proven that the function $f(a,m)$ is a convex function with respect to $m$. To show this, we need to extend it to the case where $m\in\mathbf R_{+}$. When $\lfloor a/(m+1)\rfloor = q$, we have
        
        $$
        \begin{aligned}
        f(a,m) &= (a-(m+1)q)(q+1)^2 + ((m+1)(q+1)-a)q^2 \\
        &= a(2q+1) - q(q+1)(m+1).
        \end{aligned}
        $$
        
        This is a line with a slope of $-q(q+1)$. Therefore, $f(a,m)$ is a piecewise linear function whose slope increases as $m$ increases. This demonstrates that $f(a,m)$ is a convex function, and it is naturally convex when restricted to integer points [^conv-int].
        
        Using $f(\cdot,\cdot)$, the minimum sum of squares obtained by making a total of $m$ cuts across all segments can be written as the value function of the following optimization problem:
        
        $$
        v(m) = \min_{\{m_i\}}\sum_i f(a_i,m_i)\text{ subject to }\sum_i m_i=m,~m_i\in\mathbf N.
        $$
        
        This is the [infimal convolution](./slope-trick.md#infimal-convolution-minkowski-sum) of several convex functions, and thus it is also a convex function. If the problem asks for $v(m)$, we can solve it using the same method as in the previous example, with a time complexity of $O(n\log^2L)$; however, this problem asks for the minimum $m$ such that $v(m)\le V$. The approach of computing $v(m)$ using Aliens Trick and then binary searching on $m$ does not work, as its complexity would reach $O(n\log^3L)$. For this problem, there are two handling methods as follows:
        
        **Method 1**: Still binary search on the slope $k$, but base the binary search on estimations of the upper and lower bounds of $v(m)$.
        
        In the traditional Aliens Trick method, for a given slope $k$, we can calculate the corresponding optimal range of $m$. Because these $(m,v(m))$ points are collinear, this is equivalent to determining the range of values for $v(m)$. Therefore, we can directly binary search on the slope $k$. Once slope $k$ is obtained, we can use the line equation
        
        $$
        v(m) = h(k) + km
        $$
        
        to calculate the minimum $m$. The overall complexity is $O(n\log^2L)$.
        
        To determine the range of values for $v(m)$, we need to determine the range of values for $m$. One approach is to record the corresponding maximum optimal solution when calculating $h(k)$, which can be used to calculate the lower bound of the corresponding $v(m)$; another approach is to use $h(k)-h(k-1)$ to obtain the upper bound of the corresponding $m$, thereby obtaining the lower bound of the corresponding $v(m)$. The reference implementation adopts the second approach, which does not depend on the specific structure of the problem and requires no special handling.
        
        **Method 2**: Rewrite the optimization problem so that the value function of the dual problem is the solution to this problem.
        
        This problem can be directly viewed as the following optimization problem:
        
        $$
        m(V) = \min_{\{m_i\}} \sum_i m_i \text{ subject to }\sum_i f(a_i,m_i) \le V.
        $$
        
        The analysis in this article still applies to this problem. Therefore, we can use its dual problem to solve for the required $m(V)$:
        
        $$
        m(V) = \max_{\lambda} \sum_i\min_{m_i}(m_i - \lambda f(a_i,m_i)) + \lambda V.
        $$
        
        The overall algorithm complexity remains $O(n\log^2L)$.
        
        The reference code is as follows:
        
        === "Method 1"
            The code is for illustration only. To pass the original problem data range, 128-bit integers are required, and the initial binary search interval should be adjusted to $[0,10^{60}]$.
        
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <tuple>
            #include <type_traits>
            #include <vector>
        
            // Golden section search on integer domain (unimodal function)
            template <typename T, typename F>
            typename std::enable_if<
                std::is_integral<T>::value,
                std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
            golden_section_search(T ll, T rr, F func) {
              constexpr long double phi = 0.618033988749894848204586834L;
              T ml = ll + static_cast<T>((rr - ll) * (1 - phi));
              T mr = ll + static_cast<T>((rr - ll) * phi);
              auto fl = func(ml), fr = func(mr);
              while (ml < mr) {
                if (fl > fr) {
                  rr = mr;
                  mr = ml;
                  fr = fl;
                  ml = ll + static_cast<T>((rr - ll) * (1 - phi));
                  fl = func(ml);
                } else {
                  ll = ml;
                  ml = mr;
                  fl = fr;
                  mr = ll + static_cast<T>((rr - ll) * phi);
                  fr = func(mr);
                }
              }
              T best_x = ll;
              auto best_val = func(ll);
              for (T i = ll + 1; i <= rr; ++i) {
                auto val = func(i);
                if (val > best_val) {
                  best_val = val;
                  best_x = i;
                }
              }
              return {best_x, best_val};
            }
        
            int main() {
              int n;
              std::cin >> n;
              std::vector<int> a(n + 1);
              for (int i = 1; i <= n; ++i) std::cin >> a[i];
              for (int i = n; i >= 1; --i) a[i] -= a[i - 1];
              long long v;
              std::cin >> v;
              // Cost of adding M more teleporters to a segment of length LEN.
              auto f = [&](int len, int m) -> long long {
                long long rem = len % (m + 1);
                int q = len / (m + 1);
                return (m + 1 - rem) * q * q + rem * (q + 1) * (q + 1);
              };
              // Calculate h(k) = min_x f(x) - k * g(x).
              auto calc = [&](long long k) -> long long {
                long long res = 0;
                for (int i = 1; i <= n; ++i) {
                  res += -golden_section_search(0, a[i], [&](int m) -> long long {
                            return -f(a[i], m) + m * k;
                          }).second;
                }
                return res;
              };
              // Find the smallest k such that h(k) + k * m <= v.
              long long ll = -(1LL << 30), rr = 0, ti = 0;
              while (ll <= rr) {
                auto mm = ll + (rr - ll) / 2;
                auto fi = calc(mm);
                auto ub = fi - calc(mm + 1);
                if (fi + ub * mm <= v) {
                  ti = mm;
                  rr = mm - 1;
                } else {
                  ll = mm + 1;
                }
              }
              std::cout << (int)((calc(ti) - v - 1 - ti) / (-ti)) << std::endl;
              return 0;
            }
            ```
        
        === "Method 2"
            The code is for illustration only and cannot pass the original problem data range due to floating-point precision issues.
        
            ```cpp
            #include <algorithm>
            #include <cmath>
            #include <iostream>
            #include <tuple>
            #include <type_traits>
            #include <vector>
        
            // Golden section search on integer domain (unimodal function)
            template <typename T, typename F>
            typename std::enable_if<
                std::is_integral<T>::value,
                std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
            golden_section_search(T ll, T rr, F func) {
              constexpr long double phi = 0.618033988749894848204586834L;
              T ml = ll + static_cast<T>((rr - ll) * (1 - phi));
              T mr = ll + static_cast<T>((rr - ll) * phi);
              auto fl = func(ml), fr = func(mr);
              while (ml < mr) {
                if (fl > fr) {
                  rr = mr;
                  mr = ml;
                  fr = fl;
                  ml = ll + static_cast<T>((rr - ll) * (1 - phi));
                  fl = func(ml);
                } else {
                  ll = ml;
                  ml = mr;
                  fl = fr;
                  mr = ll + static_cast<T>((rr - ll) * phi);
                  fr = func(mr);
                }
              }
              T best_x = ll;
              auto best_val = func(ll);
              for (T i = ll + 1; i <= rr; ++i) {
                auto val = func(i);
                if (val > best_val) {
                  best_val = val;
                  best_x = i;
                }
              }
              return {best_x, best_val};
            }
        
            // Golden section search on floating-point domain (unimodal function)
            template <typename T, typename F>
            typename std::enable_if<
                std::is_floating_point<T>::value,
                std::pair<T, decltype(std::declval<F>()(std::declval<T>()))>>::type
            golden_section_search(T ll, T rr, F func, T eps) {
              constexpr long double phi = 0.618033988749894848204586834L;
              T ml = ll + (rr - ll) * (1 - phi);
              T mr = ll + (rr - ll) * phi;
              auto fl = func(ml), fr = func(mr);
              while ((rr - ll) > eps) {
                if (fl > fr) {
                  rr = mr;
                  mr = ml;
                  fr = fl;
                  ml = ll + (rr - ll) * (1 - phi);
                  fl = func(ml);
                } else {
                  ll = ml;
                  ml = mr;
                  fl = fr;
                  mr = ll + (rr - ll) * phi;
                  fr = func(mr);
                }
              }
              T mid = (ll + rr) / 2;
              return {mid, func(mid)};
            }
        
            int main() {
              int n;
              std::cin >> n;
              std::vector<int> a(n + 1);
              for (int i = 1; i <= n; ++i) std::cin >> a[i];
              for (int i = n; i >= 1; --i) a[i] -= a[i - 1];
              long long v;
              std::cin >> v;
              // Cost of adding M more teleporters to a segment of length LEN.
              auto f = [&](int len, int m) -> long long {
                long long rem = len % (m + 1);
                int q = len / (m + 1);
                return (m + 1 - rem) * q * q + rem * (q + 1) * (q + 1);
              };
              // Calculate h(k) = min_x f(x) - k * g(x).
              auto calc = [&](long double k) -> long double {
                long double res = 0;
                for (int i = 1; i <= n; ++i) {
                  res += -golden_section_search(0, a[i], [&](int m) -> long double {
                            return -m + k * f(a[i], m);
                          }).second;
                }
                return res;
              };
              // Solve the dual problem.
              auto res =
                  golden_section_search(
                      -1.0l, 0.0l,
                      [&](long double k) -> long double { return calc(k) + k * v; }, 1e-12l)
                      .second;
              std::cout << (int)ceill(res) << std::endl;
              return 0;
            }
            ```

## Practice Problems

Finally, here are some problems that can be solved using Aliens Trick for practice:

- [Luogu P1484 Planting Trees](https://www.luogu.com.cn/problem/P1484)
- [Luogu P1792 [National Team] Planting Trees](https://www.luogu.com.cn/problem/P1792)
- [Luogu P2619 [National Team] Tree I](https://www.luogu.com.cn/problem/P2619)
- [Luogu P3620 [APIO/CTSC2007] Data Backup](https://www.luogu.com.cn/problem/P3620)
- [Luogu P4072 [SDOI2016] Journey](https://www.luogu.com.cn/problem/P4072)
- [Luogu P4383 [8-Province Joint Exam 2018] Link-Cut Tree](https://www.luogu.com.cn/problem/P4383)
- [Luogu P4983 Forgetting](https://www.luogu.com.cn/problem/P4983)
- [Luogu P5308 [COCI 2018/2019 #4] Akvizna](https://www.luogu.com.cn/problem/P5308)
- [Luogu P5633 Minimum Degree-Constrained Spanning Tree](https://www.luogu.com.cn/problem/P5633)
- [Luogu P5896 [IOI 2016] aliens](https://www.luogu.com.cn/problem/P5896)
- [Luogu P6246 [IOI 2000] Post Office Enhanced Edition Enhanced Edition](https://www.luogu.com.cn/problem/P6246)
- [AtCoder Beginner Contest 218 H - Red and Blue Lamps](https://atcoder.jp/contests/abc218/tasks/abc218_h)
- [AtCoder Beginner Contest 305 Ex - Shojin](https://atcoder.jp/contests/abc305/tasks/abc305_h)
- [AtCoder Regular Contest 164 E - Segment-Tree Optimization](https://atcoder.jp/contests/arc164/tasks/arc164_e)
- [Codeforces 125 E. MST Company](https://codeforces.com/problemset/problem/125/E)
- [Codeforces 321 E. Ciel and Gondolas](https://codeforces.com/problemset/problem/321/E)
- [Codeforces 739 E. Gosha is hunting](https://codeforces.com/problemset/problem/739/E)
- [Codeforces 802 O. April Fools' Problem (hard)](https://codeforces.com/contest/802/problem/O)
- [Codeforces 958 E2. Guard Duty (medium)](https://codeforces.com/problemset/problem/958/E2)
- [Codeforces 1279 F. New Year and Handle Change](https://codeforces.com/problemset/problem/1279/F)
- [Codeforces 1661 F. Teleporters](https://codeforces.com/problemset/problem/1661/F)
- [Codeforces 1799 F. Halve or Subtract](https://codeforces.com/problemset/problem/1799/F)
- [2019 Summer Petrozavodsk Camp H. Honorable Mention](https://codeforces.com/gym/102331/problem/H)

## References and Notes

- [Wang Qinshi, "A Brief Analysis of a Class of Binary Search Methods"](https://github.com/hzwer/shareOI/blob/master/%E5%9F%BA%E7%A1%80%E7%AE%97%E6%B3%95/%E6%B5%85%E6%9E%90%E4%B8%80%E7%B1%BB%E4%BA%8C%E5%88%86%E6%96%B9%E6%B3%95_%E7%8E%8B%E9%92%A6%E7%9F%B3.pdf)
- [Theoretical grounds of lambda optimization by adamant - Codeforces blog](https://codeforces.com/blog/entry/98334)
- [Rigorous WQS Binary Search Method by YeahPotato - Luogu Blog](https://www.luogu.com.cn/article/vsffwrc3)
- [[Study Notes] Detailed Explanation of WQS Binary Search and Common Misunderstandings by ikrvxt - CSDN Blog](https://blog.csdn.net/Emm_Titan/article/details/124035796)
- [Convex conjugate - Wikipedia](https://en.wikipedia.org/wiki/Convex_conjugate)
- [Fenchel–Moreau theorem - Wikipedia](https://en.wikipedia.org/wiki/Fenchel%E2%80%93Moreau_theorem)
- [Subderivative - Wikipedia](https://en.wikipedia.org/wiki/Subderivative)
- [Boyd, Stephen P., and Lieven Vandenberghe. Convex optimization. Cambridge university press, 2004.](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf)
- Papadimitriou, Christos H., and Kenneth Steiglitz. Combinatorial optimization: algorithms and complexity. Courier Corporation, 1998.
- Conforti, Michele, Gérard Cornuéjols, and Giacomo Zambelli. Integer programming. Springer International Publishing, 2014.
- Schrijver, Alexander. Combinatorial optimization: polyhedra and efficiency. Vol. 24, no. 2. Berlin: Springer, 2003.

[^high-d-convex]: In practical problems, $y$ may only take finitely many grid points in $\mathbf R^d$. The condition actually required here is that the solution $v(y)$ of the original problem can be extended to a convex function $\tilde v:\mathbf R^d\rightarrow \mathbf R\cup\{\pm\infty\}$ on $\mathbf R^d$, which means that $v(y)$ is **convex-extensible**. For convenience, $v(y)$ still denotes the extended function in the main text. Geometrically and intuitively, this is equivalent to saying that the point set $\{(y,v(y))\}$ all lie on the lower convex hull of their convex hull. For the one-dimensional case, this condition can be [easily characterized](./slope-trick.md#convex-functions-on-discrete-point-sets) using algebraic language; however, for higher-dimensional cases, this is slightly more complicated. [This lecture note](https://kzmurota.fpark.tmu.ac.jp/paper/HIMSummerSchool15Murota.pdf) provides some simple sufficient conditions.

[^other-conditions]: The condition provided in the theorem seems stronger than a convex function at first glance. However, for scenarios encounterable in competitive programming, especially when $X$ is a finite set, merely emphasizing convex functions is already sufficient. The function $\tilde v$ extended from a proper convex function $v$ on a discrete set is necessarily a lower semi-continuous convex function, because the convex hull of finitely many points must be a closed convex set, and a lower semi-continuous convex function is equivalent to having a closed convex epigraph. As for the word "proper" in proper convex functions, as long as $v(y)$ takes a finite value at at least one point and is a convex function, it is guaranteed.

[^mst]: There are two common [methods](https://math.arizona.edu/~glickenstein/math443f14/golari.pdf) to formulate the Minimum Spanning Tree problem as a linear program: the subtour-elimination formulation and the cut-based formulation. Only the first modeling approach can guarantee that the resulting linear programming problem is equivalent to the original problem.

[^edge-swap]: This lemma also holds for general [matroids](../../math/matroid.md). It is called the **symmetric base-exchange property**, and related materials can be referred to on the [Wikipedia page](https://en.wikipedia.org/wiki/Basis_of_matroid). Therefore, the conclusion about convexity in this problem can be extended to general matroids.

[^conv-int]: Of course, $f(a,m)$ and the convex hull of the function restricted to integer points are not the same, because $f(a,m)$ may have extreme points at non-integer positions. This shows that $f(a,m)$ with a domain of real numbers cannot be directly applied to the optimization problem in this question.
