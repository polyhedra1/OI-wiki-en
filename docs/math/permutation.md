author: 2008verser, aofall, CoelacanthusHex, Early0v0, Great-designer, Marcythm, Persdre, shuzhouliu, Tiphereth-A, Enter-tainer, gavinliu266, gi-b716, hjsjhn, Ir1d, MegaOwIer, wjy-yy, c-forrest

Permutations and arrangements are extremely common concepts in various problems.

???+ warning "What is not discussed in this article"
    The topic discussed in this article is permutations of a set (full permutations/bijections to itself), rather than the number of permutations in combinatorial enumeration. For the number of permutations, please refer to [Combinatorics](./combinatorics/combination.md).

???+ info "Convention"
    Unless otherwise specified, we always discuss finite sets in this article.

## Definition

A bijection (i.e., a one-to-one correspondence) $\sigma$ from a set $X$ to itself is called a **permutation** of $X$. If the set $X$ is also equipped with a [total order](./order-theory.md#binary-relations) relation, its permutation is also commonly referred to as a **(full) arrangement**. This total order relation is called the natural order on the set.

??? info "Permutation vs. Arrangement"
    In Chinese contexts, "permutation" (zhihuan) usually refers to changing the order of elements, while "arrangement" (pailie) usually refers to arranging elements into a sequence. When there is a natural order among the elements, these two concepts are the same: an "arrangement" can be viewed as the result of a "permutation"; and compared to the natural order of the elements, the order of the elements in the "arrangement" specifies the "permutation". Since this article always assumes the existence of a natural order on the set when using the term "arrangement", we do not deliberately distinguish between these two concepts here.
    
    Of course, elements without a natural order can also be "arranged". Such "arrangements" frequently appear in combinatorial counting problems, which are beyond the scope of this article.

Suppose the size of set $X$ is $n$. Then the number of all permutations on $X$ is $n!$. In particular, $0! = 1$, meaning there is one and only one permutation on the empty set, which is the empty permutation.

???+ info "Notation"
    Permutations deal with the correspondence between elements, rather than the specific identities of the elements themselves. Therefore, when discussing a set of size $n$, it is usually assumed that the set is $\{1, 2, \cdots, n\}$; when a natural order is needed on the set, it is usually assumed to be the natural order on natural numbers.

## Representations

Permutations can be represented in several ways. Here, we use the following permutation as an example to discuss different permutation representations.

$$
\sigma(1) = 2,\
\sigma(2) = 6,\
\sigma(3) = 5,\
\sigma(4) = 4,\
\sigma(5) = 3,\
\sigma(6) = 1.
$$

### Two-Line Notation

A permutation on a set $X = \{x_1, x_2, \cdots, x_n\}$ can be represented as

$$
\sigma=\begin{pmatrix}x_1&x_2&\cdots&x_n\\
x_{p_1}&x_{p_2}&\cdots&x_{p_n}
\end{pmatrix}.
$$

This indicates that the permutation $\sigma$ maps the element $x_i$ to $x_{p_i}$. Here, we naturally require that $X = \{x_{p_1}, x_{p_2}, \cdots, x_{p_n}\}$. In the two-line notation of a permutation, the order in which the elements appear in the first row is not important; what matters is the correspondence between the two rows.

For example, the previous example can be written in two-line notation as

$$
\sigma=
\begin{pmatrix}
1 & 2 & 3 & 4 & 5 & 6 \\
2 & 6 & 5 & 4 & 3 & 1
\end{pmatrix},
$$

Of course, it can also be written as

$$
\sigma=
\begin{pmatrix}
6 & 5 & 4 & 3 & 2 & 1 \\
1 & 3 & 4 & 5 & 6 & 2
\end{pmatrix}.
$$

### One-Line Notation

In many cases, the set $X$ has a natural order. If we default the first row in the two-line notation to be written in natural order and omit the first row, the permutation can be represented as

$$
\sigma=\sigma(1)\sigma(2)\cdots\sigma(n).
$$

This resembles the concept of arrangement in natural language. Therefore, this ordered tuple is sometimes also called an "arrangement".

The previous example can be written using one-line notation as

$$
\sigma=265431.
$$

This one-line notation is often used to compare the sizes of different arrangements.

### Cycle Notation

There is a more compact way to express permutations, called the cycle notation of a permutation. It expresses a permutation as a product of a series of disjoint cycles. The steps to write a given permutation in cycle notation are described below.

Given a permutation $\sigma$, it can be written in cycle notation through the following steps:

1.  If there are still unwritten elements in $X$, write down a left parenthesis, and write any such element;
2.  When the previously written element is $x$:
    -   If $\sigma(x)$ has already been written earlier, write a right parenthesis and return to step 1;
    -   If $\sigma(x)$ has not been written yet, write $\sigma(x)$ and continue step 2;
3.  Repeat the above steps until all elements of $X$ have been written.

Inside each pair of parentheses is a cycle. The number of elements in parentheses is called the length of the corresponding cycle. In practice, cycles of length one are often omitted.

The previous example can be written in cycle notation as

$$
\sigma=(126)(35)(4)=(126)(35).
$$

All cycle lengths in the identity transformation are one, which is often denoted as $(1)$ rather than omitted entirely.

## Composition

The composition of permutations is simply the composition of mappings. The composition of permutations is also commonly referred to as the multiplication of permutations.

Given two permutations

$$
\sigma=\begin{pmatrix}x_1&x_2&\cdots&x_n\\ x_{p_1}&x_{p_2}&\cdots&x_{p_n}\end{pmatrix},\ \pi=\begin{pmatrix}x_{p_1}&x_{p_2}&\cdots&x_{p_n}\\ x_{q_1}&x_{q_2}&\cdots&x_{q_n}\end{pmatrix},
$$

Then their product $\pi \circ \sigma$ is

$$
\pi\circ\sigma=\begin{pmatrix}x_1&x_2&\cdots&x_n\\
x_{q_1}&x_{q_2}&\cdots&x_{q_n}\end{pmatrix}.
$$

Simply put, it means applying the mapping $\sigma$ first, followed by the mapping $\pi$. Note that in the above two-line notation, the order of the second row of the inner mapping $\sigma$ matches the order of the first row of the outer mapping $\pi$.

Because permutations $\sigma$ and $\pi$ are essentially two mappings, $(\pi \circ \sigma)(x) = \pi(\sigma(x))$. The operation order of permutation composition is from right to left. Permutation multiplication is not commutative, so calculating in the wrong order may lead to incorrect results.

Repeated composition of the same permutation is called a power of a permutation, which can be accelerated using [binary exponentiation](./binary-exponentiation.md#multiple-permutations).

### Inverse Permutation

Since permutations are bijections, every permutation has a corresponding inverse permutation.

Given a permutation

$$
\sigma=\begin{pmatrix}x_1&x_2&\cdots&x_n\\ x_{p_1}&x_{p_2}&\cdots&x_{p_n}\end{pmatrix},
$$

Its inverse permutation is

$$
\sigma^{-1}=\begin{pmatrix}x_{p_1}&x_{p_2}&\cdots&x_{p_n}\\x_1&x_2&\cdots&x_n\end{pmatrix}.
$$

In cycle notation, taking the inverse of each cycle yields the inverse of the original permutation; and to take the inverse of each cycle, one simply reverses the order in which the elements are written. For example, the cycle notation of the inverse permutation of $\sigma$ in the above example is

$$
\sigma^{-1} = (621)(53) = (162)(35).
$$

Given a permutation of $1 \sim n$, it and the sequence formed by the positions of each element in that permutation are inverse permutations of each other.

## Cycles

A **cycle** is itself a special kind of permutation. The characteristic of a cycle is that starting from any point $x$ in the cycle, one can reach any point $y$ in the cycle by repeatedly applying the permutation $\sigma$. A cycle of length $k$ is also called a **$k$-cycle**. Applying a $k$-cycle repeatedly $k$ times results in the identity transformation, meaning every element returns to its initial position.

The cycle representation of a permutation can be viewed as writing the permutation as a product of these special permutations (i.e., cycles). Therefore, the cycle representation of a permutation can also be regarded as the **cycle decomposition** of the permutation. For every permutation, its decomposition into a product of cycles is unique up to the order of the cycles. Cycles can be viewed as the basic building blocks of permutations.

The cycle decomposition of a permutation has a clear geometric meaning. If each ordered pair $(x, \sigma(x))$ in a permutation on set $X$ is viewed as a directed edge in a graph with $X$ as its vertices, then these cycles are the loops in this graph. If a permutation $\sigma$ can be decomposed into $m$ cycles, it means that the corresponding directed graph contains a total of $m$ loops (including self-loops). These loops are naturally disjoint.

### Fixed Points

Elements in $1$-cycles are the **fixed points** of the permutation. For a permutation $\sigma$ on a set $X$, the set of fixed points of $\sigma$ is usually denoted by $X^\sigma$, i.e., $X^\sigma = \{x \in X : \sigma(x) = x\}$.

### Transpositions

A $2$-cycle is also called a **transposition**. That is to say, a transposition is a permutation that swaps the positions of only a single pair of elements. Its cycle representation is $(x_i x_j)$, indicating that it swaps the positions of $x_i$ and $x_j$.

Any permutation can be written as a product of a series of transpositions. This is equivalent to saying that an arrangement in any order can be restored to the specified sorted order through a series of operations that swap two elements. This is precisely what sorting algorithms based on exchanges do.

Furthermore, the correctness of [bubble sort algorithm](../basic/bubble-sort.md) actually shows that any permutation can be written as a product of a series of adjacent transpositions. Here, an **adjacent transposition** refers to a transposition that only swaps adjacent elements.

## Properties

In applications, one often needs to focus on the properties of individual permutations.

### Parity

The way a cycle is decomposed into transpositions is not unique. For example,

$$
(123)=(13)(12)=(12)(23)=(12)(13)(12)(13).
$$

However, when a permutation is decomposed into a series of transpositions, the parity of the number of transpositions required is fixed. The parity of the number of transpositions in a transposition decomposition of a permutation is also called the **parity** of the permutation.

A permutation that can be decomposed into a product of an even number of transpositions is called an even permutation, and one that can be decomposed into a product of an odd number of transpositions is called an odd permutation. When $n \ge 2$, the number of even permutations and odd permutations among $n$-element permutations is equal.

### Sign

Based on the parity of a permutation, we can also define the **sign** of a permutation, denoted as $\operatorname{sgn} \sigma$. The sign of an even permutation is defined as $+1$, and the sign of an odd permutation is defined as $-1$.

The sign of the product of permutations is equal to the product of their signs, i.e.,

$$
\operatorname{sgn}(\pi\circ\sigma)=\operatorname{sgn}
\pi\cdot\operatorname{sgn}\sigma.
$$

That is to say, the composition of two permutations with the same parity is an even permutation, and the composition of two permutations with different parities is an odd permutation. This conclusion is obvious from the perspective of transposition decomposition.

In particular, a single transposition necessarily changes the parity of a permutation. Therefore, although the way a single permutation is decomposed into transpositions is not unique, the parity of the number of transpositions required is definite.

The sign of a permutation appears in the [Leibniz expansion of determinants](./linear-algebra/determinant.md#definition-via-full-permutations).

### Order of a Permutation

The **order** of a permutation is the smallest positive integer $a$ such that repeating the permutation $a$ times brings all elements back to their original positions. That is,

$$
\operatorname{ord}\sigma=\min\{a\in\mathbf N_+:\sigma^a=(1)\}.
$$

On a finite set, the order of every permutation is finite. This means that starting from the initial order, as long as a given sequence is repeatedly shuffled according to a fixed pattern, the arrangement can always be restored to its original state within a finite number of steps.

### Cycle Type of a Permutation

When a permutation of $n$ elements is decomposed into disjoint cycles, the **cycle type** of the permutation is the multiset of the lengths of these cycles. The lengths of these cycles form an integer partition of $n$. If the resulting decomposition contains $\alpha_k$ cycles of length $k$, the cycle type is often denoted as

$$
1^{\alpha_1}2^{\alpha_2}\cdots n^{\alpha_n},
$$

and these exponents satisfy $\sum_{k=1}^nk\alpha_k=n$.

Given a cycle type, the number of distinct permutations with this cycle type is

$$
\frac{n!}{1^{\alpha_1}2^{\alpha_2}\cdots n^{\alpha_n}\alpha_1!\alpha_2!\cdots\alpha_n!}.
$$

??? note "Analysis"
    This is because any permutation of $1\sim n$ can be split into a corresponding cycle decomposition according to the cycle type. However, the order of cycles of the same length does not affect the permutation, so the total count must be divided by $\prod_k\alpha_k!$. In addition, within the same cycle, the choice of the starting element does not affect the permutation, so we must also divide by $\prod_kk^{\alpha_k}$. This yields the formula above.

If only the number of cycles $k$ in the cycle decomposition is given, the number of distinct permutations is given by the [Stirling numbers of the first kind](./combinatorics/stirling.md#stirling-numbers-of-the-first-kind). The number of different cycle types is the [partition function](./combinatorics/partition.md) $p_n$ of $n$.

Properties such as the order and parity of a permutation can be easily determined from its cycle type.

Since the order of a $k$-cycle is $k$, and different cycles are disjoint, the order of a permutation $\sigma$ is

$$
\operatorname{lcm}\{k:\alpha_k>0\}.
$$

Similarly, since the parity of a $k$-cycle is opposite to the parity of $k$, the parity of a permutation $\sigma$ is the parity of

$$
\sum_k(k-1)\alpha_k=\sum_{k}k\alpha_k-\sum_{k}\alpha_k=n-c(\sigma)
$$

Here, $c(\sigma)$ is the number of cycles (including $1$-cycles, i.e., fixed points).

Cycle types play an important role in [Pólya Enumeration Theorem](./combinatorics/polya.md).

## Permutations

If the set $X$ itself has a natural order, the permutation $\sigma$ is often called a permutation (in the context of sequences) and represented by the single-line notation

$$
\sigma(1)\sigma(2)\cdots\sigma(n)
$$

Be careful not to confuse this with cycle notation.

### Inversions

In a permutation, if a larger number precedes a smaller number, the pair is said to form an **inversion**. The comparison here is carried out under the natural order.

The total number of inversions appearing in a permutation is called the **number of inversions** of the permutation. The number of inversions of a permutation is the minimum number of adjacent swaps required to restore it to the sorted (ascending) order. Therefore, the parity of the number of inversions of a permutation is consistent with the parity of the corresponding permutation. This can serve as an equivalent definition of the parity of a permutation.

Algorithms for finding the number of inversions include [Merge Sort](../basic/merge-sort.md#inversion-count) or [Fenwick Tree](../ds/fenwick.md#global-inversion-count-global-two-dimensional-partial-order), both of which have a time complexity of $O(n\log n)$. The explanations of both algorithms are detailed in their respective chapters, and their reference implementations are given below.

??? example "Reference Implementation"
    === "Merge Sort"
        ```cpp
        #include <iostream>
        #include <vector>

        // Merge sort and count inversions.
        long long merge_sort(std::vector<int>& nums, int b, int e) {
          // Return 0 when length <= 1.
          if (e - b <= 1) return 0;
          long long res = 0;
          int m = (b + e) / 2;
          // Merge_sort two halves.
          res += merge_sort(nums, b, m);
          res += merge_sort(nums, m, e);
          // Temporary vector to store sorted array.
          std::vector<int> tmp(e - b);
          int i = b, j = m, k = 0;
          while (i < m && j < e) {
            if (nums[j] < nums[i]) {
              tmp[k] = nums[j++];
              // In this case, all elements in [i,m) are larger than element j.
              res += m - i;
            } else {
              tmp[k] = nums[i++];
            }
            ++k;
          }
          // Deal with remaining elements.
          for (; i < m; ++i, ++k) {
            tmp[k] = nums[i];
          }
          for (; j < e; ++j, ++k) {
            tmp[k] = nums[j];
          }
          // Copy back to original vector.
          for (i = b, k = 0; i < e; ++i, ++k) {
            nums[i] = tmp[k];
          }
          return res;
        }

        int main() {
          int n;
          std::cin >> n;
          std::vector<int> nums(n);
          for (int& num : nums) {
            std::cin >> num;
          }
          std::cout << merge_sort(nums, 0, n);
          return 0;
        }
        ```
    
    === "Fenwick Tree"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <unordered_map>
        #include <vector>

        // A simple BIT implementation.
        class BIT {
          int n;
          std::vector<int> su;

         public:
          BIT(int n) : n(n), su(n + 1) {}

          // Add v to the x-th number.
          void add(int x, int v) {
            for (; x <= n; x += x & (-x)) {
              su[x] += v;
            }
          }

          // Get the cumulative sum till the x-th number.
          int query(int x) {
            int res = 0;
            for (; x; x &= x - 1) {
              res += su[x];
            }
            return res;
          }
        };

        // Count inversions.
        long long solve(const std::vector<int>& nums) {
          // Discretization.
          std::vector<int> sorted(nums);
          std::sort(sorted.begin(), sorted.end());
          sorted.erase(std::unique(sorted.begin(), sorted.end()), sorted.end());
          std::unordered_map<int, int> ids;
          int m = sorted.size();
          for (int i = 0; i < m; ++i) {
            // Reverse the order.
            // Now a smaller id means a larger element.
            ids[sorted[i]] = m - i;
          }
          // Main part.
          BIT bit(m);
          long long res = 0;
          for (int num : nums) {
            int id = ids[num];
            // Get inversion pair (i,j) with j the current element.
            // Namely, count the number of elements larger than
            //     the current one but located before it.
            res += bit.query(id - 1);
            // Insert the current element to the BIT.
            bit.add(id, 1);
          }
          return res;
        }

        int main() {
          int n;
          std::cin >> n;
          std::vector<int> nums(n);
          for (int& num : nums) {
            std::cin >> num;
          }
          std::cout << solve(nums);
          return 0;
        }
        ```

### Order (Lexicographical Order)

Permutations can be compared with each other. Since each single-line notation is a string, the order of permutations is the [lexicographical order](../string/basic.md#lexicographical-order) on these strings.

In the C++ standard library header `<algorithm>`, `prev_permutation` and `next_permutation` can be used to find the previous and next permutations in lexicographical order, respectively.

### Rank

If the permutations of $n$ elements are listed in increasing lexicographical order, the position of a particular permutation in this sequence is its rank. It establishes a one-to-one correspondence between permutations and positive integers, and is often used for state compression in permutation-related problems.

In the Chinese competitive programming community, this rank is often referred to as "Cantor expansion" of a permutation, but this terminology is not strictly standard. A more rigorous statement is that the **Cantor expansion** of a permutation's rank corresponds to the **Lehmer code** of that permutation.

??? info "About "Cantor Expansion""
    As the name suggests, Cantor expansion refers to a method of expanding natural numbers into sequences. It can be viewed as a special base system, also known as [mixed radix numeral systems](./numeral-sys/base.md#mixed-radix-systems). In this system, the radix corresponding to different digit positions is not the same. For example, the decimal number $463_{10}$ can be expressed in the factorial base system as
    
    $$
    463_{10}=341010_{!}.
    $$
    
    which represents the following meaning:
    
    $$
    463=3\times 5!+4\times 4!+1\times 3!+0\times 2!+1\times 1!+0\times 0!.
    $$
    
    Cantor studied this type of mixed-radix numeral system, so the digit representation of natural numbers in this base is often called the Cantor expansion of the natural number.

??? example "Example"
    Readers who are unfamiliar with the calculation method of ranks can understand the basic idea of the following algorithm through this simple example.
    
    To calculate the rank of the permutation $\sigma=452631$, we need to calculate how many permutations have a lexicographical order smaller than $\sigma$, and then add $1$. The idea here is similar to [Digit DP](../dp/number.md), where we discuss digit by digit.
    
    -   For the $1$st digit to be smaller than $\sigma$, it can only be chosen from $\{1,2,3\}$, and the remaining $5$ digits can be chosen arbitrarily, resulting in $3\times 5!$ possible permutations;
    -   If the $1$st digit is also chosen as $4$, then for the $2$nd digit to be smaller than $\sigma$, it can only be chosen from $\{1,2,3\}$ (here, $4$ has already been chosen), and the remaining $4$ digits can be chosen arbitrarily, resulting in $3\times 4!$ possible permutations;
    -   Similarly, when the first $2$ digits match $\sigma$, for the $3$rd digit to be smaller than $\sigma$, it can only be chosen from $\{1\}$, and the remaining $3$ digits can be chosen arbitrarily, resulting in $1\times 3!$ possible permutations;
    -   When the first $3$ digits match $\sigma$, for the $4$th digit to be smaller than $\sigma$, it can only be chosen from $\{1,3\}$, and the remaining $2$ digits can be chosen arbitrarily, resulting in $2\times 2!$ possible permutations;
    -   When the first $4$ digits match $\sigma$, for the $5$th digit to be smaller than $\sigma$, it can only be chosen from $\{1\}$, and the remaining $1$ digit can be chosen arbitrarily, resulting in $1\times 1!$ possible permutations;
    -   When the first $5$ digits match $\sigma$, the choice for the $6$th digit cannot yield a permutation smaller than $\sigma$, resulting in $0\times 0!$ possible permutations.
    
    Therefore, the rank of the permutation $\sigma$ is
    
    $$
    1+3\times 5!+3\times 4!+1\times 3!+2\times 2!+1\times 1!+0\times 0!=444.
    $$
    
    For different permutations, the crucial point is to determine the coefficients in front of the factorials. In fact, these coefficients are precisely the number of elements that appear after that position yet are smaller than the element at that position.

From the example, we can see that the algorithm for finding the rank of a given permutation can be divided into two steps:

1.  Convert the given permutation of length $n$ into its Lehmer code, which is a sequence $L_\sigma$ of length $n$, where the $i$-th digit is

    $$
    L_\sigma(i)=\#\{j>i:\sigma(j)<\sigma(i)\},
    $$

    That is, the number of elements that appear after the $i$-th position in the permutation but are smaller than $\sigma(i)$. It equals the rank (minus one) of the given element among the unused elements.

2.  Treat the Lehmer code as the Cantor expansion of a natural number, find the original natural number, and add $1$. In other words, the final rank is equal to

    $$
    \operatorname{rank}\sigma=1+L_\sigma(1)(n-1)!+L_\sigma(2)(n-2)!+\cdots+L_\sigma(n)0!.
    $$

To solve the inverse problem—given the rank, find the corresponding permutation—simply reverse the above process. The sum of the numbers in the Lehmer code obtained during this process is the number of inversions of the permutation.

When implementing this in code, the key is to quickly compute "the rank of a given element among the unused elements" (when finding the rank) and "the element of a given rank among the unused elements" (when finding the permutation). These can be maintained using data structures such as [Fenwick Tree](../ds/fenwick.md) or [Segment Tree](../ds/seg.md). The time complexity for both forward and reverse operations is $O(n\log n)$.

??? example "Reference Implementation"
    === "Find the Rank of a Given Permutation"
        ```cpp
        #include <iostream>
        #include <vector>

        // A simple BIT implementation.
        class BIT {
          int n;
          std::vector<int> su;

         public:
          BIT(int n) : n(n), su(n + 1) {}

          // Add v to the x-th number.
          void add(int x, int v) {
            for (; x <= n; x += x & (-x)) {
              su[x] += v;
            }
          }

          // Get the cumulative sum till the x-th number.
          int query(int x) {
            int res = 0;
            for (; x; x &= x - 1) {
              res += su[x];
            }
            return res;
          }
        };

        // Get the rank of a permutation of 1~n.
        long long find_rank(const std::vector<int>& nums) {
          int n = nums.size();
          BIT bit(n);
          long long fac = 1;
          long long res = 0;
          // Reverse iteration.
          for (int i = n - 1; i >= 0; --i) {
            // Count the number of elements smaller than the current one.
            res += bit.query(nums[i] - 1) * fac;
            // Insert the current element into the BIT.
            bit.add(nums[i], 1);
            // Update the factorial.
            fac *= n - i;
          }
          return res + 1;
        }

        int main() {
          int n;
          std::cin >> n;
          std::vector<int> nums(n);
          for (int& num : nums) {
            std::cin >> num;
          }
          std::cout << find_rank(nums);
          return 0;
        }
        ```
    
    === "Find the Permutation of a Given Rank"
        ```cpp
        #include <cmath>
        #include <iostream>
        #include <vector>

        // A simple BIT implementation.
        class BIT {
          int n;
          std::vector<int> su;

         public:
          BIT(int n) : n(n), su(n + 1) {}

          // Fill the BIT with one.
          void fill() {
            for (int x = 1; x <= n; ++x) {
              su[x] += x & (-x);
            }
          }

          // Add v to the x-th number.
          void add(int x, int v) {
            for (; x <= n; x += x & (-x)) {
              su[x] += v;
            }
          }

          // Get the k-th smallest element.
          int find_kth(int k) {
            int ps = 0, x = 0;
            for (int i = log2(n); i >= 0; --i) {
              x += 1 << i;
              if (x >= n || ps + su[x] >= k) {
                x -= 1 << i;
              } else {
                ps += su[x];
              }
            }
            return x + 1;
          }
        };

        // Find the k-th permutation of 1~n.
        std::vector<int> find_permutation(int n, long long k) {
          --k;
          // Expand rank to Lehmer code.
          std::vector<int> lehmer(n);
          for (int i = 1; i <= n; ++i) {
            lehmer[n - i] = k % i;
            k /= i;
          }
          BIT bit(n);
          // Set all values in BIT to one.
          bit.fill();
          std::vector<int> res(n);
          for (int i = 0; i < n; ++i) {
            // Find the lehmer[i]-th smallest unused element.
            res[i] = bit.find_kth(lehmer[i] + 1);
            // Remove it from the BIT.
            bit.add(res[i], -1);
          }
          return res;
        }

        int main() {
          int n;
          long long k;
          std::cin >> n >> k;
          auto res = find_permutation(n, k);
          for (int num : res) {
            std::cout << num << ' ';
          }
          return 0;
        }
        ```

## References and Notes

-   [Permutation - Wikipedia](https://en.wikipedia.org/wiki/Permutation)
-   [Lehmer code - Wikipedia](https://en.wikipedia.org/wiki/Lehmer_code)
-   [Factorial number system - Wikipedia](https://en.wikipedia.org/wiki/Factorial_number_system)
