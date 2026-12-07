## Environment Configuration

To do a good job, one must first sharpen one's tools.

### Integrated Development Environment (IDE)

IDE operations are relatively simple, and beginners usually choose an IDE to write code. The most common one in competitions is [Dev-C++](../tools/editor/devcpp.md) (if the exam environment is Windows, this IDE is usually provided).

### Compiler

#### Windows

It is recommended to use the GNU compiler. You need to go to [MinGW Distro](https://nuwen.net/mingw.html) to download and install MinGW. Additionally, on Windows, you can choose the [Microsoft Visual C++ compiler](https://docs.microsoft.com/en-us/cpp/build/projects-and-build-systems-cpp), which requires downloading and installing from the [Visual Studio page](https://visualstudio.microsoft.com/downloads/#build-tools-for-visual-studio-2019).

#### macOS

Execute the following in the terminal:

```bash
xcode-select --install
```

#### Linux

Use `g++ -v` to check if `g++` is installed.

You can install it using the following command:

```bash
sudo apt update && sudo apt install g++
```

#### Compiling Code in the Command Line

After gaining proficiency, some players prefer using the more flexible command line to compile code. This removes the dependency on an IDE, allowing the use of a preferred text editor to write code.

```bash
g++ test.cpp -o test -lm
```

`g++` is the compiler for the C++ language (the compiler for the C language is `gcc`). `-o` is used to specify the filename of the executable file. The compilation option `-lm` is used to link the math library `libm`, allowing code that uses `math.h` to compile and run correctly.

Note: C++ programs do not require `-lm` to compile and run correctly. Since the C++ compilation options for past NOI/NOIP exams have included `-lm`, it is included here as well.

## Your First Code

Let's start your C++ journey with this example program~

Note: Please ensure you have switched to an English input method before writing.

C++ Language

```cpp
#include <iostream>  // Include header file

int main() {                     // Define main function
  std::cout << "Hello, world!";  // Use cout from standard namespace
  return 0;  // Return 0 to end main function. Compilers usually add this automatically, so it can be omitted
}
```

C Language

```c
#include <stdio.h>  // Include header file

int main() {                // Define main function
  printf("Hello, world!");  // Output Hello, world!
  return 0;                 // Return 0 to end main function
}
```

Note: C language is provided here for reference only. C++ is basically compatible with C and possesses many new features that can help contestants achieve twice the result with half the effort in competitions. For details, please see [Differences between C++ and Other Common Languages](./cpp-other-langs.md).
