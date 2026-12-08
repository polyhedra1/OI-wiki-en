Before we begin, all members of the **OI Wiki** project team warmly welcome you to contribute pages to this project! It is precisely because of hundreds of people just like you that **OI Wiki** is what it is today!

This article primarily describes the writing process for participating in **OI Wiki** editing. Before you write or revise a Wiki page, please read the following carefully to help you produce higher-quality content.

## Contribution Guidelines

Before editing, please check the [OI Wiki Contribution Guidelines](https://github.com/OI-wiki/OI-wiki/blob/master/.github/CONTRIBUTING.md) and [Project Policies](./about.md#project-guidelines) to better collaborate and communicate with community contributors.

## Participating in Collaboration

???+ warning "Warning"
    Before starting to write a section of content, please check the [Issues](https://github.com/OI-wiki/OI-wiki/issues), and after confirming that no one else is working on the same task, open a [new issue](https://github.com/OI-wiki/OI-wiki/issues/new) to record the content pending writing.

???+ tip "Tip"
    There are also many issues waiting to be fixed/resolved in the Issues section, especially our Iteration Plan. Picking up tasks from here is a great way to start!

To ensure the professionalism and accuracy of the entry content, we suggest you consider the following points before editing:

1.  **Choose fields you are familiar with**: Please prioritize editing entries related to your professional knowledge, learning background, or hobbies. This will help you create high-quality content.
2.  **Approach new fields with caution**: If you are still a beginner or unfamiliar with a certain topic, we recommend that you first deepen your understanding through reading and studying, and only start editing after you feel confident.
3.  **Consult relevant materials**: When adding content to or revising an entry, it is recommended that you first consult authoritative literature and materials to ensure that the information is accurate. You are also welcome to ask questions in the page comment section or our community to exchange ideas and discuss with other editors.

We cherish every contributor's passion and effort, and we understand that everyone's professional level varies. Let's work together to nurture this garden of knowledge and use accurate, professional content to help more readers. We look forward to your contribution! To quote Wikipedia here:

> Don't be afraid to edit, and be bold in updating pages! [^ref1]

### Editing on GitHub

Participating in the writing of **OI Wiki** **requires** a GitHub account (you can register by going to the [GitHub Account Registration Page](https://github.com/signup)), but it **does not require** advanced GitHub skills. Even if you are a novice, as long as you follow the steps outlined below, you can complete the editing **exceedingly well**.

???+ tip "Tip"
    Before your changes are merged into the main **OI Wiki** repository, your modifications to the **OI Wiki** content will not appear on the **OI Wiki** main site, so there is no need to worry that your modifications will disrupt what is currently displayed on **OI Wiki**.
    
    If you are still uneasy, you can check out the [Official GitHub Tutorial](https://skills.github.com/).

#### Editing Content Within a Single Page

1.  Find the corresponding page on **OI Wiki**;
2.  Click the **"Edit this page"** (<i class="md-icon">edit</i>) button in the upper right corner of the main text (to the left of the table of contents). After confirming that you have read this page and the [Formatting Manual](./format.md), click the button and follow the prompts to jump to GitHub for editing;
3.  Write the content you want to modify in the editing box. Please note that during the modification and subsequent commit process, please **turn off your automatic translation software**, as it may cause unnecessary trouble (for example, the files you modify may sometimes be incorrectly renamed by it, thereby affecting the directory structure);
4.  After writing, scroll to the bottom of the page, fill in the commit information according to the [Commit Message Format Specifications](#commit-message-format-specifications) in this article, and then click the **Propose changes** button to submit your modifications. After clicking the button, GitHub will automatically create a branch of the **OI Wiki** repository for you and add your commit to this branch repository;
5.  GitHub will automatically redirect you to your branch repository page. At this time, a green **Create pull request** button will appear at the top of the page. Click it, and GitHub will redirect to a Create Pull Request page. Scroll down to check that your modifications have no errors, write the Pull Request information according to the specifications in the [Pull Request Message Format Specifications](#pull-request-message-format-specifications) section of this article, and then click the green **Create pull request** button on the page to create the Pull Request;
6.  Barring any unexpected issues, your Pull Request will be successfully submitted to the repository, waiting for an administrator to review and merge it into the main repository.

While waiting for the merge, you can leave comments, upvotes, or downvotes on other people's Pull Requests. If there are new messages, notifications will appear in the upper right corner of the webpage, accompanied by email reminders (depending on the notification method configured in your personal settings).

#### Editing Content Across Multiple Pages

If you need to edit the contents of multiple unrelated pages simultaneously, please follow the [Editing Content Within a Single Page](#editing-content-within-a-single-page) section above to modify all pages one by one.

1.  Open the [OI-Wiki/OI-Wiki](https://github.com/OI-Wiki/OI-Wiki) repository, press the <kbd>.</kbd> key on your keyboard (or change `github.com` in the URL to `github.dev`) [^ref2], to enter GitHub's web-based VS Code editor;
2.  Make changes to the page source files in the editor. You can use the preview button in the upper right corner of the page (or press the <kbd>Ctrl+K</kbd><kbd>V</kbd> shortcut keys) to open the preview interface on the right;
3.  After completing the modifications, use the Source Control tab on the left, fill in the commit information according to the [Commit Message Format Specifications](#commit-message-format-specifications) in this article, and submit. You will be prompted whether to create a branch for this repository upon submitting; click the green **Fork Repository** button;
4.  After submitting, a prompt box will pop up in the upper center of the webpage. Fill in the title in the first prompt box, and the target repository branch name for this commit in the second prompt box. Afterwards, a prompt box will pop up in the lower right corner with content similar to `Created Pull Request #1 for OI-Wiki/OI-Wiki.`. Click the blue text link to view the Pull Request.

#### Appending Changes to a Pull Request

1.  Open the [OI Wiki Pull Request List](https://github.com/OI-wiki/OI-wiki/pulls), find the Pull Request you submitted, and click on it.
2.  Directly below the title of the Pull Request page, there will be text such as `<YourID> wants to merge x commits into OI-wiki:master from <YourID>:patch-1`. Click on the `<YourID>:patch-1` portion.
3.  You should be redirected to your branch repository, and the branch name in the upper left corner of the file list will be the branch name you used to submit the Pull Request (which should be `patch-1` in this example).
4.  Make the changes you need.
    -   If you need to edit the content of a single file or multiple unrelated pages, find the file you want directly and make the changes. After the changes are complete, scroll to the bottom of the page, fill in the commit information according to the [Commit Message Format Specifications](#commit-message-format-specifications) in this article, and then click the **Commit changes** button to submit the modifications.
    -   If you need to edit multiple files, press the <kbd>.</kbd> key on your keyboard (or change `github.com` in the URL to `github.dev`) [^ref2], enter GitHub's web-based VS Code editor, and make the changes. Then use the Source Control tab on the left, fill in the commit information according to the [Commit Message Format Specifications](#commit-message-format-specifications) in this article, and submit the modifications.
5.  Your changes will then be automatically appended to your Pull Request.

### Editing Locally Using Git

???+ warning "Warning"
    For general users, we recommend using the GitHub Web Editor described above.

In most cases, you can edit directly on GitHub; for some more special situations (such as needing to use GPG signing), we recommend editing locally using Git.

The general workflow is as follows:

1.  Fork the main repository into your own repository;
2.  Clone the forked branch repository to your local machine;
3.  Make modifications locally and commit these changes;
4.  Push these changes to your cloned branch repository;
5.  Submit a Pull Request to the main repository.

For detailed operating methods, please refer to the [Git](../tools/git.md) page.

#### Appending Changes to a Pull Request

Simply continue making modifications in your locally cloned branch repository, commit, and push these changes. Your changes will be automatically appended to the Pull Request.

### Previewing Changes in the Built Webpage

At the bottom of the Pull Request page, you can find the test page. Click the Details link of the `netlify/oi-wiki/deploy-preview` item (as shown in the figure below) to enter the automatically built page containing your changes for preview.

![deploy\_preview](./images/deploy_preview.png)

### Changes to Directories and References

Normally, if you need to add a new page or modify the link of an existing page in the table of contents, you need to make changes to the [`mkdocs.yml`](https://github.com/OI-wiki/OI-wiki/blob/master/mkdocs.yml) file.

You can refer to existing formats when adding new pages. However, unless you are refactoring or correcting terminology, **we do not recommend modifying the reference links of existing pages**, and unnecessary modifications in Pull Requests will be rejected.

If you insist on modifying links, please remember to update the author field and the redirect file.

### Author Field

The GitHub API cannot track statistics after file directory changes, so we manually maintain a list of authors at the beginning of files to solve this problem. The author field is located at the very beginning of the Markdown file, in the format `author: Ir1d, cjsoft`, with adjacent IDs separated by a comma and a space. The IDs here are GitHub usernames, which are the addresses of GitHub profiles (for example, `Ir1d` in <https://github.com/Ir1d>).

When modifying links, you need to fill in the contributors of the current page into the author field one by one.

### Redirect File

When modifying links, to avoid dead links in external references, you need to modify the redirect file.

The [`_redirects`](https://github.com/OI-wiki/OI-wiki/blob/master/docs/_redirects) file is used to generate [Netlify's configuration](https://docs.netlify.com/routing/redirects/#syntax-for-the-redirects-file) and [files used for redirection](https://github.com/OI-wiki/OI-wiki/blob/master/scripts/gen_redirect.py).

Each line represents a redirection rule, writing the starting and ending URLs of the redirection respectively (excluding the domain name):

```text
/path/to/src /path/to/desc
```

Note: All redirections are 301 redirects, and you only need to modify them when modifying URLs in the table of contents causes dead links.

### Commit Message Format Specifications

For the commit message that needs to be filled in when submitting, please adhere to the following basic requirements:

1.  The commit summary should briefly describe the content of this commit. Note that the length of the commit summary should not exceed 50 characters; any excess will be automatically placed in the body.
2.  If further description of this commit's content is needed, please explain in detail in the body.

For the commit summary, it is recommended to write it in the following format:

```text
<Modification type>(<File name>): <Modified content>
```

Modification types are categorized into the following classes:

-   `feat`: Used for adding content.
-   `fix`: Used for correcting errors in existing content.
-   `refactor`: Used for refactoring a page (large-scale changes).
-   `revert`: Used for reverting previous changes.

### Pull Request Message Format Specifications

For Pull Requests, please adhere to the following requirements:

1.  The title should state the purpose of this PR (what **work** was done, what **issue** was fixed).
2.  The content should briefly describe the modifications. If an issue's problem was fixed, please add the `fix #xxxx` field in the content, where `xxxx` represents the issue number.
3.  Please carefully read the [Contribution Guidelines](https://github.com/OI-wiki/OI-wiki/blob/master/.github/CONTRIBUTING.md) and [Code of Conduct](https://github.com/OI-wiki/OI-wiki/blob/master/CODE_OF_CONDUCT.md), and check the box in the PR template after agreeing, indicating that you agree to the above guidelines and code of conduct.

For Pull Request titles, it is recommended to write them in the following format:

```plain
<Modification type>(<File name>): <Modified content> (<Corresponding issue ID of>)
```

Modification types are categorized into the following classes:

-   `feat`: Used for adding content.
-   `fix`: Used for correcting errors in existing content.
-   `refactor`: Used for refactoring a page (large-scale changes).
-   `revert`: Used for reverting previous changes.

Examples:

-   `fix(ds/persistent-seg): modify code comments to make description clearer`
-   `fix: tools/judger/index not in table of contents (#3709)`
-   `feat(math/poly/fft): better proof`
-   `refactor(ds/stack): reorganize page content`

### Collaboration Workflow

1.  After receiving a new Pull Request, GitHub will send an email to the reviewers;
2.  Meanwhile, two sets of tests will run on [GitHub Actions](https://github.com/OI-wiki/OI-wiki/actions) and [Netlify](https://app.netlify.com/sites/oi-wiki), and they will sync their progress at the bottom of the PR page. GitHub Actions is mainly used to confirm that changes to the contents in the PR will not affect the website building process; Netlify is used to build the updates in the PR for reviewers to review (click Details after testing completes to learn more);
3.  Reviewers may find problems and give a `review` or `suggested changes` (suggested changes, displayed as a gray icon) / `requested changes` (mandatory changes, displayed as a red icon, which only appear when the reviewer has write permissions to the repo). Reviewers will generally attach suggestions and required changes. At this time, you need to append changes to the Pull Request. For methods of modification, you can refer to the `Appending Changes to a Pull Request` subsection under the `Editing on GitHub` or `Editing Locally Using Git` sections.
4.  After a sufficient number of reviewers vote to approve a PR, the PR can be merged into the master branch;
5.  After merging into the master branch, GitHub Actions will rebuild the website content and update it to the gh-pages branch;
6.  Only then will the server pull updates from the gh-pages branch and redeploy the latest version of the content.

## References and Notes

[^ref1]: [Wikipedia: Newcomer's Guide/Editing](https://zh.wikipedia.org/wiki/Wikipedia:%E6%96%B0%E6%89%8B%E5%85%A5%E9%96%80/%E7%B7%A8%E8%BC%AF)

[^ref2]: [Web-based editor - GitHub Codespaces - GitHub Docs](https://docs.github.com/en/codespaces/developing-in-codespaces/web-based-editor)
