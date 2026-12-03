# OPS-06 — Public backlog handover

## Scope and operation

This milestone publishes the backlog dashboard only, at
https://0xrivers.github.io/orange-pill-show/. The React application and its
uncommitted dependencies/configuration are deliberately outside this commit.
GRASP remains the intended canonical forge; GitHub is the secondary mirror and
the explicitly authorized Pages host. No Nostr publication or signer changes.

Use Node 24.15.0 LTS. No package installation is needed for this milestone:

```sh
node --test scripts/public-backlog-tests.mjs
node scripts/build-public-backlog.mjs
```

Open public-backlog-dist/index.html locally. List mode works without JavaScript.
JavaScript enables combined search/priority/stage/status filters, counter
shortcuts, Kanban mode and dependency navigation. Dependency links clear filters,
open the target and move keyboard focus to its summary. Ticket nodes are moved,
not duplicated, so expansion state and unique anchor IDs survive view changes.
Desktop Kanban scrolls within the board; on phones columns stack vertically.
Counters show total status counts; results and Kanban column counts reflect filters.

## Inputs and dates

Edit the Markdown table and matching reviewed public JSON descriptions. Every
ticket needs an OPS identifier, known stage/status, explicit P1/P2/P3 priority and
valid dependencies. The generator rejects missing/orphan descriptions, duplicate
IDs, unknown references and dependency cycles. It renders text with HTML escaping,
not Markdown execution. Status labels accompany color indicators.

Dates are the newest Git author dates of committed additions/changes to each
backlog row or JSON description entry, in YYYY-MM-DD format. Builds do not
substitute today's date. Uncommitted new records show “Not yet recorded”; full
checkout history is required in CI. Keep description entries on their own lines.
Changing uncommitted content does not advance its committed date.

Only reviewed table fields and description values are rendered, not acceptance
notes or arbitrary documentation. Pattern checks reject common keys, email
addresses, IP addresses and private paths in inputs; they do not prove absence
of sensitive information. Human review of source and generated output remains
required. No external fonts, scripts, media, tracking or runtime API requests.

## Reference and licensing

The reference was https://bitcoinwalk.github.io/web/index.html. On 2026-12-03,
GitHub's license endpoint reported AGPL-3.0 for BitcoinWalk/web:
https://github.com/BitcoinWalk/web/blob/main/LICENSE (blob
0ad25db4bd1d86c452db3f9602ccdbe172438f52).
The supplied generator contained BitcoinWalk-specific code and assets. It was
replaced with an original OPS implementation; no upstream code, logo or assets
are shipped. Selecting an overall OPS project license remains a maintainer task.

## CI and publication

.github/workflows/backlog-pages.yml checks and generates the dashboard with no
pnpm or application build. It uses full Git history, uploads only
public-backlog-dist, and grants Pages write/OIDC permissions only to the deploy
job. Pull requests validate/build but cannot deploy. Pushes of milestone files
to main and manual dispatch deploy the dashboard. No wallet or signer credentials
are needed. The GitHub Pages API confirmed workflow mode and the expected URL.

If publishing is interrupted, run from the repository after reviewing changes:

```sh
git push origin main
gh run list --repo 0xRivers/orange-pill-show --workflow backlog-pages.yml --limit 5
gh workflow run backlog-pages.yml --repo 0xRivers/orange-pill-show --ref main
# Substitute the exact run ID from the list:
gh run watch RUN_ID --repo 0xRivers/orange-pill-show --exit-status
curl --fail --location https://0xrivers.github.io/orange-pill-show/
```

Do not mark OPS-06 Done based on a successful push alone. Require a successful
Pages deployment of the exact implementation commit and verify the live page.
Rollback by reverting the milestone commit or restoring the previous reviewed
tracker/dashboard version, then redeploying this workflow. Never publish dist/.

## Verification record

Local Node 24.15.0 regression suite: 8/8 passed. Tests cover ticket validation,
dependency cycles, escaping/privacy patterns, combined filters, reset, counters,
view switching, dependency reveal/focus, deterministic builds and real temporary
Git history. The first sandbox attempt failed with spawnSync Git EPERM; the same
tests passed outside the restricted sandbox. No implementation failure was hidden.

Generated HTML was also exercised with the existing local jsdom installation:
30 ticket nodes, filters, Kanban/list movement, preserved expansion, reset and
dependency focus passed. Formatting initially exposed overly strict table-header
spacing; the parser was fixed and a regression assertion added.

Deployment verification and final acceptance are recorded below after publishing.
A browser surface is not currently connected; physical mobile layout and visual
rendering need a browser check. DOM behavior can be exercised locally using the
existing app's jsdom dependency, which is not required by the committed tests.

## Deployment acceptance — 3 December 2026

Implementation commit: `e2817bebab811d178e8a7acc9cde0cc7b0f7eb9b`.
Pushed to the existing `origin` GitHub mirror on `main`.
[Workflow run 47018531171](https://github.com/0xRivers/orange-pill-show/actions/runs/47018531171)
concluded success for that exact SHA: regression tests, artifact build and Pages
deployment all passed. Deployment completed at 02:18:11 UTC.

The public URL https://0xrivers.github.io/orange-pill-show/ returned the OPS
dashboard. Downloaded HTML matched the local committed generator output exactly,
including 30 OPS tickets and Git-derived dates, with no BitcoinWalk branding.
OPS-06 was marked Done only after that deployment and URL verification.
The completion-record commit triggers another backlog-only deployment.

No main application files, package files, private keys or unrelated skill files
were staged. No production application deployment, Nostr broadcast, payment or
global signer modification occurred. Remaining limitation: DOM tests passed,
but physical browser/mobile visual inspection was unavailable.

## Official branding update — 3 December 2026

The supplied original logo was downloaded from
https://blossom.jumble.social/b97bf75bd9fe7288212373b769b8bcac5b9342ba18cdd469cceecc36502a39b1.png.
Its SHA-256 matches the content-addressed URL:
`b97bf75bd9fe7288212373b769b8bcac5b9342ba18cdd469cceecc36502a39b1`.
The 1536 × 1024 PNG is preserved byte for byte, including its black background,
orange/white colours and neon glow. Responsive widths and automatic height
preserve the complete image without cropping or filters.

The official slogan is THE SHOW MUST GO ON, displayed on the dashboard and in
its footer, and in the local application's branding. The Pages generator copies
the PNG into brand/ and regression tests compare the original and emitted bytes.
Changes to the logo trigger the Pages workflow. Tickets, priorities, statuses,
dependencies and dashboard interactions are unchanged.

The application source remains part of the pre-existing uncommitted scaffold;
its branding was updated locally without including the rest of that work in the
dashboard commit. Only the backlog dashboard is published by this workflow.

## Transparent logo and compact placement

At the user's request, a transparent display derivative was created using the
built-in image editing tool. The original source PNG remains unchanged.
Display asset: public/brand/orange-pill-show-transparent.png (1774 × 887 RGBA).
Editing prompt: remove the black background and empty interior; preserve the
ORANGE PILL SHOW lettering, orange/white palette, Bitcoin glyph and pill border;
retain a restrained edge glow on a transparent canvas. Earlier edits with a
translucent backdrop were rejected. Alpha inspection confirms fully transparent
pixels in the selected variant.

Both headers use a compact 176px logo, reduced to 128px on phones, without CSS
filters, outlines or added shadows. The app header/footer use dark surfaces to
maintain white-letter visibility; its footer logo is 144px. Aspect ratio remains
automatic. The backlog generator copies the derivative unchanged and the Pages
workflow triggers on changes to both the source and transparent assets.
Original source hash remains b97bf75bd9fe7288212373b769b8bcac5b9342ba18cdd469cceecc36502a39b1.
Physical browser/mobile visual inspection remains unverified.

## Board workflow labels

The four board columns, counters and status options are ordered Backlog →
Next To Do → In Progress → Done. Backlog replaces Future; Next To Do replaces
Planned. The generator accepts the former labels for compatibility but emits
only the current labels. The maintained tracker uses the current labels.
All 30 ticket IDs, descriptions, priorities and dependencies are preserved.
