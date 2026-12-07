author: zarttic, xk2013

## Overview

[CP Editor](https://github.com/cpeditor/cpeditor) is specifically designed for competitive programming. Unlike other IDEs primarily built for software development, it helps you automate compilation, execution, and testing, allowing you to focus entirely on algorithm design. It can even fetch sample test cases from various competitive programming websites and submit your code directly to [Codeforces](https://codeforces.com/)!

## Download and Installation

Refer to [Installation | CP Editor](https://cpeditor.org/en/docs/installation/).

## Basic Configuration

> CP Editor does not bundle a compiler internally; you need to install and configure a compiler yourself. If needed, please refer to the articles on compiler installation on this site [^compiler]. Of course, if you chose the installation package with the suffix `with-gcc-<GCC version>-llvm-<LLVM version>` when downloading, you can use the compiler bundled with CP Editor, located at `{Installation Directory}/mingw64/bin/`.

-   Set Default Language

    The default language of the editor is `C++`.

    ![cp-setting-lang-1](images/cp-setting-lang-1.png)

    ![cp-setting-lang-2](images/cp-setting-lang-2.png)

-   Set `C++` Command

    You need to set the necessary compilation commands according to your compiler.

    ![cp-setting-lang-3](images/cp-setting-lang-3.png)

-   Set Template

    The template used for automatic initialization when creating a new file. Note that CP Editor requires an `xxx.cpp` file as the template.

    ![cp-setting-lang-4](images/cp-setting-lang-4.png)

> Once you have completed the basic operations above, you can use the most essential features.

## Basic Features

-   Keyboard Shortcuts

    |                    Command                    |     Operation     |
    | :-------------------------------------------: | :---------------: |
    | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> |     Compile.      |
    | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> | Compile and Run.  |
    |          <kbd>Ctrl</kbd>+<kbd>R</kbd>         |       Run.        |
    |  <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>D</kbd>  | Run in Terminal.  |
    |          <kbd>Ctrl</kbd>+<kbd>K</kbd>         | Kill All Processes.|
    | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> |  Format Code.     |

    For details, you can consult the [Official Documentation](https://cpeditor.org/en/docs/preferences/key-bindings/).

-   Sample Testing

    You can copy the sample test cases from the problem statement, and CP Editor will automatically judge them. You can even set time limits!

    ![cp-setting-limits](images/cp-setting-limits.png)

    ![cp-judge-1](images/cp-judge-1.png)

    ![cp-judge-2](images/cp-judge-2.png)

    ![cp-judge-3](images/cp-judge-3.png)

    ![cp-judge-4](images/cp-judge-4.png)

## References

[^compiler]: [Compiler - OI Wiki](../compiler.md)
