# Orange Pill Show — Delivery backlog

Last reviewed: 3 December 2026

Build first. Broadcast later.

## Delivery stages

| Stage                  | Status         |
| ---------------------- | -------------- |
| 0. Genesis             | 🟠 In progress |
| 1. Infrastructure      | ⚪ Planned     |
| 2. Creator onboarding  | ⚪ Planned     |
| 3. Studio and curation | ⚪ Planned     |
| 4. Creator economy     | ○ Future       |
| 5. Participation       | ○ Future       |
| 6. Advertising         | ○ Future       |
| 7. AI production       | ○ Future       |
| 8. Network launch      | ○ Future       |

## Backlog

| ID     | Stage | Title                                    | Status         | Priority | Depends on             |
| ------ | ----- | ---------------------------------------- | -------------- | -------- | ---------------------- |
| OPS-01 | 0     | Local development environment            | 🟢 Done        | P3       |                        |
| OPS-02 | 0     | GitHub repository and Genesis commit     | 🟢 Done        | P3       | OPS-01                 |
| OPS-03 | 0     | Connect OPS Nostr signer                 | ⚪ Planned     | P2       | OPS-01                 |
| OPS-04 | 0     | Publish ngit and GRASP repository        | ⚪ Planned     | P2       | OPS-02, OPS-03         |
| OPS-05 | 0     | Configure Codex and ngit skills          | 🟠 In progress | P1       | OPS-01                 |
| OPS-06 | 0     | Public backlog and Kanban dashboard      | 🟢 Done        | P1       | OPS-02                 |
| OPS-07 | 1     | Application scaffold and automated tests | 🟠 In progress | P1       | OPS-05                 |
| OPS-08 | 1     | Define OPS Nostr protocol                | ⚪ Planned     | P2       | OPS-03                 |
| OPS-09 | 1     | Nsite and Blossom replication            | ⚪ Planned     | P2       | OPS-08                 |
| OPS-10 | 1     | Hetzner staging and CI/CD                | ⚪ Planned     | P2       | OPS-07                 |
| OPS-11 | 2     | Nostr authentication                     | ⚪ Planned     | P2       | OPS-08                 |
| OPS-12 | 2     | Creator applications                     | ⚪ Planned     | P2       | OPS-11                 |
| OPS-13 | 2     | Artwork submission and licensing         | ⚪ Planned     | P2       | OPS-12                 |
| OPS-14 | 3     | Studio editorial dashboard               | ⚪ Planned     | P2       | OPS-13                 |
| OPS-15 | 3     | Signed content library                   | ⚪ Planned     | P2       | OPS-14                 |
| OPS-16 | 3     | Creator profiles and public gallery      | ⚪ Planned     | P2       | OPS-15                 |
| OPS-17 | 4     | Lightning wallet integration             | ○ Future       | P3       | OPS-11                 |
| OPS-18 | 4     | Configurable zap splits                  | ○ Future       | P3       | OPS-17                 |
| OPS-19 | 4     | Revenue sharing and reconciliation       | ○ Future       | P3       | OPS-18                 |
| OPS-20 | 5     | Funded rewards and bounties              | ○ Future       | P3       | OPS-17                 |
| OPS-21 | 5     | Pull Ups for Sats                        | ○ Future       | P3       | OPS-20                 |
| OPS-22 | 6     | Bitcoin block clock                      | ○ Future       | P3       | OPS-07                 |
| OPS-23 | 6     | Advertiser onboarding                    | ○ Future       | P3       | OPS-11                 |
| OPS-24 | 6     | Block advertising reservations           | ○ Future       | P3       | OPS-22, OPS-23         |
| OPS-25 | 6     | Advertising payments and reporting       | ○ Future       | P3       | OPS-19, OPS-24         |
| OPS-26 | 7     | AI agent orchestration                   | ○ Future       | P3       | OPS-14                 |
| OPS-27 | 7     | AI production and translation            | ○ Future       | P3       | OPS-26                 |
| OPS-28 | 7     | Follow-the-sun programming               | ○ Future       | P3       | OPS-27                 |
| OPS-29 | 8     | Decentralization and recovery testing    | ○ Future       | P3       | OPS-04, OPS-09, OPS-10 |
| OPS-30 | 8     | Continuous broadcast launch              | ○ Future       | P3       | OPS-25, OPS-28, OPS-29 |

## Acceptance policy

- Done requires implementation and recorded verification.
- In progress means implementation or acceptance is underway.
- Planned means agreed work that has not started.
- Future means deliberately deferred scope.
- Blocked requires a recorded blocker.
- Never commit secrets or confidential operational details.
- Update the backlog after every implementation session.
