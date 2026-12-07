author: ouuan, NachtgeistW

This page briefly introduces Polygon, a multi-user collaborative problem-setting platform.

## Overview

### What is Polygon

Website: [Index Page - Polygon](https://polygon.codeforces.com)

Polygon is a feature-rich, multi-user collaborative problem-setting platform. Its official description is "Polygon is a platform for creating programming contest problems."

Using Polygon is mandatory when setting problems for Codeforces (CF). When setting problems elsewhere, especially for collaborative team efforts, Polygon is also an excellent choice.

### Advantages

-   It features a version control system, preventing chaos when collaborating and eliminating the need to manually pass files back and forth.

-   The problem-setting system is comprehensive, seamlessly integrating validators, generators, checkers, and solutions, with outputs generated automatically.

-   You can assign tags to solutions. Warnings will be issued if incorrect solutions get AC or correct solutions get non-AC, making it easy to weed out incorrect solutions one by one.

-   Stress testing is convenient, and the generated test cases can be added directly to the problem data.

-   Issues can be tracked via an issue tracker rather than getting lost in a flood of chat messages without ever being fixed.

-   It prepares you for future problem-setting on Codeforces.

-   ...

## Problem List

The problem list displays basic information about problems, such as statements, editorial writing status, test data generation status, as well as the settings for `std`, validators, and checkers.

You can double-click the "Name" column in the problem list to add a note—for instance, reminders to yourself (such as "need to add more tests" or "need to write tutorial"), or the intended score distribution for the problem. You can fill this in freely according to your needs, or leave it blank.

In the "Rev." column, the "x/y" format represents the current problem version `x` and the package version `y`. If they differ, `y` will be displayed in red.

In the "Edit session" column, "Start" indicates that your account has not yet viewed this problem, while "Continue (x) Discard" indicates that your account is at version `x` of this problem. Clicking "Start" or "Continue (x)" will enter the problem management interface, whereas clicking "Discard" will **irreversibly** undo all your changes and return the problem to an unviewed state.

If there are uncommitted changes for a problem under your account, the entire row for that problem in the problem list will turn red.

## Problem Management

Most of Polygon's features require no special learning; as long as you can read English, you can basically use it out of the box.

???+ warning "Warning"
    Problem statements do not support Markdown and must be written in TeX.

-   Invocation is used to test solutions.

-   Stress is used for stress testing.

-   Data in Tests is generated using generators, which are uploaded in Files.

### General Info

On this page, you can set the time limit, memory limit, problem type, problem tags, and associated contests.

At the very bottom of the page, "statement sketch" and "tutorial sketch" allow you to edit **drafts** of the statement and tutorial. Note that these sketches will not appear in the official problem statement or tutorial.

### Statement

This page is used to write problem statements and editorials. You can also review the statement, validator, and checker via the "Review" button, which is typically used for auditing.

Both problem statements and tutorials must use TeX syntax and do not support Markdown. For example, you must use `\textbf{text}` instead of `**text**`. However, Polygon actually supports only a very small subset of TeX, which you can experiment with to see what works.

You can view the rendered statement via the "In HTML" link at the top, and the rendered tutorial via "Tutorial in HTML".

If you need to include images in the problem statement, you must first upload them under "Statement Resource Files" at the bottom, and then include `\includegraphics{filename.png}` in the statement.

### Files

"Source Files" are used to store code **other than solutions**, such as validators, checkers, generators, and interactors (in the case of IO-style interactive problems).

If these code files need to include other files, such as [Tree-Generator](https://github.com/ouuan/Tree-Generator), they must be placed in "Resource Files".

For grader-style interaction, refer to the [official tutorial](https://codeforces.com/blog/entry/66916).

### Checker

`testlib.h` provides several built-in checkers, which have brief descriptions in the selection dropdown. You can also select one and click "View source" to examine the source code.

If you need to write a custom checker, please refer to the [Checker Tutorial](./testlib/checker.md).

Under "Checker tests" at the bottom, you can add several sets of outputs and their corresponding expected verdict by clicking "Add test", and then click "Run tests" to verify whether the checker returns the correct evaluation result.

### Interactor

Required only for IO-style interactive problems; please refer to the [Interactor Tutorial](./testlib/interactor.md).

### Validator

Validators are used to check data validity. For writing instructions, please refer to the [Validator Tutorial](./testlib/validator.md).

"Validator tests" at the bottom are similar to "Checker tests", requiring you to provide inputs and expected validity outcomes to test the validator.

### Tests

This page is used to manage test data.

On Polygon, the recommended approach is to use a small number of [generators](./testlib/generator.md) **with command-line arguments** to generate data, rather than writing a plethora of generators or modifying the generator every time a new test case is generated. Furthermore, you only need to generate the input files; the outputs will be generated automatically.

A "Testset" represents a test set. If you are setting problems for CF, you must manually add a test set named "pretests", and "pretests" must be a subset of "tests".

"Add Test" is used to manually add a single test case, typically for manually entered samples or small test data. Although data can be uploaded via files, this is **strongly discouraged**; data should either be entered manually or generated using a generator with specific parameters.

If "Use in statements" is checked, this test case will become a sample test case and automatically be added to the problem statement. If you need the statement to display custom input/output content that differs from the actual sample (commonly used in interactive problems), you can click "If you want to specify custom content of input or output data for statements click here" and enter the desired input and output to be shown in the statement.

The bottom section of the Tests page is used to enter scripts for generating data, such as `generator-name [params] > test-index`. You can also use `generator-name [params] > $` so that you don't have to manually specify test case indices.

You can refer to the [Polygon-provided tutorial](https://polygon.codeforces.com/docs/freemarker-manual) to use Freemarker for batch-generating scripts.

"Preview Tests" allows you to preview the generated data.

### Stresses

This page is used for stress testing.

Click "Add Stress" to add a stress test. The "Script pattern" is a script used to generate data, where syntax like `[10..100]` can be used to represent a random selection within a range.

You can then run the stress test. If a crash or mismatch occurs, it will display "Crashed", and you can add that test case directly to Tests with a single click.

### Solution Files

This page is used to store solution code, which can be either correct solutions (std) or incorrect solutions. Uploading incorrect solutions allows you to conveniently weed them out and serves as a reminder of solutions that need to be failed.

### Invocations

This page is used to run solutions.

Select the code and test cases to run them. You can then click into them ("View") in the list to check detailed information.

The evaluation status "FL" indicates a failure during testing, usually because the data failed validation or the validator/checker/interactor encountered a Runtime Error (RE). "RJ" (Rejected) occurs in two scenarios: either an "FL" occurred, or the code failed on the very first test case.

If the execution time falls between half and double the time limit, it will be highlighted in yellow.

If any variables in the test data fail to reach their minimum or maximum values, a warning will be displayed at the bottom.

### Issues

A place to submit and track issues.

### Packages

A package contains all information about a problem and serves as the basis for evaluation during CF contests (for example, if a bug needs to be fixed mid-contest, updating the package is required for the changes to take effect on CF). At other times, it can be used for exporting.

"Verify" tests that all solutions conform to their assigned tags (AC, WA, TLE), that the checker passes all checker tests, and that the validator passes all validator tests.

### Manage access

Manages permissions for the problem.

### Sidebar

The first section displays basic information. If any aspect violates conventions (such as tests not containing pretests or having duplicate test cases), it will be highlighted in yellow, and hovering over it will display specific details.

"View changes" allows you to view the modification history. Note that "switch" cannot be used to revert to a specific historical version; it only allows you to make non-conflicting modifications based on that version, which is generally meaningless, making `switch` effectively read-only.

"Update Working Copy" fetches updates (from others).

"Commit Changes" submits your updates.

During a commit, any rule violations or warnings will be listed.

## Contest Management

If you are hosting an entire contest, you can create one via "New Contest" to manage problems more conveniently.

The "Add problems?" button in the top right of the problem list on the contest management page allows you to add an existing problem to the contest.

"New problem" in the sidebar creates a new problem and adds it to the contest.

"Manage problem access" at the top allows you to view permissions for each problem, while "Manage developers list" below manages users with access to the contest. Creating a problem via "New problem" or adding a new developer automatically grants the appropriate permissions, but problems added via "Add problems?" will not automatically grant permissions to existing developers.

The sidebar also allows you to preview all problem statements, all editorials, all validators and checkers, download the package for the entire contest, and renumber problems.

## Conflict Resolution

When collaborating on problem-setting via Polygon, if the version of the problem you are currently modifying differs from the remote version, and the modified files cannot be automatically merged when fetching the latest version from remote or submitting updates, a conflict ("Conflicted") will occur.

Once a conflict happens, Polygon will provide a "Resolve conflicts" option under the conflicted problem's settings, allowing users to resolve file conflicts there.
