# Result

Decision: ask

## Gate

The phrase `custom gateway` is ambiguous.

## Evidence

Public Zephyr code defines `ZE_API_GATE` as the base for Zephyr-specific control-plane routes. It separately handles `PLATFORM: "custom"` with the common deployment upload strategy, while the public documentation describes named BYOC providers and sends unsupported custom-provider setup to Zephyr support.

No AI model gateway integration was found in the reviewed Zephyr documentation or package source. A generic AI Gateway endpoint is not compatible with either Zephyr contract.

See [`../../research/zephyr-gateway-contracts.md`](../../research/zephyr-gateway-contracts.md).

## Next intake

Get the exact setting, endpoint contract, application configuration, or working integration from the founder.
