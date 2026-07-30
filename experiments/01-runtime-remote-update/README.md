# Experiment 01: Runtime remote update

Status: active
Iteration limit: 3

## Question

Can Zephyr update one federated remote inside an already-deployed host without rebuilding or redeploying that host?

## Claim

After a Vite remote-only deployment changes `Release vite-r1` to `Release vite-r2`, the same deployed host URL will render `vite-r2`. Its host deployment ID and the Webpack and Rspack release markers will remain unchanged.

## Applications

| Application | Bundler | Role |
|---|---|---|
| `vite-host` | Vite | Owns the text payload and loads all remotes. |
| `vite_remote` | Vite | Computes text metrics. This is the target remote. |
| `vite_webpack` | Webpack | Generates a slug. This is a control remote. |
| `vite_rspack` | Rspack | Generates a fingerprint. This is a control remote. |

The processors are intentionally simple. Their purpose is to make host-to-remote props and release identity visible.

## Scope

Iteration 1 can change only:

- `remote/src/Button.tsx`
- `receipts/`
- `attempt.json`
- `RESULT.md`

The host, Webpack remote, Rspack remote, package graph, and lockfile must not change during the remote-only update.

## Method

1. Commit and deploy the `r1` baseline with `pnpm build`.
2. Save the immutable host URL and all three release markers.
3. Change only the Vite remote marker to `Release vite-r2`.
4. Commit the bounded change.
5. Run `pnpm build-remote`. Do not run `pnpm build-host`.
6. Reload the original immutable host URL.
7. Record the rendered markers and resolved remote-entry requests.

## Pass

Pass only if all conditions are true:

- The original host URL renders `Release vite-r2`.
- The original host deployment ID is unchanged.
- The page still renders `Release webpack-r1` and `Release rspack-r1`.
- The Vite remote has a new Zephyr deployment ID.
- No host source or build command ran during the update.

## Fail

Fail if the old host stays on `vite-r1`, requires a host deployment, loads a fallback, changes a control remote, or cannot resolve the new remote.

## Run

```bash
pnpm install
pnpm build
pnpm build-remote
```

Use the full `pnpm build` only for the baseline. Use `pnpm build-remote` for the isolated update.
