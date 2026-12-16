# PR body and comments

## Draft body (the plan)

```markdown
Status: done T1-T2 · next T3 · blocked: none

Fixes #N

## Approach
How, in a few lines, and the Docs facts it relies on (quote, library@version).
Not doing: what a reader might assume is included but is not.

## Cases
- [ ] Viewer cannot edit another user's salary (403) · test: salary.spec "viewer gets 403"
- [ ] Employee edits own record · test: ...

## Tasks
- [ ] T1 tracer bullet: <thinnest end-to-end path> · Done: `<command>` · Checker: <test|reviewer> · Agent: sonnet · Skills: <...> · Files: <...>
- [ ] T2 ...

## Verify (before merge)
- [ ] <gate commands the repo runs in CI>
- [ ] e2e through the real entry point, quoting the Want's values

## After merge
- [ ] <check that can only run on the deployed environment>

## Drift
- 2026-12-16 <what changed from the plan and why> ([decision](<comment link>))

## Deferred
- <outside this goal> · reason · suggested `/issue`
```

- Without an issue, replace `Fixes #N` with `## Problem` and `## Want`. One PR of
  several for one issue says `Part of #N`; the last one says `Fixes #N`.
- `Status` is updated on every push. Drift and Deferred start empty; omit a section
  with nothing in it.
- Verify holds only what can pass before merge. A check that needs the deployed app
  goes under After merge, or it stays unticked forever.

## Added at ready

```markdown
## Summary
The smallest view of the change: a diff sketch, call tree or file tree.

## Evidence
Before: <failing test / screenshot / output>
After: <passing test / screenshot / output>

## Merge danger
Door: one-way | two-way (can it be rolled back by reverting?)
Blast radius: <who or what breaks if it is wrong>

## Before merging
<anything the merger must do first; omit if nothing>
```

## Comments

One comment per event. Keep the lines that apply.

```
decision: <what was decided> (<who>, <date>)
why: <one sentence, or the data that settled it>
replaces: <link to the earlier decision comment>
body: Want edited | Drift updated | no change
```

```
surprise: expected <X>, found <Y> (<numbers, link or commit>)
impact: <what it affects>
next: <decision link | blocking | fixed in <sha>>
body: Cases/Tasks added, Drift updated | no change
```

```
blocking: <what is stuck>
options: 1) ... 2) ...
waiting on: @<who>
```

`why` and `body` are the lines most often missing: without `why` the same decision is
argued again months later, and without `body` a reader cannot tell whether the PR body
already reflects it. A decision that replaces another links it, so nobody has to search
the thread for which one is current.
