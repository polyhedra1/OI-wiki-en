## Introduction

For a class of 2D DP problems, if the value function $f(i,x)$ is a convex function of $x$ for each fixed $i$, then treating the function $f(i,\cdot)$ as a whole as the state at $i$ and maintaining its finite differences (or slopes)

$$
\Delta f(i,x) = f(i,x+1)-f(i,x)
$$

rather than the function itself, often optimizes the transition. This idea of optimizing DP is called **Slope Trick**.

???+ info "\"Slope\""
    Since the functions involved in most problems take values only at integer points, calling it differences or slopes makes no essential difference. In this article, the term **slope** is used uniformly according to the name **Slope Trick**.

In specific problems, the way slopes are maintained may vary. If the range of slope values is narrow, maintaining the points where the slope changes (i.e., the turning points or inflection points) is more convenient; whereas if the function domain is narrow, maintaining the slope sequence itself may be more convenient. In more complex scenarios, it may be necessary to maintain both the magnitude of each slope segment and the length of that segment. Regardless of the specific maintenance method, the essence of these problems is to simplify transitions by exploiting the fact that the slope sequence changes very little during state transitions. Therefore, they can all be referred to as Slope Trick.

## Convex Functions

Before discussing specific problems, it is necessary to understand the basic properties of convex functions and how their slopes change under various transformations.

### Convex Functions on the Real Axis

The more general definition of a convex function is given on $\mathbf R$.

![](../images/slope-trick/epigraph-convex-def.svg)

???+ abstract "Convex Functions on $\mathbf R$"
    A function $f:\mathbf R\rightarrow\mathbf R\cup\{\pm\infty\}$ is called a **convex function** if for all $x,y\in\mathbf R$ and $\alpha\in(0,1)$,
    
    $$
    f(\alpha x+(1-\alpha)y) \le \alpha f(x)+(1-\alpha)f(y),
    $$
    
    where the arithmetic rules for $\pm\infty$ are defined such that $\pm\infty$ multiplied by any positive real number or added to any real number equals itself, and $-\infty<x<+\infty$ holds for any real number $x\in\mathbf R$.

Ofqttn, if the inequality sign is replaced by $\ge$, it is correspondingly called a concave function[^convex-def]. Since $-f$ is always a convex function for a concave function $f$, only convex functions are considered in this section.

???+ info "Only Proper Convex Functions Are Considered in This Article"
    To avoid discussing the value of $\infty-\infty$ and extra complex analysis, this article always assumes by default that functions do not take the value $-\infty$ and are not identically $+\infty$ when discussing concepts related to convex functions. Such convex functions are called **proper convex functions**. This is sufficient for understanding the content relevant to competitive programming.

Of course, the function $f$ is often not defined on all real numbers. If the domain of $f$ is only a subset of $\mathbf R$, it can be extended to a function on $\mathbf R$:

$$
\tilde f(x) = \begin{cases} f(x), & x\in\operatorname{dom}f,\\ +\infty,& x\notin\operatorname{dom}f.\end{cases}
$$

In this case, $f$ is called a convex function if and only if the corresponding $\tilde f$ satisfies the definition of a convex function given above. Therefore, unless otherwise specified, the domain of convex functions mentioned in this article is the set of real numbers $\mathbf R$. Obviously, a convex function $f$ can only take finite values on an interval (i.e., a convex subset of $\mathbf R$).

???+ example "Simple Examples"
    Common examples of convex functions include:
    
    1.  Constant functions: $f(x)=c$, where $c\in\mathbf R$;
    2.  Linear functions: $f(x)=kx+b$, where $k,b\in\mathbf R$ and $k\neq 0$;
    3.  Absolute value functions: $f(x)=|x-a|$, where $a\in\mathbf R$;
    4.  The restriction of any convex function to an interval, for example, $0_{[a,b]}(x)$ (also referred to as the indicator function of $[a,b]$ in the context of convex analysis).

Of course, more complex convex functions can be constructed by combining transformations that preserve convexity, as discussed below.

### Convex Functions on Discrete Point Sets

In competitive programming, many functions are defined only at certain integer values. In general, they are not convex functions (as defined above) because their domains are no longer convex sets. To handle this situation, the convexity of functions on discrete point sets needs to be defined separately. Simply put, one first applies linear interpolation to the function, extends its domain to an interval, and then determines its convexity.

![](../images/slope-trick/epigraph-convex-discrete.svg)

???+ abstract "Convex Functions on Discrete Point Sets"
    Let $S\subset\mathbf R$ be a discrete point set, meaning that for any closed interval $[a,b]$, $S\cap[a,b]$ is a finite set. For a function $f:S\rightarrow\mathbf R\cup\{\pm\infty\}$, we can define a function $\tilde f:\mathbf R\rightarrow\mathbf R\cup\{\pm\infty\}$ such that:
    
    -   When $x\in S$, $\tilde f(x)=f(x)$,
    -   When $x\in(\inf S,\sup S)\setminus S$, let $s_-=\max\{s\in S:s\le x\}$ and $s_+=\min\{s\in S:s\ge x\}$, then
    
        $$
        \tilde f(x) = \dfrac{s_+-x}{s_+-s_-}f(s_-)+\dfrac{x-s_-}{s_+-s_-}f(s_+),
        $$
    -   When $x\notin[\inf S,\sup S]$, $\tilde f(x)=+\infty$.
    
    Then, $f(x)$ is called a **convex function** on $S$ if $\tilde f(x)$ is a convex function on $\mathbf R$.

Since convex functions on $\mathbf R$ are more convenient to work with, convex functions mentioned in this article will refer to convex functions on $\mathbf R$ unless otherwise specified. If a function in this article is only given values at some integer points, its values at other real numbers should be determined by $\tilde f$ in the definition, which is equivalent to directly discussing the corresponding piecewise linear function $\tilde f$.

Convex functions on the integer set $\mathbf Z$ have a more intuitive equivalent definition:

???+ note "Equivalent Definition of Convex Functions on $\mathbf Z$"
    A function $f:\mathbf Z\rightarrow\mathbf R\cup\{\pm\infty\}$ is convex if and only if
    
    $$
    f(x)-f(x-1)\le f(x+1)-f(x)
    $$
    
    holds for all $x\in\mathbf Z$.
    
    ??? note "Proof"
        This proposition is a simple corollary of the slope characterization of convex functions.
        
        If $f$ is a convex function on $\mathbf Z$, then according to the weak monotonicity of slopes, we have
        
        $$
        \Delta f(x-1,x)\le \Delta f(x-1,x+1) \le\Delta f(x,x+1).
        $$
        
        which is the condition above.
        
        Conversely, if the condition above holds, then for any $x_1<x_2$, we have
        
        $$
        \Delta f(x_1,x_2) = \dfrac{1}{x_2-x_1}\sum_{i=x_1}^{x_2-1}\left(f(i+1)-f(i)\right).
        $$
        
        This is equivalent to the arithmetic mean of differences for all $x_1\le i<x_2$. If $x_2$ increases by one, it is equivalent to inserting a larger difference term; if $x_1$ increases by one, it is equivalent to removing the smallest difference term. Both operations cause the average value to weakly increase. This shows that the slope $\Delta f(x_1,x_2)$ is weakly increasing, meaning that $f$ is a convex function on $\mathbf Z$.

In other words, as long as the slopes (differences) are monotonically non-decreasing, the sequence can be viewed as a convex function on $\mathbf Z$.

### Two Characterizations of Convex Functions

In fact, characterizing convex functions using slopes can also be generalized to the general case.

???+ note "Slope Characterization of Convex Functions"
    Let $S$ be $\mathbf R$ or a discrete subset of it. A function $f:S\rightarrow\mathbf R\cup\{\pm\infty\}$ is a convex function if and only if the slope
    
    $$
    \Delta f(x_1,x_2) = \dfrac{f(x_2)-f(x_1)}{x_2-x_1}
    $$
    
    is a weakly increasing function of both $x_1$ and $x_2$ for any $x_1,x_2\in S$ with $x_1<x_2$.
    
    ??? note "Proof"
        For a function $f(x)$ on $\mathbf R$ and $x_1<x_2$, for $\alpha\in(0,1)$, let $x_3=\alpha x_1+(1-\alpha)x_2$. Then,
        
        $$
        \Delta f(x_1,x_3) \le \Delta f(x_1,x_2) \le \Delta f(x_3,x_2)
        $$
        
        is equivalent to
        
        $$
        \dfrac{f(x_3)-f(x_1)}{1-\alpha} \le f(x_2)-f(x_1) \le \dfrac{f(x_2)-f(x_3)}{\alpha}.
        $$
        
        Both inequalities on either side are equivalent to $f(x_3)\le\alpha f(x_1)+(1-\alpha)f(x_2)$, which is the convexity of the function $f(x)$.
        
        For a function $f(x)$ on a discrete subset $S$ of $\mathbf R$, the necessity of the weakly increasing slope condition can be derived from the convexity of $\tilde f(x)$. Now we prove its sufficiency, for which it suffices to prove that $\Delta\tilde f(x_1,x_2)$ is also weakly increasing. Let $S=\{s_i\}$ where $s_i$ is strictly increasing with respect to $i$, and let $s_{i_1}\le x_1\le s_{i_1+1}$ and $s_{i_2}\le x_2\le s_{i_2+1}$, which naturally implies $i_1\le i_2$. Let $\Delta_i=\Delta f(s_i,s_{i+1})$. Then, it can be proven that $\Delta_{i_1}\le\Delta\tilde f(x_1,x_2)\le\Delta_{i_2}$.
        
        This is divided into two cases. If $i_1=i_2$, then $\Delta_{i_1}=\Delta\tilde f(x_1,x_2)=\Delta_{i_2}$, and the inequality clearly holds. Otherwise, we have
        
        $$
        \Delta\tilde f(x_1,x_2) = \dfrac{1}{x_2-x_1}\left((s_{i_1+1}-x_1)\Delta_{i_1}+(x_2-s_{i_2})\Delta_{i_2}+\sum_{j=i_1+1}^{i_2-1}(s_{j+1}-s_j)\Delta_j\right).
        $$
        
        According to the increasing slopes on $S$, $\Delta_i$ increases with respect to $i$, so $\Delta_{i_1}\le\Delta\tilde f(x_1,x_2)\le\Delta_{i_2}$.
        
        Using this conclusion, for $x_1<x_2$ and $\alpha\in(0,1)$, let $x_3=\alpha x_1+(1-\alpha)x_2$, and choose $i_3$ such that $s_{i_3}\le x_3\le s_{i_3+1}$ holds. Then we have
        
        $$
        \Delta\tilde f(x_1,x_3) \le \Delta_{i_3} \le \Delta\tilde f(x_3,x_2).
        $$
        
        Substituting the expression for $x_3$, we obtain the convexity of $\tilde f(x)$.

Monotonically non-decreasing slopes can be regarded as an equivalent definition of convex functions. Precisely because the slopes of convex functions are monotonic, data structures such as [heaps (priority queues)](../../ds/heap.md) or [balanced binary search trees](../../ds/bst.md) are usually required when maintaining slopes.

This article will also use another equivalent characterization of convex functions. For a function $f:\mathbf R\rightarrow\mathbf R\cup\{\pm\infty\}$, we can consider the region above the function graph in the plane, namely

$$
\operatorname{epi} f = \{(x,y)\in\mathbf R^2 : y\ge f(x)\}.
$$

This region is also called the **epigraph** of the function $f$. The convexity of a function is equivalent to the convexity of its epigraph:

???+ note "Epigraph Characterization of Convex Functions"
    A function $f:\mathbf R\rightarrow\mathbf R\cup\{\pm\infty\}$ is a convex function if and only if $\operatorname{epi}f$ is a convex set in $\mathbf R^2$.
    
    ??? note "Proof"
        If $f$ is a convex function, then for $(x_1,y_1),(x_2,y_2)\in\operatorname{epi}f$ and any $\alpha\in(0,1)$, we have
        
        $$
        \alpha y_1+(1-\alpha)y_2 \ge \alpha f(x_1)+(1-\alpha)f(x_2) \ge f(\alpha x_1+(1-\alpha) x_2).
        $$
        
        Therefore, $\alpha(x_1,y_1)+(1-\alpha)(x_2,y_2)\in\operatorname{epi}f$.
        
        Conversely, if $\operatorname{epi}f$ is a convex set, then for any $x_1<x_2$ and $\alpha\in(0,1)$, we have
        
        $$
        \alpha(x_1,f(x_1))+(1-\alpha)(x_2,f(x_2)) \in \operatorname{epi}f.
        $$
        
        which is equivalent to $\alpha f(x_1)+(1-\alpha)f(x_2)\ge f\left(\alpha x_1+(1-\alpha)x_2\right)$, i.e., the convexity of $f$.

As we will see later, using epigraphs allows us to connect the infimal convolution of convex functions with the Minkowski sum of convex sets.

## Transformations of Convex Functions

Next, this section introduces several convexity-preserving transformations frequently encountered in Slope Trick.

### Non-Negative Linear Combinations

For convex functions $f$ and $g$ and non-negative real numbers $\alpha, \beta \ge 0$, the function $\alpha f + \beta g$ is also a convex function. Moreover,

$$
\Delta(\alpha f+\beta g) = \alpha\Delta f + \beta\Delta g.
$$

Therefore, if the slopes of the convex functions $f$ and $g$ are maintained, obtaining the slopes of their non-negative linear combination $\alpha f + \beta g$ only requires piecewise computation.

In problems involving slope maintenance, one of the functions is often relatively simple in form, in which case lazy tags can be used to reduce the modification complexity. In problems involving inflection point maintenance, computing the slope inflection points of $f + g$ only requires merging the slope inflection points of $f$ and $g$.

### Infimal Convolution (Minkowski Sum)

Another common operation on convex functions is the infimal convolution. For functions $f$ and $g$, the function

$$
h(x) = \inf_{y\in\mathbf R}f(y)+g(x-y)
$$

is called the **infimal convolution**[^inf-conv] of $f$ and $g$. If both $f$ and $g$ are convex functions, their infimal convolution is also a convex function.

![](../images/slope-trick/epigraph-convex-minkowski.svg)

??? example "Explanation of the Diagram"
    As shown in the figure, to find the infimal convolution $h$ of $f$ and $g$, every point on the graph of $f$ (the red dashed line in the third plot) can be viewed as an origin, and the graph of $g$ (the blue dashed line in the third plot) is drawn in the corresponding coordinate system. When the coordinate system origin moves along the graph of $f$, the contour traced by the movement of the graph of $g$ (its epigraph)—namely, the lower convex hull—is the graph of $h$. It can be seen that every slope segment of $h$ is either a slope segment of $f$ or a slope segment of $g$, merely reordered by slope magnitude. In this process, the roles of $f$ and $g$ are symmetric; that is, letting the graph of $f$ move along the graph of $g$ yields the exact same result.

Geometrically and intuitively, $\operatorname{epi} h$ is the [Minkowski sum](../../geometry/convex-hull.md#minkowski-sum) of $\operatorname{epi} f$ and $\operatorname{epi} g$. If both $f$ and $g$ are piecewise linear functions, then $h$ is also a piecewise linear function, and its slope segments can be regarded as the result of merging (and reordering) the slope segments of $f$ and $g$.

??? note "Proof"
    Suppose $f$ and $g$ are both convex functions, and $h$ is their infimal convolution. Let $x_1 < x_2$, and $\alpha \in (0, 1)$. By the definition of infimal convolution, for any $\varepsilon > 0$, there exist $y_i, z_i \in \mathbf{R}$ such that $y_i + z_i = x_i$ and
    
    $$
    h(x_i) + \varepsilon > f(y_i) + g(z_i).
    $$
    
    Therefore, combining the convexity of $f$ and $g$ with the definition of $h$, we have
    
    $$
    \begin{aligned}
    \alpha h(x_1)+(1-\alpha)h(x_2) + \varepsilon 
    &> \alpha f(y_1) + (1-\alpha) f(y_2) + \alpha g(z_1) + (1-\alpha) g(z_2)\\
    &\ge f\left(\alpha y_1+(1-\alpha)y_2\right) + g\left(\alpha z_1+(1-\alpha)z_2\right)\\
    &\ge h(\alpha x_1+(1-\alpha)x_2).
    \end{aligned}
    $$
    
    Since $\varepsilon > 0$ is arbitrarily chosen, we obtain
    
    $$
    \alpha h(x_1)+(1-\alpha)h(x_2) \ge h(\alpha x_1+(1-\alpha)x_2).
    $$
    
    This establishes the convexity of $h$.
    
    Next, for the geometric intuition, strictly speaking, only the following conclusion can be proved:
    
    $$
    \operatorname{epi} f + \operatorname{epi} g\subseteq \operatorname{epi}h \subseteq \operatorname{cl}(\operatorname{epi} f + \operatorname{epi} g).
    $$
    
    where $\operatorname{cl}$ denotes the closure.
    
    For any $(x, y) \in \operatorname{epi} f + \operatorname{epi} g$, there exist $(x_1, y_1) \in \operatorname{epi} f$ and $(x_2, y_2) \in \operatorname{epi} g$ such that $x = x_1 + x_2$ and
    
    $$
    y = y_1+y_2 \ge f(x_1)+g(x_2) \ge h(x_1+x_2)=h(x).
    $$
    
    Hence, $(x, y) \in \operatorname{epi} h$. This shows that $\operatorname{epi} f + \operatorname{epi} g \subseteq \operatorname{epi} h$.
    
    Conversely, for any $(x, y) \in \operatorname{epi} h$, we have $y \ge h(x)$. According to the definition of $h$, for any $\varepsilon > 0$, there exist $x_1 + x_2 = x$ such that
    
    $$
    y + \varepsilon > f(x_1) + g(x_2).
    $$
    
    Letting $y_1 = f(x_1)$ and $y_2 = g(x_2)$, we have $y + \varepsilon > y_1 + y_2$. This implies that for any $\varepsilon > 0$, $(x_1, y_1) + (x_2, y_2) \in \operatorname{epi} f + \operatorname{epi} g$ lies on the line segment connecting $(x, y)$ and $(x, y + \varepsilon)$. Taking $\varepsilon \to 0$, we get $\operatorname{epi} h \subseteq \operatorname{cl}(\operatorname{epi} f + \operatorname{epi} g)$.
    
    Therefore, as long as $\operatorname{epi} f + \operatorname{epi} g$ is a closed set, we have $\operatorname{epi} f + \operatorname{epi} g = \operatorname{epi} h$. A sufficient condition for this is that both $f$ and $g$ are proper convex functions and [lower semi-continuous](https://en.wikipedia.org/wiki/Semi-continuity). For competitive programming applications, this is already sufficient; for instance, piecewise linear functions always satisfy these conditions.

In practical problems, if one of $f$ and $g$ has fewer slope segments, the fewer slope segments can be directly inserted into the larger set of slope segments; otherwise, techniques such as [DSU on Tree](../../graph/dsu-on-tree.md) or [Mergeable Heaps](../../ds/heap.md) may be utilized to reduce the overall merging complexity, or appropriate processing methods can be devised based on the specific problem.

### Maximum and Minimum Operations

The maximum of two convex functions is still a convex function, but the minimum of two convex functions is not necessarily convex.

Many common minimum operations can be transformed into infimal convolutions:

???+ example "Examples"
    -   $f(x) = \min_{y \in [x+a, x+b]} g(y)$ is still a convex function because it can be viewed as an infimal convolution:
    
        $$
        f(x) = \min_{y\in\mathbf R}g(y) + 0_{[-b,-a]}(x-y).
        $$
    -   $f(x) = \min \{g(x-a_i) + b_i\}$ is a convex function on $\mathbf Z$, provided that $g(x)$ is a convex function on $\mathbf Z$ and the function $h: a_i \mapsto b_i$ defined on a finite set $\{a_i\} \subset \mathbf Z$ is also a convex function on that discrete set. This is because the extended function $\tilde{f}(x)$ can be viewed as an infimal convolution:
    
        $$
        \tilde f(x) = \min_{y\in\mathbf R}\tilde h(y)+\tilde g(x-y).
        $$
    
        Therefore, the function $f(x)$ before extension is also a convex function.

However, not all minimum operations preserve convexity.

???+ example "Counterexample"
    Let $g(x)$ be a convex function. The function $f(x) = \min \{g(x-1) + kx, g(x)\}$ is not necessarily a convex function.

In some special problems, although the state transition equation of dynamic programming can be written in the form of the minimum of two convex functions and is difficult to transform into an infimal convolution form, the value function may still maintain convexity. In practical handling, it is usually necessary to combine tabular searching (generating small cases) and guessing to find a reasonable slope transition method for such problems.

After understanding convex functions and their common transformations, one can understand the method of optimizing DP via Slope Trick through specific problems. The example problems in this article are roughly divided into two groups: maintaining inflection points and maintaining slopes, which are used to illustrate common operations and implementation details of these two maintenance methods. However, as emphasized earlier, the maintenance method is not the essence of Slope Trick; rather, the appropriate slope segment maintenance strategy should be chosen according to the specific needs of the problem.

## Maintaining Inflection Points

This type of problem usually arises in scenarios where the sum of several absolute values needs to be minimized. Because the absolute value of the slope of the value function is typically not large in such problems, maintaining the inflection points where the slope changes is more convenient.

Maintaining inflection points refers to maintaining the points in a piecewise linear function where the slope changes. This is equivalent to maintaining only the endpoint information for each slope segment $[\xi_i, r_i]$ with slope $k_i$, while the slope itself does not need to be explicitly maintained. Thus, in this type of problem, every time the slope changes, it should only change by a fixed amount. For example, if we maintain an inflection point set $\xi_{-s} \le \cdots \le \xi_{-1} \le \xi_1 \le \cdots \le \xi_t$, it means that: the slope is $0$ in the interval $[\xi_{-1}, \xi_1]$; moving left across each inflection point decreases the slope by one; moving right across each inflection point increases the slope by one. Therefore, in the interval $[\xi_2, \xi_3]$, the slope is $2$; in the interval $[\xi_{-3}, \xi_{-2}]$, the slope is $-2$, and so on. Expressed formally, the function can be written using slope inflection points as

$$
f(x) = f(\xi_1) + \sum_{i=-s}^{-1}\max\{\xi_i-x,0\} + \sum_{i=1}^{t}\max\{x-\xi_i,0\}.
$$

Its minimum value is $f(\xi_{-1}) = f(\xi_1)$, which can be attained anywhere in the interval $[\xi_{-1}, \xi_1]$.

![](../images/slope-trick/epigraph-convex-kinks.svg)

### Example Problem: Minimum-Cost Increasing Sequence

???+ example "[\[BalticOI 2004\] Sequence](https://www.luogu.com.cn/problem/P4331)"
    Given a sequence $\{a_i\}$ of length $n$, find a strictly increasing sequence $\{b_i\}$ that minimizes $\sum_i|a_i-b_i|$, and output the minimum value as well as any optimal sequence $\{b_i\}$.
    
    ??? note "Solution"
        First, that $\{b_i\}$ is strictly increasing is equivalent to $\{b'_i\}=\{b_i-i\}$ being weakly increasing. Therefore, we can find the weakly increasing sequence $\{b'_i\}=\{b_i-i\}$ that minimizes the absolute difference with $\{a'_i\}=\{a_i-i\}$, and then recover the sequence $\{b_i\}$.
        
        Consider a naive DP approach. Let $f_i(x)$ be the minimum difference between the selected elements and the first $i$ elements of $\{a'_i\}$, given that the first $i$ numbers in the sequence $\{b'_i\}$ have been chosen and the $i$-th number is at most $x$:
        
        $$
        f_i(x) = \min\sum_{j=1}^i|a'_j-b'_j|\text{ s.t. }b'_1\le b'_2\le\cdots\le b'_i\le x.
        $$
        
        It is easy to derive the state transition equation:
        
        $$
        f_i(x) = \min_{y\le x}f_{i-1}(y)+|a'_i-y|.
        $$
        
        The initial state is $f_0(x)\equiv 0$, and the final goal is to find $\min_xf_n(x)$. Using the aforementioned transformations of convex functions, transitioning from $f_{i-1}(x)$ to $f_i(x)$ requires two steps:
        
        1.  First, add $|a'_i-x|$, which is equivalent to increasing the slope of all slope segments in the interval $(-\infty,a'_i]$ by $-1$, and increasing the slope of all slope segments in the interval $[a'_i,+\infty)$ by $1$;
        2.  Take the infimal convolution of the resulting function, transforming $g(x)=f_{i-1}(x)+|a'_i-x|$ into $f_i(x)=\min_{y\le x}g(y)$. According to the previous analysis, this is equivalent to taking the infimal convolution of $g(x)$ and $0_{[0,+\infty)}$. Since the latter has only a single slope segment with a slope of $0$ extending infinitely to the right, inserting it into the slope segments of $g(x)$ is equivalent to deleting all of its positive slope segments.
        
        Once these operations are clear, we could directly use a balanced binary search tree to maintain all slope segments, but the implementation is relatively complex. Notice that the slope changes by at most $1$ at each step, so the absolute value of all slopes does not exceed $n$. Instead of directly maintaining the slope segments, it is more convenient to maintain the slope turning points (inflection points).
        
        Let the set of turning points of $f_{i-1}(x)$ be $\xi_{-k}\le\cdots\le\xi_{-1}\le\xi_{1}\le\cdots\le\xi_{\ell}$. Then, the above two operations correspond respectively to:
        
        1.  Adding a turning point for a negative slope segment $a'_i$ and a turning point for a positive slope segment $a'_i$;
        2.  Popping all turning points of positive slope segments $\xi_1,\cdots,\xi_{\ell}$.
        
        In actual maintenance, since there are no turning points of positive slope segments after each operation—meaning the slope turning points always have the form $\xi_{-k}\le\cdots\le\xi_{-1}$—and operations always occur at the boundary between non-positive and positive slope segments, we can simply maintain a max-heap to store all turning points. The two operations correspond to:
        
        1.  Inserting $a'_i$ twice;
        2.  Popping the top of the heap.
        
        Of course, we need to maintain the current minimum value of the function after each operation. Since there are no positive slope segments after the operation concludes, the minimum value of the function is its value at the top of the max-heap. Let the heap top before each operation be $\xi_{-1}$, and the minimum value be $f_{i-1}(\xi_{-1})$. Because the popped heap top is the minimum turning point of the positive slope segments, the minimum value of the function equals the function value at this point. Thus, we can directly compute the function value at the heap top before popping, which is:
        
        $$
        f_{i-1}(\max\{a'_i,\xi_{-1}\})+|\max\{a'_i,\xi_{-1}\}-a'_i|=f_{i-1}(\xi_{-1})+\max\{0,\xi_{-1}-a'_i\}.
        $$
        
        where the first equality holds because $f_{i-1}(x)$ has no positive slope segments. Therefore, at each step we only need to continuously accumulate $\max\{0,\xi_{-1}-a'_i\}$ onto the minimum value.
        
        This problem also requires outputting one optimal solution. Since at the end of all operations the optimal solution is at the top of the heap, the value of $b'_n$ can be determined directly. If the $i$-th optimal solution $b'_i$ is already known, to find the optimal solution for $f_{i-1}(x)$ satisfying $x\le b'_i$, we only need to note that since $f_{i-1}(x)$ is convex, the closer a point is to its global minimum, the better the solution. Therefore, we only need to record the global minimum point of $f_{i-1}(x)$ and take the minimum with $b'_i$ to obtain the optimal $b'_{i-1}$.
        
        The time complexity is $O(n\log n)$.
        
        ```cpp
        #include <iostream>
        #include <queue>
        #include <vector>
        
        int main() {
          int n;
          std::cin >> n;
          std::vector<int> a(n), b(n);
          for (int& x : a) std::cin >> x;
          for (int i = 0; i < n; ++i) a[i] -= i;
          long long res = 0;
          std::priority_queue<int> max_heap;
          for (int i = 0; i < n; ++i) {
            max_heap.emplace(a[i]);
            max_heap.emplace(a[i]);
            res += max_heap.top() - a[i];
            max_heap.pop();
            b[i] = max_heap.top();
          }
          std::cout << res << '\n';
          for (int i = n - 2; i >= 0; --i) b[i] = std::min(b[i], b[i + 1]);
          for (int i = 0; i < n; ++i)
            std::cout << (b[i] + i) << (i == n - 1 ? '\n' : ' ');
          return 0;
        }
        ```

Standard Problems:

-   [Codeforces 713 C. Sonya and Problem Without a Legend](https://codeforces.com/problemset/problem/713/C)
-   [Luogu P2893 \[USACO08FEB\] Making the Grade G](https://www.luogu.com.cn/problem/P2893)
-   [Luogu P4331 \[BalticOI 2004\] Sequence](https://www.luogu.com.cn/problem/P4331)
-   [Luogu P4597 Sequence](https://www.luogu.com.cn/problem/P4597)
-   [AtCoder 2nd Dwango Programming Contest Prelims E - Fireworks](https://atcoder.jp/contests/dwango2016-prelims/tasks/dwango2016qual_e)

### Example Problem: Transitions with Restrictions

???+ example "[\[NOISG 2018 Finals\] Safety](https://www.luogu.com.cn/problem/P11598)"
    Given a sequence $\{a_i\}$ of length $n$, find a sequence $\{b_i\}$ such that $|b_i-b_{i-1}|\le h$ holds for all $1<i\le n$, and $\sum_i|a_i-b_i|$ is minimized. Output the minimum value.
    
    ??? note "Solution"
        The content is roughly similar to the previous problem, except that the restriction on the sequence $\{b_i\}$ has changed. Similarly, let $f_i(x)$ be the minimum difference of the first $i$ numbers given that the $i$-th number is $x$:
        
        $$
        f_i(x) = \min\sum_{j=1}^i|a_j-b_j|\text{ s.t. }|b_{j-1}-b_j|\le h,\forall 1<j\le i,~b_i=x.
        $$
        
        Thus, the state transition equation is:
        
        $$
        f_i(x) = |a_i-x| + \min_{|y-x|\le h} f_{i-1}(y). 
        $$
        
        The initial condition is $f_0(x)\equiv 0$. The final goal is still $\min_xf_n(x)$.
        
        The state transition can be decomposed into operations on convex functions in two steps:
        
        1.  First, take the infimum of $f_{i-1}(x)$ within a window, becoming $\min_{|y-x|\le h} f_{i-1}(y)$, which is equivalent to the infimal convolution of $f_{i-1}(x)$ and $0_{[-h,h]}(x)$;
        2.  Then, add the resulting function to $|a_i-x|$.
        
        Again, because the slope changes by at most $1$ at each step, we can consider maintaining the turning points. Thus, these two operations can be described as:
        
        1.  Shift all negative slope segments to the left by $h$, and shift all positive slope segments to the right by $h$;
        2.  Insert $a_i$ twice.
        
        Clearly, for this problem, it is more convenient to maintain the negative and positive slope segments separately. Since operations are mainly concentrated near the zero-slope segment, we can use a [Dual Heap (Two Heaps)](../../ds/binary-heap.md#dual-heaps-two-heaps)—namely, maintaining the turning points of the negative and positive slope segments using a max-heap and a min-heap, respectively. The global translation of turning points is done using lazy tags. The second step requires inserting $a_i$ into each of the two heaps; moreover, after insertion, the top of the max-heap is not necessarily less than or equal to the top of the min-heap. In this case, we swap the heap tops until the size relationship between the heap tops is satisfied.
        
        Finally, consider how to update the minimum value during the operations. Since the first translation step does not change the minimum value, we only need to consider the operation of swapping the heap tops. Let $\xi_{-1}>\xi_1$. When swapping the heap tops $\xi_{-1}$ and $\xi_1$, the function changes from
        
        $$
        \max\{0,\xi_{-1}-x\}+\max\{0,x-\xi_1\}
        $$
        
        to
        
        $$
        \max\{0,\xi_{1}-x\}+\max\{0,x-\xi_{-1}\}.
        $$
        
        During this process, the shape of the function remains unchanged, and it is simply shifted downwards by $|\xi_{-1}-\xi_1|$. Therefore, to keep the function unchanged before and after swapping the heap tops, we only need to add $|\xi_{-1}-\xi_1|$ to the minimum value.
        
        The time complexity of the algorithm remains $O(n\log n)$, because after each element is added, the heap top swapping operation is executed at most once.
        
        ```cpp
        #include <iostream>
        #include <queue>
        #include <vector>
        
        int main() {
          int n;
          long long h;
          std::cin >> n >> h;
          std::priority_queue<long long> max_heap;
          std::priority_queue<long long, std::vector<long long>, std::greater<>>
              min_heap;
          long long lt = 0, rt = 0;
          long long res = 0;
          for (; n; --n) {
            long long x;
            std::cin >> x;
            lt += h;
            rt += h;
            max_heap.emplace(x + lt);
            min_heap.emplace(x - rt);
            auto l = max_heap.top() - lt;
            auto r = min_heap.top() + rt;
            while (l > r) {
              max_heap.pop();
              min_heap.pop();
              res += l - r;
              max_heap.emplace(r + lt);
              min_heap.emplace(l - rt);
              l = max_heap.top() - lt;
              r = min_heap.top() + rt;
            }
          }
          std::cout << res << std::endl;
          return 0;
        }
        ```

Standard Problems:

-   [Luogu P4272 \[CTSC2009\] Sequence Transformation](https://www.luogu.com.cn/problem/P4272)
-   [Luogu P11598 \[NOISG 2018 Finals\] Safety](https://www.luogu.com.cn/problem/P11598)
-   [AtCoder Beginner Contest 217 H - Snuketoon](https://atcoder.jp/contests/abc217/tasks/abc217_h)
-   [AtCoder Regular Contest 070 E - NarrowRectangles](https://atcoder.jp/contests/arc070/tasks/arc070_c)
-   [AtCoder Regular Contest 123 D - Inc, Dec - Decomposition](https://atcoder.jp/contests/arc123/tasks/arc123_d)

## Slope Maintenance

There are also problems where maintaining slopes is more convenient. Such problems can usually also be solved using [Regret Greedy](../../basic/greedy.md#regret-approach) or the idea of simulated minimum-cost maximum-flow. In network flow models, the minimum cost is often a convex function of the flow, which provides the foundation for applying Slope Trick.

### Example Problem: Stock Trading

???+ example "[Codeforces 865 D. Buy Low Sell High](https://codeforces.com/problemset/problem/865/D)"
    Given a sequence of stock prices $\{p_i\}$ for $n$ days (all positive), with an initial stock holding of $0$. Each day you can buy one share, sell one share, or do nothing. Find the maximum profit after $n$ days.
    
    ??? note "Solution"
        First, consider the naive DP approach. Let $f_i(x)$ be the maximum profit at the end of the $i$-th day given that the number of stocks held is $x \ge 0$. Then,
        
        $$
        f_i(x) = \max\{f_{i-1}(x-1)-p_i,f_{i-1}(x),f_{i-1}(x+1)+p_i\}.
        $$
        
        The initial state is $f_0(0) = 0$, and $f_0(x) = -\infty$ for all $x \neq 0$. The answer to the problem is $f_n(0)$.
        
        The transition from $f_{i-1}(x)$ to $f_i(x)$ goes through two steps:
        
        1.  Take the infimal convolution of $f_{i-1}(x)$ and the piecewise linear function $\tilde h_i(x)$ corresponding to
        
            $$
            h_i(x) = \begin{cases}p_i,&x=-1,\\0,&x=0,\\-p_i,&x=1\end{cases}
            $$
        
            (which is clearly a concave function);
        2.  Because this would result in the function having finite values in the interval $[-1, 0)$, which contradicts the requirement $x \ge 0$, we need to restrict the function to the domain $[0, +\infty)$.
        
        Translating these into changes in slope segments gives the following two steps:
        
        1.  Insert a slope segment of length $2$ with slope $-p_i$;
        2.  Delete the segment with the maximum slope and a length of $1$ among the segments with finite slopes.
        
        Since the lengths of the slope segments are always natural numbers, we can simply maintain several slope segments of length one, meaning we only need to record the slope of each segment. Since we only need insertion and maximum-access operations, a max-heap is sufficient. The operation is split into two steps:
        
        1.  Insert $-p_i$ twice;
        2.  Pop the top of the heap.
        
        We also need to maintain the value of $f_i(0)$. Since the value at $x = -1$ of the function obtained after the first step is $f_{i-1}(0) + p_i$, its value at $x = 0$ is this value plus the heap top about to be popped — which is precisely the slope of the function on the interval $[-1, 0]$. Since truncation does not change the value of the function at $x = 0$, this gives $f_i(0)$.
        
        Comparing this algorithm implementation with the code in [Minimum-Cost Increasing Sequence](#example-problem-minimum-cost-increasing-sequence) above, we can see that this algorithm is equivalent to finding the minimum cost to transform the stock prices into a weakly decreasing sequence.
        
        The time complexity is $O(n \log n)$.
        
        ```cpp
        #include <iostream>
        #include <queue>
        #include <vector>
        
        int main() {
          int n;
          std::cin >> n;
          std::vector<int> a(n);
          for (int& x : a) std::cin >> x;
          long long res = 0;
          std::priority_queue<int> max_heap;
          for (int x : a) {
            max_heap.emplace(-x);
            max_heap.emplace(-x);
            res += x + max_heap.top();
            max_heap.pop();
          }
          std::cout << res << '\n';
          return 0;
        }
        ```

Template Problems:

-   [Codeforces 865 D. Buy Low Sell High](https://codeforces.com/problemset/problem/865/D)

### Example Problem: Landscaping

???+ example "[\[USACO16OPEN\] Landscaping P](https://www.luogu.com.cn/problem/P2748)"
    Given sequences $\{a_i\}$ and $\{b_i\}$ of length $n$, representing the existing amount of dirt and the required amount of dirt in the $i$-th garden, respectively (neither more nor less is allowed). Buying one unit of dirt to put into any garden costs $X$, removing one unit of dirt from any garden costs $Y$, and transporting one unit of dirt from garden $i$ to garden $j$ costs $Z|i-j|$. Find the minimum cost to satisfy the requirements of all gardens. ($a_i, b_i \le 10$)
    
    ??? note "Solution"
        Consider the naive DP approach. Let $f_i(x)$ be the minimum cost to satisfy the requirements of the first $i$ gardens with a net surplus of $x$ units of dirt to be transported to subsequent gardens. If $x < 0$, it is equivalent to a net deficit of $|x|$ units of dirt that need to be transported from subsequent gardens. Then, the state transition equation can be written as
        
        $$
        f_i(x) = \min_{y\in\mathbf R} f_{i-1}(y) + |y|Z + h((x-y)+(b_i-a_i)).
        $$
        
        where the function $h(\delta)$ represents the cost when the net dirt purchase/sale for the current garden is $\delta$, i.e.,
        
        $$
        h(\delta) = \max\{0,\delta\}X + \max\{0,-\delta\}Y = \max\{\delta X,-\delta Y\}.
        $$
        
        which is clearly a convex function. The meaning of this state transition equation is:
        
        -   When the net surplus dirt quantity of the previous $i-1$ gardens is $y$, the minimum cost is $f_{i-1}(y)$;
        -   The cost of transporting the net surplus (or deficit) dirt quantity between $i$ and $i-1$ is $|y|Z$;
        -   By buying and selling, adjusting the dirt quantity of the $i$-th garden from $a_i$ to $b_i$, and adjusting the net surplus dirt quantity from $y$ to $x$, the minimum cost is $h((x-y) + (b_i-a_i))$.
        
        The initial state is $f_0(0) = 0$, and $f_0(x) = +\infty$ for all $x \neq 0$. The answer to the problem is $f_n(0)$.
        
        Transforming the function $f_{i-1}(x)$ to $f_i(x)$ can be divided into three steps:
        
        1.  First, add $|x|Z$ to get $f_{i-1}(x) + |x|Z$;
        2.  Then, take the infimal convolution with $h(x)$, obtaining $\min_{y\in\mathbf R} f_{i-1}(y) + |y|Z + h(x-y)$;
        3.  Finally, shift the function to the left by $(b_i - a_i)$ units.
        
        Translating this into operations on slope segments, it is similarly divided into three steps:
        
        1.  Add $-Z$ to all slope segments to the left of the origin, and add $Z$ to all slope segments to the right of the origin;
        2.  Replace all slope segments smaller than $-Y$ with $-Y$, and replace all slope segments greater than $X$ with $X$;
        3.  Shift all slope segments to the left by $(b_i - a_i)$ units.
        
        In the original problem, $a_i$ and $b_i$ are small, so we only need to maintain a number of slope segments of length $1$. Although there are infinitely many slope segments, there is an upper bound $X$ and a lower bound $-Y$, and the number of slope segments strictly lying between the two is small. Since insertion operations are not involved, we can use two stacks to maintain the slope segments on both sides of the origin, and perform all range addition and range extremum operations using lazy tags. The above three operations correspond respectively to:
        
        1.  Apply lazy tags to the left and right stacks separately: add $-Z$ to the left, and add $Z$ to the right;
        2.  Every time an element is popped from a stack, take the maximum with $-Y$ and the minimum with $X$. If the left stack is empty, pop $-Y$. If the right stack is empty, pop $X$;
        3.  Pop $(b_i - a_i)$ elements from the top of the left stack and insert them into the right stack; of course, if $b_i - a_i < 0$, do the reverse.
        
        When swapping stack tops, update the answer: moving left subtracts the current slope, and moving right adds the current slope.
        
        The algorithm complexity is $O(n \max\{a_i, b_i\})$.
        
        ```cpp
        #include <iostream>
        #include <stack>
        
        int main() {
          int n;
          long long x, y, z;
          std::cin >> n >> x >> y >> z;
          std::stack<long long> neg, pos;
          long long lt = 0, rt = 0;
          long long res = 0;
          for (; n; --n) {
            int a, b;
            std::cin >> a >> b;
            lt -= z;
            rt += z;
            for (; b < a; ++b) {
              auto l = -y;
              if (!neg.empty()) {
                l = std::max(l, neg.top() + lt);
                neg.pop();
              }
              pos.emplace(l - rt);
              res -= l;
            }
            for (; b > a; --b) {
              auto r = x;
              if (!pos.empty()) {
                r = std::min(r, pos.top() + rt);
                pos.pop();
              }
              neg.emplace(r - lt);
              res += r;
            }
          }
          std::cout << res << std::endl;
          return 0;
        }
        ```

Template Problems:

-   [Luogu P2748 \[USACO16OPEN\] Landscaping P](https://www.luogu.com.cn/problem/P2748)
-   [Kyoto University PC 2016 H - WAAAAAAAAAAAAALL](https://atcoder.jp/contests/kupc2016/tasks/kupc2016_h)
-   [JAG Practice Contest 2017 J - Farm Village](https://atcoder.jp/contests/jag2017autumn/tasks/jag2017autumn_j)

## Practice Problems

At the end of this article, some problems that have appeared in various competitive programming contests and can be solved using Slope Trick are provided for practice.

-   [Luogu P3642 \[APIO2016\] Firework](https://www.luogu.com.cn/problem/P3642)
-   [Luogu P9962 \[THUPC 2024 Preliminary\] A Tree](https://www.luogu.com.cn/problem/P9962)
-   [AtCoder Beginner Contest 383 G - Bar Cover](https://atcoder.jp/contests/abc383/tasks/abc383_g)
-   [Codeforces 280 D. k-Maximum Subsequence Sum](https://codeforces.com/problemset/problem/280/D)
-   [Codeforces 280 E. Sequence Transformation](https://codeforces.com/problemset/problem/280/E)
-   [Codeforces 802 O. April Fools' Problem (hard)](https://codeforces.com/contest/802/problem/O)
-   [Codeforces 1209 H. Moving Walkways](https://codeforces.com/contest/1209/problem/H)
-   [Codeforces 1229 F. Mateusz and Escape Room](https://codeforces.com/contest/1229/problem/F)
-   [Codeforces 1534 G. A New Beginning](https://codeforces.com/problemset/problem/1534/G)
-   [Codeforces 1787 H. Codeforces Scoreboard](https://codeforces.com/problemset/problem/1787/H)
-   [2019 Summer Petrozavodsk Camp H. Honorable Mention](https://codeforces.com/gym/102331/problem/H)
-   [2018 ACM-ICPC World Finals C. Conquer The World](https://codeforces.com/gym/102482/problem/C)
-   [300iq Contest 3 F. Farm of Monsters](https://codeforces.com/gym/102538/problem/F)

## References and Notes

-   [\[Tutorial\] Slope Trick - zscoder](https://codeforces.com/blog/entry/47821)
-   [Slope trick explained - Kuroni](https://codeforces.com/blog/entry/77298)
-   [Slope Trick - USACO Guide](https://usaco.guide/adv/slope-trick?lang=cpp)
-   [\[Tutorial\] Intuition on Slope Trick - maomao90](https://codeforces.com/blog/entry/103222)

[^convex-def]: Different textbooks may use different names for convex functions.

[^inf-conv]: Also commonly referred to as $\min$-convolution, $\inf$-convolution, or $(\min,+)$ convolution.
