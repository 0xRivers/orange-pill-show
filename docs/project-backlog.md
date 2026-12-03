# Orange Pill Show — Delivery backlog

Last reviewed: 3 December 2026

THE SHOW MUST GO ON

## Delivery stages

| Stage                  | Status         |
| ---------------------- | -------------- |
| 0. Genesis             | 🟠 In Progress |
| 1. Infrastructure      | ⚪ Next To Do  |
| 2. Creator onboarding  | ⚪ Next To Do  |
| 3. Studio and curation | ⚪ Next To Do  |
| 4. Creator economy     | ○ Backlog      |
| 5. Participation       | ○ Backlog      |
| 6. Advertising         | ○ Backlog      |
| 7. AI production       | ○ Backlog      |
| 8. Network launch      | ○ Backlog      |

## Backlog

| ID     | Stage | Title                                         | Status         | Priority | Depends on             |
| ------ | ----- | --------------------------------------------- | -------------- | -------- | ---------------------- |
| OPS-01 | 0     | Local development environment                 | 🟢 Done        | P3       |                        |
| OPS-02 | 0     | GitHub repository and Genesis commit          | 🟢 Done        | P3       | OPS-01                 |
| OPS-03 | 0     | Connect OPS Nostr signer                      | 🟢 Done        | P3       | OPS-01                 |
| OPS-04 | 0     | Publish ngit and GRASP repository             | 🟠 In Progress | P1       | OPS-02, OPS-03         |
| OPS-05 | 0     | Configure ChatGPT, Terminal and ngit workflow | 🟠 In Progress | P1       | OPS-01                 |
| OPS-06 | 0     | Public backlog and Kanban dashboard           | 🟢 Done        | P1       | OPS-02                 |
| OPS-07 | 1     | Application scaffold and automated tests      | 🟠 In Progress | P1       | OPS-05                 |
| OPS-08 | 1     | Define OPS Nostr protocol                     | ⚪ Next To Do  | P2       | OPS-03                 |
| OPS-09 | 1     | Nsite and Blossom replication                 | ⚪ Next To Do  | P2       | OPS-08                 |
| OPS-10 | 1     | Hetzner staging and CI/CD                     | ⚪ Next To Do  | P2       | OPS-07                 |
| OPS-11 | 2     | Nostr authentication                          | ⚪ Next To Do  | P2       | OPS-08                 |
| OPS-12 | 2     | Creator applications                          | ⚪ Next To Do  | P2       | OPS-11                 |
| OPS-13 | 2     | Artwork submission and licensing              | ⚪ Next To Do  | P2       | OPS-12                 |
| OPS-14 | 3     | Studio editorial dashboard                    | ⚪ Next To Do  | P2       | OPS-13                 |
| OPS-15 | 3     | Signed content library                        | ⚪ Next To Do  | P2       | OPS-14                 |
| OPS-16 | 3     | Creator profiles and public gallery           | ⚪ Next To Do  | P2       | OPS-15                 |
| OPS-17 | 4     | Lightning wallet integration                  | ○ Backlog      | P3       | OPS-11                 |
| OPS-18 | 4     | Configurable zap splits                       | ○ Backlog      | P3       | OPS-17                 |
| OPS-19 | 4     | Revenue sharing and reconciliation            | ○ Backlog      | P3       | OPS-18                 |
| OPS-20 | 5     | Funded rewards and bounties                   | ○ Backlog      | P3       | OPS-17                 |
| OPS-21 | 5     | Pull Ups for Sats                             | ○ Backlog      | P3       | OPS-20                 |
| OPS-22 | 6     | Bitcoin block clock                           | ○ Backlog      | P3       | OPS-07                 |
| OPS-23 | 6     | Advertiser onboarding                         | ○ Backlog      | P3       | OPS-11                 |
| OPS-24 | 6     | Block advertising reservations                | ○ Backlog      | P3       | OPS-22, OPS-23         |
| OPS-25 | 6     | Advertising payments and reporting            | ○ Backlog      | P3       | OPS-19, OPS-24         |
| OPS-26 | 7     | AI agent orchestration                        | ○ Backlog      | P3       | OPS-14                 |
| OPS-27 | 7     | AI production and translation                 | ○ Backlog      | P3       | OPS-26                 |
| OPS-28 | 7     | Follow-the-sun programming                    | ○ Backlog      | P3       | OPS-27                 |
| OPS-29 | 8     | Decentralization and recovery testing         | ○ Backlog      | P3       | OPS-04, OPS-09, OPS-10 |
| OPS-30 | 8     | Continuous broadcast launch                   | ○ Backlog      | P3       | OPS-25, OPS-28, OPS-29 |

## Acceptance policy

- Done requires implementation and recorded verification.
- In Progress means implementation or acceptance is underway.
- Next To Do means agreed work that has not started.
- Backlog means deliberately deferred scope.
- Never commit secrets or confidential operational details.
- Update the backlog after every implementation session.
