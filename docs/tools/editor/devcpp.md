author: topdevst, ksyx, ouuan, Doveqise, hsfzLZH1, wangqingshiyu, sshwy, NanoApe, DawnMagnet, CamberLoid, royqh1979

## Introduction

Dev-C++ is a free Integrated Development Environment (IDE) used for developing C/C++ programs, distributed under the GPL license. It uses MinGW and GDB as its compilation and debugging systems, and runs on Microsoft Windows.

The advantages of Dev-C++ lie in its clean and friendly interface, easy installation, and support for single-file compilation, making it the preferred choice for many beginner OI contestants and C++ language novices. In NOIP, provinces that provide Windows as the contest system generally preinstall Dev-C++.$^{1}$

Dev-C++ originated from Bloodshed Dev-C++, written by Colin Laplace. This version stopped updating on February 22, 2005. In 2006, Colin Laplace, the main developer of Dev-C++, explained this: "Due to being busy with real-life affairs, I have no time to continue the development of Dev-C++."

Orwell Dev-C++ is a derivative version of Dev-C++, developed and maintained by independent programmer Orwell (Johan Mes). It fixed bugs in the original Dev-C++ and updated the compiler version. Generally speaking, Dev-C++ 5.x versions are all Orwell Dev-C++. Its last update was in 2015, with version 5.11.

Embarcadero Dev-C++[^ref1] is the successor to Bloodshed Dev-C++ and Orwell Dev-C++. In 2020, Embarcadero sponsored and took over the original Dev-C++ project to continue its development. Embarcadero Dev-C++ added high-DPI support, updated the compiler to include support for newer C++ standards, and introduced a dark mode.

The Dev-C++ distributions above are all considered "official." In addition, after Orwell Dev-C++ stopped updating in 2015, an individual developer from China named [royqh1979](https://github.com/royqh1979) decided to continue developing his personal branch of Dev-C++ for teaching needs, naming it Red Panda Dev-C++[^ref2]. It integrates intelligent code completion and a higher version of MinGW64, making it very convenient for domestic individual use and learning.

After the release of Red Panda Dev-C++ version 6.7.5, the author used Qt5 to develop the brand-new Red Panda C++[^ref3], which can run natively on systems such as Windows, Linux, and macOS. The interface of Red Panda C++ is similar to Dev-C++'s. In addition to providing single-file compilation, debugging, syntax highlighting, and search/replace functions similar to (yet more refined than) Dev-C++'s, it also offers basic features common in modern IDEs, such as **dark themes**, **intelligent code completion**, **variable/function renaming**, and **switching/automatic recognition of file encodings**. Furthermore, Red Panda C++ features a problem set function similar to CP Editor, allowing users to write their own or **download problem test cases from common OJ contest websites**, and **automatically run and test programs**.

## Usage Tutorial

### Common Shortcut Keys

#### File Section

-   `Ctrl + N`: Create source code
-   `Ctrl + O`: Open file
-   `Ctrl + W`: Close file
-   `Ctrl + Shift + W`: Close all files
-   `Ctrl + P`: Print file

#### Formatting Section

-   `Ctrl + /`: Comment and uncomment
-   `Tab`: Indent
-   `Shift + Tab`: Unindent

#### Line Operations

-   `Ctrl + E`: Copy line
-   `Ctrl + D`: Delete line
-   `Ctrl + Shift + Up`: Move up
-   `Ctrl + Shift + Down`: Move down

#### Navigation Section

-   `Ctrl + F`: Search
-   `Ctrl + R`: Replace
-   `F3`: Search next
-   `Shift + F3`: Search previous
-   `Ctrl + G`: Go to specified line number
-   `Shift + Ctrl + G`: Go to specified function
-   `Ctrl + [1 ~ 9]`: Set bookmark
-   `Alt + [1 ~ 9]`: Jump to bookmark

#### Display Section

-   `Ctrl + Scroll Wheel`: Zoom font size in or out
-   `Ctrl + F11`: Toggle full screen

#### Execution Section

-   `F9`: Compile only
-   `F10`: Run only
-   `F11`: Compile and run
-   `F12`: Rebuild all

#### Debugging Section

-   `F2`: Go to breakpoint
-   `F4`: Set or toggle breakpoint
-   `F5`: Start debugging
-   `F6`: Stop
-   `F7`: Step into debugging

### Debugging Workflow

1.  Set the compiler configuration to `TDM-GCC 4.9.2 64-bit Debug`.
2.  Press `F4` to set or remove a debugging breakpoint.
3.  Place the cursor on a variable and press `Alt + A` to add a watch variable to the debug window.
4.  Press `F5` to start debugging.
5.  Press `F7` or `Alt + N` to step through the code.
6.  Press `Alt + S` to jump to the next debugging breakpoint.
7.  Press `F6` to stop debugging.

## Extensions

### Adding Compilation Options

Click Tools -> Compiler Options, then select the "Code Generation/Optimization" tab. Below are several compilation options commonly used by the author.

#### Enabling Optimization

Optimize code running time or memory footprint.

Select the "Optimization Level (-Ox)" option label under the "Code Generation" sub-tab.

![](./images/Dev-C++-11.png)

#### Changing the Language Standard

Use new language features or attempt to compile code under an older standard.

Select the "Language standard (-std)" option label under the "Code Generation" sub-tab.

![](./images/Dev-C++-12.png)

#### Displaying Maximum Warnings

A helpful assistant for finding bugs.

Select the "Show most warnings (-Wall)" option label under the "Code Warnings" sub-tab.

![](./images/Dev-C++-13.png)

#### Generating Debugging Information

Required when the message "Project has no debugging info, do you want to turn on project debugging options and rebuild?" pops up, followed by a crash, or when you want to use debugging features.

Select the "Generate debugging information" option label under the "Linker" sub-tab.

![](./images/Dev-C++-14.png)

### Compilation Tricks

Click Tools -> Compiler Options, then select the "Compiler" tab. Here are a few commonly used tricks.

#### Increasing the Stack Size

Prevent issues such as DFS overflowing the system stack.

Add the command `-Wl,--stack=128000000` to "Add these commands to the linker command line".

This command increases the stack size to approximately 128 MB. You can increase it yourself if needed.

![](./images/Dev-C++-15.png)

#### Defining Macros

Convenient for local evaluation using file input/output or other purposes.

Add the `-D[String]` command to "Add these commands to the linker command line".

Replace `[String]` with the macro name you need.

As shown in the figure, after enabling this compilation option, you can read data from the `test.in` file and output it to the `test.out` file using the following code.

![](./images/Dev-C++-16.png)

```cpp
#ifdef LOCAL
freopen("test.in", "r", stdin);
freopen("test.out", "w", stdout);
#endif
```

#### Code Formatting

Click Astyle -> Format Current File or press `Ctrl + Shift + A` to format the code.

![](./images/Dev-C++-17.png)

### Customization

#### Font

Click Tools -> Editor Options, then select the "Display" tab.

![](./images/Dev-C++-9.png)

#### Themes

Click Tools -> Editor Options, then select the "Syntax" tab. You can use preset themes or customize them yourself.

![](./images/Dev-C++-10.png)

## References

[^ref1]: Project source code hosted on [GitHub](https://github.com/Embarcadero/Dev-Cpp) and [SourceForge](https://sourceforge.net/projects/embarcadero-devcpp/).

[^ref2]: Source code hosted on [GitHub](https://github.com/royqh1979/Dev-Cpp)

[^ref3]: Project official website located at [Red Panda C++](https://royqh1979.gitee.io/redpandacpp), source code hosted on [GitHub](https://github.com/royqh1979/RedPanda-CPP/)
