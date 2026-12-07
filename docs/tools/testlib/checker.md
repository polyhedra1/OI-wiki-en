A checker, also known as a [Special Judge](../special-judge.md), is used to verify whether an answer is correct. Using Testlib allows us to avoid re-implementing many common tasks, making the writing process much simpler.

A checker reads the input file name, the contestant's output file name, and the standard output file name from command-line arguments, determines whether the contestant's output is correct, and returns a predefined result.

Please read the [General](./general.md) section before proceeding.

## A Simple Example

???+ note "Problem"
    Given two integers $a, b$ ($-1000 \le a, b \le 1000$), output their sum.

Obviously, this problem doesn't need a checker, but if you really wanted to write one, it could look like this:

```cpp
#include "testlib.h"

int main(int argc, char* argv[]) {
  registerTestlibCmd(argc, argv);

  int pans = ouf.readInt(-2000, 2000, "sum of numbers");

  // Assume standard output is correct, do not check its range
  // We will see later that this is unreasonable
  int jans = ans.readInt();

  if (pans == jans)
    quitf(_ok, "The sum is correct.");
  else
    quitf(_wa, "The sum is wrong: expected = %d, found = %d", jans, pans);
}
```

## Writing the `readAns` Function

Suppose you have a problem where both the input and output contain many numbers, such as: Given a DAG, find the longest path from $s$ to $t$ and output the path (there may be multiple, output any one).

Below is an example of a **bad** checker implementation.

### Bad Implementation

```cpp
#include "testlib.h"
//
#include <map>
#include <vector>
using namespace std;

map<pair<int, int>, int> edges;

int main(int argc, char* argv[]) {
  registerTestlibCmd(argc, argv);
  int n = inf.readInt();  // No need for readSpace() or readEoln()
  int m = inf.readInt();  // Because checking standard input validity in the checker is unnecessary
                          // (there is a validator)
  for (int i = 0; i < m; i++) {
    int a = inf.readInt();
    int b = inf.readInt();
    int w = inf.readInt();
    edges[make_pair(a, b)] = edges[make_pair(b, a)] = w;
  }
  int s = inf.readInt();
  int t = inf.readInt();

  // Read standard output
  int jvalue = 0;
  vector<int> jpath;
  int jlen = ans.readInt();
  for (int i = 0; i < jlen; i++) {
    jpath.push_back(ans.readInt());
  }
  for (int i = 0; i < jlen - 1; i++) {
    jvalue += edges[make_pair(jpath[i], jpath[i + 1])];
  }

  // Read contestant output
  int pvalue = 0;
  vector<int> ppath;
  vector<bool> used(n);
  int plen = ouf.readInt(2, n, "number of vertices");  // Must contain at least points s and t
  for (int i = 0; i < plen; i++) {
    int v = ouf.readInt(1, n, format("path[%d]", i + 1).c_str());
    if (used[v - 1])  // Check if each edge is used only once
      quitf(_wa, "vertex %d was used twice", v);
    used[v - 1] = true;
    ppath.push_back(v);
  }
  // Check validity of start and end points
  if (ppath.front() != s)
    quitf(_wa, "path doesn't start in s: expected s = %d, found %d", s,
          ppath.front());
  if (ppath.back() != t)
    quitf(_wa, "path doesn't finish in t: expected t = %d, found %d", t,
          ppath.back());
  // Check if there is an edge between adjacent points
  for (int i = 0; i < plen - 1; i++) {
    if (edges.find(make_pair(ppath[i], ppath[i + 1])) == edges.end())
      quitf(_wa, "there is no edge (%d, %d) in the graph", ppath[i],
            ppath[i + 1]);
    pvalue += edges[make_pair(ppath[i], ppath[i + 1])];
  }

  if (jvalue != pvalue)
    quitf(_wa, "jury has answer %d, participant has answer %d", jvalue, pvalue);
  else
    quitf(_ok, "answer = %d", pvalue);
}
```

This checker has two main problems:

1.  It assumes the standard output is correct. If the contestant's output is better than the standard output, it will be judged as WA, which is not ideal. Also, if the standard output is invalid, it will result in a WA. In both cases, the correct action is to return a Fail status.
2.  The code for reading the standard output and the contestant's output is duplicated. In this problem, writing the reading logic twice is not a big deal (it only requires a `for` loop), but if a problem has complex output, it will make your checker structure messy. Duplicate code significantly reduces maintainability, making it difficult to debug or modify formats.

Since the way to read the standard output and the contestant's output is identical, this is why we usually write a reading function that takes a stream as an argument.

### Good Implementation

```cpp
// clang-format off

#include "testlib.h"
#include <map>
#include <vector>
using namespace std;

map<pair<int, int>, int> edges;
int n, m, s, t;

// This function accepts a stream and reads from it
// Check path validity and return path length
// When stream is ans, all stream.quitf(_wa, ...)
// and failed readXxx() will return _fail instead of _wa
// That is, if the output is invalid, it returns _wa for contestant output,
// and _fail for standard output
int readAns(InStream& stream) {
  // Read output
  int value = 0;
  vector<int> path;
  vector<bool> used(n);
  int len = stream.readInt(2, n, "number of vertices");
  for (int i = 0; i < len; i++) {
    int v = stream.readInt(1, n, format("path[%d]", i + 1).c_str());
    if (used[v - 1]) {
      stream.quitf(_wa, "vertex %d was used twice", v);
    }
    used[v - 1] = true;
    path.push_back(v);
  }
  if (path.front() != s)
    stream.quitf(_wa, "path doesn't start in s: expected s = %d, found %d", s,
                 path.front());
  if (path.back() != t)
    stream.quitf(_wa, "path doesn't finish in t: expected t = %d, found %d", t,
                 path.back());
  for (int i = 0; i < len - 1; i++) {
    if (edges.find(make_pair(path[i], path[i + 1])) == edges.end())
      stream.quitf(_wa, "there is no edge (%d, %d) in the graph", path[i],
                   path[i + 1]);
    value += edges[make_pair(path[i], path[i + 1])];
  }
  return value;
}

int main(int argc, char* argv[]) {
  registerTestlibCmd(argc, argv);
  n = inf.readInt();
  m = inf.readInt();
  for (int i = 0; i < m; i++) {
    int a = inf.readInt();
    int b = inf.readInt();
    int w = inf.readInt();
    edges[make_pair(a, b)] = edges[make_pair(b, a)] = w;
  }
  int s = inf.readInt();
  int t = inf.readInt();
  
  int jans = readAns(ans);
  int pans = readAns(ouf);
  if (jans > pans)
    quitf(_wa, "jury has the better answer: jans = %d, pans = %d\n", jans,
          pans);
  else if (jans == pans)
    quitf(_ok, "answer = %d\n", pans);
  else  // (jans < pans)
    quitf(_fail, ":( participant has the better answer: jans = %d, pans = %d\n",
          jans, pans);
}
```

Note that with this approach, we also check if the standard output is valid. Writing a checker this way makes the program shorter and easier to understand and debug. This approach is also suitable for problems where you need to output YES (and a construction) or NO.

???+ note "Note"
    You can use the `InStream::ensure/ensuref()` functions to check certain constraints more concisely. For example, lines 23 to 25 in the example above can be equivalently written as:
    
    ```cpp
    stream.ensuref(!used[v - 1], "vertex %d was used twice", v);
    ```

???+ warning "Warning"
    Please avoid calling the **global** function `::ensure/ensuref()` inside `readAns`. This will cause the checker to return `_fail` instead of `_wa` for certain contestant outputs, leading to errors.

## Suggestions and Common Mistakes

-   Writing a `readAns` function really makes your checker excellent.

-   Always constrain the range when reading contestant output. If you forget to constrain certain variables and they are used as parameters, your checker might judge incorrectly or crash (RE).

    -   Bad Example

    ```cpp
    // ....
    int k = ouf.readInt();
    vector<int> lst;
    for (int i = 0; i < k; i++)  // k = 0 and k = -5 act the same here (loop body is skipped)
      lst.push_back(ouf.readInt());
    // But we don't want to accept a list of length -5, do we?
    // ....
    int pos = ouf.readInt();
    int x = A[pos];
    // Someone might output -42, 2147483456, or other invalid numbers causing checker RE
    ```

    -   Good Example

    ```cpp
    // ....
    int k = ouf.readInt(0, n);  // Invalid length will immediately result in WA instead of continuing to check and causing RE
    vector<int> lst;
    for (int i = 0; i < k; i++) lst.push_back(ouf.readInt());
    // ....
    int pos = ouf.readInt(0, (int)A.size() - 1);  // Prevent out of range
    int x = A[pos];
    // ....
    ```

-   Use item aliases.

-   Unlike a validator, a checker does not need to specifically check for whitespace characters. For example, for a checker that compares integers in order, we only need to determine whether the contestant's output integers correspond to the answer integers. The checker does not need to care about formatting issues, such as whether the contestant outputs one integer per line or all integers on a single line.

## Usage

Usually, we don't need to run it locally; the judging tool/OJ will handle everything for us. If necessary, you can run it from the command line in the following format:

```bash
./checker <input-file> <output-file> <answer-file> [<report-file> [<-appes>]]
```

## Some Predefined Checkers

Often, the work our checker needs to do is very simple (e.g., checking if an output integer is correct, or if a floating-point number meets precision requirements). [Testlib](https://github.com/MikeMirzayanov/testlib/tree/master/checkers) has already implemented these checkers, which can be used directly.

Some commonly used checkers include:

-   ncmp: Compares 64-bit integers in order.
-   rcmp4: Compares floating-point numbers in order, with a maximum acceptable error (absolute or relative) not exceeding $10^{-4}$ (there are also rcmp6, rcmp9, etc., for different precision requirements; they are used similarly to rcmp4).
-   wcmp: Compares strings in order (ignoring whitespace characters like spaces and newlines).
-   yesno: Compares YES and NO, case-insensitive.

    **This article is mainly translated from [Checkers with testlib.h - Codeforces](https://codeforces.com/blog/entry/18431). The GitHub repository for `testlib.h` is [MikeMirzayanov/testlib](https://github.com/MikeMirzayanov/testlib).**
