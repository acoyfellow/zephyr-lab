# Zephyr Lab

A public collection of small, isolated experiments for learning Zephyr Cloud.

Each experiment tests one claim. It keeps the runnable applications, exact commands, deployment URLs, and a result. Failed experiments remain useful assets.

## North Star

An AI system changes one federated module, proves the change, deploys only that module, and verifies that an unchanged host resolves the new edge release.

Read [`NORTHSTAR.md`](./NORTHSTAR.md) for the acceptance gate.

## Experiments

| # | Experiment | Status | Claim |
|---|---|---|---|
| 01 | [Runtime remote update](./experiments/01-runtime-remote-update/) | Active | A remote-only deployment changes an unchanged host at runtime. |

## Work on an experiment

```bash
cd experiments/01-runtime-remote-update
pnpm install
pnpm build
```

Start with [`experiments/README.md`](./experiments/README.md). Copy [`experiments/_template`](./experiments/_template/) for a new spike.

## Rules

- Test one uncertainty per experiment.
- Use real Zephyr deployments.
- Define the binary gate before changing code.
- Limit an experiment to three iterations.
- Save evidence, including failures.
- Never save credentials or raw tokens.
