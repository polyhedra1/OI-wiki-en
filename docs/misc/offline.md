This chapter will introduce the concepts, common algorithms, and optimizations of offline algorithms.

Offline algorithms are designed based on the assumption that " **all data is known before solving** ", and are suitable for problems with multiple queries. The counterpart is the [online algorithm](https://en.wikipedia.org/wiki/Online_algorithm).

For example, [selection sort](../basic/selection-sort.md) must know the global minimum element of the array before execution, so it is an offline algorithm. In contrast, [insertion sort](../basic/insertion-sort.md) can dynamically receive data and sort it without needing to know all the data beforehand, so it is an online algorithm.

For the same problem, offline algorithms often outperform online algorithms in terms of design difficulty and other aspects. To prevent contestants from using offline algorithms, problems sometimes "force online processing". A common method is requiring the answer to the previous query to obtain the parameters for the next query ([interactive problems](../contest/problems.md#interactive-problems) and [communication problems](../contest/problems.md#communication-problems) also fall into this category).

Common approaches of offline algorithms include solving queries collectively (such as [CDQ Divide and Conquer](./cdq-divide.md)), deriving answers for similar queries from the answer of one query (such as [Parallel Binary Search](./parallel-binsearch.md) and [Mo's Algorithm](./mo-algo-intro.md)), etc.

Since offline algorithms represent a concept rather than a specific algorithm, they are often used in combination with various data structures or algorithms, and the types of related problems are correspondingly more diverse.
