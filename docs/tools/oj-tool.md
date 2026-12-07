This page introduces some OJ tools.

## cf-tool

cf-tool is a cross-platform (supporting Windows, Linux, and macOS) command-line interface tool for Codeforces that supports many common operations.

The source code is hosted at [xalanq/cf-tool](https://github.com/xalanq/cf-tool).

![cf-tool Usage Screenshot 1](./images/oj-tool-1.jpg)

![cf-tool Usage Screenshot 2](./images/oj-tool-2.jpg)

### Features

-   Supports all programming languages on Codeforces.
-   Supports Contests and Gym.
-   Submits code.
-   Dynamically refreshes submission status.
-   Fetches problem samples.
-   Compiles and tests samples locally.
-   Fetches all code for a specific user.
-   Generates code from a specified template (including timestamps, author information, etc.).
-   Lists overall information for all problems in a contest.
-   Opens problem pages, standings, submission pages, etc., in the default web browser.
-   Colorful command-line interface.

### Download

Visit [cf-tool/releases](https://github.com/xalanq/cf-tool/releases) to download the latest version.

Subsequent updates can be obtained directly using the `upgrade` command.

### Usage

After placing the downloaded executable `cf` (or `cf.exe`) in an appropriate location (see the second item in the FAQ), open your command line and use the `cf config` command to configure your username, password, and code templates.

### Example Usage

The following is a simple simulation of a contest workflow.

`cf race 1136`

Start participating in contest 1136! The ID 1136 can be obtained from the contest link; for example, the contest link in this example is <https://codeforces.com/contest/1136>.

If the contest has not yet started, the command will display a countdown. Once the contest has started or the countdown finishes, the tool will automatically open all problem pages for the contest in your default browser and fetch the samples locally.

`cd 1136/a`

Enter the directory for problem A; this directory will contain the samples for that problem.

`cf gen`

Generate a code file using the default template; let's assume it is `a.cpp` here.

`vim a.cpp`

Write your code using Vim (or any other editor or IDE).

`cf test`

Compile and test the samples.

`cf submit`

Submit your code.

`cf list`

View information for each problem in the current contest.

`cf stand`

Open the standings in your browser to view rankings.

### FAQ

1.  I double-clicked the program, but nothing happened.

    cf-tool is a command-line interface tool; you should run it from a terminal.

2.  I cannot use the `cf` command.

    You should place the `cf` program in a directory that has been added to your system's PATH environment variable (e.g., `/usr/bin/` on Linux).

    If you are unsure, please search for "how to add to PATH".

3.  How do I add new test data?

    Create two additional test data files: `inK.txt` and `ansK.txt` (where K is a string containing 0-9).

4.  How do I enable tab completion in the terminal?

    Use the tool [Infinidat/infi.docopt_completion](https://github.com/Infinidat/infi.docopt_completion).

    Note: If a new version is released (especially if new commands are added), you should re-run `docopt-completion cf`.

## Codeforces Visualizer

Official website: [Codeforces Visualizer](https://cfviz.netlify.app)

Source code is hosted at [sjsakib/cfviz](https://github.com/sjsakib/cfviz/).

This website has three main functions:

-   Visualizing various information about a user using cool charts (e.g., difficulty distribution of solved problems).
-   Comparing two users.
-   Calculating rating predictions for a contest.

## Competitive Companion

This tool is a browser extension used to parse test data from web pages. It supports almost all mainstream OJ platforms (such as Codeforces and AtCoder). Using this plugin eliminates the need to manually copy test data.

Source code is hosted at [jmerle/competitive-companion](https://github.com/jmerle/competitive-companion).

Usage:

-   Install the extension on Google Chrome or Firefox. The tool will send the parsed test data in JSON format to a specified port.
-   Install any tool locally that can listen to and read data from that port; you can refer to the [examples provided by the official repository](https://github.com/jmerle/competitive-companion-example).

Image demonstration:

![oj-tool Screenshot](images/oj-tool-3.apng)

Demonstration performed using [zqxyz73](https://github.com/zqxyz73)'s [bytetools](https://github.com/zqxyz73/bytetools).

## ac-predictor

ac-predictor is a plugin that allows you to know your rating change for an AtCoder contest before the official update.

This tool is a Tampermonkey script, so you first need to install [Tampermonkey](https://www.tampermonkey.net/).

Once installed, visit [greasyfork](https://greasyfork.org/zh-CN/scripts/369954-ac-predictor) and click install.

After installation, the contest standings page will display the predicted rating change for each user.

There is a version localized into Chinese by [GoodCoder666](https://github.com/GoodCoder666); click [here](https://greasyfork.org/zh-CN/scripts/458528-ac-predictor-cn) to install it.
