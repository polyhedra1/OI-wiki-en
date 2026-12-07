author: Frankaiyou, henrytbtrue, zymooll

## C Standard Library

The C Standard Library operates on character arrays `char[]`/`const char*`.

See also: [fprintf](https://zh.cppreference.com/w/c/io/fprintf), [fscanf](https://zh.cppreference.com/w/c/io/fscanf), [Null-terminated byte strings](https://zh.cppreference.com/w/c/string/byte)

-   `printf("%s", s)`: Outputs a string (character array) using `%s`.
-   `scanf("%s", s)`: Reads a string (character array) using `%s`.
-   `sscanf(const char *__source, const char *__format, ...)`: Reads variables from the string `__source`, for example, `sscanf(str, "%d", &a)`.
-   `sprintf(char *__stream, const char *__format, ...)`: Outputs the contents of the `__format` string into `__stream`, for example, `sprintf(str, "%d", i)`.
-   `strlen(const char *str)`: Returns the number of characters starting from `str[0]` up to `'\0'`. Note that when O2 optimization is not enabled, placing this operation inside a loop condition results in a time complexity of $\Theta(N)$.
-   `strcmp(const char *str1, const char *str2)`: Compares `str1` and `str2` lexicographically. Returns a negative value if `str1` is lexicographically smaller, `0` if they are equal, and a positive value if `str1` is lexicographically larger. Note that you should not simply assume the return values are only `0`, `1`, and `-1`; the return values on different platforms follow the correct sign conventions, but are not necessarily restricted to `0`, `1`, and `-1`.
-   `strcpy(char *str, const char *src)`: Copies the characters from `src` into `str`, where `str` and `src` are both pointers to the beginning of character arrays. The return value is `str`, and the copy includes the null-terminating character `'\0'`.
-   `strncpy(char *str, const char *src, size_t cnt)`: Copies at most `cnt` characters to `str`. If `src` terminates before reaching `cnt` characters, null characters are written to `str` until a total of `cnt` characters have been written. If the first `cnt` characters of `src` do not contain `'\0'`, then `str` will not be null-terminated.
-   `strcat(char *str1, const char *str2)`: Appends `str2` to the end of `str1`, replacing the `'\0'` at the end of `str1` with `*str2`, and returns `str1`.
-   `strstr(const char *str1, const char *str2)`: If `str2` is a substring of `str1`, returns the address of the first occurrence of `str2` in `str1`; if `str2` is not a substring of `str1`, returns `NULL`.
-   `strchr(const char *str, int c)`: Finds the position of the first occurrence of character `c` in the string `str` and returns its address. If the character is not found, returns `NULL`.
-   `strrchr(const char *str, int c)`: Finds the position of the last occurrence of character `c` in the string `str` and returns its address. If the character is not found, returns `NULL`.

## C++ Standard Library

The C++ Standard Library operates on string objects [`std::string`](../lang/csl/string.md), while also providing compatibility with character arrays.

See also: [std::basic\_string](https://zh.cppreference.com/w/cpp/string/basic_string), [std::basic\_string\_view](https://zh.cppreference.com/w/cpp/string/basic_string_view)

-   Overloads the addition operator `+`. When one side of `+` is a `string` and the other side is of type `string`/`char`/`char[]`/`const char*`, it concatenates the two variables and returns the concatenated string (`string`).
-   The right-hand side of the assignment operator `=` can be a `const string`/`string`/`const char*`/`char*`.
-   The access operator `[cur]` returns a reference to the character at position `cur`.
-   The access functions `data()`/`c_str()` return a `const char*` pointer whose contents are identical to the `string`.
-   The capacity function `size()` returns the number of characters in the string.
-   `find(ch, start = 0)` searches for and returns the position of character `ch` starting from `start`; `rfind(ch)` searches from the end and returns the position of the first found character `ch` (both 0-indexed) (returns `std::string::npos` if not found).
-   `substr(start, len)` extracts a substring of length `len` starting from `start` (0-indexed) in the string (if `len` is omitted, it extracts up to the end of the string).
-   `append(s)` appends `s` to the end of the string.
-   `append(s, pos, n)` appends `n` characters from string `s`, starting at `pos`, to the end of the current string.
-   `replace(pos, n, s)` deletes `n` characters starting from `pos`, and then inserts string `s` at `pos`.
-   `erase(pos, n)` deletes `n` characters starting from `pos`.
-   `insert(pos, s)` inserts string `s` at position `pos`.
-   `std::string` overloads comparison relational operators with a time complexity of $\Theta(N)$.
