# Result

Decision: pass
Iteration: 1

## Gate

An unchanged deployed host resolved a newly deployed Vite remote release.

## Evidence

- Baseline host: build 16
- Baseline Vite remote: build 15, marker `vite-r1`
- Updated Vite remote: build 18, marker `vite-r2`
- Host rebuild: none
- Control markers: `webpack-r1` and `rspack-r1`
- Browser errors: none

See `receipts/iteration-1-proof.json` for hashes, URLs, and all binary gates.

## Finding

Zephyr gives an existing host a moving remote-entry URL. A remote-only build updates that URL. The host receives the new remote after refresh without a new host artifact.

## Next intake

Experiment 02 should pin the host to a fixed remote version, promote a newer version through a tag or environment, and roll back to the baseline.
