author: Ir1d, Catreap, TianyiQ, Tiphereth-A, Enter-tainer, Henry-ZHR, HeRaNO, iamtwz, ksyx, ouuan, sshwy, Xeonacid, GWBailang553

## Introduction

Given $n~(n\ge 1)$ points $P_1,P_2,\cdots,P_n$ in the plane, find a circle with the minimum radius such that all points lie within or on the circle. This circle is called the **Minimum Enclosing Circle** (MEC) of the points.

In this article, we allow circles with a radius of $0$, meaning that when all points coincide at a single point $P$, we define the minimum enclosing circle of these $n$ points as the circle centered at $P$ with radius $0$.

It is not difficult to find that the minimum enclosing circle is unique.

??? note "Proof"
    Assume there exist two different minimum enclosing circles with centers $O_1, O_2$ respectively, both having radius $r$. Let $M$ be the midpoint of $O_1O_2$. Then for any point $P$, we have
    
    $$
    \begin{aligned}
        |P-M|^2&=\frac{|P-O_1|^2+|P-O_2|^2}{2}-\frac{|O_1-O_2|^2}{4}\\
        &\le r^2-\frac{|O_1-O_2|^2}{4}<r^2.
    \end{aligned}
    $$
    
    Therefore, we can construct an enclosing circle with center $M$ and a smaller radius, leading to a contradiction.
    
    ![](./images/smallest-enclosing-circle3.svg)

## Algorithm

A common approach to solving the minimum enclosing circle problem is Welzl's algorithm[^welzl], which is based on the [Random Incremental Method](random-incremental.md). The core operation of the algorithm is: first randomly shuffle the points, then maintain the minimum enclosing circle of a point set while sequentially adding new points. Although the algorithm contains three nested loops, its expected time complexity is $O(n)$.

### Adding a Point

We first consider what happens when a new point is added to the currently maintained point set. Let the current circle $C$ be the minimum enclosing circle of the already processed point set, and now we add point $P$.

-   If $P$ is inside $C$ or on its boundary, then $C$ remains the minimum enclosing circle.
-   If $P$ is outside $C$, then $P$ must lie on the boundary of the new minimum enclosing circle. Thus, the problem can be reduced to a subproblem: given that $P$ is on the boundary, find the minimum enclosing circle.

??? tip "Why a new point outside the circle must lie on the boundary of the new circle"
    Let the centers of the old and new circles be $O_0, O_1$ respectively, and their radii be $r_0, r_1$, so $r_0\le r_1$. Assume $P$ lies strictly inside the new circle. For $0<t<1$, consider the circle $(O_t,r_t)$ satisfying
    
    $$
    O_t=(1-t)O_1+tO_0,\qquad r_t^2=(1-t)r_1^2+tr_0^2-t(1-t)|O_1-O_0|^2<r_1^2,
    $$
    
    Now choose $t$ sufficiently small such that $P$ still remains inside the circle $(O_t,r_t)$. For any point $Q$, we have
    
    $$
    |Q-O_t|^2-r_t^2=(1-t)(|Q-O_1|^2-r_1^2)+t(|Q-O_0|^2-r_0^2).
    $$
    
    Therefore, the points in the old point set are still covered by the circle $(O_t,r_t)$, and the points originally fixed on the boundary of circle $(O_0,r_0)$ and circle $(O_1,r_1)$ still remain on the boundary of circle $(O_t,r_t)$. Since $P$ is inside $(O_t,r_t)$, circle $(O_t,r_t)$ is a valid enclosing circle, but we have $r_t<r_1$, which contradicts the optimality of the new circle.
    
    ![](./images/smallest-enclosing-circle4.svg)

The above conclusion also applies when adding a new point while one or two points are already fixed on the boundary.

### Three Nested Loops

Next, we consider the main body of Welzl's algorithm. We randomly shuffle the input points with equal probability, still denoting them as $P_1,P_2,\cdots,P_n$, and let $S_i=\{P_1,\cdots,P_i\}$ and $S_0=\varnothing$. Maintain the current circle $C$, initially with center $P_1$ and radius $0$, with no fixed points on its boundary.

1.  (First loop) No points fixed on the boundary: Iterate $i=2,\cdots,n$ sequentially. If $P_i$ is already inside $C$, continue; otherwise, fix $P_i$ on the boundary and re-solve for the minimum circle covering $S_{i-1}$.
2.  (Second loop) Fix one boundary point $P_i$: First set $C$ to the circle with $P_iP_1$ as its diameter, then iterate $j=2,\cdots,i-1$ sequentially. If $P_j$ is already inside $C$, continue; otherwise, fix $P_j$ on the boundary and re-solve for the minimum circle covering $S_{j-1}$.
3.  (Third loop) Fix two boundary points $P_i,P_j$: First set $C$ to the circle with $P_iP_j$ as its diameter, then iterate $k=1,\cdots,j-1$ sequentially. If $P_k$ is already inside $C$, continue; otherwise, update $C$ to the circumcircle of $\triangle P_iP_jP_k$.

Here "inside" includes the boundary, and the current circle in each row is the **minimum circle** satisfying the corresponding constraints. The completion of the third loop covers $S_{j-1}$, and together with the boundary point $P_j$, exactly yields the answer required by the second loop; similarly, upon completion of the second loop, we obtain the answer required by the first loop. The feasibility of the inner loop is guaranteed by the outer loop, and it is easy to see that when the third loop updates, the three points $P_i,P_j,P_k$ are not collinear, so the algorithm is correct.

??? tip "Why are the three points not collinear when updating the minimum circle in the third loop?"
    Since $P_j$ was previously outside the circle passing through $P_i$, we have $P_i\ne P_j$. If $P_i,P_j,P_k$ are collinear and $P_k$ is outside the current circle $C$, then $P_k$ must lie outside the segment $P_iP_j$. We divide the discussion into two cases:
    
    -   If $P_j$ lies between $P_i$ and $P_k$, then when the second loop iterates to $P_j$, the current minimum circle passes through $P_i$ and covers $P_k$ in $S_{j-1}$, and thus also covers $P_j$ on the segment $P_iP_k$. This contradicts the fact that $P_j$ triggers the third loop.
    -   If $P_i$ lies between $P_j$ and $P_k$, then when the first loop iterates to $P_i$, the current minimum circle covers $P_j,P_k$ in $S_{i-1}$, and thus also covers $P_i$ on the segment $P_jP_k$. This contradicts the fact that $P_i$ triggers the second loop.
    
    ![](./images/smallest-enclosing-circle5.svg)

### Calculating the Circumcircle

The computational geometry operations involved in Welzl's algorithm are relatively standard, mainly involving three types: determining the positional relationship between a point and a circle, finding the circle with two points as a diameter, and finding the circumcircle passing through three points. We omit the first two and focus on the third operation.

Given three non-collinear points $A=(x_A,y_A), B=(x_B,y_B), C=(x_C,y_C)$, their circumcircle center is the intersection of the perpendicular bisectors of segments $AB$ and $AC$, which can be computed using the method from [Finding the Intersection of Two Lines](./2d.md#finding-the-intersection-of-two-lines).

Alternatively, we can set up and solve a system of equations directly. Let the circumcenter be $O=(x,y)$, then

$$
\begin{cases}
(x-x_A)^2+(y-y_A)^2=(x-x_B)^2+(y-y_B)^2,\\
(x-x_A)^2+(y-y_A)^2=(x-x_C)^2+(y-y_C)^2,
\end{cases}
$$

Let

$$
\begin{aligned}
A_1&=2(x_B-x_A),&B_1&=2(y_B-y_A),&C_1&=x_B^2+y_B^2-x_A^2-y_A^2,\\
A_2&=2(x_C-x_A),&B_2&=2(y_C-y_A),&C_2&=x_C^2+y_C^2-x_A^2-y_A^2,
\end{aligned}
$$

Then we have

$$
x=\frac{C_1B_2-C_2B_1}{A_1B_2-A_2B_1},\quad y=\frac{A_1C_2-A_2C_1}{A_1B_2-A_2B_1}.
$$

After finding the center, we can take $r=|O-A|$. A non-zero denominator $A_1B_2-A_2B_1$ corresponds to the three points being non-collinear. When the three points are nearly collinear, the floating-point error of this method may be magnified, so special care should be taken in practical use.

### Example

Let the points be $P_1=(-2,0)$, $P_2=(2,0)$, $P_3=(0,1)$, $P_4=(0,3)$. Let $C_i$ be the minimum enclosing circle after processing the first $i$ points. The figure below shows the results of the outer loop. The solid blue line represents the current circle, the dashed gray line represents the circle before the update, the solid orange dot represents the point added in this round, and the hollow gray dot represents points not yet added.

![](./images/smallest-enclosing-circle1.svg)

Initially, the radius is $0$. After adding $P_2$, the current enclosing circle has $P_1P_2$ as its diameter. $P_3$ is inside the circle, so the circle remains unchanged when it is added. $P_4$ is outside the circle and must be recalculated. After the recalculation is complete, the center is $(0,5/6)$ with a radius of $13/6$, and $P_1,P_2,P_4$ are on the boundary while $P_3$ is inside the circle.

Below is the detailed recalculation process when $i=4$. The orange point represents the current point being checked, the purple outer ring marks the boundary points fixed in this layer of the loop, and their set is denoted as $R$. The solid blue line and dashed gray line represent the current circle and the previous circle, respectively.

![](./images/smallest-enclosing-circle2.svg)

1.  $P_4$ is outside the old circle $C_3$, entering the second loop.
2.  Fix $P_4$, and first take the circle with $P_4P_1$ as its diameter. When checking $j=2$, it is found that $P_2$ is outside this circle, entering the third loop.
3.  Fix $P_4, P_2$, and set the current circle to the one with $P_4P_2$ as its diameter. When checking $k=1$, it is found that $P_1$ is still outside the circle.
4.  Update to the circumcircle of $\triangle P_4P_2P_1$, completing the third loop. Returning to the second loop, $P_3$ corresponding to $j=3$ is already inside the circle and thus skipped, obtaining $C_4$.

The temporary circles in the recalculation only need to satisfy the constraints of the current subproblem, so they do not necessarily cover all points processed in the previous layer. For example, the circle in the second subfigure does not yet cover $P_2$, and the circle in the third subfigure does not yet cover $P_1$, which is precisely the reason for entering the next layer or updating the circumcircle.

### Complexity Analysis

From the workflow, the worst-case time complexity upper bound of the algorithm is $O(n^3)$, but random shuffling reduces the probability of entering the inner loops, lowering the expected time complexity to $O(n)$.

The minimum enclosing circle can be determined by at most three points: if there is only a single distinct point, the radius is $0$; otherwise, the minimum enclosing circle is determined by a pair of diameter endpoints or three non-collinear points. After fixing one boundary point, at most two more points are needed to determine the optimal solution.

??? tip "Why do we need at most two more points after fixing one boundary point?"
    Translate the fixed point to the origin. Let the center vector be $\vec{u}$, then the radius of the circle is $|\vec{u}|$. The condition for a point $x$ to be covered is equivalent to
    
    $$
    |\vec{x}-\vec{u}|^2\le |\vec{u}|^2\iff 2\vec{u}\cdot \vec{x}\ge |\vec{x}|^2.
    $$
    
    Each point other than the origin imposes a half-plane constraint on the center, and the feasible centers fall within the intersection of these [half-planes](./half-plane.md), while the optimal center is the one closest to the origin among them. In two-dimensional space, retaining at most two active constraints keeps this closest point unchanged.[^note1] Therefore, apart from the fixed point, retaining at most two input points is sufficient to keep the optimal solution invariant.
    
    In the figure below, the blue region $H$ represents all feasible centers, and the orange point $\vec{u}_*$ is the one closest to the origin among them. Removing the constraints corresponding to the gray boundaries will not change the optimal center.
    
    ![](./images/smallest-enclosing-circle6.svg)

Therefore, the points whose removal changes the optimal circle must belong to any set of such determining points. When no boundary point is fixed, there are at most three such points; when one boundary point is fixed, there are at most two such points.

Now we perform backward analysis. First fix $P_i$ and the unordered point set $S_j$ from a certain step of the second loop. Since the initial order is random, $P_j$ is equivalently chosen with equal probability from $S_j$. Adding $P_j$ triggers the third loop only if removing $P_j$ changes the constrained optimal circle, so the triggering probability is at most $\min(1,2/j)$. The third-layer scan takes $O(j)$ time, so the expected time for the entire second loop is

$$
O(1)+\sum_{j=2}^{i-1}\left(O(1)+\frac{2}{j}\cdot O(j)\right)=O(i).
$$

Similarly, fixing the unordered point set $S_i$ of the first layer, at most three points trigger the second-layer recalculation, with a probability of at most $\min(1,3/i)$. After fixing this point, the relative order of the previous points remains random, so the conditional expected time for this recalculation is $O(i)$. Adding the overhead of each check and the initial shuffle, the total expected time complexity is

$$
O(n)+\sum_{i=2}^{n}\left(O(1)+\min\left(1,\frac{3}{i}\right)\cdot O(i)\right)=O(n).
$$

## Example Problems

???+ note "[Luogu P1742 Minimum Enclosing Circle](https://www.luogu.com.cn/problem/P1742)"
    Given $N$ points, find the minimum circle containing all points, and output the radius and the coordinates of the center.

The implementation below directly maintains the center and radius, using `std::shuffle` to randomly shuffle the point order. The three nested loops correspond to the subproblems with zero, one, and two fixed boundary points respectively, and `geto` is used to find the circumcenter of three points.

??? note "Reference Implementation"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    #include <random>

    using namespace std;

    int n;
    double r;

    struct point {
      double x, y;
    } p[100005], o;

    double sqr(double x) { return x * x; }

    double dis(point a, point b) { return sqrt(sqr(a.x - b.x) + sqr(a.y - b.y)); }

    bool cmp(double a, double b) { return fabs(a - b) < 1e-8; }

    point geto(point a, point b, point c) {
      double a1, a2, b1, b2, c1, c2;
      point ans;
      a1 = 2 * (b.x - a.x), b1 = 2 * (b.y - a.y),
      c1 = sqr(b.x) - sqr(a.x) + sqr(b.y) - sqr(a.y);
      a2 = 2 * (c.x - a.x), b2 = 2 * (c.y - a.y),
      c2 = sqr(c.x) - sqr(a.x) + sqr(c.y) - sqr(a.y);
      if (cmp(a1, 0)) {
        ans.y = c1 / b1;
        ans.x = (c2 - ans.y * b2) / a2;
      } else if (cmp(b1, 0)) {
        ans.x = c1 / a1;
        ans.y = (c2 - ans.x * a2) / b2;
      } else {
        ans.x = (c2 * b1 - c1 * b2) / (a2 * b1 - a1 * b2);
        ans.y = (c2 * a1 - c1 * a2) / (b2 * a1 - b1 * a2);
      }
      return ans;
    }

    int main() {
      scanf("%d", &n);
      for (int i = 1; i <= n; i++) scanf("%lf%lf", &p[i].x, &p[i].y);
      mt19937 rnd(random_device{}());
      shuffle(p + 1, p + n + 1, rnd);
      o = p[1];
      for (int i = 1; i <= n; i++) {
        if (dis(o, p[i]) < r || cmp(dis(o, p[i]), r)) continue;
        o.x = (p[i].x + p[1].x) / 2;
        o.y = (p[i].y + p[1].y) / 2;
        r = dis(p[i], p[1]) / 2;
        for (int j = 2; j < i; j++) {
          if (dis(o, p[j]) < r || cmp(dis(o, p[j]), r)) continue;
          o.x = (p[i].x + p[j].x) / 2;
          o.y = (p[i].y + p[j].y) / 2;
          r = dis(p[i], p[j]) / 2;
          for (int k = 1; k < j; k++) {
            if (dis(o, p[k]) < r || cmp(dis(o, p[k]), r)) continue;
            o = geto(p[i], p[j], p[k]);
            r = dis(o, p[i]);
          }
        }
      }
      printf("%.10lf\n%.10lf %.10lf", r, o.x, o.y);
      return 0;
    }
    ```

## Practice Problems

-   [POI 2011 WYK-Plot](https://www.luogu.com.cn/problem/P3517)
-   [Library Checker - Minimum Enclosing Circle](https://judge.yosupo.jp/problem/minimum_enclosing_circle)

## References and Notes

-   [Smallest-circle problem - Wikipedia](https://en.wikipedia.org/wiki/Smallest-circle_problem)
-   [Minimum Enclosing Circle - Algorithms for Competitive Programming](https://cp-algorithms.com/geometry/enclosing-circle.html)
-   [Computational Geometry Lecture 4: Smallest enclosing circles and more - University of Florida](https://www.cise.ufl.edu/~sitharam/COURSES/CG/kreveldnbhd.pdf)

[^welzl]: Welzl, E. (1991). Smallest enclosing disks (balls and ellipsoids). In: Maurer, H. (eds) New Results and New Trends in Computer Science. Lecture Notes in Computer Science, vol 555. Springer, Berlin, Heidelberg.

[^note1]: See related content on [Linear Programming](../math/linear-programming.md).
