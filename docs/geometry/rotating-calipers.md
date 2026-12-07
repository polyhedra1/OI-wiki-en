This page mainly introduces the Rotating Calipers algorithm.

## Introduction

The Rotating Calipers algorithm is based on the convex hull. By enumerating an edge of the convex hull while maintaining other necessary points, it can solve problems related to convex hull properties, such as the diameter of a convex hull or the minimum area enclosing rectangle, in linear time.

???+ note "Chinese Name of the Algorithm"
    The common Chinese name for this algorithm is "Xuanzhuan Qiaqiao" (literally "Rotating Calipers / Shell-Clamping"). It can be understood as follows: based on the edge we are currently enumerating, we can draw a line (either parallel or perpendicular) from each maintained point. To ensure optimality for the current edge, our task is to make these lines "clamp" the convex hull perfectly. Since the edges are usually enumerated in a specific rotational order, the entire process involves the edges "rotating" and "clamping."
    
    The English name "rotating calipers" refers to the tool. The original paper[^ref1] that introduced this term described using a dynamically adjustable "caliper" to clamp the convex hull and then "rotating" that "caliper" around it.

## Finding the Diameter of a Convex Hull

???+ note "Example 1: [Luogu P1452 Beauty Contest G](https://www.luogu.com.cn/problem/P1452)"
    Given $n$ points in a plane, find the maximum distance between any pair of points. ($2\leq n \leq 50000, |x|,|y| \leq 10^4$)

### Algorithm

First, use any convex hull algorithm to find the convex hull of all given points. The pair of points with the maximum distance must lie on the convex hull. According to the shape of the convex hull, when traversing the edges of the convex hull counter-clockwise and finding the farthest point for each edge, the farthest point also moves counter-clockwise as the edge rotates, without moving backwards. Therefore, we can maintain the current farthest point while enumerating the edges counter-clockwise and continuously calculate and update the answer.

The array obtained after computing the convex hull is naturally ordered counter-clockwise. However, remember to append the bottom-leftmost point (index 1) to the end of the array so that when enumerating edges $(i, i+1)$, all edges are covered.

![](images/rotating-calipers-1.svg)

During the enumeration, for each edge, check if the distance from $j+1$ to the edge $(i, i+1)$ is greater than that from $j$. If it is, increment $j$; otherwise, $j$ is the optimal point for this edge. To compare the distance from a point to an edge, you can use the cross product to calculate the areas of the two triangles (as shown in the figure, the yellow and blue triangles with the same base) and compare them directly.

### Implementation

???+ note "Core Code"
    === "C++"
        ```cpp
        int sta[N], top;  // Store convex hull node indices in a stack, with the first and last indices being identical
        
        ll pf(ll x) { return x * x; }
        
        ll dis(int p, int q) { return pf(a[p].x - a[q].x) + pf(a[p].y - a[q].y); }
        
        ll sqr(int p, int q, int y) { return abs((a[q] - a[p]) * (a[y] - a[q])); }
        
        ll mx;
        
        void get_longest() {  // Calculate convex hull diameter
          int j = 3;
          if (top < 4) {
            mx = dis(sta[1], sta[2]);
            return;
          }
          for (int i = 1; i < top; ++i) {
            while (sqr(sta[i], sta[i + 1], sta[j]) <=
                   sqr(sta[i], sta[i + 1], sta[j % top + 1]))
              j = j % top + 1;
            mx = max(mx, max(dis(sta[i + 1], sta[j]), dis(sta[i], sta[j])));
          }
        }
        ```
    
    === "Python"
        ```python
        sta = [0] * N
        top = 0  # Store convex hull node indices in a stack, with the first and last indices being identical
        
        
        def pf(x):
            return x * x
        
        
        def dis(p, q):
            return pf(a[p].x - a[q].x) + pf(a[p].y - a[q].y)
        
        
        def sqr(p, q, y):
            return abs((a[q] - a[p]) * (a[y] - a[q]))
        
        
        def get_longest():  # Calculate convex hull diameter
            j = 3
            if top < 4:
                mx = dis(sta[1], sta[2])
                return
            for i in range(1, top):
                while sqr(sta[i], sta[i + 1], sta[j]) <= sqr(
                    sta[i], sta[i + 1], sta[j % top + 1]
                ):
                    j = j % top + 1
                mx = max(mx, max(dis(sta[i + 1], sta[j]), dis(sta[i], sta[j])))
        ```

## Finding the Minimum Area Enclosing Rectangle

[Luogu P3187 Minimum Area Enclosing Rectangle](https://www.luogu.com.cn/problem/P3187)

Given the coordinates of some points, find the rectangle with the minimum area that covers all points. ($3\leq n \leq 50000$)

### Algorithm

Building on the previous problem, a intuitive approach is to use the Rotating Calipers method again. However, since we now require the area, maintaining only one farthest point is insufficient to find the minimum distance between parallel lines; we also need to determine the left and right boundaries of the rectangle. Therefore, this time we need to maintain three points: one point opposite to the enumerated edge, and two points on the different sides. The optimal point on the opposite side is still compared using the cross product to calculate the area (which compares one side length of the rectangle). The optimal points on the sides are compared using the dot product, as comparing the dot product compares the length of the projection, and the sum of the projection lengths on the left and right sides represents the other side length of the rectangle. The optimality of these two side lengths is independent, so finding the positions of these three optimal points allows us to determine the minimum area of a rectangle that covers all points when one of its sides lies on the line containing the current edge.

![](images/rotating-calipers-2.svg)

When calculating the final answer, if the problem does not require outputting all four vertices, you can cleverly use the cross product and dot product to calculate the rectangle area directly. Let $S$ be twice the area of the purple part; the final area is:

$$
S\times (|\overrightarrow{AD}\cdot \overrightarrow{AB}|+|\overrightarrow{BC}\cdot \overrightarrow{BA}|-|\overrightarrow{AB}\cdot \overrightarrow{BA}|)/|\overrightarrow{AB}\cdot \overrightarrow{BA}|
$$

### Implementation

The necessary convex hull construction process is omitted; the core code for this problem is provided below:

???+ note "Core Code"
    === "C++"
        ```cpp
        void get_biggest() {
          int j = 3, l = 2, r = 2;
          double t1, t2, t3, ans = 2e10;
          for (int i = 1; i < top; ++i) {
            while (sqr(sta[i], sta[i + 1], sta[j]) <=
                   sqr(sta[i], sta[i + 1], sta[j % top + 1]))
              j = j % top + 1;
            while (dot(sta[i + 1], sta[r % top + 1], sta[i]) >=
                   dot(sta[i + 1], sta[r], sta[i]))
              r = r % top + 1;
            if (i == 1) l = r;
            while (dot(sta[i + 1], sta[l % top + 1], sta[i]) <=
                   dot(sta[i + 1], sta[l], sta[i]))
              l = l % top + 1;
            t1 = sqr(sta[i], sta[i + 1], sta[j]);
            t2 = dot(sta[i + 1], sta[r], sta[i]) + dot(sta[i + 1], sta[l], sta[i]);
            t3 = dot(sta[i + 1], sta[i + 1], sta[i]);
            ans = min(ans, t1 * t2 / t3);
          }
        }
        ```
    
    === "Python"
        ```python
        def get_biggest():
            j = 3
            l = 2
            r = 2
            ans = 2e10
            for i in range(1, top):
                while sqr(sta[i], sta[i + 1], sta[j]) <= sqr(
                    sta[i], sta[i + 1], sta[j % top + 1]
                ):
                    j = j % top + 1
                while dot(sta[i + 1], sta[r % top + 1], sta[i]) >= dot(
                    sta[i + 1], sta[r], sta[i]
                ):
                    r = r % top + 1
                if i == 1:
                    l = r
                while dot(sta[i + 1], sta[l % top + 1], sta[i]) <= dot(
                    sta[i + 1], sta[l], sta[i]
                ):
                    l = l % top + 1
                t1 = sqr(sta[i], sta[i + 1], sta[j])
                t2 = dot(sta[i + 1], sta[r], sta[i]) + dot(sta[i + 1], sta[l], sta[i])
                t3 = dot(sta[i + 1], sta[i + 1], sta[i])
                ans = min(ans, t1 * t2 / t3)
        ```

## Practice Problems

-   [POJ 3608. Bridge Across Islands](http://poj.org/problem?id=3608)
-   [2011 ACM-ICPC World Finals, Problem K. Trash Removal](https://codeforces.com/gym/101175)
-   [ICPC WF Moscow Invitational Contest - Online Mirror, Problem F. Framing Pictures](https://codeforces.com/contest/1578/problem/F)

## References and Notes

[^ref1]: Toussaint, Godfried T. (1983). "Solving geometric problems with the rotating calipers". Proc. MELECON '83, Athens. CiteSeerX 10.1.1.155.5671

-   <https://en.wikipedia.org/wiki/Rotating_calipers>

-   <http://www-cgrl.cs.mcgill.ca/~godfried/research/calipers.html>

-   Shamos, Michael (1978). "Computational Geometry" (PDF). Yale University. pp. 76–81.
