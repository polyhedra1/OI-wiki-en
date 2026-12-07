author: Ir1d, cqnuljs, akakw1, MingqiHuang, Chrogeek, henrytbtrue, Planet6174, StudyingFather

## Concept of Files

A file is a collection of related data gathered for a specific purpose. C/C++ treats every file as an ordered stream of bytes, and each file ends with an **End-of-File (EOF)** marker. Before operating on a file, a program must open it to associate it with a stream (a sequence of bytes) and close it after use.

C/C++ categorizes files into text files and binary files. Text files are simple text files (the focus here), while binary files are files with special formats or executable code files.

## File Operation Steps

1. Open the file, point the file pointer to the file, and determine the file opening mode;
2. Perform read/write operations on the file (these are the primary operations used in competitions; other operations are omitted for now);
3. Close the file after use.

## The `freopen` Function

### Function Overview

This function is used to redirect a specified input/output stream to a file. It is included in the `<stdio.h>` (`<cstdio>`) header file. This function allows changing the input/output environment without modifying the original code, provided that the streams used are reliable.

The function supports three main modes: read, write, and append.

### Command Format

```cpp
FILE* freopen(const char* filename, const char* mode, FILE* stream);
```

### Parameter Description

- `filename`: The name of the file to be opened.
- `mode`: The file opening mode, representing the file access permissions.
- `stream`: The file pointer, typically using standard file streams (`stdin`/`stdout`) or the standard error output stream (`stderr`).
- Return value: A file pointer pointing to the opened file.

### File Opening Modes (Optional Reading)

- `r`: Open the file for reading only. The file must exist. Only reading data is allowed **(Commonly used)**.
- `r+`: Open the file for reading/writing. The file must exist. Reading/writing data is allowed.
- `rb`: Open a binary file for reading only. The file must exist. Only reading data is allowed.
- `rb+`: Open a binary file for reading/writing. The file must exist. Reading/writing data is allowed.
- `rt+`: Open a text file for reading/writing. Reading/writing data is allowed.
- `w`: Open the file for writing only. If the file does not exist, it will be created; otherwise, its content will be cleared. Only writing data is allowed **(Commonly used)**.
- `w+`: Open the file for reading/writing. If the file does not exist, it will be created; otherwise, its content will be cleared. Reading/writing data is allowed.
- `wb`: Open a binary file for writing only. If the file does not exist, it will be created; otherwise, its content will be cleared. Only writing data is allowed.
- `wb+`: Open a binary file for reading/writing. If the file does not exist, it will be created; otherwise, its content will be cleared. Reading/writing data is allowed.
- `a`: Open the file for writing only. If the file does not exist, it will be created. Data is appended to the end of the file when writing (EOF marker is preserved).
- `a+`: Open the file for reading/writing. If the file does not exist, it will be created. Data is appended to the end of the file when writing (EOF marker is not preserved).
- `at+`: Open a text file for reading/writing. Data is appended to the end of the file when writing.
- `ab+`: Open a binary file for reading/writing. Data is appended to the end of the file when writing.

### Usage

Reading file content:

```cpp
freopen("data.in", "r", stdin);
// data.in is the input filename, must be in the same directory as the executable
```

Outputting to a file:

```cpp
freopen("data.out", "w", stdout);
// data.out is the output filename, must be in the same directory as the executable
```

Closing standard input/output streams:

```cpp
fclose(stdin);
fclose(stdout);
```

??? note "Note"
    Functions like `printf`/`scanf`/`cin`/`cout` use `stdin`/`stdout` by default. After redirecting `stdin`/`stdout`, these functions will perform input/output to the redirected files.

### Template

```cpp
#include <cstdio>
#include <iostream>

int main(void) {
  freopen("data.in", "r", stdin);
  freopen("data.out", "w", stdout);
  /*
  No changes needed for the code in between, just use cin and cout
  */
  fclose(stdin);
  fclose(stdout);
  return 0;
}
```

## The `fopen` Function (Optional Reading)

This function is roughly the same as `freopen`. It opens the specified file and returns a pointer to the opened file.

### Function Prototype

```cpp
FILE* fopen(const char* path, const char* mode)
```

The meanings of the parameters are the same as those for `freopen`.

### Available Read/Write Functions (Basic)

- `fread`/`fwrite`
- `fgetc`/`fputc`
- `fscanf`/`fprintf`
- `fgets`/`fputs`

### Usage

```cpp
FILE *in, *out;  // Define file pointers
in = fopen("data.in", "r");
out = fopen("data.out", "w");
/*
do what you want to do
*/
fclose(in);
fclose(out);
```

## C++ `ifstream`/`ofstream` File Input/Output Streams

### Usage

Reading file content:

```cpp
ifstream fin("data.in");
// data.in is the relative or absolute path of the input file
```

Outputting to a file:

```cpp
ofstream fout("data.out");
// data.out is the relative or absolute path of the output file
```

Closing file input/output streams:

```cpp
fin.close();
fout.close();
```

### Template

```cpp
#include <fstream>
using namespace std;  // Both types are in the std namespace

ifstream fin("data.in");
ofstream fout("data.out");

int main(void) {
  /*
  Change cin to fin and cout to fout for the code in between
  */
  fin.close();
  fout.close();
  return 0;
}
```

## References

1. Informatics Olympiad Guidebook (Yibentong)
