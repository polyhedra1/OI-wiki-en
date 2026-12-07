author: H-J-Granger, Ir1d, ChungZH, Marcythm, StudyingFather, billchenchina, Suyun514, Psycho7, greyqz, Xeonacid, partychicken

This page mainly lists some useful tips and tricks in competitive programming.

## Leveraging Locality

Locality refers to the tendency of a program to reference data items that are close to other recently referenced data items, or the recently referenced data items themselves. Locality is divided into temporal locality and spatial locality.

For more details, please refer to [Loop Unroll](../lang/optimizations.md#loop-unroll) and [Code Layout Optimizations](../lang/optimizations.md#code-layout-optimizations).

## Loop Macro Definitions

The following code can be simplified using macro definitions:

```cpp
for (int i = 0; i < N; i++) {
  // Loop body omitted
}

// Simplify using macros
#define f(x, y, z) for (int x = (y), __ = (z); x < __; ++x)

// This way, loop code can be simplified to `f(i, 0, N)`. For example:
// a is a STL container
f(i, 0, a.size()) { ... }
```

In addition, here is another quite useful macro definition:

```cpp
#define _rep(i, a, b) for (int i = (a); i <= (b); ++i)
```

## Make Good Use of Namespaces

Using namespaces can make programs more readable and easier to debug.

??? note "Example Problem: NOI 2018 Dragon Slayer"
    ```cpp
    // NOI 2018 Dragon Slayer 40-point partial score code
    #include <algorithm>
    #include <cmath>
    #include <cstring>
    #include <iostream>
    using namespace std;
    long long n, m, a[100005], p[100005], aw[100005], atk[100005];
    
    namespace one_game {
    // Actually, variables can also be declared inside a namespace
    void solve() {
      for (int y = 0;; y++)
        if ((a[1] + p[1] * y) % atk[1] == 0) {
          cout << (a[1] + p[1] * y) / atk[1] << endl;
          return;
        }
    }
    }  // namespace one_game
    
    namespace p_1 {
    void solve() {
      if (atk[1] == 1) {  // solve 1-2
        sort(a + 1, a + n + 1);
        cout << a[n] << endl;
        return;
      } else if (m == 1) {  // solve 3-4
        long long k = atk[1], kt = ceil(a[1] * 1.0 / k);
        for (int i = 2; i <= n; i++)
          k = aw[i - 1], kt = max(kt, (long long)ceil(a[i] * 1.0 / k));
        cout << k << endl;
      }
    }
    }  // namespace p_1
    
    int main() {
      int T;
      cin >> T;
      while (T--) {
        memset(a, 0, sizeof(a));
        memset(p, 0, sizeof(p));
        memset(aw, 0, sizeof(aw));
        memset(atk, 0, sizeof(atk));
        cin >> n >> m;
        for (int i = 1; i <= n; i++) cin >> a[i];
        for (int i = 1; i <= n; i++) cin >> p[i];
        for (int i = 1; i <= n; i++) cin >> aw[i];
        for (int i = 1; i <= m; i++) cin >> atk[i];
        if (n == 1 && m == 1)
          one_game::solve();  // solve 8-13
        else if (p[1] == 1)
          p_1::solve();  // solve 1-4 or 14-15
        else
          cout << -1 << endl;
      }
      return 0;
    }
    ```

## Using Macros for Debugging

When testing locally, programmers often need to add debugging statements. When submitting to an Online Judge (OJ), however, these debugging statements must be entirely removed so that their output does not interfere with the system's evaluation of the program's output, which can be time-consuming. You can define macros to save time in such scenarios. The general program framework looks like this:

```cpp
#define DEBUG
#ifdef DEBUG
// do something when DEBUG is defined
#endif
// or
#ifndef DEBUG
// do something when DEBUG isn't defined
#endif
```

`#ifdef` checks whether the corresponding identifier has been defined via `#define` in the program; if so, it executes the subsequent statements. Meanwhile, `#ifndef` executes the subsequent statements when the corresponding identifier has *not* been defined.

Thus, by writing debugging code inside `#ifdef DEBUG` and the actual code to be submitted inside `#ifndef DEBUG`, you can easily test locally. When submitting the program, you only need to comment out the `#define DEBUG` line. Alternatively, you can avoid defining the identifier in the program itself and instead define the `DEBUG` identifier during compilation using the `-DDEBUG` compiler flag, which eliminates the need to modify the program upon submission.

Many OJs have enabled the `-DONLINE_JUDGE` compiler flag by default. Making good use of this feature can save a lot of time.

## Dueling (Stress Testing)

Dueling (or stress testing) is a verification or debugging method that checks correctness by comparing the outputs of two programs. You can compare the output of your own program with the output of another program to determine whether your own program is correct.

Since dueling needs to be executed repeatedly, it must be automated using batch scripts.

Specifically, dueling requires a [Data Generator](../tools/testlib/generator.md) and two programs whose outputs are to be compared.

Each time the data generator runs, it writes the generated data to an input file. By redirecting standard I/O, both programs read the data and write their outputs to designated files. Finally, the Windows `fc` command (or the Linux `diff` command) is used to compare the files and verify correctness. If an error is found, you can directly use the newly generated data for debugging.

The general framework of a dueling script is as follows:

```cpp
#include <cstdio>
#include <cstdlib>

int main() {
  // For Windows
  // Do not use file I/O during stress testing
  // Of course, this program can also be rewritten in batch form
  while (true) {
    system("gen.exe > test.in");  // The data generator writes generated data to the input file
    system("test1.exe < test.in > a.out");  // Get program 1 output
    system("test2.exe < test.in > b.out");  // Get program 2 output
    if (system("fc a.out b.out")) {
      // This statement compares input and output
      // fc returns 0 when outputs match, otherwise indicates differences
      system("pause");  // Convenient for viewing differences
      return 0;
      // This input data is already stored in the test.in file and can be used directly for debugging
    }
  }
}
```

## Memory Pool

When dynamically allocating memory, frequent use of `new`/`malloc` consumes a significant amount of time and space, and can even generate a large number of memory fragments that degrade program performance, potentially causing a program that is otherwise correct to get TLE or MLE.

In such cases, you need to use a "memory pool" technique: before actually using memory, you pre-allocate a certain amount of memory as a backup. When dynamic allocation is needed, you simply carve out a block directly from this backup memory.

In most OI problems, you can pre-calculate the maximum memory needed and request it all at once in a single allocation.

Example:

```cpp
// Request dynamic allocation for a 32-bit signed integer array:
int* newarr(int sz) {
  static int pool[MAXN], *allocp = pool;
  return allocp += sz, allocp - sz;
}

// Segment tree dynamic node creation code:
Node* newnode() {
  static Node pool[MAXN << 1], *allocp = pool - 1;
  return ++allocp;
}
```

## References

[Luogu Daily #86](https://studyingfather.blog.luogu.org/some-coding-tips-for-oiers)

*Algorithm Competitive Programming Introductory Classic: Exercises and Solutions*
