# Creator and artwork workflow proposal

Status: architecture only. No application collection, signing, upload or publishing.

## Domain records (proposed, not wire formats)

| Record                 | Minimum information                                                                                                                  | Authority                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| Creator application v1 | creator public key, display name, statement, portfolio URLs, consent/policy version                                                  | Creator                  |
| Artwork submission v1  | creator, application reference, title, description, media hashes, MIME types, byte sizes, replicas, original-work/rights declaration | Creator                  |
| Editorial decision v1  | application/submission event reference, accept/reject/request-changes, reason, policy revision                                       | Authorized Studio editor |
| Split policy v1        | work reference, recipients, integer basis points totaling 10,000, effective revision, creator consent                                | Authorized parties       |

No private contact fields belong in public application events. Decide encrypted
recipient delivery and retention before opening applications. Decentralized
publication cannot promise deletion of all copies. Explain audience, retention
and public/private fields before requesting a signature.

## Flow

1. Creator chooses a signer and reviews the exact action and audience.
2. Validate bounded text, supported URL schemes, size limits and consent.
3. Obtain a signature without receiving secret key material; independently verify
   event ID, signature, expected author, schema and action before publication.
4. Publish to configured independent relays. Deduplicate by event ID; report
   acknowledgements, failures and retryable partial success. Preserve local drafts.
5. Studio reconstructs application state from verified records. Proposed states:
   draft → submitted → changes requested / accepted / rejected. Revisions reference
   prior events. Decisions reference exact revisions and an authorization policy;
   deterministic conflict ordering and revocation semantics must be agreed first.
6. For artwork, validate file limits and MIME signatures, hash bytes locally,
   replicate to at least two independent Blossom operators and verify downloaded
   hashes before announcing metadata. Quarantine active HTML/SVG; never embed
   arbitrary creator markup. Record attribution, rights and accessible descriptions.
7. Studio decisions never rewrite creator-signed work. Publishing accepted media
   and changing revenue splits are distinct, auditable, consented operations.

## Required verification before implementation is accepted

Use test identities and mocked transport. Cover rejected signing, mismatched signer,
forged signatures, replay/duplicates, unauthorized decisions, conflicting revisions,
malicious URLs, oversized files, mismatched hashes, one-provider loss and offline
retry. Test privacy leakage and signing payload previews. Split policies need
bounds/sum/duplicate checks; settlement and reward claims require separate
receipt verification and idempotency tests before handling funds.
