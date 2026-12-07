author: ouuan, akakw1, Ir1d, partychicken, Xeonacid

This page is an introductory tutorial for Emacs.

> 15-minute introductory guide to Emacs.

## Overview

Emacs is a very beginner-friendly editor that can be used with just a few lines of configuration. However, achieving high proficiency in using Emacs for various tasks still takes some time.

As an introductory tutorial, this page only covers the basic functions of Emacs, along with convenient methods for writing and debugging code within Emacs.

## Getting Started

### Commands

Commands play a significant role in Emacs.

You can use the Application key[^note1] (which is not bound by default in the Windows version of Emacs and requires manual configuration) or the shortcut `M-x` (<kbd>Alt</kbd>+<kbd>x</kbd>) to open the command prompt. Type your command and press Enter to execute it.

Typically, you use the `es` or `eshell` command to open Eshell (which is similar to a terminal).

Entering commands can usually be replaced by keyboard shortcuts.

### Buffers

A buffer represents an opened file or process. Modifications made in a buffer do not affect the file until you save it.

You can click on the buffer's name at the bottom of the buffer area or use shortcuts to switch between buffers.

### Compiling, Debugging, and Running

The entry points for compilation and debugging functions are located under the **Tools** dropdown menu in the top menu bar. Users can also access compilation and debugging functions via commands or custom shortcuts.

You can run programs using a terminal or Eshell.

After clicking **Debug (gud-gdb)** under **Tools**, enter the program name (it is usually filled in automatically, but if you save the program under a new name midway or open two programs that need debugging, **the automatically filled filename might be incorrect**). Then you can start debugging.

### Split Windows

This feature allows users to view the contents of multiple buffers simultaneously without having to switch back and forth between them, making it convenient to test and debug code.

The split window feature can display multiple windows at the same time, and you can resize them by dragging the window edges with the mouse.

A few shortcuts:

-   Delete Split Window "C-x 0": Delete the current split window.
-   Horizontal Split "C-x 3": Split the current window horizontally into two halves.
-   Vertical Split "C-x 2": Split the current window vertically into two halves.

The recommended window layout divides the screen into four blocks: first, split horizontally, adjusting the width of one block to about 3/4 of the screen to serve as the editing window. Then split the other block horizontally: use one part as the window to display debugging and compilation information, and further split the remaining part vertically into two blocks—one for opening the input file and the other for opening the output file.

![](./images/emacs.png)

### Keyboard Shortcuts

Emacs possesses an extremely rich set of keyboard shortcuts that can significantly improve work efficiency. Users can customize shortcuts or set up key mappings in their configuration files.

Because there are so many shortcuts, the way shortcuts are used in Emacs differs from standard operating systems.

For convenience in description, we adopt the following conventions:

| Character | Key |
| ---- | --------------- |
| C    | <kbd>Ctrl</kbd> |
| M    | <kbd>Alt</kbd>  |
| ?    | Any key         |

Generally, there are the following three forms:

-   `F?`, `ESC`: Directly press the corresponding function key.
-   `M-?`, `C-?`, `C-M-?`: Press <kbd>Alt</kbd> or <kbd>Ctrl</kbd> simultaneously with `?`.
-   `? ?`: Press the key represented by the first `?` first, release it, and then press the key represented by the second `?`.

Here are some commonly used shortcuts:

-   `C-x h`: Select all
-   `C-x left`, `C-x right`: Switch to the previous/next buffer
-   `C-x d`: Open a directory
-   `C-x C-f`: Open a file (create a new file if it does not exist)

## Personalization

A freshly installed Emacs looks unattractive and is difficult to use out of the box, so it needs to be personalized.

Since configuration syntaxes can be hard to remember, it is recommended to directly adjust settings via the graphical interface options.

### Direct Settings

-   Options: `Highlight Matching Parentheses` — Highlight matching parentheses.
-   Options: `Blink Cursor` — Set whether the cursor blinks.
-   Options Show/Hide: `Tool Bar` — Show/hide the toolbar (enabled by default; disabling it is recommended).
-   Options: `Use CUA Keys` — Check this to enable standard shortcuts like Ctrl+C and Ctrl+V for copy and paste.
-   Options Customize-Emacs: `Custom Theme` — Choose a color scheme; remember to click save after choosing.
-   Options: `Save Options` — **Save configuration**.

### Configuration

Show hidden files in your home directory (on Windows, this is located under the `AppData\Roaming` directory of your **User Profile**). The file named `.emacs` is the configuration file (if it does not exist, it means configurations haven't been saved yet). Simply open and modify it. If Emacs is already running, you need to restart it for the configuration to take effect.

The recommended configuration for contest environments is as follows.

```text
;; One-key compile (optional; not recommended to rely on in contests)
(defun compile-file ()(interactive)(compile (format "g++ -o %s %s -g -lm -Wall" (file-name-sans-extension (buffer-name))(buffer-name))))
(global-set-key [f9] 'compile-file)
;;;; Compile shortcut (avoid conflicting with one-key compile)
;;(global-set-key [f9] 'compile)

(global-set-key (kbd "C-a") 'mark-whole-buffer) ;; Select all
(global-set-key (kbd "C-z") 'undo) ;; Undo
(global-set-key [f10] 'gud-gdb) ;; GDB debug
(global-set-key (kbd "RET") 'newline-and-indent) ;; Auto-indent on newline
(global-set-key (kbd "C-s") 'save-buffer) ;; Save buffer
(setq-default kill-ring-max 65535) ;; Increase kill-ring size

;; C++ indentation style
;;; "bsd": all braces on new lines
;;; "java": opening braces inline; else after closing brace
;;; "awk": braces on new lines for namespace/class/function; else after closing brace
;;; "linux": same as awk, typically with 8-space indentation
(setq-default c-default-style "awk")
```

??? note "Complete Configuration"
    ```text
    ;; One-key compile
    (defun compile-file ()(interactive)(compile (format "g++ -o %s %s -g -lm -Wall" (file-name-sans-extension (buffer-name))(buffer-name))))
    (global-set-key [f9] 'compile-file)
    ;;;; Compile shortcut (avoid conflicting with one-key compile)
    ;;(global-set-key [f9] 'compile)
    
    ;; Contest essentials
    (global-set-key (kbd "C-a") 'mark-whole-buffer) ;; Select all
    (global-set-key (kbd "C-z") 'undo) ;; Undo
    (global-set-key [f10] 'gud-gdb) ;; GDB debug
    (global-set-key (kbd "RET") 'newline-and-indent) ;; Auto-indent on newline
    (global-set-key (kbd "C-s") 'save-buffer) ;; Save buffer
    (setq-default kill-ring-max 65535) ;; Increase kill-ring size
    ;;(define-key key-translation-map [apps] (kbd "M-x")) ;; Windows command shortcut
    
    ;; Indentation settings
    ;;; C++ indent width
    (setq-default c-basic-offset 4)
    ;;; Use tabs for indentation
    (setq-default indent-tabs-mode t)
    ;;; Tab width (match indent width)
    (setq-default default-tab-width 4)
    (setq-default tab-width 4)
    
    ;; Default UTF-8 encoding
    (set-language-environment "UTF-8")
    (set-default-coding-systems 'utf-8)
    
    ;; Hide splash screen
    (setq-default inhibit-startup-screen t)
    
    ;; Frame title
    (setq-default frame-title-format "")
    
    ;; Show line numbers
    (global-display-line-numbers-mode t)
    
    ;; Highlighting
    (global-hl-line-mode 1);; Highlight current line
    (show-paren-mode t);; Highlight matching parentheses
    (global-font-lock-mode t);; Syntax highlighting
    
    ;; Allow clipboard paste with external programs
    (setq-default x-select-enable-clipboard t)
    
    ;; Set font to Ubuntu Mono 16pt (errors if missing)
    (set-face-attribute 'default nil :font "Ubuntu Mono-16")
    ;(set-face-attribute 'default nil :font "Consolas-16") ;; Use this line on Windows
    
    ;; Mouse wheel support
    (mouse-wheel-mode t)
    
    ;; Set cursor to vertical bar (default is box)
    (setq-default cursor-type 'bar)
    
    ;; Shorten yes/no prompts to y/n
    (fset 'yes-or-no-p 'y-or-n-p)
    
    ;; Transparency
    (set-frame-parameter (selected-frame) 'alpha (list 85 60))
    (add-to-list 'default-frame-alist (cons 'alpha (list 85 60)))
    
    ;; Smooth scrolling line by line
    (setq-default scroll-margin 3 scroll-conservatively 10000)
    
    ;; Optimize file tree view
    (ido-mode t)
    
    ;; Color theme
    (setq default-frame-alist
             '((vertical-scroll-bars)
               (top . 25)
               (left . 45)
               (width . 120)
               (height . 40)
               (background-color . "grey15")
               (foreground-color . "grey")
               (cursor-color . "gold1")
               (mouse-color . "gold1")
               (tool-bar-lines . 0)
               (menu-bar-lines . 1)
               (scroll-bar-lines . 0)
               (right-fringe)
               (left-fringe)))
    
    (set-face-background 'highlight "gray5")
    (set-face-foreground 'region "cyan")
    (set-face-background 'region "blue")
    (set-face-foreground 'secondary-selection "skyblue")
    (set-face-background 'secondary-selection "darkblue")
    (set-cursor-color "wheat")
    (set-mouse-color "wheat")
    
    (custom-set-variables
     '(ansi-color-faces-vector
       [default default default italic underline success warning error])
    ;; Enable CUA mode (Ctrl-x/c/v for cut/copy/paste)
     '(cua-mode t nil (cua-base))
     '(show-paren-mode t)
    ;; Hide toolbar
     '(tool-bar-mode nil))
    ;; Disable cursor blinking
     '(blink-cursor-mode nil)
    (custom-set-faces)
    ```

### Further Reading

To launch Emacs in terminal mode, add the `-nw` argument upon startup. Emacs has various variants, such as [GCC Emacs](http://akrl.sdf.org/gccemacs.html) (which uses native compilation to reduce latency) and its pure GTK version, as well as Emacs Macport optimized for macOS.

Emacs has a centralized software repository. After configuration, you can install plugins using `M-x package-install`. Using a [mirror site](https://mirrors.bfsu.edu.cn/help/elpa/) can speed up downloads.

Emacs can use Language Server Protocol (LSP) to enhance the editing experience. Currently, the recommended C++ backend is [Clangd](https://clangd.llvm.org/). For the frontend, you can use [Eglot](https://github.com/joaotavora/eglot) or [Emacs LSP](https://emacs-lsp.github.io/lsp-mode/). Consulting [this entry](https://github.com/joaotavora/eglot#historical-differences-to-lsp-modeel) may help you choose a frontend.

Org Mode documents with the extension `.org` can be converted into Markdown documents via [Pandoc](https://pandoc.org/).

## References and Notes

[^note1]: The function of this key is to invoke the right-click mouse menu. It is generally the first key to the left of the right <kbd>Ctrl</kbd> key.
