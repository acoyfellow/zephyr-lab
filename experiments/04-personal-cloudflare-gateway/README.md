# Experiment 04: Personal Cloudflare gateway

Status: ask
Iteration limit: 3

## Question

What did the Zephyr founder mean by a custom gateway, and can this lab use it without mixing personal work with an employee deployment path?

## Known contracts

Zephyr exposes two gateway layers:

1. `ZE_API_GATE` selects the Zephyr control-plane base URL. A replacement must implement Zephyr authentication, application configuration, remote resolution, logs, and build-statistics routes.
2. Application configuration selects the deployment data plane. Zephyr documents named BYOC providers, and its agent source accepts `PLATFORM: "custom"` through the common asset and snapshot upload contract.

A Cloudflare AI Gateway is a third, separate system for model inference. The current Zephyr application does not use an LLM or an AI Gateway, and no model-gateway integration exists in the reviewed Zephyr source.

Read [`../../research/zephyr-gateway-contracts.md`](../../research/zephyr-gateway-contracts.md) for the route and upload contracts.

## Ask gate

Get one exact artifact from the founder before implementation:

- the dashboard setting name,
- the environment variable name,
- the endpoint contract,
- or a working example.

Do not send a generic AI Gateway URL to `ZE_API_GATE`. The contracts are incompatible.

## Candidate claims

- If the founder means supported BYOC, a static Vite remote can store and serve its assets from Jordan's personal Cloudflare account while Zephyr still resolves it from the unchanged host.
- If the founder means `ZE_API_GATE`, a redacting transparent proxy can prove the control-plane route contract without changing deployment behavior.
- If the founder means `PLATFORM: "custom"`, Zephyr must first provision or document the application configuration and edge-worker contract.

## Candidate pass

- Zephyr reports a successful remote deployment through the personal integration.
- The deployment URL serves `zephyr-manifest.json` and `remoteEntry.js`.
- The unchanged host resolves and renders the remote.
- No employee gateway, account, domain, token, or registry appears in the repository or receipt.

## Constraints

Use a static client application. Zephyr public docs state that its current SSR Worker path does not support BYOC.
