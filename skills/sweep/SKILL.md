---
name: sweep
description: Survey every open issue and PR across the workset's repos, report what is the user's own work to plan, which teammate PRs wait for review and which teammate questions wait for an answer, then stop; or review chosen teammate PRs against their issue's Want, confirm each finding on the running preview, keep every gap inside the Want in that same PR, and draft the comment for the user to approve. Runs only when the user types /sweep.
disable-model-invocation: true
argument-hint: "[PR# ...] [owner/repo ...]"
---

# sweep

Two jobs: see what is open, and review teammate work. They are one skill because the
review starts from what the sweep found. They stop in between because a review is
expensive (code review, browser, a drafted comment) and the user picks which PRs are
worth it today.

Past reviews went wrong in one repeated way: a gap found late (in testing, on the
preview, after a merge to `development`) was sent to a new issue or a new PR, even
though the issue's Want already asked for it. Inside the Want means fix it in the open
PR. Only what lies outside the Want becomes a new issue.

Needs `gh` signed in. The review also uses `/code-review` and agent-browser.

## Input

- `/sweep`: report on every repo of the workset (the repos the workset or the current
  checkout names; ask if unclear).
- `/sweep 64 70` or `/sweep owner/web#64`: skip the report and review those PRs.

## A. Report (`/sweep`)

1. For each repo: `gh issue list --state open --json number,title,assignees,updatedAt,labels`
   and `gh pr list --state open --json number,title,author,isDraft,reviewDecision,updatedAt,headRefName,body`.
2. Every unstarted issue: search the code for the **behavior** it asks for, not its
   wording (codegraph if the repo has an index, otherwise grep). Say where you looked.
   Already built means done-but-open.
3. Teammate PRs and issues: read the latest comments. Is anyone waiting on the user (a
   question, a review request, `blocking:`)?
4. Reply in Thai with three groups, each line with a link:
   1. **งานเรา**: done-but-open (close it?), unstarted, and issues that can share one
      plan. Each group ends with the command to type, e.g. `/build #12 #14`.
   2. **PR น้องรอ review**: who, which PR, which issue, last activity, stalled (no
      activity for 3 or more days), draft or ready.
   3. **น้องรอคำตอบ**: the question and where it sits.
5. Stop. Never assign, comment, close, merge or push during the report.

## B. Review (`/sweep <PR#>`)

1. **Goal.** Read the linked issue (`gh issue view <n> --comments`): Want, Not doing,
   every `decision:` line. Read earlier review comments on the PR and check each point
   was fixed. The goal is the issue's Want, plus the PR's own Want when there is no
   issue.
2. **Code review.** Run `/code-review <PR#>` in a fresh context (a forked or background
   agent) so it does not inherit your reading of the PR.
3. **Confirm on the running app.** Open the PR preview with agent-browser and try
   each finding. Mark each one: confirmed in browser, confirmed by reading code, or
   from code only. A finding the browser contradicts is dropped.
4. **`/verify`.** Ask the user to type `/verify` on the PR head and paste the result.
   Claude cannot run it (it is user-only). It probes the app off the happy path and
   finds bugs that code review only guesses at. If the user skips it, say so in the
   summary.
5. **Sort each finding** against the goal:
   - **Inside the Want**: fixed in this PR, also when found late. Never a new issue.
   - **Needs a ruling**: the Want is silent or two rules conflict. Ask the user, at
     most three questions. The answer becomes one `decision:` line on the issue.
   - **Outside the Want**: say `พิมพ์ /issue <topic>` as one line. Never draft it.
6. **Draft** the PR comment in teammate style (see the user's CLAUDE.md: spoken
   standup Thai, English technical terms verbatim, labels `issue:` / `suggestion:` /
   `nitpick:` / `question:` only when they help). Show the user, in chat: the findings
   table (finding, where checked, group), the questions, then the exact comment.
7. **Post only on the user's word.** That includes the comment, any `decision:` line,
   any review state and any push to the teammate's branch. Merge only when the user
   orders it, as one standalone `gh pr merge` call.

## Never

- Open an issue or PR for a gap inside the Want.
- Fix the teammate's code yourself unless the user asks; the teammate owns the PR.
- Post, approve, request changes or reassign without the user's word.
