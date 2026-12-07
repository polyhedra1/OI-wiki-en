author: Xeonacid, sshwy

If you are creating an algorithmic competition problem using C++, Testlib is an excellent helper tool for writing related programs (generators, validators, checkers, and interactors). It is an essential tool for problem setters in Russia and several other countries, and is used in many competitions such as ROI, ICPC Regional Contests, and all Codeforces rounds...

The Testlib library consists of a single file named `testlib.h`. To use it, simply include `#include "testlib.h"` at the beginning of your program.

Specific uses of Testlib:

-   Writing [Generators](./generator.md), i.e., data generators.
-   Writing [Validators](./validator.md), i.e., data validators, to determine whether generated data meets the problem requirements, such as data ranges, formats, etc.
-   Writing [Interactors](./interactor.md), for interactive problems.
-   Writing [Checkers](./checker.md), i.e., [Special Judges](../special-judge.md).

Testlib is fully compatible with [Polygon](https://polygon.codeforces.com/), the problem-setting platform developed by Codeforces.

`testlib.h` was ported from `testlib.pas` in 2005 and is continuously updated. Testlib is compatible with the vast majority of compilers, such as VC++ and GCC g++, and supports C++11.

**This article is mainly translated from [Testlib - Codeforces](https://codeforces.com/testlib). The GitHub repository for `testlib.h` is [MikeMirzayanov/testlib](https://github.com/MikeMirzayanov/testlib).**
