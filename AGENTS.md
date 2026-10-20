# Git Operations Rules for this Repository

## Git Operations Safety
Do not run git commands that modify state (e.g., `git add`, `git commit`, `git push`, `git checkout`, `git reset`, `git merge`) unless explicitly authorized by the user. Always leave staging, committing, and pushing to the user by default so they can review changes first. Read-only commands (e.g. `git status`, `git diff`, `git log`) are always allowed.

## "gitgud" Branch Workflow
When the user uses the exact codeword "gitgud" in their prompt, you are authorized to execute the automated branch-safe git workflow:

1. **Check Status & Protect `main` (Read-only inspection)**:
   - Check the current branch and working directory status: `git branch --show-current; git status`
   - **Never push directly to `main` or `master`.**
   - Verify that secrets (such as `.env`, credentials) or scratch files are excluded.
   - Generate a descriptive feature/fix branch name based on active changes (e.g., `fix/next16-proxy-migration`).

2. **Single-Command Chained Execution**:
   - To minimize IDE confirmation prompts to a single approval, combine the state-modifying actions into a **single chained one-liner** using `&&`:
     - If switching from `main` or `master` to a new branch:
       `git checkout -b <branch-name> && git add <files> && git commit -m "<conventional-message>" && git push -u origin <branch-name> && git rev-parse HEAD`
     - If already on a feature branch:
       `git add <files> && git commit -m "<conventional-message>" && git push -u origin <branch-name> && git rev-parse HEAD`

3. **Report**:
   - Report the branch name, commit hash, and provide the GitHub Pull Request URL:
     `https://github.com/the-apec-group/geopetroleum/pull/new/<branch-name>`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
