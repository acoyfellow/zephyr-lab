# Findings

## F-001: Zephyr resolves deployed remotes through moving URLs

The deployed host configuration replaces local remote entries with Zephyr `t-latest` remote-entry URLs. This creates the seam for a remote-only deployment experiment.

Evidence: the host build output listed separate `t-latest` URLs for the Vite, Webpack, and Rspack remotes.

## F-002: A custom Zephyr gateway is not the same as an AI Gateway

Public Zephyr contracts use gateway language for the Zephyr control plane and for Bring Your Own Cloud deployment integrations. The current application contains no LLM gateway integration. We must get the founder's exact gateway contract before connecting an AI model endpoint.

Evidence: `zephyr-edge-contract` exposes application configuration, resolution, build statistics, and deployment edge URLs. Zephyr's public Cloudflare integration uses customer-owned Workers, KV, Pages, routes, and DNS.
