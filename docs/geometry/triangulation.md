author: xehoth

In geometry, triangulation refers to the subdivision of a geometric object into simplices, and by extension, the subdivision of high-dimensional geometric objects into simplices.
For a given set of points, there are many possible triangulations, such as:

![Three Types of Triangulation](./images/triangulation-0.svg)

This article introduces two-dimensional Delaunay Triangulation (DT for short) and its divide-and-conquer construction algorithm.

## Delaunay Triangulation

### Definition

In mathematics and computational geometry, for a given set of discrete points $P$ in the plane, its Delaunay Triangulation $\text{DT}(P)$ satisfies:

1.  Empty Circumcircle Property: $\text{DT}(P)$ is **unique** (assuming no four points are cocircular). In $\text{DT}(P)$, the circumcircle of **any** triangle contains no other points from the point set.
2.  Maximization of Minimum Angles: Among all possible triangulations of the point set $P$, the $\text{DT}(P)$ maximizes the minimum angle of all triangles. In this sense, $\text{DT}(P)$ is the **closest to regular** triangulation. Specifically, if the diagonal of a convex quadrilateral formed by two adjacent triangles is swapped, the minimum angle of the two triangles will not increase.

![A Delaunay Triangulation Showing Circumcircles](./images/triangulation-1.svg)

### Properties

1.  Closeness: Triangles are formed by the closest triples of points, and all segments (triangle edges) do not intersect.
2.  Uniqueness: Regardless of where in the region construction begins, the same result is ultimately obtained (no four points in the set are cocircular).
3.  Optimality: If the diagonal of a convex quadrilateral formed by any two adjacent triangles can be swapped, the minimum of the six interior angles of the two triangles will not increase.
4.  Regularity: If the minimum angles of all triangles in a triangulation are sorted in ascending order, the Delaunay Triangulation yields the lexicographically largest sequence.
5.  Locality: Adding, deleting, or moving a single vertex only affects its neighboring triangles.
6.  Convex Hull Boundary: The outermost boundary of the triangulation forms a convex hull.

## Divide-and-Conquer Algorithm for DT Construction

There are multiple algorithms to construct a DT. Below we introduce the divide-and-conquer algorithm with a time complexity of $O(n \log n)$.

The first step of the divide-and-conquer DT construction is to sort the given point set in **ascending** order of their $x$-coordinates, breaking ties by ascending order of their $y$-coordinates, and removing duplicate points. The sorted point set of size $10$ is shown below.

![Sorted Point Set of Size 10](./images/triangulation-2.svg)

If there are fewer than $2$ points, no edges need to be connected. Otherwise, the sorted point set is recursively split into two halves from the middle until the size of the sub-point set is $2$ or $3$. Two points are connected by a single edge, three non-collinear points form a triangle, and three collinear points only connect the two pairs of adjacent points after sorting.

![Divide into Point Sets of Size 2 or 3](./images/triangulation-3.svg)

Then, during the backtracking phase of divide and conquer, the triangulations of the left and right sub-point sets are merged. The edges after merging are classified into LL-edges (edges entirely within the left sub-point set), RR-edges (edges entirely within the right sub-point set), and LR-edges (edges connecting the left and right sub-point sets), represented in gray, red, and blue respectively in the figure below. To maintain the Delaunay property, some LL-edges and RR-edges **may** be deleted during the merge, but **no** new edges of these two types will be added.

![Three Types of Edges After Merging](./images/triangulation-4.svg)

The first step in merging the left and right triangulations is to find the lower common tangent of the two convex hulls and insert the corresponding base LR-edge. During the divide and conquer, the boundary edges of the left and right convex hulls are returned, starting from the rightmost end of the left convex hull and the leftmost end of the right convex hull, moving along the convex hull boundaries until all points lie to the left of (or on) the directed line from the left endpoint to the right endpoint.

![Merging Left and Right Triangulations](./images/triangulation-5.svg)

Next, we need to determine the next LR-edge **immediately above** the base LR-edge. For instance, considering the right point set, the potential endpoints (right endpoints) for the next LR-edge are the other endpoints of the RR-edges connected to the right endpoint of the base LR-edge (points $6, 7, 9$), while the left endpoint remains point $2$.

![Next LR-edge](./images/triangulation-6.svg)

Taking the right endpoint as an example, starting from the ray pointing to the left endpoint of the base LR-edge, we examine the RR-edges connected to the right endpoint in clockwise order:

1.  Only endpoints strictly above the base LR-edge are valid candidates, meaning the point lies to the left of the directed line from the base's left endpoint to its right endpoint. The corresponding clockwise angle must be within $(0^\circ, 180^\circ)$.
2.  Let the current candidate point be $c$, and its immediate next neighbor in the same direction be $d$. If $d$ lies strictly within the circumcircle formed by $c$ and the two endpoints of the base LR-edge, then the RR-edge leading to $c$ is deleted, and we continue checking the edge leading to $d$.
3.  Otherwise, keep the current candidate point and stop checking on this side. Since this side is already a Delaunay triangulation, we only need to compare adjacent candidate edges in the winding order.

![Checking Valid Candidate Points](./images/triangulation-7.svg)

As shown above, points $6, 7,$ and $9$ are checked in order. The green circle corresponding to point $6$ contains the next neighbor $7$, so the RR-edge leading to $6$ is deleted; the purple circle corresponding to point $7$ does not contain the next neighbor $9$, so $7$ is kept as the right candidate. It then needs to be compared with the left candidate to determine the next LR-edge.

For the left point set, starting from the ray pointing to the right endpoint of the base LR-edge, we perform a mirrored process in counterclockwise winding order.

![Checking Valid Candidate Points on the Left](./images/triangulation-8.svg)

When neither side has a valid candidate point, the current base LR-edge is the upper common tangent, and the merge is complete. If only one side has a valid candidate point, it is connected to the other endpoint of the base LR-edge to form a new LR-edge.

When both sides have valid candidate points, if the right candidate point lies strictly within the circumcircle determined by the left candidate point and the two endpoints of the base, the right candidate point is chosen; otherwise, the left candidate point is chosen. Connect the chosen candidate point with the opposite endpoint of the base to obtain the new LR-edge. If four points are cocircular, either can be chosen.

![Next LR-edge](./images/triangulation-9.svg)

Once this LR-edge is added, it is treated as the new base LR-edge, and the above steps are repeated to add the next one until the merge is complete.

![Merge](./images/triangulation-10.svg)

### Implementation

If an unordered adjacency list is used to store edges and all incident edges of both endpoints are scanned every time an LR-edge is added, the time complexity will be $O(n^2)$, because a single endpoint may consecutively form multiple LR-edges, causing the adjacency list to be repeatedly scanned.

The reference implementation uses the Quad-edge[^quad-edge] structure to maintain the winding order of edges. Each undirected edge is recorded as four directed edges, where two represent the two directions in the original graph and the other two represent the dual graph. A group of four records is stored contiguously, so by simply maintaining the origin of each directed edge and the next counterclockwise edge with the same origin, the following operations can be implemented in $O(1)$ time:

| Operation       | Meaning                                                      |
| --------------- | ------------------------------------------------------------ |
| `rev(e)`        | Reversed directed edge                                       |
| `onext(e)`      | Next counterclockwise edge with the same origin              |
| `oprev(e)`      | Previous counterclockwise edge with the same origin          |
| `lnext(e)`      | Advance one edge along the left face boundary                |
| `onext(rev(e))` | Move backward one edge along the right face boundary         |

`splice(a, b)` simultaneously modifies the winding relationships of the original and dual graphs, used to splice or split the cycles to which two edges belong. `connect(a, b)` connects the endpoint of `a` and the origin of `b` within the same face. When deleting an edge, its two directed components are removed from their respective cycles. These topological operations only modify a constant number of records; the reference implementation uses a dynamic array to allocate and recycle edges with an amortized time of $O(1)$.

In the code, the direction of `base` goes from the right point set to the left point set, so points "above" the base LR-edge in the diagrams lie to the right of the directed edge `base`. The left candidate edge is `onext(rev(base))`, and the right candidate edge is `oprev(base)`. After deleting a candidate edge, we simply continue moving forward along the winding order of that side.

??? note "Reference Implementation"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <limits>
    #include <utility>
    #include <vector>

    using data_t = double;

    struct Point {
      data_t x, y;
      int id;
    };

    class Delaunay {
      // Each undirected edge consists of four slots
      // Even slots represent the two directions in the original graph, odd slots represent the dual edges
      // All connections store indices to avoid iterator invalidation
      struct Edge {
        int origin, next;
      };

      std::vector<Point> p;
      std::vector<Edge> edges;
      std::vector<int> free_edges;

      // Use relative tolerance to approximately determine sign
      static int sign(data_t value, data_t scale) {
        const data_t tolerance =
            16 * std::numeric_limits<data_t>::epsilon() * scale;
        return (value > tolerance) - (value < -tolerance);
      }

      static int cross(const Point& a, const Point& b, const Point& c) {
        data_t u = (b.x - a.x) * (c.y - a.y);
        data_t v = (b.y - a.y) * (c.x - a.x);
        return sign(u - v, std::abs(u) + std::abs(v));
      }

      // Determine if d is inside the circumcircle when a, b, c are arranged counterclockwise
      static bool in_circle(const Point& a, const Point& b, const Point& c,
                            const Point& d) {
        data_t ax = a.x - d.x, ay = a.y - d.y;
        data_t bx = b.x - d.x, by = b.y - d.y;
        data_t cx = c.x - d.x, cy = c.y - d.y;
        data_t a2 = ax * ax + ay * ay, b2 = bx * bx + by * by,
               c2 = cx * cx + cy * cy;
        data_t bc1 = bx * cy, bc2 = by * cx;
        data_t ca1 = cx * ay, ca2 = cy * ax;
        data_t ab1 = ax * by, ab2 = ay * bx;
        data_t det = a2 * (bc1 - bc2) + b2 * (ca1 - ca2) + c2 * (ab1 - ab2);
        // Accumulate absolute values before subtraction to avoid underestimating rounding error after cancellation
        data_t scale = a2 * (std::abs(bc1) + std::abs(bc2)) +
                       b2 * (std::abs(ca1) + std::abs(ca2)) +
                       c2 * (std::abs(ab1) + std::abs(ab2));
        return sign(det, scale) > 0;
      }

      static int rot(int e) { return (e & ~3) | ((e + 1) & 3); }

      static int rev(int e) { return e ^ 2; }

      int org(int e) const { return edges[e].origin; }

      int dest(int e) const { return org(rev(e)); }

      // Edges with the same start point form a circularly linked list in counterclockwise order
      int onext(int e) const { return edges[e].next; }

      int oprev(int e) const { return rot(onext(rot(e))); }

      // Move forward one edge along the left face boundary of e
      int lnext(int e) const { return rot(onext(rev(rot(e)))); }

      bool left_of(int v, int e) const {
        return cross(p[org(e)], p[dest(e)], p[v]) > 0;
      }

      bool right_of(int v, int e) const {
        return cross(p[org(e)], p[dest(e)], p[v]) < 0;
      }

      int make_edge(int u, int v) {
        int e;
        if (free_edges.empty()) {
          e = (int)edges.size();
          edges.resize(edges.size() + 4);
        } else {
          e = free_edges.back();
          free_edges.pop_back();
        }
        edges[e] = {u, e};
        edges[e + 1] = {-1, e + 3};
        edges[e + 2] = {v, e + 2};
        edges[e + 3] = {-1, e + 1};
        return e;
      }

      // Swap the successors of two edges while updating the dual graph connections
      void splice(int a, int b) {
        int alpha = rot(onext(a)), beta = rot(onext(b));
        std::swap(edges[a].next, edges[b].next);
        std::swap(edges[alpha].next, edges[beta].next);
      }

      void delete_edge(int e) {
        splice(e, oprev(e));
        splice(rev(e), oprev(rev(e)));
        e &= ~3;
        edges[e].origin = edges[e + 2].origin = -1;
        free_edges.push_back(e);
      }

      // Add an edge from the end of a to the start of b
      int connect(int a, int b) {
        int e = make_edge(dest(a), org(b));
        splice(e, lnext(a));
        splice(rev(e), b);
        return e;
      }

      // Return the convex hull edges starting from the leftmost and rightmost vertices, with the external face on the right and left respectively
      // Intervals use [l, r), recursion only handles cases with at least two points
      std::pair<int, int> divide(int l, int r) {
        if (r - l == 2) {
          int a = make_edge(l, l + 1);
          return {a, rev(a)};
        }
        if (r - l == 3) {
          int a = make_edge(l, l + 1), b = make_edge(l + 1, l + 2);
          splice(rev(a), b);
          int turn = cross(p[l], p[l + 1], p[l + 2]);
          if (turn == 0) return {a, rev(b)};  // When collinear, only keep connections between adjacent points
          int c = connect(b, a);
          if (turn > 0) return {a, rev(b)};
          return {rev(c), c};
        }

        int m = l + (r - l) / 2;
        auto left = divide(l, m), right = divide(m, r);
        int ldo = left.first, ldi = left.second;
        int rdi = right.first, rdo = right.second;
        // Starting from the convex hull edges returned by recursion, search along the hull for the lower common tangent
        while (true) {
          if (left_of(org(rdi), ldi)) {
            ldi = lnext(ldi);
          } else if (right_of(org(ldi), rdi)) {
            rdi = onext(rev(rdi));
          } else {
            break;
          }
        }
        int base = connect(rev(rdi), ldi);  // base points from right to left
        if (org(ldi) == org(ldo)) ldo = rev(base);
        if (org(rdi) == org(rdo)) rdo = base;

        while (true) {
          // Candidate edges come from an ordered circular adjacency list; only need to visit the predecessor or successor of the current edge
          int lcand = onext(rev(base));
          if (right_of(dest(lcand), base)) {
            while (in_circle(p[dest(base)], p[org(base)], p[dest(lcand)],
                             p[dest(onext(lcand))])) {
              int next = onext(lcand);
              delete_edge(lcand);
              lcand = next;
            }
          }
          int rcand = oprev(base);
          if (right_of(dest(rcand), base)) {
            while (in_circle(p[dest(base)], p[org(base)], p[dest(rcand)],
                             p[dest(oprev(rcand))])) {
              int prev = oprev(rcand);
              delete_edge(rcand);
              rcand = prev;
            }
          }
          bool lvalid = right_of(dest(lcand), base);
          bool rvalid = right_of(dest(rcand), base);
          if (!lvalid && !rvalid) break;  // Reached the upper common tangent
          if (!lvalid || (rvalid && in_circle(p[dest(lcand)], p[org(lcand)],
                                              p[org(rcand)], p[dest(rcand)]))) {
            base = connect(rcand, rev(base));
          } else {
            base = connect(rev(base), rev(lcand));
          }
        }
        return {ldo, rdo};
      }

     public:
      // Requires points to be distinct and IDs to be unique
      void init(std::vector<Point> points) {
        p = std::move(points);
        edges.clear();
        free_edges.clear();
        std::sort(p.begin(), p.end(), [](const Point& a, const Point& b) {
          return a.x < b.x || (a.x == b.x && a.y < b.y);
        });
        if (p.size() >= 2) divide(0, (int)p.size());
      }

      // Each undirected edge is returned only once, with endpoint numbers being the original input IDs
      std::vector<std::pair<int, int>> getEdge() const {
        std::vector<std::pair<int, int>> result;
        for (int e = 0; e < (int)edges.size(); e += 4) {
          if (org(e) != -1) result.emplace_back(p[org(e)].id, p[dest(e)].id);
        }
        return result;
      }
    };
    ```

### Complexity

Suppose a merge involves $k$ points. When finding the lower common tangent, each movement advances along the boundary of the convex hull on one side, totaling $O(k)$ steps. When selecting candidate points, each continued check is accompanied by the deletion of an LL-edge or RR-edge, and there are only $O(k)$ edges total in both sub-triangulations. Aside from these deletions, the main loop of each merge performs only a constant number of evaluations and adds one LR-edge; newly added LR-edges are not deleted during the current merge, and their number is also $O(k)$. Therefore, the total time for a single merge is $O(k)$.

The initial sorting takes $O(n \log n)$, and the recursion satisfies $T(n)=T(\lfloor n/2 \rfloor)+T(\lceil n/2 \rceil)+O(n)$, yielding a total time complexity of $O(n \log n)$. The number of edges preserved at any given moment is $O(n)$, and the code recycles the storage locations of deleted edges to avoid retaining all historical edges, so the space complexity is $O(n)$.

## Voronoi Diagram

Given $n \ge 1$ distinct seed points in the plane, the Voronoi region corresponding to each seed point consists of all points whose distance to that seed is no greater than their distance to any other seed. These regions are potentially unbounded convex regions that intersect only at their boundaries and collectively cover the entire plane; the common boundary of adjacent regions lies on the perpendicular bisector of the segment connecting the two corresponding seeds.

For a point set that is not entirely collinear and has no four points cocircular, the Voronoi diagram and the Delaunay triangulation are dual to each other: each triangular face corresponds to its circumcenter, each internal edge corresponds to the line segment connecting the circumcenters of the triangles on its two sides, and each convex hull edge corresponds to a ray starting from the circumcenter of its incident triangle, perpendicular to that edge and extending outward from the convex hull. If four points are cocircular, overlapping circumcenters must be merged and zero-length dual edges removed after construction. When all points are collinear, the Voronoi edges are the perpendicular bisecting lines of adjacent points after sorting; when there is only a single point, its region is the entire plane.

![Duality Between Voronoi Diagram and Delaunay Triangulation](./images/triangulation-11.svg)

In the above figure, the solid points $P_i$ are the seed points, and the hollow points $O_i$ are the circumcenters of the triangles; the solid blue lines form the Voronoi diagram, and the dashed orange lines form the Delaunay triangulation. The background colors distinguish the various Voronoi regions, and arrows indicate unbounded edges; the figure shows only a portion within a finite viewing window.

After constructing the DT, using the existing edge winding order to enumerate faces and edges allows the above conversion to be completed in $O(n)$ time. Therefore, the total time complexity for constructing the Voronoi diagram is $O(n \log n)$.

## Practice Problems

[Luogu P6362 Euclidean Minimum Spanning Tree in the Plane](https://www.luogu.com.cn/problem/P6362) Classic application of triangulation

[SGU 383 Caravans](https://codeforces.com/problemsets/acmsguru/problem/99999/383) Triangulation + Binary Lifting

[ContestHunter. Endless Destruction](http://noi-test.zzstep.com/contest/Beta%20Round%20%EF%BC%832%20%28%E6%96%B0%E7%96%86%E7%9C%81%E9%98%9F%E4%BA%92%E6%B5%8BWeek1-Day2%29/%E6%97%A0%E5%B0%BD%E7%9A%84%E6%AF%81%E7%81%AD) Constructing dual graphs via triangulation to build Voronoi diagrams

[Codeforces Gym 103485M. Constellation collection](https://codeforces.com/gym/103485/problem/M) Graph building after triangulation followed by Floodfill

## References and Further Reading

1.  [Wikipedia - Triangulation (geometry)](https://en.wikipedia.org/wiki/Triangulation_%28geometry%29)
2.  [Wikipedia - Delaunay triangulation](https://en.wikipedia.org/wiki/Delaunay_triangulation)
3.  [Samuel Peterson - Computing Constrained Delaunay Triangulations in 2-D (1997-98)](http://www.geom.uiuc.edu/~samuelp/del_project.html)

[^quad-edge]: Leonidas Guibas, Jorge Stolfi. [Primitives for the Manipulation of General Subdivisions and the Computation of Voronoi Diagrams](https://people.eecs.berkeley.edu/~jrs/meshpapers/GuibasStolfi.pdf). ACM Transactions on Graphics, 4(2), 1985, 74–123.
