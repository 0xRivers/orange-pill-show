# Security policy

## Current scope

This scaffold is a public static landing page. It does not collect applications,
request signatures, upload media, connect wallets or process payments.

Never access, expose or commit private keys. Never access unrelated identities or
modify the global BitcoinWalk signer. Use repository-local OPS selection and test
identities for development. Do not place secrets in `VITE_*` variables: Vite embeds
them in public browser bundles. `.env.example` contains public metadata only.

Production deployments and real transactions require explicit approval. CI must
never inherit wallet/signing credentials. Review dependencies and lockfile updates;
builds use a pinned toolchain and frozen lockfile. Do not run untrusted PR code
with production credentials. Serve production assets over HTTPS with appropriate
security headers; hosting header configuration must be verified before deployment.

## Future trust boundaries

- Verify Nostr IDs/signatures, schemas, authors, authorization and replay semantics.
- Treat relay data, media URLs and metadata as untrusted; escape text, bound inputs
  and prevent script injection, unsafe schemes and server-side request forgery.
- Verify Blossom bytes against content hashes and maintain independent replicas.
- Explain public permanence and privacy before publishing creator information.
- Verify payment receipts, amount, recipient, purpose and uniqueness; cap funded
  reward budgets and reconcile settlement. Never equate a request with payment.
- Keep editorial authority separate from advertising and financial administration.

## Reporting

A private security contact has not yet been established. Do not publish exploits,
secrets or personal information in public Nostr issues. Contact a known OPS
maintainer through a previously verified private channel to establish disclosure.
Publish only a non-sensitive notice if no private route is available.

There is no production service or supported release policy yet. Before launch,
establish private reporting, response ownership, review windows and recovery drills.
