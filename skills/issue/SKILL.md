---
name: issue
description: Draft one GitHub issue (a problem, a want, or a question waiting on someone) from what the user typed or from the conversation so far, check it is not a duplicate and not already built, verify every value against the code or the running app, have a fresh reader check the draft, show it, and post only on the user's word. Runs only when the user types /issue.
disable-model-invocation: true
argument-hint: "[what is wrong or wanted] [@assignee] [owner/repo]"
---

# issue

An issue holds the problem, never the solution. The plan, the fix and the PR layout are
decided later by whoever does the work, after reading the code. Issues that prescribed a
fix were the ones reversed in review or closed as wrong scope: a library call named in the
issue became two cache bugs, "under ~400 lines per PR" became seven stacked PRs, steps from
a guessed reading of a third-party API had to be undone after deploy.

## Input

`/issue <text>`: the text is the topic. `/issue` alone: take the topic from this
conversation (a gap that was just found, a skill or feature someone said is missing).
Several separate topics: ask which, or offer one issue each.

Ask only for what is missing, one question at a time:
- **Repo**: the repo the conversation is in, else ask.
- **Assignee**: the user, or someone else. This sets the language (below).
- **Kind**: bug, want, or question waiting on someone else.

## Steps

1. **Duplicate or already done?** Stop and say so when any of these hits:
   - an issue, open or closed, about the same behavior: `gh issue list -R <repo> --state all --search "<words>"`, and search twice with different words, since titles rarely match;
   - an open PR already doing it: `gh pr list -R <repo> --search "<words>"`;
   - the code already does it: search by behavior (the route, the screen, the rule), not by the issue's wording.
   For a duplicate, offer a comment on the existing issue instead.
2. **Bug: reproduce it** on the running app (agent-browser, curl against the dev URL, or the
   app run locally). Not reproducible: report what you saw and open nothing; if an issue
   for it already exists, offer a `surprise: <what you saw>` comment on it. No way to reach
   the app: ask the user; don't skip this.
3. **Collect evidence**: URL, screenshot path, repro steps, related `#N`, merged PRs that
   did something similar. For someone else's issue, add where the behavior lives (the page,
   the route, the file that renders it) so they can start without asking. Where it lives,
   never what to change in it.
4. **Draft** with the template below.
5. **Verify every value** in Want against the code or the running app: status codes,
   field names, limits, labels, HTTP methods. Values written from memory were often wrong
   (409 where the api returns 400, PATCH where it is PUT). A value that depends on a
   decision not yet made (a file name, a label, which rows) is a question for the user,
   not a guess: list it as open in step 7 and keep it out of the body until answered.
  The case itself stays in Want (empty result, who may do it), so it is not forgotten;
  only its value waits for the answer.
6. **Fresh reader.** Spawn a subagent with no context. Give it only the draft and ask:
   what is unclear, what in Want can't be checked as pass or fail, what tells the reader
   how to build it. Fix what it finds. It reads only the draft, on purpose: a reader who
   has seen the code fills the gaps without noticing them.
7. **Show and wait.** Reply in Thai: a one-line summary, what you checked (searches,
   repro, values), what the fresh reader found and what you fixed, then the exact title and
   body that will be posted, with repo and assignee. Post only when the user says ok or
   โพสต์. Edits: apply them, show again. After posting: the issue URL, one line.

## Template

Title: one thing, specific. "Salary tab: second save returns 409", not "Fix salary bug".

```
## Problem
What is broken or missing, who is affected.
Bug: steps to reproduce / expected / actual / where (env, URL), screenshot.
Question: what is asked, who must answer, what waits on it.

## Want
Literal, checkable values. Cover each case that applies:
- the success path, including the owner or self case ("an employee sees their own salary")
- validation (exact rule and message), permission (who gets 403), not found (404),
  conflict (409), empty state
A case whose value is still open stays as a line: "- no rows to export: (open, question 2)".

## Not doing
What a reader might reasonably assume is included but is not. Omit if nothing.

## Related
#N, example PRs. Someone else's issue: where the behavior lives.
```

## What never goes in

- How to fix it: functions to change, steps, a library or call to use, a pattern to copy.
- PR or commit layout: number of PRs, lines per PR, one commit per X.
- A design for a page that has no approved preview or signoff yet: say what the user must
  be able to do; layout comes from the signoff. Issues that specified a page before anyone
  saw it were rejected at the preview.
- Component names (Alert, toast, Spinner) and on-screen wording nobody approved. Quote UI
  text only when it already exists in the code or a signoff; otherwise list it as an open
  question for the user.
- Several issues for one change a single PR will ship: write one issue. Split only for
  parts that ship or get approved on their own.

## Language

- The user's own issue: English.
- Someone else's: Thai as said in a spoken standup, English technical terms verbatim,
  plain facts ("แก้ X"). No pronouns, no ครับ/ค่ะ, no formal connectives, no formulaic
  opener or closer.
- Posted text, either language: no em-dash, no AI attribution or trailer. It is posted
  under the user's name and reads as theirs.
- Write nothing into the target repo; the issue is the only output.
