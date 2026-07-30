# Experiment 04: Personal Cloudflare gateway

Status: ask
Iteration limit: 3

## Question

What did the Zephyr founder mean by a custom gateway, and can this lab use it without mixing personal work with an employee deployment path?

## Known contracts

Zephyr exposes two public gateway-shaped seams:

1. A Bring Your Own Cloud deployment integration. Zephyr keeps its control plane and deploys the data plane through a customer-owned Cloudflare account.
2. The `ZE_API_GATE` control-plane endpoint override used by Zephyr's build agent.

A Cloudflare AI Gateway is a third, separate system for model inference. The current Zephyr application does not use an LLM or an AI Gateway.

## Ask gate

Get one exact artifact from the founder before implementation:

- the dashboard setting name,
- the environment variable name,
- the endpoint contract,
- or a working example.

Do not send a generic AI Gateway URL to `ZE_API_GATE`. The contracts are incompatible.

## Candidate claim

If the founder means BYOC, a static Vite remote deployed through Zephyr can store and serve its assets from Jordan's personal Cloudflare account while Zephyr still resolves it from the unchanged host.

## Candidate pass

- Zephyr reports a successful remote deployment through the personal integration.
- The deployment URL serves `zephyr-manifest.json` and `remoteEntry.js`.
- The unchanged host resolves and renders the remote.
- No employee gateway, account, domain, token, or registry appears in the repository or receipt.

## Constraints

Use a static client application. Zephyr public docs state that its current SSR Worker path does not support BYOC.
