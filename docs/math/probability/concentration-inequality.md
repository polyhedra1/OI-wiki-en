Randomized algorithms are sometimes used in competitive programming [../../misc/rand-technique.md]. The correctness and time/space complexity of these algorithms typically rely on the premise that "certain random events occur with very low probability." For instance, the complexity of Quicksort relies on the event that "the chosen `pivot` element is almost the minimum or maximum element" happening infrequently.

This article briefly introduces some tools for analyzing randomized algorithms and provides a few examples of their simple applications.

## Union Bound

Let $A_1, \cdots, A_m$ be random events. Then

$$
P\left\{ \bigcup_{i=1}^m A_i \right\} \leq \sum_{i=1}^m P\{A_i\}
$$

That is: the probability that at least one event in a set of events occurs is at most the sum of the probabilities of each event occurring individually.

In fact, this conclusion can be slightly strengthened:

-   The probability that at least one event in a set of events occurs is **no less than** the sum of the probabilities of each occurring individually, minus the sum of the probabilities of every pair occurring simultaneously.
-   The probability that at least one event in a set of events occurs is **no more than** the sum of the probabilities of each occurring individually, minus the sum of the probabilities of every pair occurring simultaneously, plus the sum of the probabilities of every triple occurring simultaneously.
-   ...

As the number of terms increases, the alternating upper and lower bounds become tighter. This series of conclusions is formally similar to the Principle of Inclusion-Exclusion, and the proof is also similar to it, so it is omitted here.

## Markov's Inequality

Let $X$ be a non-negative random variable. Then for any positive real number $a$,

$$
P\{ X \geq a \} \leq \frac{EX}{a}
$$

In fact, because Markov's Inequality itself does not use any distribution-related information of the random variable other than its expectation, the bounds obtained by directly applying this inequality are usually quite loose.

### Proof

Let $I$ be the indicator function of the event $X \geq a$. Then

$$
I \leq \frac{X}{a}
$$

Furthermore,

$$
P\{ X \geq a \} = EI \leq E \left[ \frac{X}{a} \right] = \frac{EX}{a}
$$

## Chebyshev's Inequality

Let $X$ be a random variable. Then for any $a > 0$,

$$
P \{ |X - EX| \geq a \} \leq \frac{DX}{a^2}
$$

In particular, when $a$ is taken as $k\sigma$, we have

$$
P \{ |X - EX| \geq k\sigma \} \leq \frac{1}{k^2}
$$

where $\sigma$ is the standard deviation of $X$.

### Proof

From the given conditions, we have

$$
P \{ |X - EX| \geq a \} = P \{ (X - EX)^2 \geq a^2 \}
$$

Noting that $(X - EX)^2$ is non-negative, by Markov's Inequality we know that

$$
P \{ (X - EX)^2 \geq a^2 \} \leq \frac{E(X - EX)^2}{a^2} = \frac{DX}{a^2}
$$

## Chernoff Bound

The general Chernoff bound can be derived by directly applying Markov's Inequality to the random variable $\mathrm{e}^{tX}$:

Let $X$ be a random variable. Then for any $t > 0$,

$$
P\{ X \geq a \} = P\{ \mathrm{e}^{tX} \geq \mathrm{e}^{ta} \} \leq \frac{E \mathrm{e}^{tX}}{\mathrm{e}^{ta}}
$$

Similarly, when $t < 0$,

$$
P\{ X \leq a \} = P\{ \mathrm{e}^{tX} \geq \mathrm{e}^{ta} \} \leq \frac{E \mathrm{e}^{tX}}{\mathrm{e}^{ta}}
$$

### Chernoff Bound for Sums of Poisson Trials

Random variables involved in competitive programming are usually not that "general," and can be described using Poisson trials in probability theory.

A Poisson trial is a random trial with only two possible outcomes.

The result of a single Poisson trial can be characterized by a random variable $X$ taking values in $0$ or $1$, with the probability distribution:

$$
P\{ X = i \} = \begin{cases}
    p_i, & i = 1 \\
    1 - p_1, & i = 0
\end{cases}
$$

For Poisson trials, we have the following conclusion:

For $n$ independent Poisson trials $X_1, X_2, \cdots, X_n$, let $X = \sum_{i=1}^{n} X_i$ and $\mu = EX$. Then for any $0 < \epsilon < 1$,

$$
P\left\{ |X - \mu| \geq \epsilon \mu \right\} \leq 2 \exp\left( - \frac{1}{3} \mu \epsilon^2 \right)
$$

## Hoeffding's Inequality

If $X_1, \cdots, X_n$ are mutually independent real-valued random variables and $X_i\in [a_i,b_i]$, let the random variable $X=\sum\limits_{i=1}^n X_i$. Then

$$
P\{ |X - EX| \geq \epsilon \} \leq 2\exp \left( \frac {-2\epsilon^2}{\sum\limits_{i=1}^n (b_i-a_i)^2} \right)
$$

Both the Chernoff bound and Hoeffding's inequality limit the extent to which a random variable deviates from its expectation. The proofs of these two inequalities are relatively lengthy; interested readers can consult the relevant chapters in the book *Probability and Computing*.

Empirically speaking, if $EX$ is not very close to $a_1+\cdots+a_n$, the bound given by this inequality tends to be relatively tight. If they are very close (such as in [UOJ #72 Brand New Approach](https://matthew99.blog.uoj.ac/blog/5511)), the bound tends to be quite loose, in which case using the Chernoff bound is a better choice.

## Application Examples

### Example: Random Point-Dropping to Estimate Pi

Consider the following algorithm to estimate the exact value of $\pi$:

Generate $n$ points uniformly at random in the square region $[-1, 1]^2$. Let $m$ be the number of points that fall within the unit disk $x^2 + y^2 \leq 1$. Then $\dfrac{4m}{n}$ can be taken as an approximation of $\pi$.

Question: To guarantee that the above algorithm returns a result with a relative error of at most $\epsilon$ with a probability of at least $(1 - \delta)$, how should $n$ be chosen?

??? note "Solution"
    Let $X_i$ denote the indicator function of the event "the $i$-th randomly generated point is inside the unit circle". The total number of points inside the circle is $X = \sum_{i=1}^{n} X_i$. We need to find an appropriate $n$ such that
    
    $$
    P\left\{ \left| \frac{4X}{n} - \pi \right| \geq \epsilon \pi \right\} \leq \delta
    $$
    
    The above expression is equivalent to
    
    $$
    P\left\{ \left| X - \frac{\pi}{4}n \right| \geq \epsilon \cdot \frac{\pi}{4}n  \right\} \leq \delta
    $$
    
    According to the Chernoff bound, we only need to set
    
    $$
    2 \exp\left( - \frac{1}{3} \epsilon^2 \cdot \frac{\pi}{4}n \right) \leq \delta
    $$
    
    from which we can solve for
    
    $$
    n \geq \frac{12}{\pi} \epsilon^{-2} \ln \frac{2}{\delta}
    $$
    
    That is, the required accuracy can be achieved when $n = \Omega(\epsilon^{-2} \ln \frac{1}{\delta})$.

### Example: The Lottery Problem

There are $n$ balls in a box, exactly $k$ of which correspond to grand prizes. You perform a series of independent, equally probable random draws, putting the ball back into the box after each draw. How many draws are required to guarantee that **every** prize ball is drawn at least once with a probability of at least $(1 - \epsilon)$?

??? note "Solution"
    If there is only one prize ball, $M=n\log\epsilon^{-1}$ draws are sufficient because the probability of missing it all $M$ times is
    
    $$
    \Big(1-\dfrac 1n\Big)^{n\log\epsilon^{-1}}\leq e^{\log\epsilon}=\epsilon
    $$
    
    Now there are $k>1$ prize balls. By the Union Bound, we only need to ensure that the probability of missing any single prize ball is at most $\dfrac \epsilon k$. Thus, the answer is $n \log \dfrac{k}{\epsilon}$.

### Example: Randomly Selecting Half the Elements

Give an algorithm to uniformly and randomly select a subset of size $\dfrac{n}{2}$ from $n$ elements, assuming $n$ is even. The only source of randomness you can use is a fair coin, and you should minimize the number of coin flips as much as possible (not necessarily strictly minimizing).

??? note "Method"
    First, one might think of the following algorithm:
    
    -   By flipping the coin $n$ times, one can uniformly and randomly select a subset from all subsets.
    -   Repeat this process until the size of the selected subset is exactly $\dfrac n2$.
        -   Note that subsets of size $\dfrac n2$ account for at least $\dfrac 1n$ of all subsets, so the expected number of repetitions is $\leq n$.
    
    This algorithm expects to require at most $n^2$ coin flips.
    
    Another algorithm:
    
    -   We can implement a random selection of 1 out of $n$ by expecting at most $2\lceil\log_2 n\rceil$ coin flips.
        -   Specific method: Randomly generate a binary number of $\lceil\log_2 n\rceil$ bits. If it is greater than or equal to $n$, re-roll; otherwise, select the corresponding element (numbered starting from 0) and end the process.
    -   Then we select one element from all elements, then another from the remaining elements, and so on, until $\dfrac n2$ elements are selected.
    
    This algorithm expects to require at most $n\lceil\log_2 n\rceil$ coin flips.
    
    Splicing the two algorithms together:
    
    -   First, use the first algorithm to randomly obtain a subset.
    -   If the size of this subset is less than $\dfrac n2$, use the second algorithm to continuously add elements until the size reaches $\dfrac n2$.
    -   If the size of this subset exceeds $\dfrac n2$, use the second algorithm to continuously remove elements until the size is reduced to $\dfrac n2$.
    
    Let's analyze the number of operations required for the second and third steps (i.e., the number of additions/deletions of elements):
    
    -   Let the 0-1 random variable $X_i$ denote whether $i$ is selected into the initial subset. Let $X:=X_1+\cdots+X_n$ denote the subset size. The number of operations required in the second and third steps is equal to $\big|X-\mathrm{E}[X]\big|$. Taking $t=c\cdot\sqrt n$ in Hoeffding's Inequality (where $c$ is an arbitrary constant), we get $\mathrm{Pr}\Big[\big|X-\mathrm{E}[X]\big|\geq t\Big]\leq 2\mathrm{e}^{-c^2}$. That is, allowing an offset of $\Theta(\sqrt n)$ order yields an arbitrarily small constant failure probability.
    
    So far we have shown: the algorithm can guarantee with high probability that the number of coin flips is within $n+\Theta(\sqrt n\log n)$.
    
    -   Here $n$ comes from the coin flips to obtain the initial subset; $\Theta(\sqrt n\log n)$ is the total cost of $\Theta(\sqrt n)$ element additions/deletions.
    
    ??? note "Calculating Expected Complexity"
        Let's analyze from another angle and try to compute the expected number of coin flips for this algorithm.
        
        Use Hoeffding's Inequality to bound the expectation of the number of operations in the second and third steps:
        
        $$
        E|X - EX| = \int_0^\infty P\{ |X - E[X]| \geq t \} \mathrm{d}t \leq 
        2 \int_0^\infty \exp \left(-\frac {t^2}{n}\right) \mathrm{d}t=\sqrt{\pi n}
        $$
        
        Thus, the expected number of coin flips required for the second and third steps does not exceed $\sqrt{\pi n}\cdot2\lceil\log_2 n\rceil$.
        
        In summary, the algorithm expects to require at most $n+2\sqrt{\pi n}\lceil\log_2 n\rceil$ coin flips.

### Practice: Balls and Bins

$n$ balls are independently and uniformly thrown into $n$ bins. Prove: the maximum number of balls in any bin is at least $\Omega \left( \dfrac{\log n}{\log \log n} \right)$ with probability $1 - \dfrac{1}{n}$.
