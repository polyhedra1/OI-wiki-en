author: i-Yirannn, Xeonacid, ouuan

## Introduction

`std::bitset` is a container in the standard library that stores `0/1` values with a fixed size. Strictly speaking, it does not belong to the STL.

??? note "bitset and the STL"
    > The C++ standard library provides some special container classes, the so-called container adapters (stack, queue, priority queue). In addition, a few classes provide a container-like interface (for example, strings, bitsets, and valarrays). All these classes are covered separately. Container adapters and bitsets are covered in Chapter 12.
    >
    > The C++ standard library provides not only the containers for the STL framework but also some containers that fit some special needs and provide simple, almost self-explanatory, interfaces. You can group these containers into either the so-called container adapters, which adapt standard STL containers to fit special needs, or a bitset, which is a container for bits or Boolean values. There are three standard container adapters: stacks, queues, and priority queues. In priority queues, the elements are sorted automatically according to a sorting criterion. Thus, the "next" element of a priority queue is the element with the "highest" value. A bitset is a bitfield with an arbitrary but fixed number of bits. Note that the C++ standard library also provides a special container with a variable size for Boolean values: vector.
    
    ——Excerpt from *The C++ Standard Library 2nd Edition*
    
    From this, it is clear that `bitset` does not belong to the STL, but is a "Special Container" in the standard library. In fact, as a container, it does not satisfy the requirements of STL containers. Even if one calls it an adapter, it does not rely on other STL containers for its underlying implementation.

Since memory addresses are byte-addressed rather than bit-addressed, a `bool` variable, although it can only represent `0/1`, still occupies 1 byte of memory.

`bitset` uses fixed optimizations to allow the eight bits of a single byte to store eight `0/1` values individually.

For a 4-byte `int` variable, in the context of storing only `0/1`, a `bitset` occupies only $1/32$ of the space, and the time required to calculate certain information is also $1/32$ of the original.

In some cases, `bitset` can improve program execution efficiency. Whether it optimizes complexity or the constant factor depends on the perspective of complexity analysis. Generally, the complexity of `bitset` is denoted in the following ways (assuming the original complexity is $O(n)$):

1.  $O(n)$: This notation assumes `bitset` does not optimize complexity at all.
2.  $O(\frac n{32})$: This notation is not strictly rigorous (constants should not appear in complexity), but it reflects that `bitset` can optimize the required time to $1/32$.
3.  $O(\frac n w)$, where $w=32$ (the word size of the computer): This notation is more widely accepted.
4.  $O(\frac n {\log w})$, where $w$ is the size of an integer variable on the computer.

Additionally, a specialization of `vector`, `vector<bool>`, stores data in the same way as `bitset`. The difference is that it supports dynamic resizing, whereas `bitset` is allocated at compile time, just like a standard static array. However, `bitset` provides useful library functions that are not only convenient but can sometimes implement SIMD to reduce constant factors. Furthermore, some behaviors of `vector<bool>` are inconsistent with `vector` (e.g., for `std::vector<bool> vec`, `&vec[0] + i` is not equal to `&vec[i]`). Therefore, `vector<bool>` is generally avoided.

## Usage

See [std::bitset - cppreference.com](https://en.cppreference.com/w/cpp/utility/bitset).

### Header File

```cpp
#include <bitset>
```

### Specifying Size

```cpp
std::bitset<1000> bs;  // a bitset with 1000 bits
```

### Constructors

-   `bitset()`: Every bit is set to `false`.
-   `bitset(unsigned long val)`: Sets the bits to the binary representation of `val`.
-   `bitset(const string& str)`: Sets the bits based on the `01` string `str`.

### Operators

-   `operator []`: Accesses a specific bit.

-   `operator ==`/`operator !=`: Compares whether the contents of two `bitsets` are identical.

-   `operator &`/`operator &=`/`operator |`/`operator |=`/`operator ^`/`operator ^=`/`operator ~`: Performs bitwise AND, OR, XOR, and NOT operations.

    Note: **`bitset` can only perform bitwise operations with another `bitset`**. If you need to perform bitwise operations with an integer, you must first convert the integer to a `bitset`.

-   `operator <<`/`operator >>`/`operator <<=`/`operator >>=`: Performs binary left shift/right shift.

Additionally, `bitset` supports C++ stream IO, allowing you to use `cin/cout` for input and output.

### Member Functions

-   `count()`: Returns the number of bits set to `true`.
-   `size()`: Returns the size of the `bitset`.
-   `test(pos)`: Its function is the same as `at()` in `vector`; the difference from the `[]` operator is that it performs bounds checking.
-   `any()`: Returns `true` if any bit is `true`, otherwise returns `false`.
-   `none()`: Returns `true` if all bits are `false`, otherwise returns `false`.
-   `all()`: Returns `true` if all bits are `true`, otherwise returns `false`.
-   1.  `set()`: Sets the entire `bitset` to `true`.
    2.  `set(pos, val = true)`: Sets a specific bit to `true` or `false`.
-   1.  `reset()`: Sets the entire `bitset` to `false`.
    2.  `reset(pos)`: Sets a specific bit to `false`. Equivalent to `set(pos, false)`.
-   1.  `flip()`: Flips every bit ($0\leftrightarrow1$, equivalent to XORing with a `bitset` of all `1`s).
    2.  `flip(pos)`: Flips a specific bit.
-   `to_string()`: Returns the string representation.
-   `to_ulong()`: Returns the `unsigned long` representation (`long` is the same as `int` on NT and 32-bit POSIX systems, and the same as `long long` on 64-bit POSIX systems).
-   `to_ullong()`: (Since **C++11**) Returns the `unsigned long long` representation.

Additionally, `libstdc++` contains some useful internal member functions[^bitset1]:

-   `_Find_first()`: Returns the index of the first `true` bit in the `bitset`. If no `true` bit exists, it returns the size of the `bitset`.
-   `_Find_next(pos)`: Returns the index of the first `true` bit after `pos` (at an index strictly greater than `pos`). If no `true` bit exists after `pos`, it returns the size of the `bitset`.

[^bitset1]: These are non-standard extensions provided by the GNU C++ library.

## Applications

### [LibreOJ β Round #2] Greedy Can Only Pass the Sample

This problem can be solved using DP. The transition equation is simple:

$f(i,j)$ represents whether the sum of squares of the first $i$ numbers can be $j$. Then $f(i,j)=\bigvee\limits_{k=a}^bf(i-1,j-k^2)$ (OR operation).

However, the complexity of a direct implementation is $O(n^5)$, which (seemingly) cannot pass.

We find that it can be optimized using `bitset` by shifting left and performing an OR operation:

??? note "Submission Record: [std::bitset](https://loj.ac/submission/395274)"
    ```cpp
    #include <bitset>
    #include <cstdio>
    #include <iostream>
    
    using namespace std;
    
    constexpr int N = 101;
    
    int n, a[N], b[N];
    bitset<N * N * N> f[N];
    
    int main() {
      int i, j;
    
      cin >> n;
    
      for (i = 1; i <= n; ++i) cin >> a[i] >> b[i];
    
      f[0][0] = 1;
    
      for (i = 1; i <= n; ++i) {
        for (j = a[i]; j <= b[i]; ++j) {
          f[i] |= (f[i - 1] << (j * j));
        }
      }
    
      cout << f[n].count();
    
      return 0;
    }
    ```

Since the implementation of libstdc++ packs `__CHAR_BIT__ * sizeof(unsigned long)` bits[^bitset2], which is $32$ on some platforms, we can write a custom `bitset` (only needing to support left-shift and OR operations) that packs $64$ bits (`__CHAR_BIT__ * sizeof(unsigned long long)`) to further optimize it:

??? note "Submission Record: [Custom bitset](https://loj.ac/submission/395619)"
    ```cpp
    #include <cstdio>
    #include <iostream>
    
    using namespace std;
    
    constexpr int N = 101;
    constexpr int W = 64;
    
    struct Bitset {
      unsigned long long a[N * N * N >> 6];
    
      void shiftor(const Bitset &y, int p, int l, int r) {
        int t = p - p / W * W;
        int tt = (t == 0 ? 0 : W - t);
        int to = (r + p) / W;
        int qaq = (p + W - 1) / W;
    
        for (int i = (l + p) / W; i <= to; ++i) {
          if (i - qaq >= 0) a[i] |= y.a[i - qaq] >> tt;
    
          a[i] |= ((y.a[i - qaq + 1] & ((1ull << tt) - 1)) << t);
        }
      }
    } f[N];
    
    int main() {
      int n, a, b, l = 0, r = 0, ans = 0;
    
      scanf("%d", &n);
    
      f[0].a[0] = 1;
    
      for (int i = 1; i <= n; ++i) {
        scanf("%d%d", &a, &b);
    
        for (int j = a; j <= b; ++j) f[i].shiftor(f[i - 1], j * j, l, r);
    
        l += a * a;
        r += b * b;
      }
    
      for (int i = l / W; i <= r / W; ++i)
        ans += __builtin_popcount(f[n].a[i] & 0xffffffffu) +
               __builtin_popcount(f[n].a[i] >> 32);
    
      printf("%d", ans);
    
      return 0;
    }
    ```

Additionally, a brute-force approach with several pruning techniques can also pass:

??? note "Submission Record: [Brute-force with pruning](https://loj.ac/submission/395673)"
    ```cpp
    #include <cstdio>
    #include <iostream>
    
    using namespace std;
    
    constexpr int N = 101;
    constexpr int W = 64;
    
    bool f[N * N * N];
    
    int main() {
      int n, i, j, k, a, b, l = 0, r = 0, ans = 0;
    
      scanf("%d", &n);
    
      f[0] = true;
    
      for (i = 1; i <= n; ++i) {
        scanf("%d%d", &a, &b);
        l += a * a;
        r += b * b;
    
        for (j = r; j >= l; --j) {
          f[j] = false;
    
          for (k = a; k <= b; ++k) {
            if (j - k * k < l - a * a) break;
    
            if (f[j - k * k]) {
              f[j] = true;
              break;
            }
          }
        }
      }
    
      for (i = l; i <= r; ++i) ans += f[i];
    
      printf("%d", ans);
    
      return 0;
    }
    ```

### [CF1097F Alex and a TV Show](https://codeforces.com/contest/1097/problem/F)

#### Problem Statement

You are given $n$ multisets and four types of operations:

1.  Set a multiset to contain a single number.
2.  Set a multiset to be the sum of two other multisets.
3.  Set a multiset to be the set of $\gcd$ values of every pair of elements chosen from two other multisets. That is: $A=\{\gcd(x,y)|x\in B,y\in C\}$.
4.  Query the count of a specific number in a multiset, **modulo 2**.

Number of multisets $10^5$, number of operations $10^6$, value range $7000$.

#### Approach

Seeing "modulo 2", one might think of using `bitset` to maintain each multiset.

In this case, operation 1 is a direct assignment, operation 2 is an XOR (because of modulo 2), and operation 4 is a direct query. But what about operation 3?

We can try to maintain the multiset of all divisors for each multiset. In this way, operation 3 becomes a bitwise AND.

We can precompute the `bitset` of divisors for every number in the value range, which solves operation 1. Operation 2 remains an XOR.

Now the problem is how to obtain the count of a specific number in a multiset from the multiset of its divisors.

Let the original multiset be $A$, and the multiset of its divisors be $A'$. To find the count of $x$ in $A$, we use [Möbius Inversion](../../math/number-theory/mobius.md):

$$
\begin{aligned}&\sum\limits_{i\in A}[\frac i x=1]\\=&\sum\limits_{i\in A}\sum\limits_{d|\frac i x}\mu(d)\\=&\sum\limits_{d\in A',x|d}\mu(\frac d x)\end{aligned}
$$

Since we are working modulo 2, $-1$ and $1$ are equivalent; we only need to check if $\frac d x$ contains any square factors. Therefore, we can precompute a `bitset` for each number in the value range representing the positions of its multiples that are square-free when divided by it. To find the answer, we perform a bitwise AND and then call `count()`.

With this, the complexity of a single query is $O(\frac v w)$ ($v=7000,\,w=32$).

As for the precomputation, $O(v\sqrt v)$ or $O(v^2)$ is simple, while the $O(v\log v)$ approach (based on the harmonic series) is shown in the code below.

??? note "Reference Code"
    ```cpp
    #include <bitset>
    #include <cctype>
    #include <cmath>
    #include <cstdio>
    #include <iostream>
    
    using namespace std;
    
    int read() {
      int out = 0;
      char c;
      while (!isdigit(c = getchar()));
      for (; isdigit(c); c = getchar()) out = out * 10 + c - '0';
      return out;
    }
    
    constexpr int N = 100005;
    constexpr int M = 1000005;
    constexpr int V = 7005;
    
    bitset<V> pre[V], pre2[V], a[N], mu;
    int n, m, tot;
    char ans[M];
    
    int main() {
      int i, j, x, y, z;
    
      n = read();
      m = read();
    
      mu.set();
      for (i = 2; i * i < V; ++i) {
        for (j = 1; i * i * j < V; ++j) {
          mu[i * i * j] = 0;
        }
      }
      for (i = 1; i < V; ++i) {
        for (j = 1; i * j < V; ++j) {
          pre[i * j][i] = 1;
          pre2[i][i * j] = mu[j];
        }
      }
    
      while (m--) {
        switch (read()) {
          case 1:
            x = read();
            y = read();
            a[x] = pre[y];
            break;
          case 2:
            x = read();
            y = read();
            z = read();
            a[x] = a[y] ^ a[z];
            break;
          case 3:
            x = read();
            y = read();
            z = read();
            a[x] = a[y] & a[z];
            break;
          case 4:
            x = read();
            y = read();
            ans[tot++] = ((a[x] & pre2[y]).count() & 1) + '0';
            break;
        }
      }
    
      printf("%s", ans);
    
      return 0;
    }
    ```

### Combining with the Sieve of Eratosthenes

The high continuous read/write efficiency of `bitset` makes it very suitable for generating prime tables when combined with the [Sieve of Eratosthenes](../../math/number-theory/sieve.md#sieve-of-eratosthenes).

The usage is simple: replace the boolean array in the Sieve of Eratosthenes with a `bitset`.

??? note "Speed Test"
    Tested using [Quick C++ Benchmarks](https://quick-bench.com) with `GCC 13.2` and compilation flags `-std=c++20 -O2`.
    
    | Algorithm | Function Name |
    | :--- | :--- |
    | Eratosthenes + C-style bool array, not storing primes | `Eratosthenes_CArray` |
    | Eratosthenes + `vector<bool>`, not storing primes | `Eratosthenes_vector` |
    | Eratosthenes + `bitset`, not storing primes | `Eratosthenes_bitset` |
    | Eratosthenes + C-style bool array, storing primes | `Eratosthenes_CArray_sp` |
    | Eratosthenes + `vector<bool>`, storing primes | `Eratosthenes_vector_sp` |
    | Eratosthenes + `bitset`, storing primes | `Eratosthenes_bitset_sp` |
    | Euler Sieve + C-style bool array | `Euler_CArray` |
    | Euler Sieve + `vector<bool>` | `Euler_vector` |
    | Euler Sieve + `bitset` | `Euler_bitset` |
    
    -   When the Sieve of Eratosthenes **stores** the found primes:
    
        -   [Test results](https://quick-bench.com/q/iQL9FhsZ6PVV81HKABsidRw8hB8) for $N=5 \times 10^7 + 1$:
    
            ![](./images/bitset-5e7sp.png)
        -   [Test results](https://quick-bench.com/q/pwEamEFUW-6nXeXEALRsYPd8FWI) for $N=10^8 + 1$:
    
            ![](./images/bitset-1e8sp.png)
    -   When the Sieve of Eratosthenes **does not store** the found primes:
    
        -   [Test results](https://quick-bench.com/q/rg2mCUxT02a44w9fWvHtZoNTJyU) for $N=5 \times 10^7 + 1$:
    
            ![](./images/bitset-5e7.png)
        -   [Test results](https://quick-bench.com/q/lusNWxWsR0VXoRBof7uBtqfvJuY) for $N=10^8 + 1$:
    
            ![](./images/bitset-1e8.png)
    
    From the test results, we can conclude:
    
    1.  The $O(n \log \log n)$ Sieve of Eratosthenes, when optimized with `bitset` or `vector<bool>`, can outperform the $O(n)$ Euler Sieve in terms of performance.
    2.  The optimization effect of using `bitset` or `vector<bool>` on the Euler Sieve is not significant in most cases.
    3.  The optimization effect of `bitset` is slightly better than `vector<bool>`.

??? note "Reference Code"
    Requires [google/benchmark](https://github.com/google/benchmark).
    
    ```cpp
    #include <benchmark/benchmark.h>
    #include <bits/stdc++.h>
    using namespace std;
    using u32 = uint32_t;
    using u64 = uint64_t;
    
    #define ERATOSTHENES_STORAGE_PRIME
    #define ENABLE_EULER
    constexpr u32 N = 5e7 + 1;
    
    #ifndef ERATOSTHENES_STORAGE_PRIME
    
    void Eratosthenes_CArray(benchmark::State &state) {
      static bool is_prime[N];
      for (auto _ : state) {
        fill(is_prime, is_prime + N, true);
        is_prime[0] = is_prime[1] = false;
        for (u32 i = 2; (u64)i * i < N; ++i)
          if (is_prime[i])
            for (u32 j = i * i; j < N; j += i) is_prime[j] = false;
        benchmark::DoNotOptimize(0);
      }
    }
    
    BENCHMARK(Eratosthenes_CArray);
    
    void Eratosthenes_vector(benchmark::State &state) {
      static vector<bool> is_prime(N);
      for (auto _ : state) {
        fill(is_prime.begin(), is_prime.end(), true);
        is_prime[0] = is_prime[1] = false;
        for (u32 i = 2; (u64)i * i < N; ++i)
          if (is_prime[i])
            for (u32 j = i * i; j < N; j += i) is_prime[j] = false;
        benchmark::DoNotOptimize(0);
      }
    }
    
    BENCHMARK(Eratosthenes_vector);
    
    void Eratosthenes_bitset(benchmark::State &state) {
      static bitset<N> is_prime;
      for (auto _ : state) {
        is_prime.set();
        is_prime.reset(0);
        is_prime.reset(1);
        for (u32 i = 2; (u64)i * i < N; ++i)
          if (is_prime[i])
            for (u32 j = i * i; j < N; j += i) is_prime.reset(j);
        benchmark::DoNotOptimize(0);
      }
    }
    
    BENCHMARK(Eratosthenes_bitset);
    
    #else
    
    void Eratosthenes_CArray_sp(benchmark::State &state) {
      static bool is_prime[N];
      for (auto _ : state) {
        vector<u32> prime;
        fill(is_prime, is_prime + N, true);
        is_prime[0] = is_prime[1] = false;
        for (u32 i = 2; (u64)i * i < N; ++i)
          if (is_prime[i])
            for (u32 j = i * i; j < N; j += i) is_prime[j] = false;
        for (u32 i = 2; i < N; ++i)
          if (is_prime[i]) prime.push_back(i);
        benchmark::DoNotOptimize(prime);
      }
    }
    
    BENCHMARK(Eratosthenes_CArray_sp);
    
    void Eratosthenes_vector_sp(benchmark::State &state) {
      static vector<bool> is_prime(N);
      for (auto _ : state) {
        vector<u32> prime;
        fill(is_prime.begin(), is_prime.end(), true);
        is_prime[0] = is_prime[1] = false;
        for (u32 i = 2; (u64)i * i < N; ++i)
          if (is_prime[i])
            for (u32 j = i * i; j < N; j += i) is_prime[j] = false;
        for (u32 i = 2; i < N; ++i)
          if (is_prime[i]) prime.push_back(i);
        benchmark::DoNotOptimize(prime);
      }
    }
    
    BENCHMARK(Eratosthenes_vector_sp);
    
    void Eratosthenes_bitset_sp(benchmark::State &state) {
      static bitset<N> is_prime;
      for (auto _ : state) {
        vector<u32> prime;
        is_prime.set();
        is_prime.reset(0);
        is_prime.reset(1);
        for (u32 i = 2; (u64)i * i < N; ++i)
          if (is_prime[i])
            for (u32 j = i * i; j < N; j += i) is_prime.reset(j);
        for (u32 i = 2; i < N; ++i)
          if (is_prime[i]) prime.push_back(i);
        benchmark::DoNotOptimize(prime);
      }
    }
    
    BENCHMARK(Eratosthenes_bitset_sp);
    
    #endif
    
    #ifdef ENABLE_EULER
    
    void Euler_CArray(benchmark::State &state) {
      static bool not_prime[N];
      for (auto _ : state) {
        vector<u32> prime;
        fill(not_prime, not_prime + N, false);
        not_prime[0] = not_prime[1] = true;
        for (u32 i = 2; i < N; ++i) {
          if (!not_prime[i]) prime.push_back(i);
          for (u32 pri_j : prime) {
            if (i * pri_j >= N) break;
            not_prime[i * pri_j] = true;
            if (i % pri_j == 0) break;
          }
        }
        benchmark::DoNotOptimize(prime);
      }
    }
    
    BENCHMARK(Euler_CArray);
    
    void Euler_vector(benchmark::State &state) {
      static vector<bool> not_prime(N);
      for (auto _ : state) {
        vector<u32> prime;
        fill(not_prime.begin(), not_prime.end(), false);
        not_prime[0] = not_prime[1] = true;
        for (u32 i = 2; i < N; ++i) {
          if (!not_prime[i]) prime.push_back(i);
          for (u32 pri_j : prime) {
            if (i * pri_j >= N) break;
            not_prime[i * pri_j] = true;
            if (i % pri_j == 0) break;
          }
        }
        benchmark::DoNotOptimize(prime);
      }
    }
    
    BENCHMARK(Euler_vector);
    
    void Euler_bitset(benchmark::State &state) {
      static bitset<N> not_prime;
      for (auto _ : state) {
        vector<u32> prime;
        not_prime.reset();
        not_prime.set(0);
        not_prime.set(1);
        for (u32 i = 2; i < N; ++i) {
          if (!not_prime[i]) prime.push_back(i);
          for (u32 pri_j : prime) {
            if (i * pri_j >= N) break;
            not_prime.set(i * pri_j);
            if (i % pri_j == 0) break;
          }
        }
        benchmark::DoNotOptimize(prime);
      }
    }
    
    BENCHMARK(Euler_bitset);
    
    #endif
    
    static void Noop(benchmark::State &state) {
      for (auto _ : state) benchmark::DoNotOptimize(0);
    }
    
    BENCHMARK(Noop);
    BENCHMARK_MAIN();
    ```

### Combining with Tree Decomposition

Combining `bitset` with tree decomposition can solve problems involving path information on trees. See [Data Structures/Tree Decomposition](../../ds/tree-decompose.md) for details.

### Combining with Mo's Algorithm

See [Miscellaneous/Mo's Algorithm with bitset](../../misc/mo-algo-with-bitset.md) for details.

### Calculating High-Dimensional Partial Orders

See [FHR Courseware](https://github.com/OI-wiki/libs/blob/master/lang/csl/FHR-分块bitset求高维偏序.pdf) for details.

## References and Notes

[^bitset1]: [libstdc++: SGI STL extensions](https://gcc.gnu.org/onlinedocs/libstdc++/libstdc++-html-USERS-4.4/a00994.html#g32541eb0d6581b915af48b5a51006dff)

[^bitset2]: [libstdc++: std::bitset<\_Nb> Class Template Reference](https://gcc.gnu.org/onlinedocs/libstdc++/libstdc++-html-USERS-4.4/a00219.html)
