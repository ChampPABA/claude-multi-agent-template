---
name: build
description: Plan and carry out the user's own coding work, from a problem to a ready pull request. Decides whether the work needs a written plan, plans it in plan mode (spike when the approach is unknown, tracer bullet first, riskiest next, a runnable Done check and a list of cases per change), opens one draft PR whose body is the plan and the running record, builds it task by task with checks the worker cannot mark itself, keeps every fix for the goal inside that PR, and stops at ready for the user to merge. Runs only when the user types /build.
disable-model-invocation: true
argument-hint: "[#issue ... | what to build] [owner/repo]"
---

# build

The issue (if any) holds the problem. The pull request holds the solution and is the
record of the work: plan, progress, what changed from the plan, evidence. One goal is
one PR. Past work went wrong in five repeated ways, and most rules below exist to stop
one of them: fixes found in review went into new issues and PRs instead of the open PR,
checks that could only run after merge were never ticked, nobody could tell from the PR
how far the work had got, edge cases were found only in review, and decisions made
mid-way never reached the PR body.

Needs `git`, `gh` signed in, and plan mode. Context7 is optional (see Docs facts).

## 1. Input

- `/build #12 #14`: read each issue with `gh issue view <n> --comments`. Text: that
  text plus the conversation. Nothing: take the work from the conversation.
- Repo from the argument or the current checkout. Base branch: the branch the repo's
  recent PRs merge into (`gh pr list --state merged -L 5 --json baseRefName`), often
  `development`; otherwise the default branch.
- An open PR for this goal already exists (`gh pr list --search`): continue it from
  its body. Never open a second PR for the same goal.
- A bug: reproduce it on the running app or with a failing test first. It does not
  reproduce: say what you saw and stop.

## 2. Plan or just do it

Decide, and say it in one line with the reason, for example "Plan mode: two repos and a
permission change" or "Short plan: one file, one test". The user can overrule it.

- Plan mode when the approach is unclear, the work could need more than one PR, it
  touches permissions, personal data, money or a data migration, or the user asks.
- Otherwise a short plan in chat: the tasks, each with its Done command, and the cases
  that apply. Wait for ok, then go to step 4.

## 3. Plan (plan mode)

Write the plan as the draft PR body from `references/pr-body.md`, so the approved plan
becomes the PR without being rewritten.

- **Spike first when the approach is unknown**: a time-boxed throwaway experiment that
  answers the one question the plan depends on. Report the answer, delete the code,
  then plan.
- **Docs facts**: for each library or API behavior the plan relies on, look it up once
  (context7 when available, else the installed package source or the official docs)
  and write the quote with `library@version`. Workers receive these facts in their
  prompt and do not look them up again. Plans written from memory were often wrong
  about versions and defaults.
- **Reuse first**: search the code for the behavior, not the wording (codegraph when
  the repo has an index). What already exists (a route, query, table, permission) gets
  extended, never copied into a parallel one; a new one needs its reason in Approach.
  Extending includes access: letting a new caller (the user on their own record) use
  an existing route is usually a change to its permission check, not a new route.
  Say what you found and where you looked, also when it changes the work.
- **How many PRs**: one per part that can merge and deploy on its own (separate repos
  are separate PRs; the api merges before the web that calls it). Never split by size
  alone, and never open issues to hold the parts.
- **Order by risk**: T1 is a tracer bullet, the thinnest path through every layer with
  one check through the real entry point (route, page, CLI). Then the riskiest or least
  known task, so a wrong approach shows up while little is built. Keep tasks small while
  risk is high; they can grow once the shape is proven.
- **Each task names**:
  - `Done:` a command that fails now and passes when the task is done.
  - `Checker:` the test or build that runs it, or a fresh-context reviewer for what no
    test can see. Never the worker that wrote the code.
  - `Agent:` the model: haiku for mechanical edits, sonnet for ordinary work, opus for
    subtle or risky logic.
  - `Skills:` skills the worker invokes before coding (a TDD skill when the task is test
    driven), if any are installed. The approved plan's Cases are the agreed test
    seams: a worker does not stop to confirm seams with the user.
  - `Files:` and, for a database, tables and columns.
- **Cases**: list the ones that apply, each with the test that covers it: who may not
  act (including a user acting on their own record), each status the data can be in
  (pending, revoked, expired, former...), each error response with the exact code from
  the code, double submit or two tabs or a retry, an empty list and an unknown id.
  These were most of what review found after the fact. A case whose right answer
  nobody has given (may the old manager still see it after a team move?) is a
  question for the requester, not a case you settle (see step 6).
- **Fresh reader**: before leaving plan mode, give a subagent with no context only the
  plan and ask what is unclear, missing, contradictory or untestable. Fix those points;
  it is not a request for more detail.
- **Last line**: "Approve = open a draft PR on `<repo>` from `<branch>` into `<base>`.
  Nothing else is posted." Add "Merge into `<base>` when green: yes (you said so)" only
  when the user gave a merge approval up front and `<base>` is not `main`. The user can edit the plan (Ctrl+G) before approving.

## 4. Open the draft PR

After approval: `git pull --ff-only`, branch `<type>/<issue>-<slug>` (or
`<type>/<slug>` without an issue), `git commit --allow-empty -m "chore: start"`, push.
Show the PR title and body in chat, then `gh pr create --draft --base <base>
--body-file <file>`. Without an issue the body carries Problem and Want; never create
an issue just to have a number to link.

## 5. Build

- The main session plans, dispatches and checks. Give a task to a worker (a subagent on
  the plan's model) when it is sizeable or can run in parallel with another task on
  different files; do a task of a few edits yourself. Each worker re-reads what it
  needs, so it costs time and tokens. Run tasks in parallel only when they touch
  different files. Worker prompt: the task verbatim, its Docs facts, the skills to
  invoke first, its Done command.
- Worker loop: run Done and show it failing for the right reason, make it pass, commit.
  Workers never push, comment, or open PRs or issues.
- The main session re-runs Done and reads the diff. A failure goes back to the worker
  with the output, up to 2 fix rounds. Still failing: stop, post a `blocking:` comment
  with the options, and tell the user. Two failed fixes usually mean the plan is wrong,
  not the code.
- After each task: tick its box, update the Status line, push. Someone who opens the PR
  after a stopped session must be able to see what is done, what is next and what is
  blocked.
- A reviewer prompt ends with "report only gaps that affect correctness or the Want;
  skip style". A reviewer asked to find problems always finds something, and fixing
  every finding adds layers nobody needs.

## 6. When the work departs from the plan

- Post a `decision:` or `surprise:` comment in the format from `references/pr-body.md`
  and add a dated Drift line to the body that ends with the comment link (write
  `(comment link)` until it is posted, then replace it). The comment keeps who, when and
  why; the body stays the current truth.
- When the user tells you what to do about it ("fix it", "use X"), that is their
  decision: post `decision: ... (<user>, <date>)` with `why:`. `surprise:` is for facts
  nobody chose; logging a user's choice as a surprise loses who decided it.
- Who may see or do something, which personal data shows, and money are the
  requester's call, not yours, whoever raised it: a review, a test, or you while making
  a fix complete (the old manager losing access too). Build exactly what the user
  stated and leave existing behavior as it is. Every other rule of that kind goes in
  `blocking:` with the options and `waiting on:` the requester (or ask the user), and
  stays out of the plan until answered; keep building the rest. A default that approving the plan would
  accept is still picking it yourself, and it is how the same rule gets argued again
  after merge.
- Anything inside the goal (the Want of the issue or PR) is fixed in this PR, also when
  review or testing finds it late. Only what lies outside the goal goes under Deferred
  with a reason; offer an issue for it and, on the user's yes, run the issue skill.

## 7. Ready and after

- Tasks, Cases and Verify are ticked; After merge stays open. Add Summary, Evidence and
  Merge danger to the body. Rebase on the base branch, push, `gh pr ready`.
- `gh run watch --exit-status` on the PR's run. Red: fix in this PR and watch again.
  Green: tell the user it is ready to merge, with anything under Before merging.
- Merge when the user says so for this PR, or when they approved merging up front (in
  the `/build` message or the plan) and the base is not `main`: then merge as soon as
  CI is green and review has no critical finding, without asking again. Into `main`
  an up-front approval does not count: ask the user once before merging (where a hook
  already prompts at merge time, that prompt is the one ask). Never approve your own
  PR, and never run `gh pr ready` and `gh pr merge` in one command. A feature merges
  into `development` as a squash; a commit series rebase-merges, after dropping the
  empty start commit. After the merge, delete the local and remote branch and remove
  its worktree if it has one, then watch the deploy run once
  and report pass or fail with the log. After-merge boxes are ticked when those checks
  are done on the deployed environment.

## Writing on GitHub

Everything is posted under the user's name: no AI attribution (no `Co-Authored-By`, no
"Generated with"), no em-dash. Name the real decider in a comment when it is not the
user.
