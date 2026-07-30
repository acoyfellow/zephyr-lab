# Zephyr feature seams and documentation drift

Research date: 2026-07-30

## Scope

This note records testable uncertainty found in Zephyr's public documentation, package source, and official agent skills. It does not treat a documented claim as runtime proof.

- Zephyr documentation commit: [`49528b9`](https://github.com/ZephyrCloudIO/zephyr-documentation/tree/49528b9245f774bb70c4fb8deb7f813700434717)
- Zephyr packages commit: [`2f2d8b6`](https://github.com/ZephyrCloudIO/zephyr-packages/tree/2f2d8b6b713e1c33eb33618f0579de9712f97e2d)

## Immutable versions and mutable routes

Zephyr documents each version as an immutable snapshot with a permanent URL. Tags, environments, and custom domains are mutable selectors that can move to another version.

The official core skill describes two publication stages: the snapshot and version URL become available first, then tags, environments, and CNAME targets update asynchronously. This matches Experiment 01's observed propagation window and means a verifier must distinguish these states:

- build and immutable version available;
- moving route not updated yet;
- moving route updated but an edge request still returns prior or mixed state;
- moving route stable across bounded retries.

A successful build alone does not prove that a consumer can resolve the new remote.

## Tag and environment behavior

Tags are condition-based selectors for the newest matching version. A locked tag stops following new matches and continues to serve the version it resolved before the lock.

An environment can follow a tag or bind a fixed version. Environment protection controls who can mutate it; environment locking rejects further mutation until an authorized user unlocks it.

The practical unknown is when selection becomes materialized. A condition-based tag can resolve during publication, route update, or request handling, and locking can capture state at a different point.

## Rollback is not arbitrary historical deployment

The rollback documentation limits incident rollback to the immediately previous successful deployment on the same target. Other documentation permits explicit deployment of any historical version to an environment.

These are separate operations and need separate receipts:

- rollback from C to B;
- explicit historical deployment from B to A;
- application pointer rollback in Zephyr;
- BYOC integration-worker rollback in the cloud provider console.

## Version-status drift

The public pages use different status vocabularies. One page lists `Active`, `Deprecated`, `Unavailable`, `Problematic`, and `Deleted`; another lists `Live`, `Available`, `Deprecated`, `Unavailable`, `Failed`, and `Rolled back`.

The pages also disagree about deprecated versions. One path permits deployment after acknowledgement, while rollback guidance excludes a deprecated prior version.

Do not infer one global status rule. Test direct immutable URL serving, dependency resolution, promotion eligibility, and rollback eligibility independently.

## Environment overrides

Zephyr documents two runtime overrides:

- remote selectors can change by environment without a host rebuild;
- `ZE_PUBLIC_*` values can change by environment without a rebuild.

The documentation describes different mechanisms for different bundlers, but the environment-overrides page often describes the mechanism as HTML import-map injection. Vite, Webpack, Rspack, and Rollup must therefore be tested independently for network requests, generated HTML, runtime values, and cache isolation.

`ZE_PUBLIC_*` values are client-visible and must never contain secrets. A separate documentation claim says non-prefixed values can remain server-side; that claim belongs to a managed SSR experiment, not a static-client or BYOC experiment.

## Remote selector precedence

The remote-dependency documentation gives label precedence as environment, then tag, then version. It then permits platform fallback to web and fallback to the default environment with the lowest order.

`workspace:*` uses build context such as branch, target, CI or local execution, and user identity to find the newest matching version. If no exact match exists, it can consume the default environment, which makes a successful build potentially unsafe.

Every `workspace:*` experiment must assert the resolved application UID and immutable version URL. A fallback that silently reaches a production or shared default remote is a failure.

## Module Federation has two contracts

Zephyr dependency mapping does not replace Module Federation configuration. These names and formats still need to align:

- package and application identity;
- remote container name;
- host remote key and import key;
- `zephyr:dependencies` mapping;
- remote library type, commonly `module` for Vite and `var` for Webpack or Rspack.

A failure can occur during Zephyr resolution, generated bundler configuration, remote container loading, or exposed-module import. A useful receipt must name the failed layer instead of recording only a browser error.

Initial publication of circular remote graphs remains operationally difficult. Zephyr's guide recommends remote-first staged builds and temporarily removing cyclic dependencies, so two-node and three-node cycles need explicit bootstrap experiments before they can be trusted.

## Low-level upload

The official SDK material presents `uploadOutputToZephyr` as the escape hatch for unsupported frameworks and custom build systems. Its public documentation does not fully specify manifest capture, Module Federation metadata, identity requirements, environment overrides, or error behavior.

Static output accepted by the upload function is not proof that SSR execution exists. Zephyr's SSR Worker remains beta, Cloudflare-only, and limited to Zephyr's managed Cloudflare integration rather than BYOC or custom providers.

## BYOC control boundaries

BYOC keeps Zephyr's orchestration and configuration control plane while moving edge workers and storage into the customer's cloud account. This creates two independent rollback domains:

- Zephyr changes which application snapshot a route serves;
- the provider changes which integration-worker implementation handles the route.

A BYOC receipt must identify which layer changed. Rolling back an application version does not roll back a broken integration worker.

## Documentation drift to verify before use

| Area | Conflicting or incomplete guidance |
| --- | --- |
| Version identity | Per-user build IDs and automatic semantic versions are described separately from global snapshot identity. |
| Dependency syntax | `zephyr:` is recommended for future registry support but examples also omit it. |
| Rspack integration | One existing-app page names the Webpack plugin, while the SDK picker and official skill name `zephyr-rspack-plugin`. |
| Cloudflare storage | Namespace examples alternate between singular and plural environment and snapshot names. |
| Deployment tokens | Older personal and server-token pages coexist with newer `ZE_CI_TOKEN` migration guidance. |
| Environment overrides | The page contains unfinished screenshots and gives a broad import-map explanation for behavior described elsewhere as bundler-specific. |

These conflicts are experiment inputs, not defects proven by this research.
