/code-review 90 findings:
1. Removing the last admin of a team is allowed; the team is left with no admin.
2. Member view shows the remove button (hidden only by CSS), clicking it calls DELETE and succeeds in MSW.
3. No CSV export of team members (other team pages have one).
