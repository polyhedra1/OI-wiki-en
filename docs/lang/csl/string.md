author: johnvp22, Ir1d

## What is `string`

`std::string` is a class provided by the standard library header `<string>` (note that this is different from the C-style `<string.h>` library), and is essentially an alias for `std::basic_string<char>`.

## Why Use `string`

Although C provides string manipulation functions, it can only implement strings using character arrays. In contrast, `string` is a simple class, easy to use, and widely utilized in OI competitions. Compared to other STL containers, the constant factor of `string` is extremely favorable, being almost on par with raw character arrays.

### `string` Can Dynamically Allocate Memory

Like many STL containers, `string` can dynamically allocate memory, allowing it to be used directly with `std::cin` for input (though input speed is still relatively slow). This feature also frees us from having to worry about memory management.

### `string` Overloads Addition and Comparison Operators

The addition operator of `string` can directly concatenate two strings or a string and a character. Similar to `std::vector`, `string` overloads comparison operators based on lexicographical order, so you can directly call `std::sort` to sort multiple strings.

## Usage

Below is an introduction to the basic operations of `string`. For detailed information, refer to the [C++ Documentation](https://zh.cppreference.com/w/cpp/string/basic_string).

### Declaration

```cpp
std::string s;
```

### Converting to a `char` Array

C provides many string functions, but their parameters are all `char` pointer types. For convenience, `string` has two member functions that can convert itself into a `char` pointer: `data()` and `c_str()` (prior to C++11, `c_str()` guaranteed a null terminator at the end, whereas `data()` did not; starting from C++11, their behaviors are identical [^string1]). For example:

```cpp
printf("%s", s);          // Compilation not guaranteed, undefined behavior
printf("%s", s.data());   // Undefined behavior before C++11, correct output after C++11
printf("%s", s.c_str());  // Guaranteed to output correctly
```

### Getting the Length

Many functions can return the length of a string:

```cpp
printf("s has length %zu", s.size());
printf("s has length %zu", s.length());
printf("s has length %zu", strlen(s.c_str()));
```

???+ note "Complexity of These Functions"
    The time complexity of `strlen()` is always linearly proportional to the string length.
    
    C++98 did not specify the time complexity of `size()` and `length()`, while C++11 mandated it to be constant time. However, on common compilers, even under C++98, the complexity of these two functions is constant.

???+ warning "Warning"
    The return type of these three functions (as well as the `find` function mentioned below) is `size_t` (`unsigned long`). Therefore, these return values do not support direct comparison or arithmetic operations with negative numbers; it is recommended to cast them explicitly when necessary.

### Finding the First Occurrence of a Character (or Substring)

The `find(str, pos)` function searches for the first occurrence of a character or substring in the string at or after position `pos` (if `pos` is omitted, it defaults to `0`). If it does not appear, it returns `string::npos` (defined as `-1`, but its type remains `size_t`/`unsigned long`).

Example:

```cpp
string s = "OI Wiki", t = "OI", u = "i";
int pos = 5;
printf("characters I at s of %lu first occurrence at position\n", s.find('I'));
printf("characters a at s of %lu first occurrence at position\n", s.find('a'));
printf("characters a at s of %d first occurrence at position\n", s.find('a'));
printf("string t at s of %lu first occurrence at position\n", s.find(t));
printf("at s from pos starting at position, the string u first appears at %lu position", s.find(u, pos));
```

Output:

```text
characters I at s of 1 first occurrence at position
character a at s of 18446744073709551615 first occurrence at position // Equivalent to size_t(-1), exact value depends on the platform.
characters a at s of -1 first occurrence at position // Casting to int type outputs -1 normally
string t at s of 0 first occurrence at position
in s from pos starting at position, the string u first appears at 6 position
```

### Extracting Substrings

The `substr(pos, len)` function returns a string consisting of at most `len` characters extracted starting from position `pos` (if the suffix length starting from `pos` is less than `len`, it extracts the entire available suffix).

Example:

```cpp
string s = "OI Wiki", t = "OI";
printf("From string s the substring of up to three characters starting from the 4th position is %s\n",
       s.substr(3, 3).c_str());
printf("From string t the substring of up to three characters starting from the 2nd position is %s",
       t.substr(1, 3).c_str());
```

Output:

```text
From string s the substring of up to three characters starting from the 4th position is Wik
From string t the substring of up to three characters starting from the 2nd position is I
```

### Inserting/Deleting Characters (or Substrings)

`insert(index, count, ch)` and `insert(index, str)` are common insertion functions. They represent inserting character `ch` consecutively `count` times at `index`, and inserting the string `str`, respectively.

The `erase(index, count)` function deletes `count` characters starting from position `index` (inclusive) in the string (if `count` is omitted, it deletes all characters from position `index` to the end).

Example:

```cpp
string s = "OI Wiki", t = " Wiki";
char u = '!';
s.erase(2);
printf("From string s the string obtained after deleting all characters from the 3rd position is %s\n", s.c_str());
s.insert(2, t);
printf("in string s insert string at the 3rd position of t the resulting string is %s\n", s.c_str());
s.insert(7, 3, u);
printf("in string s insert consecutively at the 8th position of 3 times character u the resulting string is %s",
       s.c_str());
```

Output:

```text
From string s the string obtained after deleting all characters from the 3rd position is OI
in string s insert string at the 3rd position of t the resulting string is OI Wiki
in string s insert consecutively at the 8th position of 3 times character u the resulting string is OI Wiki!!!
```

### Replacing Characters (or Substrings)

`replace(pos, count, str)` and `replace(first, last, str)` are common replacement functions. They respectively replace a substring of `count` characters starting from position `pos` with `str`, and replace the substring starting at `first` (inclusive) and ending at `last` (exclusive) with `str`, where both `first` and `last` are iterators.

Example:

```cpp
string s = "OI Wiki";
s.replace(2, 5, "");
printf("Take string s at the 3~7 position replaced by an empty string, the resulting string is %s\n", s.c_str());
s.replace(s.begin(), s.begin() + 2, "NOI");
printf("Take string s the first two characters replaced by NOI the resulting string is %s", s.c_str());
```

Output:

```text
Take string s at the 3~7 position replaced by an empty string, the resulting string is OI
Take string s the first two characters replaced by NOI the resulting string is NOI
```

## References and Notes

[^string1]: [C++ Draft Standard \[basic.string\]](https://eel.is/c++draft/basic.string#general-3)
