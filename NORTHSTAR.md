# North Star

An AI system changes one federated module, proves the change, deploys only that module, and verifies that an unchanged host resolves the new edge release.

## Final gate

The claim passes only when one receipt proves all of these conditions:

1. The AI changed only allowed files in one remote application.
2. The remote passed its local build and public module contract.
3. Zephyr deployed only that remote application.
4. The host deployment ID did not change.
5. The same host URL loaded the new remote release after a refresh.
6. The other remote release markers did not change.
7. The receipt contains no credential or token.

A generated patch is not proof. A successful build is not proof. A new host deployment does not pass the gate.
