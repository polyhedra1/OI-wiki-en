## Definition

The Pigeonhole Principle is also known as the Dirichlet's box principle.

It is frequently used in existence proofs and for finding solutions in the worst-case scenario.

## Simple Case

If $n+1$ objects are partitioned into $n$ groups, then at least one group must contain two (or more) objects.

This theorem seems quite intuitive. To prove it, consider a proof by contradiction: if each group contained at most $1$ object, then there would be at most $1 \times n$ objects in total. However, there are actually $n+1$ objects, which is a contradiction.

## Generalization

If $n$ objects are partitioned into $k$ groups, then there must exist at least one group containing at least $\left \lceil \dfrac{n}{k} \right \rceil$ objects.

The generalized form can also be proven using proof by contradiction: if each group contained fewer than $\left \lceil \dfrac{n}{k} \right \rceil$ objects, then their sum $S \leq (\left \lceil \dfrac{n}{k} \right \rceil - 1) \times k = k\left\lceil \dfrac{n}{k} \right\rceil - k < k(\dfrac{n}{k} + 1) - k = n$, which is a contradiction.

Furthermore, the concept of a partition can be weakened to a cover, and the conclusion remains the same.  
Given a set $S$ and a collection of non-empty subsets of $S$, $\{A_1, A_2, \ldots, A_k\}$:

-   If $\bigcup_{i=1}^k A_i = S$, it is called a cover of $S$.
-   If a cover also satisfies $i \neq j \to A_i \cap A_j = \varnothing$, it is called a partition of $S$.

The Pigeonhole Principle can be stated as follows: for any cover $\{A_1, A_2, \ldots, A_k\}$ of $S$, there exists at least one set $A_i$ such that $\left\vert A_i \right\vert \geq \left\lceil \dfrac{\left\vert S \right\vert}{k} \right\rceil$.

## References

-   [Wikipedia: Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle)
-   *Discrete Mathematics and Its Applications*: Chapter 6, Section 1
