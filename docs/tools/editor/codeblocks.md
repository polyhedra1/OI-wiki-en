## Overview

Code::Blocks is an open-source Integrated Development Environment (IDE) developed in C++, using wxWidgets as its graphical user interface library. The project started in 2001 and is currently maintained by the official community. It is primarily used for developing programs in languages such as C, C++, and Fortran.[^ref1]

Pros:

-   **Lightweight and Efficient**: Code::Blocks consumes minimal resources and launches quickly, making it suitable for resource-constrained environments, developers who prefer lightweight IDEs, and beginner developers to learn and use.

-   **Cross-Platform Compatibility**: It supports multiple operating systems such as Windows, Linux, and macOS, providing a consistent user experience that allows developers to work seamlessly across different platforms.

-   **Broad Compiler Support**: It supports a variety of compilers including GCC, MSVC (Microsoft Visual C++), Digital Mars, and Borland C++ 5.5, allowing developers to choose the most suitable compilation tools based on project requirements.

Cons:

-   **Limited Feature Scope**: Compared to IDEs like CLion or Eclipse, its built-in features and tools are relatively basic and may not suffice for the demands of complex projects.

-   **Weak Plugin Ecosystem**: Although it supports plugin extensions, the quantity and quality of third-party plugins are limited, resulting in a relatively weak plugin ecosystem.

## Installation

Refer to the [Code::Blocks Official Website](https://www.codeblocks.org/downloads/) to download the binary installation package (Binary Release), or download the source code to compile and install (Source Code). Then, choose a suitable installer based on your needs and operating system, and follow the installation wizard to complete the setup.

???+ note "Downloading the Installer with MinGW"
    For Windows users who prefer not to configure a compiler manually, it is recommended to download the installer that includes MinGW, such as `codeblocks-xxxxmingw-setup.exe`. This version already includes the GCC compiler, allowing you to start developing C and C++ projects immediately without additional installation and configuration.

![CodeBlocks DownLoad](./images/codeblocks-1.png)

## Configuration

If you chose an installer without MinGW during installation, or if you need to use a different compiler, you will need to manually install and configure the compiler, and then set up Code::Blocks to use it.

### Toolchain Installation

Refer to this site's [Compiler](../compiler.md) installation guide to download and install the compiler you need.

### Toolchain Setup

When Code::Blocks is launched for the first time, it automatically scans for compilers installed on the system. If no compiler is found, you can add one manually using the following steps:

1.  Open Code::Blocks, click `Settings -> Compiler` in the menu bar to open the compiler settings dialog (as shown in the figure below). ![CodeBlocks Compiler Settings](./images/codeblocks-2.png)
2.  In the `Selected compiler` dropdown menu, select the compiler you want to configure, such as `GNU GCC Compiler`.
3.  In the `Toolchain executables` tab, click the `Auto-detect` button, and Code::Blocks will automatically scan for installed compilers on your system.
4.  If automatic scanning fails, you can set the compiler path manually. Enter the compiler's installation path in `Compiler's installation directory`, for example, `C:\MinGW\bin`.
5.  After configuration, click `OK` to save the settings. You can now use this compiler to build and run your projects.

## Usage

Code::Blocks has a built-in project manager that allows users to customize project builds. You can configure build options in `Project -> Build options` (selecting the compiler, compilation flags, linker flags, etc.), and set project properties such as project name, path, and file list in `Project -> Properties`.

??? note "Configuring a Makefile"
    By default, Code::Blocks does not require writing a Makefile. If you need to use a custom Makefile, you can check the `This is a custom Makefile` option in `Project -> Properties` and then set the Makefile's path in `Project -> Build options`.

### Creating a Project

Code::Blocks supports programming languages including C, C++, and Fortran. When Code::Blocks starts, you can create a new project via `File -> New -> Project`, select the project type and template, follow the wizard's instructions to set the project name, path, and compiler, and finally click `Finish` to complete project creation.

Code::Blocks also supports compiling and running single files. You can create a new file via `File -> New -> File`, write and save your code, and then click the `Build and run` button on the toolbar or press the `F9` key to automatically compile and run the current file.

### Building and Running

Taking a simple Console Application project as an example, here is how to build and run a project:

1.  Once the project is created, you will see a default `main.cpp` file where you can write and save your code.
2.  After writing your code, click the `Build and run` button on the toolbar or press the `F9` key, and Code::Blocks will automatically build and run the project.
3.  After building and running, the output window will display the program's output. You can check the output in this window and adjust your code as needed.
4.  If you only want to build the project without running it, you can click the `Build` button on the toolbar or press `Ctrl + F9`, and Code::Blocks will compile the project without executing the program.

### Debugging

Code::Blocks has a built-in debugger. You can set and start the debugger from the `Debug` menu to help locate and fix errors in your program.

Similarly, taking a simple Console Application project as an example, here is how to debug a project:

1.  **Set Breakpoints**: Click the left mouse button in the left margin of the line of code where you want to debug to set a breakpoint. The program will halt execution at the breakpoint.
2.  **Start Debugger**: Click the `Debug` button on the toolbar or press `F8`. Code::Blocks will automatically compile and launch the debugger.
3.  **Debug the Program**: Within the debugger, you can step through the program line by line, inspect variable values, view the call stack, and use these tools to locate and resolve errors in your program.
4.  **Stop Debugging**: Once debugging is complete, you can click the `Stop` button on the toolbar or press `Shift + F8` to stop the debugger.

## Customization

Code::Blocks provides rich settings options to help adjust editor behavior. Here are some commonly used settings:

### Interface Settings

1.  In `Settings -> Editor`, you can configure the editor's font, color, indentation, auto-completion, and other options.
2.  In `Settings -> Environment`, you can configure global behaviors of Code::Blocks, such as auto-saving, auto-backup, and code completion prompts.
3.  In the `View` menu, you can adjust the editor layout, such as showing/hiding the file browser, toolbars, status bar, and output window.

### Plugin Settings

Code::Blocks supports extending functionality via plugins. You can view and install available plugins through `Settings -> Plugins`, such as DoxyBlocks and wxSmith. Here are some commonly used plugins:

-   **DoxyBlocks**: An integration plugin for the well-known documentation generator Doxygen, allowing you to generate project documentation directly within Code::Blocks.
-   **wxSmith**: A plugin for developing wxWidgets applications, providing a visual UI design tool that allows rapid creation and layout of GUI interfaces to simplify the development workflow.
-   **Thread Search**: A multi-threaded search plugin that enables fast searching and replacing of symbols and text across projects, suitable for large-scale project development.

For instructions on installing and using plugins, please refer to the [Code::Blocks Plugin Documentation](https://wiki.codeblocks.org/index.php/Code::Blocks_Plugins) and choose the appropriate plugins based on your needs and functions.

???+ warning "Note"
    Plugins in Code::Blocks are relatively monolithic and basic, and most plugins are already integrated into the software. The quantity and quality of third-party plugins are limited, so it is recommended to choose appropriate plugins based on your actual requirements.

### Shortcut Key Settings

You can view and modify shortcut key settings via the `Settings -> Editor -> Keyboard shortcuts` tab, adjusting them to fit your personal habits.

Here are some commonly used shortcuts:

| Function | Shortcut Key |
| --- | --- |
| New File | `Ctrl + Shift + N` |
| Open File | `Ctrl + O` |
| Save Current File | `Ctrl + S` |
| Save All | `Ctrl + Shift + S` |
| Close Current File | `Ctrl + W` |
| Close All Files | `Ctrl + Shift + W` |
| Build and Run Current Project | `F9` |
| Build Current Project Only | `Ctrl + F9` |
| Compile Current Project Only | `Ctrl + Shift + F9` |
| Run Current Project | `Ctrl + F10` |
| Debug: Start/Continue | `F8` |
| Debug: Stop | `Shift + F8` |
| Debug: Step Over | `F7` |
| Debug: Step Into | `Shift + F7` |
| Debug: Step Out | `Ctrl + F7` |
| Debug: Toggle Breakpoint | `F5` |
| Find | `Ctrl + F` |
| Find and Replace | `Ctrl + R` |
| Go to Line | `Ctrl + G` |
| Go to Matching Brace | `Ctrl + B` |
| Toggle Full Screen | `F11` |
| Toggle All Folds | `Ctrl + Shift + -` |
| Expand All Folds | `Ctrl + Shift + +` |
| Select Next Match | `Ctrl + E` |
| Select Jump to Next Match | `Ctrl + Shift + E` |

## References and Notes

[^ref1]: [Code::Blocks - Wikipedia](https://en.wikipedia.org/wiki/Code::Blocks)
