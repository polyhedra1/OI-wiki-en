author: codewasp942

??? tip "Tip"
    This article is not strongly related to other topics under the "Linear Algebra" category. However, the author believes it is necessary to discuss the essence of linear algebra, tracing the origins and connections of its concepts to provide readers with a preliminary yet systematic understanding of the subject.

Thousands of years ago, ancient people were already using systems of linear equations to solve problems, and today, linear algebra remains widely applied.

Linear algebra originates from observation. People discovered that many objects share similar properties, for example:

-   Forces can be decomposed and composed.

-   For any $k, x_0$, $k \sin (x-x_0)$ can be decomposed into $k_1\sin x + k_2\cos x$.

These properties are related to the **scaling**, **decomposition**, and **superposition** of the described objects. Linear algebra abstracts these properties from specific objects and studies them as an independent discipline. In competitive programming (OI), linear algebra knowledge can be used directly to solve problems, or to optimize algorithms and data structures. For example:

-   Using Heavy-Light Decomposition (HLD) to maintain a Linear Basis for finding the maximum XOR sum on a path.

-   Using the Matrix Tree Theorem to transform the problem of counting spanning trees in a graph into calculating the determinant of a matrix.

-   Using matrix exponentiation to optimize recurrences.
