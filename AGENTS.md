# Orange Pill Show — Engineering Instructions

## Mission

Build an open-source, decentralized media network
that promotes culture, education, creativity,
participation and human flourishing.

## Repository and collaboration

The canonical forge is GRASP (Git over Nostr).
GitHub is a secondary mirror.

Use ngit for issues, pull requests, reviews,
CI results and releases.

Before these tasks, run ngit --help and follow
its workflow map.

If ngit is missing, install it from:
https://ngit.dev/install

GitHub mirror:
https://github.com/0xRivers/orange-pill-show

## Official OPS identity

npub1q2nuvjexlp0lcf5tqq6wtvd2usnrvmyt64gyfvge2wntdaneggws844z3p

Use repository-local signing configuration.
Never modify global Nostr identity settings.

## Infrastructure

- Local development: Omarchy Linux
- AI engineering: Codex
- VPS: Hetzner Ubuntu
- Domain: orangepill.show
- DNS: Njalla
- Source distribution: ngit, GRASP and GitHub
- Website distribution: nsite and Blossom

## Architecture principles

- Nostr-native by design.
- Distribute events across independent relays.
- Replicate media across independent Blossom servers.
- Creators own their identities and content.
- Avoid mandatory centralized databases.
- Prefer open protocols and existing NIPs.
- Make builds reproducible.
- Avoid single points of failure.

## Product principles

- Creators apply and submit original artwork.
- Studio manages editorial decisions and zap splits.
- Fans can send sats and earn funded rewards.
- Advertisers purchase Bitcoin block advertising.
- Programming is independent of advertising.
- AI amplifies human creativity.

## Security

- Never expose or commit private keys.
- Never access unrelated Nostr identities.
- Use test identities during development.
- Require approval for production deployments.
- Require approval for real financial transactions.
- Do not bypass security controls.
- Verify signatures and payment receipts.

## Development priorities

1. Local development and source control.
2. Decentralized repository replication.
3. CI/CD and reproducible builds.
4. Creator application portal.
5. Artwork submissions and editorial Studio.
6. Zap splits and Lightning integration.
7. Community rewards.
8. Bitcoin block advertising.
9. AI production and broadcasting.

Build first. Broadcast later.

## Definition of done

Every implementation must include appropriate
tests, documentation, security considerations
and a report of unresolved issues.

Do not claim success without verification.

## Development commands

Use Node 24.15.0 LTS and pnpm 11.28.8; versions are pinned in mise.toml,
.node-version and package.json. Run pnpm install --frozen-lockfile, pnpm dev,
and pnpm check. Format changes with pnpm format. Build output is dist/.
Verify upstream specifications before implementing protocol behavior.
Never modify the global BitcoinWalk signer. VITE_* values are public.
Do not publish to production or initiate real payments without explicit approval.

## Public backlog (OPS-06)

The GitHub Pages site publishes only the public backlog, never the main OPS app.
Run `node --test scripts/public-backlog-tests.mjs` then
`node scripts/build-public-backlog.mjs` with Node 24.15.0 LTS.
Inputs are docs/project-backlog.md and docs/public-backlog-descriptions.json;
output is public-backlog-dist/index.html. Priorities are explicit P1/P2/P3.
Keep public copy free of private operational details and secrets. Review every
published field; automated patterns are only a supplementary check.
Keep OPS-06 In progress until the deployment workflow and public URL are verified.
See docs/development-handover.md for acceptance evidence and recovery commands.
