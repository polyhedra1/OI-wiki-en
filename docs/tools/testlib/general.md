This page introduces some common states, objects, functions, usage methods, and precautions for Testlib checker/interactor/validator. Please read this page completely before reading other pages.

## Common States

| Result | Testlib Alias | Meaning |
| --- | --- | --- |
| Ok | `_ok` | The answer is correct. |
| Wrong Answer | `_wa` | The answer is incorrect. |
| Presentation Error | `_pe` | Presentation error. Note that many OJs, including Codeforces, do not distinguish between PE and WA. |
| Partially Correct | `_pc(score)` | The answer is partially correct. Restricted to test cases with partial points, where `score` is a non-negative integer ranging from $0$ (zero points) to $100$ (maximum possible score). (`quitfit+_pc` is only for compatibility with old Pascal-testlib; if you want to output partial points, it is recommended to use `quitp` [^1]) |
| Fail | `_fail` | In a validator, it indicates that the input is invalid and fails validation.<br>In a checker, it indicates an internal program error, incorrect standard output, or that the contestant's output is better than the standard output, which requires the attention of the judges/problem setters (i.e., there is a bug in the problem). |

Usually, the program's return value indicates the result, but there are also other methods: creating an XML output file, outputting information to stdout, or other locations... All of these are accomplished through the `quitf` function in the function table below.

## Common Objects

| Object | Meaning |
| --- | --- |
| `inf` | Input file stream |
| `ouf` | Contestant output stream |
| `ans` | Standard output stream |

## Common Functions

Non-member functions:

| Call | Meaning |
| --- | --- |
| `void registerTestlibCmd(int argc, char* argv[])` | Register the program as a checker |
| `void registerInteraction(int argc, char* argv[])` | Register the program as an interactor |
| `void registerValidation()`/`void registerValidation(int argc, char* argv[])` | Register the program as a validator |
| `void registerGen(int argc, char* argv[], int randomGeneratorVersion)` | Register the program as a generator<br>`randomGeneratorVersion` is recommended to be `1` |
| `void quit(TResult verdict, string message)`/`void quitf(TResult verdict, string message, ...)` | Terminate the program, return `verdict`, and output `message` |
| `void quitif(bool condition, TResult verdict, string message, ...)` | If `condition` holds, call `quitf(verdict, message, ...)` |
| `void quitp(F points, string message, ...)` | Terminate the program and return partial points. For most OJs (such as Luogu and UOJ), `points` needs to be a real number in $[0,1]$ representing the percentage score. For some other OJs (such as Lyrio), `points` needs to be a real number in $[0,100]$ (the OJ will automatically truncate the decimal part), representing the test case score on a percentage scale. |

Stream member functions:

| Call | Meaning |
| --- | --- |
| `char readChar()` | Read a character |
| `char readChar(char c)` | Read a character, which must be `c` |
| `char readSpace()` | Equivalent to `readChar(' ')` |
| `string readToken()`/`string readWord()` | Read a token, stopping at whitespace characters (spaces, tabs, EOLN, etc.) |
| `string readToken(string regex)`/`string readWord(string regex)` | Read a token, which must match `regex` |
| `long long readLong()` | Read a 64-bit integer |
| `long long readLong(long long L, long long R)` | Read a 64-bit integer, which must be between $[L, R]$ |
| `vector<long long> readLongs(int n, long long L, long long R)` | Read $n$ 64-bit integers, all of which must be between $[L, R]$ |
| `int readInt()`/`int readInteger()` | Read a 32-bit integer |
| `int readInt(int L, int R)`/`int readInteger(L, R)` | Read a 32-bit integer, which must be between $[L, R]$ |
| `vector<int> readInts(int n, int L, int R)`/`vector<int> readIntegers(int n, int L, int R)` | Read $n$ 32-bit integers, all of which must be between $[L, R]$ |
| `double readReal()`/`double readDouble()` | Read a double-precision floating-point number |
| `double readReal(double L, double R)`/`double readDouble(double L, double R)` | Read a double-precision floating-point number, which must be between $[L, R]$ |
| `double readStrictReal(double L, double R, int minPrecision, int maxPrecision)`/`double readStrictDouble(double L, double R, int minPrecision, int maxPrecision)` | Read a double-precision floating-point number, which must be between $[L, R]$, the number of decimal places must be between $[minPrecision, maxPrecision]$, and scientific notation or other abnormal formats are not allowed |
| `string readString()`/`string readLine()` | Read a line (including the newline character), and point the stream pointer to the beginning of the next line |
| `string readString(string regex)`/`string readLine(string regex)` | Read a line, which must match `regex` |
| `void readEoln()` | Read EOLN (reads `LF` under Linux environment, and `CR LF` under Windows environment) |
| `void readEof()` | Read EOF |
| `void quit(TResult verdict, string message)`/`void quitf(TResult verdict, string message, ...)` | Terminate the program. If `Stream` is `ouf`, return `verdict`, otherwise return `_fail`; output `message` |
| `void quitif(bool condition, TResult verdict, string message, ...)` | If `condition` holds, call `quitf(verdict, message, ...)` |

[^1]: Translator's Note: For legacy reasons or specific testlib versions, refer to actual testlib documentation regarding `quitp`.

To be continued...

## Minimal Regular Expressions

A portion of the input functions above support the "Minimal Regular Expressions" feature, as described below:

-   Character sets. For example, `[a-z]` matches all lowercase English letters, and `[^a-z]` matches any character except lowercase English letters.
-   Ranges. For example, `[a-z]{1,5}` matches a string of length within the range $[1,5]$ consisting only of lowercase English letters.
-   "OR" operator. For example, `mike|john` matches either `mike` or `john`.
-   "Optional" operator. For example, `-?[1-9][0-9]{0,3}` matches a non-zero integer in the range $[-9999,9999]$ (notice the optional minus sign).
-   "Repetition" operator. For example, `[0-9]*` matches zero or more digits, and `[0-9]+` matches one or more digits.
-   Note that the regular expressions here are "greedy" (repetition will match as many characters as possible). For example, `[0-9]?1` will fail to match `1` (because `[0-9]?` matches `1`, leaving the remaining `1` in the template string unmatched).

## Include testlib.h First

Make sure that `testlib.h` is the **first** header file you include. Testlib overrides/disables (via name collisions) certain randomization-related functions (such as `random()`) to ensure that random results are environment-independent. This is extremely important for generators, which will be explained in detail on the [Generator page](./generator.md).

## Using Item Aliases

It is recommended to pass an additional `string` parameter at the end of restricted calls to functions like `readInt/readInteger/readLong/readDouble/readWord/readToken/readString/readLine`, representing the alias of the currently read item to make error messages readable. For example, using `inf.readInt(1, 100, "n")` instead of `inf.readInt(1, 100)` will yield an error message like `FAIL Integer parameter [name=n] equals to 0, violates the range [1, 100]`.

## Using `ensuref/ensure()`

These two functions are used to check whether a condition holds (similar to `assert()`). For example, to check $x_i \neq y_i$, we can write:

```cpp
ensuref(x[i] != y[i], "Graph can't contain loops");
```

You can also use C-style placeholders, such as:

```cpp
ensuref(s.length() % 2 == 0,
        "String 's' should have even length, but s.length()=%d",
        int(s.length()));
```

There is a simplified version called `ensure()`, which allows us to write `ensure(x > y)` directly without providing a description (and it does not support adding descriptions). If the condition is not met, the error message will be `FAIL Condition failed: "x > y"`. In many cases, such descriptions lacking context are unfriendly, so we usually use `ensuref()` with an additional explanation rather than `ensure()`.

???+ warning "Warning"
    Note the difference between global and member `ensuref/ensure()`
    
    The global functions `::ensuref/ensure()` are mostly used in generators and validators. If the check fails, they will uniformly return `_fail`.
    
    The member functions `InStream::ensuref/ensure()` are generally used to determine whether the participant's and reference program's outputs are valid. When the `InStream` is `ouf`, they return `_wa`; when it is `inf` (input data is generally not checked in the checker; this should be done in the validator) or `ans`, they return `_fail`. See [Checker - Writing the readAns Function](./checker.md#good-implementation) for details.

**This article is mainly translated and synthesized from the [Testlib - Codeforces](https://codeforces.com/testlib) series. The GitHub repository for `testlib.h` is [MikeMirzayanov/testlib](https://github.com/MikeMirzayanov/testlib).**

[^1]: [Issue Link](https://github.com/MikeMirzayanov/testlib/issues/115#issuecomment-863414940)
