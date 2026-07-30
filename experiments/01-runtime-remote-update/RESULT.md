# Result

Decision: continue
Iteration: 1

## Gate

The `r1` baseline passed.

## Evidence

Host build 16 rendered `vite-r1`, `webpack-r1`, and `rspack-r1` with no browser error. See `receipts/iteration-1-baseline.json`.

## Finding

A new immutable host URL can briefly return mixed edge state before propagation completes. Verification needs a bounded retry instead of a single immediate request.

## Next intake

Change only the Vite remote marker to `vite-r2`. Deploy only `vite_remote`. Reload the unchanged build 16 host URL.
