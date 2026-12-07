This page mainly introduces the installation steps for various compilers and interpreters across different operating systems.

## GCC

### Windows

#### Manual Download and Installation

Visit the [MinGW-w64](https://www.mingw-w64.org/downloads) download page, where you will find multiple build versions. For convenience, we use the build provided by WinLibs.

First, go to [WinLibs](https://winlibs.com) to download the latest installer, choose the appropriate version. This tutorial selects GCC 12.3.0 + LLVM/Clang/LLD/LLDB 16.0.4 + MinGW-w64 11.0.0 (UCRT):

It comes with LLVM Clang included by default. If you do not want to install it, you can choose the `without LLVM/Clang/LLD/LLDB` version on the right.

![](./images/compiler1.png)

After downloading, extract it to a location on your computer. In this tutorial, it is extracted to the root directory of the C drive. It is best not to include non-English characters and spaces in the directory name, as this may cause issues later.

![](./images/compiler2.png)

Next, we need to add the compiler's executable directory to the system environment variables so that you don't need to specify the compiler's path during compilation, making it easier to use. Above, we extracted MinGW to the `C:\mingw64` directory, so the directory containing the executables is `C:\mingw64\bin`.

Press `Win + R` and run `rundll32.exe sysdm.cpl,EditEnvironmentVariables`, open the system environment variables settings window, select the variable named "Path" in the "System variables" section, and click the "Edit" button:

![](./images/compiler3.png)

In the editing window, click the "New" button on the right to create a new entry for the "Path" variable, and fill in the executable directory recorded above (in the tutorial, `C:\mingw64\bin`).

![](./images/compiler4.png)

??? note "Note for Some Older Versions of Systems"
    Some older versions of systems only allow manual modification of the variable's text value. You need to insert a **half-width semicolon** at the end of the variable value, and then paste the executable directory after this half-width semicolon, as shown in the figure:
    
    ![](./images/compiler5.png)

After completion, click "OK" all the way through to exit.

Next, open a terminal, type `g++ --version` and press Enter. If the prompt shown in the figure appears, it means the installation is successful.

![](./images/compiler6.png)

#### MSYS2 Installation

MSYS2 provides multiple independent development environments. If you are not sure which one to choose, the MSYS2 official recommendation is UCRT64.

Open PowerShell and run the following command to install MSYS2:

```powershell
winget install MSYS2.MSYS2
```

After the installation is complete, search for and open the MSYS2 UCRT64 terminal from the Start menu. MSYS2 is a rolling-release distribution, so first fully update the system:

```bash
pacman -Suy
```

If the update process prompts you to close all MSYS2 processes, confirm, reopen the MSYS2 UCRT64 terminal, and execute `pacman -Suy` again until the update is complete.

Then install the complete GNU toolchain under the UCRT64 environment:

```bash
pacman -S ${MINGW_PACKAGE_PREFIX}-toolchain
```

In the UCRT64 environment, the value of `MINGW_PACKAGE_PREFIX` is `mingw-w64-ucrt-x86_64`, so the above command will install tools such as GCC, GDB, and Make. After the installation is complete, you can run the following command to verify:

```bash
gcc --version
g++ --version
gdb --version
```

??? note "Why UCRT64"
    UCRT64 uses GCC, UCRT, and libstdc++, and is also the recommended environment by MSYS2 when you are unsure which environment to choose. CLANG64 also uses UCRT, but defaults to LLVM/Clang, LLD, and libc++. MINGW64 uses the older MSVCRT and is currently listed as a legacy environment by MSYS2. The MSYS environment is mainly used to run Unix tools depending on the POSIX compatibility layer, and is not suitable for generating general native Windows competitive programming programs.
    
    UCRT improves compatibility with MSVC at the C runtime level, but this does not mean that GCC/MinGW and MSVC's C++ ABI, object files, or static libraries are directly interchangeable.

??? warning "Do Not Modify the Global Path"
    It is not recommended to add `C:\msys64\ucrt64\bin` to the global Windows `Path`. The MSYS2 UCRT64 terminal already sets up the correct `PATH` for the current environment upon startup; directly using the corresponding MSYS2 terminal avoids mixing toolchains and runtime libraries from different environments.
    
    Note that if you do not add the UCRT64 `bin` directory to the Windows global `Path`, you should also not call the MSYS2-installed GCC directly inside a regular PowerShell or CMD. For instance, GCC launches internal programs like `cc1.exe` during compilation, and these programs depend on DLLs located in the UCRT64 environment's `bin` directory. Without environment variables pre-set by the MSYS2 UCRT64 terminal, startup may fail due to missing dependent DLLs. Therefore, when using this GCC toolchain, you should run compilation commands from the MSYS2 UCRT64 terminal or a terminal that inherits its environment variables.

#### Scoop Installation

Open PowerShell and run the following script:

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
irm get.scoop.sh | iex
scoop install mingw-winlibs
```

### Linux

#### Debian/Ubuntu

First, update the package list:

```bash
sudo apt update
```

Then use the command to install directly:

```bash
sudo apt install g++
```

#### Arch Linux

Use the command to install directly:

```bash
sudo pacman -Syu gcc
```

#### openSUSE

Use the command to install directly:

```bash
sudo zypper in gcc-c++
```

### macOS

First, update the package manager:

```bash
brew upgrade
brew update
```

Then use the command to install directly:

```bash
brew install gcc
```

## JDK

There are many JDK distributions, two of which are introduced below:

-   [Eclipse Temurin](https://adoptium.net/) from OpenJDK[^temurin]: See [Install Eclipse Temurin™ | Adoptium](https://adoptium.net/installation/).
-   Oracle JDK: See [JDK Installation Guide (JDK 17)](https://docs.oracle.com/en/java/javase/17/install/overview-jdk-installation.html).

## Python 3

There are also many Python implementations[^pythonimpl]. Taking CPython 3 as an example, see [Download Python | Python.org](https://www.python.org/downloads/).

## LLVM

### Windows

??? note "Pitfalls of LLVM on Windows"
    Since LLVM lacks a standard library on Windows, you still need to install MSVC or GCC.

#### Direct Installation

Visit the [LLVM](https://github.com/llvm/llvm-project/releases/latest) download page and select `LLVM-*-win64.exe` to download.

If your network quality is poor, you can also visit the [Tsinghua University Open Source Software Mirror Site](https://mirrors.tuna.tsinghua.edu.cn/github-release/llvm/llvm-project/LatestRelease/) to download.

Open the `.exe` file. During installation, check "Add LLVM to system PATH for current user", and then keep clicking Next until the installation is complete.

Open a terminal, type `clang++ --version` and press Enter. If something like

```text
clang version 15.0.1
Target: x86_64-pc-windows-msvc
Thread model: posix
InstalledDir: <omitted>
```

appears, it means success.

#### MSYS2 Installation

In MSYS2, you can either additionally install Clang in the UCRT64 environment or directly use the CLANG64 environment which defaults to LLVM as its toolchain.

##### UCRT64 Environment

If you usually use GNU GCC and only occasionally need Clang, you can install it in the MSYS2 UCRT64 terminal:

```bash
pacman -S ${MINGW_PACKAGE_PREFIX}-clang ${MINGW_PACKAGE_PREFIX}-llvm
```

If you also need development tools like `clangd` and `clang-tidy`, install them as well:

```bash
pacman -S ${MINGW_PACKAGE_PREFIX}-clang-tools-extra
```

UCRT64 belongs to the GCC family environment, so the Clang installed here still defaults to using the GNU linker and libstdc++, allowing you to continue using items provided by libstdc++ such as `bits/stdc++.h`. After installation is complete, you can run the following command to verify:

```bash
clang --version
clang++ --version
```

##### CLANG64 Environment

If you want to use a complete environment centered around LLVM, you can open the MSYS2 CLANG64 terminal from the Start menu. If you haven't updated MSYS2 yet, run this first:

```bash
pacman -Suy
```

If the update process prompts you to close all MSYS2 processes, reopen the MSYS2 CLANG64 terminal and execute the command again. Then install the complete toolchain for the current environment:

```bash
pacman -S ${MINGW_PACKAGE_PREFIX}-toolchain
```

In the CLANG64 environment, the value of `MINGW_PACKAGE_PREFIX` is `mingw-w64-clang-x86_64`; this toolchain includes components such as Clang, LLVM, LLD, LLDB, libc++, and Make. The CLANG64 terminal will automatically set the `PATH` required for the current environment. Similarly, it is not recommended to add `C:\msys64\clang64\bin` to the global Windows `Path`.

#### Scoop Installation

Open PowerShell and run the following script:

```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
irm get.scoop.sh | iex
scoop install llvm
```

### Linux

#### openSUSE

Use the command to install directly:

```bash
sudo zypper in llvm clang
```

## MSVC (Visual Studio)

Visit the [Download Visual Studio](https://visualstudio.microsoft.com/downloads/) page, find the "Community" section under "Downloads", and click "Free Download". After downloading, open the installer and select "Desktop development with C++". In the popup window that follows, select only "Desktop development with C++" and click install.

If you do not want to install the full Visual Studio, you can scroll down to the "All downloads" section, find "Visual Studio Build Tools" under "Tools for Visual Studio", and click "Download" next to it. After downloading, open the installer, follow the prompts to select "Desktop development with C++", and install. You can also use the [PortableBuildTools](https://github.com/Data-Oriented-House/PortableBuildTools) tool to install only the MSVC compiler.

[^temurin]: [Eclipse Temurin](https://adoptium.net/) was formerly known as [AdoptOpenJDK](https://adoptopenjdk.net/), which was transferred to the [Eclipse Foundation](https://www.eclipse.org/org/foundation/) in July 2021. See [this announcement](https://blog.adoptopenjdk.net/2021/03/transition-to-eclipse-an-update/) for details.

[^pythonimpl]: [Alternative Python Implementations | Python.org](https://www.python.org/download/alternatives/)
