author: StudyingFather, ayalhw, qinyihao, CoderOJ, mcendu, Libaray

Although graphical user interfaces (GUIs) are becoming increasingly capable, many advanced operations still require the use of the command line.

This page provides a brief introduction to using the command line.

## Basics

Windows has two built-in command-line interfaces. The "Command Prompt" (`cmd`) is the older one, and its functionality is relatively simple. PowerShell is a newer command-line interface with rich built-in features, but it is somewhat bloated. Both interfaces can be found in the Start Menu.

Class-Unix systems (including macOS and Linux, hereinafter referred to as Unix) are divided into GUI and non-GUI environments. If the system has a graphical interface (such as macOS, or Linux with GNOME, KDE, or another desktop environment installed), the command line can generally be opened through a program called "Terminal" or "Console". Systems without a graphical interface automatically enter the command line after startup.

The command line on Windows looks like this:

```doscon
C:\Users\chtholly>
```

Commands entered in the command line are displayed after `>`.

```doscon
C:\Users\chtholly>echo "Hello World!"
```

The command line on Unix looks like this (taking Debian/Ubuntu as an example; other systems are largely similar):

```console
chtholly@seniorious:~$
```

Commands entered in the command line are displayed after `$`.

```console
chtholly@seniorious:~$ echo "Hello World!"
```

If you log in to the command line as `root` on Unix, `$` is replaced with `#`:

```console
root@seniorious:~# apt-get install gcc
```

Before the `>`, `$`, or `#` in the command line, a path is displayed, which is the working directory or current directory. On Unix, the current directory is sometimes displayed in a form like `~/folder`, where the leading `~` represents the home directory of the currently logged-in user. The home directory for user `chtholly` differs depending on the system; on Linux, its home directory is located at `/home/chtholly`, while on macOS, it is located at `/Users/chtholly`.

## Syntax and Common Commands[^1]

### File System Related

First, let's introduce two ways to describe locations in the file system: relative paths and absolute paths.

-   Relative path: Describes a location using the positional relationship relative to the current path. For example, if the current path is `~/folder`, then `./a.cpp` actually refers to the file `~/folder/a.cpp`. **As the current path changes, the location described by a relative path may also change**.

-   Absolute path: Describes a location using the full path. For example, `~/folder/a.cpp` is an example of an absolute path. **The location described by an absolute path does not change when the current path changes**.

    Windows/Unix uses `.` to represent the current directory, and `..` to represent the parent directory of the current directory. Specifically, on Unix, `~` is used to represent the user's home directory (note that `~` is expanded by the shell, so it may not be available elsewhere).

On Unix, the `pwd` command can be used to print the current directory (this command also exists in Windows PowerShell, but not in the Windows Command Prompt, see the tip below for details). In Windows/Unix, the `cd <directory>` command can be used to switch the current directory. For example, `cd folder` switches to the `folder` subdirectory of the current directory; `cd ..` switches to the parent directory of the current directory.

???+ note "Special Note on Windows Command Prompt"
    The `pwd` command does not exist in the Windows Command Prompt, but it can be roughly approximated by the `cd` command without any arguments.
    
    Also note that when using the `cd` command to switch directories in the Windows Command Prompt, if **the drive letter of the target directory is different from the drive letter of the current directory**, the current directory will not change. You can either type the drive letter of the target path again or use the `cd /d <directory>` command to switch the drive letter and directory simultaneously. The command-line interfaces corresponding to both methods are as follows:
    
    ```doscon
    C:\Users\Libaray>cd D:\Codes
    C:\Users\Libaray>D:
    D:\Codes>
    ```
    
    ```doscon
    C:\Users\Libaray>cd /d D:\Codes
    D:\Codes>
    ```

On Windows, the `dir` command can be used to list the files in the current directory. On Unix, the command to list files is `ls`. Specifically, under PowerShell, you can use the same `ls` command as in Unix.

On Windows, use the `md <directory>` or `mkdir <directory>` command to create a new directory, and use the `rd <directory>` or `rmdir <directory>` command to delete a directory. On Unix, these two commands are `mkdir` and `rmdir`. Note that **before deleting a directory using `rd` or `rmdir`, the directory must be empty**. If you want to delete a non-empty directory (and all files within it), you can execute the `rm -r <directory>` command on Unix, and the `rd /s <directory>` command on Windows.

### Redirection Mechanism

> I compiled a program that reads from standard input and writes to standard output. However, both the input and output files are very large. Is there a way to redirect the input to a designated input file and the output to a designated output file?

This can be achieved using the following commands.

```console
$ command < input > output
```

For example, the command `./prog < 1.in > 1.out` makes the program `prog` read data from `1.in` in the current directory, and overwrite the program's output to `1.out`.

???+ warning "Warning"
    The original content of `1.out` will be overwritten. If you want to append the output to the end of the original file, please use `>>`, i.e., `./prog >> 1.out` for output redirection.

Note that PowerShell only supports output redirection and does not support input redirection.

In fact, most Online Judges (OJs) adopt such a redirection mechanism. The programs submitted by contestants use standard input and output; through the redirection mechanism, a contestant's program can read data from a given input file, output to a specified output file, and then compare the files for evaluation.

### Executing Programs

For an executable program or batch script, you can execute it simply by typing its filename directly in the command line.

Ofこと course, when executing a file, the command line does not search all directories. The environment variable `PATH` describes the scope of search paths for the command line, and the command line will search for the target file in the paths listed in `PATH`.

For Windows systems, **the current directory is also within the default search range of the command line**. For example, in Windows, typing the `hello` command executes `hello.exe` in the current directory. However, PowerShell does not search for executables in the current directory by default (consistent with Unix), so you need to use a relative or absolute path to call an executable in the current directory, such as `.\hello.exe`. Otherwise, you will see the following error:

```ps1con
PS> hello
hello: The term 'hello' is not recognized as a name of a cmdlet,
function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that
the path is correct and try again.

Suggestion [3,General]: The command hello was not found, but does exist
in the current location. PowerShell does not load commands from the
current location by default. If you trust this command, instead type:
".\hello". See "get-help about_Command_Precedence" for more details.
```

In Unix systems, **the current directory is not in the default search range of the command line**, so the command to execute the `hello` program in the current directory becomes `./hello`:

```console
$ hello
hello: command not found
$ ./hello
Hello World!
```

### Summary

The usage introduced above is only a small fraction of command-line commands; many other commands are not covered. Typing the help command `help` in the command line allows you to query all basic commands and their purposes.

Below is a comparison table of commands between Windows and Unix systems for reference.

| Category | Windows System | Unix System |
| -------- | -------------- | ----------- |
| File list | `dir` | `ls` |
| Switch directory | `cd` | `cd` |
| Create directory | `md` | `mkdir` |
| Delete directory | `rd` | `rmdir` |
| Compare files | `fc` | `diff` |
| Copy files | `copy` | `cp` |
| Move files | `move` | `mv` |
| Rename files | `ren` | `mv` |
| Delete files | `del` | `rm` |

## Command-Line Compilation and Debugging

See: [Command-Line Compilation and Debugging](compile-debug.md).

## Command-Line Usage Tips

### Auto-Completion

Completion is one of the basic features provided by the Shell, mainly used to reduce typing effort and the probability of typos when using the command line.

In general, the shortcut key for completion is <kbd>Tab</kbd>. After pressing it, the Shell completes information based on the characters already entered.

Different Shells provide varying completion capabilities.

The following are the completion capabilities of common Shells[^autocomplete]:

| Shell | Completion Capability (Completion Scope) |
| ----- | ---------------------------------------- |
| cmd (Traditional Windows Console) | File paths |
| PowerShell | File paths, command names in PATH, built-in command names, function names, command parameters; supports fuzzy matching, auto-correction |
| Bash | File paths, command names in PATH, built-in command names, function names, command parameters |
| Zsh | File paths, command names in PATH, built-in command names, function names, command parameters; supports fuzzy matching, auto-correction, and suggestions |
| Fish | File paths, command names in PATH, built-in command names, function names, command parameters; supports fuzzy matching, displays parameter functions during completion, auto-correction, and suggestions |

???+ note "Note"
    Some features of PowerShell require the PSReadline module to be loaded or to be used within PowerShell ISE.  
    Bash's completion feature generally requires a package named `bash-completions` for full functionality, and completion files for some software are bundled with their packages.  
    Zsh's full completion functionality requires user-predefined files (usually installed with the Zsh package or the corresponding software package).  
    Fish provides good and complete completion functionality under its default configuration, but there are still some completion files for software not covered officially that are provided by the software itself.

### Help Documentation

Generally speaking, programs in the command line come with "help". On Windows, it is typically accessed using `command /?` or `command -?`, while on Unix-like systems (such as Linux), it is typically accessed using `command --help` or `command -h` (though "help" under BSD is often overly brief and difficult to use).

In addition, on Unix-like systems, there is a "manual" obtainable via `man command`, which is generally more detailed than "help".

### Built-in `time` vs. GNU `time`

When testing the running time of a program, we can usually use the `time` command.

However, this command actually has two corresponding versions in the system: one is a built-in command of some Shells (such as Bash), and the other is GNU `time` (a standalone software). There are some differences between the two.

Generally, directly using `time` in Bash invokes the Bash built-in version. We can use the `TIMEFORMAT` environment variable to control its output format; for example, setting it to `%3lR` outputs the elapsed wall-clock time with three decimal places of precision, and `%3lU` outputs the user-space running time with three decimal places of precision.[^bash-time-format]

If you want to invoke the GNU version of time, you need to use `\time` or `/usr/bin/time`. However, its output format is not very human-readable, so we can append the `-p` parameter (i.e., `\time -p`) to obtain a readable output.

## Pipes

Suppose we currently have two programs A and B, both using standard input and output. How can we redirect the output of A to the input of B?

We can use the redirection mentioned above: first redirect the output of A to a temporary file, and then redirect the input of B to this temporary file.

However, this method is very inefficient. Not only does it require creating a new file, but disk I/O operations can also become a bottleneck, and the two programs cannot run concurrently—program B must wait until A finishes running. Is there a better way?

Yes, that is **Pipes**. They are very simple to use, as shown below:

```console
$ A | B
```

This creates a pipe in memory and starts both programs simultaneously. Each output of program A is redirected into this pipe, and the pipe itself does not store data (actually, it has a very small buffer). Before B reads, A's output operation is blocked, and A's output can only continue after B reads the data. This solves the above problems: no disk I/O operations, both codes run simultaneously, and no significant extra memory is consumed to store intermediate results.

### Named Pipes

Sometimes we don't just want to redirect the output of one program to the input of another. For example, when solving interactive I/O problems, it is often necessary to redirect A's output to B's input, and B's output to A's input. The ordinary pipes mentioned above are helpless in this scenario. Meanwhile, redirecting to files does not allow the two programs to run simultaneously. This requires a pipe that looks like a file—a named pipe.

In Unix systems, you can use the following command to create a named pipe (taking `my_pipe` as an example):

```console
$ mkfifo my_pipe
```

At this point, using the `ls` command to list the files in the current directory will reveal a new file named `my_pipe|`. This creates a named pipe, where the trailing `|` after the filename indicates that it is a pipe file. Then you can read and write to this pipe just like file redirection.

Using named pipes, we can make two programs interact like this:

```console
$ mkfifo input output
$ ./checker > input < output # Place > input first, otherwise the shell opens the empty output pipe first and blocks checker.
$ ./my_code < input > output
```

After use, you can delete the named pipe using the `rm` command just like a regular file.

## References and Notes

[^1]: Rujia Liu, *Introduction to Algorithm Competition (2nd Edition)*, Appendix A: Development Environment and Methods.

[^autocomplete]: [Comparison_of_command_shells#Interactive_features](https://en.wikipedia.org/wiki/Comparison_of_command_shells#Interactive_features)

[^bash-time-format]: <https://unix.stackexchange.com/a/70655>
