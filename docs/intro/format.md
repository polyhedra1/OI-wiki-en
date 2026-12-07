Before we begin, all members of the **OI Wiki** project team warmly welcome you to contribute pages to this project. It is precisely because of hundreds of people just like you that **OI Wiki** is what it is today!

This page lists the recommended formatting specifications and editorial guidelines to be used during the writing process of **OI Wiki**. Please read the following content carefully before drafting or editing Wiki pages to help you produce higher-quality content.

If you can't wait and want to get started quickly, we recommend reading the [TL;DR](#tl-dr) and [Image Examples](#graphical-examples) sections first.

??? abstract "Changelog"
    **Note**: Only records changes related to writing, reviewing, etc., and excludes formatting fixes and similar changes.
    
    | Date       | Main Content                                                                          | Related Issue/Pull Request Link                                                                              |
    | ---------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
    | 2026-02-22 | Refined regulations regarding the use of quotation marks                                | [#6793](https://github.com/OI-wiki/OI-wiki/pull/6793)                                                        |
    | 2026-01-07 | Required the use of full-width periods instead of Chinese periods                     | [#6746](https://github.com/OI-wiki/OI-wiki/pull/6746)                                                        |
    | 2025-08-10 | Added formatting requirements for the style guide;<br>Code: Added requirements for code snippets | [#6412](https://github.com/OI-wiki/OI-wiki/pull/6412)                                                        |
    | 2025-08-10 | Added Changelog and TL;DR                                                             | [#6409](https://github.com/OI-wiki/OI-wiki/pull/6409)                                                        |
    | 2024-10-08 | Code: Refined formatting requirements to adapt to cross-platform testing               | [#5912](https://github.com/OI-wiki/OI-wiki/pull/5912), [#5924](https://github.com/OI-wiki/OI-wiki/pull/5924) |
    | 2024-03-26 | Use original links instead of mirror links when referencing OJ problem links          | [#5482](https://github.com/OI-wiki/OI-wiki/pull/5482)                                                        |
    | 2023-10-09 | Theme plugins: Added formatting requirements for tabs[^note6]                         | [#5152](https://github.com/OI-wiki/OI-wiki/pull/5152)                                                        |
    | 2023-07-23 | Required citing official documentation for tool-related downloads and installations   | [#5023](https://github.com/OI-wiki/OI-wiki/pull/5023)                                                        |
    | 2023-04-15 | Supplemented specifications for the use of quotation marks                            | [#4792](https://github.com/OI-wiki/OI-wiki/pull/4792)                                                        |
    | 2023-03-28 | LaTeX: Mathematical symbol table                                                      | [#4587](https://github.com/OI-wiki/OI-wiki/pull/4587)                                                        |
    | 2023-03-02 | Supplemented specifications for full-width/half-width punctuation and hyphens         | [#4726](https://github.com/OI-wiki/OI-wiki/pull/4726)                                                        |
    | 2022-12-13 | Theme plugins: Removed shadow style requirements for nested admonitions               | [#4500](https://github.com/OI-wiki/OI-wiki/pull/4500)                                                        |
    | 2022-08-09 | Use Chinese titles when referencing a specific section of an internal link            | [#4057](https://github.com/OI-wiki/OI-wiki/pull/4057)                                                        |
    | 2022-06-12 | Refined requirements related to directory changes[^note4]                             | [#4043](https://github.com/OI-wiki/OI-wiki/pull/4043)                                                        |
    | 2021-09-09 | Theme plugins: Supplemented requirements related to admonitions                       | [#3517](https://github.com/OI-wiki/OI-wiki/pull/3517)                                                        |
    | 2021-09-03 | LaTeX: `\Leftrightarrow` $\to$ `\iff`                                                 | [#3499](https://github.com/OI-wiki/OI-wiki/pull/3499)                                                        |
    | 2021-08-18 | Code: Added formatting requirements for example problem code                          | [#3447](https://github.com/OI-wiki/OI-wiki/pull/3447)                                                        |
    | 2021-08-12 | Images: APNG format is preferred for animated images                                  | [#3422](https://github.com/OI-wiki/OI-wiki/pull/3422)                                                        |
    | 2021-06-29 | Images: Recommended to submit source files simultaneously                             | [#3255](https://github.com/OI-wiki/OI-wiki/pull/3255)                                                        |
    | 2021-05-29 | Code: Removed requirement for keeping braces on the same line, added readability requirements | [#3197](https://github.com/OI-wiki/OI-wiki/pull/3197)                                                        |
    | 2021-03-15 | Site maintenance: Standardized the merging method for Pull Requests[^note5]           | [#3061](https://github.com/OI-wiki/OI-wiki/pull/3061)                                                        |
    | 2021-02-01 | LaTeX: `\lt` $\to$ `<`, `\gt` $\to$ `>`                                               | [#2950](https://github.com/OI-wiki/OI-wiki/pull/2950)                                                        |
    | 2021-01-27 | Recommended saving external link backups in [Internet Archive](https://web.archive.org/) | [#2918](https://github.com/OI-wiki/OI-wiki/pull/2918)                                                        |
    | 2020-09-19 | Site maintenance: Writing requirements for Commit Messages and Pull Request titles[^note4] | [#2744](https://github.com/OI-wiki/OI-wiki/pull/2744)                                                        |
    | 2020-10-18 | Images: SVG format preferred                                                          | [#2215](https://github.com/OI-wiki/OI-wiki/pull/2215)                                                        |
    | 2020-08-05 | LaTeX: Added formatting requirements for multi-letter variables                       | [#2502](https://github.com/OI-wiki/OI-wiki/pull/2502)                                                        |
    | 2020-07-28 | LaTeX: `cases` environment must not exceed two columns                                | [#2466](https://github.com/OI-wiki/OI-wiki/pull/2466)                                                        |
    | 2020-07-24 | LaTeX: `{n \choose m}$ $\to$ `\dbinom{n}{m}`                                          | [#2442](https://github.com/OI-wiki/OI-wiki/pull/2442)                                                        |
    | 2020-07-20 | Markdown: Strikethrough syntax disabled                                               | [#2422](https://github.com/OI-wiki/OI-wiki/pull/2422)                                                        |
    | 2020-07-19 | Theme plugins: Required keeping indentation spaces for blank lines in admonitions[^note3];<br>LaTeX: Added formatting requirements for mathematical formulas | [#2412](https://github.com/OI-wiki/OI-wiki/pull/2412)                                                        |
    | 2020-07-11 | Initial version                                                                       | [#2350](https://github.com/OI-wiki/OI-wiki/pull/2350)                                                        |

## TL;DR Version

To assist users reading this document for the first time, this section lists several key items from this manual:

-   File Storage:

    -   Use lowercase filenames and replace spaces with `-`. See [SAVE-1](#SAVE-1).

    -   Do not insert external image links. See [SAVE-2](#SAVE-2).

    -   Use SVG format for images whenever possible, adhering strictly to the SVG 1.1 standard. See [SAVE-3](#SAVE-3).

    -   Animations should use SVG or APNG format. See [SAVE-4](#SAVE-4).

    -   For images with source files, it is recommended to submit the source files alongside them. See [SAVE-5](#SAVE-5).

    -   When inserting external links, it is recommended to also include an archival snapshot link. See [SAVE-6](#SAVE-6).

    -   Do not use external link syntax to insert internal links. See [SAVE-7](#SAVE-7).

-   Punctuation:

    -   Use punctuation correctly. Add a **period** at the end of every sentence. See [PUNC-1](#PUNC-1) to [PUNC-7](#PUNC-7).

    -   Pay attention to the distinction between hyphens, en dashes, and em dashes. See [PUNC-8](#PUNC-8).

-   Markdown and Theme Extension Syntax:

    -   Only use Level 2, Level 3, and Level 4 headings. Do not use headings as a substitute for bold text. Do not write LaTeX formulas in headings. See [LINT-1](#LINT-1), [MDFM-1](#MDFM-1), [CONT-4](#CONT-4), [CONT-9](#CONT-9).

    -   When using collapsible block[^note3] syntax and tab[^note6] syntax, internal indentation must remain consistent, **including for blank lines**. **Do not omit** space indentation on blank lines. See [LINT-6](#LINT-6), [MDFM-6](#MDFM-6).

    -   Do not use strikethrough `~~foo~~` syntax. See [LINT-3](#LINT-3).

    -   Block equations should be written as

        ```text
        $$
        a^{2}=b^{2}+c^{2}
        $$
        ```

        instead of `$$a^{2}=b^{2}+c^{2}$$`. See [LINT-5](#LINT-5).

    -   Use collapsible blocks instead of Blockquotes. See [MDFM-5](#MDFM-5).

    -   Code blocks must only use the ` ``` ` syntax and must specify the language. See [LINT-7](#LINT-7), [MDFM-3](#MDFM-3).

-   LaTeX Formulas:
    -   Must not conflict with the [Mathematical Symbol Table](./symbol.md). See [MATH-1.1](#MATH-1.1).

    -   Pay attention to font usage; see [MATH-1.2](#MATH-1.2), [MATH-1.15](#MATH-1.15), [MATH-2.6](#MATH-2.6), [MATH-2.7](#MATH-2.7).

    -   Do not abuse LaTeX formulas. See [MATH-1.14](#MATH-1.14).

    -   Do not use programming language notations inside LaTeX formulas. (For example, do not use $a==b$, $a<<1$, or $a\%b$.) Do not use chained square brackets ($a[i][j]$). See [MATH-1.9](#MATH-1.9), [MATH-1.10](#MATH-1.10).

-   Code:

    -   Keep it as concise and understandable as possible, avoiding bad habits such as code golf (cramping lines). Ensure readability as much as possible to highlight the algorithmic concepts. See [CONT-10](#CONT-10).

    -   It is not recommended to insert code directly into Markdown documents. See [CODE-1.1](#CODE-1.1), [CODE-1.2](#CODE-1.2).

## Formatting Requirements for This Document

-   <span id="FREQ-1">FREQ-1</span>: When revising entries in the style manual, the Changelog must be updated simultaneously. If it is merely a formatting correction, updating the Changelog is not required.
-   <span id="FREQ-2">FREQ-2</span>: Except for the [TL;DR Version](#tldr-version) section, entries in the style manual must have unique identifiers matching the regular expression `(?<category>[A-Z]{4})-(?<id>[1-9][0-9]*(?:\.[1-9][0-9]*)*)`, where `category` should have an intuitive meaning. Explanatory text does not require an identifier.
-   <span id="FREQ-3">FREQ-3</span>: Entries in the [TL;DR Version](#tldr-version) must originate from other sections of the style manual and must cite the corresponding entry identifier at the end.
-   <span id="FREQ-4">FREQ-4</span>: Once an entry identifier is established, it should not be changed. If a change is strictly necessary (such as deleting or merging entries), it should be indicated with text such as "Deprecated" or "Migrated to XXXX-id".

## Document Contribution Requirements

When you intend to contribute content to a specific section, you should thoroughly familiarize yourself with the following three aspects:

-   Document storage format
-   Document rationality
-   Formatting requirements for remark-lint and $\rm{\LaTeX}$ formulas

### Document Reference and Storage Format

-   <span id="SAVE-1">SAVE-1</span>: **Please ensure all filenames are lowercase and separated by `-`.** For example: `file-name.md`.

-   <span id="SAVE-2">SAVE-2</span>: Please make sure that all **external** images referenced in the document have been transferred and saved into the corresponding `images` folder **within this repository** (to prevent triggering anti-hotlinking protections on certain websites). It is recommended to format them as `Markdown Document Name + Number` (you can refer to how images are handled in existing documents). For example, if the filename of this document is format, the name of the first image referenced in the document should be `format1.png`.

-   <span id="SAVE-3">SAVE-3</span>: It is recommended to use SVG format for images[^ref4] to achieve better clarity and scaling effects. Due to varying compatibility with the SVG standard across different components of **OI Wiki**, your images should be based on the [SVG 1.1](http://www.w3.org/TR/SVG11/) standard.

-   <span id="SAVE-4">SAVE-4</span>: If animated images cannot or are not known how to be created in SVG format, APNG format[^apng] files are recommended. Windows users can use [ScreenToGif](https://www.screentogif.com) for recording, and Linux users can use [Peek](https://github.com/phw/peek), making sure to adjust the settings to record in APNG. In other cases, it is recommended to first produce a video file such as MP4 and then convert it to APNG. If using ffmpeg, you can convert it with `ffmpeg -i filename.mp4 -f apng filename.apng -plays 0`.[^intro-apng]

-   <span id="SAVE-5">SAVE-5</span>: For images that have both source files and exported images (such as JPG files alongside PSD files, or SVG images alongside TikZ TeX source code), it is recommended to save the source files in the same directory with the same filename as the image.

-   <span id="SAVE-6">SAVE-6</span>: Please ensure the stability of reference links in your document. **It is not recommended** to reference resources from **self-hosted** services (such as problems on a self-hosted OJ). It is recommended to also archive the external link using a web archive service[^webarchive] when adding it, to prevent irreplaceable links from breaking.

-   <span id="SAVE-7">SAVE-7</span>: For internal site links, remove the domain name and use relative paths to link the corresponding `.md` files. For example, to link to the Miscellaneous Introduction (`misc`) from this page (`intro/format`), you should use `[Miscellaneous Introduction](../misc/index.md)`. You can add a hash to the link to point to a specific section, such as [`[Pull Request Information Format Specification](./htc.md#pull-request-information-format-specification)`](./htc.md#pull-request-information-format-specification). The hash value can be obtained from the button on the right side of each heading or the links in the table of contents on the right side of the web page.

### Document Rationality

**Rationality** means that the written **content** must possess the following characteristics:

-   <span id="STRC-1">STRC-1</span>: Progressive difficulty, proceeding from shallow to deep.
-   <span id="STRC-2">STRC-2</span>: Logical consistency.

    -   <span id="STRC-2.1">STRC-2.1</span>: The writing of algorithmic or mathematical concept content should try to include the following elements:

        1.  Principle: Explain the underlying principle corresponding to the content;
        2.  Examples: Provide 1 to 2 typical examples;
        3.  Problems: Under this heading, **only the problem name and problem link need to be provided**. For algorithmic problems, the priority order for OJ problem links is: Original OJ (foreign OJs must be smoothly accessible from China) > UOJ > LOJ > Luogu.

        Example Page: [IDA\*](../search/idastar.md)

    -   <span id="STRC-2.2">STRC-2.2</span>: The writing of tool-related content should try to include the following elements:

        1.  Introduction: Clarify the background and purpose of the tool.
        2.  Configuration Method: Provide detailed environment configuration and usage procedures; it is recommended to refer to official documentation for download and installation methods.

        Example Page: [WSL (Windows 10)](../tools/wsl.md)

Except for cases where the quality of existing content is very low, it is recommended to contribute primarily from a **supplementary** perspective rather than directly overwriting existing content. If you are unsure, you can refer to the section [Communication Methods for This Project](./about.md#communication-methods) and contact the **OI Wiki** project team.

### Basic Document Formatting Requirements

#### Remark-Lint Formatting Requirements

[remark-lint](https://github.com/remarkjs/remark-lint) can automatically unify the style of files within the project. The configuration file currently used by **OI Wiki** is hosted at [.remarkrc.js](https://github.com/OI-wiki/OI-wiki/blob/master/.remarkrc.js).

During the configuration process, the **OI Wiki** team also encountered some issues that remark-lint cannot handle very well, so please strictly follow the requirements below when editing documents:

-   <span id="LINT-1">LINT-1</span>: Do not use level-1 headings such as `<h1>` or `# Heading`.

-   <span id="LINT-2">LINT-2</span>: Headings must be followed by a single half-width English space, for example: `## Overview`.

-   <span id="LINT-3">LINT-3</span>: Since remark-lint does not handle strikethroughs well, please do not use strikethrough syntax (another reason for not using strikethrough syntax is that crossed-out content is mostly "witty/clever" in nature and contributes little to the reader's understanding, which violates [Requirements for Content Expression](#CONT-5) in the "Text Content Formatting Requirements" below).

-   <span id="LINT-4">LINT-4</span>: Lists:
    -   <span id="LINT-4.1">LINT-4.1</span>: There must be a blank line before a list, starting a new paragraph.
    -   <span id="LINT-4.2">LINT-4.2</span>: When using ordered lists (e.g., `1. Example`), there must be a space after the period.

-   <span id="LINT-5">LINT-5</span>: Display math blocks must have a blank line both before and after them, otherwise they will be treated as inline math.

-   <span id="LINT-6">LINT-6</span>: When using Details syntax starting with `???` or `!!!`, every line of text included within the Details text box must begin with at least 4 spaces.

    **Even for blank lines, the indentation must be consistent with other lines. Please do not use the editor's auto-trim trailing whitespace feature.**

    ???+ success "Example"
        In the code below, `␣` represents a space ` `.
        
        ```text
        ???+ warning
        ␣␣␣␣Remember to add 4 spaces before the text．Other syntax remains consistent with Markdown syntax．
        ␣␣␣␣
        ␣␣␣␣Without adding 4 spaces, the text will not appear in the Details text box．
        ␣␣␣␣
        ␣␣␣␣The question of what`???`is will be [below](#MDFM-5) answered．
        ```
        
        ???+ warning "Warning"
            Remember to add 4 spaces in front of the text. Other syntax remains consistent with Markdown syntax.
            
            Without adding 4 spaces, the text will not appear inside the Details text box.
            
            The question of what this `???` is will be answered [below](#MDFM-5).

-   <span id="LINT-7">LINT-7</span>: For plain text code blocks, please use ` ```text`. Using ` ``` ` directly without specifying the language in the plain text block may cause the content to be incorrectly indented.

#### Punctuation Usage

-   <span id="PUNC-1">PUNC-1</span>: Please add a **period** at the end of every sentence.

<!-- scripts.linter.postprocess.fix_full_stop off -->

-   <span id="PUNC-2">PUNC-2</span>: Please correctly use **full-width** and **half-width** punctuation marks. Use full-width marks for Chinese and half-width marks for English. When English is mixed within Chinese text, please refer to the [Editorial Specifications for English Mixed in Chinese Publications](https://www.nppa.gov.cn/xxgk/fdzdgknr/hybz/202210/t20221004_445147.html). In particular, please use the full-width period "．" instead of the Chinese period "。".

<!-- scripts.linter.postprocess.fix_full_stop on -->

<!-- scripts.linter.postprocess.fix_quotation off -->

-   <span id="PUNC-3">PUNC-3</span>: Since `“……”` and `‘……’` do not distinguish between full-width and half-width, please use `「……」` as full-width double quotes, `...` (or `"..."`) as half-width double quotes, `『……』` as full-width single quotes, and `'...'` as half-width single quotes.

<!-- scripts.linter.postprocess.fix_quotation on -->

-   <span id="PUNC-4">PUNC-4</span>: Pay attention to distinguishing between the use of **ideographic commas (to separate list items or coordinate clauses)** and **commas**.
-   <span id="PUNC-5">PUNC-5</span>: Pay attention to the position of **parentheses**. The positions of inner-sentence parentheses and outer-sentence parentheses are different.
-   <span id="PUNC-6">PUNC-6</span>: **Semicolons** are usually used to represent the relationship between compound clauses in a list environment.
-   <span id="PUNC-7">PUNC-7</span>: For ordered lists, it is recommended to add a **semicolon** after each item and a **period** after the last item; for unordered lists, it is recommended to add a **period** after each item.
-   <span id="PUNC-8">PUNC-8</span>: Pay attention to distinguishing various hyphens and dashes, such as hyphen (generally using U+002D hyphen-minus (-), which is the "minus sign" on the keyboard), U+2013 en dash (–), and U+2014 em dash (—). (In English, when connecting multiple personal names, an en dash must be used, but it is extremely commonly misused as a hyphen. Other misuses are relatively rare, and basically you only need to remember this point.) See [Dash - Wikipedia](https://zh.wikipedia.org/wiki/%E8%BF%9E%E6%8E%A5%E5%8F%B7) for details.

    ???+ success "Example"
        -   Secondary school subject competitions mainly include the Olympiad in Informatics, the Olympiad in Informatics, the Olympiad in Informatics, the Olympiad in Informatics, and the Olympiad in Informatics (who wrote this example, please carry them away).
        -   "Have you eaten?" Li Si asked Zhang San.
        -   I want to tell you: "I really like you so much."
        -   "If it benefits the country, I will give my life; why should I seek fortune or avoid misfortune!"
        -   Zhang Hua was admitted to university; Li Ping entered a technical school; I became a worker: we all have a bright future.[^note1]
        -   Here is the basic workflow of this algorithm:
            1.  Initialize the distances to all points as infinity, set all points as unvisited, and initialize a queue;
            2.  Put the starting point into the queue, set the starting point as visited, and update the distance to the starting point to $0$;
            3.  Take out the front element of the queue, and set this element as unvisited;
            4.  Traverse all edges connected to this element, and if a shorter distance to this point exists, perform the relaxation operation;
            5.  If this point has not been visited, put this point into the queue and set this point as visited;
            6.  Return to the third step until the queue is empty.
        -   The KMP algorithm (Knuth–Morris–Pratt algorithm, KMP algorithm) was jointly published by Knuth, Pratt, and Morris in 1977.[^note2]

#### Markdown Formatting and Theme Extension Formatting Requirements

-   <span id="MDFM-1">MDFM-1</span>: Please use `**SOMETHING**` and `「」` for emphasis instead of headings of any level, because using headings will lead to cluttered article structure levels and/or problems with the table of contents.

-   <span id="MDFM-2">MDFM-2</span>: When it is necessary to cite problem links, the links in the original OJ problem database should be used as much as possible rather than mirror links.

-   <span id="MDFM-3">MDFM-3</span>: Please use Markdown block features correctly. To insert inline code, use a pair of backticks to enclose the code block; for display code, use a pair of ` ``` ` to enclose the code block, where the backtick is the symbol below the tilde in the upper left corner of the keyboard. For display code, please add the language name after the first ` ``` ` (e.g., ` ```cpp`).

    ???+ success "Example"
        ````text
        ```cpp
        // #include<stdio.h>    //bad practice
        #include <cstdio>  //good practice
        ```
        ````
        
        ```cpp
        // #include<stdio.h>    //bad practice
        #include <cstdio>  //good practice
        ```

-   <span id="MDFM-4">MDFM-4</span>: "References and Notes" are written using Markdown's footnote feature. The format is:

    ```markdown
    Text content．[^Footnote name]
    [^Footnote name]: Reference content．Note: Use an English colon followed by a space．
    ```

    Footnote names can be either numbers or text. The placement position of footnote names is consistent with the usage of parentheses. For aesthetic reasons, it is recommended that footnote names within the same page follow a unified naming convention, such as: ref1, ref2, note1...

    The content of footnotes is uniformly placed under the level-2 heading `## References and Notes`.

    ???+ success "Example"
        ```markdown
        When `#include <cxxxx>` can replace `#include <xxxx.h>` use the former．[^ref1]
        
        2020Year1Month21Day，CCFannounced the resumption ofNOIP．[^ref2]
        
        ## References and Notes
        
        [^ref1]: [cstdio stdio.h namespace](https://stackoverflow.com/questions/10460250/cstdio-stdio-h-namespace)
        
        [^ref2]: [CCFRegarding the resumption ofNOIPcompetition announcement-China Computer Federation](https://www.ccf.org.cn/c/2020-01-21/694716.shtml)
        ```
        
        When `#include <cxxxx>` can replace `#include <xxxx.h>`, the former should be used.[^ref1]
        
        On January 21, 2020, CCF announced the resumption of NOIP.[^ref2]

-   <span id="MDFM-5">MDFM-5</span>: It is recommended to use the theme-extended `???+note` format (i.e., [Collapsible Blocks](https://squidfunk.github.io/mkdocs-material/reference/admonitions/#collapsible-blocks)) to describe problem statements and reference code. This format can also be used to display other content that requires supplementary introduction.

    Example code (in the code below, `␣` represents a space ` `):

    ```text
    ??? note "Title"
    ␣␣␣␣This text box is collapsed by default．
    ␣␣␣␣
    ␣␣␣␣It is recommended to **Solution code** Place in a collapsible text box．

    ???+note "[HDOJ of「A + B Problem」](https://acm.hdu.edu.cn/showproblem.php?pid=1000)"
    ␣␣␣␣Titles can also use Markdown hyperlinks．The hyperlink here is HDOJ of「A + B Problem」．
    ␣␣␣␣
    ␣␣␣␣and this method is recommended**to label the original problem link**．
    ␣␣␣␣
    ␣␣␣␣Note the position of double quotes．
    ```

    Effect:

    ??? note "Heading"
        This text box will be collapsed by default.
        
        It is recommended to put **solution code** inside collapsible text boxes.

    ???+ note "[HDOJ's "A + B Problem"](https://acm.hdu.edu.cn/showproblem.php?pid=1000)"
        Headings can also use Markdown hyperlinks. The hyperlink here is HDOJ's "A + B Problem".
        
        Moreover, it is recommended to **mark original problem links** in this way.
        
        Pay attention to the position of double quotes.

    The difference between the two formats is that the one with `+` remains expanded by default, while the one without `+` remains collapsed by default.

    The title of the collapsible box, i.e., the content after `note` in `???+note`, should be enclosed in `"`s. The content within supports Markdown syntax. See [Admonition - Changing the title](https://squidfunk.github.io/mkdocs-material/reference/admonitions/#changing-the-title) for details. (General Admonitions do not have collapsing functions, refer to [Admonitions - Material for MkDocs](https://squidfunk.github.io/mkdocs-material/reference/admonitions))

-   <span id="MDFM-6">MDFM-6</span>: When you need to add code in different languages, Content tabs are recommended, which can achieve switching between code in different languages. Content tabs have other usages as well, see [Content tabs](https://squidfunk.github.io/mkdocs-material/reference/content-tabs/#usage) for details. Its usage method and effect are as follows.

    ???+ success "Example"
        Note that you need to add 4 spaces in front of the text (represented by `␣` below). Other syntax remains consistent with Markdown syntax.
        
        ````text
        === "C"
        ␣␣␣␣```c
        ␣␣␣␣#include <stdio.h>
        ␣␣␣␣
        ␣␣␣␣int main(void) {
        ␣␣␣␣  printf("Hello world!\n");
        ␣␣␣␣  return 0;
        ␣␣␣␣}
        ␣␣␣␣```
        
        === "C++"
        ␣␣␣␣```cpp
        ␣␣␣␣#include <iostream>
        ␣␣␣␣
        ␣␣␣␣int main(void) {
        ␣␣␣␣  std::cout << "Hello world!" << std::endl;
        ␣␣␣␣  return 0;
        ␣␣␣␣}
        ␣␣␣␣```
        ````
        
        === "C"
            ```c
            #include <stdio.h>
            
            int main(void) {
              printf("Hello world!\n");
              return 0;
            }
            ```
        
        === "C++"
            ```cpp
            #include <iostream>
            
            int main(void) {
              std::cout << "Hello world!" << std::endl;
              return 0;
            }
            ```

If you have any further questions about mkdocs-material (the theme we use), you can also consult the [MkDocs Usage Instructions](https://github.com/ctf-wiki/ctf-wiki/wiki/Mkdocs-%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E), which introduces the plugin usage methods of the mkdocs-material theme.

#### Text Content Formatting Requirements

-   <span id="CONT-1">CONT-1</span>: All **OI Wiki** text should be marked with bold.

-   <span id="CONT-2">CONT-2</span>: There should be a short text at the beginning of the page (such as "This page will introduce..."), used to summarize the page content.

    ???+ success "Example"
        This page will list the format specifications and editorial guidelines recommended during the writing of **OI Wiki**.

-   <span id="CONT-3">CONT-3</span>: For pages involving "Prerequisites", please add a line **Prerequisites: ...** at the beginning, placed before the page summary. The format is as follows:

    `Prerequisites: [On-site Page 1](url1), [On-site Page 2](url2) and [On-site Page 3](url3)`

    ???+ success "Example"
        Prerequisites: [Time Complexity](../basic/complexity.md)
        
        This page will introduce basic computational theory knowledge.

-   <span id="CONT-4">CONT-4</span>: Please pay attention to the document structure. The document structure should be well-organized and clearly layered. Please do not let things like "level-5 headings" happen again; a normal article does not need such a complex structural hierarchy.

-   <span id="CONT-5">CONT-5</span>: Please pay attention to the expression of content. As an encyclopedia website, the language used by **OI Wiki** should be written and objective. Content of a "witty/clever" nature that is of little help to the reader's understanding should not appear in **OI Wiki**.

-   <span id="CONT-6">CONT-6</span>: Please try to provide complete titles or recognizable prompts for links, avoiding bare addresses and vague descriptions like "this" or "here". Every hyperlink should be clearly and explicitly described as much as possible so that readers can understand where the hyperlink will lead.

    It is recommended to use the title of the source article or tab page.

    ???+ failure "Not Recommended Writing"
        ```markdown
        Please refer to[this page](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork)
        
        Please refer to <https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork>
        ```
        
        Please refer to [this page](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork)
        
        Please refer to <https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork>

    ???+ success "Recommended Writing"
        ```markdown
        Please refer to GitHub official help page [Syncing a fork - GitHub Docs](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork)
        ```
        
        Please refer to GitHub's official help page [Syncing a fork - GitHub Docs](https://docs.github.com/en/github/collaborating-with-issues-and-pull-requests/syncing-a-fork)

-   <span id="CONT-7">CONT-7</span>: Limited by Markdown formatting, the level-2 heading `## References and Notes` must be placed at the end of the article.

-   <span id="CONT-8">CONT-8</span>: All numbers used as serial numbers are recommended to use Chinese characters. Examples:
    -   The first term of the sequence.
    -   The first line of the input file.

-   <span id="CONT-9">CONT-9</span>: Please try to avoid using MathJax formulas in headings, regardless of the heading level. Using formulas in headings may cause table of contents display errors.[^ref3]

-   <span id="CONT-10">CONT-10</span>: Please pay attention to code readability.

    -   <span id="CONT-10.1.1">CONT-10.1.1</span>: Code should have clear logic and be as concise and easy to understand as possible. Do not over-compress lines, do not introduce too much irrelevant code. Try to avoid content unrelated to the algorithmic idea.
    -   <span id="CONT-10.1.2">CONT-10.1.2</span>: It is recommended to add appropriate comments to the reference code to facilitate readers' understanding.

For C/C++ style languages:

    -   <span id="CONT-10.2.1">CONT-10.2.1</span>: Try to avoid preprocessor directives and macro definitions that impair readability.

    -   <span id="CONT-10.2.2">CONT-10.2.2</span>: Do not use `0` to substitute for `false`/`NULL`/`nullptr`, etc., and do not use `1` to substitute for `true`, etc.

    -   <span id="CONT-10.2.3">CONT-10.2.3</span>: When declaring [type aliases](https://en.cppreference.com/w/cpp/language/type_alias), `using` is recommended over `typedef`.

    -   <span id="CONT-10.2.4">CONT-10.2.4</span>: Using macro definitions for constants is discouraged; use keywords like `constexpr`/`const` directly instead.

    -   <span id="CONT-10.2.5">CONT-10.2.5</span>: The `inline` keyword is discouraged for functions; see [Compilation Optimization](../lang/optimizations.md#inline) for details.

    -   <span id="CONT-10.2.6">CONT-10.2.6</span>: Try to avoid complex template metaprogramming techniques such as type traits and partial specialization. If they are truly necessary, add comments explaining their meaning.

        ???+ failure "Discouraged Approach"
            ```cpp
            template <
                typename U, typename V,
                enable_if_t<is_integral<U>::value && is_integral<V>::value &&
                            (is_unsigned<U>::value && is_unsigned<V>::value)>* = nullptr>
            typename common_type<U, V>::type gcd(U x, V y) {
              return y == 0 ? x : gcd(y, x % y);
            }

            template <typename U, typename V,
                      enable_if_t<is_integral<U>::value && is_integral<V>::value &&
                                  (is_signed<U>::value || is_signed<V>::value)>* = nullptr>
            auto gcd(U x, V y) {
              return gcd((typename make_unsigned<U>::type)(abs(x)),
                         (typename make_unsigned<V>::type)(abs(y)));
            }

            template <typename U, typename V, typename... Args,
                      enable_if_t<is_integral<U>::value && is_integral<V>::value &&
                                  0 < sizeof...(Args)>* = nullptr>
            auto gcd(U x, V y, Args... args) {
              return gcd(gcd(x, y), args...);
            }

            template <class T,
                      decltype(declval<T>().begin(), declval<T>().end(), 0)* = nullptr>
            auto gcd(const T& container) {
              auto ans = (typename make_unsigned<typename T::value_type>::type)(
                  *container.begin());
              for (auto it = container.begin(); it != container.end(); ++it)
                ans = gcd(ans, *it);
              return ans;
            }
            ```
            
            This code provides a complex implementation for finding the [greatest common divisor](../math/number-theory/gcd.md), where:
            
            -   The first `gcd` accepts two unsigned integers `x` and `y`, returning their greatest common divisor, with the return type guaranteed to be wide enough to contain both `x` and `y`.
            -   The second `gcd` accepts two integers `x` and `y`, where at least one of `x` and `y` is a signed integer, returning their greatest common divisor.
            -   The third `gcd` accepts more than two integers and returns their greatest common divisor.
            -   The fourth `gcd` accepts a container and returns the greatest common divisor of all numbers within it.
            
            For **OI Wiki**, we only care about the algorithmic idea of the greatest common divisor. This code covers too many irrelevant and complex technical details, which should be avoided.

        ???+ success "Recommended Approach"
            ```cpp
            int gcd(int x, int y) { return y == 0 ? x : gcd(y, x % y); }
            ```
            
            Topics such as "adding type checks," "handling negative inputs," and "supporting multi-argument functions" are primarily engineering concerns. Our focus should always remain on the algorithmic concepts.

#### Formatting Requirements for LaTeX Formulas

As LaTeX is the preferred choice for formula typesetting, we should use it correctly. Therefore, we have strict requirements regarding the use of LaTeX. If you want to get started quickly, you can refer to the table given at the end of this section.

-   <span id="MATH-1.1">MATH-1.1</span>: The symbols you use must not conflict with those specified in the [Mathematical Symbols Table](./symbol.md).

-   <span id="MATH-1.2">MATH-1.2</span>: Use Roman font for numbers, constants, operators, and functions. Use Italic font for variables and subscripts. LaTeX has pre-defined some common constants, functions, operators, etc., which we can invoke directly, including but not limited to:

    ```latex
    \log, \ln, \lg, \sin, \cos, \tan, \sec, \csc, \cot, \gcd, \min, \max, \exp, \inf, \mod, \bmod, \pmod
    ```

    Therefore, when inputting constants, function names, operators, etc., please check first whether Roman font or another font should be used. For writing LaTeX symbols, you can refer to the [KaTeX Supported Functions Page](https://katex.org/docs/supported.html) (not exhaustive), or search for solutions.

    Since it is relatively difficult to write lowercase Greek letters in Roman font in LaTeX, lowercase Greek letter constants, operators, and functions may use Italic font, such as $\pi$ and $\delta$ in $\delta x$.

    If you encounter a **function name** that needs to be in Roman font and is not pre-defined, we can use `$\operatorname{something}$` to generate it, for example, we can use `$\operatorname{lcm}$` to produce the upright least common multiple (function) symbol. Similarly, Roman **constants** should be generated using `$\mathrm{}$`; Roman bold symbols should be generated using `$\mathbf{}$`; Italic bold symbols should be generated using `$\boldsymbol{}$` (such as the vector $\boldsymbol{a}$). For multi-letter variables, `$\textit{}$` should be used. All other non-mathematical content, including English text, special symbols, etc., must use `$\text{}$`. We recommend not putting Chinese characters inside LaTeX formulas.

-   <span id="MATH-1.3">MATH-1.3</span>: If an expression must be wrapped across lines (commonly seen in long displayed formulas), the following line-breaking rules should be followed:

    -   <span id="MATH-1.3.1">MATH-1.3.1</span>: Place line breaks before $=$, $+$, $-$, $\pm$, $\mp$, and if necessary, before $\times$, $\cdot$, $/$, for example:

        $$
        \begin{aligned}
            \mathrm{e}^x &= \sum\limits_{n=0}^{\infty} \frac{x^n}{n!} \\
            &= \phantom{+} 1 + x + \frac{x^2}{2} \\
            & \phantom{=} + \frac{x^3}{6} + \frac{x^4}{24} + \dots \\
        \end{aligned}
        $$

    -   <span id="MATH-1.3.2">MATH-1.3.2</span>: The same operator should not appear on both sides of a line break.

    -   <span id="MATH-1.3.3">MATH-1.3.3</span>: Line breaks should try not to appear within expressions enclosed in parentheses.

-   <span id="MATH-1.4">MATH-1.4</span>: When using fractions inline, please use `$\dfrac{}{}$`. For example, `$\dfrac{1}{2}$`, rendered as $\dfrac{1}{2}$, rather than `$\frac{1}{2}$`, rendered as $\frac{1}{2}$.

-   <span id="MATH-1.5">MATH-1.5</span>: For binomial coefficients, please use `\dbinom{n}{m}`, rendered as $\dbinom{n}{m}$, instead of `{n \choose m}` (this syntax is deprecated in LaTeX); similar to the convention for fractions above, please do not use `\binom{n}{m}`, rendered as $\binom{n}{m}$.

-   <span id="MATH-1.6">MATH-1.6</span>: Avoid using large operators (such as $\sum$, $\prod$, $\int$, etc.) inline whenever possible.

-   <span id="MATH-1.7">MATH-1.7</span>: When it will not cause ambiguity, use `$\times$` instead of the asterisk, use `$\times$` for cross products, and use `$\cdot$` for dot products. For example, $a\times b$, $a\cdot b$, rather than $a\ast b$.

-   <span id="MATH-1.8">MATH-1.8</span>: Please use `$\cdots$` (centered between the baseline and cap-height), `$\ldots$` (aligned on the baseline), `$\vdots$` (vertical ellipsis) instead of `$...$`. For example, $a_1,a_2,\cdots a_n$, rather than $a_1,a_2,... a_n$.

-   <span id="MATH-1.9">MATH-1.9</span>: Please note that you should not use programming language representations in non-code areas; use LaTeX formulas instead. For example, use `$=$` instead of `$==$` (such as $a=b$, rather than $a==b$), use `` `a<<1` `` or `$a\times 2$` instead of `$a<<1$`, use `$a\bmod b$` instead of `$a\%b$` (such as $a\bmod b$, rather than $a\%b$), etc.

-   <span id="MATH-1.10">MATH-1.10</span>: Do not use chained square brackets in formulas (i.e., the C++ multidimensional array representation); use subscripts instead. That is, $a_{i,j,k}$ rather than $a[i][j][k]$. If subscripts in a formula are complex, it is recommended to switch to multivariate functions ($f(i,j,k)$) or inline code format. For simple univariate functions, using `$f_i$`, `$f(i)$`, or `$f[i]$` is acceptable.

-   <span id="MATH-1.11">MATH-1.11</span>: For consistency and ease of writing, please use `$O()$` directly for Big-O notation during complexity analysis, rather than `$\mathcal O()$`.

-   <span id="MATH-1.12">MATH-1.12</span>: When expressing equivalence relations, please use `$\iff$`, rendered as $\iff$, rather than `$\Leftrightarrow$`, rendered as $\Leftrightarrow$.

-   <span id="MATH-1.13">MATH-1.13</span>: The piecewise function environment `cases` **must have exactly two columns** (i.e., a single `&` delimiter).

-   <span id="MATH-1.14">MATH-1.14</span>: Please do not abuse LaTeX formulas. Not only does this cause slow page loading (since MathJax is notoriously inefficient), but it also messes up page layout. We typically use LaTeX formula fonts to represent variable names. Our advice is: unless necessary, minimize the **heavy** mixing of formulas with regular body text fonts; unless necessary, try not to use formulas, such as:

    ```LaTeX
    We are going to learn $Network-flow$ in $SPFA$ Minimum cost flow, requires using $Edmonds–Karp$ algorithm for augmentation．
    ```

    which is a typical example of **abusing formula fonts**. (To use italics in the page, please write `*text*`.)

-   <span id="MATH-1.15">MATH-1.15</span>: Please correctly use the corresponding LaTeX symbols, especially special symbols like Greek letters in formulas. For Euler's totient function, use `$\varphi$`; for the diameter of a circle, use `$\Phi$`; for the golden ratio, use `$\phi$`. Although these symbols all represent the Greek letter Phi, they have different meanings in different contexts. Remember **never to use the input method's special symbol insertion** to insert such symbols.

    Additionally, due to historical reasons in LaTeX, the symbol for the empty set should be `$\varnothing$` rather than `$\emptyset$`; other symbols should be written in accordance with the [Mathematical Symbols Table](./symbol.md).

We can summarize the above content with a table. Note that this table does not list the usage of all symbols, only common errors. Similar cases can be analogized accordingly.

| Non-compliant Usage                  | Rendered Effect    | Compliant Usage                          | Rendered Effect                        |
| ------------------------------------ | ------------------ | ---------------------------------------- | -------------------------------------- |
| `$log, ln, lg$`                      | $log, ln, lg$      | `$\log$, $\ln$, $\lg$`                   | $\log$, $\ln$, $\lg$                   |
| `$sin, cos, tan$`                    | $sin, cos, tan$    | `$\sin$, $\cos$, $\tan$`                 | $\sin$, $\cos$, $\tan$                 |
| `$gcd, lcm$`                         | $gcd, lcm$         | `$\gcd$, $\operatorname{lcm}$`           | $\gcd$, $\operatorname{lcm}$           |
| `$e$, $\text{e}$, e` (Base of natural log) | $e$, $\text{e}$, e | `$\mathrm{e}$`                      | $\mathrm{e}$                           |
| `$i$, $\text{i}$, i` (Imaginary unit)      | $i$, $\text{i}$, i | `$\mathrm{i}$`                      | $\mathrm{i}$                           |
| `$ less than a prime numbers of $`                  | $less than a prime numbers of$    | `less than $a$ prime numbers of`                        | Smaller primes than $a$                |
| `$...$`                              | $...$              | `$\cdots$, $\ldots$, $\vdots$, $\ddots$` | $\cdots$, $\ldots$, $\vdots$, $\ddots$ |
| `$a*b$` (Multiplication of two numbers) | $a*b$          | `$a\times b$, $a\cdot b$`                | $a\times b$, $a\cdot b$                |
| `$SPFA$` (English name)              | $SPFA$             | `SPFA`                                   | SPFA                                   |
| `$a==b$`                             | $a==b$             | `$a=b$`                                  | $a=b$                                  |
| `$f[i][j][k]$`                       | $f[i][j][k]$       | `$f_{i,j,k}$, $f(i,j,k)$`                | $f_{i,j,k}$, $f(i,j,k)$                |
| `$R,N^*$` (Sets)                     | $R,N^*$            | `$\mathbf{R}$, $\mathbf{N}^*$`           | $\mathbf{R}$, $\mathbf{N}^*$           |
| `$\emptyset$`                        | $\emptyset$        | `$\varnothing$`                          | $\varnothing$                          |
| `$size$`                             | $size$             | `$\textit{size}$`                        | $\textit{size}$                        |

#### Additional Formatting Requirements for Mathematical Formulas

Please note that although the syntax for entering formulas above is very similar to the real LaTeX typesetting system, **MathJax and LaTeX are completely unrelated things**; MathJax merely uses a subset of syntax very similar to LaTeX. In fact, there are quite a few detailed differences between the two, and these differences frequently cause written formulas to be incompatible between them.

Since **OI Wiki** has developed a PDF export tool using the LaTeX typesetting engine, it is necessary to emphasize the compatibility of formulas between MathJax and LaTeX. **Please pay attention to the following points when writing mathematical formulas in the Wiki.**

These rules have made as many compromises toward MathJax as possible. The export tool is compatible with some syntaxes that originally could only output correctly in MathJax.

-   <span id="MATH-2.1">MATH-2.1</span>: Please use `\begin{aligned} ... \end{aligned}` to represent multi-line aligned formulas;

-   <span id="MATH-2.2">MATH-2.2</span>: If these multi-line aligned formulas need to be **numbered**, use the `align` or `equation` environment;

-   <span id="MATH-2.3">MATH-2.3</span>: Do not use the `split` or `eqnarray` environments;

-   <span id="MATH-2.4">MATH-2.4</span>: Do not use `\lt`, `\gt` to represent greater-than and less-than signs; use `<`, `>` directly instead;

-   <span id="MATH-2.5">MATH-2.5</span>: Do not use `\\` directly for line breaks (for formulas that require line breaks, wrap them in `aligned` or other multi-line environments);

-   <span id="MATH-2.6">MATH-2.6</span>: To output the LaTeX symbol $\rm{\LaTeX}$, use `$\rm{\LaTeX}$` instead of `mathrm`; (`\LaTeX` is a command in the TeX typesetting system that cannot be used in math mode, while `\mathrm` cannot be used in normal mode; additionally, although the `\text` command outputs correctly in TeX, in MathJax the arguments of the `\text` command are output verbatim rather than being escaped according to commands);

-   <span id="MATH-2.7">MATH-2.7</span>: Chinese text within mathematical formulas **must be placed inside the `\text{}` command**, while variables, numbers, operators, and function names must be placed outside the `\text{}` command. **Please do not nest mathematical formulas inside the `\text{}` command**;

-   <span id="MATH-2.8">MATH-2.8</span>: When using the `array` environment, please ensure that **the actual number of columns matches the number of alignment symbols**. For example, in the formula below, there are actually 3 columns of data (`&` is the column separator), so 3 alignment symbols (`l`/`r`/`c` representing left, right, and center alignment respectively) are required.

    ```latex
    $$
    \begin{array}{lll}
    F_1=\{\frac{0}{1},&&\frac{1}{1}\}\\
    F_2=\{\frac{0}{1},&\frac{1}{2},&\frac{1}{1}\}\\
    \end{array}
    $$
    ```

#### Pseudocode Format

There is no strict requirement for the specific format of pseudocode; please refer to *Introduction to Algorithms* (CLRS) or academic papers. Note that it should not be written in Python.

<span id="PCOD-1">PCOD-1</span>: Pseudocode within the Wiki is written using LaTeX, enclosed overall in an `array` environment, with indentation using `$\qquad$`, text descriptions using `$\text$`, keywords using `$\textbf$`, multi-letter variables using `$\textit$`, and assignment using `$\gets$`.

Reference example:

$$
\begin{array}{l}
\textbf{Input. } \text{The edges of the graph } e , \text{ where each element in } e \text{ is } (u, v, w) \\
\text{ denoting that there is an edge between } u \text{ and } v \text{ weighted } w . \\
\textbf{Output. } \text{The edges of the MST of the input graph}. \\
\textbf{Method. } \\
\begin{array}{ll} 
1 &  \textit{result} \gets \varnothing \\
2 &  \text{sort } e \text{ into nondecreasing order by weight } w \\ 
3 &  \textbf{for} \text{ each } (u, v, w) \text{ in the sorted } e \\ 
4 &  \qquad \textbf{if } u \text{ and } v \text{ are not connected in the union-find set } \\
5 &  \qquad\qquad \text{connect } u \text{ and } v \text{ in the union-find set} \\
6 &  \qquad\qquad \textit{result} \gets \textit{result}\;\bigcup\ \{(u, v, w)\} \\
7 &  \textbf{return } \textit{result}
\end{array}
\end{array}
$$

```latex
$$
\begin{array}{l}
\textbf{Input. } \text{The edges of the graph } e , \text{ where each element in } e \text{ is } (u, v, w) \\
\text{ denoting that there is an edge between } u \text{ and } v \text{ weighted } w . \\
\textbf{Output. } \text{The edges of the MST of the input graph}. \\
\textbf{Method. } \\
\begin{array}{ll} 
1 &  \textit{result} \gets \varnothing \\
2 &  \text{sort } e \text{ into nondecreasing order by weight } w \\ 
3 &  \textbf{for} \text{ each } (u, v, w) \text{ in the sorted } e \\ 
4 &  \qquad \textbf{if } u \text{ and } v \text{ are not connected in the union-find set } \\
5 &  \qquad\qquad \text{connect } u \text{ and } v \text{ in the union-find set} \\
6 &  \qquad\qquad \textit{result} \gets \textit{result}\;\bigcup\ \{(u, v, w)\} \\
7 &  \textbf{return } \textit{result}
\end{array}
\end{array}
$$
```

#### Code Block Formatting Requirements

Code blocks are currently divided into two types: snippets and example problem codes.

Regarding code snippets:

-   <span id="CODE-1.1">CODE-1.1</span>: If a code snippet is short enough and does not need to be tested, it can be edited directly in the Markdown document.
-   <span id="CODE-1.2">CODE-1.2</span>: Since embedded code in Markdown documents is difficult to test automatically, it is recommended to insert code snippets using the format of example problem codes. You can choose the [Multi-File Compilation Scheme](https://github.com/OI-wiki/OI-wiki/pull/5729) or the [Snippet Sections](https://facelessuser.github.io/pymdown-extensions/extensions/snippets/#snippet-sections) syntax:

    Multi-File Compilation Scheme Example: [Bubble Sort](https://github.com/OI-wiki/OI-wiki/blob/c35defebff6cea072d6cfeb359642f6fd84e66c7/docs/basic/bubble-sort.md?plain=1#L48). The main text references [bubble-sort_1.cpp](https://github.com/OI-wiki/OI-wiki/blob/c35defebff6cea072d6cfeb359642f6fd84e66c7/docs/basic/code/bubble-sort/bubble-sort_1.cpp), and the test code is placed in [bubble-sort_1.aux1.cpp](https://github.com/OI-wiki/OI-wiki/blob/c35defebff6cea072d6cfeb359642f6fd84e66c7/docs/basic/code/bubble-sort/bubble-sort_1.aux1.cpp).

    Snippet Sections Example: [Prefix Sum](https://github.com/OI-wiki/OI-wiki/blob/c7cf6d6de13b44757f1d0528e952349beb921f8a/docs/basic/prefix-sum.md?plain=1#L37). The main text does not need to reference the test portion in [prefix-sum_1.cpp](https://github.com/OI-wiki/OI-wiki/blob/c7cf6d6de13b44757f1d0528e952349beb921f8a/docs/basic/code/prefix-sum/prefix-sum_1.cpp), so it chooses to insert only the main code snippet.

    **Note**: Do not use the [Snippet Lines](https://facelessuser.github.io/pymdown-extensions/extensions/snippets/#snippet-lines) syntax.

    To improve code reuse, you can also split code into header files and reference them in different test codes during testing. If complete test code needs to appear in the main text as a reference implementation for an example problem, the main text should additionally use the Snippet Sections syntax to stitch it into a single-file code for readers to read. Example: [Red-Black Tree](https://github.com/OI-wiki/OI-wiki/blob/3b721e22ea60d59a2687a9b10555263de7bdc2f0/docs/ds/rbtree.md?plain=1#L218-L231).

Regarding example problem code:

-   <span id="CODE-2.1">CODE-2.1</span>: Example problem code is represented as `--8<-- "path"`, and the code is stored in `path`. The path is usually `docs/topic/code/content/content_number.cpp`.

-   <span id="CODE-2.2">CODE-2.2</span>: When modifying example problem code, please ensure that your code is correct. Example problem codes all have a set of test data stored in `/docs/topic/examples/content/content_number.in/ans`.

If you need to add an example problem:

-   Please add your example problem code in `docs/topic/code/content` and number it. Usually, this `content` folder already contains one or more codes. Example: If you need to modify the code of `dag.md`, the path is `docs/dp/code/dag`, where `dp` is the topic and `dag` is the content.

-   If you need to add an example code at the very end of all example problems, continue the current numbering sequence. For example, if `code/prefix-sum/prefix-sum_3.cpp` already exists, and you need to add another example code after the last one, name your code `prefix-sum_4.cpp` and add it to `docs/basic/code/prefix-sum`.

-   If you need to add an example code in the middle of an article, insert it and renumber the subsequent ones. For example, if `prefix-sum_2.cpp` and `prefix-sum_3.cpp` already exist, and you need to add an example between the second and third example problems, name your code `prefix-sum_3.cpp` and rename the original `prefix-sum_3.cpp` to `prefix-sum_4.cpp`, while **synchronously modifying the numbers in both the Markdown document and the folder storing the test data**.

-   **Don't forget, you also need to add a set of test data for your code to ensure that it runs successfully.** You need to add a set of test data in the `docs/topic/examples/content` folder, storing the input data as `content_number.in` and the standard answer as `content_number.ans`.

-   Finally, you can add the code to the document. Simply use the code block addition format directly in the document, and write the inside of the code block directly as `--8<-- "your_code_path"`.

**OI Wiki** will test example problem codes across all platforms. To ensure your code passes the tests smoothly, please follow these rules:

-   <span id="CODE-3.1">CODE-3.1</span>: Your code needs to support compilation and execution under the C++14, C++17, and C++20 standards simultaneously.
-   <span id="CODE-3.2">CODE-3.2</span>: Do not use non-standard header files such as `<bits/stdc++.h>` or `<bits/extc++.h>`.
-   <span id="CODE-3.3">CODE-3.3</span>: The standard answer file must not contain trailing spaces.
-   <span id="CODE-3.4">CODE-3.4</span>: Do not use [alternative tokens](https://en.cppreference.com/w/cpp/language/operator_alternative#Alternative_tokens).
-   <span id="CODE-3.5">CODE-3.5</span>: When using [aggregate initialization](https://en.cppreference.com/w/cpp/language/aggregate_initialization), `object{args}` must not be written as `(object){args}`.
-   <span id="CODE-3.6">CODE-3.6</span>: Pay attention to formatting when using [operator overloading](https://en.cppreference.com/w/cpp/language/operators); for instance, when overloading comparison operators using member functions, the `const` qualifier must not be omitted.
-   <span id="CODE-3.7">CODE-3.7</span>: Do not use macro definitions like `#define int long long`.
-   <span id="CODE-3.8">CODE-3.8</span>: If you need to use C-style [formatted input/output](https://en.cppreference.com/w/cpp/io/c#Formatted_input.2Foutput), pay special attention to the writing of format specifiers: e.g., `size_t` corresponds to `%zu`, and `ptrdiff_t` corresponds to `%td`. For example, when outputting the size of an STL container, the code should look like `printf("%zu", container.size());`.
-   <span id="CODE-3.9">CODE-3.9</span>: Since the `<chrono>` library in the current test environment `libstdc++` has a [BUG](https://github.com/actions/runner-images/issues/8659), please avoid using the `<chrono>` library.
-   <span id="CODE-3.10">CODE-3.10</span>: Since `long` and `unsigned long` are 32-bit in some test environments and 64-bit in others, using these two types is not recommended to ensure consistent code behavior across platforms. It is recommended to use [fixed-width integer types](../lang/var.md#fixed-width-integer-types).
-   <span id="CODE-3.11">CODE-3.11</span>: It is not recommended to use non-standard features such as `__gcd`, `__int128`, or the `__builtin_` family of functions. If you need to use them, you must ensure that your code passes all-platform testing; for example, [this code](https://github.com/OI-wiki/OI-wiki/blob/4af83d6db6017f4c36db6d4a7583bbc3f6257484/docs/ds/code/tree-decompose/tree-decompose_1.cpp#L24-L47) provides an all-platform implementation of the `libstdc++`-specific [std::bitset](../lang/csl/bitset.md) member function `_Find_first()`.

Additionally, to improve code readability, it is recommended to adhere to [CONT-10](#CONT-10).

## Illustrations

Perhaps the requirements above may seem a bit difficult to grasp at first. Below, we provide some images to concretely analyze which formats should be used and which should not:

### Example 1

![](./images/format-1.png)

Using display math format for complex LaTeX formulas can make the page well-structured and easy to read. However, as a Chinese-centric site, **OI Wiki** prefers that most programmatic information (such as titles) be written in Chinese as much as possible (except for English proper nouns).

### Example 2

![](./images/format-2.png)

For more complex LaTeX formulas, please pay attention to the alignment of equal signs. At the same time, you can appropriately reference Wiki page **links** to enrich the content.

### Example 3

![](./images/format-3.png)

Generally speaking, we recommend listing referenced materials in the `## References and Notes` section at the end of the document, followed by a footnote right after the original sentence, rather than providing raw links directly. Also, make sure to avoid using LaTeX formulas to express code; the two square brackets in the image above are non-compliant. We recommend using `dp(i,j)` or `dp_{i,j}`.

### Example 4

![](./images/format-4.png)

Note that when describing **multiplication**, we generally use `\times` or `\cdot`, and use `*` (which can also be written as `\ast`) in special cases (such as convolution). Titles are concise phrases, but we do not want the body text to be pieced together solely from phrases. For "two elements" in the image above, it is recommended to change it to "The principles of dynamic programming consist of the following two elements" to maintain contextual coherence. A good practice here is that appropriately using **ordered** lists can make the content more organized. As a reminder, if any item in a list is a complete sentence, **punctuation** must be added at the end. Ordered lists typically use semicolons and end with a period on the final item; unordered lists consistently use periods.

### Example 5

![](./images/format-5.png)

Appropriately referencing **images** can enhance readability. Using **pseudocode** to express algorithm processes is a convenient and concise way to describe them, making it much easier to understand than pasting raw template code directly.

### Example 6

![](./images/format-6.png)

A similar issue: the title uses English, and there is no period after using parentheses. In addition, although the display formula in the image above does not use parentheses, nested subscripts make the font size of the bottom-most subscript very small, and the overall formula is not aesthetically pleasing. It is recommended to replace `son_{now,i}` with `son(now,i)`, or `f_{now}` with `f(now)`. We hope to keep subscript and superscript nesting within two layers as much as possible (when multiple layers of superscripts are needed, Knuth's up-arrow notation is recommended, e.g., using $2 \uparrow (2 \uparrow (2 \uparrow (2 \uparrow \cdots)))$ instead of $2^{2^{2^{2^{\cdots}}}}$, *Seven Minutes in Heaven for Problem Setters*).

### Example 7

![](./images/format-7.png)

Use MkDocs extended syntax to distinguish problem statements from algorithm descriptions. Folding code blocks can make the article more compact. (After all, most people reading the Wiki are trying to understand the concepts; except for template code that needs to be read, most practice problem code can be folded.) When describing function operations, using inline code and LaTeX formulas are both good choices.

### Example 8

![](./images/format-8.png)

Listing references at the end of the article makes the page content more rigorous, reliable, and trustworthy.

## External Links

-   [Punctuation Usage (GB/T 15834—2011)](http://www.moe.gov.cn/jyb_sjzl/ziliao/A19/201001/W020190128580990138234.pdf) (in Chinese)
-   [Wikipedia: Manual of Style/Punctuation](https://zh.wikipedia.org/wiki/Wikipedia:%E6%A0%BC%E5%BC%8F%E6%89%8B%E5%86%8C/%E6%A0%87%E7%82%B9%E7%AC%A6%E5%8F%B7) (in Chinese)
-   [Chinese Copywriting Guidelines (Simplified Chinese Edition)](https://mazhuang.org/wiki/chinese-copywriting-guidelines/) (in Chinese)
-   [Chinese Copywriting Style Guide - PDFE GUIDELINE](https://pdfe.github.io/GUIDELINE/#/others/copywriter) (in Chinese)
-   [A (Not So) Short Introduction to $\LaTeX{}2\varepsilon$ or 106 Minutes to Understanding $\LaTeX{}2\varepsilon$](https://github.com/CTeX-org/lshort-zh-cn/releases) (in Chinese)
-   [Editorial Standards for Interspersing English in Chinese Publications](https://www.nppa.gov.cn/xxgk/fdzdgknr/hybz/202210/t20221004_445147.html) (in Chinese)

## References and Notes

[^note1]: A colon (：) is used to summarize the preceding context.
[^note2]: An English comma should be used between the full English name of a scientific or technological term and its abbreviated form. English sentences or segments inserted within a Chinese sentence for annotation, supplementation, or explanation should be enclosed in Chinese full-width parentheses.
[^note3]: Collapsible blocks: See [Collapsible Blocks](https://squidfunk.github.io/mkdocs-material/reference/admonitions/#collapsible-blocks). Sometimes we also refer to this syntax as "Details syntax" because its functionality is identical to the [`<details>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details) in HTML.
[^note4]: Moved to [How to Contribute](./htc.md).
[^note5]: This guideline was written into the [Prerequisites for Editing](../edit-landing.md) and published as an announcement, rather than being written into this document.
[^note6]: Content tabs: See [Content tabs](https://squidfunk.github.io/mkdocs-material/reference/content-tabs).

[^ref1]: [cstdio stdio.h namespace](https://stackoverflow.com/questions/10460250/cstdio-stdio-h-namespace)
[^ref2]: [CCF Announcement on Resuming the NOIP Competition - China Computer Federation](https://www.ccf.org.cn/c/2020-01-21/694716.shtml) (in Chinese)
[^ref3]: [Why isn't my formula displaying correctly in the table of contents? It seems doubled](faq.md) (in Chinese)
[^ref4]: [SVG | MDN](https://developer.mozilla.org/zh-CN/docs/Web/SVG)
[^webarchive]: [Save Page in Internet Archive](https://web.archive.org/save/)
[^apng]: [APNG](https://en.wikipedia.org/wiki/APNG)
[^intro-apng]: [OI-wiki/OI-wiki#3422](https://github.com/OI-wiki/OI-wiki/issues/3422)
