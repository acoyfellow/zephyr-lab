# Experiment Loop

1. Read `status.json` and the active experiment README.
2. Freeze the claim, allowed paths, and pass condition.
3. Capture the host and remote baseline.
4. Run one bounded change.
5. Build and deploy only the named application.
6. Verify the result against the unchanged host.
7. Save the receipt and append the finding.
8. Stop after pass, falsification, or three iterations.

The next experiment consumes the previous experiment's receipt. Do not hide failed attempts.
