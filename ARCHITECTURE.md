# Architecture

## Current implementation

A React + TypeScript application built by Vite into `dist/`. All landing-page
assets are local; no wallet, signer, relay, analytics, backend or database is
contacted by the application. Relative asset URLs support static nsite hosting.
Navigation uses document anchors, so there is no server-side routing requirement.
The landing page describes planned capabilities and clearly marks applications closed.

## Intended boundaries

1. Presentation: public network information, creator portal and Studio views.
2. Domain: versioned applications, media references, editorial decisions and
   split policies. See [creator workflow](docs/creator-workflow.md).
3. Protocol adapters: signer, verified event ingestion, multi-relay publication
   and content-addressed Blossom replication. Adapters are not implemented yet.
4. Local cache: disposable indexes derived from signed events; no mandatory
   centralized database as a source of truth.

A signature authenticates authorship, not editorial permission or factual accuracy.
Studio validates authorized decision-makers independently. Payment receipts need
separate verification; a signed promise is not proof of settlement.

## Protocol review

Reviewed upstream documents on 2026-12-03:

- [NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md): event envelope,
  event IDs and signatures. Verify before caching or rendering untrusted events.
- [NIP-07](https://github.com/nostr-protocol/nips/blob/master/07.md): browser public
  key and event signing interfaces. Keys remain with the user's signer.
- [NIP-94](https://github.com/nostr-protocol/nips/blob/master/94.md): kind 1063 file
  metadata, content hashes and fallback references; not an application schema.
- [Blossom](https://github.com/hzrd149/blossom): content-addressed media protocol.
- [NIP-5A](https://github.com/nostr-protocol/nips/blob/master/5A.md): static website
  manifests; the installed `ngit nsite --help` describes publication support.

These are evolving specifications. Re-read applicable NIPs/BUDs and pin reviewed
revisions before implementing adapters. Review NIP-46 for remote signing,
NIP-44/59 for private delivery and NIP-57 for zaps before those features.
No custom event kinds or financial protocol semantics are assigned in this scaffold.

## Deployment and infrastructure

Omarchy is the local OS; Hetzner Ubuntu is available for future optional services.
Njalla manages DNS for orangepill.show. Neither VPS nor DNS is modified here.
The frontend remains statically distributable without the VPS.

Build with `pnpm build`, inspect `dist/`, and publish only that directory after
explicit production approval. Installed ngit supports `ngit nsite publish dist`;
future publication must explicitly select OPS, verified source metadata, and
multiple independent relays/Blossom servers. There are deliberately no deployment
or payment steps in CI. Keep previous manifests and artifacts for rollback;
replicate before updating the manifest, and test retrieval from each provider.

## Source and CI

GRASP/ngit is canonical; GitHub is a secondary mirror. Only the GitHub remote is
currently present. Do not invent a canonical address or publish using a default
identity. The repository-local public signer setting already selects OPS.

`.ngit/act/workflows/check.yml` and `.github/workflows/check.yml` run the same
checks. Presence of files is not evidence that a coordinator exists or CI passed.
After publication, inspect `ngit ci status <exact-commit> --json` and its trust
context. Hosted CI and canonical replication remain unverified.
