## Overview

Sublime Text (hereinafter referred to as ST, with numbers attached for version distinction; if no number is present, it applies to all versions) is a lightweight text editor that supports syntax highlighting and code completion for multiple languages. It features high extensibility and a Vim mode, and its special hot-start mode significantly minimizes the possibility of file loss.

The version supported in the new NOI Linux is the last version of ST3, 3.2.2[^ref1], so ST3 is the primary focus here. Currently, the stable version of ST4 has been released[^ref2], and if you still use ST3 now, it will prompt you to update.

Important differences between ST4 and ST3 will have supplementary explanations. In the introduction, if a term was already translated in ST3, Chinese is used; otherwise, the English term from ST4 is used.

## Installation

For the installation method of ST4, refer to the [Sublime Text 4 Download Page](https://www.sublimetext.com/download).

For the installation method of ST3, refer to the [Sublime Text 3 Download Page](https://www.sublimetext.com/3).

???+ note "Purchase Prompt"
    ST is paid software, but it offers an indefinite trial. The trial does not result in any missing features, but it will occasionally pop up dialog boxes prompting for activation.

## Plugins and Customization

### Localization (Chinese)

ST does not natively support Chinese. To use Chinese, you need to install a localization plugin.

#### Installing the Plugin Manager

Open ST and press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> to bring up the command palette, type `Install` and press Enter (the full command is `Install Package Control`, case-insensitive). At this point, you should see an `=` symbol moving back and forth in the lower-left corner. After Package Control is installed (or fails), a pop-up prompt will appear. The specific loading time depends on your network.

If the completion pop-up indicates that the installation failed (related to network issues), you need to manually download [Package Control](https://packagecontrol.io/Package%20Control.sublime-package) and place the downloaded file into the `\Installed Packages` folder under ST's data directory. Wait a moment, and ST will automatically recognize the plugin (sometimes ST needs to be restarted).

???+ note "Path of the ST Data Directory"
    Under Windows, if a `\data` folder exists under ST's **installation directory**, it will automatically use (or initialize) that folder as the data directory.
    
    The path for ST3 is generally `C:\Users\<Username>\AppData\Roaming\Sublime Text 3`, and for ST4 it is generally `C:\Users\<Username>\AppData\Roaming\Sublime Text`. ST will first search for the path corresponding to its version; if it does not exist, it will search for the path of a lower version; if none exist, it will create and initialize a new one.
    
    In Ubuntu 20.04.1 used by NOI Linux, the data directory for ST3 is `$HOME/.config/sublime-text-3`, and for ST4 it is `$HOME/.config/sublime-text`. The specific rules used are the same as in the Windows environment.
    
    You can use `Preferences -> Browse Packages...` to quickly view the `\Packages` folder under the data directory path.

#### Installing the Localization Plugin

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> again, type `Install` and press Enter (the full command is `Package Control: Install Package`), wait for it to load, and you should see the following interface:

![](./images/sublime3-1.png)

Type `Chinese`, select `ChineseLocalizations`, and press Enter. Wait for the installation to complete. Once finished, the interface will automatically switch to Chinese (if it is ST4, since the localization plugin has not been updated, some newly added menu items will be missing, but it generally does not affect editing).

### Adjusting Fonts

Go to `Preferences -> Settings`, and add a line `"font_face": "Font Name",` inside the curly braces of the user settings on the right. ST settings are stored in JSON format. Save after modification, and if the corresponding font is installed on the system, it will automatically switch.

Generally speaking, regarding Chinese display effectiveness alone, Microsoft Yahei Consolas and Microsoft YaHei Mono are better choices.

???+ warning "Warning"
    Note that any settings (including plugin settings) should never be modified in the default settings on the left, even if possible. This is strongly discouraged, as software (or plugin) updates will reset the default settings.

### Installing Plugins and Themes

The method for installing plugins and themes is identical to installing the localization plugin.

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>, type `Install` and press Enter, then search for the plugin/theme/color scheme you want.

Recommended plugins:

-   BracketHighlighter: Enhances the original bracket highlighting; essential.
-   C++ Snippets: ST comes with built-in C++ code completion, formatted with opening braces on the same line. If you are not accustomed to this coding style, you can install this plugin, which also adds some extra completions.
-   C++ 11: Supports C++ 11 standard highlighting (not needed in ST4).
-   SublimeAstyleFormatter: Astyle, used for code formatting.
-   Diffy: Press <kbd>Ctrl</kbd>+<kbd>K</kbd> & <kbd>Ctrl</kbd>+<kbd>D</kbd> to quickly compare the differences between files opened in the first and second panes line by line.
-   ConvertToUTF8: Automatically recognizes file encoding and supports encoding conversion.
-   SideBarEnhancements: Sidebar enhancements; highly recommended.
-   Transparency: Window transparency.

If you have other needs, feel free to search for them.

Some themes: [^ref3]

1337 (single color scheme), 3024 (single color scheme), Grandson-of-Obsidian (single color scheme), Seti_UI (single theme, additionally includes git and other format highlighting; highly recommended), Material Theme, Predawn, Agila, Materialize.

If you want to edit your own color scheme, you can visit [tmTheme Editor](http://tmtheme-editor.herokuapp.com/).

If you are using ST4, you can adjust the color scheme in `Preferences -> Customize Color Scheme` or adjust the theme in `Preferences -> Customize Scheme`.

### Enabling Vi Mode

ST's developers provide an optional plugin called Vintage for Vi users, which can simulate most of Vi's features.

#### Enabling Method

The Vintage plugin is disabled by default. You can go to `Preferences -> Settings`, and in the user settings, remove `Vintage` from the `"ignored_packages"` list and save (do not delete the whole list, only `Vintage`). `INSERT MODE` will then appear on the left side of ST's status bar, indicating that the Vintage plugin is enabled.

Alternatively, press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>, then type `Enable`, select `Package Control: Enable Package` and press Enter, then select `Vintage`. This method requires Package Control.

#### Related Configurations

If you want to disable the arrow keys (Up, Down, Left, Right), you can add the following to `Preferences -> Key Bindings`:

```JSON
{ "keys": ["left"], "command": ""},
{ "keys": ["right"], "command": ""},
{ "keys": ["up"], "command": ""},
{ "keys": ["down"], "command": ""},
```

If you want ST to start in command mode, you can add the following to `Preferences -> Settings`:

```json
"vintage_start_in_command_mode": true,
```

You can also set entering command mode to any key via key bindings (for details, see [Setting Key Bindings](#setting-keyboard-shortcuts)).

#### Differences from Vi

ST's Vintage plugin differs from Vi in some ways, some of which are listed here:

-   Selecting text in insert mode will not enter visual mode; typing at this point will not be recognized as commands but will directly replace the text. Visual mode can only be entered from command mode.
-   Commands using `r`, `R`, `zA`, `za`, `zi`, `z=`, `@`, or the keys <kbd>[</kbd>, <kbd>]</kbd>, or <kbd>"</kbd> do not exist.
-   Key combinations using <kbd>Ctrl</kbd>, <kbd>Shift</kbd>, and <kbd>Alt</kbd> remain as ST's default key bindings; for example, <kbd>Ctrl</kbd>+<kbd>V</kbd> will not enter visual mode but will perform a normal paste.
-   Command-line mode only retains `:e`, `:0`, `:$`, and `:s`.
-   Using `/` and `?` commands will automatically bring up the search box instead of typing words directly into the command line for searching. At the same time, numeric prefixes will not work.
-   The `q` macro recording command will launch ST's built-in macro recording. After pressing <kbd>q</kbd>, you need to press another key to start recording, but the recorded macro will not be bound to that key; you need to press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Q</kbd> to stop. If you need to save it, go to `Tools -> Save Macro`, and the shortcut needs to be set manually.
-   The combination of `number + .` cannot be used.

### Configuration

#### Configuring ST

Configure through `Preferences -> Settings`. Some more useful options are listed here:

```JSON
{
  //Font size
  "font_size": 11,
  
  //Font family, optional, defaults to Consolas
  "font_face": "",
  
  //Automatically convert tabs to spaces
  "translate_tabs_to_spaces": true,
  
  //Indentation width
  "tab_size": 4,
  
  //Line highlight
  "highlight_line": true,
  
  //Automatically insert a newline at the end of the file on save
  "trim_trailing_white_space_on_save": true,
  
  //Restrict find within selection when text is selected
  "auto_find_in_selection": true,
  
  //Disabled plugins unlikely to be used in OI; you can adjust this yourself
  "ignored_packages": [
    "ActionScript", "AppleScript", "ASP", "Batch File", "C#", 
    "Clojure", "CSS", "D", "Diff", "Erlang", "Git Formats", 
    "Go", "Graphviz", "Groovy", "Haskell", "HTML", "Java", 
    "LaTeX", "Lisp", "Lua", "Makefile", "Matlab", 
    "Objective-C", "OCaml", "Perl", "PHP", "Python", 
    "R","Rails", "RestructuredText", "Ruby", "Rust", 
    "Scala", "ShellScript", "SQL", "TCL", "Textile", "XML", 
  ],
  
  //Relative line numbers, can be used with the Vintage plugin for quick navigation
  "relative_line_numbers": false,
}
```

#### Setting Keyboard Shortcuts

Configure through `Preferences -> Key Bindings`. Find the feature you want to modify on the left, copy it to the right, and change the key combination.

For example, if you want to change the compilation shortcut from <kbd>Ctrl</kbd>+<kbd>B</kbd> to <kbd>F9</kbd> (which actually adds a triggering method without invalidating the original shortcut), you can add the following in `Preferences -> Key Bindings`:

```JSON
//Change the build command to F9
{ "keys": ["f9"], "command": "build" },

//Change the shortcut for the original F9 line sorting function to Shift+F9; since this function is rarely needed, this line can be omitted
{ "keys": ["shift+f9"], "command": "sort_lines", "args": {"case_sensitive": false} },
```

#### Configuring Plugins

Plugin settings can be found under `Preferences -> Package Settings -> Plugin Name`. When making modifications, be careful not to edit the default settings.

For example, here are some settings for BracketHighlighter, which can be modified under `Preferences -> Package Settings -> Bracket Highlighting -> Bracket Settings`:

```JSON
{
  //Display a line at the start of matching brackets to quickly find the bracket scope
  "content_highlight_bar": true,
  
  //Highlight matching brackets in the minimap
  "show_in_minimap": true,
  
  //Ignore matching scope limits
  "ignore_threshold": true,
  
  //Style for highlighting: bold for block highlight, underline for bold underline, outline for outer border
  //Color value; the default settings already include all supported colors
  //Icon displayed in the sidebar
  "bracket_styles": {
    "default": {"icon": "dot", "color": "region.yellowish", "style": "bold",},
    "unmatched": {"icon": "question", "color": "region.redish", "style": "outline",},
    "curly": {"icon": "curly_bracket", "color": "region.purplish",},
    "round": {"icon": "round_bracket", "color": "region.yellowish",},
    "square": {"icon": "square_bracket", "color": "region.bluish",},
    "angle": {"icon": "angle_bracket", "color": "region.orangish",},
    "tag": {"icon": "tag", "color": "region.orangish",},
    "c_define": {"icon": "hash", "color": "region.yellowish",},
    "single_quote": {"icon": "single_quote", "color": "region.greenish",},
    "double_quote": {"icon": "double_quote", "color": "region.greenish",},
    "regex": {"icon": "star", "color": "region.greenish",}
  }
}
```

### Modification and Addition

Sometimes certain aspects of a plugin are unsatisfactory, or you want to localize (translate) it, which requires modifying the plugin.

Plugins are stored in the `\Installed Packages` folder within the data directory.

The files inside have the extension `.sublime-package`, which are actually in `.zip` format and can be opened with compression software.

For example, if you want to modify auto-completion, you can open the ST **installation directory**, navigate to the `\Packages\C++` plugin, and modify the files under `\Snippets\*.sublime-snippet`. To **add** auto-completion, you can install C++ Snippets and modify or add files within it (or create a new plugin, but you cannot directly add it into the built-in C++ plugin, otherwise it will not be recognized). When saving any modifications, you **must** close ST and make backups in advance, otherwise files may be lost.

Of course, any additions can be placed under `\Packages\User\` in the data directory path, which is always supported.

For example, a file template completion can be written like this:

```XML
<snippet>
  <description>template_code</description> <!-- Preview description for the snippet -->
  <content><![CDATA[#include <cstdio>
using namespace std;

int main() {
  freopen("${1:file name}.in", "r", stdin);
  freopen("$1.out", "w", stdout);
  ${0:/* code */}
  fclose(stdin);
  fclose(stdout);
  return 0;
}]]></content>
  <tabTrigger>code</tabTrigger> <!-- Trigger text for the snippet -->
  <scope>source.c++</scope> <!-- Target language scope for the snippet -->
</snippet>
```

Some file extensions and their purposes are listed below. For detailed plugin development tutorials, please refer to the [Community Documentation](https://docs.sublimetext.io/guide/extensibility/plugins/) and [Official Documentation](https://www.sublimetext.com/docs/3/):

| Extension            | Purpose                                                                          |
| -------------------- | -------------------------------------------------------------------------------- |
| .sublime-build       | Build system files                                                               |
| .sublime-completions | File name completion list (usually header files)                                 |
| .sublime-syntax      | Syntax highlighting files                                                        |
| .sublime-settings    | Settings files                                                                   |
| .tmPreferences       | List files in preferences                                                        |
| .sublime-keymap      | Key binding files                                                                |
| .sublime-snippet     | Code completion files                                                            |
| .sublime-commands    | Command definition files                                                         |
| .sublime-menu        | ST UI files, including the sidebar and top menu bar (main targets for localized) |

Since plugin updates will directly overwrite the original files, it is recommended to back up any modified files.

## Editing

### Setting Syntax

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> and type the syntax, or click `Plain Text` in the lower right corner and change it to the desired language. It can also be set via `View -> Syntax`.

![](images/sublime3-2.png)

### Shortcuts

ST has composite shortcuts. For example, <kbd>Ctrl</kbd>+<kbd>K</kbd>&<kbd>Ctrl</kbd>+<kbd>Backspace</kbd> means pressing <kbd>Ctrl</kbd>+<kbd>K</kbd> first, followed by <kbd>Ctrl</kbd>+<kbd>Backspace</kbd>.

Some common shortcuts:

| Key Combination                                                            | Command                                                                                  |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| <kbd>Ctrl</kbd>+<kbd>X</kbd>                                               | Cut current line                                                                         |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>K</kbd>                              | Delete line                                                                              |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd>                                           | Insert line below                                                                        |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd>                          | Insert line above                                                                        |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Up</kbd>                             | Move line up                                                                             |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Down</kbd>                           | Move line down                                                                           |
| <kbd>Ctrl</kbd>+<kbd>L</kbd>                                               | Select line, repeat to select multiple lines downward                                    |
| <kbd>Ctrl</kbd>+<kbd>D</kbd>                                               | Select word, repeat to select multiple identical words and enter multi-select mode (used for quick batch changes) |
| <kbd>Ctrl</kbd>+<kbd>M</kbd>                                               | Jump to matching bracket                                                                 |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>                              | Select content inside brackets (excluding brackets), repeat to include brackets            |
| <kbd>Ctrl</kbd>+<kbd>K</kbd>&<kbd>Ctrl</kbd>+<kbd>K</kbd>                  | Delete to end of line (composite shortcut, Vim mode recommended instead)                 |
| <kbd>Ctrl</kbd>+<kbd>K</kbd>&<kbd>Ctrl</kbd>+<kbd>Backspace</kbd>          | Delete to start of line (composite shortcut, Vim mode recommended instead)               |
| <kbd>Ctrl</kbd>+<kbd>]</kbd>                                               | Indent current (selected) line                                                           |
| <kbd>Ctrl</kbd>+<kbd>\[</kbd>                                              | Unindent current (selected) line                                                         |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd>                              | Duplicate current line and insert it below                                               |
| <kbd>Ctrl</kbd>+<kbd>J</kbd>                                               | Join next line with current line                                                         |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>                              | Paste and indent (used for pasting blocks of code)                                       |
| <kbd>Ctrl</kbd>+<kbd>K</kbd>&<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | Paste from history (composite shortcut, recommended to change to <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>V</kbd>) |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd>                             | Move cursor down while keeping current cursor (enter multi-select mode)                  |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Up</kbd>                               | Move cursor up while keeping current cursor (enter multi-select mode)                    |
| <kbd>Ctrl</kbd>+<kbd>R</kbd>                                               | Go to any symbol in file (function or type definition)                                   |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd>                              | Go to any symbol in project (function or type definition)                                |
| <kbd>Ctrl</kbd>+<kbd>P</kbd>                                               | Go to any file (files previously opened or existing in the project)                      |
| <kbd>\~</kbd>                                                              | Toggle case of selected content                                                          |

### Auto-Complete

ST features rich auto-completion capabilities. Potential completions are displayed below the cursor. Press <kbd>Tab</kbd> or <kbd>Enter</kbd> to complete (in ST4, if a non-Snippet type completion is performed, pressing <kbd>Tab</kbd> again will continue to select completions that have this completion as a substring).

Snippet-type completions generally contain several edit fields. After completion, the replacement text is automatically selected. For complex completions with multiple edit fields such as `for`, press <kbd>Tab</kbd> after finishing an edit field to move to the next one. To trigger auto-completion inside an edit field, you need to use <kbd>Enter</kbd> (in ST4, you can continue to use <kbd>Tab</kbd>).

If auto-completion does not work, please fix it as follows:

1. Check whether the language mode has been switched. ST sets newly created files to Plain Text by default.

2. Go to `Preferences -> Settings` and add the following two lines:

```JSON
"auto_complete": true,
"auto_match_enabled": true,
```

### Multiple Selection

Hold down <kbd>Ctrl</kbd> and click with the mouse to add cursors on the screen. <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Up</kbd> or <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd> can directly add cursors on adjacent lines. Any editing operations will be applied to all cursors simultaneously.

### Find and Replace

<kbd>Ctrl</kbd>+<kbd>F</kbd> is for Find, <kbd>F3</kbd> is for Find Next, <kbd>Shift</kbd>+<kbd>F3</kbd> is for Find Previous, and <kbd>Ctrl</kbd>+<kbd>H</kbd> is for Replace.

The five search options are Regular Expression Matching, Case Sensitive, Whole Word, Wrap, and In Selection.

It is recommended to set `"auto_find_in_selection"` to `true` in your preferences. This way, when you select more than one word, using Find will automatically restrict the search to the selected text.

## Demonstration

### Hot Exit

Try typing some content in ST and then close ST directly without saving; the software will not prompt you with any warnings. When you reopen ST, as long as you haven't restored the computer's data, no data will be lost.

### Multiple Selection

If you want to change all `bok` to `book` in the following code, simply place the cursor inside any `bok` and hold down <kbd>Ctrl</kbd>+<kbd>D</kbd> to quickly select them all.

```cpp
int check() {
  book[1] = 1, book[2] = 1, book[3] = 1, bok[1] = 1, bok[2] = 1, bok[3] = 1,
  bok[4] = 1, bok[5] = 1;
}
```

If you want to change the text after all equals signs in the following file to `"good"`, simply place the cursor before `aaa` on the first line, press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Down</kbd> five times, then press <kbd>Ctrl</kbd>+<kbd>D</kbd> and type `good`.

Alternatively, select `"a`, hold down <kbd>Ctrl</kbd>+<kbd>D</kbd>, then press <kbd>Right</kbd>, <kbd>Ctrl</kbd>+<kbd>D</kbd>, and type your text.

```cpp
s[1] = "aaa";
s[2] = "aab";
s[3] = "aac";
s[4] = "good";
s[5] = "aae";
s[6] = "aaf";
```

To add parentheses around all `a + b` in the following code, simply select one `a + b`, hold down <kbd>Ctrl</kbd>+<kbd>D</kbd>, and type <kbd>(</kbd> (if a specific region is selected, typing any left parenthesis will automatically wrap the region with matching parentheses on both sides).

```plain
a + b*a + b*a + b
```

### Find and Replace

If you want to change the text after all equals signs in the following file to `"good"`, you can also use <kbd>Ctrl</kbd>+<kbd>H</kbd> for replacement: turn on regex, enter `".*"`, and replace with `"good"`.

```cpp
s[1] = "aaa";
s[2] = "aab";
s[3] = "aac";
s[4] = "good";
s[5] = "aae";
s[6] = "aaf";
```

To add semicolons to the following code, you can use selection replacement: turn on regex, enter `\n`, and replace with `;\n`.

```plain
int main() {  int a, b  cin >> a >> b  cout << a + b  return 0}
```

### Macro Recording

To add semicolons to the following code, you can press <kbd>Ctrl</kbd>+<kbd>q</kbd> to start macro recording. Then, sequentially press <kbd>End</kbd>, <kbd>;</kbd>, <kbd>Down</kbd>, and press <kbd>Ctrl</kbd>+<kbd>q</kbd> again to stop recording (the bottom-left corner may not display "Recording" the whole time, but it is indeed recording). Afterward, repeatedly press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>q</kbd> to replay.

```plain
int main() {
  int a, b
  cin >> a >> b
  cout << a + b
  return 0
}
```

??? note "If the Vintage Plugin is Enabled"
    After executing <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>q</kbd> once, you can press <kbd>Esc</kbd> to enter command mode and type `..` (the `.` command can repeat ST3 commands).

For details on saving macros and binding keys, see the [Community Documentation](https://docs.sublimetext.io/guide/extensibility/macros.html).

## Compilation and Execution

The compilation environment in ST is already configured and ready to use.

On Windows, you need to add the directory containing `g++` to your environment variables and restart ST.

### Compilation

Press <kbd>Ctrl</kbd>+<kbd>B</kbd> directly to compile. The first time you use it, you will be prompted to select a build system. Choose `C++ Single File` (compile) or `C++ Single File - Run` (compile and run).

#### Modifying Build Options

The default build option in ST is `g++ "${file}" -o "${file_path}/${file_base_name}"`. If you want to modify the build options, you can create a new build system.

Go to `Tools -> Build System -> New Build System...` and enter the following between the curly braces:

```JSON
// Build options can be adjusted yourself
// Compile and run
"shell_cmd": "g++ -Wall \"${file}\" -o \"${file_path}/${file_base_name}.exe\" && \"${file_path}/${file_base_name}.exe\"",

// This line enables graphical error reporting in ST3; you can remove it if you prefer reading raw g++ output
"file_regex": "^(..[^:]*):([0-9]+):?([0-9]+)?:? (.*)$",
```

After saving, press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> to switch the build system and use it. The configuration here compiles the code and runs it in an external CMD window.

The saved file will be located at `\Packages\User\<Build System Name>.sublime-build` under the data directory path and can be modified repeatedly.

### Execution

If you select `C++ Single File - Run` during compilation (i.e., run after compilation) or configure auto-run, the build output panel popped up at the bottom should not display anything (unless there is a compilation error), because ST's build output panel is actually a terminal where you can input data directly.

After execution finishes, the program's running time will be displayed. The timing measures the duration from pressing <kbd>Ctrl</kbd>+<kbd>B</kbd> until all CMD commands finish executing, which includes compilation time, input time, and (if run in an external CMD window) the time it takes to open and close CMD.

???+ warning "Warning"
    This window cannot accept input for <kbd>F6</kbd> or <kbd>Ctrl</kbd>+<kbd>Z</kbd>. If your program reads until the end of the file, please use file input or configure it to run in an external CMD.

### Debugging

You can install plugins to enable graphical gdb debugging in ST, but it is not recommended to rely on plugins for gdb debugging.

A better practice is to add relevant commands when configuring the build system to launch gdb and perform command-line debugging externally.

## Miscellaneous

- Drag a folder into ST and press <kbd>Ctrl</kbd>+<kbd>K</kbd> & <kbd>Ctrl</kbd>+<kbd>B</kbd> to open the sidebar for quick file switching.
- Make good use of navigation features, especially <kbd>Ctrl</kbd>+<kbd>P</kbd> for file navigation and <kbd>Ctrl</kbd>+<kbd>R</kbd> for function navigation.
- ST supports git[^ref4].
- All ST configurations are stored in the data directory and can be archived at will, but registration information cannot be shared across multiple computers.

## External Links

-   [Command Line Debugging](../cmd.md)
-   [Sublime Text 3 Official Documentation](https://www.sublimetext.com/docs/3/)
-   [Sublime Text Community Documentation](https://docs.sublimetext.io/)

## References and Notes

[^ref1]: [NOI Linux 2.0 Released](https://www.noi.cn/gynoi/jsgz/2021-07-16/732450.shtml)

[^ref2]: [Sublime Text 4 Released](https://www.sublimetext.com/blog/articles/sublime-text-4)

[^ref3]: [Convenient and Refreshing Text Editor Sublime](https://www.luogu.com.cn/blog/acking/sublime)

[^ref4]: [Sublime Text Git Integration](https://www.sublimetext.com/docs/git_integration.html)
