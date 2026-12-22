# Project starter

A GitHub template for projects where people and coding agents work on separate branches. It includes a check for risky filenames, issue forms and a pull request checklist. The scripts use Node.js without any packages.

[Create a repository from this template](https://github.com/kt-all/project-starter/generate)

## First commit

1. Choose a name and visibility. Start private if you still need to review the code or sample data.
2. Clone your new repository. Replace this README with the project's purpose, an example and the commands to run it.
3. Add your source and tests. Put local settings in `.env.local` and use made-up values in `.env.example`.
4. Stage only the files you want to share. Run these commands with Node.js 22 or newer and Git.

```sh
git diff --cached --stat
node scripts/check.mjs
node --test
git diff --cached
```

The check reads the Git index. It catches common private filenames even if someone used `git add -f`. It never reads file contents. Review the diff for secrets and personal data before pushing.

## Working with a coding agent

Give the agent one task and ask for a pull request. For example, "Add a test for uppercase .PFX files, run the checks in AGENTS.md and open a pull request." Review the diff and the test output before merging.

[AGENTS.md](AGENTS.md) describes the branch and review steps. Update the test commands there when you change the stack. Creating a repository from this template does not connect an AI account or schedule any work.
