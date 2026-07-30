# Iteration 1 result

Decision: pass

## Change

Commit `f2d80c9` changed one line in `remote/src/Button.tsx`:

- Before: `Release vite-r1`
- After: `Release vite-r2`

The host, Webpack remote, Rspack remote, and lockfile did not change.

## Deployment

`pnpm build-remote` built and deployed only `vite_remote`.

- New Vite remote: build 18
- Existing host: build 16
- Host build command: not run

## Runtime proof

The unchanged build 16 host URL rendered:

- `Release vite-r2`
- `Release webpack-r1`
- `Release rspack-r1`

The browser loaded the Vite remote from Zephyr's moving URL:

`https://t-latest-jordan-jug5-vite-remote-zephyr-lab-acoyfellow-ze.zephyrcloud.app/remoteEntry.js`

The browser reported no errors.

## Conclusion

Zephyr updated one edge-deployed federated module without rebuilding or redeploying the host. The unchanged host resolved the new Vite remote through the moving `t-latest` URL after refresh.
