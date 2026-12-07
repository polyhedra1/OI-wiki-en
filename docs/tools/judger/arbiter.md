author: Ir1d, HeRaNO, NachtgeistW, i-Yirannn, bear-good, ranwen, CoelacanthusHex, billchenchina, Tiger3018, Xeonacid, Cryflmind

## Arbiter

**Arbiter** is an evaluation tool developed by Beihang University for NOI Linux, and has been widely used for evaluations in various NOI-series programming contests. According to Kaifeng Lü's lecture "Next-Generation Evaluation Systems" at the 2016 Winter Camp, Arbiter was developed by a team at Beihang University (GAIT) led by Professor Baolin Yin.

After NOI Linux was updated to version 2.0, Arbiter was also recompiled using Qt 5.12.8 and released as Arbiter 2.0. Since subsequent evaluation environments all use NOI Linux 2.0, the version of Arbiter introduced below refers to Arbiter 2.0 bundled with NOI Linux 2.0.

This evaluation software can only be found under NOI Linux. The binary file is located at `/usr/local/arbiter/local/arbiter_local`.

### Usage

#### Configuring the Program

Configure the contestant source code directory and the contestant roster. Create the contestant folders following the NOIP format:

```text
players/
| -- day1
|    | -- <contestant_1's ID>
|    |     | -- <problem_1>
|    |     |   `-- <problem_1>.c/cpp/pas
|    |     | -- <problem_2>
|    |     |   `-- <problem_2>.c/cpp/pas
|    |     | ...
|    |     | -- <problem_x>
|    |        `-- <problem_x>.c/cpp/pas
|    | -- <contestant_2's ID>
|    |     | -- <problem_1>
|    |     ...
|    ...
| -- day2
|    | -- <contestant_1's ID>
|    |     | -- <problem_1>
|    |     |   `-- <problem_1>.c/cpp/pas
|    |     | -- <problem_2>
|    |     |   `-- <problem_2>.c/cpp/pas
|    |     | ...
|    |     | -- <problem_x>
|    |        `-- <problem_x>.c/cpp/pas
|    | -- <contestant_2's ID>
|    |     | -- <problem_1>
|    |     ...
|    ...
...
```

Here, `<x>` in `day<x>` is the session number, `<contestant_x's ID>` refers to the contestant ID in the format `<province>-<id>`, such as `HL-001`, `JL-125`, etc.; `<problem_x>` refers to the problem name. During self-testing, you can use a combination of letters, hyphens (`-`), and numbers as the contestant ID.

The contestant roster format is as follows:

```text
<contestant_1's ID>,<contestant_1's name>
<contestant_2's ID>,<contestant_2's name>
...
```

Here, `<contestant_x's name>` represents the contestant's name. Save this file as a plain text file or a CSV file using `UTF-8` encoding.

The contestant roster can also be added manually after launching Arbiter.

Next, configure the test data. The naming format for each group of data is as follows:

```text
<problem_x><y>.in <problem_x><y>.ans
```

Here, `<y>` is the test case number, starting from 1. By default, the test data suffix is `.ans`, and the contestant output suffix is `.out`; they cannot be confused.

If you need to change previously generated `.out` files to `.ans` format, in NOI Linux 2.0 you can use the `rename` command for batch modification, while in Windows you can use the `ren` command for batch modification. We will introduce the usage of these commands later.

You do not need to place each problem's test data inside the individual problem folders; you just need to place them together.

Then start configuring the evaluation folder.

Click "Show Applications" in the lower-left corner -> "All" -> "Arbiter_local" to launch Arbiter.

![Arbiter\_Home](./images/arbiter_home.png)

Click **OPEN** to open an already established contest, then select the `setup.cfg` file under the corresponding contest folder; click **NEW** to create a new contest, and set its name and contest directory. Note that you need to create a new folder **in your home directory** and select it as the contest directory; if you create the contest directory on the desktop, evaluation will fail. This issue is very likely caused by Chinese characters not being allowed in the contest folder path.

![add\_problem](./images/arbiter_addproblem.png)

In the exam outline on the left, right-click and select "Add Exam", then right-click on the exam tag and select "Add Problem" to create the problems.

Click the downward arrow to the left of the exam to expand all items, click the problem tag, change the problem name to the English name of the problem, and modify the problem's time limit, space limit, and comparison method. It is strongly discouraged to use "Full Direct Comparison", as it is very unfriendly to data created on Windows. You can choose a comparator based on the problem, but note that a comparator must be selected; otherwise, the evaluation result will be `No Score.`

![problem\_list](./images/arbiter_problem.png)

Click "File" -> "Save". This step cannot be skipped, otherwise the program will not generate the problem configuration files. Note that every modification to the problem configuration must be saved.

At this point, open the exam folder, and you will find the following contents:

```text
<name>/
| -- data
| -- evaldata
| -- filter
| -- final
| -- players
| -- result
| -- tmp
`-- day1.info
`-- player.info
`-- setup.cfg
`-- task1_1.info
`-- task1_2.info
`-- team.info
```

The `filter` folder contains some comparators; the `result` folder stores the contestants' evaluation results; the `tmp` folder is the cache folder during evaluation. Among them, `day<x>.info` is the session configuration file, where `<x>` is the session number; `task<x>_<y>.info` is the problem configuration file, where `<x>` is the session number and `<y>` is the problem index.

Place the prepared contestant source code folders under the `players/` directory. Note that the outermost layer should create the corresponding `day<x>` folders according to the exam days. Place all test data (not inside folders) in `evaldata`. If you use a custom checker, you need to place the custom checker in `filter`.

#### Formal Evaluation

Click on the "Problem Evaluation" tab, and the following page will appear:

![Pretest](./images/arbiter_pretest.png)

If the contestant roster has already been created, click "Import Roster" on the right to import it. If there are very few participants, you can choose "Add Contestant" on the right to import them manually.

The page after importing is shown in the figure below.

![Test](./images/arbiter_test.png)

The ID in the example is `HL-001`, and the program will automatically recognize the "Affiliation" column. If it is not a standard NOIP format ID, it cannot be recognized.

Change the evaluation session from session 0 to session 1 (or another session). Then select "Select All" on the right (or select specific contestants), choose "Evaluate Selected Contestants" below, select the problems to evaluate (or all problems), and finally wait for the evaluation to finish.

Detailed test point information needs to be viewed in the `result` folder. Inside this folder, there will be a result folder for each contestant, and the result file has the suffix `.result`, which can be viewed using a plain text viewer. If you encounter the error `No score file.`, you can check whether the `/tmp/_eval.score` file was generated during evaluation.

### Writing Custom Checkers

By decompiling other checkers, we can know that the command to run a custom checker is `<problem>_e <in> <out> <ans>`. The last three parameters represent the input, the contestant's output, and the answer file, respectively. The final scoring result must be written into the `/tmp/_eval.score` file, where the first line is the evaluation message and the second line is the score, out of 10 points for a full score.

After compilation, the name of the custom checker must be `<problem>_e`, where `<problem>` is the problem name. Select the custom checker when configuring the problem, and then choose the required custom checker.

In the problem configuration section under problem management, change the submission method from source code to answer file, and then select the custom checker to test answer-submission problems.

### Precautions

Confirmed matters needing attention:

-   You need to remember to save the contest promptly, otherwise the application may crash during operations. To ensure it does not crash, you can try saving the contest multiple times, or save it every time you make a modification.
-   Do not click on the score statistics above before any evaluation has been performed, otherwise it will cause Arbiter to crash immediately.
-   Due to Linux runtime stack limits, if you want to enable an infinite stack, you should first type `ulimit -s unlimited` in the terminal before executing `arbiter_local` to open the evaluator; otherwise, you may encounter `Exceeding memory limit` issues.
-   For formal evaluation, all problems need to have consistent space limits during problem preparation. During evaluation, replace `unlimited` in the command with the problem space limit in KiB (e.g., if the problem space limit is 512 MiB, the command should be `ulimit -s $((512 * 1024))` ). The main cause of this problem is that launching Arbiter directly makes its parent process GNOME, and the child process inherits the stack space limit of the parent process.
-   It is not recommended for the software's working directory to contain spaces. If it contains spaces, it is very likely that all default comparators cannot be copied into the `filter` directory when creating the contest (i.e., the `filter` directory remains empty). If you perform an evaluation under this condition, all scores will be 0, and the generated result file will show a `Compile Failed.` prompt.
-   When viewing code, the prompt "Answer file not found" actually means that the contestant's source code was not found.

Doubtful matters:

-   Prone to freezing, such as moving the mouse during heavy evaluations leading to a freeze.
-   Random crashes (partly due to not saving the contest in time).
-   There is a probability that modifying the comparison method fails to apply, meaning the modified comparison method is not actually used.
-   Permission issues need attention during configuration, but permissions will not be an issue if the same user creates the contest, copies data, and runs evaluations.

### Vulnerabilities

Due to long-term lack of maintenance, the system has some vulnerabilities, such as allowing the use of `#pragma G++ optimize("O2")` and `__attribute__((__optimize__("-O2")))`, etc. You can use [gcc-plugins-for-oi](https://github.com/xdu-icpc/gcc-plugins-for-oi) to detect these commands during compilation.

### Evaluation

Arbiter 1.0.2 has not received any substantial updates since its development was completed, resulting in a very poor evaluation experience and a UI detached from modern aesthetics. In NOI Linux 1.4.1, it became an object of wild complaints from contestants and coaches, alongside the GUIDE editor bundled with NOI Linux. In NOI Linux 2.0, apart from removing the source code for comparators and recompiling the entire software using Qt 5, there have been no significant changes, and some stability issues remain unresolved.

??? note "Appendix: Usage of the `ren` and `rename` Commands"
    The Windows operating system comes with a built-in command for renaming files: `ren`.
    
    The command syntax is as follows:
    
    ```shell
    ren [<drive>:][<path>]<filename1> <filename2>
    ```
    
    If we need to modify all files in the current working directory, such as changing all `.out` files to `.ans` files, we can execute the following command:
    
    ```shell
    ren *.out *.ans
    ```
    
    If you are making such modifications in the NOI Linux 2.0 environment, the most convenient tool currently seems to be the `rename` command, but it is not built into the NOI Linux 2.0 environment by default, so you need to install it first:
    
    ```shell
    sudo apt install rename
    ```
    
    Note: If execution prompts `E: Unable to locate package package_name`, you need to run this command first: `sudo apt-get update`
    
    Once the installation is complete, you can use the `rename` command normally. The `rename` command functions similarly to direct text replacement. Its command syntax under the NOI Linux 2.0 environment is as follows:
    
    ```shell
    rename 's/<old_text>/<new_text>/' <filename>
    ```
    
    Here, `<filename>` can use wildcards like `*`, or specify a certain category of files (such as `*.out`).
    
    Please note that there is a `/` at the end of the quotes. If you omit one `/`, the `rename` command will report an error: `Substitution replacement not terminated at (user-supplied code)`.
    
    At this point, if we need to modify all files in the current working directory, such as changing all `.out` files to `.ans` files, we can write it like this:
    
    ```shell
    rename 's/\.out/\.ans/' *
    ```
    
    Here, `\.` represents escaping the `.` character.
    
    (Friendly Tip: If you omit `\.`, suppose you have a file named `outtest.out`, after executing this command, the file will be renamed to `anstest.out`!)
    
    Similarly, if you need to uniformly modify all files named `atmost<x>.ans` (where `<x>` represents the test point ID) and change them all to `test<x>.ans`, you can write it like this:
    
    ```shell
    rename 's/atmost/test/' *.ans
    ```
