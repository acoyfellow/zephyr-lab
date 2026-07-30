# Zephyr gateway contracts

Research date: 2026-07-30

## Scope

This note compares three systems that use the word "gateway":

1. Zephyr's control-plane API gateway.
2. A Zephyr deployment or data-plane gateway.
3. An AI model gateway.

They are different contracts. Do not substitute one endpoint for another.

## Source baseline

- Zephyr documentation commit: [`49528b9`](https://github.com/ZephyrCloudIO/zephyr-documentation/tree/49528b9245f774bb70c4fb8deb7f813700434717)
- Zephyr packages commit: [`2f2d8b6`](https://github.com/ZephyrCloudIO/zephyr-packages/tree/2f2d8b6b713e1c33eb33618f0579de9712f97e2d)
- Local proof: [`experiments/01-runtime-remote-update`](../experiments/01-runtime-remote-update/RESULT.md)

The source review covered the public documentation, the agent upload strategies, application configuration, authentication, remote resolution, upload requests, publication requests, environment publication, and React Native integrations.

## Verdict

Zephyr has two real gateway seams, but neither is an AI model gateway.

| Seam | Selection mechanism | Required contract | Public support level |
| --- | --- | --- | --- |
| Control plane | `ZE_API_GATE` | Zephyr authentication, application configuration, remote resolution, logs, and build statistics | Present in source, not documented as a general plug-in API |
| Deployment data plane | Application configuration with `PLATFORM`, `EDGE_URL`, `BUILD_ID_ENDPOINT`, and related fields | Zephyr asset, snapshot, environment, and serving routes | Named BYOC providers are documented; `CUSTOM` exists in source but has no self-service guide |
| AI model gateway | External to Zephyr | Model inference API | No Zephyr source or documentation integration found |

A generic OpenAI-compatible endpoint or Cloudflare AI Gateway endpoint must not be assigned to `ZE_API_GATE`. The Zephyr agent would call Zephyr-specific routes on it and the deployment would fail.

## 1. Control-plane gateway

[`get-api-contract.ts`](https://github.com/ZephyrCloudIO/zephyr-packages/blob/2f2d8b6b713e1c33eb33618f0579de9712f97e2d/libs/zephyr-edge-contract/src/lib/api-contract-negotiation/get-api-contract.ts) makes `ZE_API_GATE` the base URL for these routes:

- `/authorize-link`
- `/websocket`
- `/application-config/:application_uid`
- `/resolve/:application_uid/:selector`
- `/logs`
- `/build-stats`
- `get-access-token-by-server-token`
- `ci-token-exchange`

The build agent sends Zephyr bearer credentials and Zephyr payloads to this service. A compatible replacement must preserve authentication, remote selection, application configuration, deployment targets, and build publication behavior.

A transparent audit proxy is a valid small experiment. It can forward the exact contract and record route names, status codes, and timing, but it must not record credentials, query values, or request bodies.

## 2. Deployment data-plane gateway

[`upload-provider-options.ts`](https://github.com/ZephyrCloudIO/zephyr-packages/blob/2f2d8b6b713e1c33eb33618f0579de9712f97e2d/libs/zephyr-agent/src/lib/node-persist/upload-provider-options.ts) defines Cloudflare, Netlify, Fastly, Akamai, AWS, and `custom` provider values. [`get-upload-strategy.ts`](https://github.com/ZephyrCloudIO/zephyr-packages/blob/2f2d8b6b713e1c33eb33618f0579de9712f97e2d/libs/zephyr-agent/src/lib/deployment/get-upload-strategy.ts) sends `custom` through the common upload strategy.

The control plane must return a compatible application configuration. Important fields include:

- `PLATFORM`
- `EDGE_URL`
- `BUILD_ID_ENDPOINT`
- `DELIMITER`
- `jwt`
- `user_uuid`
- `username`
- optional `ADDRESS_MODE`
- optional environment-specific edge URLs

The common edge service must support at least these operations:

- Obtain the current application hash list with `GET /__get_application_hash_list__?application_uid=...`.
- Upload missing content-addressed files with `POST /upload?type=file&hash=...&filename=...`.
- Upload an immutable snapshot with `POST /upload?type=snapshot&skip_assets=true`.
- Accept environment publication payloads with `POST /upload?type=envs` when that path is used.
- Serve immutable version assets and moving tag or environment assets.
- Validate the Zephyr write JWT sent in `can_write_jwt`.

Zephyr also supports path-addressed edge URLs under `/__zephyr/v1/{v|t|e}/<route-key>/`. Absolute application paths such as `/assets/main.js` need an explicit gateway rewrite in this mode.

The public documentation describes BYOC as a split system: Zephyr keeps the control plane while the customer owns the data plane. Cloudflare, AWS, Fastly, Akamai, and Kubernetes have documented integration paths; the FAQ directs other custom-provider users to Zephyr support, and Kubernetes is an Enterprise integration.

## 3. AI model gateway

No model-inference, OpenAI, LLM, or AI Gateway integration was found in the reviewed Zephyr documentation or package source. An AI gateway can still run the agents that propose a source change, but Zephyr only receives the resulting build and deploys it.

The safe composition is:

```text
AI gateway -> bounded patch proposal -> policy and proof gate -> Zephyr build and deploy -> browser verification
```

This keeps model authority separate from deployment authority.

## BYOC limits

The documented Cloudflare BYOC path is the smallest supported way to place Zephyr's data plane in a personal Cloudflare account. Zephyr's SSR Worker is currently limited to Zephyr's managed Cloudflare integration and is not supported on BYOC or custom integrations, so the first data-plane experiment must use a static application or federated remote.

## Unknowns that require Zephyr confirmation

The source proves that `UploadProviderType.CUSTOM` is handled. It does not prove that a user can provision an arbitrary custom integration without Zephyr control-plane configuration.

Before a custom data-plane build, obtain one of these artifacts from Zephyr:

- the dashboard setting that creates a custom provider;
- an application configuration example with `PLATFORM: "custom"`;
- the supported edge-worker implementation or protocol guide;
- a working custom integration that can be inspected;
- confirmation that a control-plane proxy may supply the custom application configuration.

## Recommended order

1. Run a redacted `ZE_API_GATE` transparent-proxy spike to prove the control-plane route contract.
2. Configure the documented personal Cloudflare BYOC integration and deploy one static remote.
3. Ask Zephyr to provision or document `PLATFORM: "custom"` before implementing a new edge gateway.
4. Keep the current AI model gateway outside Zephyr and give it proposal authority only.
