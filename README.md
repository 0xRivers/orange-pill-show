# Orange Pill Show

Open source. Open culture. Open money.

An independent media network for culture, creativity, education and human
flourishing, built around Bitcoin, Nostr and creator ownership.

## Develop

Pinned tools: Node **24.15.0 LTS**, pnpm **11.28.8**.

```sh
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev
```

Or activate those exact versions with your existing version manager.
Open the loopback URL printed by Vite. No secrets or environment setup is needed.

```sh
pnpm test         # component tests
pnpm lint         # ESLint
pnpm format       # format source and documentation
pnpm check        # lint, formatting, tests, typecheck and production build
pnpm preview      # locally inspect dist/ after building
```

## Project map

- `src/`: responsive React landing page and tests.
- `public/`: locally served assets; `dist/` is generated static output.
- [Manifesto](MANIFESTO.md), [roadmap](ROADMAP.md), [architecture](ARCHITECTURE.md).
- [Creator workflow proposal](docs/creator-workflow.md), [contributing](CONTRIBUTING.md),
  [security](SECURITY.md), [engineering instructions](AGENTS.md).
- `.ngit/act/workflows/`: canonical Nostr CI definition.
- `.github/workflows/`: secondary mirror checks. Neither workflow deploys.

Applications, artwork uploads, Studio, zap splits, funded rewards and block-based
advertising are planned, not operational. See the roadmap for acceptance criteria.

## Infrastructure and status

Local: Omarchy Linux. Future services: Hetzner Ubuntu. Domain: orangepill.show;
DNS: Njalla. Static distribution: nsite and replicated Blossom storage.

GRASP/ngit is canonical; [GitHub](https://github.com/0xRivers/orange-pill-show)
is the secondary mirror. A verified canonical remote, independent provider list
and Nostr CI coordinator are still needed. This change does not publish or deploy.

OPS public identity:
`npub1q2nuvjexlp0lcf5tqq6wtvd2usnrvmyt64gyfvge2wntdaneggws844z3p`.
Never modify the global BitcoinWalk signer or expose private key material.

Build first. Broadcast later.
