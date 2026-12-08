???+ note "Note"
    This page focuses on Git, a version control system. For content related to GitHub, please refer to [GitHub Help](https://docs.github.com/en) and [How to Contribute - OI Wiki](../intro/htc.md).

Git is one of the most widely used version control systems. **OI Wiki** also uses Git as its version control system.

## Installation

See [Git - Downloads](https://git-scm.com/downloads).

## Configuration

Git categorizes configuration files into different levels based on their scope. There are two commonly used levels[^note1]:

1. The global configuration file, which applies to the current user. This file is queried whenever the user operates on any repository on the system.
2. The local configuration file, which applies to the current repository.

When multiple configuration files set the same option, local settings automatically override global settings. Therefore, if you need to apply specific settings to a particular repository, you only need to change the settings within that repository, which will not affect the global configuration.

Modifying configuration files requires the `git config` command.

### Setting User Information

After installing Git, the first thing to do is set your username and email address. This information is used in every commit.

```console
$ git config --global user.name "OI Wiki"
$ git config --global user.email oi-wiki@example.com
```

???+ note "Note"
    The username and email provided here are for demonstration purposes only. Please remember to replace them with your own information when configuring based on this page.

The `--global` flag here indicates that you are modifying the global configuration, meaning the settings will be valid for all repositories under the current user. If the `--global` option is omitted, the configuration file for the current repository will be modified by default.

If you want to modify specific settings for a particular repository, simply execute the command without `--global` inside that repository.

### Configuring the Editor

```console
$ git config --global core.editor emacs
```

Executing the command above changes the editor to [Emacs](./editor/emacs.md).

On Windows, the default editor for Git can be selected during installation (see above). If you wish to change it later, enter the command above in Git Bash, replacing the editor name with the absolute path to your preferred editor, and run it.

### Displaying Configuration

You can list all currently set configuration parameters using `git config -l`. Use `git config --global -l` to list all global configurations.

## Repository Operations Basics

### Creating a New Git Repository

Creating a new Git repository is very simple; just enter the following command in the folder where you want to create the repository:

```console
$ git init
```

Git will create a `.git` folder in the current directory, and the repository is now set up.

If you want to clone a repository to your computer (e.g., copying the **OI Wiki** code to your local machine for editing), use the `git clone` command.

```console
$ git clone https://github.com/OI-wiki/OI-wiki
```

???+ note "Remote Repository Links"
    The repository link provided here is an HTTP(S) link, meaning we are using the HTTP(S) method to connect to the remote repository.
    
    In fact, there are multiple ways to connect to remote repositories. SSH is more convenient and secure; we will briefly introduce its usage in the "Managing Remote Repositories" section.

The contents of the cloned repository will be stored in a new folder with the same name as the repository in the current directory. In this example, a new folder named `OI-wiki` will appear in the current directory.

### Tracking Files

After modifying files in a repository, you need to include these changes in version control.

Use the `git status` command to view the status of files in the current repository.

For example, after adding a new `README.md` file in an empty repository, the effect of executing the `git status` command is as follows:

<!-- scripts.linter.preprocess.fix_details off -->

```console
$ git status
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)

        README.md

nothing added to commit but untracked files present (use "git add" to track)
```

<!-- scripts.linter.preprocess.fix_details on -->

"Untracked files" refers to files that Git has not yet included in version tracking. If a file is not tracked, changes to it will not be recorded by Git.

Executing the `git add <file>` command adds the specified file to version tracking.

<!-- scripts.linter.preprocess.fix_details off -->

```console
$ git add README.md # Stage this file for version tracking
$ git status
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)

        new file:   README.md
```

<!-- scripts.linter.preprocess.fix_details on -->

At this point, `README.md` is included in version tracking and placed in the staging area. Next, you just need to execute the `git commit` command to commit these changes.

But before that, let's make a small change to `README.md`.

<!-- scripts.linter.preprocess.fix_details off -->

```console
$ vim README.md # Make some edits
$ git status
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)

        new file:   README.md

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore -- <file>..." to discard changes in working directory)

        modified:   README.md
```

<!-- scripts.linter.preprocess.fix_details on -->

You will find that `README.md` is in both the staging area and the non-staging area. In fact, the staging status applies to changes, not files. Therefore, the previous change to `README.md` has been included in the staging area, while the subsequent change has not. If you execute the `git commit` command at this time, only the changes in the staging area will be committed, while the changes in the non-staging area will not.

Git provides a hint: executing `git add README.md` will move the changes from the non-staging area into the staging area.

???+ note "Staging All Changes at Once"
    The `git add` command moves changes for specified files into the staging area.
    
    In most cases, users prefer to move all changes into the staging area at once. In this case, you can use the `git add -A` command. This command moves all changes (including untracked files, but excluding ignored files) into the staging area.
    
    If you only want to update files that are already tracked and do not want to add untracked files to the staging area, you can use `git add -u`.

???+ note "Ignoring Files"
    Sometimes we do not want to include certain files (such as executable files) in version tracking. In this case, you can create a `.gitignore` file in the root directory of the repository and list the files you want to ignore. Git will not include these files in version tracking.
    
    For example, `*.exe` will automatically ignore all files with the `.exe` extension in the repository.

Now, add the non-staged files to the staging area and commit all changes together.

```console
$ git add README.md
$ git commit # Opens an editor for you to write the commit message
[master (root-commit) f992763] initial commit
 1 file changed, 2 insertions(+)
 create mode 100644 README.md
```

Now, focus on the information for this commit.

`master` indicates that you are currently on the `master` branch (branching will be discussed in detail later), `f992763` represents the first few digits of the SHA-1 checksum for this commit, and the rest is the commit message.

Pay special attention to the SHA-1 checksum; each checksum corresponds to a snapshot of the repository at a specific moment. Using this feature, we can access snapshots of the repository from historical moments and make changes based on them.

The next two lines detail the file changes involved in this update.

Additionally, the following parameters can simplify commits:

- `-a`: Automatically stages changes to all tracked files before committing. Note that untracked files (newly created files) will not be automatically added to the staging area and must be added manually using the `git add` command.
- `-m`: This parameter is followed by the commit message, indicating that the changes are committed with that message. For example, `git commit -m "fix: typo"` will create a commit with the title "fix: typo".

[^note1]: There is also a system-level configuration file, but it is rarely used in personal development.

### Viewing Commit History

You can use the `git log` command to view the commit history of a repository.

You can see that the commit history records the SHA-1 checksum for each commit, the author, the commit time, and the commit message.

```console
$ git log
commit ae9dd3768a405b348bc6170c7acb8b6cb5fe333e (HEAD -> master)
Author: OI Wiki <oi-wiki@example.com>
Date:   Sun Sep 13 00:30:18 2020 +0800

    feat: update README.md

commit f99276362a3c260d439364c505a7a06859f34bf9
Author: OI Wiki <oi-wiki@example.com>
Date:   Sun Sep 13 00:06:07 2020 +0800

    initial commit
```

## Branch Management

Why is branch management necessary in version control? There are two main reasons:

1. Directly modifying the main branch not only makes the history messy but can also lead to dangerous consequences.
2. Branches allow us to focus on our current work. If we need to complete two different tasks, we can simply create two branches, and the work in these two branches will not interfere with each other.

In Git, simply put, a branch is a pointer to a specific snapshot. Every time you commit, Git creates a snapshot of the current state and moves the pointer of the current branch to that snapshot.

There is also a `HEAD` pointer, which points to the branch you are currently on.

In short, switching branches means changing the `HEAD` pointer to point to another branch. During this process, Git automatically updates the files so that the state of the repository matches the snapshot pointed to by the target branch.

### Creating Branches

You can use the `git branch` command to create a branch, the `git switch` command to switch branches, and the `git switch -c` command to create a new branch and switch to it immediately.

```console
$ git switch -c dev # Create a new branch named dev and switch to it
Switched to branch 'dev'
$ git branch # List all branches
  master
* dev
```

The asterisk before `dev` indicates that the current branch of the repository is `dev`. Subsequent changes to this repository will be recorded on this branch.

Try creating a new file `aplusb.cpp`.

```console
$ vim aplusb.cpp
$ git add aplusb.cpp
$ git commit -m "feat: add A+B Problem code"
[dev 5da093b] feat: add A+B Problem code
 1 file changed, 7 insertions(+)
 create mode 100644 aplusb.cpp
```

Now switch back to the `master` branch. At this point, `aplusb.cpp` is no longer in the folder, and everything has returned to the state it was in when the `dev` branch was first created. You can now continue other work on the `master` branch.

```console
$ git switch master
Switched to branch 'master'
$ vim README.md # Make minor edits to README
$ git commit -a -m "feat: update README.md"
[master 5ca15f0] feat: update README.md
 1 file changed, 1 insertion(+), 1 deletion(-)
```

The following diagram explains the operation process just described.

![](./images/git1.svg)

The `master` branch is highlighted in red, indicating that after these operations, it is the current branch (i.e., the location pointed to by `HEAD`).

- Initially, `master` points to the snapshot `ae9dd37`.
- Next, a new `dev` branch was created at the location of `master`; the branch initially pointed to the same location as `master`.
- Some changes were made on the `dev` branch (creating `aplusb.cpp`), and a commit was performed. After this commit, the `dev` branch points to the snapshot `5da093b`.
- After switching back to the `master` branch, because `master` still points to `ae9dd37` and `aplusb.cpp` had not been created yet, the file does not exist in the repository.
- Next, changes were made on the `master` branch (updating `README.md`), and a commit was performed. The `master` branch now points to the snapshot `5ca15f0`.

### Merging Branches

When the work on a branch is complete, you can merge those changes into another branch.

Continuing with the example above, the work on the `dev` branch is finished. You can use the `git merge` command to merge this branch into the current branch (`master`):

```console
$ git merge dev
Merge made by the 'recursive' strategy.
 aplusb.cpp | 7 +++++++
 1 file changed, 7 insertions(+)
 create mode 100644 aplusb.cpp
```

![](./images/git2.svg)

How exactly is this merge performed?

Before the merge, `master` points to `5ca15f0` and `dev` points to `5da093b`. These two states are not on the same chain.

Git finds the lowest common ancestor of these two states (which is `ae9dd37` in the diagram above) and merges these three snapshots. The result of merging the three snapshots is created as a new snapshot, and the current branch is pointed to this new snapshot.

The merge process itself is also a commit, but unlike a regular commit, a merge commit has more than one parent commit; it is the result of merging multiple commit states.

After the merge is complete, the `dev` branch has fulfilled its purpose. You can then use the following command to delete the `dev` branch:

```console
$ git branch -d dev # For unmerged branches, use -D to force delete
```

However, the merge process is not always smooth. In some cases, merge conflicts may occur, which will be discussed next.

### Resolving Merge Conflicts

If different changes are made to the same part of the same file in two branches, Git cannot automatically merge them, resulting in a merge conflict.

Continuing with the previous example, suppose that after merging, you create a new branch `readme-refactor` based on the `master` branch, intending to rewrite the README file. Due to an oversight, you modify the README file in both the `readme-refactor` and `master` branches.

Initially, the README file looks like this:

```markdown
# This is a test repo.

This repo includes some c++ codes.
```

The README file on the `readme-refactor` branch looks like this:

```markdown
# Code Library

This repo includes some c++ codes.
```

The README file on the `master` branch looks like this:

```markdown
# This is a code library.

This repo includes some c++ codes.
```

At this point, running the `git merge readme-refactor` command will cause Git to report a merge conflict.

Run the `git status` command to see which files caused the conflict.

<!-- scripts.linter.preprocess.fix_details off -->

```console
$ git status
On branch master
You have unmerged paths.
  (fix conflicts and run "git commit")

Unmerged paths:
  (use "git add <file>..." to mark resolution)

    both modified:      README.md

no changes added to commit (use "git add" and/or "git commit -a")
```

<!-- scripts.linter.preprocess.fix_details on -->

How do you resolve the conflict? For each file that has a merge conflict, Git adds standard conflict resolution markers to the file. For example, in the `README.md` file from this example, it looks like this when opened:

```markdown
<<<<<< HEAD
# This is a code library.
======
# Code Library
>>>>>> readme-refactor

This repo includes some c++ codes.
```

`======` acts as a separator between the contents of the two branches. The part between the `<<<<<< HEAD` marker and `======` is the content from the `HEAD` pointer (`master` branch), while the part between `======` and the `>>>>>> readme-refactor` marker is the content from the `readme-refactor` branch.

Edit the text to resolve the conflict, remove these conflict markers, save the file, add the files to the staging area, and commit to resolve the merge conflict.

```console
$ git add README.md # Stage the resolved conflict file
$ git commit
[master fe92c6b] Merge branch readme-refactor into master
```

### Other Merging Methods

By default, Git uses the Merge method to combine two branches. When using this method to merge branch B into branch A, all commits from branch B are incorporated into the commit history of branch A.

In addition to this, Git provides two other ways to merge branches: Squash and Rebase.

#### Squash

When using the Squash method to merge branch B into branch A, all changes on branch B are combined into a single commit and added to branch A.

You can merge branches using the Squash method by adding the `--squash` parameter to `git merge`.

```console
$ git merge <branch> --squash
```

Note that after executing the command above, Git only stages all changes from branch B into the buffer of branch A; you still need to execute a `git commit` command to complete the merge.

Using the Squash method can simplify the commit history, but it loses the information of individual commits (committer, specific changes, etc.), leaving only the information of the merged whole (the committers of each individual commit will be listed in the commit message in the form of "Co-authored-by"). However, if you perform a "Squash and Merge" on GitHub, the original information can still be viewed within the Pull Request.

#### Rebase

When using the Rebase method to merge branch B into branch A, every commit on branch B is added to branch A individually, rather than creating a merge commit to join the contents of the two branches as the Merge method does[^note2].

First, switch to branch B, then rebase branch B onto branch A:

```console
$ git checkout B
$ git rebase A
```

Now switch back to branch A and execute the `git merge` command to complete the work of merging the contents of branch B into branch A.

```console
$ git checkout A
$ git merge B
```

Using Rebase to complete a merge allows the commit history to be linearized. When used correctly in appropriate scenarios, Rebase can achieve better results than Merge. However, this changes the commit history. Both executing Rebase and performing subsequent merges after a Rebase increase the possibility of conflicts, and improper operation may instead make the commit history messy. Therefore, if you do not have a full understanding of the Rebase operation, it is not recommended to use it.

## Managing Remote Repositories

After making changes locally, you may need to push these changes to Git repository hosting platforms such as GitHub. Repositories hosted on these platforms fall into the category of remote repositories—you can fetch information from them, and you can also push your changes to them. Collaboration with others often relies on remote repositories, so it is necessary to learn how to manage them.

### Viewing Remote Repositories

Use the `git remote` command to view the list of remote repositories for the current repository.

If the current repository was cloned, there should be a remote repository named `origin`, and its link will be the one used during cloning.

```console
$ git remote
origin
```

To view detailed information about a specific remote repository, you can do the following:

```console
$ git remote show origin
* remote origin
  Fetch URL: git@github.com:OI-wiki/OI-wiki.git
  Push  URL: git@github.com:OI-wiki/OI-wiki.git
  HEAD branch: master
  Remote branches:
    git             tracked
    master          tracked
  ...
```

### Configuring Remote Repositories

Executing the `git remote add <name> <url>` command adds a remote repository named `name` with the link `url`.

Executing `git remote rename <oldname> <newname>` renames a remote repository from `oldname` to `newname`.

Executing `git remote rm <name>` deletes the remote repository named `name`.

Executing `git remote get-url <name>` displays the link for the remote repository named `name`.

Executing `git remote set-url <name> <newurl>` changes the link of the remote repository named `name` to `newurl`.

### Fetching Changes from Remote Repositories

In a remote repository, others may push changes. Executing the `git fetch` command fetches these changes to your local machine.

```console
$ git fetch <remote-name> # Fetch changes from <remote-name>
```

It is important to note that the `git fetch` command only fetches changes from the remote repository and does not merge them into your local repository. If you need to merge these changes, you can use the `git pull` command. By default, `git pull` is equivalent to `git fetch` followed by `git merge FETCH_HEAD`.

```console
$ git pull <remote-name> <branch> # Fetch changes from <remote-name> and merge into HEAD
```

### Pushing Changes to Remote Repositories

After you have completed some changes, use the `git push` command to push these changes to the remote repository.

```console
$ git push <remote> <from>:<to> # Push local <from> branch to <remote>'s <to> branch
```

Depending on the requirements of the remote repository, you may be asked to enter the username and password for your remote repository account.

Note that successfully pushing changes requires two conditions: you must have write access to this repository (branch), and your branch must be newer than the corresponding branch on the remote repository (which can be understood as no one else having pushed changes during the time you were making your own). When the remote branch has new changes that your current branch does not have, you can execute the `git pull` command to complete the merge before pushing.

If you need to force push changes from your local branch to the remote repository, you can add the `-f` parameter. At this point, **the commit history of the remote repository will be overwritten by the local commit history**, so this command should be used with caution. A better choice is to use the `--force-with-lease` parameter, which only performs the overwrite if the remote repository has not been updated. Note that "updated" here is relative to the last fetch; if you use the Auto Fetch feature provided by VS Code, you might not notice an update, making `--force-with-lease` just as dangerous as `-f`.

### Tracking Remote Branches

By setting a local branch to track a remote branch, you can easily view the differences between the local and remote branches and simplify interactions with the remote branch.

Before you start tracking, you need to execute `git fetch <remote-name>` to fetch information from the remote repository to your local machine.

Next, execute `git switch <remote-branch>`. This will automatically create a new local branch named `<remote-branch>` and set it to automatically track the corresponding remote branch.

???+ note "Note"
    Note that Git will only automatically create the branch and set it to track the corresponding remote branch if the branch does not already exist locally and there is exactly one remote branch whose name matches that branch.

At this point, executing the `git status` command will prompt you with the differences between the current branch and the remote branch.

Because the local branch is set to track a remote branch, the command to push to the remote branch is also simplified. You only need to execute the `git push` command, and the changes made on the local branch will be pushed to the remote branch it tracks.

For existing local branches, setting the corresponding remote tracking branch is also easy. Simply execute `git branch -u <remote-name>/<remote-branch>` while on the current branch to set the current local branch to track the `<remote-name>/<remote-branch>` remote branch.

### Using SSH Connections

Compared to HTTP(S), using SSH to connect to a remote repository is more convenient and secure.

Before using SSH to connect to a remote repository, you need to add an SSH key locally. Next, you need to upload the **public key** of the SSH key you added locally to your remote repository account.

Considering that this article is primarily a Git tutorial for **OI Wiki** contributors, we provide the [tutorial provided by GitHub Docs](https://docs.github.com/en/github/authenticating-to-github/connecting-to-github-with-ssh) here for readers to refer to.

After completing the steps above, you can connect to the remote repository via SSH. Below is a command to clone the **OI Wiki** repository via SSH:

```console
$ git clone git@github.com:OI-wiki/OI-wiki.git
```

The process of pushing changes to the remote repository is similar to using HTTP(S) connections. However, using an SSH connection eliminates the need to verify your remote repository account password.

## Git GUI Tools

For those who are not familiar with the command line, the learning curve for Git via the command line can be relatively steep. Using GUI tools can reduce the difficulty of getting started with Git to some extent. In addition, the experience of viewing diffs and logs in GUI tools is improved compared to the command line.

Git comes with its own GUI, and there are many excellent Git GUI tools on the market, such as TortoiseGit[^note3] for Windows users, and Sourcetree[^note4] which supports both Windows and Mac.

Here is a brief introduction to using TortoiseGit. After downloading and installing TortoiseGit, right-click in the directory of your local repository, and you will see various Git functions in the context menu.

![TortoiseGit Example](images/git11.png)

Detailed usage instructions will not be repeated here; you can refer to the official documentation or use a search engine, such as the [TortoiseGit Manual](https://tortoisegit.org/docs/tortoisegit/index.html).

Many GUI tools have official support for Chinese, such as Git Desktop and TortoiseGit. However, some translations may still feel awkward, so using the English version is recommended.

## External Links

- [Git Reference](https://git-scm.com/docs)
- [Pro Git Book](https://git-scm.com/book/en/v2)
- [Learn Git Branching](https://learngitbranching.js.org/)

## References and Notes

[^note1]: In fact, Git also has a general configuration file for every user on the system and for all repositories on the system. This configuration file has the widest coverage and a higher priority than the user configuration file. Since this configuration is rarely used in practice, it is not discussed here.

[^note2]: The [Pro Git Book](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) provides a visual diagram of the Rebase process, which helps readers better understand the mechanism of Rebase.

[^note3]: [TortoiseGit](https://tortoisegit.org/)

[^note4]: [Sourcetree](https://www.sourcetreeapp.com/)
