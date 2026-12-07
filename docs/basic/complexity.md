author: linehk, persdre

Time complexity and space complexity are important standards for measuring the efficiency of an algorithm.

## Basic Operations

The running speed of the same algorithm varies across different computers. Moreover, actual running time is difficult to calculate theoretically and troublesome to measure. Therefore, we usually consider the number of basic operations required by the algorithm rather than its actual time.

On standard computers, addition, subtraction, multiplication, division, accessing a variable (variables of basic data types, same below), assigning values to variables, etc., can all be regarded as basic operations.

Counting or estimating basic operations can serve as an index for judging the time consumption of an algorithm.

## Time Complexity

### Definition

When measuring the speed of an algorithm, the data scale must be considered. Data scale generally refers to the number of input elements, the number of vertices and edges in a graph, etc. Generally speaking, the larger the data scale, the longer the algorithm takes to run. In competitive programming, when measuring the efficiency of an algorithm, the most important thing is not its running time on a specific data scale, but the trend of its running time growing with the data scale, which is known as **time complexity**.

### Introduction

The main reasons for considering the trend of running time as a function of the data scale are as follows:

1.  Modern computers can process hundreds of millions or even more basic operations per second, so the data scale we handle is usually very large. If Algorithm A takes $100n$ time for a scale of $n$, and Algorithm B takes $n^2$ time for a scale of $n$, Algorithm B runs faster when the data scale is less than $100$. However, within one second, Algorithm A can process data at a scale of millions, while Algorithm B can only process data at a scale of tens of thousands. When the algorithm is allowed to execute for a longer time, the impact of time complexity on the processable data scale becomes much more pronounced, far outweighing the impact of running time under the same data scale;
2.  We use the number of basic operations to represent the running time of an algorithm, but different basic operations actually take different amounts of time. For example, the time taken for addition and subtraction is far less than that for division. Calculating time complexity while ignoring the differences between different basic operations—as well as the difference between one basic operation and ten basic operations—eliminates the impact of varying execution times among basic operations.

Of course, the running time of an algorithm is not entirely determined by the input scale; it is also related to the input content. Therefore, time complexity is categorized into several types, such as:

1.  Worst-case time complexity: the time complexity corresponding to the input that takes the longest time for each input scale. In competitive programming, since inputs can be arbitrarily given within the given data range, to ensure that the algorithm can pass any data within a certain range, we generally consider the worst-case time complexity;
2.  Average (expected) time complexity: the complexity of the average running time corresponding to all possible inputs under each input scale (the complexity of expected running time given an input probability distribution; uniform average is a common special case).

The phrase "the trend of running time growing with the data scale" is a vague concept, which needs to be formalized using **asymptotic notation** introduced below.

## Definitions of Asymptotic Notation

Asymptotic notation is a standardized description of the order of growth of functions. Simply speaking, asymptotic notation ignores the slower-growing parts and coefficients of a function (in time complexity analysis, coefficients are generally referred to as "constants"), retaining the essential parts that indicate the growth trend of the function.

A simple mnemonic is: use uppercase for those containing equality (non-strict) and lowercase for those without equality (strict); equality is $\Theta$, less than is $O$, and greater than is $\Omega$. Big $O$ and small $o$ originally came from the Greek letter Omicron; due to identical glyphs, they can also be understood as the Latin letters uppercase $O$ and lowercase $o$.

In English, the roots "-micro-" and "-mega-" are often used to represent $10^{-6}$ (one-millionth) and $10^6$ (one million), also representing "small" and "large". Small and large are also the common meanings represented by the Greek letters Omicron and Omega.

### Big Theta Notation

For functions $f(n)$ and $g(n)$, $f(n)=\Theta(g(n))$ if and only if $\exists c_1,c_2,n_0>0$ such that $\forall n \ge n_0, 0\le c_1\cdot g(n)\le f(n) \le c_2\cdot g(n)$.

That is to say, if the function $f(n)=\Theta(g(n))$, we can find two positive numbers $c_1, c_2$ such that $f(n)$ is sandwiched between $c_1\cdot g(n)$ and $c_2\cdot g(n)$.

For example, $3n^2+5n-3=\Theta(n^2)$, where $c_1, c_2, n_0$ can be $2, 4, 100$ respectively; $n\sqrt {n} + n{\log^5 n} + m{\log m} +nm=\Theta(n\sqrt {n} + m{\log m} + nm)$, because $\log^5 n=o(\sqrt n)$, so there exists a sufficiently large $n_0$ such that the omitted terms do not exceed $n\sqrt n$.

### Big O Notation

The $\Theta$ notation gives us both the upper and lower bounds of a function simultaneously. If we only know the asymptotic upper bound of a function without knowing its asymptotic lower bound, we can use the $O$ notation. $f(n)=O(g(n))$ if and only if $\exists c,n_0>0$ such that $\forall n \ge n_0,0\le f(n)\le c\cdot g(n)$.

When studying time complexity, $O$ notation is usually used because we typically care about the upper bound of the program's running time rather than its lower bound.

Note that the "upper bound" and "lower bound" here target the variation trend of the function, not the algorithm. The upper bound of an algorithm's running time corresponds to the "worst-case time complexity" rather than the Big $O$ notation. Therefore, using the $\Theta$ notation to represent the worst-case time complexity is entirely feasible; one could even say that $\Theta$ is more precise than $O$. The main reasons for using the $O$ notation are, first, that we can sometimes only prove the upper bound of time complexity and fail to prove its lower bound (this situation usually occurs in more complex algorithms and complexity analysis), and second, that $O$ is more convenient to type on a computer.

### Big Omega Notation

Similarly, we use the $\Omega$ notation to describe the asymptotic lower bound of a function. $f(n)=\Omega(g(n))$ if and only if $\exists c,n_0>0$ such that $\forall n \ge n_0,0\le c\cdot g(n)\le f(n)$.

### Little o Notation

If the $O$ notation is equivalent to less than or equal to, then the $o$ notation is equivalent to strictly less than.

The little $o$ notation is widely used in mathematical analysis. The Taylor expansion of a function at a point has a Peano remainder term, where the little $o$ notation is used to represent strict inequality, thereby performing asymptotic analysis of equivalent infinitesimals.

$f(n)=o(g(n))$ if and only if for any given positive number $c$, there exists $n_0$ such that $\forall n \ge n_0,0\le f(n)< c\cdot g(n)$.

### Little omega Notation

If the $\Omega$ notation is equivalent to greater than or equal to, then the $\omega$ notation is equivalent to strictly greater than.

$f(n)=\omega(g(n))$ if and only if for any given positive number $c$, there exists $n_0$ such that $\forall n \ge n_0,0\le c\cdot g(n)< f(n)$.

![](images/order.svg)

### Common Properties

-   $f(n) = \Theta(g(n))\iff f(n)=O(g(n))\land f(n)=\Omega(g(n))$
-   $f_1(n) + f_2(n) = O(\max(f_1(n), f_2(n)))$
-   $f_1(n) \times f_2(n) = O(f_1(n) \times f_2(n))$
-   $\forall a>1, \log_a{n} = O(\log_2 n)$. According to the change of base formula, when the base is a fixed real number $a>1$, logarithmic functions all have the same growth rate. Therefore, the base of the logarithm in asymptotic time complexity is generally omitted.

## Examples of Simple Time Complexity Calculations

### `for` Loop

=== "C++"
    ```cpp
    int n, m;
    std::cin >> n >> m;
    for (int i = 0; i < n; ++i) {
      for (int j = 0; j < n; ++j) {
        for (int k = 0; k < m; ++k) {
          std::cout << "hello world\n";
        }
      }
    }
    ```

=== "Python"
    ```python
    n = int(input())
    m = int(input())
    for i in range(0, n):
        for j in range(0, n):
            for k in range(0, m):
                print("hello world")
    ```

=== "Java"
    ```java
    int n, m;
    n = input.nextInt();
    m = input.nextInt();
    for (int i = 0; i < n; ++i) {
        for (int j = 0; j < n; ++j) {
            for (int k = 0; k < m; ++k) {
                System.out.println("hello world");
            }
        }
    }
    ```

If the input values $n$ and $m$ are taken as the data scale, the time complexity of the above code is $\Theta(n^2m)$.

### DFS

When performing a [DFS](../graph/dfs.md) on a [connected graph](../graph/concept.md#connectedness) with $n$ vertices and $m$ edges stored using an adjacency list, since each node and each edge is visited only a constant number of times, the complexity is $\Theta(n+m)$.

## What Quantities are Constants?

How do we determine whether a series of operations affects time complexity? For example:

=== "C++"
    ```cpp
    constexpr int N = 100000;
    for (int i = 0; i < N; ++i) {
      std::cout << "hello world\n";
    }
    ```

=== "Python"
    ```python
    N = 100000
    for i in range(0, N):
        print("hello world")
    ```

=== "Java"
    ```java
    final int N = 100000;
    for (int i = 0; i < N; ++i) {
        System.out.println("hello world");
    }
    ```

If $N$ is not regarded as the input scale, the time complexity of this code is $O(1)$.

When calculating time complexity, it is crucial to clearly define which variables are treated as the input scale, while all quantities independent of the input scale are treated as constants and can be treated as $1$ when computing complexity.

Note that in the theoretical discussion of time complexity, "an algorithm can solve problems of any scale" is a basic assumption (of course, in practice, due to limited time and storage space, excessively large scales cannot be solved). Therefore, being able to solve problems within a limited data range in constant time (e.g., precomputing answers for every possible input within the data range) does not turn an algorithm's time complexity into $O(1)$.

## Master Theorem

The Master theorem can be used to quickly determine the complexity of recursive algorithms. Suppose $a\ge1$ and $b>1$ are constants, $f$ is non-negative, and $T(1)=\Theta(1)$. To simplify the discussion, we additionally assume $n=b^L$, where $L$ is a non-negative integer. Its recurrence relation is as follows:

$$
T(n) = a T\left(\frac{n}{b}\right)+f(n),\qquad \forall n=b^L,\ L\ge1.
$$

Then

$$
T(n) = \begin{cases}
    \Theta(n^{\log_b a}), & f(n) = O(n^{\log_b (a)-\epsilon}),\epsilon > 0, \\
    \Theta(f(n)), & f(n) = \Omega(n^{\log_b (a)+\epsilon}),\epsilon\ge 0, \\
    \Theta(n^{\log_b a}\log^{k+1} n), & f(n)=\Theta(n^{\log_b a}\log^k n),k\ge 0.
    \end{cases}
$$

It should be noted that the second case here also requires the regularity condition to be satisfied, meaning that there exists a constant $0<c<1$ such that $a f(n/b) \leq c f(n)$ for sufficiently large $n$.

The proof idea is to break down a problem of scale $n$ into $a$ subproblems of scale $n/b$, and then merge them sequentially until reaching the topmost layer. Each time subproblems are merged, it costs $f(n)$ time.

??? note "Proof"
    Following the proof idea mentioned above, the specific proof process is as follows:
    
    For the $0$-th layer (the topmost layer), merging subproblems costs $f(n)$ time.
    
    For the $1$-st layer (subproblems generated by the first partition), there are a total of $a$ subproblems, and merging each subproblem costs $f\left(\dfrac{n}{b}\right)$ time, so the total merging cost is $a f\left(\dfrac{n}{b}\right)$.
    
    Proceeding layer by layer, we can draw the following recursion tree:
    
    ![](./images/master-theorem-proof.svg)
    
    This tree reaches its base at layer $L=\log_b n$, having a total of $a^L=n^{\log_b a}$ leaves. The non-leaf layers are numbered $0,\ldots,L-1$, giving $T(n) = \Theta(n^{\log_b a}) + g(n)$, where $g(n) = \sum_{j = 0}^{L-1} a^{j} f(n / b^{j})$.
    
    For the first case: $f(n) = O(n^{\log_b a-\epsilon})$, therefore $g(n) = O(n^{\log_b a})$.
    
    For the second case, first the cost of the root node is $T(n)=\Omega(f(n))$. By the regularity condition, when the subproblem scale is still sufficiently large, the total cost of the $j$-th layer is at most $c^j f(n)$, and the sum of costs across these layers is $O(f(n))$. The total cost of the remaining constant-size bottom layers and leaves is $O(n^{\log_b a})=O(f(n))$, thus $T(n)=\Theta(f(n))$.
    
    For the third case, let $p=\log_b a$. For subproblems of sufficiently large scale, the total cost of the $j$-th layer is $\Theta(n^p(L-j)^k)$, where $k\ge0$ is a fixed constant. Choosing a fixed $r_0\ge1$ such that $b^{r_0}$ reaches that scale, from $\sum_{r=r_0}^L r^k=\Theta(L^{k+1})$, we know the total cost of these layers is $\Theta(n^p\log^{k+1}n)$. Adding the total cost of the remaining constant-size bottom layers and leaves ($O(n^p)$) yields the conclusion.

Here are a few examples to illustrate how to use the Master theorem:

1.  $T(n) = 2T\left(\dfrac{n}{2}\right) + 1$, where $a=2, b=2, {\log_2 2} = 1$. Then $\epsilon$ can take values in $(0, 1]$, thus satisfying the first case, so $T(n) = \Theta(n)$;

2.  $T(n) = T\left(\dfrac{n}{2}\right) + n$, where $a=1, b=2, {\log_2 1} = 0$. Then $\epsilon$ can take values in $(0, 1]$, thus satisfying the second case, so $T(n) = \Theta(n)$;

3.  $T(n) = T\left(\dfrac{n}{2}\right) + {\log n}$, where $a=1, b=2, {\log_2 1}=0$. Then $k$ can take the value $1$, thus satisfying the third case, so $T(n) = \Theta(\log^2 n)$;

4.  $T(n) = T\left(\dfrac{n}{2}\right) + 1$, where $a=1, b=2, {\log_2 1} = 0$. Then $k$ can take the value $0$, thus satisfying the third case, so $T(n) = \Theta(\log n)$.

## Amortized Complexity

For details, see [Amortized Complexity](./amortized-analysis.md).

## Space Complexity

Similarly, the trend of space used by an algorithm as a function of the input scale can be measured by **space complexity**.

## Computational Complexity

This article introduces complexity mainly from the perspective of algorithm analysis. For more in-depth discussions, see [Computational Complexity](../misc/cc-basic.md).
