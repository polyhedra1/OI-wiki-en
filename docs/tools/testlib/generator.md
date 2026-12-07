A generator is a data generator. When data is large and hand-crafting it would be exhausting, we need it to help us automatically generate test data.

## A Simple Example

Generate two integers in the range $[1, n]$:

```cpp
// clang-format off

#include "testlib.h"
#include <iostream>

using namespace std;

int main(int argc, char* argv[]) {
  registerGen(argc, argv, 1);
  int n = atoi(argv[1]);
  cout << rnd.next(1, n) << " ";
  cout << rnd.next(1, n) << endl;
}
```

## Why Use Testlib?

Some people might say that writing a generator does not require Testlib, and that it is useless here. In fact, this is an incorrect idea. A good generator should satisfy this property: **under any environment, it produces the same output for the same input**. Writing a generator inevitably involves generating random values. The `rand()` function we usually use, or C++11's `mt19937`/`uniform_int_distribution`, may produce different outputs when operating systems differ, different compilers are used, or when run at different times (which is obviously true for the very common `srand(time(nullptr))`), and this introduces uncertainty into data generation.

Note that once Testlib is used, you must no longer use random number functions from the standard library such as `srand()` and `rand()`, otherwise a compilation error will occur. Therefore, **please ensure that all randomness-related functions use Testlib rather than those provided by the standard library.**

On the other hand, the random value generation functions in Testlib guarantee that identical calls will output identical values, regardless of the generator itself or the platform. In addition, it provides great convenience for generating random values with various constraints. For example, `rnd.next("[a-z]{1,10}")` will generate a string of length in the range $[1,10]$ with each character from `a` to `z` — quite convenient!

## What Can Testlib Do?

First, execute `registerGen(argc, argv, 1)` to initialize Testlib (where `1` is the Testlib version used, which usually remains unchanged). Then you can use the `rnd` object to generate random values. The random seed is taken from the hash of the command-line arguments. For a given generator `g.cpp`, `g 100` (Unix-Like) and `g.exe "100"` (Windows) will have the same output, whereas `g 100 0` will differ from them.

The type of the `rnd` object is `random_t`. You can create a new random value generation object, though you usually do not need to do so.

The object has many useful member functions. Here are some examples:

| Call                                         | Meaning                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rnd.next(4)`                                | Generates an integer uniformly at random in the range $[0, 4)$                                                                                                                                                                                                                                                                     |
| `rnd.next(4, 100)`                           | Generates an integer uniformly at random in the range $[4, 100]$                                                                                                                                                                                                                                                                   |
| `rnd.next(10.0)`                             | Generates a floating-point number uniformly at random in the range $[0, 10.0)$                                                                                                                                                                                                                                                     |
| <code>rnd.next("one \| two \| three")</code> | Returns one of the three strings `one`, `two`, or `three` uniformly at random                                                                                                                                                                                                                                                     |
| `rnd.wnext(4, t)`                            | `wnext()` is a function that generates a non-uniformly distributed value (with a skewed expectation)[^note1]. $t+1$ represents the number of times `next()` is called, and the maximum of the generated values is taken. For example, `rnd.wnext(3, 1)` is equivalent to `max({rnd.next(3), rnd.next(3)})`; `rnd.wnext(4, 2)` is equivalent to `max({rnd.next(4), rnd.next(4), rnd.next(4)})`. If $t < 0$, it is equivalent to calling $-t+1$ times and taking the minimum; if $t = 0$, it is equivalent to `next()`. |
| `rnd.any(container)`                         | Returns a reference to a random element within a container that supports random-access iterators (such as `std::vector` and `std::string`) uniformly at random                                                                                                                                                                   |

Appendix: Formal definition of `rnd.wnext(i,t)`:

$$
\operatorname{wnext}(i,t)=
\begin{cases}
\operatorname{next}(i) & t=0 \\
\max(\operatorname{next}(i),\operatorname{wnext}(i,t-1)) & t>0 \\
\min(\operatorname{next}(i),\operatorname{wnext}(i,t+1)) & t<0
\end{cases}
$$

Additionally, do not use `std::random_shuffle()`; please use `shuffle()` from Testlib, which also accepts a pair of iterators. It uses `rnd` to shuffle the sequence, thus satisfying the requirement of a "good generator" mentioned above.

## Example: Generating a Tree

Below is the main code for generating a tree, which accepts two parameters — the number of vertices and the stretch factor. For example, when $n=10, t=1000$, it tends to generate a path; when $n=10, t=-1000$, it tends to generate a star graph.

```cpp
#define forn(i, n) for (int i = 0; i < int(n); i++)

registerGen(argc, argv, 1);

int n = atoi(argv[1]);
int t = atoi(argv[2]);

vector<int> p(n);

/* Set parents for nodes 1..n-1 */
forn(i, n) if (i > 0) p[i] = rnd.wnext(i, t);

printf("%d\n", n);

/* Shuffle nodes 1..n-1 */
vector<int> perm(n);
forn(i, n) perm[i] = i;
shuffle(perm.begin() + 1, perm.end());

/* Add edges based on shuffled node order */
vector<pair<int, int>> edges;
for (int i = 1; i < n; i++)
  if (rnd.next(2))
    edges.push_back(make_pair(perm[i], perm[p[i]]));
  else
    edges.push_back(make_pair(perm[p[i]], perm[i]));

/* Shuffle edges */
shuffle(edges.begin(), edges.end());

for (int i = 0; i + 1 < n; i++)
  printf("%d %d\n", edges[i].first + 1, edges[i].second + 1);
```

## Generating Multiple Test Cases at Once

Just like when not using Testlib, you can simply redirect the output stream before each output. However, Testlib provides a helper function `startTest(test_index)`, which helps you redirect the output stream to the `test_index` file.

## Some Precautions

-   Strictly follow the problem's formatting requirements, such as spaces and newlines. Note that there should be a newline at the end of the file.
-   For large datasets, prefer `printf` over `cout` to improve performance. (It is not recommended to disable stream synchronization when using Testlib.)
-   Avoid UB (Undefined Behavior). For example, in the introductory code snippet of this article, if the output is written as `cout << rnd.next(1, n) << " " << rnd.next(1, n) << endl;`, the evaluation order of the `rnd.next()` calls is undefined.

## New Feature: Parsing Command-Line Arguments

Previously, we typically used code like `int n = atoi(argv[3]);`, but this is not ideal. There are several reasons:

-   It is unsafe if the third command-line argument does not exist;
-   The third command-line argument might not be a valid 32-bit integer.

Now, you can write: `int n = opt<int>(3)`. Meanwhile, you can also use `int64_t m = opt<int64_t>(1);`, `bool t = opt<bool>(2);`, and `string s = opt(4);`, etc.

Additionally, testlib also supports named arguments. If there are many parameters, readability like `g 10 20000 a true` would be much worse than `g -n10 -m200000 -t=a -increment`.

In this case, you can now use the following code in your generator:

```cpp
int n = opt<int>("n");
long long n = opt<long long>("m");
string t = opt("t");
bool increment = opt<bool>("increment");
```

You can freely mix positional and named argument retrieval methods.

The supported schemes for writing named arguments are as follows:

-   `--key=value` or `-key=value`;
-   `--key value` or `-key value` — if `value` is not the start of a new argument (does not start with a hyphen `-` or is not followed by letters after one/two hyphens);
-   `--k12345` or `-k12345` — if the key `k` is a single letter followed by numbers;
-   `-prop` or `--prop` — enables a boolean property.

Here are some examples:

```text
g1 -n1
g2 --len=4 --s=oops
g3 -inc -shuffle -n=5
g4 --length 5 --total 21 -ord
```

## More Examples

Can be found on [GitHub](https://github.com/MikeMirzayanov/testlib/tree/master/generators).

**This article is primarily translated from [Генераторы на testlib.h - Codeforces](https://codeforces.com/blog/entry/18291). New features are translated from [Testlib: Opts—parsing command line options](https://codeforces.com/blog/entry/72702). The GitHub repository for `testlib.h` is [MikeMirzayanov/testlib](https://github.com/MikeMirzayanov/testlib).**

[^note1]: In fact, when `i` is a floating-point number, `rnd.wnext(i, t)` follows a [Beta distribution](https://en.wikipedia.org/wiki/Beta_distribution) over $[0, i)$: when $t > 0$, it follows $i \cdot \mathrm{Beta}(t+1, 1)$; when $t < 0$, it follows $i \cdot \mathrm{Beta}(1, 1-t)$.
