# Experiment selection standard

Research date: 2026-07-30

This standard records how the 25 spikes in [`../IDEAS.md`](../IDEAS.md) were challenged. It protects the lab from attractive demonstrations that do not reduce a Zephyr uncertainty.

## Required shape

A selected spike must have all of these properties:

- It names one Zephyr primitive such as an immutable version, selector, tag, environment, override, lock, rollback, deployment hook, BYOC integration, or remote resolution rule.
- It uses a real Zephyr build, route, environment mutation, browser load, or provider integration.
- It defines a binary proof before implementation.
- It records the declared input, immutable version identity, mutable target identity, browser result, and relevant receipt.
- It can stop with `pass`, `fail`, or `ask` within three iterations.
- It gives agents proposal or verification authority, not unbounded production mutation authority.

## Evidence chain

Prefer this complete chain:

```text
declared selector or configuration
-> real Zephyr build
-> deployment hook or structured log
-> immutable version URL
-> resolved tag or environment URL
-> browser assertion
-> durable proof receipt
```

A build log is not proof that a moving route converged. A deployment hook is not proof that a browser loaded the expected remote. A browser screenshot is not proof that the source, snapshot, and selector correspond.

## Mutable-action rule

An agent may inspect evidence, generate a candidate, predict resolution, or propose a rollback. A human decision or an independent proof gate must authorize a mutable shared target such as a production tag, protected environment, or custom domain.

Disposable environments may permit bounded automatic rollback when the rollback gate and prior immutable version are declared before the mutation. The agent must not approve its own output from its own prose.

## Glance rule

Glance remains local and read-only. It may render verified Zephyr events as motion, color, sound, or spatial relationships, but it must not expose deployment, promotion, unlock, or rollback commands.

An ambient signal must encode a real operational distinction. A color change that follows an unverified deploy event is decorative and does not pass.

## Rejected patterns

Reject a candidate when its primary value is one of these:

- a generic AI summary, release-note writer, or dashboard wrapper;
- a static dependency graph with no runtime resolution proof;
- a visual gallery with no routing, compatibility, or recovery assertion;
- a clone of Zephyr's dashboard or control plane;
- an automatic promotion bot without independent approval and rollback evidence;
- a custom proxy that merely recreates Zephyr routing;
- an undocumented traffic-splitting product built beside Zephyr;
- provider-selection UI that does not inspect the actual data plane;
- broad screenshot collection before a specific visual invariant exists;
- hardcoded production remote URL manipulation instead of Zephyr selectors.

## Execution evidence to prefer

When a current spike reaches implementation, preserve these fields when available:

- application UID and immutable version URL;
- snapshot ID and content hashes;
- Git commit and clean or dirty source state;
- declared selector and resolved remote entry URL;
- `onDeployComplete` dependency metadata;
- structured Zephyr log or `summary.json` identity;
- tag or environment target before and after mutation;
- browser-loaded release marker and runtime error state;
- BYOC Worker, route, storage-role, and integration identity;
- bounded propagation attempts and convergence time.

Disagreement between two evidence sources must fail closed or produce `ask`. The verifier must not choose the convenient source silently.

## Why the published set remains creative

The selected set deliberately includes physical artifacts, ambient interfaces, game cartridges, generated task interfaces, model tournaments, and cross-platform mini-apps. Each survives only because it also names a Zephyr routing or versioning mechanism and a falsifiable runtime result.

The visual or agent layer is the instrument. The Zephyr uncertainty is the experiment.
