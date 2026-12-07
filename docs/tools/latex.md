## Introduction

### What is LaTeX

LaTeX (pronounced /ˈlɑːtɛx/ or /ˈleɪtɛx/) is a typesetting system designed for creating professional-looking documents, rather than a word processor. It is particularly well-suited for long, structurally rigorous documents and is exceptionally powerful at handling mathematical expressions. It is free software and is available for most operating systems.

LaTeX is based on TeX (a typesetting system designed by Donald Knuth in 1978 for digital typography). TeX is a low-level language that computers can process, but most people find it difficult to use. LaTeX was designed specifically to make it more accessible. The current version of LaTeX is LaTeX 2e.

If you are accustomed to using Microsoft Office Word to process documents, you will find the LaTeX workflow quite unfamiliar. Word is a typical "What You See Is What You Get" (WYSIWYG) editor, where you can see the final layout as you edit the document. With LaTeX, you cannot easily view the final result while editing, which allows you to focus on the content rather than adjusting the appearance.

LaTeX documents are text files ending in `.tex` that can be edited using any text editor, such as Notepad, though for most people, a dedicated LaTeX editor makes editing much easier. You mark up the document structure while editing. Once finished, you compile it—which means converting it into another document format. It supports various formats, but the most common is the PDF document format.

### Before You Begin

The following notations are used in this article:

-   Actions you are expected to perform are marked with an arrow $\rightarrow$;
-   Characters you need to input are placed inside code blocks;
-   Menu commands and button names are marked in **bold**.

### Some Concepts

To write LaTeX documents, you need to install a "distribution." Common distributions include [TeX Live](http://tug.org/texlive/), [MikTeX](https://miktex.org/), and MacTeX for macOS users (which is essentially the macOS version of TeX Live). [CTeX](http://www.ctex.org/) is no longer recommended. TeX Live and MacTeX come with almost all LaTeX packages, while MikTeX comes with only a small set of essential packages, with others installed on demand.

Both TeX Live and MikTeX come with the TeXworks editor. You can also install the more feature-rich TeXstudio editor or configure editors like Visual Studio Code or Notepad++ yourself. The editor used below is TeXworks running on Windows 7.

Most distributions come with multiple engines, such as pdfTeX and XeTeX. For Chinese users, XeTeX is recommended to obtain Unicode support.

TeX has various formats, such as Plain TeX and LaTeX. Nowadays, the LaTeX format is generally used. Therefore, you need to use the engine bundled with the format you are using. For example, for pdfTeX, you need to use pdfLaTeX, and for XeTeX, you use XeLaTeX.

Further reading: [Introduction to TeX Engines, Formats, and Distributions](https://liam.page/2018/11/26/introduction-to-TeX-engine-format-and-distribution/).

### Environment Configuration

For Windows users, you need to download TeX Live or MikTeX. Domestic users in China can use the [TUNA Mirror Site of Tsinghua University](https://mirrors.tuna.tsinghua.edu.cn/). Click the "Get Download Links" button on the right side of the page and select "TeX Typesetting System" under the "Applications" tab to download the TeX Live or MikTeX installer. The TeX Live installer is an ISO file, which needs to be mounted and executed as `install-tl-advanced.bat` with administrator privileges.

For macOS users, the Tsinghua TUNA mirror also provides downloads for MacTeX and the macOS version of MikTeX.

For Linux users, if using TeX Live, download the ISO file and execute the `install-tl` script; if using MikTeX, follow the [official documentation](https://miktex.org/download#unx) for installation.

## Document Structure

### Basic Elements

$\rightarrow$ Open TeXworks.

The editor will automatically open a new document.

$\rightarrow$ Go to the **Format** menu and select **Line Numbers**.

Line numbers are not essential, but they help you compare code with screen information and locate errors.

$\rightarrow$ Go to the **Format** menu, select **Syntax Coloring**, and then select **LaTeX**.

Syntax coloring highlights the code, making it easier to read.

$\rightarrow$ Input the following text:

```tex
\documentclass[a4paper, 12pt]{article}

\begin{document}
  A sentence of text.
\end{document}
```

The `\documentclass` command must appear at the beginning of every LaTeX document. The text inside the curly braces specifies the document class. The **article** document class is suitable for shorter documents, such as journal articles and short reports. Other document classes include **report** (for longer, multi-chapter documents like doctoral theses), **proc** (conference proceedings), **book**, and **beamer**. The text inside the square brackets specifies options—in the example, it sets the paper size to A4 and the main text size to 12pt.

The `\begin{document}` and `\end{document}` commands wrap your text content. Any text before `\begin{document}` is considered a preamble command and affects the entire document. Any text after `\end{document}` is ignored.

Empty lines are not strictly necessary, but they make long documents easier to read.

$\rightarrow$ Click the **Save** button; $\rightarrow$ Create a new folder named **LaTeX course** in **Libraries>Documents**; $\rightarrow$ Name your document **Doc1** and save it as a **TeX document** in this folder.

It is a good practice to keep different LaTeX documents in separate directories and combine multiple files during compilation.

$\rightarrow$ Ensure the typeset menu is set to **xeLaTeX**. $\rightarrow$ Click the **Typeset** button.

Your source file will be converted into a PDF document, which may take some time. After compilation, the TeXworks PDF viewer will open and preview the generated file. The PDF file is automatically saved in the same directory as the TeX document.

### Handling Problems

If there are errors in your document and TeXworks cannot create the PDF, the **Typeset** button will turn into a red cross, and the terminal output at the bottom will remain expanded. In this case:

$\rightarrow$ Click the **Abort typesetting** button. $\rightarrow$ Read the content of the terminal output; the last line may provide the line number indicating where the error occurred. $\rightarrow$ Find the corresponding line in the document and fix the error. $\rightarrow$ Click the **Typeset** button again to attempt to compile the source file.

### Adding a Document Title

The `\maketitle` command can create a title for your document. You need to specify the title of the document. If no date is specified, the current time will be used; the author is optional.

$\rightarrow$ Immediately after the `\begin{document}` command, enter the following text:

```tex
\title{My First Document}
\author{My Name}
\date{\today}
\maketitle
```

Your document should now look like this:

```tex
\documentclass[a4paper, 12pt]{article}

\begin{document}
  \title{My First Document}
  \author{My Name}
  \date{\today}
  \maketitle

  A sentence of text.
\end{document}
```

$\rightarrow$ Click the **Typeset** button and check the generated PDF document.

Notes:

-   `\today` is the command to insert the current date. You can also enter a different date, such as `\date{November 2013}`.
-   The **article** document class typesets the body text on the same page immediately following the title. **report** places the title on a separate page.

### Sections

If necessary, you can divide your document into Chapters, Sections, and Subsections. The following sectioning commands are applicable to **article** type documents:

-   `\section{...}`
-   `\subsection{...}`
-   `\subsubsection{...}`
-   `\paragraph{...}`
-   `\subparagraph{...}`

The text within the curly braces represents the title of the section. For **report** and **book** type documents, the `\chapter{...}` command is also supported.

$\rightarrow$ Replace "A sentence of text." with the following text:

```tex
  \section{Introduction}
  This is the introduction.

  \section{Methods}

  \subsection{Stage 1}
  The first part of the methods.

  \subsection{Stage 2}
  The second part of the methods.

  \section{Results}
  Here are my results.
```

Your document will become

```tex
\documentclass[a4paper, 12pt]{article}

\begin{document}
  \title{My First Document}
  \author{My Name}
  \date{\today}
  \maketitle

  \section{Introduction}
  This is the introduction.

  \section{Methods}

  \subsection{Stage 1}
  The first part of the methods.

  \subsection{Stage 2}
  The second part of the methods.

  \section{Results}
  Here are my results.
\end{document}
```

$\rightarrow$ Click the **Typeset** button and check the PDF document. It should look like this:

![Section Typesetting Result](images/latex-for-beginners-1.svg)

### Creating Labels

You can create labels for any sectioning command so that they can be referenced in other parts of the document. Use `\label{labelname}` to create a label for a section. Then, enter `\ref{labelname}` or `\pageref{labelname}` to reference the corresponding section.

$\rightarrow$ Start a new line under `\subsection{Stage 1}` and enter `\label{sec1}`. $\rightarrow$ In the **Results** section, enter `Referring to section \ref{sec1} on page \pageref{sec1}`.

Your document will become:

```tex
\documentclass[a4paper, 12pt]{article}

\begin{document}
  \title{My First Document}
  \author{My Name}
  \date{\today}
  \maketitle

  \section{Introduction}
  This is the introduction.

  \section{Methods}

  \subsection{Stage 1}
  \label{sec1} The first part of the methods.

  \subsection{Stage 2}
  The second part of the methods.

  \section{Results}
  Here are my results. Referring to section \ref{sec1} on page \pageref{sec1}
\end{document}
```

$\rightarrow$ Compile and check the PDF document (you may need to compile twice):

![Cross-References to Sections and Page Numbers](images/latex-for-beginners-2.svg)

### Generating a Table of Contents (TOC)

If you use sectioning commands, you can easily generate a table of contents. Use `\tableofcontents` to create a table of contents in the document. Usually, we place the table of contents after the title.

You might also want to change the page numbering to Roman numerals (i, ii, iii). This ensures that the main body of the document starts on page 1. Page numbering can be switched between Arabic and Roman numerals using `\pagenumbering{...}`.

$\rightarrow$ After `\maketitle`, enter the following:

```tex
  \pagenumbering{roman}
  \tableofcontents
  \newpage
  \pagenumbering{arabic}
```

The `\newpage` command starts a new page so that we can see the effect of the `\pagenumbering` command. The beginning of your document should look like this:

```tex
\documentclass[a4paper, 12pt]{article}

\begin{document}
  \title{My First Document}
  \author{My Name}
  \date{\today}
  \maketitle

  \pagenumbering{roman}
  \tableofcontents
  \newpage
  \pagenumbering{arabic}
```

$\rightarrow$ Compile and check the document (it may require multiple compilations; this will not be repeated below).

The first page of the document looks like this:

![Table of Contents Page](images/latex-for-beginners-3.svg)

The second page:

![Body Page After Table of Contents](images/latex-for-beginners-4.svg)

## Text Processing

### Chinese Font Support

For those learning LaTeX, the first thing to learn is naturally Chinese font support in LaTeX. In fact, there are many ways to make LaTeX support Chinese fonts. Here, we only provide the most **concise** solution: using the CTeX macro package. Simply add the following to the preamble of your document:

```tex
\usepackage[UTF8]{ctex}
```

That is all. Use the `xelatex` command when compiling the document, as it supports Chinese fonts.

### Font Effects

LaTeX has a variety of different font effects; some are listed here:

```tex
\textit{words in italics} \\
\textsl{words slanted} \\
\textsc{words in smallcaps} \\
\textbf{words in bold} \\
\texttt{words in teletype} \\
\textsf{sans serif words} \\
\textrm{roman words} \\
\underline{underlined words}
```

The effects are as follows:

![Font Styles](images/latex-for-beginners-5.svg)

$\rightarrow$ Add more text to your document and try various font effects.

### Colored Text

To support colored text in your document, you need to use a package. You can include many packages to enhance the typesetting effects of LaTeX. The command to include a package is placed in the preamble of the document (i.e., before the `\begin{document}` command). Use `\usepackage[options]{package}` to include a package. Here, **package** is the name of the package, and **options** are parameters that specify the characteristics of the package.

After using `\usepackage{color}`, we can call common colors:

![Colored Text and Background](images/latex-for-beginners-6.svg)

The code for using colored text is

```tex
{\color{colorname}text}
```

where **colorname** is the name of the color you want, and **text** is the content of your colored text. Note that the yellow and white in the example effect have text background colors; we can achieve this using the `\colorbox` command from the Color package. The usage is as follows:

```tex
\colorbox{colorname}{text}
```

$\rightarrow$ Enter `\usepackage{color}` before `\begin{document}`. $\rightarrow$ Enter `{\color{red}fire}` in the document content. $\rightarrow$ Compile and check the PDF document content.

The word "fire" should be red.

You can also add parameters to call more colors or even define your own custom colors. However, this part is beyond the scope of this book. If you want to learn more about colored text, please read the [Colors chapter](http://en.wikibooks.org/wiki/LaTeX/Colors) of the LaTeX Wikibook.

### Font Size

Next, we list some commands for setting font sizes in LaTeX:

```tex
normal size words \\
{\tiny tiny words} \\
{\scriptsize scriptsize words} \\
{\footnotesize footnotesize words} \\
{\small small words} \\
{\large large words} \\
{\Large Large words} \\
{\LARGE LARGE words} \\
{\huge huge words}
```

The effect is as follows:

![Font Sizes](images/latex-for-beginners-7.svg)

$\rightarrow$ Try adjusting the font size for your text.

### Paragraph Indentation

By default, LaTeX does not indent the first line of the first paragraph of each section, but indents the first line of subsequent paragraphs. If you want a paragraph to have no indentation, simply add the `\noindent` command before the paragraph. If you want all paragraphs globally to have no indentation, use the `\setlength{\parindent}{0pt}` command at some point in your document; all subsequent paragraphs will then be flush left.

### Lists

LaTeX supports two types of lists: ordered lists (`enumerate`) and unordered lists (`itemize`). Elements in a list are defined using `\item`. Lists can have sub-lists.

$\rightarrow$ Enter the following content to generate an ordered list containing an unordered list:

```tex
\begin{enumerate}
  \item First thing

  \item Second thing
    \begin{itemize}
      \item A sub-thing

      \item Another sub-thing
    \end{itemize}

  \item Third thing
\end{enumerate}
```

$\rightarrow$ Compile and check the PDF document.

The list looks like this:

![Unordered List Nested Inside an Ordered List](images/latex-for-beginners-8.svg)

You can use square bracket parameters to modify the bullet symbol of an unordered list. For example, `\item[-]` will use a dash as the symbol, and you can even use a word, such as `\item[One]`.

The following code:

```tex
\begin{itemize}
  \item[-] First thing

  \item[+] Second thing
    \begin{itemize}
      \item[Fish] A sub-thing

      \item[Plants] Another sub-thing
    \end{itemize}

  \item[Q] Third thing
\end{itemize}
```

Generates the effect:

![Custom List Markers](images/latex-for-beginners-9.svg)

### Comments and Spaces

We use `%` to create a single-line comment. Everything on the line after this character will be ignored until the start of the next line.

The following code:

```tex
It is a truth universally acknowledged% Note comic irony
in the very first sentence , that a single man in possession of a good fortune,
must be in want of a wife.
```

Generates the result:

![Handling of Comments and Whitespace](images/latex-for-beginners-10.svg)

Multiple consecutive spaces in LaTeX are treated as a single space. Multiple consecutive empty lines are treated as a single empty line. The main function of an empty line is to start a new paragraph. Generally speaking, LaTeX ignores extra whitespace characters; two backslashes (`\\`) can be used to force a line break.

$\rightarrow$ Try adding comments and empty lines to your document.

If you want to add vertical space to your document, you can use the `\vspace{...}` command. This allows you to add vertical space with a specified height. For example, `\vspace{12pt}` will create a space with a height equal to that of 12pt text.

### Special Characters

The following characters are special characters in LaTeX:

```text
# $ % ^ & _ { } ~ \
```

To use these characters, we need to add a backslash before them to escape them:

```tex
\# \$ \% \^{} \& \_ \{ \} \~{}
```

Note that when using the `^` and `~` characters, you must follow them with a pair of closed curly braces; otherwise, they will be interpreted as accent marks for letters, just as `\^ e` becomes $\mathrm {\hat{e}}$. The effect generated by the code above is as follows:

![Escaped Special Characters](images/latex-for-beginners-11.svg)

Note that the backslash cannot be escaped by a backslash (otherwise it becomes a line break); use the `\textbackslash` command instead.

$\rightarrow$ Enter the code to generate the following content in your document:

![Special Characters Exercise](images/latex-for-beginners-12.svg)

Ask an expert or view the [TeX source code](images/latex-for-beginners-12.tex) for this example to get help.

## Tables

The `tabular` command is used for typesetting tables. By default, LaTeX tables have no horizontal or vertical dividing lines—if you need them, you must set them manually. LaTeX will automatically set the table width based on the content. The following code can create a table:

```tex
\begin{tabular}{...}
```

The ellipses should be replaced by the code defining the table columns:

-   `l` represents a left-aligned column;
-   `r` represents a right-aligned column;
-   `c` represents a center-aligned column;
-   `|` represents a vertical line for a column;

For example, `{lll}` will generate a three-column table, all left-aligned, without explicit vertical lines; `{|l|l|r|}` will generate a three-column table where the first two columns are left-aligned, the last column is right-aligned, and there are explicit vertical lines between adjacent columns.

Table data is entered after `\begin{tabular}`:

-   `&` is used to separate columns;
-   `\\` is used for line breaks;
-   `\hline` indicates the insertion of a horizontal dividing line spanning all columns;
-   `\cline{1-2}` will insert a horizontal dividing line across the first and second columns.

Finally, use `\end{tabular}` to end the table. Here are some examples:

```tex
\begin{tabular}{|l|l|}
  Apples       & Green  \\
  Strawberries & Red    \\
  Orange       & Orange \\
\end{tabular}

\begin{tabular}{rc}
  Apples              & Green  \\
  \hline
  Strawberries        & Red    \\
  \cline{1-1} Oranges & Orange \\
\end{tabular}

\begin{tabular}{|r|l|}
  \hline
  8              & here's \\
  \cline{2-2} 86 & stuff  \\
  \hline
  \hline
  2008           & now    \\
  \hline
\end{tabular}
```

The effect is as follows:

![Table Alignment and Borders](images/latex-for-beginners-13.svg)

### Practice

Try to draw the following table:

![Table Exercise](images/latex-for-beginners-14.svg)

## Figures

This chapter introduces how to insert figures into a LaTeX document. Here we need to import the **graphicx** package. Images should be PDF, PNG, JPEG, or GIF files. The following code will insert an image named myimage:

```tex
\begin{figure}[h]
  \centering
  \includegraphics[width=1\textwidth]{myimage}
  \caption{Here is my image}
  \label{image-myimage}
\end{figure}
```

`[h]` is a positional parameter, where **h** stands for placing the figure approximately here (if there is enough space). There are other options: **t** for placing it at the top of the page; **b** for placing it at the bottom of the page; **p** for placing the figure on a separate page. You can also add a **!** parameter to force placement at the specified position (though this may not result in the best layout).

`\centering` places the image in the center of the page. Without this command, it defaults to left-aligned. Using it is recommended because the figure caption will also be center-aligned.

The `\includegraphics{...}` command can automatically place the image into your document; the image file should be in the same directory as the TeX file.

`[width=1\textwidth]` is an optional parameter that specifies the width of the image—the same as the width of the text. The width can also be specified in centimeters. You can also use `[scale=0.5]` to scale the image proportionally (the example is equivalent to shrinking it by half).

`\caption{...}` defines the caption for the figure. If used, LaTeX will add a sequence number starting with "Figure" to your figure. You can use `\listoffigures` to generate a list of figures.

`\label{...}` creates a label that you can reference.

### Practice

$\rightarrow$ Add `\usepackage{graphicx}` to your document's preamble.
$\rightarrow$ Find an image and place it in your **LaTeX course** folder.
$\rightarrow$ Enter the following where you want to add the image:

```tex
\begin{figure}[h!]
  \centering
  \includegraphics[width=1\textwidth]{ImageFilename}
  \caption{My test image}
\end{figure}
```

Replace **ImageFilename** with the name of your file (excluding the extension). If your filename contains spaces, enclose it in double quotes, such as `"screen 20"`.

$\rightarrow$ Compile and check the file.

## Formulas

One of the main reasons for using LaTeX is its ability to typeset formulas conveniently. We use math mode to typeset formulas.

### Inserting Formulas

You can use a pair of `$` to enable math mode, which can be used to write inline math formulas. For example, the output of `$1+2=3$` is $1+2=3$.

If you want a display formula, you can use `$$...$$` (we now recommend using `\[...\]`, as the former may produce poor spacing). For example, the output of `$$1+2=3$$` is

$$
1+2=3
$$

To generate a numbered formula, you can use `\begin{equation}...\end{equation}`. For example:

```tex
\begin{equation}
  1+2=3
\end{equation}
```

The generated effect is:

![equation](images/latex-equation.svg)

The number 6 represents the chapter number, which only appears if your document has chapters set, such as in a **report** type document.

Use `\begin{eqnarray}...\end{eqnarray}` to write a group of numbered formulas. For example:

```tex
\begin{eqnarray}
  a & = & b + c \\
  & = & y - z
\end{eqnarray}
```

The generated effect is

![eqnarray](images/latex-eqnarray.svg)

To write unnumbered formulas, add the `*` character after the environment name, such as `{equation*}` or `{eqnarray*}`.

??? warning "Warning"
    You may notice that using `eqnarray` can cause issues such as excessive spacing around the equals sign.
    
    You can use the `align` environment from the `amsmath` package:
    
    ```tex
    \usepackage{amsmath}
    ...
    \begin{align}
      a & = b + c \\
        & = y - z
    \end{align}
    ```
    
    Or use the `aligned` environment within a display formula. Adding an asterisk after their names will make the formulas unnumbered.
    
    See "4.4 Multi-line Formulas" in the first resource under [Further Reading](#further-reading) for details.

### Mathematical Symbols

Although some basic symbols can be typed directly, most special symbols require commands to be displayed.

This book is only an introductory tutorial on using mathematical symbols; the LaTeX Wikibook's chapter on mathematical symbols is a better and more complete tutorial. Please head there if you want to learn more about mathematical symbols. If you want to find a specific symbol, you can use [Detexify](http://detexify.kirelabs.org), which can recognize handwritten characters.

#### Superscripts and Subscripts

Superscripts (Powers) are represented using `^`, for example, `$n^2$` generates $n^2$.

Subscripts (Indices) are represented using `_`, for example, `$2_a$` generates $2_a$.

If the content of a superscript or subscript contains multiple characters, please enclose them in curly braces. For example, the effect of `$b_{a-2}$` is $b_{a-2}$.

#### Fractions

Fractions are inserted using the `\frac{numerator}{denominator}` command. For example, the output of `$$\frac{a}{3}$$` is

$$
\frac{a}{3}
$$

Fractions can be nested. For example, the output of `$$\frac{y}{\frac{3}{x}+b}$$` is

$$
\frac{y}{\frac{3}{x}+b}
$$

#### Square Roots

We use the `\sqrt{...}` command to insert square roots. The content inside the braces is replaced by the radicand. If you need to specify the degree of the root, use square brackets.

For example, the output of `$$\sqrt{y^2}$$` is

$$
\sqrt{y^2}
$$

And the output of `$$\sqrt[x]{y^2}$$` is

$$
\sqrt[x]{y^2}
$$

#### Summation and Integration

Use `\sum` and `\int` to insert summation and integral expressions. For both symbols, the upper limit is represented by `^` and the lower limit by `_`.

The output of `$$\sum_{x=1}^5 y^z$$` is

$$
\sum_{x=1}^5y^z
$$

And the output of `$$\int_a^b f(x)$$` is

$$
\int_a^b f(x)
$$

#### Greek Letters

We can represent Greek letters with a backslash followed by the name of the Greek letter. The capitalization of the first letter determines the form of the Greek letter. For example:

-   `$\alpha$`=$\alpha$
-   `$\beta$`=$\beta$
-   `$\delta, \Delta$`=$\delta, \Delta$
-   `$\pi, \Pi$`=$\pi, \Pi$
-   `$\sigma, \Sigma$`=$\sigma, \Sigma$
-   `$\phi, \Phi, \varphi$`=$\phi, \Phi, \varphi$
-   `$\psi, \Psi$`=$\psi, \Psi$
-   `$\omega, \Omega$`=$\omega, \Omega$

### Practice

$\rightarrow$ Write code to generate the following formula:

![Math Formula Exercise](images/latex-for-beginners-15.svg)

If you need help, you can view the [TeX source code](images/latex-for-beginners-15.tex) for this example.

## References

### Introduction

LaTeX can easily insert references and a table of contents. This article will introduce how to use a separate BibTeX file to store references.

### BibTeX File Type

A BibTeX file contains all the literature you want to cite in your document. Its file extension is `.bib`. Its name should be set to the name of your TeX document. A `.bib` file is a text file. You need to input your references in the following format:

```text
@article{
    Birdetal2001,
    Author = {Bird, R. B. and Smith, E. A. and Bird, D. W.},
    Title = {The hunting handicap: costly signaling in human foraging strategies},
    Journal = {Behavioral Ecology and Sociobiology},
    Volume = {50},
    Pages = {9-19},
    Year = {2001} 
}
```

Each reference starts by declaring its reference type. The example uses @article; other types include @book, @incollection for citing a chapter in a book, and @inproceedings for citing conference papers. You can view more supported types [here](http://en.wikibooks.org/wiki/LaTeX/Bibliography_Management).

Inside the curly braces that follow, you must first list a citation key. You must ensure that the citation keys for the literature you cite are unique. You can customize the key string, but using the first author's name plus the year is a clear and descriptive choice.

The following lines include information about the literature, formatted as follows:

```text
Field name = {field contents},
```

You can use LaTeX commands to generate special text effects. For example, italics can be used with `\emph{Rattus norvegicus}`.

For letters that need to be capitalized, please wrap them in curly braces. BibTeX will automatically replace all uppercase letters in the title (except the first one) with lowercase letters. For example, `Dispersal in the contemporary United States` will be rendered as $\text{Dispersal in the contemporary united states}$, while `Dispersal in the contemporary {U}nited {S}tates` will be rendered as $\text{Dispersal in the contemporary United States}$.

You can write BibTeX files by hand or use software to generate them.

### Inserting the Bibliography

Use the following commands at the current position in the document to insert the bibliography:

```tex
\bibliographystyle{plain}
\bibliography{references}
```

The references are written in `references.bib`.

### Citation Markers

Use `\cite{citationkey}` to insert a citation marker where you want to cite the literature. If you do not want to insert a citation marker in the text but still want the citation to appear in the bibliography, use the `\nocite{citationkey}` command.

To insert page information in a citation, use square brackets: `\cite[p. 215]{citationkey}`.

To cite multiple references, separate them with commas: `\cite{citation01,citation02,citation03}`.

### Citation Styles

#### Numeric Citations

LaTeX includes several styles for inline numeric citations:

**Plain**: Numbers enclosed in square brackets, such as $[1]$. The bibliography is sorted alphabetically by the first author. Every author's name is written in full.

**Abbrv**: Same as **plain**, but author names are abbreviated.

**Unsrt**: Same as **plain**, but the bibliography is sorted in the order of citation in the text.

**Alpha**: Same as **plain**, but the citation marker is a combination of the author's name and the year instead of a number, such as $[Kop10]$.

#### Author-Date Citations

If you want to use author-date citations, use the **natbib** package. It uses the `\citep{...}` command to generate a bracketed marker, such as $[Koppe, 2010]$, and the `\citet{...}` command to generate a marker where only the year is placed in brackets, such as $Koppe [2010]$. View more usage details [here](http://mirror.ctan.org/macros/latex/contrib/natbib/natnotes.pdf).

The Natbib package also has three styles: **plainnat**, **abbrvnat**, and **unsrtnat**, which have the same effects as **plain**, **abbrv**, and **unsrt**, respectively.

#### Other Citation Styles

If you need to use a different style, create a style file (`.bst` file) in the same folder and call the `\bibliographystyle{...}` command using its filename.

### Practice

$\rightarrow$ Create a new BibTeX file with the same name in the same folder and input the reference information in the correct format. $\rightarrow$ Switch to the TeX document and use the `\cite`, `\bibliographystyle`, and `\bibliography` commands to cite the literature. $\rightarrow$ Compile the TeX file. $\rightarrow$ Switch to the BibTeX file and compile it (click the **Typeset** button). $\rightarrow$ Switch back to the TeX file and compile it **twice**, then check the PDF document.

## Further Reading

-   A (Not So) Short Introduction to LaTeX 2ε <https://github.com/CTeX-org/lshort-zh-cn/releases/download/v6.02/lshort-zh-cn.pdf> or The Not So Short Introduction to LaTeX 2ε.

-   LaTeX Project <http://www.latex-project.org/> Official website - has links to documentation, information about installing LaTeX on your own computer, and information about where to look for help.

-   LaTeX Wikibook <http://en.wikibooks.org/wiki/LaTeX/> Comprehensive and clearly written, although still a work in progress. A downloadable PDF is also available.

-   Comparison of TeX Editors on Wikipedia <http://en.wikipedia.org/wiki/Comparison_of_TeX_editors> Information to help you to choose which LaTeX editor to install on your own computer.

-   TeX Live <http://www.tug.org/texlive/> "An easy way to get up and running with the TeX document production system". Available for Unix and Windows (links to MacTeX for MacOSX users). Includes the TeXworks editor.

-   Workbook Source Files <http://edin.ac/17EQPM1> Download the .tex file and other files needed to compile this workbook.

**This article is translated from [http://www.docs.is.ed.ac.uk/skills/documents/3722/3722-2014.pdf](https://web.archive.org/web/20220309055041/http://www.docs.is.ed.ac.uk/skills/documents/3722/3722-2014.pdf)**, with minor modifications based on other literature.
