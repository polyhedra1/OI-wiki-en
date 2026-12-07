author: hyp1231, 383494

## Introduction

Inversion transformation is suitable for problems involving tangency relationships between multiple circles and/or lines. By utilizing the properties of inversion transformation and solving the problem in the inverted space, calculations can be significantly simplified.

## Definition

Given an inversion center $O$ and an inversion radius $R$, if a point $P$ and a point $P'$ on the plane satisfy:

- Point $P'$ lies on the ray $\overrightarrow{OP}$
- $|OP| \cdot |OP'| = R^2$

then point $P$ and point $P'$ are called inverse points of each other.

## Explanation

The following figure illustrates the inversion of a point $P$ on the plane:

![Inv1](./images/inverse-1.svg)

## Properties

1. The inverse of a point outside circle $O$ lies inside circle $O$, and vice versa. The inverse of any point on circle $O$ is itself.

2. The inverse of a circle $A$ not passing through point $O$ is also a circle not passing through point $O$.

    ![Inv2](./images/inverse-2.svg)

    - Let the radius of circle $A$ be $r_1$, and the radius of its inverse circle $B$ be $r_2$. Then we have:

        $$
        r_2 = \frac{1}{2}\left(\frac{1}{|OA| - r_1} - \frac{1}{|OA| + r_1}\right) R^2
        $$

    ???+ note "Proof"
        ![Inv3](./images/inverse-3.svg)
        
        According to the definition of inversion transformation:
        
        $$
        \begin{aligned}
        |OC|\cdot|OC'| &= (|OA|+r_1)\cdot(|OB|-r_2) = R^2 \\
        |OD|\cdot|OD'| &= (|OA|-r_1)\cdot(|OB|+r_2) = R^2
        \end{aligned}
        $$
        
        Eliminate $|OB|$ and solve the equation.

    - Let the coordinates of point $O$ be $(x_0, y_0)$, the coordinates of point $A$ be $(x_1, y_1)$, and the coordinates of point $B$ be $(x_2, y_2)$. Then we have:

        $$
        \begin{aligned}
        x_2 &= x_0 + \frac{|OB|}{|OA|} (x_1 - x_0) \\
        y_2 &= y_0 + \frac{|OB|}{|OA|} (y_1 - y_0)
        \end{aligned}
        $$

        where $|OB|$ can be computed during the process of finding $r_2$ above.

3. The inverse of a circle $A$ passing through point $O$ is a straight line not passing through point $O$. This is because a point on circle $A$ infinitely close to point $O$ has its inverse point infinitely far away from point $O$.

    ![Inv4](./images/inverse-4.svg)

4. If two figures are tangent and there is a point of tangency other than point $O$, their inverse figures are also tangent.

## Example Problems

### [ICPC 2013 Hangzhou Regional: Problem of Apollonius](https://acm.hdu.edu.cn/showproblem.php?pid=4773)

#### Problem Statement

Find all circles that pass through a given point outside two circles and are tangent to both circles.

#### Solution

First, consider an analytic geometry approach, which seems extremely difficult to solve.

Consider performing an inversion centered at the required point (with an arbitrary inversion radius). The inverse figure of the target circle becomes a straight line (by Property 3), which is tangent to the inverse figures of the two given circles (by Property 2, Property 4).

Thus, after the inversion transformation, the problem transforms into: find all common tangent lines of the two circles.

After finding the common tangent lines, invert them back to the original plane.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdio>
    #include <cstring>
    #include <iostream>
    #include <vector>
    using namespace std;
    
    constexpr double EPS = 1e-8;   // Precision coefficient
    const double PI = acos(-1.0);  // π
    constexpr int N = 4;
    
    // Point definition
    struct Point {
      double x, y;
    
      Point(double x = 0, double y = 0) : x(x), y(y) {}
    
      bool operator<(Point A) const { return x == A.x ? y < A.y : x < A.x; }
    };
    
    // Vector definition
    using Vector = Point;
    
    // Vector addition
    Vector operator+(Vector A, Vector B) { return Vector(A.x + B.x, A.y + B.y); }
    
    // Vector subtraction
    Vector operator-(Vector A, Vector B) { return Vector(A.x - B.x, A.y - B.y); }
    
    // Scalar multiplication of vector
    Vector operator*(Vector A, double p) { return Vector(A.x * p, A.y * p); }
    
    // Scalar division of vector
    Vector operator/(Vector A, double p) { return Vector(A.x / p, A.y / p); }
    
    // Relation with zero
    int dcmp(double x) {
      if (fabs(x) < EPS) return 0;
      return x < 0 ? -1 : 1;
    }
    
    // Vector dot product
    double Dot(Vector A, Vector B) { return A.x * B.x + A.y * B.y; }
    
    // Vector length
    double Length(Vector A) { return sqrt(Dot(A, A)); }
    
    // Vector cross product
    double Cross(Vector A, Vector B) { return A.x * B.y - A.y * B.x; }
    
    // Projection of a point on a line
    Point GetLineProjection(Point P, Point A, Point B) {
      Vector v = B - A;
      return A + v * (Dot(v, P - A) / Dot(v, v));
    }
    
    // Circle
    struct Circle {
      Point c;
      double r;
    
      Circle() : c(Point(0, 0)), r(0) {}
    
      Circle(Point c, double r = 0) : c(c), r(r) {}
    
      // Return point coordinates given polar angle
      Point point(double a) { return Point(c.x + cos(a) * r, c.y + sin(a) * r); }
    };
    
    // Common tangents of two circles. Returns number of tangents, -1 means infinitely many
    // a[i] and b[i] are tangent points on circle A and circle B respectively for the i-th tangent
    int getTangents(Circle A, Circle B, Point* a, Point* b) {
      int cnt = 0;
      if (A.r < B.r) {
        swap(A, B);
        swap(a, b);
      }
      double d2 =
          (A.c.x - B.c.x) * (A.c.x - B.c.x) + (A.c.y - B.c.y) * (A.c.y - B.c.y);
      double rdiff = A.r - B.r;
      double rsum = A.r + B.r;
      if (dcmp(d2 - rdiff * rdiff) < 0) return 0;  // Contained within
    
      double base = atan2(B.c.y - A.c.y, B.c.x - A.c.x);
      if (dcmp(d2) == 0 && dcmp(A.r - B.r) == 0) return -1;  // Infinitely many tangents
      if (dcmp(d2 - rdiff * rdiff) == 0) {  // Inner tangent, one tangent
        a[cnt] = A.point(base);
        b[cnt] = B.point(base);
        ++cnt;
        return 1;
      }
      // Has external common tangents
      double ang = acos(rdiff / sqrt(d2));
      a[cnt] = A.point(base + ang);
      b[cnt] = B.point(base + ang);
      ++cnt;
      a[cnt] = A.point(base - ang);
      b[cnt] = B.point(base - ang);
      ++cnt;
      if (dcmp(d2 - rsum * rsum) == 0) {  // One internal common tangent
        a[cnt] = A.point(base);
        b[cnt] = B.point(PI + base);
        ++cnt;
      } else if (dcmp(d2 - rsum * rsum) > 0) {  // Two internal common tangents
        double ang = acos(rsum / sqrt(d2));
        a[cnt] = A.point(base + ang);
        b[cnt] = B.point(PI + base + ang);
        ++cnt;
        a[cnt] = A.point(base - ang);
        b[cnt] = B.point(PI + base - ang);
        ++cnt;
      }
      return cnt;
    }
    
    // Given point O outside circle A, find inverse circle B with inversion radius R
    Circle Inversion_C2C(Point O, double R, Circle A) {
      double OA = Length(A.c - O);
      double RB = 0.5 * ((1 / (OA - A.r)) - (1 / (OA + A.r))) * R * R;
      double OB = OA * RB / A.r;
      double Bx = O.x + (A.c.x - O.x) * OB / OA;
      double By = O.y + (A.c.y - O.y) * OB / OA;
      return Circle(Point(Bx, By), RB);
    }
    
    // Inversion of a line into circle B passing through O, with inversion radius R
    Circle Inversion_L2C(Point O, double R, Point A, Vector v) {
      Point P = GetLineProjection(O, A, A + v);
      double d = Length(O - P);
      double RB = R * R / (2 * d);
      Vector VB = (P - O) / d * RB;
      return Circle(O + VB, RB);
    }
    
    // Return true if points A and B are on the same side of the line
    bool theSameSideOfLine(Point A, Point B, Point S, Vector v) {
      return dcmp(Cross(A - S, v)) * dcmp(Cross(B - S, v)) > 0;
    }
    
    int main() {
      int T;
      scanf("%d", &T);
      while (T--) {
        Circle A, B;
        Point P;
        scanf("%lf%lf%lf", &A.c.x, &A.c.y, &A.r);
        scanf("%lf%lf%lf", &B.c.x, &B.c.y, &B.r);
        scanf("%lf%lf", &P.x, &P.y);
        Circle NA = Inversion_C2C(P, 10, A);
        Circle NB = Inversion_C2C(P, 10, B);
        Point LA[N], LB[N];
        Circle ansC[N];
        int q = getTangents(NA, NB, LA, LB), ans = 0;
        for (int i = 0; i < q; ++i)
          if (theSameSideOfLine(NA.c, NB.c, LA[i], LB[i] - LA[i])) {
            if (!theSameSideOfLine(P, NA.c, LA[i], LB[i] - LA[i])) continue;
            ansC[ans++] = Inversion_L2C(P, 10, LA[i], LB[i] - LA[i]);
          }
        printf("%d\n", ans);
        for (int i = 0; i < ans; ++i) {
          printf("%.8f %.8f %.8f\n", ansC[i].c.x, ansC[i].c.y, ansC[i].r);
        }
      }
    
      return 0;
    }
    ```

## Practice Problems

[ICPC 2017 Nanning Regional Online Contest: Finding the Radius for an Inserted Circle](https://vjudge.net/problem/%E8%AE%A1%E8%92%9C%E5%AE%A2-A1283)

[CCPC 2017 Online Contest: The Designer](https://acm.hdu.edu.cn/showproblem.php?pid=6158)

## References and Further Reading

-   [Inversive geometry - Wikipedia](https://en.wikipedia.org/wiki/Inversive_geometry)

-   [Circle Inversion Transformation - ACdreamers's Blog](https://blog.csdn.net/acdreamers/article/details/16966369)
