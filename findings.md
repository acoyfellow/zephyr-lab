# Findings

## F-001: Zephyr resolves deployed remotes through moving URLs

The deployed host configuration replaces local remote entries with Zephyr `t-latest` remote-entry URLs. This creates the seam for a remote-only deployment experiment.

Evidence: the host build output listed separate `t-latest` URLs for the Vite, Webpack, and Rspack remotes.

## F-002: A custom Zephyr gateway is not the same as an AI Gateway

Public Zephyr contracts use gateway language for the Zephyr control plane and for Bring Your Own Cloud deployment integrations. The current application contains no LLM gateway integration. We must get the founder's exact gateway contract before connecting an AI model endpoint.

Evidence: `zephyr-edge-contract` exposes application configuration, resolution, build statistics, and deployment edge URLs. Zephyr's public Cloudflare integration uses customer-owned Workers, KV, Pages, routes, and DNS.

## F-003: An immutable host can consume a new remote release

Host build 16 first rendered Vite remote build 15 with `Release vite-r1`. A one-line remote change and `pnpm build-remote` created Vite remote build 18. The unchanged build 16 host then rendered `Release vite-r2` while the Webpack and Rspack release markers stayed on `r1`.

Evidence: `experiments/01-runtime-remote-update/receipts/iteration-1-proof.json`.

## F-004: Edge propagation requires a bounded verification retry

The baseline host briefly returned an empty root with an opaque script error immediately after deployment. The same immutable URL rendered correctly after propagation. A self-deploying agent must retry the verification gate for a fixed period. It must not treat the first edge miss as a code failure.
