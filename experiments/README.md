# Experiments

Each numbered folder is an isolated Zephyr spike.

## Folder contract

Every experiment contains:

- `README.md`: question, claim, method, and binary gate.
- `attempt.json`: fixed inputs and allowed mutation scope.
- `RESULT.md`: current decision and concise findings.
- `receipts/`: deployment IDs, URLs, command results, and verification evidence.
- Runnable applications or a direct reference to the asset under test.

## Decisions

Each iteration ends with one decision:

- `pass`: the receipt satisfies the binary gate.
- `fail`: the evidence falsifies the claim.
- `ask`: a missing external contract prevents a valid run.
- `continue`: another bounded iteration is justified.

Stop after three iterations. A dead end with a clear receipt is a useful result.

## Planned checkpoints

| # | Question |
|---|---|
| 01 | Can one remote update an unchanged deployed host? |
| 02 | Can a host pin, promote, and roll back a remote version? |
| 03 | Does `workspace:*` isolate branch and local build context? |
| 04 | Can Zephyr deploy this static application through a personal Cloudflare BYOC integration? |
| 05 | Can an AI agent perform experiment 01 with bounded scope and a verified receipt? |

Experiment 04 concerns Zephyr's deployment gateway. An LLM gateway is a separate integration unless Zephyr provides an unpublished contract.
