author: Ir1d, HeRaNO, Chrogeek, abc1763613206, mxdyzmx

## Definition of an Angle

In elementary or middle school, you have already learned the **static definition** of an angle: a figure formed by two rays with a common endpoint is called an angle.

However, this definition restricts angles to the range $[0, 360^\circ]$, which creates difficulties for in-depth study and leaves other problems unexplained. For example, what does it mean to rotate $720^\circ$?

In high school mathematics, the **dynamic definition** of an angle is introduced: a figure formed by a ray in a plane rotating from one position to another about its endpoint is called an angle.

The starting position is called the **initial side**, and the ending position is called the **terminal side**. It is stipulated that:

-   An angle formed by rotating in the **counter-clockwise** direction is called a **positive angle**, and its measure is positive;
-   An angle formed by rotating in the **clockwise** direction is called a **negative angle**, and its measure is negative;
-   An angle where the terminal side does not rotate at all relative to the initial side is called a **zero angle**, and its measure is $0^\circ$.

This extends the concept of an angle to **arbitrary angles**.

???+ note "Note"
    For a zero angle, the initial side and terminal side coincide, but not all angles where the initial side and terminal side coincide are zero angles, such as angles that are multiples of $360^\circ$.

## Radian Measure

In practical applications, there is often a need to convert angles to various parameters, and using radian measure to describe angles can reduce the use of coefficients. Therefore, we introduce **radian measure**:

A central angle that subtends an arc with a length equal to the radius is called an angle of $1$ radian, denoted by the symbol $\text{rad}$.

According to the previous rules, the radian measure of a positive angle is positive, that of a negative angle is negative, and that of a zero angle is $0$. If a central angle $\alpha$ in a circle of radius $r$ subtends an arc of length $l$, then:

$$
|\alpha|=\dfrac{l}{r}
$$

Using this formula, one can also derive formulas for arc length and sector area, which are omitted here.

Thus, an angle of $360^\circ$ has a radian measure of $2\pi$. Based on this correspondence, one can convert between degree measure and radian measure:

$$
k \operatorname{rad} = \frac{\pi}{180^\circ} n^\circ
$$

Consider an angle; if its terminal side is rotated by another full circle, or even multiple circles, while the initial side remains fixed, the position of the terminal side remains the same. Such angles are called coterminal angles.

The set of angles coterminal with angle $\alpha$ is easily derived as $\{\varphi \mid \varphi = \alpha + 2k\pi, k \in \mathbf{Z}\}$.

This can be understood as: continuously adding full rotations to the sides of the angle keeps the terminal side position unchanged.

???+ note "The two mathematical constants $\pi$ and $\tau$"
    There are currently some views in the Western mathematical community that the "true circle constant" should be $2\pi$, and this value is denoted by the Greek letter $\tau$. Supporters of the new circle constant choose to celebrate "true" Pi Day on June 28th.
    
    For example, in radian measure, a full circle is $2\pi$, and dividing $2\pi$ directly allows for equal division of a full circle. As another example, combinations of $2\pi$ appear frequently in complex analysis, and so on.
    
    To conform to the conventional habits in various regions of China, **OI Wiki** uses the parameter $\pi$ to represent the circle constant.

???+ note "Common practice for Pi in programming"
    In C/C++, $\pi$ is generally taken as `acos(-1)`, as this value is the floating-point number closest to $\pi$. The $\pi$ written using `acos(-1)` or `4 * atan(1)` is $3.14159265358979310000$.
    
    Using other values, such as `acos(-1.0/2.0)`, `acos(1.0/2.0)`, `asin(1.0/2.0)`, etc., results in a $\pi$ of $3.14159265358979360000$, which is not the floating-point number closest to $\pi$.
    
    If you can memorize it, you can also write $3.1415926535897932$ directly.

## Cartesian Coordinate System

Two mutually perpendicular number axes with a common origin in the same plane form a Cartesian Coordinate System (Rectangular Coordinates).

Usually, the two axes are placed horizontally and vertically, with the rightward and upward directions taken as the positive directions of the two axes, respectively. The horizontal axis is called the $x$-axis (or horizontal axis), and the vertical axis is called the $y$-axis (or vertical axis). The $x$-axis and $y$-axis are collectively referred to as coordinate axes, and their common origin $O$ is called the origin of the Cartesian coordinate system. A Cartesian coordinate system with point $O$ as the origin is denoted as the $xOy$ Cartesian coordinate system.

The $x$-axis and $y$-axis divide the coordinate plane into four quadrants. The upper-right part is called the first quadrant, and the other three parts are called the second, third, and fourth quadrants in counter-clockwise order. Quadrants are bounded by the axes; points on the horizontal or vertical axes and the origin do not belong to any quadrant. Generally, the $x$-axis and $y$-axis use the same unit length, but in special cases, different unit lengths may be used.

### Describing positions in the Cartesian coordinate system

In a Cartesian coordinate system, for any point in the plane, there is a unique ordered pair (i.e., the coordinates of the point) corresponding to it; conversely, for any ordered pair, there is a unique point in the plane corresponding to it.

For any point $C$ in the plane, draw perpendiculars from $C$ to the $x$-axis and $y$-axis. The corresponding points $a$ and $b$ on the $x$-axis and $y$-axis are called the abscissa and ordinate of point $C$, respectively. The ordered pair $(a, b)$ is called the Cartesian coordinates of point $C$. A point has different coordinates depending on which quadrant or axis it lies in.

## Polar Coordinate System

Consider practical situations, such as navigation, where one might say "Point $B$ is $30^\circ$ north of east from point $A$, at a distance of $100$ meters," rather than "Establishing a Cartesian coordinate system with $A$ as the origin, $B(50, 50\sqrt{3})$."

Thus:

1.  Select a fixed point $O$ in the plane, called the **pole**;
2.  Draw a ray $Ox$ from the pole, called the **polar axis**;
3.  Choose a unit length (usually $1$ in mathematical problems), an angular unit (usually radians), and a positive direction (usually counter-clockwise);

This establishes a **polar coordinate system**.

### Describing positions in the polar coordinate system

Let $A$ be a point in the plane.

-   The distance $|OA|$ between the pole $O$ and $A$ is called the **polar radius**, denoted by $\rho$;
-   The angle $\angle xOA$ with the polar axis as the initial side and $OA$ as the terminal side is called the **polar angle**, denoted by $\varphi$;

Then the ordered pair $(\rho, \varphi)$ is the **polar coordinates** of $A$.

From the definition of coterminal angles, it is known that $(\rho, \varphi)$ and $(\rho, \varphi + 2k\pi)\ (k\in \mathbf{Z})$ actually represent the same point. In particular, the polar coordinates of the pole are $(0, \varphi)\ (\varphi \in \mathbf{R})$, so there are infinitely many ways to represent the polar coordinates of points in the plane.

If we stipulate $\rho \ge 0$ and $0 \le \varphi < 2\pi$, then except for the pole, every point in the plane can be represented by a unique ordered pair $(\rho, \varphi)$, and the point represented by the polar coordinates $(\rho, \varphi)$ is uniquely determined.

### Conversion between Cartesian and Polar coordinate systems

Of course, sometimes it is inconvenient to study figures in the polar coordinate system. To convert to the Cartesian coordinate system for study, there are conversion formulas. The Cartesian coordinates $(x, y)$ of a point $A(\rho, \varphi)$ can be expressed as follows:

$$
\begin{aligned}
x &= \rho \cos \varphi \\
y &= \rho \sin \varphi
\end{aligned}
$$

From this, it follows that:

$$
\begin{aligned}
\rho^2 &= x^2 + y^2\\
\tan \varphi &= \frac{y}{x}\ \ \ \ (x\not =0)
\end{aligned}
$$

Thus, $\rho = \sqrt{x^2+y^2}$.

However, $\tan\varphi$ with the same $\dfrac{y}{x}$ has two possible values for $\varphi$. In this case, one must determine the direction based on the values of $x$ and $y$. Specifically, define the function:

$$
\operatorname{atan2}(y, x) = \begin{cases}
\arctan(\frac{y}{x}) & \text{if } x > 0 \\
\arctan(\frac{y}{x}) + \pi & \text{if } y \ge 0, x < 0 \\
\arctan(\frac{y}{x}) - \pi & \text{if } y < 0, x < 0 \\
\pi/2 & \text{if } y > 0, x = 0 \\
-\pi/2 & \text{if } y < 0, x = 0 \\
\text{any} & \text{if } y = 0, x = 0
\end{cases}
$$

Then $\varphi = \operatorname{atan2}(y, x)$. Note that the range of this function is $(-\pi, \pi]$.

The C/C++ `<math.h>` or `<cmath>` library defines [this function](https://zh.cppreference.com/w/cpp/numeric/math/atan2), and you can call `atan2(y, x)` directly.

## 3D Cartesian Coordinate System

Establish a 3D Cartesian coordinate system using the following method:

1.  Select a point $O$ in space;
2.  Draw three mutually perpendicular number axes $\overrightarrow{Ox}, \overrightarrow{Oy}, \overrightarrow{Oz}$ through point $O$, called the $x$-axis (horizontal axis), $y$-axis (vertical axis), and $z$-axis (depth axis), collectively referred to as coordinate axes. Their positive directions follow the right-hand rule: if you grasp the $z$-axis with your right hand such that your four fingers curl from the positive $x$-axis to the positive $y$-axis, your thumb points in the positive direction of the $z$-axis;
3.  Set the unit of length on each axis, usually set to $1$.

This forms a 3D Cartesian coordinate system, called the $O-xyz$ Cartesian coordinate system. The fixed point $O$ is called the origin of the coordinate system.

Any two coordinate axes determine a plane, thus determining three mutually perpendicular planes, collectively referred to as coordinate planes. The coordinate plane determined by the $x$-axis and $y$-axis is called the $xOy$ plane; similarly, there are the $yOz$ plane and $zOx$ plane. The three coordinate planes divide space into eight parts, each called an octant.

### Describing positions in the 3D Cartesian coordinate system

After fixing the $O-xyz$ Cartesian coordinate system, a one-to-one correspondence can be established between points in space and triples.

Let $M$ be a point in space. Draw planes through $M$ perpendicular to the $x$-axis, $y$-axis, and $z$-axis, respectively. Let the intersection points of these three planes with the $x$-axis, $y$-axis, and $z$-axis be $P, Q, R$, respectively. Points $P, Q, R$ are called the projections of point $M$ onto the $x$-axis, $y$-axis, and $z$-axis. Let the coordinates of points $P, Q, R$ on the $x$-axis, $y$-axis, and $z$-axis be $x, y, z$, respectively. Thus, point $M$ determines a triple $(x, y, z)$.

Conversely, if a triple $(x, y, z)$ is given, one can take point $P$ with coordinate $x$ on the $x$-axis, point $Q$ with coordinate $y$ on the $y$-axis, and point $R$ with coordinate $z$ on the $z$-axis. Then, draw three planes through $P, Q, R$ perpendicular to the $x$-axis, $y$-axis, and $z$-axis, respectively. They intersect at a point $M$ in space, which is the point determined by the triple $(x, y, z)$.

In this way, a one-to-one correspondence is established between points $M$ in space and triples $(x, y, z)$. The triple $(x, y, z)$ is called the coordinates of point $M$, denoted as $M(x, y, z)$, where $x$ is the abscissa, $y$ is the ordinate, and $z$ is the applicate.

## Cylindrical Coordinate System

The cylindrical coordinate system extends the polar coordinate system to three dimensions: in the planar polar coordinate system, add a $z$-axis passing through the pole $O$ perpendicular to the plane, pointing upwards.

To find a point described by cylindrical coordinates $(\rho, \varphi, z)$, one can first process $\rho$ and $\varphi$ in the polar coordinate system, and then move "up" or "down" along the $z$-axis according to the $z$ coordinate.

### Conversion between Cylindrical and 3D Cartesian coordinate systems

The value of $z$ is the same in both coordinate systems.

For the conversion between $(x, y)$ and $(\rho, \varphi)$, refer to the section [Conversion between Cartesian and Polar coordinate systems](#conversion-between-cartesian-and-polar-coordinate-systems) above.

## Spherical Coordinate System

Spherical coordinates can be determined by the following method:

1.  Stand at the origin, facing the direction of the horizontal polar axis; the vertical axis points from the feet to the head;
2.  Raise your arm to point in the direction of the vertical polar axis;
3.  Rotate counter-clockwise by angle $\varphi$;
4.  Rotate your arm downward by angle $\vartheta$; the arm now points in the direction specified by $\varphi$ and $\vartheta$;
5.  Move a distance $r$ from the origin along this direction.

This reaches the point described by spherical coordinates $(r, \vartheta, \varphi)$, where $\vartheta$ is called the **zenith angle** and $\varphi$ is called the **azimuth angle**.

???+ warning "Warning"
    For various reasons, some sources use $\phi$ to represent the zenith angle and $\theta$ to represent the azimuth angle. Please be sure to note this when reading articles involving spherical coordinate systems.
    
    Additionally, when writing articles, if you use a spherical coordinate system, it is recommended to declare clearly which symbols are used for the zenith and azimuth angles.

### Conversion between Cylindrical and Spherical coordinate systems

The value of $\varphi$ is the same in both coordinate systems.

From cylindrical to spherical coordinates:

$$
\begin{aligned}
r &= \sqrt{\rho^2 + z^2} \\
\vartheta &= \begin{cases}
\arctan\left(\frac{\rho}{z}\right) & \text{if }z > 0 \\
\pi/2 & \text{if }z = 0, \rho \not= 0 \\
\arctan\left(\frac{\rho}{z}\right) + \pi & \text{if }z < 0 \\
\end{cases}
\end{aligned}
$$

Note that for the point $(0, 0, 0)$ in the cylindrical coordinate system, the zenith angle $\vartheta$ of its spherical coordinates is undefined.

From spherical to cylindrical coordinates:

$$
\begin{aligned}
\rho &= r \sin \vartheta \\
z &= r \cos \vartheta
\end{aligned}
$$

### Conversion between 3D Cartesian and Spherical coordinate systems

You can combine the sections [Conversion between Cartesian and Polar coordinate systems](#conversion-between-cartesian-and-polar-coordinate-systems) and [Conversion between Cylindrical and Spherical coordinate systems](#conversion-between-cylindrical-and-spherical-coordinate-systems) above, or use the following formulas directly:

From 3D Cartesian to spherical coordinates:

$$
\begin{aligned}
r &= \sqrt{x^2 + y^2 + z^2} \\
\vartheta &= \arccos\left(\frac{z}{\sqrt{x^2 + y^2 + z^2}}\right) \\
\varphi &= \operatorname{atan2}(y, x)
\end{aligned}
$$

Where the definition of $\operatorname{atan2}$ is given in [Conversion between Cartesian and Polar coordinate systems](#conversion-between-cartesian-and-polar-coordinate-systems).

Note that for the point $(0, 0, 0)$ in the 3D Cartesian coordinate system, the zenith angle $\vartheta$ and azimuth angle $\varphi$ of its spherical coordinates are undefined.

From spherical to 3D Cartesian coordinates:

$$
\begin{aligned}
x &= r \sin \vartheta \cos \varphi \\
y &= r \sin \vartheta \sin \varphi \\
z &= r \cos \vartheta
\end{aligned}
$$
