# Roadmap

## 0 — Development foundation (current)

- React, TypeScript and Vite static landing page.
- Pinned Node LTS and pnpm, lockfile, lint, formatting, tests and build checks.
- Architecture and security guidance; no live applications or financial actions.

## 1 — Decentralized source and delivery

- Verify OPS repository identifier and independently operated GRASP hosts.
- Publish the canonical announcement with an explicitly selected OPS signer;
  configure canonical remote and keep GitHub as a secondary mirror.
- Enable a Nostr CI coordinator; verify signed results against exact commits.
- Rehearse static nsite publication and rollback using a test identity.
- Approve relay/Blossom replication targets and monitor independent copies.

## 2 — Creator applications

- Agree privacy and retention policy, versioned schema and event representation.
- Add signer consent, input validation, signature verification, relay failover
  and explicit partial-publication feedback using test identities.
- Acceptance: duplicate/replayed, forged, oversized and offline cases tested;
  private application information never published in plaintext.

## 3 — Original artwork and Studio

- Hash and replicate media, verify fetched bytes, attach signed metadata.
- Add attribution, rights declaration and reference to an accepted application.
- Implement authorized editorial decisions, revision history and moderation.
- Acceptance: an independent client reconstructs state from verified events;
  losing one relay or storage provider does not lose accepted work.

## 4 — Value and participation

- Versioned creator-approved zap splits, receipt verification and accounting.
- Funded rewards with budget caps, claim uniqueness and reconciliation.
- Test-only Lightning integration before any approval for real transactions.

## 5 — Bitcoin block advertising

- Define placement inventory and start/end block heights; handle reorganizations,
  underpayment, expiry and refunds. Block duration is not a wall-clock guarantee.
- Separate advertising administration from editorial authorization.

## 6 — Production and broadcasting

- Human-led programming, AI-assisted production, accessibility and operations.
- Production approval follows recovery exercises, protocol review and security tests.

## Unresolved decisions

Canonical GRASP identifier/hosts, CI coordinator, relay and Blossom operators,
application privacy/retention, editorial authority, event schemas, licensing,
wallet provider, split settlement rules and advertising commercial terms.
