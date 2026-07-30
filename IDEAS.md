# 25 Zephyr experiment spikes

Each spike has one narrow mechanism and one binary proof. Each spike stops after three iterations and must satisfy the [`experiment selection standard`](./research/experiment-selection.md).

1. **Control-plane gateway tap.** Put a redacting Cloudflare Worker in `ZE_API_GATE`, forward Zephyr's exact control-plane routes, and record only route names, status codes, and timing. Pass if Experiment 01 deploys through the proxy and the receipt contains the expected route set with no credentials or payloads.

2. **Personal edge gateway.** Implement Zephyr's common upload and path-addressed serving contract in a Worker with R2 or KV, after Zephyr provisions `PLATFORM: "custom"` for one remote. Pass if the unchanged host resolves a remote whose bytes and immutable snapshot exist only in the personal Cloudflare account.

3. **Supported Cloudflare BYOC remote.** Connect Zephyr's documented Cloudflare deployment integration to a personal account and deploy one static federated remote. Pass if the Zephyr receipt, Cloudflare resources, and browser sentinel all identify the same immutable build without using Zephyr's managed data plane.

4. **Dual-plane parity and failover.** Publish one content-identical snapshot to Zephyr's managed edge and personal Cloudflare BYOC, then point two environments at the two copies. Pass if their hashes match, the host switches to the surviving environment after one data plane becomes unavailable, and the receipt distinguishes an application-pointer change from an integration-worker rollback.

5. **Self-deploying remote.** Let an agent change one allowlisted remote file, while a broker validates the diff and runs only that remote's Zephyr build. Pass if the same immutable host URL shows the new sentinel after refresh while the host and sibling remotes keep their original build IDs.

6. **Model-gateway foundry.** Use the current AI model gateway outside Zephyr to produce three constrained visual treatments of one remote, and deploy each as a separate immutable version. Pass if every candidate has a version URL and the model gateway receives no Zephyr deployment credential.

7. **Manyface release council.** Give independent Manyface judges the three immutable candidates, their diffs, and live browser evidence, then move one Zephyr tag to the winner. Pass if the tag resolves only to the candidate supported by a quorum receipt and no losing version is deleted.

8. **Proof-locked promotion.** Make a Gateproof plan verify tests, allowed paths, a browser sentinel, and a Terrarium nonce-correlated receipt before a production environment is updated and locked. Pass if a valid bundle promotes and locks once, while a bundle with one missing proof is rejected without changing the environment pointer.

9. **Reflex rollback.** Run an Unsurf replay and runtime-error sentinel after each remote promotion, then move the Zephyr environment back to the previous immutable version on failure. Pass if an intentionally broken remote triggers one rollback and the original interaction works again without a rebuild.

10. **Composition time capsule.** Save the exact host and remote version URLs, manifests, and proof receipts as one Deja-linked composition record. Pass if a fresh browser can reproduce the old screen after all moving `latest` tags have advanced.

11. **Branch swarm.** Give three isolated Terrarium worktrees the same tiny remote task and let `workspace:*` resolve each branch's matching host and remote set. Pass if all three compositions run concurrently without cross-loading another branch or silently falling back to the default environment.

12. **Bounded patch cell.** Materialize one Zephyr version in Cloudbox, let Filepath edit only an exposed remote directory, and publish the diff as a child version. Pass if the child has a working preview and any attempted host-file write is denied and absent from the final diff.

13. **Slow evolution loop.** Use Loops YAML to request one constrained remote mutation per day, deploy every result as an immutable preview, and leave production locked for human selection. Pass after seven runs if Glance shows seven distinct candidates and production still points to the original version.

14. **Remembered failed release.** Write a Deja slip for each rejected Zephyr version with its exact failure and supersession link, then start a fresh agent on the same repository. Pass if the next proposal retrieves the current slip and does not repeat the rejected change pattern.

15. **Ephemeral task interface.** Let My AX generate a small task-specific remote, deploy it, and select it through a Zephyr environment remote override while the stable shell remains unchanged. Pass if the owner completes the task through the new surface and its source, version URL, and action receipt remain linked.

16. **Self-erasing interface.** Deploy a one-purpose remote for an approval or migration, then remove its environment pointer as soon as the signed completion receipt arrives. Pass if the interface becomes unreachable through the moving route while its immutable version remains available for audit.

17. **Living federation map.** Feed real resolve, upload, proof, promotion, and rollback events from every portfolio remote into Glance, where each remote is a luminous body whose motion and sound reflect state instead of decorative telemetry. Pass if an observer can identify one stalled proof and one rollback from the ambient scene, while Glance remains read-only and exposes no deployment command.

18. **Git as a remote origin.** Build an Artifacts-backed resolver that turns an exact Git ref and path into a cacheable federated remote entry and sibling assets. Pass if the same commit always returns the same hashes and a branch move cannot alter the immutable composition.

19. **Signed resolver shelf.** Store remote-resolution and migration adapters as Pantry recipes pinned by version and digest, and require a Witness verdict before a host can use one. Pass if an approved adapter resolves a remote and a one-byte recipe update remains blocked until it receives a new approval.

20. **Federation admission guard.** Run Guardrail against every Worker or gateway that serves federated code and bind its verdict to the Zephyr version manifest. Pass if a public endpoint with a sensitive binding and partial authentication cannot be promoted, while the corrected deployment can.

21. **Origin-bound action surface.** Deploy a remote panel that submits one pre-approved plan to an Echo session bound to the owner's already-authenticated tab, without receiving the tab credential itself. Pass if it completes the action on the pinned origin and fails closed after that tab closes or a different origin is selected.

22. **Cross-framework shape-shifter.** Have Kumo compile one canonical component contract into React, Vue, Svelte, and Solid remotes, then use Zephyr environment overrides to switch the stable host among them. Pass only if Visual Diff reports matching DOM, style, and pixels and every framework version keeps its own immutable URL.

23. **Synchronized physical rollback.** Pair a Living Artifact firmware release with the exact Zephyr remote that explains and controls it, and promote both references as one signed release record. Pass if a forced device failure rolls the firmware and UI pointers back to their prior compatible pair without rebuilding either artifact.

24. **Cross-platform mini-app release.** Deploy one React Native mini-app through Zephyr's Re.Pack or Metro integration for iOS and Android, with the web host consuming the same domain logic as a federated remote. Pass if all three surfaces report one release identity and a JavaScript-only mini-app update reaches both mobile platforms without a native host rebuild.

25. **Arcade world cartridges.** Make each Arcade level's rules, renderer, and soundscape a separately deployed Zephyr remote, so an agent can create a new world without shipping the cabinet shell. Pass if a running cabinet selects the new level through a tag, replays an old level through its immutable URL, and rolls back instantly after a deliberately bad physics release.
