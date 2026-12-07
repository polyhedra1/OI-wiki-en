author: CoelacanthusHex, qinyihao, StudyingFather, ksyx, NachtgeistW, CoderOJ, Enter-tainer, mcendu, Tiphereth-A, ayalhw, CCXXXI, Early0v0, HeRaNO, ouuan, swiftqwq, Xeonacid, xiaofu-15191

Before reading this section, please install GCC and gdb first. For detailed instructions, refer to the [Compiler](compiler.md) article.

## Compiling C++ Files Using g++ via Command Line

### Manual Compilation

Type `g++ a.cpp` in the command line to compile the file `a.cpp` (on Windows systems, you need to add the compiler's directory to the `PATH` environment variable beforehand).

You can add some compilation options during compilation:

-   `-o <filename>`: Specifies the filename of the executable output by the compiler.
-   `-g`: Adds debugging information during compilation (required for gdb debugging).
-   `-Wall`: Displays all compilation warning messages.
-   `-O1`, `-O2`, `-O3`, `-Ofast`: Optimizes the compiled program. Later optimization levels adopt more optimization techniques (enabling optimization will affect debugging with gdb).
-   `-DDEBUG`: Defines the `DEBUG` symbol during compilation (symbols can be changed arbitrarily, e.g., `-DONLINE_JUDGE` defines the `ONLINE_JUDGE` symbol).
-   `-UDEBUG`: Undefines the `DEBUG` symbol during compilation.
-   `-lm`, `-lgmp`: Links a specific library (here, math and gmp; the exact name used must be checked in the library documentation, but it is generally the same as the library name).

???+ note "Note"
    On Unix, if you use the math library (`math.h`) from the standard C library, you need to add the `-lm` parameter during compilation.[^have-to-link-libm-in-gcc]

???+ note "How to Increase Stack Size?"
    On Windows, you can use the compilation option `-Wl,--stack=536870912` to increase the stack size to 512 MB, where the number after the equals sign is the **number of bytes**.
    
    On Unix, use `ulimit -s [num]` to adjust the stack size of the **current terminal** to `[num]` **KiB**.

### Using GNU Make Built-in Rules[^gnu-make-built-in-rules]

For C/C++ program source code named `qwq.c/cpp`, you can use `make qwq` to automatically compile it into a corresponding program named `qwq`.

If you need to add extra compilation options, you can use `export CFLAGS="xxx"` (for C programs) or `export CXXFLAGS="xxx"` (for C++ programs) to specify them. If you need to add extra precompilation options, you can use `export CPPFLAGS="xxx"` to specify them. The above setting methods can also be written like `CFLAGS="xxx" CPPFLAGS="xxx" make qwq` to specify environment variables used in a single command execution.

### Sanitizers

#### Introduction

Sanitizers are tools integrated into compilers for debugging C/C++ code. They check for runtime errors such as out-of-bounds memory access and undefined behavior by injecting checking code during the compilation process.

They are categorized into the following types:

-   AddressSanitizer[^address-sanitizer]: Detects out-of-bounds accesses to heaps, stacks, and global variables, invalid memory deallocations, and memory leaks (experimental).
-   ThreadSanitizer[^thread-sanitizer]: Detects data races in multi-threaded programs.
-   MemorySanitizer[^memory-sanitizer]: Detects reads of uninitialized memory.
-   UndefinedBehaviorSanitizer[^ub-san]: Detects undefined behavior.

#### Usage

The latest versions of clang++, g++, and MSVC (partially supported) have built-in sanitizers, but their features and usage differ. Taking clang++ as an example, its usage is as follows:

```console
$ clang++ -fsanitize=<name> test.cc
```

Where `<name>` is the feature to be enabled (a sanitizer can be understood as a collection of features), for example:

```console
$ clang++ -fsanitize=memory test.cc # Enable MemorySanitizer
$ clang++ -fsanitize=signed-integer-overflow test.cc # Enable signed integer overflow detection
```

Afterwards, simply run the executable as usual. If the sanitizer detects an error, it will output to the `stderr` stream, for example:

```console
$ ./a.out
test.cc:3:5: runtime error: signed integer overflow: 2147483647 + 1 cannot be represented in type 'int'
```

???+ warning "Warning"
    g++ on Windows does not support sanitizers; you need to use a [modified MinGW64](https://github.com/ssbssa/gcc/releases) or use another compiler.
    
    MSVC from version 16.0 up to version 17.14 only supports AddressSanitizer.

#### Time/Memory Cost

Obviously, these debugging tools will severely increase the running time and memory consumption of the code. The time and memory costs of using them are as follows:

| Name | Memory Multiplier | Time Multiplier |
| :--- | :--- | :--- |
| AddressSanitizer | N/A | 2 |
| ThreadSanitizer | 5\~15 | 5\~10 |
| MemorySanitizer | N/A | 3 |
| UndefinedBehaviorSanitizer | N/A | N/A |

## Debugging Using gdb via Command Line

```console
$ g++ a.cpp -o a -g
$ gdb ./a
GNU gdb (Ubuntu 12.1-0ubuntu1~22.04.2) 12.1
Copyright (C) 2022 Free Software Foundation, Inc.
License GPLv3+: GNU GPL version 3 or later <http://gnu.org/licenses/gpl.html>
This is free software: you are free to change and redistribute it.
There is NO WARRANTY, to the extent permitted by law.
Type "show copying" and "show warranty" for details.
This GDB was configured as "x86_64-linux-gnu".
Type "show configuration" for configuration details.
For bug reporting instructions, please see:
<https://www.gnu.org/software/gdb/bugs/>.
Find the GDB manual and other documentation resources online at:
    <http://www.gnu.org/software/gdb/documentation/>.
--Type <RET> for more, q to quit, c to continue without paging--
```

Press `c` to continue. Then the prompt `Reading symbols from [filename]...` appears, and when the `(gdb)` prompt appears, you can input commands to debug.

Here is a categorized list of commonly used commands:

### Basic gdb Commands

| Command | Description |
| ------- | ----------- |
| `help` | Displays help information |
| `quit` | Exits gdb |
| `file [filename]` | Loads the program `[filename]` to be debugged |

### Execution Control Commands

| Command | Description |
| ------- | ----------- |
| `run` | Runs the program until a breakpoint is encountered or the program ends |
| `continue` | Continues running until a breakpoint is encountered or the program ends |
| `next` | Executes a single step, stepping over function calls |
| `step` | Executes a single step, stepping into function calls |
| `finish` | Runs until the current function returns, then stops and waits for commands |
| `until [num]` | Runs until the specified line number `[num]` is reached, then stops and waits for commands |
| `break [num]` | Sets a breakpoint at line `[num]`, stopping when the program reaches this line to wait for commands |
| `condition [id] [p]` | Sets the condition for the breakpoint with ID `[id]`; the breakpoint is enabled only when expression `[p]` evaluates to true |
| `ignore [id] [num]` | Ignores the first `[num]` triggers of the breakpoint |
| `delete [id]` | Deletes the breakpoint with the specified ID |
| `disable [id]` | Disables the breakpoint with the specified ID |
| `enable [id]` | Enables the breakpoint with the specified ID |
| `list` | Lists source code, continuing downwards from the last position, 10 lines at a time |
| `list [num]` | Lists source code with line `[num]` as the middle line |
| `list [func-name]` | Lists source code with the specified function as the middle line |
| `call [function]` | Calls a function and prints its return value |

`break [num]` will output the breakpoint ID, and you can also use `break [func-name]` to set a function breakpoint;

You can also use `break [num] [p]` when setting a breakpoint to achieve an effect close to `condition [id] [p]`.

### Stack Frame Commands

| Command     | Description                                |
| ----------- | ------------------------------------------ |
| `info args` | View function parameters                   |
| `backtrace` | View function call stack and parameters    |
| `frame`     | Select a stack frame                       |
| `up`        | Move to an outer (higher) stack frame      |
| `down`      | Move to an inner (lower) stack frame       |

### Variable Commands

| Command              | Description                                                                  |
| -------------------- | ---------------------------------------------------------------------------- |
| `print [p]`          | Print the value of expression `[p]`; expressions can modify variable values  |
| `display [p]`        | Print the value of expression `[p]` each time execution stops, without entering functions |
| `watch [var]`        | Watch variable `[var]`; automatically print and pause when the variable is written to |
| `rwatch [var]`       | Watch variable `[var]`; automatically print when the variable is read        |
| `awatch [var]`       | Automatically print and pause when variable `[var]` is read or written to    |
| `set [assignment]`   | Execute an assignment statement                                              |

Both `display` and `print` commands support controlling the output format. This is done by appending `/` followed by a format character immediately after the command, for example, `print/display [var]` (prints the value of variable `[var]` in decimal). The supported format characters are:

| Format Character | Corresponding Format                      |
| -------- | ----------------------------------------- |
| `d`      | Display variable in decimal               |
| `x`      | Display variable in hexadecimal           |
| `a`      | Display variable in hexadecimal           |
| `t`      | Display variable in binary                |
| `c`      | Display variable as a character           |
| `f`      | Display variable as a floating-point number |
| `u`      | Display unsigned integer in decimal       |
| `o`      | Display variable in octal                 |

### Information Commands

| Command              | Description                           |
| -------------------- | ------------------------------------- |
| `info breakpoints`   | List all breakpoints                  |
| `info locals`        | List local variables of current frame |
| `info args`          | List function arguments of current frame |
| `info threads`       | List all threads                      |
| `info program`       | Display current status of the program |
| `info registers`     | Display current values of registers   |
| `info frame`         | Display information about current frame |

### Other Commands

| Command                       | Description                                                  |
|-------------------------------|--------------------------------------------------------------|
| `enable pretty-printer`       | Enable pretty-printer to print STL containers in a human-readable format |
| `checkpoint`[^checkpoint]     | Create a checkpoint, allowing rollback to this checkpoint    |
| `restart [num]`[^checkpoint]  | Rollback to the `[num]`-th checkpoint                        |
| `save breakpoints [filename]` | Save breakpoints to a file                                   |
| `source [filename]`           | Import a breakpoint file                                     |

???+ tip "Tip"
    Most GDB debugging commands can be abbreviated to the shortest unique prefix, for example, `breakpoint` can be abbreviated as `b`, `step` as `s`, and `info args` as `i ar`. See the `help` command for details.

## References and Notes

[^have-to-link-libm-in-gcc]: [Why do you have to link the math library in C?](https://stackoverflow.com/questions/1033898/why-do-you-have-to-link-the-math-library-in-c)

[^address-sanitizer]: <https://clang.llvm.org/docs/AddressSanitizer.html>

[^thread-sanitizer]: <https://clang.llvm.org/docs/ThreadSanitizer.html>

[^memory-sanitizer]: <https://clang.llvm.org/docs/MemorySanitizer.html>

[^ub-san]: <https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html>

[^gnu-make-built-in-rules]: [Catalogue of Built-In Rules](https://www.gnu.org/software/make/manual/html_node/Catalogue-of-Rules.html)

[^checkpoint]: Checkpoint-related commands are only available on GNU/Linux platforms. See the [GDB Official Manual](https://sourceware.org/gdb/current/onlinedocs/gdb#Checkpoint_002fRestart) for details.
