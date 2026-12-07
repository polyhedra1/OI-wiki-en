author: NachtgeistW, Ir1d, ouuan, Enter-tainer, Xeonacid, ChungZH, keepthethink, abc1763613206, partychicken, Chrogeek, xkww3n, HeliumOI, Pinghigh, xiaofu-15191, Sekakou, fuxianhu

## Introduction

Visual Studio Code (hereinafter referred to as VS Code) is an open-source code editor developed by Microsoft, supporting operating systems such as Windows, Linux, and macOS. It is written in TypeScript and adopts the Electron architecture. It has built-in support for JavaScript, TypeScript, and Node.js, and provides a rich extension ecosystem for other languages (such as C, C++, Java, Python, PHP, and Go).

Official Website: [Visual Studio Code - The open source AI code editor](https://code.visualstudio.com/)

Before reading the following content, it is recommended that you briefly understand the basic usage of VS Code: [Get started](https://code.visualstudio.com/docs/getstarted/getting-started).

## Running Code Using the C/C++ Compile Run Extension

C/C++ Compile Run is a plugin focused on single-file compilation and execution for C/C++. It eliminates the tedious configuration steps found in traditional C/C++ plugins, making it well-suited for competitive programming needs with a quick learning curve and simple operation.

Open VS Code, click the "Extensions" icon on the left sidebar (or press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd>), type `C++` in the search box, find C/C++ Compile Run, and click "Install".

![](./images/vscode-14.png)

Once installed, no extra configuration is required; the plugin will automatically adapt to the configured MinGW compiler based on environment variables.

Open the file you want to run, and click the triangle icon in the top right corner to run the code.

Shortcuts:

-   <kbd>F6</kbd> - Compile and run in the VS Code built-in integrated terminal
-   <kbd>F7</kbd> - Compile with custom arguments and run with custom arguments in the VS Code built-in integrated terminal
-   <kbd>F8</kbd> - Compile and run in an external terminal

## Running Code Using the Code Runner Extension

VS Code can achieve C/C++ support after installing and configuring extensions, but the configuration process is quite complex. A simpler solution for compiling and running C++ programs is to install the Code Runner extension.

Code Runner is an extension that can run code with a single click. In engineering projects, it is generally used to verify code snippets, supporting over 40 languages including Node.js, Python, C, C++, Java, PHP, Perl, Ruby, and Go.

To install, search for Code Runner in the extensions marketplace and click Install; or go to the [Marketplace](https://marketplace.visualstudio.com/items?itemName=formulahendry.code-runner) and click Install, and your browser will automatically open VS Code to perform the installation.

![](./images/vscode-1.jpg)

After installation is complete, open the file you want to run, and click the small triangle icon in the top right corner to run the code; pressing the shortcut <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>N</kbd> (or <kbd>Control</kbd>+<kbd>Option</kbd>+<kbd>N</kbd> on macOS) achieves the same effect.

???+ warning "Warning"
    If the code still fails to run after installing VS Code and Code Runner, it is likely because the C/C++ runtime environment has not yet been installed on your system. Refer to the [Hello, World! Page](../../lang/helloworld.md) to install it.
    
    Remember to check the Run In Terminal option in the settings, as shown in the figure: ![](./images/vscode-7.png)

## Compiling, Debugging, and Code Completion Using the C/C++ Extension

### Installing the Extension

Open the extensions marketplace in VS Code, type `C++` or `@category:"programming languages"` in the search bar, find C/C++, and click Install to install the extension.

![](./images/vscode-2.png)

???+ warning "Warning"
    Before configuring, please make sure that G++ or Clang is installed on your system and has been added to the `PATH` environment variable. Please use CMD or PowerShell as the integrated terminal instead of Git Bash.

### Configuring the GDB/LLDB Debugger

#### GDB

Create a new C++ code file in VS Code, write some content according to C++ syntax (such as `int main(){}`), save it, and press <kbd>F5</kbd> to enter debug mode.
If a "Select Debugger" prompt appears, choose `C++ (GDB/LLDB)`. In "Select Configuration", G++ users should choose `g++.exe - Build and debug active file`; Clang users should choose `clang++ - Build and debug active file`.

???+ warning "Warning"
    The configuration name is not fixed and can be customized. Different operating systems may have different configuration names.

Once finished, VS Code will automatically complete the initialization operation and start debugging in the integrated terminal below. At this point, the entire GDB configuration process is complete.

#### LLDB

If you need to use LLDB, you must install another extension[^ref1] — [CodeLLDB](https://github.com/vadimcn/vscode-lldb/). Download the `.vsix` file from the project's Releases page[^ref2], then install it from the VS Code extensions page.

![](images/vscode-9.png)

First, follow the GDB configuration process described above once, then delete `.vscode/launch.json`, press <kbd>F5</kbd>, select `LLDB`, and finally change `${workspaceFolder}/<executable file>` in `launch.json` to `${fileDirname}/${fileBasenameNoExtension}`.

At this point, the LLDB configuration is complete. Press <kbd>F5</kbd> again to see the debugging information at the bottom of the software.

To compile and debug code using VS Code in the future, all source code must be saved within this folder. To compile and debug code stored in other folders, you need to re-execute the above steps (or copy the `.vscode` subfolder from the old folder to the new folder).

### Starting Code Debugging

Open a code file using VS Code, hover your mouse over the blank area to the left of the line numbers, and click the red dot that appears to set a breakpoint on that line of code. Click again to remove the breakpoint.

![](images/vscode-5.apng)

Press <kbd>F5</kbd> to enter debug mode. A debugging toolbar will appear at the top of the editor. The four blue buttons from left to right represent `continue`, `next`, `step`, and `until` in GDB:

![](images/vscode-6.png)

If the editor does not jump automatically, click the "Run and Debug" icon on the left toolbar to enter the debug view, where you can see variable values on the left.

In "Watch", you can enter expressions, which will be re-evaluated and displayed every time an operation like `next` or `step` is executed.

In "Call Stack", you can view the stack frames of the currently executing functions.

???+ note "Tip"
    You can refer to the [GDB Official Documentation](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Arrays.html) to view the contents of a specific range within an array.

In debug mode, the editor will highlight the next line of code to be executed with a yellow background.

### Configuring IntelliSense

Used to adjust VS Code's code completion.

If you use the Clang compiler, select `clang-x64` instead of the default `msvc-x64` under "IntelliSense mode"; if you use the G++ compiler, select `gcc-x64` to use features like auto-completion. Otherwise, you will receive the error: "IntelliSense mode msvc-x64 is incompatible with compiler path."

![](images/vscode-4.png)

## Configuring clangd

???+ warning "Warning"
    Due to feature conflicts, installing the clangd extension will disable the IntelliSense feature of the C/C++ extension (debugging and other features will still use the C/C++ extension). If issues arise with the clangd extension's functionality, check whether the C/C++ extension's IntelliSense has been disabled.

### Introduction to clangd

The description of clangd on the LLVM official website is as follows:

> Clangd is an implementation of the Language Server Protocol leveraging Clang. Clangd’s goal is to provide language "smartness" features like code completion, find references, etc. for clients such as C/C++ Editors.

Simply put, clangd is Clang's implementation of the Language Server Protocol (LSP), providing intelligent features such as whole-project indexing, code navigation, variable renaming, faster code completion, tooltips, and code formatting, while utilizing LSP to cooperate with editors like Vim, Emacs, and VS Code. Although the official definition states it is an LSP implementation, clangd's functionality is closer to a Language Server rather than just the protocol itself.

VS Code's C/C++ extension also has auto-completion and other features, but it falls slightly short of clangd in terms of tooltip readability and accuracy. Therefore, we sometimes use clangd to replace the C/C++ extension for code auto-completion and other features.

### Installation

See [Getting started](https://clangd.llvm.org/installation).

### VS Code Extension

Open the VS Code extensions marketplace, type `clangd` in the search bar, find the clangd extension, and install it.

![](images/vscode-8.png)

If a dialog pops up at the bottom asking clangd to disable IntelliSense, click "Disable Intellisense", reload the workspace, and you can enjoy clangd's auto-completion and other features.

## Editing

### Syntax Settings

Click "Select Language" in a newly opened editor to enable the corresponding syntax highlighting, as shown in the figure:

![](images/vscode-11.apng)

### Shortcuts

The official shortcut PDF is as follows. You can also press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> in VS Code to open the command palette and type the command `> Help: Keyboard Shortcuts Reference` to open it.[^ref3]

-   [Windows Keyboard Shortcuts](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf)
-   [Linux Keyboard Shortcuts](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-linux.pdf)
-   [Mac OS Keyboard Shortcuts](https://code.visualstudio.com/shortcuts/keyboard-shortcuts-macos.pdf)

Some shortcuts:

| Key                                                           | Action                                                |
| ------------------------------------------------------------- | ----------------------------------------------------- |
| <kbd>Ctrl</kbd>+<kbd>C</kbd>/<kbd>X</kbd>                     | Copy/Cut current line (when no content is selected)   |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>                 | Delete current line                                   |
| <kbd>Alt</kbd>+<kbd>Up</kbd>/<kbd>Down</kbd>                  | Move line up/down                                     |
| <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Up</kbd>/<kbd>Down</kbd> | Copy line up/down                                     |
| <kbd>Ctrl</kbd>+<kbd>/</kbd>                                  | Toggle line comment                                   |
| <kbd>Ctrl</kbd>+<kbd>\[</kbd>/<kbd>]</kbd>                    | Indent line left/right                                |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>\[</kbd>/<kbd>]</kbd>   | Fold/Unfold region                                    |
| <kbd>Ctrl</kbd>+<kbd>P</kbd>                                  | Open recently opened file                             |
| <kbd>Alt</kbd>+<kbd>Z</kbd>                                   | Toggle word wrap                                      |
| <kbd>Alt</kbd>+<kbd>F12</kbd>                                 | Peek definition (e.g., definition of a function)      |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>\\</kbd>                | Go to matching bracket                                |
| <kbd>Ctrl</kbd>+<kbd>T</kbd>                                  | Find symbol in workspace (find specific functions in folders) |

### Multi-Cursor

Hold down <kbd>Alt</kbd> and click to add cursors in the editor. Most editing operations can be performed simultaneously; holding down the middle mouse button and dragging in the editor can also add multi-line cursors, as shown in the figure:

![](images/vscode-12.gif)

Press <kbd>Ctrl</kbd>+<kbd>F2</kbd> to change all occurrences of the current selection in the editor, or you can find "Change All Occurrences" in the right-click menu, as shown in the figure:

![](images/vscode-13.gif)

Note that a toolbar will appear in the top right corner at this time, where you can configure whether to enable case sensitivity, match whole words, etc., when finding matches.

## References and Notes

[^ref1]: If the C/C++ extension in VS Code is configured to use lldb as the debugger, it will default to using the `lldb-mi` program, which has been separated from the project by the LLVM development team and needs to be compiled manually. Furthermore, it has some inherent bugs, and its user experience and convenience are inferior to the CodeLLDB extension.
[^ref2]: Installing CodeLLDB from the extensions marketplace causes it to download the core binary from GitHub again, resulting in extremely slow download speeds and occasional errors. Therefore, it is best to download the core binary directly and install it. Updates can also be installed directly by downloading according to the steps above.
[^ref3]: [VS Code Official Documentation](https://code.visualstudio.com/docs/).
