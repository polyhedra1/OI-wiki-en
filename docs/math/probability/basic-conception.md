## Overview

When studying specific random phenomena, we typically focus on the following elements:

-   Sample space $\Omega$, which specifies all possible outcomes of a random phenomenon.
-   Event space $\mathcal{F}$, which represents all events we are concerned with.
-   Probability $P$, which describes the likelihood of occurrence for each event.

## Sample Space and Random Events

### Definition

An outcome of a random phenomenon that can no longer be subdivided is called a **sample point**. The set of all sample points is called the **sample space**, usually denoted by $\Omega$.

A **random event** is a subset of the sample space $\Omega$, composed of several sample points, and is denoted by uppercase letters $A, B, C, \cdots$.

For an outcome $\omega$ of a random phenomenon and a random event $A$, we say that event $A$ **occurs** if and only if $\omega \in A$.

For example, rolling a die yields a result that is a random phenomenon, and its sample space can be represented as $\Omega = \{1, 2, 3, 4, 5, 6\}$. Let the random event $A$ be "the rolled number is greater than $4$", then $A = \{5, 6\}$. If the rolled number in a certain trial is $\omega = 3$, since $\omega \notin A$, event $A$ does not occur.

### Operations on Events

Since random events are defined as subsets of the sample space $\Omega$, set operations (such as intersection, union, complement, etc.) also apply to random events. The notations remain consistent with set operations.

In particular, the union of events $A \cup B$ can also be written as $A + B$, and the intersection of events $A \cap B$ can also be written as $AB$. In this context, they may also be called the **sum event** and **product event**, respectively.

## Event Space

When studying specific random phenomena, we need to clarify which events are of interest to us. According to the definition of a random event, we obviously have $\mathcal{F} \subset 2^{\Omega}$ (where the notation $2^{\Omega}$ denotes the power set of $\Omega$), but $\mathcal{F} = 2^{\Omega}$ is not strictly necessary. This might be a bit hard to understand when the sample space $\Omega$ is finite, since $2^{\Omega}$, although larger, is still finite. However, when $\Omega$ is an infinite set, the cardinality of $2^{\Omega}$ becomes much larger, inevitably containing some "ill-behaved" events that we do not care about. In such cases, sacrificing some properties to accommodate these events is not worth the loss.

Although $\mathcal{F} = 2^{\Omega}$ is not strictly necessary, this does not mean that any subset of $2^{\Omega}$ can become an event space. We are usually interested in the probabilities of events obtained through event operations, so we hope the event space $\mathcal{F}$ satisfies the following conditions:

-   $\varnothing \in \mathcal{F}$;
-   If $A \in \mathcal{F}$, then the complementary event $\bar{A} \in \mathcal{F}$;
-   If there is a sequence of events $A_n \in \mathcal{F}, n = 1, 2, 3 \dots$, then $\bigcup A_n \in \mathcal{F}$.

In short, the event space $\mathcal{F}$ is closed under complementation and countable unions, and contains the element $\varnothing$.

It can be proved that an event space $\mathcal{F}$ satisfying the above three conditions is also closed under countable intersections.

Taking dice rolling as an example, when the sample space is denoted as $\Omega = \{1, 2, 3, 4, 5, 6\}$, both of the following sets can be event spaces:

-   $\mathcal{F}_1 = \{ \varnothing, \Omega \}$
-   $\mathcal{F}_2 = \{ \varnothing, \{1, 3, 5\}, \{2, 4, 6\}, \Omega \}$

However, the following two sets cannot be:

-   $\mathcal{F}_3 = \{ \varnothing, \{1\}, \Omega \}$ (not closed under complementation)
-   $\mathcal{F}_4 = \{ \{1, 3, 5\}, \{2, 4, 6\} \}$ (does not contain $\varnothing$ and is not closed under unions)

## Probability

### Definition

#### Classical Definition

In the early practices of probability theory, because the random phenomena involved were relatively simple—specifically, the sample space $\Omega$ was a finite set and all sample points were intuitively equally likely to appear—people summarized the following definition:

If a random phenomenon satisfies:

-   There are only a finite number of elementary outcomes;
-   The probability of each elementary outcome appearing is the same;

then for each event $A$, its probability is defined as

$$
P(A)=\frac{\#(A)}{\#(\Omega)}
$$

where $\#(\cdot)$ denotes the measure of the size of a random event (a set).

Later, people discovered that this definition could be directly generalized to some scenarios where $\Omega$ is infinite, leading to the so-called [Geometric Probability](https://baike.baidu.com/item/%E5%87%A0%E4%BD%95%E6%A6%82%E5%9E%8B/4035773).

#### Axiomatic Definition

The above definition based on intuitive understanding has a major logical flaw: it uses the notion of "likelihood" when defining the concept of "probability," resulting in a circular definition problem. At the same time, "equally likely" produces ambiguity when the sample space is infinite, leading to a series of problems including [Bertrand's Paradox](https://baike.baidu.com/item/%E8%B4%9D%E7%89%B9%E6%9C%97%E6%82%96%E8%AE%BA/9241081).

Through continuous exploration, Soviet mathematician Andrey Kolmogorov first gave the axiomatic definition of probability in his 1933 book *Foundations of the Theory of Probability*:

The probability function $P$ is a mapping from the event space $\mathcal{F}$ to the closed interval $[0, 1]$, satisfying:

-   **Normality**: The probability of the event $\Omega$ is $1$, i.e., $P(\Omega) = 1$.
-   **Countable Additivity**: If a sequence of events $A_1, A_2, \cdots$ is pairwise disjoint, then $P\left( \bigcup_{i \geq 1} A_i \right) = \sum_{i \geq 1} P(A_i)$.

### Properties of Probability Functions

For any random events $A, B \in \mathcal{F}$, we have:

-   **Monotonicity**: If $A \subset B$, then $P(A) \leq P(B)$.
-   **Principle of Inclusion-Exclusion**: $P(A + B) = P(A) + P(B) - P(AB)$.
-   $P(A - B) = P(A) - P(AB)$, where $A - B$ denotes the set difference.

## Probability Space

As we mentioned at the beginning, when studying specific random phenomena, we usually focus on the sample space $\Omega$, the event space $\mathcal{F}$, and the probability function $P$. We call the triple $(\Omega, \mathcal{F}, P)$ a probability space.

Probability only has meaning when discussed under a definite probability space. Bertrand's paradox that we mentioned earlier is ultimately caused by an ambiguous definition of the sample space $\Omega$.

## References and Notes

-   [Probability Theory (Mathematical Branch) - Baidu Encyclopedia](https://baike.baidu.com/item/概率论/829122)
-   [Probability - Wikipedia](https://en.wikipedia.org/wiki/Probability)
