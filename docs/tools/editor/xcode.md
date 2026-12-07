author: shenyouran, Xeonacid, StudyingFather, CoelacanthusHex

## Overview

Xcode is an Integrated Development Environment (IDE) running on macOS, developed by Apple Inc.

## Installation

### Method 1

Open the App Store that comes with your Mac (or try the [quick link](https://apps.apple.com/cn/app/xcode/id497799835?mt=12)) to download Xcode. Click Get, and then enter your Apple ID and password to start downloading and installing.

![](images/xcode-1.jpg)

### Method 2

Visit the [Apple Developer Downloads Page](https://developer.apple.com/download/more/), log in with your Apple ID, and find the latest stable version of the Xcode installer package (i.e., the latest version without Beta, which is 11.6 here):

![](images/xcode-2.jpg)

Click the blue file name in the pop-up box to download. After obtaining the compressed archive, extract it using the system's built-in tool to get the `Xcode.app` file. Move this file to the [Applications] folder to use it.

## Basic Configuration

When opening Xcode for the first time, you may encounter the following pop-up window:

![](images/xcode-3.jpg)

This window is the installation wizard for Xcode components. Click `Install` and enter the current user password.

After the installation is complete, the left side of the interface displays:

![](images/xcode-4.jpg)

Click `Create a new Xcode project`, then select `Command Line Tool` under `macOS` at the top, and click `Next` in the lower right corner.

![](images/xcode-5.jpg)

Next, we can name the project, but the most important thing is to choose the project's language. We can choose C or C++ at the bottom under `Language` according to our needs:

![](images/xcode-6.jpg)

The project directory can be selected as needed. After creation, Xcode will automatically open this project and create a `main` file (the extension for C is `.c`, and the extension for C++ is `.cpp`).

Click this file to open the editing area:

![](images/xcode-7.jpg)

After writing the code, you can press <kbd>⌘</kbd><kbd>B</kbd> to Build and <kbd>⌘</kbd><kbd>R</kbd> to Run. Drag the window after running to reveal three parts:

![](images/xcode-8.jpg)

Generally, we only use the [Editing Area] and the [Running Area]. If the program requires input, enter it in the [Running Area] to get the output. The interface presentation effect:

![](images/xcode-9.jpg)

By following this approach, we can run any single C/C++ program.

## Using the Universal Header File

During the process of writing code, we may use many header files. A common solution is to use the universal header file (`bits/stdc++.h`).

When we include the universal header file on the first line of the source code, the compilation process prompts: `'bits/stdc++.h' file not found`. That is, the header file is not found.

![](images/xcode-10.jpg)

This is because macOS defaults to using [libc++](https://libcxx.llvm.org/) as the C++ standard library implementation, whereas the universal header `bits/stdc++.h` is exclusive to [GNU libstdc++](https://gcc.gnu.org/onlinedocs/libstdc++/)[^1].

However, we can manually write and use a universal header file.

### Step 1

Open Terminal (Terminal.app) and navigate to the folder where Xcode stores header files, namely:

```bash
cd /Applications/Xcode.app/Contents/Developer/Toolchains/XcodeDefault.xctoolchain/usr/include/c++/v1
```

If your Xcode version is 12.5 or higher, then:

```bash
cd /Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX.sdk/usr/include/c++/v1/
```

### Step 2

Create the `bits` folder and enter it:

```bash
mkdir bits
cd bits
```

Create the `stdc++.h` file using vim:

```bash
vim stdc++.h
```

The interface looks like this:

![](images/xcode-11.jpg)

Next, we need to edit the file using vim. Press the <kbd>i</kbd> key (for insert) to enter insert/editing mode (`-- INSERT --` will appear at the bottom):

![](images/xcode-12.jpg)

Copy and paste the following code block into the terminal:

??? note "Universal Header File Code Block"
    ```cpp
    // C++ includes used for precompiling -*- C++ -*-
    
    // Copyright (C) 2003-2020 Free Software Foundation, Inc.
    //
    // This file is part of the GNU ISO C++ Library.  This library is free
    // software; you can redistribute it and/or modify it under the
    // terms of the GNU General Public License as published by the
    // Free Software Foundation; either version 3, or (at your option)
    // any later version.
    
    // This library is distributed in the hope that it will be useful,
    // but WITHOUT ANY WARRANTY; without even the implied warranty of
    // MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    // GNU General Public License for more details.
    
    // Under Section 7 of GPL version 3, you are granted additional
    // permissions described in the GCC Runtime Library Exception, version
    // 3.1, as published by the Free Software Foundation.
    
    // You should have received a copy of the GNU General Public License and
    // a copy of the GCC Runtime Library Exception along with this program;
    // see the files COPYING3 and COPYING.RUNTIME respectively.  If not, see
    // <http://www.gnu.org/licenses/>.
    
    /** @file stdc++.h
     *  This is an implementation file for a precompiled header.
     */
    
    // 17.4.1.2 Headers
    
    // C
    #ifndef _GLIBCXX_NO_ASSERT
    #include <cassert>
    #endif
    #include <cctype>
    #include <cerrno>
    #include <cfloat>
    #include <ciso646>
    #include <climits>
    #include <clocale>
    #include <cmath>
    #include <csetjmp>
    #include <csignal>
    #include <cstdarg>
    #include <cstddef>
    #include <cstdio>
    #include <cstdlib>
    #include <cstring>
    #include <ctime>
    #include <cwchar>
    #include <cwctype>
    
    #if __cplusplus >= 201103L
    #include <ccomplex>
    #include <cfenv>
    #include <cinttypes>
    #include <cstdbool>
    #include <cstdint>
    #include <ctgmath>
    /* https://stackoverflow.com/a/25892335/15125422 */
    #if defined(__GLIBCXX__) || defined(__GLIBCPP__)
    #include <cstdalign>
    #include <cuchar>
    #endif
    #endif
    
    // C++
    #include <algorithm>
    #include <bitset>
    #include <complex>
    #include <deque>
    #include <exception>
    #include <fstream>
    #include <functional>
    #include <iomanip>
    #include <ios>
    #include <iosfwd>
    #include <iostream>
    #include <istream>
    #include <iterator>
    #include <limits>
    #include <list>
    #include <locale>
    #include <map>
    #include <memory>
    #include <new>
    #include <numeric>
    #include <ostream>
    #include <queue>
    #include <set>
    #include <sstream>
    #include <stack>
    #include <stdexcept>
    #include <streambuf>
    #include <string>
    #include <typeinfo>
    #include <utility>
    #include <valarray>
    #include <vector>
    
    #if __cplusplus >= 201103L
    #include <array>
    #include <atomic>
    #include <chrono>
    #include <codecvt>
    #include <condition_variable>
    #include <forward_list>
    #include <future>
    #include <initializer_list>
    #include <mutex>
    #include <random>
    #include <ratio>
    #include <regex>
    #include <scoped_allocator>
    #include <system_error>
    #include <thread>
    #include <tuple>
    #include <type_traits>
    #include <typeindex>
    #include <unordered_map>
    #include <unordered_set>
    #endif
    
    #if __cplusplus >= 201402L
    #include <shared_mutex>
    #endif
    
    #if __cplusplus >= 201703L
    #include <any>
    #include <charconv>
    // #include <execution>
    #include <filesystem>
    #include <memory_resource>
    #include <optional>
    #include <string_view>
    #include <variant>
    #endif
    
    #if __cplusplus > 201703L
    #include <bit>
    #include <compare>
    #include <concepts>
    #include <numbers>
    #include <ranges>
    #include <span>
    #include <stop_token>
    // #include <syncstream>
    #include <version>
    #endif
    ```

This file is derived from [libstdc++ version 10.2.0](https://github.com/gcc-mirror/gcc/blob/ee5c3db6c5b2c3332912fb4c9cfa2864569ebd9a/libstdc++-v3/include/precompiled/stdc++.h) with minor modifications to ensure compatibility with libc++.

Press <kbd>Esc</kbd> in the upper left corner of your keyboard to exit editing mode, then type `:wq` and press Enter to save the file.

### Step 3

Close the terminal and return to Xcode. Press <kbd>⌘</kbd><kbd>B</kbd> / <kbd>⌘</kbd><kbd>R</kbd> again to compile, and you will find that the compilation succeeds:

![](images/xcode-13.jpg)

## Pros and Cons

Pros: Developed by Apple, suitable for Mac users, complete and aesthetically pleasing interface.

Cons: Xcode is mainly used for developing Apple applications. For competitive programming, its features are redundant, the installation package is relatively large, and it can only be used on the Mac platform.

[^1]: Translator's Note: `bits/stdc++.h` is a non-standard GCC header file and is not officially part of the ISO C++ standard.
