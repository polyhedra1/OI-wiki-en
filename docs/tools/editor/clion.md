## Overview

CLion is a feature-rich and powerful cross-platform C/C++ Integrated Development Environment (IDE) developed by JetBrains.

![Clion](./images/clion.png)

## Official Tutorials

Tutorials are available on the official website under [Learn CLion](https://www.jetbrains.com/clion/learn/).

## Installation

Refer to [Download CLion](https://www.jetbrains.com/clion/download/).

## Configuration

### Toolchain Installation

By default, CLion does not bundle a compiler, build tool, or debugging tool, so you need to install them manually.

#### Windows

Refer to [Tutorial: Configure CLion on Windows | CLion Documentation](https://www.jetbrains.com/help/clion/quick-tutorial-on-configuring-clion-on-windows.html).

The Windows version of CLion bundles MinGW, so no additional MinGW toolchain installation is required.

#### Linux

##### Debian/Ubuntu and Derivative Distributions

```bash
sudo apt install make cmake # build tools
sudo apt install gcc g++ gdb # compiler and debugger
sudo apt install clang clang++ llvm lldb # you can also choose to use clang toolchain
```

##### Arch Linux and Derivative Distributions

```bash
sudo pacman -S make cmake # build tools
sudo pacman -S gcc g++ gdb # compiler and debugger
sudo pacman -S clang clang++ llvm lldb # you can also choose to use clang toolchain
```

##### Fedora/RHEL/CentOS/Rocky Linux

```bash
sudo dnf install make cmake # build tools
sudo dnf install gcc g++ gdb # compiler and debugger
sudo dnf install clang clang++ llvm lldb # you can also choose to use clang toolchain
```

#### macOS

Refer to [Tutorial: Configure CLion on macOS | CLion Documentation](https://www.jetbrains.com/help/clion/quick-tutorial-on-configuring-clion-on-macos.html).

### Toolchain Setup

#### Manual Toolchain Setup

A newly installed CLion automatically detects C/C++ development toolchains in the system. If an installed toolchain is not detected automatically, you can configure it manually by going to `Settings` -> `Build, Execution, Deployment` > `Toolchains`.

![Config Toolchains](./images/clion-toolchain.png)

### Compiling, Running, and Debugging

Although CLion was initially designed for multi-file, complex C/C++ projects and used [CMake](https://cmake.org/) as its default build tool, starting from version 2022.3, CLion supports [running single C and C++ files](https://www.jetbrains.com/help/clion/run-single-file.html).

There are multiple ways to run a C++ program. A simple workflow is as follows:

1. Create a C/C++ project: `New -> Project -> C++ Executable`, select a suitable path and language standard version, and click `Create`.
2. Open the project. At this point, the project directory should contain a `cmake-build-debug` directory, a `CMakeLists.txt` file, and a `main.cpp` file. Since you do not need CMake to manage the project, you can delete the `CMakeLists.txt` file, the `cmake-build-debug` directory, and all files within it.
3. Open the `main.cpp` file, right-click anywhere in the editor area, and select the `Run 'main.cpp'` option. After selecting this option, CLion automatically creates a run configuration and runs the program.

![C++ Single File Execution](./images/clion-single-file-execution.png)

To debug the program, set breakpoints in the editor area, right-click, and select the `Debug 'main.cpp'` option.

### Compiling, Running, and Debugging via CMake

#### Setup

CLion can also use [CMake](https://cmake.org/) as the build tool. CMake settings can be modified under `Build, Execution, Deployment -> Toolchains -> CMake`.

![CMake Settings](./images/clion-cmake.png)

#### Compilation Options

By default, CMake uses `CMakeLists.txt` in the project root directory as the configuration file for building the project. You can use the `add_compile_options` command to add compilation options, for example:

```cmake
add_compile_options(-std=c++17 -DDEBUG)
```

For other CMake features, please refer to the [Official CMake Documentation](https://cmake.org/documentation/).

## Obtaining a Free CLion IDE License

CLion is a paid product, but you can apply for a special license using an educational email address or through open-source projects. After approval, you can use not only the genuine CLion IDE for free but also other paid products developed by JetBrains.

???+ note "Note"
    [Starting from May 2025, CLion is free for non-commercial use.](https://blog.jetbrains.com/clion/2025/05/clion-is-now-free-for-non-commercial-use)
    
    According to the definition in the Toolbox Non-Commercial Use Subscription Agreement, commercial products are products distributed or provided for a fee or used as part of your commercial activities. However, certain categories are explicitly excluded from this definition. Common non-commercial use cases include learning and self-education, content creation of any form, open-source code, and hobbyist development.

### Acquiring via an Educational Email

Go to the official [Free Educational Licenses Page](https://www.jetbrains.com/community/education/#students), click the `Apply` button, and fill in the required information to apply.

![Educational Licenses](./images/clion-edu.png)

Note: During registration, please use an educational email address ending with the `@edu.cn` suffix in the email option. Special licenses require email verification before they can be obtained.

You can apply for an educational email through your university's academic affairs office website. If you cannot obtain one, you need to use [CHSI (China Higher Education Student Information)](https://www.chsi.com.cn) for verification (Mainland China only).

### Acquiring via Open Source Projects

If you are a core developer or maintainer of an open-source project, you can try applying for an Open Source Development License. The application process is similar to the educational license, but you will need to provide the repository URL of your open-source project.

![Open Source Development License](./images/clion-oss.png)
