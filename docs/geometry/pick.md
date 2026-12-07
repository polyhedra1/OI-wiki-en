## Pick's Theorem

Pick's theorem: Given a simple polygon whose vertices are all lattice points, Pick's theorem relates its area ${\displaystyle A}$ to the number of interior lattice points ${\displaystyle i}$ and boundary lattice points ${\displaystyle b}$: ${\displaystyle A=i+{\frac {b}{2}}-1}$.

For the detailed proof, see [Pick's theorem](https://en.wikipedia.org/wiki/Pick%27s_theorem).

It has the following generalizations:

-   Taking the area of the lattice unit cell as 1, Pick's theorem still holds for parallelogram lattices. When applied to arbitrary triangular lattices, Pick's theorem becomes ${\displaystyle A=2 \times i+b-2}$.
-   For non-simple polygons ${\displaystyle P}$, Pick's theorem takes the form ${\displaystyle A=i+{\frac {b}{2}}-\chi (P)}$, where ${\displaystyle \chi (P)}$ represents the **Euler characteristic** of ${\displaystyle P}$.
-   Higher-dimensional generalization: Ehrhart polynomials.
-   Pick's theorem is equivalent to **Euler's formula** (${\displaystyle V-E+F=2}$).

## An Example Problem ([POJ 1265](http://poj.org/problem?id=1265))

### Problem Description

In a Cartesian coordinate system, a robot starts from an arbitrary point and makes $n$ moves. Each move shifts the position rightward by $\textit{dx}$ and upward by $\textit{dy}$, eventually forming a closed simple polygon on the plane. Find the number of boundary points, the number of interior points, and the area of the polygon.

### Solution

This problem actually utilizes the following three concepts:

-   For a line segment with integer endpoints, if both $\textit{dx}$ and $\textit{dy}$ are non-zero, the number of lattice points it passes through is $\gcd(\textit{dx}, \textit{dy}) + 1$. Of course, when considering an entire polygon, the endpoints shared between adjacent edges will already be counted by the previous edge, so we do not need to double-count them. Thus, the number of unique points contributed by a single edge is $\gcd(\textit{dx}, \textit{dy})$, where $\textit{dx}$ and $\textit{dy}$ are the absolute differences between the x-coordinates and y-coordinates of the endpoints, respectively. If either $\textit{dx}$ or $\textit{dy}$ is $0$, the number of points covered is simply $\textit{dy}$ **or** $\textit{dx}$ (whichever is non-zero).
-   Pick's theorem: The area of a simple polygon on the plane with integer vertices = (Number of boundary points) / 2 + (Number of interior points) - 1.
-   The area of a simple polygon is equal to the absolute value of one-half of the sum of the cross products of vectors formed by consecutive pairs of vertices with the origin (this can also be derived via definite integrals). When the vertices are given in clockwise order, this sum will be negative.

??? note "Reference Code"
    ```cpp
    #include <cmath>
    #include <iomanip>
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 110;

    struct node {
      int x, y;
    } p[MAXN];

    // Find the greatest common divisor
    int gcd(int x, int y) { return y == 0 ? x : gcd(y, x % y); }

    // Find the region
    int area(int a, int b) { return p[a].x * p[b].y - p[a].y * p[b].x; }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int t, ncase = 1;
      cin >> t;
      while (t--) {
        int n, dx, dy, x, y, num = 0, sum = 0;
        cin >> n;
        p[0].x = 0, p[0].y = 0;
        for (int i = 1; i <= n; i++) {
          cin >> x >> y;
          p[i].x = x + p[i - 1].x, p[i].y = y + p[i - 1].y;
          dx = x, dy = y;
          if (x < 0) dx = -x;
          if (y < 0) dy = -y;
          num += gcd(dx, dy);
          sum += area(i - 1, i);
        }
        if (sum < 0) sum = -sum;
        cout << fixed << setprecision(1);
        cout << "Scenario #" << ncase++ << ":\n";
        cout << ((sum - num + 2) >> 1) << ' ' << num << ' ' << sum * 0.5 << "\n\n";
      }
      return 0;
    }
    ```
