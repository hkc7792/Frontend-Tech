---
name: review-push
description: Review pending code changes, validate them, and push the result only to a local repository. Use when the user asks to review and push changes locally.
---

# Review and Push Locally

Use this workflow for a user-requested code review followed by a local-only push.

## 1. Inspect

- Determine the repository root and current branch.
- Run `git status --short` and inspect the pending diff.
- Review the relevant source and test files for correctness, regressions, security issues, and project conventions.
- Do not modify unrelated user changes.

## 2. Validate

- Identify the project's existing test/build commands.
- Run the smallest relevant checks, and escalate to broader checks only if needed.
- Report validation failures clearly; do not claim the work is ready if checks fail.

## 3. Review gate

- Do not commit or push if the review finds unresolved correctness, security, or data-loss issues.
- Do not include secrets or sensitive generated files.
- If required context is missing, stop and ask the user rather than guessing.

## 4. Commit

Commit only after the user has requested the commit/push workflow or approved an identified pending change set.

- Use `git diff --check`.
- Stage only the intended files.
- Create a concise commit describing the change.
- Include `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>` in the commit message unless the user explicitly says not to.

## 5. Local-only push

Never push to `origin` or any network-hosted remote in this workflow.

- Require an explicitly named destination that is a local filesystem path or a `file://` URL.
- Confirm the destination is an existing local bare repository or repository path intended to receive the push.
- Do not infer or create a remote merely because a network remote is configured.
- Push to an explicitly supplied local remote name/URL, for example:
  - `git push /d:/backups/repo.git HEAD:<branch>`
  - `git push file:///d:/backups/repo.git HEAD:<branch>`
- If no local destination is supplied, do not push; ask the user for one.
- Verify the resulting branch/ref with `git ls-remote --exit-code <local-destination> refs/heads/<branch>` when supported.
- Report the exact commit and destination. Do not report success until push and verification succeed.
