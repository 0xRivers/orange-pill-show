# Contributing to OPS

Read [AGENTS.md](AGENTS.md), the [manifesto](MANIFESTO.md),
[architecture](ARCHITECTURE.md) and [security policy](SECURITY.md).

## Local workflow

Use Node 24.15.0 LTS and pnpm 11.28.8. With mise installed:

```sh
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev
mise exec -- pnpm check
```

Alternatively activate the versions in `.node-version` and `packageManager`
with your existing version manager. No environment file is required for the
landing page. `pnpm dev` binds to loopback. `pnpm preview` serves the production
build locally. Never put credentials into frontend environment variables.

Use small changes with meaningful tests, documentation and an explicit account
of limitations. Run `pnpm format` before `pnpm check`. Dependency upgrades must
update the lockfile and pass checks. Do not commit `dist/` or local credentials.

## Collaboration

GRASP is canonical; GitHub is a secondary mirror. Run `ngit --help`, then read
the workflow help it names before issues, PRs, reviews, CI or releases. PR branch
names begin with `pr/`. Verify the canonical repository announcement and hosts
before adding its remote; none is configured in this scaffold. Do not substitute
GitHub issues/PRs for canonical collaboration.

Use only the OPS identity for repository signing, selected locally or per command.
Never change global identity configuration or inspect stored private keys.
Current local signer is a public selection, not proof a signer is available.
No publishing is required to develop locally.

## Review expectations

Verify signatures and authorization at protocol boundaries, test failure paths,
keep keyboard access and readable mobile layouts, and avoid external asset
requirements. Do not implement protocol semantics from memory: cite and review
upstream specifications first. Production publication and real payments require
explicit approval.

## Licensing

The project intends to be open source, but no software/artwork license has been
selected. Maintainers must choose appropriate licenses before accepting external
contributions or distributing releases; do not assume public source grants a license.
