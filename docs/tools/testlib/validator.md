Prerequisite Knowledge: [General](./general.md)

This page will briefly introduce the concept and usage of validators.

## Overview

A validator is used to check the validity of generated test data. When problem setters have prepared test data for a problem but are worried that the data might be invalid (violating the problem's constraints—such as integer overflow, disconnected graphs, or failure to form a tree), they typically use a validator to check it.[^ref1]

Because Codeforces supports the hack feature, all problems on Codeforces must have a validator. UOJ is the same. [Polygon](../polygon.md) has built-in support for validators.

## Usage

Simply run `./val` in the command line. Data is provided via standard input (stdin). If you want to read from a file, you can use `./val < a.in`.

If the data is valid, nothing is printed and it returns `0`; otherwise, it prints an error message and returns a non-zero value.

## Tips

- When writing a validator, you must not make any assumptions about the data being validated, as it may contain anything. Therefore, problem setters must check for all kinds of illegal conditions (using Testlib will greatly simplify this process).
    - For example, when inputting a tree with $n$ vertices, the main task is to check whether $n$ is within the valid range and whether the input actually forms a tree. However, you must not omit checking the range of the endpoints of the edges after checking the range of $n$, as this may lead to a validator RE (Runtime Error).
    - Even if it won't cause an RE, you should still check it, otherwise your error message will be incorrect. Taking the above example as an example, if you don't check it, the error message might be "not a tree", but the correct error message should be "edge endpoint is not between $[1, n]$".
- Do not make any assumptions about the contestants' reading methods. Therefore, you must ensure that data passing the validation strictly complies with the input format.
    - For example, a contestant might read numbers character by character, reading only a single space between numbers. Therefore, when writing a validator, you must explicitly read every whitespace character in the data (such as spaces and newlines).
- Do not forget `inf.readEof()` at the end.
- If the problem is open for hacking (or in other words, the validator's error messages will be visible to others), please make the error messages as friendly as possible.
    - Use "item aliases" when reading variables.
    - When the expression used in a check is not straightforward, use `ensuref` instead of `ensure`.

## Example

The following is the validator for [CF Gym 100541A - Stock Market](https://codeforces.com/gym/100541/problem/A):

```cpp
#include "testlib.h"

int main(int argc, char* argv[]) {
  registerValidation(argc, argv);
  int testCount = inf.readInt(1, 10, "testCount");
  inf.readEoln();

  for (int i = 0; i < testCount; i++) {
    int n = inf.readInt(1, 100, "n");
    inf.readSpace();
    inf.readInt(1, 1000000, "w");
    inf.readEoln();

    for (int i = 0; i < n; ++i) {
      inf.readInt(1, 1000, "p_i");
      if (i < n - 1) inf.readSpace();
    }
    inf.readEoln();
  }

  inf.readEof();
}
```

## External Links

- [More Examples of Validators](https://github.com/MikeMirzayanov/testlib/tree/master/validators)
- [`testlib.h` GitHub Repository by MikeMirzayanov/testlib](https://github.com/MikeMirzayanov/testlib)

## References and Notes

[^ref1]: [Validators with testlib.h - Codeforces](https://codeforces.com/blog/entry/18426)
