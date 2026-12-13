---
layout: post
title: "Basic Git Commands for Beginners"
subtitle: "Learn init, clone, add, commit, branch, merge, pull, and safer ways to undo changes."
date: 2018-07-07
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "Learn the everyday Git commands for init, clone, add, commit, branch, merge, pull, and undoing changes safely."
tags: [git, version control, git tutorial, git for beginners, software development]
categories: [development, tools]
cover-img: /assets/img/cover.jpg
thumbnail-img: /assets/img/diary.png
share-img: /assets/img/path.jpg
image: /assets/img/cover.jpg
bigimg: /assets/img/cover.jpg
permalink: /basic-git-commands/
canonical_url: https://rafayethossain.github.io/basic-git-commands/
meta_keywords: "Basic Git Commands, Git tutorial, Git for beginners, version control, Git workflow"
related_posts:
  - url: "/mastering-markdown-for-beginners/"
    note: "write clear docs and READMEs alongside your commits."
  - url: "/basic-python-coding/"
    note: "a small, safe project to practice with Git."
  - url: "/how-to-install-python-on-windows/"
    note: "Set up your tools cleanly before scripts live in a repo"
topic: "Python & Tools"
---

Git tracks changes to files so you can review history, work on branches, and undo mistakes. This guide covers the commands beginners use most: setting up a repository, staging and committing work, branching and merging, syncing with a remote, and undoing changes without losing work by accident.

## Key takeaways

*   **Git tracks change history** so you can review what changed, when, and why.
*   **The core workflow** moves work through the working directory, staging area, local repository, and remote repository.
*   **Everyday commands** are `init`, `clone`, `add`, `commit`, `push`, and `pull`.
*   **Branching and merging** are powerful features for managing parallel development and integrating new features.
*   **Adopting best practices** like writing clear commit messages and using a `.gitignore` file will streamline your workflow.


## Why Git is Essential for Developers

Git is useful for developers because:

-   **Change history:** Git records modifications so you can review past changes, see who changed a line and when, and return to an earlier version if needed.
-   **Collaboration:** branches let several developers work in parallel, and merges bring their changes together.
-   **Backup and recovery:** your history is stored locally and, once pushed, on a remote. Work you have not pushed exists only on your machine, so push regularly.
-   **Beyond code:** Git can track documentation and design assets as well as source files. Check large files before committing them.
-   **Widely used:** documentation and hosting options are easy to find, and most editors and hosting services integrate with Git.


## Getting Started with Git

Install Git and configure your name and email before using it.

-   **Download and Install Git**: The most straightforward way to get Git is by downloading the installer from the [official Git website](https://git-scm.com/downloads). Follow the installation instructions for your operating system.
-   **Graphical User Interface (GUI) Clients**: While this guide focuses on command-line Git, many developers prefer a visual interface. Popular options include [GitHub Desktop](https://desktop.github.com/), GitLab's GUI, or integrated Git features within IDEs like VS Code and IntelliJ IDEA.

Once installed, the first step is to configure your user name and email address. This information will be associated with your commits, identifying you as the author.

```bash
git config --global user.name "Your Name"
git config --global user.email your.email@example.com
```

This `user.name` and `user.email` will be used for all your future commits. If you need to set different credentials for a specific project, you can run these commands without the `--global` flag within that project's directory.

If you are learning a first programming language as well, [Basic Python Coding for Beginners](/basic-python-coding/) gives you a small project you can track with Git as you learn.

## Core Git Concepts

Learn these terms first; they make the commands easier to remember.

### Repository (Repo)

A Git repository is essentially a project's database, containing all the files, folders, and the complete history of changes made to them. It's where Git stores everything needed to manage your project's versions. There are two main types:

*   **Local Repository:** A copy of the project stored on your computer, where you make and commit changes.
*   **Remote Repository:** A version of your repository hosted on a server (e.g., GitHub, GitLab, Bitbucket). This allows for collaboration with other developers and serves as a centralized backup.

### Commit

A commit is a snapshot of your repository at a specific point in time. Think of it as saving your work, but with a detailed log of what changes were made, by whom, and when. Each commit has a unique hash identifier and a descriptive message.

### Branch

A branch is a lightweight, movable pointer to a commit. It represents an independent line of development. When you create a new branch, you're essentially creating a separate workspace where you can make changes without affecting the main codebase. This keeps feature work and bug fixes separate from the main codebase.

### Merge

Merging is the process of integrating changes from one branch into another. When you merge, Git combines the histories of two branches, creating a new commit that incorporates all the changes from both. This is how features developed on separate branches are brought back into the main project.

### The Staging Area (Index)

Often overlooked but critical, the staging area (or index) is an intermediate area where you prepare changes before committing them. It allows you to selectively choose which modifications will be part of your next commit. You `add` files to the staging area to tell Git, "These changes are ready to be saved together."


## Essential Git Commands (with Examples)

Here's a breakdown of the most frequently used Git commands, complete with practical examples to help you get started.

### 1. `git init` - Initialize a New Repository

This command transforms your current directory into a Git repository, allowing Git to start tracking changes.

```bash
git init
```

### 2. `git clone` - Copy an Existing Repository

To get a copy of a remote repository (e.g., from GitHub) onto your local machine, use `git clone`.

```bash
git clone https://github.com/your-username/your-repo-name.git
```

### 3. `git status` - Check Repository Status

This command shows you the current state of your working directory and staging area, indicating which files are untracked, modified, or staged.

```bash
git status
```

### 4. `git add` - Stage Changes

Before committing, you need to tell Git which changes you want to include in your next snapshot. This is done by adding files to the staging area.

-   **Stage all changes**: `git add .`
-   **Stage a specific file**: `git add filename.txt`
-   **Stage files by extension**: `git add *.py` (your shell expands `*.py` before Git sees it)

```bash
git add .
```

### 5. `git commit` - Save Changes to Repository

Once your changes are staged, you can commit them to your local repository. Each commit should represent a logical unit of work and include a descriptive message.

```bash
git commit -m "Descriptive commit message about your changes"
```

### 6. `git push` - Upload Changes to Remote

To share your committed changes with a remote repository (e.g., GitHub), you use `git push`.

```bash
git push origin main
```

(Replace `origin` with your remote name and `main` with your branch name if different.)

### 7. `git pull` - Download and Merge Remote Changes

To fetch changes from a remote repository and automatically merge them into your current local branch, use `git pull`.

```bash
git pull origin main
```

(Again, replace `origin` and `main` as appropriate.)

### 8. `git branch` - Manage Branches

Branches allow you to develop features or fix bugs in isolation from the main codebase.

-   **List all branches**: `git branch`
-   **Create a new branch**: `git branch new-feature`
-   **Delete a branch**: `git branch -d old-branch`

```bash
git branch
```

### 9. `git switch` and `git restore` - Switch Branches or Restore Files

Modern Git gives the old multi-purpose `git checkout` two clearer commands:

-   **Switch to an existing branch**: `git switch feature-branch`
-   **Create and switch to a new branch**: `git switch -c new-feature-branch`
-   **Discard unstaged changes in a file**: `git restore filename.txt`
-   **Unstage a file** (keep the changes): `git restore --staged filename.txt`

`git checkout` still works, but `switch` only changes branches and `restore` only restores files, so each command is harder to misuse.

```bash
git switch feature-branch
```

### 10. `git merge` - Combine Branches

After developing on a separate branch, you'll often want to integrate those changes back into your main branch using `git merge`.

```bash
git merge feature-branch
```

### 11. `git log` - View Commit History

To see a chronological list of commits, including author, date, and commit message, use `git log`.

```bash
git log
```

### 12. `git diff` - See Changes

This command shows the differences between your working directory and the staging area, between the staging area and the last commit, or between any two commits.

```bash
git diff
```

### 13. `git remote` - Manage Remote Repositories

Use `git remote` to view, add, or remove remote repositories.

-   **List remotes**: `git remote -v`
-   **Add a new remote**: `git remote add origin https://github.com/user/repo.git`

```bash
git remote -v
```

### 14. `git fetch` - Download Remote Changes (without merging)

`git fetch` downloads commits, files, and refs from a remote repository into your local repository, but it doesn't automatically merge them.

```bash
git fetch origin
```

### 15. `git reset` - Unstage Files or Undo Commits

`git reset` is a powerful command used to undo changes. Be cautious with `git reset --hard` as it discards local changes.

-   **Unstage a file**: `git restore --staged filename.txt`
-   **Undo last commit (soft)**: `git reset --soft HEAD~1` (keeps changes staged in the working directory)
-   **Undo last commit (hard)**: `git reset --hard HEAD~1` (discards the commit and its changes)

```bash
git restore --staged filename.txt
```

Run `git status` before any `--hard` reset: discarded uncommitted changes may not be recoverable. If you reset by mistake, `git reflog` lists recent HEAD positions and can help you recover the lost commit.

### 16. `git rm` - Remove Files

To remove files from your working directory and stage the removal, use `git rm`.

```bash
git rm unwanted-file.txt
```

### 17. `git stash` - Temporarily Save Changes

`git stash push` saves your working copy changes and returns the working directory to the last commit, so you can switch tasks and reapply them later with `git stash apply` or `git stash pop`. Note: `git stash save` is deprecated in favour of `git stash push` in the official manual.

-   **Stash changes with a message**: `git stash push -m "WIP: My changes"`
-   **Apply latest stash**: `git stash apply`
-   **List stashes**: `git stash list`

```bash
git stash push -m "WIP: Feature X"
```

### 18. `git rebase` - Reapply Commits on Top of Another Base

`git rebase` is used to integrate changes from one branch into another by moving or combining a sequence of commits to a new base commit.

```bash
git rebase main
```

### 19. `git tag` - Mark Milestones

Tags are used to mark specific points in history as important (e.g., release versions).

-   **Create a lightweight tag**: `git tag v1.0`
-   **Create an annotated tag**: `git tag -a v1.0 -m "Version 1.0 release"`

```bash
git tag v1.0
```

### 20. `git config` - Get and Set Repository Options

Beyond `user.name` and `user.email`, `git config` allows you to query or set various Git options.

-   **List all configurations**: `git config --list`
-   **Get a specific config**: `git config user.name`

```bash
git config --list
```


## A Simple Git Workflow Example

To tie these commands together, let's walk through a common Git workflow for developing a new feature:

1.  **Initialize or Clone:**
    *   If starting a new project: `git init`
    *   If joining an existing project: `git clone https://github.com/user/repo.git`

2.  **Create a New Branch for Your Feature:**
    *   `git switch -c new-feature-branch`

3.  **Make Changes to Your Code:**
    *   Edit, add, or delete files as needed for your feature.

4.  **Stage Your Changes:**
    *   `git add .` (to stage all modified and new files)

5.  **Commit Your Changes:**
    *   `git commit -m "feat: Implement new user authentication module"`

6.  **Push Your Branch to the Remote Repository:**
    *   `git push origin new-feature-branch`

7.  **Create a Pull Request (on GitHub/GitLab/Bitbucket):**
    *   Go to your remote repository's website and create a pull request to merge `new-feature-branch` into `main` (or `master`).

8.  **Review and Merge:**
    *   Your team reviews the code. Once approved, the branch is merged into `main`.

9.  **Pull Latest Changes to Your Local Main Branch:**
    *   `git switch main`
    *   `git pull origin main`

This simple flow ensures that your work is isolated, reviewed, and integrated smoothly into the main project.


## Resolving Merge Conflicts

When you merge branches that have conflicting changes, Git will pause the merge and ask you to resolve the conflicts. Here's how to do it:

1.  **Identify the conflicting files**: Git will mark the conflicting files in the `git status` output.
2.  **Open the conflicting files**: You will see conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) in the files. The code between `<<<<<<<` and `=======` is from your current branch, and the code between `=======` and `>>>>>>>` is from the branch you are merging.
3.  **Edit the files**: Manually edit the files to resolve the conflicts. You can choose to keep one version of the code, or combine them.
4.  **Stage the changes**: Once you have resolved the conflicts, stage the changes using `git add`.
5.  **Finish the operation:** stage the resolved files with `git add`, then commit to complete a merge. If you were rebasing, run `git rebase --continue` instead. To abandon the operation entirely, use `git merge --abort` or `git rebase --abort`.


## Pro Tips for Mastering Git

To truly become proficient with Git, consider these best practices:

-   **Practice Regularly**: The best way to learn Git is by using it consistently. Integrate these commands into your daily development workflow.
-   **Write Clear Commit Messages**: A good commit message explains *why* the change was made, not just *what* was changed. Future readers, including you in six months, will understand the history faster.
-   **Learn undo commands in a test repository:** try `restore`, `reset`, and `reflog` on a throwaway repo first. Some commands discard work (`git reset --hard`) or rewrite shared history (force push), so check `git status` and your branch before running them.
-   **Utilize Branching Strategies**: Adopt a branching strategy (e.g., Git Flow, GitHub Flow) that suits your team's needs to manage complex development cycles effectively.
-   **Leverage `.gitignore`**: Use a `.gitignore` file to prevent unnecessary files (like build artifacts, node modules, or personal configurations) from being tracked by Git.


## Frequently Asked Questions (FAQ)

**Q: What is the difference between `git pull` and `git fetch`?**

A: `git fetch` downloads remote changes but does not merge them into your local branch. `git pull` does both in one command.

**Q: How do I undo my last commit?**

A: It depends on what you want to keep. `git restore --staged <file>` unstages a file but keeps your edits. `git restore <file>` discards unstaged edits in that file. `git reset --soft HEAD~1` undoes the last commit and keeps its changes in the working directory, while `git reset --hard HEAD~1` discards them.

**Q: What is a `.gitignore` file?**

A: A `.gitignore` file specifies intentionally untracked files that Git should ignore. This is useful for avoiding clutter in your repository with files like build artifacts or local configuration files.


<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 105" width="680" role="img" aria-label="Git workflow flow: initialize a repository, commit work, create a branch, merge with conflict resolution, then push. Recovery via reflog is the safety net." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs>
<rect x="30" y="35" width="110" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="85" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Init repo</text><text x="85" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">git init</text>
<line x1="140" y1="56" x2="156" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/>
<rect x="156" y="35" width="110" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="211" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Commit</text><text x="211" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">stage + save</text>
<line x1="266" y1="56" x2="282" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/>
<rect x="282" y="35" width="110" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="337" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Branch</text><text x="337" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">switch</text>
<line x1="392" y1="56" x2="408" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/>
<rect x="408" y="35" width="125" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-accent)"/><text x="470" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Merge</text><text x="470" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">resolve conflicts</text>
<line x1="533" y1="56" x2="549" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/>
<rect x="549" y="35" width="110" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="604" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Push</text><text x="604" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">share work</text>
<text x="340" y="100" text-anchor="middle" font-size="12" style="fill:var(--color-accent)">Safety net at every step: git status speaks; reflog recovers</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Core Git flow from the drill: init, commit, branch, merge (resolving conflicts), push -- with status checks throughout.</figcaption>
</figure>
## Try it on your project (30 minutes)

Do this drill in a throwaway practice repository -- never on a real project, and use a placeholder name such as `practice-repo` instead of any real project name.

1. Initialize the repo, make two commits, then create a branch and change the same line on both branches to force a conflict.
2. Resolve the conflict, merge, and record the exact `git status` output at each stage in a small log: stage / expected status / matched (yes or no).
3. Stash an unfinished edit, switch branches, pop the stash. Then delete a committed file, restore it, and finally make one commit and undo it with `git reset --soft`, recovering it with `git reflog` so you can see the hash before and after.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Drill steps passed | Steps matching expected `git status` output / 9 steps | 9/9 before you touch a real repository |
| Recovery time | Minutes from `git reset` to the commit being reachable again via reflog | Recovered without help; write the two commands you used |

**Insight:** before any destructive command (`reset --hard`, `clean`, force-push), write the operation and its undo in one line first -- for example, "soft reset to HEAD~1; undo: `git reflog`, then `git reset --soft <hash>`." If you cannot write the undo, do not run the command yet.

## Conclusion

Git gets easier with daily use. Start with the workflow above on a small repository, put this page's commands to work, and add advanced topics (rebasing, reflog, tags) only when a real task needs them (see Sources for the official book).

Now that you have learned the essential Git commands, it's time to put them into practice. Create a new repository on GitHub, clone it to your local machine, and start experimenting with the commands you have learned. The more you use Git, the more comfortable you will become with it.

If you found this guide helpful, consider sharing it with your fellow developers. Do you have any favorite Git tips or commands that weren't covered? Share them in the comments below or connect with me on [LinkedIn](https://www.linkedin.com/in/rafayethossain/).

Happy coding—and may your commits always be clean!


## Sources

- Chacon, S. and Straub, B. *Pro Git* (2nd edition, updated online edition), git-scm.com — repository and commit basics, branching and merging, and undoing things. <https://git-scm.com/book/en/v2>
- Git manual, `git-switch` (git-scm.com) — switch branches and create a branch with `-c` in one step. <https://git-scm.com/docs/git-switch>
- Git manual, `git-restore` (git-scm.com) — restore working-tree and index files, including unstaging with `--staged`. <https://git-scm.com/docs/git-restore>
- Git manual, `git-stash` (git-scm.com) — `stash push` is the current form; `stash save` is deprecated. <https://git-scm.com/docs/git-stash>

Sources checked on 2026-12-12.

{% include blog-footer.html %}
