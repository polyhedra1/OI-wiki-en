Before proceeding with this article, a special note regarding translation issues is necessary. Due to historical reasons, the translation of the word "vector" differs between the disciplines of physics and mathematics.

In physics, it is generally translated as "shiliang" (vector in physics), which is contrasted with "biaoliang" (scalar). In mathematics, it is generally translated as "xiangliang" (vector in math). Similar translation differences exist for terms like "eigen" (translated as "benzheng" in physics vs. "tezheng" in math) and "unitary" (translated as "yaozheng" in physics vs. "you" in math), among others.

**OI Wiki** is primarily oriented toward computer science and related engineering disciplines, which are closer to mathematics; therefore, we adopt the mathematical term "vector".

## Definition and Related Concepts

**Vector**: A quantity that has both magnitude and direction is called a vector. The vectors studied in mathematics are **free vectors**, meaning that as long as their magnitude and direction remain unchanged, their starting and ending points can be translated arbitrarily in parallel. They are denoted as $\vec a$ or $\boldsymbol{a}$.

**Directed Line Segment**: A line segment with a direction is called a directed line segment. A directed line segment has three elements: **starting point, direction, and length**. Once these three elements are known, the ending point is uniquely determined. Directed line segments are generally used to represent vectors.

**Magnitude of a Vector**: The length of the directed line segment $\overrightarrow{AB}$ is called the magnitude of the vector, which represents the size of the vector. It is denoted as: $|\overrightarrow{AB}|$ or $|\boldsymbol{a}|$.

**Zero Vector**: A vector with a magnitude of $0$. The direction of a zero vector is arbitrary. It is denoted as: $\vec 0$ or $\boldsymbol{0}$.

**Unit Vector**: A vector with a magnitude of $1$ is called a unit vector in that direction. It is generally denoted as $\vec e$ or $\boldsymbol{e}$.

**Parallel Vectors**: Two **non-zero** vectors with the same or opposite directions. Denoted as: $\boldsymbol a\parallel \boldsymbol b$. For multiple mutually parallel vectors, one can draw an arbitrary line parallel to these vectors; thus, any set of parallel vectors can be translated onto the same line. Therefore, parallel vectors are also called **collinear vectors**.

**Equal Vectors**: Vectors with equal magnitude and the same direction.

**Opposite Vectors**: Vectors with equal magnitude and opposite directions.

**Angle Between Vectors**: Given two non-zero vectors $\boldsymbol a$ and $\boldsymbol b$, let $\overrightarrow{OA}=\boldsymbol a$ and $\overrightarrow{OB}=\boldsymbol b$. Then $\theta=\angle AOB$ is the angle between vector $\boldsymbol a$ and vector $\boldsymbol b$. Denoted as: $\langle \boldsymbol a,\boldsymbol b\rangle$. Clearly, when $\theta=0$, the two vectors are in the same direction; when $\theta=\pi$, they are in opposite directions; when $\theta=\frac{\pi}{2}$, the vectors are perpendicular, denoted as $\boldsymbol a\perp \boldsymbol b$. It is stipulated that $\theta \in [0,\pi]$.

Note that planar vectors have directionality, so two vectors cannot be compared by size (though their magnitudes can be compared). However, two vectors can be equal.

## Linear Operations on Vectors

### Addition and Subtraction of Vectors

After defining a quantity, one naturally wishes to perform operations on it. Vector operations can be analogous to numerical operations, and can also be studied from the perspective of physics.

Analogous to the concept of displacement in physics, if a person walks from $A$ through $B$ to $C$, the displacement they undergo is $\overrightarrow{AB}+\overrightarrow{BC}$. This is equivalent to the person walking directly from $A$ to $C$, i.e., $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.

Note the force composition rule—the parallelogram rule—which can also be viewed as the addition of vectors.

Summarizing the vector addition rules:

1.  **Triangle Rule for Vector Addition**: If the vectors to be summed are connected head-to-tail, their sum is the vector pointing from the starting point of the first vector to the ending point of the last vector.
2.  **Parallelogram Rule for Vector Addition**: If the two vectors to be summed **share the same starting point**, their sum is the diagonal of the parallelogram formed by these two vectors as adjacent sides, starting from the common starting point and pointing along the diagonal.

In this way, vector addition acquires a geometric meaning. It can be verified that vector addition satisfies the **commutative and associative laws**.

Since subtraction of real numbers can be written as adding the opposite, consider writing vector subtraction in the same way: $\boldsymbol a-\boldsymbol b=\boldsymbol a+(-\boldsymbol b)$.

Thus, considering vectors with a common starting point, if we construct their difference according to the parallelogram rule, we find after translation that the **"difference vector of vectors with a common starting point" is the directed line segment pointing from the "subtrahend" to the "minuend"**. This is the geometric meaning of vector subtraction.

Sometimes, given two points $A$ and $B$, if one wants to find $\overrightarrow{AB}$, it can be obtained using the subtraction operation: $\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$.

### Scalar Multiplication of Vectors

The "product of a real number $\lambda$ and a vector $\boldsymbol a$" is defined as a vector. This operation is called **scalar multiplication**, denoted as $\lambda \boldsymbol a$. Its length and direction are defined as follows:

1.  $|\lambda \boldsymbol a|=|\lambda||\boldsymbol a|$;
2.  When $\lambda >0$, $\lambda\boldsymbol a$ is in the same direction as $\boldsymbol a$; when $\lambda =0$, $\lambda \boldsymbol a=\boldsymbol 0$; when $\lambda<0$, $\lambda \boldsymbol a$ is in the opposite direction to $\boldsymbol a$.

Based on the definition of scalar multiplication, the following operational laws can be verified:

$$
\begin{aligned}
\lambda(\mu \boldsymbol a)&=(\lambda \mu)\boldsymbol a\\
(\lambda+\mu)\boldsymbol a&=\lambda \boldsymbol a+\mu \boldsymbol a\\
\lambda(\boldsymbol a+\boldsymbol b)&=\lambda \boldsymbol a+\lambda \boldsymbol b
\end{aligned}
$$

Specifically:

$$
\begin{gathered}
(-\lambda)\boldsymbol a=-(\lambda \boldsymbol a)=-\lambda(\boldsymbol a)\\
\lambda(\boldsymbol a-\boldsymbol b)=\lambda \boldsymbol a-\lambda \boldsymbol b
\end{gathered}
$$

### Determining Collinearity of Two Vectors

Two **non-zero** vectors $\boldsymbol a$ and $\boldsymbol b$ are collinear $\iff$ there exists a unique real number $\lambda$ such that $\boldsymbol b=\lambda \boldsymbol a$.

Proof: From the definition of scalar multiplication, for a **non-zero** vector $\boldsymbol a$, if there exists a real number $\lambda$ such that $\boldsymbol b=\lambda \boldsymbol a$, then $\boldsymbol a \parallel \boldsymbol b$.

Conversely, if $\boldsymbol a\parallel \boldsymbol b$, $\boldsymbol a \not = \boldsymbol 0$, and $|\boldsymbol b|=\mu |\boldsymbol a|$, then when $\boldsymbol a$ and $\boldsymbol b$ are in the same direction, $\boldsymbol b=\mu \boldsymbol a$; when they are in opposite directions, $\boldsymbol b=-\mu \boldsymbol a$.

Finally, vector addition, subtraction, and scalar multiplication are collectively referred to as linear operations on vectors.

## Fundamental Theorem of Planar Vectors and Coordinate Representation

### Fundamental Theorem of Planar Vectors

Theorem statement: If two vectors $\boldsymbol{e_1}, \boldsymbol{e_2}$ are not collinear, then there exists a unique pair of real numbers $(x,y)$ such that any vector $\boldsymbol p$ coplanar with $\boldsymbol{e_1}, \boldsymbol{e_2}$ satisfies $\mathbf p=x\boldsymbol{e_1}+y\boldsymbol{e_2}$.

There are so many planar vectors; how can we represent all of them using as few quantities as possible?

Using only one vector to represent all vectors is clearly impossible; it can at most represent vectors on a specific line.

By adding another vector and using two **non-collinear** vectors (two collinear vectors can be treated as the same vector here), any planar vector can be decomposed into the directions of these two vectors.

Two non-collinear vectors in the same plane are called a **basis**. If the basis vectors are mutually perpendicular, the decomposition of the vector is an **orthogonal decomposition**.

### Coordinate Representation of Planar Vectors

If we take unit vectors $\boldsymbol{i}, \boldsymbol{j}$ in the directions of the horizontal and vertical axes as a basis, according to the fundamental theorem of planar vectors, all vectors in the plane are in one-to-one correspondence with ordered pairs of real numbers $(x,y)$.

Since ordered pairs of real numbers $(x,y)$ are in one-to-one correspondence with points in the Cartesian coordinate system, let $\overrightarrow{OP}=\boldsymbol p$. Then the endpoint $P(x,y)$ is also uniquely determined. Since the objects of study are free vectors, we can translate the starting point freely. Thus, in a Cartesian coordinate system, every vector can be uniquely represented by an ordered pair of real numbers.

## Coordinate Operations of Planar Vectors

### Linear Operations of Planar Vectors

Linear operations of planar vectors can be derived into coordinate operations. The main method is to express all coordinates using the basis, then use the operational laws to combine them, and finally write the result in coordinate form.

If two vectors are $\boldsymbol a=(m,n)$ and $\boldsymbol b=(p,q)$, then:

$$
\begin{aligned}
\boldsymbol a+\boldsymbol b&=(m+p,n+q)\\
\boldsymbol a-\boldsymbol b&=(m-p,n-q)\\
k\boldsymbol a&=(km,kn)
\end{aligned}
$$

### Finding the Coordinate Representation of a Vector

Given two points $A(a,b)$ and $B(c,d)$, it is easy to prove that $\overrightarrow{AB}=(c-a,d-b)$.

### Translating a Point

Sometimes it is necessary to translate a point $P$ along a certain direction by a certain unit length. By combining the direction and distance into a vector and using the triangle rule of vector addition, adding this vector to $\overrightarrow{OP}$ results in a vector whose endpoint is the translated point.

### Determining Collinearity of Three Points

If points $A, B, C$ are collinear, then $\overrightarrow{OB}=\lambda \overrightarrow{OA}+(1-\lambda)\overrightarrow{OC}$.

### Extension of Collinearity of Three Points

In triangle $ABC$, if $D$ is the $n$-th division point of $BC$ (i.e., $n\ BD=k\ DC$), then: $\overrightarrow{AD}=\frac{n}{k+n}\overrightarrow{AB}+\frac{k}{k+n}\overrightarrow{AC}$.

## Extensions in Three-Dimensional Space (Solid Geometry/Spatial Vectors)

In space, all the content described above holds true. Furthermore:

### Fundamental Theorem of Spatial Vectors

Theorem statement: If three vectors $\boldsymbol{e_1}, \boldsymbol{e_2}, \boldsymbol{e_3}$ are not coplanar, then there exists a unique triplet of real numbers $(x,y,z)$ such that any vector $\boldsymbol p$ in space satisfies $\mathbf p=x\boldsymbol{e_1}+y\boldsymbol{e_2}+z\boldsymbol{e_3}$.
According to the fundamental theorem of spatial vectors, we can similarly use three mutually perpendicular basis vectors $\boldsymbol{e_1}, \boldsymbol{e_2}, \boldsymbol{e_3}$ as an orthogonal basis to establish a **spatial Cartesian coordinate system** and represent spatial vectors using a triplet $(x,y,z)$ as coordinates.

### Fundamental Theorem of Coplanar Vectors

If there exist two non-collinear vectors $\boldsymbol{x}, \boldsymbol{y}$, then the necessary and sufficient condition for a vector $\boldsymbol{p}$ to be coplanar with $\boldsymbol{x}, \boldsymbol{y}$ is that there exists a unique pair of real numbers $(a,b)$ such that $\boldsymbol{p}=a\boldsymbol{x}+b\boldsymbol{y}$.

### Direction Vector

The direction of a line in space is represented by a non-zero vector parallel to that line, called a direction vector of the line. The position of a line in space is **completely determined** by a point in space it passes through and one of its direction vectors.

Note that lines in a plane also have direction vectors.

For lines in **space**, their direction vectors can be found as follows:

-   If $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$ are given, a direction vector $\boldsymbol{s}$ of the line $AB$ is $\boldsymbol{s}=(x_2-x_1,y_2-y_1,z_2-z_1)$.

-   If a plane **perpendicular** to the required line is known, with the general equation $ax+by+cz+d=0$, then a direction vector $\boldsymbol{s}$ of the line perpendicular to this plane is $\boldsymbol{s}=(a,b,c)$. This direction vector is also **a normal vector** of the plane.

### Normal Vector

For a plane $ABCD$, its normal vector $\boldsymbol{n}$ is perpendicular to the plane.

Calculation method: Take any two lines $\overrightarrow{AB}, \overrightarrow{AD}$ within the plane such that $\overrightarrow{AB} \cdot \boldsymbol{n}=0$ and $\overrightarrow{AD} \cdot \boldsymbol{n}=0$, and calculate using the coordinate method.

## Vectors and Matrices

In linear algebra, linear transformations can be represented by matrices. Let $T$ represent a linear transformation mapping $\mathbf R^n$ to $\mathbf R^m$, and let $\mathbf x$ represent an $n$-dimensional column vector. Then there exists an $m\times n$ matrix $A$ such that

$$
T(\mathbf x)=A\mathbf x.
$$

Matrix $A$ is called the transformation matrix of the linear transformation $T$. In algorithmic problems, linear transformations generally occur within the same dimension, so $A$ is a square matrix. Thus, problems involving linear transformations of vectors can be converted into matrix multiplication problems.

Next, we explore three transformations commonly encountered in competitions and their corresponding transformation matrices: scaling transformation (transformation matrix denoted by $S$), rotation transformation (transformation matrix denoted by $R$), and translation transformation (transformation matrix denoted by $T$).

### Scaling Transformation

For an $n$-dimensional column vector $\boldsymbol a$, scaling each dimension by $v_1, v_2, \ldots, v_n$ times. It is easy to see that the transformation matrix $S$ for the scaling operation is an $n\times n$ diagonal matrix, i.e., $S=\operatorname{diag}\{v_1, v_2, \ldots, v_n\}$.

### Rotation Transformation

Vector rotation is relatively complex; we only discuss two and three dimensions here.

#### Vector Rotation Around a Point

Vector rotation around a point generally refers to rotation around the origin. For rotation of a point around another point $P$, one can use a translation transformation to move point $P$ to the origin, perform the vector rotation, and then translate the coordinate system back to its original position. Let $T$ be the translation transformation matrix that moves $P$ to the origin, and $R$ be the transformation matrix for rotation around the origin. The transformation matrix for the entire process is $T^{-1}RT$. According to geometric principles, $T^{-1}$ always exists.

For two-dimensional space, let $\boldsymbol a=(x,y)$ with an inclination angle $\theta$ and length $l=\sqrt{x^2+y^2}$. Then $x=l\cos \theta, y=l\sin\theta$. Let it rotate counterclockwise around the origin by an angle $\alpha$ to obtain vector $\boldsymbol b=(l\cos(\theta+\alpha), l\sin(\theta+\alpha))$.

![](./images/vector-rotation.svg)

By trigonometric identity transformations,

$$
\boldsymbol{b}=(l(\cos\theta\cos\alpha-\sin\theta\sin\alpha),l(\sin\theta\cos\alpha+\cos\theta\sin\alpha))
$$

Simplifying,

$$
\boldsymbol b=(l\cos\theta\cos\alpha-l\sin\theta\sin\alpha,l\sin\theta\cos\alpha+l\cos\theta\sin\alpha)
$$

Substituting the $x, y$ from above back in, we get

$$
\boldsymbol b=(x\cos\alpha-y\sin\alpha,y\cos\alpha+x\sin\alpha)
$$

Therefore, in two-dimensional space, the transformation matrix $R$ is

$$
R=
\begin{bmatrix}
\cos\alpha & -\sin\alpha\\
\sin\alpha & \cos\alpha
\end{bmatrix}.
$$

For three-dimensional space, vector rotation requires two angular parameters, namely the zenith angle and the azimuth angle; one can use [Spherical Coordinate System](../coordinate.md#spherical-coordinate-system) to rotate vectors.

#### Vector Rotation Around a Line

For three-dimensional vectors, it is more common to rotate around a line. For convenience, we assume this line passes through the origin. If the line does not pass through the origin, we can still translate the coordinate system to convert it.

Take the unit direction vector $\boldsymbol u=(u_x, u_y, u_z)$ of the line, and let the three-dimensional vector rotate counterclockwise around it by an angle $\theta$. The corresponding transformation matrix $R$ is[^note1]

$$
R=
\begin{bmatrix}
u_x^2 \left(1-\cos \theta\right) + \cos \theta & u_x u_y \left(1-\cos \theta\right) - u_z \sin \theta & u_x u_z \left(1-\cos \theta\right) + u_y \sin \theta \\ 
u_x u_y \left(1-\cos \theta\right) + u_z \sin \theta & u_y^2\left(1-\cos \theta\right) + \cos \theta & u_y u_z \left(1-\cos \theta\right) - u_x \sin \theta \\ 
u_x u_z \left(1-\cos \theta\right) - u_y \sin \theta & u_y u_z \left(1-\cos \theta\right) + u_x \sin \theta & u_z^2\left(1-\cos \theta\right) + \cos \theta
\end{bmatrix}.
$$

### Translation Transformation

Translation transformation is not a linear transformation, but an affine transformation. However, affine transformations in $\mathbf R^n$ can still be represented by linear transformations in $\mathbf R^{n+1}$.

Consider an $n$-dimensional vector $\boldsymbol a=(a_1, a_2, \ldots, a_n)$, and we want to translate it along vector $\boldsymbol t=(t_1, t_2, \ldots, t_n)$. We add a dimension to the column vector $\boldsymbol a$ and set it to $1$, obtaining a new column vector $\boldsymbol a'=(a_1, a_2, \ldots, a_n, 1)$. Then the transformation matrix $T$ can be written as

$$
T=
\begin{bmatrix}
1 &   &        &   & t_1    \\
  & 1 &        &   & t_2    \\
  &   & \ddots &   & \vdots \\
  &   &        & 1 & t_n    \\
  &   &        &   & 1      \\
\end{bmatrix}.
$$

For other linear transformation matrices, by adding a row and a column to the matrix, filling the rest with $0$ except for the bottom-right element which is $1$, all linear transformation matrices can be converted into affine transformation matrices. For example, for two-dimensional vector rotation, the transformation matrix can become

$$
R'=
\begin{bmatrix}
\cos\alpha & -\sin\alpha & 0\\
\sin\alpha & \cos\alpha & 0\\
0 & 0 & 1
\end{bmatrix}.
$$

## A More Rigorous Definition of Vectors

In the text above, we defined vectors as directed line segments in space. However, strictly speaking, vectors are more than just directed line segments. To provide a more rigorous definition of vectors, one must first define [Linear Space](./vector-space.md). For specific details, please refer to the [Linear Space](./vector-space.md) page.

[^note1]: See [Rotation matrix from axis and angle - Wikipedia](https://en.wikipedia.org/wiki/Rotation_matrix#Rotation_matrix_from_axis_and_angle)
