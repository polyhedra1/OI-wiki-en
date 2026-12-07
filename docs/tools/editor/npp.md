author: ouuan, CBW2007, partychicken, StudyingFather, Xeonacid, Henry-ZHR

## Software Introduction

Notepad++ is a text editor for the Windows operating system, supporting multi-language interfaces, multiple encodings, and syntax highlighting and autocomplete for various programming languages. Its logo is also very cute—a chameleon (![npp-logo](./images/npp-logo.webp)).

Its functionality is much more powerful than many other text editing software; it is more stable when opening large files, and making continuous undo operations will not cause issues. You also do not need to save when closing, as it will automatically buffer your changes for you (may require configuration). Moreover, it is extremely lightweight, only 10MB+, and can even be carried around on a USB flash drive.

## Download and Installation

Refer to [Getting started | Notepad++ User Manual](https://npp-user-manual.org/docs/getting-started/).

## Changing the Interface Language

![npp-lang](./images/npp-lang.gif)

Once you have changed the language, you can customize and tweak the editor to your heart's content!

## Basic Usage

This section mainly covers some basic and signature features.

### Find and Replace

Click "(Menu Bar) Search" -> "Find" (shortcut `CTRL`+`F`) to open the "Find" page (as shown below).

![npp-search](./images/npp-search.png)

Click "(Menu Bar) Search" -> "Replace" (shortcut `CTRL`+`H`) to open the "Replace" page (as shown below).

![npp-replace](./images/npp-replace.png)

Find and Replace are actually part of the same window; you can switch between them by clicking the tabs at the top.

Its functions are largely similar to ordinary editors, but with more advanced options, such as:

1.  Match case or whole word only, etc.
2.  Find in files (cross-document matching)
3.  Escape characters, such as `\r`, `\n`.
4.  Regular expressions
5.  Count

### Periodic Backup

![npp-settings-1](./images/npp-settings-1.png)

With this feature, you no longer need to worry about accidentally losing your code!

However, this feature only takes a snapshot of your files and does not save them permanently, so it is still recommended to maintain good saving habits. You can also go to the built-in Plugin Admin to install the "Auto Save" plugin (see [Advanced Usage -> Plugins](#plugins) for details, same below).

### Bookmark Feature

Press `Ctrl`+`F2` on the line you need to set or remove a bookmark. Lines with a bookmark have a small blue dot on the left margin.

Press `F2` to jump to the next bookmark.

If you find this inconvenient, you can go to the built-in Plugin Admin to install the "Bookmarks" plugin.

### Syntax Highlighting

Right-click "XXX file" in the lower-left corner to select from a wide variety of language highlights, such as C, C++, PASCAL, Markdown, and more. You can even define your own highlighting!

If you find it tedious to change the highlighting every time you open a file, you can modify the default highlighting under "Settings -> Preferences -> New Document -> Default language".

For those who need to render Markdown, you can go to the Plugin Admin to install "Markdown Viewer", and there are many more similar plugins waiting for you!

### Show All Characters

![npp-settings-2](./images/npp-settings-2.png)

Click the button circled in the red box to very (chao) clearly (luan) display (wu) "spaces", "TABs", "line breaks", and other previously invisible characters (zhang).

### Automatic Detection of File Encoding and Line Endings

Notepad++ can automatically detect whether the current file encoding is `UTF-8`, `GB2312`, or something else. You no longer need to worry about being killed by garbled text like mojibake garbled characters.

If you want to view an article using a different encoding, click "(Menu Top Bar) Encoding" -> "Encoding in XXX". If you want to change the character encoding of a file, click "(Menu Top Bar) Encoding" -> "Convert to XXX".

It can also automatically detect whether line endings are `CR`, `LF`, or `CRLF`, so you don't have to worry about downloaded data losing its line breaks.

In the bottom status bar, you can see text like "Windows(CR LF)", which represents the line ending of the current file. Right-clicking it allows you to change the current file's line ending. This operation is even more intuitive when combined with "Show All Characters"!

## Advanced Usage

This section is suitable for users with more demanding requirements.

### Macros

Macros can help you complete many repetitive tasks. For example, changing "abcde" to "afce" on odd-numbered lines takes two steps.

#### Recording a Macro

![npp-macro-rec](./images/npp-macro-rec.gif)

#### Using a Macro

![npp-macro-use](./images/npp-macro-use.gif)

#### Bulk Processing and Repeated Use

What if there are more lines? The operation requires a slight adjustment.

First, when recording, you must first press the `HOME` or `END` key on your keyboard to move the cursor to the beginning or end of the line, then use the arrow keys to adjust the horizontal position before making changes. Finally, you must use the arrow keys to move the cursor to the next line to be processed.

Taking the previous example, you can press the `END` key first, then sequentially press `←`, `Backspace`, `←`, `Backspace`, `F`, and finally press `↓` twice, before stopping the recording.

Next, for replay, locate the first line to be processed (line 3), and click "Macro" -> "Run a Macro Multiple Times...". In the pop-up window, configure the macro to run (the one just recorded is usually the first), set the run count (or run until the end of the file), and click OK.

#### Saving a Macro

Click "Macro" -> "Modify Macro Shortcut/Delete Macro...", set a name and shortcut key, and save it for future use.

### Plugins

#### Plugin Management

Open the "Plugins" menu in the function bar, and the list will display all the plugins you have installed.

Select the "Plugin Admin..." option to manage your plugins.

#### Installing Plugins (Plugin Admin)

1.  Open the "Available" tab and check the plugins you need in the list.
2.  Click the "Install" button in the upper right corner and restart the software according to the prompts.

#### Installing Plugins (Manually)

1.  Download the plugin (official third-party hosted repository: <https://sourceforge.net/projects/npp-plugins/>). Make sure to choose a plugin with **the same processor architecture as your Notepad++ installation**.
2.  Find a file named "XXX.dll" (usually named after the plugin).
3.  Click "Plugins" in the Notepad++ menu bar, and select "Open Plugins Folder" from the list.
4.  Place the DLL file you just found into this folder and restart Notepad++.
5.  [Optional] Delete the copied file, **but do not delete the generated folder!**

Tips: If it fails multiple times, you can try creating a new folder with the same name as the plugin, and then place the ".dll" file inside that created folder.

#### Updating Plugins

In the Plugin Admin, select the "Updates" tab, check the plugins you want to update, and click the "Update" button in the upper right corner.

#### Removing Plugins

Also in the Plugin Admin, select the "Installed" tab, check the plugins you want to remove, and click the "Remove" button in the upper right corner.

### Setting Up a Development Environment

Not just an editor! "Notepad++" can be considered a god-tier existence; it can compile code with a fool-proof setup and even replace an IDE! Here we use C++ as an example:

1.  Install the compiler and add its necessary file directory to the PATH environment variable. (For C++, you need to add `%APPPATH%\bin`). Once typing `g++` in `cmd` no longer prompts that `'g++' is not recognized as an internal or external command`, you are good to go (you may need to restart your computer in between). It is recommended to [download ConsolePauser](https://sourceforge.net/projects/orwelldevcpp/files/Tools/ConsolePauser.exe/download), place it anywhere, and add its directory to the environment variables (this is a plugin for Dev-C++, which can also be found in the root directory of the Dev-C++ software).

2.  Select "Run" -> "Run..." in the menu bar to open the "Run" window.

3.  Enter the following commands respectively:

    ```shell
    # Compile command:
    cmd /c g++.exe -o $(CURRENT_DIRECTORY)\$(NAME_PART).exe $(FULL_CURRENT_PATH)
    # Run command:
    cmd /c $(CURRENT_DIRECTORY)\$(NAME_PART).exe $(FULL_CURRENT_PATH) & pause
    # Debug command:
    cmd /c gdb $(CURRENT_DIRECTORY)\$(NAME_PART).exe

    # If you downloaded ConsolePauser, you can use the following code for a better program running experience! (Note: add environment variables!)

    # Compile command:
    cmd /c (start ConsolePauser "g++.exe -o $(CURRENT_DIRECTORY)\$(NAME_PART).exe $(FULL_CURRENT_PATH)")
    # Run command:
    cmd /c (start ConsolePauser "$(CURRENT_DIRECTORY)\$(NAME_PART).exe")
    # Debug command:
    cmd /c (start ConsolePauser "gdb $(CURRENT_DIRECTORY)\$(NAME_PART).exe")
    ```

4.  Click "Save", you can choose any name you like, such as "Compile", "Run", etc., and then set your desired shortcut keys (pick easy-to-remember ones, such as `F9` and `F10` like in Dev-C++).

5.  Enjoy it!

## Easter Eggs

1.  When running the installer, you will see this sentence at the bottom:

    > "The best things in life are free. Notepad++ is free. So Notepad++ is the best(.)"
    >
    > (The best things in life are free. Notepad++ is free. Therefore Notepad++ is the best.)

    Such bragging—must say, they have the confidence to back it up.

2.  Type "random" in a newly opened page, select it, and press `F1` to get a very interesting quote.
