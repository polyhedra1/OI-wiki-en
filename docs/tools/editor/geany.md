author: xingjiapeng, MingqiHuang

Geany is a lightweight and convenient editor, which is relatively friendly to beginners in the Linux environment.

Like Dev-C++, it can compile and run single files.

However, it can run under Linux, Windows, and macOS.

Its official website is: <https://geany.org/>

## Pros and Cons

### Pros

1. Lightweight;
2. Can compile and run single files;
3. Does not require much configuration;
4. Cross-platform.

### Cons

1. Not very widely used;
2. Has some permission issues under macOS Catalina [^1];
3. When creating a new file, syntax highlighting is not enabled by default, requiring manual file type switching.

## Installation

Refer to [Download | Geany](https://geany.org/download/)

## Tips and Tricks

### Switching File Types

Switch via *Document -> Set File Type*.

For example, for the C++ language, click *Document -> Set File Type -> Programming Languages -> C++ Source File*, and you will see that C++ syntax highlighting is enabled for the file.

### Setting File Templates

Create a `templates/files` folder in the configuration directory. Files created within this folder will serve as template files. Opening Geany again will allow you to find them under *File -> New from Template*.

The configuration directory can be found in the second and third lines of *Help -> Debug Messages*.

Here are the default template configuration directories under macOS and Linux:

- System directory: `/usr/share/geany/templates/files/`
- User directory: `~/.config/geany/templates/files/` [^2]

## FAQ

### Compatibility with Deepin Terminal

Go to *Preferences -> Tools -> Virtual Terminal*, and change the terminal command to:

```bash
deepin-terminal -x "/bin/sh" %c
```

Click the "Apply" button. [^3]

## References and Notes

[^1]: For details, see: <https://github.com/geany/geany/issues/2344>

[^2]: Source: <https://wiki.geany.org/config/templates>

[^3]: Source: Deepin Wiki <https://wiki.deepin.org/>
