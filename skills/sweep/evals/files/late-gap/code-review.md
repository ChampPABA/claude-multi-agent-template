/code-review 64 findings:
1. PersonalTab: when GET /employees/:id/personal returns 404 (employee has no personal record yet) the tab renders "โหลดไม่สำเร็จ" and no edit button. Same in SalaryTab.
2. LeaveTab: input accepts 0.3 days; Want-adjacent validation says 0.5-day steps (issue comment from round 1 accepted).
