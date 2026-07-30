# Iteration 1 baseline

Decision: continue

## Build

`pnpm build` exited with code 0.

Zephyr deployed:

- Webpack remote: build 13
- Rspack remote: build 14
- Vite remote: build 15
- Vite host: build 16

## Browser proof

The immutable build 16 host URL rendered all baseline markers in cmux:

- `Release vite-r1`
- `Release webpack-r1`
- `Release rspack-r1`

The host passed the 79-character payload to every remote. The browser reported no errors.

## Propagation observation

The first request returned an empty root and one opaque script error. The same immutable URL rendered correctly after the edge deployment propagated. This delay is useful experiment exhaust and must be handled by the verifier with a bounded retry.

## Next intake

Change only the Vite remote marker. Deploy only `vite_remote`. Reload the same build 16 host URL.
