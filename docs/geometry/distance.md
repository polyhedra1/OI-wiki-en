author: Chrogeek, frank-xjh, ChungZH, hsfzLZH1, Marcythm, Planet6174, partychicken, i-Yirannn

## Euclidean Distance

### Two-Dimensional Space

#### Definition

Euclidean distance is commonly referred to as just distance. In a Cartesian coordinate system, let the coordinates of points $A$ and $B$ be $A(x_1,y_1)$ and $B(x_2,y_2)$ respectively. Then the Euclidean distance between the two points is given by:

$$
\left | AB \right | = \sqrt{\left ( x_2 - x_1 \right )^2 + \left ( y_2 - y_1 \right )^2}
$$

#### Explanation

For example, if there are two points $A(6,5)$ and $B(2,2)$ in a Cartesian coordinate system, we can easily obtain the Euclidean distance between points $A$ and $B$ using the formula:

$$
\left | AB \right | = \sqrt{\left ( 2 - 6 \right )^2 + \left ( 2 - 5 \right )^2} = \sqrt{4^2+3^2} = 5
$$

In addition, the Euclidean distance from a point $P(x,y)$ to the origin can be expressed by the formula:

$$
|P| = \sqrt{x^2+y^2}
$$

### $n$-Dimensional Space

#### Introduction

What about the Euclidean distance formula between two points in three-dimensional space? Let us observe the figure below.

![dis-3-dimensional](./images/distance-0.svg)

It is easy to see that in $\triangle ADC$, $\angle ADC = 90^\circ$; in $\triangle ACB$, $\angle ACB = 90^\circ$.

$$
\begin{aligned}
\therefore ~ |AB| &= \sqrt{|AC|^2+|BC|^2} \\
&= \sqrt{|AD|^2+|CD|^2+|BC|^2}
\end{aligned}
$$

#### Definition

From this, we can derive that the Euclidean distance formula in three-dimensional space is:

$$
\begin{gathered}
\left | AB \right | = \sqrt{\left ( x_2 - x_1 \right )^2 + \left ( y_2 - y_1 \right )^2 + \left ( z_2 - z_1 \right )^2} \\
|P| = \sqrt{x^2+y^2+z^2}
\end{gathered}
$$

#### Explanation

[NOIP2017 Division 1 Cheese](https://uoj.ac/problem/332) applies this knowledge and can serve as an example problem for Euclidean distance.

By extension, we obtain the Euclidean distance formula in $n$-dimensional space: for $\vec A(x_{11}, x_{12}, \cdots,x_{1n})$ and $\vec B(x_{21}, x_{22}, \cdots,x_{2n})$, we have

$$
\begin{aligned}
\lVert\overrightarrow{AB}\rVert &= \sqrt{\left ( x_{11} - x_{21} \right )^2 + \left ( x_{12} - x_{22} \right )^2 + \cdot \cdot \cdot +\left ( x_{1n} - x_{2n} \right )^2}\\
&= \sqrt{\sum_{i = 1}^{n}(x_{1i} - x_{2i})^2}
\end{aligned}
$$

Although Euclidean distance is very useful, it has obvious drawbacks. When calculating the Euclidean distance between two grid points, the answer is often a floating-point number, which introduces a certain amount of error.

## Manhattan Distance

### Definition

In two-dimensional space, the Manhattan distance between two points is the sum of the absolute values of the differences in their $x$-coordinates and $y$-coordinates. Let points $A$ and $B$ have coordinates $A(x_1,y_1)$ and $B(x_2,y_2)$ respectively. Then the Manhattan distance between $A$ and $B$ can be expressed by the formula:

$$
d(A,B) = |x_1 - x_2| + |y_1 - y_2|
$$

### Explanation

Observe the figure below:

![manhattan-dis-diff](./images/distance-1.svg)

Between $A$ and $B$, the yellow and orange lines represent Manhattan distances, the red and blue lines represent equivalent Manhattan distances, and the green line represents the Euclidean distance.

For the same example, in the figure below, the coordinates of $A$ and $B$ are $A(25,20)$ and $B(10,10)$ respectively.

![manhattan-dis](./images/distance-2.svg)

Using the formula, we can easily find the Manhattan distance between points $A$ and $B$:

$$
d(A,B) = |20 - 10| + |25 - 10| = 10 + 15 = 25
$$

Through derivation, we obtain the Manhattan distance formula for $n$-dimensional space:

$$
\begin{aligned}
d(A,B) &= |x_1 - y_1| + |x_2 - y_2| + \cdot \cdot \cdot + |x_n - y_n|\\
&= \sum_{i = 1}^{n}|x_i - y_i|
\end{aligned}
$$

### Properties

In addition to the formula, Manhattan distance also possesses the following mathematical properties:

-   Non-negativity: Manhattan distance is a non-negative number, i.e., $d(i,j)\geq 0$.
-   Identity: The Manhattan distance from a point to itself is $0$, i.e., $d(i,i) = 0$.
-   Symmetry: The Manhattan distance from $A$ to $B$ is equal to that from $B$ to $A$, i.e., $d(i,j) = d(j,i)$.
-   Triangle inequality: The direct distance from point $i$ to $j$ is no greater than the distance via any other point $k$, i.e., $d(i,j)\leq d(i,k)+d(k,j)$.

### Example Problem

[P5098 "USACO04OPEN" Cave Cows 3](https://www.luogu.com.cn/problem/P5098)

According to the problem description, for the expression $|x_1-x_2|+|y_1-y_2|$, we can assume $x_1 - x_2 \geq 0$ and divide it into two cases based on the sign of $y_1 - y_2$:

-   $(y_1 - y_2 \geq 0)\rightarrow |x_1-x_2|+|y_1-y_2|=x_1 + y_1 - (x_2 + y_2)$

-   $(y_1 - y_2 < 0)\rightarrow |x_1-x_2|+|y_1-y_2|=x_1 - y_1 - (x_2 - y_2)$

We just need to find the maximum and minimum values of $x+y$ and $x-y$ respectively to get the answer.

??? note "Reference Code"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        using namespace std;

        int main() {
          int n, x, y;
          int minx = 0x7fffffff, maxx = -0x7fffffff;
          int miny = 0x7fffffff, maxy = -0x7fffffff;
          scanf("%d", &n);
          for (int i = 1; i <= n; i++) {
            scanf("%d%d", &x, &y);
            minx = min(minx, x + y), maxx = max(maxx, x + y);
            miny = min(miny, x - y), maxy = max(maxy, x - y);
          }
          printf("%d\n", max(maxx - minx, maxy - miny));
          return 0;
        }
        ```
    
    === "Python"
        ```python
        minx = 0x7FFFFFFF
        maxx = -0x7FFFFFFF
        miny = 0x7FFFFFFF
        maxy = -0x7FFFFFFF
        n = int(input())
        for i in range(1, n + 1):
            x, y = map(lambda x: int(x), input().split())
            minx = min(minx, x + y)
            maxx = max(maxx, x + y)
            miny = min(miny, x - y)
            maxy = max(maxy, x - y)
        print(max(maxx - minx, maxy - miny))
        ```

In fact, there is a second approach, which is to convert the Manhattan distance into Chebyshev distance to solve it, as will be discussed in the final section.

## Chebyshev Distance

### Definition

Chebyshev distance is a metric in vector space where the distance between two points is defined as the maximum of the absolute differences of their coordinates. [^ref1]

In two-dimensional space, the Chebyshev distance between two points is the maximum of the absolute differences of their $x$-coordinates and $y$-coordinates. Let points $A$ and $B$ have coordinates $A(x_1,y_1)$ and $B(x_2,y_2)$ respectively. Then the Chebyshev distance between $A$ and $B$ can be expressed by the formula:

$$
d(A,B) = \max(|x_1 - x_2|, |y_1 - y_2|)
$$

The Chebyshev distance formula in $n$-dimensional space can be expressed as:

$$
\begin{aligned}
d(x,y) &= \max\begin{Bmatrix} |x_1 - y_1|,|x_2 - y_2|,\cdot \cdot \cdot,|x_n - y_n|\end{Bmatrix} \\
&= \max\begin{Bmatrix} |x_i - y_i|\end{Bmatrix}(i \in [1, n])\end{aligned}
$$

### Explanation

Still using the same example, in the figure below, the coordinates of $A$ and $B$ are $A(25,20)$ and $B(10,10)$ respectively.

![Chebyshev-dis](./images/distance-2.svg)

$$
d(A,B) = \max(|20 - 10|, |25 - 10|) = \max(10, 15) = 15
$$

## Transformation Between Manhattan Distance and Chebyshev Distance

### Algorithm

First, let us consider drawing all points in the Cartesian coordinate system whose Manhattan distance to the origin is $1$.

Using the formula, we easily obtain the equation $|x| + |y| = 1$.

Expanding the absolute values gives $4$ linear functions, which are:

$$
\begin{aligned}
&y = -x + 1 &(x \geq 0, y \geq 0) \\
&y = x + 1 &(x \leq 0, y \geq 0) \\
&y = x - 1  &(x \geq 0, y \leq 0)  \\
&y = -x - 1  &(x \leq 0, y \leq 0) \\
\end{aligned}
$$

Plotting these $4$ functions on the Cartesian coordinate system yields a square with a side length of $\sqrt{2}$, as shown in the figure below:

![dis-diff-square-1](./images/distance-3.svg)

All points on the boundary of the square have a Manhattan distance of $1$ to the origin.

Similarly, let us consider drawing all points in the Cartesian coordinate system whose Chebyshev distance to the origin is $1$.

Using the formula, we know $\max(|x|,|y|)=1$.

Expanding this expression also yields $4$ line segments, which are:

$$
\begin{aligned}
&y = 1&(-1\leq x \leq 1) \\
&y = -1&(-1\leq x \leq 1) \\
&x = 1,&(-1\leq y \leq 1) \\
&x = -1,&(-1\leq y \leq 1) \\
\end{aligned}
$$

Plotting them on the Cartesian coordinate system yields a square with a side length of $2$, as shown in the figure below:

![dis-diff-square-2](./images/distance-4.svg)

All points on the boundary of the square have a Chebyshev distance of $1$ to the origin.

Comparing these two figures, we will magically discover:

These $2$ squares are similar figures.

### Proof

So, is there a connection between Manhattan distance and Chebyshev distance?

Let us briefly prove it below:

Suppose $A(x_1,y_1)$ and $B(x_2,y_2)$.

If we expand the absolute values in the Manhattan distance, we get four values, and the maximum of these four values is the sum of two non-negative numbers, which is the Manhattan distance. Thus, the Manhattan distance between points $A$ and $B$ is:

$$
\begin{aligned}
d(A,B)&=|x_1 - x_2| + |y_1 - y_2|\\
&=\max\begin{Bmatrix} x_1 - x_2 + y_1 - y_2, x_1 - x_2 + y_2 - y_1,x_2 - x_1 + y_1 - y_2, x_2 - x_1 + y_2 - y_1\end{Bmatrix}\\
&= \max(|(x_1 + y_1) - (x_2 + y_2)|, |(x_1 - y_1) - (x_2 - y_2)|)
\end{aligned}
$$

It is easy to see that this is simply the Chebyshev distance between the two points $(x_1 + y_1,x_1 - y_1)$ and $(x_2 + y_2,x_2 - y_2)$.

Therefore, transforming each point $(x,y)$ to $(x + y, x - y)$ makes the Chebyshev distance in the new coordinate system equal to the Manhattan distance in the original coordinate system.

Similarly, the Chebyshev distance between points $A$ and $B$ is:

$$
\begin{aligned}
d(A,B)&=\max\begin{Bmatrix} |x_1 - x_2|,|y_1 - y_2|\end{Bmatrix}\\
&=\max\begin{Bmatrix} \left|\dfrac{x_1 + y_1}{2}-\dfrac{x_2 + y_2}{2}\right|+\left|\dfrac{x_1 - y_1}{2}-\dfrac{x_2 - y_2}{2}\right|\end{Bmatrix}
\end{aligned}
$$

And this is precisely the Manhattan distance between the two points $(\dfrac{x_1 + y_1}{2},\dfrac{x_1 - y_1}{2})$ and $(\dfrac{x_2 + y_2}{2},\dfrac{x_2 - y_2}{2})$.

Therefore, transforming each point $(x,y)$ to $(\dfrac{x + y}{2},\dfrac{x - y}{2})$ makes the Manhattan distance in the new coordinate system equal to the Chebyshev distance in the original coordinate system.

### Conclusion

-   The Manhattan coordinate system is obtained by rotating the Chebyshev coordinate system by $45^\circ$ and then scaling it down by a factor of $\sqrt{2}$ (or halved in coordinate representation).
-   After changing the coordinates of a point $(x,y)$ to $(x + y, x - y)$, the Manhattan distance in the original coordinate system equals the Chebyshev distance in the new coordinate system.
-   After changing the coordinates of a point $(x,y)$ to $(\dfrac{x + y}{2},\dfrac{x - y}{2})$, the Chebyshev distance in the original coordinate system equals the Manhattan distance in the new coordinate system.

When encountering problems asking for Chebyshev distance or Manhattan distance, we can often convert between them to solve the problem. Both distances have their own advantages and disadvantages in different problems, and should be applied flexibly.

### Example Problems

[P4648 "IOI2007" Pairs of Animals](https://www.luogu.com.cn/problem/P4648) (Manhattan distance to Chebyshev distance)

[P3964 "TJOI2013" Squirrel Gathering](https://www.luogu.com.cn/problem/P3964) (Chebyshev distance to Manhattan distance)

Finally, we present the second solution to [P5098 "USACO04OPEN" Cave Cows 3](https://www.luogu.com.cn/problem/P5098):

We consider transforming the Manhattan distance required by the problem into Chebyshev distance, which means changing the coordinates of each point $(x,y)$ to $(x + y, x - y)$.

The required answer then becomes $\max\limits_{i,j\in n}\begin{Bmatrix} \max\begin{Bmatrix} |x_i - x_j|,|y_i - y_j|\end{Bmatrix}\end{Bmatrix}$.

To maximize the difference between the $x$-coordinates and $y$-coordinates, we only need to precompute the maximum and minimum values of $x$ and $y$.

??? note "Reference Code"
    === "C++"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        using namespace std;

        int main() {
          int n, x, y, a, b;
          int minx = 0x7fffffff, maxx = -0x7fffffff;
          int miny = 0x7fffffff, maxy = -0x7fffffff;
          scanf("%d", &n);
          for (int i = 1; i <= n; i++) {
            scanf("%d%d", &a, &b);
            x = a + b, y = a - b;
            minx = min(minx, x), maxx = max(maxx, x);
            miny = min(miny, y), maxy = max(maxy, y);
          }
          printf("%d\n", max(maxx - minx, maxy - miny));
          return 0;
        }
        ```
    
    === "Python"
        ```python
        minx = 0x7FFFFFFF
        maxx = -0x7FFFFFFF
        miny = 0x7FFFFFFF
        maxy = -0x7FFFFFFF
        n = int(input())
        for i in range(1, n + 1):
            a, b = map(lambda x: int(x), input().split())
            x = a + b
            y = a - b
            minx = min(minx, x)
            maxx = max(maxx, x)
            miny = min(miny, y)
            maxy = max(maxy, y)
        print(max(maxx - minx, maxy - miny))
        ```

Comparing the two pieces of code, we can see that two different trains of thought yield completely equivalent code. Isn't that amazing? Of course, more advanced topics require your own independent research.

## Minkowski Distance

We define the Minkowski distance between two points $X(x_1, x_2, \dots, x_n)$ and $Y(y_1, y_2, \dots, y_n)$ in $n$-dimensional space as:

$$
D(X, Y) = \left(\sum_{i=1}^n \left\vert x_i - y_i \right\vert ^p\right)^{\frac{1}{p}}.
$$

Particularly:

1.  When $p=1$, $D(X, Y) = \sum_{i=1}^n \left\vert x_i - y_i \right\vert$, which is the Manhattan distance;
2.  When $p=2$, $D(X, Y) = \left(\sum_{i=1}^n (x_i - y_i)^2\right)^{1/2}$, which is the Euclidean distance;
3.  When $p \to \infty$, $D(X, Y) = \lim_{p \to \infty}\left(\sum_{i=1}^n \left\vert x_i - y_i \right\vert ^p\right) ^{1/p} = \max\limits_{i=1}^n \left\vert x_i - y_i \right\vert$, which is the Chebyshev distance.

Note: Minkowski distance is a valid metric only when $p \ge 1$. For detailed proofs, refer to [Minkowski distance - Wikipedia](https://en.wikipedia.org/wiki/Minkowski_distance).

## References and Links

1.  [A Brief Discussion on Three Common Distance Algorithms](https://www.luogu.com.cn/blog/xuxing/Distance-Algorithm), thanks to author xuxing for authorization.

[^ref1]: [Chebyshev distance - Wikipedia, The Free Encyclopedia](https://zh.wikipedia.org/wiki/%E5%88%87%E6%AF%94%E9%9B%AA%E5%A4%AB%E8%B7%9D%E7%A6%BB)
