author: wjy-yy, Ir1d, Xeonacid

## Definition

### Half-Plane

A straight line and one side of the line. A half-plane is a point set, specifically the point set formed by a straight line and one of its sides. When the line itself is included, it is called a closed half-plane; when the line is not included, it is called an open half-plane.

Its analytical representation is generally $Ax+By+C\ge 0$.

In computational geometry, it is represented by vectors, where the entire problem uniformly defines the left or right side of the vector as the half-plane.

![Half-Plane](./images/hpi1.svg)

### Half-Plane Intersection

The half-plane intersection refers to the intersection of multiple half-planes. Since half-planes are point sets, the intersection of point sets is still a point set, enclosing a region in a Cartesian coordinate system.

This is very similar to standard linear programming problems, where the resulting half-plane intersection acts as the feasible region in linear programming. In general cases, the half-plane intersection is bounded, and problems involving area calculations are frequently tested.

It can be understood as the intersection of the right sides of each vector in a set of vectors, or the solution to the following system of equations:

$$
\begin{cases}
A_1x+B_1y+C_1\ge 0\\
A_2x+B_2y+C_2\ge 0\\
\cdots
\end{cases}
$$

### Kernel of a Polygon

If a set of points has the property that the line segment connecting any point in the set to any point on the polygon has no other intersection points with the polygon, then this point set is called the kernel of the polygon.

Viewing each edge of the polygon as a directed vector connected end-to-end, the half-plane intersection of these vectors oriented toward the interior of the polygon is the kernel of the polygon.

## Algorithm - S&I Algorithm

### Polar Angle Sorting

C has a library function called `atan2(double y,double x)`, which returns $\theta\in (-\pi,\pi]$, where $\theta =\arctan \frac{y}{x}$.

Using the vectors as independent variables directly, call this function and sort them using the return value as the key to obtain a new set of edges (vectors).

During sorting, if collinear vectors (with the same direction) are encountered, keep the one closer to the feasible region. For example, if two vectors have the same polar angle and we want the left half-plane of the vector, we only need to keep the vector on the left. The determination method is to take the start point or end point of one vector and compare it with the other to check whether it lies on the left or the right.

### Maintaining a Monotonic Queue

Since the half-plane intersection forms a convex polygon, we need to maintain a convex hull. Because newly added elements can only affect the first-added or last-added edges (while the convex hull remains connected), we only need to remove elements from the front and back of the queue, which requires a monotonic queue.

We iterate through the sorted vectors while maintaining an additional intersection point array. When the monotonic queue contains at least $2$ elements, intersection points are generated between them.

For the current vector, if the previous intersection point lies on the **opposite side** of the half-plane represented by this vector, then the previous edge becomes redundant.

![Monotonic Queue](./images/hpi2.svg)

As shown in the figure above, assume we take the left half-plane of the vectors. After polar angle sorting, the traversal order should be $\vec a\to\vec b\to\vec c$. When $\vec a$ and $\vec b$ are pushed into the queue, a point $D$ is generated in the intersection point array (the intersection point array stores the intersection of the vector at the same index in the queue with the preceding vector).

Next, when we iterate to $\vec c$, we find that $D$ lies on the right side of $\vec c$. Because **the polar angle of the vector that generated** $D$ **must be smaller than** $\vec c$, the vector that generated $D$ (i.e., $\vec b$) no longer has any effect on the half-plane intersection.

There is another possibility: near the end, newly added vectors may affect elements starting from the front of the queue.

![Effect of the Queue Front](./images/hpi7.svg)

Again, assume we take the left half-plane of the vectors. After adding vector $\vec f$, the first intersection point $G$ lies on the right side of $\vec f$. By inverting the judgment criteria above, we know that vector $\vec a$, which is at the **front** of the queue, should be removed.

Finally, use the front vector of the queue to eliminate redundant vectors at the back of the queue. This is because the front vector is constrained by the subsequent ones, while the back vector is not. At this point, they form a closed loop, allowing the front vector to constrain the back vector.

### Obtaining the Half-Plane Intersection

If the half-plane intersection is a convex $n$-gon, we will obtain $n$ points in the intersection point array at the end. Connecting them end-to-end gives an $n$-gon with a uniform orientation (clockwise or counter-clockwise).

At this point, triangulation can be used to calculate the area (calculating the area is the most basic examination method).

Occasionally, situations may occur where the half-plane intersection does not exist or has an area of $0$; pay attention to boundary conditions.

### Precautions

When a vector appears that can pop all points out of the queue (i.e., all points in the queue lie to the right of this vector), we **must** process the back of the queue first, and then process the front. Therefore, in the loop, we first execute the `--r;` part, and then execute the `++l;` part, to avoid errors. The reason is as follows.

![](./images/hpi4.svg)

Normally, when we add an edge (vector $\vec w$) to the back of the queue (where the queue order is $\left\{\vec{u},\vec{v}\right\}$), it generates an intersection point $N$, narrowing the range behind $\vec{v}$.

![](./images/hpi5.svg)

However, not every operation is standard, so there may be situations where point $M$ is "squeezed out".

![](./images/hpi6.svg)

If vector $\vec a$ appears such that $M$ lies to the right of $\vec a$, then $M$ must be popped out of the queue. If we were to enumerate `++l` from the front of the queue at this moment, it would obviously expand the range. In reality, point $M$ is jointly formed by $\vec u$ and $\vec v$, so we need to consider whether $\vec u$ or $\vec v$ affects the current process. After polar angle sorting, vectors are arranged counter-clockwise, so the influence of $\vec v$ is greater.

As shown in the figure above, if $M$ is confirmed to lie on the right side of $\vec a$, then the influence of $\vec v$ will definitely not contribute anything to the answer of the half-plane intersection.

The reason for excluding the front of the queue is that **the restriction of the current vector is greater than that of the front vector**, and this condition assumes there are more than two line segments (vectors) in the queue; otherwise, the above situation will occur.

Therefore, you must always eliminate from the back first and then from the front.

???+ note "Code - Comparison Part"
    ```cpp
    friend bool operator<(seg x, seg y) {
      db t1 = atan2((x.b - x.a).y, (x.b - x.a).x);
      db t2 = atan2((y.b - y.a).y, (y.b - y.a).x);  // Calculate polar angle
      if (fabs(t1 - t2) > eps)                      // If polar angles are not equal
        return t1 < t2;
      return (y.a - x.a) * (y.b - x.a) >
             eps;  // Determine which side of vector y vector x is on, putting the leftmost one first
    }
    ```

???+ note "Code - Incremental Part"
    ```cpp
    // pnt its(seg a,seg b) represents finding the intersection of segments a and b
    // s[] is the array of vectors sorted by polar angle
    // q[] is the vector queue
    // t[i] is the intersection of q[i-1] and q[i]
    // [Coding Style] Queue range is (l,r]
    // Finding the half-plane to the left of the vector
    int l = 0, r = 0;
    for (int i = 1; i <= n; ++i)
      if (s[i] != s[i - 1]) {
        // Note to check the queue tail first
        while (r - l > 1 && (s[i].b - t[r]) * (s[i].a - t[r]) >
                                eps)  // Pop the queue tail if the previous intersection is to the right of the vector
          --r;
        while (r - l > 1 && (s[i].b - t[l + 2]) * (s[i].a - t[l + 2]) >
                                eps)  // Pop the queue head if the first intersection is to the right of the vector
          ++l;
        q[++r] = s[i];
        if (r - l > 1) t[r] = its(q[r], q[r - 1]);  // Calculate new intersection
      }
    while (r - l > 1 &&
           (q[l + 1].b - t[r]) * (q[l + 1].a - t[r]) > eps)  // Note to remove redundant elements
      --r;
    t[r + 1] = its(q[l + 1], q[r]);  // Calculate the new intersection again
    ++r;
    // Note that r cannot be incremented inside t here...
    ```

## Practice Problems

[POJ 2451 Uyuw's Concert](http://poj.org/problem?id=2451) Pay attention to boundary conditions

[POJ 1279 Art Gallery](http://poj.org/problem?id=1279) Find the kernel of a polygon

[CQOI 2006 Convex Polygon](https://www.luogu.com.cn/problem/P4196)
