author: CoelacanthusHex

## Software Introduction

Kate, short for KDE Advanced Text Editor, is a feature-rich, cross-platform text editor. Kate also comes with a variety of plugins, including an embedded terminal that allows you to launch console commands directly from Kate, a powerful search and replace plugin, and a preview plugin capable of rendering Markdown, HTML, and even SVG files. It supports data recovery after a system crash via swap files, auto-completion with parameter hints, and built-in [LSP (Language Server Protocol)](https://microsoft.github.io/language-server-protocol/) support for even more powerful completion capabilities.

## Download and Installation

You can visit the [Kate Official Website](https://kate-editor.org/) and navigate to the [Get It Page](https://kate-editor.org/zh-cn/get-it/). Then, install it according to your operating system and preferred installation method.

## Usage and Features

### Swap Files to Prevent Data Loss

Similar to Vim, Kate writes unsaved changes to a swap file (typically the original filename prefixed with a dot and suffixed with `.kate-swp`). In the event of a power outage or a program crash, unsaved changes will not be lost upon the next startup.

### Syntax Highlighting

Kate supports syntax highlighting for over three hundred languages. Generally, Kate can automatically select the corresponding language's syntax highlighting. If it occasionally makes a mistake, you can click the button in the bottom-right corner to select the correct language.

#### Writing Your Own Syntax Highlighting Files

Although Kate supports syntax highlighting for over three hundred languages, there are inevitably some languages that are not covered. In such cases, you can write your own syntax highlighting files.

The files bundled with Kate itself can be found at [Syntax Highlighting Powered By KSyntaxHighlighting Framework](https://kate-editor.org/syntax/). The syntax can be referenced at [Working with Syntax Highlighting](https://docs.kde.org/trunk_kf6/en/kate/katepart/highlight.html), and completed files should be placed according to [Syntax definition files](https://github.com/KDE/syntax-highlighting#syntax-definition-files). A configuration file written by the author is available for reference at [CoelacanthusHex/dotfiles@80a913c/pam\_env.xml](https://github.com/CoelacanthusHex/dotfiles/blob/80a913cc5b90d7878eb0ed77b8df2d9b97926272/kate/.local/share/katepart5/syntax/pam_env.xml).

### Switching Language

Click `Settings` in the top toolbar, then click `Configure Language`, and select your desired language. Note that you can also choose alternative fallback languages.

### Encoding and Line Endings

Kate can automatically recognize the encoding used by the current file. If it is recognized incorrectly, you can click the second-to-last button in the bottom-right corner to select the correct encoding.

Additionally, Kate can automatically recognize the line endings used by the current file. If misidentified, you can select the correct line endings via `Tools` -> `End of line`.

### Find and Replace

Click `Edit` -> `Find` (shortcut: <kbd>Ctrl</kbd> + <kbd>F</kbd>) to open the "Find" panel. Click `Edit` -> `Replace` (shortcut: <kbd>Ctrl</kbd> + <kbd>R</kbd>) to open the "Find and Replace" panel. Alternatively, clicking `Search & Replace` in the bottom-left corner also opens the "Find and Replace" panel.

The specific operations are largely similar to other editors, but it supports several additional features, such as:

1. Case sensitivity toggle
2. Regular expression support (including capture groups)
3. Scopes ranging from the current file to multiple files and the current project
4. Selective replacement of search results

### Language Server Protocol

Kate has supported the LSP Client since version 19.12. Initially, it only supported C/C++, D, Fortran, Go, LaTeX/BibTeX, OCaml, Python, and Rust, but it now supports dozens of languages. The table below lists the LSP servers for some commonly used languages:

|        Language        |                                                      LSP Server                                                      |
| :--------------------: | :------------------------------------------------------------------------------------------------------------------: |
|         C, C++         |                                           [clangd](https://clangd.llvm.org)                                          |
|         Python         |                               [pylsp](https://github.com/python-lsp/python-lsp-server)                               |
|          Java          |                               [jdtls](https://github.com/eclipse-jdtls/eclipse.jdt.ls)                               |
| JavaScript, TypeScript |        [typescript-language-server](https://github.com/typescript-language-server/typescript-language-server)        |
|          Rust          |                                   [rust-analyzer](https://rust-analyzer.github.io)                                   |
|           Go           |                                       [gopls](https://golang.org/x/tools/gopls)                                      |
|           Lua          |                         [lua-language-server](https://github.com/sumneko/lua-language-server)                        |
|          Bash          |                       [bash-language-server](https://github.com/bash-lsp/bash-language-server)                       |
|          JSON          | [vscode-json-languageserver](https://github.com/microsoft/vscode/tree/main/extensions/json-language-features/server) |
|          YAML          |                   [yaml-language-server](https://github.com/redhat-developer/yaml-language-server)                   |
|        Markdown        |                                 [marksman](https://github.com/artempyanykh/marksman)                                 |
|          HTML          | [vscode-html-languageserver](https://github.com/Microsoft/vscode/tree/main/extensions/html-language-features/server) |
|           CSS          |  [vscode-css-languageserver](https://github.com/Microsoft/vscode/tree/main/extensions/css-language-features/server)  |
|          LaTeX         |                                     [texlab](https://github.com/latex-lsp/texlab)                                    |

The complete list can be found in [`addons/lspclient/settings.json` in the KDE Kate source code](https://invent.kde.org/utilities/kate/-/raw/master/addons/lspclient/settings.json).

To enable LSP-related features, you need to go to `Settings` -> `Configure Kate` in the menu bar, select `Plugins`, and enable the `LSP Client`. When you open a file of a supported language, Kate will automatically launch the corresponding LSP server.

#### Adding Configurations

Furthermore, users can write configurations manually. The specific format is:

```json
{
    "servers": {
        "bibtex": {
            "use": "latex",
            "highlightingModeRegex": "^BibTeX$"
        },
        "c": {
            "command": ["clangd", "-log=error", "--background-index"],
            "commandDebug": ["clangd", "-log=verbose", "--background-index"],
            "url": "https://clang.llvm.org/extra/clangd/",
            "highlightingModeRegex": "^(C|ANSI C89|Objective-C)$"
        },
        "cpp": {
            "use": "c",
            "highlightingModeRegex": "^(C\\+\\+|ISO C\\+\\+|Objective-C\\+\\+)$"
        },
        "haskell": {
            "command": ["haskell-language-server-wrapper", "--lsp"],
            "rootIndicationFileNames": ["*.cabal", "stack.yaml", "cabal.project", "package.yaml"],
            "url": "https://github.com/haskell/haskell-language-server",
            "highlightingModeRegex": "^Haskell$"
        },
        "latex": {
            "command": ["texlab"],
            "url": "https://texlab.netlify.com/",
            "highlightingModeRegex": "^LaTeX$"
        },
        "rust": {
            "command": ["rls"],
            "rootIndicationFileNames": ["Cargo.lock", "Cargo.toml"],
            "url": "https://github.com/rust-lang/rls",
            "highlightingModeRegex": "^Rust$"
        }
    }
}
```

Here, each entry in `server` represents a language; `command` specifies the command to start the LSP Server, which is an array obtained by splitting the command to be executed by spaces; `url` is the website of the LSP; `rootIndicationFileNames` are the files used to determine the project root directory; `highlightingModeRegex` matches the name of a syntax highlighting mode to determine which LSP to use; and if a `use` entry is present, it indicates that the configuration corresponding to that `use` language should be used.

This configuration option is located at `Settings` -> `Configure Kate` -> `LSP Client` -> `User Server Settings`, where the `LSP Client` section is only visible after enabling the `LSP Client` plugin under `Plugins`.

### Built-in Terminal

???+ note "Note"
    The built-in terminal relies on KDE's Konsole[^ref1], which is a package exclusive to \*nix systems. In other words, this feature is not available on Windows.

Press <kbd>F4</kbd> to open or close the built-in terminal, or you can click the `Terminal` button in the bottom-left corner. The current directory of the built-in terminal will automatically synchronize with the current file and change as you select different files. Otherwise, it functions much like a standard terminal.

### External Tools

Click `Tools` -> `External Tools` to execute them.

Click `Tools` -> `External Tools` -> `Configure` to configure external tools.

#### Adding External Tools

##### Adding from Preset Configurations

After entering the configuration page, click `Add` -> `Add from Default Tools` in the bottom-left corner, and then click the corresponding tool.

##### Adding via Manual Configuration

After entering the configuration page, click `Add` -> `Add Tool` in the bottom-left corner, and fill in the details according to the prompts. You can refer to [this documentation (English)](https://docs.kde.org/trunk_kf6/en/kate/kate/kate-application-plugin-external-tools.html) to write your own external tool configuration. Note that you can click the following icon to view available variables.

![](images/kate-3-var.png)

#### Common External Tools

##### Compile and Execute a Single C++ File

On \*nix systems, open any C++ source file, find `Compile and run cpp` under external tools, and click it.

???+ note "For Windows Users"
    By default, because this tool's executable is `sh`, it is unavailable on Windows systems. Users can modify the tool to make it usable on Windows.
    
    To modify it, first ensure that a usable C++ compiler is available on your system. Then, add `Compile and run cpp` from the default tools, change its `Executable` from `sh` to `powershell`, and change the arguments to `-ExecutionPolicy Bypass -Command "g++ %{Document:FilePath} -o %{Document:FileBaseName}.exe;./%{Document:FileBaseName}.exe"` [^note1][^note2].

##### Git Blame

Open any file, find `git blame` under external tools, and click it to open a window displaying the results of git blame.

##### Formatting

The formatting feature requires the corresponding package or application to be available; for example, C/C++ formatting requires `clang-format` to be available. For other languages, users can check the default executables in the external tool configurations for reference.

Open any source file, find `Format using xxx` under external tools, and click it. Additionally, for C/C++ source files, `clang-format` can format the selected text.

### Git Blame

To enable this feature, go to `Settings` -> `Configure Kate` in the menu bar, and select `Git Blame` under `Plugins`.

Once enabled, Kate will display the time and author of the last modification in Git using a subtle font at the end of each line. Hovering the mouse over the text will bring up a tooltip showing the specific commit details.

## Related External Links

-   [The Kate Handbook](https://docs.kde.org/stable_kf6/en/kate/kate/kate.pdf)
-   [How to Write Your Own LSP Client Configuration (English)](https://docs.kde.org/trunk_kf6/en/kate/kate/kate-application-plugin-lspclient.html#Configuration)
-   [How to Write Your Own External Tool Configuration (English)](https://docs.kde.org/trunk_kf6/en/kate/kate/kate-application-plugin-external-tools.html)

## References and Footnotes

[^ref1]: In the [Arch Linux package description](https://archlinux.org/packages/extra/x86_64/kate/), `konsole` is listed as an optional dependency described as `open a terminal in Kate`.

[^note1]: If `g++` is not in your `PATH` environment variable, replace it with the absolute path of the compiler.

[^note2]: Alternatively, if using Clang, replace `g++` with `clang++`.
