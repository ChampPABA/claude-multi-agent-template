Fixtures stand in for gh, the code, /code-review and the browser. Each case folder holds:
- gh-*.json: what the gh commands return
- code/: the repo's relevant source
- code-review.md / browser.md: what /code-review and agent-browser reported
Runs must not call the network; they read these files instead.
