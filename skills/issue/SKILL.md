---
name: issue
description: Draft one GitHub issue (a problem, a want, or a question waiting on someone) from what the user typed or from the conversation so far, check it is not a duplicate or already built, show it, and post only on the user's word. Use whenever an issue is about to be written, including when the user asks for an issue in any words without typing /issue, or after /sweep or /build points at work outside the goal.
argument-hint: "[what is wrong or wanted] [@assignee] [owner/repo]"
---

# issue

An issue records what the requester knows now: the problem, the outcome wanted, and any
decision only they can make. Everything else (approach, UI wording, file names, loading
states, PR layout) is decided later by whoever plans the work with the code open. Issues
that pinned those down early were reversed in review or rejected at the preview.

## Input

`/issue <text>`, or `/issue` alone to take the topic from this conversation. Several
separate topics: ask which, or offer one issue each.

Ask only what is missing: repo, assignee (the user or someone else), and whether it is a
bug, a want, or a question.

## Steps

1. **Duplicate or already done?** Search issues (open and closed) and open PRs with two
   different wordings (`gh issue list -R <repo> --state all --search "..."`,
   `gh pr list -R <repo> --search "..."`), and the code by behavior, not by wording.
   On a hit, stop and say so; for a duplicate, offer a comment on the existing issue.
2. **Bug: reproduce it** on the running app. Not reproducible: say what you saw, open
   nothing, and if an issue exists offer a `surprise: <what you saw>` comment. No way to
   reach the app: ask the user.
3. **Draft** with the template. Every value you write (status code, field, permission,
   limit) must match the code or the running app; values written from memory were often
   wrong.
4. **Decisions only the requester can make**, such as personal data leaving the system,
   money, or who may act: ask them, at most three. Do not ask about anything the planner
   can decide or the code already answers.
5. **Fresh reader.** Give a subagent with no context only the draft and ask: is the
   problem clear, is it clear when it is done, does anything say how to build it. Fix
   those three things only; it is not a request for more detail.
6. **Show and wait.** Reply in Thai: one line on what you checked, any questions from
   step 4, then the exact title and body with repo and assignee. Post when the user approves,
   in any words; after posting, give the URL. An approval given up front counts for an
   issue assigned to the user (show it with the URL after posting); one assigned to
   someone else is always shown first.

## Template

Title: one thing, specific. "Salary tab: second save returns 409", not "Fix salary bug".

```
## Problem
What is broken or missing, who is affected.
Bug: steps / expected / actual / env and URL, screenshot.
Question: what is asked, who must answer, what waits on it.

## Want
The outcome, in the requester's terms. Literal values only where the requester gave
them or the code confirms them. Name what each role that uses it can do, including the
owner or self case ("an employee sees their own salary"); a missed self case was the
most common gap found in review.

## Not doing
What a reader might assume is included but is not. Omit if nothing.

## Related
#N, similar merged PRs. For someone else's issue, where the behavior lives (page,
route, file) so they can start without asking: where, never what to change.
```

## Never in the body

- How to build it: functions to change, steps, a library, a pattern to copy.
- PR or commit layout: number of PRs, lines per PR.
- UI details nobody approved: component names, button labels, messages, file names.
- Several issues for one change a single PR will ship.

## Language

- The user's own issue: English. Someone else's: Thai as spoken in a standup, English
  technical terms verbatim, no pronouns, no ครับ/ค่ะ, no formal connectives.
- No em-dash and no AI attribution in posted text; it is posted under the user's name.
- Write nothing into the target repo.
