---
name: safe-git-workflow
description: >-
  Use whenever saving, committing, pushing, pulling, or undoing changes in Git.
  Provides a beginner-safe Git workflow for a non-programmer maintaining a live
  GitHub Pages site without losing work or breaking the live domain.
---

# Safe Git Workflow (Non-Programmer Friendly)

Pushing to `main` automatically updates the live website at `https://lucelectropro.ro` via GitHub Pages. Treat every push to `main` as publishing live.

## Step-by-Step Publish Flow

1. **Check what changed first**:
   ```sh
   git status -sb
   git diff --stat
   ```
   Verify that:
   - `CNAME` still contains `lucelectropro.ro` (never delete it).
   - No `.env`, token, or unintended file is included (run the `secret-safety-check` skill).
2. **Sync with GitHub before pushing**:
   ```sh
   git pull --ff-only origin main
   ```
   If this fails because of conflicting edits, stop and explain the conflict in plain words instead of forcing anything.
3. **Summarize changes for the owner**:
   - Tell the user in 2–4 plain bullet points what changed before committing/pushing.
4. **Commit with a clear, human-readable message**:
   ```sh
   git add <specific-files>
   git commit -m "Update contact phone number and service description"
   ```
   Prefer adding specific changed files rather than blind `git add -A` when untracked files exist.
5. **Push to `main`**:
   ```sh
   git push origin main
   ```
   Remind the user that GitHub Pages usually updates the live site within 1–2 minutes.

## Forbidden Commands (Never Run Without Explicit Expert Request)

- Never run `git push --force` or `git push -f`.
- Never run `git reset --hard` on unbacked-up work.
- Never run `git clean -fd` (permanently deletes untracked files).
- Never rebase commits that are already pushed to `main`.

## How to Safely Undo a Mistake

- **Uncommitted mistake in one file** (confirm with user first):
  ```sh
  git restore <file>
  ```
- **Already pushed a bad change to the live site**:
  Use `git revert` so history stays safe and recoverable:
  ```sh
  git revert HEAD --no-edit
  git push origin main
  ```
