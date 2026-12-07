author: Enter-tainer, ouuan, Xeonacid, Ir1d, partychicken, ChungZH, LuoshuiTianyi, Kewth, s0cks5, Doveqise, StudyingFather, SukkaW, SodaCris, SkyeYoung, 383494, danielqfmai, yui-ng

Vim — The ubiquitous text editor.

## Overview

Vim is a text editor developed from vi. It is widely used among programmers due to its rich programming-friendly features such as code completion, compilation integration, and error jumping.

## Installation

Linux systems usually come with Vim pre-installed. Open a terminal and type `vim` to launch it, type `vim filename` to open a file directly, or enter `:e filename` after starting Vim.

If manual installation is required, the [Vim Official Website](https://www.vim.org/) provides download [instructions](https://www.vim.org/download.php); simply compile and install according to your needs.

## Vim Modes and Common Keybindings

Basic Vim operations are covered in the built-in Vim tutorial. Open a terminal and type `vimtutor` to enter the tutorial.

These operations typically take twenty to thirty minutes to roughly familiarize yourself with.

### Command Mode

The default mode upon entering Vim.

In this state, keystrokes are recognized by Vim as commands rather than input characters. For example, if we press <kbd>i</kbd> at this moment, it will not type the character `i`; instead, <kbd>i</kbd> is treated as a command.

Vim's arrow keys are <kbd>↑</kbd>, <kbd>↓</kbd>, <kbd>←</kbd>, <kbd>→</kbd>, or alternatively <kbd>h</kbd>, <kbd>j</kbd>, <kbd>k</kbd>, <kbd>l</kbd>.

```text
        ↑(k)
        ^
(h)← <     > →(l)
        v
        ↓(j)
```

The following are commonly used commands in Command Mode:

-   `i` Switches to Insert Mode, starting text input at the **current cursor position**. Press the <kbd>Esc</kbd> key to return to Normal Mode.
-   `r` Replaces the character under the cursor. Press this key followed by another key to perform the replacement, or press <kbd>Esc</kbd> to cancel.
-   `R` Switches to Replace Mode, starting to overwrite subsequent text at the current cursor position. Press the <kbd>Esc</kbd> key to return to Normal Mode.
-   `x` Deletes a single character under the cursor.
-   `:` Switches to Bottom-line Command Mode to enter commands on the very bottom line.
-   `a` Switches to Insert Mode, starting text input **after the cursor**.
-   `o` Switches to Insert Mode, inserting a new line below the cursor.
-   `O` Switches to Insert Mode, inserting a new line above the cursor.
-   `p` Pastes clipboard contents below the cursor; `P` pastes clipboard contents above the cursor.
-   `dd` Deletes the entire line where the cursor is located.
-   `d` The delete command, typically used in combination with motion commands or in Visual Mode.
-   `c` The change command; `cX` is roughly equivalent to `dX` followed by `i` to enter Insert Mode. However, `cw`/`cW` is a special case equivalent to `ce`/`cE`, modifying only to the end of the word without deleting trailing whitespace like `dw` does.
-   `u` Undoes the last change made to the text.
-   `y` The yank (copy) command, which copies the selected region. Requires pressing `v` to enter Visual Mode first.
-   `yy` Copies the current line.
-   `Ctrl + r` Redoes the last undone operation.
-   `:w` Saves the file, often paired with `q` to save and quit.
-   `:q` Exits Vim.
-   `:q!` Force exits Vim without saving modifications.

??? info "About the Clipboard"
    The clipboard in native Vim is isolated from the outside world. You can paste external content by pressing <kbd>Ctrl</kbd>+<kbd>V</kbd> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> on Unix-like systems) while in Insert/Replace Mode.

Motion commands (when pressed alone, they move the cursor; they can also be combined with `c`, `d`, and `y`):

-   `w` Beginning of the next word
-   `e` End of the current or next word
-   `b` Beginning of the current or previous word
-   `0` Beginning of the line
-   `$` End of the line
-   `gg` First line of the file
-   `G` Last line of the file

Consider the following scenario:

```cpp
int a = 1 << 32;
```

Find this line, press `0` to jump to the beginning, press `cw` to modify the word, type `long long`, and press <kbd>Esc</kbd> to complete the modification.

Some other commands:

-   `=` Applies automatic indentation to selected lines using the default format.
-   `==` Automatically indents the current line.
-   `.` Repeats the last executed command (see "Advanced Knowledge").

In Command Mode, pressing <kbd>/</kbd> brings up the search prompt at the bottom. Enter the characters you wish to find and press Enter to view search results. If there are multiple results, press <kbd>n</kbd> to jump to the next result, or <kbd>N</kbd> to jump to the previous one.

Pressing <kbd>\*</kbd> in Command Mode searches for the word currently under the cursor.

Preceding any command with a number $n$ repeats that command $n$ times.

### Insert Mode

Pressing <kbd>i</kbd> in Command Mode enters Insert Mode; pressing <kbd>Esc</kbd> returns you to Command Mode.

In Insert Mode, you can use the following keys:

-   Character keys and <kbd>Shift</kbd> combinations to input characters
-   <kbd>ENTER</kbd>, carriage return, creates a new line
-   <kbd>BACK SPACE</kbd>, backspace, deletes the character before the cursor
-   <kbd>DEL</kbd>, delete key, deletes the character after the cursor
-   Arrow keys, move the cursor within the text
-   <kbd>HOME/END</kbd>, moves the cursor to the beginning/end of the line
-   <kbd>Page Up/Page Down</kbd>, scrolls pages up/down
-   <kbd>Insert</kbd>, toggles between insert and replace modes (cursor changes between a vertical bar and an underscore)
-   <kbd>ESC</kbd>, exits Insert Mode and switches to Command Mode

Pressing <kbd>Ctrl</kbd>+<kbd>o</kbd> in Insert Mode enters "Insert-Command Mode", which executes a single operation and then automatically returns to Insert Mode.

### Bottom-line Command Mode

Pressing <kbd>:</kbd> in Command Mode enters Bottom-line Command Mode.

Bottom-line Command Mode accepts single-character or multi-character commands, with a very large number of available options.

Basic commands in Bottom-line Command Mode include:

-   `:help`/`:h` Views the English online help documentation for Vim.
-   `:e` Opens a file; entering a non-existent filename creates a new file.
-   `:split` Opens a horizontal split below and opens a file.
-   `:vsplit` Opens a vertical split to the left and opens a file.
-   `:w` Saves the file.
-   `:q` Exits Vim.
-   `:wq` Saves the file and exits Vim.
-   `:q!` Force exits Vim without saving modifications.
-   `:read src` Reads specified content below the cursor, which can be a file or the output of a `!command`.
-   `:s` The substitution command.

```vim
" Replace first str1 with str2 on current line
:s/str1/str2/
" Replace all str1 with str2 on current line
:s/str1/str2/g
" Replace all str1 with str2 on current line, confirming each
:s/str1/str2/gc
" Replace first str1 with str2 on each line from x1 to x2
:x1,x2 s/str1/str2/
" Replace all str1 with str2 on lines x1 to x2
:x1,x2 s/str1/str2/g
" Replace all str1 with str2 on lines x1 to x2, confirming each
:x1,x2 s/str1/str2/gc
" Replace first str1 with str2 on every line
:%s/str1/str2/
" Replace all str1 with str2 in the whole file
:%s/str1/str2/g
" Replace all str1 with str2 in the whole file, confirming each
:%s/str1/str2/gc
```

If a command is prefixed with `:!command`, it will be executed in the bash terminal.

Pressing the <kbd>Esc</kbd> key exits Bottom-line Command Mode.

### Visual Mode

Press `v` to enter Visual Mode, mostly used for selecting areas. Press `V` (`Shift+v`) to enter Line Visual Mode, used for selecting whole lines.

Press <kbd>Ctrl</kbd>+<kbd>v</kbd> or <kbd>Ctrl</kbd>+<kbd>q</kbd> to enter Visual Block Mode.

Once in Visual Block Mode, press <kbd>I</kbd> or <kbd>A</kbd> to enter Insert Mode (equivalent to `i` and `a`). After exiting Insert Mode, the modifications made to that line will be applied to the exact same position on every selected line. This is commonly used for batch-adding comments.

After making a selection, typing `y` or `d` executes the respective copy or delete commands.

The three visual modes can be converted into one another by pressing their respective keys.

## Vim Keybindings

Refer to the [Most Comprehensive Vim Cheat Sheet - From Beginner to Advanced](https://cenalulu.github.io/linux/all-vim-cheatsheat/) (in Chinese).

## Advanced Knowledge

### The `.` Command

Vim users inevitably resist repetitive text modifications because Vim inherently requires two more keystrokes than other editors—<kbd>Esc</kbd> and <kbd>i</kbd>. However, Vim provides the repetition command `.`, which applies to repetitive text addition, modification, and deletion operations.

The `.` command repeats the last executed command. Here, a "command" is not limited to a single command; it can also be a combination of `number + command`; `entering insert mode + inputting text + Esc` is also considered a form of command. Therefore, proper use of the `.` command achieves maximum efficiency.

For example, suppose the following code is missing semicolons at the end of each line:

```text
int a, b
cin >> a >> b
cout << a + b
return 0
```

Combining `.` with the line-end insertion command `A` allows you to efficiently append the missing semicolons.

```vim
A;<Esc>
" Repeat the commands below
j.
```

As another example, suppose that in the following code, the array names for the subsequent five assignment statements are all written incorrectly:

```cpp
int check() {
  book[1] = 1, book[2] = 1, book[3] = 1, bok[1] = 1, bok[2] = 1, bok[3] = 1,
  bok[4] = 1, bok[5] = 1;
  return 0;
}
```

Modifying them one by one is tedious, while the command-line `s` command would modify everything indiscriminately.

The first approach uses the Normal Mode `s` command (deletes the character under the cursor and enters Insert Mode). Go to the first letter of the incorrect array name, press `3s`/`cw`, type the correct array name, and exit. Then move the cursor to each subsequent error and use the `.` command.

The second, more time-saving approach leverages search mode. Type `/bok`, press Enter, use the `n` key to reach the first incorrect array name's initial letter, type `3s new_array_name <Esc>`, and finally repeat `n.`.

The third approach uses the quick find command `f`. In Normal Mode within a single line, `f + single character` searches for that character's appearance in the line and moves the cursor to it; press `;` to find the next occurrence and `,` to find the previous one. Thus, for the above code, you only need to type `fb;;;` followed by entering Insert Mode to modify, and then `;.`. This approach is suitable when only within-line movement is needed.

### Macros

Vim's macro feature can repeat arbitrarily long sequences of commands.

Before using a macro, you must "record" it—meaning you record a sequence of keystrokes and then replay them to repeat the operation. Recording is very simple: type `q` in Normal Mode to start recording. Next, assign a command key to the recorded macro by pressing any of the 26 letters. The bottom-left corner will display `recording @<chosen_letter>`. You can then begin recording your commands. Similarly, press `q` in Normal Mode to stop recording.

To use it, press `:` to enter Command-Line Mode, type `@<chosen_letter>`, and it will execute the previously recorded commands.

Combining `.` with macros—i.e., recording a macro $\rightarrow$ calling the macro $\rightarrow$ repeating with `.` $\rightarrow$ `number + .`—achieves extremely high efficiency.

### The `normal` Command

This command relates to Normal Mode and its effect is to repeat a command on specified lines.

Press `:` to enter Command-Line Mode and input the following command:

```text
        ↑(k)
        ^
(h)← <     > →(l)
        v
        ↓(j)
```

or:

```cpp
int a = 1 << 32;
```

The above commands mean executing `command` in Normal Mode for lines $a$ through $b$.

Because the `normal` command can be repeated via the `.` command and is easy to understand, its frequency of use is often even higher than macros.

### Number + `.` + Macro + `normal`

The above three types of commands can be combined. For example:

> I downloaded a book where every chapter needs to be turned into a "heading" to facilitate conversion into formats like mobi or to generate a TOC navigation directory. What should I do?

Here is the processing procedure using Vim:

1.  Press <kbd>/</kbd> to bring up the search prompt and input a regular expression to search;
2.  Use the `q` command to start recording a macro;
3.  Type `I#`, then press <kbd>ESC</kbd>;
4.  Use the `q` command to stop macro recording;
5.  Type `normal n@letter` to jump to the next occurrence and repeat the previous step;
6.  Type `number + .` to repeat multiple times.

## External Links

-   [Vim Official Website](https://www.vim.org/)
-   [Configuration Provided by Original Author](https://github.com/LuoshuiTianyi/Vim-for-OIWiki)
-   [Vim Debugging: Introduction to termdebug](https://fzheng.me/2018/05/28/termdebug/)
-   [Vim scripting cheatsheet](https://devhints.io/vimscript)
-   [Learn Vimscript the Hard Way](https://learnvimscriptthehardway.stevelosh.com)
-   [Linux vi/vim | Runoob Tutorial](https://www.runoob.com/linux/linux-vim.html)
